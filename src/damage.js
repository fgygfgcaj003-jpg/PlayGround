import * as THREE from 'three'
import { VEHICLES, ENEMY, CREW_ROLES, MODULE_INFO } from './config.js'
import { clamp, distPointSegment, rand } from './utils.js'

const V3 = (x, y, z) => new THREE.Vector3(x, y, z)

function makeModule(id, points, r, repairDelay = 5, repairable = true, armorKind) {
  const pts = Array.isArray(points) ? points : [points]
  return { id, label: MODULE_INFO[id]?.label || id, short: MODULE_INFO[id]?.short || id, cond: 100, dead: false, points: pts, r, repairDelay, repairTimer: 0, repairable, armorKind }
}

// ---------------- Crew & module layouts (local space: +X right, +Y up, -Z forward) ----------------
export function initDamageModel(unit) {
  const isEnemy = unit.team === 'enemy'
  const kind = unit.kind
  unit.modules = {}; unit.crew = []
  const roleNames = CREW_ROLES[kind] || []
  const addCrew = (x, y, z, r = 0.55) => unit.crew.push({ role: roleNames[unit.crew.length] || 'Член экипажа', alive: true, local: V3(x, y, z), r })
  const mod = (...a) => { const m = makeModule(...a); unit.modules[m.id] = m }
  if (kind === 'tank' || kind === 'spaa') {
    const tank = kind === 'tank'
    if (tank) {
      addCrew(-0.55, 1.6, -2.3); addCrew(-0.5, 2.75, -0.25); addCrew(0.55, 2.75, 0.35); addCrew(-0.1, 2.7, 0.88, 0.6)
      mod('engine', V3(0, 1.9, 2.45), 1.35, 9)
      mod('transmission', V3(0, 1.55, 1.75), 0.72, 8)
      mod('fuel', V3(0, 1.65, -1.65), 1.05, 6)
      mod('ammo', V3(0, 2.5, 0.45), 1.02, 12)
      mod('gun', V3(0, 2.82, -1.55), 0.62, 9)
      mod('breech', V3(0, 2.72, -1.12), 0.55, 8)
      mod('turretDrive', V3(0, 2.55, -0.35), 0.8, 7)
      mod('optics', V3(0.62, 3.05, -1.6), 0.34, 5)
      mod('trackL', [V3(-1.66, 0.85, -2.8), V3(-1.66, 0.85, 0), V3(-1.66, 0.85, 2.8)], 0.62, 5, true, 'external')
      mod('trackR', [V3(1.66, 0.85, -2.8), V3(1.66, 0.85, 0), V3(1.66, 0.85, 2.8)], 0.62, 5, true, 'external')
    } else {
      addCrew(-0.5, 1.6, -2.0); addCrew(-0.42, 2.7, 0.12); addCrew(0.45, 2.7, 0.2); addCrew(0, 2.65, 0.78, 0.52)
      mod('engine', V3(0, 1.85, 2.05), 1.2, 9)
      mod('transmission', V3(0, 1.5, 1.45), 0.66, 8)
      mod('fuel', V3(0, 1.65, -1.7), 1.0, 6)
      mod('ammo', V3(0, 2.65, 0.55), 1.05, 12)
      mod('gun', V3(0, 2.62, -1.15), 0.62, 8)
      mod('breech', V3(0, 2.62, -0.75), 0.5, 8)
      mod('turretDrive', V3(0, 2.42, -0.1), 0.82, 7)
      mod('radar', V3(0, 3.05, 0.95), 0.78, 8)
      mod('optics', V3(0.5, 3.0, -0.2), 0.3, 5)
      mod('trackL', [V3(-1.42, 0.8, -2.5), V3(-1.42, 0.8, 0), V3(-1.42, 0.8, 2.5)], 0.56, 5, true, 'external')
      mod('trackR', [V3(1.42, 0.8, -2.5), V3(1.42, 0.8, 0), V3(1.42, 0.8, 2.5)], 0.56, 5, true, 'external')
    }
  } else if (kind === 'heli') {
    addCrew(0, 1.95, -2.55, 0.62); addCrew(0, 1.7, -1.75, 0.6)
    mod('pilot', V3(0, 1.9, -2.4), 0.6, 99, false)
    mod('engine', V3(0, 2.3, 0.7), 1.0, 14)
    mod('fuel', V3(0, 1.35, 0.6), 1.05, 8)
    mod('rotor', V3(0, 3.2, 0.1), 0.85, 99, false)
    mod('tailRotor', V3(isEnemy ? -0.34 : 0.34, 2.75, 7.75), 0.8, 99, false)
    mod('tail', [V3(0, 1.75, 3.6), V3(0, 1.9, 5.4), V3(0, 2.3, 7.0)], 0.85, 10)
    mod('weapons', V3(0, 1.25, -0.5), 0.95, 8)
  } else {
    addCrew(0, 0.9, isEnemy ? -2.35 : -2.5, 0.55)
    mod('pilot', V3(0, 0.88, isEnemy ? -2.35 : -2.5), 0.52, 99, false)
    mod('engine', [V3(0, -0.05, 1.2), V3(0, -0.05, 3.4)], 1.0, 14)
    mod('fuel', [V3(0, 0.0, -0.6), V3(0, 0.05, 0.7)], 1.0, 8)
    const wingX = isEnemy ? 3.3 : 4.0
    mod('wingL', [V3(-wingX, 0.15, 0.3), V3(-wingX - 2.1, 0.15, 0.45)], 1.45, 99, false)
    mod('wingR', [V3(wingX, 0.15, 0.3), V3(wingX + 2.1, 0.15, 0.45)], 1.45, 99, false)
    mod('tail', [V3(0, 0.5, 4.6), V3(0, 1.4, 5.0)], 1.25, 99, false)
    mod('weapons', [V3(-2.3, -0.5, 0.2), V3(2.3, -0.5, 0.2)], 0.8, 8)
  }
  unit.crewInitial = unit.crew.length
  unit.crewAlive = () => unit.crew.filter(c => c.alive)
  unit.crewCount = () => unit.crew.reduce((n, c) => n + (c.alive ? 1 : 0), 0)
  unit.mod = (id) => unit.modules[id]
  unit.modOk = (id) => !!unit.modules[id] && !unit.modules[id].dead
  unit.modCond = (id) => unit.modules[id]?.cond ?? 100
  unit.repairDelayMax = 0
  unit.fire = 0; unit.fireCharges = 2; unit.fireTick = 0; unit.fireTick2 = 0
  unit.ammoDetonation = 0; unit.doomed = null; unit.crewReplenishUsed = 0; unit.crewReplenishTimer = 0
  unit.damageLog = []
}

