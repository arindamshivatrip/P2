package com.light.headscan

import android.Manifest
import android.content.ContentValues
import android.content.pm.PackageManager
import android.media.Image
import android.opengl.GLES20
import android.opengl.GLSurfaceView
import android.os.Bundle
import android.provider.MediaStore
import android.util.Log
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.lifecycle.lifecycleScope
import com.google.ar.core.ArCoreApk
import com.google.ar.core.Coordinates2d
import com.google.ar.core.TrackingState
import com.light.headscan.databinding.ActivityMainBinding
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.opencv.android.OpenCVLoader
import org.opencv.core.*
import javax.microedition.khronos.egl.EGLConfig
import javax.microedition.khronos.opengles.GL10
import kotlin.math.*

class MainActivity : AppCompatActivity(), GLSurfaceView.Renderer {

    private lateinit var binding: ActivityMainBinding
    private lateinit var arSession: ArSessionManager
    private lateinit var tsdf: TsdfVolume
    private lateinit var markerDetector: MarkerDetector
    private lateinit var coverage: CoverageTracker

    // State
    @Volatile private var isScanning          = false
    @Volatile private var markerLocked        = false
    @Volatile private var headOriginWorld     = FloatArray(3)
    @Volatile private var frameCounter        = 0
    @Volatile private var alwaysCounter       = 0
    @Volatile private var depthFramesIntegrated = 0
    private var extractingMesh                = false

    // Scan timing
    private var scanStartMs   = 0L
    private var firstLockMs   = 0L

    // Azimuth reference: ARCore world-Z is arbitrary. On first marker lock we record
    // the raw azimuth (camera→head direction in world XZ) and subtract it from all
    // subsequent readings so that "where the camera was when it first saw the forehead"
    // is always 0° (Front) regardless of how ARCore chose its world frame.
    @Volatile private var frontAzimuthOffset = 0f
    @Volatile private var originSet          = false   // TSDF origin must not shift after first lock

    // GL
    private var cameraTextureId = 0
    private val cameraRenderer  = CameraBackgroundRenderer()

    // ARCore init overlay
    @Volatile private var arInitDismissed = false

    // Tracking-loss detection
    @Volatile private var wasTracking = false

    companion object {
        private const val TAG  = "LS.Main"
        private const val CAMERA_PERMISSION_CODE    = 100
        private const val INTEGRATE_EVERY_N         = 3
        private const val FINISH_COVERAGE_THRESHOLD = 70   // % to enable FINISH button

        // ── adb logcat filter commands ─────────────────────────────────────
        // Run ONE of these in a terminal while the phone is plugged in:
        //
        //   Clean (key events only):
        //     adb logcat -v time LS.Main:I LS.Marker:I *:S
        //
        //   Full debug (includes candidates + per-rejection detail):
        //     adb logcat -v time LS.Main:D LS.Marker:D *:S
        //
        //   Save to file:
        //     adb logcat -v time LS.Main:I LS.Marker:I *:S > headscan_log.txt
        //
        // Android Studio: open Logcat → filter box → enter:
        //     tag:LS.Main | tag:LS.Marker
        // ------------------------------------------------------------------
        private const val LOGCAT_FILTER =
            "adb logcat -v time LS.Main:I LS.Marker:I *:S"
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        Log.i(TAG, "════════════════════════════════════════════════")
        Log.i(TAG, "APP_START | LIGHT Head Scanner")
        Log.i(TAG, "LOGCAT_FILTER | $LOGCAT_FILTER")
        Log.i(TAG, "LOGCAT_FILTER | (Android Studio: tag:LS.Main | tag:LS.Marker)")
        Log.i(TAG, "════════════════════════════════════════════════")

        if (!OpenCVLoader.initDebug()) {
            Log.e(TAG, "OpenCV failed to load")
        }

        tsdf          = TsdfVolume(128, 0.005f)
        markerDetector = MarkerDetector()
        coverage       = CoverageTracker()
        arSession      = ArSessionManager(this)

        binding.glSurface.apply {
            preserveEGLContextOnPause = true
            setEGLContextClientVersion(2)
            setRenderer(this@MainActivity)
            renderMode = GLSurfaceView.RENDERMODE_CONTINUOUSLY
        }

        binding.btnScan.setOnClickListener   { startScan() }
        binding.btnFinish.setOnClickListener { finishScan() }
        binding.btnReset.setOnClickListener  { startScan() }

        requestCameraPermissionIfNeeded()
        if (hasCameraPermission()) arSession.create()
    }

