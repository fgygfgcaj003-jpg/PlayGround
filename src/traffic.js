import * as THREE from 'three'
import {
  ROWS, COLS, CELL, LANE_BASE, LANE_WIDTH, MAX_LANES_PER_DIR, DIRS, OPPOSITE,
  ROAD_Y, SIGN_LIMITS, CAR_BASE_SPEED, BUS_BASE_SPEED, CAR_COLORS,
} from './constants.js'
import { key, rowOf, colOf, inBounds, cellToWorld, footprintCenterWorld } from './grid.js'
import { buildCar } from './buildings.js'

const SIG_PERIOD = 16.0
const SIG_GREEN = 6.4
const SIG_YELLOW = 1.6
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export function lanesForDir(lanes, dir) {
  if (lanes === 3) return dir === 1 || dir === 2 ? 2 : 1
  return lanes === 4 ? 2 : 1
}

const encNode = (r, c, dir, lane) => ((r * COLS + c) * 4 + dir) * MAX_LANES_PER_DIR + lane
function decNode(n) {
  const lane = n % MAX_LANES_PER_DIR
  const q = (n - lane) / MAX_LANES_PER_DIR
  const dir = q % 4
  const cell = (q - dir) / 4
  return { cell, r: Math.floor(cell / COLS), c: cell % COLS, dir, lane }
}
const cellOfNode = n => Math.floor(n / (4 * MAX_LANES_PER_DIR))
const EKEY = (u, v) => u * 32768 + v

function nodeDirVec(n) { return DIRS[decNode(n).dir] }
function cubicPoint(g, t) {
  const it = 1 - t
  const a = it * it * it, b = 3 * it * it * t, c = 3 * it * t * t, d = t * t * t
  return {
    x: a * g.p0x + b * g.p1x + c * g.p2x + d * g.p3x,
    z: a * g.p0z + b * g.p1z + c * g.p2z + d * g.p3z,
  }
}
function cubicTangent(g, t) {
  const it = 1 - t
  const a = 3 * it * it, b = 6 * it * t, c = 3 * t * t
  return {
    x: a * (g.p1x - g.p0x) + b * (g.p2x - g.p1x) + c * (g.p3x - g.p2x),
    z: a * (g.p1z - g.p0z) + b * (g.p2z - g.p1z) + c * (g.p3z - g.p2z),
  }
}
function makeCubic(p0, p1, p2, p3) {
  let len = 0
  let prev = p0
  for (let i = 1; i <= 10; i++) {
    const q = cubicPoint({ p0x: p0.x, p0z: p0.z, p1x: p1.x, p1z: p1.z, p2x: p2.x, p2z: p2.z, p3x: p3.x, p3z: p3.z }, i / 10)
    len += Math.hypot(q.x - prev.x, q.z - prev.z)
    prev = q
  }
  return { p0x: p0.x, p0z: p0.z, p1x: p1.x, p1z: p1.z, p2x: p2.x, p2z: p2.z, p3x: p3.x, p3z: p3.z, len: Math.max(0.1, len) }
}

class MinHeap {
  constructor() { this.a = [] }
  get size() { return this.a.length }
  push(item) {
    const a = this.a; a.push(item); let i = a.length - 1
    while (i > 0) {
      const p = (i - 1) >> 1
      if (a[p].f <= a[i].f) break
      const t = a[p]; a[p] = a[i]; a[i] = t; i = p
    }
  }
  pop() {
    const a = this.a; const top = a[0]; const last = a.pop()
    if (a.length) {
      a[0] = last; let i = 0
      for (;;) {
        let l = i * 2 + 1, r = l + 1, m = i
        if (l < a.length && a[l].f < a[m].f) m = l
        if (r < a.length && a[r].f < a[m].f) m = r
        if (m === i) break
        const t = a[m]; a[m] = a[i]; a[i] = t; i = m
      }
    }
    return top
  }
}

export class TrafficSystem {
  constructor(game) {
    this.game = game
    this.vehicles = []
    this.occupancy = new Map()
    this.edgeCache = new Map()
    this.outCache = new Map()
    this.needReplan = false
    this.clock = 0
    this.nextId = 1
    this.lastMetrics = { onRoad: 0, stoppedLong: 0, jamPressure: false, avgSpeedKmh: 0, flow: 100, worstBlocked: 0 }
    this._tmp = { x: 0, z: 0, yaw: 0 }
    this._routeBudget = 0
  }

  /* ------------------------------ basic accessors ------------------------------ */

  get roads() { return this.game.roads }
  get signs() { return this.game.signs }
  get stops() { return this.game.busStops }

  roadAt(r, c) {
    if (!inBounds(r, c)) return null
    return this.roads.get(key(r, c)) || null
  }

  nodePoint(n) {
    const { r, c, dir, lane } = decNode(n)
    const { x, z } = cellToWorld(r, c)
    const d = DIRS[dir]
    const rx = -d.dz, rz = d.dx
    const off = LANE_BASE + lane * LANE_WIDTH
    return { x: x + rx * off, z: z + rz * off }
  }

  edge(u, v) {
    const k = EKEY(u, v)
    let e = this.edgeCache.get(k)
    if (e) return e
    const a = decNode(u), b = decNode(v)
    const p0 = this.nodePoint(u), p3 = this.nodePoint(v)
    const da = DIRS[a.dir], db = DIRS[b.dir]
    let type = 'straight', p1, p2
    if (a.dir === b.dir) {
      p1 = { x: p0.x + da.dx * CELL / 3, z: p0.z + da.dz * CELL / 3 }
      p2 = { x: p3.x - db.dx * CELL / 3, z: p3.z - db.dz * CELL / 3 }
    } else if (b.dir === OPPOSITE[a.dir]) {
      type = 'uturn'
      const rx = -da.dz, rz = da.dx
      p1 = { x: p0.x + da.dx * 2.0 + rx * 1.45, z: p0.z + da.dz * 2.0 + rz * 1.45 }
      p2 = { x: p3.x + da.dx * 2.0 + rx * 1.45, z: p3.z + da.dz * 2.0 + rz * 1.45 }
    } else {
      type = b.dir === (a.dir + 1) % 4 ? 'right' : 'left'
      p1 = { x: p0.x + da.dx * CELL * 0.48, z: p0.z + da.dz * CELL * 0.48 }
      p2 = { x: p3.x - db.dx * CELL * 0.48, z: p3.z - db.dz * CELL * 0.48 }
    }
    e = makeCubic(p0, p1, p2, p3)
    e.u = u; e.v = v; e.type = type; e.fromDir = a.dir
    e.fromCell = a.cell; e.targetCell = b.cell
    e.axis = a.dir === 0 || a.dir === 2 ? 0 : 1 // 0 = NS, 1 = EW
    e.turnLimit = type === 'straight' ? Infinity : type === 'uturn' ? 3.4 : type === 'left' ? 5.0 : 5.8
    this.edgeCache.set(k, e)
    return e
  }

