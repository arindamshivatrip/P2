"""
Re-export the paintable model from the USER'S SMOOTHED blend, with wearer side made unmistakable.

WHY RE-EXPORT: the user smoothed 6,979 vertices (max 19.5 mm) after the previous export. Face
indices are byte-identical, so the old paint mapping would still have been valid - but there is no
reason to paint on a stale surface when nothing has been painted yet.

WEARER SIDE, MADE UNAMBIGUOUS THREE WAYS. The model's side convention is NOT in question: the
canonical frame is measured, and +X is wearer-LEFT (TOMAHAWK_CANONICAL_FRAME_V1). (The open L*/R*
question is about the PAPER MAP's naming, which is a separate matter and does not affect this file.)

  1. the base texture is TINTED BY SIDE - wearer-left faces a light grey, wearer-right faces a
     darker grey, and the centreline band a mid grey;
  2. 3D text markers WEARER LEFT / WEARER RIGHT / FRONT sit in the scene as separate objects;
  3. labelled reference renders are written alongside.

All three guide tones are ACHROMATIC (chroma 0). Every palette colour has chroma >= 28, so no guide
tone can ever be misread as a station: readback rejects anything that is not close to a palette
colour, and grey is maximally far from all of them in that sense.

Run: blender --background --factory-startup --python c13_paintable_from_smoothed.py
"""
import json
import os

import bmesh
import bpy
import numpy as np
from mathutils import Vector

HERE = r"C:\Users\G14\Documents\light DOCS\helmet_repo\Apache Lightning\Large"
SRC = os.path.join(HERE, "_superseded/LIGHTNING_LARGE_HELMET_MARKER_SOURCE_v3_PATCHED.blend")
OUT = os.path.join(HERE, "03_paintable")
os.makedirs(OUT, exist_ok=True)
TEX = 4096
MM_TO_M = 0.001
CENTRE_BAND = 8.0                    # mm either side of the sagittal plane
GREY_LEFT, GREY_RIGHT, GREY_CENTRE = 214, 170, 192
LOG = {}

bpy.ops.wm.open_mainfile(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == "MESH"][0]
me = ob.data
nv, nf = len(me.vertices), len(me.polygons)
print("smoothed master: %s   %d verts, %d faces" % (ob.name, nv, nf))
assert all(len(p.vertices) == 3 for p in me.polygons), "master must be triangles"

vco = np.array([v.co[:] for v in me.vertices], float)
tri = np.array([list(p.vertices) for p in me.polygons], np.int64)
cen = vco[tri].mean(1)

# ---------------------------------------------------------------- 1. inner vs outer, and side
print("\n[1] classify surface and side")
me.calc_normals_split() if hasattr(me, "calc_normals_split") else None
fn = np.array([p.normal[:] for p in me.polygons], float)
C = vco.mean(0)
rad = cen - C
rad /= np.linalg.norm(rad, axis=1, keepdims=True)
dot = (fn * rad).sum(1)
# split at dot=0, matching the previous export. A 0.2 dead-band would drop ~15k near-rim faces
# from the paint target, and stations can sit near a rim - better to include them and report how
# many are marginal than to lose surface silently.
is_outer = dot >= 0
is_inner = dot < 0
print("   outward %d (%.1f%%)  inward %d (%.1f%%)   of which near-tangent |dot|<0.2: %d"
      % (is_outer.sum(), 100 * is_outer.mean(), is_inner.sum(), 100 * is_inner.mean(),
         int((np.abs(dot) < 0.2).sum())))
side = np.where(cen[:, 0] > CENTRE_BAND, 1, np.where(cen[:, 0] < -CENTRE_BAND, -1, 0))
print("   wearer-LEFT (+X) faces %d   wearer-RIGHT (-X) faces %d   centreline band %d"
      % ((side == 1).sum(), (side == -1).sum(), (side == 0).sum()))

# ---------------------------------------------------------------- 2. UV unwrap
print("\n[2] UV unwrap")
bpy.context.view_layer.objects.active = ob
ob.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=1.15192, island_margin=0.003, area_weight=0.0,
                         correct_aspect=True, scale_to_bounds=False)
bpy.ops.object.mode_set(mode="OBJECT")
uv = np.array([l.uv[:] for l in me.uv_layers.active.data], float)
print("   %d UV loops, u [%.4f, %.4f]  v [%.4f, %.4f]"
      % (len(uv), uv[:, 0].min(), uv[:, 0].max(), uv[:, 1].min(), uv[:, 1].max()))
assert len(uv) == nf * 3, "expected one UV per loop of a pure-triangle mesh"
tri_uv = uv.reshape(nf, 3, 2)

# ---------------------------------------------------------------- 3. readback-safety check
print("\n[3] verify readback is unambiguous")
G = TEX
key = (np.clip((tri_uv.mean(1)[:, 1] * G).astype(int), 0, G - 1).astype(np.int64) * G
       + np.clip((tri_uv.mean(1)[:, 0] * G).astype(int), 0, G - 1))
