#pragma once
#include <vector>
#include <cstdint>

struct TsdfVoxel {
    float   sdf    = 1.0f;   // truncated signed distance, range [-1, +1]
    float   weight = 0.0f;   // accumulated integration weight
    uint8_t r = 128, g = 128, b = 128;  // running-average color (gray = unobserved)
};

class TsdfVolume {
public:
    int   res;            // voxels per axis (e.g. 256)
    float voxel_size;     // meters per voxel
    float origin[3];      // world-space center of volume (meters)

    std::vector<TsdfVoxel> voxels;

    TsdfVolume(int res, float voxel_size_m);

    void reset();

    void setOrigin(float x, float y, float z);

    /**
     * Integrate one depth frame.
     *
     * @param depth_mm    raw depth in millimeters (uint16, row-major, width x height)
     * @param confidence  per-pixel confidence 0-255 (uint8, same layout)
     * @param width       image width
     * @param height      image height
     * @param fx fy cx cy camera intrinsics (pixels)
     * @param T           4x4 row-major world-to-camera matrix
     */
    void integrate(
        const uint16_t* depth_mm,
        const uint8_t*  confidence,
        int width, int height,
        float fx, float fy, float cx, float cy,
        const float* T,
        const uint8_t* color_nv21,   // NV21 color image (Y plane then VU interleaved)
        int color_width, int color_height,
        float color_fx, float color_fy, float color_cx, float color_cy
    );

    /**
     * Extract mesh via Marching Cubes.
     * Returns interleaved [x,y,z, nx,ny,nz, ...] in meters.
     */
    std::vector<float> extractMesh() const;

    inline TsdfVoxel& at(int x, int y, int z) {
        return voxels[z * res * res + y * res + x];
    }
    inline const TsdfVoxel& at(int x, int y, int z) const {
        return voxels[z * res * res + y * res + x];
    }

    inline bool inBounds(int x, int y, int z) const {
        return x >= 0 && x < res && y >= 0 && y < res && z >= 0 && z < res;
    }

private:
    float truncation() const { return 0.045f; }   // 45mm: covers ARCore ML depth noise at 20-50cm range
    float maxWeight()  const { return 64.0f; }
};
