"""
Minimal paintable export - one mesh, one material, one texture. Nothing else.

WHY THIS REPLACES c13: the previous USDZ would not load. The likely cause is the three text-marker
objects that were exported alongside the shell - converted FONT meshes carry NO UV layer and no
material, and a mixed bag like that is exactly what a strict USDZ reader rejects. They are gone.
The side tinting is gone too: wearer side belongs on the COLOURED MAP, not baked into the model.

So this file is just the model:
  * ONE object, inner surface only, pure triangles
  * ONE material, ONE 4096 texture, flat neutral grey
  * UVs REUSED from master_loop_uv.npy, not re-unwrapped - so every readback array already on disk
    stays valid, byte for byte
  * exported in metres (USDZ convention), scale applied once

Both USDZ and OBJ are written. If USDZ still refuses to open, use the OBJ - Procreate reads
OBJ+MTL+PNG reliably, and a zip of the three is written for that case.

Run: blender --background --factory-startup --python c14_paintable_minimal.py
"""
import json
import os
import zipfile

import bmesh
import bpy
import numpy as np

HERE = r"C:\Users\G14\Documents\light DOCS\helmet_repo\Apache Lightning\Large"
SRC = os.path.join(HERE, "_superseded/LIGHTNING_LARGE_HELMET_MARKER_SOURCE_v3_PATCHED.blend")
OUT = os.path.join(HERE, "03_paintable")
TEX = 4096
BASE_GREY = 200
MM_TO_M = 0.001

uv_saved = np.load(os.path.join(OUT, "master_loop_uv.npy"))
inner_ids = np.load(os.path.join(OUT, "inner_master_face_ids.npy"))

bpy.ops.wm.open_mainfile(filepath=SRC)
# drop everything that is not the shell - empties, markers, cameras, lights
mesh_objs = [o for o in bpy.data.objects if o.type == "MESH"]
assert len(mesh_objs) == 1, [o.name for o in mesh_objs]
ob = mesh_objs[0]
for o in list(bpy.data.objects):
    if o is not ob:
        bpy.data.objects.remove(o, do_unlink=True)
me = ob.data
nf = len(me.polygons)
print("shell: %d verts, %d faces, objects in file now: %d"
      % (len(me.vertices), nf, len(bpy.data.objects)))
assert all(len(p.vertices) == 3 for p in me.polygons)
assert len(uv_saved) == nf * 3, (len(uv_saved), nf * 3)

# ---------------------------------------------------------------- reuse the persisted UVs
while me.uv_layers:
    me.uv_layers.remove(me.uv_layers[0])
uvl = me.uv_layers.new(name="UVMap")
for i, l in enumerate(uvl.data):
    l.uv = uv_saved[i]
print("UVs re-applied from master_loop_uv.npy (%d loops) - readback arrays unchanged" % len(uv_saved))

# ---------------------------------------------------------------- flat base texture, no PIL needed
img = bpy.data.images.new("PAINT_BASE", TEX, TEX, alpha=False)
g = BASE_GREY / 255.0
px = np.tile(np.array([g, g, g, 1.0], np.float32), TEX * TEX)
img.pixels.foreach_set(px)
base_png = os.path.join(OUT, "LIGHTNING_LARGE_PAINT_BASE_4096.png")
img.filepath_raw = base_png
img.file_format = "PNG"
img.save()
print("flat base texture written: grey %d, %dx%d" % (BASE_GREY, TEX, TEX))

mat = bpy.data.materials.new("PAINT_BASE")
mat.use_nodes = True
nt = mat.node_tree
bsdf = nt.nodes["Principled BSDF"]
tn = nt.nodes.new("ShaderNodeTexImage")
tn.image = img
nt.links.new(bsdf.inputs["Base Color"], tn.outputs["Color"])
bsdf.inputs["Roughness"].default_value = 0.9
if "Specular IOR Level" in bsdf.inputs:
    bsdf.inputs["Specular IOR Level"].default_value = 0.1
me.materials.clear()
me.materials.append(mat)

