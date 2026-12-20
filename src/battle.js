import * as THREE from 'three'
import { MAP, CAP_DEFS, SPAWNS, VEHICLES, ENEMY, ALLY_NAMES, MODULE_INFO } from './config.js'
import { Effects } from './effects.js'
import { buildVehicleModel, animateAirModel, updateWheelSuspension } from './models.js'
import { hitUnit, splashUnit, updateDamage, extinguishFire, startCrewReplenish, effectiveSpeedFactor, effectiveTurretFactor, effectiveReloadTime, canFireGun } from './damage.js'
import { clamp, lerp, damp, rand, wrapAngle, approachAngle, dirFrom, yawTo, rayOBB, raySphere, TAU } from './utils.js'
import { aiUpdate, spawnInitial, spawnReinforcementFor } from './ai.js'

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export const START_TICKETS = 800
export const DRAIN_RATE = 1.25
export const QUOTAS = {
  ally: { tank: 6, spaa: 2, heli: 1, plane: 2 },
  enemy: { tank: 6, spaa: 2, heli: 1, plane: 2 },
}

export class Battle {
  constructor(renderer, scene, camera, world, audio, callbacks) {
    this.renderer = renderer; this.scene = scene; this.camera = camera; this.world = world; this.audio = audio; this.cb = callbacks || {}
    this.unitsGroup = new THREE.Group(); this.fxGroup = new THREE.Group(); scene.add(this.unitsGroup, this.fxGroup)
    this.fx = new Effects(this.fxGroup)
    this.input = { keys: new Set(), primary: false, firePulse: false, secondaryPressed: false, rmbHeld: false, zoomToggle: false, joyX: 0, joyY: 0, mouseDX: 0, mouseDY: 0, touchDX: 0, touchDY: 0, touchUp: false, touchDown: false, touchFire: false, touchSecondary: false }
    this._v1 = V3(); this._v2 = V3(); this._v3 = V3(); this._q = new THREE.Quaternion()
    this.camera.fov = 58; this.camera.near = 0.3; this.camera.far = 9500
    this.nextId = 1
    this.reset()
  }

  reset() {
    for (const o of [...this.unitsGroup.children]) this.unitsGroup.remove(o)
    this.fx.clear()
    this.units = []; this.projectiles = []; this.wrecks = []
    this.tickets = { ally: START_TICKETS, enemy: START_TICKETS }
    this.stats = { kills: 0, deaths: 0, score: 0, credits: 0, shots: 0, hits: 0, caps: 0 }
    this.caps = CAP_DEFS.map(c => ({ ...c, owner: null, progress: 0, capturing: null, contested: false, countAlly: 0, countEnemy: 0 }))
    for (let i = 0; i < this.caps.length; i++) this.world.setCapFlag(i, 0xd8d5cc)
    this.time = 0; this.ended = false; this.result = null; this.playerUnit = null; this.player = null; this.spectate = { pos: V3(0, 30, 240), t: 0 }
    this.playerRespawnT = 0; this.lastPlayerHit = null; this.lastPlayerHitT = 0
    this.reinforce = { ally: { tank: 10, spaa: 16, heli: 22, plane: 24 }, enemy: { tank: 10, spaa: 16, heli: 22, plane: 24 } }
    this.input.keys.clear(); this.input.primary = false; this.input.firePulse = false; this.input.secondaryPressed = false; this.input.mouseDX = 0; this.input.mouseDY = 0; this.input.touchDX = 0; this.input.touchDY = 0
    this.camera.position.set(90, 55, 560); this.camera.lookAt(0, 20, 120); this.camera.fov = 58; this.camera.updateProjectionMatrix()
    this.warnings = {}
    spawnInitial(this)
  }

  warn(key, text, cooldown = 3) {
    const now = this.time
    if (this.warnings[key] && now - this.warnings[key] < cooldown) return
    this.warnings[key] = now; this.emit('onMessage', text, 'warn')
  }
  emit(name, ...args) { if (this.cb[name]) this.cb[name](...args) }

  // =========================================================
  //  Units
  // =========================================================
  createUnit(team, kind, opts = {}) {
    const isPlayer = !!opts.isPlayer
    let cfg, variant, name, short, armor, reward, ticket
    const base = VEHICLES[kind]
    if (isPlayer) {
      cfg = { ...base, ...(kind === 'tank' || kind === 'spaa' ? { armor: base.armor, shell: base.shell, missile: base.missile } : { shell: base.shell, rocket: base.rocket }) }
      variant = base.variant; name = base.name; short = base.short; armor = base.armor; reward = 0; ticket = 9
    } else if (team === 'enemy') {
      const e = ENEMY[kind]; cfg = { ...e, ...(base.armor ? { armor: base.armor } : {}) }; cfg.armor = e.armor; cfg.shell = e.shell; if (e.rocket) cfg.rocket = e.rocket; if (e.missile) cfg.missile = e.missile
      variant = e.variant; name = e.name; short = e.short; armor = e.armor; reward = e.reward; ticket = e.ticket
    } else {
      const e = ENEMY[kind], list = ALLY_NAMES[kind]; short = list[Math.floor(Math.random() * list.length)]; name = short
      cfg = { ...e, shell: base.shell, ...(base.rocket ? { rocket: base.rocket } : {}), ...(base.missile ? { missile: base.missile } : {}) }
      variant = base.variant; armor = base.armor; reward = e.reward; ticket = e.ticket
    }
    const model = buildVehicleModel(kind, team, variant)
    this.unitsGroup.add(model)
    const u = {
      id: this.nextId++, team, kind, isPlayer, cfg, name, short, model, variant,
      pos: V3(), yaw: opts.yaw || 0, pitch: 0, roll: 0, speed: 0, vel: V3(), alive: true, ai: !isPlayer,
      armor, reward, ticket, turretYawWorld: opts.yaw || 0, gunPitch: 0, reload: 0, dustT: rand(0.4), smokeT: 0, trailT: 0, spinDir: Math.random() < 0.5 ? 1 : -1,
      ai: !isPlayer ? { objective: opts.objective ?? 0, lane: rand(TAU), laneR: rand(22, 62), scanT: rand(0.4), target: null, holdT: 0, burst: 0, pauseT: rand(1, 3), rocketT: rand(2, 5), orbitPhase: rand(TAU), orbitDir: optionsSign(opts, Math.random() < 0.5 ? 1 : -1), orbitR: kind === 'plane' ? rand(620, 880) : rand(190, 320), orbitCx: opts.orbitCx ?? 0, orbitCz: opts.orbitCz ?? (team === 'enemy' ? -80 : 60), alt: kind === 'plane' ? rand(190, 250) : rand(58, 88), anchor: null, salvo: 0, salvoT: 0, fireT: 0 } : null,
      hitCenter: kind === 'plane' ? 0.5 : kind === 'heli' ? 1.8 : 1.5,
      hitRadius: kind === 'plane' ? 5.8 : kind === 'heli' ? 5.1 : kind === 'tank' ? 4.2 : 3.9,
    }
    if (u.ai) {
      u.ai.anchor = opts.anchor ? { ...opts.anchor } : { x: opts.x ?? 0, z: opts.z ?? 0 }
      if (!opts.objective && kind === 'tank') u.ai.objective = Math.floor(Math.random() * 3)
    }
    if (opts.x !== undefined) { u.pos.x = opts.x; u.pos.z = opts.z }
    if (opts.alt !== undefined) u.pos.y = this.world.heightAt(u.pos.x, u.pos.z) + opts.alt
    else if (kind === 'tank' || kind === 'spaa') u.pos.y = this.world.heightAt(u.pos.x, u.pos.z)
    initDamageModelSafe(u)
    u.model.position.copy(u.pos); u.model.rotation.order = 'YXZ'; u.model.rotation.set(0, u.yaw, 0)
    if (opts.noAdd) return u
    this.units.push(u)
    return u
  }

  spawnPlayer(kind) {
    const pOld = this.playerUnit
    if (pOld && pOld.alive) this.removeUnitModel(pOld)
    let u
    if (kind === 'tank' || kind === 'spaa') {
      const sp = SPAWNS.allyGround
      u = this.createUnit('ally', kind, { isPlayer: true, x: sp.x + rand(-7, 7), z: sp.z + rand(-5, 3), yaw: 0 })
    } else if (kind === 'heli') {
      const sp = SPAWNS.allyHeli
      u = this.createUnit('ally', kind, { isPlayer: true, x: sp.x + rand(-4, 4), z: sp.z + rand(-4, 4), alt: sp.alt, yaw: 0 })
    } else {
      const sp = SPAWNS.allyPlane
      u = this.createUnit('ally', kind, { isPlayer: true, x: sp.x, z: sp.z, alt: sp.alt, yaw: 0 })
    }
    this.playerUnit = u
    const cfg = u.cfg
    const p = {
      kind, cfg, aimYaw: u.yaw, aimPitch: kind === 'plane' ? 0.02 : -0.04, aimYawOff: 0, aimPitchOff: 0,
      reload: 0, ammo: cfg.shell.ammo, ammoMax: cfg.shell.ammo, secondaryAmmo: cfg.missile?.ammo ?? cfg.rocket?.ammo ?? 0, secondaryMax: cfg.missile?.ammo ?? cfg.rocket?.ammo ?? 0,
      secondaryCooldown: 0, salvo: 0, salvoT: 0, salvoIdx: 0, throttle: 0.8, roll: 0, fov: 60, zoomToggle: false, zoomed: false, shake: 0, invuln: 2.0,
      lockTarget: null, lockT: 0, hVel: V3(), hVelTarget: V3(), vy: 0, bodyYaw: u.yaw, bank: 0, tiltPitch: 0, muzzleIdx: 0, hitFlash: 0, salvoAcc: 0,
      yawRate: 0, align: true, dead: false, lastDamageText: '', lastDamageT: 0, deathReason: '', accelerating: 0,
    }
    this.player = p
    u.speed = kind === 'plane' ? 132 : 0
    u.aimYaw = p.aimYaw; u.turretWorld = u.yaw; u.turretLocal = 0
    this.spectate.pos.copy(u.pos)
    this.audio.startEngine(kind)
    this.emit('onPlayerSpawn', u)
  }

