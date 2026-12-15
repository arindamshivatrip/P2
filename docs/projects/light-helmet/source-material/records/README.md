# Apache Lightning — Large

Scan-to-stations work for the Apache Lightning liner in the LIGHT shell. Laid out in numbered stages
matching the XL and Large Tomahawk pipelines, with each stage's build script sitting beside its own
output.

> ## The current file is `LIGHTNING_LARGE_MASTER.blend`
> Everything else is either an input to it or a record of how it was made. Open that one.

**Status: READY TO SEAT.** Cleaned, canonicalised, stations recovered, landmarks placed. The next
step needs a **head scan** (bare-headed, ears visible) — not more helmet work.

## What's in the master

| | |
|---|---|
| shell | 156,899 verts / 315,301 faces, canonical frame, origin at the helmet ear midpoint |
| frame | **+X wearer LEFT, +Y up, +Z front**, right-handed, mm (`TOMAHAWK_CANONICAL_FRAME_V1`, reading A) |
| stations | **20**, as per-face material slots `STN_*` |
| landmarks | 12 ear-ring points + 5 bar/opening datums, all parented to the shell |

**Stations** — 14 round + forehead pair + jaw set, matching Kodiak's spec (2026-08-17):

```
round (14)  C1 C2 C3 C4   CR1 CR2 CR3 BR1 BR2   CL1 CL2 CL3 BL1 BL2
forehead    FR FL
jaw         JR1 JR2 JL1 JL2
```

Suffix **R = wearer RIGHT** (page-left on the printed map), **L = wearer LEFT**. C = crown row,
B = back row, J = jaw, F = forehead.

**Landmarks** — `lEAR1`+`.001`–`.005` (wearer left), `rEAR1`+`.001`–`.005` (wearer right),
`H_EYE_BAR_LEFT` / `_RIGHT` / `_CENTER`, `H_LOWER_BAR_CENTER`, `Opening_Center_TOP EDGE`.
Names follow the existing Tomahawk assets exactly.

## Stages

| folder | what |
|---|---|
| `00_source_scan/` | the original scan, untouched |
| `01_cleanup/` | floater/sliver removal, hole filling, artifact patch |
| `02_canonical_frame/` | sagittal plane, orientation, ear-midpoint origin, scale, `transform_convention.json` |
| `03_paintable/` | the Procreate model, the 20-colour palette, and the **readback arrays** |
| `04_painted_stations/` | paint readback, UV-bleed cleanup, station geometry |
| `05_landmarks_and_datums/` | ear rings and bar datums |
| `06_fitment_map/` | named blank fitment map + paint key, built on LIGHT's own artwork |
| `_superseded/` | earlier versions, kept rather than deleted |

## The three checks worth knowing

The lateral axis is confirmed **three independent ways**, which is why wearer side is not in doubt
here:

| method | residual |
|---|---|
| sagittal symmetry plane (mirror fit, 157k verts) | **0.889 mm** median |
| traced ear axis vs +X | **0.70°** |
| eye-bar chord vs +X | **0.55°** |

Station geometry corroborates it too: mirror pairs agree to **5.8 mm worst case**, and C1–C4 sit
within **1.3 mm** of the sagittal plane.

## Things to carry forward

- **2 non-triangular faces** remain (one 5-gon, one 31-gon) from artifact edits. Harmless for review;
  triangulate before freezing a ray/sample registry.
- **`face_station_index*.npy` in `04_painted_stations/` is stale** — later mesh edits shifted face
  indices. Station identity lives in the **material assignment** on the master, which survives edits.
  Read it from there.
- `JR2` / `JL2` are ~1.7× the area of the other stations (~2,700 mm² vs ~1,600–1,900). Consistent
  with the jaw teardrop being a physically larger pad, but unconfirmed.
- Scripts are a **record of what was run**, not a turnkey pipeline. Their paths were rewritten for
  this layout and all 20 compile, but they executed against the flat layout and each depends on the
  stage before it.

## Not done, and not helmet work

Pad **compression** data is still missing (Kodiak gave WeeTect 16 mm / 8 mm, but not compressed
heights or which workbook rows). That is the input the XL failure turned on, and no fitment map for
this helmet should be issued without it.
