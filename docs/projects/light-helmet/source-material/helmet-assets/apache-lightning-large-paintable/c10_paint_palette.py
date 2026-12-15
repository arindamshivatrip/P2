"""
Build a 20-colour paint palette for the Procreate pass.

The palette is COMPUTED, not chosen by eye, because readback classifies each texel to its nearest
palette colour. What matters is the MINIMUM pairwise perceptual distance - the closest pair is what
fails first when Procreate anti-aliases a brush edge or the texture gets resampled.

Method: candidate grid over sRGB -> CIELAB -> greedy farthest-point (max-min) selection.

Constraints, each for a reason:
  * L* in [32, 86]   - keeps every colour clear of near-black (confusable with shading/cavity) and
                       near-white (confusable with the unpainted base texture).
  * chroma >= 28     - washed-out colours sit close together in Lab and collapse under blending.
  * base grey excluded as a seed, so no palette colour can be mistaken for unpainted surface.

No station names are attached. The user's Lightning layout (14 round + forehead + jaw set) is theirs
to assign; this only guarantees the colours are separable.
"""
import json
import os

import numpy as np

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(HERE, "03_paintable")
os.makedirs(OUT, exist_ok=True)
N = 20
BASE_GREY = np.array([200, 200, 200], float)      # the unpainted base texture


def srgb_to_lab(rgb):
    c = rgb / 255.0
    c = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    M = np.array([[0.4124564, 0.3575761, 0.1804375],
                  [0.2126729, 0.7151522, 0.0721750],
                  [0.0193339, 0.1191920, 0.9503041]])
    xyz = c @ M.T
    white = np.array([0.95047, 1.0, 1.08883])
    t = xyz / white
    d = 6.0 / 29.0
    f = np.where(t > d ** 3, np.cbrt(t), t / (3 * d * d) + 4.0 / 29.0)
    return np.stack([116 * f[..., 1] - 16,
                     500 * (f[..., 0] - f[..., 1]),
                     200 * (f[..., 1] - f[..., 2])], -1)


g = np.arange(0, 256, 5)
R, G, B = np.meshgrid(g, g, g, indexing="ij")
cand = np.stack([R.ravel(), G.ravel(), B.ravel()], 1).astype(float)
lab = srgb_to_lab(cand)
chroma = np.hypot(lab[:, 1], lab[:, 2])
keep = (lab[:, 0] >= 32) & (lab[:, 0] <= 86) & (chroma >= 28)
cand, lab = cand[keep], lab[keep]
print("candidates after L*/chroma filtering: %d of %d" % (len(cand), len(keep)))

# seed at the candidate furthest from the unpainted base grey, then farthest-point iterate
base_lab = srgb_to_lab(BASE_GREY[None, :])[0]
d_base = np.linalg.norm(lab - base_lab, axis=1)
pick = [int(np.argmax(d_base))]
dmin = np.linalg.norm(lab - lab[pick[0]], axis=1)
dmin = np.minimum(dmin, d_base)                    # never let a pick drift toward the base grey
for _ in range(N - 1):
    i = int(np.argmax(dmin))
    pick.append(i)
    dmin = np.minimum(dmin, np.linalg.norm(lab - lab[i], axis=1))

sel = cand[pick].astype(int)
sel_lab = lab[pick]
D = np.linalg.norm(sel_lab[:, None, :] - sel_lab[None, :, :], axis=2)
np.fill_diagonal(D, np.inf)
print("\nminimum pairwise dE76 : %.1f   (10 is 'clearly different'; 25+ is unmistakable)" % D.min())
print("mean nearest-neighbour : %.1f" % D.min(1).mean())
print("closest pair to base   : %.1f dE from the unpainted grey"
      % np.linalg.norm(sel_lab - base_lab, axis=1).min())

rows = []
print("\n%-4s %-9s %-16s %-7s" % ("#", "hex", "rgb", "dE to nearest"))
for k, (rgb, nn) in enumerate(zip(sel, D.min(1)), 1):
    hx = "#%02X%02X%02X" % tuple(rgb)
    print("%-4d %-9s %-16s %.1f" % (k, hx, "%d, %d, %d" % tuple(rgb), nn))
    rows.append({"index": k, "hex": hx, "rgb": [int(x) for x in rgb],
                 "lab": [round(float(x), 1) for x in sel_lab[k - 1]],
                 "dE_to_nearest_palette_colour": round(float(nn), 1)})

json.dump({
    "n_colours": N,
    "purpose": "Procreate paint legend for Apache Lightning / Large pad stations and component masks",
    "station_names_assigned": False,
    "note": "Lightning's pad layout (14 round + forehead + jaw set) differs from Tomahawk; slot "
            "assignment is the user's to make. These colours only guarantee separability.",
    "method": "sRGB grid -> CIELAB -> greedy farthest-point (max-min dE76) selection",
    "constraints": {"L_star": [32, 86], "min_chroma": 28,
                    "base_texture_rgb": [int(x) for x in BASE_GREY],
                    "why": "avoids near-black (shading/cavity), near-white (unpainted base) and "
                           "low-chroma colours that collapse under brush blending"},
    "min_pairwise_dE76": round(float(D.min()), 1),
    "mean_nearest_neighbour_dE76": round(float(D.min(1).mean()), 1),
    "min_dE_to_base_grey": round(float(np.linalg.norm(sel_lab - base_lab, axis=1).min()), 1),
    "painting_guidance": [
        "hard round brush, 100% opacity, no soft edges - anti-aliased edges are the only place "
        "readback is uncertain",
        "one colour per region, flat fill, no shading or texture",
        "do not use the eyedropper on a blended edge; pick from this palette every time",
        "leave everything else unpainted so the base grey means 'no station'"],
    "colours": rows,
}, open(os.path.join(OUT, "paint_palette_20.json"), "w"), indent=2)

# swatch sheet
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(11, 6.2), dpi=150)
ax.set_xlim(0, 5)
ax.set_ylim(0, 4)
ax.axis("off")
for k, rgb in enumerate(sel):
    r, c = divmod(k, 5)
    x, y = c, 3 - r
    ax.add_patch(plt.Rectangle((x + .04, y + .04), .92, .92, facecolor=rgb / 255.0,
                               edgecolor="#222", lw=1.2))
    lum = srgb_to_lab(rgb[None, :].astype(float))[0][0]
    ax.text(x + .5, y + .52, "%d" % (k + 1), ha="center", va="center", fontsize=26,
            weight="bold", color="white" if lum < 60 else "black")
    ax.text(x + .5, y + .18, "#%02X%02X%02X" % tuple(rgb), ha="center", va="center",
            fontsize=11, family="monospace", color="white" if lum < 60 else "black")
ax.set_title("Apache Lightning / Large - paint palette, 20 separable colours (min dE76 = %.0f)"
             % D.min(), fontsize=13, pad=12)
plt.tight_layout()
p = os.path.join(OUT, "paint_palette_20.png")
plt.savefig(p, dpi=150, facecolor="white")
print("\nwrote %s and paint_palette_20.json" % os.path.basename(p))
