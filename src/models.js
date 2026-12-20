import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeCamoTex, makeNumberTex, makeRibbonTexture, clamp, damp } from './utils.js'

// ---------- Geometry batching ----------
class Rig {
  constructor() { this.buckets = new Map() }
  add(geom, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    let g = geom.index ? geom.toNonIndexed() : geom.clone()
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
      new THREE.Vector3(sx, sy, sz))
    g.applyMatrix4(m)
    // keep only attributes shared by all geometries
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k)
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2))
    if (!this.buckets.has(mat)) this.buckets.set(mat, [])
    this.buckets.get(mat).push(g)
    return this
  }
  build(parent, cast = true, receive = true) {
    for (const [mat, geos] of this.buckets) {
      const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false)
      if (!merged) continue
      const mesh = new THREE.Mesh(merged, mat)
      mesh.castShadow = cast; mesh.receiveShadow = receive
      parent.add(mesh)
    }
    this.buckets.clear()
    return parent
  }
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d)
const rbox = (w, h, d, r = 0.12, s = 2) => new RoundedBoxGeometry(w, h, d, s, r)
const cyl = (rt, rb, h, seg = 12) => new THREE.CylinderGeometry(rt, rb, h, seg)
const cone = (r, h, seg = 12) => new THREE.ConeGeometry(r, h, seg)
const sph = (r, s = 12) => new THREE.SphereGeometry(r, s, Math.max(6, Math.floor(s * 0.7)))
const torus = (r, t, seg = 8, tube = 20) => new THREE.TorusGeometry(r, t, seg, tube)

function std(map, opts = {}) {
  return new THREE.MeshStandardMaterial({ map, roughness: 0.66, metalness: 0.22, ...opts })
}
function flat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.25, ...opts })
}

function makeMats(faction, kind, variant) {
  const enemy = faction === 'enemy'
  let colors
  if (kind === 'tank' || kind === 'spaa') colors = enemy ? ['#9a8a68', '#837354', '#aea07f', '#6d6149'] : ['#4f5c3a', '#3f4a2e', '#676346', '#303a29']
  else if (kind === 'heli') colors = enemy ? ['#4a4f53', '#373b3f', '#60666a'] : ['#57603f', '#434c30', '#77714d']
  else colors = enemy ? ['#7d868e', '#5f6972', '#98a0a6'] : ['#5c6e47', '#455636', '#7d7452', '#36452d']
  const camo = std(makeCamoTex(colors, enemy ? 77 : 42, kind === 'plane' ? [1.5, 1.5] : [1, 1]))
  const dark = flat(0x1c2022, { roughness: 0.82, metalness: 0.35 })
  const rubber = flat(0x121416, { roughness: 0.95, metalness: 0.05 })
  const steel = flat(0x4a5054, { roughness: 0.48, metalness: 0.72 })
  const steelDark = flat(0x2b3034, { roughness: 0.55, metalness: 0.65 })
  const glass = new THREE.MeshStandardMaterial({ color: 0x1f4658, roughness: 0.08, metalness: 0.65, emissive: 0x0a2636, emissiveIntensity: 0.45 })
  const lightW = new THREE.MeshStandardMaterial({ color: 0xfff4cf, emissive: 0xffe9b0, emissiveIntensity: 2.2, roughness: 0.2 })
  const lightR = new THREE.MeshStandardMaterial({ color: 0xff3b26, emissive: 0xff2a18, emissiveIntensity: 2.2, roughness: 0.2 })
  const lightG = new THREE.MeshStandardMaterial({ color: 0x54ff8a, emissive: 0x2cff70, emissiveIntensity: 1.8, roughness: 0.2 })
  const accent = flat(enemy ? 0xa83928 : 0xc9d2dc, { roughness: 0.55, metalness: 0.35 })
  const accentBlue = flat(0x2b4f7a, { roughness: 0.6, metalness: 0.2 })
  const glow = new THREE.MeshBasicMaterial({ color: 0xff8a32, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false })
  const glowBlue = new THREE.MeshBasicMaterial({ color: 0x66c8ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })
  const markingBg = enemy ? '#6d2b20' : '#233b5c'
  const decal = (txt) => new THREE.MeshStandardMaterial({ map: makeNumberTex(txt, markingBg, '#efe8da'), roughness: 0.6, metalness: 0.1 })
  return { camo, dark, rubber, steel, steelDark, glass, lightW, lightR, lightG, accent, accentBlue, glow, glowBlue, decal, enemy }
}