  removeUnitModel(u) { if (u.model && u.model.parent) u.model.parent.remove(u.model) }

  // =========================================================
  //  Core update
  // =========================================================
  update(dtRaw) {
    if (this.ended) { this.updateCamera(dtRaw); this.fx.update(dtRaw, this.time); return }
    const dt = Math.min(0.05, dtRaw)
    this.time += dt
    if (this.playerRespawnT > 0) this.playerRespawnT -= dt

    // player
    const pu = this.playerUnit, p = this.player
    if (pu && p) {
      this.processAim(dt)
      if (pu.alive && !p.dead) {
        if (pu.kind === 'tank' || pu.kind === 'spaa') this.updatePlayerGround(pu, p, dt)
        else if (pu.kind === 'heli') this.updatePlayerHeli(pu, p, dt)
        else this.updatePlayerPlane(pu, p, dt)
        this.updateDamageFor(pu, dt)
      }
    }
    // AI
    for (const u of [...this.units]) {
      if (!u.alive || !u.ai) continue
      aiUpdate(this, u, dt)
      if (u.alive) this.updateDamageFor(u, dt)
      if (u.alive && (u.kind === 'tank' || u.kind === 'spaa')) this.syncGroundVisual(u, dt)
      else if (u.alive) this.syncAirVisual(u, dt)
    }
    // reinforcement timers
    for (const team of ['ally', 'enemy']) {
      for (const kind of ['tank', 'spaa', 'heli', 'plane']) {
        const alive = this.units.reduce((n, u) => n + (u.team === team && u.kind === kind && u.alive && u.ai ? 1 : 0), 0)
        if (alive < QUOTAS[team][kind] && this.tickets[team] > 0) {
          this.reinforce[team][kind] -= dt
          if (this.reinforce[team][kind] <= 0) {
            spawnReinforcementFor(this, team, kind)
            this.reinforce[team][kind] = kind === 'tank' ? rand(9, 15) : kind === 'spaa' ? rand(15, 22) : rand(20, 30)
          }
        } else this.reinforce[team][kind] = Math.max(this.reinforce[team][kind], kind === 'tank' ? 8 : 14)
      }
    }
    // projectiles
    this.updateProjectiles(dt)
    // wrecks
    for (let i = this.wrecks.length - 1; i >= 0; i--) {
      const w = this.wrecks[i]; w.t -= dt; w.smokeT -= dt
      if (w.smokeT <= 0) {
        w.smokeT = 0.16
        this.fx.smokePuff({ x: w.pos.x + rand(-1.2, 1.2), y: w.pos.y + rand(1.6, 3.2), z: w.pos.z + rand(-1.2, 1.2) }, { x: rand(-0.7, 0.7) + 1.1, y: rand(3.4, 6), z: rand(-0.7, 0.7) + 0.5 }, rand(2.6, 4.2), 3.4, 0.1, 0.5)
        if (w.t > 8 && Math.random() < 0.65) this.fx.add.spawn({ x: w.pos.x + rand(-1, 1), y: w.pos.y + rand(1, 2.4), z: w.pos.z + rand(-1, 1), vx: rand(-1, 1), vy: rand(2.5, 5), vz: rand(-1, 1), life: rand(0.35, 0.7), size: rand(1.6, 3.4), sizeEnd: 0.5, r: 1, g: 0.58, b: 0.2, r2: 0.6, g2: 0.1, b2: 0.02, a: 0.8, drag: 0.8 })
      }
      if (w.t <= 0) { this.removeUnitModel(w.unit); this.wrecks.splice(i, 1) }
    }
    // caps
    this.updateCaps(dt)
    // tickets bleed
    for (const cap of this.caps) {
      if (cap.owner && !cap.contested) {
        const other = cap.owner === 'ally' ? 'enemy' : 'ally'
        this.tickets[other] = Math.max(0, this.tickets[other] - DRAIN_RATE * dt)
      }
    }
    if (!this.ended) this.checkEnd()
    // world & camera
    this.world.update(dt, this.time, this.fx)
    this.updateCamera(dt)
    const sz = this.renderer.getDrawingBufferSize(this._v1)
    this.fx.setViewport(sz.y, this.camera.fov)
    this.fx.update(dt, this.time)
    this.fx.syncTracers(this.projectiles)
    this.input.secondaryPressed = false
    this.input.firePulse = false
    if (p && p.hitFlash > 0) p.hitFlash = Math.max(0, p.hitFlash - dt * 2.5)
    this.emit('onFrame', this, dt)
  }

  updateDamageFor(u, dt) {
    if (!u.alive) return
    const ev = updateDamage(u, dt)
    if (u.fire > 0 && u.ai) {
      u.aiFireT = (u.aiFireT ?? 3.6) - dt
      if (u.aiFireT <= 0) { u.fire = 0; u.aiFireT = undefined }
    }
    if (u.isPlayer) {
      if (ev.crewBurned.length) this.emit('onPlayerDamageMsg', `ЭКИПАЖ ГОРИТ: ${ev.crewBurned.join(', ')}`, 'fire')
      if (ev.extinguished && u.fire <= 0) this.emit('onPlayerDamageMsg', 'ПОЖАР ПОТУШЕН', 'info')
      if (ev.replenished) this.emit('onPlayerDamageMsg', `В СТРОЙ ВЕРНУЛСЯ: ${ev.replenished}`, 'good')
    }
    if (!u.alive) return
    if (u.crewCount() === 0) { this.destroyUnit(u, u.doomedBy || null, 'экипаж', 'Экипаж выведен из строя'); return }
    if (u.kind === 'plane' || u.kind === 'heli') {
      if (u.modules.pilot?.dead) { this.destroyUnit(u, u.doomedBy || null, 'пилот', 'Пилот погиб'); return }
    }
    if (ev.exploded) {
      let reason = 'Боеукладка сдетонировала'
      if (ev.detonated) reason = 'Детонация боекомплекта'
      else if (u.kind === 'plane' || u.kind === 'heli') reason = u.doomed?.reason || 'Машина потеряна'
      this.destroyUnit(u, u.doomedBy || null, u.doomedBy ? 'системы' : 'пожар', reason)
    } else if (ev.detonated) {
      this.destroyUnit(u, u.doomedBy || null, 'БК', 'Детонация боекомплекта')
    }
  }

  // =========================================================
  //  Aim & player controls
  // =========================================================
  processAim(dt) {
    const inp = this.input, p = this.player, u = this.playerUnit
    if (!p || !u) return
    const dx = inp.mouseDX + inp.touchDX, dy = inp.mouseDY + inp.touchDY
    inp.mouseDX = 0; inp.mouseDY = 0; inp.touchDX = 0; inp.touchDY = 0
    if (p.kind === 'plane') {
      const sens = 0.00165
      p.aimYawOff = clamp(p.aimYawOff - dx * sens, -0.56, 0.56)
      p.aimPitchOff = clamp(p.aimPitchOff - dy * sens, -0.42, 0.42)
      const k = inp.keys
      if (k.has('KeyA')) p.aimYawOff = clamp(p.aimYawOff + dt * 1.1, -0.56, 0.56)
      if (k.has('KeyD')) p.aimYawOff = clamp(p.aimYawOff - dt * 1.1, -0.56, 0.56)
    } else if (p.kind === 'heli') {
      const sens = 0.0021
      p.aimYaw -= dx * sens
      p.aimPitch = clamp(p.aimPitch - dy * sens, -0.78, 0.42)
    } else {
      const pz = inp.zoomToggle || (p.kind === 'tank' && inp.rmbHeld)
      p.zoomed = pz
      const sens = pz ? 0.00095 : 0.00205
      p.aimYaw -= dx * sens
      const lo = p.kind === 'tank' ? -0.14 : -0.2, hi = p.kind === 'tank' ? 0.24 : 0.95
      p.aimPitch = clamp(p.aimPitch - dy * sens, lo, hi)
    }
  }

