import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { facadeTexture, shingleTexture, roofMembraneTexture, concreteTexture, shopSignTexture, labelTexture, starTexture, busStopTexture } from './textures.js'

/* ----------------------------- helpers ----------------------------- */

export function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...opts })
}

function box(w, h, d, material, x = 0, y = 0, z = 0, parent = null) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  m.position.set(x, y, z)
  if (parent) parent.add(m)
  return m
}

function cyl(rTop, rBot, h, material, x = 0, y = 0, z = 0, seg = 16, parent = null) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), material)
  m.position.set(x, y, z)
  if (parent) parent.add(m)
  return m
}

function facadeMat(spec, extra = {}) {
  return new THREE.MeshStandardMaterial({
    map: facadeTexture(spec), roughness: 0.88, metalness: 0, ...extra,
  })
}

function facadeBox(w, h, d, frontSpec, opts = {}) {
  const { backSpec, sideSpec, roofMat, sideBays } = opts
  const side = sideSpec || { ...frontSpec, front: false, bays: sideBays || Math.max(2, Math.round(frontSpec.bays * (d / w))), seed: (frontSpec.seed || 1) + 7 }
  const back = backSpec || { ...frontSpec, front: false, seed: (frontSpec.seed || 1) + 13 }
  const mats = [
    facadeMat(side), facadeMat(side),
    roofMat || std('#888f94'), roofMat || std('#888f94'),
    facadeMat(frontSpec), facadeMat(back),
  ]
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats)
}

function roofMat(color) {
  return new THREE.MeshStandardMaterial({ map: shingleTexture(color), roughness: 0.92 })
}

function hipRoofGeometry(w, d, h, topW = 0.3, topD = 0.3) {
  const b = [w / 2, 0, d / 2], tb = [topW / 2, h, topD / 2]
  const v = []
  const uv = []
  const quad = (a, b2, c, dd, uw, ud) => {
    v.push(...a, ...b2, ...c, ...a, ...c, ...dd)
    uv.push(0, 0, uw, 0, uw, ud, 0, 0, uw, ud, 0, ud)
  }
  // four slopes (counter-clockwise viewed from outside)
  const nw0 = [-b[0], 0, -b[2]], ne0 = [b[0], 0, -b[2]], se0 = [b[0], 0, b[2]], sw0 = [-b[0], 0, b[2]]
  const nw1 = [-tb[0], h, -tb[2]], ne1 = [tb[0], h, -tb[2]], se1 = [tb[0], h, tb[2]], sw1 = [-tb[0], h, tb[2]]
  quad(sw0, se0, se1, sw1, w / 2, d / 2) // front (+z)
  quad(ne0, nw0, nw1, ne1, w / 2, d / 2) // back (-z)
  quad(se0, ne0, ne1, se1, d / 2, h) // right (+x)
  quad(nw0, sw0, sw1, nw1, d / 2, h) // left (-x)
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  return g
}

function gableTriangle(w, rise, material) {
  const shape = new THREE.Shape()
  shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, rise); shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false })
  const m = new THREE.Mesh(geo, material)
  return m
}

function addParkingPad(group, { x = 0, z = 0, width = 4, depth = 4, slots = [] }) {
  const padMat = std('#50565d', { roughness: 0.96, map: null })
  const pad = box(width, 0.05, depth, padMat, x, 0.025, z, group)
  pad.material = new THREE.MeshStandardMaterial({ color: 0x555b62, roughness: 0.96, map: concreteTexture(), transparent: true, opacity: 0.92 })
  const lineMat = std('#f0ede2', { roughness: 0.8 })
  const minX = Math.min(...slots.map(s => s.x)), maxX = Math.max(...slots.map(s => s.x))
  const step = slots.length > 1 ? (maxX - minX) / (slots.length - 1) : 2
  const minZ = Math.min(...slots.map(s => s.z)), maxZ = Math.max(...slots.map(s => s.z))
  const zFront = maxZ + 1.1, zBack = minZ - 1.75
  for (const s of slots) {
    const g = s.x - step / 2
    box(0.07, 0.02, Math.min(depth - 0.3, zFront - zBack), lineMat, g + x, 0.06, (zFront + zBack) / 2 + 0, group)
  }
  // outer lines
  const last = maxX + step / 2
  box(0.07, 0.02, Math.min(depth - 0.3, zFront - zBack), lineMat, last + x, 0.06, (zFront + zBack) / 2, group)
  box(Math.min(width - 0.3, last - (minX - step / 2)), 0.07, 0.04, lineMat, x, 0.06, 0, group).visible = false
  group.userData.slots = slots.map(s => ({ x: s.x, z: s.z, yaw: s.yaw || 0 }))
}

function finalize(group, meta = {}) {
  group.traverse(o => {
    if (o.isMesh) {
      o.castShadow = meta.noShadow ? false : true
      o.receiveShadow = true
      if (Array.isArray(o.material)) o.material.forEach(m => { if (m && m.transparent && m.opacity < 0.6) m.depthWrite = false })
    }
  })
  group.userData = { ...group.userData, ...meta }
  return group
}

/* ----------------------------- small homes ----------------------------- */

function buildCottage(seed = 1) {
  const g = new THREE.Group()
  const cx = -0.9, cz = -0.65, W = 2.8, D = 3.0, H = 1.9
  const baseMat = std('#8d8b84', { roughness: 0.95 })
  box(W + 0.26, 0.26, D + 0.26, baseMat, cx, 0.13, cz, g)
  const roofM = roofMat(['#8d3f2d', '#5b4a3c', '#3f5a48', '#7b3b2c'][seed % 4])
  const wallSpec = { style: 'wood', base: '#b98252', seed, floors: 1, bays: 3, front: true, W: 320, H: 220 }
  const body = facadeBox(W, H, D, wallSpec, { roofMat: roofM, sideBays: 3, backSpec: { ...wallSpec, front: false, W: 256, seed: seed + 5 } })
  body.position.set(cx, 0.26 + H / 2, cz)
  g.add(body)
  // attic gable + roof
  const rise = 1.12, baseY = 0.26 + H
  const gableMat = std('#a26d41', { roughness: 0.9 })
  const gt = gableTriangle(W, rise, gableMat)
  gt.position.set(cx, baseY, cz + D / 2 - 0.06)
  g.add(gt)
  const gt2 = gableTriangle(W, rise, gableMat)
  gt2.position.set(cx, baseY, cz - D / 2 - 0.06)
  g.add(gt2)
  const angle = Math.atan2(rise, W / 2)
  const slopeLen = Math.hypot(W / 2, rise) + 0.28
  for (const s of [-1, 1]) {
    const slope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.11, D + 0.5), roofM)
    slope.position.set(cx + s * (W / 4 + 0.065), baseY + rise / 2 - 0.01, cz)
    slope.rotation.z = -s * angle
    g.add(slope)
  }
  box(0.18, 0.12, D + 0.56, std('#5e2b21'), cx, baseY + rise + 0.03, cz, g)
  // chimney
  const brick = std('#9a533f', { roughness: 0.95 })
  box(0.42, 1.25, 0.42, brick, cx + 0.72, baseY + rise * 0.55 + 0.42, cz - 0.8, g)
  box(0.52, 0.12, 0.52, std('#5b5550'), cx + 0.72, baseY + rise * 0.55 + 1.08, cz - 0.8, g)
  // porch
  const wood = std('#7e5638')
  box(1.2, 0.14, 0.6, wood, cx, 0.1, 1.2, g)
  box(1.0, 0.12, 0.35, wood, cx, 0.22, 1.08, g)
  for (const px of [-0.55, 0.55]) {
    box(0.09, 1.25, 0.09, wood, cx + px, 0.85, 1.4, g)
  }
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.08, 0.85), roofM)
  porchRoof.position.set(cx, 2.28, 1.12); porchRoof.rotation.x = 0.24; g.add(porchRoof)
  // window boxes + shutters for cosy detail
  const shutter = std('#4b6b58')
  for (const sx of [-0.98, -0.55, 0.55, 0.98]) {
    // simple shutters on ground floor windows
    if (Math.abs(sx) > 0.9) box(0.1, 0.62, 0.05, shutter, cx + sx, 1.42, cz + D / 2 + 0.02, g)
  }
  addParkingPad(g, { x: 1.72, z: 0.05, width: 1.42, depth: 4.9, slots: [{ x: 1.72, z: 0.72, yaw: 0 }] })
  return finalize(g, { slots: g.userData.slots, height: 4.2 })
}