// ============================================================
//  TANK
// ============================================================
export function buildTank(faction, variant = 't72') {
  const enemy = faction === 'enemy'
  const mats = makeMats(faction, 'tank', variant)
  const root = new THREE.Group()
  const hull = new THREE.Group(); root.add(hull)
  const hr = new Rig()
  const wide = enemy ? 1.07 : 1.0
  const len = enemy ? 7.9 : 7.3
  const hullW = 2.92 * wide

  // ---------------- lower hull, belly, sponsons ----------------
  hr.add(rbox(hullW, 0.62, len * 0.9, 0.08), mats.camo, 0, 1.22, 0.12)
  hr.add(rbox(hullW * 0.96, 0.42, len * 0.94, 0.1), mats.camo, 0, 1.05, 0.1)
  hr.add(rbox(3.42 * wide, 0.34, len * 0.78, 0.07), mats.camo, 0, 1.78, 0.25)
  // engine deck with grilles
  hr.add(rbox(3.1 * wide, 0.3, 2.0, 0.06), mats.camo, 0, 2.02, 2.5)
  hr.add(box(2.72 * wide, 0.1, 1.85), mats.dark, 0, 2.2, 2.55)
  for (let i = 0; i < 7; i++) hr.add(box(0.22, 0.045, 1.55), mats.steelDark, (-1.08 + i * 0.36) * wide, 2.27, 2.55)
  hr.add(rbox(hullW * 0.94, 0.62, 0.3, 0.05), mats.camo, 0, 1.55, 3.7)

  // ---------------- sloped glacis & nose ----------------
  const glacisZ = -2.55, glacisY = 1.63, glacisTilt = -0.43
  const gl = z => glacisY + (z - glacisZ) * Math.tan(-glacisTilt)
  hr.add(rbox(3.16 * wide, 0.18, 2.75, 0.05), mats.camo, 0, glacisY, glacisZ, glacisTilt)
  hr.add(rbox(2.94 * wide, 0.16, 1.25, 0.04), mats.camo, 0, 1.22, -3.35, 0.62)
  hr.add(rbox(2.88 * wide, 0.5, 0.5, 0.05), mats.camo, 0, 1.42, -3.62)
  // driver hatch + periscopes
  hr.add(rbox(0.62 * wide, 0.1, 0.5, 0.04), mats.camo, -0.1, gl(-2.02) + 0.12, -2.02, glacisTilt)
  for (const s of [-1, 1]) hr.add(rbox(0.16, 0.12, 0.12, 0.02), mats.glass, -0.1 + s * 0.22, gl(-2.12) + 0.17, -2.12, glacisTilt)
  // ERA tiles on glacis
  for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
    const z = -3.16 + row * 0.62
    hr.add(rbox(0.46 * wide, 0.12, 0.54, 0.03), mats.camo, (-1.27 + i * 0.508) * wide, gl(z) + 0.1, z, glacisTilt)
  }
  // spare track links on the glacis
  for (let i = 0; i < 3; i++) hr.add(box(0.34, 0.08, 0.16), mats.steelDark, (-0.95 + i * 0.22) * wide, gl(-1.95) + 0.13, -1.95 + i * 0.02, glacisTilt)
  // headlights with brush guards
  for (const s of [-1, 1]) {
    hr.add(cyl(0.15, 0.17, 0.12, 12), mats.steelDark, s * 1.16 * wide, 1.62, -3.55, Math.PI / 2)
    hr.add(sph(0.13, 10), mats.lightW, s * 1.16 * wide, 1.62, -3.62)
    hr.add(box(0.06, 0.32, 0.06), mats.steelDark, s * 1.16 * wide, 1.62, -3.52)
    hr.add(box(0.44, 0.05, 0.05), mats.steelDark, s * 1.16 * wide, 1.78, -3.52)
  }
  for (const s of [-1, 1]) hr.add(box(0.18, 0.2, 0.26), mats.steelDark, s * 0.82 * wide, 1.16, -3.8)
  hr.add(box(0.72, 0.16, 0.18), mats.dark, 0, 1.12, -3.86)

  // ---------------- fenders, skirts, tracks ----------------
  for (const s of [-1, 1]) {
    hr.add(rbox(0.6, 0.12, len * 0.92, 0.04), mats.camo, s * 1.63 * wide, 1.52, 0.1)
    hr.add(rbox(0.56, 0.09, 1.2, 0.03), mats.camo, s * 1.63 * wide, 1.44, -3.55, 0.22)
    hr.add(rbox(0.56, 0.09, 0.8, 0.03), mats.camo, s * 1.63 * wide, 1.44, 3.55, -0.2)
    // upper armoured skirt with ERA
    hr.add(box(0.1, 0.5, len * 0.82), mats.camo, s * 1.88 * wide, 1.47, 0.05)
    for (let i = 0; i < 5; i++) {
      hr.add(rbox(0.14, 0.34, 0.98, 0.03), mats.camo, s * 1.95 * wide, 1.5, -2.6 + i * 1.3)
      hr.add(box(0.17, 0.055, 1.0), mats.dark, s * 1.95 * wide, 1.7, -2.6 + i * 1.3)
    }
    // rubber lower skirt with ribs
    hr.add(box(0.06, 0.3, len * 0.8), mats.rubber, s * 1.9 * wide, 1.02, 0.08)
    for (let i = 0; i < 6; i++) hr.add(box(0.09, 0.34, 0.06), mats.dark, s * 1.93 * wide, 1.03, -2.3 + i * 0.92)
    // track band silhouette
    hr.add(box(0.6, 0.12, len * 0.86), mats.rubber, s * 1.66 * wide, 1.24, 0.02)
    hr.add(box(0.6, 0.11, len * 0.8), mats.rubber, s * 1.66 * wide, 0.16, 0.05)
    hr.add(box(0.6, 0.12, 0.6), mats.rubber, s * 1.66 * wide, 0.72, -3.45, 0.72)
    hr.add(box(0.6, 0.12, 0.6), mats.rubber, s * 1.66 * wide, 0.72, 3.45, -0.72)
    // track loop: links wrap the wheels from the front idler to the rear sprocket
    const tx = s * 1.67 * wide
    for (let i = 0; i < 17; i++) {
      const z = -2.9 + i * 0.3625
      hr.add(box(0.62, 0.06, 0.29), mats.steelDark, tx, 0.09, z)
      hr.add(box(0.62, 0.06, 0.29), mats.steelDark, tx, 1.15, z)
    }
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6 * Math.PI, c = Math.cos(t) * 0.52, sn = Math.sin(t) * 0.52
      hr.add(box(0.62, 0.06, 0.29), mats.steelDark, tx, 0.62 + c, -3.35 - sn, Math.PI - t)
      hr.add(box(0.62, 0.06, 0.29), mats.steelDark, tx, 0.62 + c, 3.35 + sn, t)
    }
    // fixed idler (front) and drive sprocket (rear)
    hr.add(cyl(0.42, 0.42, 0.5, 14), mats.steelDark, s * 1.66 * wide, 0.62, -3.35, 0, 0, Math.PI / 2)
    hr.add(cyl(0.46, 0.46, 0.54, 14), mats.steelDark, s * 1.66 * wide, 0.62, 3.35, 0, 0, Math.PI / 2)
    for (let t = 0; t < 8; t++) {
      const a = t / 8 * Math.PI * 2
      hr.add(box(0.12, 0.14, 0.12), mats.steel, s * 1.66 * wide + Math.cos(a) * 0.47, 0.62 + Math.sin(a) * 0.47, 3.35)
    }
  }

  // side decals
  const numMat = mats.decal(enemy ? '2-14' : '317')
  const decalGeo = new THREE.PlaneGeometry(0.7, 0.7)
  for (const s of [-1, 1]) {
    const d = new THREE.Mesh(decalGeo, numMat)
    d.position.set(s * 2.02 * wide, 1.62, 0.9); d.rotation.y = s * Math.PI / 2
    hull.add(d)
  }

  // ---------------- rear stowage ----------------
  for (const s of [-1, 1]) {
    hr.add(cyl(0.3, 0.3, 1.25, 12), mats.camo, s * 0.95 * wide, 2.18, 3.92, 0, 0, Math.PI / 2)
    hr.add(box(0.08, 0.56, 0.62), mats.dark, s * 0.34 * wide, 2.12, 3.92)
    hr.add(box(0.5, 0.06, 0.08), mats.steelDark, s * 0.95 * wide, 2.18, 3.5)
  }
  hr.add(cyl(0.1, 0.12, 0.8, 8), mats.steelDark, -1.5 * wide, 1.86, 3.35, Math.PI / 2 - 0.35)
  hr.add(cyl(0.12, 0.13, 2.4, 8), flat(0x4a3826, { roughness: 0.95 }), 1.98 * wide, 1.92, 1.35, Math.PI / 2 + 0.06)
  hr.add(rbox(1.1, 0.3, 0.7, 0.04), mats.dark, -0.85 * wide, 2.16, 3.1)
  hr.add(rbox(0.9, 0.26, 0.55, 0.04), mats.dark, 0.9 * wide, 2.16, 3.15)
  hr.build(hull)

  // ---------------- turret ----------------
  const turret = new THREE.Group(); turret.position.set(0, 2.18, -0.1); hull.add(turret)
  const tr = new Rig()
  if (enemy) {
    // angular Abrams-style turret
    tr.add(rbox(2.85, 0.66, 2.9, 0.14), mats.camo, 0, 0.42, 0.15)
    tr.add(rbox(2.4, 0.38, 2.3, 0.1), mats.camo, 0, 0.78, 0.25)
    tr.add(rbox(1.35, 0.24, 1.1, 0.06), mats.camo, 0.4, 0.98, -0.1)
    tr.add(rbox(2.55, 0.16, 1.35, 0.04), mats.camo, 0, 0.62, -1.52, -0.08)
    // composite cheek blocks
    for (const s of [-1, 1]) {
      tr.add(rbox(0.44, 0.34, 1.1, 0.04), mats.camo, s * 1.18, 0.56, -0.55, 0, s * 0.2, 0)
      tr.add(rbox(0.2, 0.26, 1.4, 0.03), mats.camo, s * 1.45, 0.5, 0.4, 0, 0, -s * 0.12)
    }
    // bustle rack
    tr.add(box(2.25, 0.5, 0.62), mats.dark, 0, 0.72, 1.72)
    for (let i = 0; i < 5; i++) tr.add(box(0.08, 0.56, 0.7), mats.steelDark, -0.95 + i * 0.48, 0.74, 1.74)
    for (let i = 0; i < 3; i++) tr.add(box(0.38, 0.3, 0.4), mats.camo, -0.7 + i * 0.7, 1.02, 1.72)
    // CITV and gunner sight
    tr.add(cyl(0.2, 0.24, 0.32, 10), mats.accent, 0.72, 1.45, 0.55)
    tr.add(sph(0.16, 10), mats.glass, 0.72, 1.64, 0.55)
    tr.add(rbox(0.34, 0.3, 0.36, 0.04), mats.steelDark, -0.62, 1.14, 0.05)
    tr.add(sph(0.12, 10), mats.glass, -0.62, 1.14, -0.12)
    // commander cupola + M2
    tr.add(cyl(0.46, 0.54, 0.26, 14), mats.camo, 0.4, 1.06, 0.32)
    tr.add(cyl(0.34, 0.34, 0.07, 14), mats.dark, 0.4, 1.22, 0.32)
    tr.add(cyl(0.04, 0.05, 0.55, 6), mats.steelDark, 0.4, 1.48, 0.2)
    tr.add(box(0.14, 0.14, 0.5), mats.steelDark, 0.4, 1.7, -0.05)
    tr.add(cyl(0.035, 0.045, 0.75, 6), mats.dark, 0.4, 1.72, -0.5, Math.PI / 2)
    tr.add(box(0.2, 0.15, 0.18), mats.dark, 0.4, 1.66, 0.28)
    // smoke dischargers
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) tr.add(cyl(0.06, 0.06, 0.28, 7), mats.dark, s * (1.12 + i * 0.12), 0.82, -0.5, -1.1, 0, s * 0.2)
  } else {
    // rounded cast turret with ERA cheeks
    tr.add(rbox(2.72, 0.74, 2.8, 0.34, 3), mats.camo, 0, 0.42, 0.12)
    tr.add(rbox(2.15, 0.44, 2.05, 0.3, 3), mats.camo, 0, 0.84, 0.2)
    tr.add(rbox(2.35, 0.3, 0.7, 0.08), mats.camo, 0, 0.5, -1.2)
    // ERA cheek tiles
    for (const s of [-1, 1]) {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        tr.add(rbox(0.48, 0.13, 0.42, 0.03), mats.camo, s * (0.55 + j * 0.5), 0.58 + i * 0.2, -1.22 + i * 0.05, -0.18, s * 0.22)
      }
      tr.add(rbox(0.26, 0.28, 1.5, 0.04), mats.camo, s * 1.35, 0.5, 0.15, 0, 0, -s * 0.16)
      tr.add(rbox(0.24, 0.24, 0.9, 0.04), mats.camo, s * 1.3, 0.78, 0.55)
      // smoke grenade bank (2 x 3)
      for (let row = 0; row < 2; row++) for (let i = 0; i < 3; i++) {
        tr.add(cyl(0.065, 0.065, 0.32, 7), mats.dark, s * (1.08 + i * 0.14), 0.78 + row * 0.15, -0.62 + row * 0.12, -1.15, 0, s * 0.25)
      }
      // turret stowage box
      tr.add(rbox(0.42, 0.3, 0.95, 0.04), mats.dark, s * 1.42, 0.35, 0.75)
    }
    // commander cupola + periscopes + NSVT
    tr.add(cyl(0.5, 0.58, 0.28, 16), mats.camo, 0.52, 1.04, 0.4)
    tr.add(cyl(0.4, 0.4, 0.08, 14), mats.dark, 0.52, 1.2, 0.4)
    for (let i = 0; i < 6; i++) {
      const a = -0.9 + i * 0.36
      tr.add(box(0.12, 0.11, 0.12), mats.glass, 0.52 + Math.sin(a) * 0.46, 1.13, 0.4 - Math.cos(a) * 0.46)
    }
    tr.add(cyl(0.035, 0.045, 0.6, 6), mats.steelDark, 0.52, 1.46, 0.25)
    tr.add(box(0.15, 0.15, 0.55), mats.steelDark, 0.52, 1.66, 0.0)
    tr.add(cyl(0.032, 0.045, 0.8, 6), mats.dark, 0.52, 1.68, -0.5, Math.PI / 2)
    tr.add(box(0.22, 0.16, 0.2), mats.dark, 0.52, 1.6, 0.32)
    // loader hatch
    tr.add(cyl(0.34, 0.38, 0.12, 16), mats.camo, -0.46, 1.04, 0.35)
    tr.add(cyl(0.27, 0.27, 0.06, 14), mats.dark, -0.46, 1.12, 0.35)
    // gunner sight
    tr.add(rbox(0.34, 0.26, 0.3, 0.04), mats.steelDark, -0.3, 1.06, -0.55)
    tr.add(sph(0.11, 10), mats.glass, -0.3, 1.06, -0.72)
    // IR searchlight
    tr.add(cyl(0.05, 0.06, 0.4, 6), mats.steelDark, -0.95, 0.86, -0.25, 0.3)
    tr.add(cyl(0.23, 0.23, 0.28, 12), mats.steel, -0.95, 1.04, -0.42, Math.PI / 2)
    tr.add(sph(0.17, 10), mats.lightW, -0.95, 1.04, -0.57)
    // snorkel tube and rear stowage
    tr.add(cyl(0.09, 0.09, 1.7, 8), mats.steelDark, 1.14, 0.6, 0.95, Math.PI / 2)
    tr.add(rbox(0.5, 0.26, 0.5, 0.03), mats.camo, -1.05, 0.86, 1.15)
  }
  // antennas
  tr.add(cyl(0.016, 0.03, 2.3, 5), mats.dark, enemy ? -1.1 : 1.05, 1.9, 1.15, 0.06, 0, 0.07)
  tr.add(cyl(0.014, 0.024, 1.7, 5), mats.dark, enemy ? 0.9 : -0.95, 1.6, 1.25, 0.04, 0, -0.06)
  tr.build(turret)

  // ---------------- gun pivot ----------------
  const gunPivot = new THREE.Group(); gunPivot.position.set(0, 0.54, -1.5); turret.add(gunPivot)
  const gr = new Rig()
  gr.add(rbox(1.15, 0.58, 0.5, 0.1), mats.camo, 0, 0.02, -0.18)
  gr.add(cyl(0.3, 0.34, 0.6, 12), mats.steelDark, 0, 0, -0.15, Math.PI / 2)
  gr.add(cyl(0.12, 0.145, 3.9, 12), mats.steelDark, 0, 0, -2.15, Math.PI / 2)
  gr.add(cyl(0.17, 0.19, 1.9, 12), mats.steel, 0, 0, -1.75, Math.PI / 2)
  for (let i = 0; i < 4; i++) gr.add(cyl(0.195, 0.195, 0.055, 12), mats.steelDark, 0, 0, -1.0 - i * 0.46, Math.PI / 2)
  gr.add(cyl(0.185, 0.185, 0.5, 12), mats.steel, 0, 0, -2.95, Math.PI / 2)
  gr.add(cyl(0.19, 0.16, 0.42, 12), mats.steelDark, 0, 0, -4.22, Math.PI / 2)
  gr.add(cyl(0.11, 0.11, 0.06, 12), mats.dark, 0, 0, -4.46, Math.PI / 2)
  gr.build(gunPivot)
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0, -4.5); gunPivot.add(muzzle)

  // ---------------- wheels / suspension ----------------
  const wheelCount = 12
  const tireGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.46, 16); tireGeo.rotateZ(Math.PI / 2)
  const hubGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.5, 10); hubGeo.rotateZ(Math.PI / 2)
  const rustGeo = new THREE.CylinderGeometry(0.31, 0.31, 0.51, 8); rustGeo.rotateZ(Math.PI / 2)
  const tires = new THREE.InstancedMesh(tireGeo, mats.rubber, wheelCount)
  const hubs = new THREE.InstancedMesh(hubGeo, mats.steelDark, wheelCount)
  const rims = new THREE.InstancedMesh(rustGeo, flat(0x3a4033, { roughness: .8, metalness: .3 }), wheelCount)
  for (const m of [tires, hubs, rims]) { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; root.add(m) }
  const wheels = []
  const halfW = enemy ? 1.7 : 1.66
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 6; i++) {
    wheels.push({ x: side * halfW, z: -2.95 + i * (len - 2.2) / 5, comp: 0.5, spin: 0, side })
  }
  root.userData = {
    kind: 'tank', hull, turret, gunPivot, muzzle, muzzles: [muzzle], wheels, tires, hubs, rims, mats,
    wheelRadius: 0.5, trackHalf: 3.55, trackWidth: 1.68,
  }
  return root
}

