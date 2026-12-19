import * as THREE from 'three';
import { heightAt } from './terrain.js';

function radialTexture(stops, size = 64) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, c] of stops) grd.addColorStop(o, c);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function smokeTexture() {
  const size = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  const rnd = (() => { let a = 7; return () => (a = (a * 16807) % 2147483647) / 2147483647; })();
  for (let i = 0; i < 22; i++) {
    const x = size / 2 + (rnd() - 0.5) * 70;
    const y = size / 2 + (rnd() - 0.5) * 70;
    const r = 12 + rnd() * 30;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.34)');
    grd.addColorStop(0.6, 'rgba(255,255,255,0.14)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const FIRE_VERT = `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (520.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;
const FIRE_FRAG = `
  uniform sampler2D map;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 t = texture2D(map, gl_PointCoord);
    gl_FragColor = vec4(vColor, t.a * vAlpha);
    if (gl_FragColor.a < 0.01) discard;
  }
`;

class ParticlePool {
  constructor(scene, max, texture, blending) {
    this.max = max;
    this.items = [];
    const geo = new THREE.BufferGeometry();
    this.positions = new Float32Array(max * 3);
    this.colors = new Float32Array(max * 3);
    this.sizes = new Float32Array(max);
    this.alphas = new Float32Array(max);
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.colors, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.sizes, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alphas, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setDrawRange(0, 0);
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: texture } },
      vertexShader: FIRE_VERT,
      fragmentShader: FIRE_FRAG,
      transparent: true,
      depthWrite: false,
      blending,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    this.geo = geo;
  }

  spawn(opts) {
    if (this.items.length >= this.max) this.items.shift();
    this.items.push({
      x: opts.x, y: opts.y, z: opts.z,
      vx: opts.vx || 0, vy: opts.vy || 0, vz: opts.vz || 0,
      life: opts.life || 1, maxLife: opts.life || 1,
      size: opts.size || 8, endSize: opts.endSize ?? opts.size ?? 8,
      r: opts.r ?? 1, g: opts.g ?? 0.6, b: opts.b ?? 0.2,
      drag: opts.drag ?? 0.9, gravity: opts.gravity ?? 0,
      alpha: opts.alpha ?? 1,
    });
  }

  update(dt) {
    const arr = this.items;
    let w = 0;
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      p.life -= dt;
      if (p.life <= 0) continue;
      const drag = Math.pow(p.drag, dt * 60);
      p.vx *= drag; p.vz *= drag;
      p.vy = p.vy * drag + p.gravity * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      arr[w++] = p;
    }
    arr.length = w;
    const n = Math.min(w, this.max);
    for (let i = 0; i < n; i++) {
      const p = arr[i];
      const t = 1 - p.life / p.maxLife;
      this.positions[i * 3] = p.x;
      this.positions[i * 3 + 1] = p.y;
      this.positions[i * 3 + 2] = p.z;
      this.colors[i * 3] = p.r;
      this.colors[i * 3 + 1] = p.g;
      this.colors[i * 3 + 2] = p.b;
      this.sizes[i] = p.size + (p.endSize - p.size) * t;
      this.alphas[i] = p.alpha * Math.sin(Math.min(1, t * 1.35) * Math.PI * 0.5) * (1 - t * t * 0.35);
    }
    this.geo.setDrawRange(0, n);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
  }
}