function buildHouse2(seed = 2) {
  const g = new THREE.Group()
  const cx = -0.9, cz = -0.55, W = 2.8, D = 3.1, H = 5.25
  box(W + 0.28, 0.3, D + 0.28, std('#8c8780', { roughness: 0.95 }), cx, 0.15, cz, g)
  const facade = {
    style: 'brick', base: ['#b05a43', '#b86248', '#a45540'][seed % 3], seed, floors: 2, bays: 3, front: true, W: 384, H: 512,
  }
  const body = facadeBox(W, H, D, facade, { roofMat: roofMat('#5f4a40'), sideBays: 3 })
  body.position.set(cx, 0.3 + H / 2, cz)
  g.add(body)
  // cornice + hip roof
  box(W + 0.28, 0.16, D + 0.28, std('#eee5d3'), cx, 0.3 + H + 0.02, cz, g)
  const roof = new THREE.Mesh(hipRoofGeometry(W + 0.55, D + 0.55, 1.15, 0.5, 0.5), roofMat('#77483a'))
  roof.position.set(cx, 0.3 + H + 0.1, cz)
  g.add(roof)
  box(0.38, 1.1, 0.38, std('#8e503d'), cx + 0.55, 0.3 + H + 0.85, cz - 1.0, g)
  // balcony above entrance
  const slab = std('#e9e1d1')
  box(1.25, 0.09, 0.55, slab, cx, 3.32, cz + D / 2 + 0.27, g)
  const rail = std('#4b4f55', { metalness: 0.3, roughness: 0.5 })
  for (let i = 0; i <= 8; i++) box(0.035, 0.72, 0.035, rail, cx - 0.58 + i * 0.145, 3.72, cz + D / 2 + 0.53, g)
  box(1.25, 0.05, 0.05, rail, cx, 4.08, cz + D / 2 + 0.53, g)
  for (const sx of [-0.6, 0.6]) box(0.04, 0.72, 0.5, rail, cx + sx, 3.72, cz + D / 2 + 0.27, g)
  // door canopy
  box(1.05, 0.08, 0.55, std('#5b3a2c'), cx, 2.62, cz + D / 2 + 0.26, g)
  box(1.3, 0.12, 0.5, std('#bdb6a8'), cx, 0.31, cz + D / 2 + 0.45, g)
  // corner pilasters
  for (const sx of [-1, 1]) {
    box(0.13, H, 0.08, std('#eadfcd'), cx + sx * (W / 2 - 0.03), 0.3 + H / 2, cz + D / 2 + 0.01, g)
  }
  addParkingPad(g, { x: 1.72, z: 0.05, width: 1.42, depth: 4.9, slots: [{ x: 1.72, z: 0.72, yaw: 0 }] })
  return finalize(g, { slots: g.userData.slots, height: 7.0 })
}

function buildHouse3(seed = 3) {
  const g = new THREE.Group()
  const cx = -0.9, cz = -0.55, W = 2.8, D = 3.1, H = 8.15
  const base = std('#87837c', { roughness: 0.95 })
  box(W + 0.28, 0.26, D + 0.28, base, cx, 0.13, cz, g)
  const facade = {
    style: 'brick', base: ['#b9624a', '#c47156', '#ad5a44'][seed % 3], seed, floors: 3, bays: 3, front: true, W: 384, H: 640,
  }
  const roofM = new THREE.MeshStandardMaterial({ map: roofMembraneTexture(), roughness: 0.95 })
  const body = facadeBox(W, H, D, facade, { roofMat: roofM, sideBays: 3 })
  body.position.set(cx, 0.26 + H / 2, cz)
  g.add(body)
  // light stone bands between floors
  for (let f = 1; f <= 3; f++) {
    box(W + 0.08, 0.14, D + 0.08, std('#ede2d0'), cx, 0.26 + (f * H) / 3 - 0.08, cz, g)
  }
  // roof slab and parapet
  box(W + 0.34, 0.22, D + 0.34, std('#e4d9c6'), cx, 0.26 + H + 0.06, cz, g)
  box(W + 0.2, 0.05, D + 0.2, roofM, cx, 0.26 + H + 0.19, cz, g)
  const par = std('#c9bca8')
  box(W + 0.2, 0.42, 0.14, par, cx, 0.26 + H + 0.36, cz + D / 2 + 0.03, g)
  box(W + 0.2, 0.42, 0.14, par, cx, 0.26 + H + 0.36, cz - D / 2 - 0.03, g)
  box(0.14, 0.42, D + 0.2, par, cx + W / 2 + 0.03, 0.26 + H + 0.36, cz, g)
  box(0.14, 0.42, D + 0.2, par, cx - W / 2 - 0.03, 0.26 + H + 0.36, cz, g)
  box(1.1, 0.85, 0.8, std('#a8a7a2'), cx + 0.6, 0.26 + H + 0.62, cz - 0.7, g)
  cyl(0.03, 0.03, 1.8, std('#555b60', { metalness: 0.4 }), cx - 0.6, 0.26 + H + 1.2, cz - 0.8, 6, g)
  // front balconies with iron railings
  const rail = std('#3f444a', { metalness: 0.35, roughness: 0.5 })
  const slab = std('#e8dfce')
  for (const floor of [1, 2]) {
    const y = 0.26 + (floor * H) / 3 + 0.62
    box(1.25, 0.09, 0.55, slab, cx, y, cz + D / 2 + 0.27, g)
    for (let i = 0; i <= 8; i++) box(0.035, 0.72, 0.035, rail, cx - 0.58 + i * 0.145, y + 0.4, cz + D / 2 + 0.53, g)
    box(1.25, 0.05, 0.05, rail, cx, y + 0.76, cz + D / 2 + 0.53, g)
    for (const sx of [-0.6, 0.6]) box(0.04, 0.72, 0.5, rail, cx + sx, y + 0.4, cz + D / 2 + 0.27, g)
  }
  // entrance
  box(1.08, 0.09, 0.6, std('#55372a'), cx, 2.72, cz + D / 2 + 0.3, g)
  box(1.35, 0.13, 0.55, std('#b8b1a5'), cx, 0.27, cz + D / 2 + 0.45, g)
  addParkingPad(g, { x: 1.72, z: 0.05, width: 1.42, depth: 4.9, slots: [{ x: 1.72, z: 0.72, yaw: 0 }] })
  return finalize(g, { slots: g.userData.slots, height: 10.4 })
}

/* ----------------------------- Khrushchevka ----------------------------- */