// Exported for URL preview & tests: true per-wheel terrain sampling + spring-damper hull.
export function updateWheelSuspension(model, pos, yaw, speed, dt, heightAt, tiltSmooth = 12) {
  const u = model.userData
  if (!u || !u.wheels) return
  const s = Math.sin(yaw), c = Math.cos(yaw)
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1)
  let sum = 0, n = 0
  const wheelR = u.wheelRadius || 0.5
  for (let i = 0; i < u.wheels.length; i++) {
    const w = u.wheels[i]
    // rotate wheel position by root yaw (three.js Y-rotation: right = +x, forward = -z)
    const wx = pos.x + w.x * c + w.z * s, wz = pos.z - w.x * s + w.z * c
    const groundLocal = heightAt(wx, wz) - pos.y
    const target = groundLocal + wheelR
    // spring-damper travel: each road wheel follows the terrain independently
    w.comp = damp(w.comp, target, 16, dt)
    w.spin -= speed * dt / wheelR
    sum += w.comp; n++
    v.set(w.x, w.comp, w.z)
    e.set(w.spin, 0, 0); q.setFromEuler(e)
    m4.compose(v, q, sc)
    u.tires.setMatrixAt(i, m4); u.hubs.setMatrixAt(i, m4); if (u.rims) u.rims.setMatrixAt(i, m4)
  }
  u.tires.instanceMatrix.needsUpdate = true; u.hubs.instanceMatrix.needsUpdate = true; if (u.rims) u.rims.instanceMatrix.needsUpdate = true
  // sprung hull: heave + pitch + roll from wheel compression
  // Wheel order: indices 0..5 = left row (front -> rear), 6..11 = right row (front -> rear).
  const w0 = u.wheels[0], w4 = u.wheels[4], w6 = u.wheels[6]
  const avg = sum / n
  const frontAvg = (u.wheels[0].comp + u.wheels[1].comp + u.wheels[6].comp + u.wheels[7].comp) / 4
  const rearAvg = (u.wheels[4].comp + u.wheels[5].comp + u.wheels[10].comp + u.wheels[11].comp) / 4
  let leftSum = 0, rightSum = 0
  for (let i = 0; i < 6; i++) { leftSum += u.wheels[i].comp; rightSum += u.wheels[i + 6].comp }
  const leftAvg = leftSum / 6, rightAvg = rightSum / 6
  const wheelbase = Math.max(1, 2 * Math.abs(w4.z - w0.z))
  const track = Math.max(1, 2 * Math.abs(w6.x - w0.x))
  const targetPitch = Math.atan2(frontAvg - rearAvg, wheelbase)   // nose up when front wheels ride higher
  const targetRoll = Math.atan2(rightAvg - leftAvg, track)
  u.hull.position.y = damp(u.hull.position.y, avg - wheelR, 18, dt)
  u.hull.rotation.x = damp(u.hull.rotation.x, targetPitch, tiltSmooth, dt)
  u.hull.rotation.z = damp(u.hull.rotation.z, targetRoll, tiltSmooth, dt)
}

