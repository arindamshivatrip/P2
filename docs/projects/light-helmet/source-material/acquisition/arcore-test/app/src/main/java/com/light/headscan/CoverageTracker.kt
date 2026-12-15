package com.light.headscan

import kotlin.math.*

/**
 * Tracks which directions around the head have been captured.
 *
 * Models coverage as a set of directions on a sphere. Each captured camera
 * position contributes a cone of coverage. Reports 0-100% progress and
 * flags which zones still need coverage.
 */
class CoverageTracker {

    data class Zone(val name: String, val azimuthDeg: Float, val elevationDeg: Float)

    // Key zones that must be covered for a complete head scan.
    // Equatorial ring: 8 zones at 45° intervals.
    // Top ring: 4 zones at 35° elevation (achievable by tilting phone up moderately).
    // Low ring: 2 zones covering the lower-back and chin area.
    private val requiredZones = listOf(
        // equatorial
        Zone("Front",       0f,   0f),
        Zone("Front-Left",  45f,  0f),
        Zone("Left",        90f,  0f),
        Zone("Back-Left",  135f,  0f),
        Zone("Back",       180f,  0f),
        Zone("Back-Right", 225f,  0f),
        Zone("Right",      270f,  0f),
        Zone("Front-Right",315f,  0f),
        // top crown (35° elevation — reachable by holding phone above head height)
        Zone("Top-Front",    0f,  35f),
        Zone("Top-Left",    90f,  35f),
        Zone("Top-Back",   180f,  35f),
        Zone("Top-Right",  270f,  35f),
        // apex (directly above)
        Zone("Top",          0f,  70f),
        // low
        Zone("Low-Front",    0f, -30f),
        Zone("Low-Back",   180f, -30f)
    )

    private val coveredZones = mutableSetOf<String>()
    private val capturedDirections = mutableListOf<FloatArray>()

    private val coverageAngleDeg = 40f

    fun reset() {
        coveredZones.clear()
        capturedDirections.clear()
    }

    /**
     * Record a captured camera direction.
     * @param camToWorld     4x4 column-major float (ARCore cam→world). Translation at [12],[13],[14].
     * @param headOriginWorld world-space position of the head centre (from marker).
     * @param yawOffsetDeg   frontAzimuthOffset recorded at first marker lock (degrees).
     *                       Rotates the raw world-space direction so that az=0° aligns with
     *                       "where the camera was when it first saw the forehead marker" = Front.
     * @return List of zone names that were newly covered by this frame (empty if none).
     */
    fun recordFrame(camToWorld: FloatArray, headOriginWorld: FloatArray,
                    yawOffsetDeg: Float = 0f): List<String> {
        val camX = camToWorld[12]
        val camY = camToWorld[13]
        val camZ = camToWorld[14]

        val dx = camX - headOriginWorld[0]
        val dy = camY - headOriginWorld[1]
        val dz = camZ - headOriginWorld[2]
        val len = sqrt(dx*dx + dy*dy + dz*dz)
        if (len < 0.05f) return emptyList()

        // Rotate the raw camera direction by –yawOffset around Y so that the
        // zone coordinate frame (az=0 = Front) matches the corrected azimuth used by the UI dot.
        val theta = Math.toRadians(-yawOffsetDeg.toDouble())
        val cosT  = cos(theta).toFloat()
        val sinT  = sin(theta).toFloat()
        val rx    = (dx / len) * cosT + (dz / len) * sinT
        val rz    = -(dx / len) * sinT + (dz / len) * cosT
        val dir   = floatArrayOf(rx, dy / len, rz)
        capturedDirections.add(dir)

        val newlyCovered = mutableListOf<String>()
        for (zone in requiredZones) {
            if (coveredZones.contains(zone.name)) continue
            val zoneDir = zoneTo3D(zone)
            val dot = dir[0]*zoneDir[0] + dir[1]*zoneDir[1] + dir[2]*zoneDir[2]
            val angleDeg = Math.toDegrees(acos(dot.coerceIn(-1f, 1f).toDouble())).toFloat()
            if (angleDeg < coverageAngleDeg) {
                coveredZones.add(zone.name)
                newlyCovered.add(zone.name)
            }
        }
        return newlyCovered
    }

    fun progressPercent(): Int =
        (coveredZones.size.toFloat() / requiredZones.size * 100).toInt().coerceIn(0, 100)

    fun missingZones(): List<String> =
        requiredZones.filter { !coveredZones.contains(it.name) }.map { it.name }

    fun isComplete(): Boolean = coveredZones.size >= requiredZones.size

    fun frameCount(): Int = capturedDirections.size

    fun coveredZoneNames(): Set<String> = coveredZones.toSet()

    fun allZones(): List<Zone> = requiredZones

    fun nextUncoveredZone(): Zone? =
        requiredZones.firstOrNull { it.name !in coveredZones }

    fun coveredCount(): Int = coveredZones.size
    fun totalZones(): Int   = requiredZones.size

    private fun zoneTo3D(zone: Zone): FloatArray {
        val az = Math.toRadians(zone.azimuthDeg.toDouble())
        val el = Math.toRadians(zone.elevationDeg.toDouble())
        return floatArrayOf(
            (cos(el) * sin(az)).toFloat(),
            sin(el).toFloat(),
            (cos(el) * cos(az)).toFloat()
        )
    }

    private fun acos(v: Float): Float = Math.acos(v.toDouble()).toFloat()
}
