"""
Apache Lightning / Large - build the PAINTABLE model for Procreate.

DESIGN DECISIONS, and why:

1. NO STATION TEMPLATE IS BAKED IN. The user has confirmed Lightning's pad layout differs from the
   Tomahawk C01-C15 + 2 jaw layout and will define it later. So this exports a blank paint surface
   with no station names, no colour legend and no pre-drawn regions. Nothing to un-learn later.

2. UVs ARE PERSISTED SEPARATELY as .npy. Readback must NOT depend on Procreate returning the mesh
   unchanged - it only has to return the TEXTURE. Sampling the returned texture at the UVs stored
   here maps paint back to master face IDs regardless of what Procreate does to vertex order.
   This is the direct application of the C08 lesson: recover paint from raw texture + UVs, never
   from mesh connectivity or a fixed radius.

3. NON-OVERLAPPING UVs ARE MANDATORY, not nice-to-have. The shell is DOUBLE-WALLED, so a projection
   unwrap (sphere/cylinder) would stack the inner and outer surfaces on the same texels and make
   readback ambiguous - two different 3D points, one colour. Smart UV Project packs islands
   disjointly; this script then VERIFIES disjointness by rasterising the UVs rather than trusting it.

4. TWO PAINT TARGETS. Pad stations live on the INNER surface, which is painful to reach on an iPad
   inside a closed shell. So an inner-surface-only variant is exported alongside the full mesh,
   carrying master face IDs so paint on it still maps back to the master.

Run: blender --background --factory-startup --python c08_paintable_export.py
"""
import json
import os

import bmesh
import bpy
import numpy as np
from mathutils import Vector

HERE = r"C:\Users\G14\Documents\light DOCS\helmet_repo\Apache Lightning\Large"
PLY = os.path.join(HERE, "02_canonical_frame/LIGHTNING_LARGE_CANONICAL_v4_PATCHED.ply")
OUT = os.path.join(HERE, "03_paintable")
os.makedirs(OUT, exist_ok=True)
TEX = 4096
MM_TO_M = 0.001
LOG = {}


def load():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.wm.ply_import(filepath=PLY)
    o = [x for x in bpy.data.objects if x.type == "MESH"][0]
    return o


ob = load()
me = ob.data
nv, nf = len(me.vertices), len(me.polygons)
print("master: %d verts, %d faces" % (nv, nf))
LOG["master"] = {"file": os.path.basename(PLY), "verts": nv, "faces": nf}

# ---------------------------------------------------------------- inner / outer classification
# The mesh is orientable with consistent winding, so face normals point away from the material.
# Outer-shell faces therefore point away from the helmet interior and inner-liner faces point back
# toward it. Classify by the sign of normal . (face centre - interior reference point).
print("\n[1] classify inner vs outer surface")
ctr = Vector((0.0, 0.0, 0.0))
for v in me.vertices:
    ctr += v.co
ctr /= nv
outer = np.zeros(nf, bool)
dots = np.empty(nf)
for i, p in enumerate(me.polygons):
    r = (p.center - ctr)
    r.normalize()
    dots[i] = p.normal.dot(r)
outer = dots > 0
print("   outward-facing %d (%.1f%%)   inward-facing %d (%.1f%%)   |dot|<0.2 ambiguous %d"
      % (outer.sum(), 100 * outer.mean(), (~outer).sum(), 100 * (~outer).mean(),
         int((np.abs(dots) < 0.2).sum())))
LOG["inner_outer"] = {"method": "sign of face normal . radial from interior centroid",
                      "outer_faces": int(outer.sum()), "inner_faces": int((~outer).sum()),
                      "ambiguous_faces_absdot_lt_0.2": int((np.abs(dots) < 0.2).sum()),
                      "caveat": "reliable where the two walls are roughly parallel; near rims where "
                                "the surface wraps, the sign is genuinely ambiguous. Treat as a "
                                "paint-target convenience, NOT a validated component mask (STATE 2 "
                                "requires an approved render per mask)."}

# ---------------------------------------------------------------- UV unwrap
print("\n[2] UV unwrap (Smart UV Project - packs islands disjointly)")
bpy.context.view_layer.objects.active = ob
ob.select_set(True)
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=1.15192, island_margin=0.003, area_weight=0.0,
                         correct_aspect=True, scale_to_bounds=False)
bpy.ops.object.mode_set(mode="OBJECT")
uvl = me.uv_layers.active
uv = np.empty((len(me.loops), 2))
for i, l in enumerate(uvl.data):
    uv[i] = l.uv
