// GPU-friendly pooled effects: sparks, smoke, debris, impact flashes,
// drift skid marks, high-speed streaks, nitro trails.

import * as THREE from 'three';
import { rand } from '../utils/math';

const SPARK_CAP = 1400;
const SMOKE_CAP = 700;
const DEBRIS_CAP = 48;
const FLASH_CAP = 10;
const SKID_QUADS = 420;
const STREAK_CAP = 64;

export class Effects {
  private scene: THREE.Scene;

  // explosion shockwave rings + light flashes
  private rings: THREE.Mesh[] = [];
  private ringLife: number[] = [];
  private ringMax: number[] = [];
  private ringSize: number[] = [];
  private ringHead = 0;
  private boomLights: THREE.PointLight[] = [];
  private boomLife: number[] = [];
  private boomHead = 0;

  // additive sparks
  private sparkGeo!: THREE.BufferGeometry;
  private sparkPos!: Float32Array;
  private sparkCol!: Float32Array;
  private sparkData: { vx: number; vy: number; vz: number; life: number; maxLife: number; r: number; g: number; b: number; size: number }[] = [];
  private sparkCount = 0;
  private sparkHead = 0;

  // smoke (soft additive)
  private smokeGeo!: THREE.BufferGeometry;
  private smokePos!: Float32Array;
  private smokeCol!: Float32Array;
  private smokeData: { vx: number; vy: number; vz: number; life: number; maxLife: number; size: number; white: number }[] = [];
  private smokeCount = 0;
  private smokeHead = 0;

  // debris boxes
  private debrisMesh!: THREE.InstancedMesh;
  private debrisData: { x: number; y: number; z: number; vx: number; vy: number; vz: number; rx: number; ry: number; life: number }[] = [];
  private debrisHead = 0;

  // flash sprites
  private flashMeshes: THREE.Sprite[] = [];
  private flashLife: number[] = [];
  private flashHead = 0;

  // skid marks ring buffer
  private skidGeo!: THREE.BufferGeometry;
  private skidPos!: Float32Array;
  private skidAlpha!: Float32Array;
  private skidHead = 0;
  private lastSkid: { lx: number; lz: number; rx: number; rz: number } | null = null;

  // speed streaks
  private streakMesh!: THREE.InstancedMesh;
  private streakData: { x: number; y: number; z: number; vx: number; vz: number; vy: number; life: number }[] = [];
  private streakHead = 0;

