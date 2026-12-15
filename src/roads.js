import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { CELL, COLS, DIRS } from './constants.js'
import { cellToWorld, key, rowOf, colOf, inBounds } from './grid.js'
import { asphaltTexture, concreteTexture } from './textures.js'

const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _v = new THREE.Vector3()
const _s = new THREE.Vector3(1, 1, 1)

function pushGeo(list, geo, x, y, z, ry = 0) {
  _q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry)
  _v.set(x, y, z)
  _m.compose(_v, _q, _s)
  geo.applyMatrix4(_m)
  list.push(geo)
}

function addBox(list, w, h, d, x, y, z, ry = 0) {
  pushGeo(list, new THREE.BoxGeometry(w, h, d), x, y, z, ry)
}

function addCyl(list, rTop, rBot, h, x, y, z, seg = 10) {
  pushGeo(list, new THREE.CylinderGeometry(rTop, rBot, h, seg), x, y, z)
}

function roadAt(roads, r, c) {
  if (!inBounds(r, c)) return null
  return roads.get(key(r, c)) || null
}

function mergeInto(group, geos, material, { shadow = true, receive = true, renderOrder = 0 } = {}) {
  if (!geos.length) return null
  const merged = mergeGeometries(geos, false)
  if (!merged) return null
  const mesh = new THREE.Mesh(merged, material)
  mesh.castShadow = shadow
  mesh.receiveShadow = receive
  mesh.renderOrder = renderOrder
  group.add(mesh)
  geos.forEach(g => g.dispose())
  return mesh
}

/**
 * Rebuilds every road, bridge and road marking from the logical road map.
 * roads: Map<number, { r, c, lanes, bridge }>
 */
