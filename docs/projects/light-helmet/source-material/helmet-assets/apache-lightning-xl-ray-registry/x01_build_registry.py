"""XL x01 - build the immutable Apache Lightning XL station ray registry.

25 rays per station x 20 stations = 500. Same contract as the Large's AL-2 a01, in the XL's own
canonical frame (origin = ear-vent midpoint, +X wearer-left, +Y up, +Z front, mm).

Sampling: deterministic systematic sampling on CUMULATIVE AREA over faces Morton-sorted on the
footprint's tangent plane. Area-proportional, spatially spread, no RNG, byte-reproducible.
NOT farthest-point sampling - FPS preferentially picks spatially extreme faces, which on a paint
blob means the jagged rim, and on the Tomahawk it manufactured a fictitious C05 footprint defect.
Both are computed and their bias ratios published side by side on THIS asset; only the area
sampler is used.

Direction: +winding_normal, asserted against the geometry - dot(D, centroid/|centroid|) < 0 at
20/20 stations, or this script refuses to write the registry. The canonical origin is the ear-vent
midpoint, which is interior, so the outward radial is a valid reference here.

NEW vs the Large: the L/R footprint mirror error is measured and published BEFORE the registry is
committed. On the Large that error was 4.54 mm - larger than most of the per-station gaps the
registry went on to produce - and it was not found until step 7, by which point every downstream
number had already been quoted to two decimals.
"""
import json
import os

import numpy as np
from scipy.spatial import cKDTree

HERE = os.path.dirname(os.path.abspath(__file__))
XL = os.path.dirname(HERE)
CLEAN = os.path.join(XL, "01_cleanup")
FRAME = os.path.join(XL, "02_canonical_frame")
PAINT = os.path.join(XL, "04_painted_stations")
OUT = os.path.join(HERE, "xl_ray_registry")
os.makedirs(OUT, exist_ok=True)

N_PER_STATION = 25
OFFSET_MM = 0.25

V = np.load(os.path.join(FRAME, "master_verts_canonical_earorigin_mm.npy")).astype(np.float64)
F = np.load(os.path.join(CLEAN, "master_faces.npy")).astype(np.int64)
FS = np.load(os.path.join(PAINT, "face_station_clean.npy"))
names = [s["station"] for s in json.load(open(os.path.join(PAINT, "paint_readback.json")))["stations"]]
assert len(V) == 101062 and len(F) == len(FS) == 199948, "input shape mismatch"

P = V[F]
fcent = P.mean(1)
cr = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
farea = 0.5 * np.linalg.norm(cr, axis=1)
fnorm = cr / (np.linalg.norm(cr, axis=1, keepdims=True) + 1e-30)


def morton_order(pts2d, bits=10):
    p = pts2d - pts2d.min(0)
    span = np.maximum(p.max(0), 1e-12)
    q = np.clip((p / span * ((1 << bits) - 1)).astype(np.int64), 0, (1 << bits) - 1)

    def spread(x):
        out = np.zeros_like(x)
        for b in range(bits):
            out |= ((x >> b) & 1) << (2 * b)
        return out

    return np.argsort(spread(q[:, 0]) | (spread(q[:, 1]) << 1), kind="stable")


def systematic_area_sample(idx, n):
    cum = np.cumsum(farea[idx])
    targets = (np.arange(n) + 0.5) / n * cum[-1]
    pick = np.clip(np.searchsorted(cum, targets, side="left"), 0, len(idx) - 1)
    used, final = set(), []
    for p in pick:
        q = int(p)
        while q in used and q < len(idx) - 1:
            q += 1
        while q in used and q > 0:
            q -= 1
        used.add(q)
        final.append(q)
    return idx[np.asarray(final, dtype=np.int64)]


def farthest_point(idx, n):
    """Reference only - the sampler that produced the fake Tomahawk C05 defect. Never used."""
    C = fcent[idx]
    start = int(np.argmin(np.linalg.norm(C - C.mean(0), axis=1)))
    sel = [start]
    d = np.linalg.norm(C - C[start], axis=1)
    for _ in range(n - 1):
        j = int(np.argmax(d))
        sel.append(j)
        d = np.minimum(d, np.linalg.norm(C - C[j], axis=1))
    return idx[np.asarray(sel, dtype=np.int64)]


