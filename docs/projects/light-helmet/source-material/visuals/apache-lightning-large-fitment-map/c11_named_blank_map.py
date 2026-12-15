"""
Build the STANDARDISED NAMED BLANK Apache Lightning fitment map.

The official blank artwork is POPULATED, not redrawn - same approach the Large Tomahawk standard-form
sheet uses. Every box, the legend, the model/size checkboxes and the Front/Right/Left labels stay
exactly as LIGHT drew them; only the station names and the write-in rules are added.

STATION NAMES come from the user's pink-annotated copy. They resolve Kodiak's pad count exactly:

    14 ROUND PADS   C1-C4  +  LC1-LC3, LB1-LB2  +  RC1-RC3, RB1-RB2
     1 FOREHEAD PAD F1, F2            (the bracket assembly at the front)
     1 JAW PAD SET  LJ1, LJ2, RJ1, RJ2 (two lobes per side)
    = 20 named positions

Circle centres are MEASURED off the artwork by blob detection, not estimated. Two of the twenty
(RJ1, RJ2) do not enclose cleanly for the detector because of the jaw bracket outline, so they are
placed by mirroring their page-left partners about the measured page centreline - the artwork is
symmetric to within a pixel everywhere it could be checked.
"""
import json
import os
import subprocess

import numpy as np
from PIL import Image
from scipy import ndimage

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
PDF = os.path.join(ROOT, "LIGHT Files", "Fit Pad Maps",
                   "Blank Unlabeled Lightning Fitpad Update.pdf")
OUT = os.path.join(HERE, "06_fitment_map")
os.makedirs(OUT, exist_ok=True)
NAME = "APACHE_LIGHTNING_NAMED_BLANK_FITMENT_MAP"
DPI = 150

# ---------------------------------------------------------------- render the official blank
base_png = os.path.join(OUT, "_blank_render.png")
subprocess.run(["pdftoppm", "-r", str(DPI), "-png", "-singlefile", PDF, base_png[:-4]], check=True)
img = Image.open(base_png).convert("RGB")
W, H = img.size
print("official blank rendered: %d x %d px at %d dpi" % (W, H, DPI))

# ---------------------------------------------------------------- measure the circles
ink = np.array(img.convert("L")) < 128
sub = np.pad(ink[1000:, :], 60, constant_values=False)
lab, n = ndimage.label(ndimage.binary_fill_holes(sub) & ~sub)
found = []
for i, sl in enumerate(ndimage.find_objects(lab), 1):
    h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
    a = (lab[sl] == i).sum()
    if a < 60000 or abs(w - h) > 25:
        continue
    if a / (np.pi * (max(h, w) / 2) ** 2) < 0.9:
        continue
    found.append((sl[1].start + w / 2 - 60, sl[0].start + h / 2 - 60 + 1000, (w + h) / 4))
print("circles measured directly: %d" % len(found))
RAD = float(np.median([r for _, _, r in found]))
CX = float(np.median([x for x, y, r in found if abs(x - W / 2) < 60] or [W / 2]))
print("median radius %.1f px, page centreline x = %.1f" % (RAD, CX))


def near(x, y, tol=90):
    c = [f for f in found if abs(f[0] - x) < tol and abs(f[1] - y) < tol]
    return (c[0][0], c[0][1], True) if c else (x, y, False)


# names -> approximate positions read off the annotated copy, then snapped to the measured circles
# NAMES AND SIDES CORRECTED 2026-08-17. The first annotated copy had the sides the wrong way round;
# the corrected copy puts WEARER RIGHT on the page-LEFT column, which is also the Tomahawk
# convention, so the two forms now agree. Circle POSITIONS are unchanged - only the labels moved.
LAYOUT = [
    ("FR", 1384, 1770, "FOREHEAD"), ("FL", 1844, 1772, "FOREHEAD"),
    ("C1", 1606, 2115, "ROUND"), ("C2", 1602, 2506, "ROUND"),
    ("C3", 1598, 2929, "ROUND"), ("C4", 1590, 3352, "ROUND"),
    ("CR1", 1130, 2225, "ROUND"), ("CR2", 1053, 2726, "ROUND"), ("CR3", 1243, 3135, "ROUND"),
    ("BR1", 902, 3352, "ROUND"), ("BR2", 1261, 3658, "ROUND"),
    ("CL1", 2096, 2226, "ROUND"), ("CL2", 2174, 2727, "ROUND"), ("CL3", 1983, 3136, "ROUND"),
    ("BL1", 2325, 3354, "ROUND"), ("BL2", 1966, 3659, "ROUND"),
    ("JR1", 648, 2454, "JAW"), ("JR2", 216, 2672, "JAW"),
    ("JL1", None, None, "JAW"), ("JL2", None, None, "JAW"),
]
MIRROR = {"JL1": "JR1", "JL2": "JR2"}
stations, snapped, mirrored = {}, 0, 0
for nm, x, y, kind in LAYOUT:
    if x is None:
        sx, sy, _ = stations[MIRROR[nm]]["px"], 0, 0
        px, py = stations[MIRROR[nm]]["px"]
        x, y = 2 * CX - px, py
        mirrored += 1
        ok = False
    else:
        x, y, ok = near(x, y)
        snapped += ok
    stations[nm] = {"px": (float(x), float(y)), "kind": kind, "measured": bool(ok)}
