import { MAP, CAP_DEFS, SPAWNS } from './config.js'
import { clamp, damp, rand, wrapAngle, approachAngle, dirFrom, yawTo, TAU } from './utils.js'

const TANK_RANGE = 500, SPAA_AIR_RANGE = 1050, SPAA_GROUND_RANGE = 440

function chooseObjective(battle, team) {
  const order = [0, 1, 2]
  const cand = battle.caps.filter(c => c.owner !== team)
  if (!cand.length) return Math.floor(Math.random() * 3)
  // prefer close, non-enemy-owned or contested
  cand.sort((a, b) => (a.owner === null ? -20 : 0) + a.progress * 30 - b.progress * 30 + rand(0, 50))
  return CAP_DEFS.findIndex(c => c.id === cand[0].id)
}
function objectivePoint(u) {
  const cap = CAP_DEFS[u.ai.objective] || CAP_DEFS[1]
  const r = Math.min(u.ai.laneR, cap.r * 0.66)
  return { x: cap.x + Math.cos(u.ai.lane) * r, z: cap.z + Math.sin(u.ai.lane) * r, cap }
}

export function spawnInitial(b) {
  // ground squads already pushing onto each sector
  const allyT = [[-770, 92, 0], [-742, 85, 0], [-25, 8, 1], [22, 2, 1], [768, 122, 2], [805, 118, 2]]
  const enemyT = [[-752, -12, 0], [-776, -20, 0], [18, -128, 1], [-22, -126, 1], [748, 0, 2], [808, -2, 2]]
  for (const [x, z, obj] of allyT) {
    const cap = CAP_DEFS[obj]
    const u = b.createUnit('ally', 'tank', { x, z, yaw: yawTo(cap.x - x, cap.z - z), objective: obj })
    u.reload = rand(1.2, 3.2)
  }
  for (const [x, z, obj] of enemyT) {
    const cap = CAP_DEFS[obj]
    const u = b.createUnit('enemy', 'tank', { x, z, yaw: yawTo(cap.x - x, cap.z - z), objective: obj })
    u.reload = rand(1.0, 3.0)
  }
  const aS = [[-310, 300], [310, 300]], eS = [[-300, -320], [260, -330]]
  for (const [x, z] of aS) { const u = b.createUnit('ally', 'spaa', { x, z, yaw: 0, anchor: { x, z } }); u.reload = 0 }
  for (const [x, z] of eS) { const u = b.createUnit('enemy', 'spaa', { x, z, yaw: Math.PI, anchor: { x, z } }); u.reload = 0 }

  // helicopters on patrol between the bases and the front line
  const aH = b.createUnit('ally', 'heli', { x: SPAWNS.allyHeli.x, z: SPAWNS.allyHeli.z, alt: SPAWNS.allyHeli.alt, yaw: 0 })
  aH.ai.orbitCx = -60; aH.ai.orbitCz = 190; aH.ai.orbitR = 230; aH.ai.orbitDir = 1; aH.ai.orbitPhase = -Math.PI / 2; aH.ai.alt = 66
  const eH = b.createUnit('enemy', 'heli', { x: SPAWNS.enemyHeli.x, z: SPAWNS.enemyHeli.z, alt: SPAWNS.enemyHeli.alt, yaw: Math.PI })
  eH.ai.orbitCx = 60; eH.ai.orbitCz = -210; eH.ai.orbitR = 235; eH.ai.orbitDir = -1; eH.ai.orbitPhase = Math.PI / 2; eH.ai.alt = 68

  // fighter-bombers orbiting over the valley
  const mkPlane = (team, sp, dir) => {
    const p = b.createUnit(team, 'plane', { x: sp.x, z: sp.z, alt: sp.alt, yaw: sp.yaw })
    p.ai.orbitCx = 0; p.ai.orbitCz = 0; p.ai.orbitR = team === 'ally' ? 760 : 840; p.ai.orbitDir = dir; p.ai.orbitPhase = Math.atan2(sp.z, sp.x); p.ai.alt = sp.alt
    p.speed = 112; p.roll = 0
    return p
  }
  mkPlane('ally', SPAWNS.allyPlane, -1)
  mkPlane('enemy', SPAWNS.enemyPlane, 1)
}

