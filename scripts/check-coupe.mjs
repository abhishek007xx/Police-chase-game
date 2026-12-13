// Validate the real Blender export with the same loader the game uses.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Box3 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { createServer } from 'vite';

const file = await readFile('public/models/coupe.glb');
const { scene } = await new GLTFLoader().parseAsync(
  file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength), ''
);
const surfaces = ['Paint', 'Tint', 'Grille', 'Brake', 'Headlight', 'Alloy', 'Neon', 'Carbon', 'Indigo'];
let triangles = 0;
for (const name of surfaces) {
  const mesh = scene.getObjectByName(name);
  assert(mesh?.isMesh && mesh.material.name === name, name);
  const { position, normal } = mesh.geometry.attributes;
  assert(position.count >= 3 && normal.count === position.count);
  assert(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite));
  triangles += (mesh.geometry.index?.count ?? position.count) / 3;
}
assert(triangles <= 25000);
const bounds = new Box3().setFromObject(scene);
assert(bounds.min.y > 0 && bounds.max.y < 1.6 && bounds.max.y > 1.25);
assert(bounds.min.x > -1.33 && bounds.max.x < 1.33);
assert(bounds.min.z > -2.67 && bounds.max.z < 2.67);
assert(new Box3().setFromObject(scene.getObjectByName('Headlight')).min.z > 2.45);
assert(new Box3().setFromObject(scene.getObjectByName('Brake')).max.z < 0);
console.log('Coupe verified', surfaces.length, 'surfaces,', triangles, 'triangles');

// Old browser and desktop settings must never re-enable camera vibration.
const vite = await createServer({
  configFile: false, server: { middlewareMode: true, watch: null, hmr: false },
  optimizeDeps: { noDiscovery: true }, appType: 'custom',
});
try {
  const { loadSettings, saveSettings } = await vite.ssrLoadModule('/src/core/Storage.ts');
  const { CAM_DEFS } = await vite.ssrLoadModule('/src/core/Config.ts');
  const legacy = { shake: 100, sfxVol: 64, reducedFlash: true };
  let browser = legacy, disk = { settings: legacy, records: { bestScore: 8765 } };
  globalThis.localStorage = {
    getItem: () => JSON.stringify(browser),
    setItem: (_, value) => { browser = JSON.parse(value); },
  };
  const verify = settings => {
    assert(!('shake' in settings));
    assert.equal(settings.sfxVol, 64);
    assert.equal(settings.reducedFlash, true);
  };
  verify(loadSettings());
  saveSettings(legacy);
  verify(browser);
  globalThis.window = { desktopAPI: {
    isDesktop: true, readSaveSync: () => disk, writeSaveSync: value => { disk = value; return true; },
  } };
  verify(loadSettings());
  saveSettings(legacy);
  verify(disk.settings);
  assert.equal(disk.records.bestScore, 8765);
  assert(Object.values(CAM_DEFS).every(cam => !('shakeMul' in cam)));
  for (const file of ['src/Game.ts', 'index.html', 'src/ui/UI.ts']) {
    assert.doesNotMatch(await readFile(file, 'utf8'), /\btrauma\b|shakeAmp|set-shake|settings\.shake/);
  }
  console.log('Camera and legacy settings verified');
} finally {
  await vite.close();
}
