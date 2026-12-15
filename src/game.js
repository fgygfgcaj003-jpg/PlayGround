import * as THREE from 'three'
import {
  ROWS, COLS, CELL, MODES, BUILDINGS, BUILDING_ORDER, ROAD_COST, ROAD_UPGRADE_COST, BRIDGE_COST,
  ROUNDABOUT_COST, SIGN_COST, BUS_STOP_COST, BUS_COST, SIGN_SPEEDS, SIGN_LIMITS, LANE_NAMES,
  BUDGET_PERIOD, JAM_LIMIT, MAX_CARS_SAVE_VERSION, DIRS, formatMoney,
} from './constants.js'
import { key, rowOf, colOf, inBounds, cellToWorld, worldToCell, footprintCells, footprintCenterWorld, isRiverCell } from './grid.js'
import { buildBuilding, buildSign, buildBusStopMarker, buildRoundaboutIsland } from './buildings.js'
import { buildRoadsGroup, buildFootprintMarker } from './roads.js'
import { signTexture, busStopTexture, rng } from './textures.js'
import { TrafficSystem } from './traffic.js'
import { loadSaves, saveGame, deleteSave, getSave } from './save.js'

const DISPOSE_MAT_KEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap']

function disposeObject(root) {
  root.traverse(o => {
    if (o.isMesh) {
      if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose()
      const mats = Array.isArray(o.material) ? o.material : [o.material]
      for (const m of mats) {
        if (!m) continue
        if (m.userData && m.userData.sharedMaterial) continue
        m.dispose()
      }
    }
  })
}

const uid = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

export class Game {
  constructor(world) {
    this.world = world
    this.listeners = {}
    this.mode = 'lobby'
    this.modeId = 'sandbox'
    this.saveId = null
    this.cityName = 'Новый город'
    this.createdAt = Date.now()
    this.money = 0
    this.population = 0
    this.income = 0
    this.roads = new Map()
    this.buildings = new Map()
    this.cellToBuilding = new Map()
    this.signs = new Map()
    this.busStops = []
    this.roundaboutCenters = new Set()
    this.nextBuildingId = 1
    this.smokeGroups = []
    this.traffic = null
    this.cityRoot = null
    this.roadGroup = null
    this.buildingGroup = null
    this.propGroup = null
    this.roundGroup = null
    this.ghostRoot = null
    this.marker = null
    this.ghost = null
    this.ghostType = null
    this.hover = null
    this.hoverScreen = { x: 0, y: 0 }
    this.tool = { kind: 'inspect' }
    this.roadLanes = 3
    this.signSpeed = 50
    this.rotation = 0
    this.selectedBuildingId = null
    this.unlockedSet = new Set()
    this.unlockNoticeReady = false

    this.simSpeed = 1
    this.paused = false
    this.gameOver = false
    this.jamTimer = 0
    this.cycleTimer = 0
    this.flow = 100
    this.avgSpeedKmh = 0
    this.metrics = { onRoad: 0, stoppedLong: 0, jamPressure: false, worstBlocked: 0, flow: 100, avgSpeedKmh: 0 }
    this.stats = { trips: 0, budgetTicks: 0, budgetEarned: 0, playTime: 0, buildingsBuilt: 0, roadsBuilt: 0 }
    this.drag = null
    this.saveDirty = false
    this.saveCooldown = 0
    this.hudPulse = { budget: 0, money: 0 }

    this.loadDemo()
  }

  emit(type, payload) {
    const fn = this.listeners[type]
    if (fn) fn(payload)
  }

  defOf(type) { return BUILDINGS[type] }

  /* ====================================================================== */
  /* City setup / teardown                                                  */
  /* ====================================================================== */

  clearWorldCity() {
    if (this.traffic) {
      for (const v of this.traffic.vehicles) this.world.scene.remove(v.mesh)
      this.traffic.vehicles.length = 0
    }
    if (this.cityRoot) {
      this.world.scene.remove(this.cityRoot)
      disposeObject(this.cityRoot)
    }
    this.cityRoot = new THREE.Group()
    this.cityRoot.name = 'city'
    this.world.scene.add(this.cityRoot)
    this.roadGroup = new THREE.Group(); this.cityRoot.add(this.roadGroup)
    this.buildingGroup = new THREE.Group(); this.cityRoot.add(this.buildingGroup)
    this.propGroup = new THREE.Group(); this.cityRoot.add(this.propGroup)
    this.roundGroup = new THREE.Group(); this.cityRoot.add(this.roundGroup)
    this.ghostRoot = new THREE.Group(); this.cityRoot.add(this.ghostRoot)
    this.marker = buildFootprintMarker()
    this.cityRoot.add(this.marker)
    this.ghost = null; this.ghostType = null
    this.smokeGroups = []
    this.roads.clear(); this.buildings.clear(); this.cellToBuilding.clear(); this.signs.clear()
    this.busStops = []
    this.roundaboutCenters.clear()
    this.nextBuildingId = 1
    this.selectedBuildingId = null
    this.hover = null
    this.drag = null
    this.ghostMats = []
  }

  createRecord(type, r, c, rot = 0, id = null, seed = null) {
    const def = BUILDINGS[type]
    if (!def) throw new Error('Unknown building ' + type)
    return {
      id: id ?? this.nextBuildingId++, type, r, c, w: def.w, h: def.h, rot: rot & 3,
      seed: seed ?? Math.floor(Math.random() * 90000) + 100,
      connected: false, slots: [], mesh: null,
    }
  }

  addBuildingVisual(b) {
    const mesh = buildBuilding(b.type, { seed: b.seed })
    const ctr = footprintCenterWorld(b.r, b.c, b.w, b.h)
    mesh.position.set(ctr.x, 0, ctr.z)
    mesh.rotation.y = b.rot * Math.PI / 2
    mesh.userData.buildingId = b.id
    b.mesh = mesh
    b.slots = (mesh.userData.slots || []).map(s => ({ x: s.x, z: s.z, yaw: s.yaw || 0 }))
    this.buildingGroup.add(mesh)
    for (const k of footprintCells(b.r, b.c, b.w, b.h)) this.cellToBuilding.set(k, b.id)
    if (mesh.userData.smokePuffs) this.smokeGroups.push(mesh)
  }

