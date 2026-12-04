// Instanced rendering for the police army (bodies + white roofs + flashing lightbars),
// drones, blob shadows, and the bespoke player car.

import * as THREE from 'three';
import { POLICE_TYPES, POLICE_POOL_CAP } from '../core/Config';
import type { PoliceType } from '../types';
import type { PoliceEnt, DroneState, HeliState } from '../types';

const BODY_COLOR = new THREE.Color(0x141d33);
const WRECK_COLOR = new THREE.Color(0x11141a);
const RED = new THREE.Color(0xff2b4a);
const BLUE = new THREE.Color(0x2b6bff);
const OFF = new THREE.Color(0x1a1f2a);

export class VehicleMeshes {
  private bodies = new Map<PoliceType, THREE.InstancedMesh>();
  private roofs = new Map<PoliceType, THREE.InstancedMesh>();
  private bars = new Map<PoliceType, THREE.InstancedMesh>();
  private freeSlots = new Map<PoliceType, number[]>();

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
  private pBrakeMat!: THREE.MeshStandardMaterial;
  private pHeadMat!: THREE.MeshStandardMaterial;
  private pStripMat!: THREE.MeshBasicMaterial;
  private pNitroMat!: THREE.MeshBasicMaterial;
  private pFlames: THREE.Mesh[] = [];

  // helicopter
  heliGroup: THREE.Group;
  private heliRotor!: THREE.Mesh;
  private heliTailRotor!: THREE.Mesh;
  private heliSpot!: THREE.SpotLight;
  private heliCone!: THREE.Mesh;
  heliLightOn = false;

  constructor(scene: THREE.Scene) {
    this.buildPolice(scene);
    this.buildDrones(scene);
    this.buildShadows(scene);
    this.playerGroup = this.buildPlayer(scene);
    this.heliGroup = this.buildHeli(scene);
  }

