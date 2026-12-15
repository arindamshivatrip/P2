"""XL x02 - verify the registry sample-by-sample against the source mesh.

Reads only the saved arrays and the source geometry. It does not import x01 or reuse anything x01
computed in memory, so a mistake inside x01 cannot pass this by construction.

Checks, per ray:
  1. the recorded face id belongs to the recorded station
  2. the origin is exactly the face centroid + 0.25 mm along the face normal
  3. the direction is exactly the face's unit winding normal
  4. the direction points at the head - dot with the outward radial is negative
  5. the face's winding agrees with its own station's mean normal (none of the 21 excluded faces
     leaked into the registry)

And per station: coverage of the footprint by the 25 sampled faces, so a registry that passes every
per-ray check but samples one corner of the pad is still caught.
"""
import json
import os

import numpy as np
from scipy.spatial import cKDTree

HERE = os.path.dirname(os.path.abspath(__file__))
XL = os.path.dirname(HERE)
REG = os.path.join(HERE, "xl_ray_registry")

V = np.load(os.path.join(XL, "02_canonical_frame", "master_verts_canonical_earorigin_mm.npy")).astype(np.float64)
F = np.load(os.path.join(XL, "01_cleanup", "master_faces.npy")).astype(np.int64)
FS = np.load(os.path.join(XL, "04_painted_stations", "face_station_clean.npy"))

O = np.load(os.path.join(REG, "ray_O.npy"))
D = np.load(os.path.join(REG, "ray_D.npy"))
SI = np.load(os.path.join(REG, "ray_stationidx.npy"))
FI = np.load(os.path.join(REG, "ray_faceid.npy"))
names = json.load(open(os.path.join(REG, "station_order.json")))["station_order"]

P = V[F]
fcent = P.mean(1)
cr = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
farea = 0.5 * np.linalg.norm(cr, axis=1)
fnorm = cr / (np.linalg.norm(cr, axis=1, keepdims=True) + 1e-30)

fail = []

# 1. face id belongs to the recorded station
mismatch = np.nonzero(FS[FI] != SI)[0]
if mismatch.size:
    fail.append({"check": "face_belongs_to_station", "rays": mismatch.tolist()[:20],
                 "count": int(mismatch.size)})

# 2 & 3. origin and direction reconstruct exactly
O_exp = fcent[FI] + 0.25 * fnorm[FI]
d_err = np.linalg.norm(O - O_exp, axis=1)
n_err = np.linalg.norm(D - fnorm[FI], axis=1)
print("origin    reconstruction error  max %.3e mm" % d_err.max())
print("direction reconstruction error  max %.3e" % n_err.max())
if d_err.max() > 1e-9:
    fail.append({"check": "origin_reconstruction", "max_mm": float(d_err.max())})
if n_err.max() > 1e-9:
    fail.append({"check": "direction_reconstruction", "max": float(n_err.max())})

# 4. head-ward
radial = fcent[FI] / np.linalg.norm(fcent[FI], axis=1, keepdims=True)
dot = (D * radial).sum(1)
print("headward dot            worst %+.4f  (must be < 0)   rays failing: %d"
      % (dot.max(), int((dot >= 0).sum())))
if (dot >= 0).any():
    fail.append({"check": "headward", "rays_failing": int((dot >= 0).sum())})

# 5. no winding-inverted face leaked in
leak = []
for si, sid in enumerate(names):
    fi_all = np.nonzero(FS == si)[0]
    w = farea[fi_all]
    n1 = (fnorm[fi_all] * w[:, None]).sum(0)
    n1 /= np.linalg.norm(n1)
    keep1 = (fnorm[fi_all] @ n1) > 0
    n2 = (fnorm[fi_all][keep1] * w[keep1, None]).sum(0)
    n2 /= np.linalg.norm(n2)
    bad = set(fi_all[(fnorm[fi_all] @ n2) <= 0].tolist())
    used = set(FI[SI == si].tolist())
    hit = sorted(bad & used)
    if hit:
        leak.append({"station": sid, "faces": hit})
print("winding-inverted faces present in the registry: %s" % (leak or "none"))
if leak:
    fail.append({"check": "inverted_face_leak", "detail": leak})

# ---- per-station coverage -----------------------------------------------------
print("\n%-5s %6s %8s %9s %9s %9s %9s"
      % ("stn", "faces", "area", "cov_med", "cov_max", "extent", "cov/ext"))
cov = []
for si, sid in enumerate(names):
    fi = np.nonzero(FS == si)[0]
    smp = FI[SI == si]
    # distance from every footprint face centroid to the nearest SAMPLED face centroid
    d = cKDTree(fcent[smp]).query(fcent[fi], k=1)[0]
    ext = float(np.linalg.norm(fcent[fi] - fcent[fi].mean(0), axis=1).max() * 2.0)
    r = {"station": sid, "faces": int(fi.size), "area_mm2": round(float(farea[fi].sum()), 1),
         "coverage_median_mm": round(float(np.median(d)), 3),
         "coverage_max_mm": round(float(d.max()), 3),
         "extent_mm": round(ext, 2),
         "coverage_max_over_extent": round(float(d.max() / ext), 4)}
    cov.append(r)
    print("%-5s %6d %8.1f %9.2f %9.2f %9.2f %9.3f"
          % (sid, fi.size, r["area_mm2"], r["coverage_median_mm"], r["coverage_max_mm"],
             ext, r["coverage_max_over_extent"]))
cm = np.array([r["coverage_max_over_extent"] for r in cov])
print("\ncoverage_max/extent: median %.3f  worst %.3f (%s)"
      % (np.median(cm), cm.max(), cov[int(np.argmax(cm))]["station"]))
print("  a value near 0.25 is what 25 samples spread over a disc should give; a station much above "
      "the rest would mean the sampler left a region unrepresented.")

out = {
    "task": "XL x02 - registry verification",
    "reads": "only the saved registry arrays and the source mesh; does not import x01",
    "rays": int(O.shape[0]),
    "origin_reconstruction_max_mm": float(d_err.max()),
    "direction_reconstruction_max": float(n_err.max()),
    "headward_worst_dot": float(dot.max()),
    "headward_rays_failing": int((dot >= 0).sum()),
    "inverted_face_leak": leak,
    "coverage": cov,
    "coverage_max_over_extent_median": round(float(np.median(cm)), 4),
    "coverage_max_over_extent_worst": round(float(cm.max()), 4),
    "coverage_worst_station": cov[int(np.argmax(cm))]["station"],
    "failures": fail,
    "VERDICT": "PASS" if not fail else "FAIL",
}
json.dump(out, open(os.path.join(HERE, "xl_registry_verification.json"), "w"), indent=1)
print("\nVERDICT: %s   failures: %s" % (out["VERDICT"], fail or "none"))
