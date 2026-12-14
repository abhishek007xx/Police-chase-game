// Vast shimmering Open Ocean, Golden Sandy Beaches (West Coast & North Harbor),
// Coastal Boardwalk Promenade, Tropical Beach Palms, 4 Illuminated Wooden Ocean Piers,
// and Beachfront Cabanas — keeping the western ocean horizon 100% open & panoramic!

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { hash01 } from '../utils/math';
import type { EnvironmentMaterials } from './Materials';

export function buildCoastAndBeach(parent: THREE.Group, mats: EnvironmentMaterials): void {
  const g = new THREE.Group();

  // 1. VAST OPEN OCEAN stretching cleanly from West Coastal Seawall (-2774) & North Beach (+2520) to moonlit horizon!
  const westOcean = new THREE.Mesh(new THREE.PlaneGeometry(3600, 10800), mats.oceanMat);
  westOcean.rotation.x = -Math.PI / 2;
  westOcean.position.set(-4574, -0.02, 400);
  westOcean.frustumCulled = false;

  const northOcean = new THREE.Mesh(new THREE.PlaneGeometry(5200, 3400), mats.oceanMat);
  northOcean.rotation.x = -Math.PI / 2;
  northOcean.position.set(-2200, -0.025, 4220);
  northOcean.frustumCulled = false;

  // Grounded Coastal Oceanfront Seawall cleanly separating the Outer Ring Coastal Highway (-2760) from ocean surf!
  const coastSeawall = new THREE.Mesh(
    new THREE.BoxGeometry(5.5, 2.2, 5400),
    new THREE.MeshStandardMaterial({ color: 0x1a202a, metalness: 0.14, roughness: 0.65 })
  );
  coastSeawall.position.set(-2776, 0.55, -140);
  coastSeawall.matrixAutoUpdate = false;
  coastSeawall.updateMatrix();

  g.add(westOcean, northOcean, coastSeawall);

  // 1b. Sculpted Blender 5.3.1 Volcanic Coastal Sea-Rock Riprap Boulders lining the crashing ocean surf (1 draw call!)
  if (typeof window !== 'undefined') {
    new GLTFLoader().load('./models/realistic_waterfalls.glb', (gltf) => {
      let rockGeo: THREE.BufferGeometry | null = null;
      gltf.scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.name === 'Coastal_Rocks' && obj.geometry) {
          rockGeo = obj.geometry;
        }
      });
      if (!rockGeo) return;
      const spots: { x: number; z: number; rot: number; sx: number; sy: number; sz: number }[] = [];
      for (let z = -2580; z <= 2380; z += 92) {
        if (Math.abs(z + 1800) < 28 || Math.abs(z + 540) < 28 || Math.abs(z - 720) < 28 || Math.abs(z - 1800) < 28) continue;
        spots.push({
          x: -2784 - hash01(z * 0.19) * 14,
          z: z + (hash01(z * 0.31) - 0.5) * 24,
          rot: hash01(z * 0.47) * Math.PI * 2,
          sx: 0.9 + hash01(z * 0.13) * 0.85,
          sy: 0.75 + hash01(z * 0.59) * 0.75,
          sz: 0.9 + hash01(z * 0.71) * 0.85,
        });
      }
      for (let x = -2700; x <= -480; x += 110) {
        if (Math.abs(x + 1620) < 32) continue;
        spots.push({
          x: x + (hash01(x * 0.23) - 0.5) * 26,
          z: 2528 + hash01(x * 0.37) * 16,
          rot: hash01(x * 0.61) * Math.PI * 2,
          sx: 0.95 + hash01(x * 0.17) * 0.80,
          sy: 0.75 + hash01(x * 0.43) * 0.70,
          sz: 0.95 + hash01(x * 0.79) * 0.80,
        });
      }
      const rockMat = new THREE.MeshStandardMaterial({
        color: 0x1d2530, metalness: 0.06, roughness: 0.62, envMapIntensity: 0.42,
      });
      const inst = new THREE.InstancedMesh(rockGeo, rockMat, spots.length);
      inst.layers.set(1);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
      const up = new THREE.Vector3(0, 1, 0);
      for (let i = 0; i < spots.length; i++) {
        const s = spots[i];
        q.setFromAxisAngle(up, s.rot);
        m4.compose(v.set(s.x, 0.0, s.z), q, sc.set(s.sx, s.sy, s.sz));
        inst.setMatrixAt(i, m4);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = false;
      inst.matrixAutoUpdate = false;
      inst.updateMatrix();
      g.add(inst);
    }, undefined, () => { /* graceful fallback */ });
  }

  // 2. GOLDEN SANDY BEACHES sloping smoothly into the frothy shoreline surf!
  // West Coast Sandy Beach (runs along x = -2740..-2550 from South -2850 to North +2560 right beside the West Coastal Highway!)
  const westBeach = new THREE.Mesh(new THREE.PlaneGeometry(210, 5500), mats.sandMat);
  westBeach.rotation.x = -Math.PI / 2;
  westBeach.rotation.z = 0;
  // Gentle beach slope descending toward the ocean (-X)
  westBeach.position.set(-2645, 0.08, -140);
  westBeach.frustumCulled = false;

  // North Waterfront Sandy Beach (runs along z = +2360..+2550, x = -2650..-440!)
  const northBeach = new THREE.Mesh(new THREE.PlaneGeometry(2240, 210), mats.sandMat);
  northBeach.rotation.x = -Math.PI / 2;
  northBeach.position.set(-1540, 0.08, 2455);
  northBeach.frustumCulled = false;

  // Timber Coastal Boardwalk Promenade separating the city coastal road from the sandy beach!
  const westWalk = new THREE.Mesh(new THREE.BoxGeometry(10, 0.35, 5350), mats.woodMat);
  westWalk.position.set(-2548, 0.18, -140);
  const northWalk = new THREE.Mesh(new THREE.BoxGeometry(2120, 0.35, 10), mats.woodMat);
  northWalk.position.set(-1520, 0.18, 2356);

  g.add(westBeach, northBeach, westWalk, northWalk);

  // 3. 4 ILLUMINATED WOODEN OCEAN PIERS jutting out over the surf + warm pier lanterns & cabanas!
  const pierGeos: THREE.BufferGeometry[] = [];
  const postGeos: THREE.BufferGeometry[] = [];
  const lanternGeos: THREE.BufferGeometry[] = [];
  const cabanaRoofGeos: THREE.BufferGeometry[] = [];

  const westPierZs = [-1800, -540, 720, 1800];
  for (const pz of westPierZs) {
    // Main timber pier deck extending 135m cleanly out past the coastal seawall (-2774 -> -2905)
    const deck = new THREE.BoxGeometry(135, 0.6, 12);
    deck.translate(-2840, 1.8, pz);
    pierGeos.push(deck);
    // T-shaped observation platform at ocean end
    const endDeck = new THREE.BoxGeometry(18, 0.65, 28);
    endDeck.translate(-2908, 1.82, pz);
    pierGeos.push(endDeck);

    // Timber pilings plunging into the waves + warm brass pier lantern posts
    for (let px = -2785; px >= -2905; px -= 20) {
      for (const s of [-1, 1]) {
        const piling = new THREE.CylinderGeometry(0.32, 0.38, 4.6, 6);
        piling.translate(px, 0.2, pz + s * 5.2);
        postGeos.push(piling);
        const lamp = new THREE.BoxGeometry(0.38, 0.52, 0.38);
        lamp.translate(px, 3.6, pz + s * 5.2);
        lanternGeos.push(lamp);
      }
    }
    // Beachfront timber pavilion cabana on the sandy shore beside each pier!
    const cabPost = new THREE.BoxGeometry(8, 3.6, 8);
    cabPost.translate(-2605, 1.8, pz + 24);
    postGeos.push(cabPost);
    const cabRoof = new THREE.ConeGeometry(7.2, 2.8, 4);
    cabRoof.rotateY(Math.PI / 4);
    cabRoof.translate(-2605, 4.9, pz + 24);
    cabanaRoofGeos.push(cabRoof);
  }

  // North Beach Pier jutting north into the harbor sea at x = -1620
  {
    const deck = new THREE.BoxGeometry(12, 0.6, 130);
    deck.translate(-1620, 1.8, 2525);
    pierGeos.push(deck);
    for (let pz = 2470; pz <= 2585; pz += 22) {
      for (const s of [-1, 1]) {
        const piling = new THREE.CylinderGeometry(0.32, 0.38, 4.6, 6);
        piling.translate(-1620 + s * 5.2, 0.2, pz);
        postGeos.push(piling);
        const lamp = new THREE.BoxGeometry(0.38, 0.52, 0.38);
        lamp.translate(-1620 + s * 5.2, 3.6, pz);
        lanternGeos.push(lamp);
      }
    }
  }

  if (pierGeos.length > 0) g.add(new THREE.Mesh(mergeGeometries(pierGeos)!, mats.woodMat));
  if (postGeos.length > 0) g.add(new THREE.Mesh(mergeGeometries(postGeos)!, mats.trunkMat));
  if (cabanaRoofGeos.length > 0) g.add(new THREE.Mesh(mergeGeometries(cabanaRoofGeos)!, mats.heritageStoneMat));
  if (lanternGeos.length > 0) g.add(new THREE.Mesh(mergeGeometries(lanternGeos)!, mats.neonGold));

  // 4. 140 INSTANCED COASTAL PALM TREES lining the West & North Sandy Beaches (2 draw calls total!)
  const palmSpots: { x: number; z: number; s: number; rot: number }[] = [];
  for (let z = -2550; z <= 2320; z += 56) {
    palmSpots.push({
      x: -2572 - hash01(z * 0.13) * 38,
      z: z + (hash01(z * 0.29) - 0.5) * 16,
      s: 0.85 + hash01(z * 0.41) * 0.5,
      rot: hash01(z * 0.73) * Math.PI * 2,
    });
  }
  for (let x = -2500; x <= -520; x += 62) {
    palmSpots.push({
      x: x + (hash01(x * 0.19) - 0.5) * 16,
      z: 2380 + hash01(x * 0.37) * 34,
      s: 0.85 + hash01(x * 0.53) * 0.45,
      rot: hash01(x * 0.67) * Math.PI * 2,
    });
  }

  if (palmSpots.length > 0) {
    const s1 = new THREE.CylinderGeometry(0.28, 0.44, 4.4, 6); s1.translate(0, 2.2, 0);
    const s2 = new THREE.CylinderGeometry(0.20, 0.28, 4.4, 6); s2.rotateZ(-0.14); s2.translate(0.3, 6.4, 0);
    const s3 = new THREE.CylinderGeometry(0.15, 0.20, 3.8, 6); s3.rotateZ(-0.24); s3.translate(1.0, 10.1, 0);
    const trunkGeo = mergeGeometries([s1, s2, s3])!;
    const trunks = new THREE.InstancedMesh(trunkGeo, mats.trunkMat, palmSpots.length);

    const fronds: THREE.BufferGeometry[] = [];
    for (let f = 0; f < 6; f++) {
      const blade = new THREE.BoxGeometry(0.75, 0.11, 4.6);
      blade.rotateX(0.32); blade.translate(0, -0.45, 2.15);
      blade.rotateY((f / 6) * Math.PI * 2);
      blade.translate(1.42, 11.9, 0);
      fronds.push(blade);
    }
    const crowns = new THREE.InstancedMesh(mergeGeometries(fronds)!, mats.foliageMat, palmSpots.length);

    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < palmSpots.length; i++) {
      const p = palmSpots[i];
      q.setFromAxisAngle(up, p.rot);
      m4.compose(v.set(p.x, 0.05, p.z), q, sc.set(p.s, p.s, p.s));
      trunks.setMatrixAt(i, m4);
      crowns.setMatrixAt(i, m4);
    }
    trunks.instanceMatrix.needsUpdate = crowns.instanceMatrix.needsUpdate = true;
    trunks.frustumCulled = crowns.frustumCulled = false;
    g.add(trunks, crowns);
  }

  parent.add(g);
}