// ---------------- Armour model ----------------
function armorNormal(zone) {
  switch (zone) {
    case 'front': return V3(0, 0.48, -0.88)
    case 'lower': return V3(0, -0.18, -0.98)
    case 'side': return V3(1, 0, 0)
    case 'rear': return V3(0, 0.1, 1)
    case 'turretFront': return V3(0, 0.16, -0.99)
    case 'turretSide': return V3(1, 0, 0)
    case 'top': return V3(0, 1, 0)
  }
  return V3(0, 0, -1)
}

export function armorZone(unit, lx, ly, lz, ldy, isTurret = false) {
  const a = unit.armor
  if (ldy < -0.58) return { zone: 'top', thickness: a.top, label: 'Верхняя проекция' }
  const turretY = (unit.kind === 'tank' ? 2.2 : 2.08)
  if (ly > turretY || isTurret) {
    const frontish = lz < -0.75
    const fromSide = Math.abs(lx) > Math.abs(lz) * 0.92 && !frontish
    if (frontish) return { zone: 'turretFront', thickness: a.turretFront, label: 'Лоб башни' }
    if (lz > 1.4) return { zone: 'turretSide', thickness: a.turretSide * 0.72, label: 'Корма башни' }
    return { zone: 'turretSide', thickness: a.turretSide, label: 'Борт башни', sideX: Math.sign(lx) || 1 }
  }
  if (Math.abs(lz) >= Math.abs(lx) * 1.02) {
    if (lz < 0) {
      if (ly > 1.72) return { zone: 'front', thickness: a.front, label: 'Верхняя лобовая деталь' }
      return { zone: 'lower', thickness: a.lower, label: 'Нижняя лобовая деталь' }
    }
    return { zone: 'rear', thickness: a.rear, label: 'Кормовая проекция' }
  }
  return { zone: 'side', thickness: a.side, label: 'Борт корпуса', sideX: Math.sign(lx) || 1 }
}

