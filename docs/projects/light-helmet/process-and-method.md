# LIGHT Helmets — process and method

## System objective

The fitment workflow converts a head scan and an interior helmet scan into a per-station pad-and-shim candidate. Its core design principle is traceability: geometry, orientation, station identity, rays, search constraints, and output maps are saved so a reviewer can test or reproduce the result.

The project has more than one model-specific implementation. Do not collapse their parameters into one universal specification. Apache Lightning uses 20 stations, whereas the Tomahawk XL record uses 19 circular stations after a jaw-layout change; other project summaries describe a 17–20-station range.

## Seven-stage public-level explanation

1. **Capture and intake.** Import the head and helmet scans, preserve the original source scan, confirm units, inspect topology, and identify scan gaps or disconnected artifacts.
2. **Cleanup and repair.** Remove floating debris, repair only safe local scan defects, and keep meaningful openings such as vents, ear openings, and the face opening. The original is retained rather than overwritten.
3. **Canonical geometry.** Establish a reproducible, right-handed helmet frame. This prevents a later map from silently swapping wearer left/right or flipping front/back.
4. **Station definition.** Translate physical pad locations into named, reviewable regions on the liner. In several assets this was done through a paintable export and texture readback rather than an untraceable automatic segmentation.
5. **Head–helmet seating.** Search an anatomically constrained pose family instead of treating an initial visual placement as truth. Rigid intersections, containment, bilateral behavior, eye/face-mask geometry, ears, and posture are separate checks.
6. **Per-station measurement.** Cast deterministic rays from validated station footprints toward the seated head, preserve ray identities, and measure the headward hit distance. These `t_hit` gaps drive the padding calculation.
7. **Candidate map and review.** Convert gaps into legal pad/shim stack options, generate forms/maps, preserve alternate candidates where useful, and block publication when validation gates fail.

The public-facing seven-stage wording should remain at this level. The sections below retain enough technical specificity for a serious case study without inventing a safety approval.

## Apache Lightning asset preparation

### Large shell

The Large Apache Lightning repository describes an original scan followed by cleanup, frame normalization, a paintable export, station readback, landmark placement, and fitment-map graphics. Its designated master is `LIGHTNING_LARGE_MASTER.blend`; the other files are inputs or provenance records.

The documented canonical convention is millimetres, right-handed, with **+X wearer left, +Y up, and +Z front**. The origin is the helmet ear midpoint. Three independent checks support the lateral orientation: sagittal symmetry, traced ear axis, and eye-bar chord. The report records a 156,899-vertex / 315,301-face shell and 20 stations:

- Crown / upper row: `C1`–`C4`, `CR1`–`CR3`, `CL1`–`CL3`.
- Back row: `BR1`, `BR2`, `BL1`, `BL2`.
- Forehead: `FR`, `FL`.
- Jaw: `JR1`, `JR2`, `JL1`, `JL2`.

`R` and `L` mean wearer right and wearer left respectively; that is intentionally different from a viewer’s left/right in a printed map. The Large record further keeps twelve ear-ring points and five bar/opening datums parented to the shell.

Important technical caveats remain visible in the source: two non-triangular artifact-edit faces should be triangulated before freezing a sample registry; older array-based station indices became stale after mesh edits; jaw pads were physically larger in the geometry but that interpretation was not confirmed; and pad-compression inputs were incomplete.

### XL shell

The XL Lightning pipeline uses the same canonical concepts and station vocabulary. Its station-ray registry reports 500 deterministic rays (20 stations × 25 samples). The report compares mirror behavior with the Large shell and is useful evidence of the validation style, not proof that the two size models are geometrically identical.

## How station identity was made inspectable

The archived workflow commonly made an OBJ/texture package for visual station painting, then read the returned color texture back onto the mesh. This protects a key human judgement—the physical pad location—while retaining a machine-readable station definition.

For the Tomahawk XL, 19 painted station bases were found from a texture export. The record says the painted footprints were filtered by retaining each color’s largest connected surface patch, and that all stations were recovered. It also records a crucial product distinction: the XL jaw setup used four standard circular regions rather than the Medium model’s two contoured jaw pads. That change must not be silently transferred to Apache Lightning.

Some later footprint regularization produced clean outer reference boundaries while noting that the exact attachment interface could still be uncertain. A useful practice emerged from that review: preserve an outer visual footprint and use a conservative inset sampling footprint for measurements, particularly near a pad edge, rib, opening, or neighboring station.

## Seating: why the pose search mattered

The head cannot simply be dropped into the scan and accepted because it “looks aligned.” The record contains several rejected and corrected seat interpretations. The system therefore treats seating as a constrained search rather than an artistic placement.

The broader project account describes replacing a coordinate-descent solver that stalled at its first iteration with a derivative-free four-axis grid search over 52,052 poses. The search evaluates a family of rotations and translations while holding the helmet frame stable. An important implementation insight was that moving the head versus moving the query points can be expressed equivalently; this made the search tractable while preserving the measurement logic.

The XL Tomahawk reports show the checks expected around a candidate seat:

- exact or dense rigid-intersection checks rather than assuming liner intersections are “foam compression”;
- containment and anatomical plausibility checks;
- ear openings and eye / facemask visibility checks treated independently;
- bilateral station comparison rather than a single aggregate score;
- perturbation tests so a barely feasible pose is not overinterpreted;
- a frozen candidate record before later comparisons can bias selection.

One manual-holdout comparison initially favoured a human-selected pose after a tiny local correction. A later automatic-optimizer report overturned that conclusion after the eye test became a visibility-cone test rather than one grazing ray. The lesson is part of the method: the objective and validation instrument can materially change the answer, so both must be versioned alongside the pose.

## From ray gaps to pad-aware maps

A station gap is measured by casting a known ray from a known station footprint in a known direction into the seated head. The relevant value is the first headward hit along that ray. It is not equivalent to an arbitrary nearest surface distance and cannot be recreated by sampling a different footprint or direction.

The later XL pad-aware optimization replaces “maximize raw clearance” with an objective that tests legal pad stacks: nominal half/full pad thicknesses plus zero to four shims. Its reported protocol preserves the accepted ray set before optimization, uses a deterministic candidate population and targeted densification, then applies hard gates and perturbation validation. The final report records four alternative map families rather than implying one arbitrary numerical optimum.

For a case study, explain the output as a **reviewable prescribed stack per station**, with each decision traceable back to a pose, a station region, and a ray field. Never strip away the physical-validation step.

## Inputs that constrained confidence

- Head scans may use hair compression or balaclava approximations.
- Real helmet scans can have holes, non-manifold zones, facemask clutter, or distorted local surfaces.
- Pad compression, compressed height, stock/hardware specification, and the exact relevant workbook rows were not consistently available in the archive.
- Some padding floors used a substitute foam source rather than the specified material; record that substitution when it affects a result.
- Mirror pairs are not necessarily exact mirrors on scan-derived geometry. Per-station decimals finer than the observed mirror error should not be sold as physically stable.

## Result language to reuse

Good: “The pipeline generated a reproducible computational candidate, checked against explicit geometry and station-level gates.”

Avoid: “The model proved a safe fit,” “the output was validated on people,” or “the system automatically fits any helmet.”
