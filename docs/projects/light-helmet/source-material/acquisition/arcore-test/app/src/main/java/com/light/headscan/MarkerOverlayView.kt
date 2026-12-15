package com.light.headscan

import android.content.Context
import android.graphics.*
import android.util.AttributeSet
import android.view.View

class MarkerOverlayView @JvmOverloads constructor(
    context: Context, attrs: AttributeSet? = null
) : View(context, attrs) {

    // View-space corners [x0,y0, x1,y1, x2,y2, x3,y3]
    @Volatile private var corners: FloatArray? = null
    @Volatile private var locked = false

    private val outlinePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeWidth = 8f
        color = 0xFF4CAF50.toInt()
    }
    private val cornerPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = 0xFF4CAF50.toInt()
    }
    private val labelPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = 0xFF4CAF50.toInt()
        textSize = 52f
        typeface = Typeface.create(Typeface.MONOSPACE, Typeface.BOLD)
    }
    private val labelBgPaint = Paint().apply {
        color = 0xCC000000.toInt()
    }

    fun showCorners(viewCorners: FloatArray, isLocked: Boolean) {
        corners = viewCorners.clone()
        locked = isLocked
        postInvalidate()
    }

    fun clear() {
        corners = null
        postInvalidate()
    }

    override fun onDraw(canvas: Canvas) {
        val c = corners ?: return

        val alpha = if (locked) 255 else 180
        outlinePaint.alpha = alpha
        cornerPaint.alpha = alpha
        labelPaint.alpha = alpha

        // Quadrilateral outline
        val path = Path().apply {
            moveTo(c[0], c[1])
            lineTo(c[2], c[3])
            lineTo(c[4], c[5])
            lineTo(c[6], c[7])
            close()
        }
        canvas.drawPath(path, outlinePaint)

        // Corner dots
        val dotR = 14f
        for (i in 0..3) canvas.drawCircle(c[i * 2], c[i * 2 + 1], dotR, cornerPaint)

        // Label above the top edge
        val topY   = minOf(c[1], c[3]) - 16f
        val centerX = (c[0] + c[2] + c[4] + c[6]) / 4f
        val label   = if (locked) "LIGHT TARGET ✓" else "LIGHT TARGET"
        val tw = labelPaint.measureText(label)
        val pad = 12f
        canvas.drawRoundRect(
            centerX - tw / 2 - pad, topY - labelPaint.textSize - pad,
            centerX + tw / 2 + pad, topY + pad,
            8f, 8f, labelBgPaint
        )
        canvas.drawText(label, centerX - tw / 2, topY, labelPaint)
    }
}
