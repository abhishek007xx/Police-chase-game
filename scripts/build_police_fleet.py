"""
High-Detail Blender 5.3.1 Police Fleet & Tactical Gunship Sculptor for NO ESCAPE: HEAT ∞
Generates public/models/police_fleet.glb with 6 distinctly tiered police vehicles +
twin-turbine armored police gunship chopper + 5-spoke concave alloy wheel:

  Tier 1 (Low-Level):   SEDAN       — Classic Black/White Beat Patrol Cruiser
  Tier 2 (Agile Scout): BIKE        — Aerodynamic Cyber Superbike + Articulated Rider
  Tier 2/3 (Heavy):     SUV         — Armored Tactical SWAT Enforcer SUV (flares, rack, spare, floodlights)
  Tier 3 (Smart):       INTERCEPTOR — Widebody Fastback Sports Interceptor (hood vents, splitter, GT wing)
  Tier 4 (Juggernaut):  TRUCK       — 6x6 Armored SWAT Rhino Rig (V-plow, smokestacks, roof turret, armor louvers)
  Tier 5 (Elite):       SUPER       — Futuristic Cyber-Apex Hypercar (floating buttresses, shark fins, aero wing)
  Air Support:          HELI        — Twin-Turbine Stealth Police Gunship + 4-Blade Main & Shrouded Tail Rotors

Each vehicle exports 3 clean aligned meshes:
  - <TYPE>_Body  (UV-mapped to police_livery.jpg row for crisp tier livery & panel seams!)
  - <TYPE>_Cabin (tapered tumblehome smoked glass + A/B/C pillars / cockpit visor)
  - <TYPE>_Trim  (matte black/gunmetal wheel arches, recessed grilles, mirrors, bumpers, bullbars, wings, exhausts!)
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector, Matrix

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "police_fleet.glb")
)
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)


def tb(x: float, y: float, z: float) -> Vector:
    """Three.js (x, y, z) -> Blender (x, -z, y) for exact 1:1 export_yup=True parity."""
    return Vector((x, -z, y))


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name: str, rgba=(0.8, 0.85, 0.9, 1.0), metallic=0.5, roughness=0.25):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
    return mat


def add_loft(bm: bmesh.types.BMesh, stations):
    rings = []
    for st in stations:
        rings.append([bm.verts.new(tb(x, y, z)) for (x, y, z) in st])
    n = len(rings[0])
    for r in range(len(rings) - 1):
        r0, r1 = rings[r], rings[r + 1]
        for i in range(n):
            j = (i + 1) % n
            try:
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
            except ValueError:
                pass
    try:
        bm.faces.new(list(reversed(rings[0])))
    except ValueError:
        pass
    try:
        bm.faces.new(rings[-1])
    except ValueError:
        pass


def car_section(z: float, y_bot: float, y_sill: float, y_mid: float, y_belt: float, y_top: float,
                w_bot: float, w_hip: float, w_belt: float, w_top: float, crown: float = 0.04):
    """11-point sculpted automotive body cross-section with real shoulder crease & hood/trunk crown."""
    return [
        (-w_bot,  y_bot,  z),
        (-w_hip,  y_sill, z),
        (-w_hip,  y_mid,  z),
        (-w_belt, y_belt, z),
        (-w_top,  y_top,  z),
        ( 0.0,    y_top + crown, z),
        ( w_top,  y_top,  z),
        ( w_belt, y_belt, z),
        ( w_hip,  y_mid,  z),
        ( w_hip,  y_sill, z),
        ( w_bot,  y_bot,  z),
    ]


def add_box(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float, w: float, h: float, d: float,
            rx: float = 0.0, ry: float = 0.0, rz: float = 0.0):
    m_rot = Matrix.Rotation(ry, 4, 'Z') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Y')
    m_tr = Matrix.Translation(tb(cx, cy, cz))
    m_sc = Matrix.Diagonal((w, d, h, 1.0))
    bmesh.ops.create_cube(bm, size=1.0, matrix=m_tr @ m_rot @ m_sc)


def add_cyl(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float, r: float, length: float,
            axis: str = 'Z', segs: int = 12):
    """Cylinder centered at (cx, cy, cz) aligned along Three.js 'X', 'Y', or 'Z'."""
    if axis == 'Y':
        rot = Matrix.Identity(4)
    elif axis == 'Z':
        rot = Matrix.Rotation(math.pi * 0.5, 4, 'X')
    else:  # 'X'
        rot = Matrix.Rotation(math.pi * 0.5, 4, 'Y')
    mat = Matrix.Translation(tb(cx, cy, cz)) @ rot
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r, radius2=r, depth=length, matrix=mat)


def add_fender_arch(bm: bmesh.types.BMesh, x_side: float, y_center: float, z_center: float,
                    rad: float, thick: float, width: float):
    """Sculpted half-moon wheel-arch flare housing framing each wheel opening."""
    segs = 8
    r_in = rad * 0.94
    r_out = rad + thick
    for i in range(segs):
        a0 = (i / segs) * math.pi
        a1 = ((i + 1) / segs) * math.pi
        x0 = x_side - width * 0.5
        x1 = x_side + width * 0.5
        p = [
            tb(x0, y_center + math.sin(a0) * r_in,  z_center + math.cos(a0) * r_in),
            tb(x0, y_center + math.sin(a1) * r_in,  z_center + math.cos(a1) * r_in),
            tb(x0, y_center + math.sin(a1) * r_out, z_center + math.cos(a1) * r_out),
            tb(x0, y_center + math.sin(a0) * r_out, z_center + math.cos(a0) * r_out),
            tb(x1, y_center + math.sin(a0) * r_in,  z_center + math.cos(a0) * r_in),
            tb(x1, y_center + math.sin(a1) * r_in,  z_center + math.cos(a1) * r_in),
            tb(x1, y_center + math.sin(a1) * r_out, z_center + math.cos(a1) * r_out),
            tb(x1, y_center + math.sin(a0) * r_out, z_center + math.cos(a0) * r_out),
        ]
        v = [bm.verts.new(pt) for pt in p]
        for f in [
            (v[0], v[1], v[2], v[3]), (v[7], v[6], v[5], v[4]),
            (v[3], v[2], v[6], v[7]), (v[4], v[5], v[1], v[0]),
            (v[0], v[3], v[7], v[4]), (v[1], v[5], v[6], v[2]),
        ]:
            try:
                bm.faces.new(f)
            except ValueError:
                pass


def add_mirrors(bm: bmesh.types.BMesh, half_w: float, y: float, z: float):
    for s in (-1.0, 1.0):
        add_box(bm, s * (half_w + 0.08), y, z, 0.22, 0.12, 0.14)
        add_box(bm, s * (half_w - 0.02), y - 0.04, z + 0.02, 0.10, 0.06, 0.08)


def project_livery_uvs(bm: bmesh.types.BMesh, row_idx: int, z_min: float, z_max: float, y_min: float, y_max: float):
    """
    Projects clean side/top UVs into row `row_idx` (0..5) of our 1024x1024 police_livery.jpg!
    Image row 0 is at the TOP of the JPEG (Blender UV v in [1 - 170/1024 .. 1.0]).
    """
    uv_layer = bm.loops.layers.uv.verify()
    v_top = 1.0 - (row_idx * 170.0 + 4.0) / 1024.0
    v_bot = 1.0 - ((row_idx + 1) * 170.0 - 4.0) / 1024.0
    z_span = max(0.1, z_max - z_min)
    y_span = max(0.1, y_max - y_min)

    for f in bm.faces:
        # Three.js coords from Blender vert: tx = co.x, ty = co.z, tz = -co.y
        n_up = abs(f.normal.z)
        flip_u = f.normal.x > 0.1  # +X side faces right: mirror U so door text reads left-to-right on BOTH sides!
        for loop in f.loops:
            co = loop.vert.co
            tz = -co.y
            ty = co.z
            u = max(0.01, min(0.99, (tz - z_min) / z_span))
            if flip_u:
                u = 1.0 - u
            if n_up > 0.65:
                # Top hood / roof gets clean solid upper band (avoids side lettering wrapping on hood)
                v = v_top - (v_top - v_bot) * 0.14
            else:
                frac_y = max(0.0, min(1.0, (ty - y_min) / y_span))
                v = v_bot + (v_top - v_bot) * frac_y
            loop[uv_layer].uv = (u, v)


def finalize_mesh(name: str, bm: bmesh.types.BMesh, mat, smooth_angle_deg: float = 34.0,
                  livery_row: int = -1, z_bounds=(-2.5, 2.5), y_bounds=(0.2, 1.5)):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if livery_row >= 0:
        project_livery_uvs(bm, livery_row, z_bounds[0], z_bounds[1], y_bounds[0], y_bounds[1])
    else:
        uv_layer = bm.loops.layers.uv.verify()
        for f in bm.faces:
            for loop in f.loops:
                loop[uv_layer].uv = (0.5, 0.5)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.scene.collection.objects.link(obj)
    mod = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
    mod.split_angle = math.radians(smooth_angle_deg)
    mod.use_edge_angle = True
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.modifier_apply(modifier="EdgeSplit")
    obj.select_set(False)
    return obj


# =========================================================================
# 1. SEDAN — TIER 1 LOW-LEVEL BEAT PATROL CRUISER (Classic Panda Charger/Crown Vic)
# =========================================================================
def build_sedan(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    stations = [
        car_section(-2.48, 0.36, 0.50, 0.74, 0.90, 0.96, 0.96, 1.08, 1.06, 0.94, 0.03),
        car_section(-2.15, 0.33, 0.48, 0.76, 0.95, 1.02, 1.04, 1.15, 1.13, 1.02, 0.04),
        car_section(-1.55, 0.32, 0.46, 0.78, 0.98, 1.04, 1.06, 1.18, 1.15, 1.04, 0.04),
        car_section( 0.00, 0.32, 0.46, 0.74, 0.94, 1.00, 1.04, 1.13, 1.11, 1.00, 0.03),
        car_section( 1.45, 0.32, 0.46, 0.76, 0.93, 0.99, 1.05, 1.17, 1.14, 1.02, 0.04),
        car_section( 2.18, 0.34, 0.48, 0.68, 0.80, 0.86, 0.98, 1.10, 1.06, 0.92, 0.04),
        car_section( 2.48, 0.38, 0.50, 0.62, 0.70, 0.74, 0.88, 0.98, 0.94, 0.80, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("SEDAN_Body", bm, mat_body, 32.0, livery_row=0, z_bounds=(-2.48, 2.48), y_bounds=(0.30, 1.10))

    bmc = bmesh.new()
    cab_st = [
        car_section(-1.72, 0.96, 1.00, 1.04, 1.06, 1.08, 0.96, 0.96, 0.94, 0.86, 0.02),
        car_section(-0.92, 0.96, 1.12, 1.32, 1.46, 1.52, 0.98, 0.94, 0.86, 0.72, 0.04),
        car_section( 0.64, 0.94, 1.12, 1.32, 1.46, 1.52, 0.98, 0.94, 0.86, 0.72, 0.04),
        car_section( 1.26, 0.92, 0.96, 0.98, 1.00, 1.02, 0.96, 0.96, 0.94, 0.86, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("SEDAN_Cabin", bmc, mat_cab, 30.0)

    bmt = bmesh.new()
    # Heavy front steel pushbar + uprights + recessed black grille + mirrors + fender arches + twin exhausts + trunk lip + whip antenna
    add_box(bmt, 0, 0.58, 2.58, 1.58, 0.34, 0.22)
    for sx in (-0.54, 0.54):
        add_box(bmt, sx, 0.68, 2.60, 0.11, 0.58, 0.20)
        add_fender_arch(bmt, sx * 2.12, 0.42,  1.62, 0.48, 0.11, 0.16)
        add_fender_arch(bmt, sx * 2.12, 0.42, -1.62, 0.48, 0.11, 0.16)
        add_cyl(bmt, sx * 1.15, 0.36, -2.52, 0.065, 0.24, 'Z', 10)
    add_box(bmt, 0, 0.60, 2.47, 1.36, 0.26, 0.08)    # front mesh grille recess
    add_box(bmt, 0, 0.38, -2.47, 1.72, 0.22, 0.12)   # rear bumper valence
    add_box(bmt, 0, 1.03, -2.26, 1.88, 0.07, 0.22)   # decklid lip spoiler
    add_box(bmt, 0, 1.61, -0.10, 0.22, 0.12, 0.36)   # lightbar center mount
    add_cyl(bmt, -0.74, 1.62, -2.18, 0.018, 1.20, 'Y', 6)  # radio whip antenna
    add_mirrors(bmt, 1.06, 1.04, 0.82)
    finalize_mesh("SEDAN_Trim", bmt, mat_trim, 28.0)


# =========================================================================
# 2. INTERCEPTOR — TIER 3 SMART HIGH-SPEED SPORTS INTERCEPTOR (Widebody GT)
# =========================================================================
def build_interceptor(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    stations = [
        car_section(-2.56, 0.30, 0.46, 0.74, 0.90, 0.96, 0.98, 1.12, 1.08, 0.94, 0.03),
        car_section(-1.80, 0.26, 0.44, 0.78, 0.98, 1.04, 1.08, 1.24, 1.18, 1.04, 0.04),  # widebody rear flares
        car_section(-0.80, 0.26, 0.42, 0.72, 0.92, 0.97, 1.04, 1.15, 1.12, 0.98, 0.03),
        car_section( 0.40, 0.26, 0.42, 0.70, 0.88, 0.93, 1.04, 1.14, 1.10, 0.96, 0.03),
        car_section( 1.55, 0.26, 0.44, 0.72, 0.88, 0.94, 1.08, 1.22, 1.16, 1.00, 0.04),  # wide front arches
        car_section( 2.26, 0.28, 0.42, 0.60, 0.70, 0.76, 1.00, 1.12, 1.06, 0.88, 0.03),
        car_section( 2.58, 0.30, 0.38, 0.50, 0.56, 0.60, 0.90, 1.00, 0.94, 0.78, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("INTERCEPTOR_Body", bm, mat_body, 36.0, livery_row=1, z_bounds=(-2.56, 2.58), y_bounds=(0.24, 1.06))

    bmc = bmesh.new()
    cab_st = [
        car_section(-2.00, 0.94, 0.98, 1.01, 1.03, 1.05, 0.92, 0.92, 0.88, 0.78, 0.02),
        car_section(-0.96, 0.90, 1.06, 1.22, 1.33, 1.38, 0.96, 0.92, 0.84, 0.68, 0.04),
        car_section( 0.54, 0.86, 1.04, 1.22, 1.33, 1.38, 0.96, 0.92, 0.84, 0.68, 0.04),
        car_section( 1.22, 0.84, 0.88, 0.90, 0.92, 0.94, 0.92, 0.92, 0.88, 0.80, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("INTERCEPTOR_Cabin", bmc, mat_cab, 34.0)

    bmt = bmesh.new()
    # Carbon front splitter + canards + recessed intake + hood louver vents + side skirts + rear GT wing + quad exhausts + diffuser!
    add_box(bmt, 0, 0.28, 2.62, 2.18, 0.08, 0.36)    # front aero splitter
    add_box(bmt, 0, 0.44, 2.56, 1.56, 0.24, 0.10)    # aggressive mesh grille
    add_box(bmt, 0, 0.86, 1.65, 0.82, 0.06, 0.58)    # hood heat extractor vent
    add_box(bmt, 0, 1.38, -2.30, 2.24, 0.07, 0.42)   # GT aero wing blade
    add_box(bmt, 0, 0.34, -2.54, 1.84, 0.24, 0.18)   # rear aero diffuser
    add_box(bmt, 0, 1.46, -0.18, 0.26, 0.10, 0.34)   # stealth lightbar base
    for sx in (-1.0, 1.0):
        add_box(bmt, sx * 1.12, 1.36, -2.30, 0.06, 0.26, 0.46)  # wing endplates
        add_box(bmt, sx * 0.68, 1.16, -2.28, 0.07, 0.42, 0.20)  # twin swan-neck wing struts
        add_box(bmt, sx * 1.16, 0.27, 0.0, 0.14, 0.09, 2.85)    # carbon side skirts
        add_fender_arch(bmt, sx * 1.18, 0.42,  1.68, 0.48, 0.12, 0.18)
        add_fender_arch(bmt, sx * 1.18, 0.42, -1.68, 0.48, 0.12, 0.18)
        add_cyl(bmt, sx * 0.62, 0.32, -2.60, 0.06, 0.26, 'Z', 10)
        add_cyl(bmt, sx * 0.80, 0.32, -2.60, 0.06, 0.26, 'Z', 10)
    add_mirrors(bmt, 1.04, 0.96, 0.76)
    finalize_mesh("INTERCEPTOR_Trim", bmt, mat_trim, 28.0)


# =========================================================================
# 3. SUV — TIER 2/3 HEAVY ARMORED TACTICAL SWAT ENFORCER SUV
# =========================================================================
def build_suv(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    stations = [
        car_section(-2.76, 0.50, 0.72, 1.04, 1.24, 1.32, 1.18, 1.34, 1.32, 1.22, 0.03),
        car_section(-1.82, 0.46, 0.70, 1.06, 1.28, 1.36, 1.26, 1.44, 1.38, 1.28, 0.04),  # heavy rear armor flares
        car_section( 0.00, 0.46, 0.68, 1.02, 1.24, 1.32, 1.22, 1.35, 1.33, 1.24, 0.03),
        car_section( 1.72, 0.46, 0.70, 1.04, 1.26, 1.34, 1.26, 1.44, 1.38, 1.26, 0.04),  # heavy front armor flares
        car_section( 2.48, 0.50, 0.72, 1.02, 1.18, 1.24, 1.20, 1.34, 1.30, 1.16, 0.04),
        car_section( 2.78, 0.54, 0.72, 0.94, 1.06, 1.10, 1.10, 1.22, 1.18, 1.04, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("SUV_Body", bm, mat_body, 28.0, livery_row=2, z_bounds=(-2.76, 2.78), y_bounds=(0.46, 1.36))

    bmc = bmesh.new()
    cab_st = [
        car_section(-2.54, 1.26, 1.44, 1.74, 1.98, 2.08, 1.22, 1.20, 1.15, 1.02, 0.04),
        car_section(-0.90, 1.26, 1.46, 1.76, 2.00, 2.10, 1.24, 1.22, 1.16, 1.04, 0.04),
        car_section( 0.94, 1.24, 1.44, 1.74, 1.98, 2.08, 1.24, 1.20, 1.15, 1.02, 0.04),
        car_section( 1.56, 1.20, 1.26, 1.30, 1.32, 1.34, 1.20, 1.18, 1.14, 1.06, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("SUV_Cabin", bmc, mat_cab, 26.0)

    bmt = bmesh.new()
    # Wraparound SWAT steel bullbar + recessed tactical grille + roof cargo rack + 4 roof floodlight pods + rear spare wheel + side steps!
    add_box(bmt, 0, 0.86, 2.90, 2.42, 0.44, 0.28)    # heavy wraparound bumper bar
    add_box(bmt, 0, 0.96, 2.78, 1.72, 0.38, 0.10)    # tactical slatted grille
    for sx in (-1.0, 1.0):
        add_box(bmt, sx * 0.78, 0.98, 2.92, 0.14, 0.80, 0.24)    # bullbar uprights
        add_box(bmt, sx * 0.96, 2.20, -0.78, 0.12, 0.16, 2.75)   # roof rack side rails
        add_box(bmt, sx * 1.36, 0.50, 0.0, 0.22, 0.12, 2.90)     # heavy steel running boards
        add_fender_arch(bmt, sx * 1.38, 0.56,  1.84, 0.62, 0.14, 0.22)
        add_fender_arch(bmt, sx * 1.38, 0.56, -1.84, 0.62, 0.14, 0.22)
        add_cyl(bmt, sx * 0.88, 0.52, -2.84, 0.08, 0.28, 'Z', 10)
    # Roof rack crossbars + 4 tactical floodlight housings
    for rz in (-2.00, -1.15, -0.30, 0.55):
        add_box(bmt, 0, 2.19, rz, 1.94, 0.09, 0.14)
    for fx in (-0.66, -0.22, 0.22, 0.66):
        add_cyl(bmt, fx, 2.22, 0.66, 0.11, 0.16, 'Z', 10)
    # Rear external spare wheel + armored tow bumper
    add_cyl(bmt, 0, 1.24, -2.92, 0.52, 0.30, 'Z', 14)
    add_box(bmt, 0, 0.56, -2.82, 2.48, 0.26, 0.24)
    add_mirrors(bmt, 1.26, 1.44, 0.98)
    finalize_mesh("SUV_Trim", bmt, mat_trim, 26.0)


# =========================================================================
# 4. SUPER — TIER 5 ELITE ADVANCED CYBER-APEX HYPER-INTERCEPTOR
# =========================================================================
def build_super(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    stations = [
        car_section(-2.50, 0.22, 0.42, 0.68, 0.84, 0.88, 1.06, 1.22, 1.18, 1.00, 0.02),
        car_section(-1.45, 0.20, 0.40, 0.72, 0.90, 0.96, 1.16, 1.32, 1.26, 1.04, 0.03),  # dramatic mid-engine haunches
        car_section(-0.20, 0.20, 0.38, 0.60, 0.76, 0.82, 1.04, 1.14, 1.10, 0.94, 0.02),  # extreme aero waist
        car_section( 1.32, 0.20, 0.40, 0.62, 0.76, 0.82, 1.12, 1.28, 1.20, 0.98, 0.03),  # front aero fenders
        car_section( 2.16, 0.22, 0.34, 0.46, 0.54, 0.58, 1.02, 1.14, 1.06, 0.86, 0.02),
        car_section( 2.54, 0.24, 0.30, 0.38, 0.42, 0.44, 0.90, 0.98, 0.92, 0.74, 0.01),  # razor wedge nose
    ]
    add_loft(bm, stations)
    finalize_mesh("SUPER_Body", bm, mat_body, 40.0, livery_row=3, z_bounds=(-2.50, 2.54), y_bounds=(0.20, 0.98))

    bmc = bmesh.new()
    cab_st = [
        car_section(-1.78, 0.86, 0.90, 0.92, 0.94, 0.95, 0.80, 0.78, 0.72, 0.58, 0.02),
        car_section(-0.76, 0.80, 0.94, 1.06, 1.15, 1.20, 0.90, 0.84, 0.74, 0.56, 0.04),
        car_section( 0.46, 0.72, 0.92, 1.05, 1.14, 1.19, 0.90, 0.82, 0.72, 0.54, 0.04),
        car_section( 1.26, 0.66, 0.70, 0.72, 0.74, 0.75, 0.84, 0.80, 0.74, 0.64, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("SUPER_Cabin", bmc, mat_cab, 38.0)

    bmt = bmesh.new()
    # Extreme LMP/Cyberpunk aero kit: front razor splitter, floating flying buttresses, central dorsal shark fin, active double-plane wing, triple center exhaust!
    add_box(bmt, 0, 0.22, 2.58, 2.26, 0.07, 0.42)    # wide carbon front splitter
    add_box(bmt, 0, 1.18, -2.26, 2.38, 0.07, 0.46)   # active hypercar rear wing
    add_box(bmt, 0, 0.98, -1.55, 0.08, 0.34, 1.35)   # central LMP dorsal shark fin!
    add_box(bmt, 0, 0.28, -2.52, 2.08, 0.26, 0.24)   # deep multi-strake diffuser
    for ex in (-0.22, 0.0, 0.22):
        add_cyl(bmt, ex, 0.46, -2.58, 0.068, 0.24, 'Z', 10)  # triple center titanium exhaust!
    for sx in (-1.0, 1.0):
        add_box(bmt, sx * 0.96, 0.92, -1.45, 0.12, 0.26, 1.55)  # floating aero flying buttresses!
        add_box(bmt, sx * 1.18, 1.14, -2.26, 0.06, 0.36, 0.54)  # dramatic rear wing endplates
        add_box(bmt, sx * 0.64, 1.00, -2.22, 0.07, 0.38, 0.24)  # wing pylons
        add_box(bmt, sx * 1.18, 0.23, 0.0, 0.16, 0.08, 2.95)    # side aero blades
        add_fender_arch(bmt, sx * 1.24, 0.42,  1.66, 0.48, 0.12, 0.18)
        add_fender_arch(bmt, sx * 1.24, 0.42, -1.66, 0.48, 0.12, 0.18)
    add_mirrors(bmt, 1.02, 0.86, 0.72)
    finalize_mesh("SUPER_Trim", bmt, mat_trim, 30.0)


# =========================================================================
# 5. TRUCK — TIER 4 JUGGERNAUT 6x6 ARMORED SWAT RHINO RIG
# =========================================================================
def build_truck(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    stations = [
        car_section(-3.96, 0.62, 0.96, 1.70, 2.38, 2.82, 1.46, 1.62, 1.58, 1.38, 0.04),
        car_section(-1.80, 0.58, 0.94, 1.74, 2.42, 2.86, 1.52, 1.68, 1.64, 1.42, 0.04),
        car_section( 0.42, 0.58, 0.94, 1.74, 2.42, 2.86, 1.52, 1.68, 1.64, 1.42, 0.04),
        car_section( 1.74, 0.58, 0.94, 1.70, 2.36, 2.82, 1.50, 1.66, 1.60, 1.38, 0.04),
        car_section( 2.52, 0.60, 0.92, 1.44, 1.74, 1.84, 1.48, 1.62, 1.56, 1.36, 0.04),  # stepped armored hood
        car_section( 3.68, 0.64, 0.92, 1.36, 1.56, 1.64, 1.42, 1.56, 1.50, 1.28, 0.03),
        car_section( 3.98, 0.74, 0.96, 1.26, 1.42, 1.48, 1.32, 1.44, 1.38, 1.18, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("TRUCK_Body", bm, mat_body, 22.0, livery_row=4, z_bounds=(-3.96, 3.98), y_bounds=(0.56, 2.86))

    bmc = bmesh.new()
    cab_st = [
        car_section(0.45, 1.84, 2.05, 2.36, 2.66, 2.76, 1.46, 1.46, 1.42, 1.30, 0.02),
        car_section(1.68, 1.84, 2.05, 2.36, 2.66, 2.76, 1.46, 1.46, 1.42, 1.30, 0.02),
        car_section(2.30, 1.80, 1.86, 1.92, 1.96, 1.98, 1.42, 1.40, 1.36, 1.24, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("TRUCK_Cabin", bmc, mat_cab, 20.0)

    bmt = bmesh.new()
    # Massive angled V-wedge armored ram plow + steel radiator armor + twin vertical smokestacks + roof turret cupola + side ballistic skirts + 6 heavy wheel arches!
    add_box(bmt, 0, 1.06, 4.24, 3.36, 0.92, 0.62)    # colossal battering ram plow
    add_box(bmt, 0, 1.62, 4.10, 2.60, 0.46, 0.24)    # upper grille brush guard
    add_box(bmt, 0, 3.12, -1.10, 1.36, 0.56, 1.50)   # armored rooftop cupola turret
    add_cyl(bmt, 0, 3.22, -0.10, 0.14, 1.35, 'Z', 10)  # twin-sensor turret barrel
    add_box(bmt, 0, 0.72, -4.10, 3.04, 0.34, 0.42)   # rear SWAT boarding step
    for sx in (-1.0, 1.0):
        add_cyl(bmt, sx * 1.56, 2.28, 0.15, 0.12, 2.35, 'Y', 10)  # vertical heavy diesel smokestacks!
        add_box(bmt, sx * 1.66, 0.92, 0.0, 0.24, 0.56, 7.10)      # ballistic side armor skirts
        add_box(bmt, sx * 1.48, 2.94, -1.60, 0.14, 0.22, 4.10)    # rooftop grab rails
        for wz in (2.75, -1.25, -2.85):
            add_fender_arch(bmt, sx * 1.62, 0.66, wz, 0.74, 0.16, 0.28)
    add_mirrors(bmt, 1.56, 2.10, 1.72)
    finalize_mesh("TRUCK_Trim", bmt, mat_trim, 22.0)


# =========================================================================
# 6. BIKE — TIER 2 AGILE CYBER PATROL SUPERBIKE + ARTICULATED RIDER
# =========================================================================
def build_bike(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    stations = [
        car_section(-1.12, 0.56, 0.68, 0.80, 0.92, 0.96, 0.10, 0.22, 0.20, 0.12, 0.02),  # sharp tail cowl
        car_section(-0.42, 0.42, 0.56, 0.68, 0.78, 0.82, 0.16, 0.28, 0.24, 0.16, 0.02),  # sculpted seat dip
        car_section( 0.24, 0.38, 0.58, 0.78, 0.98, 1.06, 0.20, 0.36, 0.32, 0.22, 0.04),  # muscular tank
        car_section( 0.74, 0.40, 0.60, 0.82, 1.04, 1.10, 0.22, 0.38, 0.34, 0.22, 0.04),  # wide aero nose fairing
        car_section( 1.18, 0.56, 0.66, 0.76, 0.86, 0.90, 0.12, 0.24, 0.20, 0.12, 0.02),  # razor nose cone
    ]
    add_loft(bm, stations)
    finalize_mesh("BIKE_Body", bm, mat_body, 38.0, livery_row=5, z_bounds=(-1.12, 1.18), y_bounds=(0.38, 1.12))

    # Smoked racing windscreen + glossy rider helmet + armored rider silhouette
    bmc = bmesh.new()
    win_st = [
        car_section(0.42, 1.04, 1.10, 1.16, 1.22, 1.26, 0.18, 0.22, 0.20, 0.14, 0.02),
        car_section(0.96, 0.88, 0.92, 0.96, 0.98, 1.00, 0.16, 0.18, 0.16, 0.10, 0.02),
    ]
    add_loft(bmc, win_st)
    # Crouched armored police officer torso + shoulders + thighs + arms + helmet!
    add_box(bmc, 0.0, 1.22, -0.22, 0.46, 0.32, 0.56, rx=0.38)
    bmesh.ops.create_icosphere(bmc, subdivisions=2, radius=0.19, matrix=Matrix.Translation(tb(0.0, 1.50, 0.08)))
    for sx in (-1.0, 1.0):
        add_box(bmc, sx * 0.28, 1.16, 0.20, 0.13, 0.13, 0.48, rx=-0.35)   # arms reaching bars
        add_box(bmc, sx * 0.24, 0.80, -0.34, 0.15, 0.42, 0.22, rx=0.45)   # legs tucked to fairing
    finalize_mesh("BIKE_Cabin", bmc, mat_cab, 34.0)

    bmt = bmesh.new()
    # Twin inverted forks + clip-on handlebars + police saddlebags + rear strobe mast + upswept dual exhausts + front aero winglets!
    add_box(bmt, 0, 1.08, 0.50, 0.82, 0.06, 0.07)
    add_box(bmt, 0, 1.16, -0.92, 0.08, 0.48, 0.08)   # rear strobe pole
    for sx in (-1.0, 1.0):
        add_cyl(bmt, sx * 0.14, 0.66, 0.74, 0.042, 0.70, 'Y', 8)
        add_box(bmt, sx * 0.36, 0.70, -0.58, 0.18, 0.32, 0.58)        # police saddlebag panniers
        add_box(bmt, sx * 0.38, 0.82, 0.78, 0.22, 0.04, 0.24)         # H2-style fairing winglets!
        add_cyl(bmt, sx * 0.26, 0.46, -0.64, 0.055, 0.88, 'Z', 8)     # dual upswept exhaust cans
    finalize_mesh("BIKE_Trim", bmt, mat_trim, 30.0)


# =========================================================================
# 7. HELI — TACTICAL TWIN-TURBINE STEALTH POLICE GUNSHIP + 4-BLADE ROTORS
# =========================================================================
def build_heli(mat_body, mat_cab, mat_trim):
    bm = bmesh.new()
    fuse_st = [
        car_section(-6.80,  0.04, 0.14, 0.24, 0.34, 0.40, 0.10, 0.16, 0.14, 0.08, 0.02),
        car_section(-3.00, -0.22, -0.02, 0.22, 0.46, 0.56, 0.32, 0.46, 0.42, 0.30, 0.03),
        car_section(-1.60, -0.84, -0.44, 0.16, 0.78, 1.02, 0.96, 1.38, 1.30, 0.96, 0.06),
        car_section( 0.85, -0.88, -0.46, 0.20, 0.82, 1.04, 1.04, 1.44, 1.34, 0.98, 0.06),
        car_section( 2.45, -0.78, -0.44, 0.08, 0.54, 0.66, 0.90, 1.18, 1.08, 0.76, 0.04),
        car_section( 3.75, -0.56, -0.42, -0.24, -0.06, 0.04, 0.52, 0.72, 0.64, 0.38, 0.02),
    ]
    add_loft(bm, fuse_st)
    # Twin overhead turbine engine nacelles + vertical shrouded tail fin + horizontal stabilizer + stub sensor wings!
    for sx in (-1.0, 1.0):
        add_box(bm, sx * 0.98, 0.82, -0.75, 0.62, 0.58, 2.75)     # turbine cowling
        add_box(bm, sx * 1.95, -0.05, 0.10, 1.45, 0.18, 0.92)     # stub weapon/sensor wings!
        add_cyl(bm, sx * 2.38, -0.22, 0.25, 0.20, 1.15, 'Z', 10)  # under-wing sensor/EMP pod
    add_box(bm, 0.0, 0.72, -6.45, 0.22, 2.10, 1.25)               # swept tail vertical fin
    add_box(bm, 0.0, 0.24, -5.60, 2.65, 0.14, 0.72)               # horizontal stabilizer
    finalize_mesh("HELI_Body", bm, mat_body, 32.0)

    # Stepped tandem armored cockpit glass canopy
    bmc = bmesh.new()
    glass_st = [
        car_section(0.85, -0.18, 0.06, 0.42, 0.78, 0.94, 1.20, 1.28, 1.20, 0.88, 0.04),
        car_section(2.40, -0.32, -0.12, 0.18, 0.50, 0.62, 1.04, 1.12, 1.04, 0.74, 0.03),
        car_section(3.35, -0.46, -0.32, -0.14, 0.06, 0.14, 0.70, 0.78, 0.70, 0.48, 0.02),
    ]
    add_loft(bmc, glass_st)
    finalize_mesh("HELI_Glass", bmc, mat_cab, 30.0)

    # Landing skids + cross-struts + chin FLIR searchlight turret + turbine exhaust nozzles + rotor mast!
    bmt = bmesh.new()
    for sx in (-1.0, 1.0):
        add_cyl(bmt, sx * 1.24, -1.32,  0.10, 0.08, 4.90, 'Z', 10)  # landing skid runners
        add_box(bmt, sx * 1.02, -1.04,  1.25, 0.12, 0.62, 0.16)     # front skid struts
        add_box(bmt, sx * 1.02, -1.04, -1.05, 0.12, 0.62, 0.16)     # rear skid struts
        add_cyl(bmt, sx * 0.98,  0.82, -2.20, 0.24, 0.45, 'Z', 10)  # jet exhaust nozzles
    add_cyl(bmt, 0.0, -0.78, 3.10, 0.34, 0.42, 'Y', 12)             # chin FLIR / searchlight turret gimbal!
    add_cyl(bmt, 0.0,  1.22, 0.0,  0.24, 0.72, 'Y', 12)             # main rotor mast shaft
    finalize_mesh("HELI_Trim", bmt, mat_trim, 28.0)

    # Sculpted 4-blade swept main rotor (centered at origin so rotor.rotation.y spins cleanly!)
    bmr = bmesh.new()
    add_cyl(bmr, 0, 0, 0, 0.38, 0.24, 'Y', 12)
    for k in range(4):
        ang = (k / 4.0) * math.tau
        ca, sa = math.cos(ang), math.sin(ang)
        add_box(bmr, ca * 3.1, 0.0, sa * 3.1, 5.8, 0.05, 0.34, ry=ang)
    finalize_mesh("HELI_MainRotor", bmr, mat_trim, 28.0)

    # Sculpted 4-blade tail rotor (centered at origin so tailRotor.rotation.x spins cleanly!)
    bmtr = bmesh.new()
    add_cyl(bmtr, 0, 0, 0, 0.14, 0.18, 'X', 10)
    for k in range(4):
        ang = (k / 4.0) * math.tau
        ca, sa = math.cos(ang), math.sin(ang)
        add_box(bmtr, 0.0, ca * 0.56, sa * 0.56, 0.05, 1.05, 0.16, rx=ang)
    finalize_mesh("HELI_TailRotor", bmtr, mat_trim, 28.0)


# =========================================================================
# 8. SCULPTED 5-SPOKE CONCAVE ALLOY WHEEL (Drop-in for wheelsMesh)
# =========================================================================
def build_alloy_wheel(mat_wheel):
    bm = bmesh.new()
    segs = 20
    profile = [
        (-0.48, 0.60), (-0.50, 0.84), (-0.42, 0.98), (-0.28, 1.00),
        ( 0.28, 1.00), ( 0.42, 0.98), ( 0.50, 0.84), ( 0.48, 0.60),
        ( 0.34, 0.56), ( 0.24, 0.22), (-0.24, 0.22), (-0.34, 0.56),
    ]
    rings = []
    for (px, pr) in profile:
        rings.append([bm.verts.new(tb(px, math.cos(s / segs * math.tau) * pr, math.sin(s / segs * math.tau) * pr)) for s in range(segs)])
    for r in range(len(rings)):
        r0, r1 = rings[r], rings[(r + 1) % len(rings)]
        for s in range(segs):
            s2 = (s + 1) % segs
            try:
                bm.faces.new((r0[s], r0[s2], r1[s2], r1[s]))
            except ValueError:
                pass
    for side in (-1.0, 1.0):
        for k in range(5):
            ang = (k / 5.0) * math.tau
            ca, sa = math.cos(ang), math.sin(ang)
            r_in, r_out, hw = 0.20, 0.64, 0.08
            x0, x1 = (side * 0.26, side * 0.45) if side > 0 else (side * 0.45, side * 0.26)
            pts = [
                tb(x0, ca * r_in  - sa * hw, sa * r_in  + ca * hw),
                tb(x0, ca * r_in  + sa * hw, sa * r_in  - ca * hw),
                tb(x0, ca * r_out + sa * hw, sa * r_out - ca * hw),
                tb(x0, ca * r_out - sa * hw, sa * r_out + ca * hw),
                tb(x1, ca * r_in  - sa * hw, sa * r_in  + ca * hw),
                tb(x1, ca * r_in  + sa * hw, sa * r_in  - ca * hw),
                tb(x1, ca * r_out + sa * hw, sa * r_out - ca * hw),
                tb(x1, ca * r_out - sa * hw, sa * r_out + ca * hw),
            ]
            v = [bm.verts.new(p) for p in pts]
            for f in [
                (v[0], v[3], v[2], v[1]), (v[4], v[5], v[6], v[7]),
                (v[0], v[1], v[5], v[4]), (v[2], v[3], v[7], v[6]),
                (v[0], v[4], v[7], v[3]), (v[1], v[2], v[6], v[5]),
            ]:
                try:
                    bm.faces.new(f)
                except ValueError:
                    pass
    finalize_mesh("POLICE_Wheel", bm, mat_wheel, 42.0)


def main():
    clear_scene()
    mat_body = make_mat("PoliceBody", (0.94, 0.96, 0.99, 1.0), metallic=0.45, roughness=0.20)
    mat_cab = make_mat("PoliceGlass", (0.06, 0.10, 0.16, 1.0), metallic=0.88, roughness=0.10)
    mat_trim = make_mat("PoliceTrim", (0.16, 0.20, 0.26, 1.0), metallic=0.76, roughness=0.32)
    mat_wheel = make_mat("PoliceWheel", (0.48, 0.54, 0.62, 1.0), metallic=0.72, roughness=0.30)

    build_sedan(mat_body, mat_cab, mat_trim)
    build_interceptor(mat_body, mat_cab, mat_trim)
    build_suv(mat_body, mat_cab, mat_trim)
    build_super(mat_body, mat_cab, mat_trim)
    build_truck(mat_body, mat_cab, mat_trim)
    build_bike(mat_body, mat_cab, mat_trim)
    build_heli(mat_body, mat_cab, mat_trim)
    build_alloy_wheel(mat_wheel)

    total_tris = sum(len(o.data.polygons) * 2 for o in bpy.data.objects if o.type == "MESH")
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_normals=True,
        export_materials="EXPORT",
    )
    print(f"EXPORTED_POLICE_FLEET_V2: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes, objects={len(bpy.data.objects)}, ~tris={total_tris})")


if __name__ == "__main__":
    main()
