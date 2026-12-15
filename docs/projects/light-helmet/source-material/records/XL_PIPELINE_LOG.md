# XL Tomahawk — Pipeline Log

**Started:** 2026-07-28
**Goal:** bring the Tomahawk **XL** (from a Creality handheld scan) to the same "ready to seat + raycast" state the Medium model reached, so the validated fitment pipeline can run on it.
**Context:** The Medium fitment maps (Config A CONTACT_ROBUST / Config B HARDWARE_SIMPLE) were **team-validated on the real helmet + headform** — that pipeline is the reference. XL reuses its station scheme, L/R convention, and notation.

---

## 1. Intake — what the scan is
Delivered as `00_source_scan/` in four formats (all identical: **191,928 verts / 380,503 faces**): `.asc` (point cloud), `.obj`, `.ply`, `.stl`. No color/texture.

- **Scale:** mm, correct (bbox 261 × 348 × 261 mm; the 348 axis includes the facemask). No 1000× problem.
- **Normals:** winding-consistent (good scan).
- **Topology:** NOT watertight — Euler −249, 3,849 open boundary edges, one 8-face floating-junk fragment.
- **Content:** clean exterior shell; **interior liner with circular comfort-pad impressions captured** (confirmed by cross-section + ray-crossing test); **facemask present**; holes/dropouts around the front rim.
- **Chosen working format:** PLY (compact, keeps vertex normals). STL avoided as primary.

Full detail: `_assessment/XL_scan_intake_assessment.md`. Renders: `_assessment/xl_iso.png`, `xl_bisect_sagittal.png`, `xl_pX/nX/pY/nY/pZ/nZ.png`.

## 2. Cleanup (`01_cleanup/`)
Two meshes produced from the raw scan:
- **`XL_Tomahawk_Scan_cleaned.ply/.stl`** — facemask **removed** (281,718 faces). Facemask isolated as the largest connected component of thin (≤11 mm local-thickness) faces, dilated, deleted.
- **`XL_Tomahawk_Scan_cleaned_withmask.ply`** — facemask **kept** (380,217 faces). **This is the mesh the pads were painted on.**

Common steps on both: dropped floating junk; light volume-preserving Taubin denoise (λ0.5/μ−0.53, 6 it) — pad impressions preserved; filled only small holes (≤60 boundary edges: scan pinholes/clip holes) so **real openings (crown vents, ear holes, face opening, head opening) were kept**.

**Decision:** keep the facemask. It sits in front of the face opening, outside the head cavity, so it does not clip the head or affect liner-to-head gap measurement — it only adds weight/clutter. Removing it cleanly from a fused scan was error-prone, so the with-mask mesh is the working mesh.

## 3. Paintable export (`02_paintable/`)
The raw scan has no pad structure and no landmarks. Instead of auto-segmenting, we defined stations **by hand-painting** in Procreate. Exported `XL_Tomahawk_paintable.obj` (+`.mtl`, blank white `.png`, `.usdz`) — UV-unwrapped (Smart UV Project) so Procreate strokes bake to a texture. Painting done on the **interior liner** of the with-mask mesh.

## 4. Painted stations (`03_painted_stations/`)
User painted all **19 pad bases**, one color each, and returned a textured USDZ (`painted_XL_from_procreate.usdz`). Parse:
- Extracted the color texture (`procreate_texture/XL_paint_color.png`) and sampled it per face via the mesh UVs (same mesh, same coordinate frame as the with-mask cleaned mesh).
- Matched each face to the legend colors (`XL_station_definitions.json`); filtered paint speckle by keeping each color's **largest connected surface patch**.
- **Result: 19/19 stations found and cleanly segmented**, footprint areas ~1,400–2,100 mm² (consistent circular pads). Saved `XL_painted_stations.json` (per-station centroid, face set, area) + colored `.ply` visualizations.

**Structural change recorded:** the XL jaw = **4 standard circular pads** (JAW-L/-R × UPPER/LOWER), replacing Medium's 2 contoured jaw pads → **19 stations, all circular**. Jaw stock = standard circular (same 8/16 mm + 4 mm shims).

