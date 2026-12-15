package com.light.headscan

import android.content.Context
import android.graphics.*
import android.util.AttributeSet
import android.view.View
import kotlin.math.*

/**
 * Top-down ring diagram showing scan coverage.
 *
 * Outer ring  = 8 equatorial zones (each 45°).
 * Inner ring  = top-elevation zones (shown as arcs closer to centre).
 * Centre dot  = "Top" zone (80° elevation, camera directly above head).
 * White dot   = current camera position around the head.
 * Orange arc  = next recommended zone.
 *
 * DIRECTION CONVENTION: azimuth 0° = Front = 12 o'clock.
 * Increasing azimuth → counter-clockwise on screen (Front→Left→Back→Right).
 * In the arc math we negate azimuth because Android canvas angles are
 * clockwise from 3 o'clock, so −az − 90 maps correctly to the ring.
 */
class ScanRingView @JvmOverloads constructor(
    context: Context, attrs: AttributeSet? = null
) : View(context, attrs) {

    data class ZoneState(
        val name: String,
        val azimuthDeg: Float,
        val elevationDeg: Float,
        val covered: Boolean
    )

    private var zones: List<ZoneState> = emptyList()
    private var cameraAzimuthDeg: Float = 0f
    private var nextZoneName: String = ""

    private val coveredPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = 0xFF4CAF50.toInt()
    }
    private val missingPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = 0xFF303030.toInt()
    }
    private val nextPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = 0xFFFF9800.toInt()
    }
    private val camPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL; color = 0xFFFFFFFF.toInt()
    }
    private val labelPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        textAlign = Paint.Align.CENTER; typeface = Typeface.MONOSPACE
    }
    private val cardinalPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        textAlign = Paint.Align.CENTER; typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
    }
    private val bgPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL; color = 0xCC000000.toInt()
    }
    private val centerFillPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
    }
    private val centerStrokePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
    }

    fun update(zones: List<ZoneState>, cameraAzimuth: Float, nextZone: String) {
        this.zones            = zones
        this.cameraAzimuthDeg = cameraAzimuth
        this.nextZoneName     = nextZone
        postInvalidate()
    }

    override fun onDraw(canvas: Canvas) {
        if (zones.isEmpty()) return

        val cx    = width  / 2f
        val ringY = height * 0.46f
        val avail = minOf(width, height) * 0.43f
        val sw    = avail * 0.28f
        val midR  = avail - sw / 2f

        canvas.drawRoundRect(0f, 0f, width.toFloat(), height.toFloat(), 20f, 20f, bgPaint)

        // ── Equatorial ring (elevation == 0°) ─────────────────────────────
        coveredPaint.strokeWidth = sw
        missingPaint.strokeWidth = sw
        nextPaint.strokeWidth    = sw

        val oval = RectF(cx - midR, ringY - midR, cx + midR, ringY + midR)

        for (z in zones.filter { it.elevationDeg == 0f }) {
            // Negate azimuth: +az goes counter-clockwise; Android canvas goes clockwise.
            val centreAngle = -z.azimuthDeg - 90f
            val startAngle  = centreAngle - 22f
            val paint = when {
                !z.covered && z.name == nextZoneName -> nextPaint
                z.covered                            -> coveredPaint
                else                                 -> missingPaint
            }
            canvas.drawArc(oval, startAngle, 44f, false, paint)
        }

        // ── Inner ring: top-elevation zones (elevation > 0°) ──────────────
        val topSW   = sw * 0.45f               // thicker than before
        val topMidR = midR - sw * 0.76f
        val topOval = RectF(cx - topMidR, ringY - topMidR, cx + topMidR, ringY + topMidR)

        centerStrokePaint.strokeWidth = topSW

        for (z in zones.filter { it.elevationDeg in 1f..79f }) {
            val c = when {
                !z.covered && z.name == nextZoneName -> 0xFFFF9800.toInt()
                z.covered                            -> 0xFF81C784.toInt()
                else                                 -> 0xFF444444.toInt()
            }
            val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                style = Paint.Style.STROKE; color = c; strokeWidth = topSW
            }
            // Same negation as outer ring
            canvas.drawArc(topOval, -z.azimuthDeg - 90f - 28f, 56f, false, p)
        }

        // ── Centre circle: "Top" zone (elevation ≥ 80°) ───────────────────
        val topZone = zones.firstOrNull { it.elevationDeg >= 80f }
        val topR    = topMidR - topSW * 0.9f
        if (topZone != null) {
            val isNext = !topZone.covered && topZone.name == nextZoneName
            val fillColor = when {
                isNext        -> 0xFFFF9800.toInt()
                topZone.covered -> 0xFF4CAF50.toInt()
                else          -> 0xFF222222.toInt()
            }
            centerFillPaint.color = fillColor
            canvas.drawCircle(cx, ringY, topR, centerFillPaint)
        }
        // "T" label in centre circle (always visible)
        labelPaint.textSize = topR * 0.85f
        labelPaint.color    = 0xCCFFFFFF.toInt()
        canvas.drawText("T", cx, ringY + topR * 0.30f, labelPaint)

        // ── Camera position dot ───────────────────────────────────────────
        // Negate cameraAzimuthDeg for the same reason as the arcs.
        val camRad = Math.toRadians((-cameraAzimuthDeg - 90.0))
        val dotR   = midR + sw * 0.62f
        val camDotX = cx + (dotR * cos(camRad)).toFloat()
        val camDotY = ringY + (dotR * sin(camRad)).toFloat()
        canvas.drawCircle(camDotX, camDotY, sw * 0.28f, camPaint)

        // ── Arrow from camera dot toward next zone ────────────────────────
        val nextEqZone = zones.firstOrNull { it.name == nextZoneName && it.elevationDeg == 0f }
        if (nextEqZone != null) {
            val nextRad  = Math.toRadians((-nextEqZone.azimuthDeg - 90.0))
            val nextX    = cx    + (midR * cos(nextRad)).toFloat()
            val nextY    = ringY + (midR * sin(nextRad)).toFloat()
            val dx = nextX - camDotX;  val dy = nextY - camDotY
            val len = sqrt(dx * dx + dy * dy)
            if (len > sw * 0.6f) {
                val ux = dx / len;   val uy = dy / len
                val gap = sw * 0.35f
                val tx  = nextX - ux * gap;  val ty = nextY - uy * gap  // arrow tip
                val sx  = camDotX + ux * gap; val sy = camDotY + uy * gap  // arrow start
                val arrowPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    style = Paint.Style.STROKE
                    color = 0xCCFF9800.toInt()
                    strokeWidth = sw * 0.13f
                }
                canvas.drawLine(sx, sy, tx, ty, arrowPaint)
                // Arrowhead
                val headLen  = sw * 0.32f
                val headAngle = 0.45  // radians (~26°)
                val angle    = atan2(dy.toDouble(), dx.toDouble())
                val ahPaint  = Paint(Paint.ANTI_ALIAS_FLAG).apply {
                    style = Paint.Style.FILL_AND_STROKE
                    color = 0xCCFF9800.toInt()
                    strokeWidth = sw * 0.08f
                }
                val path = Path()
                path.moveTo(tx, ty)
                path.lineTo(
                    (tx - headLen * cos(angle - headAngle)).toFloat(),
                    (ty - headLen * sin(angle - headAngle)).toFloat()
                )
                path.lineTo(
                    (tx - headLen * cos(angle + headAngle)).toFloat(),
                    (ty - headLen * sin(angle + headAngle)).toFloat()
                )
                path.close()
                canvas.drawPath(path, ahPaint)
            }
        }

        // ── Cardinal labels outside the ring ─────────────────────────────
        val cardinalSize = sw * 0.52f
        cardinalPaint.textSize = cardinalSize
        cardinalPaint.color    = 0xCCFFFFFF.toInt()
        val gap = sw * 0.22f
        // F at top (12 o'clock)
        canvas.drawText("F", cx, ringY - midR - sw / 2f - gap, cardinalPaint)
        // B at bottom (6 o'clock)
        canvas.drawText("B", cx, ringY + midR + sw / 2f + gap + cardinalSize, cardinalPaint)
        // L at left (9 o'clock)
        canvas.drawText("L", cx - midR - sw / 2f - gap - cardinalSize * 0.5f,
            ringY + cardinalSize * 0.35f, cardinalPaint)
        // R at right (3 o'clock)
        canvas.drawText("R", cx + midR + sw / 2f + gap + cardinalSize * 0.5f,
            ringY + cardinalSize * 0.35f, cardinalPaint)

        // ── "TOP" ring label (points to inner ring) ───────────────────────
        labelPaint.textSize = sw * 0.28f
        labelPaint.color    = 0x88FFFFFF.toInt()
        canvas.drawText("TOP", cx, ringY - topMidR - topSW / 2f - sw * 0.06f, labelPaint)

        // ── Next zone label at bottom ─────────────────────────────────────
        if (nextZoneName.isNotEmpty()) {
            labelPaint.color    = 0xFFFF9800.toInt()
            labelPaint.textSize = sw * 0.38f
            canvas.drawText("→ $nextZoneName", cx, height.toFloat() - 10f, labelPaint)
        }
    }
}
