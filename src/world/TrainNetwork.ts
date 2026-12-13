// Multi-Line Live Shanghai Rail, Metro, Coastal Tram & Industrial Cargo Train Network.
// Builds 4 full visible railway routes (twin steel rails, concrete viaducts, support piers
// cleanly placed at block midpoints off asphalt, overhead glass Metro Stations) and animates
// 6 articulated multi-car trains continuously across the 6x6 km city!

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mergeStaticGroupByMaterial } from '../utils/MergeByMaterial';
import type { EnvironmentMaterials } from './Materials';
import type { Aabb } from '../types';

export interface ActiveTrain {
  group: THREE.Group;
  axis: 'x' | 'z';
  fixed: number;
  y: number;
  min: number;
  max: number;
  speed: number;
  phase: number;
}

export class TrainNetwork {
  readonly group = new THREE.Group();
  readonly trains: ActiveTrain[] = [];
  readonly colliders: Aabb[] = [];
  readonly coveredZones: Aabb[] = [];

  build(mats: EnvironmentMaterials): void {
    const deckGeos: THREE.BufferGeometry[] = [];
    const railGeos: THREE.BufferGeometry[] = [];
    const pierGeos: THREE.BufferGeometry[] = [];
    const stationGlassGeos: THREE.BufferGeometry[] = [];
    const accentGeos: THREE.BufferGeometry[] = [];

    const addViaductLine = (
      axis: 'x' | 'z',
      fixed: number,
      y: number,
      minC: number,
      maxC: number,
      width: number,
      stationCoords: number[]
    ) => {
      const len = maxC - minC;
      const mid = (minC + maxC) * 0.5;
      // Concrete viaduct deck slab
      const deck = axis === 'x'
        ? new THREE.BoxGeometry(len, 1.5, width)
        : new THREE.BoxGeometry(width, 1.5, len);
      deck.translate(axis === 'x' ? mid : fixed, y - 0.75, axis === 'x' ? fixed : mid);
      deckGeos.push(deck);

      // Twin parallel steel running rails on top of the viaduct deck (2 tracks for opposing trains!)
      for (const trackOff of [-width * 0.26, width * 0.26]) {
        for (const gauge of [-0.72, 0.72]) {
          const r = axis === 'x'
            ? new THREE.BoxGeometry(len, 0.16, 0.14)
            : new THREE.BoxGeometry(0.14, 0.16, len);
          r.translate(
            axis === 'x' ? mid : fixed + trackOff + gauge,
            y + 0.08,
            axis === 'x' ? fixed + trackOff + gauge : mid
          );
          railGeos.push(r);
        }
      }

      // Subtle edge safety parapet trim + glowing architectural underside LED rail
      for (const s of [-1, 1]) {
        const edge = axis === 'x'
          ? new THREE.BoxGeometry(len, 0.65, 0.24)
          : new THREE.BoxGeometry(0.24, 0.65, len);
        edge.translate(
          axis === 'x' ? mid : fixed + s * (width * 0.5 - 0.12),
          y + 0.32,
          axis === 'x' ? fixed + s * (width * 0.5 - 0.12) : mid
        );
        deckGeos.push(edge);

        const bellyGlow = axis === 'x'
          ? new THREE.BoxGeometry(len, 0.18, 0.16)
          : new THREE.BoxGeometry(0.16, 0.18, len);
        bellyGlow.translate(
          axis === 'x' ? mid : fixed + s * (width * 0.46),
          y - 1.48,
          axis === 'x' ? fixed + s * (width * 0.46) : mid
        );
        accentGeos.push(bellyGlow);
      }

      // Concrete T-piers placed STRICTLY at block midpoints (odd multiples of 180m -> NEVER on 360m roads!)
      const firstPier = Math.ceil((minC + 90) / 360) * 360 - 180;
      for (let c = firstPier; c <= maxC - 90; c += 360) {
        const px = axis === 'x' ? c : fixed;
        const pz = axis === 'x' ? fixed : c;
        const col = new THREE.BoxGeometry(2.6, y - 1.4, 2.6);
        col.translate(px, (y - 1.4) * 0.5, pz);
        pierGeos.push(col);
        const cap = axis === 'x'
          ? new THREE.BoxGeometry(3.2, 1.2, width + 0.6)
          : new THREE.BoxGeometry(width + 0.6, 1.2, 3.2);
        cap.translate(px, y - 1.9, pz);
        pierGeos.push(cap);
        this.colliders.push({ minX: px - 1.5, maxX: px + 1.5, minZ: pz - 1.5, maxZ: pz + 1.5 });
      }

      // Elevated Modern Glass Metro Stations along the rail line!
      for (const sc of stationCoords) {
        const sx = axis === 'x' ? sc : fixed;
        const sz = axis === 'x' ? fixed : sc;
        const stLen = 68, stW = width + 7.5;
        const canopy = axis === 'x'
          ? new THREE.BoxGeometry(stLen, 0.7, stW)
          : new THREE.BoxGeometry(stW, 0.7, stLen);
        canopy.translate(sx, y + 6.4, sz);
        stationGlassGeos.push(canopy);
        for (const s of [-1, 1]) {
          const plat = axis === 'x'
            ? new THREE.BoxGeometry(stLen, 0.9, 2.8)
            : new THREE.BoxGeometry(2.8, 0.9, stLen);
          plat.translate(
            axis === 'x' ? sx : sx + s * (width * 0.5 + 1.4),
            y + 0.45,
            axis === 'x' ? sz + s * (width * 0.5 + 1.4) : sz
          );
          deckGeos.push(plat);
          const glow = axis === 'x'
            ? new THREE.BoxGeometry(stLen * 0.92, 0.24, 0.22)
            : new THREE.BoxGeometry(0.22, 0.24, stLen * 0.92);
          glow.translate(
            axis === 'x' ? sx : sx + s * (stW * 0.5 - 0.2),
            y + 6.0,
            axis === 'x' ? sz + s * (stW * 0.5 - 0.2) : sz
          );
          accentGeos.push(glow);
        }
      }

      // Register viaduct underside as helicopter LOS cover
      if (axis === 'x') {
        this.coveredZones.push({ minX: minC, maxX: maxC, minZ: fixed - width * 0.6, maxZ: fixed + width * 0.6 });
      } else {
        this.coveredZones.push({ minX: fixed - width * 0.6, maxX: fixed + width * 0.6, minZ: minC, maxZ: maxC });
      }
    };

    // ------------------------------------------------------------------
    // 4 VISIBLE SHANGHAI RAIL ROUTES across the 6x6 km city!
    // ------------------------------------------------------------------
    // LINE 1: Shanghai Pudong Maglev Express (Elevated E-W at z = -540 — block-centered, clears all 360m roads!)
    addViaductLine('x', -540, 17.5, -2420, 2420, 8.6, [-1620, 180, 1620]);

    // LINE 2: Puxi–Waterfront North-South Metro Line (Elevated N-S at x = -1260 — runs right along Downtown & Waterfront!)
    addViaductLine('z', -1260, 15.8, -2420, 2180, 8.2, [-1620, -180, 1260]);

    // LINE 3: Northern Expressway High-Speed Sky-Rail (Elevated E-W at z = +1260 — spans Waterfront -> Expressway -> Lockdown!)
    addViaductLine('x', 1260, 17.5, -2300, 2300, 8.4, [-1260, 540, 1620]);

    // LINE 4: East Port Industrial Elevated Freight Rail Trestle (N-S at x = +2340 — Industrial -> Lockdown freight line!)
    addViaductLine('z', 2340, 11.2, -2380, 1940, 6.2, [-1260, 180]);

    // Merge all static viaduct geometry into just 5 batched draw calls for the ENTIRE 6km rail network!
    if (deckGeos.length > 0) {
      const m = new THREE.Mesh(mergeGeometries(deckGeos)!, mats.concreteMat);
      m.frustumCulled = false; this.group.add(m);
    }
    if (railGeos.length > 0) {
      const m = new THREE.Mesh(mergeGeometries(railGeos)!, mats.railSteelMat);
      m.frustumCulled = false; this.group.add(m);
    }
    if (pierGeos.length > 0) {
      const m = new THREE.Mesh(mergeGeometries(pierGeos)!, mats.barrierConcreteMat);
      m.frustumCulled = false; this.group.add(m);
    }
    if (stationGlassGeos.length > 0) {
      const m = new THREE.Mesh(mergeGeometries(stationGlassGeos)!, mats.glassSkyMat);
      m.frustumCulled = false; this.group.add(m);
    }
    if (accentGeos.length > 0) {
      const m = new THREE.Mesh(mergeGeometries(accentGeos)!, mats.neonCyan);
      m.frustumCulled = false; this.group.add(m);
    }

    // ------------------------------------------------------------------
    // 6 LIVE ARTICULATED MULTI-CAR TRAINS RUNNING ACROSS ALL 4 LINES!
    // ------------------------------------------------------------------
    const makePassengerTrain = (cars: number, bodyHex: number, stripeMat: THREE.Material, winMat: THREE.Material): THREE.Group => {
      const tg = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: bodyHex, metalness: 0.68, roughness: 0.26, envMapIntensity: 1.1 });
      const carL = 14.2, gap = 0.9;
      const totalL = cars * carL + (cars - 1) * gap;

