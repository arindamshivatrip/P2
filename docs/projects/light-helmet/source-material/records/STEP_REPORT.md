# XL-1 - Apache Lightning XL station ray registry

**Date:** 2026-08-24 - **Folder:** `helmet_repo/Apache Lightning/XL/05_station_ray_registry/`

> **STATUS: IMMUTABLE.** No pose, no head, no gap, no pad, no stack, no map in this step.

## 1. What was built

```
rays        500 = 20 stations x 25
frame       XL canonical - origin at the ear-vent midpoint, +X wearer-left, +Y up, +Z front, mm
direction   +winding_normal, asserted dot(D, centroid/|centroid|) < 0 at every ray
origin      face centroid + 0.25 mm along the direction
sampling    systematic on cumulative AREA over Morton(Z-order)-sorted faces in the footprint
            tangent plane. Deterministic, no RNG, byte-reproducible.
inputs      02_canonical_frame/master_verts_canonical_earorigin_mm.npy
            01_cleanup/master_faces.npy
            04_painted_stations/face_station_clean.npy
```

The script refuses to write the registry if the head-ward assertion or any gate fails. It did exactly that on the first run - see section 3.

## 2. L/R footprint mirror error - measured BEFORE the registry was committed

On the Large this error was **4.54 mm**, larger than most of the per-station gaps that registry went on to produce, and it was not discovered until step 7. Measuring it up front is the one change made to the procedure inherited from the Large.

| pair | faces R / L | centroid mirror offset | face mirror median | max |
|---|---|---|---|---|
| FR/FL | 760 / 732 | 2.30 mm | **1.30 mm** | 5.93 mm |
| CR1/CL1 | 639 / 656 | 6.22 mm | **3.15 mm** | 6.57 mm |
| CR2/CL2 | 584 / 630 | 3.35 mm | **2.61 mm** | 5.23 mm |
| CR3/CL3 | 673 / 739 | 4.12 mm | **1.62 mm** | 7.43 mm |
| BR1/BL1 | 574 / 576 | 7.28 mm | **2.13 mm** | 7.19 mm |
| BR2/BL2 | 711 / 725 | 3.58 mm | **1.61 mm** | 2.96 mm |
| JR1/JL1 | 651 / 532 | 2.81 mm | **1.35 mm** | 4.53 mm |
| JR2/JL2 | 770 / 758 | 5.59 mm | **3.01 mm** | 6.12 mm |

```
XL    mean face-mirror median  2.10 mm   max 3.15 mm
Large mean face-mirror median  4.54 mm
```

**The XL paint is materially better than the Large's** - under half the mirror error. A per-station L/R gap difference below its pair figure above is still not resolvable as real asymmetry of either body, but the floor is now about 2 mm rather than about 4.5 mm.

## 3. The gate fired, and what it caught

The first run **refused to write the registry**: JR2 had one sampled ray pointing away from the head. The cause was neither the gate nor the frame. 21 painted faces carry **inverted winding** - their normals sit 145-178 deg from their own station mean normal.

| station | faces | area | pct of station | worst angle |
|---|---|---|---|---|
| CR2 | 1 | 0.139 mm2 | 0.009% | 176.0 deg |
| JR2 | 5 | 6.623 mm2 | 0.329% | 177.2 deg |
| JL2 | 15 | 4.188 mm2 | 0.165% | 178.3 deg |

Total **10.95 mm2 of 40253 mm2 painted - 0.0272%**. These are scan artefacts, not real surface orientation; a pad does not have a patch that faces backwards.

They are **excluded from the sampling population and published**, rather than handled either tempting way:

- **flipping the ray direction** would paper over a mesh defect and make the head-ward gate unfalsifiable from then on;
- **dropping the station** would discard three good pads over 0.027 pct of their area.

The filter is two-pass, because the mean normal used to judge the outliers is itself computed from a population containing them. It is local to the station, so it does not depend on the frame origin.

## 4. Sampler bias

An area-proportional sampler must be judged against the **area-weighted** population mean. Against the face-count mean it correctly reads low, because the small faces along a jagged paint edge are also the steep ones.

```
bias vs AREA-WEIGHTED population   median 0.989   range 0.847 - 1.191
bias vs face-count population      median 0.928   (correct behaviour, wrong baseline)
FPS vs area-weighted (NOT used)    median 1.230   max 1.411
Large reference: area-weighted median 0.911, FPS median 1.603
```

Farthest-point sampling is computed only to show the bias avoided on this asset. It is the sampler that manufactured a completely fictitious Tomahawk C05 footprint defect.

## 5. Footprint classification

**Contoured: JR2, JL2.** Exactly the same two as the Large, with near-identical spread (XL 5.73 / 5.61 mm, Large 5.83 / 5.33 mm). These wrap the mandible corner, so their wide ray divergence - 35.7 and 34.3 deg - is anatomy, not a defect. The robust z is quoted against the flat-seat population and does not apply to them.

**Outliers within the flat seats (abs z > 3.5): ['C4'].**

