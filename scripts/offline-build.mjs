/** Bundle the local Vite build for offline Chrome. Run after npm run build. */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import assert from 'node:assert/strict';

const out = process.argv[2] || 'local-phase3/NoEscape-Phase3.html';
const read = file => readFileSync('dist/' + file, 'utf8');
let html = read('index.html').replace(/<link [^>]*https:\/\/fonts\.[^>]+>/g, '');
html = html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (_, file) => {
  let js = read(file);
  for (const asset of readdirSync('dist', { recursive: true })) {
    const mime = asset.endsWith('.jpg') ? 'image/jpeg' : asset.endsWith('.glb') ? 'model/gltf-binary' : null;
    if (!mime) continue;
    const ref = './' + asset.replaceAll('\\', '/');
    if (js.includes(ref)) js = js.replaceAll(ref, 'data:' + mime + ';base64,' + readFileSync('dist/' + asset).toString('base64'));
  }
  assert(!js.includes('</script>') && !js.includes('./models/'));
  return '<script type="module">' + js + '</script>';
}).replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/, (_, file) => '<style>' + read(file) + '</style>');
assert(!html.includes('crossorigin src=') && html.includes('data:image/jpeg;base64,'));
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log('Offline build ready', out);