      for (let i = 0; i < cars; i++) {
        const cx = -totalL * 0.5 + carL * 0.5 + i * (carL + gap);
        const body = new THREE.Mesh(new THREE.BoxGeometry(carL, 2.85, 2.8), bodyMat); body.position.set(cx, 1.6, 0);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(carL * 0.94, 0.34, 2.3), mats.darkSteelMat); roof.position.set(cx, 3.12, 0);
        const win = new THREE.Mesh(new THREE.BoxGeometry(carL * 0.84, 0.85, 2.86), winMat); win.position.set(cx, 1.92, 0);
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(carL * 0.96, 0.22, 2.88), stripeMat); stripe.position.set(cx, 1.02, 0);
        tg.add(body, roof, win, stripe);
        if (i < cars - 1) {
          const coupler = new THREE.Mesh(new THREE.BoxGeometry(gap + 0.3, 2.3, 2.1), mats.darkSteelMat);
          coupler.position.set(cx + carL * 0.5 + gap * 0.5, 1.5, 0);
          tg.add(coupler);
        }
      }
      // Aerodynamic sloped front/rear bullet nose cones + bright LED headlights & red taillights
      for (const dir of [-1, 1]) {
        const nose = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.15, 2.6), bodyMat);
        nose.position.set(dir * (totalL * 0.5 + 1.8), 1.32, 0);
        nose.rotation.z = -dir * 0.24;
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 2.0), dir > 0 ? mats.neonWhite : mats.neonCrimson);
        lamp.position.set(dir * (totalL * 0.5 + 3.6), 1.15, 0);
        tg.add(nose, lamp);
      }
      return tg;
    };

    const makeCargoFreightTrain = (): THREE.Group => {
      const tg = new THREE.Group();
      const locoMat = new THREE.MeshStandardMaterial({ color: 0x3b4454, metalness: 0.55, roughness: 0.46 });
      const loco = new THREE.Mesh(new THREE.BoxGeometry(16, 3.8, 3.0), locoMat); loco.position.set(42, 2.1, 0);
      const cabWin = new THREE.Mesh(new THREE.BoxGeometry(4.5, 1.1, 3.08), mats.neonGold); cabWin.position.set(47, 3.1, 0);
      const headLight = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.6, 1.8), mats.neonWhite); headLight.position.set(50.1, 1.8, 0);
      tg.add(loco, cabWin, headLight);

      const cols = [0x8c2f2f, 0x285484, 0xaa7428, 0x24665c, 0x5c3a28, 0x3a485a];
      for (let i = 0; i < 6; i++) {
        const cx = 24 - i * 14.5;
        const bed = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.65, 2.9), mats.darkSteelMat); bed.position.set(cx, 0.8, 0);
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(12.2, 2.9, 2.6),
          new THREE.MeshStandardMaterial({ color: cols[i % cols.length], metalness: 0.4, roughness: 0.58 })
        );
        box.position.set(cx, 2.55, 0);
        tg.add(bed, box);
      }
      return tg;
    };

    // Spawn 6 live trains on their parallel tracks (each train batched by material -> ~5 draw calls/train!)
    const addTrain = (tg: THREE.Group, axis: 'x' | 'z', fixed: number, y: number, min: number, max: number, speed: number, phase: number) => {
      mergeStaticGroupByMaterial(tg);
      this.group.add(tg);
      this.trains.push({ group: tg, axis, fixed, y, min, max, speed, phase });
    };

    // Line 1: Twin Shanghai Maglev Bullet Trains (Eastbound + Westbound on parallel tracks)
    addTrain(makePassengerTrain(6, 0xd8e2ee, mats.neonCyan, mats.neonWhite), 'x', -540 - 2.2, 17.5, -2360, 2360, 106, 0.18);
    addTrain(makePassengerTrain(6, 0xd0dce8, mats.neonBlue, mats.neonWhite), 'x', -540 + 2.2, 17.5, -2360, 2360, -98, 0.66);

    // Line 2: Twin Puxi–Waterfront Metro Commuter Trains (Northbound + Southbound!)
    addTrain(makePassengerTrain(5, 0xc2ccd8, mats.neonAmber, mats.neonGold), 'z', -1260 - 2.1, 15.8, -2360, 2120, 68, 0.12);
    addTrain(makePassengerTrain(5, 0xc2ccd8, mats.neonMagenta, mats.neonGold), 'z', -1260 + 2.1, 15.8, -2360, 2120, -64, 0.58);

    // Line 3: Northern Expressway High-Speed Sky-Train
    addTrain(makePassengerTrain(5, 0xd4e0ee, mats.neonCyan, mats.neonWhite), 'x', 1260 - 2.1, 17.5, -2240, 2240, 92, 0.42);

    // Line 4: East Port Heavy Cargo Freight Train (Diesel Locomotive + 6 Container Cars!)
    addTrain(makeCargoFreightTrain(), 'z', 2340, 11.2, -2300, 1880, 42, 0.30);
  }

  update(time: number): void {
    for (let i = 0; i < this.trains.length; i++) {
      const tr = this.trains[i];
      const span = tr.max - tr.min;
      const u = (((tr.phase + (time * tr.speed) / span) % 1) + 1) % 1;
      const pos = tr.min + u * span;
      if (tr.axis === 'x') {
        tr.group.position.set(pos, tr.y, tr.fixed);
        tr.group.rotation.y = tr.speed >= 0 ? 0 : Math.PI;
      } else {
        tr.group.position.set(tr.fixed, tr.y, pos);
        tr.group.rotation.y = tr.speed >= 0 ? -Math.PI / 2 : Math.PI / 2;
      }
    }
  }
}
