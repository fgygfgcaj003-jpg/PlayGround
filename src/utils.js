import * as THREE from 'three'

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt))
export const rand = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a)
export const TAU = Math.PI * 2

export function wrapAngle(a) {
  while (a > Math.PI) a -= TAU
  while (a < -Math.PI) a += TAU
  return a
}
export function approachAngle(cur, target, maxStep) {
  const d = wrapAngle(target - cur)
  if (Math.abs(d) <= maxStep) return target
  return cur + Math.sign(d) * maxStep
}
export function dirFrom(yaw, pitch = 0, out = new THREE.Vector3()) {
  const cp = Math.cos(pitch)
  return out.set(-Math.sin(yaw) * cp, Math.sin(pitch), -Math.cos(yaw) * cp)
}
export function yawTo(dx, dz) { return Math.atan2(-dx, -dz) }

export function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// ---------- Fast value noise ----------
function hash2(ix, iz) {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}
export function noise2(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z)
  let fx = x - ix, fz = z - iz
  fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz)
  const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1)
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fz) * 2 - 1
}
export function fbm(x, z, oct = 4) {
  let s = 0, amp = 0.5, f = 1
  for (let i = 0; i < oct; i++) { s += noise2(x * f, z * f) * amp; amp *= 0.5; f *= 2.03 }
  return s
}
export function ridged(x, z, oct = 4) {
  let s = 0, amp = 0.5, f = 1
  for (let i = 0; i < oct; i++) { s += (1 - Math.abs(noise2(x * f, z * f))) * amp; amp *= 0.5; f *= 2.1 }
  return s
}

// ---------- Canvas textures ----------
export function canvasTex(w, h, draw, { repeat = null, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const g = c.getContext('2d'); draw(g, w, h)
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]) }
  t.needsUpdate = true
  return t
}

export function makeSoftTex() {
  return canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.75)')
    gr.addColorStop(0.7, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr; g.fillRect(0, 0, w, h)
  }, { srgb: false })
}
export function makeSmokeTex() {
  return canvasTex(128, 128, (g, w, h) => {
    const r = mulberry32(77)
    for (let i = 0; i < 16; i++) {
      const x = w / 2 + (r() - 0.5) * 46, y = h / 2 + (r() - 0.5) * 46, rad = 22 + r() * 26
      const gr = g.createRadialGradient(x, y, 0, x, y, rad)
      gr.addColorStop(0, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = gr; g.fillRect(0, 0, w, h)
    }
  }, { srgb: false })
}
export function makeRingTex() {
  return canvasTex(128, 128, (g, w, h) => {
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 6
    g.beginPath(); g.arc(w / 2, h / 2, 52, 0, TAU); g.stroke()
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 14
    g.beginPath(); g.arc(w / 2, h / 2, 44, 0, TAU); g.stroke()
  }, { srgb: false })
}

export function makeGroundTex() {
  return canvasTex(256, 256, (g, w, h) => {
    const r = mulberry32(12345)
    g.fillStyle = '#c9c9c4'; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 5200; i++) {
      const v = 165 + Math.floor(r() * 80)
      g.fillStyle = `rgba(${v},${v + 4},${v - 4},${0.16 + r() * 0.3})`
      const s = 1 + r() * 5
      g.fillRect(r() * w, r() * h, s, s * (0.6 + r()))
    }
    for (let i = 0; i < 40; i++) {
      g.strokeStyle = `rgba(90,95,80,${0.05 + r() * 0.08})`; g.lineWidth = 1 + r() * 2
      g.beginPath(); g.moveTo(r() * w, r() * h); g.lineTo(r() * w, r() * h); g.stroke()
    }
  }, { repeat: [42, 42] })
}

export function makeCamoTex(colors, seed = 1, repeat = [2, 2]) {
  return canvasTex(256, 256, (g, w, h) => {
    const r = mulberry32(seed)
    g.fillStyle = colors[0]; g.fillRect(0, 0, w, h)
    for (let i = 1; i < colors.length; i++) {
      g.fillStyle = colors[i]
      for (let k = 0; k < 11; k++) {
        const cx = r() * w, cy = r() * h, rr = 22 + r() * 46
        g.beginPath()
        for (let a = 0; a <= 14; a++) {
          const ang = (a / 14) * TAU, rad = rr * (0.6 + r() * 0.6)
          const px = cx + Math.cos(ang) * rad * 1.5, py = cy + Math.sin(ang) * rad * 0.75
          a === 0 ? g.moveTo(px, py) : g.lineTo(px, py)
        }
        g.closePath(); g.fill()
        // wrap copies for seamless tiling
        for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
          if (ox === 0 && oy === 0) continue
          g.save(); g.translate(ox, oy); g.fill(); g.restore()
        }
      }
    }
    // grain
    for (let i = 0; i < 2500; i++) {
      g.fillStyle = `rgba(${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},${0.03 + r() * 0.05})`
      g.fillRect(r() * w, r() * h, 2, 2)
    }
  }, { repeat })
}