  setupStarterTown() {
    this.roads.clear(); this.buildings.clear(); this.cellToBuilding.clear(); this.signs.clear()
    this.busStops = []; this.roundaboutCenters.clear(); this.nextBuildingId = 1; this.smokeGroups = []
    this.removeChildren(this.buildingGroup); this.removeChildren(this.propGroup); this.removeChildren(this.roundGroup)

    const road = (r, c, lanes) => {
      this.roads.set(key(r, c), { r, c, lanes, bridge: isRiverCell(r, c) })
    }
    // main avenue across the river to the eastern farmlands
    for (let c = 6; c <= 37; c++) {
      const lanes = c >= 10 && c <= 25 ? 3 : 2
      road(19, c, lanes)
    }
    // north loop
    for (let r = 9; r <= 19; r++) road(r, 14, 2)
    for (let c = 9; c <= 21; c++) road(12, c, 2)
    for (let r = 12; r <= 19; r++) road(r, 21, 2)
    // south loop
    for (let r = 19; r <= 30; r++) road(r, 14, 2)
    for (let c = 9; c <= 21; c++) road(26, c, 2)

    this.signs.set(key(19, 13), 50)
    this.signs.set(key(19, 23), 70)

    const starter = [
      ['house3', 18, 8, 0],
      ['house2', 18, 10, 0],
      ['shop', 18, 12, 0],
      ['cottage', 18, 16, 0],
      ['cottage', 18, 18, 0],
      ['khrushchevka', 17, 27, 0],
      ['factory', 24, 9, 0],
      ['farm', 17, 35, 0],
      ['cottage', 18, 23, 0],
      ['cottage', 18, 25, 0],
      ['house2', 27, 16, 2],
    ]
    for (const [type, r, c, rot] of starter) {
      const b = this.createRecord(type, r, c, rot)
      this.buildings.set(b.id, b)
      this.addBuildingVisual(b)
    }

    this.refreshRoads()
    this.refreshProps()
    this.refreshRoundabouts()
    this.recalcCity({ silent: true, starter: true })
    this.refreshDecor()
    this.unlockedSet = new Set(BUILDING_ORDER.filter(t => this.isUnlocked(t, true)))
    this.unlockNoticeReady = false
    this.hover = null; this.drag = null; this.selectedBuildingId = null
    this.tool = { kind: 'inspect' }
    this.updateHoverVisuals()
  }

  removeChildren(group) {
    if (!group) return
    for (let i = group.children.length - 1; i >= 0; i--) {
      const ch = group.children[i]
      group.remove(ch)
      disposeObject(ch)
    }
  }

  initTrafficForCurrentCity() {
    this.traffic = new TrafficSystem(this)
    for (const b of this.buildings.values()) {
      if (b.type === 'cottage' || b.type === 'house2' || b.type === 'house3' || b.type === 'khrushchevka' || b.type === 'stalinka' || b.type === 'megapolis') {
        this.traffic.addHomeCars(b)
      }
    }
  }

  loadDemo() {
    this.mode = 'lobby'
    this.modeId = 'sandbox'
    this.saveId = null
    this.cityName = 'Демо-город'
    this.gameOver = false; this.paused = false; this.simSpeed = 1
    this.jamTimer = 0; this.cycleTimer = 0
    this.money = MODES.sandbox.money; this.flow = 100; this.avgSpeedKmh = 0
    this.stats = { trips: 0, budgetTicks: 0, budgetEarned: 0, playTime: 0, buildingsBuilt: 0, roadsBuilt: 0 }
    this.clearWorldCity()
    this.setupStarterTown()
    this.initTrafficForCurrentCity()
    this.world.setLobbyCamera()
  }

  startNewGame(modeId, name) {
    const mode = MODES[modeId] || MODES.challenge
    this.mode = 'game'
    this.modeId = mode.id
    this.saveId = uid()
    this.cityName = (name || '').trim() || (mode.id === 'challenge' ? 'Новый мегаполис' : 'Город мечты')
    this.createdAt = Date.now()
    this.money = mode.money
    this.income = 0; this.population = 0; this.flow = 100; this.avgSpeedKmh = 0
    this.gameOver = false; this.paused = false; this.simSpeed = 1
    this.jamTimer = 0; this.cycleTimer = 0
    this.metrics = { onRoad: 0, stoppedLong: 0, jamPressure: false, worstBlocked: 0, flow: 100, avgSpeedKmh: 0 }
    this.stats = { trips: 0, budgetTicks: 0, budgetEarned: 0, playTime: 0, buildingsBuilt: 0, roadsBuilt: 0 }
    this.roadLanes = 3; this.signSpeed = 50; this.rotation = 0
    this.clearWorldCity()
    this.setupStarterTown()
    // one step of population unlocks should not spam notifications on start
    this.unlockedSet = new Set(BUILDING_ORDER.filter(t => this.isUnlocked(t, true)))
    this.initTrafficForCurrentCity()
    this.world.setGameCamera(true)
    this.updateHoverVisuals()
    this.saveNow()
    this.emit('enterGame')
  }

  exitToLobby() {
    this.saveNow()
    this.listeners = { ...this.listeners }
    this.loadDemo()
    this.emit('enterLobby')
  }

  restartGame() {
    const modeId = this.modeId
    this.startNewGame(modeId, this.cityName)
  }

  loadSavedGame(id) {
    const data = getSave(id)
    if (!data) return false
    this.mode = 'game'
    this.modeId = MODES[data.modeId] ? data.modeId : 'challenge'
    this.saveId = data.id
    this.cityName = data.name || 'Мой город'
    this.createdAt = data.createdAt || Date.now()
    this.money = data.money ?? MODES[this.modeId].money
    this.jamTimer = data.jamTimer || 0
    this.cycleTimer = data.cycleTimer || 0
    this.stats = { trips: 0, budgetTicks: 0, budgetEarned: 0, playTime: 0, buildingsBuilt: 0, roadsBuilt: 0, ...(data.stats || {}) }
    this.gameOver = false; this.paused = false; this.simSpeed = 1
    this.roadLanes = 3; this.signSpeed = 50; this.rotation = 0
    this.clearWorldCity()
    // restore roads
    for (const rc of data.roads || []) {
      if (!inBounds(rc.r, rc.c)) continue
      this.roads.set(key(rc.r, rc.c), { r: rc.r, c: rc.c, lanes: [2, 3, 4].includes(rc.lanes) ? rc.lanes : 2, bridge: !!rc.bridge })
    }
    for (const k of data.roundaboutCenters || []) {
      if (Number.isFinite(k)) this.roundaboutCenters.add(k)
    }
    // signs
    for (const pair of data.signs || []) {
      const k = Number(pair[0]); if (this.roads.has(k) && SIGN_SPEEDS.includes(pair[1])) this.signs.set(k, pair[1])
    }
    this.busStops = (data.busStops || []).filter(k => this.roads.has(k))
    // buildings
    let maxId = 0
    for (const rb of data.buildings || []) {
      const def = BUILDINGS[rb.type]; if (!def) continue
      const b = this.createRecord(rb.type, rb.r, rb.c, rb.rot || 0, rb.id, rb.seed)
      b.connected = false
      this.buildings.set(b.id, b)
      this.addBuildingVisual(b)
      if (b.id > maxId) maxId = b.id
    }
    this.nextBuildingId = Math.max(maxId + 1, data.nextBuildingId || 1)
    this.refreshRoads(true)
    this.refreshProps()
    this.refreshRoundabouts()
    this.recalcCity({ silent: true })
    this.unlockedSet = new Set(BUILDING_ORDER.filter(t => this.isUnlocked(t, true)))
    this.unlockNoticeReady = true
    this.refreshDecor()
    this.traffic = new TrafficSystem(this)
    const rec = data.traffic || {}
    for (const c of rec.cars || []) {
      this.traffic.addCarRecord(c, { quiet: true })
    }
    for (let i = 0; i < (rec.buses || 0); i++) this.traffic.addBus()
    this.hover = null; this.drag = null
    this.world.setGameCamera(true)
    this.updateHoverVisuals()
    this.saveDirty = false
    this.emit('enterGame')
    return true
  }