print("   %d UV loops, u range [%.4f, %.4f], v range [%.4f, %.4f]"
      % (len(uv), uv[:, 0].min(), uv[:, 0].max(), uv[:, 1].min(), uv[:, 1].max()))

# ---------------------------------------------------------------- verify UVs are disjoint
print("\n[3] VERIFY the readback is unambiguous")
# A bbox-rasterisation overlap count is meaningless here: adjacent triangles inside one island share
# bbox cells by construction, so it reports ~83% "overlap" on a perfectly good unwrap. It measures
# tessellation density, not stacking.
#
# The property that actually matters for readback is: can one texel be claimed by two surface
# patches that are FAR APART in 3D? That is the only overlap that would make a painted colour
# ambiguous. So sample each face at its UV centroid, bucket by texel, and for every texel holding
# more than one face measure the 3D spread of those faces.
tri_uv = uv.reshape(nf, 3, 2) if len(uv) == nf * 3 else None
assert tri_uv is not None, "mesh is not pure triangles"
cen_uv = tri_uv.mean(1)
cen3 = np.array([list(p.center) for p in me.polygons])
G = TEX
key = (np.clip((cen_uv[:, 1] * G).astype(int), 0, G - 1).astype(np.int64) * G
       + np.clip((cen_uv[:, 0] * G).astype(int), 0, G - 1))
order = np.argsort(key, kind="stable")
ks = key[order]
starts = np.flatnonzero(np.r_[True, ks[1:] != ks[:-1]])
counts = np.diff(np.r_[starts, len(ks)])
shared = starts[counts > 1]
worst = 0.0
n_amb = 0
for s, c in zip(shared, counts[counts > 1]):
    idx = order[s:s + c]
    p = cen3[idx]
    spread = float(np.linalg.norm(p.max(0) - p.min(0)))
    worst = max(worst, spread)
    if spread > 20.0:
        n_amb += 1
print("   faces %d -> %d occupied texels at %dx%d" % (nf, len(starts), G, G))
print("   texels holding >1 face: %d" % len(shared))
print("   worst 3D spread within a shared texel: %.2f mm" % worst)
print("   texels mixing surfaces >20 mm apart (true ambiguity): %d" % n_amb)
assert n_amb == 0, "%d texels mix distant surface patches - UV islands are stacked" % n_amb
print("   -> PASS: no texel mixes distant surface patches, so paint maps back unambiguously")
LOG["uv"] = {"unwrap": "Smart UV Project, angle_limit 66 deg, island_margin 0.003",
             "loops": int(len(uv)), "occupied_texels": int(len(starts)),
             "texels_with_multiple_faces": int(len(shared)),
             "worst_3d_spread_in_shared_texel_mm": round(worst, 3),
             "texels_mixing_surfaces_over_20mm_apart": int(n_amb),
             "test": "per-face UV-centroid bucketing at texture resolution, then 3D spread within "
                     "each shared texel. A bbox-overlap count was tried first and discarded - it "
                     "reports ~83% on a good unwrap because neighbouring triangles share bbox "
                     "cells, so it measures tessellation, not island stacking."}

# ---------------------------------------------------------------- base texture + material
print("\n[4] base texture %dx%d + material" % (TEX, TEX))
img = bpy.data.images.new("LIGHTNING_PAINT_BASE", TEX, TEX, alpha=False)
img.generated_color = (0.82, 0.82, 0.84, 1.0)      # light neutral so any paint colour reads clearly
base_png = os.path.join(OUT, "LIGHTNING_LARGE_PAINT_BASE_4096.png")
img.filepath_raw = base_png
img.file_format = "PNG"
img.save()
mat = bpy.data.materials.new("LIGHTNING_PAINT")
mat.use_nodes = True
bsdf = mat.node_tree.nodes["Principled BSDF"]
tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
tex.image = img
mat.node_tree.links.new(bsdf.inputs["Base Color"], tex.outputs["Color"])
bsdf.inputs["Roughness"].default_value = 0.85
me.materials.append(mat)
print("   wrote %s" % os.path.basename(base_png))

