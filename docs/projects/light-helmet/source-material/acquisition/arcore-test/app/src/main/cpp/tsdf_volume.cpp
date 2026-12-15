#include "tsdf_volume.h"
#include "marching_cubes.h"
#include <cmath>
#include <cstring>
#include <android/log.h>

#define TAG "LS.Tsdf"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO,  TAG, __VA_ARGS__)
#define LOGW(...) __android_log_print(ANDROID_LOG_WARN,  TAG, __VA_ARGS__)

TsdfVolume::TsdfVolume(int res, float voxel_size_m)
    : res(res), voxel_size(voxel_size_m) {
    voxels.resize((size_t)res * res * res);
    origin[0] = origin[1] = origin[2] = 0.0f;
    reset();
}

void TsdfVolume::reset() {
    for (auto& v : voxels) { v.sdf = 1.0f; v.weight = 0.0f; }
}

void TsdfVolume::setOrigin(float x, float y, float z) {
    origin[0] = x; origin[1] = y; origin[2] = z;
}

void TsdfVolume::integrate(
    const uint16_t* depth_mm,
    const uint8_t*  confidence,
    int width, int height,
    float fx, float fy, float cx, float cy,
    const float* T,   // world_to_cam, row-major 4x4
    const uint8_t* color_nv21,
    int color_width, int color_height,
    float color_fx, float color_fy, float color_cx, float color_cy
) {
    const float trunc      = truncation();
    const float max_weight = maxWeight();
    const float inv_trunc  = 1.0f / trunc;

    const float half = (float)(res / 2);

    static int callCount = 0;
    callCount++;

    // Log intrinsics and matrix on first frame, then every 300 frames
    bool doLog = (callCount == 1 || callCount % 300 == 0);
    if (doLog) {
        LOGI("INTEGRATE#%d | intr fx=%.1f fy=%.1f cx=%.1f cy=%.1f | origin=(%.3f,%.3f,%.3f)",
             callCount, fx, fy, cx, cy, origin[0], origin[1], origin[2]);
        LOGI("INTEGRATE#%d | T row0=[%.4f %.4f %.4f %.4f]",
             callCount, T[0], T[1], T[2], T[3]);
        LOGI("INTEGRATE#%d | T row1=[%.4f %.4f %.4f %.4f]",
             callCount, T[4], T[5], T[6], T[7]);
        LOGI("INTEGRATE#%d | T row2=[%.4f %.4f %.4f %.4f]",
             callCount, T[8], T[9], T[10], T[11]);

        // Scan the entire depth image to understand the data.
        // DEPTH16 format: upper 3 bits = confidence (0-7), lower 13 bits = depth mm.
        int pix_nonzero=0, pix_le2500=0, pix_conf30=0, pix_both=0;
        uint16_t first_valid_depth = 0; int fvx=-1, fvy=-1; uint8_t fvc=0;
        for (int row = 0; row < height; row++) {
            for (int col = 0; col < width; col++) {
                int i = row * width + col;
                uint16_t d = depth_mm[i] & 0x1FFF;  // lower 13 bits = depth mm
                uint8_t  c = confidence[i];
                if (d > 0)  pix_nonzero++;
                if (d >= 100 && d <= 1500) pix_le2500++;
                if (c >= 30) pix_conf30++;
                if (d > 0 && d <= 2500 && c >= 30) {
                    pix_both++;
                    if (first_valid_depth == 0) { first_valid_depth=d; fvx=col; fvy=row; fvc=c; }
                }
            }
        }
        // Also log center pixel (raw packed value and extracted depth)
        int ci = (height/2)*width + (width/2);
        uint16_t ci_raw = depth_mm[ci];
        uint16_t ci_d   = ci_raw & 0x1FFF;
        LOGI("INTEGRATE#%d | img %dx%d nonzero=%d le2500=%d conf30=%d both=%d",
             callCount, width, height, pix_nonzero, pix_le2500, pix_conf30, pix_both);
        LOGI("INTEGRATE#%d | center_px raw=%d depth=%d conf=%d | first_valid depth=%d at(%d,%d) conf=%d",
             callCount, (int)ci_raw, (int)ci_d, (int)confidence[ci],
             (int)first_valid_depth, fvx, fvy, (int)fvc);
    }

    int validDepthCount = 0, updatedVoxelCount = 0;

    for (int vz = 0; vz < res; vz++) {
    for (int vy = 0; vy < res; vy++) {
    for (int vx = 0; vx < res; vx++) {

        // Voxel center in world space (meters)
        float wx = origin[0] + (vx - half) * voxel_size;
        float wy = origin[1] + (vy - half) * voxel_size;
        float wz = origin[2] + (vz - half) * voxel_size;

        // Transform to camera space: p_cam = T * [wx, wy, wz, 1]
        // ARCore pose uses OpenGL convention: Y-up, Z toward viewer (-Z = looking direction).
        // Depth image uses image convention: Y-down, positive Z = distance from camera.
        // Negate Y and Z to convert between the two conventions.
        float px_c =   T[0]*wx + T[1]*wy + T[2]*wz  + T[3];
        float py_c = -(T[4]*wx + T[5]*wy + T[6]*wz  + T[7]);
        float pz_c = -(T[8]*wx + T[9]*wy + T[10]*wz + T[11]);

        if (pz_c <= 0.05f) continue;   // behind camera or too close

        // Project onto image plane
        float u = fx * (px_c / pz_c) + cx;
        float v = fy * (py_c / pz_c) + cy;

        int iu = (int)(u + 0.5f);
        int iv = (int)(v + 0.5f);

        if (iu < 0 || iu >= width || iv < 0 || iv >= height) continue;

        int idx = iv * width + iu;

        // DEPTH16 format: upper 3 bits = confidence (0-7), lower 13 bits = depth mm.
        // Must mask before range check — else valid depths with high confidence bits
        // appear as 8192+depth and get rejected by the > 2500 guard.
        uint16_t raw_depth = depth_mm[idx] & 0x1FFF;
        if (raw_depth < 100 || raw_depth > 1500) continue;  // head is 10-150cm from camera

        if ((int)confidence[idx] < 30) continue;
        validDepthCount++;

        float measured_m = (float)raw_depth / 1000.0f;
        float sdf = measured_m - pz_c;  // positive = voxel in front of surface

        if (sdf < -trunc) continue;  // behind surface by more than truncation

        float tsdf = (sdf > trunc) ? 1.0f : sdf * inv_trunc;

        TsdfVoxel& voxel = at(vx, vy, vz);

        // Weight by confidence and distance (closer = more reliable)
        float w = (float)confidence[idx] / 255.0f;

        float old_weight = voxel.weight;
        float new_weight = old_weight + w;
        voxel.sdf    = (voxel.sdf * old_weight + tsdf * w) / new_weight;
        voxel.weight = (new_weight > max_weight) ? max_weight : new_weight;
        updatedVoxelCount++;

        // Color: project voxel to color image, sample NV21, running-average into voxel
        if (color_nv21 != nullptr && color_width > 0) {
            float cu = color_fx * (px_c / pz_c) + color_cx;
            float cv = color_fy * (py_c / pz_c) + color_cy;
            int icu = (int)(cu + 0.5f);
            int icv = (int)(cv + 0.5f);
            if (icu >= 0 && icu < color_width && icv >= 0 && icv < color_height) {
                // NV21 layout: Y plane then VU interleaved
                int Y = (int)(uint8_t)color_nv21[icv * color_width + icu];
                int vi = color_width * color_height + (icv >> 1) * color_width + (icu & ~1);
                int V = (int)(uint8_t)color_nv21[vi];
                int U = (int)(uint8_t)color_nv21[vi + 1];
                // BT.601 full-range YUV → RGB
                int r = std::max(0, std::min(255, (298*(Y-16) + 409*(V-128) + 128) >> 8));
                int g = std::max(0, std::min(255, (298*(Y-16) - 100*(U-128) - 208*(V-128) + 128) >> 8));
                int b = std::max(0, std::min(255, (298*(Y-16) + 516*(U-128) + 128) >> 8));
                voxel.r = (uint8_t)std::max(0, std::min(255,
                    (int)((voxel.r * old_weight + r * w) / new_weight + 0.5f)));
                voxel.g = (uint8_t)std::max(0, std::min(255,
                    (int)((voxel.g * old_weight + g * w) / new_weight + 0.5f)));
                voxel.b = (uint8_t)std::max(0, std::min(255,
                    (int)((voxel.b * old_weight + b * w) / new_weight + 0.5f)));
            }
        }

        // Log center voxel details on diagnostic frames
        bool isCenterVoxel = (vx == res/2 && vy == res/2 && vz == res/2);
        if (isCenterVoxel && doLog) {
            LOGI("CENTER_VOXEL | pz_c=%.4fm u=%.1f v=%.1f depth=%dmm measured=%.4fm sdf=%.4f tsdf=%.4f w=%.3f",
                 pz_c, u, v, (int)raw_depth, measured_m, sdf, tsdf, w);
        }
    }}}

    if (doLog) {
        TsdfVoxel& cv = at(res/2, res/2, res/2);
        LOGI("INTEGRATE#%d | validDepth=%d updated=%d | centerSDF=%.4f centerW=%.4f",
             callCount, validDepthCount, updatedVoxelCount, cv.sdf, cv.weight);
    }
}

std::vector<float> TsdfVolume::extractMesh() const {
    LOGI("Starting Marching Cubes on %d^3 volume...", res);
    auto result = marchingCubes(*this);
    LOGI("Mesh extracted: %zu floats = %zu triangles",
         result.size(), result.size() / 18);
    return result;
}