  outgoing(u) {
    if (this.outCache.has(u)) return this.outCache.get(u)
    const a = decNode(u)
    const road = this.roadAt(a.r, a.c)
    const res = []
    if (road && a.lane < lanesForDir(road.lanes, a.dir)) {
      for (let nd = 0; nd < 4; nd++) {
        const nr = a.r + DIRS[nd].dz, nc = a.c + DIRS[nd].dx
        const nroad = this.roadAt(nr, nc)
        if (!nroad) continue
        const nCount = lanesForDir(nroad.lanes, nd)
        let nl
        if (nd === a.dir) nl = Math.min(a.lane, nCount - 1)
        else if (nd === OPPOSITE[a.dir]) nl = Math.min(a.lane, nCount - 1)
        else if (nd === (a.dir + 1) % 4) nl = nCount - 1 // right turn -> curb lane
        else nl = 0 // left turn -> inner lane
        const v = encNode(nr, nc, nd, nl)
        const e = this.edge(u, v)
        res.push({ v, e, penalty: e.type === 'straight' ? 0 : e.type === 'left' ? 2.8 : e.type === 'right' ? 1.4 : 9 })
      }
    }
    this.outCache.set(u, res)
    return res
  }

  /* ------------------------------ pathfinding ------------------------------ */

  heuristic(n, goals) {
    const { r, c } = decNode(n)
    let best = Infinity
    for (let i = 0; i < goals.length; i++) {
      const g = goals[i]
      const d = (Math.abs(r - Math.floor(g / COLS)) + Math.abs(c - (g % COLS))) * CELL
      if (d < best) best = d
    }
    return best * 0.86
  }

  findRoute(startNodes, startBias, goalCells) {
    if (!startNodes.length || !goalCells.length) return null
    const goalSet = new Set(goalCells)
    const open = new MinHeap()
    const gScore = new Map()
    const came = new Map()
    const closed = new Set()
    for (let i = 0; i < startNodes.length; i++) {
      const n = startNodes[i]
      if (startBias[i] === Infinity) continue
      const g = startBias[i] || 0
      if (g < (gScore.get(n) ?? Infinity)) {
        gScore.set(n, g); open.push({ f: g + this.heuristic(n, goalCells), n }); came.set(n, -1)
      }
    }
    let found = -1, guard = 0
    while (open.size && guard++ < 20000) {
      const cur = open.pop()
      if (closed.has(cur.n)) continue
      closed.add(cur.n)
      if (goalSet.has(cellOfNode(cur.n))) { found = cur.n; break }
      const g0 = gScore.get(cur.n)
      for (const tr of this.outgoing(cur.n)) {
        const occ = this.occupancy.get(EKEY(cur.n, tr.v))
        const cong = occ ? occ.length * 1.7 : 0
        const ng = g0 + tr.e.len + tr.penalty + cong
        if (ng < (gScore.get(tr.v) ?? Infinity)) {
          gScore.set(tr.v, ng); came.set(tr.v, cur.n)
          open.push({ f: ng + this.heuristic(tr.v, goalCells), n: tr.v })
        }
      }
    }
    if (found < 0) return null
    const route = []
    let cur = found
    while (cur !== -1) { route.push(cur); cur = came.get(cur) }
    route.reverse()
    // every consecutive pair must be a legal outgoing edge
    for (let i = 0; i < route.length - 1; i++) {
      if (!this.outgoing(route[i]).some(t => t.v === route[i + 1])) return null
    }
    return route
  }

  startNodesAtCell(cellKey, biasBase = 0) {
    const r = Math.floor(cellKey / COLS), c = cellKey % COLS
    const road = this.roadAt(r, c)
    if (!road) return { nodes: [], bias: [] }
    const nodes = [], bias = []
    // Prefer natural along-road headings first (E, S, N, W)
    for (const dir of [1, 2, 0, 3]) {
      const n = lanesForDir(road.lanes, dir)
      for (let lane = 0; lane < n; lane++) {
        const u = encNode(r, c, dir, lane)
        nodes.push(u); bias.push(biasBase + nodes.length * 0.015)
      }
    }
    return { nodes, bias }
  }

  startNodesForBuildings(buildings) {
    const nodes = [], bias = []
    for (const b of buildings) {
      if (!b) continue
      for (const adj of this.game.adjacentRoadCells(b)) {
        const r = this.startNodesAtCell(adj.cellKey, nodes.length * 0.02)
        nodes.push(...r.nodes); bias.push(...r.bias)
      }
    }
    return { nodes, bias }
  }

  /* ------------------------------ signals ------------------------------ */

  signalCell(cellKey) {
    const r = Math.floor(cellKey / COLS), c = cellKey % COLS
    const road = this.roadAt(r, c)
    if (!road) return false
    let n = 0
    for (const d of DIRS) if (this.roadAt(r + d.dz, c + d.dx)) n++
    return n >= 3
  }

  /** returns 'green' | 'yellow' | 'red' for axis: 0 NS, 1 EW */
  signalState(cellKey, axis) {
    const r = Math.floor(cellKey / COLS), c = cellKey % COLS
    const offset = ((r * 73 + c * 37) % 16)
    const local = (this.clock + offset) % SIG_PERIOD
    const ns = axis === 0
    if (local < SIG_GREEN) return ns ? 'green' : 'red'
    if (local < SIG_GREEN + SIG_YELLOW) return ns ? 'yellow' : 'red'
    if (local < SIG_PERIOD * 0.5 + SIG_GREEN) return ns ? 'red' : 'green'
    return ns ? 'red' : 'yellow'
  }

  /* ------------------------------ occupancy ------------------------------ */

  enterEdge(v, u, w) {
    const k = EKEY(u, w)
    v.edgeKey = k
    v.edge = this.edge(u, w)
    let arr = this.occupancy.get(k)
    if (!arr) { arr = []; this.occupancy.set(k, arr) }
    if (!arr.includes(v)) arr.push(v)
  }

  leaveEdge(v) {
    if (v.edgeKey == null) return
    const arr = this.occupancy.get(v.edgeKey)
    if (arr) {
      const idx = arr.indexOf(v)
      if (idx >= 0) arr.splice(idx, 1)
      if (!arr.length) this.occupancy.delete(v.edgeKey)
    }
    v.edgeKey = null
  }

