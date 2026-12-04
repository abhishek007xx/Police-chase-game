// Instanced rendering for the police army (body + cabin + flashing lightbar
// + push bar + side glow band), drones, blob shadows, and the bespoke
// extruded-wedge player supercar with drift-reactive lighting.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { POLICE_TYPES, POLICE_POOL_CAP } from '../core/Config';
import type { PoliceType } from '../types';
import type { PoliceEnt, DroneState, HeliState, SpikeStrip, TrafficEnt } from '../types';

const BODY_COLOR = new THREE.Color(0x141d33);
const WRECK_COLOR = new THREE.Color(0x11141a);
// HDR (>1) colors so the lightbar clears the bloom threshold
const RED = new THREE.Color(2.6, 0.25, 0.45);
const BLUE = new THREE.Color(0.35, 0.95, 3.2);
const OFF = new THREE.Color(0.1, 0.12, 0.16);

// civilian paint palette (module constants, no per-frame allocation)
const CIV_PAINTS = [
  new THREE.Color(0x11333c), // teal
  new THREE.Color(0x2a2140), // purple
  new THREE.Color(0x22252c), // graphite
  new THREE.Color(0x453622), // amber
  new THREE.Color(0x1a2a44), // steel blue
  new THREE.Color(0x3a1a24), // oxide red
];
const CIV_UC = new THREE.Color(0x9aa3ad);   // unmarked: light gray
const CIV_WRECK = new THREE.Color(0x14161a);
const CIV_TAIL_DIM = new THREE.Color(0.55, 0.09, 0.12);
const CIV_TAIL_BRIGHT = new THREE.Color(2.0, 0.18, 0.22);
const CIV_TAIL_OFF = new THREE.Color(0.06, 0.05, 0.05);
const BAND_ON = new THREE.Color(1.15, 1.3, 1.5);
const BAND_OFF = new THREE.Color(0.06, 0.07, 0.09);

// per-type wheel dims: [radius, halfWidth]. Axle x-offset is computed from
// the body width (+ poke) so tires visibly protrude and read as wheels.
const WHEEL_DIM: Record<PoliceType, [number, number]> = {
  SEDAN: [0.42, 0.19],
  INTERCEPTOR: [0.42, 0.19],
  SUV: [0.56, 0.22],
  SUPER: [0.42, 0.18],
  TRUCK: [0.62, 0.26],
};

// colored box helper (vertex colors) for merged light geometries
function cbox(w: number, h: number, d: number, x: number, y: number, z: number, r: number, g: number, b: number): THREE.BoxGeometry {
  const geo = new THREE.BoxGeometry(w, h, d);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.translate(x, y, z);
  return geo;
}

export class VehicleMeshes {
  private bodies = new Map<PoliceType, THREE.InstancedMesh>();
  private cabins = new Map<PoliceType, THREE.InstancedMesh>();
  private bars = new Map<PoliceType, THREE.InstancedMesh>();
  private pushes = new Map<PoliceType, THREE.InstancedMesh>();
  private bands = new Map<PoliceType, THREE.InstancedMesh>();
  private lights = new Map<PoliceType, THREE.InstancedMesh>();
  private wheelsMesh!: THREE.InstancedMesh;
  private freeSlots = new Map<PoliceType, number[]>();
  private lastSyncT = 0;
  private tmpE = new THREE.Euler(0, 0, 0, 'YXZ');

  private drones!: THREE.InstancedMesh;
  private shadows!: THREE.InstancedMesh;
  private shadowM4 = new THREE.Matrix4();
  private tmpM4 = new THREE.Matrix4();
  private tmpQ = new THREE.Quaternion();
  private tmpP = new THREE.Vector3();
  private tmpS = new THREE.Vector3(1, 1, 1);
  private tmpQ2 = new THREE.Quaternion();
  private up = new THREE.Vector3(0, 1, 0);
  private flat = new THREE.Vector3(0, 0, 1);

  // player car visuals
  playerGroup: THREE.Group;
  private pWheels: THREE.Mesh[] = [];
  private pHeadSpots: THREE.SpotLight[] = [];
  private pBrakeMat!: THREE.MeshStandardMaterial;
  private pHeadMat!: THREE.MeshStandardMaterial;
  private pStripMat!: THREE.MeshBasicMaterial;
  private pNitroMat!: THREE.MeshBasicMaterial;
  private pUnderMat!: THREE.MeshBasicMaterial;
  private pBrakeGlow!: THREE.Sprite;
  private pFlames: THREE.Mesh[] = [];

  // helicopter
  heliGroup: THREE.Group;
  private heliRotor!: THREE.Mesh;
  private heliTailRotor!: THREE.Mesh;
  private heliStrip!: THREE.Mesh;
  private heliSpot!: THREE.SpotLight;
  private heliCone!: THREE.Mesh;
  heliLightOn = false;