export class Effects {
  constructor(scene) {
    this.scene = scene;
    const glow = radialTexture([
      [0, 'rgba(255,255,245,1)'],
      [0.25, 'rgba(255,215,140,0.95)'],
      [0.6, 'rgba(255,120,40,0.45)'],
      [1, 'rgba(255,70,10,0)'],
    ], 64);
    this.glowTex = glow;
    const smokeTex = smokeTexture();
    this.fire = new ParticlePool(scene, 900, glow, THREE.AdditiveBlending);
    this.smoke = new ParticlePool(scene, 800, smokeTex, THREE.NormalBlending);

    // flashes
    this.flashes = [];
    const flashMat = new THREE.SpriteMaterial({
      map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    for (let i = 0; i < 14; i++) {
      const sp = new THREE.Sprite(flashMat.clone());
      sp.visible = false;
      sp.userData = { life: 0 };
      scene.add(sp);
      this.flashes.push(sp);
    }

    // ground shock rings
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.7, 1, 40);
    ringGeo.rotateX(-Math.PI / 2);
    this.ringGeo = ringGeo;
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
        color: 0xffb060, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      }));
      m.visible = false;
      scene.add(m);
      this.rings.push({ mesh: m, life: 0, max: 1, scale: 1 });
    }

    // debris
    this.debris = [];
    const debGeo = new THREE.BoxGeometry(1, 1, 1);
    const debMat = new THREE.MeshLambertMaterial({ color: 0x3a3730 });
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(debGeo, debMat);
      m.visible = false;
      scene.add(m);
      this.debris.push({ mesh: m, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, life: 0, size: 1 });
    }

    // projectile instancing
    const mk = (color, cap, geo, blending = THREE.AdditiveBlending) => {
      const mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({
        color, transparent: true, opacity: 0.95, depthWrite: false, blending,
      }), cap);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.count = 0;
      scene.add(mesh);
      return mesh;
    };
    this.bulletGeo = new THREE.BoxGeometry(0.16, 0.16, 1);
    this.bulletGeo.translate(0, 0, 0.5);
    this.allyBullets = mk(0xffd27a, 320, this.bulletGeo);
    this.enemyBullets = mk(0xff6a3c, 320, this.bulletGeo);
    this.shellGeo = new THREE.BoxGeometry(0.34, 0.34, 1);
    this.shellGeo.translate(0, 0, 0.5);
    this.shells = mk(0xffc070, 60, this.shellGeo);
    this.rocketGeo = new THREE.BoxGeometry(0.4, 0.4, 1);
    this.rocketGeo.translate(0, 0, 0.5);
    this.rockets = mk(0xffa050, 40, this.rocketGeo);
    this._q = new THREE.Quaternion();
    this._m = new THREE.Matrix4();
    this._v = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 0, 1);
    this._scale = new THREE.Vector3(1, 1, 1);
    this._pos = new THREE.Vector3();
  }

  flash(pos, size, color = 0xffd090, life = 0.12) {
    const sp = this.flashes.find((f) => !f.visible);
    if (!sp) return;
    sp.visible = true;
    sp.position.copy(pos);
    sp.scale.set(size, size, 1);
    sp.material.color.setHex(color);
    sp.material.opacity = 1;
    sp.userData.life = life;
    sp.userData.max = life;
  }

  muzzle(pos, dir, scale = 1) {
    this.flash(pos, 7 * scale, 0xffd28a, 0.07);
    for (let i = 0; i < 4; i++) {
      this.fire.spawn({
        x: pos.x, y: pos.y, z: pos.z,
        vx: dir.x * (18 + Math.random() * 22) + (Math.random() - 0.5) * 6,
        vy: dir.y * 18 + (Math.random() - 0.5) * 6,
        vz: dir.z * (18 + Math.random() * 22) + (Math.random() - 0.5) * 6,
        life: 0.12 + Math.random() * 0.1,
        size: (3 + Math.random() * 5) * scale, endSize: 1,
        r: 1, g: 0.72, b: 0.3, drag: 0.86, gravity: -3,
      });
    }
    this.smoke.spawn({
      x: pos.x, y: pos.y, z: pos.z,
      vx: dir.x * 7, vy: 2 + dir.y * 4, vz: dir.z * 7,
      life: 0.7, size: 5 * scale, endSize: 16 * scale,
      r: 0.45, g: 0.43, b: 0.4, drag: 0.9, alpha: 0.45,
    });
  }

  spark(pos, color = 0xffd27a) {
    for (let i = 0; i < 5; i++) {
      this.fire.spawn({
        x: pos.x, y: pos.y, z: pos.z,
        vx: (Math.random() - 0.5) * 24, vy: Math.random() * 16, vz: (Math.random() - 0.5) * 24,
        life: 0.18 + Math.random() * 0.2, size: 2.5 + Math.random() * 2.5, endSize: 0.5,
        r: 1, g: 0.8, b: 0.4, drag: 0.9, gravity: -20,
      });
    }
  }

  smokePuff(pos, scale = 1, dark = false) {
    this.smoke.spawn({
      x: pos.x + (Math.random() - 0.5) * 2,
      y: pos.y + (Math.random() - 0.5) * 2,
      z: pos.z + (Math.random() - 0.5) * 2,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 5,
      vz: (Math.random() - 0.5) * 4,
      life: 1.4 + Math.random() * 1.4,
      size: 5 * scale, endSize: 22 * scale,
      r: dark ? 0.18 : 0.34, g: dark ? 0.17 : 0.33, b: dark ? 0.16 : 0.32,
      drag: 0.94, alpha: dark ? 0.6 : 0.36,
    });
  }

  explosion(pos, scale = 1) {
    const n = Math.round(16 + scale * 12);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.random() * Math.PI;
      const sp = (6 + Math.random() * 16) * Math.sqrt(scale);
      const vx = Math.cos(a) * Math.sin(b) * sp;
      const vy = Math.cos(b) * sp + 4;
      const vz = Math.sin(a) * Math.sin(b) * sp;
      this.fire.spawn({
        x: pos.x, y: pos.y, z: pos.z, vx, vy, vz,
        life: 0.35 + Math.random() * 0.7 * Math.sqrt(scale),
        size: (5 + Math.random() * 8) * scale, endSize: (1 + Math.random() * 2) * scale,
        r: 1, g: 0.55 + Math.random() * 0.35, b: 0.15, drag: 0.88, gravity: -4, alpha: 1,
      });
    }
    const ns = Math.round(8 + scale * 8);
    for (let i = 0; i < ns; i++) {
      this.smoke.spawn({
        x: pos.x + (Math.random() - 0.5) * 6 * scale,
        y: pos.y + Math.random() * 6 * scale,
        z: pos.z + (Math.random() - 0.5) * 6 * scale,
        vx: (Math.random() - 0.5) * 9 * scale,
        vy: 4 + Math.random() * 8 * scale,
        vz: (Math.random() - 0.5) * 9 * scale,
        life: 1.4 + Math.random() * 1.8,
        size: 8 * scale, endSize: (26 + Math.random() * 14) * scale,
        r: 0.22, g: 0.21, b: 0.2, drag: 0.94, alpha: 0.55,
      });
    }
    this.flash(pos, 26 * scale, 0xffb060, 0.2);
    const ground = heightAt(pos.x, pos.z);
    if (pos.y - ground < 8 * scale) {
      const ring = this.rings.find((r) => r.life <= 0);
      if (ring) {
        ring.life = ring.max = 0.65;
        ring.scale = 14 * scale;
        ring.mesh.visible = true;
        ring.mesh.position.set(pos.x, ground + 0.4, pos.z);
        ring.mesh.scale.setScalar(1);
        ring.mesh.material.opacity = 0.9;
      }
      for (let i = 0; i < 6 * Math.min(scale, 2); i++) {
        const d = this.debris.find((d) => d.life <= 0);
        if (!d) break;
        d.life = 1.2 + Math.random() * 1.2;
        d.mesh.visible = true;
        d.mesh.position.set(pos.x, pos.y, pos.z);
        d.size = (0.5 + Math.random() * 1.3) * Math.min(scale, 2.2);
        d.mesh.scale.setScalar(d.size);
        d.vx = (Math.random() - 0.5) * 26 * Math.sqrt(scale);
        d.vy = 10 + Math.random() * 18;
        d.vz = (Math.random() - 0.5) * 26 * Math.sqrt(scale);
        d.rx = Math.random() * 8;
        d.ry = Math.random() * 8;
        d.rz = Math.random() * 8;
        d.mesh.rotation.set(d.rx, d.ry, d.rz);
      }
    }
  }

  update(dt) {
    this.fire.update(dt);
    this.smoke.update(dt);
    for (const sp of this.flashes) {
      if (!sp.visible) continue;
      sp.userData.life -= dt;
      const t = 1 - sp.userData.life / sp.userData.max;
      sp.material.opacity = Math.max(0, 1 - t);
      sp.scale.multiplyScalar(1 + dt * 4);
      if (sp.userData.life <= 0) sp.visible = false;
    }
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt;
      const t = 1 - r.life / r.max;
      r.mesh.scale.setScalar(r.scale * (0.2 + t * 1.6));
      r.mesh.material.opacity = (1 - t) * 0.8;
      if (r.life <= 0) r.mesh.visible = false;
    }
    for (const d of this.debris) {
      if (d.life <= 0) continue;
      d.life -= dt;
      d.vy -= 30 * dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.y += d.vy * dt;
      d.mesh.position.z += d.vz * dt;
      d.mesh.rotation.x += d.rx * dt;
      d.mesh.rotation.y += d.ry * dt;
      const g = heightAt(d.mesh.position.x, d.mesh.position.z) + d.size * 0.4;
      if (d.mesh.position.y < g) {
        d.mesh.position.y = g;
        d.vy *= -0.32;
        d.vx *= 0.5; d.vz *= 0.5;
      }
      if (d.life <= 0) d.mesh.visible = false;
    }
  }

  _fill(mesh, list, lengthScale) {
    const n = Math.min(list.length, mesh.instanceMatrix.count);
    const q = this._q;
    const m = this._m;
    const v = this._v;
    const up = this._up;
    const pos = this._pos;
    const s = this._scale;
    for (let i = 0; i < n; i++) {
      const p = list[i];
      v.set(p.vel.x, p.vel.y, p.vel.z);
      const len = v.length() || 1;
      v.divideScalar(len);
      const tracerLen = Math.min(lengthScale * Math.min(1, len / 300), 16);
      q.setFromUnitVectors(up, v);
      pos.set(p.pos.x - v.x * tracerLen * 0.5, p.pos.y - v.y * tracerLen * 0.5, p.pos.z - v.z * tracerLen * 0.5);
      s.set(1, 1, tracerLen);
      m.compose(pos, q, s);
      mesh.setMatrixAt(i, m);
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
  }

  renderProjectiles(allyBullets, enemyBullets, shells, rockets) {
    this._fill(this.allyBullets, allyBullets, 16);
    this._fill(this.enemyBullets, enemyBullets, 16);
    this._fill(this.shells, shells, 3.2);
    this._fill(this.rockets, rockets, 4);
  }
}
