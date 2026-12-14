"""
Blender 5.3.1 Headless Generator: KAZE-2099 NIGHTRUNNER Cyberpunk Hypercar
Exports: public/models/cyber_hypercar.glb

Matches exact Three.js coupe.glb coordinate convention:
  - Forward = +Z (Blender -Y -> Three.js +Z via export_yup=True)
  - Up = +Y (Blender +Z -> Three.js +Y)
  - Bounds: x in [-1.22, +1.22], y in [0.16, 1.18], z in [-2.62, +2.68]
  - Named surfaces bound dynamically in VehicleMeshes.ts:
      Paint, Carbon, Glass, Brake, Headlight, Neon, Exhaust
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix, Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_hypercar.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba, metallic=0.7, roughness=0.2, emission=None, em_strength=0.0):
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


def add_loft(bm, sections):
    """
    Loft a clean closed sculpted automotive hull along Blender Y axis (front = -Y, rear = +Y).
    Each section is (y_pos, [(x, z), ...]) with consistent ring count around cross-section.
    """
    rings = []
    for y_pos, pts in sections:
        ring = [bm.verts.new((x, y_pos, z)) for (x, z) in pts]
        rings.append(ring)
    n_pts = len(rings[0])
    for i in range(len(rings) - 1):
        r0, r1 = rings[i], rings[i + 1]
        for j in range(n_pts):
            nj = (j + 1) % n_pts
            bm.faces.new((r0[j], r0[nj], r1[nj], r1[j]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])


def sym_ring(half_pts):
    """Mirror right-side [(x>=0, z), ...] from bottom-center up to top-center into a full closed CCW ring."""
    ring = list(half_pts)
    for x, z in reversed(half_pts[1:-1]):
        ring.append((-x, z))
    return ring


def finalize(name, bm, mat, smooth=False):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for p in mesh.polygons:
            p.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.collection.objects.link(obj)
    return obj


def main():
    clear_scene()
    m_paint  = make_mat("Paint",     (0.05, 0.06, 0.09, 1.0), metallic=0.86, roughness=0.14)
    m_carbon = make_mat("Carbon",    (0.06, 0.07, 0.10, 1.0), metallic=0.55, roughness=0.32)
    m_glass  = make_mat("Glass",     (0.04, 0.08, 0.14, 1.0), metallic=0.92, roughness=0.06)
    m_brake  = make_mat("Brake",     (1.00, 0.12, 0.45, 1.0), metallic=0.1,  roughness=0.2, emission=(1.0, 0.12, 0.45, 1.0), em_strength=3.0)
    m_head   = make_mat("Headlight", (0.85, 0.96, 1.00, 1.0), metallic=0.1,  roughness=0.1, emission=(0.85, 0.96, 1.0, 1.0), em_strength=3.2)
    m_neon   = make_mat("Neon",      (1.00, 0.18, 0.84, 1.0), metallic=0.1,  roughness=0.15, emission=(1.0, 0.18, 0.84, 1.0), em_strength=2.8)
    m_exh    = make_mat("Exhaust",   (0.55, 0.72, 0.92, 1.0), metallic=0.95, roughness=0.15)

    bm_paint  = bmesh.new()
    bm_carbon = bmesh.new()
    bm_glass  = bmesh.new()
    bm_brake  = bmesh.new()
    bm_head   = bmesh.new()
    bm_neon   = bmesh.new()
    bm_exh    = bmesh.new()

    # ------------------------------------------------------------------
    # 1. SCULPTED LAMBO-CYBERPUNK WEDGE CHASSIS (Blender -Y = Front +Z in Three.js)
    # ------------------------------------------------------------------
    body_sections = [
        # Razor nose tip (y = -2.62 -> Three.js z = +2.62)
        (-2.62, sym_ring([(0.0, 0.22), (0.68, 0.24), (0.84, 0.34), (0.76, 0.44), (0.0, 0.48)])),
        # Front hood & sharp headlight brow
        (-2.15, sym_ring([(0.0, 0.20), (1.02, 0.22), (1.16, 0.44), (1.04, 0.66), (0.0, 0.62)])),
        # Front fender crest over front axle (y = -1.66)
        (-1.55, sym_ring([(0.0, 0.20), (1.06, 0.22), (1.20, 0.52), (1.08, 0.78), (0.0, 0.72)])),
        # Sculpted waist & aggressive side air intake
        (-0.65, sym_ring([(0.0, 0.20), (0.98, 0.22), (1.10, 0.50), (1.02, 0.80), (0.0, 0.78)])),
        # Muscular mid-engine rear haunches flaring wide!
        ( 0.55, sym_ring([(0.0, 0.20), (1.08, 0.22), (1.22, 0.58), (1.12, 0.90), (0.0, 0.88)])),
        # Over rear axle (y = +1.62) — wide exotic haunch!
        ( 1.55, sym_ring([(0.0, 0.22), (1.10, 0.25), (1.23, 0.62), (1.10, 0.94), (0.0, 0.90)])),
        # Rear deck taper into aggressive diffuser tail (y = +2.55 -> Three.js z = -2.55)
        ( 2.52, sym_ring([(0.0, 0.36), (1.04, 0.38), (1.14, 0.64), (1.02, 0.90), (0.0, 0.88)])),
    ]
    add_loft(bm_paint, body_sections)

    # Low Fighter-Jet Teardrop Glass Canopy (y = -1.05 .. +1.45)
    canopy_sections = [
        (-1.05, sym_ring([(0.0, 0.72), (0.72, 0.74), (0.64, 0.80), (0.0, 0.82)])),
        (-0.35, sym_ring([(0.0, 0.76), (0.86, 0.80), (0.68, 1.12), (0.0, 1.16)])),
        ( 0.45, sym_ring([(0.0, 0.80), (0.84, 0.84), (0.66, 1.14), (0.0, 1.18)])),
        ( 1.35, sym_ring([(0.0, 0.84), (0.74, 0.86), (0.52, 0.96), (0.0, 0.98)])),
    ]
    add_loft(bm_glass, canopy_sections)

    # Roof spine & A/B pillar carbon frames
    add_box(bm_paint, 0.0, 0.10, 1.16, 1.10, 1.15, 0.06)
    for side in (-1, 1):
        # Sculpted side air-intake nacelles + door blades
        add_box(bm_carbon, side * 1.14, 0.42, 0.56, 0.16, 1.15, 0.38, rz=-side * 0.10)
        add_box(bm_paint,  side * 1.18, 0.78, 0.74, 0.12, 1.25, 0.22, rx=0.14)
        # Side mirrors (razor cyber-camera blades)
        add_box(bm_carbon, side * 1.12, -0.58, 0.86, 0.28, 0.16, 0.07, rz=side * 0.18)
        # Carbon side-skirt aero blades
        add_box(bm_carbon, side * 1.12, 0.0, 0.19, 0.16, 2.75, 0.07)

    # ------------------------------------------------------------------
    # 2. EXTREME CARBON REAR DIFFUSER, FRONT SPLITTER, ENGINE LOUVERS & GT WING
    # ------------------------------------------------------------------
    # Front race splitter & chin intake
    add_box(bm_carbon, 0.0, -2.56, 0.18, 2.08, 0.44, 0.06)
    add_box(bm_carbon, 0.0, -2.50, 0.31, 1.72, 0.22, 0.18)
    # Mid-engine rear deck louvers (4 stepped carbon slats)
    for i in range(4):
        ly = 1.18 + i * 0.28
        lz = 0.98 - i * 0.03
        add_box(bm_carbon, 0.0, ly, lz, 1.18 - i * 0.06, 0.18, 0.045, rx=-0.16)

    # Massive Rear Carbon Diffuser + 6 Vertical Aero Fin Blades (Ref Images 1 & 3!)
    add_box(bm_carbon, 0.0, 2.52, 0.30, 2.16, 0.36, 0.26)
    for fx in (-0.86, -0.52, -0.18, 0.18, 0.52, 0.86):
        add_box(bm_carbon, fx, 2.60, 0.29, 0.05, 0.32, 0.30, rx=0.12)
    # Recessed black rear honeycomb grille fascia
    add_box(bm_carbon, 0.0, 2.53, 0.68, 2.12, 0.10, 0.36)

    # Twin-Pylon Sculpted Cyber GT Wing Spoiler (Ref Image 1!)
    add_box(bm_carbon, 0.0, 2.38, 1.18, 2.26, 0.42, 0.065, rx=-0.10)
    add_box(bm_carbon, 0.0, 2.46, 1.24, 2.10, 0.16, 0.04, rx=-0.18)
    for side in (-1, 1):
        # Swan-neck pylons
        add_box(bm_carbon, side * 0.56, 2.22, 1.02, 0.08, 0.36, 0.34, rx=0.22)
        # Angular outer wing endplates
        add_box(bm_carbon, side * 1.14, 2.38, 1.16, 0.05, 0.58, 0.28, rx=-0.10)

    # Hexagonal Center-Exit Titanium Twin-Quad Hypercar Exhausts
    for ex in (-0.34, -0.12, 0.12, 0.34):
        add_box(bm_exh, ex, 2.61, 0.44, 0.15, 0.18, 0.11)

    # ------------------------------------------------------------------
    # 3. SIGNATURE NEO-TOKYO HOT-PINK / CUSTOM NEON LIGHT ARCHITECTURE (Ref Images 1, 3, 5!)
    # ------------------------------------------------------------------
    # Angular Y-Wing Dual-Bar Rear Taillights (Brake surface — glows blazing crimson-pink!)
    for side in (-1, 1):
        # Upper & lower razor LED blades
        add_box(bm_brake, side * 0.68, 2.56, 0.80, 0.72, 0.06, 0.055)
        add_box(bm_brake, side * 0.64, 2.56, 0.70, 0.66, 0.06, 0.048)
        # Outer diagonal Y-claw tips
        add_box(bm_brake, side * 1.04, 2.54, 0.75, 0.20, 0.06, 0.055, ry=side * 0.55)
        # Forward angular cyber-fang headlights
        add_box(bm_head, side * 0.80, -2.36, 0.48, 0.48, 0.22, 0.055, rz=side * 0.32)
        add_box(bm_head, side * 0.94, -2.18, 0.54, 0.18, 0.32, 0.045, rz=-side * 0.22)

    # Neon Accent Trim Lines (bound dynamically to player's custom Neon color — Hot Magenta default!)
    # Rear diffuser neon frame + GT wing neon endplate bars + side-skirt plasma bars + front chin strip!
    add_box(bm_neon, 0.0, 2.61, 0.19, 1.98, 0.05, 0.042)
    add_box(bm_neon, 0.0, 2.58, 0.50, 0.72, 0.04, 0.035)  # Rear plate neon surround
    add_box(bm_neon, 0.0, -2.68, 0.19, 1.92, 0.05, 0.04)  # Front splitter neon edge
    for side in (-1, 1):
        # Diagonal diffuser neon fang outlines (exact Ref Image 1 look!)
        add_box(bm_neon, side * 1.04, 2.58, 0.35, 0.045, 0.05, 0.34, ry=side * 0.28)
        # Side skirt full-length neon laser runner
        add_box(bm_neon, side * 1.19, 0.0, 0.21, 0.045, 2.62, 0.042)
        # Side air-intake glowing accent slash
        add_box(bm_neon, side * 1.21, 0.25, 0.62, 0.04, 0.62, 0.04, rx=0.22)
        # GT Wing glowing outer endplate neon strip
        add_box(bm_neon, side * 1.17, 2.38, 1.18, 0.035, 0.54, 0.045, rx=-0.10)
        # Subtle glowing rear haunch line
        add_box(bm_neon, side * 1.12, 1.72, 0.92, 0.035, 1.15, 0.035)

    finalize("Paint",     bm_paint,  m_paint,  smooth=True)
    finalize("Carbon",    bm_carbon, m_carbon, smooth=False)
    finalize("Glass",     bm_glass,  m_glass,  smooth=True)
    finalize("Brake",     bm_brake,  m_brake,  smooth=False)
    finalize("Headlight", bm_head,   m_head,   smooth=False)
    finalize("Neon",      bm_neon,   m_neon,   smooth=False)
    finalize("Exhaust",   bm_exh,    m_exh,    smooth=False)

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
