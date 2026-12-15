# LIGHT Helmets — head-geometry acquisition prototypes

## Scope

This is a companion track, not evidence that the production fitment system was validated through a phone scan. The core pipeline can consume a head mesh; these experiments explore practical ways to acquire one.

## Android / ARCore prototype

The `LIGHT Internship Tests/ARCORE TEST` source tree is an Android proof of concept named **LIGHT Head Scanner**. Its technical components show a concrete acquisition pipeline:

- Kotlin application code using ARCore and depth data.
- OpenCV marker recognition and `solvePnP` to establish a head origin and scale reference.
- A 128³ voxel TSDF volume at 5 mm resolution within a 640 mm cubic capture region.
- Marching Cubes extraction to convert the accumulated field into a mesh.
- Coverage guidance with a finish threshold at 70% and 360-degree coverage zones.
- OBJ export to `Downloads/LightHeadScans`.

Key source files include `MainActivity.kt`, `MarkerDetector.kt`, `CoverageTracker.kt`, `TsdfVolume.kt`, `tsdf_volume.cpp`, and `marching_cubes.cpp`. Iterative `head_scan_*.obj` outputs, scan logs, and a headform-comparison folder provide useful process evidence.

### Best way to write about it

Describe it as an attempt to lower the friction of capturing a usable head-geometry input. The visible system concerns—reference markers, scale, coverage, volumetric fusion, and export—are more credible than claiming clinical accuracy. Any accuracy statement needs an explicit comparison protocol and result from the source records.

## Photogrammetry experiments

Test 1 and Test 2 are COLMAP-oriented reconstruction experiments. The second test records a successful reconstruction from 58 video frames over roughly 35 minutes and includes very large fused point-cloud and mesh outputs. These make the experimentation tangible, but the raw models and video are unsuitable for routine repository inclusion.

Potential case-study evidence:

- one cleared, anonymized still of the capture setup;
- a light-weight before/after or coverage comparison render;
- a caption explaining why reconstruction quality and alignment mattered to later measurement.

Avoid uploading full raw point clouds, videos, or scans to a public repository. They are both large and likely to carry privacy or confidentiality risk.

## Validation-oriented assets

The `HeadformComparison` folder contains reference-aligned geometry and a deviation-colored point cloud. These are promising internal review assets because they make alignment error visible. They still require an inspection and clearance pass before public use; color alone does not explain the metric, threshold, or source/target direction.

## Relationship to the fitment story

The strongest narrative connection is a closed loop:

1. Capture or import head geometry.
2. Normalize it against the helmet’s canonical reference frame.
3. Search and verify a seated pose.
4. Sample station gaps with a locked measurement instrument.
5. Produce a qualified pad-and-shim candidate for review.

The prototype belongs at the start of that loop. Keep it visually and rhetorically separate from the later geometry and padding validation so a viewer does not infer that ARCore capture itself certified a helmet fit.
