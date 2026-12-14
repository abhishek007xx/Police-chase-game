"""
Blender 5.3.1 Sculptor — Photorealistic Basalt Canyon Waterfalls & Coastal Sea-Rocks
Generates public/models/realistic_waterfalls.glb:
  1. Waterfall_Cliff     — Stratified volcanic basalt rock canyon with recessed chute, terraced ledges & rock buttresses
  2. Waterfall_Boulders  — 16 sculpted half-submerged wet river plunge-pool boulders around the splash zone
  3. Waterfall_Aqueduct  — Weathered brutalist hydro-spillway crown with 3 arched sluice culverts & steel gates
  4. Waterfall_Moss      — Organic damp cliffside moss & lichen cushions clinging to wet rock shelves
  5. Coastal_Rocks       — Rugged volcanic shoreline sea-rock riprap cluster for West & North Ocean surf

Coordinate convention: Three.js (x, y, z) -> Blender (x, -z, y) for 1:1 export_yup=True parity.
Waterfall local frame: X = width (-24..+24), Y = height (-1.5..41), +Z = outward into Huangpu River.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector

OUT_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "public", "models", "realistic_waterfalls.glb")
)
os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)


def tb(x: float, y: float, z: float) -> Vector:
    return Vector((x, -z, y))


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name: str, rgba=(0.15, 0.18, 0.22, 1.0), metallic=0.1, roughness=0.45):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
    return mat


def hash3(x: float, y: float, z: float) -> float:
    n = math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453
    return n - math.floor(n)


def ridged_rock(x: float, y: float, z: float) -> float:
    """Multi-octave stratified basalt cliff displacement (sharp horizontal ledges + angular rock ridges)."""
    # Horizontal volcanic rock strata shelves
    strata = math.sin(y * 0.58 + math.sin(x * 0.14) * 1.4) * 0.55
    strata += math.sin(y * 1.45 + x * 0.19) * 0.22
    # Angular faceted vertical rock ribs
    ribs = abs(math.sin(x * 0.28 + z * 0.22 + math.sin(y * 0.17) * 1.2)) * 1.35
    ribs += (1.0 - abs(math.sin(x * 0.72 - y * 0.34 + z * 0.41))) * 0.55
    # Fine craggy fracture detail
    crag = math.sin(x * 1.35 + y * 0.95) * math.cos(z * 1.15 - y * 0.68) * 0.35
    return strata + ribs * 0.85 + crag


def add_triplanar_uvs(bm: bmesh.types.BMesh, scale: float = 0.085):
    """Box-project seamless UVs based on face normal so tiled wet rock textures never stretch."""
    uv_layer = bm.loops.layers.uv.verify()
    for f in bm.faces:
        n = f.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in f.loops:
            co = loop.vert.co  # Blender coords: (x, -z, y)
            if az >= ax and az >= ay:
                u, v = co.x * scale, co.y * scale
            elif ax >= ay:
                u, v = co.y * scale, co.z * scale
            else:
                u, v = co.x * scale, co.z * scale
            loop[uv_layer].uv = (u, v)


def finalize_mesh(name: str, bm: bmesh.types.BMesh, mat, smooth: bool = True, uv_scale: float = 0.085):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add_triplanar_uvs(bm, uv_scale)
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


def add_sculpted_rock(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float,
                      rx: float, ry: float, rz: float, seed: float, subdiv: int = 2,
                      jagged: float = 0.28, flat_top: bool = False):
    """Create an angular, stratified basalt rock / boulder cleanly displaced in 3D."""
    res = bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=1.0)
    verts = res["verts"]
    for v in verts:
        p = v.co.copy()
        # Directional angular rock faceting
        d1 = math.sin(p.x * 3.4 + seed) * math.cos(p.y * 2.9 - seed * 1.3)
        d2 = abs(math.sin(p.z * 4.2 + p.x * 2.1 + seed * 2.7)) - 0.5
        d3 = math.cos(p.y * 5.8 - p.z * 3.7 + seed * 0.7) * 0.45
        disp = 1.0 + jagged * (d1 * 0.55 + d2 * 0.65 + d3 * 0.40)
        # Flatten bottom slightly & optionally flatten shelf top
        lx = p.x * rx * disp
        ly = p.y * ry * disp
        lz = p.z * rz * disp
        if flat_top and ly > ry * 0.58:
            ly = ry * 0.58 + (ly - ry * 0.58) * 0.25
        if ly < -ry * 0.72:
            ly = -ry * 0.72
        v.co = tb(cx + lx, cy + ly, cz + lz)


def add_box(bm: bmesh.types.BMesh, cx: float, cy: float, cz: float,
            w: float, h: float, d: float):
    hx, hy, hz = w * 0.5, h * 0.5, d * 0.5
    pts = [
        tb(cx - hx, cy - hy, cz - hz), tb(cx + hx, cy - hy, cz - hz),
        tb(cx + hx, cy + hy, cz - hz), tb(cx - hx, cy + hy, cz - hz),
        tb(cx - hx, cy - hy, cz + hz), tb(cx + hx, cy - hy, cz + hz),
        tb(cx + hx, cy + hy, cz + hz), tb(cx - hx, cy + hy, cz + hz),
    ]
    vs = [bm.verts.new(p) for p in pts]
    for f in [
        (vs[0], vs[3], vs[2], vs[1]), (vs[4], vs[5], vs[6], vs[7]),
        (vs[0], vs[1], vs[5], vs[4]), (vs[2], vs[3], vs[7], vs[6]),
        (vs[0], vs[4], vs[7], vs[3]), (vs[1], vs[2], vs[6], vs[5]),
    ]:
        bm.faces.new(f)


# =========================================================================
# 1. SCULPTED JAGGED BASALT CANYON CLIFF + TERRACED LEDGES + SPLIT OUTCROPS
# =========================================================================
def build_waterfall_cliff(mat_rock):
    bm = bmesh.new()

    # Main organic curved horseshoe canyon cliff wall (26 x 22 sculpted face grid!)
    nx, ny = 26, 20
    half_w = 24.5
    h_max = 39.5
    front_grid = []
    back_grid = []
    for iy in range(ny + 1):
        vy = iy / ny
        y = -1.5 + vy * (h_max + 1.5)
        # Battered cliff slopes slightly outward near the base (+Z) for grounded gravity weight
        base_slope = (1.0 - vy) * 4.8
        row_f = []
        row_b = []
        for ix in range(nx + 1):
            ux = (ix / nx) * 2.0 - 1.0  # -1..+1
            x = ux * half_w
            # Horseshoe canyon shape: flanks curve forward (+Z) wrapping around the waterfall chute!
            flank = pow(abs(ux), 2.15) * 9.5
            # Recessed central waterfall gorge so water pours cleanly out of carved canyon cleft
            chute_cut = math.exp(-pow(ux * 2.6, 2.0)) * 2.8
            disp = ridged_rock(x, y, flank) * (1.25 + abs(ux) * 0.85)
            # Taper outer silhouette edges back smoothly into the riverbank
            edge_taper = max(0.0, 1.0 - max(0.0, (abs(ux) - 0.82) / 0.18) * 0.65)
            z_front = (base_slope + flank - chute_cut + disp - 2.6) * edge_taper
            # Jagged top cliff skyline (higher rocky shoulders flanking the central spillway)
            y_top_mod = y
            if vy > 0.85:
                shoulder = pow(abs(ux), 1.8) * 4.2 + math.sin(ux * 11.0) * 1.1
                y_top_mod = y + shoulder * ((vy - 0.85) / 0.15)
            z_back = -15.5 + abs(ux) * 3.0
            row_f.append(bm.verts.new(tb(x, y_top_mod, z_front)))
            row_b.append(bm.verts.new(tb(x, y_top_mod, z_back)))
        front_grid.append(row_f)
        back_grid.append(row_b)

    for iy in range(ny):
        for ix in range(nx):
            # Front canyon face (facing +Z into river)
            bm.faces.new((front_grid[iy][ix], front_grid[iy][ix + 1],
                          front_grid[iy + 1][ix + 1], front_grid[iy + 1][ix]))
            # Back wall
            bm.faces.new((back_grid[iy][ix + 1], back_grid[iy][ix],
                          back_grid[iy + 1][ix], back_grid[iy + 1][ix + 1]))
    # Top cap & side caps
    for ix in range(nx):
        bm.faces.new((front_grid[ny][ix], front_grid[ny][ix + 1],
                      back_grid[ny][ix + 1], back_grid[ny][ix]))
    for iy in range(ny):
        bm.faces.new((back_grid[iy][0], front_grid[iy][0],
                      front_grid[iy + 1][0], back_grid[iy + 1][0]))
        bm.faces.new((front_grid[iy][nx], back_grid[iy][nx],
                      back_grid[iy + 1][nx], front_grid[iy + 1][nx]))

    # Add sculpted basalt rock buttress columns & craggy rocky outcrops flanking the cascade!
    flank_rocks = [
        # Left heavy cliff shoulder stack
        (-19.0, 26.0, 2.5,  6.5, 11.0, 5.8, 1.2, True),
        (-17.2, 14.5, 4.6,  6.8,  9.5, 5.6, 2.7, True),
        (-18.5,  5.0, 6.2,  7.4,  7.5, 6.4, 4.1, False),
        (-13.8,  7.5, 3.8,  4.4,  6.8, 4.0, 5.3, True),
        # Right heavy cliff shoulder stack
        ( 19.2, 27.5, 2.4,  6.6, 11.5, 5.6, 6.4, True),
        ( 17.5, 15.0, 4.8,  6.6,  9.2, 5.8, 7.8, True),
        ( 18.8,  4.8, 6.6,  7.6,  7.2, 6.2, 9.1, False),
        ( 14.0,  8.0, 3.6,  4.6,  6.4, 3.8, 10.5, True),
        # Two recessed rocky water-splitter islands inside the canyon (splits cascade into organic multi-jets!)
        ( -5.4, 21.0, 1.4,  3.2,  4.2, 2.8, 11.7, True),
        (  6.2, 13.5, 2.2,  3.6,  3.8, 3.1, 13.2, True),
        # Stepped mid-height wet rock ledge deep inside chute
        (  0.5, 18.0, 0.4,  9.5,  2.8, 3.2, 14.9, True),
    ]
    for (cx, cy, cz, rx, ry, rz, sd, ft) in flank_rocks:
        add_sculpted_rock(bm, cx, cy, cz, rx, ry, rz, sd, subdiv=3, jagged=0.24, flat_top=ft)

    finalize_mesh("Waterfall_Cliff", bm, mat_rock, smooth=True, uv_scale=0.075)


# =========================================================================
# 2. HALF-SUBMERGED WET RIVER BOULDERS AROUND THE PLUNGE POOL
# =========================================================================
def build_river_boulders(mat_boulder):
    bm = bmesh.new()
    boulders = [
        # Left rocky cluster plunging into water
        (-17.8, 1.6,  9.2,  4.8, 3.2, 4.2, 21.1),
        (-13.6, 1.1, 11.5,  3.6, 2.3, 3.4, 22.4),
        (-10.2, 0.5, 13.8,  2.8, 1.6, 2.6, 23.7),
        (-15.5, 0.7, 15.2,  3.2, 1.9, 3.0, 24.9),
        (-21.0, 1.4,  6.8,  4.5, 2.8, 3.8, 25.3),
        # Right rocky cluster
        ( 18.0, 1.8,  9.5,  5.0, 3.4, 4.4, 26.2),
        ( 13.8, 1.2, 12.0,  3.8, 2.4, 3.5, 27.6),
        ( 10.6, 0.6, 14.4,  2.9, 1.7, 2.8, 28.4),
        ( 16.0, 0.8, 16.0,  3.4, 2.0, 3.1, 29.8),
        ( 21.4, 1.3,  7.2,  4.4, 2.7, 3.6, 30.5),
        # Mid-basin dramatic spray boulders peeking through churning whitewater!
        ( -6.8, 0.8,  9.8,  2.9, 2.1, 2.5, 31.4),
        (  5.6, 0.9, 10.4,  3.1, 2.2, 2.7, 32.8),
        ( -1.8, 0.4, 12.6,  2.4, 1.4, 2.2, 33.9),
        (  2.4, 0.5,  9.2,  2.2, 1.6, 2.0, 34.5),
        ( -8.6, 0.3, 17.5,  2.3, 1.2, 2.1, 35.1),
        (  8.8, 0.4, 18.0,  2.5, 1.3, 2.3, 36.7),
    ]
    for (cx, cy, cz, rx, ry, rz, sd) in boulders:
        add_sculpted_rock(bm, cx, cy, cz, rx, ry, rz, sd, subdiv=3, jagged=0.26, flat_top=False)
    finalize_mesh("Waterfall_Boulders", bm, mat_boulder, smooth=True, uv_scale=0.14)


# =========================================================================
# 3. WEATHERED BRUTALIST HYDRO-SPILLWAY AQUEDUCT CROWN (CARVED INTO CLIFF TOP)
# =========================================================================
def build_hydro_aqueduct(mat_conc, mat_steel):
    bm_c = bmesh.new()
    # Heavy recessed concrete dam header spanning the rocky spillway gorge
    add_box(bm_c, 0.0, 38.6, -2.5, 34.0, 3.2, 7.6)
    # 4 heavy chamfered concrete divider piers forming 3 recessed spillway sluice bays!
    for px in (-15.5, -5.2, 5.2, 15.5):
        add_box(bm_c, px, 35.5, -0.4, 2.4, 8.2, 6.4)
        # Angled lower pier foot embedded into rock cliff
        add_box(bm_c, px, 30.8, -1.8, 2.8, 3.4, 5.2)
    # Spillway concrete overflow sill lip at y = 34.0
    add_box(bm_c, 0.0, 33.8, -0.2, 30.0, 1.6, 4.6)
    finalize_mesh("Waterfall_Aqueduct", bm_c, mat_conc, smooth=False, uv_scale=0.10)

    # Dark steel floodgate lintels & top maintenance railing catwalk
    bm_s = bmesh.new()
    add_box(bm_s, 0.0, 40.6, 0.8, 34.6, 0.35, 0.35)
    add_box(bm_s, 0.0, 39.8, 0.8, 34.6, 0.22, 0.22)
    for rx in range(-16, 17, 4):
        add_box(bm_s, float(rx), 40.1, 0.8, 0.22, 1.35, 0.22)
    # Sluice gate steel header ribs inside each of the 3 bays
    for bx in (-10.35, 0.0, 10.35):
        add_box(bm_s, bx, 36.8, 1.4, 8.2, 0.65, 0.85)
    finalize_mesh("Waterfall_Steel", bm_s, mat_steel, smooth=False, uv_scale=0.18)


# =========================================================================
# 4. DAMP CLIFFSIDE MOSS & VERDANT LICHEN CUSHIONS
# =========================================================================
def build_cliff_moss(mat_moss):
    bm = bmesh.new()
    patches = [
        (-16.8, 21.0, 6.2,  3.8, 1.6, 2.6, 41.1),
        (-14.2, 12.2, 6.4,  3.2, 1.4, 2.4, 42.3),
        (-18.2, 33.5, 4.8,  4.4, 1.8, 3.0, 43.5),
        ( 17.0, 22.0, 6.0,  3.9, 1.7, 2.7, 44.2),
        ( 14.5, 13.0, 6.2,  3.3, 1.5, 2.5, 45.8),
        ( 18.4, 34.2, 4.6,  4.2, 1.8, 3.1, 46.4),
        ( -5.4, 23.6, 2.6,  2.6, 1.1, 2.0, 47.1),
        (  6.2, 15.8, 3.4,  2.8, 1.2, 2.2, 48.6),
        (-17.2,  3.2, 9.0,  2.9, 0.9, 2.4, 49.2),
        ( 17.6,  3.4, 9.2,  3.0, 0.9, 2.5, 50.4),
    ]
    for (cx, cy, cz, rx, ry, rz, sd) in patches:
        add_sculpted_rock(bm, cx, cy, cz, rx, ry, rz, sd, subdiv=1, jagged=0.32, flat_top=True)
    finalize_mesh("Waterfall_Moss", bm, mat_moss, smooth=True, uv_scale=0.22)


# =========================================================================
# 5. COASTAL VOLCANIC SEA-ROCK RIPRAP BOULDER CLUSTER (FOR OCEAN SHORELINE)
# =========================================================================
def build_coastal_rocks(mat_rock):
    bm = bmesh.new()
    cluster = [
        ( 0.0,  0.9,  0.0,  4.8, 2.6, 3.8, 61.2),
        (-5.2,  0.6,  2.8,  3.8, 2.1, 3.2, 62.5),
        ( 5.6,  0.7, -2.4,  4.2, 2.2, 3.4, 63.8),
        (-2.6,  0.3, -4.5,  3.4, 1.5, 2.9, 64.1),
        ( 3.2,  0.4,  4.8,  3.2, 1.6, 2.8, 65.4),
        (-7.8,  0.2, -1.8,  2.9, 1.3, 2.5, 66.7),
        ( 8.2,  0.2,  2.2,  3.1, 1.4, 2.6, 67.9),
    ]
    for (cx, cy, cz, rx, ry, rz, sd) in cluster:
        add_sculpted_rock(bm, cx, cy, cz, rx, ry, rz, sd, subdiv=3, jagged=0.28, flat_top=False)
    finalize_mesh("Coastal_Rocks", bm, mat_rock, smooth=True, uv_scale=0.14)


def main():
    clear_scene()
    mat_rock    = make_mat("BasaltRock",   (0.11, 0.14, 0.18, 1.0), metallic=0.15, roughness=0.32)
    mat_boulder = make_mat("WetBoulder",   (0.09, 0.12, 0.16, 1.0), metallic=0.20, roughness=0.26)
    mat_conc    = make_mat("DamConcrete",  (0.18, 0.21, 0.26, 1.0), metallic=0.12, roughness=0.52)
    mat_steel   = make_mat("DamSteel",     (0.15, 0.19, 0.25, 1.0), metallic=0.82, roughness=0.34)
    mat_moss    = make_mat("WetCliffMoss", (0.07, 0.20, 0.14, 1.0), metallic=0.04, roughness=0.72)

    build_waterfall_cliff(mat_rock)
    build_river_boulders(mat_boulder)
    build_hydro_aqueduct(mat_conc, mat_steel)
    build_cliff_moss(mat_moss)
    build_coastal_rocks(mat_boulder)

    total_tris = sum(len(o.data.polygons) * 2 for o in bpy.data.objects if o.type == "MESH")
    bpy.ops.export_scene.gltf(
        filepath=OUT_PATH,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_normals=True,
        export_materials="EXPORT",
    )
    print(f"EXPORTED_REALISTIC_WATERFALLS: {OUT_PATH} ({os.path.getsize(OUT_PATH)} bytes, objects={len(bpy.data.objects)}, ~tris={total_tris})")


if __name__ == "__main__":
    main()
