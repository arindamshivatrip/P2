"""XL x03 - render the registry for visual approval.

Every ray drawn as a 40 mm rod from its origin along its direction, coloured by station, over the
shell cut to its wearer-right half so the interior and the rays are both visible. A registry that
passes every numeric gate can still be pointing at the wrong surface; this is the check no
assertion covers.

Run: blender --background --factory-startup --python x03_render_rays.py
"""
import json
import os

import bmesh
import bpy
import mathutils
import numpy as np

HERE = os.path.dirname(os.path.abspath(bpy.data.filepath or __file__))
HERE = r"C:\Users\G14\Documents\light DOCS\helmet_repo\Apache Lightning\XL\05_station_ray_registry"
XL = os.path.dirname(HERE)
REG = os.path.join(HERE, "xl_ray_registry")
OUT = os.path.join(HERE, "renders")
os.makedirs(OUT, exist_ok=True)

V = np.load(os.path.join(XL, "02_canonical_frame", "master_verts_canonical_earorigin_mm.npy")).astype(np.float64)
F = np.load(os.path.join(XL, "01_cleanup", "master_faces.npy")).astype(np.int64)
O = np.load(os.path.join(REG, "ray_O.npy"))
D = np.load(os.path.join(REG, "ray_D.npy"))
SI = np.load(os.path.join(REG, "ray_stationidx.npy"))
names = json.load(open(os.path.join(REG, "station_order.json")))["station_order"]
RAY_LEN = 40.0

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def mat(nm, rgb):
    m = bpy.data.materials.new(nm)
    m.diffuse_color = (*rgb, 1.0)
    return m


# shell
me = bpy.data.meshes.new("XL_shell")
me.from_pydata([tuple(v) for v in V], [], [tuple(f) for f in F])
me.update()
me.materials.append(mat("M_SHELL", (0.78, 0.78, 0.80)))
shell = bpy.data.objects.new("XL_shell", me)
sc.collection.objects.link(shell)

# station colours - a deterministic spread, not random
PAL = [(0.90, 0.10, 0.10), (0.95, 0.45, 0.05), (0.95, 0.80, 0.05), (0.55, 0.85, 0.10),
       (0.10, 0.75, 0.25), (0.10, 0.80, 0.65), (0.10, 0.65, 0.95), (0.20, 0.35, 0.95),
       (0.50, 0.25, 0.92), (0.80, 0.20, 0.85)]
MATS = [mat("M_" + n, PAL[i % len(PAL)]) for i, n in enumerate(names)]

# one joined mesh of rods per station, so the scene stays light
for si, nm in enumerate(names):
    m = SI == si
    bm = bmesh.new()
    for o, d in zip(O[m], D[m]):
        t = bmesh.ops.create_cone(bm, cap_ends=True, segments=6, radius1=0.55, radius2=0.55,
                                  depth=RAY_LEN)["verts"]
        c = mathutils.Vector(o) + mathutils.Vector(d) * (RAY_LEN / 2.0)
        R = mathutils.Vector(d).to_track_quat("Z", "Y").to_matrix().to_4x4()
        R.translation = c
        bmesh.ops.transform(bm, matrix=R, verts=t)
    mesh = bpy.data.meshes.new("RAYS_" + nm)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(MATS[si])
    sc.collection.objects.link(bpy.data.objects.new("RAYS_" + nm, mesh))

# sagittal cutaway: drop the wearer-left half of the shell
bm = bmesh.new()
bm.from_mesh(shell.data)
bm.verts.ensure_lookup_table()
doom = [v for v in bm.verts if v.co.x > 2.0]
if doom:
    bmesh.ops.delete(bm, geom=doom, context="VERTS")
bm.to_mesh(shell.data)
bm.free()
shell.data.update()
print("[r] cutaway shell: %d faces" % len(shell.data.polygons))

sc.render.engine = "BLENDER_WORKBENCH"
sc.render.resolution_x = sc.render.resolution_y = 1500
sc.display.shading.light = "STUDIO"
sc.display.shading.color_type = "MATERIAL"
sc.display.shading.show_cavity = True


def shoot(name, dirv, scale, target):
    d = mathutils.Vector(dirv).normalized()
    up = mathutils.Vector((0, 1, 0)) if abs(d.y) < 0.9 else mathutils.Vector((0, 0, -1))
    cy = (up - d * up.dot(d)).normalized()
    cx = cy.cross(d).normalized()
    cd = bpy.data.cameras.new(name)
    cd.type = "ORTHO"
    cd.ortho_scale = scale
    cd.clip_start, cd.clip_end = 1.0, 40000.0
    cam = bpy.data.objects.new(name, cd)
    T = mathutils.Vector(target)
    cam.matrix_world = mathutils.Matrix(
        ((cx.x, cy.x, d.x, T.x + d.x * 3000), (cx.y, cy.y, d.y, T.y + d.y * 3000),
         (cx.z, cy.z, d.z, T.z + d.z * 3000), (0, 0, 0, 1)))
    sc.collection.objects.link(cam)
    sc.camera = cam
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    print("[r] wrote %s.png" % name)


shoot("XL_RAYS_SAGITTAL", (1, 0, 0), 360.0, (0, 0, 0))
shoot("XL_RAYS_FRONT", (0, 0, 1), 360.0, (0, 0, 0))
shoot("XL_RAYS_REAR", (0, 0, -1), 360.0, (0, 0, 0))
shoot("XL_RAYS_TOP", (0, 1, 0), 360.0, (0, 0, 0))

json.dump({"task": "XL x03 - ray render",
           "ray_length_mm": RAY_LEN,
           "cutaway": "shell trimmed to the wearer-RIGHT half (x <= 2.0) so the interior is visible",
           "colour": "one colour per station, deterministic palette cycle - identity is by "
                     "grouping, not by looking a colour up",
           "purpose": "a registry can pass every numeric gate and still point at the wrong surface. "
                      "This is the check no assertion covers.",
           "renders": ["XL_RAYS_SAGITTAL.png", "XL_RAYS_FRONT.png", "XL_RAYS_REAR.png",
                       "XL_RAYS_TOP.png"]},
          open(os.path.join(HERE, "xl_ray_render.json"), "w"), indent=1)
print("[r] DONE")