export function makeFacadeTex(style = 'panel', seed = 1) {
  return canvasTex(256, 256, (g, w, h) => {
    const r = mulberry32(seed)
    const base = { panel: '#8b8d86', brick: '#7f5a49', industrial: '#6c7479', concrete: '#9a968b' }[style] || '#888'
    g.fillStyle = base; g.fillRect(0, 0, w, h)
    for (let i = 0; i < 700; i++) {
      const v = r() > .5 ? 255 : 0
      g.fillStyle = `rgba(${v},${v},${v},${0.025 + r() * 0.05})`
      g.fillRect(r() * w, r() * h, 3 + r() * 28, 2 + r() * 10)
    }
    if (style === 'brick') {
      g.strokeStyle = 'rgba(40,24,18,.22)'; g.lineWidth = 2
      for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke() }
    }
    if (style === 'panel') {
      g.strokeStyle = 'rgba(30,32,34,.25)'; g.lineWidth = 3
      for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke() }
      for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke() }
    }
    // windows grid 2x2
    for (let wy = 0; wy < 2; wy++) for (let wx = 0; wx < 2; wx++) {
      const x = 28 + wx * 128, y = 34 + wy * 128
      g.fillStyle = '#3a4145'; g.fillRect(x - 5, y - 5, 58, 68)
      const gr = g.createLinearGradient(x, y, x + 48, y + 58)
      gr.addColorStop(0, r() > .4 ? '#7fa0ad' : '#2b363c'); gr.addColorStop(1, '#1a2429')
      g.fillStyle = gr; g.fillRect(x, y, 48, 58)
      if (r() > 0.72) { g.fillStyle = 'rgba(10,10,10,.75)'; g.fillRect(x + 4, y + 4, 40, 50) }
      g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 26, y); g.lineTo(x, y + 34); g.fill()
    }
  }, { repeat: [1, 1] })
}

export function makeNumberTex(text, bg = '#1d2c48', fg = '#ece7dc') {
  return canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h)
    g.strokeStyle = fg; g.lineWidth = 5; g.strokeRect(7, 7, w - 14, h - 14)
    g.fillStyle = fg; g.font = 'bold 74px Oswald, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'
    g.fillText(text, w / 2, h / 2 + 4)
  })
}

export function makeCloudTex(seed = 3) {
  return canvasTex(256, 128, (g, w, h) => {
    const r = mulberry32(seed)
    g.clearRect(0, 0, w, h)
    for (let i = 0; i < 26; i++) {
      const x = 30 + r() * (w - 60), y = h * 0.55 + (r() - 0.5) * 34, rad = 18 + r() * 34
      const gr = g.createRadialGradient(x, y - rad * 0.2, 0, x, y, rad)
      gr.addColorStop(0, 'rgba(255,255,255,.62)'); gr.addColorStop(0.55, 'rgba(244,247,252,.32)'); gr.addColorStop(1, 'rgba(240,244,250,0)')
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2)
    }
  }, { srgb: true })
}

export function makeRibbonTexture(base, accent, dark) {
  return canvasTex(64, 64, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h)
    g.fillStyle = accent; g.fillRect(0, h * 0.38, w, h * 0.24)
    g.fillStyle = dark; g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4)
  }, { repeat: [1, 1] })
}

// Ray vs sphere; returns t or -1
export function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const lx = cx - ox, ly = cy - oy, lz = cz - oz
  const t = lx * dx + ly * dy + lz * dz
  if (t < 0) return -1
  const d2 = lx * lx + ly * ly + lz * lz - t * t
  if (d2 > r * r) return -1
  return t - Math.sqrt(r * r - d2)
}
export function distPointSegment(px, py, pz, ax, ay, az, bx, by, bz) {
  const abx = bx - ax, aby = by - ay, abz = bz - az
  const apx = px - ax, apy = py - ay, apz = pz - az
  const len = abx * abx + aby * aby + abz * abz
  const t = len > 1e-8 ? clamp((apx * abx + apy * aby + apz * abz) / len, 0, 1) : 0
  const dx = apx - abx * t, dy = apy - aby * t, dz = apz - abz * t
  return Math.sqrt(dx * dx + dy * dy + dz * dz)
}

// Ray vs oriented box (centre cx,cy,cz; yaw; half hx,hy,hz). Returns {t, lx,ly,lz} or null.
export function rayOBB(ox, oy, oz, dx, dy, dz, cx, cy, cz, yaw, hx, hy, hz) {
  const s = Math.sin(yaw), c = Math.cos(yaw)
  // transform ray into box local space (rotate by -yaw)
  const rx = ox - cx, ry = oy - cy, rz = oz - cz
  // world->local with yaw: local = (x*c - z*s?); basis right=(c,0,-s), forward=( -s,0,-c ) => localX = r·right, localZ = -r·forward
  const lox = rx * c - rz * s, loz = rx * s + rz * c, loy = ry
  const ldx = dx * c - dz * s, ldz = dx * s + dz * c, ldy = dy
  let tmin = -Infinity, tmax = Infinity, axis = -1, sign = 0
  const o = [lox, loy, loz], d = [ldx, ldy, ldz], h = [hx, hy, hz]
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-7) { if (Math.abs(o[i]) > h[i]) return null; continue }
    let t1 = (-h[i] - o[i]) / d[i], t2 = (h[i] - o[i]) / d[i]
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt }
    if (t1 > tmin) { tmin = t1; axis = i; sign = -1 }
    if (t2 < tmax) tmax = t2
    if (tmin > tmax) return null
  }
  if (tmax < 0) return null
  const t = tmin >= 0 ? tmin : tmax
  return { t, lx: lox + ldx * t, ly: loy + ldy * t, lz: loz + ldz * t, nx: axis === 0 ? sign : 0, ny: axis === 1 ? sign : 0, nz: axis === 2 ? sign : 0, ldx, ldy, ldz }
}

export function pointInDir(p, origin, dir, cosHalfAngle) {
  const vx = p.x - origin.x, vy = p.y - origin.y, vz = p.z - origin.z
  const d = Math.sqrt(vx * vx + vy * vy + vz * vz) || 1
  return (vx * dir.x + vy * dir.y + vz * dir.z) / d >= cosHalfAngle
}

export function formatTime(s) {
  s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`
}
