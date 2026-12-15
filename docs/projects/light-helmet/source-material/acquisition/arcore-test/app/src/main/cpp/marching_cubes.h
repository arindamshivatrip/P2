#pragma once
#include "tsdf_volume.h"
#include <vector>

/**
 * Run Marching Cubes on a TsdfVolume.
 * Returns interleaved [x,y,z, nx,ny,nz, ...] floats (meters).
 * Positions are in world space (using volume origin + voxel_size).
 */
std::vector<float> marchingCubes(const TsdfVolume& vol);