  groundMove(u, p, dt, fwd, steer, cfg) {
    const w = this.world, half = MAP.half - 30
    let sf = effectiveSpeedFactor(u)
    const oneTrack = u.modules.trackL?.dead !== u.modules.trackR?.dead && (u.modules.trackL?.dead || u.modules.trackR?.dead)
    let target = fwd >= 0 ? fwd * cfg.maxSpeed * sf : fwd * cfg.reverse * (0.45 + 0.55 * sf)
    const accel = Math.abs(fwd) > 0.03 ? cfg.accel * (p?.accelerating ? 1.25 : 0.48) : 4.2
    // water & deep slopes slow down
    const groundH = w.heightAt(u.pos.x, u.pos.z)
    u.speed = damp(u.speed, u.alive ? target : 0, accel, dt)
    if (u.speed > 0.05 && groundH < w.waterY + 3.0) u.speed = damp(u.speed, target * 0.45, 6, dt)
    let driverF = u.crew[0] && !u.crew[0].alive ? 0.5 : 1
    let turn = -steer * cfg.hullTurn * driverF * (0.4 + 0.6 * Math.min(1, Math.abs(u.speed) / cfg.maxSpeed)) * (u.speed >= -0.05 ? 1 : -1)
    if (oneTrack) turn += (u.modules.trackL?.dead ? 1 : -1) * (u.modules.trackR?.dead ? -1 : 1) * 0.0 + (u.modules.trackL?.dead ? 1 : -1) * 0.22 * (u.speed >= 0 ? 1 : -1)
    u.yaw = wrapAngle(u.yaw + turn * dt)
    const dx = -Math.sin(u.yaw) * u.speed * dt, dz = -Math.cos(u.yaw) * u.speed * dt
    const tryMove = (nx, nz) => {
      nx = clamp(nx, -half, half); nz = clamp(nz, -half, half)
      if (w.heightAt(nx, nz) < w.waterY + 1.5) return false
      if (w.collideCircle(nx, nz, 3.2)) return false
      return true
    }
    let nx = u.pos.x + dx, nz = u.pos.z + dz, moved = false
    if (tryMove(nx, nz)) moved = true
    else if (Math.abs(dx) > 0.001 && tryMove(u.pos.x + dx, u.pos.z)) { nx = u.pos.x + dx; nz = u.pos.z; moved = true; u.speed *= 0.8 }
    else if (Math.abs(dz) > 0.001 && tryMove(u.pos.x, u.pos.z + dz)) { nx = u.pos.x; nz = u.pos.z + dz; moved = true; u.speed *= 0.8 }
    if (!moved) { u.speed *= -0.12; nx = u.pos.x; nz = u.pos.z }
    if ((nx <= -half + 1 || nx >= half - 1 || nz <= -half + 1 || nz >= half - 1) && u.speed !== 0) {
      if (u.isPlayer) this.warn('boundary', 'ГРАНИЦА РАЙОНА БОЕВЫХ ДЕЙСТВИЙ — ВЕРНИТЕСЬ НА ПОЗИЦИЮ')
    }
    u.pos.x = nx; u.pos.z = nz; u.pos.y = w.heightAt(nx, nz)
    u.vel.set(-Math.sin(u.yaw) * u.speed, 0, -Math.cos(u.yaw) * u.speed)
    // dust particles
    if (Math.abs(u.speed) > 3.5) {
      u.dustT -= dt
      if (u.dustT <= 0) {
        u.dustT = 0.075
        const bx = u.pos.x + Math.sin(u.yaw) * 3.2, bz = u.pos.z + Math.cos(u.yaw) * 3.2
        this.fx.dust({ x: bx + rand(-1.3, 1.3), y: w.heightAt(bx, bz), z: bz + rand(-1.2, 1.2) }, { x: u.vel.x, y: 0, z: u.vel.z }, rand(1.2, 2.1), 0.3, u.speed > 2 ? [0.55, 0.5, 0.4] : [0.45, 0.4, 0.33])
      }
    }
  }

  updatePlayerGround(u, p, dt, isRemote = false) {
    const inp = this.input, k = inp.keys, cfg = p.cfg
    p.reload = Math.max(0, p.reload - dt); p.secondaryCooldown = Math.max(0, p.secondaryCooldown - dt); p.invuln = Math.max(0, p.invuln - dt)
    const fwd = clamp((k.has('KeyW') ? 1 : 0) - (k.has('KeyS') ? 1 : 0) + inp.joyY, -1, 1)
    const steer = clamp((k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0) + inp.joyX, -1, 1)
    p.accelerating = k.has('ShiftLeft') || k.has('ShiftRight')
    this.groundMove(u, p, dt, fwd, steer, cfg)
    // turret / gun
    const tf = effectiveTurretFactor(u)
    u.turretWorld = approachAngle(u.turretWorld ?? p.aimYaw, p.aimYaw, cfg.turretSpeed * tf * dt)
    u.turretLocal = wrapAngle(u.turretWorld - u.yaw)
    const mu = u.model.userData
    mu.turret.rotation.y = u.turretLocal
    const gp = clamp(p.aimPitch, -0.14, p.kind === 'spaa' ? 1.15 : 0.44)
    mu.gunPivot.rotation.x = damp(mu.gunPivot.rotation.x, gp, 14, dt)
    p.align = Math.abs(wrapAngle(u.turretWorld - p.aimYaw)) < 0.055
    u.gunPitch = gp
    // lock-on for SPAA
    if (p.kind === 'spaa') this.updateLock(dt)
    // fire primary
    if ((inp.primary || inp.firePulse) && p.reload <= 0 && p.ammo > 0) {
      if (!canFireGun(u)) { this.warn('gunDead', 'ОРУДИЕ ВЫВЕДЕНО ИЗ СТРОЯ — ОЖИДАЙТЕ РЕМОНТА', 4) }
      else if (!p.align) { this.warn('align', 'БАШНЯ ДОВОРАЧИВАЕТСЯ НА ЦЕЛЬ', 1.2) }
      else this.firePlayerGun(u, p)
    }
    if (p.kind === 'spaa' && inp.secondaryPressed) this.fireMissile(u, p)
    // suspension
    updateWheelSuspension(u.model, u.pos, u.yaw, u.speed, dt, (x, z) => this.world.heightAt(x, z))
  }

  firePlayerGun(u, p) {
    const cfg = p.cfg, mu = u.model.userData, isTank = p.kind === 'tank', isSpaa = p.kind === 'spaa'
    const aim = this.aim || this.getAimSolution(isTank ? 1700 : 1250)
    let muzzle = mu.muzzle
    if (isSpaa) { p.muzzleIdx = (p.muzzleIdx + 1) % mu.muzzles.length; muzzle = mu.muzzles[p.muzzleIdx] }
    const mp = muzzle.getWorldPosition(this._v1).clone()
    const dir = this._v2.copy(aim.point).sub(mp).normalize().clone()
    const moving = Math.abs(u.speed) > 4
    const gunnerDead = u.crew[1] && !u.crew[1].alive
    const sp = (isTank ? 0.0012 : 0.0055) + (gunnerDead ? 0.011 : 0) + (moving && isTank ? 0.002 : 0)
    dir.x += rand(-sp, sp); dir.y += rand(-sp, sp); dir.z += rand(-sp, sp); dir.normalize()
    const col = [1, isTank ? 0.62 : 0.82, isTank ? 0.25 : 0.42]
    this.spawnProjectile({
      pos: mp, vel: dir.multiplyScalar(cfg.shell.speed), team: u.team, owner: u, weapon: isTank ? '125-мм БОПС' : '30-мм очередь',
      cat: isTank ? 'shell' : 'bullet', pen: cfg.shell.pen, damage: cfg.shell.damage, blast: cfg.shell.blast, life: isTank ? 4.5 : 1.9,
      color: col, tracerR: isTank ? 0.17 : 0.065, tracerLen: isTank ? 18 : 11, spaa: isSpaa, heat: false,
    })
    p.ammo--; p.reload = effectiveReloadTime(u, cfg.shell.reload)
    if (isSpaa) p.reload *= 1 // fire rate unchanged for balance
    this.stats.shots++
    this.fx.muzzle(mp, dir, col, isTank ? 2.6 : 0.9)
    if (isTank) { this.audio.tankShot(); p.shake = Math.max(p.shake, 0.65) } else { this.audio.cannon(); p.shake = Math.max(p.shake, 0.06) }
    if (isTank) {
      // dust kicked up by muzzle blast
      this.fx.dust({ x: mu.muzzle.getWorldPosition(this._v3).x - dir.x * 2, y: u.pos.y + 0.3, z: mu.muzzle.getWorldPosition(this._v3).z - dir.z * 2 }, { x: dir.x * 8, y: 0, z: dir.z * 8 }, 1.6, 0.4)
    }
  }