function localDir(dir, yaw) {
  const c = Math.cos(yaw), s = Math.sin(yaw)
  return V3(dir.x * c - dir.z * s, dir.y, dir.x * s + dir.z * c)
}

// ---------------- Internal hit resolution ----------------
function damageModule(unit, id, dmg, out, isHeavy = false) {
  const m = unit.modules[id]; if (!m || m.dead) return
  m.cond = Math.max(0, m.cond - dmg); m.repairTimer = m.repairDelay
  if (m.cond <= 0) {
    m.dead = true
    out.destroyed.push(id)
    onModuleDestroyed(unit, m, out, isHeavy)
  } else out.damaged.push(id)
}

function killCrew(unit, idx, out, reason = 'осколки') {
  const c = unit.crew[idx]; if (!c || !c.alive) return
  c.alive = false; out.killed.push(idx); out.crewReasons.push(`${c.role}: ${reason}`)
}

function onModuleDestroyed(unit, m, out, isHeavy) {
  // returns nothing; sets unit-level consequences
  const k = unit.kind
  if (k === 'tank' || k === 'spaa') {
    if (m.id === 'ammo') { unit.ammoDetonation = Math.max(unit.ammoDetonation, isHeavy ? 1.4 : 2.2); out.ammo = true; out.critical = true }
    else if (m.id === 'fuel') { unit.fire = Math.max(unit.fire, 9); out.fire = true; out.critical = true }
    else if (m.id === 'engine') { unit.fire = Math.max(unit.fire, isHeavy ? 5 : 0); if (isHeavy) out.fire = true; out.critical = true }
    else if (m.id === 'gun' || m.id === 'breech' || m.id === 'turretDrive' || m.id === 'trackL' || m.id === 'trackR' || m.id === 'transmission') out.critical = true
  } else if (k === 'heli') {
    if (m.id === 'engine') { startFireIf(unit, 7, out, 0.65) }
    if (m.id === 'fuel') { unit.fire = Math.max(unit.fire, 8); out.fire = true; out.critical = true }
    if (m.id === 'tail') { out.critical = true; if (!unit.doomed) unit.doomed = { t: 1.8, reason: 'Потеря управления: разрушена хвостовая балка', crash: true } }
    if (m.id === 'rotor') { out.critical = true; if (!unit.doomed) unit.doomed = { t: 1.5, reason: 'Несущий винт разрушен', crash: true } }
    if (m.id === 'tailRotor') { out.critical = true; unit.tailRotorOut = true; m.dead = false; m.cond = 1; if (!unit.doomed) unit.doomed = { t: 5.5, reason: 'Рулевой винт повреждён', crash: true } }
    if (m.id === 'pilot') { out.critical = true }
  } else {
    if (m.id === 'engine') { out.critical = true; startFireIf(unit, 6, out, 0.5); unit.engineOut = true; if (!unit.doomed) unit.doomed = { t: 9, reason: 'Двигатель отказал', crash: false } }
    if (m.id === 'fuel') { unit.fire = Math.max(unit.fire, 8); out.fire = true; out.critical = true }
    if (m.id === 'wingL' || m.id === 'wingR') { out.critical = true; if (!unit.doomed) unit.doomed = { t: 1.7, reason: m.id === 'wingL' ? 'Левое крыло разрушено' : 'Правое крыло разрушено', crash: true } }
    if (m.id === 'tail') { out.critical = true; if (!unit.doomed) unit.doomed = { t: 1.6, reason: 'Хвостовое оперение разрушено', crash: true } }
    if (m.id === 'pilot') { out.critical = true }
  }
}
function startFireIf(unit, sec, out, chance) { if (Math.random() < chance) { unit.fire = Math.max(unit.fire, sec); out.fire = true } }

function crewSpall(unit, pathStart, dir, pathLen, light, out, count = 1) {
  const cands = []
  for (let i = 0; i < unit.crew.length; i++) {
    const c = unit.crew[i]; if (!c.alive) continue
    // distance to penetration line
    const d = pointLineDist(c.local, pathStart, dir, pathLen)
    if (d < c.r + light) cands.push({ i, d })
  }
  cands.sort((a, b) => a.d - b.d)
  for (let k = 0; k < Math.min(count, cands.length); k++) {
    if (Math.random() < 0.72) killCrew(unit, cands[k].i, out, light > 0.7 ? 'осколки брони' : 'прямое попадание')
  }
}
function pointLineDist(p, a, d, len) {
  const vx = p.x - a.x, vy = p.y - a.y, vz = p.z - a.z
  const t = clamp(vx * d.x + vy * d.y + vz * d.z, 0, len)
  return Math.hypot(vx - d.x * t, vy - d.y * t, vz - d.z * t)
}

