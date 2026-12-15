# XL Automatic Seating Optimizer and Blind Manual-Pose Recovery Test

**Purpose:** replace repeated manual seating with a reusable automatic pose-search system, and test blind whether it can find a competitive XL seat from the original anatomical seed — using Candidate M only as a post-search regression benchmark.

## Conclusion
# XL_AUTOMATIC_OPTIMIZER_REQUIRES_OBJECTIVE_REVISION
The optimizer runs from the seed, explores broadly, and its natural candidate **AUTO_A measurably outperforms the manual holdout M** on the corrected anatomical/bilateral metrics — so the automatic approach is promising and can beat manual seating. **But two revisions are required before it is fully reusable:** (1) the min-clearance-maximization objective rewards physically-loose *floating* poses (AUTO_B/C at 15.5 mm), and (2) the search under-explored the *forward-translation* basin that M occupies (a narrow feasible pocket the Sobol sampler missed).

---

## §2/§10 Blind separation (proven) — `xl_blind_search_protocol.json`, `automatic_result_frozen.json`
Candidate M was **excluded from candidate generation, ranking, refinement, and selection.** The optimizer package (`automatic_seating_optimizer/`) never imports M; it reads only `geom/`, landmarks, and frame. The automatic result was **frozen and hashed** (`sha256 7ed69fe8…`) by `run_search.py` **before** M was ever loaded. `run_regression.py` asserts the frozen file exists, then loads M for the first time (logged) — proving automatic selection preceded the M comparison.

## §3 Corrected search space
Helmet fixed, headform transformed about the **verified headform ear midpoint**. Broad bounds spanning both known basins: lateral [−15,+10], front [−20,+30], up [−15,+12], pitch [−25,+15]°, roll/yaw [−4,+4]°. Sign conventions documented in `automatic_seating_optimizer/pose.py` (pitch − = nose-up; front + = forward; lateral + = wearer-left). The old ±4 mm fore/aft bound was not reused.

## §4 Deterministic 3-stage optimizer
- **Stage A** — Sobol (fixed seed), **1536** candidates, reduced open3d collision proxy. **271 feasible** (`xl_global_candidate_population.csv`).
- **Stage B** — 5 genuinely different basins clustered, derivative-free refinement (2/1/0.5 steps, boundary-extending) (`xl_pose_basin_clusters.csv`, `xl_local_refinement_history.csv`).
- **Stage C** — dense all-vertex clearance + 12 perturbations on 5 finalists (`xl_exact_finalists.csv`); an **exact triangle-intersection Blender pass** (`xl_auto_exact_validation.csv`) confirms **AUTO_A/B/C = 0 exact pairs**.

## §9 Automatic candidates (`xl_auto_A/B/C.json`, exact-validated)
| candidate | pose (l,f,u,pitch,roll,yaw) | exact pairs | dense clr | pert-min clr | eye-world % | eye-head % | over-32 | bilateral rms (pos/neg) |
|---|---|---|---|---|---|---|---|---|
| **AUTO_A** (natural) | −5.9, −21.8, +5.7, **+2.2°**, +2.8, +2.2 | 0 | 3.57 | 2.74 | **80** | 100 | **0** | 2.2 (4/2) |
| AUTO_B (Pareto) | −6.9, −16.6, −7.4, −21.3°, −0.2, +3.2 | 0 | 15.55 | 14.71 | 50 | 100 | 0 | 0.6 (2/4) |
| AUTO_C (clearance) | (same as B) | 0 | 15.55 | 14.71 | 50 | 100 | 0 | 0.6 (2/4) |

**AUTO_A is a near-level (+2.2°), well-centered, face-in-opening seat** (render `AUTO_A_front.png`) — more natural than the pipeline's steep nose-up or M's nose-down. **AUTO_B/C at 15.55 mm clearance are physically loose (floating)** — the head sits far from the liner; this exposes the objective flaw below.

## §5/§7 Eye visibility cones (`xl_candidate_visibility_cones.csv`)
Not a single binary ray: a cone around world-horizontal and head-relative gaze, % unobstructed, obstructing component, hit distance. This **overturns folder 20's eye verdict** for M (see regression).