def bias_ratio(pop_idx, samp_idx, mean_n):
    """Sampled vs population mean angular deviation from the station normal.

    Two baselines. An AREA-PROPORTIONAL sampler must be judged against the AREA-WEIGHTED population
    mean; against the face-count mean it correctly reads low, because the small faces along a
    jagged paint edge are also the steep ones.
    """
    def dev(ii):
        return np.degrees(np.arccos(np.clip(fnorm[ii] @ mean_n, -1.0, 1.0)))

    p, s = dev(pop_idx), dev(samp_idx)
    w = farea[pop_idx]
    p_aw = float((p * w).sum() / w.sum())
    return float(s.mean() / max(p.mean(), 1e-9)), float(s.mean() / max(p_aw, 1e-9)), p, s, p_aw


# ---------------------------------------------------------------- winding-consistency filter
# The first run of this script tripped its own headward gate on JR2. The cause was not the gate and
# not the frame: 21 painted faces carry INVERTED winding - their normals sit 145-177 deg from their
# own station's mean normal. That is a scan artefact, not a real surface orientation; a pad does not
# have a patch that faces backwards.
#
# They are EXCLUDED from the sampling population and published, rather than handled either of the
# two tempting ways: flipping the ray direction would paper over a mesh defect and silently make the
# gate unfalsifiable, and dropping the whole station would throw away three good pads over 0.027% of
# their area. Two passes, because the mean normal used to judge the outliers is itself computed from
# a population that contains them.
station_faces, cent, nrm, inverted = {}, {}, {}, {}
for si, sid in enumerate(names):
    fi_all = np.nonzero(FS == si)[0]
    w_all = farea[fi_all]
    n1 = (fnorm[fi_all] * w_all[:, None]).sum(0)
    n1 /= np.linalg.norm(n1)
    keep1 = (fnorm[fi_all] @ n1) > 0
    n2 = (fnorm[fi_all][keep1] * w_all[keep1, None]).sum(0)
    n2 /= np.linalg.norm(n2)
    keep = (fnorm[fi_all] @ n2) > 0

    bad = fi_all[~keep]
    if bad.size:
        inverted[sid] = {
            "faces": int(bad.size),
            "area_mm2": round(float(farea[bad].sum()), 4),
            "pct_of_station_area": round(float(100 * farea[bad].sum() / w_all.sum()), 4),
            "max_angle_to_station_normal_deg": round(float(np.degrees(np.arccos(
                np.clip((fnorm[bad] @ n2).min(), -1.0, 1.0)))), 1),
            "face_ids": [int(x) for x in bad],
        }

    fi = fi_all[keep]
    station_faces[sid] = fi
    w = farea[fi]
    cent[sid] = (fcent[fi] * w[:, None]).sum(0) / w.sum()
    n = (fnorm[fi] * w[:, None]).sum(0)
    nrm[sid] = n / np.linalg.norm(n)

if inverted:
    ia = sum(v["area_mm2"] for v in inverted.values())
    print("WINDING-INVERTED FACES EXCLUDED (scan artefact, not surface orientation)")
    for k, v in inverted.items():
        print("  %-5s %3d faces  %7.3f mm2  %.3f%% of station  worst %.1f deg"
              % (k, v["faces"], v["area_mm2"], v["pct_of_station_area"],
                 v["max_angle_to_station_normal_deg"]))
    print("  total %d faces, %.3f mm2 of %.1f mm2 painted (%.4f%%)\n"
          % (sum(v["faces"] for v in inverted.values()), ia, farea[FS >= 0].sum(),
             100 * ia / farea[FS >= 0].sum()))

# ---------------------------------------------------------------- L/R mirror audit, BEFORE writing
PAIRS = [("FR", "FL"), ("CR1", "CL1"), ("CR2", "CL2"), ("CR3", "CL3"),
         ("BR1", "BL1"), ("BR2", "BL2"), ("JR1", "JL1"), ("JR2", "JL2")]