  // ------------------------------------------------------------------
  private buildPolice(scene: THREE.Scene): void {
    const types: PoliceType[] = ['SEDAN', 'INTERCEPTOR', 'SUV', 'SUPER', 'TRUCK'];
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, metalness: 0.7, roughness: 0.32, envMapIntensity: 0.7,
    });
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x3a4356, metalness: 0.35, roughness: 0.5, emissive: 0x1a2233, emissiveIntensity: 0.5,
    });
    const barMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); // per-instance color

    for (const t of types) {
      const def = POLICE_TYPES[t];
      const cap = POLICE_POOL_CAP[t];
      const body = new THREE.InstancedMesh(new THREE.BoxGeometry(def.w, def.h, def.l), bodyMat.clone(), cap);
      const roof = new THREE.InstancedMesh(new THREE.BoxGeometry(def.w * 0.82, def.h * 0.45, def.l * 0.4), roofMat, cap);
      const bar = new THREE.InstancedMesh(new THREE.BoxGeometry(def.w * 0.9, 0.16, 0.42), barMat, cap);
      body.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      body.frustumCulled = false;
      roof.frustumCulled = false;
      bar.frustumCulled = false;
      body.matrixAutoUpdate = false;
      roof.matrixAutoUpdate = false;
      bar.matrixAutoUpdate = false;
      scene.add(body, roof, bar);
      this.bodies.set(t, body);
      this.roofs.set(t, roof);
      this.bars.set(t, bar);
      const slots: number[] = [];
      for (let i = 0; i < cap; i++) slots.push(i);
      this.freeSlots.set(t, slots);
    }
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
  syncPolice(list: PoliceEnt[], time: number, reducedFlash: boolean): void {
    const counts = new Map<PoliceType, number>();
    for (const t of this.bodies.keys()) counts.set(t, 0);

    for (const p of list) {
      if (!p.active || p.state === 'GONE') continue;
      const body = this.bodies.get(p.type)!;
      const roof = this.roofs.get(p.type)!;
      const bar = this.bars.get(p.type)!;
      const i = counts.get(p.type)!;
      if (i >= body.count) continue;
      counts.set(p.type, i + 1);

      if (p.hidden) {
        const zero = this.tmpM4.makeScale(0.0001, 0.0001, 0.0001);
        body.setMatrixAt(i, zero); roof.setMatrixAt(i, zero); bar.setMatrixAt(i, zero);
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
      roof.setMatrixAt(i, this.tmpM4);
      bar.setMatrixAt(i, this.tmpM4);

      // instance colors
      if (wrecked) {
        body.setColorAt(i, WRECK_COLOR);
        bar.setColorAt(i, OFF);
      } else {
        body.setColorAt(i, BODY_COLOR);
        // flashing lightbar: alternate red / blue
        const rate = reducedFlash ? 2.2 : 7;
        const on = Math.sin(time * rate + p.flashPhase) > 0;
        bar.setColorAt(i, on ? RED : BLUE);
      }
    }

    for (const [t, body] of this.bodies) {
      const roof = this.roofs.get(t)!;
      const bar = this.bars.get(t)!;
      const n = counts.get(t)!;
      body.count = n; roof.count = n; bar.count = n;
      body.instanceMatrix.needsUpdate = true;
      roof.instanceMatrix.needsUpdate = true;
      bar.instanceMatrix.needsUpdate = true;
      if (body.instanceColor) body.instanceColor.needsUpdate = true;
      if (bar.instanceColor) bar.instanceColor.needsUpdate = true;
    }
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
  private buildPlayer(scene: THREE.Scene): THREE.Group {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x182238, metalness: 0.75, roughness: 0.32, envMapIntensity: 1.0,
    });
    // chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.55, 5.1), bodyMat);
    chassis.position.y = 0.55;
    g.add(chassis);
    // cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 2.3), bodyMat);
    cabin.position.set(0, 1.0, -0.3);
    g.add(cabin);
    // windshield glow
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.3, 0.8),
      new THREE.MeshBasicMaterial({ color: 0x0a2a38 })
    );
    glass.position.set(0, 1.05, 0.85);
    g.add(glass);
    // spoiler
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.09, 0.5), bodyMat);
    spoiler.position.set(0, 1.02, -2.45);
    g.add(spoiler);
    for (const s of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.1), bodyMat);
      strut.position.set(s * 0.9, 0.88, -2.45);
      g.add(strut);
    }

    // neon strips (cyan)
    this.pStripMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    for (const s of [-1, 1]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.1, 4.6), this.pStripMat);
      strip.position.set(s * 1.16, 0.5, 0);
      g.add(strip);
    }
    const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.06), this.pStripMat);
    frontStrip.position.set(0, 0.5, 2.56);
    g.add(frontStrip);
    // underglow
    const under = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 5.4),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.28, depthWrite: false })
    );
    under.rotation.x = -Math.PI / 2;
    under.position.y = 0.07;
    g.add(under);

    // brake lights
    this.pBrakeMat = new THREE.MeshStandardMaterial({
      color: 0x22060a, emissive: 0xff2b4a, emissiveIntensity: 0.6,
    });
    for (const s of [-1, 1]) {
      const brake = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.08), this.pBrakeMat);
      brake.position.set(s * 0.8, 0.68, -2.56);
      g.add(brake);
    }
    // headlights
    this.pHeadMat = new THREE.MeshStandardMaterial({
      color: 0x101820, emissive: 0xcfeaff, emissiveIntensity: 1.6,
    });
    for (const s of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.06), this.pHeadMat);
      hl.position.set(s * 0.75, 0.62, 2.57);
      g.add(hl);
    }

    // wheels
    const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.36, 12);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x05070a, metalness: 0.2, roughness: 0.8 });
    const rimMat = new THREE.MeshBasicMaterial({ color: 0x00c8ff });
    const wp: [number, number][] = [[-1.08, 1.72], [1.08, 1.72], [-1.08, -1.66], [1.08, -1.66]];
    for (const [wx, wz] of wp) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.46, wz);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.7, 0.12), rimMat);
      w.add(rim);
      g.add(w);
      this.pWheels.push(w);
    }

    // nitro flames
    this.pNitroMat = new THREE.MeshBasicMaterial({
      color: 0x66e6ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const flameGeo = new THREE.ConeGeometry(0.22, 1.5, 8);
    flameGeo.rotateX(Math.PI / 2);
    flameGeo.translate(0, 0, 0.9);
    for (const s of [-1, 1]) {
      const flame = new THREE.Mesh(flameGeo, this.pNitroMat);
      flame.position.set(s * 0.62, 0.55, -2.6);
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
    braking: boolean, nitro: boolean, time: number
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
    // brake lights
    this.pBrakeMat.emissiveIntensity = braking ? 3.2 : 0.55;
    // headlights flicker subtle
    this.pHeadMat.emissiveIntensity = 1.4 + 0.2 * Math.sin(time * 30);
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
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.18, 0.5),
      new THREE.MeshBasicMaterial({ color: 0xff2b4a })
    );
    strip.position.set(0, 1.0, 0);
    g.add(strip);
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
    (this.heliGroup.children[4] as THREE.Mesh).visible = flash > 0.3;
    (this.heliCone.material as THREE.MeshBasicMaterial).opacity = 0.05 + 0.02 * Math.sin(time * 1.4);
    this.heliLightOn = true;
  }
}
