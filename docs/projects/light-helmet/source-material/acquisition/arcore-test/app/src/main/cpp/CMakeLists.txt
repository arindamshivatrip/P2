cmake_minimum_required(VERSION 3.22.1)
project("tsdf_native")

add_library(
    tsdf_native
    SHARED
    tsdf_volume.cpp
    marching_cubes.cpp
    jni_bridge.cpp
)

find_library(log-lib log)

target_link_libraries(
    tsdf_native
    ${log-lib}
)

target_compile_options(tsdf_native PRIVATE -std=c++17 -O2 -ffast-math)
target_include_directories(tsdf_native PRIVATE ${CMAKE_CURRENT_SOURCE_DIR})
