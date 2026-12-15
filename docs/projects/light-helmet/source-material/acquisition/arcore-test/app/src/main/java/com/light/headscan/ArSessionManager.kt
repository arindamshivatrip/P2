package com.light.headscan

import android.content.Context
import android.util.Log
import com.google.ar.core.*
import com.google.ar.core.exceptions.CameraNotAvailableException

class ArSessionManager(private val context: Context) {

    lateinit var session: Session
        private set

    val isCreated get() = ::session.isInitialized

    fun create() {
        if (::session.isInitialized) return
        session = Session(context)
        val config = Config(session).apply {
            depthMode = Config.DepthMode.AUTOMATIC
            focusMode = Config.FocusMode.AUTO
            updateMode = Config.UpdateMode.LATEST_CAMERA_IMAGE
            planeFindingMode = Config.PlaneFindingMode.DISABLED
        }
        session.configure(config)
    }

    fun isDepthSupported(): Boolean =
        session.isDepthModeSupported(Config.DepthMode.AUTOMATIC)

    fun setCameraTexture(textureId: Int) {
        session.setCameraTextureName(textureId)
    }

    fun resume() {
        try {
            session.resume()
        } catch (e: CameraNotAvailableException) {
            Log.e(TAG, "Camera not available on resume", e)
        }
    }

    fun pause() = session.pause()

    fun close() = session.close()

    fun update(): Frame? {
        return try {
            session.update()
        } catch (e: CameraNotAvailableException) {
            Log.e(TAG, "Camera not available on update", e)
            null
        }
    }

    fun getIntrinsics(frame: Frame): FloatArray {
        val intr = frame.camera.imageIntrinsics
        return floatArrayOf(
            intr.focalLength[0],
            intr.focalLength[1],
            intr.principalPoint[0],
            intr.principalPoint[1]
        )
    }

    // Returns world-to-camera 4x4 row-major matrix (for TSDF projection)
    fun getWorldToCam(frame: Frame): FloatArray {
        val camToWorld = FloatArray(16)
        frame.camera.pose.toMatrix(camToWorld, 0)
        return invertRigid(camToWorld)
    }

    // Returns camera-to-world 4x4 row-major
    fun getCamToWorld(frame: Frame): FloatArray {
        val m = FloatArray(16)
        frame.camera.pose.toMatrix(m, 0)
        return m
    }

    private fun invertRigid(m: FloatArray): FloatArray {
        // ARCore Pose.toMatrix() is column-major (OpenGL):
        //   m[0..2]  = column 0 = R row 0 stored vertically  → m[0]=R00, m[1]=R10, m[2]=R20
        //   m[4..6]  = column 1                              → m[4]=R01, m[5]=R11, m[6]=R21
        //   m[8..10] = column 2                              → m[8]=R02, m[9]=R12, m[10]=R22
        //   m[12..14]= translation t
        //
        // worldToCam = [R^T | -R^T*t] in row-major.
        // R^T row-major:  row i = [R^T[i,0], R^T[i,1], R^T[i,2]] = [R[0,i], R[1,i], R[2,i]]
        //   Row 0: R^T[0,*] = [R00, R10, R20] = [m[0], m[1], m[2]]
        //   Row 1: R^T[1,*] = [R01, R11, R21] = [m[4], m[5], m[6]]
        //   Row 2: R^T[2,*] = [R02, R12, R22] = [m[8], m[9], m[10]]
        // Reading the column-major indices straight (no swapping) gives R^T in row-major.
        val inv = FloatArray(16)
        inv[0] = m[0]; inv[1] = m[1]; inv[2]  = m[2]
        inv[4] = m[4]; inv[5] = m[5]; inv[6]  = m[6]
        inv[8] = m[8]; inv[9] = m[9]; inv[10] = m[10]
        // -R^T * t
        inv[3]  = -(m[0]*m[12] + m[1]*m[13] + m[2]*m[14])
        inv[7]  = -(m[4]*m[12] + m[5]*m[13] + m[6]*m[14])
        inv[11] = -(m[8]*m[12] + m[9]*m[13] + m[10]*m[14])
        inv[15] = 1.0f
        return inv
    }

    companion object {
        private const val TAG = "LS.Session"
    }
}