mirror = {}
print("L/R FOOTPRINT MIRROR AUDIT (measured before the registry is committed)")
print("  %-9s %7s %7s %9s %9s %9s" % ("pair", "nR", "nL", "cent_mir", "med_mir", "max_mir"))
for a, b in PAIRS:
    A = fcent[station_faces[a]]
    B = fcent[station_faces[b]]
    Am = A.copy()
    Am[:, 0] *= -1.0
    d = cKDTree(B).query(Am, k=1)[0]
    ca, cb = A.mean(0), B.mean(0)
    cm = float(np.linalg.norm(np.array([-ca[0], ca[1], ca[2]]) - cb))
    mirror["%s/%s" % (a, b)] = {"faces_R": int(len(A)), "faces_L": int(len(B)),
                                "centroid_mirror_offset_mm": round(cm, 3),
                                "face_mirror_median_mm": round(float(np.median(d)), 3),
                                "face_mirror_max_mm": round(float(d.max()), 3),
                                "area_R_mm2": round(float(farea[station_faces[a]].sum()), 1),
                                "area_L_mm2": round(float(farea[station_faces[b]].sum()), 1)}
    print("  %-9s %7d %7d %9.2f %9.2f %9.2f"
          % ("%s/%s" % (a, b), len(A), len(B), cm, np.median(d), d.max()))
mm = np.array([v["face_mirror_median_mm"] for v in mirror.values()])
mc = np.array([v["centroid_mirror_offset_mm"] for v in mirror.values()])
print("  mean face-mirror median %.2f mm   max %.2f mm   |  mean centroid offset %.2f mm"
      % (mm.mean(), mm.max(), mc.mean()))
print("  Large reference: mean face-mirror 4.54 mm")
print("  -> a per-station L/R gap difference smaller than this is not resolvable as real asymmetry\n")

rows, ray_O, ray_D, ray_st, ray_face, assert_fail = [], [], [], [], [], []
for si, sid in enumerate(names):
    fi = station_faces[sid]
    C, n_mean = cent[sid], nrm[sid]
    tmp = np.array([0.0, 0.0, 1.0]) if abs(n_mean[2]) < 0.9 else np.array([1.0, 0.0, 0.0])
    u = np.cross(n_mean, tmp)
    u /= np.linalg.norm(u)
    v = np.cross(n_mean, u)
    rel = fcent[fi] - C
    ordered = fi[morton_order(np.column_stack([rel @ u, rel @ v]))]
    samp = systematic_area_sample(ordered, N_PER_STATION)
    fps = farthest_point(fi, N_PER_STATION)

    r_fc, r_aw, pop_dev, samp_dev, pop_dev_aw = bias_ratio(fi, samp, n_mean)
    f_fc, f_aw, _, fps_dev, _ = bias_ratio(fi, fps, n_mean)

    O = fcent[samp] + OFFSET_MM * fnorm[samp]
    D = fnorm[samp]
    radial = fcent[samp] / np.linalg.norm(fcent[samp], axis=1, keepdims=True)
    headward = (D * radial).sum(1) < 0
    if not headward.all():
        assert_fail.append({"station": sid, "rays_not_headward": int((~headward).sum())})

    ray_O.append(O)
    ray_D.append(D)
    ray_st.append(np.full(N_PER_STATION, si, dtype=np.int32))
    ray_face.append(samp.astype(np.int64))

    div = np.degrees(np.arccos(np.clip(D @ n_mean, -1.0, 1.0)))
    own = rel @ n_mean
    rows.append({
        "station": sid, "station_index": si, "faces": int(fi.size),
        "area_mm2": round(float(farea[fi].sum()), 1),
        "centroid_mm": [round(float(x), 3) for x in C],
        "normal": [round(float(x), 4) for x in n_mean],
        "extent_mm": round(float(np.linalg.norm(rel, axis=1).max() * 2.0), 2),
        "footprint_spread_mm": round(float(own.max() - own.min()), 3),
        "sampled_faces_distinct": int(np.unique(samp).size),
        "ray_divergence_max_deg": round(float(div.max()), 3),
        "ray_divergence_mean_deg": round(float(div.mean()), 3),
        "population_deviation_mean_deg": round(float(pop_dev.mean()), 3),
        "population_deviation_areaweighted_deg": round(pop_dev_aw, 3),
        "sampled_deviation_mean_deg": round(float(samp_dev.mean()), 3),
        "bias_ratio_vs_facecount": round(r_fc, 4),
        "bias_ratio_vs_areaweighted": round(r_aw, 4),
        "bias_ratio_fps_vs_areaweighted": round(f_aw, 4),
        "all_rays_headward": bool(headward.all()),
    })