  /* ====================================================================== */
  /* Grid helpers                                                           */
  /* ====================================================================== */

  buildingAtCell(r, c) {
    if (!inBounds(r, c)) return null
    const id = this.cellToBuilding.get(key(r, c))
    return id != null ? this.buildings.get(id) || null : null
  }

  roadAtCell(r, c) {
    if (!inBounds(r, c)) return null
    return this.roads.get(key(r, c)) || null
  }

  adjacentRoadCells(b) {
    const own = new Set(footprintCells(b.r, b.c, b.w, b.h))
    const out = [], seen = new Set()
    for (const k of own) {
      const r = rowOf(k), c = colOf(k)
      for (const d of DIRS) {
        const nr = r + d.dz, nc = c + d.dx
        if (!inBounds(nr, nc)) continue
        const nk = key(nr, nc)
        if (own.has(nk) || seen.has(nk)) continue
        if (this.roads.has(nk)) { seen.add(nk); out.push({ cellKey: nk, r: nr, c: nc }) }
      }
    }
    return out
  }

  getSlotWorld(b, idx) {
    const slot = b.slots && b.slots[idx] ? b.slots[idx] : { x: 0, z: 0, yaw: 0 }
    const ctr = footprintCenterWorld(b.r, b.c, b.w, b.h)
    const th = b.rot * Math.PI / 2
    const cos = Math.cos(th), sin = Math.sin(th)
    return {
      x: ctr.x + slot.x * cos + slot.z * sin,
      z: ctr.z - slot.x * sin + slot.z * cos,
      yaw: th + (slot.yaw || 0),
    }
  }

  getTripFactor() {
    const stops = this.busStops.length
    if (stops < 2 || !this.traffic) return 1
    const buses = this.traffic.vehicles.filter(v => v.kind === 'bus').length
    return Math.max(0.62, 1 - 0.07 * buses)
  }

  getBusCount() {
    return this.traffic ? this.traffic.vehicles.filter(v => v.kind === 'bus').length : 0
  }

  /* ====================================================================== */
  /* Economy, unlocks and connections                                       */
  /* ====================================================================== */

  isUnlocked(type, ignoreSet = false) {
    const def = BUILDINGS[type]
    if (!def) return false
    if (def.category !== 'home') return true
    return this.population >= (def.unlockPop || 0)
  }

  recalcCity({ silent = false, starter = false } = {}) {
    let pop = 0, income = 0
    for (const b of this.buildings.values()) {
      const def = BUILDINGS[b.type]
      b.connected = this.adjacentRoadCells(b).length > 0
      if (def.category === 'home') {
        pop += def.pop || 0
        income += def.income || 0
      } else if (b.connected) {
        income += def.income || 0
      }
    }
    this.population = pop
    this.income = Math.round(income)
    if (!starter) {
      for (const type of BUILDING_ORDER) {
        const def = BUILDINGS[type]
        if (def.category !== 'home') continue
        const nowUnlocked = pop >= (def.unlockPop || 0)
        if (nowUnlocked && !this.unlockedSet.has(type)) {
          this.unlockedSet.add(type)
          if (!silent && this.unlockNoticeReady && this.mode === 'game') {
            this.emit('notify', { text: `Открыто новое жильё: ${def.name}!`, kind: 'unlock' })
          }
        } else if (!nowUnlocked) {
          this.unlockedSet.delete(type)
        }
      }
      this.unlockedSet.add('cottage')
      if (this.mode === 'game') this.unlockNoticeReady = true
    }
  }

  refreshDecor() {
    const occ = new Set()
    for (const k of this.roads.keys()) occ.add(k)
    for (const b of this.buildings.values()) for (const k of footprintCells(b.r, b.c, b.w, b.h)) occ.add(k)
    for (const k of this.roundaboutCenters) occ.add(k)
    this.world.updateOccupied(occ)
  }

  refreshRoads(silent = false) {
    if (this.roadGroup) {
      this.cityRoot.remove(this.roadGroup)
      disposeObject(this.roadGroup)
    }
    this.roadGroup = buildRoadsGroup(this.roads)
    this.cityRoot.add(this.roadGroup)
  }

  refreshProps() {
    if (this.propGroup) {
      this.cityRoot.remove(this.propGroup)
      disposeObject(this.propGroup)
    }
    this.propGroup = new THREE.Group()
    for (const [k, kmh] of this.signs) {
      const rc = this.roads.get(k)
      if (!rc) continue
      const p = cellToWorld(rc.r, rc.c)
      const sign = buildSign(kmh, signTexture(kmh))
      // stand on a curb corner, facing the typical camera direction
      const vertical = !!(this.roads.get(key(rc.r - 1, rc.c)) || this.roads.get(key(rc.r + 1, rc.c))) && !(this.roads.get(key(rc.r, rc.c - 1)) || this.roads.get(key(rc.r, rc.c + 1)))
      if (vertical) sign.position.set(p.x + 2.08, 0.14, p.z - 1.6)
      else sign.position.set(p.x - 1.7, 0.14, p.z + 2.1)
      sign.rotation.y = 0.55
      this.propGroup.add(sign)
    }
    for (const k of this.busStops) {
      const rc = this.roads.get(k)
      if (!rc) continue
      const p = cellToWorld(rc.r, rc.c)
      const marker = buildBusStopMarker(busStopTexture())
      const vertical = !!(this.roads.get(key(rc.r - 1, rc.c)) || this.roads.get(key(rc.r + 1, rc.c))) && !(this.roads.get(key(rc.r, rc.c - 1)) || this.roads.get(key(rc.r, rc.c + 1)))
      if (vertical) {
        marker.position.set(p.x + 2.19, 0.14, p.z + 0.55)
        marker.rotation.y = Math.PI / 2
      } else {
        marker.position.set(p.x - 0.45, 0.14, p.z + 2.19)
        marker.rotation.y = 0
      }
      this.propGroup.add(marker)
    }
    this.cityRoot.add(this.propGroup)
  }