  fireMissile(u, p) {
    if (p.secondaryCooldown > 0 || p.secondaryAmmo <= 0) return
    const cfg = p.cfg
    if (!u.modOk('radar') || !u.modOk('optics')) { this.warn('noRadar', 'РЛС / ОПТИКА ПОВРЕЖДЕНЫ — ПУСК НЕВОЗМОЖЕН', 3); return }
    const aim = this.aim || this.getAimSolution(2200)
    const tgt = p.lockTarget && p.lockTarget.alive ? p.lockTarget : null
    const mp = u.model.userData.muzzle.getWorldPosition(this._v1).clone(); mp.y += 0.5; mp.x += rand(-0.8, 0.8)
    let dir
    if (tgt) dir = this._v2.set(tgt.pos.x - mp.x, tgt.pos.y + tgt.hitCenter - mp.y, tgt.pos.z - mp.z).normalize().clone()
    else dir = this._v2.copy(aim.point).sub(mp).normalize().clone()
    this.spawnProjectile({ pos: mp, vel: dir.multiplyScalar(cfg.missile.speed), team: u.team, owner: u, weapon: 'ЗУР «Стрела»', cat: 'missile', pen: cfg.missile.pen, damage: cfg.missile.damage, blast: cfg.missile.blast, life: 8, color: [1, 0.92, 0.68], tracerR: 0.24, tracerLen: 14, target: tgt, turnRate: 2.8, accel: 220, maxSpeed: 440 })
    p.secondaryAmmo--; p.secondaryCooldown = cfg.missile.reload; p.shake = Math.max(p.shake, 0.35)
    this.fx.muzzle(mp, dir, [1, 0.8, 0.4], 2.2); this.audio.missile()
  }

  updateLock(dt) {
    const p = this.player, u = this.playerUnit
    if (!p || !u) return
    if (!u.modOk('radar') || !u.modOk('optics')) { p.lockTarget = null; p.lockT = 0; return }
    const aim = this.aim, camDir = aim ? aim.dir : this.camera.getWorldDirection(this._v1)
    const origin = this.camera.position
    let best = null, bestScore = 1e9
    for (const e of this.units) {
      if (!e.alive || e.team === u.team || (e.kind !== 'heli' && e.kind !== 'plane')) continue
      const vx = e.pos.x - origin.x, vy = e.pos.y + e.hitCenter - origin.y, vz = e.pos.z - origin.z, d = Math.hypot(vx, vy, vz)
      if (d > 1900) continue
      const dot = (vx * camDir.x + vy * camDir.y + vz * camDir.z) / d
      if (dot < Math.cos(0.3)) continue
      const score = (1 - dot) * 1200 + d * 0.22
      if (score < bestScore) { bestScore = score; best = e }
    }
    if (best !== p.lockTarget) { p.lockTarget = best; p.lockT = 0; if (best) this.audio.lock() }
    if (p.lockTarget) p.lockT += dt
  }

  updatePlayerHeli(u, p, dt) {
    const inp = this.input, k = inp.keys, cfg = p.cfg, w = this.world
    p.reload = Math.max(0, p.reload - dt); p.secondaryCooldown = Math.max(0, p.secondaryCooldown - dt); p.invuln = Math.max(0, p.invuln - dt)
    const dead = u.engineOut || u.doomed
    const fwd = clamp((k.has('KeyW') ? 1 : 0) - (k.has('KeyS') ? 1 : 0) + inp.joyY, -1, 1)
    const strafe = clamp((k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0) + inp.joyX, -1, 1)
    const up = (k.has('Space') && !k.has('KeyC')) ? 1 : 0
    const dn = (k.has('KeyC') || k.has('ControlLeft')) ? 1 : 0
    let vert = up - dn + ((inp.touchUp ? 1 : 0) - (inp.touchDown ? 1 : 0))
    vert = clamp(vert, -1, 1)
    const boost = (k.has('ShiftLeft') || k.has('ShiftRight')) && !dead
    const engineF = u.modOk('engine') ? 1 : 0.25
    const speedMax = (boost ? cfg.boost : cfg.maxSpeed) * engineF * (u.crew[0] && !u.crew[0].alive ? 0.6 : 1)
    const sy = Math.sin(p.aimYaw), cy = Math.cos(p.aimYaw)
    // forward = (-sin,0,-cos), right = (cos,0,-sin)
    const tvx = (-sy * fwd + cy * strafe) * speedMax, tvz = (-cy * fwd - sy * strafe) * speedMax
    p.hVel.x = damp(p.hVel.x, dead ? p.hVel.x * 0.99 : tvx, cfg.accel, dt)
    p.hVel.z = damp(p.hVel.z, dead ? p.hVel.z * 0.99 : tvz, cfg.accel, dt)
    const targetVy = dead ? -9 : vert * cfg.climb * (boost && vert > 0 ? 1.15 : 1)
    p.vy = damp(p.vy, targetVy, dead ? 0.8 : 2.6, dt)
    u.pos.x += p.hVel.x * dt; u.pos.z += p.hVel.z * dt; u.pos.y += p.vy * dt
    const groundY = w.heightAt(u.pos.x, u.pos.z)
    // terrain collision / emergency hover
    if (u.pos.y < groundY + 2.0) {
      if ((u.speed + p.hVel.length()) > 22 && (dead || p.vy < -10)) {
        this.destroyUnit(u, u.doomedBy || null, 'земля', 'Столкновение с землёй'); return
      }
      u.pos.y = groundY + 2.0; p.vy = Math.max(0, p.vy)
    }
    const maxAlt = 520
    if (u.pos.y > maxAlt) { u.pos.y = maxAlt; p.vy = Math.min(0, p.vy) }
    const half = MAP.half - 20
    if (Math.abs(u.pos.x) > half || Math.abs(u.pos.z) > half) {
      u.pos.x = clamp(u.pos.x, -half, half); u.pos.z = clamp(u.pos.z, -half, half)
      this.warn('boundary', 'ГРАНИЦА РАЙОНА БОЕВЫХ ДЕЙСТВИЙ — ВЕРНИТЕСЬ НА ПОЗИЦИЮ')
    }
    u.speed = Math.hypot(p.hVel.x, p.hVel.z); u.vel.set(p.hVel.x, p.vy, p.hVel.z)
    u.yaw = u.doomed ? u.yaw + dt * 2.4 * u.spinDir : approachAngle(u.yaw, p.aimYaw, (u.tailRotorOut ? 2.6 : 2.3) * dt)
    // visual banking
    const targetBank = -strafe * 0.34 - (u.tailRotorOut ? 0.35 : 0)
    const targetPitch = -fwd * 0.12 + clamp(p.vy / cfg.climb, -1, 1) * 0.08
    p.bank = damp(p.bank, targetBank, 3.2, dt)
    p.tiltPitch = damp(p.tiltPitch, targetPitch, 3.2, dt)
    u.model.position.copy(u.pos); u.model.rotation.set(p.tiltPitch + (u.doomed ? 0.4 : 0), u.yaw, p.bank)
    u.turretWorld = p.aimYaw
    const gp = u.model.userData.gunPivot; if (gp) gp.rotation.x = damp(gp.rotation.x, clamp(p.aimPitch + 0.1, -0.9, 0.8), 12, dt)
    animateAirModel(u.model, 'heli', dt)
    // firing
    if ((inp.primary || inp.firePulse) && p.reload <= 0 && p.ammo > 0 && canFireGun(u)) this.firePlayerAirGun(u, p)
    if (inp.secondaryPressed) this.startSalvo(u, p)
    this.updateSalvo(u, p, dt)
    // rotor wash dust near ground
    if (u.pos.y < groundY + 14) { u.dustT -= dt; if (u.dustT <= 0) { u.dustT = 0.06; const a = rand(TAU); this.fx.dust({ x: u.pos.x + Math.cos(a) * 5, y: groundY, z: u.pos.z + Math.sin(a) * 5 }, { x: Math.cos(a) * 16, y: 0.5, z: Math.sin(a) * 16 }, 2.2, 0.32) } }
    this.updateSmokeTrail(u, dt)
  }