function buildKhrushchevka(seed = 4) {
  const g = new THREE.Group()
  const W = 8.4, D = 4.8, floors = 5, fh = 2.8, H = floors * fh, baseY = 0.28
  const cz = -2.1
  box(W + 0.5, 0.3, D + 0.5, std('#7e807e', { roughness: 0.95 }), 0, 0.15, cz, g)
  const frontSpec = { style: 'panel', base: '#b7c0c6', seed, floors, bays: 8, W: 768, H: 448, front: true }
  const sideSpec = { style: 'panel', base: '#aeb8be', seed: seed + 3, floors, bays: 4, W: 384, H: 448, front: false }
  const backSpec = { ...frontSpec, seed: seed + 1, front: false }
  const roofM = new THREE.MeshStandardMaterial({ map: roofMembraneTexture(), roughness: 0.95 })
  const body = facadeBox(W, H, D, frontSpec, { sideSpec, backSpec, roofMat: roofM })
  body.position.set(0, baseY + H / 2, cz)
  g.add(body)
  const frontZ = cz + D / 2
  const mX = W * 0.035, bayW = (W - mX * 2) / 8
  // balconies (protruding panel boxes)
  const balcColors = ['#7e9aa0', '#9a8b77', '#707d88', '#8b9b7c']
  const slabMat = std('#d9d9d4')
  for (let j = 0; j < floors - 1; j++) {
    const floorBottom = baseY + (floors - j - 1) * fh
    for (const bay of [1, 5]) {
      const bx = -W / 2 + mX + (bay + 0.5) * bayW
      const slab = box(0.98, 0.1, 0.74, slabMat, bx, floorBottom + 0.06, frontZ + 0.36, g)
      const panelMat = std(balcColors[(j + bay + seed) % balcColors.length], { roughness: 0.82 })
      box(0.98, 0.84, 0.07, panelMat, bx, floorBottom + 0.52, frontZ + 0.72, g)
      box(0.07, 0.84, 0.7, panelMat, bx - 0.46, floorBottom + 0.52, frontZ + 0.36, g)
      box(0.07, 0.84, 0.7, panelMat, bx + 0.46, floorBottom + 0.52, frontZ + 0.36, g)
      // glazing above panel on some
      if ((j + bay) % 2 === 0) box(0.84, 0.38, 0.04, std('#86aecd', { roughness: 0.25, metalness: 0.15 }), bx, floorBottom + 1.08, frontZ + 0.73, g)
    }
  }
  // entrance canopies + steps
  const pxW = W / 8
  for (const i of [0, 4]) {
    const ex = -W / 2 + (i + 0.68) * pxW
    box(0.95, 0.11, 0.78, slabMat, ex, 2.92, frontZ + 0.38, g)
    box(1.1, 0.12, 0.55, std('#a9aaa6'), ex, 0.26, frontZ + 0.42, g)
    box(0.07, 2.6, 0.07, std('#6e767c'), ex - 0.38, 1.58, frontZ + 0.76, g)
    box(0.07, 2.6, 0.07, std('#6e767c'), ex + 0.38, 1.58, frontZ + 0.76, g)
  }
  // roof slab, parapet, elevator machine room
  box(W + 0.3, 0.22, D + 0.3, std('#d9dcdc'), 0, baseY + H + 0.05, cz, g)
  box(W - 0.2, 0.05, D - 0.2, roofM, 0, baseY + H + 0.18, cz, g)
  const par = std('#aab3b8')
  box(W + 0.16, 0.36, 0.14, par, 0, baseY + H + 0.3, cz + D / 2 - 0.02, g)
  box(W + 0.16, 0.36, 0.14, par, 0, baseY + H + 0.3, cz - D / 2 + 0.02, g)
  box(0.14, 0.36, D + 0.16, par, W / 2 - 0.02, baseY + H + 0.3, cz, g)
  box(0.14, 0.36, D + 0.16, par, -W / 2 + 0.02, baseY + H + 0.3, cz, g)
  box(2.1, 1.6, 1.7, std('#a8b0b4'), 1.7, baseY + H + 0.95, cz - 0.5, g)
  box(2.2, 0.1, 1.8, std('#8b9296'), 1.7, baseY + H + 1.78, cz - 0.5, g)
  cyl(0.03, 0.03, 2.6, std('#555b60', { metalness: 0.4 }), -2.6, baseY + H + 1.45, cz - 0.8, 6, g)
  box(0.6, 0.45, 0.5, std('#8c9398'), -1.6, baseY + H + 0.44, cz - 1.0, g)
  addParkingPad(g, {
    x: 0, z: 2.55, width: 8.9, depth: 4.5,
    slots: [{ x: -3.15, z: 2.45, yaw: 0 }, { x: -1.05, z: 2.45, yaw: 0 }, { x: 1.05, z: 2.45, yaw: 0 }, { x: 3.15, z: 2.45, yaw: 0 }],
  })
  return finalize(g, { slots: g.userData.slots, height: baseY + H + 2.0 })
}

/* ----------------------------- Stalinka ----------------------------- */