function penetrateGround(unit, proj, lx, ly, lz, ldir, out) {
  const start = V3(lx, ly, lz)
  const dir = ldir.clone().normalize()
  const pathLen = 7.8
  const heavy = (proj.cat === 'shell' || proj.cat === 'missile' || proj.cat === 'rocket')
  const dmgBase = heavy ? 95 : (proj.heat ? 40 : 22)
  const spallR = heavy ? 0.95 : 0.45
  // collect modules hit along the path
  const hits = []
  for (const id in unit.modules) {
    const m = unit.modules[id]; if (m.dead) continue
    let best = 1e9
    for (const pt of m.points) {
      const vx = pt.x - start.x, vy = pt.y - start.y, vz = pt.z - start.z
      const t = vx * dir.x + vy * dir.y + vz * dir.z
      if (t < -0.6 || t > pathLen) continue
      const tc = clamp(t, 0, pathLen)
      const dist = Math.hypot(vx - dir.x * tc, vy - dir.y * tc, vz - dir.z * tc)
      const effR = m.r + spallR
      if (dist < effR) best = Math.min(best, Math.max(0, t - Math.sqrt(Math.max(0, effR * effR - dist * dist))))
    }
    if (best < 1e9) hits.push({ id, d: best })
  }
  hits.sort((a, b) => a.d - b.d)
  // main path modules get heavy damage; nearby ones lighter spall
  let order = 0
  for (const h of hits) {
    const m = unit.modules[h.id]
    let dmg = dmgBase * (heavy ? (order === 0 ? 1.15 : 0.8) : 0.9)
    if (h.id === 'trackL' || h.id === 'trackR') dmg *= heavy ? 1.3 : 0.55
    if (h.id === 'ammo') dmg *= 1.15
    damageModule(unit, h.id, dmg, out, heavy)
    order++
  }
  // crew in the spall cone
  if (heavy) {
    const cands = []
    for (let i = 0; i < unit.crew.length; i++) {
      const c = unit.crew[i]; if (!c.alive) continue
      const d = pointLineDist(c.local, start, dir, pathLen)
      if (d < c.r + 0.9) cands.push({ i, d })
    }
    cands.sort((a, b) => a.d - b.d)
    // closest crew is usually hit, plus a random chance for second
    if (cands.length) killCrew(unit, cands[0].i, out, 'осколки брони')
    if (cands.length > 1 && Math.random() < 0.55) killCrew(unit, cands[1].i, out, 'осколки брони')
    else if (Math.random() < 0.3) { const alive = unit.crew.map((c, i) => c.alive ? i : -1).filter(i => i >= 0); if (alive.length) killCrew(unit, alive[Math.floor(Math.random() * alive.length)], out, 'контузия') }
  } else if (Math.random() < 0.25) crewSpall(unit, start, dir, pathLen, 0.15, out, 1)
}