    // ── Scan lifecycle ─────────────────────────────────────────────────────

    private fun startScan() {
        tsdf.reset()
        coverage.reset()
        frameCounter          = 0
        depthFramesIntegrated = 0
        scanStartMs           = System.currentTimeMillis()
        firstLockMs           = 0L
        frontAzimuthOffset    = 0f
        originSet             = false
        markerLocked          = false
        isScanning            = true

        Log.i(TAG, "────────────────────────────────────────────────")
        Log.i(TAG, "SCAN_START | marker_locked=$markerLocked ts_ms=$scanStartMs")
        Log.i(TAG, "SCAN_CONFIG | integrate_every=${INTEGRATE_EVERY_N}frames finish_at=${FINISH_COVERAGE_THRESHOLD}% tsdf=128^3x5mm conf_thresh=50")

        binding.btnScan.visibility      = View.GONE
        binding.btnFinish.visibility    = View.VISIBLE
        binding.btnFinish.isEnabled     = false
        binding.btnReset.visibility     = View.VISIBLE
        binding.coverageText.visibility = View.VISIBLE
        binding.progressBar.visibility  = View.VISIBLE
        binding.scanRingView.visibility = View.VISIBLE
        binding.statusText.text = if (markerLocked)
            "Scan around the head (360°)"
        else
            "Point at LIGHT marker to lock scale..."
        binding.progressBar.progress = 0
    }

    private fun finishScan() {
        if (extractingMesh) return
        isScanning    = false
        extractingMesh = true
        binding.btnFinish.isEnabled = false
        binding.scanRingView.visibility = View.GONE
        binding.statusText.text = "Extracting mesh..."

        val durationS = (System.currentTimeMillis() - scanStartMs) / 1000f
        val cov       = coverage.progressPercent()
        Log.i(TAG, "────────────────────────────────────────────────")
        Log.i(TAG, "SCAN_END | coverage=${cov}% depth_frames=$depthFramesIntegrated " +
                   "duration=${"%.1f".format(durationS)}s " +
                   "zones=${coverage.coveredCount()}/${coverage.totalZones()} " +
                   "missing=[${coverage.missingZones().joinToString(",")}]")

        lifecycleScope.launch(Dispatchers.Default) {
            val meshData = tsdf.extractMesh()
            val timestamp = java.text.SimpleDateFormat("yyyyMMdd_HHmmss",
                java.util.Locale.US).format(java.util.Date())
            val filename = "head_scan_$timestamp.obj"

            var savedPath = "Downloads/LightHeadScans/$filename"
            var tris = 0
            try {
                val values = ContentValues().apply {
                    put(MediaStore.Downloads.DISPLAY_NAME, filename)
                    put(MediaStore.Downloads.MIME_TYPE, "application/octet-stream")
                    put(MediaStore.Downloads.RELATIVE_PATH, "Download/LightHeadScans")
                }
                val uri = contentResolver.insert(
                    MediaStore.Downloads.EXTERNAL_CONTENT_URI, values)!!
                contentResolver.openOutputStream(uri)!!.use { stream ->
                    val result = MeshExporter.exportObj(meshData, stream, filename)
                    tris = result.triangles
                }
                Log.i(TAG, "MESH_SAVED | triangles=$tris path=$savedPath")
            } catch (e: Exception) {
                Log.e(TAG, "MESH_SAVE_FAILED | ${e.message}")
                savedPath = "Save failed: ${e.message}"
            }

            val trisFinal = tris
            val pathFinal = savedPath
            withContext(Dispatchers.Main) {
                binding.statusText.text = "Saved: $filename\n$trisFinal triangles"
                binding.btnScan.visibility   = View.VISIBLE
                binding.btnFinish.visibility = View.GONE
                binding.btnReset.visibility  = View.GONE
                binding.btnScan.text         = "New Scan"
                extractingMesh               = false
                Toast.makeText(this@MainActivity, "Mesh → $pathFinal", Toast.LENGTH_LONG).show()
            }
        }
    }

