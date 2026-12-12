import * as THREE from 'three';
import { rand, clamp } from './util.js';

const _tracerDir = new THREE.Vector3();

function softTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.4, 'rgba(255,255,255,.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const P_VERT = `
attribute float size; attribute vec3 pcolor; attribute float alpha;
varying vec3 vColor; varying float vAlpha;
void main(){
  vColor = pcolor; vAlpha = alpha;
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = size * (420.0 / max(1.0, -mv.z));
  gl_Position = projectionMatrix * mv;
}`;
const P_FRAG = `
uniform sampler2D map;
varying vec3 vColor; varying float vAlpha;
void main(){
  vec4 t = texture2D(map, gl_PointCoord);
  if(t.a < .01) discard;
  gl_FragColor = vec4(vColor, t.a * vAlpha);
}`;

class ParticlePool {
  constructor(scene, max, additive = false) {
    this.max = max; this.items = [];
    this.geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.siz = new Float32Array(max);
    this.alp = new Float32Array(max);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('pcolor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.siz, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('alpha', new THREE.BufferAttribute(this.alp, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: softTexture() } }, vertexShader: P_VERT, fragmentShader: P_FRAG,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    this.points = new THREE.Points(this.geo, mat);
    this.points.frustumCulled = false; this.points.renderOrder = 6;
    scene.add(this.points);
  }
  spawn(x, y, z, vx, vy, vz, size, color, life, grow = 0, drag = .98) {
    if (this.items.length >= this.max) this.items.shift();
    this.items.push({ x, y, z, vx, vy, vz, size, color, life, maxLife: life, grow, drag });
  }
  update(dt) {
    const it = this.items;
    for (let i = it.length - 1; i >= 0; i--) {
      const p = it[i];
      p.life -= dt;
      if (p.life <= 0) { it.splice(i, 1); continue; }
      p.vy += (p.grow * .35) * dt;
      p.vx *= p.drag; p.vy *= p.drag; p.vz *= p.drag;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.size += p.grow * dt;
    }
    const n = it.length;
    for (let i = 0; i < n; i++) {
      const p = it[i];
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
      this.col[i * 3] = p.color.r; this.col[i * 3 + 1] = p.color.g; this.col[i * 3 + 2] = p.color.b;
      this.siz[i] = Math.max(.05, p.size);
      this.alp[i] = Math.max(0, Math.min(1, (p.life / p.maxLife) * .85));
    }
    this.geo.setDrawRange(0, n);
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.pcolor.needsUpdate = true;
    this.geo.attributes.size.needsUpdate = true;
    this.geo.attributes.alpha.needsUpdate = true;
  }
}

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.smokePool = new ParticlePool(scene, 640, false);
    this.firePool = new ParticlePool(scene, 460, true);
    this.tracers = [];
    const tgeo = new THREE.BufferGeometry();
    this.tracerPos = new Float32Array(160 * 2 * 3);
    this.tracerCol = new Float32Array(160 * 2 * 3);
    tgeo.setAttribute('position', new THREE.BufferAttribute(this.tracerPos, 3).setUsage(THREE.DynamicDrawUsage));
    tgeo.setAttribute('color', new THREE.BufferAttribute(this.tracerCol, 3).setUsage(THREE.DynamicDrawUsage));
    this.tracerGeo = tgeo;
    this.tracerLines = new THREE.LineSegments(tgeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.tracerLines.frustumCulled = false; scene.add(this.tracerLines);
    // muzzle flashes
    this.flashes = [];
    const mt = softTexture();
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.SpriteMaterial({ map: mt, color: 0xffc46a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
      const sp = new THREE.Sprite(mat); sp.scale.setScalar(1); sp.visible = false; scene.add(sp);
      this.flashes.push({ sp, life: 0 });
    }
    // visible bullet heads (tracers ride behind these)
    this.bulletPool = [];
    // persistent tyre / belly skid marks
    this.skids = [];
    const skidGeo = new THREE.PlaneGeometry(1, 1);
    skidGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 64; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0x1d1b18, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
      const m = new THREE.Mesh(skidGeo, mat);
      m.visible = false; m.renderOrder = 2; scene.add(m);
      this.skids.push({ mesh: m, life: 0, max: 1 });
    }
    this.skidIdx = 0;
    // persistent team-coloured blood pools
    this.bloodMarks = [];
    for (let i = 0; i < 512; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0x6d2f26, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
      const m = new THREE.Mesh(skidGeo, mat);
      m.visible = false; m.renderOrder = 3; scene.add(m);
      this.bloodMarks.push({ mesh: m, life: 0, max: 1 });
    }
    this.bloodIdx = 0;
    for (let i = 0; i < 90; i++) {
      const mat = new THREE.SpriteMaterial({ map: mt, color: 0xfff0b0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
      const sp = new THREE.Sprite(mat); sp.scale.setScalar(.16); sp.visible = false; sp.renderOrder = 7; scene.add(sp);
      this.bulletPool.push({ sp, busy: false });
    }
    this.bulletCursor = 0;
    // shockwaves
    this.waves = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(new THREE.RingGeometry(.6, 1, 28), new THREE.MeshBasicMaterial({ color: 0xffce95, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m);
      this.waves.push({ mesh: m, life: 0, max: 1, scale: 1 });
    }
    this.lights = [];
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xff9a4a, 0, 60, 2); scene.add(l);
      this.lights.push({ light: l, life: 0, max: 1 });
    }
    this.decals = [];
    for (let i = 0; i < 40; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(.45, .45), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0, depthWrite: false }));
      m.visible = false; scene.add(m);
      this.decals.push({ mesh: m, life: 0 });
    }
    this.decalIndex = 0;
  }

  tracer(a, b, color = 0xffcc88) {
    const dir = _tracerDir.copy(b).sub(a);
    const dist = dir.length();
    if (dist < .01) return;
    dir.multiplyScalar(1 / dist);
    // Take a free bullet head, or recycle the oldest tracer's head so two
    // tracers can never share (and flicker) the same sprite.
    let pool = this.bulletPool.find(p => !p.busy);
    if (!pool) {
      const old = this.tracers.shift();
      if (old?.head) { old.head.sp.visible = false; old.head.busy = false; pool = old.head; }
    }
    if (!pool) return;
    pool.busy = true;
    pool.sp.visible = true;
    pool.sp.material.color.setHex(color);
    pool.sp.material.opacity = 1;
    pool.sp.position.copy(a);
    pool.sp.scale.setScalar(.18);
    const speed = clamp(dist * 16, 160, 760);
    this.tracers.push({
      a: a.clone(), b: b.clone(), dir: dir.clone(), dist, travelled: 0,
      speed, life: Math.min(1.2, dist / speed + .075), color: new THREE.Color(color), head: pool
    });
  }

  muzzle(pos, dir, scale = 1) {
    const f = this.flashes.find(x => x.life <= 0) || this.flashes[0];
    f.life = .06; f.max = .06;
    f.sp.position.copy(pos); f.sp.visible = true; f.sp.scale.setScalar(.9 * scale);
    f.sp.material.color.setHex(0xffc46a);
    f.sp.material.opacity = 1;
  }

  smoke(pos, scale = 1, life = 1.4, color = 0x8b8b84) {
    const c = new THREE.Color(color);
    c.offsetHSL(0, 0, (Math.random() - .5) * .1);
    this.smokePool.spawn(pos.x + rand(-.3, .3), pos.y, pos.z + rand(-.3, .3), rand(-.4, .4), rand(.4, 1.2), rand(-.4, .4), scale * 1.4, c, life * rand(.8, 1.3), scale * 1.1, .97);
  }

  fire(pos, scale = 1) {
    const c = new THREE.Color().setHSL(rand(.03, .1), 1, rand(.5, .66));
    this.firePool.spawn(pos.x, pos.y, pos.z, rand(-.6, .6), rand(1.4, 3), rand(-.6, .6), scale * .8, c, rand(.25, .55), scale * 1.4, .96);
  }

  dust(pos, scale = 1, color = 0xa99772) {
    const c = new THREE.Color(color);
    this.smokePool.spawn(pos.x, pos.y + .1, pos.z, rand(-1.4, 1.4), rand(.6, 2.4), rand(-1.4, 1.4), scale * .7, c, rand(.5, 1.1), scale * 1.4, .94);
  }

  sparks(pos, count = 8, color = 0xffbb66) {
    for (let i = 0; i < count; i++) {
      const c = new THREE.Color(color);
      this.firePool.spawn(pos.x, pos.y, pos.z, rand(-5, 5), rand(1, 6), rand(-5, 5), rand(.08, .2), c, rand(.2, .5), -.2, .96);
    }
  }

  blood(pos, team = null) { // non-graphic impact puff, tinted by faction
    const c = team === 'blue' ? new THREE.Color(0x3f6fa8) : team === 'red' ? new THREE.Color(0x9c3328) : new THREE.Color(0x735048);
    for (let i = 0; i < 4; i++) {
      this.smokePool.spawn(pos.x + rand(-.18, .18), pos.y + rand(-.15, .15), pos.z + rand(-.18, .18),
        rand(-.5, .5), rand(.2, 1.1), rand(-.5, .5), rand(.16, .3), c, rand(.7, 1.4), rand(.3, .6), .985);
    }
  }

  // Persistent, slowly fading tyre / belly skid decal.
  skid(pos, yaw = 0, width = .55, length = 3.2) {
    const s = this.skids[this.skidIdx % this.skids.length];
    this.skidIdx++;
    if (!s) return;
    s.life = 26; s.max = 26;
    s.mesh.visible = true;
    s.mesh.position.set(pos.x, pos.y + .03, pos.z);
    s.mesh.rotation.set(0, yaw, 0);
    s.mesh.scale.set(width, 1, length);
    s.mesh.material.opacity = .62;
  }

  // Persistent team-coloured blood pool left where a soldier is hit or falls.
  // Pools never fade; the ring buffer only recycles once the whole pool is
  // full, which keeps the battlefield permanently marked.
  bloodMark(pos, team = null, scale = 1) {
    const b = this.bloodMarks[this.bloodIdx % this.bloodMarks.length];
    this.bloodIdx++;
    if (!b) return;
    b.life = 1e9; b.max = 1e9;
    b.mesh.visible = true;
    b.mesh.position.set(pos.x, pos.y + .04, pos.z);
    b.mesh.rotation.set(0, rand(0, 6.28), 0);
    b.mesh.scale.setScalar(rand(.7, 1.5) * scale);
    b.mesh.material.color.setHex(team === 'blue' ? 0x2f5d8c : team === 'red' ? 0x8a2a22 : 0x6d2f26);
    b.mesh.material.opacity = .72;
  }

  explosion(pos, scale = 1, water = false) {
    const n = Math.floor(18 * scale);
    // core fireball
    for (let i = 0; i < n; i++) {
      const c = new THREE.Color().setHSL(rand(.02, .12), 1, rand(.55, .78));
      this.firePool.spawn(pos.x + rand(-1, 1) * scale, pos.y + rand(0, 1.4) * scale, pos.z + rand(-1, 1) * scale,
        rand(-5, 5) * scale, rand(3, 11) * scale, rand(-5, 5) * scale, rand(.7, 1.9) * scale, c, rand(.35, .95), scale * 1.9, .93);
    }
    // white-hot core right at the point of impact
    for (let i = 0; i < Math.floor(4 * scale); i++) {
      this.firePool.spawn(pos.x + rand(-.5, .5) * scale, pos.y + rand(.2, 1.1) * scale, pos.z + rand(-.5, .5) * scale,
        rand(-2, 2), rand(4, 9) * scale, rand(-2, 2), rand(1.4, 2.6) * scale,
        new THREE.Color().setHSL(.11, .55, rand(.82, .96)), rand(.18, .4), scale * 2.4, .9);
    }
    // Ground blasts throw a brown dirt plume and coarse ejecta straight up;
    // water hits get a collapsing spray column instead. This is what makes a
    // tank round on soil read differently from a splash.
    if (water) {
      for (let i = 0; i < Math.floor(18 * scale); i++) {
        const a = Math.random() * 6.283;
        this.smokePool.spawn(pos.x + Math.cos(a) * rand(0, 2) * scale, pos.y + rand(0, 1) * scale, pos.z + Math.sin(a) * rand(0, 2) * scale,
          Math.cos(a) * rand(2, 7) * scale, rand(9, 24) * scale, Math.sin(a) * rand(2, 7) * scale,
          rand(1.1, 2.6) * scale, new THREE.Color(0xdceceb), rand(.9, 1.8), -.9, .94);
      }
    } else {
      for (let i = 0; i < Math.floor(16 * scale); i++) {
        const a = Math.random() * 6.283, r = rand(0, 2.2) * scale;
        const dirt = new THREE.Color().setHSL(rand(.07, .11), rand(.25, .5), rand(.22, .4));
        this.smokePool.spawn(pos.x + Math.cos(a) * r, pos.y + rand(0, .7) * scale, pos.z + Math.sin(a) * r,
          Math.cos(a) * rand(2, 8) * scale, rand(8, 19) * scale, Math.sin(a) * rand(2, 8) * scale,
          rand(1.1, 2.5) * scale, dirt, rand(1.1, 2.4), -.8, .95);
      }
      for (let i = 0; i < Math.floor(9 * scale); i++) {
        this.firePool.spawn(pos.x + rand(-1.4, 1.4) * scale, pos.y + rand(.2, 1) * scale, pos.z + rand(-1.4, 1.4) * scale,
          rand(-7, 7) * scale, rand(6, 14) * scale, rand(-7, 7) * scale,
          rand(.12, .28) * scale, new THREE.Color().setHSL(rand(.03, .1), 1, rand(.58, .8)), rand(.5, 1.1), -.35, .98);
      }
    }
    // slow burning embers thrown outward
    for (let i = 0; i < Math.floor(11 * scale); i++) {
      const c = new THREE.Color().setHSL(rand(.01, .09), 1, rand(.55, .82));
      this.firePool.spawn(pos.x, pos.y + rand(0, 1) * scale, pos.z,
        rand(-11, 11) * scale, rand(5, 16) * scale, rand(-11, 11) * scale,
        rand(.16, .42) * scale, c, rand(.8, 1.8), -.35, .985);
    }
    // dense smoke column + expanding ground ring
    for (let i = 0; i < Math.floor(n * 1.4); i++) {
      this.smokePool.spawn(pos.x + rand(-1.8, 1.8) * scale, pos.y + rand(.2, 2.4) * scale, pos.z + rand(-1.8, 1.8) * scale,
        rand(-2, 2), rand(2, 5.5), rand(-2, 2), rand(1.4, 2.8) * scale, new THREE.Color(water ? 0xd7e4e2 : 0x3d3b36), rand(1.8, 3.8), scale * 1.4, .96);
    }
    // mushroom-shaped head that keeps climbing
    for (let i = 0; i < Math.floor(4 * scale); i++) {
      this.smokePool.spawn(pos.x + rand(-1.4, 1.4) * scale, pos.y + rand(3, 5) * scale, pos.z + rand(-1.4, 1.4) * scale,
        rand(-.8, .8), rand(5, 8), rand(-.8, .8), rand(2.6, 4.0) * scale, new THREE.Color(water ? 0xe3eeec : 0x514d45), rand(2.6, 4.2), scale * 2.1, .975);
    }
    for (let i = 0; i < Math.floor(8 * scale); i++) {
      const a = Math.random() * 6.283, r = rand(1.5, 3.8) * scale;
      this.smokePool.spawn(pos.x + Math.cos(a) * r, pos.y + .3, pos.z + Math.sin(a) * r,
        Math.cos(a) * scale * 5.5, rand(.4, 1.6), Math.sin(a) * scale * 5.5,
        rand(1.8, 3.4) * scale, new THREE.Color(water ? 0xc8dcd9 : 0x8a8273), rand(1.2, 2.6), scale * 1.5, .95);
    }
    this.sparks(pos, Math.floor(16 * scale), 0xffd08a);
    // bright bloom flash
    const f = this.flashes.find(x => x.life <= 0) || this.flashes[0];
    f.life = .22; f.max = .22;
    f.sp.position.copy(pos); f.sp.position.y += 1.6 * scale; f.sp.visible = true;
    f.sp.material.color.setHex(water ? 0xbfe8e4 : 0xffd486);
    f.sp.scale.setScalar(15 * scale); f.sp.material.opacity = 1;
    // ground scorch mark
    if (!water) this.scorch(pos, 3.4 * scale);
    // twin shockwave rings (tight bright + wide dust)
    for (let k = 0; k < 2; k++) {
      const w = this.waves.find(x => x.life <= 0) || this.waves[k % this.waves.length];
      w.life = k ? .7 : .45; w.max = w.life; w.scale = scale * (k ? 17 : 8);
      w.mesh.position.copy(pos); w.mesh.position.y += k ? .12 : .25; w.mesh.visible = true;
    }
    const l = this.lights.find(x => x.life <= 0) || this.lights[0];
    l.life = .55; l.max = .55; l.light.position.copy(pos); l.light.position.y += 2.5; l.light.intensity = 75 * scale;
    this.shake = Math.min(1, (this.shake || 0) + .38 * scale);
  }

  // Big, persistent black burn mark used by explosions and vehicle wrecks.
  scorch(pos, scale = 3) {
    const s = this.skids[this.skidIdx++ % this.skids.length];
    s.life = 42; s.max = 42;
    s.mesh.visible = true;
    s.mesh.position.set(pos.x, pos.y + .04, pos.z);
    s.mesh.rotation.set(0, rand(0, 6.28), 0);
    s.mesh.scale.setScalar(scale);
    s.mesh.material.color.setHex(0x15120e);
    s.mesh.material.opacity = .82;
  }

  impact(pos, normal, surface = 'ground') {
    if (surface === 'ground') this.dust(pos, .6);
    else if (surface === 'metal') this.sparks(pos, 5, 0xffe0a0);
    else this.dust(pos, .4, 0x9b988c);
  }

  decal(pos, normal) {
    const d = this.decals[this.decalIndex++ % this.decals.length];
    d.life = 14; d.mesh.visible = true; d.mesh.material.opacity = .75;
    d.mesh.position.copy(pos).addScaledVector(normal, .05);
    d.mesh.lookAt(pos.clone().add(normal));
  }

  update(dt) {
    this.smokePool.update(dt);
    this.firePool.update(dt);
    for (const s of this.skids) {
      if (s.life <= 0) continue;
      s.life -= dt;
      s.mesh.material.opacity = Math.max(0, (s.life / s.max) * .62);
      if (s.life <= 0) s.mesh.visible = false;
    }
    for (const b of this.bloodMarks) {
      if (b.life <= 0) continue;
      b.life -= dt;
      b.mesh.material.opacity = Math.max(0, (b.life / b.max) * .72);
      if (b.life <= 0) b.mesh.visible = false;
    }
    // tracers / bullets
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      t.life -= dt;
      t.travelled = Math.min(t.dist, t.travelled + t.speed * dt);
      if (t.head) {
        if (t.travelled < t.dist + 1) {
          t.head.sp.position.copy(t.a).addScaledVector(t.dir, t.travelled);
          t.head.sp.scale.setScalar(.14 + .1 * Math.min(1, t.speed / 760));
        }
      }
      if (t.life <= 0) {
        if (t.head) { t.head.busy = false; t.head.sp.visible = false; }
        this.tracers.splice(i, 1);
      }
    }
    const n = Math.min(this.tracers.length, 160);
    for (let i = 0; i < n; i++) {
      const t = this.tracers[i];
      const k = i * 6;
      const headD = t.travelled;
      const tailD = Math.max(0, headD - 7);
      this.tracerPos[k] = t.a.x + t.dir.x * tailD;
      this.tracerPos[k + 1] = t.a.y + t.dir.y * tailD;
      this.tracerPos[k + 2] = t.a.z + t.dir.z * tailD;
      this.tracerPos[k + 3] = t.a.x + t.dir.x * headD;
      this.tracerPos[k + 4] = t.a.y + t.dir.y * headD;
      this.tracerPos[k + 5] = t.a.z + t.dir.z * headD;
      this.tracerCol[k] = t.color.r; this.tracerCol[k + 1] = t.color.g; this.tracerCol[k + 2] = t.color.b;
      this.tracerCol[k + 3] = t.color.r * 1.5; this.tracerCol[k + 4] = t.color.g * 1.5; this.tracerCol[k + 5] = t.color.b * 1.5;
    }
    this.tracerGeo.setDrawRange(0, n * 2);
    this.tracerGeo.attributes.position.needsUpdate = true;
    this.tracerGeo.attributes.color.needsUpdate = true;
    // flashes
    for (const f of this.flashes) {
      if (f.life > 0) {
        f.life -= dt;
        f.sp.material.opacity = Math.max(0, f.life / f.max);
        f.sp.scale.setScalar(.8 + (1 - f.life / f.max) * 1.2);
        if (f.life <= 0) f.sp.visible = false;
      }
    }
    // waves
    for (const w of this.waves) {
      if (w.life > 0) {
        w.life -= dt;
        const k = 1 - w.life / w.max;
        w.mesh.scale.setScalar(.4 + k * w.scale);
        w.mesh.material.opacity = (1 - k) * .55;
        if (w.life <= 0) w.mesh.visible = false;
      }
    }
    // lights
    for (const l of this.lights) {
      if (l.life > 0) {
        l.life -= dt;
        l.light.intensity = Math.max(0, (l.life / l.max)) * 45;
        if (l.life <= 0) l.light.intensity = 0;
      }
    }
    // decals
    for (const d of this.decals) {
      if (d.life > 0) { d.life -= dt; if (d.life < 2) d.mesh.material.opacity = d.life / 2 * .75; if (d.life <= 0) d.mesh.visible = false; }
    }
    this.shake = Math.max(0, (this.shake || 0) - dt * 2.2);
  }
}