export function spawnReinforcementFor(b, team, kind) {
  if (b.ended) return null
  if (kind === 'tank' || kind === 'spaa') {
    const obj = chooseObjective(b, team)
    // spawn at an owned sector if available, otherwise at the staging base
    const owned = b.caps.filter(c => c.owner === team)
    const cap = owned.length ? owned[Math.floor(Math.random() * owned.length)] : null
    let x, z
    if (cap) { const a = rand(TAU), r = rand(15, 45); x = cap.x + Math.cos(a) * r; z = cap.z + Math.sin(a) * r }
    else { const sp = team === 'ally' ? SPAWNS.allyGround : SPAWNS.enemyGround; x = sp.x + rand(-14, 14); z = sp.z + (team === 'ally' ? rand(-10, 18) : rand(-18, 10)) }
    const target = CAP_DEFS[obj]
    const yaw = yawTo(target.x - x, target.z - z)
    const u = b.createUnit(team, kind, { x, z, yaw, objective: obj, anchor: { x, z } })
    u.reload = rand(1, 3)
    if (kind === 'spaa') { u.ai.anchor.x = x; u.ai.anchor.z = z }
    return u
  }
  if (kind === 'heli') {
    const sp = team === 'ally' ? SPAWNS.allyHeli : SPAWNS.enemyHeli
    const u = b.createUnit(team, 'heli', { x: sp.x + rand(-25, 25), z: sp.z + rand(-25, 25), alt: rand(58, 75), yaw: sp.yaw })
    u.ai.orbitCx = rand(-180, 180); u.ai.orbitCz = (team === 'ally' ? 1 : -1) * rand(120, 230); u.ai.orbitR = rand(200, 310); u.ai.orbitDir = Math.random() < .5 ? 1 : -1; u.ai.orbitPhase = rand(TAU); u.ai.alt = rand(58, 82)
    return u
  }
  const sp = team === 'ally' ? SPAWNS.allyPlane : SPAWNS.enemyPlane
  const u = b.createUnit(team, 'plane', { x: sp.x, z: sp.z, alt: sp.alt, yaw: sp.yaw })
  u.ai.orbitCx = 0; u.ai.orbitCz = 0; u.ai.orbitR = rand(700, 900); u.ai.orbitDir = Math.random() < .5 ? 1 : -1; u.ai.orbitPhase = Math.atan2(sp.z, sp.x); u.ai.alt = rand(200, 260); u.speed = 108
  return u
}

function scanTarget(b, u) {
  const ai = u.ai, kind = u.kind
  let best = null, bestScore = 1e9
  for (const e of b.units) {
    if (!e.alive || e.team === u.team) continue
    const dx = e.pos.x - u.pos.x, dy = (e.pos.y + e.hitCenter) - (u.pos.y + 1.5), dz = e.pos.z - u.pos.z
    const d = Math.hypot(dx, dy, dz)
    let ok = false, score = d
    const isAir = e.kind === 'plane' || e.kind === 'heli'
    if (kind === 'tank') {
      if (!isAir) ok = d < TANK_RANGE
      else if (e.kind === 'heli' && d < 320 && (e.pos.y - b.world.heightAt(e.pos.x, e.pos.z)) < 75) ok = true
    } else if (kind === 'spaa') {
      ok = isAir ? d < SPAA_AIR_RANGE : d < SPAA_GROUND_RANGE
      score = isAir ? d : d * 1.6
    } else if (kind === 'heli') {
      ok = (!isAir && d < 480) || (isAir && d < 560)
      score = isAir ? d * 0.75 : d * 0.85
    } else {
      ok = (isAir && d < 1350) || (!isAir && d < 650)
      score = isAir ? d : d * 2.2
    }
    if (!ok) continue
    if (e.isPlayer) score *= 0.84
    if (score < bestScore) { bestScore = score; best = e }
  }
  ai.target = best
}

function leadPoint(u, t, speed, leadK = 0.9) {
  const dx = t.pos.x - u.pos.x, dy = (t.pos.y + t.hitCenter) - (u.pos.y + 2.6), dz = t.pos.z - u.pos.z
  const d = Math.hypot(dx, dy, dz) || 1, tt = Math.min(3.2, d / speed) * leadK
  const vx = t.vel?.x || 0, vy = t.vel?.y || 0, vz = t.vel?.z || 0
  return { x: t.pos.x + vx * tt, y: t.pos.y + t.hitCenter + vy * tt, z: t.pos.z + vz * tt, d }
}

