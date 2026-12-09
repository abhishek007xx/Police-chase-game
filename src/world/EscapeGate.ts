// Interactive Final Lockdown Escape Gate at Sector 09 (CITY_DESTINATION: +2160, +2160).
// Features a 360-degree multi-approach crimson laser containment barrier, armored steel blast shutters,
// EMP-disruptable shield state, physical high-speed ram breach explosion with flying door shards,
// and an emerald-gold victory portal burst!

import * as THREE from 'three';
import { CITY_DESTINATION } from './Districts';
import type { PlayerCar } from '../entities/PlayerCar';

export type GateCheckResult = 'none' | 'bounce' | 'breached';

interface BlastShard {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  life: number;
}

const GATE_RADIUS = 17.5;
const BREACH_SPEED_MPS = 29.0; // ~105 km/h (or instant breach with Nitro / Overdrive / EMP!)

export class EscapeGate {
  readonly group = new THREE.Group();
  readonly x = CITY_DESTINATION.x;
  readonly z = CITY_DESTINATION.z;

  breached = false;
  guardSquadSpawned = false;
  shieldDownT = 0; // EMP temporarily disables the laser shield!

  private barrierMat!: THREE.ShaderMaterial;
  private barrierCylinder!: THREE.Mesh;
  private ringMesh!: THREE.Mesh;
  private doorMeshes: THREE.Mesh[] = [];
  private shards: BlastShard[] = [];
  private bounceCd = 0;

  constructor(scene: THREE.Scene) {
    this.group.position.set(this.x, 0, this.z);
    this.buildGateVisuals();
    scene.add(this.group);
  }

