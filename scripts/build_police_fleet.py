"""
Blender 5.3.1 Police Fleet & Tactical Chopper Sculptor for NO ESCAPE: HEAT ∞
Generates public/models/police_fleet.glb with real tapered-tumblehome lofted bodies,
sculpted fender arches, sloped hoods, cabins, tactical twin-turbine chopper, and
recessed alloy wheel geometry.

Coordinate mapping: Every helper takes Three.js world space (+X right, +Y up, +Z nose)
and maps cleanly to Blender (X, -Z, Y) so glTF export (export_yup=True) outputs
exact 1:1 Three.js coordinates matching POLICE_TYPES and lightbar/headlight sockets.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "police_fleet.glb")
)
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)


def tb(x: float, y: float, z: float) -> Vector:
    """Three.js (x, y, z) -> Blender (x, -z, y) for exact export_yup=True parity."""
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
    """
    Lofts a closed 3D hull across longitudinal stations along Three.js Z.
    Each station is a list of (x, y, z) points in CCW order around the cross-section.
    Caps front and rear cleanly.
    """
    rings = []
    for st in stations:
        ring = [bm.verts.new(tb(x, y, z)) for (x, y, z) in st]
        rings.append(ring)

    n = len(rings[0])
    for r in range(len(rings) - 1):
        r0, r1 = rings[r], rings[r + 1]
        for i in range(n):
            j = (i + 1) % n
            try:
                bm.faces.new((r0[i], r0[j], r1[j], r1[i]))
            except ValueError:
                pass

    # Cap start and end stations
    try:
        bm.faces.new(list(reversed(rings[0])))
    except ValueError:
        pass
    try:
        bm.faces.new(rings[-1])
    except ValueError:
        pass


def car_section(z: float, y_bot: float, y_sill: float, y_belt: float, y_top: float,
                w_bot: float, w_belt: float, w_top: float, crown: float = 0.04):
    """
    8-point sculpted automotive cross-section (tapered rocker -> flared hip -> tumblehome top).
    Points in symmetric ring around X=0 at longitudinal coordinate z.
    """
    return [
        (-w_bot,  y_bot,  z),
        (-w_belt, y_sill, z),
        (-w_belt, y_belt, z),
        (-w_top,  y_top,  z),
        ( 0.0,    y_top + crown, z),
        ( w_top,  y_top,  z),
        ( w_belt, y_belt, z),
        ( w_belt, y_sill, z),
        ( w_bot,  y_bot,  z),
    ]


def add_box(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float, w: float, h: float, d: float):
    hx, hy, hz = w * 0.5, h * 0.5, d * 0.5
    pts = [
        tb(cx - hx, cy - hy, cz - hz),
        tb(cx + hx, cy - hy, cz - hz),
        tb(cx + hx, cy + hy, cz - hz),
        tb(cx - hx, cy + hy, cz - hz),
        tb(cx - hx, cy - hy, cz + hz),
        tb(cx + hx, cy - hy, cz + hz),
        tb(cx + hx, cy + hy, cz + hz),
        tb(cx - hx, cy + hy, cz + hz),
    ]
    v = [bm.verts.new(p) for p in pts]
    faces = [
        (v[0], v[3], v[2], v[1]),
        (v[4], v[5], v[6], v[7]),
        (v[0], v[1], v[5], v[4]),
        (v[2], v[3], v[7], v[6]),
        (v[0], v[4], v[7], v[3]),
        (v[1], v[2], v[6], v[5]),
    ]
    for f in faces:
        try:
            bm.faces.new(f)
        except ValueError:
            pass


def finalize_mesh(name: str, bm: bmesh.types.BMesh, mat, smooth_angle_deg: float = 34.0):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.002)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    # Mark crisp auto-smooth creases on hard body lines, smooth on sculpted flanks!
    rad = math.radians(smooth_angle_deg)
    for poly in mesh.polygons:
        poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    obj.data.materials.append(mat)
    bpy.context.scene.collection.objects.link(obj)
    # Apply subtle edge split / weighted normals via modifier for crisp automotive highlights
    mod = obj.modifiers.new("EdgeSplit", "EDGE_SPLIT")
    mod.split_angle = rad
    mod.use_edge_angle = True
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.modifier_apply(modifier="EdgeSplit")
    obj.select_set(False)
    return obj


def build_sedan(mat_body, mat_cab):
    """Highway Patrol Cruiser (w=2.3, l=5.0) — sculpted fenders, tapered nose, muscular haunches."""
    bm = bmesh.new()
    stations = [
        car_section(-2.46, 0.36, 0.56, 0.90, 0.96, 0.94, 1.06, 0.92, 0.03),
        car_section(-2.15, 0.33, 0.54, 0.95, 1.02, 1.02, 1.15, 1.02, 0.04),
        car_section(-1.45, 0.32, 0.52, 0.98, 1.05, 1.04, 1.18, 1.04, 0.04),  # rear fender flare
        car_section( 0.00, 0.32, 0.50, 0.94, 0.99, 1.02, 1.12, 1.00, 0.03),  # waist tuck
        car_section( 1.35, 0.32, 0.52, 0.92, 0.98, 1.04, 1.17, 1.02, 0.04),  # front fender flare
        car_section( 2.15, 0.34, 0.54, 0.80, 0.86, 0.98, 1.09, 0.92, 0.04),
        car_section( 2.46, 0.38, 0.54, 0.68, 0.72, 0.86, 0.96, 0.80, 0.02),  # tapered bumper nose
    ]
    add_loft(bm, stations)
    finalize_mesh("SEDAN_Body", bm, mat_body)

    # Tapered tumblehome greenhouse cabin
    bmc = bmesh.new()
    cab_st = [
        car_section(-1.68, 0.94, 1.00, 1.06, 1.08, 0.94, 0.94, 0.86, 0.02),
        car_section(-0.92, 0.94, 1.14, 1.44, 1.50, 0.96, 0.88, 0.72, 0.04),
        car_section( 0.64, 0.92, 1.14, 1.44, 1.50, 0.96, 0.88, 0.72, 0.04),
        car_section( 1.24, 0.90, 0.96, 1.00, 1.02, 0.94, 0.94, 0.86, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("SEDAN_Cabin", bmc, mat_cab)


def build_interceptor(mat_body, mat_cab):
    """Cyberpunk Fastback Sports Interceptor (w=2.3, l=5.2) — widebody hips, low aggressive shark nose."""
    bm = bmesh.new()
    stations = [
        car_section(-2.54, 0.32, 0.54, 0.90, 0.96, 0.96, 1.08, 0.94, 0.03),
        car_section(-1.85, 0.28, 0.52, 0.96, 1.02, 1.06, 1.20, 1.04, 0.04),  # wide rear haunches
        car_section(-0.90, 0.28, 0.48, 0.92, 0.96, 1.02, 1.14, 1.00, 0.03),
        car_section( 0.30, 0.28, 0.48, 0.88, 0.92, 1.02, 1.12, 0.98, 0.03),
        car_section( 1.50, 0.28, 0.50, 0.86, 0.92, 1.05, 1.18, 1.00, 0.04),  # wide front arches
        car_section( 2.25, 0.30, 0.48, 0.70, 0.76, 0.98, 1.08, 0.88, 0.03),
        car_section( 2.58, 0.32, 0.44, 0.56, 0.60, 0.86, 0.94, 0.78, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("INTERCEPTOR_Body", bm, mat_body)

    bmc = bmesh.new()
    cab_st = [
        car_section(-1.95, 0.92, 0.98, 1.02, 1.04, 0.92, 0.90, 0.78, 0.02),
        car_section(-0.95, 0.90, 1.10, 1.32, 1.38, 0.94, 0.84, 0.68, 0.04),
        car_section( 0.52, 0.86, 1.08, 1.32, 1.38, 0.94, 0.84, 0.68, 0.04),
        car_section( 1.18, 0.84, 0.90, 0.92, 0.94, 0.92, 0.90, 0.80, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("INTERCEPTOR_Cabin", bmc, mat_cab)


def build_suv(mat_body, mat_cab):
    """Armored Tactical SWAT Enforcer SUV (w=2.7, l=5.6) — bold boxy armor + sculpted wheel flares."""
    bm = bmesh.new()
    stations = [
        car_section(-2.74, 0.50, 0.84, 1.24, 1.32, 1.18, 1.32, 1.22, 0.03),
        car_section(-1.85, 0.46, 0.82, 1.28, 1.36, 1.26, 1.40, 1.28, 0.04),  # flared rear armor arch
        car_section( 0.00, 0.46, 0.78, 1.24, 1.32, 1.22, 1.34, 1.24, 0.03),
        car_section( 1.65, 0.46, 0.82, 1.26, 1.34, 1.26, 1.40, 1.26, 0.04),  # flared front arch
        car_section( 2.48, 0.50, 0.84, 1.16, 1.24, 1.20, 1.32, 1.16, 0.04),
        car_section( 2.76, 0.54, 0.84, 1.04, 1.08, 1.08, 1.18, 1.04, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("SUV_Body", bm, mat_body)

    bmc = bmesh.new()
    cab_st = [
        car_section(-2.46, 1.24, 1.48, 1.98, 2.06, 1.18, 1.14, 1.00, 0.04),
        car_section(-1.00, 1.24, 1.50, 2.00, 2.08, 1.20, 1.15, 1.02, 0.04),
        car_section( 0.92, 1.22, 1.48, 1.98, 2.06, 1.20, 1.14, 1.00, 0.04),
        car_section( 1.52, 1.20, 1.26, 1.30, 1.32, 1.16, 1.14, 1.06, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("SUV_Cabin", bmc, mat_cab)


def build_super(mat_body, mat_cab):
    """Apex Hyper-Interceptor (w=2.4, l=5.0) — exotic mid-engine sculpted wedge + teardrop canopy."""
    bm = bmesh.new()
    stations = [
        car_section(-2.46, 0.24, 0.48, 0.84, 0.88, 1.02, 1.18, 1.02, 0.02),
        car_section(-1.50, 0.22, 0.46, 0.90, 0.96, 1.12, 1.26, 1.06, 0.03),  # ultra-wide rear vents
        car_section(-0.20, 0.22, 0.44, 0.78, 0.84, 1.04, 1.14, 0.98, 0.02),  # wasp waist
        car_section( 1.30, 0.22, 0.44, 0.76, 0.82, 1.08, 1.22, 1.00, 0.03),  # front aero fenders
        car_section( 2.15, 0.24, 0.40, 0.56, 0.60, 1.00, 1.10, 0.88, 0.02),
        car_section( 2.52, 0.26, 0.34, 0.42, 0.45, 0.88, 0.96, 0.76, 0.01),  # razor splitter nose
    ]
    add_loft(bm, stations)
    finalize_mesh("SUPER_Body", bm, mat_body)

    bmc = bmesh.new()
    cab_st = [
        car_section(-1.72, 0.86, 0.90, 0.92, 0.94, 0.82, 0.78, 0.62, 0.02),
        car_section(-0.74, 0.82, 0.98, 1.14, 1.19, 0.88, 0.78, 0.60, 0.04),
        car_section( 0.44, 0.74, 0.96, 1.13, 1.18, 0.88, 0.76, 0.58, 0.04),
        car_section( 1.20, 0.68, 0.72, 0.75, 0.76, 0.84, 0.80, 0.68, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("SUPER_Cabin", bmc, mat_cab)


def build_truck(mat_body, mat_cab):
    """6x6 Armored SWAT Rhino Rig (w=3.2, l=8.0) — angled ballistic armor hull & sloped command cab."""
    bm = bmesh.new()
    stations = [
        car_section(-3.92, 0.60, 1.10, 2.25, 2.78, 1.46, 1.58, 1.38, 0.04),
        car_section(-1.80, 0.56, 1.10, 2.30, 2.82, 1.52, 1.64, 1.42, 0.04),
        car_section( 0.40, 0.56, 1.10, 2.30, 2.82, 1.52, 1.64, 1.42, 0.04),
        car_section( 1.72, 0.56, 1.10, 2.25, 2.80, 1.50, 1.62, 1.38, 0.04),
        car_section( 2.48, 0.58, 1.05, 1.72, 1.82, 1.48, 1.58, 1.36, 0.03),  # ballistic hood step
        car_section( 3.65, 0.62, 1.05, 1.54, 1.62, 1.42, 1.52, 1.28, 0.03),
        car_section( 3.96, 0.72, 1.05, 1.42, 1.48, 1.30, 1.40, 1.18, 0.02),
    ]
    add_loft(bm, stations)
    finalize_mesh("TRUCK_Body", bm, mat_body, smooth_angle_deg=26.0)

    bmc = bmesh.new()
    cab_st = [
        car_section(0.42, 1.82, 2.15, 2.66, 2.74, 1.44, 1.40, 1.28, 0.02),
        car_section(1.66, 1.82, 2.15, 2.66, 2.74, 1.44, 1.40, 1.28, 0.02),
        car_section(2.26, 1.78, 1.86, 1.92, 1.96, 1.40, 1.36, 1.24, 0.02),
    ]
    add_loft(bmc, cab_st)
    finalize_mesh("TRUCK_Cabin", bmc, mat_cab, smooth_angle_deg=26.0)


def build_bike(mat_body, mat_cab):
    """Cyberpunk Patrol Superbike (w=0.92, l=2.45) — aerodynamic bullet fairing + crouched armored rider."""
    bm = bmesh.new()
    stations = [
        car_section(-1.08, 0.56, 0.76, 0.94, 0.98, 0.12, 0.22, 0.14, 0.02),  # sharp tail cowl
        car_section(-0.42, 0.44, 0.64, 0.78, 0.82, 0.18, 0.26, 0.18, 0.02),  # seat dip
        car_section( 0.24, 0.40, 0.68, 0.96, 1.04, 0.22, 0.32, 0.22, 0.04),  # sculpted fuel tank
        car_section( 0.72, 0.42, 0.72, 1.02, 1.08, 0.24, 0.34, 0.24, 0.04),  # wide front fairing
        car_section( 1.14, 0.56, 0.72, 0.86, 0.90, 0.14, 0.22, 0.12, 0.02),  # bullet nose
    ]
    add_loft(bm, stations)
    finalize_mesh("BIKE_Body", bm, mat_body)

    # Rider + windscreen + forks
    bmc = bmesh.new()
    # Smoked racing windscreen
    win_st = [
        car_section(0.42, 1.02, 1.12, 1.20, 1.24, 0.20, 0.22, 0.16, 0.02),
        car_section(0.92, 0.88, 0.94, 0.98, 1.00, 0.18, 0.18, 0.12, 0.02),
    ]
    add_loft(bmc, win_st)
    # Armored crouched torso + backpack
    add_box(bmc, 0.0, 1.22, -0.18, 0.44, 0.36, 0.56)
    # Helmet (icosphere)
    bmesh.ops.create_icosphere(
        bmc, subdivisions=2, radius=0.18,
        matrix=bmesh.ops.translate.__class__ and __import__("mathutils").Matrix.Translation(tb(0.0, 1.52, 0.04))
    )
    # Handlebars + twin front forks
    add_box(bmc, 0.0, 1.06, 0.52, 0.76, 0.06, 0.06)
    add_box(bmc, -0.15, 0.68, 0.72, 0.07, 0.62, 0.08)
    add_box(bmc,  0.15, 0.68, 0.72, 0.07, 0.62, 0.08)
    finalize_mesh("BIKE_Cabin", bmc, mat_cab)


def build_heli(mat_body, mat_cab):
    """Tactical Cyberpunk Twin-Turbine Police Gunship/Chopper."""
    bm = bmesh.new()
    # Aerodynamic sculpted fuselage + tapered tail boom + twin turbine pods + landing skids
    fuse_st = [
        car_section(-6.60,  0.05, 0.16, 0.32, 0.38, 0.12, 0.16, 0.10, 0.02),  # tail tip
        car_section(-2.80, -0.25, 0.05, 0.45, 0.55, 0.36, 0.46, 0.34, 0.03),  # tail boom root
        car_section(-1.60, -0.82, -0.25, 0.72, 0.96, 1.02, 1.32, 0.96, 0.06),  # rear cabin
        car_section( 0.80, -0.86, -0.25, 0.78, 1.00, 1.08, 1.36, 0.98, 0.06),  # mid cabin
        car_section( 2.40, -0.78, -0.22, 0.52, 0.64, 0.94, 1.14, 0.78, 0.04),  # nose chin
        car_section( 3.60, -0.58, -0.35, -0.05, 0.04, 0.58, 0.70, 0.42, 0.02),  # pointed radar nose
    ]
    add_loft(bm, fuse_st)
    # Twin side turbine nacelles + vertical tail fin + horizontal stabilizer + landing skids
    for sx in (-1.18, 1.18):
        add_box(bm, sx, 0.62, -0.65, 0.56, 0.52, 2.40)  # turbine pod
        add_box(bm, sx * 0.92, -1.24, 0.10, 0.12, 0.12, 4.40)  # skid tube
        add_box(bm, sx * 0.84, -1.00,  1.05, 0.10, 0.46, 0.12)  # front skid strut
        add_box(bm, sx * 0.84, -1.00, -0.95, 0.10, 0.46, 0.12)  # rear skid strut
    add_box(bm, 0.0, 0.78, -6.30, 0.18, 1.65, 1.05)  # tail vertical fin
    add_box(bm, 0.0, 0.24, -5.60, 2.30, 0.12, 0.65)  # tail horizontal stabilizer
    add_box(bm, 0.0, 1.08, 0.0, 0.44, 0.42, 0.44)    # main rotor mast hub
    finalize_mesh("HELI_Body", bm, mat_body)

    # Armored wraparound cockpit glass visor
    bmc = bmesh.new()
    glass_st = [
        car_section(0.85, -0.15, 0.10, 0.76, 0.92, 1.18, 1.24, 0.90, 0.04),
        car_section(2.35, -0.30, -0.05, 0.48, 0.60, 1.02, 1.08, 0.76, 0.03),
        car_section(3.25, -0.45, -0.25, 0.05, 0.12, 0.72, 0.76, 0.50, 0.02),
    ]
    add_loft(bmc, glass_st)
    finalize_mesh("HELI_Glass", bmc, mat_cab)


def build_alloy_wheel(mat_wheel):
    """
    Unit-scaled sculpted police tire + recessed concave 5-spoke alloy rim (radius=1, width=1 along X).
    Drop-in replacement for CylinderGeometry(1,1,1,10).rotateZ(PI/2) on VehicleMeshes.wheelsMesh!
    """
    bm = bmesh.new()
    segs = 18
    # Tire lathe profile in (x_along_axle, radius) -> swept around X axis
    profile = [
        (-0.48, 0.62), (-0.50, 0.84), (-0.42, 0.98), (-0.28, 1.00),
        ( 0.28, 1.00), ( 0.42, 0.98), ( 0.50, 0.84), ( 0.48, 0.62),
        ( 0.34, 0.58), ( 0.24, 0.24), (-0.24, 0.24), (-0.34, 0.58),
    ]
    rings = []
    for (px, pr) in profile:
        ring = []
        for s in range(segs):
            ang = (s / segs) * math.tau
            y = math.cos(ang) * pr
            z = math.sin(ang) * pr
            ring.append(bm.verts.new(tb(px, y, z)))
        rings.append(ring)
    for r in range(len(rings)):
        r0 = rings[r]
        r1 = rings[(r + 1) % len(rings)]
        for s in range(segs):
            s2 = (s + 1) % segs
            try:
                bm.faces.new((r0[s], r0[s2], r1[s2], r1[s]))
            except ValueError:
                pass
    # 5 bold radial spokes on both outer faces so police wheels catch neon reflections clearly!
    for side in (-1.0, 1.0):
        for k in range(5):
            ang = (k / 5.0) * math.tau
            ca, sa = math.cos(ang), math.sin(ang)
            r_in, r_out = 0.20, 0.66
            hw = 0.085
            x0, x1 = side * 0.28, side * 0.45
            if x0 > x1:
                x0, x1 = x1, x0
            # Spoke radial quad extruded slightly along X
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
    finalize_mesh("POLICE_Wheel", bm, mat_wheel, smooth_angle_deg=42.0)


def main():
    clear_scene()
    mat_body = make_mat("PoliceBody", (0.90, 0.94, 0.98, 1.0), metallic=0.45, roughness=0.22)
    mat_cab = make_mat("PoliceGlass", (0.06, 0.10, 0.16, 1.0), metallic=0.88, roughness=0.12)
    mat_wheel = make_mat("PoliceWheel", (0.45, 0.50, 0.58, 1.0), metallic=0.68, roughness=0.34)

    build_sedan(mat_body, mat_cab)
    build_interceptor(mat_body, mat_cab)
    build_suv(mat_body, mat_cab)
    build_super(mat_body, mat_cab)
    build_truck(mat_body, mat_cab)
    build_bike(mat_body, mat_cab)
    build_heli(mat_body, mat_cab)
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
    print(f"EXPORTED_POLICE_FLEET: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes, objects={len(bpy.data.objects)}, ~tris={total_tris})")


if __name__ == "__main__":
    main()