function buildStalinka(seed = 5) {
  const g = new THREE.Group()
  const W = 8.2, D = 4.6, floors = 7, fh = 3.0, H = floors * fh, baseY = 0.32, cz = -2.0
  box(W + 0.7, 0.36, D + 0.7, std('#807a70', { roughness: 0.95 }), 0, 0.18, cz, g)
  // plinth
  box(W + 0.25, 0.7, D + 0.25, std('#8a7058', { roughness: 0.9 }), 0, baseY + 0.35, cz, g)
  const frontSpec = { style: 'stalinka', base: '#d8b574', seed, floors, bays: 7, W: 768, H: 896, front: true, featureBays: [1, 5] }
  const sideSpec = { style: 'stalinka', base: '#d2ae6d', seed: seed + 4, floors, bays: 4, W: 448, H: 896, front: false }
  const backSpec = { style: 'stalinka', base: '#d5b170', seed: seed + 2, floors, bays: 7, W: 768, H: 896, front: false }
  const roofM = std('#8a6a45', { roughness: 0.9 })
  const body = facadeBox(W, H, D, frontSpec, { sideSpec, backSpec, roofMat: roofM })
  body.position.set(0, baseY + 0.7 + H / 2, cz)
  g.add(body)
  const frontZ = cz + D / 2
  const wallH = baseY + 0.7 + H
  // cornice block
  box(W + 0.55, 0.36, D + 0.55, std('#f1e4c8'), 0, wallH + 0.12, cz, g)
  box(W + 0.3, 0.2, D + 0.3, std('#d9c4a0'), 0, wallH + 0.4, cz, g)
  // roof slab
  box(W, 0.2, D, std('#8b8882'), 0, wallH + 0.46, cz, g)
  // front portico with columns
  const mX = W * 0.075, bayW = (W - mX * 2) / 7
  const entranceX = -W / 2 + mX + 2.5 * bayW
  const stoneLight = std('#f3e9d2', { roughness: 0.8 })
  box(3.3, 0.3, 1.45, stoneLight, entranceX, 4.6, frontZ + 0.62, g)
  box(3.5, 0.16, 1.6, std('#e4d5b7'), entranceX, 4.84, frontZ + 0.62, g)
  for (const dx of [-1.25, -0.42, 0.42, 1.25]) {
    cyl(0.14, 0.17, 3.9, stoneLight, entranceX + dx, 0.45 + 1.95, frontZ + 1.08, 12, g)
    box(0.42, 0.22, 0.42, std('#e7d9bc'), entranceX + dx, 0.45, frontZ + 1.08, g)
    box(0.44, 0.16, 0.44, std('#f6eedc'), entranceX + dx, 4.38, frontZ + 1.08, g)
  }
  // grand steps
  box(3.4, 0.22, 1.0, std('#c9c1b2'), entranceX, 0.16, frontZ + 0.78, g)
  box(3.0, 0.22, 0.6, std('#d6cebf'), entranceX, 0.36, frontZ + 0.86, g)
  // planters
  const shrub = std('#4f7a4e')
  for (const dx of [-1.85, 1.85]) {
    cyl(0.3, 0.24, 0.5, std('#b9ad99'), entranceX + dx, 0.3, frontZ + 1.05, 10, g)
    const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), shrub)
    s.position.set(entranceX + dx, 0.82, frontZ + 1.05); g.add(s)
  }
  // roof attic blocks
  const atticFront = { style: 'stalinka', base: '#d8b574', seed: seed + 6, floors: 1, bays: 5, W: 384, H: 150, front: true }
  const attic = facadeBox(4.4, 2.0, 3.0, atticFront, { roofMat: roofM, sideBays: 3 })
  attic.position.set(0, wallH + 0.56 + 1.0, cz - 0.1)
  g.add(attic)
  box(4.7, 0.28, 3.3, stoneLight, 0, wallH + 0.56 + 2.08, cz - 0.1, g)
  // side attic wings
  for (const sx of [-2.9, 2.9]) {
    box(1.2, 1.0, 2.2, std('#d6b172'), 0 + sx, wallH + 0.56 + 0.5, cz - 0.4, g)
    box(1.4, 0.2, 2.4, stoneLight, sx, wallH + 0.56 + 1.05, cz - 0.4, g)
  }
  // spire tower
  const towerY = wallH + 0.56 + 2.2
  box(1.3, 1.5, 1.3, std('#d9b676'), 0, towerY + 0.75, cz - 0.1, g)
  box(1.55, 0.25, 1.55, stoneLight, 0, towerY + 1.52, cz - 0.1, g)
  cyl(0.52, 0.68, 1.5, std('#d9b676'), 0, towerY + 2.35, cz - 0.1, 8, g)
  cyl(0.66, 0.54, 0.22, stoneLight, 0, towerY + 3.12, cz - 0.1, 8, g)
  const spireMat = std('#3e7d77', { metalness: 0.45, roughness: 0.4 })
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.58, 3.4, 8), spireMat)
  spire.position.set(0, towerY + 4.9, cz - 0.1); g.add(spire)
  const starMat = new THREE.MeshBasicMaterial({ map: starTexture(), transparent: true, side: THREE.DoubleSide })
  const starM = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), starMat)
  starM.position.set(0, towerY + 6.85, cz - 0.1); g.add(starM)
  // red banner on tower front
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), std('#b52424', { side: THREE.DoubleSide }))
  banner.position.set(0, towerY + 0.85, cz - 0.1 + 0.67); g.add(banner)
  addParkingPad(g, {
    x: 0, z: 2.95, width: 8.7, depth: 4.1,
    slots: [{ x: -3.25, z: 2.95, yaw: 0 }, { x: -1.95, z: 2.95, yaw: 0 }, { x: -0.65, z: 2.95, yaw: 0 }, { x: 0.65, z: 2.95, yaw: 0 }, { x: 1.95, z: 2.95, yaw: 0 }, { x: 3.25, z: 2.95, yaw: 0 }],
  })
  return finalize(g, { slots: g.userData.slots, height: towerY + 7.4 })
}

/* ----------------------------- Megapolis ----------------------------- */

function buildMegapolis(seed = 6) {
  const g = new THREE.Group()
  const steel = std('#c8d0d6', { metalness: 0.55, roughness: 0.32 })
  const dark = std('#2c3b48', { metalness: 0.4, roughness: 0.45 })
  const towerZ = -2.9
  // plaza pad
  box(14.6, 0.09, 14.6, std('#c1c3c1', { roughness: 0.9 }), 0, 0.045, 0, g)
  // podium
  const podiumSpec = { style: 'glass', seed, floors: 2, bays: 6, W: 640, H: 256, front: true }
  const podiumSide = { style: 'glass', seed: seed + 2, floors: 2, bays: 4, W: 448, H: 256, front: false }
  const podium = facadeBox(8.6, 3.4, 6.4, podiumSpec, { sideSpec: podiumSide, backSpec: { ...podiumSpec, seed: seed + 1, front: false }, sideBays: 4 })
  podium.position.set(0, 0.12 + 1.7, towerZ)
  g.add(podium)
  const podTop = 0.12 + 3.4
  box(9.0, 0.22, 6.8, std('#dfe5e9'), 0, podTop + 0.11, towerZ, g)
  // entrance canopy
  box(4.6, 0.18, 1.8, steel, 0, 3.1, towerZ + 3.2 + 0.55, g)
  for (const dx of [-2.05, 2.05]) cyl(0.09, 0.09, 3.0, steel, dx, 1.62, towerZ + 3.2 + 1.25, 10, g)
  // tower tiers
  const TW = 6.4, TH = 43.8
  const towerSpec = { style: 'glass', seed: seed + 3, floors: 16, bays: 4, W: 384, H: 1024, front: true }
  const towerSide = { style: 'glass', seed: seed + 5, floors: 16, bays: 4, W: 384, H: 1024, front: false }
  const tower = facadeBox(TW, TH, TW, towerSpec, { sideSpec: towerSide, backSpec: { ...towerSpec, seed: seed + 4, front: false } })
  tower.position.set(0, podTop + 0.22 + TH / 2, towerZ)
  g.add(tower)
  const t0 = podTop + 0.22
  // corner fins
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    box(0.22, TH + 0.4, 0.22, steel, sx * (TW / 2 - 0.02), t0 + TH / 2, towerZ + sz * (TW / 2 - 0.02), g)
  }
  // mechanical floor bands
  for (const frac of [0.33, 0.66, 1.0]) {
    box(TW + 0.22, 0.34, TW + 0.22, dark, 0, t0 + TH * frac - 0.1, towerZ, g)
  }
  // upper setback tier
  const UH = 9.2
  const upperSpec = { style: 'glass', seed: seed + 7, floors: 4, bays: 3, W: 288, H: 256, front: true }
  const upper = facadeBox(4.6, UH, 4.6, upperSpec, { roofMat: dark })
  upper.position.set(0, t0 + TH + 0.14 + UH / 2, towerZ)
  g.add(upper)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    box(0.16, UH + 0.2, 0.16, steel, sx * 2.27, t0 + TH + 0.14 + UH / 2, towerZ + sz * 2.27, g)
  }
  // crown
  const crownY = t0 + TH + 0.14 + UH
  box(5.0, 0.26, 5.0, steel, 0, crownY + 0.13, towerZ, g)
  box(3.3, 1.6, 3.3, std('#9fb2c2', { metalness: 0.5, roughness: 0.3 }), 0, crownY + 1.06, towerZ, g)
  for (let i = 0; i < 4; i++) {
    const fin = box(0.12, 2.4, 3.5, steel, 0, crownY + 1.85, towerZ, g)
    fin.rotation.y = (i * Math.PI) / 4 + Math.PI / 4
  }
  cyl(0.09, 0.16, 8.5, steel, 0, crownY + 5.5, towerZ, 8, g)
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff4a3a }))
  beacon.position.set(0, crownY + 9.85, towerZ); g.add(beacon)
  // planters with small trees at plaza corners
  for (const sx of [-1, 1]) {
    box(1.6, 0.32, 1.6, std('#8d9093'), sx * 5.9, 0.24, 5.6, g)
    cyl(0.07, 0.09, 1.2, std('#6b4a33'), sx * 5.9, 1.0, 5.6, 6, g)
    const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 1), std('#4f8451'))
    leaf.position.set(sx * 5.9, 2.05, 5.6); leaf.scale.y = 1.15; g.add(leaf)
  }
  // flag poles
  for (const sx of [-1, 1]) {
    cyl(0.035, 0.045, 3.6, steel, sx * 3.6, 1.9, 1.05, 6, g)
    box(0.75, 0.42, 0.03, std(sx < 0 ? '#3d7ec2' : '#d24c41'), sx * 3.6 + 0.4, 3.3, 1.05, g)
  }
  const slots = []
  for (let i = 0; i < 10; i++) slots.push({ x: -6.75 + i * 1.5, z: 4.5, yaw: 0 })
  addParkingPad(g, { x: 0, z: 4.2, width: 14.2, depth: 5.7, slots })
  return finalize(g, { slots: g.userData.slots, height: crownY + 10 })
}

