// Renderer: WebGL setup, fog, camera, bloom post-processing, adaptive resolution.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { QUALITY_PRESETS } from '../core/Config';

export class Renderer {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  composer: EffectComposer;
  bloom: UnrealBloomPass;

  renderScale = 1;
  targetScale = 1;
  adaptiveOn = true;
  private bloomOn = true;
  private w = 1; private h = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x04050a);
    this.scene.fog = new THREE.FogExp2(0x04050a, 0.0034);

    this.camera = new THREE.PerspectiveCamera(64, 1, 0.3, 2200);
    this.camera.position.set(0, 6, -12);

    // base lighting: dark but readable neon-noir
    const hemi = new THREE.HemisphereLight(0x1a2444, 0x060810, 1.35);
    this.scene.add(hemi);
    const ambient = new THREE.AmbientLight(0x1c2230, 0.9);
    this.scene.add(ambient);
    const moon = new THREE.DirectionalLight(0x3d54a0, 0.9);
    moon.position.set(80, 160, 60);
    this.scene.add(moon);
    const fill = new THREE.DirectionalLight(0x24365e, 0.5);
    fill.position.set(-70, 40, -90);
    this.scene.add(fill);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.85, 0.5, 0.58);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  setQuality(q: number): void {
    const p = QUALITY_PRESETS[Math.max(0, Math.min(3, q))];
    this.targetScale = p.scale;
    this.renderScale = p.scale;
    this.bloomOn = p.bloom;
    this.bloom.enabled = p.bloom;
    this.resize(this.w, this.h);
  }

  setAdaptive(on: boolean): void {
    this.adaptiveOn = on;
    if (!on) {
      this.renderScale = this.targetScale;
      this.resize(this.w, this.h);
    }
  }

  resize(w: number, h: number): void {
    this.w = w; this.h = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rw = Math.max(320, Math.floor(w * dpr * this.renderScale));
    const rh = Math.max(240, Math.floor(h * dpr * this.renderScale));
    this.renderer.setSize(rw, rh, false);
    this.composer.setPixelRatio(1);
    this.composer.setSize(rw, rh);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // adaptive resolution monitor: called once per second with avg frame ms
  autoScale(avgMs: number): 'down' | 'up' | null {
    if (!this.adaptiveOn) return null;
    if (avgMs > 20 && this.renderScale > 0.55) {
      this.renderScale = Math.max(0.55, this.renderScale - 0.08);
      this.resize(this.w, this.h);
      return 'down';
    }
    if (avgMs < 13.5 && this.renderScale < this.targetScale) {
      this.renderScale = Math.min(this.targetScale, this.renderScale + 0.04);
      this.resize(this.w, this.h);
      return 'up';
    }
    return null;
  }

  render(): void {
    if (this.bloomOn) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }
}