## 5. Anatomical frame + locator (`04_frame_and_locator/`)
No manual markers were needed — the painted pads define the frame:
- UP = toward crown (C13/C14); FRONT = C11/C12 minus C01/C02; **wearer_left = cross(up, front)**.
- Canonical wearer sides assigned **geometrically** (not from paint labels): odd C + JAW-L = **WEARER RIGHT**, even C + JAW-R = **WEARER LEFT**, C13/14/15 = **CENTERLINE** — the **same convention validated on Medium**.
- Anatomical marker points (H_UP, H_FRONT, H_EAR_LEFT, H_EAR_RIGHT) derived as shell points along the frame axes (for seating).
- Built `XL_Tomahawk_station_locator.blend` + 6 labeled renders (cavity/iso/front/wearer_left/wearer_right/crown) — every pad shown with ID + canonical side, plus the 4 markers and WEARER LEFT/RIGHT arrows (mirrors the Medium locator).

Files: `XL_anatomical_frame.json`, `XL_station_canonical_sides.csv`.

## 6. Confirmed settings
- **Scale:** use as-is (scan mm accepted).
- **Jaw pads:** standard circular stock, same as comfort pads.
- **Frame:** pad-derived (manual markers not required; can be added later if desired).

---

## Status
`XL_STATIONS_PAINTED_AND_FRAMED — READY_FOR_SEATING_AND_RAYCAST`.

## Not done yet / next steps
1. **Seat the XL on the NOCSAE Medium headform** using the pad-derived frame (align helmet frame → headform frame). Bigger helmet on same head → larger raw gaps expected.
2. **Raycast** each painted footprint inward (local liner normal toward the seated head) to get per-station gap fields — the XL equivalent of Raycast Test 1A.
3. Then the existing stages: pad-stack simulation → pose refinement → **XL fitment maps** (19-station template; note the 4-circular-jaw layout differs from the Medium map).
4. Optional cross-check: register XL shell to the Medium model to independently confirm the painted layout + frame.

## Caveats
- Frame axes come from painted pad centroids; small painting inaccuracies propagate to the frame. Good enough for seating; can refine with markers or Medium registration.
- A few medium-size holes remain at former facemask clip sites (left open to avoid distorting the shell); not in pad regions.
- No compression/pad-thickness/comfort conclusions yet — geometry-prep stage only.

---

## Update 2026-07-28 (b) — locator corrected + JAW-R open issue

- **Locator rebuilt on the with-mask mesh** (`XL_Tomahawk_Scan_cleaned_withmask.ply`) so the facemask is present (earlier version wrongly used the facemask-removed mesh). The 4 anatomical markers are now **Empty Plain Axes** objects (collection `LANDMARKS_pad_derived`), matching the Medium landmark scene. Builder: `04_frame_and_locator/build_xl_locator.py`.
- **JAW-R dip — OPEN ISSUE (not yet fixed).** Diagnosis: the JAW-R pad location is a badly-captured scan region — a ~147-edge open hole + non-manifold folds + ~864 degenerate sliver faces + a see-through gap to the cavity (facemask visible behind). In-place automated repair (harmonic fill, RBF resurfacing, targeted vertex-lift, cut-and-fill) either barely moved the recess or introduced artifacts, because there is no clean single boundary loop to patch. JAW-L (mirror pad) is clean (recess ≤2 mm). **Recommended fix: reconstruct JAW-R by mirroring the clean JAW-L surface across the pad-derived mid-sagittal plane** (helmet is bilaterally symmetric) — pending user go-ahead. Alternatives: quick re-scan of the jaw, or (since jaw pads are uncalibrated) define the JAW-R footprint on a mirrored reference at raycast time. Diagnostic render: `_assessment/xl_jawR_verify_before.png`.

---

## Update 2026-07-28 (c) — pad display as patches + JAW-R decision = exclude from raycast (option C)

- **Pad locations now displayed as coloured surface PATCHES** (the actual painted footprint faces), matching the Medium `PS-*_patch` style — no spheres. Coloured by canonical side (blue=WEARER LEFT, red=WEARER RIGHT, grey=CENTERLINE), offset 1.5 mm toward the cavity so they read clearly on the interior liner. Scene also has: `PAD_LABELS`, `PAD_NORMALS` (single-arrow empties = inward raycast direction, like Medium `PS-*_normal`), `LANDMARKS_pad_derived` (4 **Empty Plain Axes**: H_UP/H_FRONT/H_EAR_LEFT/H_EAR_RIGHT), WEARER L/R arrows, and the with-mask shell (facemask present). Builder: `04_frame_and_locator/build_xl_locator.py`; scene: `XL_Tomahawk_station_locator.blend`.
  - Note: the earlier sphere markers were only ever visualization geometry; raycasting uses the mesh + footprints, never the locator objects. Patches remove any ambiguity and match Medium.