/* ----------------------------- Shop ----------------------------- */

function buildShop(seed = 7) {
  const g = new THREE.Group()
  const W = 4.5, D = 2.2, H = 2.8, cz = -1.35
  box(W + 0.2, 0.2, D + 0.2, std('#88837b'), 0, 0.1, cz, g)
  const frontSpec = { style: 'shop', base: '#efe5d2', seed, floors: 1, bays: 1, W: 448, H: 256, front: true }
  const sideSpec = { style: 'shop', base: '#e9dfcc', seed: seed + 1, floors: 1, bays: 2, W: 256, H: 256, front: false }
  const roofM = new THREE.MeshStandardMaterial({ map: roofMembraneTexture(), roughness: 0.95 })
  const body = facadeBox(W, H, D, frontSpec, { sideSpec, backSpec: { ...sideSpec, seed: seed + 2 }, roofMat: roofM })
  body.position.set(0, 0.2 + H / 2, cz)
  g.add(body)
  const frontZ = cz + D / 2
  // roof slab
  box(W + 0.26, 0.16, D + 0.26, std('#d7d1c6'), 0, 0.2 + H + 0.06, cz, g)
  box(W + 0.05, 0.05, D + 0.05, roofM, 0, 0.2 + H + 0.16, cz, g)
  // AC units and vent
  box(0.85, 0.42, 0.6, std('#b9bdc0', { metalness: 0.35, roughness: 0.5 }), 1.2, 0.2 + H + 0.38, cz - 0.2, g)
  cyl(0.26, 0.26, 0.08, std('#5b6268'), 1.2, 0.2 + H + 0.62, cz - 0.2, 14, g).rotation.x = Math.PI / 2
  box(0.6, 0.35, 0.6, std('#9ea3a7'), -1.2, 0.2 + H + 0.34, cz - 0.3, g)
  // sign board
  const signMat = new THREE.MeshStandardMaterial({ map: shopSignTexture(), roughness: 0.6, emissive: 0x330b06, emissiveIntensity: 0.25 })
  box(3.5, 0.72, 0.14, std('#7c2a20'), 0, 2.62, frontZ + 0.02, g)
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 0.66), signMat)
  sign.position.set(0, 2.62, frontZ + 0.095); g.add(sign)
  // striped awning
  const n = 9, aw = W / n
  for (let i = 0; i < n; i++) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(aw - 0.01, 0.055, 1.0), std(i % 2 === 0 ? '#c84032' : '#f4efe4', { roughness: 0.8 }))
    strip.position.set(-W / 2 + aw * (i + 0.5), 2.06, frontZ + 0.44)
    strip.rotation.x = 0.28
    g.add(strip)
  }
  box(9, 0.07, 0.07, std('#777d82'), 0, 2.0, frontZ + 0.92, g)
  // shopping cart return / bench
  box(1.0, 0.1, 0.35, std('#8d6c4a'), 1.8, 0.48, frontZ + 0.42, g)
  box(0.08, 0.42, 0.3, std('#6e757a'), 1.38, 0.25, frontZ + 0.42, g)
  box(0.08, 0.42, 0.3, std('#6e757a'), 2.22, 0.25, frontZ + 0.42, g)
  addParkingPad(g, { x: 0, z: 1.28, width: 4.75, depth: 2.35, slots: [{ x: -1.1, z: 1.26, yaw: 0 }, { x: 1.1, z: 1.26, yaw: 0 }] })
  return finalize(g, { slots: g.userData.slots, height: 3.6 })
}

/* ----------------------------- Factory ----------------------------- */

function addSmokePuff(group, x, y, z, phase, idx) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.5, roughness: 1, depthWrite: false })
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 1), mat)
  m.position.set(x, y, z)
  m.userData.smoke = { baseX: x, baseY: y, baseZ: z, phase, idx, mat }
  m.castShadow = false
  group.add(m)
  if (!group.userData.smokePuffs) group.userData.smokePuffs = []
  group.userData.smokePuffs.push(m)
}

function buildFactory(seed = 8) {
  const g = new THREE.Group()
  const hallW = 6.8, hallD = 4.4, hallH = 4.6, hx = -0.9, hz = -2.1
  // concrete/asphalt yard
  const yard = box(9.8, 0.07, 9.8, new THREE.MeshStandardMaterial({ color: 0x8c8f90, roughness: 0.95, map: concreteTexture() }), 0, 0.035, 0, g)
  yard.material.map = concreteTexture()
  // main hall
  box(hallW + 0.3, 0.32, hallD + 0.3, std('#6b6660'), hx, 0.16, hz, g)
  const frontSpec = { style: 'factory', seed, floors: 2, bays: 5, W: 640, H: 416, front: true }
  const sideSpec = { style: 'factory', seed: seed + 1, floors: 2, bays: 3, W: 384, H: 416, front: false }
  const roofM = std('#5a6268', { metalness: 0.35, roughness: 0.55 })
  const hall = facadeBox(hallW, hallH, hallD, frontSpec, { sideSpec, backSpec: { ...sideSpec, seed: seed + 2 }, roofMat: roofM })
  hall.position.set(hx, 0.32 + hallH / 2, hz)
  g.add(hall)
  const roofBase = 0.32 + hallH
  // sawtooth roof: 4 triangular teeth
  const toothW = hallW / 4
  const toothMat = std('#5d656b', { metalness: 0.4, roughness: 0.5 })
  const glassMat = std('#9cc9df', { roughness: 0.2, metalness: 0.2, emissive: 0x18303d, emissiveIntensity: 0.3 })
  for (let i = 0; i < 4; i++) {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0); shape.lineTo(toothW, 0); shape.lineTo(toothW, 0.85); shape.closePath()
    const geo = new THREE.ExtrudeGeometry(shape, { depth: hallD, bevelEnabled: false })
    const tooth = new THREE.Mesh(geo, toothMat)
    tooth.position.set(hx - hallW / 2 + i * toothW, roofBase, hz - hallD / 2)
    tooth.castShadow = true; tooth.receiveShadow = true
    g.add(tooth)
    // glazed slope (top-left slanted side)
    const glass = box(toothW * 1.15, 0.05, hallD - 0.3, glassMat, hx - hallW / 2 + i * toothW + toothW * 0.5, roofBase + 0.46, hz, g)
    glass.rotation.z = Math.atan2(0.85, toothW)
  }
  // brick chimneys
  const brickMat = new THREE.MeshStandardMaterial({ color: 0x98523f, roughness: 0.95, map: facadeTexture({ style: 'factory', seed: seed + 9, floors: 4, bays: 1, W: 64, H: 256, front: false, base: '#98523f' }) })
  const bandMat = std('#d8cfc0')
  for (const [cx2, h, cz2, ph] of [[1.55, 10.8, -3.8, 0], [2.85, 8.8, -3.6, 0.5]]) {
    cyl(0.34, 0.46, h, brickMat, cx2, h / 2 + 0.1, cz2, 14, g)
    for (const yb of [h * 0.45, h * 0.72, h - 0.55]) cyl(0.44 - 0.08 * (yb / h), 0.46 - 0.08 * (yb / h), 0.22, bandMat, cx2, yb, cz2, 14, g)
    cyl(0.42, 0.42, 0.35, std('#8a3d32'), cx2, h + 0.1, cz2, 14, g)
    for (let k = 0; k < 5; k++) addSmokePuff(g, cx2, h + 0.35, cz2, k / 5 + ph, k)
  }
  // storage tanks + pipes
  const tankMat = std('#c3c9cc', { metalness: 0.6, roughness: 0.35 })
  for (const [tx, tz, r, th] of [[3.85, -2.4, 0.62, 2.2], [3.85, -0.85, 0.52, 1.8], [3.85, 2.1, 0.5, 1.4]]) {
    cyl(r, r, th, tankMat, tx, th / 2 + 0.08, tz, 16, g)
    cyl(r + 0.05, r + 0.05, 0.12, std('#8a9196'), tx, th + 0.08, tz, 16, g)
    const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), tankMat)
    dome.position.set(tx, th + 0.08, tz); dome.scale.y = 0.45; g.add(dome)
  }
  cyl(0.1, 0.1, 3.2, std('#8f9599'), 3.2, 1.8, -1.65, 8, g).rotation.x = Math.PI / 2
  // loading dock canopy
  box(2.4, 0.12, 1.3, std('#b3b6b6', { metalness: 0.2, roughness: 0.6 }), -2.9, 3.1, hz + hallD / 2 + 0.62, g)
  for (const dx of [-1.05, 1.05]) cyl(0.06, 0.06, 2.9, std('#7d8388'), -2.9 + dx, 1.55, hz + hallD / 2 + 1.15, 8, g)
  // front small office building
  box(1.6, 2.3, 1.4, std('#cfc6b5'), 1.1, 0.24 + 1.15, 0.25, g)
  box(1.75, 0.12, 1.55, std('#6f7477'), 1.1, 2.6, 0.25, g)
  // parking
  addParkingPad(g, {
    x: -1.45, z: 3.05, width: 6.6, depth: 3.6,
    slots: [{ x: -3.4, z: 3.25, yaw: 0 }, { x: -1.7, z: 3.25, yaw: 0 }, { x: 0.0, z: 3.25, yaw: 0 }, { x: 1.7, z: 3.25, yaw: 0 }],
  })
  return finalize(g, { slots: g.userData.slots, height: 10.9, smokePuffs: g.userData.smokePuffs })
}