// ============================================================
//  SPAA
// ============================================================
export function buildSPAA(faction, variant = 'shkval') {
  const enemy = faction === 'enemy'
  const mats = makeMats(faction, 'spaa', variant)
  const root = new THREE.Group(), hull = new THREE.Group(); root.add(hull)
  const hr = new Rig(), len = 6.4, hw = 1.38
  hr.add(rbox(2.55, 0.88, len, 0.12), mats.camo, 0, 1.5, 0)
  hr.add(rbox(2.9, 0.5, 5.6, 0.1), mats.camo, 0, 1.92, 0.05)
  hr.add(rbox(2.75, 0.25, 1.6, 0.08), mats.camo, 0, 1.9, -2.42, -0.5)
  hr.add(rbox(2.55, 0.2, 0.8, 0.06), mats.camo, 0, 1.48, -2.85, 0.68)
  for (const s of [-1, 1]) {
    hr.add(box(0.52, 0.14, len + 0.1), mats.rubber, s * 1.45, 1.22, 0)
    hr.add(box(0.12, 0.44, len * 0.85), mats.camo, s * 1.58, 1.38, 0)
    hr.add(rbox(0.55, 0.1, 1.1, 0.03), mats.camo, s * 1.45, 1.3, -3.05, 0.25)
    hr.add(sph(0.12, 8), mats.lightW, s * 1.0, 2.0, -3.25)
  }
  hr.add(box(1.5, 0.1, 1.2), mats.dark, 0, 2.19, 1.85)
  for (let i = 0; i < 5; i++) hr.add(box(0.22, 0.05, 1.0), mats.steelDark, -0.56 + i * 0.28, 2.25, 1.85)
  hr.add(cyl(0.1, 0.12, 0.6, 8), mats.steelDark, -1.15, 1.7, 3.0, Math.PI / 2 - 0.3)
  hr.build(hull)

  const turret = new THREE.Group(); turret.position.set(0, 2.05, 0.2); hull.add(turret)
  const tr = new Rig()
  tr.add(rbox(2.5, 0.7, 2.5, 0.18), mats.camo, 0, 0.4, 0)
  tr.add(rbox(2.1, 0.35, 2.2, 0.12), mats.camo, 0, 0.82, 0.05)
  tr.add(box(0.8, 0.35, 0.3), mats.dark, 0, 0.52, 1.3)
  // sides: missile tubes / ammo boxes
  if (!enemy) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        tr.add(cyl(0.14, 0.14, 1.9, 10), mats.steelDark, s * 1.38, 0.46 + (i === 1 ? 0.3 : 0), 0.25, Math.PI / 2)
        tr.add(cyl(0.16, 0.16, 0.2, 10), mats.accent, s * 1.38, 0.46 + (i === 1 ? 0.3 : 0), -0.78, Math.PI / 2)
      }
    }
  }
  tr.build(turret)

  // radar group (spins)
  const radar = new THREE.Group(); radar.position.set(0, 1.05, 0.75); turret.add(radar)
  const rr = new Rig()
  if (enemy) {
    rr.add(cyl(0.12, 0.16, 0.5, 8), mats.steelDark, 0, 0.25, 0)
    rr.add(sph(0.62, 14), mats.accent, 0, 0.88, -0.05, 0, 0, 0, 1, 0.9, 0.55)
    rr.add(box(0.9, 0.2, 0.2), mats.dark, 0, 0.88, 0.35)
  } else {
    rr.add(cyl(0.14, 0.2, 0.9, 8), mats.steelDark, 0, 0.45, 0)
    rr.add(rbox(1.6, 0.3, 0.22, 0.05), mats.accent, 0, 1.15, 0, 0, 0, 0.12)
    rr.add(box(1.5, 0.05, 0.1), mats.dark, 0, 1.15, -0.15, 0, 0, 0.12)
    rr.add(rbox(0.9, 0.5, 0.16, 0.04), mats.camo, 0, 0.9, 0.2)
  }
  rr.build(radar)

  // gun mount with twin/quad barrels
  const gunPivot = new THREE.Group(); gunPivot.position.set(0, 0.55, -0.85); turret.add(gunPivot)
  const gr = new Rig()
  gr.add(rbox(1.5, 0.72, 1.35, 0.12), mats.camo, 0, 0.38, 0.1)
  gr.add(box(1.7, 0.25, 0.5), mats.camo, 0, 0.38, -0.45)
  const muzzles = []
  const bx = enemy ? [-0.34, 0.34] : [-0.5, -0.18, 0.18, 0.5]
  bx.forEach((x, i) => {
    const dy = enemy ? 0.42 : (i % 2) * 0.2 + 0.32
    gr.add(cyl(0.09, 0.1, 2.7, 8), mats.steelDark, x, dy, -1.8, Math.PI / 2)
    gr.add(cyl(0.13, 0.13, 0.75, 8), mats.steel, x, dy, -1.2, Math.PI / 2)
    gr.add(cyl(0.15, 0.15, 0.26, 8), mats.steelDark, x, dy, -3.12, Math.PI / 2)
    const m = new THREE.Object3D(); m.position.set(x, dy, -3.3); gunPivot.add(m); muzzles.push(m)
  })
  gr.add(sph(0.2, 10), mats.glass, 0.55, 0.88, 0.15)
  gr.add(sph(0.17, 10), mats.lightW, 0.55, 0.88, 0.0)
  gr.build(gunPivot)

  const wheelCount = 12
  const tireGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.42, 14); tireGeo.rotateZ(Math.PI / 2)
  const hubGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.46, 10); hubGeo.rotateZ(Math.PI / 2)
  const tires = new THREE.InstancedMesh(tireGeo, mats.rubber, wheelCount)
  const hubs = new THREE.InstancedMesh(hubGeo, mats.steelDark, wheelCount)
  for (const m of [tires, hubs]) { m.castShadow = true; m.frustumCulled = false; root.add(m) }
  const wheels = []
  for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 6; i++) wheels.push({ x: side * 1.42, z: -2.5 + i * 1.0, comp: 0.5, spin: 0, side })
  const decalMat = mats.decal(enemy ? '4-08' : '215')
  for (const s of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), decalMat)
    d.position.set(s * 1.65, 1.45, 0.6); d.rotation.y = s * Math.PI / 2; hull.add(d)
  }
  root.userData = { kind: 'spaa', hull, turret, gunPivot, radar, muzzle: muzzles[0], muzzles, wheels, tires, hubs, mats, wheelRadius: 0.46, trackHalf: 2.7, trackWidth: 1.42 }
  return root
}

