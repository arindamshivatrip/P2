package com.light.headscan

/**
 * JNI wrapper for the C++ TSDF volume + Marching Cubes.
 *
 * Resolution: 128^3 voxels at 5 mm each = 64 cm cube.
 * 5 mm matches the ±10–15 mm noise of Pixel 9 ML depth (no hardware ToF),
 * giving marching cubes enough consistent signal to produce connected surfaces.
 */
class TsdfVolume(resolutionVoxels: Int = 128, voxelSizeMeters: Float = 0.005f) {

    private val nativeHandle: Long

    init {
        nativeHandle = nativeCreate(resolutionVoxels, voxelSizeMeters)
    }

    /**
     * Integrate one depth frame into the volume.
     *
     * @param depthMm       raw depth values in millimeters (ShortArray, row-major)
     * @param confidence    per-pixel confidence 0-255 (ByteArray, row-major)
     * @param width         image width in pixels
     * @param height        image height in pixels
     * @param fx fy cx cy   camera intrinsics (pixels)
     * @param worldToCam    4x4 row-major float matrix (world → camera space)
     */
    fun integrate(
        depthMm: ShortArray,
        confidence: ByteArray,
        width: Int,
        height: Int,
        fx: Float, fy: Float, cx: Float, cy: Float,
        worldToCam: FloatArray,
        colorNv21: ByteArray,
        colorWidth: Int, colorHeight: Int,
        colorFx: Float, colorFy: Float, colorCx: Float, colorCy: Float
    ) = nativeIntegrate(nativeHandle, depthMm, confidence, width, height,
                        fx, fy, cx, cy, worldToCam,
                        colorNv21, colorWidth, colorHeight,
                        colorFx, colorFy, colorCx, colorCy)

    /**
     * Run Marching Cubes and return the mesh as interleaved floats:
     * [x,y,z, nx,ny,nz, r,g,b,  x,y,z, nx,ny,nz, r,g,b, ...]  (9 floats per vertex, 27 per triangle)
     * Positions in meters, normals unit vectors, colors in [0,1] float range.
     */
    fun extractMesh(): FloatArray = nativeExtractMesh(nativeHandle)

    /** Set the world-space center of the TSDF volume (in meters). */
    fun setOrigin(x: Float, y: Float, z: Float) = nativeSetOrigin(nativeHandle, x, y, z)

    /** Clear all voxel data — call before starting a new scan. */
    fun reset() = nativeReset(nativeHandle)

    fun destroy() = nativeDestroy(nativeHandle)

    // ── JNI declarations ──────────────────────────────────────────────────────

    private external fun nativeCreate(res: Int, voxelSize: Float): Long
    private external fun nativeIntegrate(
        handle: Long,
        depthMm: ShortArray, confidence: ByteArray,
        width: Int, height: Int,
        fx: Float, fy: Float, cx: Float, cy: Float,
        worldToCam: FloatArray,
        colorNv21: ByteArray,
        colorWidth: Int, colorHeight: Int,
        colorFx: Float, colorFy: Float, colorCx: Float, colorCy: Float
    )
    private external fun nativeExtractMesh(handle: Long): FloatArray
    private external fun nativeSetOrigin(handle: Long, x: Float, y: Float, z: Float)
    private external fun nativeReset(handle: Long)
    private external fun nativeDestroy(handle: Long)

    companion object {
        init { System.loadLibrary("tsdf_native") }
    }
}