/* ----------------------------- Farm ----------------------------- */

function buildFarm(seed = 9) {
  const g = new THREE.Group()
  const soil = std('#b18e5e', { roughness: 1 })
  box(9.8, 0.05, 9.8, soil, 0, 0.03, 0, g)
  // grass patches/yard
  box(3.8, 0.07, 4.2, std('#7fa257', { roughness: 1 }), -2.4, 0.055, 2.7, g)
  box(4.6, 0.07, 2.6, std('#8a9a5d', { roughness: 1 }), 2.55, 0.055, 3.6, g)
  // barn
  const bx = -2.15, bz = -1.45, BW = 4.0, BD = 3.2, BH = 3.1
  box(BW + 0.3, 0.25, BD + 0.3, std('#7a7268'), bx, 0.16, bz, g)
  const frontSpec = { style: 'barn', seed, floors: 1, bays: 1, W: 384, H: 320, front: true }
  const sideSpec = { style: 'barn', seed: seed + 1, floors: 1, bays: 2, W: 384, H: 320, front: false }
  const roofM = std('#5c514a', { roughness: 0.9 })
  const b = facadeBox(BW, BH, BD, frontSpec, { sideSpec, backSpec: { ...sideSpec, seed: seed + 2 }, roofMat: roofM })
  b.position.set(bx, 0.25 + BH / 2, bz)
  g.add(b)
  // gable + roof
  const rise = 1.55, baseY = 0.25 + BH, bFrontZ = bz + BD / 2
  const gableMat = std('#8f2b27', { roughness: 0.9 })
  const tri = gableTriangle(BW, rise, gableMat); tri.position.set(bx, baseY - 0.05, bFrontZ - 0.08); g.add(tri)
  const tri2 = gableTriangle(BW, rise, gableMat); tri2.position.set(bx, baseY - 0.05, bz - BD / 2 - 0.04); g.add(tri2)
  const angle = Math.atan2(rise, BW / 2), slopeLen = Math.hypot(BW / 2, rise) + 0.32
  const roofMat = roofMatFn('#56504b')
  for (const s of [-1, 1]) {
    const slope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.12, BD + 0.55), roofMat)
    slope.position.set(bx + s * (BW / 4 + 0.08), baseY + rise / 2, bz)
    slope.rotation.z = -s * angle; slope.castShadow = true; slope.receiveShadow = true; g.add(slope)
  }
  box(0.18, 0.14, BD + 0.6, std('#3e3935'), bx, baseY + rise + 0.03, bz, g)
  // barn doors + white cross braces
  const white = std('#f1eadc')
  box(2.0, 2.25, 0.09, std('#87251f'), bx, 0.25 + 1.2, bFrontZ + 0.02, g)
  for (const s of [-1, 1]) {
    const brace = box(0.12, 2.55, 0.06, white, bx, 1.45, bFrontZ + 0.085, g); brace.rotation.z = s * 0.72
  }
  box(0.12, 2.3, 0.06, white, bx, 1.45, bFrontZ + 0.08, g)
  box(2.25, 0.12, 0.07, white, bx, 2.6, bFrontZ + 0.085, g)
  // hay loft window
  box(0.62, 0.62, 0.08, std('#3b2a22'), bx, baseY + 0.55, bFrontZ + 0.08, g)
  box(0.76, 0.09, 0.1, white, bx, baseY + 0.22, bFrontZ + 0.09, g)
  // silo
  const siloMat = std('#c7ccce', { metalness: 0.55, roughness: 0.4 })
  const sx = 1.05, sz = -2.9
  cyl(0.88, 0.88, 5.2, siloMat, sx, 2.7, sz, 20, g)
  for (let k = 0; k < 6; k++) cyl(0.9, 0.9, 0.07, std('#8f969a'), sx, 0.55 + k * 0.9, sz, 20, g)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), std('#7e8f9a', { metalness: 0.5, roughness: 0.4 }))
  dome.position.set(sx, 5.3, sz); g.add(dome)
  cyl(0.07, 0.07, 2.0, std('#7e8f9a'), sx + 0.55, 6.2, sz, 8, g).rotation.z = -0.65
  // crop field
  const fx = 2.7, fz = 0.95
  box(3.3, 0.1, 3.0, std('#6b4a30', { roughness: 1 }), fx, 0.08, fz, g)
  const cropMat = std('#d8b84c', { roughness: 0.9 })
  const cropMat2 = std('#6fa04a', { roughness: 0.9 })
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 4; c++) {
      const crop = box(0.48, 0.32 + ((r + c) % 2) * 0.08, 0.3, r < 2 ? cropMat2 : cropMat, fx - 1.2 + c * 0.8, 0.28, fz - 1.15 + r * 0.46, g)
      crop.geometry = new THREE.ConeGeometry(0.28, 1, 5)
    }
  }
  // hay bales
  const hay = std('#d9b458', { roughness: 0.95 })
  for (const [hx2, hz2, rot] of [[4.15, -2.2, 0], [3.2, -2.3, 0.3], [4.1, -1.15, 0.1]]) {
    const bale = cyl(0.42, 0.42, 0.9, hay, hx2, 0.52, hz2, 14, g)
    bale.rotation.z = Math.PI / 2; bale.rotation.y = rot
  }
  // fence around field/front
  const fenceMat = std('#9b7a55')
  const post = (px, pz) => box(0.1, 0.75, 0.1, fenceMat, px, 0.42, pz, g)
  const rail = (px, pz, len, horiz = true) => { const m = box(horiz ? len : 0.07, 0.08, horiz ? 0.07 : len, fenceMat, px, 0.6, pz, g); return m }
  for (let i = 0; i <= 6; i++) post(-4.6 + i * 1.53, 4.82)
  rail(0, 4.82, 9.2)
  rail(0, 4.45, 9.2, true).visible = false
  for (let i = 0; i <= 4; i++) { post(4.82, -4.6 + i * 2.3); post(-4.82, -4.6 + i * 2.3) }
  rail(4.82, -1.1, 6.8, false); rail(-4.82, -1.1, 6.8, false)
  // entrance gap in fence for driveway: hide posts? simple overlay path
  box(2.4, 0.09, 0.6, soil, -1.55, 0.085, 4.72, g)
  addParkingPad(g, {
    x: -1.35, z: 3.55, width: 3.3, depth: 2.5,
    slots: [{ x: -2.05, z: 3.62, yaw: 0 }, { x: -0.62, z: 3.62, yaw: 0 }],
  })
  return finalize(g, { slots: g.userData.slots, height: 7.0 })
}

