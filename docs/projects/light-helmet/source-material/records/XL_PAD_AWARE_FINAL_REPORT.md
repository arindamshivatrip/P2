# XL Pad-Aware Automatic Final Seat and Fitpad Map Generation

**Purpose:** the terminal XL computation. Correct the two Folder-21 objective flaws (raw-clearance maximization
rewarded floating poses; the forward basin was under-explored), re-drive the blind automatic search with a
**pad-aware** objective, gate it, select and freeze ONE final seat, regress it against the manual holdout M,
and emit physically-buildable fitpad maps.

## Conclusion
# XL_AUTOMATIC_FINAL_SEAT_AND_MAPS_READY
The pad-aware optimizer finds a **fully pad-supported, hardware-feasible XL seat on the NOCSAE Medium
headform** — every one of the 15 circular stations has a legal comfort-pad stack **within the confirmed
4-shim maximum**, robust under perturbation. This is a stronger result than the earlier Medium-derived XL
maps, which needed 5+ shims at C01/C03 and were declared hardware-infeasible. The seat measurably **beats
the manual holdout M** on eye visibility, bilateral balance, station support, and hardware ceiling. Four
materially-distinct Pareto pad maps are rendered on the official template; one is the PRIMARY test map.

---

## §3 Authoritative ray set — VALIDATED (`xl_final_ray_identity_validation.csv/json`)
All **375 rays** validated sample-by-sample against the accepted source: accepted per-sample directions were
**reconstructed from the footprints by `m_face_id`** and compared to the ray set — **max angular difference
0.000°, max origin displacement 0.000 mm** — and the accepted **POSE_A gap medians were reproduced to
0.005 mm**. The ray set is the accepted one; optimization proceeded (no silent reconstruction of a different set).

## §2 Pad-aware objective (replaces raw-clearance maximization)
Every candidate pose is scored **through the comfort-pad system**, not by rigid clearance. At each station the
rigid gap is bridged by an enumerated legal stack — half(8 mm)/full(16 mm) + 0–4 shims(4 mm each) — classified
by required compression against the 8.0476 kPa within-reference bands (half 2.20–4.55 mm, full 6.89–8.83 mm)
into BELOW / WITHIN / ABOVE, with rigid-interference (4·shims > gap) and no-contact (nominal < gap) rejected.
A pose is feasible only if **every station has ≥1 legal stack ≤4 shims**; it is rewarded for within-reference
support, eye-cone visibility and perturbation robustness, penalized for bilateral tendency. **A large rigid
gap bridged by a legal stack is not "floating"** (the Folder-21 flaw); **a small gap needing excessive
compression is not good.** Clearance enters only saturated (a rigid-safety floor), never as an unbounded maximize.

## §4 Folder-21 population rescored (`xl_folder21_population_pad_aware_rescore.csv`)
The full 1536-candidate global population + AUTO_A/B/C were re-evaluated under the pad-aware objective.
**AUTO_B and AUTO_C are identical transforms** — treated as one pose. Under the pad-aware objective AUTO_B/C's
15.5 mm "clearance win" collapses (it is a loose seat, not a good one); the natural, well-supported poses rank highest.

## §5 Targeted densification (`xl_targeted_densification_population.csv`)
Deterministic Sobol (fixed seed 777), **2048 candidates**, three regions, M never injected and never used as a seed:
- **Region A** around AUTO_A (local ±5/±8/±5 mm, ±6/±3/±3°), 512
- **Region B** around AUTO_B/C, same local bounds, 512
- **Region C — the previously-missed forward basin** (lateral −15..+10, front **+8..+30**, up −15..+12,
  pitch −15..+15, roll/yaw ±4), 1024, **not initialized from M**
**248 candidates were pad-aware-feasible** (0 unsupported stations + rigid-valid + anatomically plausible).

## §6–§7 Refinement and hard gates (`xl_pad_aware_refinement_history.csv`, `xl_pad_aware_finalist_comparison.csv`)
Six diverse basins refined (2/1/0.5 mm, 2/1/0.5° passes, boundary-extending once). Finalists dense-validated
against **all hard gates**: zero rigid intersections; perturbation robustness (12 ±1 mm/±0.5° perturbations,
reporting robust min-clearance requiring the pose stay fully pad-supported, not just non-intersecting);
anatomical placement (face in opening, eyes visible via cones, ears exit the actual opening, lower bar below
mouth, roll/yaw small); and **station support** (every station has a legal ≤4-shim stack, robust across perturbations).

## §11 Selected final seat — FROZEN before M (`xl_automatic_final_seat.json`, sha256 `052e3ba6…`)
**pose = [lateral −5.46, front −24.52, up −3.85, pitch −26.61°, roll +1.24, yaw +0.29] about the headform ear midpoint**
| metric | value |
|---|---|
| rigid intersections | 0 |
| dense min-clearance | 10.2 mm (robust min 9.41 mm) |
| stations pad-supported | **15 / 15** (0 unsupported) |
| within-reference stations | 13 / 15 |
| eye visibility (world / head cone) | **90 % / 100 %** |
| over-32 (unsupportable) stations | **0** |
| bilateral | 4 pos / 2 neg, rms 2.1 mm, mean +0.8 mm (mixed, no severe unilateral bias) |
| on improving boundary | no |

