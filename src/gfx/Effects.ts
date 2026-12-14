// GPU-friendly pooled effects: sparks, smoke, debris, impact flashes,
// drift skid marks, high-speed streaks, nitro trails.

import * as THREE from 'three';
import { rand } from '../utils/math';
import type { StrikeZone } from '../types';

const SPARK_CAP = 1400;
const SMOKE_CAP = 700;
const DEBRIS_CAP = 48;
const FLASH_CAP = 10;
const SKID_QUADS = 420;
const STREAK_CAP = 64;
const TRAIL_PTS = 24;
const TRAIL_VERTS = 2 * (TRAIL_PTS - 1) * 6; // 2 ribbons (L+R), 6 verts per quad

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

  // Heat-6 EMP strike telegraph ring pool
  private strikeGroups: {
    group: THREE.Group;
    inner: THREE.Mesh;
    disc: THREE.Mesh;
    laser: THREE.Mesh;
  }[] = [];

  // NFS Cruiser Tailgate EMP targeting laser beams (crimson -> white-hot lock)
  private empBeams: THREE.Mesh[] = [];
  private empBeamTargetRing!: THREE.Mesh;
  private empVecA = new THREE.Vector3();
  private empVecB = new THREE.Vector3();
  private empDir = new THREE.Vector3();

  // Police Grappling Tether Cables ("Rassi" high-tensile glowing catenary cables, 1 draw call!)
  private tetherSegMesh!: THREE.InstancedMesh;
  private tetherClampMesh!: THREE.InstancedMesh;
  private tetherCol = new THREE.Color();
  private tetherP0 = new THREE.Vector3();
  private tetherP1 = new THREE.Vector3();
  private tetherMid = new THREE.Vector3();
  private tetherSegDir = new THREE.Vector3();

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
  private skidPosDirty = false;
  private lastSkid: { lx: number; lz: number; rx: number; rz: number } | null = null;

  // speed streaks
  private streakMesh!: THREE.InstancedMesh;
  private streakData: { x: number; y: number; z: number; vx: number; vz: number; vy: number; life: number }[] = [];
  private streakHead = 0;

  // 3D NFS ribbon light trails (taillight & nitro/overdrive afterburner)
  private tailTrailGeo!: THREE.BufferGeometry;
  private tailTrailPos!: Float32Array;
  private tailTrailCol!: Float32Array;
  private tailPts: { lx: number; ly: number; lz: number; rx: number; ry: number; rz: number; a: number }[] = [];
  private nitroTrailGeo!: THREE.BufferGeometry;
  private nitroTrailPos!: Float32Array;
  private nitroTrailCol!: Float32Array;
  private nitroPts: { lx: number; ly: number; lz: number; rx: number; ry: number; rz: number; r: number; g: number; b: number; a: number }[] = [];
  private trailTimer = 0;
  private lastTrailX = 0;
  private lastTrailZ = 0;
  private trailInit = false;

  private tmpM4 = new THREE.Matrix4();
  private tmpQ = new THREE.Quaternion();
  private tmpE = new THREE.Euler();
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
    this.buildRibbons();
    this.buildShock();
    this.buildStrikeRings();
    this.buildEmpBeams();
    this.buildTetherCables();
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
    const geo = new THREE.PlaneGeometry(0.055, 5.4);
    geo.rotateX(Math.PI / 2); // lay flat, long axis along z
    const mat = new THREE.MeshBasicMaterial({
      color: 0x8ad8ff, transparent: true, opacity: 0.26, blending: THREE.AdditiveBlending, depthWrite: false,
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

  private buildRibbons(): void {
    const makeRibbon = () => {
      const pos = new Float32Array(TRAIL_VERTS * 3);
      const col = new Float32Array(TRAIL_VERTS * 4);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
      geo.setAttribute('aCol', new THREE.BufferAttribute(col, 4).setUsage(THREE.DynamicDrawUsage));
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        vertexShader: `
          attribute vec4 aCol; varying vec4 vC;
          void main() {
            vC = aCol;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          varying vec4 vC;
          void main() {
            if (vC.a <= 0.004) discard;
            gl_FragColor = vC;
          }`,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = 3;
      this.scene.add(mesh);
      return { geo, pos, col };
    };
    const tail = makeRibbon();
    this.tailTrailGeo = tail.geo; this.tailTrailPos = tail.pos; this.tailTrailCol = tail.col;
    const nitro = makeRibbon();
    this.nitroTrailGeo = nitro.geo; this.nitroTrailPos = nitro.pos; this.nitroTrailCol = nitro.col;
    for (let i = 0; i < TRAIL_PTS; i++) {
      this.tailPts.push({ lx: 0, ly: -50, lz: 0, rx: 0, ry: -50, rz: 0, a: 0 });
      this.nitroPts.push({ lx: 0, ly: -50, lz: 0, rx: 0, ry: -50, rz: 0, r: 0.3, g: 0.9, b: 1, a: 0 });
    }
  }

  updatePlayerTrails(
    dt: number, x: number, y: number, z: number, heading: number,
    speed: number, braking: boolean, nitro: boolean, overdrive: boolean, driftBoost: boolean, halfW = 0.95
  ): void {
    const fx = Math.sin(heading), fz = Math.cos(heading);
    const lxAxis = fz, lzAxis = -fx;

    const jumped = !this.trailInit || Math.hypot(x - this.lastTrailX, z - this.lastTrailZ) > 16;
    this.lastTrailX = x;
    this.lastTrailZ = z;
    if (jumped) {
      this.trailInit = true;
      this.trailTimer = 0;
      for (let i = 0; i < TRAIL_PTS; i++) {
        this.tailPts[i].a = 0;
        this.nitroPts[i].a = 0;
      }
    }

    const tlX = x - fx * 2.54 + lxAxis * (halfW * 0.92), tlZ = z - fz * 2.54 + lzAxis * (halfW * 0.92), tlY = y + 0.76;
    const trX = x - fx * 2.54 - lxAxis * (halfW * 0.92), trZ = z - fz * 2.54 - lzAxis * (halfW * 0.92), trY = y + 0.76;
    const nlX = x - fx * 2.58 + lxAxis * 0.59, nlZ = z - fz * 2.58 + lzAxis * 0.59, nlY = y + 0.27;
    const nrX = x - fx * 2.58 - lxAxis * 0.59, nrZ = z - fz * 2.58 - lzAxis * 0.59, nrY = y + 0.27;

    const tailAlpha = braking ? 0.62 : (speed > 36 ? Math.min(0.42, (speed - 36) / 65 * 0.42) : 0);
    const nitroOn = nitro || overdrive || driftBoost;
    const nitroAlpha = overdrive ? 0.65 : (driftBoost ? 0.58 : (nitro ? 0.52 : 0));
    const nr = (overdrive || driftBoost) ? 1.0 : 0.25;
    const ng = (overdrive || driftBoost) ? 0.72 : 0.88;
    const nb = (overdrive || driftBoost) ? 0.22 : 1.0;

    this.trailTimer += dt;
    if (this.trailTimer >= 0.015) {
      this.trailTimer = 0;
      for (let i = TRAIL_PTS - 1; i > 0; i--) {
        const dt0 = this.tailPts[i], sr0 = this.tailPts[i - 1];
        dt0.lx = sr0.lx; dt0.ly = sr0.ly; dt0.lz = sr0.lz;
        dt0.rx = sr0.rx; dt0.ry = sr0.ry; dt0.rz = sr0.rz;
        dt0.a = sr0.a * 0.88;

        const dn0 = this.nitroPts[i], sn0 = this.nitroPts[i - 1];
        dn0.lx = sn0.lx; dn0.ly = sn0.ly; dn0.lz = sn0.lz;
        dn0.rx = sn0.rx; dn0.ry = sn0.ry; dn0.rz = sn0.rz;
        dn0.r = sn0.r; dn0.g = sn0.g; dn0.b = sn0.b;
        dn0.a = sn0.a * 0.85;
      }
    }

    const t0 = this.tailPts[0];
    t0.lx = tlX; t0.ly = tlY; t0.lz = tlZ; t0.rx = trX; t0.ry = trY; t0.rz = trZ; t0.a = tailAlpha;
    const n0 = this.nitroPts[0];
    n0.lx = nlX; n0.ly = nlY; n0.lz = nlZ; n0.rx = nrX; n0.ry = nrY; n0.rz = nrZ;
    n0.r = nr; n0.g = ng; n0.b = nb; n0.a = nitroAlpha;

    // write triangle strips into buffers
    let vi = 0;
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i < TRAIL_PTS - 1; i++) {
        const p0 = this.tailPts[i], p1 = this.tailPts[i + 1];
        const x0 = side === 0 ? p0.lx : p0.rx, y0 = side === 0 ? p0.ly : p0.ry, z0 = side === 0 ? p0.lz : p0.rz;
        const x1 = side === 0 ? p1.lx : p1.rx, y1 = side === 0 ? p1.ly : p1.ry, z1 = side === 0 ? p1.lz : p1.rz;
        const h0 = 0.048 * (1 - i / TRAIL_PTS);
        const h1 = 0.048 * (1 - (i + 1) / TRAIL_PTS);
        const a0 = p0.a * (1 - i / TRAIL_PTS);
        const a1 = p1.a * (1 - (i + 1) / TRAIL_PTS);
        this.writeTrailQuad(this.tailTrailPos, this.tailTrailCol, vi, x0, y0, z0, x1, y1, z1, h0, h1, 1.0, 0.16, 0.22, a0, a1);
        vi += 6;
      }
    }
    this.tailTrailGeo.attributes.position.needsUpdate = true;
    (this.tailTrailGeo.attributes.aCol as THREE.BufferAttribute).needsUpdate = true;

    let ni = 0;
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i < TRAIL_PTS - 1; i++) {
        const p0 = this.nitroPts[i], p1 = this.nitroPts[i + 1];
        const x0 = side === 0 ? p0.lx : p0.rx, y0 = side === 0 ? p0.ly : p0.ry, z0 = side === 0 ? p0.lz : p0.rz;
        const x1 = side === 0 ? p1.lx : p1.rx, y1 = side === 0 ? p1.ly : p1.ry, z1 = side === 0 ? p1.lz : p1.rz;
        const w0 = (nitroOn ? 0.11 : 0.06) * (1 - i / TRAIL_PTS);
        const w1 = (nitroOn ? 0.11 : 0.06) * (1 - (i + 1) / TRAIL_PTS);
        const a0 = p0.a * (1 - i / TRAIL_PTS);
        const a1 = p1.a * (1 - (i + 1) / TRAIL_PTS);
        this.writeTrailQuad(this.nitroTrailPos, this.nitroTrailCol, ni, x0, y0, z0, x1, y1, z1, w0, w1, p0.r, p0.g, p0.b, a0, a1);
        ni += 6;
      }
    }
    this.nitroTrailGeo.attributes.position.needsUpdate = true;
    (this.nitroTrailGeo.attributes.aCol as THREE.BufferAttribute).needsUpdate = true;
  }

  private writeTrailQuad(
    pos: Float32Array, col: Float32Array, vStart: number,
    x0: number, y0: number, z0: number, x1: number, y1: number, z1: number,
    h0: number, h1: number, r: number, g: number, b: number, a0: number, a1: number
  ): void {
    const p = vStart * 3;
    pos[p] = x0; pos[p + 1] = y0 - h0; pos[p + 2] = z0;
    pos[p + 3] = x0; pos[p + 4] = y0 + h0; pos[p + 5] = z0;
    pos[p + 6] = x1; pos[p + 7] = y1 + h1; pos[p + 8] = z1;
    pos[p + 9] = x0; pos[p + 10] = y0 - h0; pos[p + 11] = z0;
    pos[p + 12] = x1; pos[p + 13] = y1 + h1; pos[p + 14] = z1;
    pos[p + 15] = x1; pos[p + 16] = y1 - h1; pos[p + 17] = z1;
    const c = vStart * 4;
    col[c] = r; col[c + 1] = g; col[c + 2] = b; col[c + 3] = a0;
    col[c + 4] = r; col[c + 5] = g; col[c + 6] = b; col[c + 7] = a0;
    col[c + 8] = r; col[c + 9] = g; col[c + 10] = b; col[c + 11] = a1;
    col[c + 12] = r; col[c + 13] = g; col[c + 14] = b; col[c + 15] = a0;
    col[c + 16] = r; col[c + 17] = g; col[c + 18] = b; col[c + 19] = a1;
    col[c + 20] = r; col[c + 21] = g; col[c + 22] = b; col[c + 23] = a1;
  }

  spawnSpray(x: number, y: number, z: number, vx: number, vz: number): void {
    if (this.budget < 0.35) return;
    const idx = this.smokeHead;
    this.smokeHead = (this.smokeHead + 1) % SMOKE_CAP;
    const d = this.smokeData[idx];
    d.vx = vx * 0.15 + rand(-1.4, 1.4);
    d.vz = vz * 0.15 + rand(-1.4, 1.4);
    d.vy = rand(1.4, 3.2);
    d.life = d.maxLife = rand(0.18, 0.34);
    d.size = rand(0.7, 1.35);
    d.white = 0.65;
    this.smokePos[idx * 3] = x + rand(-0.2, 0.2);
    this.smokePos[idx * 3 + 1] = y;
    this.smokePos[idx * 3 + 2] = z + rand(-0.2, 0.2);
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
      d.white = dark ? -0.1 : white;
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
      // Keep pooled PointLights permanently visible (intensity=0 when idle) so Three.js
      // never changes NUM_POINT_LIGHTS and triggers synchronous 2-4s FXC shader recompiles!
      const l = new THREE.PointLight(0xffa050, 0, 60, 1.6);
      l.visible = true;
      this.scene.add(l);
      this.boomLights.push(l);
      this.boomLife.push(0);
    }
  }

  private buildStrikeRings(): void {
    const outerGeo = new THREE.RingGeometry(0.92, 1.0, 48);
    outerGeo.rotateX(-Math.PI / 2);
    const innerGeo = new THREE.RingGeometry(0.84, 1.0, 40);
    innerGeo.rotateX(-Math.PI / 2);
    const discGeo = new THREE.CircleGeometry(1.0, 32);
    discGeo.rotateX(-Math.PI / 2);
    const laserGeo = new THREE.CylinderGeometry(0.18, 0.35, 60, 8, 1, true);
    laserGeo.translate(0, 30, 0);

    for (let i = 0; i < 3; i++) {
      const group = new THREE.Group();
      const outer = new THREE.Mesh(outerGeo, new THREE.MeshBasicMaterial({
        color: 0xff2b4a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      const inner = new THREE.Mesh(innerGeo, new THREE.MeshBasicMaterial({
        color: 0xffb02b, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({
        color: 0xff1e4a, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      const laser = new THREE.Mesh(laserGeo, new THREE.MeshBasicMaterial({
        color: 0xff2b4a, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      outer.position.y = 0.12;
      inner.position.y = 0.14;
      disc.position.y = 0.10;
      group.add(outer, inner, disc, laser);
      group.visible = false;
      this.scene.add(group);
      this.strikeGroups.push({ group, inner, disc, laser });
    }
  }

  syncStrikes(zones: StrikeZone[], time: number): void {
    let idx = 0;
    for (let i = 0; i < zones.length; i++) {
      const z = zones[i];
      if (!z.active || idx >= this.strikeGroups.length) continue;
      const sg = this.strikeGroups[idx++];
      sg.group.visible = true;
      sg.group.position.set(z.x, 0, z.z);
      sg.group.scale.set(z.radius, 1, z.radius);
      const prog = Math.max(0, Math.min(1, 1 - z.t / Math.max(0.01, z.maxT)));
      const inv = Math.max(0.05, 1 - prog);
      sg.inner.scale.setScalar(inv);
      (sg.disc.material as THREE.MeshBasicMaterial).opacity = 0.10 + prog * 0.28;
      (sg.laser.material as THREE.MeshBasicMaterial).opacity = 0.25 + 0.25 * Math.sin(time * 22);
      sg.laser.scale.set(1 / Math.max(1, z.radius), 1, 1 / Math.max(1, z.radius));
    }
    for (let i = idx; i < this.strikeGroups.length; i++) {
      this.strikeGroups[i].group.visible = false;
    }
  }

  private buildEmpBeams(): void {
    const geo = new THREE.CylinderGeometry(0.055, 0.055, 1, 6, 1, true);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: 0xff2b4a, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      m.visible = false;
      m.frustumCulled = false;
      this.scene.add(m);
      this.empBeams.push(m);
    }
    const rGeo = new THREE.RingGeometry(1.8, 2.3, 28);
    rGeo.rotateX(-Math.PI / 2);
    this.empBeamTargetRing = new THREE.Mesh(rGeo, new THREE.MeshBasicMaterial({
      color: 0xff2b4a, transparent: true, opacity: 0.72,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
    }));
    this.empBeamTargetRing.visible = false;
    this.empBeamTargetRing.frustumCulled = false;
    this.scene.add(this.empBeamTargetRing);
  }

  syncEmpBeams(
    beams: { sx: number; sy: number; sz: number; tx: number; ty: number; tz: number; prog: number }[],
    time: number
  ): void {
    let maxProg = 0;
    let tX = 0, tY = 0, tZ = 0;
    for (let i = 0; i < this.empBeams.length; i++) {
      const m = this.empBeams[i];
      if (i >= beams.length) {
        m.visible = false;
        continue;
      }
      const b = beams[i];
      this.empVecA.set(b.sx, b.sy + 0.9, b.sz);
      this.empVecB.set(b.tx, b.ty + 0.8, b.tz);
      this.empDir.subVectors(this.empVecB, this.empVecA);
      const len = this.empDir.length();
      if (len < 0.5) { m.visible = false; continue; }
      m.visible = true;
      m.position.copy(this.empVecA).addScaledVector(this.empDir, 0.5);
      this.empDir.divideScalar(len);
      m.quaternion.setFromUnitVectors(this.up, this.empDir);
      const pulse = 1 + 0.45 * b.prog + 0.25 * Math.sin(time * (14 + b.prog * 22));
      m.scale.set(pulse, len, pulse);
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.color.setRGB(1.0, 0.18 + b.prog * 0.72, 0.28 + b.prog * 0.62);
      mat.opacity = 0.55 + b.prog * 0.4;
      if (b.prog > maxProg) { maxProg = b.prog; tX = b.tx; tY = b.ty; tZ = b.tz; }
    }
    if (maxProg > 0.05) {
      this.empBeamTargetRing.visible = true;
      this.empBeamTargetRing.position.set(tX, tY + 0.22, tZ);
      const shrink = 1.45 - maxProg * 0.65;
      this.empBeamTargetRing.scale.setScalar(shrink);
      this.empBeamTargetRing.rotation.y = time * 4;
      const rmat = this.empBeamTargetRing.material as THREE.MeshBasicMaterial;
      rmat.color.setRGB(1.0, 0.2 + maxProg * 0.65, 0.25 + maxProg * 0.55);
      rmat.opacity = 0.42 + maxProg * 0.45;
    } else {
      this.empBeamTargetRing.visible = false;
    }
  }

  // ------------------------------------------------------------------
  // 3D Police Grappling Tether Cables ("Rassi"): segmented catenary steel-plasma rope
  // with glowing winch & rear-bumper harpoon clamps (zero per-frame allocs!)
  // ------------------------------------------------------------------
  private buildTetherCables(): void {
    const SEG_PER_CABLE = 12;
    const MAX_CABLES = 2;
    const segGeo = new THREE.CylinderGeometry(0.068, 0.068, 1.0, 6, 1, false);
    const segMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.tetherSegMesh = new THREE.InstancedMesh(segGeo, segMat, SEG_PER_CABLE * MAX_CABLES);
    this.tetherSegMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(SEG_PER_CABLE * MAX_CABLES * 3), 3);
    this.tetherSegMesh.frustumCulled = false;
    this.tetherSegMesh.matrixAutoUpdate = false;
    this.tetherSegMesh.count = 0;
    this.scene.add(this.tetherSegMesh);

    const clampGeo = new THREE.OctahedronGeometry(0.24, 1);
    const clampMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.tetherClampMesh = new THREE.InstancedMesh(clampGeo, clampMat, MAX_CABLES * 2);
    this.tetherClampMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX_CABLES * 2 * 3), 3);
    this.tetherClampMesh.frustumCulled = false;
    this.tetherClampMesh.matrixAutoUpdate = false;
    this.tetherClampMesh.count = 0;
    this.scene.add(this.tetherClampMesh);
  }

  syncTethers(
    cables: { sx: number; sy: number; sz: number; tx: number; ty: number; tz: number; tension: number }[],
    time: number
  ): void {
    const SEG = 12;
    let segIdx = 0;
    let clampIdx = 0;
    const count = Math.min(2, cables.length);
    for (let c = 0; c < count; c++) {
      const cb = cables[c];
      const dx = cb.tx - cb.sx, dy = cb.ty - cb.sy, dz = cb.tz - cb.sz;
      const distLen = Math.hypot(dx, dy, dz);
      if (distLen < 0.8) continue;

      // Slight catenary sag when slack; pulls taut & vibrates furiously as tension nears snap!
      const sag = Math.max(0.06, (1 - cb.tension) * Math.min(1.15, distLen * 0.035));
      const vibe = cb.tension > 0.45 ? Math.sin(time * 52 + c * 3.1) * 0.14 * cb.tension : 0;
      const perpX = -dz / distLen, perpZ = dx / distLen;

      // Color shifts electric cyan/amber -> incandescent red-gold near snap!
      const pulse = 0.88 + 0.28 * Math.sin(time * (14 + cb.tension * 26));
      if (cb.tension > 0.65) {
        this.tetherCol.setRGB(2.0 * pulse, (0.95 - (cb.tension - 0.65) * 1.8) * pulse, 0.22 * pulse);
      } else {
        this.tetherCol.setRGB(1.55 * pulse, 1.05 * pulse, 0.35 + (1 - cb.tension) * 0.9);
      }

      for (let s = 0; s < SEG; s++) {
        const u0 = s / SEG;
        const u1 = (s + 1) / SEG;
        const arch0 = 4 * u0 * (1 - u0);
        const arch1 = 4 * u1 * (1 - u1);
        this.tetherP0.set(
          cb.sx + dx * u0 + perpX * vibe * arch0,
          cb.sy + dy * u0 - sag * arch0,
          cb.sz + dz * u0 + perpZ * vibe * arch0
        );
        this.tetherP1.set(
          cb.sx + dx * u1 + perpX * vibe * arch1,
          cb.sy + dy * u1 - sag * arch1,
          cb.sz + dz * u1 + perpZ * vibe * arch1
        );
        this.tetherSegDir.subVectors(this.tetherP1, this.tetherP0);
        const segLen = this.tetherSegDir.length();
        if (segLen < 0.001) continue;
        this.tetherMid.copy(this.tetherP0).addScaledVector(this.tetherSegDir, 0.5);
        this.tetherSegDir.divideScalar(segLen);
        this.tmpQ.setFromUnitVectors(this.up, this.tetherSegDir);
        const thick = 1.0 + cb.tension * 0.45;
        this.tmpS.set(thick, segLen + 0.06, thick);
        this.tmpM4.compose(this.tetherMid, this.tmpQ, this.tmpS);
        this.tetherSegMesh.setMatrixAt(segIdx, this.tmpM4);
        this.tetherSegMesh.setColorAt(segIdx, this.tetherCol);
        segIdx++;
      }

      // Glowing harpoon anchor nodes at both police winch & player rear hitch
      for (let end = 0; end < 2; end++) {
        this.tmpP.set(end === 0 ? cb.sx : cb.tx, end === 0 ? cb.sy : cb.ty, end === 0 ? cb.sz : cb.tz);
        this.tmpE.set(time * 5, time * 7 + c, 0);
        this.tmpQ.setFromEuler(this.tmpE);
        this.tmpS.setScalar(1.0 + 0.35 * cb.tension);
        this.tmpM4.compose(this.tmpP, this.tmpQ, this.tmpS);
        this.tetherClampMesh.setMatrixAt(clampIdx, this.tmpM4);
        this.tetherClampMesh.setColorAt(clampIdx, this.tetherCol);
        clampIdx++;
      }
    }
    this.tetherSegMesh.count = segIdx;
    this.tetherClampMesh.count = clampIdx;
    if (segIdx > 0) {
      this.tetherSegMesh.instanceMatrix.needsUpdate = true;
      if (this.tetherSegMesh.instanceColor) this.tetherSegMesh.instanceColor.needsUpdate = true;
    }
    if (clampIdx > 0) {
      this.tetherClampMesh.instanceMatrix.needsUpdate = true;
      if (this.tetherClampMesh.instanceColor) this.tetherClampMesh.instanceColor.needsUpdate = true;
    }
  }

  revivalWave(x: number, y: number, z: number, radius = 36): void {
    this.spawnSpark(x, y + 0.9, z, 110, 10, 26, false);
    this.spawnSpark(x, y + 1.1, z, 70, 9, 22, true);
    this.spawnFlash(x, y + 1.4, z, 15);
    // Double expanding breakout shockwave (golden core + cyan plasma rim)
    for (let k = 0; k < 2; k++) {
      const ri = this.ringHead;
      this.ringHead = (this.ringHead + 1) % this.rings.length;
      const ring = this.rings[ri];
      ring.position.set(x, y + 0.4 + k * 0.35, z);
      ring.scale.setScalar(0.6);
      ring.visible = true;
      const rmat = ring.material as THREE.MeshBasicMaterial;
      rmat.color.setHex(k === 0 ? 0xffd24c : 0x00f0ff);
      rmat.opacity = 0.88;
      this.ringLife[ri] = 0.85 + k * 0.2;
      this.ringMax[ri] = 0.85 + k * 0.2;
      this.ringSize[ri] = radius * (k === 0 ? 0.82 : 1.05);
    }
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, y + 2.6, z);
    l.color.setHex(0xffd268);
    l.intensity = 90;
    l.distance = 62;
    this.boomLife[bi] = 0.55;
  }

  spawnRotorDust(x: number, z: number): void {
    if (this.budget < 0.35) return;
    for (let i = 0; i < 4; i++) {
      const idx = this.smokeHead;
      this.smokeHead = (this.smokeHead + 1) % SMOKE_CAP;
      const d = this.smokeData[idx];
      const ang = rand(0, Math.PI * 2);
      const spd = rand(4.5, 9.5);
      d.vx = Math.cos(ang) * spd;
      d.vz = Math.sin(ang) * spd;
      d.vy = rand(0.9, 2.6);
      d.life = d.maxLife = rand(0.55, 1.15);
      d.size = rand(2.0, 3.6);
      d.white = 0.45;
      this.smokePos[idx * 3] = x + Math.cos(ang) * rand(1.5, 4.5);
      this.smokePos[idx * 3 + 1] = 0.35;
      this.smokePos[idx * 3 + 2] = z + Math.sin(ang) * rand(1.5, 4.5);
    }
  }

  spawnFlash(x: number, y: number, z: number, size: number): void {
    const idx = this.flashHead;
    this.flashHead = (this.flashHead + 1) % FLASH_CAP;
    const s = this.flashMeshes[idx];
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    s.material.opacity = 0.55;
    s.visible = true;
    this.flashLife[idx] = 0.16;
  }

  explosion(x: number, y: number, z: number, big = false): void {
    this.spawnSpark(x, y + 0.6, z, big ? 120 : 70, 6, big ? 20 : 15, true);
    this.spawnSmoke(x, y + 0.8, z, big ? 22 : 14, false, 0.1);
    this.spawnFlash(x, y + 0.7, z, big ? 14 : 10);
    this.spawnDebris(x, y, z, big ? 18 : 9, big ? 13 : 8);
    // shockwave ring
    const ri = this.ringHead;
    this.ringHead = (this.ringHead + 1) % this.rings.length;
    const ring = this.rings[ri];
    ring.position.set(x, 0.25, z);
    ring.scale.setScalar(0.4);
    ring.visible = true;
    const rmat = ring.material as THREE.MeshBasicMaterial;
    rmat.color.setHex(0xffc27d);
    rmat.opacity = big ? 0.75 : 0.55;
    this.ringLife[ri] = big ? 0.85 : 0.55;
    this.ringMax[ri] = big ? 0.85 : 0.55;
    this.ringSize[ri] = big ? 17 : 12;
    // dynamic light flash (capped so it never blinds the camera)
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, y + 1.5, z);
    l.color.setHex(0xffa050);
    l.intensity = big ? 85 : 48;
    l.distance = big ? 55 : 40;
    this.boomLife[bi] = 0.45;
  }

  empWave(x: number, z: number, radius: number): void {
    this.spawnSpark(x, 0.8, z, 48, 8, 22, false);
    this.spawnFlash(x, 1.0, z, 12);
    const ri = this.ringHead;
    this.ringHead = (this.ringHead + 1) % this.rings.length;
    const ring = this.rings[ri];
    ring.position.set(x, 0.35, z);
    ring.scale.setScalar(0.5);
    ring.visible = true;
    const rmat = ring.material as THREE.MeshBasicMaterial;
    rmat.color.setHex(0x00f0ff);
    rmat.opacity = 0.8;
    this.ringLife[ri] = 0.65;
    this.ringMax[ri] = 0.65;
    this.ringSize[ri] = radius;
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, 2.0, z);
    l.color.setHex(0x00e8ff);
    l.intensity = 75;
    l.distance = 50;
    this.boomLife[bi] = 0.42;
  }

  overdriveWave(x: number, z: number): void {
    this.spawnSpark(x, 0.8, z, 40, 7, 19, true);
    this.spawnFlash(x, 1.0, z, 13);
    const ri = this.ringHead;
    this.ringHead = (this.ringHead + 1) % this.rings.length;
    const ring = this.rings[ri];
    ring.position.set(x, 0.35, z);
    ring.scale.setScalar(0.5);
    ring.visible = true;
    const rmat = ring.material as THREE.MeshBasicMaterial;
    rmat.color.setHex(0xffc838);
    rmat.opacity = 0.8;
    this.ringLife[ri] = 0.7;
    this.ringMax[ri] = 0.7;
    this.ringSize[ri] = 18;
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, 2.0, z);
    l.color.setHex(0xffb830);
    l.intensity = 80;
    l.distance = 52;
    this.boomLife[bi] = 0.45;
  }

  repairWave(x: number, z: number): void {
    this.spawnSpark(x, 0.9, z, 36, 6, 16, false);
    this.spawnFlash(x, 1.2, z, 11);
    const ri = this.ringHead;
    this.ringHead = (this.ringHead + 1) % this.rings.length;
    const ring = this.rings[ri];
    ring.position.set(x, 0.35, z);
    ring.scale.setScalar(0.5);
    ring.visible = true;
    const rmat = ring.material as THREE.MeshBasicMaterial;
    rmat.color.setHex(0x00ffb2);
    rmat.opacity = 0.78;
    this.ringLife[ri] = 0.65;
    this.ringMax[ri] = 0.65;
    this.ringSize[ri] = 14;
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, 2.2, z);
    l.color.setHex(0x00ffb2);
    l.intensity = 70;
    l.distance = 48;
    this.boomLife[bi] = 0.45;
  }

  strikeBlast(x: number, z: number, radius: number): void {
    this.spawnSpark(x, 0.8, z, 90, 8, 24, true);
    this.spawnSmoke(x, 1.0, z, 16, true, 0);
    this.spawnFlash(x, 1.4, z, 15);
    this.spawnDebris(x, 0.5, z, 14, 14);
    const ri = this.ringHead;
    this.ringHead = (this.ringHead + 1) % this.rings.length;
    const ring = this.rings[ri];
    ring.position.set(x, 0.35, z);
    ring.scale.setScalar(0.6);
    ring.visible = true;
    const rmat = ring.material as THREE.MeshBasicMaterial;
    rmat.color.setHex(0xff1e4a);
    rmat.opacity = 0.82;
    this.ringLife[ri] = 0.75;
    this.ringMax[ri] = 0.75;
    this.ringSize[ri] = radius * 1.2;
    const bi = this.boomHead;
    this.boomHead = (this.boomHead + 1) % this.boomLights.length;
    const l = this.boomLights[bi];
    l.position.set(x, 2.5, z);
    l.color.setHex(0xff1e4a);
    l.intensity = 95;
    l.distance = 60;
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
          this.skidPosDirty = true;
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
      this.smokeCol[i * 3] = Math.max(0.02, (0.16 + w * 0.44) * t + 0.03);
      this.smokeCol[i * 3 + 1] = Math.max(0.02, (0.17 + w * 0.46) * t + 0.03);
      this.smokeCol[i * 3 + 2] = Math.max(0.02, (0.2 + w * 0.44) * t + 0.035);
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
      this.tmpE.set(d.rx, d.ry, 0);
      this.tmpQ.setFromEuler(this.tmpE);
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
        s.material.opacity = Math.max(0, (this.flashLife[i] / 0.16) * 0.55);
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
      if (this.boomLife[i] <= 0 || l.intensity < 1) { l.intensity = 0; this.boomLife[i] = 0; }
    }

    // skid fade
    const skidMat = (this as any).skidMat;
    if (skidMat) skidMat.uniforms.uTime.value = time;
    let dirty = false;
    for (let i = 0; i < this.skidAlpha.length; i++) {
      if (this.skidAlpha[i] > 0) { this.skidAlpha[i] -= dt * 0.045; dirty = true; }
    }
    if (dirty) (this.skidGeo.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
    if (this.skidPosDirty) {
      this.skidGeo.attributes.position.needsUpdate = true;
      this.skidPosDirty = false;
    }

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
    for (let i = 0; i < this.boomLights.length; i++) { this.boomLife[i] = 0; this.boomLights[i].intensity = 0; }
    for (let i = 0; i < this.skidAlpha.length; i++) this.skidAlpha[i] = 0;
    (this.skidGeo.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
    this.lastSkid = null;
    this.trailInit = false;
    for (let i = 0; i < TRAIL_PTS; i++) {
      this.tailPts[i].a = 0;
      this.nitroPts[i].a = 0;
    }
    this.tailTrailCol.fill(0);
    this.nitroTrailCol.fill(0);
    (this.tailTrailGeo.attributes.aCol as THREE.BufferAttribute).needsUpdate = true;
    (this.nitroTrailGeo.attributes.aCol as THREE.BufferAttribute).needsUpdate = true;
    if (this.tetherSegMesh) this.tetherSegMesh.count = 0;
    if (this.tetherClampMesh) this.tetherClampMesh.count = 0;
  }
}
