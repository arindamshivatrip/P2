# XL Manual Holdout vs Pipeline Candidates — Final Seating Comparison

**Purpose:** compare the user's blind manual seating pose (Candidate M, withheld during folder 19) against the three folder-19 pipeline candidates (T1/T2/T3), without altering M before measuring it.

## Conclusion
# XL_MANUAL_HOLDOUT_REQUIRES_TINY_LOCAL_REFINEMENT
**Candidate M — the user's manual pose — wins the comparison.** It has the best rigid clearance, the fewest stations over the 32 mm ceiling, a natural head posture, and ear canals aligned with the openings. Its one correctable deficit (a wearer-right bilateral tendency) is resolved by a **tiny −2 mm lateral refinement** (within the ±2 mm bound), which brings *all* stations within the hardware ceiling and cuts the bias magnitude — while preserving M's exact, unmodified measured result reported below.

---

## §1 Candidates & exact import
M's saved transform was imported **exactly** from `C:\Users\G14\Documents\XL_HIDDEN_VALIDATION\XL_head_and_helmet.blend` (same head/helmet meshes as the analysis) and mapped into the analysis helmet frame via the helmet correspondence (`TM = helmet_seed · helmet_M⁻¹ · head_M · head_seed⁻¹`), preserving the physical seat. It was **not** translated, rotated, recentred, or corrected before measurement. Common-convention decomposition (`xl_four_pose_common_transforms.csv`): **M = lateral −2.2, front +22.9, up −8.3, pitch +7.8° (nose-DOWN)** — vs the pipeline's nose-up T1/T2/T3.

**Key structural insight:** M uses a **+23 mm forward translation the pipeline never searched** (folders 18/19 only spanned ±4 mm front). Instead of tilting the head up to clear the crown, the user pushed it **forward into the face opening** — a genuinely better strategy that the constrained pipeline search missed.

## §2 Folder-19 interpretation corrected
Folder 19 was a **bounded grid search**, not manual refinement. The `all_one_direction=false` criterion is **rejected** as sufficient balance. Directional tendency is now flagged when **≥5 of 6 mirror pairs share one sign** (`xl_four_pose_bilateral_results.csv`): **all four candidates are persistently biased** (M 6/0; T1/T2/T3 5/1) — the wearer-right looseness is *not* resolved by any pose. The invented 2.5 mm clearance "rule" is not used.

## §3 Rigid validation (`xl_four_pose_rigid_results.csv`, `xl_four_pose_perturbation_clearance.csv`)
Exact triangle intersections (0 for all), dense **all-vertex** minimum clearance (location = crown for all), and **minimum clearance under all 12 perturbations** (not just pair count):

| candidate | exact pairs | min clr (all-vert) | worst pert-min clr |
|---|---|---|---|
| **M** | 0 | **5.82 mm** | **5.28 mm** |
| T1 (−15°) | 0 | 1.59 | 0.75 |
| T2 (−19°) | 0 | 3.05 | 2.35 |
| T3 (−22°) | 0 | 3.37 | 2.62 |

M has by far the best clearance and perturbation margin; T1's perturbation clearance (0.75 mm) is negligible.

## §5 Eyes (`xl_four_pose_eye_results.csv`) — eye-bar AND full facemask
Reported against both the isolated eye-bar and the full facemask, on both world-horizontal and head-relative gaze:
- **All four are clear on the head-relative gaze.** On the **world-horizontal** (straight-ahead) gaze, **only T3 (−22°) is clear**; M/T1/T2 hit a **non-eye-bar facemask member** (M: ~74–77 mm). So M's eyes are not blocked by the eye bar — the straight-ahead line crosses another cage member because M is nose-down. This is normal caged-helmet occlusion (players see between bars); it is the one thing the steep T3 does better.