function aiFire(b, u, kind, target, lead, spread = 0.026) {
  const enemy = u.team === 'enemy'
  const color = enemy ? [1, 0.32, 0.18] : [1, 0.82, 0.42]
  // origin near weapon
  const oy = u.kind === 'tank' ? 2.85 : u.kind === 'spaa' ? 2.85 : u.pos.y + 0.3
  const ox = u.pos.x, oz = u.pos.z
  let dx = lead.x - ox, dy = lead.y - (u.pos.y + (u.kind === 'plane' || u.kind === 'heli' ? 0.3 : 2.8)), dz = lead.z - oz
  const dl = Math.hypot(dx, dy, dz) || 1
  dx = dx / dl + rand(-spread, spread); dy = dy / dl + rand(-spread, spread); dz = dz / dl + rand(-spread, spread)
  const l2 = Math.hypot(dx, dy, dz) || 1
  let speed, cat, pen, dmg, blast, life, tr, tl, grav = 0
  if (kind === 'shell') { speed = 300; cat = 'shell'; pen = 335; dmg = 95; blast = 7; life = 4.5; tr = 0.17; tl = 17 }
  else if (kind === 'rocket') { speed = 170; cat = 'rocket'; pen = 330; dmg = 70; blast = 10; life = 4.2; tr = 0.22; tl = 16; grav = 1.3 }
  else { speed = 480; cat = 'bullet'; pen = 30; dmg = 12; blast = 1.4; life = 1.9; tr = 0.075; tl = 11 }
  const pos = b._v1.set(ox, oy, oz).clone()
  const pr = b.spawnProjectile({ pos, vel: b._v2.set(dx / l2 * speed, dy / l2 * speed, dz / l2 * speed).clone(), team: u.team, owner: u, weapon: kind === 'shell' ? (u.kind === 'tank' ? '105/125-мм ОБПС' : '30-мм пушка') : kind === 'rocket' ? 'НАР' : '30-мм пушка', cat, pen, damage: dmg, blast, life, color, tracerR: tr, tracerLen: tl, gravity: grav, heat: kind === 'rocket' })
  if (u.kind === 'tank') { b.fx.muzzle(pos, new (pos.constructor)(dx, dy, dz), color, 2.2); b.audio.tankShot() }
  else { b.fx.muzzle(pos, new (pos.constructor)(dx, dy, dz), color, 0.9); b.audio.cannon() }
  void target; return pr
}

// ============================================================
export function aiUpdate(b, u, dt) {
  u.reload = Math.max(0, u.reload - dt)
  const ai = u.ai
  if (!ai) return
  ai.scanT -= dt
  if (ai.scanT <= 0) { ai.scanT = u.kind === 'plane' ? rand(0.5, 0.8) : rand(0.35, 0.6); scanTarget(b, u) }
  if (ai.target && (!ai.target.alive)) ai.target = null
  if (u.kind === 'tank' || u.kind === 'spaa') {
    if (u.kind === 'tank') aiTank(b, u, dt, ai); else aiSPAA(b, u, dt, ai)
  } else if (u.kind === 'heli') aiHeli(b, u, dt, ai)
  else aiPlane(b, u, dt, ai)
}

function moveAIGround(b, u, dt, targetSpeed, desiredYaw) {
  const w = b.world, cfg = u.cfg
  const half = MAP.half - 40
  const oneTrack = u.modules.trackL?.dead !== u.modules.trackR?.dead && (u.modules.trackL?.dead || u.modules.trackR?.dead)
  if (oneTrack) targetSpeed *= 0.3
  if (!u.modOk('engine') || !u.modOk('transmission')) targetSpeed *= 0.25
  u.yaw = approachAngle(u.yaw, desiredYaw, cfg.hullTurn * 0.72 * dt)
  u.speed = damp(u.speed, targetSpeed, 1.9, dt)
  const nx = clamp(u.pos.x - Math.sin(u.yaw) * u.speed * dt, -half, half), nz = clamp(u.pos.z - Math.cos(u.yaw) * u.speed * dt, -half, half)
  if (w.heightAt(nx, nz) > w.waterY + 1.6 && !w.collideCircle(nx, nz, 3.2)) { u.pos.x = nx; u.pos.z = nz }
  else { u.speed *= 0.3; u.yaw += dt * 0.5 * u.spinDir }
  u.pos.y = w.heightAt(u.pos.x, u.pos.z)
  u.vel.set(-Math.sin(u.yaw) * u.speed, 0, -Math.cos(u.yaw) * u.speed)
}

