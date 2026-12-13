"""
Blender 5.3.1 Headless Generator: Living Midnight Sidewalk Street-Life Kit
Exports: public/models/cyber_sidewalk_life.glb
All props are designed strictly for sidewalk placement (ZERO asphalt road obstruction!):
  1. Parked_Car_Body / Parked_Car_Glass / Parked_Car_Lights — Sleek cyberpunk parked sedan for sidewalk lay-bys
  2. Food_Stall_Frame / Food_Stall_Glow                     — Shanghai/Tokyo glowing midnight noodle stall + lanterns
  3. Planter_Conc / Planter_Foliage / Planter_Glow          — Illuminated architectural granite planter + shrubs
  4. Ped_Coat / Ped_Umbrella                                — Stylized midnight pedestrian with glowing neon umbrella
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_sidewalk_life.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba, metallic=0.2, roughness=0.6, emission=None, em_strength=0.0):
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


def add_box(bm, cx, cy, cz, sx, sy, sz, rot_x=0.0, rot_y=0.0, rot_z=0.0):
    mat = Matrix.Translation((cx, cy, cz))
    if rot_z:
        mat @= Matrix.Rotation(rot_z, 4, "Z")
    if rot_y:
        mat @= Matrix.Rotation(rot_y, 4, "Y")
    if rot_x:
        mat @= Matrix.Rotation(rot_x, 4, "X")
    mat @= Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


def add_cyl(bm, cx, cy, cz, r1, r2, h, segs=8, rot_x=0.0, rot_y=0.0):
    mat = Matrix.Translation((cx, cy, cz))
    if rot_x:
        mat @= Matrix.Rotation(rot_x, 4, "X")
    if rot_y:
        mat @= Matrix.Rotation(rot_y, 4, "Y")
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=h, matrix=mat)


def finalize_mesh(name, bm, mat):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.collection.objects.link(obj)
    return obj


def build_parked_car(m_body, m_glass, m_glow):
    """Sleek cyberpunk parked fastback sedan along Y axis (length=4.4m, width=1.9m)."""
    bm_b, bm_g, bm_l = bmesh.new(), bmesh.new(), bmesh.new()

    # Lower body wedge & fenders
    add_box(bm_b, 0, 0, 0.56, 1.88, 4.36, 0.58)
    add_box(bm_b, 0, 1.35, 0.72, 1.78, 1.45, 0.28, rot_x=-0.10)  # sloped hood
    add_box(bm_b, 0, -1.55, 0.80, 1.80, 1.05, 0.24, rot_x=0.08)  # rear deck
    add_box(bm_b, 0, -2.05, 1.02, 1.72, 0.22, 0.08)              # subtle lip spoiler
    # 4 wheels tucked into arches
    for sx in (-0.86, 0.86):
        for sy in (-1.32, 1.32):
            add_cyl(bm_b, sx, sy, 0.34, 0.34, 0.34, 0.24, segs=10, rot_y=math.pi * 0.5)

    # Sleek tapered glass cabin greenhouse
    add_box(bm_g, 0, -0.15, 1.08, 1.52, 2.05, 0.52)
    add_box(bm_g, 0, 0.92, 1.02, 1.48, 0.65, 0.44, rot_x=-0.52)
    add_box(bm_g, 0, -1.20, 1.04, 1.48, 0.68, 0.42, rot_x=0.45)

    # Dim crimson rear OLED bar + subtle amber front parking markers
    add_box(bm_l, 0, -2.19, 0.74, 1.56, 0.06, 0.11)
    for sx in (-0.64, 0.64):
        add_box(bm_l, sx, 2.19, 0.62, 0.36, 0.06, 0.09)

    finalize_mesh("Parked_Car_Body", bm_b, m_body)
    finalize_mesh("Parked_Car_Glass", bm_g, m_glass)
    finalize_mesh("Parked_Car_Lights", bm_l, m_glow)


def build_food_stall(m_frame, m_glow):
    """Iconic glowing midnight Shanghai/Tokyo noodle & ramen street stall (3.8m wide x 2.0m deep x 2.9m tall)."""
    bm_f, bm_g = bmesh.new(), bmesh.new()

    # Main stainless/dark steel counter base & serving shelf
    add_box(bm_f, 0, 0, 0.52, 3.6, 1.35, 1.04)
    add_box(bm_f, 0, 0.18, 1.06, 3.72, 1.55, 0.10)  # overhanging serving bar
    # 4 corner canopy posts
    for sx in (-1.72, 1.72):
        for sy in (-0.64, 0.64):
            add_box(bm_f, sx, sy, 1.52, 0.12, 0.12, 2.65)
    # Angled corrugated metal awning roof
    add_box(bm_f, 0, 0.12, 2.86, 4.0, 2.25, 0.14, rot_x=0.14)
    # Rear kitchen backdrop & menu panel
    add_box(bm_f, 0, -0.66, 1.78, 3.55, 0.12, 1.65)
    # 3 street dining stools in front
    for sx in (-1.05, 0.0, 1.05):
        add_cyl(bm_f, sx, 1.18, 0.32, 0.18, 0.16, 0.64, segs=8)
        add_cyl(bm_f, sx, 1.18, 0.66, 0.24, 0.24, 0.08, segs=8)

    # Warm glowing overhead menu signboard + 4 hanging izakaya/noodle lanterns + under-counter glow!
    add_box(bm_g, 0, 0.88, 2.58, 3.35, 0.14, 0.44)
    add_box(bm_g, 0, 0.72, 0.96, 3.45, 0.08, 0.12)
    for lx in (-1.32, -0.44, 0.44, 1.32):
        add_cyl(bm_g, lx, 1.08, 2.22, 0.15, 0.15, 0.34, segs=8)

    finalize_mesh("Food_Stall_Frame", bm_f, m_frame)
    finalize_mesh("Food_Stall_Glow", bm_g, m_glow)


def build_planter(m_conc, m_foliage, m_glow):
    """Illuminated architectural granite planter box + sculpted lush dark shrubs (2.9m x 1.3m)."""
    bm_c, bm_f, bm_g = bmesh.new(), bmesh.new(), bmesh.new()

    add_box(bm_c, 0, 0, 0.36, 2.9, 1.35, 0.72)
    add_box(bm_c, 0, 0, 0.74, 3.04, 1.46, 0.10)  # top coping lip
    # Recessed LED plinth glow strip around base
    add_box(bm_g, 0, 0, 0.09, 2.96, 1.40, 0.10)
    # Sculpted ornamental bushes & low shrubs
    for bx, r in ((-0.85, 0.48), (0.0, 0.56), (0.85, 0.46)):
        bmesh.ops.create_icosphere(bm_f, subdivisions=1, radius=r, matrix=Matrix.Translation((bx, 0, 0.98)))

    finalize_mesh("Planter_Conc", bm_c, m_conc)
    finalize_mesh("Planter_Foliage", bm_f, m_foliage)
    finalize_mesh("Planter_Glow", bm_g, m_glow)


def build_pedestrian(m_coat, m_umb):
    """Stylized Blade Runner / Neo-Tokyo midnight pedestrian silhouette with glowing translucent umbrella."""
    bm_c, bm_u = bmesh.new(), bmesh.new()

    # Long dark cyberpunk trench coat torso + legs + head
    add_cyl(bm_c, 0, 0, 0.42, 0.24, 0.18, 0.84, segs=7)
    add_cyl(bm_c, 0, 0, 1.12, 0.20, 0.17, 0.64, segs=7)
    bmesh.ops.create_icosphere(bm_c, subdivisions=1, radius=0.14, matrix=Matrix.Translation((0, 0, 1.60)))
    # Umbrella handle stem
    add_cyl(bm_c, 0.16, 0.12, 1.65, 0.02, 0.02, 0.92, segs=5)
    # Glowing translucent futuristic umbrella canopy (low-poly 8-sided cone!)
    add_cyl(bm_u, 0.16, 0.12, 2.12, 0.68, 0.04, 0.26, segs=8)

    finalize_mesh("Ped_Coat", bm_c, m_coat)
    finalize_mesh("Ped_Umbrella", bm_u, m_umb)


def main():
    clear_scene()
    m_body = make_mat("ParkedBody", (0.14, 0.18, 0.26, 1.0), metallic=0.72, roughness=0.28)
    m_glass = make_mat("ParkedGlass", (0.06, 0.10, 0.18, 1.0), metallic=0.88, roughness=0.12)
    m_frame = make_mat("StallFrame", (0.18, 0.21, 0.28, 1.0), metallic=0.65, roughness=0.40)
    m_conc = make_mat("PlanterConc", (0.28, 0.32, 0.40, 1.0), metallic=0.12, roughness=0.74)
    m_fol = make_mat("PlanterFoliage", (0.12, 0.30, 0.20, 1.0), metallic=0.04, roughness=0.84)
    m_coat = make_mat("PedCoat", (0.08, 0.10, 0.16, 1.0), metallic=0.18, roughness=0.68)
    m_glow = make_mat("SidewalkGlow", (1.0, 1.0, 1.0, 1.0), metallic=0.0, roughness=0.2, emission=(1.0, 1.0, 1.0, 1.0), em_strength=1.5)

    build_parked_car(m_body, m_glass, m_glow)
    build_food_stall(m_frame, m_glow)
    build_planter(m_conc, m_fol, m_glow)
    build_pedestrian(m_coat, m_glow)

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_materials="EXPORT",
        export_yup=True,
    )
    print(f"EXPORTED_SIDEWALK_LIFE: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes)")


if __name__ == "__main__":
    main()