  private buildGateVisuals(): void {
    // 1. 360° Armored Crimson Laser Forcefield Cylinder (visible from every approach direction!)
    this.barrierMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uShieldDown: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uShieldDown;
        varying vec2 vUv;
        void main() {
          // Horizontal laser scanlines + crisp warning chevrons
          float bars = smoothstep(0.62, 0.88, sin(vUv.y * 44.0 - uTime * 7.5));
          float verts = smoothstep(0.92, 0.99, sin(vUv.x * 75.0));
          float pulse = 0.72 + 0.28 * sin(uTime * 6.0);
          float vFade = smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.82, 1.0, vUv.y));
          vec3 colLock = vec3(1.0, 0.16, 0.26);
          vec3 colDown = vec3(0.18, 0.96, 1.0);
          vec3 col = mix(colLock, colDown, uShieldDown);
          float alpha = (0.14 + bars * 0.44 + verts * 0.22) * pulse * vFade * mix(1.0, 0.35, uShieldDown);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    this.barrierCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(GATE_RADIUS, GATE_RADIUS, 11.5, 32, 1, true),
      this.barrierMat
    );
    this.barrierCylinder.position.y = 5.75;
    this.group.add(this.barrierCylinder);

    // 2. Ground Holographic Breach Perimeter Ring
    this.ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(GATE_RADIUS - 1.4, GATE_RADIUS + 1.2, 48),
      new THREE.MeshBasicMaterial({
        color: 0xff2b4a,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.ringMesh.rotation.x = -Math.PI / 2;
    this.ringMesh.position.y = 0.22;
    this.group.add(this.ringMesh);

    // 3. 8 Heavy Steel Blast-Gate Panels around the perimeter (shatter outward on breach!)
    const doorMat = new THREE.MeshStandardMaterial({
      color: 0x262a34,
      metalness: 0.72,
      roughness: 0.36,
      emissive: 0x5c1018,
      emissiveIntensity: 0.65,
    });
    const panelGeo = new THREE.BoxGeometry(7.2, 3.6, 0.9);
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const m = new THREE.Mesh(panelGeo, doorMat);
      m.position.set(Math.sin(ang) * GATE_RADIUS, 1.85, Math.cos(ang) * GATE_RADIUS);
      m.rotation.y = ang;
      this.group.add(m);
      this.doorMeshes.push(m);
    }

    // 4. Pooled Flying Blast Shards (activated on high-speed breach!)
    const shardGeo = new THREE.BoxGeometry(2.6, 1.3, 0.55);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x303846,
      metalness: 0.7,
      roughness: 0.35,
      emissive: 0xff5a22,
      emissiveIntensity: 0.8,
    });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(shardGeo, shardMat);
      m.visible = false;
      this.group.add(m);
      this.shards.push({ mesh: m, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, life: 0 });
    }
  }

  reset(): void {
    this.breached = false;
    this.guardSquadSpawned = false;
    this.shieldDownT = 0;
    this.bounceCd = 0;
    this.barrierCylinder.visible = true;
    (this.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(0xff2b4a);
    for (let i = 0; i < this.doorMeshes.length; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const m = this.doorMeshes[i];
      m.visible = true;
      m.position.set(Math.sin(ang) * GATE_RADIUS, 1.85, Math.cos(ang) * GATE_RADIUS);
      m.rotation.set(0, ang, 0);
    }
    for (const s of this.shards) {
      s.life = 0;
      s.mesh.visible = false;
    }
  }

  onEmpPulse(px: number, pz: number): boolean {
    if (this.breached) return false;
    const d = Math.hypot(px - this.x, pz - this.z);
    if (d <= 65) {
      this.shieldDownT = 8.0;
      return true;
    }
    return false;
  }

  update(dt: number, time: number, player: PlayerCar): GateCheckResult {
    this.barrierMat.uniforms.uTime.value = time;
    if (this.shieldDownT > 0) this.shieldDownT = Math.max(0, this.shieldDownT - dt);
    this.barrierMat.uniforms.uShieldDown.value = this.shieldDownT > 0 ? 1.0 : 0.0;
    if (this.bounceCd > 0) this.bounceCd = Math.max(0, this.bounceCd - dt);

    // Animate shattered blast-door shards after breach
    for (const s of this.shards) {
      if (s.life <= 0) continue;
      s.life -= dt;
      s.vy -= 22 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y = Math.max(0.4, s.mesh.position.y + s.vy * dt);
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.x += s.rx * dt;
      s.mesh.rotation.y += s.ry * dt;
      if (s.mesh.position.y <= 0.45) {
        s.vy *= -0.35;
        s.vx *= 0.72;
        s.vz *= 0.72;
      }
      if (s.life <= 0) s.mesh.visible = false;
    }

    if (this.breached) return 'none';

    // Pulse ground ring
    const ringMat = this.ringMesh.material as THREE.MeshBasicMaterial;
    ringMat.color.setHex(this.shieldDownT > 0 ? 0x26f5ff : 0xff2b4a);
    ringMat.opacity = 0.62 + 0.25 * Math.sin(time * 6.5);

    const dx = player.x - this.x;
    const dz = player.z - this.z;
    const d = Math.hypot(dx, dz);
    if (d > GATE_RADIUS + 2.4) return 'none';

    // Player reached the Lockdown Escape Gate!
    const canBreach =
      player.speed >= BREACH_SPEED_MPS ||
      player.nitroActive ||
      player.overdriveActive ||
      this.shieldDownT > 0;

    if (canBreach) {
      this.triggerBreach(player);
      return 'breached';
    }

    // Too slow against active shield -> bounce back cleanly with sparks so player hits Nitro / speeds up!
    if (this.bounceCd <= 0) {
      this.bounceCd = 0.45;
      const nx = d > 0.1 ? dx / d : -Math.sin(player.heading);
      const nz = d > 0.1 ? dz / d : -Math.cos(player.heading);
      player.x = this.x + nx * (GATE_RADIUS + 3.2);
      player.z = this.z + nz * (GATE_RADIUS + 3.2);
      player.vx = nx * 16;
      player.vz = nz * 16;
      player.vF = -10;
      player.applyDamage(3.5);
      return 'bounce';
    }
    return 'none';
  }

  private triggerBreach(player: PlayerCar): void {
    this.breached = true;
    this.barrierCylinder.visible = false;
    (this.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(0x28ffbd);
    for (const m of this.doorMeshes) m.visible = false;

    const fx = Math.sin(player.heading);
    const fz = Math.cos(player.heading);
    for (let i = 0; i < this.shards.length; i++) {
      const s = this.shards[i];
      const ang = (i / this.shards.length) * Math.PI * 2;
      s.mesh.visible = true;
      s.mesh.position.set(Math.sin(ang) * (GATE_RADIUS * 0.65), 1.4 + (i % 3) * 1.1, Math.cos(ang) * (GATE_RADIUS * 0.65));
      const spd = 22 + (i % 5) * 8;
      s.vx = Math.sin(ang) * spd + fx * 18;
      s.vy = 10 + (i % 4) * 5;
      s.vz = Math.cos(ang) * spd + fz * 18;
      s.rx = (i % 2 === 0 ? 1 : -1) * (4 + (i % 4));
      s.ry = (i % 3 === 0 ? 1 : -1) * (3 + (i % 5));
      s.life = 4.5;
    }
  }
}