## §11 Regression vs M (post-freeze, full dense) — `xl_automatic_vs_manual_regression.csv`, `xl_M_full_revalidation.csv`, `xl_M_minus2_full_revalidation.csv`
| candidate | dense clr | pert-min clr | eye-world % | eye-head % | over-32 | bilateral rms | dir-penalty |
|---|---|---|---|---|---|---|---|
| **AUTO_A** | 3.53 | 2.74 | **80** | 100 | **0** | **2.2** | **0.68** |
| AUTO_B/C | 15.55 | 14.71 | 50 | 100 | 0 | 0.6 | 0.20 |
| **M (manual)** | 5.82 | 5.18 | **0** | 60 | 1 | 5.9 | 13.13 |
| M − 2 mm | 6.42 | 5.50 | 0 | 60 | 0 | 3.1 | 6.89 |

**Corrected metrics reverse folder 20's conclusion.** Under the proper eye-**cone** test, **M's straight-ahead vision is 0 % clear** (badly obstructed, not "one grazing ray"), and under the continuous directional penalty M's wearer-right bias is severe (6/0, penalty 13.1). **AUTO_A beats M on eyes (80 vs 0), bilateral (2.2 vs 5.9), and hardware ceiling (0 vs 1 over-32)** — losing only on raw clearance (3.53 vs 5.82). Pose distance AUTO-rec↔M ≈ 48 (reported, **not** used to choose). Even M−2 mm keeps eyes 0 % world-clear.

## Why REQUIRES_OBJECTIVE_REVISION (measured evidence)
1. **Clearance objective rewards floating.** AUTO_B/C maximized min-clearance to **15.55 mm** — the head floats loose in the shell, which is not a good seat. Min-clearance must be re-cast as a *seated target* (crown near the liner without penetration), not an unbounded maximize.
2. **Forward basin under-explored.** No feasible Stage-A candidate had front > +10, yet M (front +23, exact-valid at 5.82 mm) proves a forward pocket exists. Naive forward poses in the parameterization penetrate (dense clr ~0.01 mm); M's exact transform is a **narrow valid pocket** the 1536-sample Sobol didn't land in. The sampler/collision representation needs revision (denser near-boundary sampling or a targeted forward seed) to cover it.

## §12 Success-criteria assessment
Met: finds a rigid-valid anatomical pose without manual manipulation (AUTO_A); does not terminate at an improving boundary (bound=False); no severe unilateral bias (AUTO_A 4/2, AUTO_B 2/4 — mixed); **demonstrates with measurements that AUTO_A is better than M** on eyes/bilateral/over-32. **Not met:** did not explore the forward-translation basin; clearance objective yields floating poses.

## §13 Reusable module — `automatic_seating_optimizer/`
Config-driven package (`config, adapters, pose, sampler, refiner, rigid_eval, anat_eval, gap_eval, bilateral_eval, pareto, optimizer, reporting, cli, README`). **No XL paths, transforms, or M values are hardcoded** in the core. The Large scan runs the same module via a new config:
```
python -m automatic_seating_optimizer.cli --config <large_config.json> --out <dir>
```

## Outputs
All §14 files present: blind protocol, global population, basin clusters, refinement history, exact finalists, visibility cones, ray-identity validation, automatic bilateral + station gaps, Pareto front, `xl_auto_A/B/C.json`, recommendation, `automatic_result_frozen.json`, M and M−2 mm full revalidations, automatic-vs-manual regression, `XL_AUTOMATIC_SEATING_REVIEW.blend` (AUTO_A/B/C togglable), the `automatic_seating_optimizer/` package + all driver scripts, `renders/`, `renders.zip`. No fitpad maps generated; Large helmet not begun.

# XL_AUTOMATIC_OPTIMIZER_REQUIRES_OBJECTIVE_REVISION
The blind optimizer's AUTO_A (near-level, natural) measurably outperforms the manual holdout M on eyes, bilateral balance, and hardware ceiling — the automatic approach is validated as promising. Two revisions required before full reuse: recast min-clearance as a seated-target (AUTO_B/C float at 15.5 mm), and fix forward-basin coverage (M's exact-valid pocket was missed).
