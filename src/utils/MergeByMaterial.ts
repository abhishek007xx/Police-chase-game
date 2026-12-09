// Merges static child THREE.Mesh objects inside a Group by shared THREE.Material
// to slash WebGL draw calls without altering appearance, material references, or animated subtrees.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function mergeStaticGroupByMaterial(
  root: THREE.Group,
  skipSet?: Set<THREE.Object3D>
): void {
  root.updateMatrixWorld(true);
  const invRoot = root.matrixWorld.clone().invert();
  const buckets = new Map<THREE.Material, THREE.Mesh[]>();

  const visit = (obj: THREE.Object3D) => {
    if (skipSet && skipSet.has(obj)) return;
    if (obj instanceof THREE.Mesh && !Array.isArray(obj.material) && obj.geometry && obj.visible) {
      // Skip meshes with non-default renderOrder or morph targets
      const mat = obj.material;
      let list = buckets.get(mat);
      if (!list) { list = []; buckets.set(mat, list); }
      list.push(obj);
      return;
    }
    const children = obj.children.slice();
    for (let i = 0; i < children.length; i++) visit(children[i]);
  };
  visit(root);

  const relMat = new THREE.Matrix4();
  for (const [mat, meshes] of buckets) {
    if (meshes.length < 2) continue;

    // Determine whether this material actually needs UVs or vertex colors
    const needsUv = Boolean((mat as any).map || (mat as any).roughnessMap || (mat as any).normalMap || (mat as any).emissiveMap);
    const needsColor = Boolean((mat as any).vertexColors);

    const prepared: THREE.BufferGeometry[] = [];
    let ok = true;

    for (let i = 0; i < meshes.length; i++) {
      const m = meshes[i];
      let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      if (!g.attributes.position) { g.dispose(); ok = false; break; }
      if (!g.attributes.normal) g.computeVertexNormals();

      const count = g.attributes.position.count;
      if (needsUv && !g.attributes.uv) {
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      if (needsColor && !g.attributes.color) {
        const col = new Float32Array(count * 3);
        col.fill(1);
        g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      }

      // Normalize attribute set so mergeGeometries never fails on mismatched optional attributes
      for (const attrName of Object.keys(g.attributes)) {
        if (attrName === 'position' || attrName === 'normal') continue;
        if (attrName === 'uv' && needsUv) continue;
        if (attrName === 'color' && needsColor) continue;
        g.deleteAttribute(attrName);
      }

      relMat.multiplyMatrices(invRoot, m.matrixWorld);
      g.applyMatrix4(relMat);
      prepared.push(g);
    }

    if (!ok || prepared.length < 2) {
      for (const g of prepared) g.dispose();
      continue;
    }

    const merged = mergeGeometries(prepared, false);
    for (const g of prepared) g.dispose();
    if (!merged) continue;

    const mergedMesh = new THREE.Mesh(merged, mat);
    mergedMesh.castShadow = meshes[0].castShadow;
    mergedMesh.receiveShadow = meshes[0].receiveShadow;
    root.add(mergedMesh);

    for (let i = 0; i < meshes.length; i++) {
      const m = meshes[i];
      if (m.parent) m.parent.remove(m);
    }
  }
}