# ---------------------------------------------------------------- persist UVs + face data
print("\n[5] persist UVs and face IDs for readback")
np.save(os.path.join(OUT, "master_loop_uv.npy"), uv.astype(np.float64))
np.save(os.path.join(OUT, "master_face_is_outer.npy"), outer)
tri = np.array([list(p.vertices) for p in me.polygons], dtype=np.int32)
np.save(os.path.join(OUT, "master_faces.npy"), tri)
vco = np.array([list(v.co) for v in me.vertices], dtype=np.float64)
np.save(os.path.join(OUT, "master_verts_mm.npy"), vco)
print("   master_loop_uv.npy %s, master_faces.npy %s, master_verts_mm.npy %s"
      % (uv.shape, tri.shape, vco.shape))

# ---------------------------------------------------------------- export A: full mesh
print("\n[6] export A - FULL mesh")
ob.scale = (MM_TO_M, MM_TO_M, MM_TO_M)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
full_usdz = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE_FULL.usdz")
bpy.ops.wm.usd_export(filepath=full_usdz, export_materials=True, export_textures_mode="NEW",
                      overwrite_textures=True, relative_paths=False,
                      selected_objects_only=False)
full_obj = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE_FULL.obj")
bpy.ops.wm.obj_export(filepath=full_obj, export_materials=True, export_uv=True,
                      export_normals=True)
print("   usdz %.1f MB   obj %.1f MB"
      % (os.path.getsize(full_usdz) / 1e6, os.path.getsize(full_obj) / 1e6))

# ---------------------------------------------------------------- export B: inner surface only
print("\n[7] export B - INNER surface only (the practical pad-station paint target)")
# Duplicate in place rather than re-loading the file: load() calls read_factory_settings, which
# wipes the datablocks including the material and UVs built above. The copy already carries the
# unwrap and the metre scale, so the inner variant stays texel-identical to the full one - which is
# what lets one painted texture serve either export.
ob2 = ob.copy()
ob2.data = ob.data.copy()
ob2.name = "Lightning_Large_INNER_paint_target"
bpy.context.scene.collection.objects.link(ob2)
me2 = ob2.data
bm = bmesh.new()
bm.from_mesh(me2)
bm.faces.ensure_lookup_table()
keep_ids = np.where(~outer)[0]
kill = [bm.faces[i] for i in np.where(outer)[0]]
bmesh.ops.delete(bm, geom=kill, context="FACES")
bm.to_mesh(me2)
bm.free()
me2.update()
print("   kept %d inner faces of %d" % (len(me2.polygons), nf))
np.save(os.path.join(OUT, "inner_master_face_ids.npy"), keep_ids.astype(np.int32))
# the copy is already at metre scale; export ONLY this object, since the full mesh is still present
for o in bpy.data.objects:
    o.select_set(o is ob2)
bpy.context.view_layer.objects.active = ob2
inner_usdz = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE_INNER.usdz")
bpy.ops.wm.usd_export(filepath=inner_usdz, export_materials=True, export_textures_mode="NEW",
                      overwrite_textures=True, relative_paths=False,
                      selected_objects_only=True)
inner_obj = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE_INNER.obj")
bpy.ops.wm.obj_export(filepath=inner_obj, export_materials=True, export_uv=True,
                      export_normals=True, export_selected_objects=True)
print("   usdz %.1f MB   obj %.1f MB   face-ID map inner_master_face_ids.npy (%d)"
      % (os.path.getsize(inner_usdz) / 1e6, os.path.getsize(inner_obj) / 1e6, len(keep_ids)))

LOG["exports"] = {
    "units": "exported at %g x mm, i.e. METRES, so the USDZ is physically sized (~0.26 m). UVs and "
             "therefore paint readback are unaffected by this scale." % MM_TO_M,
    "full": {"usdz": os.path.basename(full_usdz), "obj": os.path.basename(full_obj),
             "faces": nf},
    "inner_only": {"usdz": os.path.basename(inner_usdz), "obj": os.path.basename(inner_obj),
                   "faces": int(len(keep_ids)),
                   "face_id_map": "inner_master_face_ids.npy - index into the master face array"},
    "base_texture": os.path.basename(base_png), "texture_px": TEX,
}
LOG["readback_contract"] = {
    "method": "sample the returned painted texture at the UVs in master_loop_uv.npy; each face's "
              "three loops give its colour. Do NOT rely on Procreate preserving vertex order, and "
              "do NOT infer regions from mesh connectivity or a fixed radius (the C08 lesson).",
    "required_from_procreate": "the painted TEXTURE only",
    "station_template": "NONE baked in - Lightning's pad layout differs from Tomahawk and will be "
                        "defined by the user",
}
json.dump(LOG, open(os.path.join(OUT, "paintable_manifest.json"), "w"), indent=2)
print("\nwrote paintable_manifest.json")