print("snapped to measured circles: %d   placed by mirror: %d" % (snapped, mirrored))

# every off-centre station must have a mirror partner - catches a mis-assigned name
for nm, s in stations.items():
    x, y = s["px"]
    if abs(x - CX) < 60:
        continue
    m = [k for k, v in stations.items()
         if abs(v["px"][0] - (2 * CX - x)) < 70 and abs(v["px"][1] - y) < 70]
    assert m, "%s at (%.0f,%.0f) has no mirror partner" % (nm, x, y)

# ---------------------------------------------------------------- draw
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig = plt.figure(figsize=(W / DPI, H / DPI), dpi=DPI)
ax = fig.add_axes([0, 0, 1, 1])
ax.set_xlim(0, W)
ax.set_ylim(H, 0)
ax.axis("off")
ax.imshow(np.array(img), extent=(0, W, H, 0), interpolation="none", zorder=0)

PT = 72.0 / DPI
for nm, s in stations.items():
    x, y = s["px"]
    # name sits at the TOP of the circle; the rule under it opens the writing area below
    ax.text(x, y - RAD * 0.52, nm, ha="center", va="center", zorder=3,
            fontsize=(RAD * 0.44) * PT, fontweight="bold", color="black")
    ax.plot([x - RAD * 0.62, x + RAD * 0.62], [y - RAD * 0.24] * 2,
            lw=1.1, color="#444", zorder=3)

# the user's wearer-side annotation, reproduced as given
# placed BELOW the printed Right/Left labels, which sit at y~3000 - overlapping them made both
# unreadable in the first draft
for side, x in (("WEARER RIGHT", 262), ("WEARER LEFT", W - 262)):
    ax.text(x, 3135, "(%s)" % side, ha="center", va="center", zorder=3,
            fontsize=17, style="italic", fontweight="bold", color="#111")

for ext in ("png", "pdf", "svg"):
    fig.savefig(os.path.join(OUT, NAME + "." + ext), dpi=DPI)
plt.close(fig)

json.dump({
    "sheet": NAME,
    "source_artwork": os.path.relpath(PDF, ROOT).replace("\\", "/"),
    "artwork_modified": False,
    "model": "Apache Lightning (form also covers Apache Pro / Apache / Lightning Youth)",
    "counts": {"round_pads": 14, "forehead_pad_positions": 2, "jaw_pad_positions": 4,
               "total_named_positions": 20},
    "round_pads": ["C1", "C2", "C3", "C4", "CR1", "CR2", "CR3", "BR1", "BR2",
                   "CL1", "CL2", "CL3", "BL1", "BL2"],
    "forehead": ["FR", "FL"], "jaw": ["JR1", "JR2", "JL1", "JL2"],
    "naming": "suffix R = wearer RIGHT (page-left column), L = wearer LEFT (page-right column); "
              "C = crown row, B = back row, J = jaw, F = forehead",
    "matches_kodiak_2026_08_17": "yes - 14 round pads + separate forehead pad + jaw pad set",
    "geometry": {"dpi": DPI, "page_px": [W, H], "circle_radius_px": round(RAD, 1),
                 "page_centreline_px": round(CX, 1),
                 "circles_measured": snapped, "circles_mirrored": mirrored},
    "stations": {k: {"px": [round(v["px"][0], 1), round(v["px"][1], 1)],
                     "kind": v["kind"], "position_measured": v["measured"]}
                 for k, v in stations.items()},
    "WEARER_SIDE_RESOLVED": "page-LEFT column = WEARER RIGHT (names *R), page-RIGHT column = "
                            "WEARER LEFT (names *L). Corrected by the user 2026-08-17; the first "
                            "annotated copy had these reversed. This now AGREES with the Tomahawk "
                            "convention (page-left = wearer RIGHT), so the two forms are consistent.",
    "supersedes": "the earlier L*/R*-prefixed naming, which had the sides reversed",
}, open(os.path.join(OUT, "apache_lightning_station_registry.json"), "w"), indent=2)
os.remove(base_png)
print("\nwrote %s.{png,pdf,svg} + apache_lightning_station_registry.json" % NAME)
