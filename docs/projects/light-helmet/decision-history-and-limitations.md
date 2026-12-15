# LIGHT Helmets — decisions, corrections, and limits

## Why this history is part of the project

The unusual strength of this work is not that every early run succeeded. It is that the project preserved failed searches, changed assumptions, and corrected the record when a later check invalidated an earlier conclusion. This document is the guardrail against turning that history into a polished but misleading story.

## Non-negotiable distinctions

| Do not conflate | Why it matters |
| --- | --- |
| Apache Lightning and Tomahawk / Gladiator | They have different shell assets, liner systems, station counts, and jaw configurations. A result for one is not a result for the other. |
| Station paint/footprint and a final pad prescription | A station identifies where to measure; it does not by itself prove pad thickness, compression, or a human fit. |
| Ray-hit gap and closest distance | The ray direction and footprint are part of the measurement instrument. |
| Human visual inspection and validation | Inspection can approve a next experiment; it does not replace rigid, anatomical, or physical-test gates. |
| A candidate map and a production approval | The archive explicitly labels computational outputs as needing physical validation. |
| Headform results and a human fit | Headform geometry is a controlled reference, not an individual wearer. |

## Chronology of consequential decisions

### 1. Preserve the raw scan; prepare a canonical working asset

The Lightning workflows keep the source scan separate from cleanup, framing, paintable export, station readback, landmark, and fitment-map stages. This allowed later defects and assumptions to be located rather than baked into an opaque “final” mesh.

For the Large Apache Lightning asset, the lateral convention was not accepted from a guessed viewport orientation. It was corroborated with mirror symmetry, a traced ear axis, and an eye-bar chord. The ear midpoint became the origin so a seated head and helmet could be compared in one meaningful frame.

### 2. Use texture readback for station definition

Rather than infer pad locations from unlabelled scan geometry, the workflow exported a paintable interior and used color texture readback to obtain named station regions. This kept a human-reviewed physical interpretation while making the region set reproducible.

The cost of that choice is that later mesh edits can invalidate face-index arrays. The Large Lightning record explicitly treats material assignment on the master file—not a stale array—as the source of station identity.

### 3. Do not classify every shell contact as acceptable foam compression

An early XL Tomahawk seating interpretation described head/liner overlaps as expected compression. That conclusion was retracted once the team recognized that the scanned surface had no modeled foam: the intersections were rigid penetration and the whole-mesh crown-gap reading was not meaningful.

This is the right correction to carry forward: the physical layer represented by a mesh must be known before interpreting a collision count. It also shows why “no intersection” and “comfortable pressure” are different tests.

### 4. Correct the marker-frame construction

A later marker-calibrated seat initially appeared promising, then was invalidated when the rotation was found to be grossly wrong about the lateral axis. The source identifies the cause: a front-priority Gram–Schmidt construction was inappropriate because the helmet’s front and up hints were nearly collinear. The revised construction makes ear axis and up primary, then uses the front marker only for forward sign.

The record also includes a right-side-up global reorientation that changed world presentation while preserving the head-to-helmet relationship. This distinction is important: correcting a scene’s orientation for review is not necessarily changing the physical candidate pose.

### 5. Treat local scan defects as measurement constraints

The XL scan had a defective jaw-side region with a large open hole, non-manifold folds, degenerate slivers, and a recessed pocket. Rather than invent a clean mesh from weak evidence, the workflow chose to exclude bad faces from ray sampling. That preserves the scan as evidence and limits the claim to what can actually be measured.

### 6. Correct the station semantics before automation

Several station/footprint experiments discovered that visually convenient regions could be misread as pad bases. A core recurring rule emerged: distinguish the physical pad, its attachment patch, the outer reference boundary, and the conservative measurement area. For circular stations, clean analytical circles can remain useful visual references even if a smaller inset is needed for robust rays. For jaw shapes, manual review remained appropriate rather than pretending a smoothing heuristic made them exact.

### 7. Freeze comparisons and revise the objective when the instrument changes

The XL reports retain multiple candidate-selection phases:

- A manual-holdout comparison judged a manually selected pose most convincing under its then-current measures, while recording its bilateral issue and a limited local refinement.
- A subsequent automatic search was deliberately frozen before the manual pose was loaded, preserving the independence of the comparison.
- Once eye visibility was evaluated as a cone rather than a single ray, the prior manual-pose conclusion changed. The automatic optimizer report therefore declares that its clearance-first objective required revision.
- The next pad-aware optimization was built around legal pad/shim stacks and station feasibility instead of raw clearance alone.

The public lesson is not “automation beat manual judgement.” It is “the team versioned the scoring instrument, preserved the holdout, and changed course when a better test contradicted an earlier answer.”

### 8. Do not present the first physical XL trial as a successful fit

The archive records an XL-for-Ian experiment as physically loose; the wearer used Large, and the earlier rule set permitted too little foam by treating a compression band only as an upper limit. That map is deprecated for physical use. It is valuable evidence of why the pad-aware lower-bound logic was needed, but it is not an outcome to celebrate as a fitting success.

### 9. Keep unresolved input gaps visible

The archive repeatedly notes missing or incomplete pad-compression data. One half-pad floor used substituted Creative Foam data instead of the intended WeeTect specification. A source that lacks the exact material, compressed height, or hardware details should produce a qualified candidate, not a false-precision prescription.

## Known limitations to state near any technical visuals

- **Publication clearance:** availability in the source folder is not clearance for a public portfolio. See the asset register.
- **Confidential / personal data:** scans, names, and individualized seating output should be generalized or omitted unless permission is confirmed.
- **Model specificity:** maps and metrics must name shell family, size, head/headform, and pipeline state.
- **Geometry quality:** holes, topology defects, and symmetry approximations can change the valid sample domain.
- **Measurement precision:** L/R footprint shapes and scan geometry are not exact mirrors. Report useful tolerances, not gratuitous decimals.
- **Physical validation:** candidate stacks need installation, pressure/fit testing, and company sign-off.

## Claim-status legend for future writers

- **Established in source:** directly reported by a dated pipeline report, manifest, or versioned asset.
- **Methodological inference:** a reasonable interpretation of several sources. State it as a design decision, not a test result.
- **Provisional:** deliberately usable for visual review or next-step computation, but not validated as a physical truth.
- **Superseded:** retained because it explains a correction. Do not put it in outcomes without explaining the later invalidation.
- **Requires clearance:** potentially useful public media or model material with no publication authorization recorded here.