function roofMatFn(hex) { return roofMat(hex) }

/* ----------------------------- roundabout island ----------------------------- */

export function buildRoundaboutIsland() {
  const g = new THREE.Group()
  const stone = std('#b7b3a8', { roughness: 0.9 })
  const lawn = std('#6f9e53', { roughness: 1 })
  // curb
  cyl(2.15, 2.15, 0.26, std('#d3d0c7'), 0, 0.13, 0, 36, g)
  cyl(1.95, 1.95, 0.3, lawn, 0, 0.17, 0, 36, g)
  // flower ring
  const colors = ['#e25d6b', '#f2c14e', '#e88a4a', '#d86aa5']
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2
    const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14, 0), std(colors[i % colors.length], { roughness: 0.8 }))
    fl.position.set(Math.cos(a) * 1.55, 0.38, Math.sin(a) * 1.55); g.add(fl)
  }
  // fountain basin
  cyl(0.95, 1.02, 0.42, stone, 0, 0.48, 0, 24, g)
  const waterMat = std('#5fb5da', { roughness: 0.15, metalness: 0.1, emissive: 0x11364a, emissiveIntensity: 0.25 })
  cyl(0.82, 0.82, 0.08, waterMat, 0, 0.7, 0, 24, g)
  // central pedestal + monument
  cyl(0.34, 0.46, 0.75, stone, 0, 1.0, 0, 12, g)
  cyl(0.42, 0.3, 0.22, stone, 0, 1.46, 0, 12, g)
  // golden star / sculpture
  const starMat = new THREE.MeshStandardMaterial({ map: starTexture(), emissive: 0x8a5a10, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.5, side: THREE.DoubleSide })
  const star = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), starMat)
  star.position.set(0, 2.35, 0); g.add(star)
  // fountain jets (animated later by game if desired)
  const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.07, 0.7, 6), new THREE.MeshBasicMaterial({ color: 0xc9efff, transparent: true, opacity: 0.65 }))
  jet.position.set(0, 1.05, 0.55); g.add(jet)
  const jet2 = jet.clone(); jet2.position.set(0.48, 1.0, -0.3); g.add(jet2)
  const jet3 = jet.clone(); jet3.position.set(-0.48, 1.0, -0.3); g.add(jet3)
  finalize(g, { height: 3.0 })
  return g
}

/* ----------------------------- public API ----------------------------- */

export function buildBuilding(type, { seed = 1 } = {}) {
  let g
  switch (type) {
    case 'cottage': g = buildCottage(seed); break
    case 'house2': g = buildHouse2(seed); break
    case 'house3': g = buildHouse3(seed); break
    case 'khrushchevka': g = buildKhrushchevka(seed); break
    case 'stalinka': g = buildStalinka(seed); break
    case 'megapolis': g = buildMegapolis(seed); break
    case 'shop': g = buildShop(seed); break
    case 'factory': g = buildFactory(seed); break
    case 'farm': g = buildFarm(seed); break
    default: throw new Error('Unknown building ' + type)
  }
  g.userData.type = type
  return g
}

/* ----------------------------- road props ----------------------------- */

export function buildSign(kmh, signTexture) {
  const g = new THREE.Group()
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 2.9, 8), std('#a7adb2', { metalness: 0.55, roughness: 0.4 }))
  pole.position.y = 1.45; pole.castShadow = true; g.add(pole)
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.12, 10), std('#7b8185'))
  base.position.y = 0.06; g.add(base)
  const mat = new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.45, metalness: 0.1 })
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.48, 28), mat)
  disc.position.set(0, 2.62, 0.06); g.add(disc)
  const back = new THREE.Mesh(new THREE.CircleGeometry(0.48, 28), std('#8d9296', { metalness: 0.4, roughness: 0.5 }))
  back.position.set(0, 2.62, 0.045); back.rotation.y = Math.PI; g.add(back)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.03, 8, 28), std('#d7dbde', { metalness: 0.5, roughness: 0.4 }))
  rim.position.set(0, 2.62, 0.065); g.add(rim)
  return g
}

export function buildBusStopMarker(tex) {
  const g = new THREE.Group()
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 2.8, 8), std('#9da3a8', { metalness: 0.5, roughness: 0.4 }))
  pole.position.y = 1.4; pole.castShadow = true; g.add(pole)
  // sign plate
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.72), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, side: THREE.DoubleSide }))
  sign.position.set(0, 2.55, 0.06); g.add(sign)
  // small glass shelter / bench (compact, sits on the curb margin)
  const frame = std('#5f686f', { metalness: 0.5, roughness: 0.4 })
  const glass = new THREE.MeshStandardMaterial({ color: 0xaad4e8, transparent: true, opacity: 0.34, roughness: 0.15, metalness: 0.2 })
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.06, 0.62), std('#4f8ac0', { metalness: 0.3, roughness: 0.5 }))
  roof.position.set(-0.5, 2.3, 0); roof.castShadow = true; g.add(roof)
  const roofFront = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.2, 0.05), std('#e9eef1'))
  roofFront.position.set(-0.5, 2.32, 0.3); g.add(roofFront)
  for (const px of [-1.36, 0.36]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.25, 0.07), frame)
    post.position.set(px, 1.15, -0.24); post.castShadow = true; g.add(post)
    const post2 = post.clone(); post2.position.z = 0.24; g.add(post2)
  }
  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.5), glass)
  backGlass.position.set(-0.5, 1.35, -0.25); g.add(backGlass)
  const bench = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.34), std('#9a744f'))
  bench.position.set(-0.5, 0.62, -0.08); bench.castShadow = true; g.add(bench)
  for (const px of [-1.15, 0.15]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.6, 0.3), frame); leg.position.set(px, 0.31, -0.08); g.add(leg)
  }
  return g
}

/* ----------------------------- vehicles ----------------------------- */