  updatePlayerPlane(u, p, dt) {
    const inp = this.input, k = inp.keys, cfg = p.cfg, w = this.world
    p.reload = Math.max(0, p.reload - dt); p.secondaryCooldown = Math.max(0, p.secondaryCooldown - dt); p.invuln = Math.max(0, p.invuln - dt)
    if (k.has('KeyW') || inp.touchUp) p.throttle = clamp(p.throttle + 0.42 * dt, 0.25, 1)
    if (k.has('KeyS') || inp.touchDown) p.throttle = clamp(p.throttle - 0.42 * dt, 0.25, 1)
    const wantBoost = (k.has('ShiftLeft') || k.has('ShiftRight')) && p.throttle > 0.55
    const boost = wantBoost && u.modOk('engine') && u.modOk('weapons') ? 1 : 0
    p.accelerating = boost
    let targetSpeed = lerp(cfg.minSpeed, cfg.maxSpeed, p.throttle) + boost * cfg.boost
    if (!u.modOk('engine')) targetSpeed *= 0.74
    u.speed = damp(u.speed, targetSpeed, 0.5, dt)
    // steering from aim offsets
    const dmgYaw = u.modules.wingL?.dead || u.modules.wingR?.dead || u.modules.tail?.dead
    const turnF = (u.modOk('engine') ? 1 : 0.55) * (u.modules.wingL?.dead || u.modules.wingR?.dead || u.modules.tail?.dead ? 0.4 : 1) * (1 - Math.abs(p.aimYawOff) * 0.25)
    p.yawRate = clamp(p.aimYawOff * 1.7, -cfg.turn, cfg.turn) * turnF
    let targetPitch = clamp(p.aimPitchOff * 1.85, -1.15, 1.15)
    if (!u.modOk('engine') && !u.modOk('wingL') && !u.modOk('wingR')) targetPitch = -0.3
    // auto-recover from extreme bank near ground
    const gy = w.heightAt(u.pos.x, u.pos.z)
    const agl = u.pos.y - gy
    if (agl < 32 && u.pos.y < gy + 32) { if (u.pos.y < gy + 12) { targetPitch = Math.max(targetPitch, 0.22); this.warn('pullup', 'ВЫСОТА! ВЫВЕДЕНИЕ ИЗ ПИКИРОВАНИЯ', 1.8) } }
    if (u.doomed) {
      u.yaw = wrapAngle(u.yaw + dt * (u.doomed.spinDir || 2.8))
      targetPitch = -0.55
    }
    u.yaw = wrapAngle(u.yaw + p.yawRate * dt)
    u.pitch = clamp(damp(u.pitch, targetPitch, 2.4, dt), -1.0, 0.85)
    if (u.doomed) u.pitch = clamp(u.pitch - dt * 1.0, -1.15, 0.85)
    // boundary turn-back
    const over = Math.max(Math.abs(u.pos.x), Math.abs(u.pos.z)) - (MAP.half - 60)
    if (over > 0) {
      const cy2 = yawTo(-u.pos.x, -u.pos.z)
      u.yaw = approachAngle(u.yaw, cy2, dt * Math.min(0.95, 0.35 + over * 0.004))
      this.warn('boundary', 'ГРАНИЦА РАЙОНА БОЕВЫХ ДЕЙСТВИЙ — АВТОВОЗВРАТ', 3)
    }
    // flight
    const fd = dirFrom(u.yaw, u.pitch, this._v1)
    u.pos.addScaledVector(fd, u.speed * dt)
    if (u.pos.y > 720) { u.pos.y = 720; u.pitch = Math.min(u.pitch, 0) }
    u.vel.copy(fd).multiplyScalar(u.speed)
    p.roll = damp(p.roll, clamp(p.yawRate * 0.95 + p.aimYawOff * 0.3, -1.2, 1.2), 5, dt)
    u.model.position.copy(u.pos); u.model.rotation.set(u.pitch, u.yaw, p.roll, 'YXZ')
    animateAirModel(u.model, 'plane', dt, 0.25 + boost * 0.9 + p.throttle * 0.25)
    // crash check
    if (u.pos.y < gy + 1.9) {
      this.destroyUnit(u, u.doomedBy || null, 'земля', 'Столкновение с землёй'); return
    }
    if ((inp.primary || inp.firePulse) && p.reload <= 0 && p.ammo > 0 && canFireGun(u)) this.firePlayerAirGun(u, p)
    if (inp.secondaryPressed) this.startSalvo(u, p)
    this.updateSalvo(u, p, dt)
    // wingtip vapour when pulling G / boosting
    if (Math.abs(p.aimYawOff) > 0.28 || boost || Math.abs(p.aimPitchOff) > 0.25) {
      u.trailT -= dt
      if (u.trailT <= 0) {
        u.trailT = 0.045
        const right = this._v2.set(Math.cos(u.yaw), 0, -Math.sin(u.yaw))
        const span = u.team === 'enemy' ? 5.1 : 6.35
        for (const s of [-1, 1]) this.fx.smokePuff({ x: u.pos.x + right.x * span * s, y: u.pos.y + 0.3, z: u.pos.z + right.z * span * s }, { x: 0, y: 0.3, z: 0 }, 0.7, 0.95, 0.86, 0.28)
      }
    }
    this.updateSmokeTrail(u, dt)
  }

  firePlayerAirGun(u, p) {
    const cfg = p.cfg, mu = u.model.userData, aim = this.aim || this.getAimSolution(1800)
    const mp = mu.muzzle.getWorldPosition(this._v1).clone()
    const dir = this._v2.copy(aim.point).sub(mp).normalize().clone()
    const sp = 0.0035 + (u.crew[1] && !u.crew[1].alive ? 0.006 : 0)
    dir.x += rand(-sp, sp); dir.y += rand(-sp, sp); dir.z += rand(-sp, sp); dir.normalize()
    this.spawnProjectile({ pos: mp, vel: dir.multiplyScalar(cfg.shell.speed), team: u.team, owner: u, weapon: '30-мм пушка', cat: 'bullet', pen: cfg.shell.pen, damage: cfg.shell.damage, blast: cfg.shell.blast, life: 2.1, color: [1, 0.82, 0.42], tracerR: 0.09, tracerLen: 14 })
    p.ammo--; p.reload = effectiveReloadTime(u, cfg.shell.reload)
    this.stats.shots++
    this.fx.muzzle(mp, dir, [1, 0.75, 0.32], 0.85); this.audio.cannon(); p.shake = Math.max(p.shake, 0.045)
  }

  startSalvo(u, p) {
    if (p.secondaryCooldown > 0 || p.secondaryAmmo <= 0 || p.salvo > 0) return
    const r = p.cfg.rocket; if (!r) return
    if (!u.modOk('weapons')) { this.warn('wpnDead', 'ВООРУЖЕНИЕ ПОВРЕЖДЕНО', 3); return }
    p.salvo = Math.min(r.salvo, p.secondaryAmmo); p.salvoT = 0; p.secondaryCooldown = r.reload
  }

  updateSalvo(u, p, dt) {
    if (p.salvo <= 0) return
    p.salvoT -= dt
    if (p.salvoT > 0) return
    const r = p.cfg.rocket, mu = u.model.userData, aim = this.aim || this.getAimSolution(1700)
    p.salvoT = 0.11
    // rocket origin at wing/pylon muzzle
    const pods = mu.muzzles.slice(1)
    let mp
    if (pods.length) { const m = pods[p.salvoIdx % pods.length]; p.salvoIdx++; mp = m.getWorldPosition(this._v1).clone() } else mp = u.pos.clone().add(V3(0, 1, 0))
    const dir = this._v2.copy(aim.point).sub(mp).normalize().clone()
    const sp = 0.011
    dir.x += rand(-sp, sp); dir.y += rand(-sp, sp); dir.z += rand(-sp, sp); dir.normalize()
    const vel = dir.clone().multiplyScalar(r.speed)
    if (p.kind === 'plane') vel.addScaledVector(u.vel, 0.18)
    this.spawnProjectile({ pos: mp, vel, team: u.team, owner: u, weapon: p.kind === 'heli' ? 'НАР С-8' : 'РС-25', cat: 'rocket', pen: r.pen, damage: r.damage, blast: r.blast, life: 4.4, color: [1, 0.7, 0.26], tracerR: 0.22, tracerLen: 17, gravity: 1.4, heat: true })
    this.fx.muzzle(mp, dir, [1, 0.65, 0.25], 2.0); this.fx.smokePuff(mp, { x: dir.x * 3, y: 0.5, z: dir.z * 3 }, 1.4, 1.5, 0.5, 0.35)
    this.audio.rocket(); p.shake = Math.max(p.shake, 0.16)
    p.salvo--; p.secondaryAmmo--
  }

  updateSmokeTrail(u, dt) {
    if (!u.doomed && u.fire <= 0 && u.modOk('engine')) return
    u.smokeT -= dt
    if (u.smokeT > 0) return
    u.smokeT = 0.06
    const dark = 0.12 + Math.random() * 0.14
    if (u.fire > 0 && Math.random() < 0.7) this.fx.add.spawn({ x: u.pos.x + rand(-0.6, 0.6), y: u.pos.y + rand(0.3, 1.8), z: u.pos.z + rand(-0.6, 0.6), vx: rand(-1.5, 1.5), vy: rand(1, 3), vz: rand(-1.5, 1.5), life: 0.45, size: rand(1.4, 2.4), sizeEnd: 0.4, r: 1, g: 0.55, b: 0.2, r2: 0.6, g2: 0.1, b2: 0.03, a: 0.8, drag: 1 })
    this.fx.smokePuff({ x: u.pos.x, y: u.pos.y + 0.8, z: u.pos.z }, { x: -u.vel.x * 0.06, y: 0.6, z: -u.vel.z * 0.06 }, 1.8, 1.8, dark, 0.55)
  }

  // =========================================================
  //  Projectiles
  // =========================================================
  spawnProjectile(o) {
    const vel = o.vel.clone(), speed = vel.length()
    const p = {
      pos: o.pos.clone(), prev: o.pos.clone(), vel, baseSpeed: speed, speed, team: o.team, owner: o.owner, weapon: o.weapon || '—',
      cat: o.cat || 'bullet', pen: o.pen || 30, damage: o.damage || 20, blast: o.blast || 0, life: o.life || 3, gravity: o.gravity || 0,
      tracer: o.tracer !== false, color: o.color || [1, 0.75, 0.35], tracerR: o.tracerR || 0.08, tracerLen: o.tracerLen || 12,
      target: o.target || null, turnRate: o.turnRate || 2.5, accel: o.accel || 0, maxSpeed: o.maxSpeed || speed,
      spaa: !!o.spaa, heat: !!o.heat, dead: false, smokeT: 0, age: 0,
    }
    this.projectiles.push(p)
    return p
  }