function hitAir(unit, proj, lx, ly, lz, out) {
  const heavy = (proj.cat === 'shell' || proj.cat === 'missile' || proj.cat === 'rocket')
  const isHeli = unit.kind === 'heli'
  const dmg = heavy ? 110 : 24
  let target
  if (isHeli) {
    if (lz > 6.2) target = Math.random() < 0.45 ? 'tailRotor' : 'tail'
    else if (lz > 2.8) target = 'tail'
    else if (Math.abs(lz) < 1.2 && ly > 2.3) target = Math.random() < 0.6 ? 'engine' : 'rotor'
    else if (lz < -1.6) target = Math.random() < 0.5 ? 'pilot' : (Math.random() < 0.5 ? 'weapons' : 'fuel')
    else target = Math.random() < 0.4 ? 'engine' : (Math.random() < 0.5 ? 'fuel' : 'rotor')
  } else {
    const wingThreshold = unit.team === 'enemy' ? 1.8 : 2.3
    if (Math.abs(lx) > wingThreshold) target = lx < 0 ? 'wingL' : 'wingR'
    else if (lz > 3.6) target = 'tail'
    else if (lz < -1.7) target = 'pilot'
    else target = Math.random() < 0.5 ? 'engine' : 'fuel'
  }
  const m = unit.modules[target]
  if (m) {
    let mult = 1
    if (target === 'pilot') mult = 1.0
    if (target === 'tailRotor' && !heavy) mult = 1.4
    damageModule(unit, target, dmg * mult, out, heavy)
  }
  if (heavy) {
    // splash through the airframe
    const others = Object.keys(unit.modules).filter(id => id !== target && !unit.modules[id].dead)
    for (let k = 0; k < 2 && others.length; k++) {
      const id = others.splice(Math.floor(Math.random() * others.length), 1)[0]
      damageModule(unit, id, 55, out, false)
    }
  }
  // pilot sniper chance for cannon rounds
  const pilot = unit.modules.pilot
  if (!heavy && pilot && !pilot.dead) {
    if (Math.random() < 0.015) { pilot.cond = 0; pilot.dead = true; out.destroyed.push('pilot'); out.critical = true }
  }
  if (pilot && pilot.dead) {
    const idx = unit.crew.findIndex(c => c.local.z === pilot.points[0].z)
    const ci = unit.kind === 'plane' ? 0 : 0
    if (unit.crew[ci]?.alive) killCrew(unit, ci, out, 'прямое попадание')
    out.critical = true
  }
  // crew can be hit directly in cockpit by cannons
  if (!heavy && Math.abs(lx) < 0.7 && lz < -1.4 && lz > -3.4) {
    if (Math.random() < 0.2) { const ci = 0; if (unit.crew[ci]?.alive) { killCrew(unit, ci, out, 'прямое попадание'); out.critical = true } }
  }
}

// ---------------- Main entry: projectile hits unit ----------------
// hit: {lx,ly,lz} local coordinates, dir: world velocity direction (normalised)
export function hitUnit(unit, proj, localHit, dirWorld, worldYaw) {
  const out = { type: 'hit', moduleNames: [], crewKilled: [], killed: [], crewReasons: [], destroyed: [], damaged: [], critical: false, pen: false, fire: false, ammo: false, text: '', zone: '', eff: 0, crew: [] }
  const ldir = localDir(dirWorld, worldYaw)
  if (unit.kind === 'tank' || unit.kind === 'spaa') {
    // external hits: low side hits track / wheels even without penetration
    const lowSide = localHit.ly < 1.55 && Math.abs(localHit.lx) > 1.25
    const zone = armorZone(unit, localHit.lx, localHit.ly, localHit.lz, ldir.y, localHit.turret)
    out.zone = zone.label
    const n = armorNormal(zone.zone)
    if (zone.sideX) n.x *= zone.sideX
    // convert normal to local direction? n is already in local frame
    const cos = Math.abs(n.x * ldir.x + n.y * ldir.y + n.z * ldir.z)
    const angleDeg = Math.round(Math.acos(clamp(cos, 0, 1)) * 180 / Math.PI)
    const eff = zone.thickness / Math.max(0.24, cos) * rand(0.94, 1.06)
    out.eff = eff; out.angle = angleDeg; out.penValue = proj.pen
    // external modules can be hit directly
    if (proj.cat === 'shell' || proj.cat === 'rocket' || proj.cat === 'missile') {
      if (lowSide) { const id = localHit.lx < 0 ? 'trackL' : 'trackR'; damageModule(unit, id, 120, out, true) }
      // optics / radar near their external position
      if (unit.modules.optics && Math.abs(localHit.lx - unit.modules.optics.points[0].x) < 0.45 && localHit.ly > 2.75) damageModule(unit, 'optics', 70, out, false)
      if (unit.modules.radar && Math.hypot(localHit.lx - unit.modules.radar.points[0].x, localHit.lz - unit.modules.radar.points[0].z) < 0.7 && localHit.ly > 2.8) damageModule(unit, 'radar', 85, out, false)
    }
    const pen = proj.pen >= eff
    if (pen) {
      out.type = 'penetrated'; out.pen = true
      penetrateGround(unit, proj, localHit.lx, localHit.ly, localHit.lz, ldir, out)
    } else {
      out.type = cos < 0.32 || Math.random() < 0.35 ? 'ricochet' : 'nonpen'
      if (lowSide && proj.cat !== 'shell' && proj.cat !== 'rocket' && proj.cat !== 'missile') {
        const id = localHit.lx < 0 ? 'trackL' : 'trackR'
        damageModule(unit, id, proj.spaa ? 7 : 5, out, false)
      }
      if (proj.heat) { // HEAT splash
        const cands = unit.crew.map((c, i) => c.alive ? i : -1).filter(i => i >= 0)
        if (Math.random() < 0.3 && cands.length) killCrew(unit, cands[Math.floor(Math.random() * cands.length)], out, 'контузия')
        const m = unit.modules[out.destroyed[0] ? 'optics' : 'optics']; if (m && Math.random() < 0.4) damageModule(unit, m.id, 28, out, false)
      }
    }
  } else {
    out.type = 'penetrated'; out.pen = true
    hitAir(unit, proj, localHit.lx, localHit.ly, localHit.lz, out)
  }
  // crew death => destruction if no one left
  if (unit.crewCount() === 0) out.critical = true
  // labels
  out.moduleNames = out.destroyed.map(id => MODULE_INFO[id]?.label || id)
  out.crewKilled = out.crewReasons.slice()
  // text for hit panel
  const parts = []
  if (out.type === 'ricochet') parts.push('РИКОШЕТ')
  else if (out.type === 'nonpen') parts.push('БРОНЯ НЕ ПРОБИТА')
  else parts.push('ПРОБИТИЕ')
  if (out.zone && unit.kind !== 'heli' && unit.kind !== 'plane') parts.push(`${out.zone} · ${Math.round(out.eff)} мм (угол ${out.angle}°)`)
  if (out.destroyed.length) parts.push(out.destroyed.map(id => `${MODULE_INFO[id]?.label || id}: ВЫВЕДЕН`).join(' · '))
  if (out.killed.length) parts.push(out.crewReasons.join(' · '))
  out.text = parts.join('\n')
  return out
}