ray_O = np.concatenate(ray_O)
ray_D = np.concatenate(ray_D)
ray_st = np.concatenate(ray_st)
ray_face = np.concatenate(ray_face)

gates = {
    "rays_total": int(ray_O.shape[0]),
    "rays_expected": N_PER_STATION * len(names),
    "count_ok": ray_O.shape[0] == N_PER_STATION * len(names),
    "directions_unit": bool(np.abs(np.linalg.norm(ray_D, axis=1) - 1).max() < 1e-9),
    "face_ids_unique": bool(np.unique(ray_face).size == ray_face.size),
    "face_ids_in_range": bool(ray_face.min() >= 0 and ray_face.max() < len(F)),
    "no_nan": bool(np.isfinite(ray_O).all() and np.isfinite(ray_D).all()),
    "headward_stations": int(sum(r["all_rays_headward"] for r in rows)),
    "headward_assert": len(assert_fail) == 0,
    "distinct_faces_per_station_ok": all(r["sampled_faces_distinct"] == N_PER_STATION for r in rows),
}
if not gates["headward_assert"]:
    raise SystemExit("HEADWARD ASSERTION FAILED - registry NOT written: %s" % assert_fail)
if not all(v for k, v in gates.items() if isinstance(v, bool)):
    raise SystemExit("GATE FAILED - registry NOT written: %s" % gates)

np.save(os.path.join(OUT, "ray_O.npy"), ray_O)
np.save(os.path.join(OUT, "ray_D.npy"), ray_D)
np.save(os.path.join(OUT, "ray_stationidx.npy"), ray_st)
np.save(os.path.join(OUT, "ray_faceid.npy"), ray_face)
json.dump({"station_order": names}, open(os.path.join(OUT, "station_order.json"), "w"), indent=1)

for r in rows:
    r["footprint_class"] = "CONTOURED" if r["footprint_spread_mm"] > 3.0 else "FLAT_SEAT"
flat = [r for r in rows if r["footprint_class"] == "FLAT_SEAT"]
fd = np.array([r["ray_divergence_max_deg"] for r in flat])
med = float(np.median(fd))
mad = float(np.median(np.abs(fd - med)) * 1.4826)
for r in rows:
    r["divergence_robust_z_within_flat_seats"] = round(
        float((r["ray_divergence_max_deg"] - med) / max(mad, 1e-9)), 2)
    if r["footprint_class"] == "CONTOURED":
        r["divergence_note"] = ("z is quoted against the FLAT-SEAT population and is not a defect "
                                "signal for a contoured footprint - wide divergence there is anatomy")

ba = np.array([r["bias_ratio_vs_areaweighted"] for r in rows])
bf = np.array([r["bias_ratio_vs_facecount"] for r in rows])
bp = np.array([r["bias_ratio_fps_vs_areaweighted"] for r in rows])