function separateGround(b, u) {
  for (const o of b.units) {
    if (o === u || !o.alive) continue
    if (o.kind !== 'tank' && o.kind !== 'spaa') continue
    if (o.pos.y - u.pos.y > 4 || u.pos.y - o.pos.y > 4) continue
    const dx = u.pos.x - o.pos.x, dz = u.pos.z - o.pos.z, d = Math.hypot(dx, dz)
    const minD = o.kind === 'tank' ? 9.5 : 8.5
    if (d > 0.01 && d < minD) {
      const push = (minD - d) * (o.isPlayer ? 0.12 : 0.5) / d
      const nx = clamp(u.pos.x + dx * push, -MAP.half + 30, MAP.half - 30), nz = clamp(u.pos.z + dz * push, -MAP.half + 30, MAP.half - 30)
      if (b.world.heightAt(nx, nz) > b.world.waterY + 2) { u.pos.x = nx; u.pos.z = nz; u.pos.y = b.world.heightAt(nx, nz) }
    }
  }
}

function aiTank(b, u, dt, ai) {
  const w = b.world, cfg = u.cfg, target = ai.target
  let lead = null, desiredYaw = u.yaw, desiredPitch = 0
  if (target) {
    lead = leadPoint(u, target, 300, 0.82)
    const dx = lead.x - u.pos.x, dz = lead.z - u.pos.z, hd = Math.hypot(dx, dz) || 1
    desiredYaw = yawTo(dx, dz); desiredPitch = clamp(Math.atan2(lead.y - (u.pos.y + 2.8), hd), -0.2, 0.55)
  }
  u.turretYawWorld = approachAngle(u.turretYawWorld, desiredYaw, cfg.turretSpeed * 0.72 * dt)
  u.gunPitch = damp(u.gunPitch, desiredPitch, 1.8, dt)
  // objective movement
  const op = objectivePoint(u), cap = op.cap
  const dCap = Math.hypot(u.pos.x - cap.x, u.pos.z - cap.z)
  const dDest = Math.hypot(u.pos.x - op.x, u.pos.z - op.z)
  let destYaw = yawTo(op.x - u.pos.x, op.z - u.pos.z)
  let sp = dDest > 11 ? cfg.maxSpeed * 0.72 : 0
  if (target) {
    const dT = Math.hypot(target.pos.x - u.pos.x, target.pos.z - u.pos.z)
    if (dT < 250 && Math.abs(wrapAngle(u.turretYawWorld - desiredYaw)) < 0.12) sp = Math.min(sp, cfg.maxSpeed * 0.18)
    ai.holdT = 0
  } else if (dCap < cap.r * 0.74) {
    ai.holdT += dt
    if (dCap < cap.r * 0.5) { sp = 0; destYaw = u.yaw }
    if (ai.holdT > 5.5 && cap.owner === u.team && cap.countEnemy === 0) {
      const others = b.caps.filter(c => c.owner !== u.team)
      if (others.length) {
        let best = others[0], bd = 1e9
        for (const c of others) { const dd = Math.hypot(c.x - u.pos.x, c.z - u.pos.z); if (dd < bd) { bd = dd; best = c } }
        u.ai.objective = CAP_DEFS.findIndex(c => c.id === best.id); u.ai.holdT = 0; u.ai.lane = rand(TAU); u.ai.laneR = rand(22, 62)
      }
    }
  } else ai.holdT = 0
  if (dDest < 12 && !target) { sp = 0 }
  if (sp > 0) {
    // steer around buildings quickly by reversing spinDir if blocked
    const half = MAP.half - 40
    if (Math.abs(u.pos.x) > half - 10 || Math.abs(u.pos.z) > half - 10) destYaw = yawTo(-u.pos.x, -u.pos.z)
    moveAIGround(b, u, dt, sp, destYaw)
  } else {
    u.speed = damp(u.speed, 0, 4, dt); u.vel.set(0, 0, 0)
  }
  separateGround(b, u)
  // shooting
  if (target && lead) {
    const dT = lead.d
    const err = Math.abs(wrapAngle(u.turretYawWorld - desiredYaw))
    if (u.reload <= 0 && err < 0.055 && dT < TANK_RANGE + 40) {
      aiFire(b, u, 'shell', target, lead, 0.022 + (dT < 150 ? 0.006 : 0))
      u.reload = cfg.shell.reload * rand(1.05, 1.4)
    }
  }
}

