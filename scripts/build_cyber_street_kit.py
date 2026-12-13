"""
Blender 5.3.1 Cyberpunk Street-Life Kit for NO ESCAPE: HEAT ∞
Generates public/models/cyber_street_kit.glb with 4 architectural street-level hero props
grounded at y=0 in exact Three.js coordinates (+X right, +Y up, +Z forward):
  1. Traffic Signal Mast   (Signal_Steel, Signal_GlowRed, Signal_GlowGreen)
  2. Cyber Transit Shelter (Shelter_Steel, Shelter_Glass, Shelter_Glow)
  3. Cyber Vending Kiosk   (Kiosk_Body, Kiosk_Glow)
  4. Lit Corner Bollard    (Bollard_Steel, Bollard_Glow)
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector, Matrix

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_street_kit.glb")
)
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)


def tb(x: float, y: float, z: float) -> Vector:
    return Vector((x, -z, y))


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name: str, rgba=(0.2, 0.24, 0.32, 1.0), metallic=0.75, roughness=0.32):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
    return mat


def add_box(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float, w: float, h: float, d: float,
            rx: float = 0.0, ry: float = 0.0, rz: float = 0.0):
    m_rot = Matrix.Rotation(ry, 4, 'Z') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Y')
    m_tr = Matrix.Translation(tb(cx, cy, cz))
    m_sc = Matrix.Diagonal((w, d, h, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=m_tr @ m_rot @ m_sc)


def add_cyl(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float, r1: float, r2: float,
            length: float, axis: str = 'Y', segs: int = 10):
    if axis == 'Y':
        rot = Matrix.Identity(4)
    elif axis == 'Z':
        rot = Matrix.Rotation(math.pi * 0.5, 4, 'X')
    else:
        rot = Matrix.Rotation(math.pi * 0.5, 4, 'Y')
    mat = Matrix.Translation(tb(cx, cy, cz)) @ rot
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=length, matrix=mat)


def finalize(name: str, bm: bmesh.types.BMesh, mat, smooth_deg: float = 34.0):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for p in mesh.polygons:
        p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.scene.collection.objects.link(obj)
    mod = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
    mod.split_angle = math.radians(smooth_deg)
    mod.use_edge_angle = True
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.modifier_apply(modifier="EdgeSplit")
    obj.select_set(False)
    return obj


def build_traffic_signal(mat_steel, mat_red, mat_green):
    """Cantilevered cyber intersection traffic signal mast (arm extends along -X into roadway)."""
    bms = bmesh.new()
    # Heavy bolted base plinth + tapered vertical mast pole (7.2m tall)
    add_cyl(bms, 0, 0.25, 0, 0.34, 0.28, 0.50, 'Y', 8)
    add_cyl(bms, 0, 3.80, 0, 0.17, 0.12, 6.80, 'Y', 10)
    # Gusseted horizontal mast arm extending 6.2m over traffic lanes along -X
    add_cyl(bms, -3.1, 6.65, 0, 0.12, 0.08, 6.20, 'X', 8)
    add_box(bms, -0.55, 6.28, 0, 1.10, 0.14, 0.14, rz=0.35)
    # Pedestrian crosswalk signal box at eye height + control cabinet
    add_box(bms, -0.24, 2.85, 0, 0.34, 0.54, 0.30)
    add_box(bms, 0.26, 1.25, 0, 0.38, 0.72, 0.32)
    # 2 Overhead hooded horizontal signal housings facing +/-Z
    for hx in (-2.4, -4.9):
        add_box(bms, hx, 6.22, 0, 1.32, 0.44, 0.34)
        # Sun visors over lamps on both +/-Z faces
        for sz in (-0.22, 0.22):
            add_box(bms, hx, 6.40, sz, 1.28, 0.05, 0.18)
    finalize("Signal_Steel", bms, mat_steel)

    # Glowing Crimson Signal Pods (outer left lamp on both faces + crosswalk hand)
    bmr = bmesh.new()
    for hx in (-2.4, -4.9):
        for sz in (-0.19, 0.19):
            add_cyl(bmr, hx - 0.38, 6.22, sz, 0.11, 0.11, 0.06, 'Z', 10)
    finalize("Signal_GlowRed", bmr, mat_red)

    # Glowing Cyber-Emerald Signal Pods (outer right lamp on both faces + walk icon)
    bmg = bmesh.new()
    for hx in (-2.4, -4.9):
        for sz in (-0.19, 0.19):
            add_cyl(bmg, hx + 0.38, 6.22, sz, 0.11, 0.11, 0.06, 'Z', 10)
    add_box(bmg, -0.43, 2.85, 0, 0.05, 0.24, 0.18)
    finalize("Signal_GlowGreen", bmg, mat_green)


def build_cyber_shelter(mat_steel, mat_glass, mat_glow):
    """Sleek futuristic Shanghai glass & steel transit shelter (6.4m long along Z, 1.9m deep along X)."""
    bms = bmesh.new()
    # Sleek cantilevered steel roof canopy + fascia trim
    add_box(bms, 0.0, 3.05, 0.0, 2.10, 0.18, 6.60)
    add_box(bms, -0.78, 3.16, 0.0, 0.46, 0.12, 6.50)
    # 3 slim vertical structural steel columns at rear (-X side)
    for cz in (-2.95, 0.0, 2.95):
        add_box(bms, -0.82, 1.52, cz, 0.14, 3.04, 0.16)
        add_box(bms, -0.05, 2.92, cz, 1.68, 0.10, 0.12)
    # Modern steel transit bench + side glowing map totem frame
    add_box(bms, -0.36, 0.52, -0.60, 0.52, 0.08, 3.40)
    for bz in (-1.95, 0.75):
        add_box(bms, -0.36, 0.26, bz, 0.44, 0.52, 0.10)
    add_box(bms, 0.0, 1.52, 3.05, 1.48, 2.86, 0.22)  # side transit info display totem
    finalize("Shelter_Steel", bms, mat_steel)

    # Smoked glass rear & side windbreak panels
    bmgl = bmesh.new()
    add_box(bmgl, -0.82, 1.58, -1.48, 0.05, 2.65, 2.75)
    add_box(bmgl, -0.82, 1.58,  1.48, 0.05, 2.65, 2.75)
    finalize("Shelter_Glass", bmgl, mat_glass)

    # Crisp overhead LED canopy light strip + glowing illuminated route map screen!
    bml = bmesh.new()
    add_box(bml, 0.25, 2.93, 0.0, 0.16, 0.06, 6.20)
    add_box(bml, 0.0, 1.62, 3.18, 1.24, 2.10, 0.04)
    add_box(bml, 0.0, 1.62, 2.92, 1.24, 2.10, 0.04)
    finalize("Shelter_Glow", bml, mat_glow)


def build_cyber_kiosk(mat_steel, mat_glow):
    """Dual-unit Japanese/Shanghai glowing street vending & cyber-terminal bank (2.4m wide along Z)."""
    bms = bmesh.new()
    # Base plinth + twin armored vending cabinets + sloped rain hood
    add_box(bms, 0.0, 0.08, 0.0, 0.96, 0.16, 2.48)
    for kz in (-0.60, 0.60):
        add_box(bms, 0.0, 1.12, kz, 0.88, 2.02, 1.14)
        add_box(bms, 0.36, 0.46, kz, 0.22, 0.34, 0.78)  # recessed pickup tray
    add_box(bms, 0.12, 2.22, 0.0, 1.18, 0.14, 2.58, rz=-0.08)  # overhanging rain hood
    finalize("Kiosk_Body", bms, mat_steel)

    # Illuminated product display windows + top neon cyber header bars (facing +X toward street!)
    bml = bmesh.new()
    for kz in (-0.60, 0.60):
        add_box(bml, 0.46, 1.38, kz, 0.04, 0.98, 0.92)  # lit product showcase glass
        add_box(bml, 0.46, 2.02, kz, 0.05, 0.14, 1.00)  # bright header marquee
    finalize("Kiosk_Glow", bml, mat_glow)


def build_cyber_bollard(mat_steel, mat_glow):
    """Architectural illuminated pedestrian safety bollard (1.05m tall, chamfered dark steel + neon ring)."""
    bms = bmesh.new()
    add_cyl(bms, 0, 0.06, 0, 0.16, 0.14, 0.12, 'Y', 10)
    add_cyl(bms, 0, 0.46, 0, 0.11, 0.11, 0.72, 'Y', 10)
    add_cyl(bms, 0, 0.99, 0, 0.11, 0.09, 0.12, 'Y', 10)
    finalize("Bollard_Steel", bms, mat_steel)

    bml = bmesh.new()
    add_cyl(bml, 0, 0.87, 0, 0.114, 0.114, 0.12, 'Y', 10)
    finalize("Bollard_Glow", bml, mat_glow)


def main():
    clear_scene()
    mat_steel = make_mat("StreetSteel", (0.14, 0.18, 0.25, 1.0), metallic=0.80, roughness=0.32)
    mat_glass = make_mat("StreetGlass", (0.08, 0.18, 0.28, 1.0), metallic=0.90, roughness=0.08)
    mat_red = make_mat("SignalRed", (1.0, 0.15, 0.22, 1.0), metallic=0.0, roughness=0.2)
    mat_green = make_mat("SignalGreen", (0.08, 1.0, 0.62, 1.0), metallic=0.0, roughness=0.2)
    mat_glow = make_mat("CyberGlow", (0.15, 0.92, 1.0, 1.0), metallic=0.0, roughness=0.2)

    build_traffic_signal(mat_steel, mat_red, mat_green)
    build_cyber_shelter(mat_steel, mat_glass, mat_glow)
    build_cyber_kiosk(mat_steel, mat_glow)
    build_cyber_bollard(mat_steel, mat_glow)

    total_tris = sum(len(o.data.polygons) * 2 for o in bpy.data.objects if o.type == "MESH")
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_normals=True,
        export_materials="EXPORT",
    )
    print(f"EXPORTED_STREET_KIT: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes, objects={len(bpy.data.objects)}, ~tris={total_tris})")


if __name__ == "__main__":
    main()