  private tmpM4 = new THREE.Matrix4();
  private tmpQ = new THREE.Quaternion();
  private tmpP = new THREE.Vector3();
  private tmpS = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);

  budget = 1.0;
  streaksEnabled = true;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.buildSparks();
    this.buildSmoke();
    this.buildDebris();
    this.buildFlashes();
    this.buildSkids();
    this.buildStreaks();
    this.buildShock();
  }

  private buildSparks(): void {
    this.sparkPos = new Float32Array(SPARK_CAP * 3);
    this.sparkCol = new Float32Array(SPARK_CAP * 3);
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.sparkGeo.setAttribute('color', new THREE.BufferAttribute(this.sparkCol, 3).setUsage(THREE.DynamicDrawUsage));
    for (let i = 0; i < SPARK_CAP; i++) {
      this.sparkData.push({ vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, r: 1, g: 0.8, b: 0.4, size: 1 });
    }
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { px: { value: 1 } },
      vertexShader: `
        attribute float psize; attribute vec3 color; varying vec3 vC;
        void main() {
          vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = psize * 220.0 / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.06, d);
          gl_FragColor = vec4(vC, a);
        }`,
    });
    this.sparkGeo.setAttribute('psize', new THREE.BufferAttribute(new Float32Array(SPARK_CAP), 1).setUsage(THREE.DynamicDrawUsage));
    this.sparkGeo.setDrawRange(0, 0);
    const pts = new THREE.Points(this.sparkGeo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
  }

  private buildSmoke(): void {
    this.smokePos = new Float32Array(SMOKE_CAP * 3);
    this.smokeCol = new Float32Array(SMOKE_CAP * 3);
    this.smokeGeo = new THREE.BufferGeometry();
    this.smokeGeo.setAttribute('position', new THREE.BufferAttribute(this.smokePos, 3).setUsage(THREE.DynamicDrawUsage));
    this.smokeGeo.setAttribute('color', new THREE.BufferAttribute(this.smokeCol, 3).setUsage(THREE.DynamicDrawUsage));
    this.smokeGeo.setAttribute('psize', new THREE.BufferAttribute(new Float32Array(SMOKE_CAP), 1).setUsage(THREE.DynamicDrawUsage));
    for (let i = 0; i < SMOKE_CAP; i++) {
      this.smokeData.push({ vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, size: 1, white: 0 });
    }
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: {},
      vertexShader: `
        attribute float psize; attribute vec3 color; varying vec3 vC;
        void main() {
          vC = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = psize * 320.0 / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.12, d) * 0.34;
          gl_FragColor = vec4(vC, a);
        }`,
    });
    this.smokeGeo.setDrawRange(0, 0);
    const pts = new THREE.Points(this.smokeGeo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
  }

  private buildDebris(): void {
    const geo = new THREE.BoxGeometry(0.3, 0.14, 0.2);
    const mat = new THREE.MeshStandardMaterial({ color: 0x11141c, metalness: 0.6, roughness: 0.5, emissive: 0x331a00, emissiveIntensity: 0.4 });
    this.debrisMesh = new THREE.InstancedMesh(geo, mat, DEBRIS_CAP);
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.count = DEBRIS_CAP;
    this.debrisMesh.matrixAutoUpdate = false;
    for (let i = 0; i < DEBRIS_CAP; i++) {
      this.debrisData.push({ x: 0, y: -100, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, life: 0 });
      this.tmpM4.makeScale(0.001, 0.001, 0.001);
      this.tmpM4.setPosition(0, -100, 0);
      this.debrisMesh.setMatrixAt(i, this.tmpM4);
    }
    this.scene.add(this.debrisMesh);
  }

  private buildFlashes(): void {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.3, 'rgba(255,200,120,0.85)');
    grad.addColorStop(1, 'rgba(255,80,40,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    for (let i = 0; i < FLASH_CAP; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
      }));
      s.visible = false;
      this.scene.add(s);
      this.flashMeshes.push(s);
      this.flashLife.push(0);
    }
  }

  private buildSkids(): void {
    // quads: 6 verts each (2 triangles)
    this.skidPos = new Float32Array(SKID_QUADS * 6 * 3);
    this.skidAlpha = new Float32Array(SKID_QUADS * 6);
    this.skidGeo = new THREE.BufferGeometry();
    this.skidGeo.setAttribute('position', new THREE.BufferAttribute(this.skidPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.skidGeo.setAttribute('alpha', new THREE.BufferAttribute(this.skidAlpha, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        attribute float alpha; varying float vA;
        void main() {
          vA = alpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying float vA;
        void main() { gl_FragColor = vec4(0.02, 0.024, 0.03, vA); }`,
    });
    this.skidGeo.setDrawRange(0, SKID_QUADS * 6);
    const mesh = new THREE.Mesh(this.skidGeo, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 2;
    this.scene.add(mesh);
    (this as any).skidMat = mat;
  }

  private buildStreaks(): void {
    const geo = new THREE.PlaneGeometry(0.07, 3.4);
    geo.rotateX(Math.PI / 2); // lay flat, long axis along z
    const mat = new THREE.MeshBasicMaterial({
      color: 0x66d9ff, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.streakMesh = new THREE.InstancedMesh(geo, mat, STREAK_CAP);
    this.streakMesh.frustumCulled = false;
    this.streakMesh.count = 0;
    this.streakMesh.matrixAutoUpdate = false;
    this.scene.add(this.streakMesh);
    for (let i = 0; i < STREAK_CAP; i++) {
      this.streakData.push({ x: 0, y: -100, z: 0, vx: 0, vy: 0, vz: 0, life: 0 });
    }
  }

  // ------------------------------------------------------------------
  spawnSpark(x: number, y: number, z: number, n: number, spread: number, speed: number, hot = true): void {
    const budgetN = Math.floor(n * this.budget);
    for (let i = 0; i < budgetN; i++) {
      const idx = this.sparkHead;
      this.sparkHead = (this.sparkHead + 1) % SPARK_CAP;
      const d = this.sparkData[idx];
      d.vx = rand(-1, 1) * spread; d.vz = rand(-1, 1) * spread; d.vy = rand(0.2, 1.4) * speed * 0.5;
      const sp = Math.hypot(d.vx, d.vz);
      if (sp > 0.01) { d.vx = d.vx / sp * speed * rand(0.4, 1); d.vz = d.vz / sp * speed * rand(0.4, 1); }
      d.life = d.maxLife = rand(0.25, 0.6);
      this.sparkPos[idx * 3] = x; this.sparkPos[idx * 3 + 1] = y; this.sparkPos[idx * 3 + 2] = z;
      if (hot) { d.r = 1; d.g = rand(0.5, 0.85); d.b = rand(0.1, 0.3); }
      else { d.r = 0.2; d.g = 0.7; d.b = 1; }
      d.size = rand(0.5, 1.1);
    }
  }

  spawnSmoke(x: number, y: number, z: number, n: number, dark = false, white = 0): void {
    const budgetN = Math.max(1, Math.floor(n * this.budget));
    for (let i = 0; i < budgetN; i++) {
      const idx = this.smokeHead;
      this.smokeHead = (this.smokeHead + 1) % SMOKE_CAP;
      const d = this.smokeData[idx];
      d.vx = rand(-1.2, 1.2); d.vz = rand(-1.2, 1.2); d.vy = rand(1.2, 3.0);
      d.life = d.maxLife = rand(0.8, 1.6);
      d.size = rand(1.2, 2.6);
      d.white = white;
      this.smokePos[idx * 3] = x + rand(-0.5, 0.5); this.smokePos[idx * 3 + 1] = y; this.smokePos[idx * 3 + 2] = z + rand(-0.5, 0.5);
    }
  }

  spawnDebris(x: number, y: number, z: number, n: number, impulse: number): void {
    const budgetN = Math.floor(n * this.budget);
    for (let i = 0; i < budgetN; i++) {
      const idx = this.debrisHead;
      this.debrisHead = (this.debrisHead + 1) % DEBRIS_CAP;
      const d = this.debrisData[idx];
      d.x = x; d.y = y + 0.3; d.z = z;
      const a = rand(0, Math.PI * 2);
      const sp = impulse * rand(0.3, 0.8);
      d.vx = Math.cos(a) * sp; d.vz = Math.sin(a) * sp;
      d.vy = rand(3, 8);
      d.rx = rand(0, 6); d.ry = rand(0, 6);
      d.life = rand(1.4, 2.4);
    }
  }

  private buildShock(): void {
    const geo = new THREE.RingGeometry(0.92, 1, 40);
    geo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 7; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: 0xffc27d, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
        depthWrite: false, side: THREE.DoubleSide,
      }));
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      this.rings.push(m);
      this.ringLife.push(0);
      this.ringMax.push(1);
      this.ringSize.push(12);
    }
    for (let i = 0; i < 3; i++) {
      const l = new THREE.PointLight(0xffa050, 0, 60, 1.6);
      l.visible = false;
      this.scene.add(l);
      this.boomLights.push(l);
      this.boomLife.push(0);
    }
  }

  spawnFlash(x: number, y: number, z: number, size: number): void {
    const idx = this.flashHead;
    this.flashHead = (this.flashHead + 1) % FLASH_CAP;
    const s = this.flashMeshes[idx];
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    s.material.opacity = 1;
    s.visible = true;
    this.flashLife[idx] = 0.16;
  }

  explosion(x: number, y: number, z: number, big = false): void {
    this.spawnSpark(x, y + 0.6, z, big ? 120 : 70, 6, big ? 20 : 15, true);
    this.spawnSmoke(x, y + 0.8, z, big ? 22 : 14, false, 0.1);
    this.spawnFlash(x, y + 0.7, z, big ? 18 : 13);
    this.spawnDebris(x, y, z, big ? 18 : 9, big ? 13 : 8);
    // shockwave ring
    const ri = this.ringHead;
    this.ringHead = (this.ringHead + 1) % this.rings.length;
    const ring = this.rings[ri];
    ring.position.set(x, 0.25, z);
    ring.scale.setScalar(0.4);
    ring.visible = true;
    (ring.material as THREE.MeshBasicMaterial).opacity = big ? 0.9 : 0.65;
    this.ringLife[ri] = big ? 0.85 : 0.55;
    this.ringMax[ri] = big ? 0.85 : 0.55;
    this.ringSize[ri] = big ? 17 : 12;
    // dynamic light flash
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, y + 1.5, z);
    l.intensity = big ? 320 : 160;
    l.distance = big ? 70 : 48;
    l.visible = true;
    this.boomLife[bi] = 0.5;
  }

  // drift skid marks; call when sliding with world positions of rear wheels
  addSkid(lx: number, lz: number, rx: number, rz: number, strength: number, time: number): void {
    const last = this.lastSkid;
    if (last) {
      const jump = Math.hypot(lx - last.lx, lz - last.lz);
      if (jump > 0.35 && jump < 8) {
        // add two quads (left + right wheel)
        for (let w = 0; w < 2; w++) {
          const x0 = w === 0 ? last.lx : last.rx, z0 = w === 0 ? last.lz : last.rz;
          const x1 = w === 0 ? lx : rx, z1 = w === 0 ? lz : rz;
          const dx = x1 - x0, dz = z1 - z0;
          const len = Math.hypot(dx, dz) || 1;
          // tire mark width grows with slide strength (hard drifts lay fat rubber)
          const halfW = 0.17 + Math.min(1, strength) * 0.12;
          const nx = -dz / len * halfW, nz = dx / len * halfW;
          const idx = this.skidHead;
          this.skidHead = (this.skidHead + 1) % SKID_QUADS;
          const o = idx * 18;
          const y = 0.065;
          const p = this.skidPos;
          p[o] = x0 - nx; p[o + 1] = y; p[o + 2] = z0 - nz;
          p[o + 3] = x0 + nx; p[o + 4] = y; p[o + 5] = z0 + nz;
          p[o + 6] = x1 + nx; p[o + 7] = y; p[o + 8] = z1 + nz;
          p[o + 9] = x0 - nx; p[o + 10] = y; p[o + 11] = z0 - nz;
          p[o + 12] = x1 + nx; p[o + 13] = y; p[o + 14] = z1 + nz;
          p[o + 15] = x1 - nx; p[o + 16] = y; p[o + 17] = z1 - nz;
          const a = Math.min(0.8, strength * 0.4);
          const ao = idx * 6;
          for (let i2 = 0; i2 < 6; i2++) this.skidAlpha[ao + i2] = a;
          (this as any).skidBirth = (this as any).skidBirth || [];
        }
      }
    }
    this.lastSkid = { lx, lz, rx, rz };
  }

  endSkid(): void { this.lastSkid = null; }

  spawnStreak(px: number, py: number, pz: number, vx: number, vy: number, vz: number, life = 0.22): void {
    if (!this.streaksEnabled) return;
    const idx = this.streakHead;
    this.streakHead = (this.streakHead + 1) % STREAK_CAP;
    const d = this.streakData[idx];
    d.x = px; d.y = py; d.z = pz;
    d.vx = vx; d.vy = vy; d.vz = vz;
    d.life = life;
  }

  // ------------------------------------------------------------------
  update(dt: number, time: number): void {
    // sparks
    let n = 0;
    for (let i = 0; i < SPARK_CAP; i++) {
      const d = this.sparkData[i];
      if (d.life <= 0) { this.sparkPos[i * 3 + 1] = -1000; continue; }
      d.life -= dt;
      d.vy -= 14 * dt;
      this.sparkPos[i * 3] += d.vx * dt;
      this.sparkPos[i * 3 + 1] += d.vy * dt;
      this.sparkPos[i * 3 + 2] += d.vz * dt;
      if (this.sparkPos[i * 3 + 1] < 0.05) { this.sparkPos[i * 3 + 1] = 0.05; d.vy *= -0.35; d.vx *= 0.6; d.vz *= 0.6; }
      const t = Math.max(0, d.life / d.maxLife);
      this.sparkCol[i * 3] = d.r * t; this.sparkCol[i * 3 + 1] = d.g * t; this.sparkCol[i * 3 + 2] = d.b * t;
      (this.sparkGeo.attributes.psize as THREE.BufferAttribute).array[i] = d.size * t;
      n++;
    }
    this.sparkGeo.setDrawRange(0, n > 0 ? SPARK_CAP : 0);
    if (n > 0) {
      this.sparkGeo.attributes.position.needsUpdate = true;
      this.sparkGeo.attributes.color.needsUpdate = true;
      (this.sparkGeo.attributes.psize as THREE.BufferAttribute).needsUpdate = true;
    }

    // smoke
    let m = 0;
    for (let i = 0; i < SMOKE_CAP; i++) {
      const d = this.smokeData[i];
      if (d.life <= 0) { this.smokePos[i * 3 + 1] = -1000; continue; }
      d.life -= dt;
      this.smokePos[i * 3] += d.vx * dt;
      this.smokePos[i * 3 + 1] += d.vy * dt;
      this.smokePos[i * 3 + 2] += d.vz * dt;
      const t = Math.max(0, d.life / d.maxLife);
      // white tire smoke reads as rubber burning off a drift
      const w = d.white;
      this.smokeCol[i * 3] = (0.16 + w * 0.44) * t + 0.03;
      this.smokeCol[i * 3 + 1] = (0.17 + w * 0.46) * t + 0.03;
      this.smokeCol[i * 3 + 2] = (0.2 + w * 0.44) * t + 0.035;
      (this.smokeGeo.attributes.psize as THREE.BufferAttribute).array[i] = d.size * (1.4 - t * 0.7);
      m++;
    }
    this.smokeGeo.setDrawRange(0, m > 0 ? SMOKE_CAP : 0);
    if (m > 0) {
      this.smokeGeo.attributes.position.needsUpdate = true;
      this.smokeGeo.attributes.color.needsUpdate = true;
      (this.smokeGeo.attributes.psize as THREE.BufferAttribute).needsUpdate = true;
    }

    // debris
    for (let i = 0; i < DEBRIS_CAP; i++) {
      const d = this.debrisData[i];
      if (d.life <= 0) continue;
      d.life -= dt;
      d.vy -= 16 * dt;
      d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      d.rx += dt * 9; d.ry += dt * 7;
      if (d.y < 0.1) { d.y = 0.1; d.vy *= -0.4; d.vx *= 0.7; d.vz *= 0.7; }
      this.tmpQ.setFromEuler(new THREE.Euler(d.rx, d.ry, 0));
      this.tmpP.set(d.x, d.y, d.z);
      this.tmpS.setScalar(d.life > 0 ? 1 : 0.001);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.debrisMesh.setMatrixAt(i, this.tmpM4);
    }
    this.debrisMesh.instanceMatrix.needsUpdate = true;

    // flashes
    for (let i = 0; i < FLASH_CAP; i++) {
      if (this.flashLife[i] > 0) {
        this.flashLife[i] -= dt;
        const s = this.flashMeshes[i];
        s.material.opacity = Math.max(0, this.flashLife[i] / 0.16);
        if (this.flashLife[i] <= 0) s.visible = false;
      }
    }

    // shockwave rings + boom lights
    for (let i = 0; i < this.rings.length; i++) {
      if (this.ringLife[i] <= 0) continue;
      this.ringLife[i] -= dt;
      const ring = this.rings[i];
      const maxL = this.ringMax[i];
      const t = 1 - Math.max(0, this.ringLife[i]) / maxL;
      ring.scale.setScalar(0.4 + t * this.ringSize[i]);
      (ring.material as THREE.MeshBasicMaterial).opacity = Math.max(0, this.ringLife[i] / maxL) * 0.7;
      if (this.ringLife[i] <= 0) ring.visible = false;
    }
    for (let i = 0; i < this.boomLights.length; i++) {
      if (this.boomLife[i] <= 0) continue;
      this.boomLife[i] -= dt;
      const l = this.boomLights[i];
      l.intensity *= Math.exp(-7 * dt);
      if (this.boomLife[i] <= 0 || l.intensity < 1) { l.visible = false; l.intensity = 0; this.boomLife[i] = 0; }
    }

    // skid fade
    const skidMat = (this as any).skidMat;
    if (skidMat) skidMat.uniforms.uTime.value = time;
    let dirty = false;
    for (let i = 0; i < this.skidAlpha.length; i++) {
      if (this.skidAlpha[i] > 0) { this.skidAlpha[i] -= dt * 0.045; dirty = true; }
    }
    if (dirty) (this.skidGeo.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
    this.skidGeo.attributes.position.needsUpdate = true;

    // streaks
    let sc = 0;
    for (let i = 0; i < STREAK_CAP; i++) {
      const d = this.streakData[i];
      if (d.life <= 0) continue;
      d.life -= dt;
      d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt;
      const yaw = Math.atan2(d.vx, d.vz);
      this.tmpQ.setFromAxisAngle(this.up, yaw);
      this.tmpP.set(d.x, d.y, d.z);
      this.tmpS.set(1, 1, 1);
      this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.streakMesh.setMatrixAt(sc, this.tmpM4);
      sc++;
    }
    this.streakMesh.count = sc;
    if (sc > 0) this.streakMesh.instanceMatrix.needsUpdate = true;
  }

  clear(): void {
    for (let i = 0; i < SPARK_CAP; i++) this.sparkData[i].life = 0;
    for (let i = 0; i < SMOKE_CAP; i++) this.smokeData[i].life = 0;
    for (let i = 0; i < DEBRIS_CAP; i++) this.debrisData[i].life = 0;
    for (let i = 0; i < FLASH_CAP; i++) { this.flashLife[i] = 0; this.flashMeshes[i].visible = false; }
    for (let i = 0; i < STREAK_CAP; i++) this.streakData[i].life = 0;
    for (let i = 0; i < this.rings.length; i++) { this.ringLife[i] = 0; this.rings[i].visible = false; }
    for (let i = 0; i < this.boomLights.length; i++) { this.boomLife[i] = 0; this.boomLights[i].visible = false; this.boomLights[i].intensity = 0; }
    for (let i = 0; i < this.skidAlpha.length; i++) this.skidAlpha[i] = 0;
    (this.skidGeo.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
    this.lastSkid = null;
  }
}