# ---------------------------------------------------------------- FULL shell, not inner-only
# The whole shell is exported. An earlier version shipped the inner surface alone as "the practical
# pad-station target"; that was a choice made for the user rather than by them. The full mesh keeps
# every face, and master_loop_uv.npy already covers all of it, so no subsetting is needed anywhere.
ob.name = ob.data.name = "Lightning_Large_Full"
print("full shell kept: %d faces (no subsetting)" % len(me.polygons))
assert len(me.polygons) == nf, (len(me.polygons), nf)

# flat shading off / smooth on, and no loose verts - readers dislike stray geometry
for p in me.polygons:
    p.use_smooth = True
bm = bmesh.new()
bm.from_mesh(me)
loose = [v for v in bm.verts if not v.link_faces]
if loose:
    bmesh.ops.delete(bm, geom=loose, context="VERTS")
    bm.to_mesh(me)
    me.update()
bm.free()
print("loose vertices removed: %d" % len(loose))

# ---------------------------------------------------------------- export in metres
ob.select_set(True)
bpy.context.view_layer.objects.active = ob
# scale the mesh DATA rather than the object: transform_apply needs UI context and fails headless,
# and leaving a non-unit object scale is exactly the kind of thing a strict reader trips over
co = np.empty(len(me.vertices) * 3)
me.vertices.foreach_get("co", co)
me.vertices.foreach_set("co", co * MM_TO_M)
me.update()
ob.scale = (1.0, 1.0, 1.0)
ob.location = (0.0, 0.0, 0.0)
ob.rotation_euler = (0.0, 0.0, 0.0)
V = np.array([v.co[:] for v in me.vertices])
print("exported extent (m): %s" % np.round(V.max(0) - V.min(0), 3).tolist())

usdz = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE.usdz")
bpy.ops.wm.usd_export(filepath=usdz, selected_objects_only=True, export_materials=True,
                      export_textures_mode="NEW", export_animation=False)
objp = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE.obj")
bpy.ops.wm.obj_export(filepath=objp, export_selected_objects=True, export_materials=True,
                      export_uv=True, export_normals=True, export_triangulated_mesh=True,
                      path_mode="COPY")
print("usdz %.1f MB   obj %.1f MB" % (os.path.getsize(usdz) / 1e6, os.path.getsize(objp) / 1e6))

zp = os.path.join(OUT, "LIGHTNING_LARGE_PAINTABLE_OBJ.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    for f in (objp, objp[:-4] + ".mtl", base_png):
        if os.path.exists(f):
            z.write(f, os.path.basename(f))
print("obj bundle: %s (%.1f MB)" % (os.path.basename(zp), os.path.getsize(zp) / 1e6))

json.dump({
    "file": "LIGHTNING_LARGE_PAINTABLE.usdz  (fallback: LIGHTNING_LARGE_PAINTABLE_OBJ.zip)",
    "replaces": "the inner-only export - the full shell is what was wanted",
    "likely_cause_of_failure": "text-marker objects exported alongside the shell had no UV layer "
                               "and no material; a mixed set like that is what strict USDZ readers "
                               "reject",
    "contents": "ONE object, ONE material, ONE texture. FULL shell - inner AND outer. No markers, no side tint, no extra objects.",
    "wearer_side": "NOT marked on the model, by request - it lives on the coloured map. For "
                   "reference the frame is unchanged: +X wearer LEFT, +Y up, +Z front.",
    "built_from": os.path.basename(SRC),
    "faces": len(me.polygons), "verts": len(me.vertices),
    "units_in_file": "metres (USDZ convention); source is mm",
    "scope": "FULL shell, all faces",
    "uvs": "REUSED from master_loop_uv.npy - not re-unwrapped, so every readback array on disk "
           "remains valid byte for byte",
    "readback_arrays_unchanged": ["master_loop_uv.npy", "master_faces.npy", "master_verts_mm.npy",
                                  "master_face_side.npy", "inner_master_face_ids.npy"],
    "base_grey": BASE_GREY,
}, open(os.path.join(OUT, "paintable_minimal_manifest.json"), "w"), indent=2)
print("\nwrote paintable_minimal_manifest.json")