  updateProjectiles(dt) {
    const w = this.world, arr = this.projectiles, half = 2700
    for (let i = arr.length - 1; i >= 0; i--) {
      const pr = arr[i]
      pr.age += dt; pr.life -= dt
      if (pr.life <= 0) { if (pr.blast > 4) this.explode(pr.pos, pr); arr.splice(i, 1); continue }
      // homing
      if (pr.target) {
        const t = pr.target
        if (!t.alive) pr.target = null
        else {
          const tx = t.pos.x - pr.pos.x, ty = t.pos.y + t.hitCenter - pr.pos.y, tz = t.pos.z - pr.pos.z
          const dist = Math.hypot(tx, ty, tz) || 1
          const sp = pr.speed
          const dx = tx / dist, dy = ty / dist, dz = tz / dist
          const cx = pr.vel.x / sp, cy = pr.vel.y / sp, cz = pr.vel.z / sp
          const maxA = pr.turnRate * dt
          let nx = cx + (dx - cx) * Math.min(1, maxA * 2.2), ny = cy + (dy - cy) * Math.min(1, maxA * 2.2), nz = cz + (dz - cz) * Math.min(1, maxA * 2.2)
          const nl = Math.hypot(nx, ny, nz) || 1
          pr.vel.set(nx / nl * sp, ny / nl * sp, nz / nl * sp)
        }
      }
      if (pr.accel > 0) {
        pr.speed = Math.min(pr.maxSpeed, pr.speed + pr.accel * dt)
        const l = pr.vel.length() || 1; pr.vel.multiplyScalar(pr.speed / l)
      }
      if (pr.gravity) pr.vel.y -= pr.gravity * dt
      pr.prev.copy(pr.pos)
      pr.pos.addScaledVector(pr.vel, dt)
      // rocket / missile smoke trail
      if ((pr.cat === 'rocket' || pr.cat === 'missile') && pr.age > 0.02) {
        pr.smokeT -= dt
        if (pr.smokeT <= 0) {
          pr.smokeT = 0.025
          this.fx.smokePuff(pr.pos, { x: rand(-0.4, 0.4), y: rand(0, 0.6), z: rand(-0.4, 0.4) }, pr.cat === 'missile' ? 1.3 : 1.0, 1.5, 0.7, 0.42)
          this.fx.add.spawn({ x: pr.pos.x, y: pr.pos.y, z: pr.pos.z, life: 0.12, size: pr.cat === 'missile' ? 2.4 : 2.0, sizeEnd: 0.4, r: 1, g: 0.62, b: 0.25, a: 0.9, drag: 1 })
        }
      }
      const segX = pr.pos.x - pr.prev.x, segY = pr.pos.y - pr.prev.y, segZ = pr.pos.z - pr.prev.z
      const segLen = Math.hypot(segX, segY, segZ)
      if (segLen < 1e-5) continue
      const dx = segX / segLen, dy = segY / segLen, dz = segZ / segLen
      // units hit test along segment
      let best = null, bestT = segLen
      for (const u of this.units) {
        if (!u.alive || u.team === pr.team) continue
        const h = this.raycastUnit(u, pr.prev, dx, dy, dz, bestT)
        if (h && h.t >= 0 && h.t < bestT) { bestT = h.t; best = { u, h } }
      }
      // terrain / water
      const gy = w.heightAt(pr.pos.x, pr.pos.z)
      const gyPrev = w.heightAt(pr.prev.x, pr.prev.z)
      const hitTerrain = pr.pos.y <= gy + 0.25 || (pr.pos.y <= w.waterY && gy < w.waterY)
      if (best && (!hitTerrain || bestT <= segLen)) {
        const worldPt = this._v1.copy(pr.prev).addScaledVector(this._v2.set(dx, dy, dz), bestT).clone()
        this.resolveHit(pr, best.u, best.h, worldPt, dx, dy, dz)
        arr.splice(i, 1); continue
      }
      if (hitTerrain) {
        const wx = pr.pos.x, wz = pr.pos.z, wy = Math.max(gy + 0.2, pr.pos.y <= w.waterY ? w.waterY : gy + 0.2)
        if (pr.blast > 4) this.explode(new THREE.Vector3(wx, wy, wz), pr)
        else {
          this.fx.dust({ x: wx, y: wy, z: wz }, { x: 0, y: 0.5, z: 0 }, pr.cat === 'shell' ? 2.4 : 1.1, 0.45, [0.56, 0.52, 0.42])
          if (pr.cat === 'shell') { this.fx.impact(new THREE.Vector3(wx, wy, wz), pr.color, 6, 1.4); this.audio.explosion(0.45) }
          else this.fx.impact(new THREE.Vector3(wx, wy, wz), pr.color, 2, 0.5)
        }
        arr.splice(i, 1); continue
      }
      if (Math.abs(pr.pos.x) > half || Math.abs(pr.pos.z) > half || pr.pos.y > 900) arr.splice(i, 1)
      void gyPrev
    }
  }

  raycastUnit(u, o, dx, dy, dz, maxDist) {
    if (u.kind === 'plane' || u.kind === 'heli') {
      const cx = u.pos.x, cy = u.pos.y + u.hitCenter, cz = u.pos.z
      const t = raySphere(o.x, o.y, o.z, dx, dy, dz, cx, cy, cz, u.hitRadius)
      if (t < 0 || t > maxDist) return null
      const wx = o.x + dx * t, wy = o.y + dy * t, wz = o.z + dz * t
      const c = Math.cos(u.yaw), s = Math.sin(u.yaw), rx = wx - u.pos.x, rz = wz - u.pos.z
      return { t, lx: rx * c - rz * s, ly: wy - u.pos.y, lz: rx * s + rz * c, air: true, turret: false }
    }
    // ground OBBs
    let best = null
    const hullHx = u.kind === 'tank' ? (u.team === 'enemy' && u.ai ? 2.0 : 1.95) : 1.68
    const hullHz = u.kind === 'tank' ? (u.team === 'enemy' && u.ai ? 4.05 : 3.88) : 3.5
    const h1 = rayOBB(o.x, o.y, o.z, dx, dy, dz, u.pos.x, u.pos.y + 1.58, u.pos.z, u.yaw, hullHx, 1.2, hullHz)
    if (h1 && h1.t >= 0 && h1.t <= maxDist) {
      const wx = o.x + dx * h1.t, wy = o.y + dy * h1.t, wz = o.z + dz * h1.t
      const c = Math.cos(u.yaw), s = Math.sin(u.yaw), rx = wx - u.pos.x, rz = wz - u.pos.z
      best = { t: h1.t, lx: rx * c - rz * s, ly: wy - u.pos.y, lz: rx * s + rz * c, turret: false, air: false }
    }
    const tyaw = u.turretYawWorld ?? u.yaw
    const ty = u.kind === 'tank' ? 2.68 : 2.55
    const thx = u.kind === 'tank' ? 1.62 : 1.52, thy = u.kind === 'tank' ? 0.86 : 0.92, thz = u.kind === 'tank' ? 1.72 : 1.5
    const h2 = rayOBB(o.x, o.y, o.z, dx, dy, dz, u.pos.x, u.pos.y + ty, u.pos.z, tyaw, thx, thy, thz)
    if (h2 && h2.t >= 0 && h2.t <= maxDist && (!best || h2.t < best.t)) {
      const wx = o.x + dx * h2.t, wy = o.y + dy * h2.t, wz = o.z + dz * h2.t
      const c = Math.cos(u.yaw), s = Math.sin(u.yaw), rx = wx - u.pos.x, rz = wz - u.pos.z
      best = { t: h2.t, lx: rx * c - rz * s, ly: wy - u.pos.y, lz: rx * s + rz * c, turret: true, air: false }
    }
    return best
  }

  raycastUnits(o, dx, dy, dz, maxDist, team) {
    let best = null, bestT = maxDist
    for (const u of this.units) {
      if (!u.alive || u.team === team) continue
      const h = this.raycastUnit(u, o, dx, dy, dz, bestT)
      if (h && h.t >= 0 && h.t < bestT) { bestT = h.t; best = { u, h, t: h.t } }
    }
    return best
  }

  getAimSolution(maxDist = 1600) {
    const origin = this.camera.position.clone()
    const dir = this.camera.getWorldDirection(new THREE.Vector3()).clone()
    let bestT = maxDist, unit = null, hit = null
    const team = this.playerUnit?.team || 'ally'
    const uh = this.raycastUnits(origin, dir.x, dir.y, dir.z, maxDist, team)
    if (uh) { bestT = uh.t; unit = uh.u; hit = uh.h }
    // terrain march
    let t = 6
    const w = this.world
    while (t < bestT) {
      const x = origin.x + dir.x * t, y = origin.y + dir.y * t, z = origin.z + dir.z * t
      const g = w.heightAt(x, z)
      const floor = (g < w.waterY && y < w.waterY) ? w.waterY : g
      if (y <= floor + 0.2) { bestT = t; unit = null; hit = null; break }
      t += 2.5 + t * 0.022
    }
    const point = origin.addScaledVector(dir, bestT)
    return { point, dir, dist: bestT, unit, hit }
  }

