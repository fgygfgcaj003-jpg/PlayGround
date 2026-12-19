import * as THREE from 'three'
import { makeSoftTex, makeSmokeTex, makeRingTex, clamp, rand, TAU } from './utils.js'

const MAX_ADD = 420, MAX_SMOKE = 300, MAX_TRACERS = 220

class ParticlePool {
  constructor(scene, max, tex, additive, parent) {
    this.max = max; this.items = []
    this.geom = new THREE.BufferGeometry()
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max)
    this.geom.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage))
    this.geom.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage))
    this.geom.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage))
    this.geom.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage))
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uTex: { value: tex }, uScale: { value: 900 } },
      vertexShader: `attribute vec3 aColor; attribute float aSize; attribute float aAlpha; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC=aColor; vA=aAlpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(aSize*uScale/max(1.0,-mv.z),1.0,340.0); }`,
      fragmentShader: `uniform sampler2D uTex; varying vec3 vC; varying float vA;
        void main(){ vec4 t=texture2D(uTex,gl_PointCoord); gl_FragColor=vec4(vC,t.a*vA); }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    })
    this.points = new THREE.Points(this.geom, this.mat)
    this.points.frustumCulled = false; this.points.renderOrder = additive ? 8 : 7
    parent.add(this.points)
  }
  spawn(p) {
    if (this.items.length >= this.max) this.items.shift()
    this.items.push({ x: p.x, y: p.y, z: p.z, vx: p.vx || 0, vy: p.vy || 0, vz: p.vz || 0, life: p.life, max: p.life, size: p.size, sizeEnd: p.sizeEnd ?? p.size * 0.5, r: p.r, g: p.g, b: p.b, r2: p.r2 ?? p.r * 0.6, g2: p.g2 ?? p.g * 0.6, b2: p.b2 ?? p.b * 0.6, a: p.a ?? 1, aEnd: p.aEnd ?? 0, drag: p.drag ?? 0.6, gravity: p.gravity ?? 0 })
  }
  update(dt) {
    const it = this.items
    let w = 0
    for (let i = 0; i < it.length; i++) {
      const p = it[i]; p.life -= dt
      if (p.life <= 0) continue
      const d = Math.exp(-p.drag * dt)
      p.vx *= d; p.vy = p.vy * d + p.gravity * dt; p.vz *= d
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt
      it[w++] = p
    }
    it.length = w
    for (let i = 0; i < w; i++) {
      const p = it[i], t = 1 - p.life / p.max
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z
      this.col[i * 3] = p.r + (p.r2 - p.r) * t; this.col[i * 3 + 1] = p.g + (p.g2 - p.g) * t; this.col[i * 3 + 2] = p.b + (p.b2 - p.b) * t
      this.size[i] = p.size + (p.sizeEnd - p.size) * t
      this.alpha[i] = p.a + (p.aEnd - p.a) * t
    }
    this.geom.setDrawRange(0, w)
    this.geom.attributes.position.needsUpdate = true; this.geom.attributes.aColor.needsUpdate = true
    this.geom.attributes.aSize.needsUpdate = true; this.geom.attributes.aAlpha.needsUpdate = true
  }
  clear() { this.items.length = 0; this.geom.setDrawRange(0, 0) }
}

export class Effects {
  constructor(parent) {
    this.parent = parent
    this.soft = makeSoftTex(); this.smokeTex = makeSmokeTex(); this.ringTex = makeRingTex()
    this.add = new ParticlePool(parent, MAX_ADD, this.soft, true, parent)
    this.smoke = new ParticlePool(parent, MAX_SMOKE, this.smokeTex, false, parent)
    // tracers
    const geo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true); geo.translate(0, 0.5, 0)
    this.tracerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false })
    this.tracers = new THREE.InstancedMesh(geo, this.tracerMat, MAX_TRACERS)
    this.tracers.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    this.tracers.setColorAt(0, new THREE.Color(0xffffff)); this.tracers.frustumCulled = false; this.tracers.renderOrder = 6
    this.tracers.count = 0
    parent.add(this.tracers)
    this.rings = []
    this.flashes = []
  }
  setViewport(h, fov) { const s = h / (2 * Math.tan((fov * Math.PI / 180) / 2)); this.add.mat.uniforms.uScale.value = s; this.smoke.mat.uniforms.uScale.value = s }
  clear() { this.add.clear(); this.smoke.clear(); this.tracers.count = 0; for (const r of this.rings) r.sprite.visible = false; this.rings.length = 0; for (const f of this.flashes) f.light.visible = false; this.flashes.length = 0 }

  muzzle(pos, dir, color = [1, 0.75, 0.3], size = 1.3) {
    for (let i = 0; i < 4; i++) {
      const s = size * rand(0.4, 1.0), sp = rand(6, 24)
      this.add.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: dir.x * sp + rand(-1.5, 1.5), vy: dir.y * sp + rand(-1.5, 1.5), vz: dir.z * sp + rand(-1.5, 1.5), life: rand(0.05, 0.12), size: s, sizeEnd: s * 0.2, r: color[0], g: color[1], b: color[2], r2: 0.9, g2: 0.25, b2: 0.05, a: 0.9, drag: 2.5 })
    }
    this.smoke.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: dir.x * 3 + rand(-0.6, 0.6), vy: 1 + rand(0, 1), vz: dir.z * 3 + rand(-0.6, 0.6), life: rand(0.5, 0.9), size: size * 0.8, sizeEnd: size * 2.6, r: 0.55, g: 0.54, b: 0.5, a: 0.3, drag: 1.2 })
  }
  impact(pos, color = [1, 0.8, 0.4], n = 8, sparkScale = 1) {
    for (let i = 0; i < n; i++) {
      this.add.spawn({ x: pos.x, y: pos.y, z: pos.z, vx: rand(-8, 8) * sparkScale, vy: rand(1, 12) * sparkScale, vz: rand(-8, 8) * sparkScale, life: rand(0.18, 0.5), size: rand(0.35, 0.8), sizeEnd: 0.05, r: color[0], g: color[1], b: color[2], r2: 1, g2: 0.3, b2: 0.05, gravity: -16, drag: 0.8 })
    }
    this.add.spawn({ x: pos.x, y: pos.y, z: pos.z, life: 0.09, size: 5.5 * sparkScale, sizeEnd: 1, r: 1, g: 0.8, b: 0.45, a: 0.9, drag: 1 })
  }
  dust(pos, vel, size = 1.5, alpha = 0.35, color = [0.52, 0.48, 0.38]) {
    this.smoke.spawn({ x: pos.x + rand(-1, 1), y: pos.y + 0.4, z: pos.z + rand(-1, 1), vx: vel.x * 0.25 + rand(-1.2, 1.2), vy: rand(0.6, 2.4), vz: vel.z * 0.25 + rand(-1.2, 1.2), life: rand(1.0, 2.3), size, sizeEnd: size * 3.4, r: color[0], g: color[1], b: color[2], r2: color[0] * 0.75, g2: color[1] * 0.75, b2: color[2] * 0.75, a: alpha, aEnd: 0, drag: 1.5 })
  }
  smokePuff(pos, vel = { x: 0, y: 1.5, z: 0 }, size = 3, life = 2.2, dark = 0.16, alpha = 0.55) {
    this.smoke.spawn({ x: pos.x + rand(-0.6, 0.6), y: pos.y, z: pos.z + rand(-0.6, 0.6), vx: vel.x + rand(-0.8, 0.8), vy: vel.y + rand(0, 1.2), vz: vel.z + rand(-0.8, 0.8), life: life * rand(0.7, 1.2), size, sizeEnd: size * 3.0, r: dark, g: dark, b: dark * 1.03, r2: dark * 1.25, g2: dark * 1.25, b2: dark * 1.25, a: alpha, aEnd: 0, drag: 0.9 })
  }
  explosion(pos, scale = 1, burning = true) {
    const s = scale
    // flash core
    this.add.spawn({ x: pos.x, y: pos.y, z: pos.z, life: 0.14, size: 13 * s, sizeEnd: 5 * s, r: 1, g: 0.85, b: 0.55, r2: 1, g2: 0.3, b2: 0.05, a: 1, drag: 2 })
    for (let i = 0; i < Math.floor(18 * s); i++) {
      const a = rand(TAU), r = rand(8, 26) * s, up = rand(2, 18) * s
      this.add.spawn({ x: pos.x, y: pos.y + rand(0, 1.5), z: pos.z, vx: Math.cos(a) * r, vy: up, vz: Math.sin(a) * r, life: rand(0.25, 0.7), size: rand(2.6, 6.4) * s, sizeEnd: rand(0.5, 1.6) * s, r: 1, g: 0.72, b: 0.28, r2: 0.65, g2: 0.12, b2: 0.03, gravity: -7, drag: 1.8, a: 0.95 })
    }
    for (let i = 0; i < Math.floor(14 * s); i++) {
      const a = rand(TAU), sp = rand(14, 44) * s
      this.add.spawn({ x: pos.x, y: pos.y + 0.5, z: pos.z, vx: Math.cos(a) * sp, vy: rand(5, 28) * s, vz: Math.sin(a) * sp, life: rand(0.5, 1.3), size: rand(0.22, 0.45), sizeEnd: 0.05, r: 1, g: 0.78, b: 0.38, r2: 1, g2: 0.3, b2: 0.08, gravity: -22, drag: 0.4 })
    }
    const puffs = Math.floor(12 * s)
    for (let i = 0; i < puffs; i++) {
      const a = rand(TAU), r = rand(1, 9) * s
      this.smoke.spawn({ x: pos.x + Math.cos(a) * r * 0.5, y: pos.y + rand(0.5, 3.5) * s, z: pos.z + Math.sin(a) * r * 0.5, vx: Math.cos(a) * r, vy: rand(2, 8) * s, vz: Math.sin(a) * r, life: rand(1.6, 3.6), size: rand(4, 8) * s, sizeEnd: rand(10, 17) * s, r: 0.13, g: 0.125, b: 0.12, r2: 0.32, g2: 0.31, b2: 0.3, a: 0.62, aEnd: 0, drag: 0.8 })
    }
    // shockwave ring sprite
    let ring = this.rings.find(r => !r.active)
    if (!ring) {
      if (this.rings.length < 8) { const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.ringTex, color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); this.parent.add(sprite); ring = { sprite, active: false, t: 0 }; this.rings.push(ring) }
      else ring = this.rings[0]
    }
    ring.active = true; ring.t = 0; ring.scale = 10 * s; ring.sprite.position.copy(pos); ring.sprite.visible = true
    void burning
  }
  update(dt, time) {
    this.add.update(dt); this.smoke.update(dt)
    for (const r of this.rings) {
      if (!r.active) continue
      r.t += dt
      const k = r.t / 0.42
      if (k >= 1) { r.active = false; r.sprite.visible = false; continue }
      const sc = r.scale * (0.3 + k * 2.4)
      r.sprite.scale.set(sc, sc, 1); r.sprite.material.opacity = (1 - k) * 0.7
    }
  }
  syncTracers(projectiles) {
    let n = 0, m4 = this._m4 || (this._m4 = new THREE.Matrix4()), q = this._q || (this._q = new THREE.Quaternion()), up = this._up || (this._up = new THREE.Vector3(0, 1, 0)), dir = this._dir || (this._dir = new THREE.Vector3()), col = this._col || (this._col = new THREE.Color())
    for (const p of projectiles) {
      if (n >= MAX_TRACERS) break
      if (!p.tracer) continue
      dir.copy(p.pos).sub(p.prev); const len = dir.length(); if (len < 0.01) continue
      dir.divideScalar(len)
      q.setFromUnitVectors(up, dir)
      const radius = p.tracerR, l = Math.min(len * (p.tracerLen ?? 2.2), p.tracerLen ?? 22) + len
      m4.compose(p.prev, q, new THREE.Vector3(radius, l, radius))
      this.tracers.setMatrixAt(n, m4)
      col.setRGB(p.color[0], p.color[1], p.color[2]); this.tracers.setColorAt(n, col)
      n++
    }
    this.tracers.count = n
    this.tracers.instanceMatrix.needsUpdate = true
    if (this.tracers.instanceColor) this.tracers.instanceColor.needsUpdate = true
  }
}
