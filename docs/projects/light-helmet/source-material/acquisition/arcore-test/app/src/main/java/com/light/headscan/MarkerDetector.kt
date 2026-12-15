package com.light.headscan

import android.util.Log
import org.opencv.calib3d.Calib3d
import org.opencv.core.*
import org.opencv.imgproc.Imgproc
import org.opencv.core.Core

/**
 * Detects the LIGHT scaling target marker (73.598 x 41.813 mm rigid flat plate)
 * using HSV colour thresholding + contour detection + solvePnP.
 */
class MarkerDetector {

    // Physical corners in mm (Z=0 plane), origin at top-left going clockwise
    private val objectPoints = MatOfPoint3f(
        Point3(0.0,    0.0,    0.0),
        Point3(73.598, 0.0,    0.0),
        Point3(73.598, 41.813, 0.0),
        Point3(0.0,    41.813, 0.0)
    )

    private val targetAspect    = 73.598f / 41.813f  // ~1.760
    private val aspectTolerance = 0.30f
    private val maxReprojErrorPx = 18.0
    private val minDepthM = 0.15f
    private val maxDepthM = 1.5f

    // ── Lifetime statistics (accumulate across calls, never reset) ───────
    private var totalAttempts   = 0
    private var totalLocks      = 0
    private var totalCandidates = 0   // blobs that passed area filter
    // Rejection tallies: each = count of blobs that passed the PREVIOUS stage
    // but failed THIS stage across all detect() calls.
    private var rejBorder  = 0
    private var rejSolid   = 0
    private var rejAspect  = 0
    private var rejDist    = 0
    private var rejReproj  = 0

    data class Result(
        val found: Boolean,
        val positionCam: FloatArray = FloatArray(3),
        val rvec: Mat = Mat(),
        val tvec: Mat = Mat(),
        val imageCorners: FloatArray = FloatArray(8)
    )

