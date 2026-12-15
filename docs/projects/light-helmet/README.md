# LIGHT Helmets — source-gathering package

This package is a durable, source-backed record for a future LIGHT Helmets portfolio section. It is a gathering pass, not a claim that a helmet configuration has been physically approved, commercially released, or cleared for public display.

## What this work was

The materials document a computational scan-to-fitment system developed during a 2026 LIGHT Helmets internship. The system takes a three-dimensional head scan and an interior helmet scan, brings both into an inspectable coordinate convention, seats the head within the helmet, samples gaps at defined pad stations, and produces a candidate pad-and-shim configuration. The adjacent acquisition experiments explore capturing head geometry with an Android device.

The work spans two related but distinct helmet lines:

- **Apache Lightning:** a LIGHT shell with 20 defined stations: 18 discrete EPP comfort pods plus two jaw pads. Large and XL assets were prepared for seating and raycast work.
- **Tomahawk / Gladiator:** an earlier pipeline and XL extension used as a methodological reference and testbed. Its liner and jaw configuration must not be represented as interchangeable with Apache Lightning.

The strongest portfolio framing is therefore: **an auditable 3D measurement and fitment-candidate pipeline, iterated through geometry failures and validation gates.** It is not: “an algorithm that automatically guarantees a safe helmet fit.”

## Public-writing boundary

Every numerical result needs its original scope retained. In particular:

- A ray gap is a ray-hit measurement along a specified station direction, not a generic closest-point distance.
- A predicted map is a **computational candidate**. It still requires a physical trial and company approval before it can be called a fit recommendation.
- Outcomes based on headforms are not evidence of a human fit.
- Scan-derived values can be affected by hair, balaclavas, scan holes, incomplete pad-compression data, and surface artifacts.
- Station footprints, especially irregular jaw footprints, were iterated and in some cases intentionally remained provisional.

The project record itself makes this boundary explicit: it warns against issuing a fitment map before required compression data and against treating a pipeline output as a fit approval. Preserve that language in any future public case study.

## Documentation map

- [Process and method](process-and-method.md) explains the system, its coordinate and measurement rules, and the repeatable stages.
- [Decision history and limitations](decision-history-and-limitations.md) records the consequential corrections, superseded outputs, and remaining uncertainties.
- [Acquisition prototypes](acquisition-prototypes.md) separates the Android/ARCore and photogrammetry work from the core fitting claims.
- [Evidence and assets](evidence-and-assets.md) is the source manifest, selected visual/model catalogue, and publication gate.

## Portfolio-ready evidence already supported by the record

The following statements recur in the local project record and in the previously prepared site copy. Use them only after a final source check during implementation.

- The end-to-end work was built across two helmet families and five shell sizes, with 17–20 stations per shell and nine head–shell seating pairs.
- The workflow covers scan cleanup, a geometry-derived canonical frame, station labeling, seated-pose search, per-station gap measurement, and an automated fitment-form output.
- A stalled coordinate-descent seating approach was replaced by a derivative-free four-axis grid search of 52,052 poses; the cited comparison reduced 141 penetrating points to zero.
- The measurement discipline is deterministic and byte-reproducible, with validation gates intended to block unverified output.
- The Android acquisition prototype used Kotlin and ARCore Depth to capture candidate head geometry.

These are **project-level claims**, not a substitute for the more specific Apache or Tomahawk reports. The full sources and their scope are listed in the evidence register.

## Suggested case-study arc

1. **Problem:** turn variable scan data into an inspectable fitment candidate rather than an opaque one-off model.
2. **System:** show the scan-to-map pipeline as seven linked stages, with the coordinate frame and station registry as the connective tissue.
3. **Hard problem:** seating the scanned head without creating false confidence from collisions, wrong orientation, or an insufficient objective.
4. **Iteration:** show how failed XL seating/frame interpretations and footprint decisions were corrected, retained as evidence, and made reproducible.
5. **Output:** explain the per-station pad/shim map as a candidate instrument with hard gates—not a final human-fit claim.
6. **Acquisition:** optionally show the ARCore scan prototype as an input path, clearly separate from fitment validation.
7. **What remains:** physical trials, compression inputs, data/asset clearance, and model-specific constraints.

## Next implementation step

Before a public page is built, obtain written clearance for the hero, maps, scan screenshots, review renders, and any model file. Then select only assets from the “candidate” list marked cleared, produce web-size derivatives outside the source archive, and add citations/captions that preserve model, size, test state, and validation limits.