  edgeTail(key) {
    const arr = this.occupancy.get(key)
    if (!arr || !arr.length) return null
    let tail = arr[0]
    for (let i = 1; i < arr.length; i++) if (arr[i].s < tail.s) tail = arr[i]
    return tail
  }

  /* ------------------------------ parking helpers ------------------------------ */

  slotWorld(building, idx) { return this.game.getSlotWorld(building, idx) }

  slotFree(buildingId, slotIdx, exclude) {
    for (const o of this.vehicles) {
      if (o === exclude || o.kind !== 'car') continue
      if (o.state === 'parked' && o.slotBuildingId === buildingId && o.slotIndex === slotIdx) return false
      if (o.state === 'exit' && o.targetSlotBuildingId === buildingId && o.targetSlotIndex === slotIdx) return false
      if (o.state === 'depart' && o.targetSlotBuildingId === buildingId && o.targetSlotIndex === slotIdx) return false
      if ((o.state === 'onRoad' || o.state === 'depart') && o.mode === 'toDest' && o.targetSlotBuildingId === buildingId && o.targetSlotIndex === slotIdx) return false
    }
    return true
  }

  freeSlotAt(building, veh) {
    if (!building || !building.slots || !building.slots.length) return -1
    const free = []
    for (let i = 0; i < building.slots.length; i++) if (this.slotFree(building.id, i, veh)) free.push(i)
    if (!free.length) return -1
    return free[Math.floor(Math.random() * free.length)]
  }

  pickDestination(v) {
    const homes = []
    for (const b of this.game.buildings.values()) {
      if (!b.connected) continue
      if (b.type === 'shop') homes.push([b, 4]); else if (b.type === 'factory') homes.push([b, 3]); else if (b.type === 'farm') homes.push([b, 2])
    }
    if (!homes.length) return null
    // try up to 4 times, weighted random among places with a free slot
    for (let attempt = 0; attempt < 5; attempt++) {
      let total = 0
      for (const h of homes) total += h[1]
      let r = Math.random() * total, chosen = null
      for (const h of homes) { r -= h[1]; if (r <= 0) { chosen = h[0]; break } }
      if (!chosen) chosen = homes[0][0]
      if (chosen.id === v.slotBuildingId) continue
      if (!this.game.adjacentRoadCells(chosen).length) continue
      const slot = this.freeSlotAt(chosen, v)
      if (slot >= 0) return { building: chosen, slot }
    }
    return null
  }

  buildExitGeom(lastNode, targetBuilding, slotIdx) {
    const p0 = this.nodePoint(lastNode)
    const d = nodeDirVec(lastNode)
    const sw = this.slotWorld(targetBuilding, slotIdx)
    const fwdX = Math.sin(sw.yaw), fwdZ = Math.cos(sw.yaw)
    const p3 = { x: sw.x, z: sw.z }
    const p1 = { x: p0.x + d.dx * 1.25, z: p0.z + d.dz * 1.25 }
    const p2 = { x: p3.x - fwdX * 1.3, z: p3.z - fwdZ * 1.3 }
    return makeCubic(p0, p1, p2, p3)
  }

  buildDepartGeom(originBuilding, slotIdx, firstNode) {
    const sw = this.slotWorld(originBuilding, slotIdx)
    const fwdX = Math.sin(sw.yaw), fwdZ = Math.cos(sw.yaw)
    const p0 = { x: sw.x, z: sw.z }
    const p3 = this.nodePoint(firstNode)
    const d = nodeDirVec(firstNode)
    const p1 = { x: p0.x + fwdX * 1.45, z: p0.z + fwdZ * 1.45 }
    const p2 = { x: p3.x - d.dx * 1.25, z: p3.z - d.dz * 1.25 }
    return makeCubic(p0, p1, p2, p3)
  }

  /* ------------------------------ vehicle creation ------------------------------ */