    // ── GLSurfaceView.Renderer ─────────────────────────────────────────────

    override fun onSurfaceCreated(gl: GL10?, config: EGLConfig?) {
        GLES20.glClearColor(0f, 0f, 0f, 1f)
        val textures = IntArray(1)
        GLES20.glGenTextures(1, textures, 0)
        cameraTextureId = textures[0]
        cameraRenderer.init()
        if (arSession.isCreated) arSession.setCameraTexture(cameraTextureId)
    }

    override fun onSurfaceChanged(gl: GL10?, width: Int, height: Int) {
        GLES20.glViewport(0, 0, width, height)
        if (arSession.isCreated) arSession.session.setDisplayGeometry(0, width, height)
    }

    override fun onDrawFrame(gl: GL10?) {
        GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT or GLES20.GL_DEPTH_BUFFER_BIT)

        val frame = arSession.update() ?: return
        cameraRenderer.draw(frame, cameraTextureId)

        val camera   = frame.camera
        val tracking = camera.trackingState == TrackingState.TRACKING

        if (tracking && !arInitDismissed) {
            arInitDismissed = true
            Log.i(TAG, "AR_TRACKING | started — world frame established")
            runOnUiThread { binding.arInitOverlay.visibility = View.GONE }
        }

        if (!tracking) {
            if (wasTracking) {
                Log.w(TAG, "AR_TRACKING | LOST — depth integration paused")
                runOnUiThread { binding.markerOverlay.clear() }
            }
            wasTracking = false
            return
        }

        // World frame reset after tracking recovery invalidates headOriginWorld.
        if (!wasTracking && markerLocked) {
            markerLocked = false
            Log.w(TAG, "AR_TRACKING | REGAINED — VIO world-frame reset, marker lock cleared")
            runOnUiThread {
                binding.markerOverlay.clear()
                binding.markerStatus.text = "Marker: lost — re-scan marker"
                binding.markerStatus.setBackgroundColor(0x33FFFFFF.toInt())
                binding.markerStatus.setTextColor(0xFFFF5555.toInt())
            }
        }
        wasTracking = true
        alwaysCounter++

        // Detect more often before first lock to reduce initial latency.
        val detectInterval = if (markerLocked) 15 else 5
        if (alwaysCounter % detectInterval == 0) {
            tryDetectMarker(frame)
        }

        if (!isScanning) return
        frameCounter++

        if (markerLocked && frameCounter % INTEGRATE_EVERY_N == 0) {
            integrateDepthFrame(frame)
        }