  refreshRoundabouts() {
    if (this.roundGroup) {
      this.cityRoot.remove(this.roundGroup)
      disposeObject(this.roundGroup)
    }
    this.roundGroup = new THREE.Group()
    for (const k of this.roundaboutCenters) {
      const island = buildRoundaboutIsland()
      const p = cellToWorld(rowOf(k), colOf(k))
      island.position.set(p.x, 0.0, p.z)
      this.roundGroup.add(island)
    }
    this.cityRoot.add(this.roundGroup)
  }

  /* ====================================================================== */
  /* Tool evaluation                                                        */
  /* ====================================================================== */

  currentToolFootprint(r, c) {
    switch (this.tool.kind) {
      case 'building': {
        const def = BUILDINGS[this.tool.type]
        return def ? { r, c, w: def.w, h: def.h } : { r, c, w: 1, h: 1 }
      }
      case 'roundabout':
        return { r: r - 1, c: c - 1, w: 3, h: 3, center: true }
      default:
        return { r, c, w: 1, h: 1 }
    }
  }

  buildingValidAt(type, r, c) {
    const def = BUILDINGS[type]
    for (let rr = r; rr < r + def.h; rr++) for (let cc = c; cc < c + def.w; cc++) {
      if (!inBounds(rr, cc)) return { ok: false, reason: 'За границей города' }
      if (isRiverCell(rr, cc)) return { ok: false, reason: 'Нельзя строить в реке' }
      if (this.cellToBuilding.has(key(rr, cc))) return { ok: false, reason: 'Клетка уже занята' }
      const rk = key(rr, cc)
      if (this.roads.has(rk)) return { ok: false, reason: 'Здесь проходит дорога' }
      if (this.roundaboutCenters.has(rk)) return { ok: false, reason: 'Здесь развязка' }
    }
    return { ok: true }
  }

  hasVisitors(buildingId) {
    if (!this.traffic) return false
    for (const v of this.traffic.vehicles) {
      if (v.kind !== 'car' || v.homeId === buildingId) continue
      if ((v.state === 'parked' || v.state === 'exit' || v.state === 'depart') && (v.slotBuildingId === buildingId || v.targetSlotBuildingId === buildingId)) return true
      if (v.state === 'onRoad' && v.targetSlotBuildingId === buildingId) return true
      if (v.state === 'stranded' && v.targetSlotBuildingId === buildingId) return true
    }
    return false
  }

  roundaboutCandidates(r, c) {
    if (r < 1 || c < 1 || r > ROWS - 2 || c > COLS - 2) return null
    const cells = []
    for (let rr = r - 1; rr <= r + 1; rr++) for (let cc = c - 1; cc <= c + 1; cc++) {
      const k = key(rr, cc)
      if (isRiverCell(rr, cc)) return null
      if (this.cellToBuilding.has(k)) return null
      if (this.roundaboutCenters.has(k)) return null
      cells.push({ r: rr, c: cc, k })
    }
    return cells
  }

