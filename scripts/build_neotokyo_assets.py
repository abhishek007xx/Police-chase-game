"""
Blender 5.3.1 Headless Generator: Neo-Tokyo 2099 Creatures, Bio-Dome & Signature Landmark Kit
Exports: public/models/neotokyo_2099.glb

Meshes exported (all centered cleanly, Y-up in glTF via Blender export):
  1. Holo_Dragon             — 44m sculpted serpentine Eastern Dragon (horned head, jaw, antlers, whiskers, dorsal spines, claws, tail plume) along local Z (-22..+22) for GPU spline swimming!
  2. Holo_Koi                — 18m sculpted holographic Koi Fish (tapered body, barbels, dorsal/pectoral/pelvic/forked caudal fins) along local Z (-9..+9) for GPU swimming!
  3. BioDome_Base            — 34m-radius multi-tier futuristic steel podium for the Giant Sakura Bio-Dome
  4. BioDome_Glass           — 30m-radius faceted geodesic glass hemisphere
  5. BioDome_Frame           — Structural meridian arches + perimeter glowing walkway rings
  6. BioDome_Trunk           — Gnarled monumental cherry blossom tree trunk & sweeping boughs inside the dome
  7. BioDome_Blossoms        — Layered glowing sakura cherry blossom canopy clusters inside the dome
  8. Sakura_Trunk            — Street-side glowing sakura tree trunk + overarching boughs (height ~9.2m)
  9. Sakura_Canopy           — Street-side lush layered sakura blossom puffs
 10. Spinner_Body            — Blade-Runner / Neo-Tokyo flying Spinner hover-car chassis (6.2m long)
 11. Spinner_Glow            — Spinner twin rear plasma thrusters + underside hover rings + cockpit visor strip
 12. Halo_Ring_Frame         — Sculpted 54m-radius octagonal-circular floating Sky-Halo truss ring
 13. Halo_Ring_Glow          — Inner & outer neon plasma tracks on the floating Sky-Halo ring
 14. Refinery_Stack          — 135m Industrial Smokestack Mega-Refinery cluster (furnace lattice, catwalks, twin chimneys)
 15. Refinery_Glow           — Warm amber/orange furnace vents + chimney strobe bands
 16. CyberBus_Body           — 13.5m futuristic Tokyo Loop urban transit coach body
 17. CyberBus_Glass          — Wrap-around smoked windshield & panoramic side windows
 18. CyberBus_Glow           — Cyan/magenta route LED ribbons, headlights & taillights
"""

import math
import os
import bpy
import bmesh
from mathutils import Matrix, Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "neotokyo_2099.glb")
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


def add_cylinder(bm, cx, cy, cz, r1, r2, depth, segs=12, rx=0.0, ry=0.0, rz=0.0):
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


def add_icosphere(bm, cx, cy, cz, rx, ry, rz, subdiv=2):
    mat = Matrix.Translation((cx, cy, cz)) @ Matrix.Diagonal((rx, ry, rz, 1.0))
    bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0, matrix=mat)


def add_tube_along_points(bm, pts, radii, segs=8, cap_start=True, cap_end=True):
    """Build a smooth lofted tube along a 3D polyline in Blender coords."""
    rings = []
    n = len(pts)
    for i in range(n):
        p = Vector(pts[i])
        if i == 0:
            tang = (Vector(pts[1]) - p).normalized()
        elif i == n - 1:
            tang = (p - Vector(pts[n - 2])).normalized()
        else:
            tang = (Vector(pts[i + 1]) - Vector(pts[i - 1])).normalized()
        up_ref = Vector((0, 0, 1)) if abs(tang.z) < 0.92 else Vector((1, 0, 0))
        side = tang.cross(up_ref).normalized()
        up = side.cross(tang).normalized()
        r = radii[i]
        ring = []
        for s in range(segs):
            a = (s / segs) * math.tau
            offset = side * (math.cos(a) * r) + up * (math.sin(a) * r)
            ring.append(bm.verts.new(p + offset))
        rings.append(ring)

    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(segs):
            ns = (s + 1) % segs
            bm.faces.new((r0[s], r0[ns], r1[ns], r1[s]))
    if cap_start and len(rings[0]) >= 3:
        bm.faces.new(list(reversed(rings[0])))
    if cap_end and len(rings[-1]) >= 3:
        bm.faces.new(rings[-1])