  // spike strips (deployable tire-shredder lines)
  private spikeMesh!: THREE.InstancedMesh;
  private freeSpikeSlots: number[] = [];
  private spikeQ = new THREE.Quaternion();

  // civilian traffic (body + cabin + tail glow, instanced paint)
  private civBody!: THREE.InstancedMesh;
  private civCabin!: THREE.InstancedMesh;
  private civTail!: THREE.InstancedMesh;
  private civWheelSpin = 0;

  constructor(scene: THREE.Scene) {
    this.buildPolice(scene);
    this.buildDrones(scene);
    this.buildShadows(scene);
    this.buildSpikes(scene);
    this.buildTraffic(scene);
    this.playerGroup = this.buildPlayer(scene);
    this.heliGroup = this.buildHeli(scene);
  }

  // ------------------------------------------------------------------
  private buildPolice(scene: THREE.Scene): void {
    const types: PoliceType[] = ['SEDAN', 'INTERCEPTOR', 'SUV', 'SUPER', 'TRUCK'];
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.7, roughness: 0.32, envMapIntensity: 0.7,
    });
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x3a4356, metalness: 0.35, roughness: 0.5, emissive: 0x1a2233, emissiveIntensity: 0.5,
    });
    const barMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); // per-instance color
    const lightMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true });
    const pushMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d14, metalness: 0.8, roughness: 0.45,
    });
    const bandMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); // per-instance color

    for (const t of types) {
      const def = POLICE_TYPES[t];
      const cap = POLICE_POOL_CAP[t];
      // NOTE: geometries are translated so the car sits ON the ground (y=0).
      // LIFT keeps the underside above the wheel line so tires are visible.
      const LIFT = 0.42;
      // body: lower volume from LIFT .. LIFT + h*0.72
      const bodyGeo = new THREE.BoxGeometry(def.w, def.h * 0.72, def.l);
      bodyGeo.translate(0, def.h * 0.36 + LIFT, 0);
      const body = new THREE.InstancedMesh(bodyGeo, bodyMat.clone(), cap);
      // cabin: from body top upward
      const cabinGeo = new THREE.BoxGeometry(def.w * 0.82, def.h * 0.45, def.l * 0.4);
      cabinGeo.translate(0, def.h * 0.72 + def.h * 0.225 + LIFT, 0);
      const cabin = new THREE.InstancedMesh(cabinGeo, cabinMat, cap);
      // lightbar on the cabin roof
      const barGeo = new THREE.BoxGeometry(def.w * 0.9, 0.16, 0.42);
      barGeo.translate(0, def.h * 1.17 + 0.08 + LIFT, def.l * 0.12);
      const bar = new THREE.InstancedMesh(barGeo, barMat, cap);
      // front push bar (ram guard)
      const pushGeo = new THREE.BoxGeometry(def.w * 0.68, 0.34, 0.24);
      pushGeo.translate(0, def.h * 0.34 + LIFT, def.l / 2 + 0.1);
      const push = new THREE.InstancedMesh(pushGeo, pushMat, cap);
      // side glow band (pokes out both sides of the body)
      const bandGeo = new THREE.BoxGeometry(def.w + 0.07, 0.1, def.l * 0.52);
      bandGeo.translate(0, def.h * 0.42 + LIFT, -def.l * 0.06);
      const band = new THREE.InstancedMesh(bandGeo, bandMat, cap);

      body.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      band.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);

      // head + tail light geometry (white front pair, red rear pair) - one mesh,
      // vertex colors only (no instanceColor) so all units light up identically
      const lightGeo = mergeGeometries([
        cbox(0.44, 0.13, 0.08, -def.w * 0.34, def.h * 0.46 + 0.42, def.l / 2 + 0.02, 1.7, 1.62, 1.35),
        cbox(0.44, 0.13, 0.08, def.w * 0.34, def.h * 0.46 + 0.42, def.l / 2 + 0.02, 1.7, 1.62, 1.35),
        cbox(0.3, 0.1, 0.06, -def.w * 0.34, def.h * 0.46 + 0.42, -def.l / 2 - 0.02, 1.9, 0.18, 0.25),
        cbox(0.3, 0.1, 0.06, def.w * 0.34, def.h * 0.46 + 0.42, -def.l / 2 - 0.02, 1.9, 0.18, 0.25),
      ])!;
      const lights = new THREE.InstancedMesh(lightGeo, lightMat, cap);
      lights.frustumCulled = false;
      lights.matrixAutoUpdate = false;
      scene.add(lights);
      this.lights.set(t, lights);

      for (const m of [body, cabin, bar, push, band]) {
        m.frustumCulled = false;
        m.matrixAutoUpdate = false;
        scene.add(m);
      }
      this.bodies.set(t, body);
      this.cabins.set(t, cabin);
      this.bars.set(t, bar);
      this.pushes.set(t, push);
      this.bands.set(t, band);
      const slots: number[] = [];
      for (let i = 0; i < cap; i++) slots.push(i);
      this.freeSlots.set(t, slots);
    }

    // ---- shared wheel fleet: one InstancedMesh for every police wheel ----
    const wGeo = new THREE.CylinderGeometry(1, 1, 1, 9);
    wGeo.rotateZ(Math.PI / 2); // axle along local X
    // bright enough to read on dark asphalt (catches neon env reflections)
    const wMat = new THREE.MeshStandardMaterial({
      color: 0x606a7c, metalness: 0.75, roughness: 0.42, envMapIntensity: 1.25,
      emissive: 0x1a2030, emissiveIntensity: 0.55,
    });
    this.wheelsMesh = new THREE.InstancedMesh(wGeo, wMat, 1100);
    this.wheelsMesh.frustumCulled = false;
    this.wheelsMesh.count = 0;
    this.wheelsMesh.matrixAutoUpdate = false;
    scene.add(this.wheelsMesh);
  }

  allocSlot(type: PoliceType): number {
    const slots = this.freeSlots.get(type)!;
    if (slots.length === 0) return -1;
    return slots.pop()!;
  }
  freeSlot(type: PoliceType, slot: number): void {
    this.freeSlots.get(type)!.push(slot);
  }

  // ------------------------------------------------------------------
  // spike strips: flat amber strip with a row of bright steel teeth
  // ------------------------------------------------------------------
  private buildSpikes(scene: THREE.Scene): void {
    // unit geometry: 1m wide (across travel) x 18m long (spanning the road)
    const LEN = 18;
    const parts: THREE.BufferGeometry[] = [];
    parts.push(cbox(1, 0.035, LEN, 0, 0.02, 0, 0.16, 0.14, 0.2)); // dark base plate
    for (let i = 0; i < 15; i++) {
      const off = -LEN / 2 + 0.6 + i * ((LEN - 1.2) / 14);
      const row = (i % 2 === 0) ? -0.3 : 0.3;
      // bright amber steel teeth (HDR so bloom catches them)
      parts.push(cbox(0.1, 0.17, 0.1, row, 0.1, off, 2.4, 1.5, 0.25));
      parts.push(cbox(0.07, 0.1, 0.07, -row, 0.06, off + 0.45, 1.6, 1.1, 0.2));
    }
    const geo = mergeGeometries(parts)!;
    const mat = new THREE.MeshBasicMaterial({ vertexColors: true });
    this.spikeMesh = new THREE.InstancedMesh(geo, mat, 8);
    this.spikeMesh.frustumCulled = false;
    this.spikeMesh.matrixAutoUpdate = false;
    this.spikeMesh.count = 0;
    scene.add(this.spikeMesh);
    for (let i = 0; i < 8; i++) this.freeSpikeSlots.push(i);
  }

  allocSpikeSlot(): number {
    if (this.freeSpikeSlots.length === 0) return -1;
    return this.freeSpikeSlots.pop()!;
  }
  freeSpikeSlot(slot: number): void {
    if (slot >= 0 && slot < 8 && !this.freeSpikeSlots.includes(slot)) this.freeSpikeSlots.push(slot);
  }

  syncSpikes(list: SpikeStrip[]): void {
    let i = 0;
    for (const s of list) {
      if (!s.active || i >= 8) continue;
      // strip spans across the road: heading 0 = spans z (road runs along x)
      this.spikeQ.setFromAxisAngle(this.up, s.heading === 0 ? 0 : Math.PI / 2);
      this.tmpP.set(s.x, 0, s.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.spikeQ, this.tmpS);
      this.spikeMesh.setMatrixAt(i++, this.tmpM4);
    }
    this.spikeMesh.count = i;
    this.spikeMesh.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  syncPolice(list: PoliceEnt[], time: number, reducedFlash: boolean, px = 0, pz = 0): void {
    const counts = new Map<PoliceType, number>();
    for (const t of this.bodies.keys()) counts.set(t, 0);
    const dt = Math.min(0.1, Math.max(0, time - this.lastSyncT));
    this.lastSyncT = time;
    let wheelCount = 0;

    for (const p of list) {
      if (!p.active || p.state === 'GONE') continue;
      const body = this.bodies.get(p.type)!;
      const cabin = this.cabins.get(p.type)!;
      const bar = this.bars.get(p.type)!;
      const push = this.pushes.get(p.type)!;
      const band = this.bands.get(p.type)!;
      const lights = this.lights.get(p.type)!;
      const i = counts.get(p.type)!;
      if (i >= body.instanceMatrix.count) continue;
      counts.set(p.type, i + 1);

      if (p.hidden) {
        const zero = this.tmpM4.makeScale(0.0001, 0.0001, 0.0001);
        body.setMatrixAt(i, zero); cabin.setMatrixAt(i, zero); bar.setMatrixAt(i, zero);
        push.setMatrixAt(i, zero); band.setMatrixAt(i, zero); lights.setMatrixAt(i, zero);
        continue;
      }

      const wrecked = p.state === 'WRECK';
      const tilt = wrecked ? 0.16 : 0;
      this.tmpQ.setFromAxisAngle(this.up, p.heading);
      this.tmpQ2.setFromAxisAngle(this.flat, tilt);
      this.tmpQ.multiply(this.tmpQ2);
      this.tmpP.set(p.x, p.y, p.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      body.setMatrixAt(i, this.tmpM4);
      cabin.setMatrixAt(i, this.tmpM4);
      bar.setMatrixAt(i, this.tmpM4);
      push.setMatrixAt(i, this.tmpM4);
      band.setMatrixAt(i, this.tmpM4);
      lights.setMatrixAt(i, wrecked ? this.tmpM4.makeScale(0.0001, 0.0001, 0.0001) : this.tmpM4);

      // ---- wheels (shared fleet) ----
      const dPlayer = Math.hypot(p.x - px, p.z - pz);
      if (!wrecked && dPlayer < 175 && wheelCount < 1096) {
        const [rad, halfW] = WHEEL_DIM[p.type];
        const axleX = POLICE_TYPES[p.type].w / 2 + 0.02; // poke outside the silhouette
        p.wheelSpin += (p.speed / rad) * dt;
        const sinH = Math.sin(p.heading), cosH = Math.cos(p.heading);
        // front wheels visibly steer toward the AI's target heading when close
        let steer = 0;
        if (dPlayer < 70) {
          let d = p.targetHeading - p.heading;
          while (d > Math.PI) d -= Math.PI * 2;
          while (d < -Math.PI) d += Math.PI * 2;
          steer = Math.max(-0.55, Math.min(0.55, d));
        }
        for (let wI = 0; wI < 4; wI++) {
          const front = wI < 2;
          const lx = (wI % 2 === 0 ? -axleX : axleX);
          const lz = front ? 1.66 : -1.66;
          // local -> world
          const wx = p.x + sinH * lz + cosH * lx;
          const wz = p.z + cosH * lz - sinH * lx;
          this.tmpE.set(p.wheelSpin, p.heading + (front ? steer : 0), 0);
          this.tmpQ.setFromEuler(this.tmpE);
          this.tmpP.set(wx, p.y + rad, wz);
          this.tmpS.set(halfW * 2, rad, rad);
          this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
          this.wheelsMesh.setMatrixAt(wheelCount++, this.tmpM4);
        }
      }

      // instance colors
      if (wrecked) {
        body.setColorAt(i, WRECK_COLOR);
        bar.setColorAt(i, OFF);
        band.setColorAt(i, BAND_OFF);
      } else {
        body.setColorAt(i, BODY_COLOR);
        // flashing lightbar: alternate red / blue
        const rate = reducedFlash ? 2.2 : 7;
        const on = Math.sin(time * rate + p.flashPhase) > 0;
        bar.setColorAt(i, on ? RED : BLUE);
        band.setColorAt(i, BAND_ON);
      }
    }

    this.wheelsMesh.count = wheelCount;
    this.wheelsMesh.instanceMatrix.needsUpdate = true;

    for (const [t, body] of this.bodies) {
      const cabin = this.cabins.get(t)!;
      const bar = this.bars.get(t)!;
      const push = this.pushes.get(t)!;
      const band = this.bands.get(t)!;
      const lights = this.lights.get(t)!;
      const n = counts.get(t)!;
      body.count = n; cabin.count = n; bar.count = n; push.count = n; band.count = n; lights.count = n;
      body.instanceMatrix.needsUpdate = true;
      cabin.instanceMatrix.needsUpdate = true;
      bar.instanceMatrix.needsUpdate = true;
      push.instanceMatrix.needsUpdate = true;
      band.instanceMatrix.needsUpdate = true;
      lights.instanceMatrix.needsUpdate = true;
      if (body.instanceColor) body.instanceColor.needsUpdate = true;
      if (bar.instanceColor) bar.instanceColor.needsUpdate = true;
      if (band.instanceColor) band.instanceColor.needsUpdate = true;
    }
  }

  // ------------------------------------------------------------------
  // civilian traffic: instanced budget cars with per-instance paint
  // ------------------------------------------------------------------
  private buildTraffic(scene: THREE.Scene): void {
    const CAP = 64;
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.55, roughness: 0.42, envMapIntensity: 0.55,
    });
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x0c1018, metalness: 0.4, roughness: 0.5, emissive: 0x0a0e16, emissiveIntensity: 0.6,
    });
    // body: low sedan silhouette, sits on the ground
    const bodyGeo = new THREE.BoxGeometry(2.0, 0.95, 4.4);
    bodyGeo.translate(0, 0.62, 0);
    this.civBody = new THREE.InstancedMesh(bodyGeo, bodyMat, CAP);
    const cabinGeo = new THREE.BoxGeometry(1.72, 0.6, 2.1);
    cabinGeo.translate(0, 1.38, -0.15);
    this.civCabin = new THREE.InstancedMesh(cabinGeo, cabinMat, CAP);
    // tail glow strip (brake lights): per-instance color
    const tailGeo = new THREE.BoxGeometry(1.5, 0.09, 0.05);
    tailGeo.translate(0, 0.72, -2.21);
    this.civTail = new THREE.InstancedMesh(tailGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }), CAP);

    this.civBody.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 3), 3);
    this.civTail.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 3), 3);
    for (const m of [this.civBody, this.civCabin, this.civTail]) {
      m.frustumCulled = false;
      m.matrixAutoUpdate = false;
      m.count = 0;
      scene.add(m);
    }
  }

  syncTraffic(list: TrafficEnt[], px = 0, pz = 0, dt = 0.05): void {
    const paints = CIV_PAINTS;
    let i = 0;
    let wheelCount = this.wheelsMesh.count; // append to the shared wheel fleet
    for (const e of list) {
      if (!e.active || i >= 64) continue;
      this.tmpQ.setFromAxisAngle(this.up, e.heading);
      this.tmpP.set(e.x, 0, e.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.civBody.setMatrixAt(i, this.tmpM4);
      this.civCabin.setMatrixAt(i, this.tmpM4);
      if (e.wrecked) this.civTail.setMatrixAt(i, this.tmpM4.makeScale(0.0001, 0.0001, 0.0001));
      else this.civTail.setMatrixAt(i, this.tmpM4);

      this.civBody.setColorAt(i, e.wrecked ? CIV_WRECK : (e.undercover ? CIV_UC : paints[e.colorIdx]));
      this.civTail.setColorAt(i, e.wrecked ? CIV_TAIL_OFF : (e.brake || e.panic > 0.5 ? CIV_TAIL_BRIGHT : CIV_TAIL_DIM));

      // wheels for near cars only
      const dPlayer = Math.hypot(e.x - px, e.z - pz);
      if (!e.wrecked && dPlayer < 140 && wheelCount < 1090) {
        this.civWheelSpin += (e.speed / 0.36) * dt;
        const sinH = Math.sin(e.heading), cosH = Math.cos(e.heading);
        const axleX = 1.02;
        for (let wI = 0; wI < 4; wI++) {
          const front = wI < 2;
          const lx = (wI % 2 === 0 ? -axleX : axleX);
          const lz = front ? 1.45 : -1.45;
          const wx = e.x + sinH * lz + cosH * lx;
          const wz = e.z + cosH * lz - sinH * lx;
          this.tmpE.set(this.civWheelSpin, e.heading, 0);
          this.tmpQ.setFromEuler(this.tmpE);
          this.tmpP.set(wx, 0.36, wz);
          this.tmpS.set(0.34, 0.36, 0.36);
          this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
          this.wheelsMesh.setMatrixAt(wheelCount++, this.tmpM4);
        }
      }
      i++;
    }
    this.civBody.count = i;
    this.civCabin.count = i;
    this.civTail.count = i;
    this.civBody.instanceMatrix.needsUpdate = true;
    this.civCabin.instanceMatrix.needsUpdate = true;
    this.civTail.instanceMatrix.needsUpdate = true;
    if (this.civBody.instanceColor) this.civBody.instanceColor.needsUpdate = true;
    if (this.civTail.instanceColor) this.civTail.instanceColor.needsUpdate = true;
    this.wheelsMesh.count = wheelCount;
    this.wheelsMesh.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  private buildDrones(scene: THREE.Scene): void {
    const geo = new THREE.OctahedronGeometry(0.85, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x1a0a10, emissive: 0xff2b4a, emissiveIntensity: 2.2, metalness: 0.8, roughness: 0.3,
    });
    this.drones = new THREE.InstancedMesh(geo, mat, 14);
    this.drones.frustumCulled = false;
    this.drones.count = 0;
    this.drones.matrixAutoUpdate = false;
    scene.add(this.drones);
  }

  syncDrones(list: DroneState[]): void {
    let n = 0;
    for (const d of list) {
      if (!d.active) continue;
      this.tmpQ.setFromAxisAngle(this.up, Math.atan2(d.vx, d.vz));
      this.tmpQ2.setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.6);
      this.tmpQ.multiply(this.tmpQ2);
      this.tmpP.set(d.x, d.y, d.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.drones.setMatrixAt(n, this.tmpM4);
      n++;
    }
    this.drones.count = n;
    this.drones.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  private buildShadows(scene: THREE.Scene): void {
    const geo = new THREE.CircleGeometry(1, 12);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.5, depthWrite: false });
    this.shadows = new THREE.InstancedMesh(geo, mat, 300);
    this.shadows.frustumCulled = false;
    this.shadows.renderOrder = 1;
    this.shadows.matrixAutoUpdate = false;
    scene.add(this.shadows);
  }

  // shadowList: [x, z, scale][]
  syncShadows(list: { x: number; z: number; s: number }[]): void {
    let n = 0;
    for (const it of list) {
      this.tmpM4.makeScale(it.s, 1, it.s);
      this.tmpM4.setPosition(it.x, 0.06, it.z);
      this.shadows.setMatrixAt(n, this.tmpM4);
      n++;
      if (n >= 300) break;
    }
    this.shadows.count = n;
    this.shadows.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------
  // PLAYER SUPERCAR: extruded fastback wedge + aero kit + neon lighting
  // ------------------------------------------------------------------
  private buildPlayer(scene: THREE.Scene): THREE.Group {
    const g = new THREE.Group();

    // shared neon strip material (flanks + skirt LEDs + front bar)
    this.pStripMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x1a2436, metalness: 0.85, roughness: 0.26, envMapIntensity: 1.6,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x07090e, metalness: 0.6, roughness: 0.55,
    });

    // ---- extruded side-profile wedge body ----
    // shape XY: x = length (-2.5 tail .. +2.5 nose), y = height
    const shape = new THREE.Shape();
    shape.moveTo(-2.5, 0.16);   // tail bottom
    shape.lineTo(2.3, 0.16);    // floor
    shape.lineTo(2.5, 0.26);    // nose tip
    shape.lineTo(1.2, 0.55);    // hood
    shape.lineTo(0.5, 0.98);    // windshield base
    shape.lineTo(-0.6, 1.06);   // roof rear
    shape.lineTo(-1.8, 0.9);    // fastback
    shape.lineTo(-2.5, 0.84);   // tail top
    shape.closePath();
    const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 2.2, bevelEnabled: false });
    // shape x=length (world z), extrude z=width (world x)
    bodyGeo.rotateY(-Math.PI / 2);        // x' = -z, z' = +x
    bodyGeo.translate(1.1, 0, 0);        // recenter width to [-1.1, 1.1]
    const shell = new THREE.Mesh(bodyGeo, shellMat);
    g.add(shell);

    // ---- greenhouse glass ----
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x050a12, metalness: 1.0, roughness: 0.08, envMapIntensity: 1.8,
    });
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.34, 1.35), glassMat);
    glass.position.set(0, 0.94, -0.32);
    g.add(glass);

    // ---- aero kit ----
    // front splitter
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.07, 0.5), carbonMat);
    splitter.position.set(0, 0.16, 2.32);
    g.add(splitter);
    // rear diffuser + fins
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.2, 0.5), carbonMat);
    diffuser.position.set(0, 0.22, -2.3);
    g.add(diffuser);
    for (const s of [-1, 0, 1]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.46), carbonMat);
      fin.position.set(s * 0.55, 0.22, -2.3);
      g.add(fin);
    }
    // side skirts + LED
    for (const s of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 3.1), carbonMat);
      skirt.position.set(s * 1.13, 0.17, -0.05);
      g.add(skirt);
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 2.9), this.pStripMat);
      led.position.set(s * 1.16, 0.20, -0.05);
      g.add(led);
      // fender haunches
      const haunch = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 1.15), shellMat);
      haunch.position.set(s * 1.08, 0.62, -1.6);
      g.add(haunch);
      // mirrors
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.12), carbonMat);
      mirror.position.set(s * 1.22, 0.86, 0.55);
      g.add(mirror);
    }
    // hood scoop
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.85), carbonMat);
    scoop.position.set(0, 0.52, 1.35);
    g.add(scoop);
    // GT wing
    for (const s of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.16), carbonMat);
      strut.position.set(s * 0.72, 0.86, -2.12);
      g.add(strut);
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.17, 0.5), carbonMat);
      plate.position.set(s * 1.03, 1.05, -2.12);
      g.add(plate);
    }
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 0.44), carbonMat);
    wing.position.set(0, 1.04, -2.12);
    wing.rotation.x = -0.13;
    g.add(wing);

    // ---- lighting ----
    // neon strips (cyan) along the flanks
    for (const s of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 4.4), this.pStripMat);
      strip.position.set(s * 1.11, 0.44, 0);
      g.add(strip);
    }
    const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.07, 0.06), this.pStripMat);
    frontStrip.position.set(0, 0.4, 2.5);
    g.add(frontStrip);
    // headlights (LED strips)
    this.pHeadMat = new THREE.MeshStandardMaterial({
      color: 0x101820, emissive: 0xcfeaff, emissiveIntensity: 1.8,
    });
    for (const s of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.09, 0.06), this.pHeadMat);
      hl.position.set(s * 0.74, 0.5, 2.49);
      g.add(hl);
    }
    // full-width tail light bar
    this.pBrakeMat = new THREE.MeshStandardMaterial({
      color: 0x22060a, emissive: 0xff2b4a, emissiveIntensity: 0.7,
    });
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.11, 0.07), this.pBrakeMat);
    tailBar.position.set(0, 0.62, -2.53);
    g.add(tailBar);
    for (const s of [-1, 1]) {
      const tailSide = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.9), this.pBrakeMat);
      tailSide.position.set(s * 1.11, 0.56, -2.0);
      g.add(tailSide);
    }
    // brake glow sprite behind the car
    {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const ctx = c.getContext('2d')!;
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255,90,110,0.9)');
      grad.addColorStop(1, 'rgba(255,20,60,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c);
      this.pBrakeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0,
      }));
      this.pBrakeGlow.position.set(0, 0.6, -2.7);
      this.pBrakeGlow.scale.set(3.2, 1.4, 1);
      g.add(this.pBrakeGlow);
    }
    // underglow (pulses, drift reactive)
    this.pUnderMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const under = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.7), this.pUnderMat);
    under.rotation.x = -Math.PI / 2;
    under.position.y = 0.07;
    g.add(under);

    // ---- wheels ----
    const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x2b303c, metalness: 0.4, roughness: 0.7, envMapIntensity: 1.1 });
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x6d7a92, metalness: 0.95, roughness: 0.25, envMapIntensity: 1.5,
    });
    const hubMat = new THREE.MeshBasicMaterial({ color: 0x00c8ff });
    const wp: [number, number][] = [[-1.06, 1.72], [1.06, 1.72], [-1.06, -1.66], [1.06, -1.66]];
    for (const [wx, wz] of wp) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.46, wz);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.44, 10), rimMat);
      rim.rotation.z = Math.PI / 2;
      w.add(rim);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.56, 8), hubMat);
      hub.rotation.z = Math.PI / 2;
      w.add(hub);
      g.add(w);
      this.pWheels.push(w);
    }

    // ---- exhaust + nitro flames ----
    const exMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a10, emissive: 0xff8c2b, emissiveIntensity: 0.5, metalness: 0.9, roughness: 0.3,
    });
    for (const s of [-1, 1]) {
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.3, 10), exMat);
      ex.rotation.x = Math.PI / 2;
      ex.position.set(s * 0.58, 0.28, -2.5);
      g.add(ex);
    }

    // ---- real headlight spotlights (illuminate the road ahead) ----
    this.pHeadSpots = [];
    for (const s of [-1, 1]) {
      const spot = new THREE.SpotLight(0xbfe4ff, 75, 85, 0.46, 0.62, 1.25);
      spot.position.set(s * 0.55, 0.52, 2.3);
      const tgt = new THREE.Object3D();
      tgt.position.set(s * 0.9, 0.05, 26);
      g.add(tgt);
      spot.target = tgt;
      g.add(spot);
      this.pHeadSpots.push(spot);
      // fake volumetric beam
      const beamGeo = new THREE.CylinderGeometry(0.22, 2.5, 16, 10, 1, true);
      beamGeo.rotateX(-Math.PI / 2); // axis along +Z, small end at car
      beamGeo.translate(0, 0, 8);
      const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({
        color: 0x7fc4ff, transparent: true, opacity: 0.038, blending: THREE.AdditiveBlending,
        depthWrite: false, side: THREE.DoubleSide,
      }));
      beam.position.set(s * 0.55, 0.52, 2.2);
      g.add(beam);
    }
    this.pNitroMat = new THREE.MeshBasicMaterial({
      color: 0x66e6ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const flameGeo = new THREE.ConeGeometry(0.2, 1.7, 8);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.95);
    for (const s of [-1, 1]) {
      const flame = new THREE.Mesh(flameGeo, this.pNitroMat);
      flame.position.set(s * 0.58, 0.28, -2.55);
      flame.rotation.y = Math.PI;
      flame.visible = false;
      g.add(flame);
      this.pFlames.push(flame);
    }

    scene.add(g);
    return g;
  }

  syncPlayer(
    x: number, y: number, z: number, heading: number,
    roll: number, pitch: number,
    wheelSpin: number, steerAngle: number,
    braking: boolean, nitro: boolean, time: number, drift: number
  ): void {
    this.playerGroup.position.set(x, y, z);
    this.tmpQ.setFromAxisAngle(this.up, heading);
    this.tmpQ2.setFromAxisAngle(new THREE.Vector3(0, 0, 1), roll);
    this.tmpQ.multiply(this.tmpQ2);
    this.tmpQ2.setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitch);
    this.tmpQ.multiply(this.tmpQ2);
    this.playerGroup.quaternion.copy(this.tmpQ);

    // wheels: front pair steers, all spin
    for (let i = 0; i < this.pWheels.length; i++) {
      const w = this.pWheels[i];
      w.rotation.order = 'YXZ';
      w.rotation.y = i < 2 ? steerAngle : 0;
      w.rotation.x = wheelSpin;
    }
    // brake lights + glow
    this.pBrakeMat.emissiveIntensity = braking ? 3.6 : 0.7;
    const glowMat = this.pBrakeGlow.material as THREE.SpriteMaterial;
    const glowT = braking ? 0.5 : 0;
    glowMat.opacity += (glowT - glowMat.opacity) * 0.35;
    this.pBrakeGlow.visible = glowMat.opacity > 0.02;
    // headlights subtle flicker
    this.pHeadMat.emissiveIntensity = 1.6 + 0.25 * Math.sin(time * 30);
    // underglow: pulse + speed + drift tint toward magenta
    const pulse = 0.14 + 0.05 * Math.sin(time * 8) + drift * 0.08;
    this.pUnderMat.opacity = Math.min(0.34, pulse);
    this.pUnderMat.color.setRGB(
      0x00 / 255 + drift * 0.9,
      0xf0 / 255 * (1 - drift * 0.55),
      0xff / 255 * (1 - drift * 0.45)
    );
    // nitro flames
    for (const f of this.pFlames) {
      f.visible = nitro;
      if (nitro) {
        const s = 0.8 + Math.random() * 0.5;
        f.scale.set(s, s, s * (1.1 + 0.4 * Math.sin(time * 40)));
      }
    }
  }

  // ------------------------------------------------------------------
  private buildHeli(scene: THREE.Scene): THREE.Group {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x0a0f1c, metalness: 0.7, roughness: 0.35, emissive: 0x101828, emissiveIntensity: 0.5 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 5.4), bodyMat);
    g.add(body);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.2, 1.6), bodyMat);
    nose.position.set(0, -0.1, 3.2);
    g.add(nose);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 4.4), bodyMat);
    tail.position.set(0, 0.2, -4.4);
    g.add(tail);
    // lightbar strip (flashing)
    this.heliStrip = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.18, 0.5),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.25, 0.4) })
    );
    this.heliStrip.position.set(0, 1.0, 0);
    g.add(this.heliStrip);
    // rotors
    this.heliRotor = new THREE.Mesh(
      new THREE.BoxGeometry(11, 0.06, 1.1),
      new THREE.MeshBasicMaterial({ color: 0x2a3550 })
    );
    this.heliRotor.position.y = 1.15;
    g.add(this.heliRotor);
    this.heliTailRotor = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 2.2, 0.3),
      new THREE.MeshBasicMaterial({ color: 0x2a3550 })
    );
    this.heliTailRotor.position.set(0.35, 0.2, -6.5);
    g.add(this.heliTailRotor);

    // spotlight down
    this.heliSpot = new THREE.SpotLight(0xbfd8ff, 260, 60, 0.42, 0.55, 1.5);
    this.heliSpot.position.set(0, -0.5, 0);
    const target = new THREE.Object3D();
    target.position.set(0, -20, 0);
    g.add(target);
    this.heliSpot.target = target;
    g.add(this.heliSpot);
    // fake volumetric cone
    const coneGeo = new THREE.ConeGeometry(6.5, 20, 16, 1, true);
    coneGeo.translate(0, -10, 0);
    this.heliCone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({
      color: 0x9fc0ff, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.heliCone.position.y = -0.6;
    g.add(this.heliCone);
    this.heliGroup = g;
    this.heliGroup.visible = false;
    scene.add(g);
    return g;
  }

  syncHeli(h: HeliState | null, time: number, reducedFlash: boolean): void {
    if (!h || !h.active) {
      this.heliGroup.visible = false;
      return;
    }
    this.heliGroup.visible = true;
    this.heliGroup.position.set(h.x, h.y, h.z);
    this.heliGroup.rotation.y = Math.atan2(this.heliGroup.position.x - h.tx, this.heliGroup.position.z - h.tz);
    this.heliGroup.rotation.z = Math.sin(time * 0.9) * 0.06;
    this.heliRotor.rotation.y = time * 26;
    this.heliTailRotor.rotation.x = time * 30;
    const flash = reducedFlash ? 0.6 + 0.4 * Math.sin(time * 3) : (Math.sin(time * 9) > 0 ? 1 : 0.15);
    this.heliStrip.visible = flash > 0.3;
    (this.heliCone.material as THREE.MeshBasicMaterial).opacity = 0.05 + 0.02 * Math.sin(time * 1.4);
    this.heliLightOn = true;
  }
}
