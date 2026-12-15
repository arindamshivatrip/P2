"""
Bind the 20 palette colours to the 20 Apache Lightning stations, and print the paint key.

The palette already guarantees every pair is separable for READBACK (min dE76 = 39.6). This script
solves a different problem: HUMAN error while painting. Two failure modes matter -

  * a mirror pair (LC1 vs RC1) getting swapped, which is the mirrored-wearer-side disaster this
    project has already suffered twice;
  * a brush slipping between two circles that sit next to each other on the helmet.

So colours are assigned to MAXIMISE the minimum perceptual distance across a "confusion graph":
an edge between every mirror pair, and an edge between every pair of spatially adjacent stations.
Solved by hill-climbing over swaps from many random starts - 20! permutations is far too many to
enumerate, but the space is small enough that repeated restarts reach a stable optimum.
"""
import itertools
import json
import os

import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FM = os.path.join(HERE, "06_fitment_map")
reg = json.load(open(os.path.join(FM, "apache_lightning_station_registry.json")))
pal = json.load(open(os.path.join(HERE, "03_paintable", "paint_palette_20.json")))

ST = reg["stations"]
names = list(ST)
P = np.array([ST[n]["px"] for n in names], float)
RAD = reg["geometry"]["circle_radius_px"]
CX = reg["geometry"]["page_centreline_px"]
LAB = np.array([c["lab"] for c in pal["colours"]])
HEX = [c["hex"] for c in pal["colours"]]
assert len(names) == len(HEX) == 20, (len(names), len(HEX))

# ---------------------------------------------------------------- confusion graph
MIRROR = {"CR1": "CL1", "CR2": "CL2", "CR3": "CL3", "BR1": "BL1", "BR2": "BL2",
          "JR1": "JL1", "JR2": "JL2", "FR": "FL"}
edges, why = [], {}
for a, b in MIRROR.items():
    i, j = names.index(a), names.index(b)
    edges.append((i, j))
    why[(i, j)] = "mirror pair"
ADJ = 2.7 * RAD
for i, j in itertools.combinations(range(len(names)), 2):
    if (i, j) in why or (j, i) in why:
        continue
    if np.linalg.norm(P[i] - P[j]) < ADJ:
        edges.append((i, j))
        why[(i, j)] = "adjacent on the helmet"
print("confusion graph: %d edges (%d mirror pairs, %d adjacency)"
      % (len(edges), sum(1 for v in why.values() if v == "mirror pair"),
         sum(1 for v in why.values() if v != "mirror pair")))

D = np.linalg.norm(LAB[:, None, :] - LAB[None, :, :], axis=2)
E = np.array(edges)


def score(perm):
    d = D[perm[E[:, 0]], perm[E[:, 1]]]
    return d.min(), d.mean()


rng = np.random.default_rng(7)
best = None
for start in range(400):
    perm = rng.permutation(20)
    cur = score(perm)
    improved = True
    while improved:
        improved = False
        for i, j in itertools.combinations(range(20), 2):
            perm[[i, j]] = perm[[j, i]]
            s = score(perm)
            if s > cur:
                cur, improved = s, True
            else:
                perm[[i, j]] = perm[[j, i]]
    if best is None or cur > best[0]:
        best = (cur, perm.copy())
(cur_min, cur_mean), perm = best
print("best assignment: min dE across the confusion graph = %.1f  (mean %.1f)"
      % (cur_min, cur_mean))
print("palette floor for comparison: min dE over ALL pairs = %.1f" % pal["min_pairwise_dE76"])

ORDER = ["FR", "FL", "C1", "C2", "C3", "C4",
         "CR1", "CR2", "CR3", "BR1", "BR2", "JR1", "JR2",
         "CL1", "CL2", "CL3", "BL1", "BL2", "JL1", "JL2"]
binding = {}
for k, nm in enumerate(names):
    c = pal["colours"][perm[k]]
    binding[nm] = {"colour_index": c["index"], "hex": c["hex"], "rgb": c["rgb"],
                   "kind": ST[nm]["kind"]}

