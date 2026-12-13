"""Generate instancing-ready Blender 5.3 cyber palm tree and rooftop spire/comms mast GLBs.

Run via:
  scripts\\blender.cmd --background --factory-startup --python-exit-code 1 --python scripts/build_cyber_props.py
"""
from pathlib import Path
from math import cos, sin, pi
import bpy
import bmesh
from mathutils import Vector, Matrix

if not bpy.app.background or bpy.data.filepath:
    raise RuntimeError("Run in a fresh --background --factory-startup Blender session")

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "models"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def make_mat(name, color, metallic=0.0, roughness=0.6, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):
        mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def export_glb(path: Path):
    res = bpy.ops.export_scene.gltf(
        filepath=str(path),
        export_format="GLB",
        export_apply=True,
        export_yup=True,
        export_normals=True,
    )
    if "FINISHED" not in res:
        raise RuntimeError(f"Export failed for {path}")
    print(f"EXPORTED: {path} ({path.stat().st_size} bytes)")


def build_cyber_palm():
    """Ref-2 inspired curved silhouette palm tree (~360 tris, Y-up after glTF export)."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    trunk_mat = make_mat("PalmTrunk", (0.14, 0.11, 0.10), metallic=0.05, roughness=0.88)
    frond_mat = make_mat("PalmFrond", (0.04, 0.14, 0.09), metallic=0.04, roughness=0.58)
    frond_mat.use_backface_culling = False

    # 1. Curved tapered trunk along Blender +Z (exports as Three.js +Y)
    bm = bmesh.new()
    segs = 9
    sides = 7
    rings = []
    H = 9.2
    for i in range(segs + 1):
        t = i / segs
        z = t * H
        lean_x = sin(t * pi * 0.65) * 1.15
        lean_y = (1.0 - cos(t * pi * 0.45)) * 0.45
        rad = 0.30 * (1.0 - t * 0.58) * (1.0 + 0.06 * sin(i * 2.5))
        ring = []
        for s in range(sides):
            a = (s / sides) * 2 * pi
            ring.append(bm.verts.new((lean_x + cos(a) * rad, lean_y + sin(a) * rad, z)))
        rings.append(ring)
    for i in range(segs):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(sides):
            sn = (s + 1) % sides
            bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("PalmTrunkMesh")
    bm.to_mesh(mesh)
    bm.free()
    trunk_obj = bpy.data.objects.new("PalmTrunk", mesh)
    trunk_obj.data.materials.append(trunk_mat)
    bpy.context.collection.objects.link(trunk_obj)

    # 2. Layered arching serrated palm fronds (11 fronds in 2 natural tiers)
    crown = Vector((sin(pi * 0.65) * 1.15, (1.0 - cos(pi * 0.45)) * 0.45, H - 0.15))
    bm_f = bmesh.new()
    tiers = [
        (6, 0.15, 3.6, 0.68, 0.0),    # lower wide drooping fronds
        (5, 0.55, 2.9, 0.54, 0.35),   # upper lifting crown fronds
    ]
    for count, pitch_up, length, width, phase in tiers:
        for k in range(count):
            ang = phase + (k / count) * 2 * pi + 0.12 * sin(k * 3.1)
            dir_xy = Vector((cos(ang), sin(ang), 0.0))
            side_xy = Vector((-sin(ang), cos(ang), 0.0))
            # 5 ribs along each frond arching upward then drooping gracefully
            ribs = []
            steps = 5
            for s in range(steps + 1):
                u = s / steps
                r = u * length
                arch_z = pitch_up * r * (1.0 - 0.55 * u) - 1.35 * (u ** 2.3)
                w = width * sin(min(1.0, u * 1.12) * pi * 0.92) * (1.0 - 0.25 * u)
                if s == steps:
                    w = 0.04
                center = crown + dir_xy * r + Vector((0, 0, arch_z))
                droop_edge = Vector((0, 0, -w * 0.36))
                v_l = bm_f.verts.new(center - side_xy * w + droop_edge)
                v_c = bm_f.verts.new(center + Vector((0, 0, 0.04)))
                v_r = bm_f.verts.new(center + side_xy * w + droop_edge)
                ribs.append((v_l, v_c, v_r))
            for s in range(steps):
                aL, aC, aR = ribs[s]
                bL, bC, bR = ribs[s + 1]
                bm_f.faces.new((aL, bL, bC, aC))
                bm_f.faces.new((aC, bC, bR, aR))
    bmesh.ops.recalc_face_normals(bm_f, faces=bm_f.faces)
    mesh_f = bpy.data.meshes.new("PalmFrondsMesh")
    bm_f.to_mesh(mesh_f)
    bm_f.free()
    frond_obj = bpy.data.objects.new("PalmFronds", mesh_f)
    frond_obj.data.materials.append(frond_mat)
    bpy.context.collection.objects.link(frond_obj)

    export_glb(OUT_DIR / "cyber_palm.glb")


def build_cyber_rooftop():
    """Ref-1 / Ref-3 rooftop lattice comms mast, microwave dishes, HVAC & aviation beacon."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    steel_mat = make_mat("CyberSteel", (0.06, 0.08, 0.13), metallic=0.82, roughness=0.35)
    beacon_mat = make_mat("CyberBeacon", (1.0, 0.14, 0.32), metallic=0.1, roughness=0.2,
                          emission=(1.0, 0.12, 0.35), emission_strength=4.5)

    bm = bmesh.new()

    def add_box(cx, cy, cz, sx, sy, sz):
        m = Matrix.Translation((cx, cy, cz)) @ Matrix.Diagonal((sx, sy, sz, 1.0))
        bmesh.ops.create_cube(bm, size=1.0, matrix=m)

    # Rooftop mechanical base housing
    add_box(0.0, 0.0, 1.1, 4.6, 3.6, 2.2)
    add_box(-1.6, 0.2, 2.5, 1.3, 2.4, 0.9)

    # Tapered 4-leg lattice spire rising 18m above roof (Ref 1 right-side silhouette!)
    mast_h = 18.0
    for sx in (-1, 1):
        for sy in (-1, 1):
            for seg in range(5):
                t0 = seg / 5.0
                t1 = (seg + 1) / 5.0
                r0 = 1.25 * (1.0 - t0 * 0.72)
                r1 = 1.25 * (1.0 - t1 * 0.72)
                z0 = 2.2 + t0 * mast_h
                z1 = 2.2 + t1 * mast_h
                # Vertical leg segment
                add_box(sx * (r0 + r1) * 0.5, sy * (r0 + r1) * 0.5, (z0 + z1) * 0.5, 0.16, 0.16, (z1 - z0) + 0.1)
    # Horizontal cross-braces + antenna wings
    for seg in range(1, 6):
        t = seg / 5.0
        r = 1.25 * (1.0 - t * 0.72)
        z = 2.2 + t * mast_h
        add_box(0, r, z, r * 2.1, 0.14, 0.14)
        add_box(0, -r, z, r * 2.1, 0.14, 0.14)
        add_box(r, 0, z, 0.14, r * 2.1, 0.14)
        add_box(-r, 0, z, 0.14, r * 2.1, 0.14)

    # 3 microwave dishes mounted on mast sides (like Ref 1 silhouette)
    for dx, dy, dz, rad in [(1.05, 0.0, 10.5, 0.95), (-0.95, 0.2, 13.8, 0.85), (0.8, -0.3, 16.5, 0.68)]:
        m_dish = Matrix.Translation((dx, dy, dz)) @ Matrix.Rotation(pi / 2, 4, 'Y')
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=10, radius1=rad, radius2=rad * 0.25, depth=0.35, matrix=m_dish)

    # Needle lightning spire at very top
    add_box(0, 0, 22.8, 0.12, 0.12, 5.4)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("CyberRooftopMesh")
    bm.to_mesh(mesh)
    bm.free()
    rooftop_obj = bpy.data.objects.new("CyberSteel", mesh)
    rooftop_obj.data.materials.append(steel_mat)
    bpy.context.collection.objects.link(rooftop_obj)

    # Aviation beacon orb at spire tip
    bm_b = bmesh.new()
    bmesh.ops.create_icosphere(bm_b, subdivisions=1, radius=0.42, matrix=Matrix.Translation((0, 0, 25.5)))
    mesh_b = bpy.data.meshes.new("CyberBeaconMesh")
    bm_b.to_mesh(mesh_b)
    bm_b.free()
    beacon_obj = bpy.data.objects.new("CyberBeacon", mesh_b)
    beacon_obj.data.materials.append(beacon_mat)
    bpy.context.collection.objects.link(beacon_obj)

    export_glb(OUT_DIR / "cyber_rooftop.glb")


if __name__ == "__main__":
    build_cyber_palm()
    build_cyber_rooftop()