  resolveHit(pr, u, h, point, dx, dy, dz) {
    const dirV = this._v3.set(dx, dy, dz)
    const yaw = (u.kind === 'plane' || u.kind === 'heli') ? u.yaw : u.yaw
    let ev
    const invuln = u.isPlayer && this.player && this.player.invuln > 0
    if (invuln) {
      this.fx.impact(point, pr.color, 4, 0.7); return
    }
    // direct hit
    ev = hitUnit(u, pr, h, dirV, yaw)
    ev.direct = true
    if (pr.blast > 4) {
      // explosive filler / warhead
      this.fx.explosion(point, pr.cat === 'rocket' || pr.cat === 'missile' ? 1.5 : 1.0, true); this.audio.explosion(1)
      if (pr.cat === 'rocket' || pr.cat === 'missile') { this.splashAround(u, point, pr) }
      else if (u.kind === 'plane' || u.kind === 'heli') { this.splashAround(u, point, pr, 0.45) }
    } else {
      this.fx.impact(point, pr.color, pr.cat === 'shell' ? 12 : 5, pr.cat === 'shell' ? 1.8 : 0.8)
      if (pr.cat === 'shell') this.audio.hit()
    }
    this.applyHitEvent(u, pr, ev, point)
  }

  splashAround(directUnit, point, pr, scale = 1) {
    const r = pr.blast * scale
    for (const other of [...this.units]) {
      if (!other.alive || other.team === pr.team || other === directUnit) continue
      const cy = other.pos.y + other.hitCenter
      const d = Math.max(0, Math.hypot(other.pos.x - point.x, cy - point.y, other.pos.z - point.z) - other.hitRadius * 0.5)
      if (d > r) continue
      if (other.isPlayer && this.player && this.player.invuln > 0) continue
      const k = 1 - d / r
      const ev = splashUnit(other, pr.damage * (0.35 + 0.65 * k), pr, pr.owner?.isPlayer)
      ev.direct = false
      this.applyHitEvent(other, pr, ev, point, true)
    }
  }

  applyHitEvent(u, pr, ev, point, splash = false) {
    const attacker = pr.owner || null, byPlayer = !!(attacker && attacker.isPlayer)
    if (u.isPlayer) {
      this.lastPlayerHit = ev; this.lastPlayerHitT = this.time
      if (this.player) { this.player.hitFlash = 1; this.player.lastDamageText = ev.text; this.player.lastDamageT = this.time }
      this.emit('onPlayerHit', ev, pr, point)
      if (ev.type === 'ricochet' || ev.type === 'nonpen') this.audio.ricochet()
      else if (ev.type === 'penetrated') { this.audio.hit(); if (ev.critical) this.audio.alarm() }
    } else if (byPlayer) {
      this.stats.hits++
      this.emit('onHit', ev, u, pr, point, splash)
      if (ev.type === 'penetrated') this.audio.hit(); else if (ev.type === 'ricochet' || ev.type === 'nonpen') this.audio.ricochet()
    }
    // destroy checks
    if (!u.alive) return
    if (u.kind === 'plane' || u.kind === 'heli') {
      if (ev.critical && (ev.destroyed.includes('pilot') || u.crewCount() === 0)) {
        this.destroyUnit(u, attacker, pr.weapon, ev.destroyed.includes('pilot') ? 'Пилот погиб' : 'Экипаж выведен из строя'); return
      }
      if (u.ai && (u.doomed || u.engineOut || u.tailRotorOut)) { u.doomedBy = attacker || u.doomedBy; u.doomed = u.doomed || { t: 1.0, reason: 'Машина потеряна', crash: true }; if (u.doomed) u.doomed.t = Math.min(u.doomed.t, 1.0) }
    }
    if (u.crewCount() === 0) { this.destroyUnit(u, attacker, pr.weapon, 'Экипаж выведен из строя'); return }
    if (u.kind === 'tank' || u.kind === 'spaa') {
      if (u.ammoDetonation > 0) u.doomedBy = attacker || u.doomedBy
      if (ev.critical) this.emit('onCritical', u, ev, byPlayer)
    }
  }

  explode(pos, pr) {
    const scale = pr.cat === 'rocket' ? 1.5 : pr.cat === 'missile' ? 1.7 : 1.0
    this.fx.explosion(pos, scale, true); this.audio.explosion(1)
    this.splashAround(null, pos, pr)
  }

