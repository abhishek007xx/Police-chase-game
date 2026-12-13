"""
Blender 5.3.1 Headless Generator: 3 Monumental Close-Up Sculpted Hero Megatowers
Exports: public/models/cyber_hero_megatowers.glb
Each megatower has clean world-scaled box UVs on its *_Body mesh so Three.js binds
our PBR + Spider-Man 3D Interior Mapping skyscraper facade materials seamlessly!

Meshes:
  1. Hero_Twister_Body / Hero_Twister_Steel / Hero_Twister_Glow  — 240m Helical Twisting Glass Spire (Shanghai Tower style)
  2. Hero_Portal_Body  / Hero_Portal_Steel  / Hero_Portal_Glow   — 265m Split Twin-Blade Cyber-Arcology with 3 Sky-Atriums
  3. Hero_Pagoda_Body  / Hero_Pagoda_Steel  / Hero_Pagoda_Glow   — 250m Jin Mao-inspired 10-Tier Octagonal Pagoda Megatower
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix, Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_hero_megatowers.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba, metallic=0.5, roughness=0.35, emission=None, em_strength=0.0):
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


def apply_world_box_uvs(bm, uv_scale=28.0):
    """Project seamless architectural UVs (1.0 U = 28m horizontal, 1.0 V = 53.2m vertical) matching BuildingGenerator."""
    uv_layer = bm.loops.layers.uv.verify()
    v_scale = uv_scale * 1.9
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x / uv_scale, co.y / uv_scale
            elif ax >= ay:
                u, v = co.y / uv_scale, co.z / v_scale
            else:
                u, v = co.x / uv_scale, co.z / v_scale
            loop[uv_layer].uv = (u, v)


def add_box(bm, cx, cy, cz, sx, sy, sz, rot_z=0.0):
    mat = Matrix.Translation((cx, cy, cz))
    if rot_z:
        mat @= Matrix.Rotation(rot_z, 4, "Z")
    mat @= Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


def add_ngon_prism(bm, cx, cy, z0, z1, r0, r1, sides=8, rot0=0.0, rot1=0.0, stretch_x=1.0, stretch_y=1.0):
    """Twisted / tapered N-gon architectural tower section in Blender Z-up space."""
    bot = []
    top = []
    for i in range(sides):
        a0 = rot0 + (i / sides) * math.tau
        a1 = rot1 + (i / sides) * math.tau
        bot.append(bm.verts.new((cx + math.cos(a0) * r0 * stretch_x, cy + math.sin(a0) * r0 * stretch_y, z0)))
        top.append(bm.verts.new((cx + math.cos(a1) * r1 * stretch_x, cy + math.sin(a1) * r1 * stretch_y, z1)))
    bm.faces.new(list(reversed(bot)))
    bm.faces.new(top)
    for i in range(sides):
        ni = (i + 1) % sides
        bm.faces.new((bot[i], bot[ni], top[ni], top[i]))


def finalize_mesh(name, bm, mat, project_uv=False):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if project_uv:
        apply_world_box_uvs(bm, 28.0)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.collection.objects.link(obj)
    return obj


# ------------------------------------------------------------------
# 1. HELICAL TWISTING GLASS SPIRE (Shanghai Tower inspired, h = 240m)
# ------------------------------------------------------------------
def build_hero_twister(m_body, m_steel, m_glow):
    bm_b, bm_s, bm_g = bmesh.new(), bmesh.new(), bmesh.new()

    # Monumental 3D stepped granite/steel entrance podium & overhanging lobby canopy
    add_ngon_prism(bm_s, 0, 0, 0.0, 4.5, 29.5, 28.0, sides=12)
    add_ngon_prism(bm_b, 0, 0, 4.5, 16.0, 26.5, 25.5, sides=12)
    add_ngon_prism(bm_s, 0, 0, 16.0, 18.2, 27.5, 26.8, sides=12)
    add_ngon_prism(bm_g, 0, 0, 15.6, 16.3, 27.7, 27.7, sides=12)

    # 14 Helically twisting chamfered triangular-ellipse glass tiers (twists 115 degrees!)
    TIERS = 14
    z_start = 18.2
    tier_h = 14.2
    for t in range(TIERS):
        f0 = t / TIERS
        f1 = (t + 1) / TIERS
        z0 = z_start + t * tier_h
        z1 = z0 + tier_h
        r0 = 23.5 * (1.0 - f0 * 0.44)
        r1 = 23.5 * (1.0 - f1 * 0.44)
        rot0 = f0 * 2.02
        rot1 = f1 * 2.02
        # Chamfered 9-sided curved triangular cross-section (elongated slightly for sculptural twist!)
        add_ngon_prism(bm_b, 0, 0, z0, z1, r0, r1, sides=9, rot0=rot0, rot1=rot1, stretch_x=1.14, stretch_y=0.90)
        # Mechanical sky-lobby recessed dark steel collar every 3 tiers + glowing helical edge fin!
        if t % 3 == 2:
            add_ngon_prism(bm_s, 0, 0, z1 - 1.8, z1 + 0.3, r1 * 1.03, r1 * 1.03, sides=9, rot0=rot1, rot1=rot1, stretch_x=1.14, stretch_y=0.90)
            add_ngon_prism(bm_g, 0, 0, z1 - 0.5, z1 + 0.1, r1 * 1.05, r1 * 1.05, sides=9, rot0=rot1, rot1=rot1, stretch_x=1.14, stretch_y=0.90)

        # 3 helical external steel mega-fins spiraling up the outside of the tower!
        for k in range(3):
            a_mid = (rot0 + rot1) * 0.5 + (k / 3.0) * math.tau
            rm = (r0 + r1) * 0.5
            fx = math.cos(a_mid) * rm * 1.15
            fy = math.sin(a_mid) * rm * 0.91
            add_box(bm_s, fx, fy, (z0 + z1) * 0.5, 1.35, 2.2, tier_h + 0.4, rot_z=a_mid)
            if k == 0:
                add_box(bm_g, fx * 1.03, fy * 1.03, (z0 + z1) * 0.5, 0.32, 0.55, tier_h + 0.2, rot_z=a_mid)

    # Sculpted sloped crown parapet + glowing observation halo + twin spires
    z_top = z_start + TIERS * tier_h
    add_ngon_prism(bm_s, 0, 0, z_top, z_top + 11.0, 13.5, 11.2, sides=9, rot0=2.02, rot1=2.14, stretch_x=1.14, stretch_y=0.90)
    add_ngon_prism(bm_g, 0, 0, z_top + 10.6, z_top + 11.8, 11.6, 11.6, sides=9, rot0=2.14, rot1=2.14, stretch_x=1.14, stretch_y=0.90)
    add_ngon_prism(bm_s, 0, 0, z_top + 11.0, z_top + 42.0, 1.5, 0.25, sides=6)
    add_ngon_prism(bm_g, 0, 0, z_top + 40.5, z_top + 43.2, 0.75, 0.75, sides=6)

    finalize_mesh("Hero_Twister_Body", bm_b, m_body, project_uv=True)
    finalize_mesh("Hero_Twister_Steel", bm_s, m_steel)
    finalize_mesh("Hero_Twister_Glow", bm_g, m_glow)


# ------------------------------------------------------------------
# 2. CYBER-ARCOLOGY TWIN-BLADE SKY-PORTAL MEGATOWER (h = 265m)
# ------------------------------------------------------------------
def build_hero_portal(m_body, m_steel, m_glow):
    bm_b, bm_s, bm_g = bmesh.new(), bmesh.new(), bmesh.new()

    # Monumental colonnaded 3D glass lobby podium
    add_box(bm_s, 0, 0, 2.0, 56.0, 34.0, 4.0)
    add_box(bm_b, 0, 0, 10.0, 52.0, 30.0, 12.0)
    for px in (-23, -13, 0, 13, 23):
        add_box(bm_s, px, -15.8, 8.5, 2.0, 2.4, 15.0)
        add_box(bm_s, px,  15.8, 8.5, 2.0, 2.4, 15.0)
    add_box(bm_s, 0, 0, 16.5, 55.0, 34.0, 1.8)
    add_box(bm_g, 0, -17.1, 16.3, 52.0, 0.35, 0.45)
    add_box(bm_g, 0,  17.1, 16.3, 52.0, 0.35, 0.45)

    # Twin sleek asymmetric monolith blades rising 225m with projecting external structural steel mullions
    for side in (-1, 1):
        bx = side * 16.5
        bh = 215.0 if side == -1 else 202.0
        add_box(bm_b, bx, 0, 17.4 + bh * 0.5, 17.5, 24.5, bh)
        # 3D projecting corner steel buttresses running full height
        for cx in (-8.8, 8.8):
            for cy in (-12.2, 12.2):
                add_box(bm_s, bx + cx, cy, 17.4 + bh * 0.5, 1.5, 1.6, bh + 1.5)
        # Sleek vertical glowing accent spine on outer edge
        add_box(bm_g, bx + side * 9.3, 0, 17.4 + bh * 0.52, 0.42, 1.4, bh * 0.88)

    # 3 dramatic illuminated multi-story glass sky-atriums bridging the twin blades!
    for sy in (78.0, 146.0, 206.0):
        add_box(bm_s, 0, 0, sy - 4.4, 24.0, 18.0, 1.6)
        add_box(bm_s, 0, 0, sy + 4.4, 24.0, 18.0, 1.6)
        add_box(bm_b, 0, 0, sy, 22.0, 16.0, 7.6)
        add_box(bm_g, 0, -9.2, sy - 4.4, 23.0, 0.35, 0.45)
        add_box(bm_g, 0,  9.2, sy - 4.4, 23.0, 0.35, 0.45)

    # Iconic cantilevered top portal sky-bridge crown + communications spires
    add_box(bm_s, 0, 0, 234.0, 56.0, 26.0, 10.5)
    add_box(bm_g, 0, -13.2, 230.0, 54.0, 0.45, 0.75)
    add_box(bm_g, 0,  13.2, 230.0, 54.0, 0.45, 0.75)
    add_box(bm_g, 0, -13.2, 238.5, 54.0, 0.45, 0.75)
    add_box(bm_g, 0,  13.2, 238.5, 54.0, 0.45, 0.75)
    for sx in (-16.5, 16.5):
        add_ngon_prism(bm_s, sx, 0, 239.0, 266.0, 1.2, 0.22, sides=6)
        add_ngon_prism(bm_g, sx, 0, 265.0, 267.5, 0.65, 0.65, sides=6)

    finalize_mesh("Hero_Portal_Body", bm_b, m_body, project_uv=True)
    finalize_mesh("Hero_Portal_Steel", bm_s, m_steel)
    finalize_mesh("Hero_Portal_Glow", bm_g, m_glow)


# ------------------------------------------------------------------
# 3. NEO-SHANGHAI OCTAGONAL PAGODA MEGATOWER (Jin Mao inspired, h = 250m)
# ------------------------------------------------------------------
def build_hero_pagoda(m_body, m_steel, m_glow):
    bm_b, bm_s, bm_g = bmesh.new(), bmesh.new(), bmesh.new()

    # Grand stepped Art-Deco granite/bronze entrance podium
    add_ngon_prism(bm_s, 0, 0, 0.0, 4.0, 30.0, 28.5, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
    add_ngon_prism(bm_b, 0, 0, 4.0, 18.0, 26.5, 26.5, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
    add_ngon_prism(bm_s, 0, 0, 18.0, 20.5, 27.6, 27.0, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
    add_ngon_prism(bm_g, 0, 0, 19.6, 20.4, 27.9, 27.9, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)

    # 9 Rhythmic Jin-Mao-style setback pagoda tiers (progressively narrower & shorter!)
    tiers = [
        (20.5, 56.0, 23.0),
        (56.0, 88.0, 20.6),
        (88.0, 117.0, 18.4),
        (117.0, 143.0, 16.2),
        (143.0, 166.0, 14.2),
        (166.0, 186.0, 12.2),
        (186.0, 203.0, 10.4),
        (203.0, 217.0, 8.6),
        (217.0, 228.0, 6.8),
    ]
    for idx, (z0, z1, rad) in enumerate(tiers):
        add_ngon_prism(bm_b, 0, 0, z0, z1, rad, rad, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
        # Flared steel pagoda eave collar at the top of each setback tier
        add_ngon_prism(bm_s, 0, 0, z1 - 1.4, z1 + 0.5, rad * 1.02, rad * 1.07, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
        # Warm golden/cyan illuminated eave rim on alternating setback ledges + upper crown
        if idx % 2 == 0 or idx >= 6:
            add_ngon_prism(bm_g, 0, 0, z1 + 0.2, z1 + 0.85, rad * 1.075, rad * 1.075, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
        # 4 projecting vertical steel buttress ribs along cardinal faces
        for k in range(4):
            a = k * (math.pi * 0.5)
            add_box(bm_s, math.cos(a) * rad * 0.96, math.sin(a) * rad * 0.96, (z0 + z1) * 0.5, 2.2, 2.2, (z1 - z0) + 0.4, rot_z=a)

    # Illuminated Art-Deco lantern spire crowning the pagoda
    add_ngon_prism(bm_g, 0, 0, 228.0, 236.0, 4.6, 2.2, sides=8, rot0=math.pi / 8, rot1=math.pi / 8)
    add_ngon_prism(bm_s, 0, 0, 236.0, 260.0, 1.4, 0.22, sides=8)
    add_ngon_prism(bm_g, 0, 0, 259.0, 261.8, 0.72, 0.72, sides=8)

    finalize_mesh("Hero_Pagoda_Body", bm_b, m_body, project_uv=True)
    finalize_mesh("Hero_Pagoda_Steel", bm_s, m_steel)
    finalize_mesh("Hero_Pagoda_Glow", bm_g, m_glow)


def main():
    clear_scene()
    m_body = make_mat("HeroGlassBody", (0.14, 0.20, 0.30, 1.0), metallic=0.75, roughness=0.22)
    m_steel = make_mat("HeroSteel", (0.16, 0.19, 0.25, 1.0), metallic=0.78, roughness=0.32)
    m_glow = make_mat("HeroGlow", (1.0, 1.0, 1.0, 1.0), metallic=0.0, roughness=0.2, emission=(1.0, 1.0, 1.0, 1.0), em_strength=1.6)

    build_hero_twister(m_body, m_steel, m_glow)
    build_hero_portal(m_body, m_steel, m_glow)
    build_hero_pagoda(m_body, m_steel, m_glow)

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_materials="EXPORT",
        export_yup=True,
    )
    print(f"EXPORTED_HERO_MEGATOWERS: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes)")


if __name__ == "__main__":
    main()