def finalize_mesh(name, bm, mat, smooth=False):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.collection.objects.link(obj)
    return obj


# ------------------------------------------------------------------
# 1. SCULPTED 3D EASTERN HOLOGRAM DRAGON (Blender Y = forward -> glTF -Z)
#    Head at +Y (+22m), Tail at -Y (-22m), Z = Up
# ------------------------------------------------------------------
def build_holo_dragon(mat):
    bm = bmesh.new()
    segs_len = 34
    ring_segs = 10
    pts = []
    radii = []
    for i in range(segs_len):
        t = i / (segs_len - 1)  # 0 = tail (-22), 1 = neck (+18.5)
        y = -22.0 + t * 40.5
        # Subtle resting S-curve in Z (GPU shader will animate large sweeping waves!)
        z = math.sin(t * math.tau * 1.25) * 1.15
        x = 0.0
        # Muscular body taper: slender tail -> thick torso -> sleek neck
        if t < 0.15:
            r = 0.22 + (t / 0.15) * 0.95
        elif t < 0.78:
            r = 1.17 + math.sin((t - 0.15) / 0.63 * math.pi) * 0.65
        else:
            r = 1.17 - ((t - 0.78) / 0.22) * 0.22
        pts.append((x, y, z))
        radii.append(r)

    add_tube_along_points(bm, pts, radii, segs=ring_segs, cap_start=True, cap_end=True)

    # Flowing dorsal spine fins along the entire back (+Z)
    for i in range(2, segs_len - 1):
        p = pts[i]
        r = radii[i]
        t = i / (segs_len - 1)
        fin_h = 0.8 + math.sin(t * math.pi) * 1.35 + (0.6 if i % 2 == 0 else 0.0)
        add_box(bm, p[0], p[1] - 0.2, p[2] + r + fin_h * 0.42, 0.24, 0.95, fin_h, rx=-0.38)

    # Sculpted Dragon Head at y = +19.0 .. +23.5
    hx, hy, hz = pts[-1]
    # Cranium & upper snout
    add_box(bm, hx, hy + 1.4, hz + 0.55, 2.1, 3.0, 1.65, rx=-0.08)
    add_box(bm, hx, hy + 3.4, hz + 0.35, 1.55, 2.4, 1.05, rx=-0.04)
    # Brow ridges & cheekbones
    for side in (-1, 1):
        add_box(bm, hx + side * 1.05, hy + 1.8, hz + 1.15, 0.55, 1.8, 0.55, rz=side * 0.18)
        # Swept-back stag antlers (iconic Eastern dragon silhouette!)
        antler_pts = [
            (hx + side * 0.85, hy + 0.9, hz + 1.35),
            (hx + side * 1.65, hy - 0.8, hz + 2.55),
            (hx + side * 2.25, hy - 2.9, hz + 3.45),
            (hx + side * 2.55, hy - 4.8, hz + 4.05),
        ]
        add_tube_along_points(bm, antler_pts, [0.34, 0.24, 0.15, 0.06], segs=6)
        # Antler fork tine
        tine_pts = [
            (hx + side * 1.65, hy - 0.8, hz + 2.55),
            (hx + side * 2.15, hy - 1.4, hz + 3.75),
        ]
        add_tube_along_points(bm, tine_pts, [0.18, 0.05], segs=5)
        # Long sinuous whiskers streaming back from snout
        whisker_pts = [
            (hx + side * 0.78, hy + 4.0, hz + 0.2),
            (hx + side * 2.1,  hy + 2.4, hz - 0.4),
            (hx + side * 3.1,  hy + 0.1, hz + 0.3),
            (hx + side * 2.8,  hy - 2.6, hz - 0.6),
            (hx + side * 3.4,  hy - 5.2, hz - 0.2),
        ]
        add_tube_along_points(bm, whisker_pts, [0.16, 0.13, 0.10, 0.08, 0.04], segs=5)

    # Open lower jaw + fangs
    add_box(bm, hx, hy + 2.5, hz - 0.72, 1.35, 2.9, 0.58, rx=0.26)
    for side in (-1, 1):
        add_cylinder(bm, hx + side * 0.58, hy + 3.9, hz - 0.12, 0.12, 0.02, 0.65, segs=5)
        add_cylinder(bm, hx + side * 0.48, hy + 3.4, hz - 0.45, 0.02, 0.10, 0.45, segs=5)

    # Mane flare behind head
    for k in range(7):
        ang = -0.9 + (k / 6) * 1.8
        add_box(
            bm,
            hx + math.sin(ang) * 1.55,
            hy - 0.4,
            hz + math.cos(ang) * 1.45,
            0.35, 2.2, 0.9,
            rx=-0.42, rz=ang * 0.5,
        )

    # 4 Muscular Fore & Hind Legs with 3 splayed claws each
    for leg_idx, py_idx in enumerate((25, 11)):
        bp = pts[py_idx]
        for side in (-1, 1):
            shoulder = (bp[0] + side * 1.1, bp[1], bp[2] - 0.4)
            elbow    = (bp[0] + side * 2.5, bp[1] - 1.1, bp[2] - 1.9)
            wrist    = (bp[0] + side * 2.1, bp[1] + 0.6, bp[2] - 3.2)
            add_tube_along_points(bm, [shoulder, elbow, wrist], [0.58, 0.44, 0.34], segs=6)
            for claw in (-1, 0, 1):
                c_end = (wrist[0] + side * 0.5 + claw * 0.45, wrist[1] + 1.25, wrist[2] - 0.55)
                add_tube_along_points(bm, [wrist, c_end], [0.16, 0.03], segs=5)

    # Dramatic flowing flame-fan tail plume at -Y
    tp = pts[0]
    for k in range(5):
        off_z = (k - 2) * 0.55
        off_x = (k - 2) * 0.32
        add_box(bm, tp[0] + off_x, tp[1] - 1.8, tp[2] + off_z, 0.25, 3.6, 0.72, rx=off_z * 0.18, rz=off_x * 0.2)

    return finalize_mesh("Holo_Dragon", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 2. SCULPTED 3D HOLOGRAPHIC KOI FISH (Head +Y +8m, Tail -Y -9m)
# ------------------------------------------------------------------
def build_holo_koi(mat):
    bm = bmesh.new()
    n = 20
    ring_segs = 12
    rings = []
    for i in range(n):
        t = i / (n - 1)  # 0 = tail peduncle (-5.5), 1 = nose (+7.8)
        y = -5.5 + t * 13.3
        # Iconic plump koi teardrop silhouette
        if t < 0.25:
            rx = 0.24 + (t / 0.25) * 0.92
            rz = 0.35 + (t / 0.25) * 1.15
        elif t < 0.78:
            mid = (t - 0.25) / 0.53
            rx = 1.16 + math.sin(mid * math.pi) * 0.78
            rz = 1.50 + math.sin(mid * math.pi) * 0.85
        else:
            nose = (t - 0.78) / 0.22
            rx = 1.16 * (1.0 - nose * 0.78)
            rz = 1.50 * (1.0 - nose * 0.80)
        z_off = math.sin(t * math.pi) * 0.25
        ring = []
        for s in range(ring_segs):
            a = (s / ring_segs) * math.tau
            ring.append(bm.verts.new((math.cos(a) * rx, y, z_off + math.sin(a) * rz)))
        rings.append(ring)

    for i in range(n - 1):
        r0, r1 = rings[i], rings[i + 1]
        for s in range(ring_segs):
            ns = (s + 1) % ring_segs
            bm.faces.new((r0[s], r0[ns], r1[ns], r1[s]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

    # Sweeping flowing Dorsal Fin
    for k in range(6):
        fy = -1.6 + k * 0.95
        fh = 1.4 + math.sin((k / 5) * math.pi) * 1.15
        add_box(bm, 0.0, fy, 1.9 + fh * 0.45, 0.14, 1.05, fh, rx=-0.32)

    # Graceful Wide Swept Pectoral Fins (left & right)
    for side in (-1, 1):
        add_box(bm, side * 2.55, 2.2, -0.55, 3.4, 2.35, 0.14, rx=0.12, ry=side * 0.24, rz=-side * 0.48)
        add_box(bm, side * 3.85, 1.1, -0.82, 2.1, 1.55, 0.10, rx=0.14, ry=side * 0.30, rz=-side * 0.62)
        # Pelvic fins
        add_box(bm, side * 1.35, -1.6, -1.25, 1.65, 1.35, 0.10, ry=side * 0.35, rz=-side * 0.42)
        # Koi mouth barbels
        add_tube_along_points(
            bm,
            [(side * 0.42, 7.1, -0.25), (side * 1.15, 6.4, -0.65), (side * 1.55, 5.5, -0.82)],
            [0.10, 0.07, 0.03], segs=5,
        )

    # Forked Flowing Crescent Caudal Tail Fin (y = -5.5 .. -10.5)
    for lobe in (-1, 1):
        add_box(bm, 0.0, -7.6, lobe * 1.45, 0.15, 4.4, 1.75, rx=lobe * 0.45)
        add_box(bm, 0.0, -9.4, lobe * 2.55, 0.11, 2.6, 1.15, rx=lobe * 0.56)

    return finalize_mesh("Holo_Koi", bm, mat, smooth=True)


# ------------------------------------------------------------------
# 3. GIANT GLASS SAKURA BIO-DOME LANDMARK (Ref Images 5 & 6!)
# ------------------------------------------------------------------
def build_sakura_biodome(steel_mat, glass_mat, glow_mat, bark_mat, sakura_mat):
    bm_base = bmesh.new()
    bm_glass = bmesh.new()
    bm_frame = bmesh.new()
    bm_trunk = bmesh.new()
    bm_blos = bmesh.new()

    # Multi-tiered circular mega-podium (height 24m)
    add_cylinder(bm_base, 0, 0, 5.0,  38.0, 35.5, 10.0, segs=24)
    add_cylinder(bm_base, 0, 0, 14.0, 34.5, 32.0, 8.0,  segs=24)
    add_cylinder(bm_base, 0, 0, 21.0, 32.5, 31.0, 6.0,  segs=24)
    # 12 radial buttress fins supporting the podium
    for i in range(12):
        a = (i / 12) * math.tau
        add_box(bm_base, math.cos(a) * 35.2, math.sin(a) * 35.2, 11.5, 5.5, 2.2, 23.0, rz=a)

    # Glowing perimeter walkway ring + meridian geodesic dome ribs
    dome_z0 = 24.0
    dome_r = 29.5
    segs_ring = 32
    for z_ring, r_ring, h_ring in ((10.2, 36.2, 0.9), (18.2, 33.4, 1.1), (dome_z0 + 0.4, 31.6, 1.3)):
        for i in range(segs_ring):
            a0 = (i / segs_ring) * math.tau
            a1 = ((i + 1) / segs_ring) * math.tau
            am = 0.5 * (a0 + a1)
            seg_len = 2.0 * r_ring * math.sin(math.pi / segs_ring) * 1.04
            add_box(bm_frame, math.cos(am) * r_ring, math.sin(am) * r_ring, z_ring, 0.9, seg_len, h_ring, rz=am)

    # Meridian arches over the geodesic glass dome
    for m in range(12):
        a = (m / 12) * math.tau
        pts = []
        rads = []
        for k in range(11):
            phi = (k / 10) * (math.pi * 0.5)
            rr = math.cos(phi) * dome_r
            zz = dome_z0 + math.sin(phi) * dome_r
            pts.append((math.cos(a) * rr, math.sin(a) * rr, zz))
            rads.append(0.42)
        add_tube_along_points(bm_frame, pts, rads, segs=6)

    # Upper glass hemisphere (clean faceted geodesic dome)
    bmesh.ops.create_uvsphere(
        bm_glass, u_segments=24, v_segments=12, radius=dome_r - 0.35,
        matrix=Matrix.Translation((0, 0, dome_z0)),
    )
    to_del = [v for v in bm_glass.verts if v.co.z < dome_z0 - 0.1]
    bmesh.ops.delete(bm_glass, geom=to_del, context="VERTS")

    # Monumental Sculpted Cherry Blossom Tree INSIDE the Bio-Dome (z = 24 .. 49)
    trunk_pts = [
        (0.0, 0.0, dome_z0),
        (0.8, 0.4, dome_z0 + 4.5),
        (-0.5, 0.9, dome_z0 + 9.5),
        (0.2, 0.2, dome_z0 + 13.8),
    ]
    add_tube_along_points(bm_trunk, trunk_pts, [2.8, 2.1, 1.55, 1.1], segs=10)

    # 10 sweeping major branches + organic multi-layered cherry blossom cloud clusters
    for b in range(10):
        a = (b / 10) * math.tau + 0.18
        r_mid = 8.0 + (b % 3) * 2.2
        r_tip = 15.8 + (b % 2) * 3.6
        z_tip = dome_z0 + 16.5 + (b % 3) * 2.4
        b_pts = [
            (0.0, 0.0, dome_z0 + 11.2),
            (math.cos(a) * r_mid, math.sin(a) * r_mid, dome_z0 + 15.2),
            (math.cos(a) * r_tip, math.sin(a) * r_tip, z_tip),
        ]
        add_tube_along_points(bm_trunk, b_pts, [1.05, 0.62, 0.28], segs=7)
        # Organic varied blossom puffs (never uniform flat discs!)
        for k, (dr, dz, sx, sy, sz) in enumerate((
            (0.95, 1.4, 5.2, 4.6, 2.8),
            (1.12, 0.2, 4.0, 3.8, 2.2),
            (0.62, 2.8, 5.4, 5.0, 3.1),
        )):
            aa = a + (k - 1) * 0.16
            rr = r_tip * dr
            add_icosphere(bm_blos, math.cos(aa) * rr, math.sin(aa) * rr, z_tip + dz, sx, sy, sz, subdiv=2)
    # Tiered crown center blossom clouds
    add_icosphere(bm_blos, 0.0, 0.0, dome_z0 + 21.8, 9.2, 8.8, 4.4, subdiv=2)
    add_icosphere(bm_blos, 3.5, -2.5, dome_z0 + 23.4, 6.4, 6.0, 3.4, subdiv=2)
    add_icosphere(bm_blos, -3.2, 2.8, dome_z0 + 22.9, 6.0, 5.8, 3.2, subdiv=2)

    finalize_mesh("BioDome_Base", bm_base, steel_mat)
    finalize_mesh("BioDome_Glass", bm_glass, glass_mat, smooth=True)
    finalize_mesh("BioDome_Frame", bm_frame, glow_mat)
    finalize_mesh("BioDome_Trunk", bm_trunk, bark_mat, smooth=True)
    finalize_mesh("BioDome_Blossoms", bm_blos, sakura_mat, smooth=True)


# ------------------------------------------------------------------
# 4. STREET-SIDE GLOWING SAKURA CHERRY BLOSSOM TREE (Lush Organic Canopy, Height ~9.8m)
# ------------------------------------------------------------------
def build_street_sakura(bark_mat, sakura_mat):
    bm_trunk = bmesh.new()
    bm_canopy = bmesh.new()

    trunk_pts = [(0, 0, 0), (0.18, 0.08, 2.1), (0.58, 0.18, 4.2), (0.85, 0.25, 5.9)]
    add_tube_along_points(bm_trunk, trunk_pts, [0.40, 0.31, 0.23, 0.15], segs=8)

    branches = [
        (0.05, 3.4, 7.2, 1.9),
        (0.95, 3.8, 7.8, 2.1),
        (1.85, 3.1, 7.1, 1.8),
        (2.75, 2.8, 7.5, 1.7),
        (3.85, 2.9, 7.2, 1.8),
        (4.85, 3.6, 7.7, 2.0),
        (5.55, 2.5, 8.4, 1.7),
    ]
    for idx, (a, dist, hz, rad) in enumerate(branches):
        mx = 0.65 + math.cos(a) * (dist * 0.54)
        my = 0.20 + math.sin(a) * (dist * 0.54)
        tx = 0.65 + math.cos(a) * dist
        ty = 0.20 + math.sin(a) * dist
        b_pts = [(0.62, 0.20, 5.1), (mx, my, hz - 0.75), (tx, ty, hz)]
        add_tube_along_points(bm_trunk, b_pts, [0.16, 0.10, 0.05], segs=6)
        # Multi-puff organic cherry-blossom clouds (smooth subdiv=2, irregular heights!)
        add_icosphere(bm_canopy, tx, ty, hz + 0.55, rad * 1.12, rad * 0.96, rad * 0.64, subdiv=2)
        add_icosphere(bm_canopy, tx + math.cos(a + 0.6) * 1.15, ty + math.sin(a + 0.6) * 1.15, hz + 0.15, rad * 0.78, rad * 0.74, rad * 0.52, subdiv=2)
        add_icosphere(bm_canopy, mx + math.cos(a - 0.4) * 0.7, my + math.sin(a - 0.4) * 0.7, hz + 0.85, rad * 0.88, rad * 0.82, rad * 0.58, subdiv=2)
    # High wispy crown tufts
    add_icosphere(bm_canopy, 0.75, 0.25, 8.95, 2.25, 2.05, 1.18, subdiv=2)
    add_icosphere(bm_canopy, 1.65, -0.55, 8.55, 1.65, 1.55, 0.95, subdiv=2)
    add_icosphere(bm_canopy, -0.35, 0.95, 8.45, 1.55, 1.48, 0.92, subdiv=2)

    finalize_mesh("Sakura_Trunk", bm_trunk, bark_mat, smooth=True)
    finalize_mesh("Sakura_Canopy", bm_canopy, sakura_mat, smooth=True)


# ------------------------------------------------------------------
# 5. FLYING SPINNER HOVER-CAR (Neo-Tokyo 2099 Aerial Traffic)
# ------------------------------------------------------------------
def build_flying_spinner(steel_mat, glow_mat):
    bm_body = bmesh.new()
    bm_glow = bmesh.new()

    # Sleek stealth wedge fuselage (length 6.6m along Y, width 3.0m)
    add_box(bm_body, 0.0, 0.0, 0.0,  2.15, 6.2, 0.92)
    add_box(bm_body, 0.0, 1.8, -0.1, 1.75, 2.6, 0.62, rx=0.14)
    # Recessed cockpit canopy
    add_box(bm_body, 0.0, 0.35, 0.68, 1.52, 2.9, 0.62, rx=-0.12)
    # Twin side hover-nacelle wings
    for side in (-1, 1):
        add_box(bm_body, side * 1.48, -0.35, -0.12, 0.78, 4.4, 0.72)
        add_box(bm_body, side * 1.85, -1.9,  0.32,  0.14, 1.5, 0.75, rx=-0.28)
        # Rear plasma thrusters + underside hover glow rings
        add_cylinder(bm_glow, side * 0.72, -3.22, -0.02, 0.34, 0.28, 0.28, segs=10, rx=math.pi * 0.5)
        add_cylinder(bm_glow, side * 1.48, -0.35, -0.52, 0.48, 0.48, 0.12, segs=10)
    # Forward headlight visor bar & rear full-width neon tailbar
    add_box(bm_glow, 0.0,  3.12, -0.10, 1.68, 0.14, 0.18)
    add_box(bm_glow, 0.0, -3.12,  0.22, 2.25, 0.14, 0.14)

    finalize_mesh("Spinner_Body", bm_body, steel_mat)
    finalize_mesh("Spinner_Glow", bm_glow, glow_mat)


# ------------------------------------------------------------------
# 6. CONCENTRIC FLOATING SKY-HALO RING (Ref Images 2, 3, 4, 6!)
# ------------------------------------------------------------------
def build_halo_ring(steel_mat, glow_mat):
    bm_frame = bmesh.new()
    bm_glow = bmesh.new()

    R = 54.0
    segs = 36
    for i in range(segs):
        a0 = (i / segs) * math.tau
        a1 = ((i + 1) / segs) * math.tau
        am = 0.5 * (a0 + a1)
        chord = 2.0 * R * math.sin(math.pi / segs) * 1.03
        # Structural steel ring beam
        add_box(bm_frame, math.cos(am) * R, math.sin(am) * R, 0.0, 5.2, chord, 3.6, rz=am)
        # Glowing outer & inner plasma strips
        add_box(bm_glow, math.cos(am) * (R + 2.75), math.sin(am) * (R + 2.75), 0.0, 0.65, chord, 1.45, rz=am)
        add_box(bm_glow, math.cos(am) * (R - 2.75), math.sin(am) * (R - 2.75), 0.0, 0.65, chord, 1.25, rz=am)
        if i % 6 == 0:
            # Radial stabilizer fin
            add_box(bm_frame, math.cos(am) * (R + 5.8), math.sin(am) * (R + 5.8), 0.0, 7.5, 2.2, 6.2, rz=am)

    finalize_mesh("Halo_Ring_Frame", bm_frame, steel_mat)
    finalize_mesh("Halo_Ring_Glow", bm_glow, glow_mat)


# ------------------------------------------------------------------
# 7. INDUSTRIAL SMOKESTACK MEGA-REFINERY (Ref Image 2 Horizon!)
# ------------------------------------------------------------------
def build_refinery_stack(steel_mat, glow_mat):
    bm_body = bmesh.new()
    bm_glow = bmesh.new()

    # Heavy furnace block base + storage spheres + piping
    add_box(bm_body, 0.0, 0.0, 18.0, 34.0, 26.0, 36.0)
    add_box(bm_body, -14.0, 12.0, 12.0, 16.0, 14.0, 24.0)
    add_cylinder(bm_body, 18.0, -10.0, 14.0, 9.5, 9.5, 28.0, segs=14)
    # 3 Towering tapered smokestacks (heights 110m, 138m, 96m)
    stacks = [(-9.5, -4.0, 118.0, 4.6, 2.8), (5.5, 3.0, 142.0, 5.2, 3.1), (16.0, 9.0, 98.0, 3.8, 2.3)]
    for sx, sy, sh, r0, r1 in stacks:
        add_cylinder(bm_body, sx, sy, sh * 0.5, r0, r1, sh, segs=12)
        # Structural catwalk collars + glowing aviation / furnace glow bands
        for frac in (0.48, 0.78, 0.94):
            cz = sh * frac
            cr = r0 + (r1 - r0) * frac + 1.15
            add_cylinder(bm_body, sx, sy, cz, cr, cr, 1.4, segs=12)
            add_cylinder(bm_glow, sx, sy, cz + 0.85, cr + 0.25, cr + 0.25, 0.65, segs=12)
    # Warm furnace glow slit vents on main refinery hull
    for fz in (9.0, 18.0, 27.0):
        add_box(bm_glow, 0.0, -13.2, fz, 26.0, 0.45, 2.2)
        add_box(bm_glow, 0.0,  13.2, fz, 26.0, 0.45, 2.2)
        add_box(bm_glow, -17.2, 0.0, fz, 0.45, 18.0, 2.2)
        add_box(bm_glow,  17.2, 0.0, fz, 0.45, 18.0, 2.2)

    finalize_mesh("Refinery_Stack", bm_body, steel_mat)
    finalize_mesh("Refinery_Glow", bm_glow, glow_mat)


# ------------------------------------------------------------------
# 8. TOKYO LOOP CYBER-BUS (Ref Image 5 Street Transit!)
# ------------------------------------------------------------------
def build_cyber_bus(steel_mat, glass_mat, glow_mat):
    bm_body = bmesh.new()
    bm_glass = bmesh.new()
    bm_glow = bmesh.new()

    # Sleek modern 13m transit coach (width 2.65m, height 3.35m, wheels clear ground)
    add_box(bm_body, 0.0, 0.0, 1.85, 2.62, 12.8, 2.85)
    add_box(bm_body, 0.0, 0.0, 3.35, 2.25, 11.4, 0.35)
    # Wheels (4 recessed wheel arches)
    for wy in (-4.1, 4.1):
        for wx in (-1.22, 1.22):
            add_cylinder(bm_body, wx, wy, 0.55, 0.54, 0.54, 0.34, segs=12, ry=math.pi * 0.5)
    # Panoramic dark glass bands
    add_box(bm_glass, 0.0, 0.35, 2.28, 2.68, 11.2, 1.32)
    add_box(bm_glass, 0.0, 6.42, 2.18, 2.38, 0.14, 1.55)
    # Glowing Tokyo Loop cyan/magenta LED strips along flanks & ends
    for sx in (-1.34, 1.34):
        add_box(bm_glow, sx, 0.0, 1.22, 0.06, 11.8, 0.18)
        add_box(bm_glow, sx, 0.0, 3.06, 0.06, 11.2, 0.14)
    add_box(bm_glow, 0.0,  6.44, 0.92, 2.35, 0.08, 0.22)
    add_box(bm_glow, 0.0, -6.44, 1.05, 2.35, 0.08, 0.26)

    finalize_mesh("CyberBus_Body", bm_body, steel_mat)
    finalize_mesh("CyberBus_Glass", bm_glass, glass_mat)
    finalize_mesh("CyberBus_Glow", bm_glow, glow_mat)


def main():
    clear_scene()
    steel_mat  = make_mat("NT_Steel",  (0.11, 0.14, 0.20, 1.0), metallic=0.84, roughness=0.28)
    glass_mat  = make_mat("NT_Glass",  (0.08, 0.24, 0.42, 1.0), metallic=0.90, roughness=0.08)
    bark_mat   = make_mat("NT_Bark",   (0.09, 0.06, 0.09, 1.0), metallic=0.10, roughness=0.82)
    glow_cyan  = make_mat("NT_Cyan",   (0.10, 0.92, 1.00, 1.0), metallic=0.1,  roughness=0.2, emission=(0.1, 0.92, 1.0, 1.0), em_strength=2.4)
    glow_pink  = make_mat("NT_Sakura", (1.00, 0.42, 0.82, 1.0), metallic=0.05, roughness=0.35, emission=(1.0, 0.35, 0.78, 1.0), em_strength=1.8)
    glow_amber = make_mat("NT_Amber",  (1.00, 0.55, 0.18, 1.0), metallic=0.1,  roughness=0.25, emission=(1.0, 0.48, 0.12, 1.0), em_strength=2.2)

    build_holo_dragon(glow_cyan)
    build_holo_koi(glow_pink)
    build_sakura_biodome(steel_mat, glass_mat, glow_pink, bark_mat, glow_pink)
    build_street_sakura(bark_mat, glow_pink)
    build_flying_spinner(steel_mat, glow_pink)
    build_halo_ring(steel_mat, glow_pink)
    build_refinery_stack(steel_mat, glow_amber)
    build_cyber_bus(steel_mat, glass_mat, glow_cyan)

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