  evalToolAt(r, c, tool = this.tool) {
    const kind = tool.kind
    if (!inBounds(r, c)) return { ok: false, title: '', meta: '', reason: 'За границей города' }
    const k = key(r, c)
    const road = this.roads.get(k)

    if (kind === 'inspect') {
      const b = this.buildingAtCell(r, c)
      if (b) {
        const def = BUILDINGS[b.type]
        const extra = def.category === 'home' ? `Жителей: ${def.pop} · машин: ${def.cars}` : `${def.category === 'shop' ? 'Магазин' : def.category === 'factory' ? 'Завод' : 'Ферма'} · ${b.connected ? 'подключено к дороге' : 'нет подъезда!'}`
        return { ok: true, title: def.name, meta: extra, clickable: true, building: b }
      }
      if (this.roundaboutCenters.has(k)) return { ok: true, title: 'Кольцевая развязка', meta: 'Круговое движение · 2 полосы', clickable: true }
      if (road) {
        const tags = [LANE_NAMES[road.lanes] + (road.bridge ? ' · мост' : '')]
        if (this.signs.has(k)) tags.push(`знак ${this.signs.get(k)} км/ч`)
        if (this.busStops.includes(k)) tags.push('остановка')
        return { ok: true, title: road.bridge ? 'Мост' : 'Дорога', meta: tags.join(' · '), clickable: true }
      }
      if (isRiverCell(r, c)) return { ok: true, title: 'Река', meta: 'Постройте здесь мост', clickable: true }
      return { ok: true, title: 'Свободная земля', meta: 'Выберите инструмент внизу', clickable: true }
    }

    if (kind === 'road') {
      if (isRiverCell(r, c)) return { ok: false, title: 'Дорога', meta: '', reason: 'Нужен мост' }
      if (this.cellToBuilding.has(k)) return { ok: false, title: 'Дорога', meta: '', reason: 'Клетка занята зданием' }
      if (this.roundaboutCenters.has(k)) return { ok: false, title: 'Дорога', meta: '', reason: 'Здесь развязка' }
      if (road) {
        if (road.lanes === this.roadLanes) return { ok: false, title: 'Дорога', meta: '', reason: `Уже ${LANE_NAMES[road.lanes]}` }
        if (road.lanes > this.roadLanes) return { ok: false, title: 'Дорога', meta: '', reason: 'Нельзя сузить дорогу здесь — используйте снос' }
        const cost = ROAD_UPGRADE_COST[this.roadLanes] - ROAD_UPGRADE_COST[road.lanes]
        if (this.money < cost) return { ok: false, title: 'Расширение дороги', meta: formatMoney(cost), reason: 'Недостаточно средств' }
        return { ok: true, title: 'Расширение дороги', meta: `${formatMoney(cost)} · до ${LANE_NAMES[this.roadLanes]}`, cost }
      }
      const cost = ROAD_COST[this.roadLanes]
      if (this.money < cost) return { ok: false, title: 'Дорога', meta: formatMoney(cost), reason: 'Недостаточно средств' }
      return { ok: true, title: 'Дорога', meta: `${formatMoney(cost)} · ${LANE_NAMES[this.roadLanes]}`, cost }
    }

    if (kind === 'bridge') {
      const title = 'Мост'
      if (!isRiverCell(r, c)) return { ok: false, title, meta: '', reason: 'Мост строится только через реку' }
      if (this.cellToBuilding.has(k)) return { ok: false, title, meta: '', reason: 'Клетка занята' }
      if (road) {
        if (road.lanes >= this.roadLanes) return { ok: false, title, meta: '', reason: `Мост уже ${LANE_NAMES[road.lanes]}` }
        const cost = BRIDGE_COST[this.roadLanes] - BRIDGE_COST[road.lanes]
        if (this.money < cost) return { ok: false, title, meta: formatMoney(cost), reason: 'Недостаточно средств' }
        return { ok: true, title: 'Расширение моста', meta: `${formatMoney(cost)} · до ${LANE_NAMES[this.roadLanes]}`, cost }
      }
      const cost = BRIDGE_COST[this.roadLanes]
      if (this.money < cost) return { ok: false, title, meta: formatMoney(cost), reason: 'Недостаточно средств' }
      return { ok: true, title: 'Мост', meta: `${formatMoney(cost)} · ${LANE_NAMES[this.roadLanes]}`, cost }
    }

    if (kind === 'widen') {
      if (!road) return { ok: false, title: 'Расширение дорог', meta: '', reason: 'Выберите дорогу для расширения' }
      if (road.lanes >= this.roadLanes) return { ok: false, title: 'Расширение дорог', meta: '', reason: `Уже ${LANE_NAMES[road.lanes]}` }
      let cost = ROAD_UPGRADE_COST[this.roadLanes] - ROAD_UPGRADE_COST[road.lanes]
      if (road.bridge) cost = BRIDGE_COST[this.roadLanes] - BRIDGE_COST[road.lanes]
      if (this.money < cost) return { ok: false, title: 'Расширение', meta: formatMoney(cost), reason: 'Недостаточно средств' }
      return { ok: true, title: 'Расширение дороги', meta: `${formatMoney(cost)} · ${LANE_NAMES[road.lanes]} → ${LANE_NAMES[this.roadLanes]}`, cost }
    }

    if (kind === 'roundabout') {
      const title = 'Кольцевая развязка'
      if (this.money < ROUNDABOUT_COST) return { ok: false, title, meta: formatMoney(ROUNDABOUT_COST), reason: 'Недостаточно средств' }
      const cells = this.roundaboutCandidates(r, c)
      if (!cells) return { ok: false, title, meta: '', reason: 'Нужна площадка 3×3 без зданий и воды' }
      return { ok: true, title, meta: formatMoney(ROUNDABOUT_COST), cost: ROUNDABOUT_COST, cells }
    }

    if (kind === 'sign') {
      const title = `Знак «${this.signSpeed} км/ч»`
      if (!road) return { ok: false, title, meta: '', reason: 'Знак ставится у дороги' }
      if (this.signs.get(k) === this.signSpeed) return { ok: false, title, meta: '', reason: 'Такой знак уже установлен' }
      const cost = this.signs.has(k) ? 50 : SIGN_COST
      if (this.money < cost) return { ok: false, title, meta: formatMoney(cost), reason: 'Недостаточно средств' }
      return { ok: true, title, meta: `${formatMoney(cost)} · ограничение ${this.signSpeed} км/ч`, cost }
    }

    if (kind === 'busstop') {
      const title = 'Автобусная остановка'
      if (!road) return { ok: false, title, meta: '', reason: 'Остановка ставится на дорогу' }
      if (road.bridge) return { ok: false, title, meta: '', reason: 'На мосту остановку не сделать' }
      if (this.busStops.includes(k)) return { ok: false, title, meta: '', reason: 'Здесь уже есть остановка' }
      if (this.busStops.length >= 12) return { ok: false, title, meta: '', reason: 'Достигнут лимит остановок (12)' }
      if (this.money < BUS_STOP_COST) return { ok: false, title, meta: formatMoney(BUS_STOP_COST), reason: 'Недостаточно средств' }
      return { ok: true, title, meta: formatMoney(BUS_STOP_COST), cost: BUS_STOP_COST }
    }

    if (kind === 'building') {
      const type = tool.type
      const def = BUILDINGS[type]
      const title = def.name
      if (!this.isUnlocked(type)) return { ok: false, title, meta: `${def.unlockPop} жителей`, reason: `Откроется при населении ${def.unlockPop}` }
      if (this.money < def.cost) return { ok: false, title, meta: formatMoney(def.cost), reason: 'Недостаточно средств' }
      const v = this.buildingValidAt(type, r, c)
      if (!v.ok) return { ok: false, title, meta: formatMoney(def.cost), reason: v.reason }
      return { ok: true, title, meta: `${formatMoney(def.cost)}${def.pop ? ` · +${def.pop} жителей` : ''}`, cost: def.cost }
    }

    if (kind === 'bulldoze') {
      const b = this.buildingAtCell(r, c)
      if (b) {
        const def = BUILDINGS[b.type]
        const refund = Math.floor(def.cost * 0.5)
        if (this.hasVisitors(b.id)) return { ok: false, title: `Снести: ${def.short}`, meta: '', reason: 'В здании ещё машины — подождите' }
        return { ok: true, title: `Снести: ${def.name}`, meta: `Возврат ${formatMoney(refund)}`, refund, building: b }
      }
      if (this.roundaboutCenters.has(k)) {
        return { ok: true, title: 'Снести кольцевую развязку', meta: `Возврат ${formatMoney(Math.floor(ROUNDABOUT_COST * 0.25))}`, refund: Math.floor(ROUNDABOUT_COST * 0.25), roundabout: k }
      }
      if (this.signs.has(k)) return { ok: true, title: 'Убрать знак', meta: 'Бесплатно', refund: 0, sign: k }
      const stopIdx = this.busStops.indexOf(k)
      if (stopIdx >= 0) return { ok: true, title: 'Убрать остановку', meta: 'Бесплатно', refund: 0, stop: k }
      if (road) {
        const refund = road.bridge ? Math.floor(BRIDGE_COST[road.lanes] * 0.25) : Math.floor(ROAD_COST[road.lanes] * 0.25)
        return { ok: true, title: road.bridge ? 'Снести мост' : 'Снести дорогу', meta: `Возврат ${formatMoney(refund)}`, refund, road: k }
      }
      return { ok: false, title: '', meta: '', reason: 'Здесь нечего сносить' }
    }

    return { ok: false, title: '', meta: '', reason: '' }
  }

  /* ====================================================================== */
  /* Tool execution                                                        */
  /* ====================================================================== */

  selectTool(tool) {
    if (tool.kind === 'widen' && this.roadLanes < 3) this.roadLanes = 3
    this.tool = { ...tool }
    if (tool.kind !== 'building') this.rotation = 0
    this.selectedBuildingId = null
    this.emit('toolChanged', this.tool)
    this.emit('inspect', null)
    this.updateGhost()
    this.updateHoverVisuals()
  }

