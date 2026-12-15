"""Build the side-tinted paint base texture. Run by c13 as a subprocess, because Blender's bundled
Python has no PIL while the system interpreter does.

argv: <workdir with uv.npy + side.npy> <output png> <tex size> <grey_left> <grey_right> <grey_centre>
"""
import sys

import numpy as np
from PIL import Image, ImageDraw

td, out, TEX = sys.argv[1], sys.argv[2], int(sys.argv[3])
L, R, Cc = int(sys.argv[4]), int(sys.argv[5]), int(sys.argv[6])

uv = np.load(td + "/uv.npy")        # (nfaces, 3, 2)
side = np.load(td + "/side.npy")    # +1 wearer left, -1 wearer right, 0 centreline band

img = Image.new("RGB", (TEX, TEX), (Cc, Cc, Cc))
dr = ImageDraw.Draw(img)
px = uv.copy()
px[:, :, 0] *= TEX
px[:, :, 1] = (1.0 - px[:, :, 1]) * TEX     # UV origin is bottom-left, image origin is top-left

for s, c, label in ((0, Cc, "centreline"), (1, L, "wearer LEFT"), (-1, R, "wearer RIGHT")):
    idx = np.flatnonzero(side == s)
    for i in idx:
        dr.polygon([tuple(p) for p in px[i]], fill=(c, c, c))
    print("   filled %7d faces with grey %3d  (%s)" % (len(idx), c, label))

img.save(out)
print("   wrote %s" % out)
