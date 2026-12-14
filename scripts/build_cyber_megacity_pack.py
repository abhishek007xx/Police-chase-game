"""
Blender 5.3.1 Headless Generator: Phase 8 Cyber-Megacity 3D Hologram Pack & Urban Decor Kit
Exports: public/models/cyber_megacity_pack.glb

Meshes exported (Y-up in glTF):
  --- 6 NEW 3D HOLOGRAM SCULPTURES (total 8 with Holo_Dragon & Holo_Koi in neotokyo_2099.glb) ---
  1. Holo_Globe         — 22m sculpted 3D Wireframe Cyber-Earth Globe + tilted orbital satellite rings
  2. Holo_Hypercar      — 18m sculpted 3D Rotating Holographic Hypercar Showroom Display on holo-ring
  3. Holo_DNA           — 30m sculpted 3D Quantum Double-Helix Biotech Spire with cross-rungs
  4. Holo_Phoenix       — 26m sculpted 3D Winged Cyber-Phoenix Guardian with sweeping angular wings
  5. Holo_Gyro          — 24m sculpted 3D Triple-Axis Corporate Gyroscope & Floating Delta Pyramid
  6. Holo_Radar         — 20m sculpted 3D Crimson Lockdown Tactical Radar & Hex Shield Emitter

  --- CYBERPUNK ARCHITECTURAL & STREET DECORATIONS ---
  7. Blimp_Body         — 46m Blade-Runner Armored Stealth Cyber-Blimp hull + fins + twin nacelles
  8. Blimp_Glow         — Thruster plasma rings, rim navigation bars & underbelly spotlight housings
  9. Blimp_Screen       — Twin giant curved lateral LED billboard screens mounted on blimp flanks
 10. Corner_LED_Frame   — Shibuya 90-degree L-wrap steel structural frame + top lighting visor
 11. Corner_LED_Screen  — Curved seamless L-wrap UV-mapped LED jumbotron surface (clean 0..1 UVs!)
 12. Kiosk_Frame        — Sleek futuristic sidewalk transit/vending cyber-kiosk housing (replaces Sakura)
 13. Kiosk_Glow         — Illuminated holographic display panels & accent light bars on sidewalk kiosk
 14. Elev_Car           — Exterior skyscraper panoramic glowing glass elevator capsule
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix, Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "cyber_megacity_pack.glb")
)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, rgba, metallic=0.6, roughness=0.3, emission=None, em_strength=0.0):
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


def add_cyl(bm, cx, cy, cz, r1, r2, depth, segs=12, rx=0.0, ry=0.0, rz=0.0):
    mat = Matrix.Translation((cx, cy, cz))
    if rz:
        mat @= Matrix.Rotation(rz, 4, "Z")
    if ry:
        mat @= Matrix.Rotation(ry, 4, "Y")
    if rx:
        mat @= Matrix.Rotation(rx, 4, "X")
    bmesh.ops.create_cone(
        bm, cap_ends=True, cap_tris=False, segments=segs,
        radius1=r1, radius2=r2, depth=depth, matrix=mat,
    )


def add_ring_torus(bm, cx, cy, cz, major_r, minor_r, segs_maj=24, segs_min=6, rx=0.0, ry=0.0, rz=0.0):
    rot_m = Matrix.Identity(4)
    if rz:
        rot_m @= Matrix.Rotation(rz, 4, "Z")
    if ry:
        rot_m @= Matrix.Rotation(ry, 4, "Y")
    if rx:
        rot_m @= Matrix.Rotation(rx, 4, "X")
    trans = Matrix.Translation((cx, cy, cz)) @ rot_m

    rings = []
    for i in range(segs_maj):
        a = (i / segs_maj) * math.tau
        ca, sa = math.cos(a), math.sin(a)
        ring = []
        for j in range(segs_min):
            b = (j / segs_min) * math.tau
            cb, sb = math.cos(b), math.sin(b)
            r = major_r + minor_r * cb
            p = trans @ Vector((ca * r, sa * r, minor_r * sb))
            ring.append(bm.verts.new(p))
        rings.append(ring)
    for i in range(segs_maj):
        r0, r1 = rings[i], rings[(i + 1) % segs_maj]
        for j in range(segs_min):
            nj = (j + 1) % segs_min
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))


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


# ------------------------------------------------------------------
# 1. HOLO_GLOBE — 3D Wireframe Cyber-Earth + Tilted Orbital Rings
# ------------------------------------------------------------------
def build_holo_globe(mat):
    bm = bmesh.new()
    R = 9.0
    # Inner translucent core icosphere
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=R * 0.72)
    # 4 Latitude wireframe rings
    for lat in (-0.42, 0.0, 0.42):
        rr = R * math.cos(lat * math.pi * 0.5)
        zz = R * math.sin(lat * math.pi * 0.5)
        add_ring_torus(bm, 0, 0, zz, rr, 0.24, segs_maj=24, segs_min=6)
    # 4 Longitude meridian rings
    for m in range(4):
        add_ring_torus(bm, 0, 0, 0, R, 0.22, segs_maj=24, segs_min=6, rx=math.pi * 0.5, rz=(m / 4) * math.pi)
    # Twin tilted dramatic orbital satellite rings + mini satellite nodes
    add_ring_torus(bm, 0, 0, 0, R * 1.48, 0.34, segs_maj=28, segs_min=6, rx=0.45, ry=0.22)
    add_ring_torus(bm, 0, 0, 0, R * 1.28, 0.22, segs_maj=24, segs_min=6, rx=-0.52, ry=-0.30)
    for ang in (0.4, 2.5, 4.6):
        add_box(bm, math.cos(ang) * R * 1.48, math.sin(ang) * R * 1.48, math.sin(ang) * 4.5, 1.4, 1.4, 1.4)
    return finalize("Holo_Globe", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 2. HOLO_HYPERCAR — 3D Rotating Holographic Exotic Supercar Showcase
# ------------------------------------------------------------------
def build_holo_hypercar(mat):
    bm = bmesh.new()
    # Sleek scaled-up (3.2x) exotic supercar wireframe-friendly sculpture
    # Main wedge hull
    add_box(bm, 0,  0.0, 2.2, 6.8, 15.2, 2.1)
    add_box(bm, 0, -5.8, 1.6, 5.8,  4.8, 1.3, rx=0.18)
    # Fighter canopy
    add_box(bm, 0, -0.4, 3.8, 4.5,  7.4, 1.6)
    # Rear GT wing & diffuser fins
    add_box(bm, 0,  6.8, 4.4, 7.2,  1.5, 0.32, rx=-0.12)
    for side in (-1, 1):
        add_box(bm, side * 1.8, 6.4, 3.6, 0.35, 1.2, 1.5)
        add_box(bm, side * 3.55, 6.8, 4.4, 0.22, 2.0, 1.1)
        # 4 sculpted wheel torus rings
        for wy in (-4.8, 4.8):
            add_ring_torus(bm, side * 3.5, wy, 1.5, 1.45, 0.42, segs_maj=16, segs_min=6, ry=math.pi * 0.5)
    # Floating octagonal showroom hologram base rings underneath the car
    add_ring_torus(bm, 0, 0, -0.4, 9.6, 0.38, segs_maj=24, segs_min=6)
    add_ring_torus(bm, 0, 0, -1.6, 7.4, 0.26, segs_maj=20, segs_min=6)
    return finalize("Holo_Hypercar", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 3. HOLO_DNA — 3D Quantum Double-Helix Biotech Spire (Height 30m)
# ------------------------------------------------------------------
def build_holo_dna(mat):
    bm = bmesh.new()
    steps = 22
    H = 28.0
    R = 5.4
    for i in range(steps):
        t0 = i / steps
        t1 = (i + 1) / steps
        z0, z1 = -H * 0.5 + t0 * H, -H * 0.5 + t1 * H
        a0, a1 = t0 * math.tau * 2.0, t1 * math.tau * 2.0
        for strand in (0, math.pi):
            p0 = Vector((math.cos(a0 + strand) * R, math.sin(a0 + strand) * R, z0))
            p1 = Vector((math.cos(a1 + strand) * R, math.sin(a1 + strand) * R, z1))
            mid = (p0 + p1) * 0.5
            diff = p1 - p0
            seg_len = diff.length
            # Connect strand beads cleanly
            bmesh.ops.create_icosphere(bm, subdivisions=1, radius=0.62, matrix=Matrix.Translation(p0))
            add_box(bm, mid.x, mid.y, mid.z, 0.55, 0.55, seg_len, rz=a0 + strand)
        # Horizontal base-pair rungs every 2 steps
        if i % 2 == 0:
            add_box(bm, 0, 0, z0, R * 1.92, 0.38, 0.38, rz=a0)
    # Top & bottom containment rings
    add_ring_torus(bm, 0, 0,  H * 0.52, R * 1.25, 0.32, segs_maj=20, segs_min=6)
    add_ring_torus(bm, 0, 0, -H * 0.52, R * 1.25, 0.32, segs_maj=20, segs_min=6)
    return finalize("Holo_DNA", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 4. HOLO_PHOENIX — 3D Winged Cyber-Phoenix Guardian (Span 26m)
# ------------------------------------------------------------------
def build_holo_phoenix(mat):
    bm = bmesh.new()
    # Sculpted streamlined bird/mecha torso & crest head
    add_cyl(bm, 0, 0, 0.0, 1.4, 2.2, 7.5, segs=10, rx=0.25)
    add_cyl(bm, 0, -2.4, 4.6, 1.5, 0.6, 4.2, segs=8, rx=0.45)  # Neck & head
    add_box(bm, 0, -4.4, 6.2, 0.85, 2.2, 0.65, rx=0.2)        # Sharp beak
    # Swept head crest plumes
    for side in (-1, 1):
        add_box(bm, side * 0.65, -1.6, 7.4, 0.28, 3.8, 0.85, rx=-0.35, rz=side * 0.25)
    # Massive Sweeping Layered Cyber-Wings (7 feathered energy blades per side!)
    for side in (-1, 1):
        for f in range(7):
            frac = f / 6.0
            wx = side * (3.2 + frac * 11.2)
            wy = 0.4 + frac * 3.6
            wz = 2.8 + math.sin(frac * math.pi * 0.82) * 6.5 - frac * 1.6
            flen = 6.8 + (1.0 - abs(frac - 0.45)) * 4.5
            add_box(
                bm, wx, wy, wz,
                1.45, flen, 0.28,
                rx=-0.38 - frac * 0.15,
                ry=side * (0.48 - frac * 0.32),
                rz=side * (0.28 + frac * 0.35),
            )
    # 5 Dramatic Long Tail Plume Ribbons streaming downward
    for t in range(-2, 3):
        add_box(bm, t * 1.15, 3.2 + abs(t) * 0.6, -6.2 - abs(t) * 0.8, 0.48, 2.2, 9.5, rx=-0.35, ry=t * 0.12)
    return finalize("Holo_Phoenix", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 5. HOLO_GYRO — 3D Triple-Axis Corporate Gyroscope + Delta Pyramid
# ------------------------------------------------------------------
def build_holo_gyro(mat):
    bm = bmesh.new()
    # Floating center cyber-pyramid crystal (double-ended octahedron!)
    add_cyl(bm, 0, 0,  3.2, 4.4, 0.05, 6.4, segs=4)
    add_cyl(bm, 0, 0, -3.2, 0.05, 4.4, 6.4, segs=4)
    # 3 interlocking gyroscopic plasma rings
    add_ring_torus(bm, 0, 0, 0, 11.5, 0.44, segs_maj=28, segs_min=6)
    add_ring_torus(bm, 0, 0, 0,  9.2, 0.36, segs_maj=24, segs_min=6, rx=0.72, ry=0.35)
    add_ring_torus(bm, 0, 0, 0,  7.2, 0.28, segs_maj=24, segs_min=6, rx=-0.85, ry=0.60)
    return finalize("Holo_Gyro", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 6. HOLO_RADAR — 3D Crimson Lockdown Tactical Radar & Hex Shield
# ------------------------------------------------------------------
def build_holo_radar(mat):
    bm = bmesh.new()
    # Hexagonal tactical shield rings
    for r, z in ((9.5, 0.0), (7.2, 2.8), (4.6, 5.2), (7.2, -2.8)):
        add_ring_torus(bm, 0, 0, z, r, 0.36, segs_maj=6, segs_min=5)
    # Central vertical targeting needle + 3 angled radar dishes
    add_cyl(bm, 0, 0, 0, 0.65, 0.65, 16.0, segs=8)
    for i in range(3):
        a = (i / 3) * math.tau
        add_box(bm, math.cos(a) * 6.0, math.sin(a) * 6.0, 0.5, 5.2, 0.45, 3.8, rz=a)
    return finalize("Holo_Radar", bm, mat, smooth=False)


# ------------------------------------------------------------------
# 7. CYBER-BLIMP — 46m Blade-Runner Armored Sky-Dirigible
# ------------------------------------------------------------------
def build_cyber_blimp(steel_mat, glow_mat, screen_mat):
    bm_b = bmesh.new()
    bm_g = bmesh.new()
    bm_s = bmesh.new()

    # Tapered stealth airship envelope (length 46m along Y, width 15m, height 13m)
    segs_y = 14
    ring_s = 12
    rings = []
    for i in range(segs_y):
        t = i / (segs_y - 1)  # 0..1
        y = -23.0 + t * 46.0
        prof = math.sin(t * math.pi)
        rx = max(0.35, 7.6 * (prof ** 0.72))
        rz = max(0.35, 6.2 * (prof ** 0.72))
        ring = []
        for s in range(ring_s):
            a = (s / ring_s) * math.tau
            ring.append(bm_b.verts.new((math.cos(a) * rx, y, math.sin(a) * rz)))
        rings.append(ring)
    for i in range(segs_y - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(ring_s):
            ns = (s + 1) % ring_s
            bm_b.faces.new((r0[s], r0[ns], r1[ns], r1[s]))
    bm_b.faces.new(list(reversed(rings[0])))
    bm_b.faces.new(rings[-1])

    # Armored underslung gondola + 4 tail stabilizer fins + twin engine nacelles
    add_box(bm_b, 0, -2.0, -7.2, 5.2, 16.5, 3.2)
    add_box(bm_b, 0, 17.5,  6.2, 0.8, 9.5, 5.5, rx=-0.18)
    add_box(bm_b, 0, 17.5, -5.8, 0.8, 9.5, 4.8, rx=0.18)
    for side in (-1, 1):
        add_box(bm_b, side * 6.8, 17.5, 0.0, 5.8, 9.5, 0.8)
        add_cyl(bm_b, side * 6.4,  6.0, -3.5, 1.5, 1.2, 7.5, segs=10, rx=math.pi * 0.5)
        # Glowing rear thruster plasma vents & nav stripes
        add_cyl(bm_g, side * 6.4, 10.0, -3.5, 1.25, 1.25, 0.8, segs=10, rx=math.pi * 0.5)
        add_box(bm_g, side * 7.8, 0.0, -3.2, 0.35, 24.0, 0.55)
        add_box(bm_g, side * 7.8, 0.0,  3.2, 0.35, 24.0, 0.55)
        # Giant Illuminated Side Billboard Screens on both blimp flanks!
        add_box(bm_s, side * 7.95, 0.0, 0.0, 0.25, 22.0, 5.6)

    # Underbelly spotlight housing glow
    add_cyl(bm_g, 0, -4.0, -9.0, 1.8, 1.8, 0.6, segs=12)

    finalize("Blimp_Body",   bm_b, steel_mat, smooth=True)
    finalize("Blimp_Glow",   bm_g, glow_mat)
    finalize("Blimp_Screen", bm_s, screen_mat)


# ------------------------------------------------------------------
# 8. SHIBUYA 90-DEGREE CURVED CORNER LED JUMBOTRON (Wrap-Around!)
# ------------------------------------------------------------------
def build_corner_led(steel_mat, screen_mat):
    bm_f = bmesh.new()
    bm_s = bmesh.new()
    uv_layer = bm_s.loops.layers.uv.verify()

    # Sweeping L-shaped corner screen: X-wing (0..11m), curved corner arc (R=3.5m), Y-wing (0..11m)
    # Height = 16.5m (z in -8.25..+8.25)
    H = 16.5
    pts = [
        (-12.5,  0.0),
        ( -4.0,  0.0),
        ( -1.8, -0.5),
        ( -0.5, -1.8),
        (  0.0, -4.0),
        (  0.0, -12.5),
    ]
    # Compute cumulative arc length for seamless 0..1 U mapping!
    lens = [0.0]
    for i in range(1, len(pts)):
        d = math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
        lens.append(lens[-1] + d)
    tot = lens[-1]

    for i in range(len(pts) - 1):
        x0, y0 = pts[i]
        x1, y1 = pts[i + 1]
        u0, u1 = lens[i] / tot, lens[i + 1] / tot
        v0 = bm_s.verts.new((x0, y0, -H * 0.5))
        v1 = bm_s.verts.new((x1, y1, -H * 0.5))
        v2 = bm_s.verts.new((x1, y1,  H * 0.5))
        v3 = bm_s.verts.new((x0, y0,  H * 0.5))
        f = bm_s.faces.new((v0, v1, v2, v3))
        uvs = [(u0, 0.0), (u1, 0.0), (u1, 1.0), (u0, 1.0)]
        for loop, uv in zip(f.loops, uvs):
            loop[uv_layer].uv = uv

        # Thick dark steel top/bottom bezel hood frame along each segment
        mx, my = (x0 + x1) * 0.5, (y0 + y1) * 0.5
        seg_l = math.hypot(x1 - x0, y1 - y0) + 0.3
        ang = math.atan2(y1 - y0, x1 - x0)
        add_box(bm_f, mx, my,  H * 0.5 + 0.45, seg_l, 1.1, 0.9, rz=ang)
        add_box(bm_f, mx, my, -H * 0.5 - 0.45, seg_l, 1.1, 0.9, rz=ang)

    finalize("Corner_LED_Frame",  bm_f, steel_mat)
    finalize("Corner_LED_Screen", bm_s, screen_mat, smooth=True)


# ------------------------------------------------------------------
# 9. SIDEWALK CYBER KIOSK & VENDING BANK (Replaces Sakura Trees!)
# ------------------------------------------------------------------
def build_cyber_kiosk(steel_mat, glow_mat):
    bm_f = bmesh.new()
    bm_g = bmesh.new()

    # Sleek modern futuristic transit shelter + illuminated cyber vending bank (width 4.8m, height 3.4m)
    add_box(bm_f, 0.0,  0.0, 0.12, 5.2, 1.9, 0.24)         # Base plinth
    add_box(bm_f, 0.0, -0.65, 1.65, 4.8, 0.35, 3.0)        # Back spine wall
    add_box(bm_f, 0.0,  0.15, 3.25, 5.4, 2.2, 0.22, rx=0.06)  # Cantilevered cyber roof canopy
    for sx in (-2.25, 2.25):
        add_box(bm_f, sx, -0.1, 1.65, 0.24, 1.1, 3.0)      # Side pillars
    # Illuminated digital hologram poster screen & vending glow panels
    add_box(bm_g, -1.0, -0.42, 1.75, 2.1, 0.08, 2.35)      # Left digital ad screen
    add_box(bm_g,  1.2, -0.42, 1.65, 1.6, 0.14, 2.15)      # Right cyber vending display
    add_box(bm_g,  0.0,  1.22, 3.22, 5.2, 0.12, 0.16)      # Roof front neon light strip

    finalize("Kiosk_Frame", bm_f, steel_mat)
    finalize("Kiosk_Glow",  bm_g, glow_mat)


# ------------------------------------------------------------------
# 10. EXTERIOR SKYSCRAPER GLASS ELEVATOR CAPSULE
# ------------------------------------------------------------------
def build_elev_car(glow_mat):
    bm = bmesh.new()
    add_box(bm, 0, 0, 0, 3.2, 2.4, 4.6)
    add_box(bm, 0, 0,  2.5, 2.6, 1.8, 0.6)
    add_box(bm, 0, 0, -2.5, 2.6, 1.8, 0.6)
    return finalize("Elev_Car", bm, glow_mat)


def main():
    clear_scene()
    steel_mat = make_mat("MC_Steel",  (0.10, 0.13, 0.19, 1.0), metallic=0.84, roughness=0.28)
    holo_mat  = make_mat("MC_Holo",   (0.10, 0.92, 1.00, 1.0), metallic=0.1,  roughness=0.2, emission=(0.1, 0.92, 1.0, 1.0), em_strength=2.4)
    glow_mat  = make_mat("MC_Glow",   (1.00, 0.22, 0.85, 1.0), metallic=0.1,  roughness=0.2, emission=(1.0, 0.22, 0.85, 1.0), em_strength=2.2)
    scr_mat   = make_mat("MC_Screen", (0.85, 0.95, 1.00, 1.0), metallic=0.1,  roughness=0.15, emission=(0.8, 0.9, 1.0, 1.0), em_strength=1.5)

    build_holo_globe(holo_mat)
    build_holo_hypercar(holo_mat)
    build_holo_dna(holo_mat)
    build_holo_phoenix(holo_mat)
    build_holo_gyro(holo_mat)
    build_holo_radar(holo_mat)
    build_cyber_blimp(steel_mat, glow_mat, scr_mat)
    build_corner_led(steel_mat, scr_mat)
    build_cyber_kiosk(steel_mat, glow_mat)
    build_elev_car(holo_mat)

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