The seat is **loose in rigid terms (≈10 mm liner gap) but properly seated through the pads** — 13/15 stations
sit in the within-reference compression band. This is the honest geometry of an **oversized XL shell on a
Medium head**: the shell itself clears comfortably and the comfort-pad stacks (full/half + shims) take up the
volume at design firmness. The pose is nose-up; the search extended the pitch bound once to −26.6° and
confirmed it is a local optimum (not an improving boundary).

## §12 Regression vs manual holdout M (post-freeze) — `xl_automatic_vs_manual_regression.csv`, `xl_regression_verdict.json`
Evaluated with the **same** pad-aware final evaluator. M's 6-DOF decomposition is lossy (it penetrates); the
valid benchmark is **M's exact TM-mapped seat**.
| | AUTOMATIC final | M (exact valid seat) |
|---|---|---|
| eye visibility (world) | **90 %** | 0 % |
| stations pad-supported | **15 / 15** | 14 / 15 (**C01 gap 32.3 mm → no legal stack**) |
| within-reference stations | **13** | 10 |
| bilateral | 2.1 rms, **4/2 mixed** | 5.9 rms, **6/0 severe unilateral** |
| over-32 | **0** | 1 |
| rigid min-clearance | 10.2 mm | 5.8 mm |
**Verdict: AUTOMATIC_COMPETITIVE_OR_BETTER** — better on eyes, support, within-reference, bilateral and hardware
ceiling; exact reproduction of M was not required and not sought. (M's severe 6/0 unilateral bias and C01
over-ceiling are exactly the failure modes the pad-aware gates screen out.)

## §13 Station feasibility with perturbation gap fields (`xl_final_station_feasibility.csv/json`)
Base + 12 perturbation gap fields recomputed on the authoritative rays; legal stacks enumerated per station;
robustness = a stack legal at base and at both gap extremes. **All 15 stations supported and robust.** The
tightest stations are the front-crown pair **C11 (23.4 mm) and C12 (24.8 mm), which reach the full+4 ceiling** —
feasible but at the hardware limit; all other stations have margin (≤ full+3 / half+4).

## §14 Pareto pad maps (`xl_all_pareto_pad_maps.csv`, `xl_recommended_pad_maps.json`)
Beam search over the 15 stations (Pareto-pruned partial maps, no brute force) produced **189 materially-distinct
complete maps**. Four family representatives are recommended, each a distinct valid map:
| map | within-ref | robust | total shims | bilateral asym | character |
|---|---|---|---|---|---|
| **PRIMARY** (REFERENCE_COMPRESSION-optimal, balanced) | 13/15 | 15/15 | 42 | 2.0 | best all-round: max within-reference at low asymmetry |
| REFERENCE_COMPRESSION | 13/15 | 15/15 | 45 | 5.5 | maximizes within-reference (half-pad heavy) |
| HARDWARE_SIMPLE | 0/15 | 13/15 | **18** | 6.0 | fewest shims (all full pads); trades away within-reference |
| BILATERAL_BALANCED | 1/15 | 15/15 | 22 | **0.0** | perfectly symmetric left/right stacks |
Every recommended map uses **only legal stacks ≤4 shims**. The PRIMARY map is the designated **PRIMARY TEST MAP**;
the other three are **ALTERNATIVE TEST MAPS**.

## §15 Rendered maps (`maps/`)
PNG + PDF of all four on the official Tomahawk template (XL checked; **page-left = wearer RIGHT**; blank = full
pad; HT = half; xN = shims, max x4; **no CR**; legend + candidate notes: *"NOCSAE MEDIUM HEADFORM / AUTOMATIC
PAD-AWARE XL SEATING / MAP CANDIDATE — REQUIRES PHYSICAL HEADFORM VALIDATION"*; jaw note *"EXISTING
MANUFACTURER JAW PADS — CONFIGURATION UNCALIBRATED"*), plus `CONTACT_SHEET.png`.

## §16 Review scene (`XL_AUTOMATIC_FINAL_REVIEW.blend`, `renders/`)
Togglable **AUTOMATIC / M_exact / M_minus2** collections (head mesh, anatomical landmarks, gaze cones,
magenta min-clearance marker), transparent helmet; helmet-local front/side/top/sagittal renders. The final
seat's exact triangle-overlap is re-confirmed (`xl_final_exact_validation.json`).

## §17 Reusable optimizer v2 (`automatic_seating_optimizer_v2/`)
The package is evolved with a **pad-aware primary objective** (`pad_stack_eval.py`): the unbounded
clearance-max is removed; every stage ranks by the pad-aware score and requires full per-station pad support;
AUTO_C is redefined as the max-within-reference pose. All listed submodules retained; `example_xl_config.json`
included. A new size (the Large scan) runs unchanged: `python -m automatic_seating_optimizer_v2.cli --config <cfg> --out <dir>`.

# XL_AUTOMATIC_FINAL_SEAT_AND_MAPS_READY
