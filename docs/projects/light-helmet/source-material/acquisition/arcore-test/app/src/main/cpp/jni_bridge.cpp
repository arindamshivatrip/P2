#include <jni.h>
#include <cstdint>
#include <android/log.h>
#include "tsdf_volume.h"

#define TAG "LS.JNI"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, TAG, __VA_ARGS__)

extern "C" {

JNIEXPORT jlong JNICALL
Java_com_light_headscan_TsdfVolume_nativeCreate(
        JNIEnv* env, jobject /*thiz*/,
        jint res, jfloat voxelSize) {
    auto* vol = new TsdfVolume((int)res, (float)voxelSize);
    LOGI("TsdfVolume created: res=%d voxel=%.4fm", res, voxelSize);
    return (jlong)(uintptr_t)vol;
}

JNIEXPORT void JNICALL
Java_com_light_headscan_TsdfVolume_nativeIntegrate(
        JNIEnv* env, jobject /*thiz*/,
        jlong handle,
        jshortArray depthMm,
        jbyteArray confidence,
        jint width, jint height,
        jfloat fx, jfloat fy, jfloat cx, jfloat cy,
        jfloatArray worldToCam,
        jbyteArray colorNv21,
        jint colorWidth, jint colorHeight,
        jfloat colorFx, jfloat colorFy, jfloat colorCx, jfloat colorCy) {

    auto* vol = (TsdfVolume*)(uintptr_t)handle;

    jshort* depth  = env->GetShortArrayElements(depthMm, nullptr);
    jbyte*  conf   = env->GetByteArrayElements(confidence, nullptr);
    jfloat* T      = env->GetFloatArrayElements(worldToCam, nullptr);
    jbyte*  color  = env->GetByteArrayElements(colorNv21, nullptr);

    vol->integrate(
        (const uint16_t*)depth,
        (const uint8_t*)conf,
        (int)width, (int)height,
        (float)fx, (float)fy, (float)cx, (float)cy,
        (const float*)T,
        (const uint8_t*)color,
        (int)colorWidth, (int)colorHeight,
        (float)colorFx, (float)colorFy, (float)colorCx, (float)colorCy
    );

    env->ReleaseShortArrayElements(depthMm,   depth, JNI_ABORT);
    env->ReleaseByteArrayElements(confidence,  conf,  JNI_ABORT);
    env->ReleaseFloatArrayElements(worldToCam, T,     JNI_ABORT);
    env->ReleaseByteArrayElements(colorNv21,   color, JNI_ABORT);
}

JNIEXPORT jfloatArray JNICALL
Java_com_light_headscan_TsdfVolume_nativeExtractMesh(
        JNIEnv* env, jobject /*thiz*/,
        jlong handle) {

    auto* vol = (TsdfVolume*)(uintptr_t)handle;
    std::vector<float> mesh = vol->extractMesh();

    jfloatArray result = env->NewFloatArray((jsize)mesh.size());
    if (result && !mesh.empty()) {
        env->SetFloatArrayRegion(result, 0, (jsize)mesh.size(), mesh.data());
    }
    return result;
}

JNIEXPORT void JNICALL
Java_com_light_headscan_TsdfVolume_nativeSetOrigin(
        JNIEnv* env, jobject /*thiz*/,
        jlong handle,
        jfloat x, jfloat y, jfloat z) {

    auto* vol = (TsdfVolume*)(uintptr_t)handle;
    vol->setOrigin((float)x, (float)y, (float)z);
    LOGI("Origin set: (%.3f, %.3f, %.3f)", (float)x, (float)y, (float)z);
}

JNIEXPORT void JNICALL
Java_com_light_headscan_TsdfVolume_nativeReset(
        JNIEnv* env, jobject /*thiz*/,
        jlong handle) {

    auto* vol = (TsdfVolume*)(uintptr_t)handle;
    vol->reset();
    LOGI("TsdfVolume reset");
}

JNIEXPORT void JNICALL
Java_com_light_headscan_TsdfVolume_nativeDestroy(
        JNIEnv* env, jobject /*thiz*/,
        jlong handle) {

    delete (TsdfVolume*)(uintptr_t)handle;
    LOGI("TsdfVolume destroyed");
}

} // extern "C"
