"""
Stage C — Blender 5.3.1 Sculpted Skyscraper Crowns & Urban Rooftop Kit
Exports public/models/cyber_hero_crowns.glb with 4 distinct architectural roof crowns
grounded at y=0 in exact Three.js coordinates (+X right, +Y up, +Z forward):
  1. Sky-Helipad Deck          (Helipad_Steel, Helipad_Glow)
  2. Curved Twin-Blade Sail    (Sail_Steel, Sail_Glow)
  3. Geodesic Sky-Observatory  (Dome_Steel, Dome_Glass, Dome_Glow)
  4. Shinjuku Rooftop Utility  (Tank_Steel, Tank_Glow)
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector, Matrix

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_hero_crowns.glb")
)
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)


def tb(x: float, y: float, z: float) -> Vector:
    return Vector((x, -z, y))


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name: str, rgba=(0.2, 0.25, 0.34, 1.0), metallic=0.75, roughness=0.30):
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
            length: float, axis: str = 'Y', segs: int = 12):
    if axis == 'Y':
        rot = Matrix.Identity(4)
    elif axis == 'Z':
        rot = Matrix.Rotation(math.pi * 0.5, 4, 'X')
    else:
        rot = Matrix.Rotation(math.pi * 0.5, 4, 'Y')
    mat = Matrix.Translation(tb(cx, cy, cz)) @ rot
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=length, matrix=mat)


def add_ring(bm: bmesh.types.BMesh, cy: float, r_in: float, r_out: float, h: float, segs: int = 16):
    y0, y1 = cy - h * 0.5, cy + h * 0.5
    for i in range(segs):
        a0 = (i / segs) * math.tau
        a1 = ((i + 1) / segs) * math.tau
        c0, s0, c1, s1 = math.cos(a0), math.sin(a0), math.cos(a1), math.sin(a1)
        pts = [
            tb(c0 * r_in,  y0, s0 * r_in),  tb(c1 * r_in,  y0, s1 * r_in),
            tb(c1 * r_out, y0, s1 * r_out), tb(c0 * r_out, y0, s0 * r_out),
            tb(c0 * r_in,  y1, s0 * r_in),  tb(c1 * r_in,  y1, s1 * r_in),
            tb(c1 * r_out, y1, s1 * r_out), tb(c0 * r_out, y1, s0 * r_out),
        ]
        v = [bm.verts.new(p) for p in pts]
        for f in [
            (v[0], v[1], v[2], v[3]), (v[7], v[6], v[5], v[4]),
            (v[3], v[2], v[6], v[7]), (v[4], v[5], v[1], v[0]),
        ]:
            try:
                bm.faces.new(f)
            except ValueError:
                pass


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


def build_helipad(mat_steel, mat_glow):
    """Elevated Sky-Helipad Deck (radius ~7.5m, sits flush atop corporate towers)."""
    bms = bmesh.new()
    # Central elevator core + 4 angled cantilever steel struts + octagonal concrete pad
    add_cyl(bms, 0, 1.5, 0, 3.2, 3.2, 3.0, 'Y', 8)
    add_cyl(bms, 0, 3.3, 0, 7.6, 7.2, 0.7, 'Y', 12)
    for k in range(4):
        ang = (k / 4.0) * math.tau + math.pi * 0.25
        add_box(bms, math.cos(ang) * 4.4, 1.6, math.sin(ang) * 4.4, 0.65, 3.6, 0.65, ry=ang)
    # Perimeter safety net rim
    add_ring(bms, 3.65, 7.6, 8.6, 0.14, 12)
    finalize("Helipad_Steel", bms, mat_steel)

    bmg = bmesh.new()
    # Glowing cyan landing circle + bold illuminated 'H' marker + 4 corner beacon posts
    add_ring(bmg, 3.70, 5.4, 6.0, 0.10, 16)
    add_box(bmg, -1.6, 3.70, 0.0, 0.55, 0.10, 4.4)
    add_box(bmg,  1.6, 3.70, 0.0, 0.55, 0.10, 4.4)
    add_box(bmg,  0.0, 3.70, 0.0, 3.40, 0.10, 0.55)
    for k in range(4):
        ang = (k / 4.0) * math.tau
        add_cyl(bmg, math.cos(ang) * 7.2, 4.05, math.sin(ang) * 7.2, 0.24, 0.24, 0.55, 'Y', 8)
    finalize("Helipad_Glow", bmg, mat_glow)


def build_twin_sail(mat_steel, mat_glow):
    """Curved Sweeping Twin-Blade Shanghai Architectural Sail Crown (22m tall)."""
    bms = bmesh.new()
    # Mechanical crown plinth + two opposing curved tapered architectural blades!
    add_box(bms, 0, 1.6, 0, 13.0, 3.2, 13.0)
    for side in (-1.0, 1.0):
        segs = 6
        for i in range(segs):
            t0 = i / segs
            t1 = (i + 1) / segs
            y0, y1 = 2.8 + t0 * 19.5, 2.8 + t1 * 19.5
            x0 = side * (6.2 * (1.0 - t0 * 0.72))
            x1 = side * (6.2 * (1.0 - t1 * 0.72))
            d0 = 12.2 * (1.0 - t0 * 0.65)
            d1 = 12.2 * (1.0 - t1 * 0.65)
            thick = 0.85
            pts = [
                tb(x0 - thick, y0, -d0 * 0.5), tb(x0 + thick, y0, -d0 * 0.5),
                tb(x0 + thick, y0,  d0 * 0.5), tb(x0 - thick, y0,  d0 * 0.5),
                tb(x1 - thick, y1, -d1 * 0.5), tb(x1 + thick, y1, -d1 * 0.5),
                tb(x1 + thick, y1,  d1 * 0.5), tb(x1 - thick, y1,  d1 * 0.5),
            ]
            v = [bms.verts.new(p) for p in pts]
            for f in [
                (v[0], v[1], v[5], v[4]), (v[2], v[3], v[7], v[6]),
                (v[1], v[2], v[6], v[5]), (v[3], v[0], v[4], v[7]),
                (v[4], v[5], v[6], v[7]),
            ]:
                try:
                    bms.faces.new(f)
                except ValueError:
                    pass
    # Central steel needle spire
    add_cyl(bms, 0, 16.5, 0, 0.55, 0.12, 26.0, 'Y', 8)
    finalize("Sail_Steel", bms, mat_steel)

    bmg = bmesh.new()
    # Glowing spine strips sweeping up both sail edges + spire tip beacon
    for side in (-1.0, 1.0):
        for i in range(6):
            t = (i + 0.5) / 6.0
            y = 2.8 + t * 19.5
            x = side * (6.2 * (1.0 - t * 0.72)) + side * 0.92
            add_box(bmg, x, y, 0.0, 0.24, 3.1, 0.45)
    add_cyl(bmg, 0, 29.8, 0, 0.42, 0.42, 0.85, 'Y', 8)
    finalize("Sail_Glow", bmg, mat_glow)


def build_sky_dome(mat_steel, mat_glass, mat_glow):
    """Geodesic Sky-Observatory Atrium Dome for Luxury Waterfront & Financial Towers."""
    bms = bmesh.new()
    add_cyl(bms, 0, 1.4, 0, 8.2, 8.0, 2.8, 'Y', 12)
    add_ring(bms, 2.85, 7.2, 8.5, 0.55, 12)
    # 6 meridian steel ribs arching over the dome
    for k in range(6):
        ang = (k / 6.0) * math.pi
        for s in range(6):
            a = (s + 0.5) / 6.0 * math.pi
            r_x = math.cos(a) * 7.4
            y = 2.8 + math.sin(a) * 6.8
            add_box(bms, math.cos(ang) * r_x, y, math.sin(ang) * r_x, 0.36, 1.4, 0.36, ry=ang)
    add_cyl(bms, 0, 12.2, 0, 0.30, 0.08, 6.0, 'Y', 8)
    finalize("Dome_Steel", bms, mat_steel)

    bmgl = bmesh.new()
    # Faceted geodesic upper hemisphere dome
    bmesh.ops.create_icosphere(bmgl, subdivisions=2, radius=7.1, matrix=Matrix.Translation(tb(0, 2.8, 0)))
    # Clip lower half below y=2.7 (Blender z < 2.7)
    to_del = [v for v in bmgl.verts if v.co.z < 2.65]
    bmesh.ops.delete(bmgl, geom=to_del, context='VERTS')
    finalize("Dome_Glass", bmgl, mat_glass, 18.0)

    bmg = bmesh.new()
    add_ring(bmg, 3.15, 7.6, 8.2, 0.28, 14)
    add_cyl(bmg, 0, 15.3, 0, 0.36, 0.36, 0.65, 'Y', 8)
    finalize("Dome_Glow", bmg, mat_glow)


def build_rooftop_utility(mat_steel, mat_glow):
    """Authentic Tokyo/Shinjuku Mid-Rise Rooftop Water Tower + Dual Cooling Units + Frame."""
    bms = bmesh.new()
    # Raised steel support deck + twin cylindrical galvanized water tanks
    for sx in (-2.6, 2.6):
        add_cyl(bms, sx, 4.4, -1.2, 1.45, 1.45, 3.2, 'Y', 12)
        add_cyl(bms, sx, 6.2, -1.2, 1.48, 0.35, 0.6, 'Y', 12)  # conical cap
        for lx in (-0.9, 0.9):
            for lz in (-0.9, 0.9):
                add_box(bms, sx + lx, 1.4, -1.2 + lz, 0.22, 2.8, 0.22)
    # Twin industrial HVAC cooling fan boxes + horizontal duct pipes
    add_box(bms, -2.4, 1.2, 2.6, 3.2, 2.4, 2.6)
    add_box(bms,  2.4, 1.1, 2.6, 2.8, 2.2, 2.4)
    add_cyl(bms, -2.4, 2.55, 2.6, 0.95, 0.95, 0.35, 'Y', 10)
    add_cyl(bms,  2.4, 2.35, 2.6, 0.85, 0.85, 0.35, 'Y', 10)
    finalize("Tank_Steel", bms, mat_steel)

    bmg = bmesh.new()
    # Subtle rooftop neon safety bar + aviation warning lamp
    add_box(bmg, 0.0, 2.5, 4.0, 7.2, 0.24, 0.22)
    add_cyl(bmg, -2.6, 6.7, -1.2, 0.26, 0.26, 0.42, 'Y', 8)
    finalize("Tank_Glow", bmg, mat_glow)


def main():
    clear_scene()
    mat_steel = make_mat("CrownSteel", (0.16, 0.21, 0.30, 1.0), metallic=0.82, roughness=0.28)
    mat_glass = make_mat("CrownGlass", (0.10, 0.26, 0.42, 1.0), metallic=0.92, roughness=0.06)
    mat_glow = make_mat("CrownGlow", (0.12, 0.92, 1.0, 1.0), metallic=0.0, roughness=0.2)

    build_helipad(mat_steel, mat_glow)
    build_twin_sail(mat_steel, mat_glow)
    build_sky_dome(mat_steel, mat_glass, mat_glow)
    build_rooftop_utility(mat_steel, mat_glow)

    total_tris = sum(len(o.data.polygons) * 2 for o in bpy.data.objects if o.type == "MESH")
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_normals=True,
        export_materials="EXPORT",
    )
    print(f"EXPORTED_HERO_CROWNS: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes, objects={len(bpy.data.objects)}, ~tris={total_tris})")


if __name__ == "__main__":
    main()