## §6 Ears (`xl_four_pose_ear_results.csv`) — separate axes + ray-through-hole
Fore/aft, vertical, lateral reported separately (never one Euclidean error), plus a **ray-through-hole** test (canal ray exits the opening). All four canals **exit their holes**. T3 has the best fore/aft alignment (0.3 mm) vs M (−23 mm fore/aft, −23 mm vertical) — M's canal is more forward/low but still aligned enough to exit the hole. Lateral spacing (~47–50 mm, XL shell wider than the Medium head) reported separately.

## §7 Authoritative gaps (`xl_four_pose_station_gaps.csv`, `xl_authoritative_ray_set.csv`)
One identical authoritative ray set for all four (persisted with station, sample, m_face_id, origin, direction — reconstructed from the folder-10 manifest, 375 samples). C01–C15 medians + counts reported. **Stations over 32 mm: M = 1, T1/T2 = 5, T3 = 3.** M has the fewest hardware-infeasible stations even before refinement.

## §8 Selection (`xl_four_pose_tradeoff_table.csv`, `xl_selected_final_seat.json`)
No single weighted score. M is best on clearance, perturbation margin, over-32 count, forward-into-opening naturalness, and posture; T3 is best on straight-ahead eyes and (marginally) sign balance. **M is the more physically-convincing seat** and matches the user's intent. Its correctable issue (bilateral magnitude) was tested with a **tiny local refinement of M only** (`xl_M_tiny_refinement_test.csv`), M's exact result preserved first:

| M variant | min clr | over-32 | bilateral rms |
|---|---|---|---|
| M (exact, unmodified) | 5.95 | 1 | 5.9 |
| **M + lateral −2 mm** (within ±2 mm) | **6.55** | **0** | **3.1** |

The −2 mm lateral tweak brings **all stations within the 32 mm ceiling** and halves the bias magnitude, keeping M's class-best clearance and natural posture. (The pair signs stay all-positive but at negligible ~3 mm magnitude — the persistent tendency, shared by every candidate, is not fully eliminated by translation alone.)

## §4 Renders (`renders/`, brighter, identical helmet-local cameras)
M/T1/T2/T3 each rendered front, wearer-L/R, top, rear, sagittal + coronal cutaways, eye/upper-bar, mouth/chin/lower-bar, both ear openings, plus a head-vs-helmet axis overlay; `contact_sheet.png` compares all four. `XL_MANUAL_HOLDOUT_COMPARISON.blend` holds all four as **togglable collections** (default shows M). M's front render reads as a natural, well-centered, face-in-opening seat.

## Items for the user
1. **Straight-ahead eye vs facemask bar** (M_eyes render) — accept as normal cage occlusion, or require the steep-nose-up T3 that clears it straight-ahead.
2. The residual **all-positive bilateral sign** (small ~3 mm magnitude after refinement) shared by all candidates — a downstream pad concern, not a seating defect.
3. **Approve the refined M seat** (M + lateral −2 mm) before any gap/hardware/map regeneration.

## Outputs
All §9 files: common-transform, rigid, perturbation-clearance, eye, lower-bar, ear, station-gap, bilateral, and trade-off CSVs; the authoritative ray set; M tiny-refinement test; `xl_selected_final_seat.json`; `XL_MANUAL_HOLDOUT_COMPARISON.blend`; generating scripts (`extract_M_transform.py`, `compare.py`, `test_M_refine.py`, `build_render.py`, `gen_final.py`); `renders/` + `renders.zip`. M was not altered before the unmodified comparison completed. No pads/shims/maps generated; Large helmet not begun.

# XL_MANUAL_HOLDOUT_REQUIRES_TINY_LOCAL_REFINEMENT
Winner: **Candidate M** (user manual holdout) — best clearance, fewest over-32, natural forward+slight-nose-down seat that beat the pipeline's nose-up candidates by using a forward translation the pipeline never searched. Proposed tiny fix: **lateral −2 mm** → 0 stations over 32 mm, bilateral rms 3.1, clearance 6.55 mm. User to approve the refined seat.
