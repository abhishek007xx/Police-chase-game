"""
Blender 5.3.1 Headless Generator: Sculpted Elevated Expressway & Highway Portal Kit
Exports: public/models/cyber_highway_kit.glb
Meshes:
  1. Highway_YPillar_Conc / Highway_YPillar_Glow  — Flared brutalist Y-pier (h=14.0m, 18m hammerhead cap)
  2. Highway_Span_Deck / Highway_Span_Glass / Highway_Span_Glow — 60m box-girder viaduct span with acoustic glass barriers & LED underside ribs
  3. Highway_Gantry_Steel / Highway_Gantry_Glow   — Sculpted cantilevered diagonal-truss highway portal arch (span=32m, h=13.2m)
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix, Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_highway_kit.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba, metallic=0.2, roughness=0.65, emission=None, em_strength=0.0):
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


def add_box(bm, cx, cy, cz, sx, sy, sz, rot_z=0.0, rot_y=0.0, rot_x=0.0):
    """Add oriented box in Blender Z-up coordinates (Note: glTF exporter converts Z-up -> Y-up automatically!)."""
    mat = Matrix.Translation((cx, cy, cz))
    if rot_z:
        mat @= Matrix.Rotation(rot_z, 4, "Z")
    if rot_y:
        mat @= Matrix.Rotation(rot_y, 4, "Y")
    if rot_x:
        mat @= Matrix.Rotation(rot_x, 4, "X")
    mat @= Matrix.Diagonal((sx, sy, sz, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=mat)


def add_tapered_prism(bm, cx, cy, z0, z1, sx0, sy0, sx1, sy1):
    """Tapered 4-sided chamfered/structural concrete column or cantilevered arm."""
    hx0, hy0 = sx0 * 0.5, sy0 * 0.5
    hx1, hy1 = sx1 * 0.5, sy1 * 0.5
    verts = [
        bm.verts.new((cx - hx0, cy - hy0, z0)),
        bm.verts.new((cx + hx0, cy - hy0, z0)),
        bm.verts.new((cx + hx0, cy + hy0, z0)),
        bm.verts.new((cx - hx0, cy + hy0, z0)),
        bm.verts.new((cx - hx1, cy - hy1, z1)),
        bm.verts.new((cx + hx1, cy - hy1, z1)),
        bm.verts.new((cx + hx1, cy + hy1, z1)),
        bm.verts.new((cx - hx1, cy + hy1, z1)),
    ]
    faces = [
        (0, 3, 2, 1),
        (4, 5, 6, 7),
        (0, 1, 5, 4),
        (1, 2, 6, 5),
        (2, 3, 7, 6),
        (3, 0, 4, 7),
    ]
    for f in faces:
        bm.faces.new([verts[i] for i in f])


def finalize_mesh(name, bm, mat):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.collection.objects.link(obj)
    return obj


def build_y_pillar(mat_conc, mat_glow):
    """Flared Shanghai/Tokyo elevated expressway Y-pier (Z-up: height = 14.0m, span across Y = 17.6m)."""
    bm_c = bmesh.new()
    bm_g = bmesh.new()

    # Heavy chamfered concrete pedestal plinth
    add_tapered_prism(bm_c, 0, 0, 0.0, 1.4, 4.4, 4.8, 3.4, 3.8)
    # Main tapered central pier shaft
    add_tapered_prism(bm_c, 0, 0, 1.4, 9.2, 3.1, 3.4, 2.7, 4.0)
    # Dramatic flared Y-hammerhead capital expanding across the full highway deck width (Y axis = road width)
    add_tapered_prism(bm_c, 0, 0, 9.2, 12.6, 2.7, 4.0, 3.0, 15.6)
    # Top bearing saddle beam
    add_box(bm_c, 0, 0, 13.15, 3.2, 16.8, 1.1)
    # Twin rubber/steel seismic bridge bearing pads
    for sy in (-5.8, -2.0, 2.0, 5.8):
        add_box(bm_c, 0, sy, 13.9, 2.2, 1.6, 0.45)

    # Vertical recessed amber/cyan architectural edge light strips along pier faces
    for sx in (-1.52, 1.52):
        add_box(bm_g, sx, 0, 5.4, 0.14, 0.34, 7.2)
    # Horizontal LED clearance collar under the hammerhead flare
    for sx in (-1.54, 1.54):
        add_box(bm_g, sx, 0, 12.55, 0.14, 15.2, 0.22)

    finalize_mesh("Highway_YPillar_Conc", bm_c, mat_conc)
    finalize_mesh("Highway_YPillar_Glow", bm_g, mat_glow)


def build_highway_span(mat_conc, mat_glass, mat_glow):
    """60m detailed elevated expressway viaduct span along X axis (width across Y = 18.8m, bottom at z=0, road deck at z=1.9m)."""
    L = 60.0
    bm_c = bmesh.new()
    bm_gl = bmesh.new()
    bm_em = bmesh.new()

    # Tapered box-girder underside spine (classic Shanghai Yan'an Elevated Highway profile!)
    add_tapered_prism(bm_c, 0, 0, 0.0, 1.45, L, 11.4, L, 18.6)
    # Main top deck slab
    add_box(bm_c, 0, 0, 1.72, L, 19.0, 0.56)
    # Transverse structural under-deck stiffening ribs every 10m
    for rx in (-25, -15, -5, 5, 15, 25):
        add_box(bm_c, rx, 0, 0.82, 0.65, 16.4, 1.18)

    # Left & right concrete Jersey parapet walls + steel acoustic barrier stanchions + smoked glass noise walls!
    for s in (-1, 1):
        py = s * 9.15
        # Sloped/stepped concrete Jersey barrier
        add_box(bm_c, 0, py, 2.55, L, 0.72, 1.15)
        # Acoustic noise-barrier vertical steel posts every 6m
        for px in range(-27, 28, 6):
            add_box(bm_c, px, py, 4.15, 0.22, 0.28, 2.2)
        # Top longitudinal acoustic rail
        add_box(bm_c, 0, py, 5.22, L, 0.24, 0.22)
        # Smoked futuristic curved/angled acoustic glass barrier panels
        add_box(bm_gl, 0, s * 9.05, 4.15, L - 0.2, 0.10, 2.05)

        # Continuous glowing under-deck edge accent rib (signature Shanghai elevated highway night lighting!)
        add_box(bm_em, 0, s * 9.25, 1.55, L, 0.16, 0.22)
        # Subtle under-belly twin longitudinal rib lines
        add_box(bm_em, 0, s * 5.25, -0.04, L, 0.14, 0.12)

    # Center highway median divider wall
    add_box(bm_c, 0, 0, 2.45, L, 0.65, 0.92)

    finalize_mesh("Highway_Span_Deck", bm_c, mat_conc)
    finalize_mesh("Highway_Span_Glass", bm_gl, mat_glass)
    finalize_mesh("Highway_Span_Glow", bm_em, mat_glow)


def build_highway_gantry(mat_steel, mat_glow):
    """Sculpted cantilevered lattice highway portal arch spanning Y = 31m, height Z = 13.0m (road runs along X)."""
    bm_s = bmesh.new()
    bm_g = bmesh.new()

    half_w = 15.2
    h_top = 12.8
    # Twin sculpted A-frame outer truss pylons
    for s in (-1, 1):
        py = s * half_w
        # Base concrete/steel anchor shoe
        add_box(bm_s, 0, py, 0.55, 1.8, 1.8, 1.1)
        # Front & back vertical pylon columns
        for dx in (-0.65, 0.65):
            add_box(bm_s, dx, py, h_top * 0.5, 0.34, 0.42, h_top)
        # Horizontal tie-bars & diagonal bracing inside pylon
        for rz in (2.5, 5.0, 7.5, 10.0, 12.2):
            add_box(bm_s, 0, py, rz, 1.45, 0.26, 0.22)
        # Angled knee brace connecting pylon to overhead truss
        add_box(bm_s, 0, py - s * 1.4, h_top - 1.5, 0.32, 3.6, 0.34, rot_x=s * 0.72)

    # Overhead 3D box-truss span (top + bottom chords on front & back)
    span_w = half_w * 2 + 1.4
    for dx in (-0.65, 0.65):
        add_box(bm_s, dx, 0, h_top + 0.5, 0.30, span_w, 0.32)
        add_box(bm_s, dx, 0, h_top - 1.1, 0.30, span_w, 0.32)
    # Vertical truss web posts across overhead span
    for wy in range(-14, 15, 4):
        for dx in (-0.65, 0.65):
            add_box(bm_s, dx, wy, h_top - 0.3, 0.18, 0.18, 1.65)
        # Cross-tie between front and back chord
        add_box(bm_s, 0, wy, h_top + 0.5, 1.35, 0.18, 0.18)
        add_box(bm_s, 0, wy, h_top - 1.1, 1.35, 0.18, 0.18)
        # Diagonal web brace
        if wy < 14:
            add_box(bm_s, 0.65, wy + 2.0, h_top - 0.3, 0.14, 4.1, 0.16, rot_x=0.38)
            add_box(bm_s, -0.65, wy + 2.0, h_top - 0.3, 0.14, 4.1, 0.16, rot_x=-0.38)

    # Sleek continuous LED clearance bar along bottom truss chord + vertical pylon accent strips
    add_box(bm_g, 0, 0, h_top - 1.34, 0.36, span_w - 2.4, 0.18)
    for s in (-1, 1):
        add_box(bm_g, 0, s * (half_w - 0.32), 6.2, 0.18, 0.18, 8.8)

    finalize_mesh("Highway_Gantry_Steel", bm_s, mat_steel)
    finalize_mesh("Highway_Gantry_Glow", bm_g, mat_glow)


def main():
    clear_scene()
    mat_conc = make_mat("HighwayConc", (0.24, 0.27, 0.33, 1.0), metallic=0.14, roughness=0.72)
    mat_steel = make_mat("HighwaySteel", (0.14, 0.17, 0.23, 1.0), metallic=0.72, roughness=0.34)
    mat_glass = make_mat("HighwayAcousticGlass", (0.16, 0.34, 0.52, 1.0), metallic=0.82, roughness=0.14)
    mat_glow = make_mat("HighwayGlow", (1.0, 1.0, 1.0, 1.0), metallic=0.0, roughness=0.2, emission=(1.0, 1.0, 1.0, 1.0), em_strength=1.5)

    build_y_pillar(mat_conc, mat_glow)
    build_highway_span(mat_conc, mat_glass, mat_glow)
    build_highway_gantry(mat_steel, mat_glow)

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_materials="EXPORT",
        export_yup=True,
    )
    print(f"EXPORTED_HIGHWAY_KIT: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes)")


if __name__ == "__main__":
    main()