  makeCarFields(home, idx) {
    const r = Math.random()
    const variant = r < 0.48 ? 0 : r < 0.72 ? 1 : r < 0.91 ? 2 : 3
    return {
      kind: 'car', variant, color: CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)],
      homeId: home.id, homeSlotIndex: idx,
    }
  }

  addCarRecord(rec, { quiet = false } = {}) {
    const home = this.game.buildings.get(rec.homeId)
    if (!home || !home.slots) return null
    const idx = Math.min(rec.homeSlotIndex ?? 0, home.slots.length - 1)
    const color = rec.color ?? CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)]
    const variant = rec.variant ?? 0
    const mesh = buildCar(variant, color, 'car')
    const len = mesh.userData.len, width = mesh.userData.width
    const v = {
      id: this.nextId++, kind: 'car', variant, color, mesh, len, width,
      homeId: home.id, homeSlotIndex: idx,
      destId: null, mode: 'idle', targetSlotBuildingId: null, targetSlotIndex: 0,
      state: 'parked', slotBuildingId: home.id, slotIndex: idx,
      route: null, edgeIndex: 0, edgeKey: null, edge: null, s: 0, v: 0,
      departGeom: null, departS: 0, exitGeom: null, exitS: 0,
      timer: 2.4 + Math.random() * 5.5 + idx * 1.3, dwell: 0,
      blockedTime: 0, redStopped: false, strandedTimer: 0, stopNode: null, nextStopIndex: 0,
      targetStopCell: null, targetStopIdx: 0, meshYaw: 0, stuck: false,
    }
    this.vehicles.push(v)
    this.game.world.scene.add(mesh)
    this.placeParked(v, home.id === v.homeId ? 'idle' : 'atDest')
    if (!quiet) {
      // small arrival animation
      mesh.scale.setScalar(0.01)
      v.pop = 0
    }
    return v
  }

  addHomeCars(home) {
    const def = this.game.defOf(home.type)
    const n = Math.min(def.cars || 0, home.slots ? home.slots.length : 0)
    for (let i = 0; i < n; i++) {
      const rec = this.makeCarFields(home, i)
      this.addCarRecord(rec, { quiet: false })
    }
  }

  removeHomeCars(homeId) {
    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i]
      if (v.kind === 'car' && v.homeId === homeId) {
        this.leaveEdge(v)
        this.game.world.scene.remove(v.mesh)
        this.vehicles.splice(i, 1)
      }
    }
  }

  addBus() {
    const mesh = buildCar(0, 0xe7a62f, 'bus')
    const v = {
      id: this.nextId++, kind: 'bus', variant: 0, color: 0xe7a62f, mesh,
      len: mesh.userData.len, width: mesh.userData.width,
      homeId: null, homeSlotIndex: 0, destId: null, mode: 'bus',
      targetSlotBuildingId: null, targetSlotIndex: 0,
      state: 'atStop', slotBuildingId: null, slotIndex: 0, stopNode: null,
      route: null, edgeIndex: 0, edgeKey: null, edge: null, s: 0, v: 0,
      departGeom: null, departS: 0, exitGeom: null, exitS: 0,
      timer: 1.5 + Math.random() * 3, dwell: 4,
      blockedTime: 0, redStopped: false, strandedTimer: 0,
      nextStopIndex: 1, targetStopCell: null, targetStopIdx: 1, meshYaw: 0, stuck: false,
    }
    this.vehicles.push(v)
    this.game.world.scene.add(mesh)
    this.initBusAtStop(v, 0)
    return v
  }

  initBusAtStop(v, stopIdx) {
    const stops = this.stops
    if (!stops.length) { v.stopNode = null; v.state = 'atStop'; v.timer = 2; v.nextStopIndex = 0; return }
    const cellKey = stops[stopIdx % stops.length]
    const cand = this.startNodesAtCell(cellKey)
    v.stopNode = cand.nodes.length ? cand.nodes[0] : encNode(Math.floor(cellKey / COLS), cellKey % COLS, 0, 0)
    v.state = 'atStop'
    v.nextStopIndex = (stopIdx + 1) % stops.length
    v.targetStopIdx = v.nextStopIndex
    v.timer = v.timer || 2.5
    v.edgeKey = null; v.edge = null; v.route = null
    this.placeAtStop(v)
  }

  /* ------------------------------ parking / stops placement ------------------------------ */

  placeParked(v, mode) {
    v.state = 'parked'
    v.mode = mode
    v.v = 0
    v.edgeKey = null; v.edge = null
    const b = this.game.buildings.get(v.slotBuildingId)
    if (!b) return
    const sw = this.slotWorld(b, v.slotIndex)
    v.mesh.position.set(sw.x, 0.075, sw.z)
    v.mesh.rotation.y = sw.yaw
    v.meshYaw = sw.yaw
  }

  placeAtStop(v) {
    let node = v.stopNode
    let p, yaw
    if (node != null && this.roadAt(Math.floor(cellOfNode(node) / COLS), cellOfNode(node) % COLS)) {
      const dec = decNode(node)
      p = this.nodePoint(node)
      yaw = Math.atan2(DIRS[dec.dir].dx, DIRS[dec.dir].dz)
    } else {
      const stops = this.stops
      const ck = stops.length ? stops[v.targetStopIdx % stops.length] : null
      if (ck == null) return
      p = cellToWorld(Math.floor(ck / COLS), ck % COLS)
      yaw = 0
    }
    v.mesh.position.set(p.x, ROAD_Y, p.z)
    v.mesh.rotation.y = yaw
    v.meshYaw = yaw
  }

  /* ------------------------------ trip launching ------------------------------ */

  launchCarTrip(v, dest, slot) {
    const origin = this.game.buildings.get(v.slotBuildingId)
    if (!origin) return false
    const starts = this.startNodesForBuildings([origin])
    const goalCells = this.game.adjacentRoadCells(dest).map(c => c.cellKey)
    if (!starts.nodes.length || !goalCells.length) return false
    const route = this.findRoute(starts.nodes, starts.bias, goalCells)
    if (!route || !route.length) return false
    v.destId = dest.id
    v.targetSlotBuildingId = dest.id
    v.targetSlotIndex = slot
    v.targetSlotBuildingId = dest.id
    v.route = route
    v.exitGeom = this.buildExitGeom(route[route.length - 1], dest, slot)
    v.edgeIndex = 0
    v.state = 'depart'
    v.departGeom = this.buildDepartGeom(origin, v.slotIndex, route[0])
    v.departS = 0
    v.v = 0
    v.blockedTime = 0
    v.redStopped = false
    v.mode = v.homeId === dest.id ? 'toHome' : 'toDest'
    // target slot becomes reserved for destination trips
    return true
  }

  tryStartIdleTrip(v) {
    const dest = this.pickDestination(v)
    if (!dest) { v.timer = 3.5 + Math.random() * 3; return }
    // prevent reserving a slot when route fails: launchCarTrip only sets target after planning
    const before = { destId: v.destId, tsb: v.targetSlotBuildingId, tsi: v.targetSlotIndex, mode: v.mode }
    v.destId = dest.building.id; v.targetSlotBuildingId = dest.building.id; v.targetSlotIndex = dest.slot; v.mode = 'toDest'
    if (this.launchCarTrip(v, dest.building, dest.slot)) return
    v.destId = before.destId; v.targetSlotBuildingId = before.tsb; v.targetSlotIndex = before.tsi; v.mode = before.mode
    v.timer = 3.5 + Math.random() * 2.5
  }

  tryStartReturnTrip(v) {
    const home = this.game.buildings.get(v.homeId)
    const dest = this.game.buildings.get(v.destId)
    if (!home) { v.timer = 4; return }
    const before = { destId: v.destId, tsb: v.targetSlotBuildingId, tsi: v.targetSlotIndex, mode: v.mode }
    v.mode = 'toHome'
    if (this.launchCarTrip(v, home, v.homeSlotIndex)) {
      // launchCarTrip sets mode based on homeId===dest.id, which is true here
      return
    }
    // if the current spot (shop) is gone, just park at home teleport-free impossible -> wait
    v.destId = before.destId; v.targetSlotBuildingId = before.tsb; v.targetSlotIndex = before.tsi; v.mode = before.mode
    v.timer = 3.5 + Math.random() * 2.5
  }

  startCarMovingFrom(v, route, targetBuilding, slotIdx) {
    // used when replanning: starts directly on the road (no depart curve)
    v.route = route
    v.exitGeom = this.buildExitGeom(route[route.length - 1], targetBuilding, slotIdx)
    v.edgeIndex = 0
    v.s = 0
    v.v = 0
    v.blockedTime = 0
    if (route.length <= 1) {
      v.state = 'exit'; v.exitS = 0
      return
    }
    v.state = 'onRoad'
    this.enterEdge(v, route[0], route[1])
  }

  /* ------------------------------ bus logic ------------------------------ */

  planNextBusLeg(v) {
    const stops = this.stops
    if (stops.length < 2) { v.timer = 3; return false }
    if (v.nextStopIndex >= stops.length) v.nextStopIndex = v.nextStopIndex % stops.length
    const targetIdx = v.nextStopIndex
    const targetCell = stops[targetIdx]
    let starts
    const sn = v.stopNode
    if (sn != null && this.roadAt(Math.floor(cellOfNode(sn) / COLS), cellOfNode(sn) % COLS) && this.outgoing(sn).length) {
      starts = { nodes: [sn], bias: [0] }
    } else {
      starts = this.startNodesAtCell(targetIdx === v.targetStopIdx && sn != null ? cellOfNode(sn) : (sn != null ? cellOfNode(sn) : targetCell))
    }
    const route = this.findRoute(starts.nodes, starts.bias, [targetCell])
    if (!route) { v.timer = 2.5; return false }
    v.targetStopCell = targetCell
    v.targetStopIdx = targetIdx
    v.route = route
    v.exitGeom = null
    v.edgeIndex = 0
    v.s = 0
    v.v = 0
    v.blockedTime = 0
    if (route.length <= 1) {
      this.arriveBusAtStop(v, route[route.length - 1])
      return true
    }
    v.state = 'onRoad'
    this.enterEdge(v, route[0], route[1])
    return true
  }

  arriveBusAtStop(v, lastNode) {
    this.leaveEdge(v)
    v.stopNode = lastNode
    v.state = 'atStop'
    v.s = 0; v.v = 0
    const stops = this.stops
    v.timer = 4.0 + Math.random() * 1.2
    if (stops.length) {
      const idx = stops.indexOf(v.targetStopCell)
      v.nextStopIndex = idx >= 0 ? (idx + 1) % stops.length : (v.nextStopIndex + 1) % stops.length
      v.targetStopIdx = v.nextStopIndex
    }
    this.placeAtStop(v)
  }

  /* ------------------------------ main step ------------------------------ */

  update(dt, speedScale = 1) {
    const simDt = Math.min(dt, 0.06) * speedScale
    if (simDt <= 0) return
    this.clock += simDt
    if (this.needReplan) {
      this.needReplan = false
      this.outCache.clear()
      for (const v of this.vehicles) this.replanAfterNetworkChange(v)
    }
    const metrics = { onRoad: 0, stoppedLong: 0, worstBlocked: 0, sumSpeed: 0, movingCount: 0 }
    let calls = 0
    for (const v of this.vehicles) {
      if (v.pop !== undefined) {
        v.pop += simDt * 5
        const s = Math.min(1, v.pop)
        v.mesh.scale.setScalar(0.2 + 0.8 * s + Math.sin(s * Math.PI) * 0.05)
        if (s >= 1) { v.pop = undefined; v.mesh.scale.setScalar(1) }
      }
      switch (v.state) {
        case 'parked': this.stepParked(v, simDt); break
        case 'depart': this.stepDepart(v, simDt); break
        case 'onRoad': this.stepOnRoad(v, simDt, metrics); break
        case 'exit': this.stepExit(v, simDt); break
        case 'atStop': this.stepAtStop(v, simDt); break
        case 'stranded': this.stepStranded(v, simDt); break
      }
      if (++calls > 600) break
    }
    // second pass for metrics that depend on redStopped set during stepping
    // (metrics were updated inside stepOnRoad)
    this.lastMetrics = {
      onRoad: metrics.onRoad,
      stoppedLong: metrics.stoppedLong,
      worstBlocked: metrics.worstBlocked,
      avgSpeedKmh: metrics.onRoad ? (metrics.sumSpeed / metrics.onRoad) * 3.6 : 0,
      flow: metrics.onRoad ? Math.max(0, Math.min(100, (metrics.sumSpeed / metrics.onRoad / 8.6) * 100)) : 100,
      jamPressure: false,
    }
    const m = this.lastMetrics
    m.jamPressure = (m.onRoad >= 4 && m.stoppedLong / m.onRoad >= 0.58) ||
      (m.onRoad >= 2 && m.onRoad < 4 && m.stoppedLong === m.onRoad && m.worstBlocked > 5) ||
      (m.onRoad === 1 && m.stoppedLong === 1 && m.worstBlocked > 12)
  }

  stepParked(v, dt) {
    if (v.kind === 'bus') return
    v.timer -= dt
    if (v.timer > 0) return
    if (v.mode === 'idle') {
      this.tryStartIdleTrip(v)
    } else if (v.mode === 'atDest') {
      this.tryStartReturnTrip(v)
    }
  }

  stepDepart(v, dt) {
    const g = v.departGeom
    if (!g) { this.placeParked(v, 'idle'); return }
    const rem = g.len - v.departS
    // check first road edge capacity when close
    let stopGap = Infinity
    if (v.route && v.route.length >= 2) {
      const tail = this.edgeTail(EKEY(v.route[0], v.route[1]))
      if (tail) stopGap = rem + tail.s - (v.len + tail.len) / 2 - 0.15
    }
    // smooth arrival profile: slow down near the end but never stall short of the road
    const target = clamp(Math.sqrt(2 * 2.8 * Math.max(0, rem)) + 0.45, 0.55, 4.2)
    const a = target > v.v ? 3.5 : -4.5
    v.v = Math.max(0, Math.min(target, v.v + a * dt))
    if (stopGap < 1.2) v.v = Math.max(0, v.v - Math.max(5.0, v.v * 3.0) * dt)
    if (stopGap < 0.08) { v.v = 0; return }
    v.departS += v.v * dt
    if (v.departS >= g.len) {
      v.departS = g.len
      if (!v.route || !v.route.length) { this.placeParked(v, 'idle'); return }
      if (v.route.length <= 1) {
        // origin and destination share the same road cell
        v.state = 'exit'; v.exitS = 0; v.v = Math.min(v.v, 3.0)
        return
      }
      const eKey = EKEY(v.route[0], v.route[1])
      if (!this.outgoing(v.route[0]).some(t => t.v === v.route[1])) { this.replanAfterNetworkChange(v); return }
      const tail = this.edgeTail(eKey)
      if (tail && tail.s - (v.len + tail.len) / 2 < 0.1) { v.v = 0; return }
      v.state = 'onRoad'; v.edgeIndex = 0; v.s = 0; v.v = Math.min(v.v, 3.2)
      this.enterEdge(v, v.route[0], v.route[1])
    } else {
      const p = cubicPoint(g, v.departS / g.len)
      const tg = cubicTangent(g, v.departS / g.len)
      this.setMeshPose(v, p.x, p.z, Math.atan2(tg.x, tg.z))
    }
  }

  stepExit(v, dt) {
    const g = v.exitGeom
    if (!g) { this.finishParking(v); return }
    if (v.exitS >= g.len) { this.finishParking(v); return }
    const rem = g.len - v.exitS
    const target = clamp(Math.sqrt(2 * 2.6 * Math.max(0, rem)) + 0.4, 0.5, 3.4)
    const a = target > v.v ? 3.0 : -5.0
    v.v = Math.max(0, Math.min(target, v.v + a * dt))
    v.exitS += v.v * dt
    if (v.exitS >= g.len) {
      this.finishParking(v)
      return
    }
    const p = cubicPoint(g, v.exitS / g.len)
    const tg = cubicTangent(g, v.exitS / g.len)
    this.setMeshPose(v, p.x, p.z, Math.atan2(tg.x, tg.z))
  }

  finishParking(v) {
    v.slotBuildingId = v.targetSlotBuildingId
    v.slotIndex = v.targetSlotIndex
    v.v = 0
    const b = this.game.buildings.get(v.slotBuildingId)
    if (!b) {
      // destination disappeared in the meantime: fall back home if possible
      const home = this.game.buildings.get(v.homeId)
      if (home) { v.slotBuildingId = home.id; v.slotIndex = v.homeSlotIndex; this.placeParked(v, 'idle'); v.timer = 4; v.destId = null }
      else { v.state = 'stranded'; v.strandedTimer = 10 }
      return
    }
    if (v.slotBuildingId === v.homeId) {
      v.slotBuildingId = v.homeId
      v.slotIndex = v.homeSlotIndex
      v.destId = null
      v.targetSlotBuildingId = null
      v.timer = (5.0 + Math.random() * 8.5) / Math.max(0.2, this.game.getTripFactor())
      this.placeParked(v, 'idle')
    } else {
      v.timer = 5.0 + Math.random() * 5.0
      this.placeParked(v, 'atDest')
    }
  }

  stepStranded(v, dt) {
    v.strandedTimer -= dt
    if (v.strandedTimer <= 0) {
      v.strandedTimer = 2.5
      this.replanAfterNetworkChange(v)
    }
  }

  stepAtStop(v, dt) {
    if (!this.stops.length) { v.timer = 2; return }
    if (!v.stopNode) { this.initBusAtStop(v, 0); return }
    v.timer -= dt
    if (v.timer <= 0) this.planNextBusLeg(v)
  }

  setMeshPose(v, x, z, yaw) {
    v.mesh.position.set(x, ROAD_Y, z)
    v.mesh.rotation.y = yaw
    v.meshYaw = yaw
  }

  stepOnRoad(v, dt, metrics) {
    const edge = v.edge
    if (!edge) {
      // should not happen, try repair
      this.leaveEdge(v)
      v.state = 'stranded'; v.strandedTimer = 0.5
      return
    }
    const route = v.route
    const i = v.edgeIndex
    const hasNext = i + 1 < route.length - 1
    const nextKey = hasNext ? EKEY(route[i + 1], route[i + 2]) : null

    // ---- leader detection
    let gap = Infinity
    const arr = this.occupancy.get(v.edgeKey)
    if (arr) {
      for (let k = 0; k < arr.length; k++) {
        const o = arr[k]
        if (o === v) continue
        if (o.s > v.s + 0.02) {
          const g = o.s - v.s - (o.len + v.len) / 2
          if (g < gap) gap = g
        }
      }
    }
    if (hasNext && edge.len - v.s < 4.2) {
      const tail = this.edgeTail(nextKey)
      if (tail && tail !== v) {
        const g = (edge.len - v.s) + tail.s - (v.len + tail.len) / 2
        if (g < gap) gap = g
      }
    }

    // ---- free speed
    const isBus = v.kind === 'bus'
    let free = isBus ? BUS_BASE_SPEED : CAR_BASE_SPEED
    if (edge.turnLimit < free) free = edge.turnLimit
    const targetRoad = this.roadAt(Math.floor(edge.targetCell / COLS), edge.targetCell % COLS)
    if (targetRoad) {
      const sign = this.signs.get(edge.targetCell)
      if (sign && SIGN_LIMITS[sign]) free = Math.min(free, isBus ? Math.max(SIGN_LIMITS[sign] * 0.85, 6) : SIGN_LIMITS[sign])
    }
    if (edge.len - v.s < 2.0 && hasNext) {
      const ne = this.edge(route[i + 1], route[i + 2])
      if (ne.turnLimit < free) free = Math.max(4.5, ne.turnLimit)
    }

    // ---- traffic signal
    v.redStopped = false
    const remaining = edge.len - v.s
    if (this.signalCell(edge.targetCell)) {
      const st = this.signalState(edge.targetCell, edge.axis)
      const stopDist = remaining - v.len / 2 - 0.22
      let mustStop = false
      if (st === 'red') mustStop = stopDist > -0.3
      else if (st === 'yellow') mustStop = stopDist > Math.max(1.2, (v.v * v.v) / 6.0) - 0.2
      if (mustStop) {
        const g = Math.max(-0.05, stopDist - 0.25)
        if (g < gap) gap = g
        if (v.v < 0.6 && stopDist < 2.0) v.redStopped = true
      }
    }

    // ---- IDM-ish longitudinal control
    const aMax = isBus ? 1.55 : 2.35
    const bComf = isBus ? 2.5 : 3.0
    const T = isBus ? 1.25 : 0.95
    const s0 = isBus ? 0.85 : 0.62
    let acc = aMax * (1 - Math.pow(v.v / Math.max(free, 1.2), 4))
    if (gap < 45) {
      const desired = s0 + Math.max(0, v.v * T)
      acc -= aMax * Math.pow(desired / Math.max(gap, 0.06), 2)
    }
    if (gap < 0.1) { acc = -Math.max(bComf * 2.0, v.v * 12); v.v = 0 }
    else acc = Math.max(-bComf * 2.4, Math.min(aMax, acc))
    const prevV = v.v
    v.v = Math.max(0, Math.min(free * 1.04, v.v + acc * dt))
    // Snap to a full stop only when braking, never while accelerating from rest
    // (otherwise small frame steps would keep vehicles frozen at v = 0 forever).
    if (acc < 0 && v.v < 0.08) v.v = 0

    // ---- move
    v.s += v.v * dt
    if (v.s >= edge.len) {
      if (hasNext) {
        const ne = this.edge(route[i + 1], route[i + 2])
        if (!this.outgoing(route[i + 1]).some(t => t.v === route[i + 2])) { this.replanAfterNetworkChange(v); return }
        const tail = this.edgeTail(nextKey)
        const gapAtEntry = tail ? tail.s - (v.len + tail.len) / 2 : Infinity
        if (gapAtEntry > 0.12) {
          this.leaveEdge(v)
          v.edgeIndex = i + 1
          v.s = Math.max(0, Math.min(v.s - edge.len, gapAtEntry - 0.16))
          this.enterEdge(v, route[v.edgeIndex], route[v.edgeIndex + 1])
        } else {
          v.s = edge.len - 0.004
          v.v = 0
        }
      } else {
        // reached the final node of the route
        if (isBus) {
          this.arriveBusAtStop(v, route[route.length - 1])
        } else {
          this.leaveEdge(v)
          v.state = 'exit'
          v.exitS = Math.max(0, v.s - edge.len)
          v.v = Math.min(v.v, 3.2)
        }
      }
    }
    if (v.state === 'onRoad' && v.edge) {
      const eNow = v.edge
      const t = Math.max(0, Math.min(1, v.s / eNow.len))
      const p = cubicPoint(eNow, t)
      const tg = cubicTangent(eNow, t)
      this.setMeshPose(v, p.x, p.z, Math.atan2(tg.x, tg.z))
    }

    // ---- metrics
    if (v.state === 'onRoad') {
      metrics.onRoad++
      metrics.sumSpeed += v.v
      if (v.v < 0.45 && !v.redStopped) v.blockedTime += dt
      else if (v.v > 0.9) v.blockedTime = Math.max(0, v.blockedTime - dt * 2.5)
      if (v.blockedTime > 3.0) metrics.stoppedLong++
      if (v.blockedTime > metrics.worstBlocked) metrics.worstBlocked = v.blockedTime
    } else {
      v.blockedTime = 0
    }
  }

  /* ------------------------------ network edits ------------------------------ */

  markNetworkChanged() {
    this.outCache.clear()
    this.needReplan = true
  }

  routeCellsValid(route) {
    if (!route || route.length < 2) return false
    for (let i = 0; i < route.length; i++) {
      const d = decNode(route[i])
      const road = this.roadAt(d.r, d.c)
      if (!road || d.lane >= lanesForDir(road.lanes, d.dir)) return false
    }
    for (let i = 0; i < route.length - 1; i++) {
      if (!this.outgoing(route[i]).some(t => t.v === route[i + 1])) return false
    }
    return true
  }

  replanAfterNetworkChange(v) {
    if (v.state === 'parked' || v.state === 'atStop') return
    if (v.kind === 'bus') { this.replanBus(v); return }
    let target, slotIdx
    if (v.mode === 'toHome') {
      target = this.game.buildings.get(v.homeId)
      slotIdx = v.homeSlotIndex
      if (target && (!target.slots || slotIdx >= target.slots.length)) slotIdx = 0
    } else {
      target = this.game.buildings.get(v.targetSlotBuildingId || v.destId)
      slotIdx = v.targetSlotIndex
      if (!target || !target.slots || slotIdx >= target.slots.length || this.game.adjacentRoadCells(target).length === 0) {
        target = this.game.buildings.get(v.destId)
        slotIdx = Math.min(v.targetSlotIndex, (target?.slots?.length || 1) - 1)
      }
      if (!target || !this.game.adjacentRoadCells(target).length) {
        target = this.game.buildings.get(v.homeId)
        slotIdx = v.homeSlotIndex
        v.mode = 'toHome'
      }
    }
    if (!target) { this.strandVehicle(v); return }
    const goalCells = this.game.adjacentRoadCells(target).map(c => c.cellKey)
    if (!goalCells.length) { this.strandVehicle(v); return }

    if (v.state === 'stranded') {
      // The car is parked-in-place on the map. Find the road cell under it (or the nearest road cell)
      // and try to resume its trip once the network allows it.
      const pos = v.mesh.position
      const cr = Math.max(0, Math.min(ROWS - 1, Math.round(pos.z / CELL + (ROWS - 1) / 2)))
      const cc = Math.max(0, Math.min(COLS - 1, Math.round(pos.x / CELL + (COLS - 1) / 2)))
      const candidates = []
      if (this.roadAt(cr, cc)) candidates.push(key(cr, cc))
      for (const d of DIRS) if (this.roadAt(cr + d.dz, cc + d.dx)) candidates.push(key(cr + d.dz, cc + d.dx))
      const homeB = this.game.buildings.get(v.homeId)
      if (!candidates.length && homeB) { for (const adj of this.game.adjacentRoadCells(homeB)) candidates.push(adj.cellKey); this.leaveEdge(v) }
      for (const ck of candidates) {
        const st = this.startNodesAtCell(ck)
        const route = this.findRoute(st.nodes, st.bias, goalCells)
        if (route && route.length) {
          this.leaveEdge(v)
          v.targetSlotBuildingId = target.id; v.targetSlotIndex = slotIdx; v.destId = target.id
          v.mode = target.id === v.homeId ? 'toHome' : 'toDest'
          if (route.length === 1) this.startCarMovingFrom(v, route, target, slotIdx)
          else this.startCarMovingFrom(v, route, target, slotIdx)
          v.v = Math.min(prevSpeed(v), 4)
          return
        }
      }
      v.strandedTimer = 2.5
      return
    }

    if (v.state === 'onRoad' && v.route && v.route.length) {
      const cur = v.route[v.edgeIndex], nxt = v.route[v.edgeIndex + 1]
      const edgeOk = nxt != null && this.outgoing(cur).some(t => t.v === nxt)
      if (edgeOk) {
        const starts = { nodes: [nxt], bias: [0] }
        const suffix = this.findRoute(starts.nodes, starts.bias, goalCells)
        if (suffix && suffix.length) {
          v.route = [cur, ...suffix]
          v.edgeIndex = 0
          v.targetSlotBuildingId = target.id
          v.targetSlotIndex = slotIdx
          v.destId = target.id
          v.exitGeom = this.buildExitGeom(suffix[suffix.length - 1], target, slotIdx)
          // occupancy of the current edge remains valid
          return
        }
      }
      // fall through: restart from the nearest current node
      const curCell = cellOfNode(cur)
      const oldS = v.s
      this.leaveEdge(v)
      const starts = this.startNodesAtCell(curCell)
      let route = this.findRoute(starts.nodes, starts.bias, goalCells)
      if (!route) {
        // try the next cell on the old route if it is still a road
        if (nxt != null) {
          const s2 = this.startNodesAtCell(cellOfNode(nxt))
          route = this.findRoute(s2.nodes, s2.bias, goalCells)
        }
      }
      if (route && route.length) {
        v.targetSlotBuildingId = target.id; v.targetSlotIndex = slotIdx; v.destId = target.id
        this.startCarMovingFrom(v, route, target, slotIdx)
        if (v.state === 'onRoad') v.v = Math.min(prevSpeed(v), 4)
        return
      }
      // no route at all: stay in place as stranded
      v.edgeKey = null; v.edge = null; v.state = 'stranded'; v.v = 0; v.strandedTimer = 2.5
      return
    }

    if (v.state === 'depart') {
      const origin = this.game.buildings.get(v.slotBuildingId)
      if (origin) {
        const starts = this.startNodesForBuildings([origin])
        const route = this.findRoute(starts.nodes, starts.bias, goalCells)
        if (route && route.length) {
          v.targetSlotBuildingId = target.id; v.targetSlotIndex = slotIdx; v.destId = target.id
          v.mode = target.id === v.homeId ? 'toHome' : 'toDest'
          v.route = route
          v.exitGeom = this.buildExitGeom(route[route.length - 1], target, slotIdx)
          v.departGeom = this.buildDepartGeom(origin, v.slotIndex, route[0])
          v.departS = 0; v.edgeIndex = 0; v.v = 0
          return
        }
        // abort trip and park again
        this.placeParked(v, 'idle')
        v.destId = null; v.targetSlotBuildingId = null; v.timer = 4 + Math.random() * 3
        return
      }
      this.strandVehicle(v); return
    }

    if (v.state === 'exit') {
      const b = this.game.buildings.get(v.targetSlotBuildingId)
      if (b && b.slots && v.targetSlotIndex < b.slots.length) {
        v.exitGeom = this.buildExitGeom(v.route[v.route.length - 1], b, v.targetSlotIndex)
        return
      }
      // target removed: restart from last route node
      const last = v.route && v.route.length ? v.route[v.route.length - 1] : null
      if (last != null) {
        const starts = { nodes: [last], bias: [0] }
        const route = this.findRoute(starts.nodes, starts.bias, goalCells)
        if (route && route.length) {
          v.targetSlotBuildingId = target.id; v.targetSlotIndex = slotIdx; v.destId = target.id
          this.startCarMovingFrom(v, route, target, slotIdx)
          return
        }
      }
      this.strandVehicle(v)
    }
  }

  strandVehicle(v) {
    this.leaveEdge(v)
    v.state = 'stranded'
    v.v = 0
    v.strandedTimer = 2.5
    v.blockedTime = 0
  }

  replanBus(v) {
    if (v.state === 'atStop') return
    // keep current edge if possible, otherwise restart from current cell
    if (v.state === 'onRoad' && v.route) {
      const cur = v.route[v.edgeIndex], nxt = v.route[v.edgeIndex + 1]
      const targetCell = v.targetStopCell
      if (nxt != null && this.outgoing(cur).some(t => t.v === nxt) && targetCell != null && this.roadAt(Math.floor(targetCell / COLS), targetCell % COLS)) {
        const suffix = this.findRoute([nxt], [0], [targetCell])
        if (suffix && suffix.length) {
          v.route = [cur, ...suffix]
          v.edgeIndex = 0
          return
        }
      }
      const curCell = cellOfNode(cur)
      this.leaveEdge(v)
      const stops = this.stops
      if (stops.length >= 2) {
        const targetIdx = v.nextStopIndex % stops.length
        const tc = stops[targetIdx]
        const starts = this.startNodesAtCell(curCell)
        const route = this.findRoute(starts.nodes, starts.bias, [tc])
        if (route && route.length > 1) {
          v.route = route; v.edgeIndex = 0; v.s = 0; v.v = 0; v.targetStopCell = tc; v.targetStopIdx = targetIdx
          v.state = 'onRoad'; this.enterEdge(v, route[0], route[1])
          return
        }
      }
      v.state = 'stranded'; v.v = 0; v.strandedTimer = 2.5; v.edge = null; v.edgeKey = null
      return
    }
    if (v.state === 'stranded') {
      if (v.strandedTimer <= 0) {
        const stops = this.stops
        const pos = v.mesh.position
        const cell = { r: Math.max(0, Math.min(ROWS - 1, Math.round(pos.z / CELL + (ROWS - 1) / 2))), c: Math.max(0, Math.min(COLS - 1, Math.round(pos.x / CELL + (COLS - 1) / 2))) }
        let startCell = key(cell.r, cell.c)
        if (!this.roadAt(cell.r, cell.c) && stops.length) startCell = stops[v.targetStopIdx % stops.length]
        if (stops.length >= 2 && this.roadAt(Math.floor(startCell / COLS), startCell % COLS)) {
          const targetIdx = v.nextStopIndex % stops.length
          const tc = stops[targetIdx]
          const starts = this.startNodesAtCell(startCell)
          const route = this.findRoute(starts.nodes, starts.bias, [tc])
          if (route && route.length > 1) {
            v.route = route; v.edgeIndex = 0; v.s = 0; v.v = 0; v.targetStopCell = tc; v.targetStopIdx = targetIdx
            v.state = 'onRoad'; this.enterEdge(v, route[0], route[1]); v.strandedTimer = 2.5
            return
          }
        }
        v.strandedTimer = 2.5
      }
    }
  }

  /* ------------------------------ animation helpers ------------------------------ */

  animateSmoke(t, groups) {
    for (const grp of groups) {
      const puffs = grp.userData.smokePuffs
      if (!puffs) continue
      for (const p of puffs) {
        const s = p.userData.smoke
        const ph = (t * 0.16 + s.phase) % 1
        p.position.x = s.baseX + ph * 3.4 + Math.sin(ph * 9 + s.idx) * 0.28
        p.position.y = s.baseY + ph * 8.5
        p.position.z = s.baseZ - ph * 1.4 + Math.cos(ph * 7 + s.idx) * 0.25
        const sc = 0.5 + ph * 2.3
        p.scale.set(sc, sc * 0.85, sc)
        s.mat.opacity = 0.52 * (1 - ph) * Math.min(1, ph * 6)
      }
    }
  }

  /* ------------------------------ persistence ------------------------------ */

  getRecords() {
    const cars = []
    for (const v of this.vehicles) {
      if (v.kind !== 'car') continue
      cars.push({ homeId: v.homeId, homeSlotIndex: v.homeSlotIndex, variant: v.variant, color: v.color })
    }
    const buses = this.vehicles.filter(v => v.kind === 'bus').length
    return { cars, buses }
  }
}

function prevSpeed(v) { return v.v || 3 }