  // =========================================================
  //  Destruction
  // =========================================================
  destroyUnit(u, killer, weapon, reason = 'Машина уничтожена') {
    if (!u.alive) return
    if (!u.isPlayer && u.team === 'ally' && u.ai) {
      // ally losses do not count as player kills; handled below
    }
    u.alive = false
    const idx = this.units.indexOf(u); if (idx >= 0) this.units.splice(idx, 1)
    const cpos = u.pos.clone(); cpos.y += u.kind === 'plane' || u.kind === 'heli' ? 1 : 1.8
    const scale = u.kind === 'tank' || u.kind === 'spaa' ? 1.55 : 1.35
    this.fx.explosion(cpos, scale, true)
    const distToPlayer = this.playerUnit ? cpos.distanceTo(this.playerUnit.pos) : 999
    if (u.isPlayer || !killer || killer.isPlayer === false && distToPlayer < 420) this.audio.explosion(1)
    else if (killer.isPlayer) this.audio.explosion(0.9)
    // tickets
    this.tickets[u.team] = Math.max(0, this.tickets[u.team] - u.ticket)
    const playerKill = !!(killer && killer.isPlayer && !u.isPlayer)
    if (playerKill) {
      this.stats.kills++
      const reward = u.reward || 280
      const credits = Math.round((reward * 4.2 + rand(0, 450)) / 10) * 10
      this.stats.score += reward; this.stats.credits += credits
    }
    const info = { killer: killer ? killer.short : null, killerName: killer ? killer.name : null, killerTeam: killer ? killer.team : null, killerIsPlayer: !!(killer && killer.isPlayer), victim: u.short, victimName: u.name, victimTeam: u.team, victimIsPlayer: u.isPlayer, weapon, reason, playerKill, reward: u.reward || 0 }
    if (u.isPlayer) {
      this.stats.deaths++
      if (this.player) { this.player.dead = true; this.player.deathReason = reason }
      this.spectate.pos.copy(u.pos); this.spectate.t = 0
      this.removeUnitModel(u)
      this.audio.stopEngine()
      this.emit('onKill', info); this.emit('onPlayerDeath', reason, info)
    } else {
      if (u.kind === 'tank' || u.kind === 'spaa') {
        // charred wreck
        u.model.traverse(o => { if (o.isMesh) { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.22); o.material.map = null } } })
        this.wrecks.push({ unit: u, pos: cpos.clone(), t: 26, smokeT: 0 })
      } else {
        this.removeUnitModel(u)
        // debris smoke
        for (let i = 0; i < 5; i++) this.fx.smokePuff({ x: cpos.x + rand(-3, 3), y: cpos.y + rand(-1, 1), z: cpos.z + rand(-3, 3) }, { x: rand(-4, 4), y: rand(1, 5), z: rand(-4, 4) }, 3.5, 2.6, 0.15, 0.55)
      }
      this.emit('onKill', info)
    }
    if (!this.ended) this.checkEnd()
  }

  // =========================================================
  //  Capture points & tickets
  // =========================================================
  updateCaps(dt) {
    const flags = { ally: 0x3e78c9, enemy: 0xc23a2a, neutral: 0xd8d5cc }
    for (let i = 0; i < this.caps.length; i++) {
      const cap = this.caps[i]
      let ca = 0, ce = 0
      for (const u of this.units) {
        if (!u.alive || (u.kind !== 'tank' && u.kind !== 'spaa')) continue
        if (Math.hypot(u.pos.x - cap.x, u.pos.z - cap.z) <= cap.r) { if (u.team === 'ally') ca++; else ce++ }
      }
      cap.countAlly = ca; cap.countEnemy = ce
      const contested = ca > 0 && ce > 0
      cap.contested = contested
      if (!contested) {
        const team = ca > 0 ? 'ally' : ce > 0 ? 'enemy' : null
        if (team) {
          const cnt = team === 'ally' ? ca : ce
          const playerBonus = team === 'ally' && this.playerUnit?.alive && this.playerUnit.team === 'ally' && this.playerUnit.kind !== 'plane' && this.playerUnit.kind !== 'heli' && Math.hypot(this.playerUnit.pos.x - cap.x, this.playerUnit.pos.z - cap.z) <= cap.r
          const rate = (0.085 + 0.022 * Math.min(cnt, 5)) * (playerBonus ? 1.35 : 1)
          if (cap.owner === team) {
            // already held: keep the flag secure
            cap.progress = Math.min(1, Math.max(cap.progress, 0) + rate * dt)
            cap.capturing = null
          } else if (cap.owner) {
            // enemy-held: first drain (neutralize) the enemy flag
            cap.progress -= rate * dt
            if (cap.progress <= 0) {
              const old = cap.owner
              cap.owner = null; cap.progress = 0; cap.capturing = null
              this.emit('onCapture', cap, null, old, 'neutralized')
            }
          } else if (cap.capturing && cap.capturing !== team) {
            // opposing capture in progress: drain it before starting ours
            cap.progress -= rate * dt
            if (cap.progress <= 0) { cap.progress = 0; cap.capturing = team }
          } else {
            // neutral flag: build capture progress up to 100%
            cap.capturing = team
            cap.progress = Math.min(1, cap.progress + rate * dt)
            if (cap.progress >= 1) {
              cap.owner = team; cap.progress = 1; cap.capturing = null
              if (team === 'ally') this.stats.caps++
              this.emit('onCapture', cap, team, null, 'captured')
            }
          }
        } else if (!cap.owner) {
          // nobody on a neutral flag: slow decay of unfinished capture
          cap.progress = Math.max(0, cap.progress - 0.05 * dt)
          if (cap.progress <= 0) cap.capturing = null
        }
      }
      this.world.setCapFlag(i, flags[cap.owner || 'neutral'])
    }
  }

  checkEnd() {
    if (this.ended) return
    let result = null
    if (this.tickets.ally <= 0 && this.tickets.enemy <= 0) result = this.tickets.ally >= this.tickets.enemy ? 'victory' : 'defeat'
    else if (this.tickets.enemy <= 0) result = 'victory'
    else if (this.tickets.ally <= 0) result = 'defeat'
    if (result) {
      this.ended = true; this.result = result
      this.audio.stopEngine()
      this.emit('onBattleEnd', result, this.stats)
    }
  }

  // =========================================================
  //  AI ground visual sync
  // =========================================================
  syncGroundVisual(u, dt) {
    u.model.position.copy(u.pos); u.model.rotation.set(0, u.yaw, 0)
    const mu = u.model.userData
    if (mu.turret) mu.turret.rotation.y = wrapAngle(u.turretYawWorld - u.yaw)
    if (mu.gunPivot) mu.gunPivot.rotation.x = damp(mu.gunPivot.rotation.x, clamp(u.gunPitch, -0.2, 1.0), 10, dt)
    if (mu.radar) mu.radar.rotation.y += dt * 2.6
    if (mu.wheels) updateWheelSuspension(u.model, u.pos, u.yaw, u.speed, dt, (x, z) => this.world.heightAt(x, z))
    if (Math.abs(u.speed) > 3 && u.kind === 'tank') {
      u.dustT -= dt
      if (u.dustT <= 0) { u.dustT = 0.13; const bx = u.pos.x + Math.sin(u.yaw) * 3.2, bz = u.pos.z + Math.cos(u.yaw) * 3.2; this.fx.dust({ x: bx, y: this.world.heightAt(bx, bz), z: bz }, { x: u.vel.x, y: 0, z: u.vel.z }, 1.10, 0.25, [0.55, 0.5, 0.4]) }
    }
  }
  syncAirVisual(u, dt) {
    u.model.position.copy(u.pos)
    u.model.rotation.set(u.pitch || 0, u.yaw, u.roll || 0, 'YXZ')
    animateAirModel(u.model, u.kind, dt, 0.3 + (u.kind === 'plane' ? (u.speed - 70) / 180 : 0.2))
    if (u.fire > 0 || !u.modOk('engine') || u.doomed) this.updateSmokeTrail(u, dt)
  }

  // =========================================================
  //  Camera
  // =========================================================
  updateCamera(dt) {
    const cam = this.camera, u = this.playerUnit, p = this.player, w = this.world
    let focus = this.spectate.pos
    if (u && p && u.alive && !p.dead) {
      focus = u.pos
      const k = u.kind
      let targetFov = 58
      if (k === 'tank' || k === 'spaa') {
        const zoomMax = k === 'tank' ? 2.8 : 2.4
        targetFov = p.zoomed ? 58 / zoomMax : 58
        const pivot = this._v1.set(u.pos.x, u.pos.y + (k === 'tank' ? 4.2 : 3.9), u.pos.z)
        const dir = dirFrom(p.aimYaw, p.aimPitch, this._v2)
        const dist = p.zoomed ? 9 : 18
        cam.position.copy(pivot).addScaledVector(dir, -dist); cam.position.y += p.zoomed ? 0.4 : 1.0
        const gy = w.heightAt(cam.position.x, cam.position.z) + 1.4
        if (cam.position.y < gy) cam.position.y = gy
        cam.up.set(0, 1, 0); cam.lookAt(pivot.x + dir.x * 140, pivot.y + dir.y * 140, pivot.z + dir.z * 140)
      } else if (k === 'heli') {
        targetFov = 64 + (p.accelerating ? 2.5 : 0)
        const pivot = this._v1.set(u.pos.x, u.pos.y + 2.0, u.pos.z)
        const dir = dirFrom(p.aimYaw, p.aimPitch, this._v2)
        cam.position.copy(pivot).addScaledVector(dir, -20); cam.position.y += 3.6
        const gy = w.heightAt(cam.position.x, cam.position.z) + 2.0
        if (cam.position.y < gy) cam.position.y = gy
        cam.up.set(0, 1, 0); cam.lookAt(pivot.x + dir.x * 110, pivot.y + dir.y * 110, pivot.z + dir.z * 110)
      } else {
        const boost = p.accelerating ? 1 : 0
        targetFov = 65 + boost * 5
        const aimYaw = u.yaw + p.aimYawOff, aimPitch = u.pitch + p.aimPitchOff
        const pivot = this._v1.set(u.pos.x, u.pos.y + 0.4, u.pos.z)
        const dir = dirFrom(aimYaw, aimPitch, this._v2)
        cam.position.copy(pivot).addScaledVector(dir, -25); cam.position.y += 3.8
        const gy = w.heightAt(cam.position.x, cam.position.z) + 2.5
        if (cam.position.y < gy) cam.position.y = gy
        cam.up.set(0, 1, 0); cam.lookAt(pivot.x + dir.x * 130, pivot.y + dir.y * 130, pivot.z + dir.z * 130)
      }
      p.fov = damp(p.fov, targetFov, 8, dt)
      cam.fov = p.fov
      // camera shake
      if (p.shake > 0.001) {
        const s = p.shake
        cam.position.x += rand(-s, s) * 0.25; cam.position.y += rand(-s, s) * 0.22; cam.position.z += rand(-s, s) * 0.25
        cam.rotateZ(rand(-s, s) * 0.012); cam.rotateX(rand(-s, s) * 0.008)
        p.shake = Math.max(0, p.shake - dt * 3.4)
      }
      // audio engine
      const sp = k === 'plane' ? clamp((u.speed - 60) / 150, 0, 1) : k === 'heli' ? clamp(u.speed / 70, 0, 1) : clamp(Math.abs(u.speed) / (p.cfg.maxSpeed || 22), 0, 1)
      this.audio.updateEngine(k, k === 'plane' ? p.throttle : (this.input.primary ? 0.6 : 0.15) + sp * 0.3, sp, p.accelerating ? 1 : 0)
    } else {
      this.spectate.t += dt
      const c = this.spectate.pos, t = this.spectate.t
      cam.position.set(c.x + Math.sin(t * 0.22) * 48, c.y + 20 + Math.sin(t * 0.17) * 6, c.z + Math.cos(t * 0.22) * 48)
      const gy = w.heightAt(cam.position.x, cam.position.z) + 3
      if (cam.position.y < gy) cam.position.y = gy
      cam.up.set(0, 1, 0); cam.lookAt(c.x, c.y + 3, c.z)
      cam.fov = damp(cam.fov, 58, 4, dt)
    }
    cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    w.setShadowFocus(focus)
    if (u && p && u.alive && !p.dead) this.aim = this.getAimSolution(kindAimRange(u.kind))
  }

  // Helpers used by AI & HUD
  aliveEnemies(team, kinds) { return this.units.filter(u => u.alive && u.team !== team && (!kinds || kinds.includes(u.kind))) }
  playerStats() { return { ...this.stats, accuracy: this.stats.shots ? Math.round(this.stats.hits / Math.max(1, this.stats.shots) * 100) : 0 } }
  useFireExtinguisher() {
    const u = this.playerUnit; if (!u || !u.alive) return
    if (u.fire <= 0) { this.emit('onPlayerDamageMsg', 'ПОЖАРА НЕТ', 'info'); return }
    if (extinguishFire(u)) { this.emit('onPlayerDamageMsg', 'ПОЖАР ПОТУШЕН · ОГНЕТУШИТЕЛЬ ИСПОЛЬЗОВАН', 'good') }
    else this.emit('onPlayerDamageMsg', 'ОГНЕТУШИТЕЛИ ЗАКОНЧИЛИСЬ', 'warn')
  }
  useCrewReplenish() {
    const u = this.playerUnit; if (!u || !u.alive) return
    if (startCrewReplenish(u)) this.emit('onPlayerDamageMsg', 'ПОПОЛНЕНИЕ ЭКИПАЖА · 4 СЕК', 'info')
    else this.emit('onPlayerDamageMsg', u.crewCount() >= u.crewInitial ? 'ЭКИПАЖ В ПОЛНОМ СОСТАВЕ' : 'ПОПОЛНЕНИЕ НЕДОСТУПНО', 'info')
  }
}

function optionsSign(opts, fallback) { return opts.orbitDir ?? fallback }
function kindAimRange(kind) { return kind === 'tank' ? 1700 : kind === 'spaa' ? 2100 : kind === 'heli' ? 1500 : 2000 }
function initDamageModelSafe(u) { import.meta && initDM(u) }
import { initDamageModel as initDM } from './damage.js'
