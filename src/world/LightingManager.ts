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
  private targetFogColor = new THREE.Color(0x0b1328);
  private currentFogColor = new THREE.Color(0x0b1328);

  build(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    this.buildEnvironmentReflections(scene, renderer);
    this.buildSkyDome();
    scene.add(this.skyGroup);

    // Tuned atmospheric haze for 6x6 km scale: distant Shanghai landmarks stay readable from 2+ km away!
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(this.currentFogColor);
      scene.fog.density = 0.00095;
    }
  }

  private buildEnvironmentReflections(scene: THREE.Scene, renderer: THREE.WebGLRenderer): void {
    const env = new THREE.Scene();
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(160, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0x14203e, side: THREE.BackSide })
    );
    env.add(dome);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(300, 300),
      new THREE.MeshBasicMaterial({ color: 0x0e1422 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5;
    env.add(floor);

    const cardGeo = new THREE.PlaneGeometry(70, 18);
    const mk = (color: number, x: number, y: number, z: number, ry: number, s: number) => {
      const m = new THREE.Mesh(cardGeo, new THREE.MeshBasicMaterial({ color }));
      m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s);
      env.add(m);
    };
    const moon = new THREE.Mesh(new THREE.CircleGeometry(22, 24), new THREE.MeshBasicMaterial({ color: 0xeaf4ff }));
    moon.position.set(42, 72, 105);
    moon.lookAt(0, 0, 0);
    env.add(moon);
    // Shanghai neon reflection light cards (electric cyan, Pudong blue, Puxi magenta, warm harbor gold)
    mk(0x1ce8ff, 0, 38, 95, Math.PI, 2.3);
    mk(0xe832d2, 70, 42, 42, -Math.PI / 3, 2.0);
    mk(0x6e48ff, -78, 30, -24, Math.PI / 2.2, 2.1);
    mk(0xffa442, 78, 20, -32, -Math.PI / 2.2, 1.8);
    mk(0x2888ff, 0, 26, -95, 0, 2.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(env, 0.04).texture;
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
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(3400, 32, 20),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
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
            vec3 zenith  = vec3(0.014, 0.024, 0.072);
            vec3 midSky  = vec3(0.025, 0.038, 0.115);
            vec3 horizon = vec3(0.056, 0.076, 0.172);
            vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.19, h));
            col = mix(col, zenith, smoothstep(0.16, 0.65, h));

            // Shanghai metropolitan horizon neon glow (cyan/blue Pudong side + magenta Puxi side)
            float distanceToGlow = (h - 0.025) * 8.5;
            float hBand = exp(-distanceToGlow * distanceToGlow);
            float duskSide = smoothstep(-0.7, 0.7, d.z * 0.5 - d.x * 0.6);
            col += mix(vec3(0.012,0.164,0.29), vec3(0.215,0.022,0.215), duskSide) * hBand;

            // Sweeping Milky Way galaxy ribbon across upper night sky
            vec3 galNormal = normalize(vec3(0.56, 0.54, -0.62));
            float galDist = abs(dot(d, galNormal));
            float galMask = (1.0 - smoothstep(0.0, 0.40, galDist)) * smoothstep(0.04, 0.24, h);
            if (galMask > 0.001) {
            vec3 warp = vec3(fbm(d * 3.1), fbm(d * 3.1 + 5.2), fbm(d * 3.1 + 11.7));
            float neb1 = fbm(d * 5.0 + warp * 1.4);
            float neb2 = fbm(d * 9.0 - warp * 1.1);
            vec3 galCol = mix(vec3(0.42, 0.22, 0.82), vec3(0.22, 0.72, 0.96), smoothstep(0.32, 0.72, neb1));
            galCol = mix(galCol, vec3(0.82, 0.28, 0.70), smoothstep(0.42, 0.78, neb2) * 0.72);
            col += galCol * galMask * (0.38 + 0.62 * neb1);
            }

            if (h < 0.0) col = vec3(0.06, 0.09, 0.17);
            gl_FragColor = vec4(col, 1.0);
          }`,
      })
    );
    sky.frustumCulled = false;
    this.skyGroup.add(sky);

    // Keep the moon visible without overwhelming the rooftop lights.
    const moonTex = this.makeMoonTexture();
    this.moonMat = new THREE.MeshBasicMaterial({
      map: moonTex, color: 0xf4f8ff, fog: false, transparent: true, opacity: 0.96, depthWrite: false,
    });
    const moonGroup = new THREE.Group();
    const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(245, 52), this.moonMat);
    const moonHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(860, 860),
      new THREE.MeshBasicMaterial({
        map: this.radialTexture('rgba(210,234,255,0.38)', 'rgba(100,160,255,0)'),
        fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      })
    );
    moonHalo.position.z = -5;
    moonGroup.add(moonHalo, moonDisc);
    moonGroup.scale.setScalar(.62);
    moonGroup.position.set(520, 680, 2350);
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
    if (this.starMat) this.starMat.uniforms.uTime.value = time;
    this.moonMat.opacity = 0.92 + 0.04 * Math.sin(time * 0.5);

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
