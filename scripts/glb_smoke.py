"""Generate a one-metre roadside bollard in a fresh background Blender process."""
from pathlib import Path
import sys

import bpy


def material(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name)
    if bpy.app.version < (5, 0, 0):
        mat.use_nodes = True
    inputs = mat.node_tree.nodes.get("Principled BSDF").inputs
    inputs["Base Color"].default_value = (*color, 1.0)
    inputs["Metallic"].default_value = metallic
    inputs["Roughness"].default_value = roughness
    return mat


def cylinder(name, radius, low, high, mat):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=32, radius=radius, depth=high-low, location=(0, 0, (low+high)/2)
    )
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    bevel = obj.modifiers.new("Edge radius", "BEVEL")
    bevel.width = 0.004
    bevel.segments = 3


if not bpy.app.background or bpy.data.filepath:
    raise RuntimeError("Use a fresh --background --factory-startup session without a .blend file")
args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else []
output = Path(args[0] if args else "local-glb/bollard.glb").resolve()
if output.suffix.lower() != ".glb" or output.exists():
    raise ValueError(f"Choose a new .glb output path: {output}")
output.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
steel = material("Steel", (0.06, 0.08, 0.12), 0.82, 0.34)
paint = material("Amber", (0.95, 0.32, 0.025), 0.0, 0.44)
cylinder("Base", 0.15, 0, 0.06, steel)
cylinder("Post", 0.085, 0.06, 1, steel)
cylinder("Band", 0.087, 0.76, 0.88, paint)
result = bpy.ops.export_scene.gltf(
    filepath=str(output), export_format="GLB", export_apply=True, export_yup=True
)
if "FINISHED" not in result:
    raise RuntimeError("GLB export failed")
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(output))
meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
assert len(meshes) == 3 and all(obj.data.polygons for obj in meshes)
assert {obj.active_material.name for obj in meshes} == {"Steel", "Amber"}
print(f"PASS: Blender {bpy.app.version_string}, Python {sys.version.split()[0]}, "
      f"3 meshes, 2 materials, {output.stat().st_size} bytes, {output}")