function aiSPAA(b, u, dt, ai) {
  const cfg = u.cfg, target = ai.target
  // anchor movement
  const adx = ai.anchor.x - u.pos.x, adz = ai.anchor.z - u.pos.z, ad = Math.hypot(adx, adz)
  if (ad > 10) moveAIGround(b, u, dt, cfg.maxSpeed * 0.42, yawTo(adx, adz))
  else { u.speed = damp(u.speed, 0, 4, dt); u.vel.set(0, 0, 0); const ty = yawTo((ai.anchor.x - 40 * (u.team === 'ally' ? -1 : -1)) - u.pos.x, (ai.anchor.z + (u.team === 'enemy' ? 80 : -80)) - u.pos.z); u.yaw = approachAngle(u.yaw, ty, 0.5 * dt); u.pos.y = b.world.heightAt(u.pos.x, u.pos.z) }
  let lead = null, desiredYaw = u.yaw, desiredPitch = 0
  if (target) {
    lead = leadPoint(u, target, 500, 0.95)
    const dx = lead.x - u.pos.x, dz = lead.z - u.pos.z, hd = Math.hypot(dx, dz) || 1
    desiredYaw = yawTo(dx, dz); desiredPitch = clamp(Math.atan2(lead.y - (u.pos.y + 2.8), hd), -0.15, 1.15)
  }
  u.turretYawWorld = approachAngle(u.turretYawWorld, desiredYaw, cfg.turretSpeed * 0.72 * dt)
  u.gunPitch = damp(u.gunPitch, desiredPitch, 3.2, dt)
  ai.pauseT -= dt; ai.fireT -= dt
  const isAir = target && (target.kind === 'plane' || target.kind === 'heli')
  const range = isAir ? SPAA_AIR_RANGE : SPAA_GROUND_RANGE
  const err = Math.abs(wrapAngle(u.turretYawWorld - desiredYaw))
  if (!target || lead.d > range || err > 0.14) { ai.burst = 0; return }
  if (ai.burst <= 0 && ai.pauseT <= 0 && err < 0.085) { ai.burst = isAir ? Math.floor(rand(9, 16)) : Math.floor(rand(6, 10)); ai.fireT = 0; ai.pauseT = isAir ? rand(1.0, 2.0) : rand(1.5, 2.6); ai.burstAir = isAir }
  let guard = 0
  while (ai.burst > 0 && ai.fireT <= 0 && guard++ < 3) {
    aiFire(b, u, 'bullet', target, lead, ai.burstAir ? 0.032 : 0.028)
    ai.burst--; ai.fireT += 0.105
  }
}