export function buildRoadsGroup(roads) {
  const group = new THREE.Group()
  group.name = 'roads'
  const asphalt = [], concrete = [], sidewalk = [], white = [], yellow = [], dark = []

  for (const cell of roads.values()) {
    const { r, c, lanes } = cell
    const { x: tx, z: tz } = cellToWorld(r, c)
    const neighbors = DIRS.map(d => !!roadAt(roads, r + d.dz, c + d.dx))
    const count = neighbors.reduce((a, b) => a + (b ? 1 : 0), 0)

    // road surface
    addBox(asphalt, CELL, 0.12, CELL, tx, 0.06, tz)
    if (cell.bridge) {
      // concrete deck rim + pillars + railings
      addBox(concrete, CELL + 0.12, 0.16, CELL + 0.12, tx, 0.0, tz)
      for (const px of [-1.85, 0, 1.85]) for (const pz of [-1.9, 1.9]) {
        addBox(concrete, 0.46, 1.0, 0.46, tx + px, -0.5, tz + pz)
      }
      for (let d = 0; d < 4; d++) {
        if (neighbors[d]) continue
        const dir = DIRS[d]
        const ox = dir.dx, oz = dir.dz
        const ex = tx + ox * 2.36, ez = tz + oz * 2.36
        const alongX = ox === 0
        // top and mid rails
        addBox(concrete, alongX ? CELL : 0.1, 0.1, alongX ? 0.1 : CELL, ex, 1.0, ez)
        addBox(concrete, alongX ? CELL : 0.07, 0.06, alongX ? 0.07 : CELL, ex, 0.62, ez)
        // posts
        for (let i = -2; i <= 2; i++) {
          const px = alongX ? tx + i * 1.2 : ex
          const pz = alongX ? ez : tz + i * 1.2
          addBox(concrete, 0.11, 0.92, 0.11, px, 0.56, pz)
        }
        // curb under railing
        addBox(concrete, alongX ? CELL : 0.22, 0.18, alongX ? 0.22 : CELL, tx + ox * 2.39, 0.03, tz + oz * 2.39)
      }
    } else {
      for (let d = 0; d < 4; d++) {
        if (neighbors[d]) continue
        const dir = DIRS[d]
        const alongX = dir.dx === 0
        addBox(sidewalk, alongX ? CELL : 0.46, 0.1, alongX ? 0.46 : CELL, tx + dir.dx * 2.27, 0.09, tz + dir.dz * 2.27)
        addBox(concrete, alongX ? CELL : 0.09, 0.12, alongX ? 0.09 : CELL, tx + dir.dx * 2.03, 0.085, tz + dir.dz * 2.03)
      }
    }

    // markings
    if (count >= 3) {
      // junction: crosswalks + stop lines on every approach
      for (let d = 0; d < 4; d++) {
        if (!neighbors[d]) continue
        const dir = DIRS[d]
        const alongX = dir.dx === 0 // edge at north/south -> zebra runs across x
        for (let i = -2; i <= 2; i++) {
          if (alongX) {
            addBox(white, 0.4, 0.02, 0.92, tx + i * 0.76, 0.134, tz + dir.dz * 1.68)
          } else {
            addBox(white, 0.92, 0.02, 0.4, tx + dir.dx * 1.68, 0.134, tz + i * 0.76)
          }
        }
        // stop line before crossing
        if (alongX) addBox(white, 3.9, 0.02, 0.14, tx, 0.134, tz + dir.dz * 2.27)
        else addBox(white, 0.14, 0.02, 3.9, tx + dir.dx * 2.27, 0.134, tz)
      }
    } else if (count === 2) {
      const ns = neighbors[0] && neighbors[2]
      const ew = neighbors[1] && neighbors[3]
      if (ns) {
        // vertical road
        addBox(yellow, 0.055, 0.02, 4.74, tx - 0.075, 0.132, tz)
        addBox(yellow, 0.055, 0.02, 4.74, tx + 0.075, 0.132, tz)
        addBox(white, 0.055, 0.02, 4.7, tx - 2.14, 0.132, tz)
        addBox(white, 0.055, 0.02, 4.7, tx + 2.14, 0.132, tz)
        // extra lanes live on the southbound (west / negative x) side
        if (lanes >= 3) for (let k = 0; k < 3; k++) addBox(white, 0.07, 0.02, 0.86, tx - 1.045, 0.132, tz - 1.6 + k * 1.6)
        if (lanes >= 4) for (let k = 0; k < 3; k++) addBox(white, 0.07, 0.02, 0.86, tx + 1.045, 0.132, tz - 1.6 + k * 1.6)
      } else if (ew) {
        // horizontal road
        addBox(yellow, 4.74, 0.02, 0.055, tx, 0.132, tz - 0.075)
        addBox(yellow, 4.74, 0.02, 0.055, tx, 0.132, tz + 0.075)
        addBox(white, 4.7, 0.02, 0.055, tx, 0.132, tz - 2.14)
        addBox(white, 4.7, 0.02, 0.055, tx, 0.132, tz + 2.14)
        if (lanes >= 3) for (let k = 0; k < 3; k++) addBox(white, 0.86, 0.02, 0.07, tx - 1.6 + k * 1.6, 0.132, tz + 1.045)
        if (lanes >= 4) for (let k = 0; k < 3; k++) addBox(white, 0.86, 0.02, 0.07, tx - 1.6 + k * 1.6, 0.132, tz - 1.045)
      } else {
        // corner / curve: guiding dotted line through the bend
        const n1 = neighbors.findIndex(Boolean)
        const dirA = DIRS[n1]
        if (dirA) {
          const ox = dirA.dx, oz = dirA.dz
          addBox(white, ox === 0 ? 0.12 : 0.8, 0.02, ox === 0 ? 0.8 : 0.12, tx + ox * 0.4 + (ox === 0 ? 0 : 0), 0.132, tz + oz * 0.4)
          addBox(yellow, 0.07, 0.02, 0.7, tx, 0.132, tz - oz * 0.8)
        }
      }
    } else if (count === 1) {
      // dead end: a single yellow stub
      addBox(yellow, 0.07, 0.02, 1.2, tx, 0.132, tz)
    }
  }

  const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTexture(), roughness: 0.95, metalness: 0.02 })
  // tile the asphalt texture over the merged geometry through UV scaling is unnecessary: BoxGeometry UVs map each 5m tile to the full 256px texture
  const concreteMat = new THREE.MeshStandardMaterial({ map: concreteTexture(), roughness: 0.9, metalness: 0.02, color: 0xd9d6cf })
  const sidewalkMat = new THREE.MeshStandardMaterial({ map: concreteTexture(), roughness: 0.93, color: 0xefede7 })
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf0ede3, roughness: 0.8, metalness: 0 })
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xe7bd48, roughness: 0.8, metalness: 0 })

  mergeInto(group, asphalt, asphaltMat, { shadow: false, receive: true })
  mergeInto(group, concrete, concreteMat, { shadow: true, receive: true })
  mergeInto(group, sidewalk, sidewalkMat, { shadow: false, receive: true })
  mergeInto(group, white, whiteMat, { shadow: false, receive: false, renderOrder: 1 })
  mergeInto(group, yellow, yellowMat, { shadow: false, receive: false, renderOrder: 1 })
  return group
}

/**
 * Draws an X-free static helper: lane arrow geometry is not needed; this returns a subtle
 * construction grid highlight ring for the selected footprint.
 */
export function buildFootprintMarker() {
  const group = new THREE.Group()
  const fillMat = new THREE.MeshBasicMaterial({ color: 0x4fe08f, transparent: true, opacity: 0.34, depthWrite: false, depthTest: false })
  const fill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fillMat)
  fill.rotation.x = -Math.PI / 2
  fill.renderOrder = 20
  group.add(fill)
  const pts = [new THREE.Vector3(-0.5, 0, -0.5), new THREE.Vector3(0.5, 0, -0.5), new THREE.Vector3(0.5, 0, 0.5), new THREE.Vector3(-0.5, 0, 0.5), new THREE.Vector3(-0.5, 0, -0.5)]
  const lineGeo = new THREE.BufferGeometry().setFromPoints(pts)
  const lineMat = new THREE.LineBasicMaterial({ color: 0x9dffc7, transparent: true, opacity: 0.95, depthTest: false })
  const border = new THREE.Line(lineGeo, lineMat)
  border.renderOrder = 21
  group.add(border)
  group.userData = { fill, fillMat, border, lineMat }
  group.visible = false
  return group
}
