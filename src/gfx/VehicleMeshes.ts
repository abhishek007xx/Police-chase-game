// Instanced rendering for the police army (body + cabin + flashing lightbar
// + push bar + side glow band), drones, blob shadows, and the bespoke
// extruded-wedge player supercar with drift-reactive lighting.

import * as THREE from 'three';
import { POLICE_TYPES, POLICE_POOL_CAP } from '../core/Config';
import type { PoliceType } from '../types';
import type { PoliceEnt, DroneState, HeliState } from '../types';

const BODY_COLOR = new THREE.Color(0x141d33);
const WRECK_COLOR = new THREE.Color(0x11141a);
const RED = new THREE.Color(0xff2b4a);
const BLUE = new THREE.Color(0x2b6bff);
const OFF = new THREE.Color(0x1a1f2a);
const BAND_ON = new THREE.Color(0.86, 0.95, 1.0);
const BAND_OFF = new THREE.Color(0.06, 0.07, 0.09);

export class VehicleMeshes {
  private bodies = new Map<PoliceType, THREE.InstancedMesh>();
  private cabins = new Map<PoliceType, THREE.InstancedMesh>();
  private bars = new Map<PoliceType, THREE.InstancedMesh>();
  private pushes = new Map<PoliceType, THREE.InstancedMesh>();
  private bands = new Map<PoliceType, THREE.InstancedMesh>();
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
  private pUnderMat!: THREE.MeshBasicMaterial;
  private pBrakeGlow!: THREE.Sprite;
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
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x3a4356, metalness: 0.35, roughness: 0.5, emissive: 0x1a2233, emissiveIntensity: 0.5,
    });
    const barMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); // per-instance color
    const pushMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d14, metalness: 0.8, roughness: 0.45,
    });
    const bandMat = new THREE.MeshBasicMaterial({ color: 0xffffff }); // per-instance color

    for (const t of types) {
      const def = POLICE_TYPES[t];
      const cap = POLICE_POOL_CAP[t];
      // NOTE: geometries are translated so the car sits ON the ground (y=0).
      // body: lower volume from 0 .. h*0.72
      const bodyGeo = new THREE.BoxGeometry(def.w, def.h * 0.72, def.l);
      bodyGeo.translate(0, def.h * 0.36, 0);
      const body = new THREE.InstancedMesh(bodyGeo, bodyMat.clone(), cap);
      // cabin: from body top upward
      const cabinGeo = new THREE.BoxGeometry(def.w * 0.82, def.h * 0.45, def.l * 0.4);
      cabinGeo.translate(0, def.h * 0.72 + def.h * 0.225, 0);
      const cabin = new THREE.InstancedMesh(cabinGeo, cabinMat, cap);
      // lightbar on the cabin roof
      const barGeo = new THREE.BoxGeometry(def.w * 0.9, 0.16, 0.42);
      barGeo.translate(0, def.h * 1.17 + 0.08, def.l * 0.12);
      const bar = new THREE.InstancedMesh(barGeo, barMat, cap);
      // front push bar (ram guard)
      const pushGeo = new THREE.BoxGeometry(def.w * 0.68, 0.34, 0.24);
      pushGeo.translate(0, def.h * 0.34, def.l / 2 + 0.1);
      const push = new THREE.InstancedMesh(pushGeo, pushMat, cap);
      // side glow band (pokes out both sides of the body)
      const bandGeo = new THREE.BoxGeometry(def.w + 0.07, 0.1, def.l * 0.52);
      bandGeo.translate(0, def.h * 0.42, -def.l * 0.06);
      const band = new THREE.InstancedMesh(bandGeo, bandMat, cap);

      body.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
      band.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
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
      const cabin = this.cabins.get(p.type)!;
      const bar = this.bars.get(p.type)!;
      const push = this.pushes.get(p.type)!;
      const band = this.bands.get(p.type)!;
      const i = counts.get(p.type)!;
      if (i >= body.instanceMatrix.count) continue;
      counts.set(p.type, i + 1);

      if (p.hidden) {
        const zero = this.tmpM4.makeScale(0.0001, 0.0001, 0.0001);
        body.setMatrixAt(i, zero); cabin.setMatrixAt(i, zero); bar.setMatrixAt(i, zero);
        push.setMatrixAt(i, zero); band.setMatrixAt(i, zero);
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

    for (const [t, body] of this.bodies) {
      const cabin = this.cabins.get(t)!;
      const bar = this.bars.get(t)!;
      const push = this.pushes.get(t)!;
      const band = this.bands.get(t)!;
      const n = counts.get(t)!;
      body.count = n; cabin.count = n; bar.count = n; push.count = n; band.count = n;
      body.instanceMatrix.needsUpdate = true;
      cabin.instanceMatrix.needsUpdate = true;
      bar.instanceMatrix.needsUpdate = true;
      push.instanceMatrix.needsUpdate = true;
      band.instanceMatrix.needsUpdate = true;
      if (body.instanceColor) body.instanceColor.needsUpdate = true;
      if (bar.instanceColor) bar.instanceColor.needsUpdate = true;
      if (band.instanceColor) band.instanceColor.needsUpdate = true;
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
  // PLAYER SUPERCAR: extruded fastback wedge + aero kit + neon lighting
  // ------------------------------------------------------------------
  private buildPlayer(scene: THREE.Scene): THREE.Group {
    const g = new THREE.Group();

    // shared neon strip material (flanks + skirt LEDs + front bar)
    this.pStripMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x131b2b, metalness: 0.85, roughness: 0.26, envMapIntensity: 1.4,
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
      color: 0x00f0ff, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const under = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.7), this.pUnderMat);
    under.rotation.x = -Math.PI / 2;
    under.position.y = 0.07;
    g.add(under);

    // ---- wheels ----
    const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 14);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x05070a, metalness: 0.2, roughness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x2a3345, metalness: 0.95, roughness: 0.25, envMapIntensity: 1.4,
    });
    const hubMat = new THREE.MeshBasicMaterial({ color: 0x00c8ff });
    const wp: [number, number][] = [[-1.04, 1.72], [1.04, 1.72], [-1.04, -1.66], [1.04, -1.66]];
    for (const [wx, wz] of wp) {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, 0.46, wz);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.36, 10), rimMat);
      rim.rotation.z = Math.PI / 2;
      w.add(rim);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.4, 8), hubMat);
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
    const pulse = 0.22 + 0.08 * Math.sin(time * 8) + drift * 0.12;
    this.pUnderMat.opacity = Math.min(0.55, pulse);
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
