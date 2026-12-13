// Validate every streamed building and compare Phase 2 lot positions and hitboxes.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { MeshBasicMaterial } from 'three';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false, server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
try {
  const { RoadGraph } = await server.ssrLoadModule('/src/world/RoadGraph.ts');
  const { computeChunkLots, buildBuildingChunk, computeChunkBuildingColliders } =
    await server.ssrLoadModule('/src/world/BuildingGenerator.ts');
  const { EXTENT, CHUNK_SIZE } = await server.ssrLoadModule('/src/core/Config.ts');
  const limit = Math.ceil(EXTENT / CHUNK_SIZE);
  const material = new MeshBasicMaterial();
  const lamps = new MeshBasicMaterial({ vertexColors: true });
  const mats = new Proxy({
    lampHeadMat: lamps,
    facadeMats: new Proxy({}, { get: () => material }),
    archFacadeMats: new Proxy({}, { get: () => material }),
    neonBillboardMats: [material],
  }, { get: (obj, key) => obj[key] ?? material });
  const graph = new RoadGraph(), digest = createHash('sha256');
  const districts = new Set();
  let chunks = 0, buildings = 0, panels = 0, strayHouses = 0, coastalVillas = 0;
  for (let i = -limit; i < limit; i++) {
    for (let j = -limit; j < limit; j++) {
      const lots = computeChunkLots(i, j, graph);
      const { colliders, group, disposables } = buildBuildingChunk(i, j, graph, mats);
      assert.deepEqual(colliders, computeChunkBuildingColliders(i, j, graph));
      digest.update(JSON.stringify([i, j, lots, colliders]));
      chunks++;
      buildings += lots.length;
      for (const lot of lots) {
        districts.add(lot.district);
        if (lot.archetype === 8) {
          if (lot.district === 'waterfront' && lot.x < -2100) coastalVillas++;
          else strayHouses++;
        }
      }
      for (const obj of group.children) {
        if (obj.material !== lamps) continue;
        const { position, color, uv, normal } = obj.geometry.attributes;
        assert.equal(position.count, uv.count);
        assert.equal(position.count, color.count);
        assert.ok(position.array.every(Number.isFinite));
        assert.ok(uv.array.every(n => n >= 0 && n <= 1));
        for (let n = 0; n < uv.count; n += 6) {
          if (uv.getX(n) === uv.getX(n+1)) continue; // flat swatch
          const dx = position.getX(n+1) - position.getX(n);
          const dz = position.getZ(n+1) - position.getZ(n);
          assert.ok(uv.getX(n+1) > uv.getX(n) && uv.getY(n+2) > uv.getY(n));
          assert.ok(dx * normal.getZ(n) - dz * normal.getX(n) > 0, 'mirrored sign');
          assert.ok(position.getY(n) > 0, 'panel below ground');
          panels++;
        }
      }
      for (const geo of disposables) geo.dispose();
    }
  }
  const hex = digest.digest('hex');
  assert.equal(hex, '382fb8b9ae299045e99247209a7a5f1b8259e497e0360852d787ef492febdf2d');
  assert.equal(strayHouses, 0, 'No suburban houses allowed outside West Coastal Beachfront');
  assert.ok(coastalVillas > 0, 'West Coastal Beachfront villas missing');
  assert.equal(districts.size, 6);
  assert.ok(panels > 0);
  console.log({ chunks, buildings, panels, districts: districts.size, strayHouses, coastalVillas, digest: hex });
  lamps.dispose();
  material.dispose();
} finally {
  await server.close();
}
