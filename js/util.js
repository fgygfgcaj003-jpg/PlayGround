import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (cur, target, lambda, dt) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = (arr, rng = Math.random) => arr[Math.floor(rng() * arr.length)];
export const fmtMoney = (n) => Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₽';
export const TAU = Math.PI * 2;

export function angleDelta(from, to) {
  let d = (to - from) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}
export function moveAngle(cur, target, maxStep) {
  const d = angleDelta(cur, target);
  if (Math.abs(d) <= maxStep) return target;
  return cur + Math.sign(d) * maxStep;
}

/** Distance from point to segment in 2D */
export function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const l2 = dx * dx + dz * dz || 1;
  let t = ((px - ax) * dx + (pz - az) * dz) / l2;
  t = clamp(t, 0, 1);
  const cx = ax + dx * t, cz = az + dz * t;
  return Math.hypot(px - cx, pz - cz);
}

/** Simple axis-aligned box collider helpers. Colliders: {minX,maxX,minZ,maxZ, ...} */
export function circleHitsBox(x, z, r, c) {
  const cx = clamp(x, c.minX, c.maxX);
  const cz = clamp(z, c.minZ, c.maxZ);
  const dx = x - cx, dz = z - cz;
  return dx * dx + dz * dz < r * r;
}

export function resolveCircleCollisions(x, z, r, colliders) {
  let nx = x, nz = z;
  for (let iter = 0; iter < 2; iter++) {
    for (const c of colliders) {
      if (c.disabled || c.noPlayer) continue;
      const cx = clamp(nx, c.minX, c.maxX);
      const cz = clamp(nz, c.minZ, c.maxZ);
      let dx = nx - cx, dz = nz - cz;
      let d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 < 1e-8) {
          // Inside box: push out through nearest face
          const dl = nx - c.minX, dr = c.maxX - nx, dt = nz - c.minZ, db = c.maxZ - nz;
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) nx = c.minX - r; else if (m === dr) nx = c.maxX + r;
          else if (m === dt) nz = c.minZ - r; else nz = c.maxZ + r;
        } else {
          const d = Math.sqrt(d2);
          nx = cx + (dx / d) * r; nz = cz + (dz / d) * r;
        }
      }
    }
  }
  return [nx, nz];
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function canvasTexture(w, h, draw, { repeat = null, srgb = true, aniso = 8 } = {}) {
  const c = makeCanvas(w, h);
  const g = c.getContext('2d');
  draw(g, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

export function roundedRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** Add noise speckles to a 2D canvas context. */
export function speckle(g, w, h, rng, count, colors, minR = 0.5, maxR = 2.5, alpha = 0.25) {
  for (let i = 0; i < count; i++) {
    g.globalAlpha = alpha * (0.35 + rng() * 0.65);
    g.fillStyle = colors[Math.floor(rng() * colors.length)];
    const r = minR + rng() * (maxR - minR);
    g.beginPath();
    g.arc(rng() * w, rng() * h, r, 0, TAU);
    g.fill();
  }
  g.globalAlpha = 1;
}

export function setShadow(obj, cast = true, receive = true) {
  obj.traverse((o) => {
    if (o.isMesh) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      if (mats.some((m) => m && m.userData && m.userData.noShadow)) return;
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
  return obj;
}

export function disposeObject(obj) {
  if (!obj) return;
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.isSprite && o.material) { o.material.map?.dispose?.(); o.material.dispose?.(); }
  });
  if (obj.parent) obj.parent.remove(obj);
}