// Splash damage from explosion (non-direct). Does not use armour penetration.
export function splashUnit(unit, baseDamage, proj, attackerIsPlayer) {
  const out = { destroyed: [], damaged: [], killed: [], crewReasons: [], crewKilled: [], moduleNames: [], critical: false, fire: false, ammo: false, text: '', type: 'splash' }
  const heavy = (proj.cat === 'shell' || proj.cat === 'missile' || proj.cat === 'rocket')
  if (unit.kind === 'tank' || unit.kind === 'spaa') {
    // external modules and tracks suffer, sometimes optics
    const cands = ['trackL', 'trackR', 'optics']
    if (unit.kind === 'spaa') cands.push('radar')
    const pick = cands[Math.floor(Math.random() * cands.length)]
    damageModule(unit, pick, baseDamage * (heavy ? 1.5 : 0.6), out, heavy)
    if (heavy && Math.random() < 0.28) { const alive = unit.crew.map((c, i) => c.alive ? i : -1).filter(i => i >= 0); if (alive.length) killCrew(unit, alive[Math.floor(Math.random() * alive.length)], out, 'контузия') }
    if (Math.random() < 0.18) startFireIf(unit, 5, out, 1)
  } else {
    const ids = Object.keys(unit.modules).filter(id => !unit.modules[id].dead)
    const n = heavy ? 2 : 1
    for (let k = 0; k < n && ids.length; k++) {
      const id = ids.splice(Math.floor(Math.random() * ids.length), 1)[0]
      damageModule(unit, id, (heavy ? 65 : 16) * (0.7 + Math.random() * 0.5), out, heavy)
    }
    if (unit.crewCount() === 0) out.critical = true
  }
  if (unit.crewCount() === 0) out.critical = true
  out.moduleNames = out.destroyed.map(id => MODULE_INFO[id]?.label || id)
  out.crewKilled = out.crewReasons.slice()
  if (out.destroyed.length) out.text = (out.type === 'splash' ? 'ОСКОЛКИ: ' : '') + out.destroyed.map(id => MODULE_INFO[id]?.label || id).join(' · ')
  return out
}