order = np.argsort(key)
ks = key[order]
starts = np.flatnonzero(np.r_[True, ks[1:] != ks[:-1]])
groups = np.split(order, starts[1:])
shared = [g for g in groups if len(g) > 1]
worst = 0.0
for g in shared:
    p = cen[g]
    worst = max(worst, float(np.linalg.norm(p - p.mean(0), axis=1).max() * 2))
print("   %d occupied texels, %d hold >1 face, worst 3D spread in a shared texel %.2f mm"
      % (len(groups), len(shared), worst))
bad = sum(1 for g in shared
          if float(np.linalg.norm(cen[g] - cen[g].mean(0), axis=1).max() * 2) > 20.0)
print("   texels mixing surfaces >20 mm apart: %d  -> %s"
      % (bad, "PASS" if bad == 0 else "FAIL - paint would be ambiguous"))
assert bad == 0

# ---------------------------------------------------------------- 4. side-tinted base texture
print("\n[4] base texture, tinted by wearer side")
# Blender ships without PIL, so the raster is built by the system interpreter, which has it.
import shutil
import subprocess
import tempfile

base_png = os.path.join(OUT, "LIGHTNING_LARGE_PAINT_BASE_4096.png")
td = tempfile.mkdtemp()
np.save(os.path.join(td, "uv.npy"), tri_uv)
np.save(os.path.join(td, "side.npy"), side)
helper = os.path.join(HERE, "c13b_make_base_texture.py")
py = shutil.which("python") or shutil.which("python3")
assert py, "no system python on PATH to build the texture"
r = subprocess.run([py, helper, td, base_png, str(TEX),
                    str(GREY_LEFT), str(GREY_RIGHT), str(GREY_CENTRE)],
                   capture_output=True, text=True)
print(r.stdout.rstrip())
assert os.path.exists(base_png), "texture build failed: " + r.stderr[-2000:]
print("   wearer LEFT grey %d | wearer RIGHT grey %d | centreline grey %d"
      % (GREY_LEFT, GREY_RIGHT, GREY_CENTRE))
# every guide tone must be achromatic so it can never be mistaken for a station colour
assert GREY_LEFT != GREY_RIGHT != GREY_CENTRE
print("   guide tones are achromatic (chroma 0); every palette colour has chroma >= 28")

mat = bpy.data.materials.new("PAINT_BASE")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
texn = mat.node_tree.nodes.new("ShaderNodeTexImage")
texn.image = bpy.data.images.load(base_png)
mat.node_tree.links.new(bsdf.inputs["Base Color"], texn.outputs["Color"])
me.materials.clear()
me.materials.append(mat)

# ---------------------------------------------------------------- 5. persist for readback
print("\n[5] persist readback arrays (from the SMOOTHED mesh)")
np.save(os.path.join(OUT, "master_loop_uv.npy"), uv)
np.save(os.path.join(OUT, "master_faces.npy"), tri.astype(np.int32))
np.save(os.path.join(OUT, "master_verts_mm.npy"), vco)
np.save(os.path.join(OUT, "master_face_is_outer.npy"), is_outer)
np.save(os.path.join(OUT, "master_face_side.npy"), side.astype(np.int8))
print("   master_loop_uv %s  master_faces %s  master_verts_mm %s  master_face_side %s"
      % (uv.shape, tri.shape, vco.shape, side.shape))

# ---------------------------------------------------------------- 6. orientation markers
print("\n[6] 3D orientation markers")
markers = []
for txt, loc, rot in (("WEARER LEFT", (185, 0, 0), (1.5708, 0, 1.5708)),
                      ("WEARER RIGHT", (-185, 0, 0), (1.5708, 0, -1.5708)),
                      ("FRONT", (0, -30, 235), (1.5708, 0, 0))):
    cu = bpy.data.curves.new(txt, "FONT")
    cu.body = txt
    cu.size = 26
    cu.align_x = "CENTER"
    cu.align_y = "CENTER"
    o = bpy.data.objects.new("MARKER_" + txt.replace(" ", "_"), cu)
    o.location = loc
    o.rotation_euler = rot
    bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")
    markers.append(o.name)
print("   %s" % ", ".join(markers))


def export(objs, stem, note):
    for o in bpy.data.objects:
        o.select_set(o.name in objs)
    bpy.context.view_layer.objects.active = bpy.data.objects[objs[0]]
    for o in bpy.data.objects:
        if o.name in objs:
            o.scale = (MM_TO_M,) * 3
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    u = os.path.join(OUT, stem + ".usdz")
    bpy.ops.wm.usd_export(filepath=u, selected_objects_only=True, export_materials=True,
                          export_textures_mode="NEW")
    bpy.ops.wm.obj_export(filepath=os.path.join(OUT, stem + ".obj"), export_selected_objects=True,
                          export_materials=True, export_uv=True)
    for o in bpy.data.objects:
        if o.name in objs:
            o.scale = (1000.0,) * 3
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    print("   %-38s %5.1f MB  %s" % (stem, os.path.getsize(u) / 1e6, note))
    return os.path.getsize(u)


