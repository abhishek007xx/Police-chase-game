// Render-independent regression check. Run from the project root with node scripts/check-roads.mjs.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Vector3, MeshBasicMaterial } from 'three';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false, server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
try {
  const { RoadGraph } = await vite.ssrLoadModule('/src/world/RoadGraph.ts');
  const { buildRoadChunk } = await vite.ssrLoadModule('/src/world/RoadGeometry.ts');
  const { CHUNK_SIZE, EXTENT } = await vite.ssrLoadModule('/src/core/Config.ts');
  const graph = new RoadGraph();
  const materials = new Proxy({}, {
    get: (target, name) => target[name] ??= new MeshBasicMaterial({ name }),
  });
  const stats = {};
  const digest = createHash('sha256');
  digest.update(JSON.stringify([graph.nodes, graph.segments]));
  const limit = Math.ceil(EXTENT / CHUNK_SIZE);
  const a = new Vector3(), b = new Vector3(), c = new Vector3(), n = new Vector3();
  for (let x = -limit; x < limit; x++) {
    for (let z = -limit; z < limit; z++) {
      const { group, colliders, disposables } = buildRoadChunk(x, z, graph, materials);
      digest.update(JSON.stringify([x, z, colliders]));
      for (const mesh of group.children) {
        const name = mesh.material.name;
        const { position, normal, uv } = mesh.geometry.attributes;
        assert.equal(position.count, normal.count);
        assert.equal(uv.count, position.count);
        const stat = stats[name] ??= { triangles: 0, opposed: 0, invalid: 0, slopeError: 0 };
        const isTop = ['wetAsphaltMat', 'bridgeDeckMat', 'sidewalkMat', 'roadMarkingsMat'].includes(name);
        for (let i = 0; i < position.count; i += 3) {
          a.fromBufferAttribute(position, i);
          b.fromBufferAttribute(position, i + 1).sub(a);
          c.fromBufferAttribute(position, i + 2).sub(a);
          n.fromBufferAttribute(normal, i).normalize();
          const face = b.cross(c).normalize();
          const dot = face.dot(n);
          stat.triangles++;
          if (dot < 0) stat.opposed++;
          if (!Number.isFinite(dot) || Math.abs(dot) < 1e-5 || (isTop && face.y <= 0)) stat.invalid++;
          if (isTop && Math.abs(dot) < 0.99) stat.slopeError++;
        }
      }
      for (const g of disposables) g.dispose();
    }
  }
  console.table(stats);
  // The unmodified 554793d city, including generated geometry-independent tunnel boxes.
  assert.equal(digest.digest('hex'), '76859ab6912b7e7abe9269b82a487f116b413bff84cf158ad803d7eb4b5f8cd0',
    'Road graph or collision data changed');
  assert.equal(stats.wetAsphaltMat.triangles + stats.bridgeDeckMat.triangles, 2422);
  assert.equal(graph.reachableNodeCount(), graph.nodes.length);
  for (const name of ['wetAsphaltMat', 'sidewalkMat', 'roadMarkingsMat', 'barrierConcreteMat']) {
    assert.ok(stats[name].triangles > 0);
  }
  for (const [name, stat] of Object.entries(stats)) {
    assert.equal(stat.opposed + stat.invalid + stat.slopeError, 0, name);
  }
} finally {
  await vite.close();
}