  cancelTool() {
    if (this.tool.kind !== 'inspect') {
      this.selectTool({ kind: 'inspect' })
      return true
    }
    return false
  }

  setRoadLanes(n) {
    this.roadLanes = n
    if (this.tool.kind === 'widen' && n < 3) this.roadLanes = 3
    this.updateGhost()
    this.updateHoverVisuals()
    this.emit('toolChanged', this.tool)
  }

  setSignSpeed(n) {
    this.signSpeed = n
    this.updateHoverVisuals()
    this.emit('toolChanged', this.tool)
  }

  rotateTool() {
    if (this.tool.kind === 'building') {
      this.rotation = (this.rotation + 1) & 3
      this.updateGhost()
      this.updateHoverVisuals()
    }
  }

  applyToolAt(r, c, { fromDrag = false } = {}) {
    const ev = this.evalToolAt(r, c)
    if (!ev.ok) {
      if (!fromDrag && ev.reason) this.emit('notify', { text: ev.reason, kind: 'warn' })
      return false
    }
    const k = key(r, c)
    switch (this.tool.kind) {
      case 'inspect': {
        const b = this.buildingAtCell(r, c)
        this.selectedBuildingId = b ? b.id : null
        this.emit('inspect', b || null)
        return true
      }
      case 'road': {
        const existing = this.roads.get(k)
        this.money -= ev.cost
        if (existing) existing.lanes = this.roadLanes
        else this.roads.set(k, { r, c, lanes: this.roadLanes, bridge: false })
        this.stats.roadsBuilt++
        this.commitInfrastructure({ roads: true })
        return true
      }
      case 'bridge': {
        const existing = this.roads.get(k)
        this.money -= ev.cost
        if (existing) { existing.lanes = this.roadLanes; existing.bridge = true }
        else { this.roads.set(k, { r, c, lanes: this.roadLanes, bridge: true }); this.stats.roadsBuilt++ }
        this.commitInfrastructure({ roads: true })
        return true
      }
      case 'widen': {
        const existing = this.roads.get(k)
        if (!existing) return false
        this.money -= ev.cost
        existing.lanes = this.roadLanes
        this.commitInfrastructure({ roads: true })
        return true
      }
      case 'roundabout': {
        if (!ev.cells) return false
        this.money -= ROUNDABOUT_COST
        for (const cell of ev.cells) {
          if (cell.r === r && cell.c === c) {
            this.roads.delete(cell.k); this.signs.delete(cell.k)
            const idx = this.busStops.indexOf(cell.k); if (idx >= 0) this.busStops.splice(idx, 1)
            this.roundaboutCenters.add(cell.k)
          } else {
            this.roads.set(cell.k, { r: cell.r, c: cell.c, lanes: 2, bridge: false })
          }
        }
        this.stats.roadsBuilt += 8
        this.commitInfrastructure({ roads: true, roundabouts: true })
        this.emit('notify', { text: 'Кольцевая развязка построена', kind: 'success' })
        return true
      }
      case 'sign': {
        this.money -= ev.cost
        this.signs.set(k, this.signSpeed)
        this.refreshProps(); this.refreshDecor()
        if (this.tool.signSpeed !== this.signSpeed) { /* noop */ }
        this.afterMutation()
        return true
      }
      case 'busstop': {
        this.money -= ev.cost
        this.busStops.push(k)
        this.refreshProps()
        this.traffic.markNetworkChanged()
        if (this.busStops.length === 2) this.emit('notify', { text: 'Маршрут готов! Купите автобус, чтобы разгрузить трафик.', kind: 'success' })
        else this.emit('notify', { text: `Остановка №${this.busStops.length} добавлена в маршрут`, kind: 'success' })
        this.afterMutation()
        return true
      }
      case 'building': {
        const type = this.tool.type
        const def = BUILDINGS[type]
        const b = this.createRecord(type, r, c, this.rotation)
        this.money -= def.cost
        this.buildings.set(b.id, b)
        this.addBuildingVisual(b)
        this.stats.buildingsBuilt++
        this.recalcCity()
        if (this.traffic) {
          if (def.category === 'home') this.traffic.addHomeCars(b)
          this.traffic.markNetworkChanged()
          this.emit('notify', { text: `${def.name} построен${b.connected ? '' : ' — нужна дорога!'}`, kind: b.connected ? 'success' : 'warn' })
        }
        this.refreshDecor()
        this.afterMutation()
        return true
      }
      case 'bulldoze': {
        if (ev.building) {
          const b = ev.building
          if (this.traffic) this.traffic.removeHomeCars(b.id)
          this.buildingGroup.remove(b.mesh)
          disposeObject(b.mesh)
          this.buildings.delete(b.id)
          for (const ck of footprintCells(b.r, b.c, b.w, b.h)) this.cellToBuilding.delete(ck)
          this.money += ev.refund
          this.smokeGroups = this.smokeGroups.filter(g => g !== b.mesh)
          if (this.selectedBuildingId === b.id) { this.selectedBuildingId = null; this.emit('inspect', null) }
          this.recalcCity()
          this.traffic?.markNetworkChanged()
          this.refreshDecor()
          this.emit('notify', { text: `${BUILDINGS[b.type].short} снесён · возврат ${formatMoney(ev.refund)}`, kind: 'info' })
          this.afterMutation()
          return true
        }
        if (ev.roundabout != null) {
          const ck = ev.roundabout
          const cr = rowOf(ck), cc = colOf(ck)
          const toRemove = [ck]
          for (let rr = cr - 1; rr <= cr + 1; rr++) for (let c2 = cc - 1; c2 <= cc + 1; c2++) {
            if (rr === cr && c2 === cc) continue
            toRemove.push(key(rr, c2))
          }
          for (const kk of toRemove) {
            this.roads.delete(kk); this.signs.delete(kk)
            const idx = this.busStops.indexOf(kk); if (idx >= 0) this.busStops.splice(idx, 1)
          }
          this.roundaboutCenters.delete(ck)
          this.money += ev.refund
          this.commitInfrastructure({ roads: true, roundabouts: true })
          return true
        }
        if (ev.sign != null) {
          this.signs.delete(ev.sign)
          this.refreshProps(); this.afterMutation()
          return true
        }
        if (ev.stop != null) {
          const idx = this.busStops.indexOf(ev.stop)
          if (idx >= 0) this.busStops.splice(idx, 1)
          this.refreshProps(); this.traffic.markNetworkChanged(); this.afterMutation()
          return true
        }
        if (ev.road != null) {
          const rc = this.roads.get(ev.road)
          this.roads.delete(ev.road)
          this.signs.delete(ev.road)
          const idx = this.busStops.indexOf(ev.road); if (idx >= 0) this.busStops.splice(idx, 1)
          this.money += ev.refund
          this.commitInfrastructure({ roads: true, roundaboutRemoved: rc })
          return true
        }
        return false
      }
    }
    return false
  }

