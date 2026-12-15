# LIGHT Helmets — evidence register and asset catalogue

## Use this register before publishing

The files copied under `source-material/` are a private working archive for this repository. They are present so the case study can be built without returning to this laptop. Their presence is **not** publication clearance. Before an asset appears on a public site, confirm it is cleared by LIGHT Helmets and that any people, head scans, internal forms, or partner material are permitted for that use.

The source folder contained a much larger collection of raw scans, Blender histories, intermediate arrays, scripts, experiment outputs, and app-install files. This repository contains the most relevant reviewable records, models, maps, and renders rather than a multi-gigabyte uncurated mirror. The original external paths remain below for provenance.

## Imported source package

| Repository location | Origin | Contents and intended use | Status |
| --- | --- | --- | --- |
| `source-material/models/UMS5_h1.3mf` | `C:\\Users\\G14\\Documents\\UMS5_h1.3mf` | Ultimaker Cura physical-prototype package; embeds the `h1` mesh and a thumbnail. | Internal evidence; candidate appendix visual. |
| `source-material/models/h1.STL` | `C:\\Users\\G14\\Documents\\h1.STL` | 65,160-facet printable shell/part variant. | Preserve as a fabrication artefact; role not fully documented. |
| `source-material/models/h2.STL` | `C:\\Users\\G14\\Documents\\h2.STL` | 71,788-facet printable shell/part variant with nearly matching envelope. | Preserve; do not claim a functional difference from facet count alone. |
| `source-material/models/LIGHTNING_LARGE_PAINTABLE.usdz` | `light DOCS/helmet_repo/Apache Lightning/Large/03_paintable/` | Paintable Large Apache Lightning model. | Strong interactive-model candidate after clearance. |
| `source-material/models/LIGHTNING_LARGE_PAINTABLE.obj` | same as above | Desktop-friendly equivalent geometry. | Internal source / render candidate. |
| `source-material/models/tomahawk_headform_marked.glb` | `light DOCS/` | Marked headform asset used in the fitment context. | Internal review / potential annotated figure. |
| `source-material/models/NOCSAE_Medium_Headform.STL` | `light DOCS/` | Reference headform geometry. | Use only with contextual caption and clearance. |
| `source-material/models/XL_head_and_helmet.blend` | `XL_HIDDEN_VALIDATION/` | Later XL head/helmet validation scene. | Internal scene source; use pre-rendered assessment images for web. |
| `source-material/visuals/` | selected fit-map, ray, review, and headform-render folders | Maps and real project review images. | Candidate figures; each needs review for model, subject, and clearance. |
| `source-material/records/` | selected source reports, manifests, notes, and test documents | Verifiable reports behind this documentation. | Evidence, not page copy. |

## Model facts captured from the source

### 3MF physical prototype

`UMS5_h1.3mf` contains one object named `h1.STL`, with 195,480 vertices and 65,160 triangles. Its source bounds are approximately 221.1 × 83.4 × 233.8 mm. The package was prepared in Cura 5.13 for an Ultimaker S5 using Generic PLA, an AA 0.4 nozzle, Fast/Draft 0.2 mm layers, 15% infill, and support interface. It contains an embedded Cura thumbnail; that is useful as proof of print preparation, not a hero visual.

### STL variants

`h1.STL` has 65,160 facets and a 221.06 × 233.81 × 83.42 mm envelope. `h2.STL` has 71,788 facets and a 221.06 × 233.85 × 83.42 mm envelope. Their similar envelopes indicate related printable geometry, but no source in this gathering pass establishes exactly what changed between variants.

The small `half.stl` and `halfbl.stl` files are simple low-facet rectangular helper solids. They were deliberately not imported as evidence or visual candidates.

### Other excluded files

`3D/D1.blend` identifies a DrawerOrganizer, not a helmet artifact. `3D/Untitled.blend` has generic objects without helmet context. The `meshmixer/` folder is application state/library material, not a project deliverable. None belongs in a LIGHT case-study asset set.

## Recommended figure sequence

1. **System diagram** — redraw a seven-stage pipeline from the documented method; do not expose source scans until cleared.
2. **Canonical-frame / stations figure** — Apache Lightning named blank map, annotated to explain stable left/right and station identity.
3. **Measurement figure** — XL station-ray render to show the deterministic ray field, with a caption that calls it a computational measurement setup.
4. **Candidate-output figure** — one cleared fitment map only, labelled with helmet family, size, and candidate / validation status.
5. **Validation/iteration figure** — one assessment or headform-review render that shows the need for seating checks without exposing a person’s identity.
6. **Prototype appendix** — Cura thumbnail or ARCore capture screen, if useful and cleared.

