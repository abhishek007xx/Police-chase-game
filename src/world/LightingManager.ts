// Nighttime Shanghai atmospheric lighting, PMREM neon reflections,
// cosmic midnight sky dome with a textured moon, 3,200 twinkling stars,
// and smooth per-district atmospheric fog mood transitions.

import * as THREE from 'three';
import { hash01, rand } from '../utils/math';
import { DISTRICTS } from './Districts';
import type { DistrictId } from '../types';

export class LightingManager {
  skyGroup = new THREE.Group();
  private starMat: THREE.ShaderMaterial | null = null;
  private moonMat!: THREE.MeshBasicMaterial;
  private targetFogColor = new THREE.Color(0x091026);
  private currentFogColor = new THREE.Color(0x091026);
  private skyMat: THREE.ShaderMaterial | null = null;

  build(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    this.buildEnvironmentReflections(scene, renderer);
    this.buildSkyDome();
    scene.add(this.skyGroup);

    // Pure Midnight Cyberpunk volumetric haze: distant towers dissolve smoothly into electric cyan/violet mist
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(this.currentFogColor);
      scene.fog.density = 0.00115;
    }
  }

  private buildEnvironmentReflections(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    const env = new THREE.Scene();
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(160, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0x080e22, side: THREE.BackSide })
    );
    env.add(dome);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      new THREE.MeshBasicMaterial({ color: 0x050814 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5;
    env.add(floor);

    // High-contrast cyberpunk neon reflection strips (vivid cyan, hot magenta, electric blue, violet)
    // so wet asphalt puddles, glass skyscrapers & glossy car paint reflect authentic Ref 1/3 neon light!
    const cardGeo = new THREE.PlaneGeometry(78, 28);
    const mk = (color: number, x: number, y: number, z: number, ry: number, s: number, mul = 1.6) => {
      const c = new THREE.Color(color).multiplyScalar(mul);
      const m = new THREE.Mesh(cardGeo, new THREE.MeshBasicMaterial({ color: c }));
      m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s);
      env.add(m);
    };
    const stripGeo = new THREE.PlaneGeometry(14, 110);
    const mkVert = (color: number, x: number, y: number, z: number, ry: number) => {
      const c = new THREE.Color(color).multiplyScalar(2.2);
      const m = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: c }));
      m.position.set(x, y, z); m.rotation.y = ry;
      env.add(m);
    };
    mk(0x00f0ff, 0, 36, 92, Math.PI, 2.4, 2.0);
    mk(0xff1ec8, 72, 40, 44, -Math.PI / 3, 2.2, 2.0);
    mk(0x6e38ff, -76, 32, -22, Math.PI / 2.2, 2.2, 1.8);
    mk(0x1888ff, 0, 28, -94, 0, 2.3, 1.9);
    mk(0xff3478, -68, 22, 58, Math.PI / 4, 1.8, 1.7);
    mk(0x1cf4ff, 76, 20, -48, -Math.PI / 1.8, 1.8, 1.8);
    // Vertical neon skyscraper edge reflection bars
    mkVert(0x00f4ff, -42, 45, 86, Math.PI);
    mkVert(0xff22d0, 46, 48, 84, Math.PI);
    mkVert(0x3898ff, 84, 42, -12, -Math.PI / 2);
    mkVert(0xd832ff, -84, 42, 12, Math.PI / 2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(env, 0.035).texture;
    pmrem.dispose();
  }

  private radialTexture(inner: string, outer: string): THREE.CanvasTexture {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const g = cv.getContext('2d')!;
    const grad = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, inner);
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(cv);
  }

  private makeMoonTexture(): THREE.CanvasTexture {
    const S = 512;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const g = cv.getContext('2d')!;
    const cx = S * 0.5, cy = S * 0.5, R = S * 0.48;

    const baseGrad = g.createRadialGradient(cx - R * 0.22, cy - R * 0.2, R * 0.06, cx, cy, R);
    baseGrad.addColorStop(0, '#fcfdff');
    baseGrad.addColorStop(0.55, '#e8effa');
    baseGrad.addColorStop(0.84, '#c7d5ec');
    baseGrad.addColorStop(1.0, '#8ba0c4');
    g.fillStyle = baseGrad;
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();

    g.save();
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
    const maria: [number, number, number, number, number][] = [
      [0.36, 0.34, 0.20, 0.16, 0.34], [0.58, 0.32, 0.17, 0.14, 0.32],
      [0.64, 0.48, 0.18, 0.16, 0.36], [0.44, 0.54, 0.15, 0.13, 0.28],
      [0.29, 0.56, 0.14, 0.18, 0.30], [0.55, 0.68, 0.13, 0.11, 0.24],
    ];
    for (const [mx, my, rx, ry, a] of maria) {
      const grad = g.createRadialGradient(mx * S, my * S, rx * S * 0.12, mx * S, my * S, Math.max(rx, ry) * S);
      grad.addColorStop(0, `rgba(92,108,138,${a})`);
      grad.addColorStop(0.65, `rgba(116,132,162,${a * 0.65})`);
      grad.addColorStop(1, 'rgba(130,146,176,0)');
      g.fillStyle = grad;
      g.beginPath(); g.ellipse(mx * S, my * S, rx * S, ry * S, 0.3, 0, Math.PI * 2); g.fill();
    }
    for (let i = 0; i < 60; i++) {
      const ang = hash01(i * 19.7 + 3) * Math.PI * 2;
      const distR = Math.sqrt(hash01(i * 41.3 + 7)) * R * 0.90;
      const x = cx + Math.cos(ang) * distR, y = cy + Math.sin(ang) * distR;
      const cr = 3 + hash01(i * 11.1) * 19;
      g.fillStyle = `rgba(96,112,142,${0.14 + hash01(i * 5.9) * 0.16})`;
      g.beginPath(); g.arc(x, y, cr, 0, Math.PI * 2); g.fill();
    }
    g.restore();

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildSkyDome(): void {
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
      fragmentShader: `
          uniform float uTime;
          varying vec3 vDir;
          float hash3(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }
          float noise3(vec3 x) {
            vec3 i = floor(x); vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
                  mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
                  mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
              f.z
            );
          }
          float fbm(vec3 p) {
            float v = 0.0; float a = 0.5;
            for (int i = 0; i < 4; i++) { v += a * noise3(p); p = p * 2.07 + vec3(1.7, 9.2, 4.3); a *= 0.5; }
            return v;
          }
          void main() {
            vec3 d = normalize(vDir);
            float h = d.y;
            // Pure Midnight Cyberpunk sky: deep ink-black/indigo zenith fading into electric cyan/magenta city haze
            vec3 zenith  = vec3(0.005, 0.009, 0.028);
            vec3 midSky  = vec3(0.016, 0.028, 0.088);
            vec3 horizon = vec3(0.038, 0.072, 0.185);
            vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.22, h));
            col = mix(col, zenith, smoothstep(0.18, 0.68, h));

            // Heavy electric cyan / hot-magenta volumetric metropolis horizon light dome (Ref 1 & 3!)
            float hLow = exp(-pow(max(0.0, h - 0.01) * 5.2, 1.8));
            float hMid = exp(-pow(max(0.0, h - 0.06) * 3.1, 2.0));
            float az = sin(atan(d.x, d.z) * 2.0 + 0.6) * 0.5 + 0.5;
            vec3 hazeCyan = vec3(0.02, 0.28, 0.52);
            vec3 hazeMag  = vec3(0.38, 0.04, 0.42);
            vec3 hazeCol  = mix(hazeCyan, hazeMag, az);
            col += hazeCol * hLow * 0.72 + mix(hazeMag, hazeCyan, az) * hMid * 0.26;

            // Drifting backlit midnight cyberpunk mist clouds illuminated from below by neon streets
            if (h > 0.01) {
              vec3 cp = vec3(d.xz / (h + 0.22) * 1.4, uTime * 0.008);
              float c1 = fbm(cp * 1.35 + vec3(uTime * 0.012, 0.0, 0.0));
              float c2 = fbm(cp * 2.6 - vec3(0.0, uTime * 0.009, 2.3));
              float cloud = smoothstep(0.42, 0.78, c1 * 0.65 + c2 * 0.35) * smoothstep(0.02, 0.14, h) * (1.0 - smoothstep(0.35, 0.80, h));
              vec3 cloudRim = mix(vec3(0.06, 0.42, 0.72), vec3(0.58, 0.10, 0.62), smoothstep(0.3, 0.75, c2));
              col = mix(col, col * 0.65 + cloudRim * 0.52, cloud * 0.78);
            }

            if (h < 0.0) col = vec3(0.025, 0.045, 0.11);
            gl_FragColor = vec4(col, 1.0);
          }`,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(3400, 32, 20), this.skyMat);
    sky.frustumCulled = false;
    this.skyGroup.add(sky);

    // Luminous Neo-Tokyo Pink-Violet Supermoon glowing dramatically behind midnight storm clouds (Ref Images 2, 5, 6!)
    const moonTex = this.makeMoonTexture();
    this.moonMat = new THREE.MeshBasicMaterial({
      map: moonTex, color: 0xffa6f6, fog: false, transparent: true, opacity: 0.86, depthWrite: false,
    });
    const moonGroup = new THREE.Group();
    const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(275, 48), this.moonMat);
    const moonHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(980, 980),
      new THREE.MeshBasicMaterial({
        map: this.radialTexture('rgba(255,95,220,0.42)', 'rgba(90,40,220,0)'),
        fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      })
    );
    moonHalo.position.z = -5;
    moonGroup.add(moonHalo, moonDisc);
    moonGroup.scale.setScalar(0.54);
    // Framed cleanly above the Northern Financial/Expressway skyline right ahead of player start!
    moonGroup.position.set(520, 860, 2380);
    moonGroup.lookAt(0, 60, 0);
    this.skyGroup.add(moonGroup);

    // 3,200 multi-color animated twinkling stars
    const N = 3200;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const size = new Float32Array(N);
    const phase = new Float32Array(N);
    const pal: [number, number, number][] = [
      [0.76, 0.88, 1.0], [1.0, 1.0, 1.0], [1.0, 0.92, 0.74], [0.86, 0.76, 1.0], [0.64, 0.94, 1.0],
    ];
    for (let i = 0; i < N; i++) {
      const a = rand(0, Math.PI * 2);
      const y = rand(0.05, 0.98);
      const rr = Math.sqrt(1 - y * y);
      const rad = 2900;
      pos[i * 3] = Math.cos(a) * rr * rad;
      pos[i * 3 + 1] = y * rad;
      pos[i * 3 + 2] = Math.sin(a) * rr * rad;
      const p = pal[Math.floor(hash01(i * 13.7 + 5) * pal.length)];
      const br = 0.72 + hash01(i * 29.1) * 0.35;
      col[i * 3] = p[0] * br; col[i * 3 + 1] = p[1] * br; col[i * 3 + 2] = p[2] * br;
      size[i] = hash01(i * 53.3) > 0.94 ? rand(3.5, 5.2) : rand(1.4, 2.9);
      phase[i] = rand(0, Math.PI * 2);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    sg.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    sg.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));

    this.starMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        attribute float aSize; attribute float aPhase; attribute vec3 color;
        uniform float uTime; varying vec3 vCol; varying float vTwinkle;
        void main() {
          vCol = color;
          vTwinkle = 0.64 + 0.36 * sin(uTime * (1.8 + fract(aPhase) * 2.4) + aPhase * 6.2831);
          gl_PointSize = aSize * (0.85 + 0.25 * vTwinkle);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vCol; varying float vTwinkle;
        void main() {
          vec2 uv = gl_PointCoord - 0.5; float d = length(uv);
          if (d > 0.5) discard;
          float alpha = clamp(exp(-d * d * 24.0) * vTwinkle, 0.0, 1.0);
          gl_FragColor = vec4(vCol * 1.15, alpha);
        }`,
    });
    const stars = new THREE.Points(sg, this.starMat);
    stars.frustumCulled = false;
    this.skyGroup.add(stars);
  }

  update(scene: THREE.Scene, time: number, dt: number, camX: number, camZ: number, district: DistrictId): THREE.Color {
    this.skyGroup.position.set(camX, 0, camZ);
    if (this.skyMat) this.skyMat.uniforms.uTime.value = time;
    if (this.starMat) this.starMat.uniforms.uTime.value = time;
    this.moonMat.opacity = 0.82 + 0.06 * Math.sin(time * 0.5);

    // Smooth atmospheric fog tint transition as player drives between the 6 districts
    this.targetFogColor.setHex(DISTRICTS[district].fogHex);
    const lerpK = Math.min(1, Math.max(0.02, dt * 1.4));
    this.currentFogColor.lerp(this.targetFogColor, lerpK);
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(this.currentFogColor);
    }
    return this.currentFogColor;
  }
}