json.dump({
    "task": "XL station ray registry (Apache Lightning XL)",
    "frame": "XL canonical - origin at the ear-vent midpoint, +X wearer-left, +Y up, +Z front, mm",
    "inputs": {"verts": "02_canonical_frame/master_verts_canonical_earorigin_mm.npy",
               "faces": "01_cleanup/master_faces.npy",
               "face_station": "04_painted_stations/face_station_clean.npy (cleaned, 13854 faces)"},
    "samples_per_station": N_PER_STATION, "origin_offset_mm": OFFSET_MM,
    "direction": "+winding_normal; asserted dot(D, centroid/|centroid|) < 0 at every ray",
    "sampling": "deterministic systematic sampling on cumulative area over Morton(Z-order)-sorted "
                "faces in the footprint tangent plane; no RNG, byte-reproducible",
    "distance_metric_note": "this registry stores no distances. Downstream measures gaps as ray "
                            "t_hit, which is NOT comparable to point-to-surface or point-to-vertex.",
    "gates": gates,
    "WINDING_INVERTED_FACES_EXCLUDED": {
        "found_by": "this script's own headward gate, which refused to write the registry on the "
                    "first run (JR2, 1 sampled ray pointing away from the head)",
        "criterion": "two-pass: a face whose normal sits more than 90 deg from its station's "
                     "area-weighted mean normal. Local to the station, so it does not depend on "
                     "the frame origin.",
        "why_excluded_not_flipped": "flipping the ray direction would paper over a mesh defect and "
                                    "make the headward gate unfalsifiable; dropping the station "
                                    "would discard three good pads over 0.027% of their area.",
        "per_station": inverted,
        "total_faces": sum(v["faces"] for v in inverted.values()),
        "total_area_mm2": round(sum(v["area_mm2"] for v in inverted.values()), 4),
        "pct_of_painted_area": round(float(100 * sum(v["area_mm2"] for v in inverted.values())
                                           / farea[FS >= 0].sum()), 4)},
    "LR_MIRROR_AUDIT": {
        "why_here": "on the Large this error was 4.54 mm - larger than most per-station gaps the "
                    "registry produced - and was not discovered until step 7. It is measured and "
                    "published up front here so downstream numbers are read with it in view.",
        "pairs": mirror,
        "mean_face_mirror_median_mm": round(float(mm.mean()), 3),
        "max_face_mirror_median_mm": round(float(mm.max()), 3),
        "mean_centroid_mirror_offset_mm": round(float(mc.mean()), 3),
        "large_reference_mean_mm": 4.54,
        "reading": "a per-station L/R gap difference smaller than the pair's mirror figure is not "
                   "resolvable as real asymmetry of either body."},
    "bias_audit": {
        "baseline": "an area-proportional sampler must be judged against the AREA-WEIGHTED "
                    "population mean, not the face-count mean",
        "vs_areaweighted_median": round(float(np.median(ba)), 4),
        "vs_areaweighted_range": [round(float(ba.min()), 4), round(float(ba.max()), 4)],
        "vs_facecount_median": round(float(np.median(bf)), 4),
        "fps_vs_areaweighted_median": round(float(np.median(bp)), 4),
        "fps_vs_areaweighted_max": round(float(bp.max()), 4),
        "interpretation": "1.0 means the sampled faces deviate from the station normal exactly as "
                          "much as the footprint does under the same weighting. FPS is computed "
                          "only to show the bias avoided on THIS asset; it is not used."},
    "contoured_footprints": [r["station"] for r in rows if r["footprint_class"] == "CONTOURED"],
    "outliers_within_flat_seats_z_gt_3_5": [r["station"] for r in rows
                                            if r["footprint_class"] == "FLAT_SEAT"
                                            and abs(r["divergence_robust_z_within_flat_seats"]) > 3.5],
    "stations": rows,
    "STATUS": "IMMUTABLE from here. No pose, no gap, no pad, no stack, no map in this step.",
}, open(os.path.join(HERE, "xl_ray_registry.json"), "w"), indent=1)

print("%-5s %5s %8s %7s %7s %8s %8s %8s %8s  %s"
      % ("stn", "faces", "area", "extent", "spread", "divmax", "z(flat)", "bias/AW", "FPS/AW", "class"))
for r in rows:
    print("%-5s %5d %8.1f %7.2f %7.2f %8.2f %8.2f %8.3f %8.3f  %s"
          % (r["station"], r["faces"], r["area_mm2"], r["extent_mm"], r["footprint_spread_mm"],
             r["ray_divergence_max_deg"], r["divergence_robust_z_within_flat_seats"],
             r["bias_ratio_vs_areaweighted"], r["bias_ratio_fps_vs_areaweighted"],
             r["footprint_class"]))
print("\nbias vs AREA-WEIGHTED: median %.3f range %.3f-%.3f | vs face-count median %.3f"
      % (np.median(ba), ba.min(), ba.max(), np.median(bf)))
print("FPS vs area-weighted (computed, NOT used): median %.3f max %.3f" % (np.median(bp), bp.max()))
print("gates: %s" % json.dumps(gates))
print("REGISTRY WRITTEN: %d rays -> %s" % (ray_O.shape[0], OUT))