## Strong visual candidates already imported

- Apache Lightning Large’s named blank fitment map and paint key: best for explaining station names without implying a finished prescription.
- Apache Lightning XL’s front/rear/top/sagittal ray renders: best for the measurement-instrument story.
- Tomahawk XL pad-aware final maps and review renders: best for showing how multiple map candidates and validation gates were reviewed. These are headform-based and must be labelled accordingly.
- Troy Lightning Large and XL fit-map folders: useful archival evidence of generated forms/maps, but the candidate status and model-specific caveats need to be visible.
- NOCSAE reference renders: useful for explaining the reference headform and canonical orientation.

## Sources consulted but not mirrored wholesale

### Core pipeline records

- `C:\\Users\\G14\\Documents\\light DOCS\\README.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\helmet_repo\\Apache Lightning\\Large\\README.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\helmet_repo\\Apache Lightning\\XL\\05_station_ray_registry\\STEP_REPORT.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\TOMAHAWK FITMENT README.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\TOMAHAWK SIZING\\TOMAHAWK_PIPELINE_DOCUMENTATION_FINAL\\DOCUMENTATION_LOCK_ERRATA.md`

### Seating and map reports

- `C:\\Users\\G14\\Documents\\light DOCS\\TOMAHAWK SIZING\\XL_Tomahawk_Pipeline\\XL_PIPELINE_LOG.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\TOMAHAWK SIZING\\XL_Tomahawk_Pipeline\\20_manual_holdout_pose_comparison\\XL_MANUAL_HOLDOUT_COMPARISON_REPORT.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\TOMAHAWK SIZING\\XL_Tomahawk_Pipeline\\21_automatic_seating_optimizer\\XL_AUTOMATIC_SEATING_OPTIMIZER_REPORT.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\TOMAHAWK SIZING\\XL_Tomahawk_Pipeline\\22_pad_aware_automatic_finalization\\XL_PAD_AWARE_FINAL_REPORT.md`
- `C:\\Users\\G14\\Documents\\light DOCS\\LIGHTNING SIZING\\TROY SEATING\\10_fitmap\\t12_prescription_FINAL.json`
- `C:\\Users\\G14\\Documents\\light DOCS\\LIGHTNING SIZING\\TROY SEATING\\XL\\21_fitmap\\TROY_LIGHTNING_XL_ASSEMBLY_TABLE.csv`

### Inputs and physical-test context

- `C:\\Users\\G14\\Documents\\light DOCS\\EMAIL.txt`
- `C:\\Users\\G14\\Documents\\light DOCS\\Fitpad Pressure and Compression Data.xlsx`
- `C:\\Users\\G14\\Documents\\light DOCS\\Apache Pro_SizeM_8mm_Fit Report.pdf`
- `C:\\Users\\G14\\Documents\\light DOCS\\Apache Pro_SizeM_16mm_Fit Report.pdf`
- `C:\\Users\\G14\\Documents\\light DOCS\\Apache Pro_Small_FitReport.pdf`
- `C:\\Users\\G14\\Documents\\light DOCS\\Gladiator Thunder_SizeM_8mm_Fit Report.pdf`
- `C:\\Users\\G14\\Documents\\light DOCS\\Gladiator Thunder_SizeM_16mm_Fit Report.pdf`
- `C:\\Users\\G14\\Documents\\light DOCS\\Gladiator Thunder_Small_FitReport.pdf`
- `C:\\Users\\G14\\Documents\\light DOCS\\Helmet Modular Sizing Research.pdf`

### Acquisition experiments

- `C:\\Users\\G14\\Documents\\LIGHT Internship Tests\\ARCORE TEST\\` source tree.
- `C:\\Users\\G14\\Documents\\LIGHT Internship Tests\\HeadformComparison\\` assets.
- COLMAP Test 1 / Test 2 experiment logs and model outputs under `LIGHT Internship Tests`.

## Existing portfolio context

This gathering pass also checked the repository’s fetched `origin/master` reference without merging it. Its prior LIGHT portfolio copy supplies high-level project claims (seven stages, five shell sizes, 52,052 poses, 141 → 0 penetrating points, deterministic validation, and ARCore acquisition) and separately notes that cleared visuals still need to be collected. This package preserves source evidence for that future refresh without modifying the user’s existing local work.
