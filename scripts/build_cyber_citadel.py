"""
Blender 5.3.1 Headless Generator: District F Cyber Citadel & Elevated Glass Sky-Bridge Kit
Exports: public/models/cyber_citadel_kit.glb

Meshes exported:
  1. Citadel_Tower_Body  — 145m Brutalist Cyberpunk Lockdown Fortress Bastion Tower
  2. Citadel_Tower_Glow  — Crimson vertical laser conduits, armor rib strobes & beacon crown
  3. Citadel_Arch_Frame  — 30m-wide Armored Lockdown Laser Checkpoint Archway spanning approaches
  4. Citadel_Arch_Glow   — Crimson overhead hazard strips & scanner emitters
  5. SkyBridge_Frame     — 36m-span Futuristic Elevated Glass Pedestrian Sky-Bridge structure
  6. SkyBridge_Glass     — Panoramic illuminated glass sky-corridor tunnel
  7. SkyBridge_Glow      — Vibrant cyan/magenta underside & deck LED rails
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_citadel_kit.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba, metallic=0.7, roughness=0.32, emission=None, em_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission and em_strength > 0:
        bsdf.inputs["Emission Color"].default_value = emission
        bsdf.inputs["Emission Strength"].default_value = em_strength
    return m


def add_box(bm, cx, cy, cz, sx, sy, sz, rx=0.0, ry=0.0, rz=0.0):
    mat = Matrix.Translation((cx, cy, cz))
    if rz:
        mat @= Matrix.Rotation(rz, 4, "Z")
    if ry:
        mat @= Matrix.Rotation(ry, 4, "Y")
    if rx:
        mat @= Matrix.Rotation(rx, 4, "X")
    mat @= Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


def add_tapered_prism(bm, cx, cy, z0, z1, wx0, wy0, wx1, wy1):
    b0 = bm.verts.new((cx - wx0, cy - wy0, z0))
    b1 = bm.verts.new((cx + wx0, cy - wy0, z0))
    b2 = bm.verts.new((cx + wx0, cy + wy0, z0))
    b3 = bm.verts.new((cx - wx0, cy + wy0, z0))
    t0 = bm.verts.new((cx - wx1, cy - wy1, z1))
    t1 = bm.verts.new((cx + wx1, cy - wy1, z1))
    t2 = bm.verts.new((cx + wx1, cy + wy1, z1))
    t3 = bm.verts.new((cx - wx1, cy + wy1, z1))
    bm.faces.new((b3, b2, b1, b0))
    bm.faces.new((t0, t1, t2, t3))
    bm.faces.new((b0, b1, t1, t0))
    bm.faces.new((b1, b2, t2, t1))
    bm.faces.new((b2, b3, t3, t2))
    bm.faces.new((b3, b0, t0, t3))


def finalize(name, bm, mat):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.collection.objects.link(obj)
    return obj


def build_citadel_tower(steel_mat, crimson_mat):
    bm_b = bmesh.new()
    bm_g = bmesh.new()

    # Heavy sloped armored bunker base (0..40m) -> tapering bastion shaft (40..122m) -> radar spire (122..150m)
    add_tapered_prism(bm_b, 0, 0,  0.0,  40.0, 20.0, 20.0, 14.5, 14.5)
    add_tapered_prism(bm_b, 0, 0, 40.0, 118.0, 13.5, 13.5,  8.2,  8.2)
    add_box(bm_b, 0, 0, 123.0, 22.0, 22.0, 8.5)  # Overhanging armored command deck
    add_tapered_prism(bm_b, 0, 0, 127.0, 148.0, 5.5, 5.5, 1.4, 1.4)

    # 4 heavy corner buttress ribs + crimson vertical laser conduits
    for sx in (-1, 1):
        for sy in (-1, 1):
            add_box(bm_b, sx * 15.5, sy * 15.5, 22.0, 5.2, 5.2, 44.0)
            add_box(bm_g, sx * 12.2, sy * 12.2, 78.0, 1.1, 1.1, 82.0)

    # Horizontal crimson emergency laser collar strips
    for cz, span in ((39.0, 29.8), (76.0, 23.8), (116.0, 18.2), (123.0, 23.2)):
        add_box(bm_g, 0,  span * 0.5, cz, span, 0.9, 1.4)
        add_box(bm_g, 0, -span * 0.5, cz, span, 0.9, 1.4)
        add_box(bm_g,  span * 0.5, 0, cz, 0.9, span, 1.4)
        add_box(bm_g, -span * 0.5, 0, cz, 0.9, span, 1.4)

    # Beacon crown emitter
    add_box(bm_g, 0, 0, 149.5, 3.6, 3.6, 3.6)

    finalize("Citadel_Tower_Body", bm_b, steel_mat)
    finalize("Citadel_Tower_Glow", bm_g, crimson_mat)


def build_citadel_arch(steel_mat, crimson_mat):
    bm_b = bmesh.new()
    bm_g = bmesh.new()

    # 30m-wide Armored Security Checkpoint Archway (clear width 25.5m, clearance height 13.5m!)
    for side in (-1, 1):
        add_tapered_prism(bm_b, side * 14.8, 0, 0.0, 16.5, 2.8, 3.4, 2.0, 2.6)
        # Angled inner brace strut
        add_box(bm_b, side * 12.2, 0, 12.8, 4.2, 2.4, 1.8, ry=side * 0.65)
        # Vertical red scanner emitter bars on inner piers
        add_box(bm_g, side * 12.6, 0, 7.2, 0.55, 1.8, 12.5)

    # Heavy Armored Overhead Truss Bridge (z = 14.2 .. 18.4)
    add_box(bm_b, 0, 0, 16.2, 33.5, 4.6, 3.8)
    add_box(bm_b, 0, 0, 18.8, 26.0, 3.0, 1.8)
    # Glowing crimson warning bars front, back & underside
    add_box(bm_g, 0,  2.42, 16.2, 31.0, 0.35, 1.15)
    add_box(bm_g, 0, -2.42, 16.2, 31.0, 0.35, 1.15)
    add_box(bm_g, 0,  0.0,  14.2, 26.5, 1.6,  0.35)

    finalize("Citadel_Arch_Frame", bm_b, steel_mat)
    finalize("Citadel_Arch_Glow",  bm_g, crimson_mat)


def build_glass_skybridge(steel_mat, glass_mat, neon_mat):
    bm_f = bmesh.new()
    bm_gl = bmesh.new()
    bm_nw = bmesh.new()

    # 38m-span Futuristic Elevated Glass Pedestrian Sky-Bridge crossing cleanly above boulevards (Ref Image 2 & 5!)
    span = 38.0
    # Lower steel deck & upper roof beam
    add_box(bm_f, 0, 0, 0.0, span, 4.8, 0.85)
    add_box(bm_f, 0, 0, 4.4, span, 4.6, 0.65)
    # Structural rib hoops every 4.5m along the tunnel
    for rx in (-16.0, -11.5, -7.0, -2.5, 2.5, 7.0, 11.5, 16.0):
        add_box(bm_f, rx,  2.35, 2.2, 0.48, 0.32, 4.2)
        add_box(bm_f, rx, -2.35, 2.2, 0.48, 0.32, 4.2)
        add_box(bm_f, rx,  0.0,  4.4, 0.48, 4.9,  0.42)
    # Panoramic illuminated glass corridor walls
    add_box(bm_gl, 0,  2.22, 2.2, span - 1.0, 0.14, 3.6)
    add_box(bm_gl, 0, -2.22, 2.2, span - 1.0, 0.14, 3.6)
    # Vibrant neon LED trim lines along upper & lower flanks + glowing floor strip
    add_box(bm_nw, 0,  2.48, 0.25, span, 0.14, 0.24)
    add_box(bm_nw, 0, -2.48, 0.25, span, 0.14, 0.24)
    add_box(bm_nw, 0,  2.42, 4.35, span, 0.14, 0.22)
    add_box(bm_nw, 0, -2.42, 4.35, span, 0.14, 0.22)
    add_box(bm_nw, 0,  0.0, -0.46, span, 1.4,  0.14)

    finalize("SkyBridge_Frame", bm_f, steel_mat)
    finalize("SkyBridge_Glass", bm_gl, glass_mat)
    finalize("SkyBridge_Glow",  bm_nw, neon_mat)


def main():
    clear_scene()
    steel_mat   = make_mat("Citadel_Steel", (0.10, 0.12, 0.17, 1.0), metallic=0.82, roughness=0.32)
    glass_mat   = make_mat("Sky_Glass",     (0.14, 0.36, 0.56, 1.0), metallic=0.88, roughness=0.10)
    crimson_mat = make_mat("Citadel_Red",   (1.00, 0.14, 0.22, 1.0), metallic=0.1,  roughness=0.2, emission=(1.0, 0.14, 0.22, 1.0), em_strength=2.6)
    neon_mat    = make_mat("Sky_Neon",      (0.20, 0.90, 1.00, 1.0), metallic=0.1,  roughness=0.2, emission=(0.2, 0.90, 1.0, 1.0), em_strength=2.2)

    build_citadel_tower(steel_mat, crimson_mat)
    build_citadel_arch(steel_mat, crimson_mat)
    build_glass_skybridge(steel_mat, glass_mat, neon_mat)

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_normals=True,
        export_materials="EXPORT",
    )
    size_kb = os.path.getsize(OUT_PATH) / 1024.0
    print(f"[OK] Exported {OUT_PATH} ({size_kb:.1f} KB, {len(bpy.data.objects)} meshes)")


if __name__ == "__main__":
    main()