// ============================================================
//  HELICOPTER
// ============================================================
export function buildHelicopter(faction, variant = 'mi24') {
  const enemy = faction === 'enemy'
  const mats = makeMats(faction, 'heli', variant)
  const root = new THREE.Group()
  const body = new THREE.Group(); root.add(body)
  const r = new Rig()
  // main fuselage
  r.add(rbox(1.9, 1.55, 4.6, 0.42, 3), mats.camo, 0, 1.35, -0.35)
  r.add(rbox(1.75, 1.15, 1.9, 0.42, 3), mats.camo, 0, 1.25, -2.75)
  // nose + stepped cockpit glass
  r.add(rbox(1.35, 0.82, 1.45, 0.3, 3), mats.glass, 0, 1.52, -3.15, -0.22)
  r.add(rbox(1.28, 0.7, 1.2, 0.28, 3), mats.glass, 0, 2.02, -2.35, -0.3)
  // frames and armored chin
  r.add(box(1.5, 0.16, 3.2), mats.camo, 0, 2.08, -1.3)
  r.add(rbox(1.5, 0.42, 2.3, 0.15), mats.camo, 0, 0.68, -1.2)
  // engine hood + intakes
  r.add(rbox(1.55, 0.85, 2.6, 0.24), mats.camo, 0, 2.38, 0.45)
  for (const s of [-1, 1]) {
    r.add(cyl(0.3, 0.34, 0.85, 12), mats.steelDark, s * 0.72, 2.38, 1.45, Math.PI / 2)
    r.add(cyl(0.22, 0.22, 0.2, 10), mats.dark, s * 0.72, 2.38, 1.85, Math.PI / 2)
    r.add(rbox(0.55, 0.36, 1.4, 0.12), mats.camo, s * 0.96, 2.05, -1.45)
  }
  // tail boom, swept fin, stabiliser
  r.add(cyl(0.16, 0.42, 5.6, 12), mats.camo, 0, 1.72, 4.55, Math.PI / 2 - 0.09)
  r.add(rbox(0.2, 2.15, 1.0, 0.08), mats.camo, 0, 2.65, 7.45, -0.42)
  r.add(rbox(2.8, 0.1, 0.85, 0.04), mats.camo, 0, 1.92, 6.85, 0, 0, 0.06)
  r.add(box(0.07, 0.34, 0.8), mats.accentBlue, 0, 3.05, 7.55, -0.42)
  // stub wings, pylons, rocket pods, ATGM tubes
  for (const s of [-1, 1]) {
    r.add(rbox(2.55, 0.16, 1.25, 0.08), mats.camo, s * 1.92, 1.62, -0.25, 0, 0, s * 0.06)
    r.add(rbox(0.1, 0.65, 0.95, 0.03), mats.camo, s * 3.1, 1.85, -0.2, 0, 0, s * 0.16)
    // rocket pods
    r.add(cyl(0.32, 0.32, 1.85, 12), mats.steelDark, s * 1.7, 1.2, -0.7, Math.PI / 2)
    r.add(cyl(0.34, 0.34, 0.16, 12), mats.dark, s * 1.7, 1.2, -1.64, Math.PI / 2)
    r.add(cyl(0.28, 0.28, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0x090b0c }), s * 1.7, 1.2, -1.74, Math.PI / 2)
    // outer ATGM tubes
    for (let k = 0; k < 2; k++) r.add(cyl(0.1, 0.1, 1.7, 8), mats.accent, s * 2.72, 1.34 - k * 0.24, -0.5, Math.PI / 2)
    // navigation lights
    r.add(sph(0.08, 8), s < 0 ? mats.lightR : mats.lightG, s * 3.15, 1.62, -0.25)
    // landing gear
    r.add(cyl(0.06, 0.06, 0.85, 8), mats.steelDark, s * 1.25, 0.72, -0.75, 0, 0, s * 0.28)
    r.add(cyl(0.28, 0.28, 0.2, 12), mats.rubber, s * 1.38, 0.3, -0.75, 0, 0, Math.PI / 2)
  }
  // nose wheel + chin turret
  r.add(cyl(0.05, 0.05, 0.6, 6), mats.steelDark, 0, 0.55, -2.9)
  r.add(cyl(0.22, 0.22, 0.18, 10), mats.rubber, 0, 0.22, -2.9, 0, 0, Math.PI / 2)
  r.add(cyl(0.3, 0.34, 0.3, 12), mats.steelDark, 0, 0.74, -2.35)
  // main rotor mast
  r.add(cyl(0.18, 0.24, 0.85, 10), mats.steelDark, 0, 2.95, 0.1)
  r.build(body)

  // chin gun (aims with camera slightly)
  const gunPivot = new THREE.Group(); gunPivot.position.set(0, 0.68, -2.4); body.add(gunPivot)
  const gr = new Rig()
  gr.add(box(0.22, 0.22, 0.5), mats.steelDark, 0, 0, -0.15)
  gr.add(cyl(0.07, 0.08, 0.95, 8), mats.steelDark, 0, 0, -0.75, Math.PI / 2)
  gr.add(cyl(0.11, 0.11, 0.25, 8), mats.steel, 0, 0, -1.12, Math.PI / 2)
  gr.build(gunPivot)
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0, -1.28); gunPivot.add(muzzle)
  // rocket pod muzzles for secondary visual flashes
  const muzzles = [muzzle]
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const m = new THREE.Object3D(); m.position.set(s * 1.7 + (k - 1) * 0.14, 1.2 + ((k % 2) - 0.5) * 0.12, -0.8); body.add(m); muzzles.push(m)
  }

  // main rotor — 5 blades
  const rotor = new THREE.Group(); rotor.position.set(0, 3.42, 0.1); body.add(rotor)
  const rot = new Rig()
  rot.add(cyl(0.34, 0.4, 0.28, 14), mats.steelDark, 0, 0, 0)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    rot.add(rbox(0.3, 0.055, 5.6, 0.03), mats.steelDark, Math.sin(a) * 2.95, 0, Math.cos(a) * 2.95, 0, a, 0)
    rot.add(box(0.32, 0.065, 0.45), mats.accent, Math.sin(a) * 5.5, 0, Math.cos(a) * 5.5, 0, a, 0)
  }
  rot.build(rotor, true, false)
  const disc = new THREE.Mesh(new THREE.CircleGeometry(5.9, 28), new THREE.MeshBasicMaterial({ color: 0x1a1d1c, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }))
  disc.rotation.x = -Math.PI / 2; disc.position.y = 0.04; rotor.add(disc)

  // tail rotor
  const tailRotor = new THREE.Group(); tailRotor.position.set(enemy ? -0.34 : 0.34, 2.75, 7.75); body.add(tailRotor)
  const tr = new Rig()
  tr.add(cyl(0.11, 0.11, 0.22, 8), mats.steelDark, 0, 0, 0, 0, 0, Math.PI / 2)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    tr.add(box(0.05, 1.45, 0.2), mats.steelDark, enemy ? -0.06 : 0.06, Math.sin(a) * 0.7, Math.cos(a) * 0.7, a, 0, 0)
  }
  tr.build(tailRotor, true, false)

  const decalMat = mats.decal(enemy ? '04' : '27')
  for (const s of [-1, 1]) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.52), decalMat)
    d.position.set(s * 0.74, 2.48, 4.6); d.rotation.y = s * Math.PI / 2; body.add(d)
  }
  root.userData = { kind: 'heli', body, rotor, tailRotor, gunPivot, muzzle, muzzles, mats }
  return root
}