  commitInfrastructure({ roads = false, roundabouts = false } = {}) {
    if (roads) this.refreshRoads()
    if (roundabouts) this.refreshRoundabouts()
    this.refreshProps()
    this.refreshDecor()
    this.recalcCity()
    if (this.traffic) this.traffic.markNetworkChanged()
    if (this.selectedBuildingId != null) {
      const b = this.buildings.get(this.selectedBuildingId)
      if (!b) { this.selectedBuildingId = null; this.emit('inspect', null) }
      else this.emit('inspect', b)
    }
    this.afterMutation()
  }

  afterMutation() {
    this.saveDirty = true
    this.saveCooldown = 0.35
    this.updateHoverVisuals()
    this.emit('stateChanged')
  }

  buyBus() {
    if (this.mode !== 'game') return false
    if (this.busStops.length < 2) {
      this.emit('notify', { text: 'Сначала поставьте минимум 2 автобусные остановки', kind: 'warn' })
      return false
    }
    if (this.money < BUS_COST) {
      this.emit('notify', { text: 'Недостаточно средств на автобус', kind: 'warn' })
      return false
    }
    this.money -= BUS_COST
    this.traffic.addBus()
    this.traffic.markNetworkChanged()
    const factor = Math.round((1 - this.getTripFactor()) * 100)
    this.emit('notify', { text: `Автобус вышел на маршрут · поездок на машинах −${factor}%`, kind: 'success' })
    this.afterMutation()
    return true
  }

  removeBusStopAt(k) {
    const idx = this.busStops.indexOf(k)
    if (idx >= 0) this.busStops.splice(idx, 1)
  }

  sellSelectedBuilding() {
    if (this.selectedBuildingId == null) return
    const b = this.buildings.get(this.selectedBuildingId)
    if (!b) return
    const ev = this.evalToolAt(b.r, b.c, { kind: 'bulldoze' })
    if (!ev.ok) {
      this.emit('notify', { text: ev.reason || 'Нельзя снести здание', kind: 'warn' })
      return
    }
    const prevTool = this.tool
    this.tool = { kind: 'bulldoze' }
    this.applyToolAt(b.r, b.c)
    this.tool = prevTool
    this.updateHoverVisuals()
  }

  /* ====================================================================== */
  /* Hover, marker, ghost preview                                           */
  /* ====================================================================== */

  groundPointAt(clientX, clientY, planeY = 0.1) {
    const rect = this.world.canvas.getBoundingClientRect()
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1
    const ray = new THREE.Raycaster()
    ray.setFromCamera(new THREE.Vector2(nx, ny), this.world.camera)
    const origin = ray.ray.origin, dir = ray.ray.direction
    if (Math.abs(dir.y) < 1e-5) return null
    const t = (planeY - origin.y) / dir.y
    if (t < 0) return null
    return { x: origin.x + dir.x * t, z: origin.z + dir.z * t }
  }

  setHoverFromClient(clientX, clientY) {
    if (this.mode !== 'game') { this.hover = null; this.hoverScreen = { x: clientX, y: clientY }; this.updateHoverVisuals(); return }
    const p = this.groundPointAt(clientX, clientY, 0.1)
    this.hoverScreen = { x: clientX, y: clientY }
    if (!p) { this.hover = null; this.updateHoverVisuals(); return }
    const { r, c } = worldToCell(p.x, p.z)
    if (!inBounds(r, c)) { this.hover = null; this.updateHoverVisuals(); return }
    if (!this.hover || this.hover.r !== r || this.hover.c !== c) {
      this.hover = { r, c }
      this.updateHoverVisuals()
    } else {
      this.updateHoverVisuals({ tooltipOnly: true })
    }
  }

  clearHover() {
    this.hover = null
    this.updateHoverVisuals()
  }

  updateGhost() {
    const type = this.tool.kind === 'building' ? this.tool.type : null
    if (type !== this.ghostType) {
      if (this.ghost) {
        this.ghostRoot.remove(this.ghost)
        disposeObject(this.ghost)
        this.ghost = null
      }
      this.ghostType = type
      this.ghostMats = []
      if (type) {
        try {
          const g = buildBuilding(type, { seed: 4242 })
          g.traverse(o => {
            if (!o.isMesh) return
            o.castShadow = false; o.receiveShadow = false
            const mats = Array.isArray(o.material) ? o.material : [o.material]
            const cloned = mats.map(m => {
              const c = m.clone()
              c.transparent = true
              c.opacity = 0.62
              c.depthWrite = false
              c.userData = { ...(c.userData || {}), ghostBase: c.color.clone() }
              return c
            })
            o.material = Array.isArray(o.material) ? cloned : cloned[0]
            o.renderOrder = 5
            this.ghostMats.push(...cloned)
          })
          this.ghost = g
          this.ghostRoot.add(g)
        } catch (e) { console.warn('ghost error', e); this.ghost = null }
      }
    }
    if (!this.ghost) return
    if (!this.hover) { this.ghost.visible = false; return }
    const { r, c } = this.hover
    const def = BUILDINGS[this.tool.type]
    const ev = this.evalToolAt(r, c)
    const unlocked = this.isUnlocked(this.tool.type)
    this.ghost.visible = unlocked
    if (!unlocked) return
    const ctr = footprintCenterWorld(r, c, def.w, def.h)
    this.ghost.position.set(ctr.x, 0.02, ctr.z)
    this.ghost.rotation.y = this.rotation * Math.PI / 2
    const tint = ev.ok ? new THREE.Color(0x62e39a) : new THREE.Color(0xff5a5a)
    for (const m of this.ghostMats) {
      const base = m.userData?.ghostBase || new THREE.Color(0xffffff)
      m.color.copy(base).lerp(tint, ev.ok ? 0.3 : 0.58)
      m.opacity = ev.ok ? 0.64 : 0.5
    }
  }