- **JAW-R dip decision = OPTION C (no mesh edit).** We will NOT mirror or patch the mesh. Instead, at the raycast stage the **JAW-R footprints must exclude the defective surface** (the ~147-edge hole + non-manifold folds + ~864 degenerate slivers): restrict JAW-R sampling to valid, manifold, non-recessed faces (e.g., drop faces flagged degenerate/near-hole, or cap ray length / discard rays whose origin lies in the recessed pocket). This keeps the dip from corrupting the JAW-R gap field without altering the scan. Recorded as a REQUIRED handling step for the XL raycast; JAW pads remain uncalibrated regardless.

---

## Update 2026-07-28 (d) — headform seated into XL helmet

Seated the NOCSAE Medium headform into the fixed XL helmet (`05_seating/`, from `seat_xl_headform.py`,
adapted from Medium `search_static_pose.py`). Frame-aligned reference pose (det(R)=+1, no mirror) +
seat-height/pitch family. Reference pose: crown gap 11.8 mm, 4033 head/liner overlaps (expected
uncompressed-liner intersections, same phenomenon as Medium's 3702). Deliverables: `XL_Tomahawk_seated.blend`,
`xl_seated_front/iso/sagittal_cutaway.png`, `XL_seating_candidates.json`. **Units: headform is in metres,
XL scan in mm -> headform scaled x1000.** Next: XL gap raycasts (painted footprints, inward normal,
excluding JAW-R defect) -> then the pose optimisation for the "perfect" seat family.

### Code reusability verdict (Medium seating code -> XL)
- **Reusable (algorithm):** frame-alignment rotation `B_target @ B_source^T`; pitch/translation
  parametrization; `BVHTree.overlap` exact triangle-collision backend; grid-search + sanity checks
  (front/up dot, L/R non-swap, crown-above-head); proximity KDTree ranking. Ported directly.
- **Had to be rewritten (inputs/plumbing):** (1) input is a single fused PLY, not the Medium GLB with
  hierarchy; (2) `HELMET_ROOTS`/`descendants()` hierarchy assumption gone; (3) no marker empties — XL
  frame is pad-derived from the painted pads, fed via `XL_anatomical_frame.json`; (4) **metres->mm unit
  reconciliation (x1000)**; (5) motion inverted (fixed helmet, head moved in). Verdict: the MATH was fully
  reusable; the DATA BINDING was not — it had to be adapted to a raw scan with no embedded structure.

---

## Update 2026-07-28 (e) — RIGID SEATING CORRECTION (retracts (d)'s "expected overlaps")
Update (d) wrongly called the head/liner overlaps "expected foam compression, like Medium." RETRACTED:
XL has no modeled foam, so the scanned surface is the rigid liner and the overlaps are real penetration;
the count is not comparable to Medium's, and the "11.8 mm crown gap" (whole-mesh extent) is meaningless.
Pose relabelled `FRAME_ALIGNED_ORIENTATION_SEED / RIGID_INVALID`. Built structural mask (facemask + JAW-R
excluded) + exact rigid/containment/footprint-gap checks; searched translation+pitch. **No anatomically-
valid rigid-feasible pose exists** — head penetrates crown (34 mm) + occiput (16-28 mm); zero-penetration
only at a non-physical pose (fore+43, down-45, pitch+16). Likely a ~16 deg pitch bias in the pad-derived
frame and/or unreliable scanned crown/rear inner surface. Did NOT proceed to pad-stack. See
`05_seating/XL_SEATING_RIGID_CORRECTION.md`.

---

## Update 2026-07-28 (f) — MARKER-CALIBRATED SEAT WORKS (retracts (e)'s "no valid pose")
User placed the 4 helmet H_ + 4 headform P_ markers in `XL_marker_placement.blend`. Marker-calibrated
seat (R=B_h@B_p^T, ear-midpoints aligned, no scale, det R=1): **crown & rear penetration = 0** (was
34/16 mm on the pad-derived frame), head contained, all 17 non-JAW-R footprint gaps positive (2.8-33mm),
residual only shallow side/temporal grazing (~5.5 mm, ~497 pairs, likely scan noise/tight temporal fit).
=> a valid seat exists; (e)'s negative finding is retracted (pad-derived frame had a pitch bias).
Status `XL_SEATED_MARKER_CALIBRATED — NEAR_RIGID_FEASIBLE`. See `05_seating/XL_SEATING_MARKER_RESULT.md`.

---

## Update 2026-07-28 (g) — MARKER ROTATION FORENSIC CORRECTION (invalidates (f))
User flagged the (f) marker seat as grossly mis-rotated (~58 deg about the lateral axis). Confirmed & fixed.

**INVALIDATED from (f):** `XL_SEATED_MARKER_CALIBRATED`, `NEAR_RIGID_FEASIBLE`, the 497-pair reading, the
5.5 mm side-grazing reading, ALL marker-pose gap values, and the local translation refine. Root cause:
the frame builder used **FRONT-priority Gram-Schmidt**, but the helmet's raw FRONT/UP are only **33.94 deg**
apart (H_FRONT sits high/forward, near-collinear with UP) -> GS moved helmet UP by **56.1 deg** -> R was
**58.6 deg** wrong. (Headform FRONT/UP = 93.42 deg, fine.)

**Diagnosis of H_FRONT:** ear/FRONT = 92.4 deg (properly lateral-perpendicular) but FRONT/UP = 33.9 deg
-> H_FRONT is a valid FORWARD-SIGN hint, NOT a full front axis; it is a different elevation landmark than
the headform P_FRONT (a proper front axis). Not a reflection/mismatch requiring replacement.

**Corrected construction (both bodies): ear-axis + UP primary, FRONT for sign only.**
`wl=norm(EAR_L-EAR_R); up=norm(up_hint - (up_hint.wl)wl); front=norm(cross(wl,up)); if front.(FRONT-o)<0: front=-front; up=norm(cross(front,wl)); B=[wl,up,front]`.
Result: det(Bh)=det(Bp)=det(R)=1.0 (no reflection), **R = 1.00 deg about the ear axis**, mapped ear/up/front
errors = 0, front toward face opening = True. Preview (front/side/top, both frames' basis arrows) visibly
confirms crown->crown, face->face, ear axes parallel, no L/R reflection.

**Seed created (rotation-only + ear-midpoint translation, STOP there):**
`05_seating/XL_seed_rotation_corrected.blend` (+ `.json`, `xl_seed_{front,wearer_left,wearer_right}.png`).
Scripts: `marker_rotation_forensic.py`, `make_rotation_corrected_seed.py`, forensic data
`XL_marker_rotation_forensic.json`. Did NOT run collision/containment/gaps/refine/pad selection.

RESULT: **XL_MARKER_ROTATION_CORRECTED_READY_FOR_SEED**

---

## Update 2026-07-28 (h) — SEED RIGHTSIDE-UP ORIENTATION CORRECTION (global, bounded)
The rotation-corrected seed (g) was geometrically upside-down in default (+Z-up) views: the XL scan's
anatomical UP (crown) ran along world **-Z**, so any standard viewport/render read inverted. **Issue was
geometry orientation vs world, NOT just camera.**

Fix: ONE shared rigid rotation `G = T @ Bh^T` (T maps wearer_left->+X, up->+Z, front->-Y; right-handed),
applied about the assembly centroid **identically to every assembly object** (helmet, headform, all 8
markers). `det(G)=1.000` (no reflection). Verified:
- relative helmet<->headform transform max change = **4.6e-5 mm** (preserved exactly);
- marker-relative-to-parent transforms unchanged;
- `det(head 3x3)=1.002`, `det(helmet 3x3)=1.000` -> no handedness flip;
- helmet UP now = (-0.02, 0, 1.00) ~ **+Z**; crown Z=+11 above rim Z=-177.
Acceptance criteria met in the 5 renders (front/both sides/top/iso): crown above rim, facemask forward,
head crown toward helmet crown, chin toward lower opening, left/right unchanged, no mirror.
The headform<->helmet SEATED RELATIONSHIP WAS NOT CHANGED (only a global re-orientation).

Files: `05_seating/XL_seed_rightsideup.blend`, `xl_rightsideup_{front,wearer_left_side,wearer_right_side,top,iso}.png`,
`XL_seed_rightsideup.json`, `rightside_up_correction.py`.
RESULT: **XL_SEED_RIGHTSIDE_UP_READY_FOR_REVIEW**

---

## Update 2026-07-28 (i) — CORRECTED-SEED RIGID SEATING + STATION GAP FIELD (Folder 06)
From the approved rightside-up seed (world wl=+X, up=+Z, front=-Y; helmet fixed, head moves only).
Structural collision = facemask-free cleaned liner (interior intact) in seed frame; facemask excluded
from collision only; JAW-R defect = 3 boundary faces excluded from samples (no radius deletion).
- **Seed audit:** 594 exact triangle pairs, max pen 6.49 mm, **100% at CROWN** (head crown ~6.5mm proud).
- **Local refine (coarse trans ±12/±15/±15 + rot ±5/±3/±3, poses independent):** PRIMARY = seed + (front
  -5mm, up -15mm, **no rotation**) -> **0 triangle pairs, 0 penetration**. Corrected orientation needed
  only a small drop. No fallback justified.
- **Gap field (475 rays, 19x25):** all stations 25/25 valid, coverage 1.0, gaps ~8-47mm, no anomalies
  (C02-type >150mm reject guard active). Origins on interior footprint, local footprint normals toward head.
- **Reopen-validation:** 0 rigid pairs reproduced, 475/475 rays reproduce (medians within 0.5mm), up=+Z.
  (The `world_rightside_up` JSON boolean is a miscoded L/R test; actual orientation correct.)
Outputs in `06_corrected_seed_seating/` (audits, pose CSV/JSON, gap CSVs, `XL_PRIMARY_SEATED.blend`,
8 matched renders incl sagittal+coronal cutaways, `XL_CORRECTED_SEATING_REPORT.md`, 2 scripts).
RESULT: **XL_PRIMARY_RIGID_FEASIBLE_POSE_SELECTED**. Stopped before pad-stack/fitment maps.

---

## Update 2026-07-28 (i) — FINAL PRE-PAD SEATING + CORRECTED GAP FIELD (folder 07)
Corrected the methodological issues in (h). **Collision source fixed & VALIDATED:** XL_RIGID_COLLISION =
with-mask MASTER faces <=5mm from the proven-equivalent no-mask surface (304,045 structural; 76,172
facemask/clips excluded non-destructively; nomask->structural max 2.70mm => no shell/liner/bracket lost).
Prose fix: front=-Y so front=-15 = 15mm REARWARD. Both tied candidates A[0,-5,-15] & B[0,-15,-5]
rigid-feasible (0 pairs). Fine 1mm search + ±1mm/±0.5deg robustness: low-departure poses are FRAGILE
(break under 1mm); FINAL = **[0,-15,+1]** is fully robust (10/10, 0 pairs, cov 0.998). Corrected gap field:
25 farthest-point samples/station, per-sample local smoothed normals, +0.5mm origin offset added back,
19 stations cov 1.0 (JAW-R-UPPER 0.96), gaps 1.2-37mm, no anomalies, JAW-R provisional. Pair asymmetry:
wearer-RIGHT looser ~9.5mm, +3mm lateral makes it worse => **TRUE_SCAN_OR_HELMET_ASYMMETRY** (not forced
equal). JAW-R exclusion via explicit m-face-id mapping (defect faces 47474/302631/304640). Reopen-validation:
0 pairs REPRODUCED, gap medians 0.0mm diff, wearer-left test PASSES (H_EAR_LEFT.x 139.7 > H_EAR_RIGHT.x -77.7).
RESULT: **XL_FINAL_PREPAD_POSE_AND_GAPS_ACCEPTED**. No pad-stack/fitpad-map done. Docs: 07_final_seating_gap_audit/.

---

## Update 2026-07-28 (j) — JAW SEMANTIC CORRECTION + POSE PATCH + PAD CANDIDATES (folder 08)
**Dated correction:** the four prior XL jaw circles (PS-JAW-L/R-UPPER/LOWER) are **Velcro attachment regions**
(renamed *-VELCRO-A/B), NOT independent pads. There are **TWO physical jaw pads**: PS-JAW-L (wearer RIGHT),
PS-JAW-R (wearer LEFT). Physical pad-selection table = **17 units** (15 circular + 2 jaw), not "19 stations".
The C01-C15 footprint identities and gap methodology were NOT invalidated by the jaw correction; the jaw-specific
four-anchor analysis was REPLACED by whole-pad analysis.

**Pose patch (steps 3-4):** full 12-perturbation robustness (both roll/yaw signs) all 0 pairs; the corrected
**bidirectional** lateral sweep (-4..+4) showed imbalance falls monotonically toward -X (9.46mm@0 -> 4.3mm@-4,
still feasible+robust) => **HEADFORM_LATERAL_POSE_BIAS** (prior +3-only test wrongly said TRUE asymmetry). Pose
UPDATED **[0,-15,1] -> [-4,-15,1]**; gaps recomputed (0 pairs). Circular candidates regenerated at new pose:
11/15 WITHIN-reference, shims up to 7 (very loose XL-on-Medium fit). Jaw FBX (tom_jaw.fbx, METERS, 4 comps =
2 pads + 2 liner backings) aligned best-effort but **residuals 50-61mm => LOW_REQUIRES_MANUAL_REVIEW** (no marked
velcro regions). No fitpad-map generated. Outputs in 08_jaw_and_pad_candidates/ (+ renders.zip, 13 PNG verified).
RESULT: **XL_POSE_PATCH_CHANGED_FINAL_PREPAD_POSE**.

---

## Update 2026-07-28 (k) — HARDWARE FEASIBILITY + JAW GATE (folder 09) => XL_HARDWARE_LIMITS_REQUIRED
Corrected Folder-08 overclaims. (1) Pose classification retracted: HEADFORM_LATERAL_POSE_BIAS ->
**SYSTEMATIC_ASYMMETRY_RESPONDS_TO_LATERAL_TRANSLATION / CAUSE_UNRESOLVED**. Two pose hypotheses FROZEN (neither
chosen): POSE_A=[0,-15,1], POSE_B=[-4,-15,1]; both **VALID_ROBUST** (full 13-row exact audit each, all 0 pairs).
Matched gap fields (same 25 sample IDs) + comparison saved. (2) **HARDWARE GATE:** max shim count is UNKNOWN in
all docs (state line 55; Medium 0-3 = analysis bound; README shim-stacking unknown; map notation 1/2/3 not a
confirmed max). Per rule, no max fabricated -> `xl_hardware_questions_for_team.md` created. Stack eval over
plausible <=3 shims across BOTH poses: **7/15 stations NO_PRACTICAL_STACK** (C01-05,C07,C15; gaps 29-37mm exceed
full+3=28mm) -> XL helmet very loose on Medium head, needs unknown shim max OR larger headform. (3) **JAW:**
failed PCA placement discarded; real Medium velcro-region recovery NOT confidently achieved -> MANUAL_REQUIRED;
`XL_JAW_MANUAL_ALIGNMENT.blend` (pads beside + anchors + normals, no seated transform) + instructions; no
XL_JAW_MOUNT_TRANSFER.blend. Jaw stays uncalibrated, no CR, does not block later circular map. renders.zip (4 PNG)
verified. Folders 07/08 not overwritten. RESULT: **XL_HARDWARE_LIMITS_REQUIRED**.

---

## Update 2026-07-28 (l) — HARDWARE-GATE CORRECTION + FULL SENSITIVITY + JAW RECOVERY (folder 10)
Corrected Folder-09 overclaims. (1) Terminology: NO_PRACTICAL_STACK_FOUND -> NO_STACK_WITHIN_PROVISIONAL_0_TO_3_
ANALYSIS_RANGE; "7 stations infeasible" retracted; all "preferred" -> PROVISIONAL_THEORETICAL_STACK_SCREENING
(originals kept). (2) **Auditable** hardware-source evidence table: max shims = NOT_FOUND_IN_SOURCE (only
SUGGESTIVE artifacts); claim now backed by per-source excerpts. (3) inputs_snapshot/ = scratchpad-independent
reproducibility. (4) Two poses FROZEN A[0,-15,1] B[-4,-15,1]; all 26 instances (13 each) VALID (0 pairs);
matched 25 IDs; 9749/9750 rays. (5) Theoretical curves (bound 0-9 from max gap 38.1mm): 6 stations
(C01,C03,C04,C05,C07,C15) need >3 full-pad shims for 50% contact; 50/90/100% are reporting thresholds only;
NO preferences produced. (6) Genuine Medium jaw recovery attempted: pad Plane.004 vs liner Plane.005/009 -> 0
contact at all thresholds 1-8mm (~96mm apart, not a mounted pair) -> 2 velcro regions NOT recoverable. (7)
Fallback XL_JAW_MANUAL_ALIGNMENT_V2.blend (switchable A/B headforms, LOCAL footprint normals not head-centroid,
no guessed transform); no XL_JAW_FRAME_TRANSFER.blend. renders.zip (5 PNG) verified. Generating scripts included.
Folders 07/08/09 not overwritten. RESULT: **XL_HARDWARE_CONFIRMATION_AND_JAW_MANUAL_ALIGNMENT_NEEDED**.