// ============================================================
//  PLANE
// ============================================================
export function buildPlane(faction, variant = 'su25') {
  const enemy = faction === 'enemy'
  const mats = makeMats(faction, 'plane', variant)
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body)
  const r = new Rig()
  const exhausts = []
  if (!enemy) {
    // Su-25: twin engines, high straight wing, twin fins
    r.add(cyl(0.78, 0.92, 7.4, 14), mats.camo, 0, 0, 0.4, Math.PI / 2, 0, 0, 1.25, 1, 0.92)
    r.add(cyl(0.52, 0.78, 2.6, 14), mats.camo, 0, -0.12, -4.55, Math.PI / 2, 0, 0, 1.15, 1, 0.8)
    r.add(rbox(0.62, 0.42, 1.9, 0.16), mats.steelDark, 0, -0.45, -5.2)
    // cockpit tub + canopy
    r.add(rbox(0.92, 0.3, 2.5, 0.12), mats.steelDark, 0, 0.48, -2.5)
    r.add(rbox(0.86, 0.62, 1.85, 0.28, 3), mats.glass, 0, 0.82, -2.65, -0.08)
    r.add(box(0.95, 0.07, 0.14), mats.camo, 0, 1.1, -2.15)
    r.add(box(0.95, 0.07, 0.1), mats.camo, 0, 0.96, -3.0)
    // wings (high mounted, slight sweep), built from two swept panels
    for (const s of [-1, 1]) {
      r.add(rbox(4.3, 0.2, 2.7, 0.08), mats.camo, s * 2.9, 0.2, 0.15, 0, s * 0.075, 0)
      r.add(rbox(2.2, 0.16, 1.75, 0.06), mats.camo, s * 5.25, 0.25, 0.0, 0, s * 0.16, 0)
      r.add(rbox(0.3, 0.52, 1.9, 0.05), mats.camo, s * 6.38, 0.48, 0.0, 0, s * 0.16, 0)
      // wingtip rail
      r.add(cyl(0.07, 0.07, 1.8, 8), mats.steel, s * 6.2, -0.05, -0.2, Math.PI / 2)
      // pylons and weapons
      for (let k = 0; k < 2; k++) {
        const px = s * (2.25 + k * 1.75)
        r.add(rbox(0.16, 0.5, 1.25, 0.04), mats.camo, px, -0.25, 0.1)
        r.add(cyl(0.3, 0.3, 2.15, 12), mats.steelDark, px, -0.62, -0.35, Math.PI / 2)
        r.add(cyl(0.32, 0.32, 0.14, 12), mats.dark, px, -0.62, -1.42, Math.PI / 2)
        if (k === 0) { r.add(cyl(0.12, 0.12, 1.9, 8), mats.accent, px, -0.36, -0.15, Math.PI / 2) }
      }
      // engines
      r.add(cyl(0.48, 0.55, 4.5, 14), mats.camo, s * 1.55, -0.08, 1.45, Math.PI / 2)
      r.add(cyl(0.42, 0.5, 0.8, 14), mats.steelDark, s * 1.55, -0.08, 3.95, Math.PI / 2)
      r.add(cyl(0.33, 0.36, 0.5, 12), mats.dark, s * 1.55, -0.08, 4.45, Math.PI / 2)
      // tail fins
      r.add(rbox(0.16, 2.25, 1.65, 0.08), mats.camo, s * 1.72, 1.15, 4.55, -0.34, 0, s * 0.12)
      r.add(box(0.17, 0.24, 1.0), mats.accentBlue, s * 1.88, 1.72, 4.86, -0.34, 0, s * 0.12)
      r.add(rbox(1.7, 0.13, 1.25, 0.05), mats.camo, s * 2.55, 0.22, 4.75, 0, s * 0.22, 0)
      // lights
      r.add(sph(0.08, 8), s < 0 ? mats.lightR : mats.lightG, s * 6.5, 0.44, 0.0)
      // exhaust flame cone
      const fl = new THREE.Mesh(cone(0.3, 2.4, 10), mats.glow); fl.rotation.x = -Math.PI / 2; fl.position.set(s * 1.55, -0.08, 5.65); body.add(fl); exhausts.push(fl)
    }
    // tail boom cone
    r.add(cyl(0.2, 0.62, 2.6, 12), mats.camo, 0, 0.15, 4.7, Math.PI / 2 - 0.5)
    r.add(rbox(0.26, 0.3, 6.8, 0.08), mats.camo, 0, 0.65, 1.4)
    // air brakes / flaps
    r.add(box(0.06, 0.05, 2.2), mats.steelDark, 1.55, 0.28, 0.2)
    r.add(box(0.06, 0.05, 2.2), mats.steelDark, -1.55, 0.28, 0.2)
  } else {
    // F-16 style: single engine, blended body, bubble canopy, cropped delta wing, single fin
    r.add(cyl(0.72, 0.98, 8.2, 16), mats.camo, 0, 0, 0.3, Math.PI / 2, 0, 0, 1.18, 1, 0.86)
    r.add(cyl(0.1, 0.74, 3.0, 14), mats.camo, 0, -0.08, -5.15, Math.PI / 2, 0, 0, 1.2, 1, 0.78)
    r.add(cyl(0.74, 0.82, 2.2, 14), mats.steelDark, 0, -0.05, 4.6, Math.PI / 2)
    r.add(cyl(0.6, 0.68, 0.7, 14), mats.dark, 0, -0.05, 5.95, Math.PI / 2)
    // chin intake
    r.add(rbox(0.85, 0.55, 1.85, 0.22, 3), mats.camo, 0, -0.58, -1.65)
    r.add(rbox(0.62, 0.35, 0.3, 0.1), mats.dark, 0, -0.58, -2.58)
    // bubble canopy
    r.add(sph(0.62, 16), mats.glass, 0, 0.58, -2.55, 0, 0, 0, 1, 0.88, 2.45)
    r.add(box(0.75, 0.08, 0.15), mats.steelDark, 0, 0.93, -1.72)
    // wings
    for (const s of [-1, 1]) {
      r.add(rbox(3.9, 0.17, 2.6, 0.07), mats.camo, s * 2.55, 0.02, 0.55, 0, -s * 0.26, 0)
      r.add(rbox(1.8, 0.14, 1.6, 0.05), mats.camo, s * 4.35, 0.03, 0.86, 0, -s * 0.42, 0)
      r.add(cyl(0.065, 0.065, 1.65, 8), mats.steel, s * 5.05, 0.03, 0.2, Math.PI / 2)
      // pylons + pods
      for (let k = 0; k < 2; k++) {
        const px = s * (2.15 + k * 1.35), pz = 0.55 + k * 0.35
        r.add(rbox(0.14, 0.42, 0.95, 0.04), mats.camo, px, -0.25, pz)
        r.add(cyl(0.24, 0.24, 1.8, 10), mats.steelDark, px, -0.55, pz - 0.25, Math.PI / 2)
        r.add(cyl(0.26, 0.26, 0.12, 10), mats.dark, px, -0.55, pz - 1.16, Math.PI / 2)
        r.add(cyl(0.1, 0.1, 1.6, 8), mats.accent, px, -0.3, pz - 0.05, Math.PI / 2)
      }
      // strakes
      r.add(rbox(0.75, 0.12, 2.3, 0.05), mats.camo, s * 0.86, 0.36, -1.0, -0.08, -s * 0.16, 0)
      // horizontal stabilisers
      r.add(rbox(2.1, 0.11, 1.25, 0.04), mats.camo, s * 1.75, 0.05, 4.85, 0, -s * 0.2, 0)
      r.add(sph(0.07, 8), s < 0 ? mats.lightR : mats.lightG, s * 5.1, 0.06, 0.25)
    }
    // single fin
    r.add(rbox(0.18, 2.7, 2.0, 0.08), mats.camo, 0, 1.55, 4.45, -0.38)
    r.add(box(0.2, 0.3, 1.2), mats.accentBlue, 0, 2.2, 4.86, -0.38)
    r.add(box(0.16, 0.24, 0.8), mats.accent, 0, 2.85, 4.47, -0.38)
    const fl = new THREE.Mesh(cone(0.48, 3.0, 12), mats.glow); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -0.05, 7.1); body.add(fl); exhausts.push(fl)
    r.add(sph(0.09, 8), mats.lightW, 0.88, 0.95, 5.55)
    r.add(sph(0.09, 8), mats.lightR, 0.88, 0.95, 5.7)
  }
  // pilot helmet hint
  r.add(sph(0.22, 10), flat(0x23282b, { roughness: .5 }), 0, enemy ? 0.68 : 0.83, enemy ? -2.35 : -2.5)
  // refuel probe / pitot
  r.add(cyl(0.025, 0.04, 1.15, 6), mats.steelDark, 0, enemy ? -0.08 : 0.0, enemy ? -6.75 : -6.05, Math.PI / 2)
  // landing gear
  for (const s of [-1, 1]) {
    r.add(cyl(0.06, 0.06, 0.85, 6), mats.steelDark, s * 1.15, -0.68, -0.35)
    r.add(cyl(0.27, 0.27, 0.2, 12), mats.rubber, s * 1.15, -1.18, -0.35, 0, 0, Math.PI / 2)
  }
  r.add(cyl(0.05, 0.05, 0.7, 6), mats.steelDark, 0, enemy ? -0.75 : -0.85, enemy ? -2.3 : -2.65)
  r.add(cyl(0.22, 0.22, 0.16, 10), mats.rubber, 0, enemy ? -1.16 : -1.24, enemy ? -2.3 : -2.65, 0, 0, Math.PI / 2)
  r.build(body)
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, enemy ? -0.45 : -0.5, enemy ? -5.6 : -5.8); body.add(muzzle)
  const muzzles = [muzzle]
  // pylon muzzles for rocket flashes
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) {
    const m = new THREE.Object3D(); m.position.set(s * (enemy ? 2.15 + k * 1.35 : 2.25 + k * 1.75), -0.62, 0.2); body.add(m); muzzles.push(m)
  }
  root.userData = { kind: 'plane', body, exhausts, muzzle, muzzles, mats }
  return root
}

export function buildVehicleModel(kind, faction = 'ally', variant) {
  if (kind === 'tank') return buildTank(faction, variant)
  if (kind === 'spaa') return buildSPAA(faction, variant)
  if (kind === 'heli') return buildHelicopter(faction, variant)
  return buildPlane(faction, variant)
}

// Visual rotor / flame animation
export function animateAirModel(model, kind, dt, boost = 0.6) {
  const u = model.userData
  if (kind === 'heli') {
    if (u.rotor) u.rotor.rotation.y += dt * 34
    if (u.tailRotor) u.tailRotor.rotation.x += dt * 48
  } else if (kind === 'plane') {
    for (const f of u.exhausts || []) {
      const k = 0.55 + boost * 0.9 + Math.random() * 0.2
      f.scale.set(0.8 + boost * 0.3, k, 0.8 + boost * 0.3)
      f.material.opacity = 0.45 + boost * 0.4
    }
  }
}

export { box as _box, rbox as _rbox, cyl as _cyl, sph as _sph, Rig as _Rig, std as _std, flat as _flat, makeMats as _makeMats }