function aiHeli(b, u, dt, ai) {
  const cfg = u.cfg, w = b.world, target = ai.target
  ai.orbitPhase += ai.orbitDir * (24 / ai.orbitR) * dt
  let desiredYaw, speed = 25, desiredAlt = ai.alt
  const px = ai.orbitCx + Math.cos(ai.orbitPhase + ai.orbitDir * 0.42) * ai.orbitR, pz = ai.orbitCz + Math.sin(ai.orbitPhase + ai.orbitDir * 0.42) * ai.orbitR
  desiredYaw = yawTo(px - u.pos.x, pz - u.pos.z)
  let lead = null, desiredPitch = 0, canShoot = false, dT = 999
  if (target) {
    const dx = target.pos.x - u.pos.x, dz = target.pos.z - u.pos.z
    dT = Math.hypot(dx, dz, target.pos.y - u.pos.y)
    if (dT < (target.kind === 'plane' ? 600 : 500)) {
      lead = leadPoint(u, target, 480, 0.85)
      desiredYaw = yawTo(lead.x - u.pos.x, lead.z - u.pos.z)
      desiredPitch = Math.atan2(lead.y - (u.pos.y + 1.2), Math.hypot(lead.x - u.pos.x, lead.z - u.pos.z) || 1)
      speed = 14; desiredAlt = clamp(target.pos.y - w.heightAt(u.pos.x, u.pos.z) + 4, 38, 140); canShoot = true
      if (target.kind !== 'heli' && target.kind !== 'plane') desiredAlt = Math.max(desiredAlt, 42)
    }
  }
  const prevYaw = u.yaw
  u.yaw = approachAngle(u.yaw, desiredYaw, 1.25 * dt)
  const yawRate = wrapAngle(u.yaw - prevYaw) / Math.max(dt, 1e-4)
  u.speed = damp(u.speed || 25, speed, 1.3, dt)
  const fx = -Math.sin(u.yaw), fz = -Math.cos(u.yaw)
  u.pos.x = clamp(u.pos.x + fx * u.speed * dt, -MAP.half + 60, MAP.half - 60)
  u.pos.z = clamp(u.pos.z + fz * u.speed * dt, -MAP.half + 60, MAP.half - 60)
  const gy = w.heightAt(u.pos.x, u.pos.z)
  const targetY = Math.max(gy + 26, gy + desiredAlt + Math.sin(b.time * 0.6 + ai.orbitPhase) * 5)
  const prevY = u.pos.y
  u.pos.y = damp(u.pos.y, targetY, 1.4, dt)
  const vy = (u.pos.y - prevY) / Math.max(dt, 1e-4)
  u.vel.set(fx * u.speed, vy, fz * u.speed)
  u.pitch = damp(u.pitch || 0, clamp(-u.speed * 0.0025 + (vy > 0 ? 0.04 : -0.03), -0.2, 0.12), 2.2, dt)
  u.roll = damp(u.roll || 0, clamp(yawRate * 0.55, -0.42, 0.42), 2.5, dt)
  // chin gun follows target
  let gp = 0
  if (lead) gp = clamp(Math.atan2(lead.y - (u.pos.y + 0.6), Math.hypot(lead.x - u.pos.x, lead.z - u.pos.z) || 1), -0.8, 0.8)
  u.gunPitch = damp(u.gunPitch, gp, 8, dt)
  const mu = u.model.userData; if (mu.gunPivot) mu.gunPivot.rotation.x = u.gunPitch
  // shooting
  ai.pauseT -= dt; ai.fireT -= dt
  if (canShoot && lead) {
    const err = Math.abs(wrapAngle(u.yaw - desiredYaw))
    if (ai.burst <= 0 && ai.pauseT <= 0 && err < 0.3 && dT < 470) { ai.burst = Math.floor(rand(5, 10)); ai.pauseT = rand(1.6, 2.8); ai.fireT = 0 }
    let guard = 0
    while (ai.burst > 0 && ai.fireT <= 0 && guard++ < 2) { aiFire(b, u, 'bullet', target, lead, 0.03); ai.burst--; ai.fireT += 0.12 }
    ai.rocketT -= dt
    if (ai.rocketT <= 0 && err < 0.22 && dT < 420 && target.kind !== 'plane') {
      ai.salvo = 2; ai.salvoT = 0; ai.rocketT = rand(4.8, 7.2)
    }
  }
  if (ai.salvo > 0) {
    ai.salvoT -= dt
    if (ai.salvoT <= 0 && target && lead) { ai.salvoT = 0.2; ai.salvo--; const lp = leadPoint(u, target, 170, 0.9); aiFire(b, u, 'rocket', target, lp, 0.028) }
    else if (!target) ai.salvo = 0
  }
}