        if (markerLocked && frameCounter % 15 == 0) {
            val camToWorld = arSession.getCamToWorld(frame)
            val newZones   = coverage.recordFrame(camToWorld, headOriginWorld, frontAzimuthOffset)
            val pos        = camPosition(camToWorld)

            // Log each newly covered zone immediately
            for (zone in newZones) {
                Log.i(TAG, "ZONE_HIT | $zone | cov=${coverage.progressPercent()}% " +
                           "az=${"%.0f".format(pos.az)}° el=${"%.0f".format(pos.el)}°")
            }

            // Periodic scan-tick log (~every 3 s at 30 fps)
            if (frameCounter % 90 == 0) {
                Log.i(TAG, "SCAN_TICK | az=${"%.1f".format(pos.az)}° el=${"%.1f".format(pos.el)}° " +
                           "dist=${"%.2f".format(pos.distM)}m " +
                           "cov=${coverage.progressPercent()}% " +
                           "depth=$depthFramesIntegrated " +
                           "missing=[${coverage.missingZones().joinToString(",")}]")
            }

            updateCoverageUI(pos.az, pos.el)
        }
    }

    // ── Frame processing ───────────────────────────────────────────────────

    private fun yuvToBgr(image: Image): Mat {
        val w = image.width
        val h = image.height
        val yPlane = image.planes[0]
        val uPlane = image.planes[1]
        val vPlane = image.planes[2]

        val nv21 = ByteArray(w * h * 3 / 2)

        val yBuf    = yPlane.buffer
        val yStride = yPlane.rowStride
        if (yStride == w) {
            yBuf.get(nv21, 0, w * h)
        } else {
            for (row in 0 until h) {
                yBuf.position(row * yStride)
                yBuf.get(nv21, row * w, w)
            }
        }

        val uvBuf        = uPlane.buffer
        val uvStride     = uPlane.rowStride
        val uvPixelStride = uPlane.pixelStride
        val uvOffset     = w * h
        if (uvPixelStride == 2) {
            for (row in 0 until h / 2) {
                uvBuf.position(row * uvStride)
                uvBuf.get(nv21, uvOffset + row * w, w - 1)
            }
        } else {
            val vBuf    = vPlane.buffer
            val vStride = vPlane.rowStride
            for (row in 0 until h / 2) {
                for (col in 0 until w / 2) {
                    val dst = uvOffset + row * w + col * 2
                    nv21[dst]     = vBuf.get(row * vStride + col)
                    nv21[dst + 1] = uvBuf.get(row * uvStride + col)
                }
            }
        }

        val yuvMat = Mat(h + h / 2, w, CvType.CV_8UC1)
        yuvMat.put(0, 0, nv21)
        val bgrMat = Mat()
        org.opencv.imgproc.Imgproc.cvtColor(yuvMat, bgrMat, org.opencv.imgproc.Imgproc.COLOR_YUV2BGR_NV21)
        yuvMat.release()
        return bgrMat
    }

    private fun tryDetectMarker(frame: com.google.ar.core.Frame) {
        var rgbImage: Image? = null
        try {
            rgbImage = frame.acquireCameraImage()
            val intrinsics = arSession.getIntrinsics(frame)

            val bgrMat = yuvToBgr(rgbImage)

            val cameraMatrix = Mat(3, 3, CvType.CV_64F, Scalar(0.0))
            cameraMatrix.put(0, 0, intrinsics[0].toDouble())
            cameraMatrix.put(1, 1, intrinsics[1].toDouble())
            cameraMatrix.put(0, 2, intrinsics[2].toDouble())
            cameraMatrix.put(1, 2, intrinsics[3].toDouble())
            cameraMatrix.put(2, 2, 1.0)

            val result = markerDetector.detect(bgrMat, cameraMatrix)

            if (result.found) {
                val camToWorld = arSession.getCamToWorld(frame)
                val mx = result.positionCam[0]
                val my = result.positionCam[1]
                val mz = result.positionCam[2]

                // positionCam comes from OpenCV solvePnP: X-right, Y-down, Z-forward (toward scene).
                // ARCore's camToWorld converts from ARCore camera space: X-right, Y-up, Z-backward.
                // Negate Y and Z to convert OpenCV → ARCore before applying camToWorld.
                val mxA =  mx
                val myA = -my
                val mzA = -mz

                // Column-major ARCore matrix: translation at [12],[13],[14].
                headOriginWorld[0] = camToWorld[0]*mxA + camToWorld[4]*myA + camToWorld[8]*mzA  + camToWorld[12]
                headOriginWorld[1] = camToWorld[1]*mxA + camToWorld[5]*myA + camToWorld[9]*mzA  + camToWorld[13]
                headOriginWorld[2] = camToWorld[2]*mxA + camToWorld[6]*myA + camToWorld[10]*mzA + camToWorld[14]

                val wasAlreadyLocked = markerLocked
                markerLocked = true

                if (!wasAlreadyLocked) {
                    // First lock: pin the TSDF origin here permanently. Subsequent
                    // detections update headOriginWorld for coverage tracking but must
                    // NOT shift the TSDF volume (drift would scramble integrated data).
                    if (!originSet) {
                        tsdf.setOrigin(headOriginWorld[0], headOriginWorld[1], headOriginWorld[2])
                        originSet = true
                    }

                    // Record the camera→head azimuth at first lock as the "Front" reference.
                    // All subsequent azimuths are measured relative to this angle so the
                    // ring diagram is aligned to the physical head, not ARCore world-Z.
                    val camToWorldNow = arSession.getCamToWorld(frame)
                    val rawDx = camToWorldNow[12] - headOriginWorld[0]
                    val rawDz = camToWorldNow[14] - headOriginWorld[2]
                    frontAzimuthOffset = Math.toDegrees(Math.atan2(rawDx.toDouble(), rawDz.toDouble())).toFloat()

                    firstLockMs = System.currentTimeMillis()
                    val elapsedS = if (scanStartMs > 0L)
                        (firstLockMs - scanStartMs) / 1000f else -1f
                    Log.i(TAG, "MARKER_FIRST_LOCK | " +
                               "world=(${f3(headOriginWorld[0])},${f3(headOriginWorld[1])},${f3(headOriginWorld[2])})m " +
                               "front_offset=${"%.1f".format(frontAzimuthOffset)}° " +
                               "elapsed=${"%.1f".format(elapsedS)}s_since_scan_start")
                }

                val viewCorners = FloatArray(8)
                frame.transformCoordinates2d(
                    Coordinates2d.IMAGE_PIXELS, result.imageCorners,
                    Coordinates2d.VIEW, viewCorners
                )
                runOnUiThread {
                    binding.markerOverlay.showCorners(viewCorners, isLocked = true)
                    binding.markerStatus.text = "LIGHT Target Locked"
                    binding.markerStatus.setBackgroundColor(0xFF4CAF50.toInt())
                    binding.markerStatus.setTextColor(0xFFFFFFFF.toInt())
                    if (isScanning) binding.statusText.text = "Scan around the head (360°)"
                }
            } else {
                runOnUiThread { binding.markerOverlay.clear() }
            }

            bgrMat.release()
        } catch (e: Exception) {
            Log.w(TAG, "DETECT_ERR | ${e.javaClass.simpleName}: ${e.message}")
        } finally {
            rgbImage?.close()
        }
    }

    /**
     * Downsample a YUV_420_888 Image to [targetW x targetH] NV21 bytes.
     * Returns ByteArray(targetW * targetH * 3 / 2) with Y plane then VU interleaved.
     */
    private fun extractScaledNv21(image: Image, targetW: Int, targetH: Int): ByteArray {
        val srcW = image.width
        val srcH = image.height
        val yPlane  = image.planes[0]
        val uPlane  = image.planes[1]
        val vPlane  = image.planes[2]
        val yBuf    = yPlane.buffer
        val uBuf    = uPlane.buffer
        val vBuf    = vPlane.buffer
        val yStride = yPlane.rowStride
        val uvStride = uPlane.rowStride
        val uvPix   = uPlane.pixelStride

        val out = ByteArray(targetW * targetH * 3 / 2)

        // Y plane: nearest-neighbour downsample
        for (row in 0 until targetH) {
            val srcRow = row * srcH / targetH
            for (col in 0 until targetW) {
                out[row * targetW + col] = yBuf.get(srcRow * yStride + col * srcW / targetW)
            }
        }

        // UV plane: NV21 layout = V then U interleaved
        val uvOff  = targetW * targetH
        val srcUvH = srcH / 2
        val srcUvW = srcW / 2
        for (row in 0 until targetH / 2) {
            val srcRow = row * srcUvH / (targetH / 2)
            for (col in 0 until targetW / 2) {
                val srcCol = col * srcUvW / (targetW / 2)
                val vi = srcRow * uvStride + srcCol * uvPix
                out[uvOff + row * targetW + col * 2]     = vBuf.get(vi)
                out[uvOff + row * targetW + col * 2 + 1] = uBuf.get(vi)
            }
        }
        return out
    }

    private fun integrateDepthFrame(frame: com.google.ar.core.Frame) {
        var depthImage: Image? = null
        var colorImage: Image? = null
        try {
            // Smooth depth: ML-filled, covers every pixel at camera framerate.
            // Raw depth is sparse and drops frames constantly on Pixel 9.
            depthImage = frame.acquireDepthImage16Bits()

            val w = depthImage.width
            val h = depthImage.height

            // DEPTH16 format: upper 3 bits = confidence (0-7), lower 13 bits = depth mm.
            // ByteOrder.nativeOrder() ensures little-endian reads on ARM.
            val depthBuf = depthImage.planes[0].buffer
                .order(java.nio.ByteOrder.nativeOrder())
                .asShortBuffer()
            val rawArr = ShortArray(depthBuf.remaining())
            depthBuf.get(rawArr)

            val depthArr = rawArr
            // Smooth depth on Pixel 9 returns plain uint16 mm values — no confidence
            // bits packed in the upper 3 bits. Pass all-255 so C++ accepts every pixel
            // based on depth range alone.
            val confArr = ByteArray(rawArr.size) { 255.toByte() }

            val intrinsics = arSession.getIntrinsics(frame)
            val colorIntr  = frame.camera.imageIntrinsics
            val nativeW    = colorIntr.imageDimensions[0].toFloat()
            val nativeH    = colorIntr.imageDimensions[1].toFloat()

            // Depth intrinsics — color camera scaled to depth image resolution
            val fx = intrinsics[0] * (w / nativeW)
            val fy = intrinsics[1] * (h / nativeH)
            val cx = intrinsics[2] * (w / nativeW)
            val cy = intrinsics[3] * (h / nativeH)

            // Color image — acquire after depth (tryDetectMarker already closed its copy)
            colorImage = try { frame.acquireCameraImage() } catch (_: Exception) { null }

            val colorTargetW = 320
            val colorTargetH = 240
            val colorNv21: ByteArray
            val colorFx: Float; val colorFy: Float
            val colorCx: Float; val colorCy: Float

            if (colorImage != null) {
                colorNv21 = extractScaledNv21(colorImage, colorTargetW, colorTargetH)
                val scaleX = colorTargetW.toFloat() / nativeW
                val scaleY = colorTargetH.toFloat() / nativeH
                colorFx = intrinsics[0] * scaleX
                colorFy = intrinsics[1] * scaleY
                colorCx = intrinsics[2] * scaleX
                colorCy = intrinsics[3] * scaleY
            } else {
                colorNv21 = ByteArray(0)
                colorFx = 0f; colorFy = 0f; colorCx = 0f; colorCy = 0f
            }

            val worldToCam = arSession.getWorldToCam(frame)
            tsdf.integrate(depthArr, confArr, w, h, fx, fy, cx, cy, worldToCam,
                           colorNv21,
                           if (colorImage != null) colorTargetW else 0,
                           if (colorImage != null) colorTargetH else 0,
                           colorFx, colorFy, colorCx, colorCy)

            depthFramesIntegrated++

            // Log a depth batch summary every 300 integrated frames (~every 30 s)
            if (depthFramesIntegrated % 300 == 0) {
                Log.i(TAG, "DEPTH_BATCH | total=$depthFramesIntegrated res=${w}x${h} " +
                           "scan_frame=$frameCounter cov=${coverage.progressPercent()}% " +
                           "color=${colorImage != null}")
            }

        } catch (e: Exception) {
            Log.w(TAG, "DEPTH_ERR | ${e.javaClass.simpleName}: ${e.message}")
        } finally {
            depthImage?.close()
            colorImage?.close()
        }
    }

    // ── Camera position helpers ────────────────────────────────────────────

    private data class CamPos(val az: Float, val el: Float, val distM: Float)

    /**
     * Compute azimuth (0°=Front, 90°=Left, CCW), elevation, and distance
     * of the camera relative to the head origin.
     */
    private fun camPosition(camToWorld: FloatArray): CamPos {
        val dx   = camToWorld[12] - headOriginWorld[0]
        val dy   = camToWorld[13] - headOriginWorld[1]
        val dz   = camToWorld[14] - headOriginWorld[2]
        val dist = sqrt(dx*dx + dy*dy + dz*dz)
        var az   = Math.toDegrees(atan2(dx.toDouble(), dz.toDouble())).toFloat()
        az = ((az - frontAzimuthOffset) % 360f + 360f) % 360f
        val el   = if (dist > 0.01f)
            Math.toDegrees(asin((dy / dist).toDouble().coerceIn(-1.0, 1.0))).toFloat()
        else 0f
        return CamPos(az, el, dist)
    }

    /**
     * Returns a one-line hint telling the user WHERE to move to reach the next uncovered zone.
     * Uses cardinal directions relative to the ring diagram (F/B/L/R) so they match the UI.
     */
    private fun directionHint(
        currentAz: Float, currentEl: Float,
        next: CoverageTracker.Zone?, missingCount: Int
    ): String {
        if (next == null) return "$missingCount zones remaining"
        // Azimuth difference in [-180, +180]; positive = CCW = move toward Left side of ring
        val azDiff = ((next.azimuthDeg - currentAz) + 540f) % 360f - 180f
        val elDiff = next.elevationDeg - currentEl
        val azPart = when {
            abs(azDiff) < 15f   -> ""
            abs(azDiff) > 150f  -> "go to opposite side"
            azDiff > 0f         -> "move camera LEFT on ring"
            else                -> "move camera RIGHT on ring"
        }
        val elPart = when {
            elDiff > 20f  -> if (azPart.isEmpty()) "tilt camera UP" else "+ tilt UP"
            elDiff < -20f -> if (azPart.isEmpty()) "tilt camera DOWN" else "+ tilt DOWN"
            else          -> ""
        }
        val action = listOf(azPart, elPart).filter { it.isNotEmpty() }.joinToString(" ")
        return if (action.isEmpty()) "→ ${next.name}" else "→ ${next.name}: $action"
    }

    private fun updateCoverageUI(cameraAzimuthDeg: Float, cameraElevDeg: Float = 0f) {
        val progress = coverage.progressPercent()
        val covered  = coverage.coveredZoneNames()
        val nextZone = coverage.nextUncoveredZone()
        val missing  = coverage.missingZones()

        val ringZones = coverage.allZones().map { z ->
            ScanRingView.ZoneState(z.name, z.azimuthDeg, z.elevationDeg, z.name in covered)
        }
        val canFinish = progress >= FINISH_COVERAGE_THRESHOLD && depthFramesIntegrated >= 5

        runOnUiThread {
            binding.progressBar.progress = progress
            binding.coverageText.text    = "Coverage: $progress%"
            binding.btnFinish.isEnabled  = canFinish
            binding.scanRingView.update(ringZones, cameraAzimuthDeg, nextZone?.name ?: "")
            binding.hintText.text = when {
                coverage.isComplete() -> "1 orbit done — do 2-3 more passes for best quality"
                canFinish             -> "Good coverage — keep going or tap FINISH"
                else                  -> directionHint(cameraAzimuthDeg, cameraElevDeg, nextZone, missing.size)
            }
            if (coverage.isComplete()) {
                binding.statusText.text = "Keep orbiting for quality, or tap FINISH"
            } else if (canFinish) {
                binding.statusText.text = "Scan around the head (360°)"
            }
        }
    }

    // ── Lifecycle ──────────────────────────────────────────────────────────

    override fun onResume() {
        super.onResume()
        if (hasCameraPermission()) {
            if (ArCoreApk.getInstance().requestInstall(this, true) ==
                ArCoreApk.InstallStatus.INSTALLED) {
                arSession.create()
                arSession.resume()
                binding.glSurface.onResume()
            }
        }
    }

    override fun onPause() {
        super.onPause()
        binding.glSurface.onPause()
        if (arSession.isCreated) arSession.pause()
    }

    override fun onDestroy() {
        super.onDestroy()
        if (::arSession.isInitialized) arSession.close()
        if (::tsdf.isInitialized)      tsdf.destroy()
    }

    private fun hasCameraPermission() =
        ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) ==
                PackageManager.PERMISSION_GRANTED

    private fun requestCameraPermissionIfNeeded() {
        if (!hasCameraPermission()) {
            ActivityCompat.requestPermissions(this,
                arrayOf(Manifest.permission.CAMERA), CAMERA_PERMISSION_CODE)
        }
    }

    override fun onRequestPermissionsResult(
        requestCode: Int, permissions: Array<out String>, grantResults: IntArray
    ) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == CAMERA_PERMISSION_CODE &&
            grantResults.firstOrNull() == PackageManager.PERMISSION_GRANTED) {
            arSession.create()
            arSession.resume()
            binding.glSurface.onResume()
        } else {
            Toast.makeText(this, "Camera permission required", Toast.LENGTH_LONG).show()
            finish()
        }
    }

    // ── Utility ────────────────────────────────────────────────────────────

    /** Format float as ±X.XXX for world coordinates. */
    private fun f3(v: Float): String = "%.3f".format(v)
}