const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12)
const wheelMat = new THREE.MeshStandardMaterial({ color: 0x171a1d, roughness: 0.9 })
const rimGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.17, 10)
const rimMat = new THREE.MeshStandardMaterial({ color: 0xb9bfc4, roughness: 0.35, metalness: 0.7 })
const glassCarMat = new THREE.MeshStandardMaterial({ color: 0x1d2d3a, roughness: 0.12, metalness: 0.45, envMapIntensity: 1.2 })
const glassCarMat2 = new THREE.MeshStandardMaterial({ color: 0x2a3f4f, roughness: 0.14, metalness: 0.35 })
const headMat = new THREE.MeshStandardMaterial({ color: 0xfff4cf, emissive: 0xffe9a8, emissiveIntensity: 0.55, roughness: 0.35 })
const tailMat = new THREE.MeshStandardMaterial({ color: 0xc72626, emissive: 0xa30d0d, emissiveIntensity: 0.45, roughness: 0.4 })

function addWheels(g, positions, scale = 1) {
  for (const [x, z] of positions) {
    const w = new THREE.Mesh(wheelGeo, wheelMat)
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.24, z); w.scale.setScalar(scale); g.add(w)
    const rim = new THREE.Mesh(rimGeo, rimMat)
    rim.rotation.z = Math.PI / 2; rim.position.set(x, 0.24, z); rim.scale.setScalar(scale); g.add(rim)
  }
}

export function buildCar(variant = 0, color = 0xe9edf0, kind = 'car') {
  const g = new THREE.Group()
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.5 })
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x22272c, roughness: 0.6, metalness: 0.3 })
  if (kind === 'bus') {
    const busYellow = new THREE.MeshStandardMaterial({ color: 0xe7a62f, roughness: 0.4, metalness: 0.25 })
    const white = new THREE.MeshStandardMaterial({ color: 0xf0f0e8, roughness: 0.45, metalness: 0.15 })
    const body = new THREE.Mesh(new RoundedBoxGeometry(1.45, 1.7, 4.7, 4, 0.18), busYellow)
    body.position.y = 1.15; body.castShadow = true; g.add(body)
    const skirt = new THREE.Mesh(new RoundedBoxGeometry(1.47, 0.55, 4.6, 2, 0.12), white)
    skirt.position.y = 0.52; g.add(skirt)
    const roofBox = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.22, 2.4, 3, 0.1), white)
    roofBox.position.set(0, 2.07, -0.2); g.add(roofBox)
    // window band
    const winSide = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.68, 3.9), glassCarMat)
    winSide.position.set(0, 1.5, -0.1); g.add(winSide)
    for (let i = 0; i < 5; i++) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.7, 0.1), busYellow)
      pillar.position.set(0, 1.5, -1.95 + i * 0.97); g.add(pillar)
    }
    const winFront = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.78, 0.08), glassCarMat)
    winFront.position.set(0, 1.48, 2.31); winFront.rotation.x = -0.08; g.add(winFront)
    const winBack = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.6, 0.06), glassCarMat)
    winBack.position.set(0, 1.52, -2.33); g.add(winBack)
    // destination display
    const disp = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 0.05), new THREE.MeshBasicMaterial({ color: 0x1b1d20 }))
    disp.position.set(0, 2.12, 2.27); g.add(disp)
    const dispText = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.1, 0.02), new THREE.MeshBasicMaterial({ color: 0xffb648 }))
    dispText.position.set(0, 2.12, 2.3); g.add(dispText)
    for (const x of [-0.7, 0.7]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.06), headMat); hl.position.set(x, 0.72, 2.35); g.add(hl)
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.06), tailMat); tl.position.set(x, 0.76, -2.35); g.add(tl)
    }
    addWheels(g, [[-0.7, 1.45], [0.7, 1.45], [-0.7, -1.4], [0.7, -1.4]], 1.25)
    g.userData.kind = 'bus'
    g.userData.len = 4.7; g.userData.width = 1.45
    return g
  }
  // regular car variants
  const isVan = variant === 3
  const isHatch = variant === 1
  const isSUV = variant === 2
  const len = isVan ? 3.0 : isHatch ? 2.35 : isSUV ? 2.65 : 2.65
  const width = isSUV || isVan ? 1.2 : 1.12
  const bodyH = isSUV ? 0.62 : isVan ? 0.72 : 0.54
  const bodyY = isSUV ? 0.62 : isVan ? 0.66 : 0.56
  const body = new THREE.Mesh(new RoundedBoxGeometry(width, bodyH, len, 3, 0.16), bodyMat)
  body.position.y = bodyY; body.castShadow = true; g.add(body)
  // lower skirt / bumpers
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.02, 0.16, len - 0.1), trimMat)
  bumper.position.y = 0.33; g.add(bumper)
  if (isVan) {
    const cab = new THREE.Mesh(new RoundedBoxGeometry(width - 0.06, 0.72, len - 0.55, 3, 0.12), bodyMat)
    cab.position.set(0, 1.12, -0.12); g.add(cab)
    const win = new THREE.Mesh(new THREE.BoxGeometry(width - 0.02, 0.46, len - 0.85), glassCarMat)
    win.position.set(0, 1.17, -0.08); g.add(win)
    const winF = new THREE.Mesh(new THREE.BoxGeometry(width - 0.25, 0.48, 0.06), glassCarMat2)
    winF.position.set(0, 1.15, 0.9); winF.rotation.x = -0.25; g.add(winF)
    // cargo roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(width - 0.16, 0.07, len - 1.0), bodyMat)
    roof.position.set(0, 1.48, -0.1); g.add(roof)
  } else {
    const cabLen = isHatch ? 1.32 : 1.45
    const cab = new THREE.Mesh(new RoundedBoxGeometry(width - 0.1, 0.5, cabLen, 3, 0.17), glassCarMat)
    cab.position.set(0, bodyY + bodyH / 2 + 0.2, isHatch ? -0.22 : -0.16); g.add(cab)
    const roof = new THREE.Mesh(new RoundedBoxGeometry(width - 0.2, 0.08, cabLen - 0.36, 2, 0.05), bodyMat)
    roof.position.set(0, bodyY + bodyH / 2 + 0.46, isHatch ? -0.22 : -0.16); g.add(roof)
    // pillars
    const pillarMat = bodyMat
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.44, cabLen - 0.3), pillarMat)
      p.position.set(sx * (width / 2 - 0.055), bodyY + bodyH / 2 + 0.21, isHatch ? -0.22 : -0.16); g.add(p)
    }
    if (isSUV) {
      const railL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, cabLen - 0.5), trimMat); railL.position.set(-width * 0.32, bodyY + bodyH / 2 + 0.52, -0.16); g.add(railL)
      const railR = railL.clone(); railR.position.x = width * 0.32; g.add(railR)
    }
  }
  // lights
  for (const x of [-width * 0.31, width * 0.31]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.05), headMat)
    hl.position.set(x, bodyY + 0.06, len / 2 + 0.0); g.add(hl)
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.05), tailMat)
    tl.position.set(x, bodyY + 0.08, -len / 2 - 0.0); g.add(tl)
  }
  // license plates
  const plateF = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.11, 0.03), std('#f1f1ea'))
  plateF.position.set(0, 0.43, len / 2 + 0.02); g.add(plateF)
  const plateB = plateF.clone(); plateB.position.z = -len / 2 - 0.02; g.add(plateB)
  addWheels(g, [[-width / 2, len * 0.31], [width / 2, len * 0.31], [-width / 2, -len * 0.31], [width / 2, -len * 0.31]], 0.9)
  g.userData.kind = 'car'
  g.userData.len = len; g.userData.width = width
  g.traverse(o => { if (o.isMesh && o.geometry !== wheelGeo) o.castShadow = true })
  return g
}