function aiPlane(b, u, dt, ai) {
  const cfg = u.cfg, w = b.world, target = ai.target
  const speedBase = target && (target.kind === 'plane' || target.kind === 'heli') && Math.hypot(target.pos.x - u.pos.x, target.pos.z - u.pos.z) < 700 ? 128 : 108
  u.speed = damp(u.speed || 108, speedBase, 0.7, dt)
  ai.orbitPhase += ai.orbitDir * (u.speed / ai.orbitR) * dt
  // default: orbit around the valley
  let tx = ai.orbitCx + Math.cos(ai.orbitPhase + ai.orbitDir * 0.5) * ai.orbitR
  let tz = ai.orbitCz + Math.sin(ai.orbitPhase + ai.orbitDir * 0.5) * ai.orbitR
  let ty = ai.alt
  // boundary -> return to centre
  if (Math.hypot(u.pos.x, u.pos.z) > 1750) { tx = 0; tz = 0; ty = 220 }
  let lead = null, attack = null, dT = 999
  if (target) {
    const isAir = target.kind === 'plane' || target.kind === 'heli'
    const d3 = Math.hypot(target.pos.x - u.pos.x, target.pos.y - u.pos.y, target.pos.z - u.pos.z)
    if (isAir && d3 < 1350) { lead = leadPoint(u, target, 560, 0.85); attack = 'air'; dT = d3 }
    else if (!isAir && d3 < 680 && d3 > 130) { lead = { x: target.pos.x + (target.vel?.x || 0) * (d3 / 420) * 0.5, y: target.pos.y + 1.8, z: target.pos.z + (target.vel?.z || 0) * (d3 / 420) * 0.5, d: d3 }; attack = 'ground'; dT = d3 }
    if (lead) { tx = lead.x; tz = lead.z; ty = attack === 'air' ? lead.y : Math.max(lead.y, 0) }
  }
  const dx = tx - u.pos.x, dz = tz - u.pos.z, hd = Math.hypot(dx, dz) || 1
  const desiredYaw = yawTo(dx, dz)
  const gy = w.heightAt(u.pos.x, u.pos.z)
  let desiredPitch = clamp(Math.atan2(ty - u.pos.y, hd) * 0.9, -0.42, 0.42)
  // ground attack needs a dive, but keep safety altitude
  if (attack === 'ground') desiredPitch = clamp(Math.atan2(ty - (u.pos.y - 0), hd) * 0.9, u.pos.y - gy > 95 ? -0.38 : -0.08, 0.3)
  if (u.pos.y < gy + 62) desiredPitch = Math.max(desiredPitch, 0.24)
  if (u.pos.y > 500) desiredPitch = Math.min(desiredPitch, -0.08)
  const prevYaw = u.yaw
  const yawDiff = wrapAngle(desiredYaw - u.yaw)
  const yawStep = clamp(yawDiff * 2.2, -0.62, 0.62) * dt
  u.yaw = wrapAngle(u.yaw + yawStep)
  u.pitch = clamp(damp(u.pitch || 0, desiredPitch, 1.5, dt), -0.5, 0.5)
  const fd = dirFrom(u.yaw, u.pitch)
  u.pos.x = clamp(u.pos.x + fd.x * u.speed * dt, -2300, 2300)
  u.pos.y = Math.max(gy + 30, u.pos.y + fd.y * u.speed * dt)
  u.pos.z = clamp(u.pos.z + fd.z * u.speed * dt, -2300, 2300)
  u.vel.set(fd.x * u.speed, fd.y * u.speed, fd.z * u.speed)
  const yawRate = wrapAngle(u.yaw - prevYaw) / Math.max(dt, 1e-4)
  u.roll = damp(u.roll || 0, clamp(yawRate * 2.0, -1.05, 1.05), 3.6, dt)
  // shooting
  ai.pauseT -= dt; ai.fireT -= dt
  if (lead && attack) {
    const dirAim = Math.atan2(-(lead.x - u.pos.x), -(lead.z - u.pos.z))
    const err = Math.abs(wrapAngle(dirAim - u.yaw))
    const maxErr = attack === 'air' ? 0.075 : 0.09
    if (ai.burst <= 0 && ai.pauseT <= 0 && err < maxErr) { ai.burst = Math.floor(rand(7, 14)); ai.pauseT = rand(1.5, 2.8); ai.fireT = 0; ai.burstAir = attack === 'air' }
    let guard = 0
    while (ai.burst > 0 && ai.fireT <= 0 && guard++ < 2) { aiFire(b, u, 'bullet', target, lead, attack === 'air' ? 0.021 : 0.028); ai.burst--; ai.fireT += 0.095 }
    if (attack === 'ground') {
      ai.rocketT -= dt
      if (ai.rocketT <= 0 && err < 0.07 && dT < 640 && u.pos.y - gy > 75 && u.pos.y < gy + 330) { ai.salvo = 2; ai.salvoT = 0; ai.rocketT = rand(5.5, 8) }
    }
  } else ai.rocketT = Math.min(ai.rocketT, 2)
  if (ai.salvo > 0) {
    ai.salvoT -= dt
    if (ai.salvoT <= 0 && lead) { ai.salvoT = 0.24; ai.salvo--; const lp = leadPoint(u, target, 200, 0.85); aiFire(b, u, 'rocket', target, lp, 0.03) }
    else if (!lead) ai.salvo = 0
  }
  void cfg
}