    /**
     * @param colorFrame  BGR Mat from the camera (full resolution)
     * @param cameraMatrix  3x3 CV_64F from ARCore intrinsics
     * @param distCoeffs    distortion coefficients (pass Mat() for none)
     */
    fun detect(colorFrame: Mat, cameraMatrix: Mat, distCoeffs: MatOfDouble = MatOfDouble()): Result {
        totalAttempts++

        // Downsample for speed
        val smallBgr = Mat()
        Imgproc.resize(colorFrame, smallBgr, Size(), 0.5, 0.5, Imgproc.INTER_AREA)
        val scale = 2.0
        val imgW = smallBgr.width()
        val imgH = smallBgr.height()

        // HSV white detection: white plate = (any H, S<40, V>190).
        // Adaptive threshold fails here because a uniform white plate has zero local
        // contrast at its interior and appears black in adaptive output.
        val hsv = Mat()
        Imgproc.cvtColor(smallBgr, hsv, Imgproc.COLOR_BGR2HSV)
        smallBgr.release()

        val binary = Mat()
        Core.inRange(hsv, Scalar(0.0, 0.0, 190.0), Scalar(180.0, 40.0, 255.0), binary)
        hsv.release()

        // Morphological close fills the dark letter holes inside the plate blob.
        val kernel = Imgproc.getStructuringElement(Imgproc.MORPH_RECT, Size(5.0, 5.0))
        Imgproc.morphologyEx(binary, binary, Imgproc.MORPH_CLOSE, kernel)

        val contours = mutableListOf<MatOfPoint>()
        Imgproc.findContours(
            binary, contours, Mat(),
            Imgproc.RETR_EXTERNAL, Imgproc.CHAIN_APPROX_SIMPLE
        )

        var nArea = 0; var nBorder = 0; var nSolid = 0
        var nAspect = 0; var nDist = 0

        for (contour in contours) {
            val area = Imgproc.contourArea(contour)
            if (area < 1000 || area > 80000) continue
            nArea++

            val br = Imgproc.boundingRect(contour)
            val margin = 8
            if (br.x <= margin || br.y <= margin ||
                br.x + br.width  >= imgW - margin ||
                br.y + br.height >= imgH - margin) {
                Log.v(TAG, "REJECT | reason=border area=${area.toInt()}")
                continue
            }
            nBorder++

            val contour2f = MatOfPoint2f(*contour.toArray())
            val rotRect   = Imgproc.minAreaRect(contour2f)
            val rectArea  = rotRect.size.width * rotRect.size.height
            if (rectArea < 1.0) continue
            val solidity = area / rectArea
            if (solidity < 0.65) {
                Log.v(TAG, "REJECT | reason=solidity solid=${"%.2f".format(solidity)} area=${area.toInt()}")
                continue
            }
            nSolid++

            val w = maxOf(rotRect.size.width, rotRect.size.height).toFloat()
            val h = minOf(rotRect.size.width, rotRect.size.height).toFloat()
            if (h < 10f) continue
            val aspect = w / h

            Log.d(TAG, "CANDIDATE | ${w.toInt()}x${h.toInt()} aspect=${"%.2f".format(aspect)} solid=${"%.2f".format(solidity)} area=${area.toInt()}")

            if (Math.abs(aspect - targetAspect) > aspectTolerance) {
                Log.d(TAG, "REJECT | reason=aspect got=${"%.2f".format(aspect)} want=${"%.2f".format(targetAspect)}±$aspectTolerance")
                continue
            }
            nAspect++

            val rectCorners = Array(4) { Point() }
            rotRect.points(rectCorners)
            val orderedCorners = orderCorners(rectCorners.toList()).map { Point(it.x * scale, it.y * scale) }
            val imagePoints = MatOfPoint2f(*orderedCorners.toTypedArray())

            val rvec = Mat()
            val tvec = Mat()
            if (!Calib3d.solvePnP(objectPoints, imagePoints, cameraMatrix, distCoeffs, rvec, tvec)) continue

            val tx = (tvec.get(0, 0)[0] / 1000.0).toFloat()
            val ty = (tvec.get(1, 0)[0] / 1000.0).toFloat()
            val tz = (tvec.get(2, 0)[0] / 1000.0).toFloat()

            if (tz < minDepthM || tz > maxDepthM) {
                Log.d(TAG, "REJECT | reason=depth depth=${"%.3f".format(tz)}m range=[${minDepthM}m,${maxDepthM}m]")
                continue
            }
            nDist++

            val projectedPts = MatOfPoint2f()
            Calib3d.projectPoints(objectPoints, rvec, tvec, cameraMatrix, distCoeffs, projectedPts)
            val proj = projectedPts.toArray()
            val det  = imagePoints.toArray()
            var reproErr = 0.0
            for (i in 0..3) {
                val ddx = proj[i].x - det[i].x
                val ddy = proj[i].y - det[i].y
                reproErr += Math.sqrt(ddx * ddx + ddy * ddy)
            }
            val meanReproj = reproErr / 4.0
            if (meanReproj > maxReprojErrorPx) {
                Log.d(TAG, "REJECT | reason=reproj err=${"%.1f".format(meanReproj)}px max=${maxReprojErrorPx}px")
                continue
            }

            // ── SUCCESS ──────────────────────────────────────────────────
            totalLocks++
            Log.i(TAG, "LOCK | #$totalLocks depth=${"%.3f".format(tz)}m aspect=${"%.2f".format(aspect)} reproj=${"%.1f".format(meanReproj)}px cands=$nArea")

            // Update rejection tallies for the blobs we DID evaluate this frame
            totalCandidates += nArea
            rejBorder += nArea   - nBorder
            rejSolid  += nBorder - nSolid
            rejAspect += nSolid  - nAspect
            rejDist   += nAspect - nDist
            // Note: this blob passed reproj so rejReproj += nDist - 1 (the 1 that passed)
            rejReproj += nDist - 1

            maybeLogSummary()

            val imageCorners = FloatArray(8)
            orderedCorners.forEachIndexed { i, pt ->
                imageCorners[i * 2]     = pt.x.toFloat()
                imageCorners[i * 2 + 1] = pt.y.toFloat()
            }
            return Result(true, floatArrayOf(tx, ty, tz), rvec, tvec, imageCorners)
        }

        // ── No lock this frame ───────────────────────────────────────────
        totalCandidates += nArea
        rejBorder += nArea   - nBorder
        rejSolid  += nBorder - nSolid
        rejAspect += nSolid  - nAspect
        rejDist   += nAspect - nDist
        rejReproj += nDist

        if (nArea > 0)
            Log.d(TAG, "MISS | area=$nArea border=$nBorder solid=$nSolid asp=$nAspect dist=$nDist reproj=0")

        maybeLogSummary()
        return Result(false)
    }

    /** Logs running summary every 50 detect() calls. */
    private fun maybeLogSummary() {
        if (totalAttempts % 50 != 0) return
        val lockPct = if (totalAttempts > 0) totalLocks * 100 / totalAttempts else 0
        Log.i(TAG,
            "SUMMARY | attempts=$totalAttempts locks=$totalLocks(${lockPct}%) " +
            "cands=$totalCandidates " +
            "rej_border=$rejBorder rej_solid=$rejSolid " +
            "rej_asp=$rejAspect rej_dist=$rejDist rej_reproj=$rejReproj"
        )
    }

    private fun orderCorners(pts: List<Point>): List<Point> {
        val sortedY = pts.sortedBy { it.y }
        val top    = sortedY.take(2).sortedBy { it.x }
        val bottom = sortedY.drop(2).sortedBy { it.x }
        return listOf(top[0], top[1], bottom[1], bottom[0])
    }

    companion object {
        private const val TAG = "LS.Marker"
    }
}