  updateHoverVisuals(opts = {}) {
    if (!this.marker) return
    if (this.mode !== 'game' || !this.hover) {
      this.marker.visible = false
      if (this.ghost) this.ghost.visible = false
      this.emit('hover', null)
      return
    }
    const { r, c } = this.hover
    const ev = this.evalToolAt(r, c)
    const fp = this.currentToolFootprint(r, c)
    let cx, cz, w, h
    if (this.tool.kind === 'building') {
      const ctr = footprintCenterWorld(fp.r, fp.c, fp.w, fp.h)
      cx = ctr.x; cz = ctr.z; w = fp.w * CELL; h = fp.h * CELL
    } else if (this.tool.kind === 'roundabout') {
      const p = cellToWorld(r, c); cx = p.x; cz = p.z; w = 3 * CELL; h = 3 * CELL
    } else {
      const p = cellToWorld(r, c); cx = p.x; cz = p.z; w = CELL; h = CELL
    }
    // keep marker inside the plateau
    this.marker.visible = true
    this.marker.position.set(cx, 0.24, cz)
    const pad = this.tool.kind === 'inspect' ? 0.92 : 0.97
    this.marker.scale.set(w * pad, 1, h * pad)
    const col = this.tool.kind === 'inspect' ? 0x6ec8ff : ev.ok ? 0x51e08f : 0xff5757
    this.marker.userData.fillMat.color.setHex(col)
    this.marker.userData.lineMat.color.setHex(this.tool.kind === 'inspect' ? 0xcdeeff : ev.ok ? 0xb9ffd8 : 0xffc2c2)
    this.marker.userData.fillMat.opacity = this.tool.kind === 'inspect' ? 0.16 : 0.34
    if (this.tool.kind !== 'inspect' && ev.ok && ev.reason == null) {
      // marker fill is bright enough
    }
    this.updateGhost()
    if (this.ghost) {
      const showGhost = this.ghost.visible
      if (!showGhost) {
        // ghost update already handled visibility
      }
    }
    if (!opts.tooltipOnly) this.emit('hover', { ev, r, c, screen: this.hoverScreen })
    else this.emit('hover', { ev, r, c, screen: this.hoverScreen })
  }

  /* ====================================================================== */
  /* Drag interactions                                                      */
  /* ====================================================================== */

  isDragTool(kind = this.tool.kind) {
    return kind === 'road' || kind === 'bridge' || kind === 'widen' || kind === 'sign' || kind === 'bulldoze'
  }

  beginPrimaryAt(clientX, clientY) {
    if (this.mode !== 'game' || this.gameOver) return false
    this.setHoverFromClient(clientX, clientY)
    if (!this.hover) return false
    const { r, c } = this.hover
    const ok = this.applyToolAt(r, c)
    if (ok && this.isDragTool() && this.tool.kind === 'road' || ok && this.isDragTool() && this.tool.kind !== 'inspect') {
      this.drag = { kind: this.tool.kind, lastKey: key(r, c), button: 0 }
    }
    return ok
  }

  continuePrimaryAt(clientX, clientY) {
    if (!this.drag || this.mode !== 'game') return
    this.setHoverFromClient(clientX, clientY)
    if (!this.hover) return
    const k = key(this.hover.r, this.hover.c)
    if (k === this.drag.lastKey) return
    this.drag.lastKey = k
    if (this.drag.kind !== this.tool.kind) return
    this.applyToolAt(this.hover.r, this.hover.c, { fromDrag: true })
  }

  endDrag() {
    this.drag = null
  }

  /* ====================================================================== */
  /* Simulation update                                                      */
  /* ====================================================================== */

  update(dt, elapsed) {
    const cdt = Math.min(dt, 0.05)
    if (this.mode === 'game') {
      const sp = this.paused || this.gameOver ? 0 : this.simSpeed
      if (sp > 0) {
        this.traffic.update(dt, sp)
        const simDt = cdt * sp
        this.stats.playTime += simDt
        this.cycleTimer += simDt
        let guard = 0
        while (this.cycleTimer >= BUDGET_PERIOD && guard++ < 4) {
          this.cycleTimer -= BUDGET_PERIOD
          this.collectBudget()
        }
        // smooth metrics
        const m = this.traffic.lastMetrics
        const k = 1 - Math.exp(-cdt * sp * 2.2)
        this.flow += (m.flow - this.flow) * k
        this.avgSpeedKmh += (m.avgSpeedKmh - this.avgSpeedKmh) * k
        this.metrics = { ...m }
        if (!MODES[this.modeId].endless) {
          if (m.jamPressure) this.jamTimer = Math.min(JAM_LIMIT, this.jamTimer + simDt)
          else this.jamTimer = Math.max(0, this.jamTimer - simDt * 2.0)
          if (this.jamTimer >= JAM_LIMIT) this.triggerGameOver()
        } else {
          this.jamTimer = 0
        }
      }
      if (this.saveDirty) {
        this.saveCooldown -= dt
        if (this.saveCooldown <= 0) this.saveNow()
      }
    } else if (this.mode === 'lobby') {
      this.traffic.update(dt, 1)
    }
    if (this.traffic) this.traffic.animateSmoke(elapsed, this.smokeGroups)
  }

  collectBudget() {
    if (this.gameOver) return
    const inc = this.income
    this.money += inc
    this.stats.budgetTicks++
    this.stats.budgetEarned += inc
    this.hudPulse.budget = 1
    this.emit('budget', { income: inc })
    this.emit('stateChanged')
  }

  triggerGameOver() {
    if (this.gameOver) return
    this.gameOver = true
    this.paused = true
    this.simSpeed = 0
    const lostSaveId = this.saveId
    if (lostSaveId) deleteSave(lostSaveId)
    this.saveDirty = false
    this.emit('gameover', {
      cityName: this.cityName, population: this.population, money: this.money,
      stats: { ...this.stats }, time: this.stats.playTime,
    })
  }

  /* ====================================================================== */
  /* Persistence                                                            */
  /* ====================================================================== */

  serialize() {
    const rec = this.traffic ? this.traffic.getRecords() : { cars: [], buses: 0 }
    return {
      version: MAX_CARS_SAVE_VERSION,
      id: this.saveId,
      name: this.cityName,
      modeId: this.modeId,
      createdAt: this.createdAt,
      updatedAt: Date.now(),
      money: Math.round(this.money),
      population: this.population,
      income: this.income,
      jamTimer: this.jamTimer,
      cycleTimer: this.cycleTimer,
      stats: { ...this.stats },
      nextBuildingId: this.nextBuildingId,
      roads: Array.from(this.roads.values()).map(r => ({ r: r.r, c: r.c, lanes: r.lanes, bridge: !!r.bridge })),
      buildings: Array.from(this.buildings.values()).map(b => ({ id: b.id, type: b.type, r: b.r, c: b.c, rot: b.rot, seed: b.seed })),
      signs: Array.from(this.signs.entries()),
      busStops: [...this.busStops],
      roundaboutCenters: [...this.roundaboutCenters],
      traffic: rec,
    }
  }

  saveNow() {
    if (this.mode !== 'game' || this.gameOver || !this.saveId) return
    try {
      const data = this.serialize()
      saveGame(data)
      this.saveDirty = false
      this.saveCooldown = 4
    } catch (e) { console.warn('save failed', e) }
  }

  listSaves() { return loadSaves() }

  deleteSaveById(id) { return deleteSave(id) }
}