// Per-frame upkeep: repairs, fire, crew replenish, detonation fuse
export function updateDamage(unit, dt) {
  const ev = { fireTicks: [], crewBurned: [], extinguished: false, detonated: false, repaired: [], replenished: null, exploded: false }
  if (!unit.alive) return ev
  for (const id in unit.modules) {
    const m = unit.modules[id]
    if (m.cond >= 100 || !m.repairable) { if (m.cond >= 100) m.dead = false; continue }
    if (m.repairTimer > 0) { m.repairTimer -= dt; continue }
    const rate = (id === 'trackL' || id === 'trackR') ? 4.2 : (m.dead ? 2.4 : 2.9)
    m.cond = Math.min(100, m.cond + rate * dt)
    if (m.cond >= 100) { m.dead = false; ev.repaired.push(id) }
  }
  if (unit.crewReplenishTimer > 0) {
    unit.crewReplenishTimer -= dt
    if (unit.crewReplenishTimer <= 0) {
      const dead = unit.crew.find(c => !c.alive)
      if (dead) { dead.alive = true; ev.replenished = dead.role }
    }
  }
  if (unit.fire > 0) {
    unit.fire -= dt; unit.fireTick += dt; unit.fireTick2 += dt
    if (unit.fireTick > 1.1) {
      unit.fireTick = 0
      const ids = Object.keys(unit.modules).filter(id => !unit.modules[id].dead && unit.modules[id].repairable)
      if (ids.length) { const id = ids[Math.floor(Math.random() * ids.length)]; const m = unit.modules[id]; m.cond = Math.max(0, m.cond - 8); m.repairTimer = m.repairDelay; if (m.cond <= 0 && !m.dead) { m.dead = true; ev.fireTicks.push(id) } }
    }
    if (unit.fireTick2 > 2.2) {
      unit.fireTick2 = 0
      const alive = unit.crew.map((c, i) => c.alive ? i : -1).filter(i => i >= 0)
      if (alive.length > 1 && Math.random() < 0.55) { const i = alive[Math.floor(Math.random() * alive.length)]; unit.crew[i].alive = false; ev.crewBurned.push(unit.crew[i].role) }
    }
    if (unit.fire <= 0) ev.extinguished = true
  }
  if (unit.ammoDetonation > 0) {
    unit.ammoDetonation -= dt
    if (unit.ammoDetonation <= 0) { ev.detonated = true; ev.exploded = true }
  }
  if (unit.doomed) {
    unit.doomed.t -= dt
    if (unit.doomed.t <= 0) ev.exploded = true
  }
  return ev
}

export function extinguishFire(unit) {
  if (unit.fire > 0 && unit.fireCharges > 0) { unit.fireCharges--; unit.fire = 0; return true }
  return false
}
export function startCrewReplenish(unit) {
  if (unit.crewReplenishUsed < 1 && unit.crewReplenishTimer <= 0 && unit.crewCount() < unit.crewInitial) {
    unit.crewReplenishUsed++; unit.crewReplenishTimer = 4.5; return true
  }
  return false
}

// Helpers for Battle
export function effectiveSpeedFactor(unit) {
  let f = 1
  if (!unit.modOk('engine')) f *= 0.22
  if (!unit.modOk('transmission')) f *= 0.45
  if (unit.modules.trackL?.dead && unit.modules.trackR?.dead) f = 0
  else if (unit.modules.trackL?.dead || unit.modules.trackR?.dead) f *= 0.34
  if (unit.crew[0] && !unit.crew[0].alive) f *= 0.5
  return f
}
export function effectiveTurretFactor(unit) {
  let f = 1
  if (!unit.modOk('turretDrive')) f *= 0.25
  if (unit.crew[1] && !unit.crew[1].alive) f *= 0.45
  return f
}
export function effectiveReloadTime(unit, base) {
  let t = base
  const loaderIdx = unit.kind === 'tank' || unit.kind === 'spaa' ? 3 : (unit.kind === 'heli' ? 1 : 0)
  if (unit.crew[loaderIdx] && !unit.crew[loaderIdx].alive) t *= 1.65
  if (!unit.modOk('breech')) t *= 2.2
  return t
}
export function canFireGun(unit) {
  if (unit.kind === 'tank' || unit.kind === 'spaa') return unit.modOk('gun') && unit.modOk('breech')
  if (unit.kind === 'heli') return unit.modOk('weapons')
  return unit.modOk('weapons') && unit.modOk('engine')
}