This agreement with the Large is independent corroboration of the station naming, which the user confirmed on 2026-08-21 and which the pair-separation correlation (0.9989) already supported.

## 6. Verification (`x02`)

Reads only the saved arrays and the source mesh; it does not import `x01`, so a mistake inside `x01` cannot pass it by construction.

```
origin reconstruction error         max 0.0e+00 mm
direction reconstruction error      max 0.0e+00
head-ward dot                       worst -0.6344  (must be < 0), rays failing 0
winding-inverted faces in registry  none
coverage_max / extent               median 0.191   worst 0.216 (JR1)
VERDICT                             PASS
```

Coverage is the check the per-ray assertions miss: a registry can satisfy every one of them and still sample one corner of a pad. Range is 0.159 - 0.216 with no station standing apart.

## 7. Station table

| stn | faces | area mm2 | extent | spread | div max | z(flat) | bias/AW | class |
|---|---|---|---|---|---|---|---|---|
| FR | 760 | 2374.7 | 58.99 | 1.33 | 7.94 | +0.65 | 1.039 | FLAT_SEAT |
| FL | 732 | 2148.7 | 56.52 | 1.19 | 6.58 | -0.22 | 0.877 | FLAT_SEAT |
| C1 | 826 | 2231.1 | 56.80 | 0.97 | 10.02 | +1.98 | 1.191 | FLAT_SEAT |
| C2 | 768 | 2225.1 | 58.17 | 1.06 | 7.07 | +0.09 | 1.039 | FLAT_SEAT |
| C3 | 736 | 2109.0 | 55.96 | 1.18 | 6.21 | -0.46 | 0.917 | FLAT_SEAT |
| C4 | 793 | 2056.4 | 53.75 | 1.49 | 12.97 | +3.87 | 1.002 | FLAT_SEAT |
| CR1 | 639 | 1897.7 | 53.13 | 1.08 | 6.66 | -0.17 | 0.847 | FLAT_SEAT |
| CR2 | 584 | 1641.1 | 52.53 | 1.04 | 5.34 | -1.01 | 0.934 | FLAT_SEAT |
| CR3 | 673 | 1803.2 | 53.96 | 0.79 | 5.79 | -0.73 | 0.914 | FLAT_SEAT |
| CL1 | 656 | 1963.9 | 51.86 | 0.85 | 5.93 | -0.63 | 0.988 | FLAT_SEAT |
| CL2 | 630 | 1951.5 | 53.50 | 1.18 | 6.78 | -0.09 | 0.991 | FLAT_SEAT |
| CL3 | 739 | 2117.0 | 58.57 | 1.67 | 10.42 | +2.24 | 1.061 | FLAT_SEAT |
| BR1 | 574 | 1715.1 | 51.61 | 1.27 | 11.78 | +3.11 | 0.966 | FLAT_SEAT |
| BR2 | 711 | 1744.3 | 50.82 | 1.22 | 5.83 | -0.70 | 1.050 | FLAT_SEAT |
| BL1 | 576 | 1740.1 | 49.52 | 1.04 | 8.88 | +1.25 | 1.036 | FLAT_SEAT |
| BL2 | 725 | 2147.9 | 55.01 | 1.12 | 7.92 | +0.64 | 0.962 | FLAT_SEAT |
| JR1 | 651 | 1748.0 | 51.24 | 1.33 | 8.68 | +1.13 | 1.014 | FLAT_SEAT |
| JR2 | 770 | 2007.9 | 53.18 | 5.73 | 35.65 | +18.38 | 1.031 | CONTOURED |
| JL1 | 532 | 2077.1 | 54.55 | 0.88 | 6.03 | -0.57 | 0.904 | FLAT_SEAT |
| JL2 | 758 | 2542.2 | 60.01 | 5.61 | 34.26 | +17.49 | 0.931 | CONTOURED |

## 8. What this does NOT establish

- **No distances are stored here.** Downstream measures gaps as ray `t_hit`, which is not comparable to point-to-surface or point-to-vertex. Mixing the two is a category error.
- The registry describes the **shell only**. It says nothing about any wearer, and nothing about whether the XL fits anyone.
- The station **names** are inherited from the Large and confirmed by the user (2026-08-21); the geometry above corroborates them but does not independently prove the pad-part mapping.
- The 2.10 mm mirror figure is a property of the **paint**, not of the shell. It bounds how finely L/R gap differences can be read; it does not certify the shell is symmetric.
- **Pad hardware for the XL is unverified.** The 3.16 mm half-pad floor carried through the Large work is SUBSTITUTED data (Creative Foam 8 mm, not the specified WeeTect pad), and AL-3 standoff 0.0 is known wrong with no corrected value. Both bind at the prescription step, not here.

## 9. Renders

`renders/XL_RAYS_SAGITTAL.png`, `_FRONT`, `_REAR`, `_TOP` - every ray as a 40 mm rod, coloured by station, over the shell cut to its wearer-right half. A registry can pass every numeric gate and still point at the wrong surface; this is the check no assertion covers.