print("\n%-6s %-9s %-16s %-10s %s" % ("STN", "hex", "rgb", "kind", "swatch #"))
for nm in ORDER:
    b = binding[nm]
    print("%-6s %-9s %-16s %-10s %d"
          % (nm, b["hex"], "%d, %d, %d" % tuple(b["rgb"]), b["kind"], b["colour_index"]))

# worst confusable pair, reported so the number is visible rather than assumed
w = min(((D[perm[i], perm[j]], names[i], names[j], why[(i, j)]) for i, j in edges))
print("\nclosest confusable pair: %s vs %s (%s) at dE %.1f" % (w[1], w[2], w[3], w[0]))
mir = min((D[perm[names.index(a)], perm[names.index(b)]], a, b) for a, b in MIRROR.items())
print("closest MIRROR pair:     %s vs %s at dE %.1f" % (mir[1], mir[2], mir[0]))

json.dump({
    "purpose": "station -> paint colour binding for the Apache Lightning / Large Procreate pass",
    "paint_target": "paintable/LIGHTNING_LARGE_PAINTABLE.usdz (full shell)",
    "readback": "sample the returned texture at paintable/master_loop_uv.npy; classify each texel to "
                "the nearest colour below; unpainted base grey means 'no station'",
    "assignment_rule": "maximise the minimum CIELAB distance across a confusion graph of mirror "
                       "pairs and spatially adjacent stations",
    "min_dE_across_confusion_graph": round(float(cur_min), 1),
    "min_dE_between_mirror_pairs": round(float(mir[0]), 1),
    "closest_confusable_pair": {"a": w[1], "b": w[2], "relation": w[3], "dE": round(float(w[0]), 1)},
    "counts": reg["counts"],
    "stations": binding,
    "wearer_side": "RESOLVED - page-LEFT column = WEARER RIGHT (*R names), page-RIGHT column = "
                   "WEARER LEFT (*L names). Matches the Tomahawk convention.",
    "note": "names are labels on POSITIONS; every position carries a unique colour, so any future "
            "relabel is a software change, never a repaint.",
}, open(os.path.join(FM, "station_colour_binding.json"), "w"), indent=2)

# ---------------------------------------------------------------- paint key sheet
import subprocess

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from PIL import Image

PDF = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(HERE))),
                   "LIGHT Files", "Fit Pad Maps", "Blank Unlabeled Lightning Fitpad Update.pdf")
tmp = os.path.join(FM, "_k")
subprocess.run(["pdftoppm", "-r", "150", "-png", "-singlefile", PDF, tmp], check=True)
img = Image.open(tmp + ".png").convert("RGB")
W, H = img.size
fig = plt.figure(figsize=(W / 150, H / 150), dpi=150)
ax = fig.add_axes([0, 0, 1, 1])
ax.set_xlim(0, W)
ax.set_ylim(H, 0)
ax.axis("off")
ax.imshow(np.array(img), extent=(0, W, H, 0), interpolation="none", zorder=0)
for nm in ORDER:
    x, y = ST[nm]["px"]
    b = binding[nm]
    ax.add_patch(plt.Circle((x, y), RAD * 0.93, facecolor=np.array(b["rgb"]) / 255.0,
                            edgecolor="black", lw=1.5, zorder=3))
    lum = pal["colours"][b["colour_index"] - 1]["lab"][0]
    fg = "white" if lum < 60 else "black"
    ax.text(x, y - RAD * 0.30, nm, ha="center", va="center", zorder=4,
            fontsize=RAD * 0.40 * 72 / 150, fontweight="bold", color=fg)
    ax.text(x, y + RAD * 0.30, b["hex"], ha="center", va="center", zorder=4,
            fontsize=RAD * 0.20 * 72 / 150, family="monospace", color=fg)
ax.text(W / 2, 190, "PAINT KEY - colour to paint each station in the Procreate pass",
        ha="center", va="center", fontsize=19, fontweight="bold", zorder=4)
for ext in ("png", "pdf"):
    fig.savefig(os.path.join(FM, "APACHE_LIGHTNING_PAINT_KEY." + ext), dpi=150)
plt.close(fig)
os.remove(tmp + ".png")
print("\nwrote station_colour_binding.json and APACHE_LIGHTNING_PAINT_KEY.{png,pdf}")