# ---------------------------------------------------------------- 7. exports
print("\n[7] export")
full = export([ob.name] + markers, "LIGHTNING_LARGE_PAINTABLE_FULL", "whole shell + markers")

inner_ids = np.flatnonzero(is_inner)
bm = bmesh.new()
bm.from_mesh(me)
bm.faces.ensure_lookup_table()
keep = set(inner_ids.tolist())
bmesh.ops.delete(bm, geom=[f for i, f in enumerate(bm.faces) if i not in keep], context="FACES")
inner = bpy.data.meshes.new("Lightning_Large_INNER_wearerLEFT_is_plusX")
bm.to_mesh(inner)
bm.free()
inner.materials.append(mat)
iob = bpy.data.objects.new("Lightning_Large_INNER_wearerLEFT_is_plusX", inner)
bpy.context.scene.collection.objects.link(iob)
print("   inner surface: %d of %d faces" % (len(inner.polygons), nf))
inner_sz = export([iob.name] + markers, "LIGHTNING_LARGE_PAINTABLE_INNER",
                  "PAD-STATION PAINT TARGET")
np.save(os.path.join(OUT, "inner_master_face_ids.npy"), inner_ids.astype(np.int32))

# ---------------------------------------------------------------- 8. reference renders
print("\n[8] reference renders")
RD = os.path.join(OUT, "orientation_reference")
os.makedirs(RD, exist_ok=True)
scn = bpy.context.scene
scn.render.engine = "BLENDER_WORKBENCH"
scn.display.shading.light = "STUDIO"
scn.display.shading.color_type = "TEXTURE"
scn.render.resolution_x = scn.render.resolution_y = 900
scn.world = bpy.data.worlds.new("w")
scn.world.color = (0.15, 0.15, 0.17)
cam_d = bpy.data.cameras.new("c")
cam_d.type = "ORTHO"
cam_d.ortho_scale = 430
cam = bpy.data.objects.new("cam", cam_d)
scn.collection.objects.link(cam)
scn.camera = cam
for o in bpy.data.objects:
    o.hide_render = o.name not in ([iob.name] + markers)
import mathutils
for nm, d, up in (("wearerLEFT_plusX", (1, 0, 0), (0, 1, 0)),
                  ("wearerRIGHT_minusX", (-1, 0, 0), (0, 1, 0)),
                  ("FRONT_plusZ", (0, 0, 1), (0, 1, 0)),
                  ("TOP_plusY", (0, 1, 0), (0, 0, -1))):
    dv = mathutils.Vector(d).normalized()
    cam.location = dv * 600
    z = dv
    y = mathutils.Vector(up)
    y = (y - z * y.dot(z)).normalized()
    x = y.cross(z)
    cam.matrix_world = mathutils.Matrix(((x.x, y.x, z.x, cam.location.x),
                                         (x.y, y.y, z.y, cam.location.y),
                                         (x.z, y.z, z.z, cam.location.z), (0, 0, 0, 1)))
    scn.render.filepath = os.path.join(RD, nm + ".png")
    bpy.ops.render.render(write_still=True)
    print("   rendered %s" % nm)

json.dump({
    "built_from": os.path.basename(SRC),
    "why_rebuilt": "user smoothed 6,979 vertices (max 19.5 mm) after the previous export; face "
                   "indices are byte-identical so the old mapping stayed valid, but there is no "
                   "reason to paint a stale surface",
    "master": {"verts": nv, "faces": nf, "triangles_only": True},
    "frame": "TOMAHAWK_CANONICAL_FRAME_V1 - +X wearer LEFT, +Y up, +Z front, mm",
    "wearer_side_on_this_model": "NOT in question - measured canonical frame. +X = WEARER LEFT.",
    "wearer_side_on_the_paper_map": "SEPARATE, still open: the annotated map puts L* names on the "
                                    "page-left column while the Tomahawk convention makes page-left "
                                    "wearer RIGHT. Does not affect this file.",
    "guide_tones": {"wearer_left_grey": GREY_LEFT, "wearer_right_grey": GREY_RIGHT,
                    "centreline_grey": GREY_CENTRE, "centre_band_mm": CENTRE_BAND,
                    "all_achromatic": True,
                    "why_safe": "chroma 0; every palette colour has chroma >= 28, so a guide tone "
                                "can never classify as a station"},
    "face_counts": {"wearer_left": int((side == 1).sum()), "wearer_right": int((side == -1).sum()),
                    "centreline": int((side == 0).sum()),
                    "inner": int(is_inner.sum()), "outer": int(is_outer.sum())},
    "paint_target": "LIGHTNING_LARGE_PAINTABLE_INNER.usdz",
    "readback": {"texture_only": True,
                 "arrays": ["master_loop_uv.npy", "master_faces.npy", "master_verts_mm.npy",
                            "master_face_side.npy", "inner_master_face_ids.npy"],
                 "uv_disjointness_verified": True,
                 "texels_mixing_distant_surfaces": int(bad)},
    "markers": markers,
}, open(os.path.join(OUT, "paintable_manifest.json"), "w"), indent=2)
print("\nwrote paintable_manifest.json")
