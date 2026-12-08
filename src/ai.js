import * as THREE from 'three';
import { clamp, rand, terrainHeight, dist2, pick, SEA_LEVEL, WORLD } from './util.js';

const DIFF = { recruit: .65, regular: 1, veteran: 1.4 };
const ROLES = ['rifleman', 'rifleman', 'rifleman', 'medic', 'support', 'scout', 'engineer'];
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();

export class BotDirector {
  constructor(game) {
    this.game = game;
    this.respawnT = 2;
    this.objectiveT = 0;
    this.squadTarget = { blue: [], red: [] };
    this.cleanupT = 0;
    this.vehicleScanT = 0;
    this.deployT = 0;
    this.boardT = 0;
    this.transportT = 0;
    this.landingPickT = 0;
  }

  // Hold the initial formation for a few seconds so squads can sort out
  // who boards the landing craft / trucks and who walks.
  beginDeployment() {
    this.deployT = 7;
    this.boardT = .4;
    this.transportT = .2;
    this.pickSquadTargets();
    const g = this.game;
    for (const s of g.soldiers) {
      if (s.isPlayer || s.dead) continue;
      if (!s.aiState) {
        s.aiSquad = s.aiSquad ?? Math.floor(Math.random() * 8);
        s.aiState = {
          scanT: rand(0, .5), target: null, targetVehicle: false, move: null,
          stuckT: 0, stuckCount: 0, lastX: s.pos.x, lastZ: s.pos.z,
          strafe: Math.random() < .5 ? 1 : -1, hold: rand(0, 1.2), speed: rand(4.4, 5.4),
          rally: { x: s.pos.x + rand(-6, 6), z: s.pos.z + rand(-6, 6) }
        };
      }
    }
    // Assign the soldiers nearest each friendly landing craft to board it, and
    // point them at the ramp. Other squads form up normally.
    for (const team of ['blue', 'red']) {
      const crafts = g.vehicles.filter(v => v.isLanding && v.team === team && !v.destroyed);
      if (!crafts.length) continue;
      const craft = crafts[0];
      const candidates = g.soldiers
        .filter(s => !s.isPlayer && !s.dead && s.team === team)
        .sort((a, b) => dist2(a.pos.x, a.pos.z, craft.pos.x, craft.pos.z) - dist2(b.pos.x, b.pos.z, craft.pos.x, craft.pos.z))
        .slice(0, Math.min(14, craft.seats));
      for (const s of candidates) {
        s.boardCraft = craft;
        if (s.aiState) s.aiState.rally = { x: craft.pos.x, z: craft.pos.z };
      }
    }
  }

  // --------------------------------------------------------------- SQUADS
  pickSquadTargets() {
    const g = this.game;
    for (const team of ['blue', 'red']) {
      const enemy = team === 'blue' ? 'red' : 'blue';
      const targets = g.capturePoints
        .filter(c => g.captureState[c.id].owner !== team)
        .sort((a, b) => {
          const da = Math.min(...g.capturePoints.filter(c => g.captureState[c.id].owner === team).map(c => dist2(a.x, a.z, c.x, c.z)));
          const db = Math.min(...g.capturePoints.filter(c => g.captureState[c.id].owner === team).map(c => dist2(b.x, b.z, c.x, c.z)));
          return da - db;
        });
      const owned = g.capturePoints.filter(c => g.captureState[c.id].owner === team);
      const fallback = owned[0] || g.capturePoints[0];
      const list = [];
      for (let squad = 0; squad < 8; squad++) {
        let t = targets.length ? targets[squad % targets.length] : fallback;
        list.push(t);
      }
      this.squadTarget[team] = list;
    }
  }

  objectiveFor(s) {
    const list = this.squadTarget[s.team] || [];
    const sq = s.aiSquad ?? 0;
    return list[sq % Math.max(1, list.length)] || this.game.capturePoints[0];
  }

  los(a, b) {
    const dx = b.x - a.x, dz = b.z - a.z, dy = b.y - a.y;
    const d = Math.hypot(dx, dz);
    const steps = Math.min(20, Math.ceil(d / 8));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = a.x + dx * t, z = a.z + dz * t, y = a.y + dy * t;
      if (terrainHeight(x, z) > y + .35) return false;
    }
    return true;
  }

  findTarget(s) {
    const g = this.game;
    let best = null, bd = 190;
    const sx = s.pos.x, sz = s.pos.z;
    for (const o of g.soldiers) {
      if (o.dead || o === s || o.team === s.team) continue;
      const ox = o.inVehicle ? o.inVehicle.pos.x : o.pos.x;
      const oz = o.inVehicle ? o.inVehicle.pos.z : o.pos.z;
      const d = dist2(sx, sz, ox, oz);
      if (d < bd) {
        const eye = o.inVehicle ? _b.set(ox, o.inVehicle.pos.y + 2, oz) : o.headPos;
        if (this.los(s.aimPos, eye)) { bd = d; best = o; }
      }
    }
    // vehicles are big targets
    if (!best) {
      for (const v of g.vehicles) {
        if (v.destroyed || v.team === s.team) continue;
        const d = dist2(sx, sz, v.pos.x, v.pos.z);
        if (d < 150 && d < bd) {
          if (this.los(s.aimPos, _b.set(v.pos.x, v.pos.y + 2, v.pos.z))) { bd = d; best = v; return { target: v, isVehicle: true, dist: d }; }
        }
      }
    }
    return best ? { target: best, isVehicle: false, dist: bd } : null;
  }

  updateSoldiers(dt) {
    const g = this.game;
    const diff = DIFF[g.settings.difficulty] || 1;
    const limit = WORLD / 2 - 48;
    this.objectiveT -= dt;
    if (this.objectiveT <= 0) { this.objectiveT = 9; this.pickSquadTargets(); }
    this.deployT = Math.max(0, this.deployT - dt);
    this.boardT -= dt;

    // Squad assembly / loading phase at the start of the match.
    if (this.boardT <= 0) {
      this.boardT = .75;
      this.tryBoarding();
    }

    for (const s of g.soldiers) {
      if (s.isPlayer || s.dead || s.inVehicle || s.knocked || s.bailing) continue;
      if (!s.aiState) {
        s.aiSquad = Math.floor(Math.random() * 8);
        s.aiState = {
          scanT: rand(0, .5), target: null, targetVehicle: false, move: null,
          stuckT: 0, stuckCount: 0, lastX: s.pos.x, lastZ: s.pos.z,
          strafe: Math.random() < .5 ? 1 : -1, hold: rand(0, 1.5), speed: rand(4.4, 5.4)
        };
      }
      const ai = s.aiState;
      ai.scanT -= dt;
      ai.hold -= dt;

      if (ai.scanT <= 0) {
        ai.scanT = rand(.3, .55);
        const found = this.findTarget(s);
        ai.target = found ? found.target : null;
        ai.targetVehicle = found ? found.isVehicle : false;
        ai.dist = found ? found.dist : 0;
      }
      if (ai.target && (ai.target.dead || ai.target.destroyed)) ai.target = null;

      let moveX = 0, moveZ = 0;
      const target = this.deployT > 0 ? null : ai.target;
      const craft = s.boardCraft && !s.boardCraft.destroyed && !s.boardCraft.inTransport ? s.boardCraft : null;
      if (craft) {
        // Walk (or swim) to the landing craft ramp until picked up.
        const d = dist2(s.pos.x, s.pos.z, craft.pos.x, craft.pos.z);
        if (d > 3) { moveX = craft.pos.x - s.pos.x; moveZ = craft.pos.z - s.pos.z; }
        s.aiming = false;
      } else if (this.deployT > 0) {
        // Assemble in one place; this is when bots visibly pile into the
        // landing craft, trucks and APCs.
        const rally = ai.rally || s.pos;
        const d = dist2(s.pos.x, s.pos.z, rally.x, rally.z);
        if (d > 4.5) { moveX = rally.x - s.pos.x; moveZ = rally.z - s.pos.z; }
        s.aiming = false;
      } else if (target) {
        const tp = target.pos || target.pos === 0 ? target.pos : null;
        const tx = target.inVehicle ? target.inVehicle.pos.x : (tp ? tp.x : target.pos.x);
        const tz = target.inVehicle ? target.inVehicle.pos.z : (tp ? tp.z : target.pos.z);
        const d = dist2(s.pos.x, s.pos.z, tx, tz);
        if (d > 55) { moveX = tx - s.pos.x; moveZ = tz - s.pos.z; }
        else if (d < 14) { moveX = s.pos.x - tx; moveZ = s.pos.z - tz; }
        else {
          // strafe around the target
          moveX = -(tz - s.pos.z) * ai.strafe;
          moveZ = (tx - s.pos.x) * ai.strafe;
        }
        s.aiming = true;
        s.yaw = Math.atan2(-(tx - s.pos.x), -(tz - s.pos.z));
      } else {
        const obj = this.objectiveFor(s);
        if (!ai.move || (!ai.targetObj || ai.targetObj.id !== obj.id) ||
          dist2(s.pos.x, s.pos.z, ai.move.x, ai.move.z) < 6) {
          ai.targetObj = obj;
          const ang = Math.random() * 6.283;
          const rad = obj.r * .7 * Math.sqrt(Math.random());
          let mx = obj.x + Math.cos(ang) * rad, mz = obj.z + Math.sin(ang) * rad;
          // Prefer dry land waypoints, but allow a shoreline landing spot.
          for (let k = 0; k < 5 && g.world.groundAt(mx, mz) < -.5; k++) {
            const a2 = Math.random() * 6.283, r2 = obj.r * .7 * Math.sqrt(Math.random());
            mx = obj.x + Math.cos(a2) * r2; mz = obj.z + Math.sin(a2) * r2;
          }
          ai.move = { x: mx, z: mz };
        }
        const d = dist2(s.pos.x, s.pos.z, ai.move.x, ai.move.z);
        if (d > 4) { moveX = ai.move.x - s.pos.x; moveZ = ai.move.z - s.pos.z; }
        else { ai.hold = 1; }
        s.aiming = false;
      }

      // Movement. Bots may swim across water instead of freezing at the shore.
      let moving = false;
      const ml = Math.hypot(moveX, moveZ);
      if (ml > .6 && ai.hold <= 0) {
        let dx = moveX / ml, dz = moveZ / ml;
        // Gently prefer dry detours when a shallow bank is available, but never
        // refuse deep water outright: amphibious objectives must stay reachable.
        const sign = ai.strafe;
        const tx = -dz * sign, tz = dx * sign;
        const probeH = g.world.groundAt(s.pos.x + dx * 6, s.pos.z + dz * 6);
        if (probeH < SEA_LEVEL - 1.2 && probeH > -4.5 &&
          g.world.groundAt(s.pos.x + tx * 7, s.pos.z + tz * 7) > SEA_LEVEL - .5) {
          dx = tx; dz = tz;
        }
        const here = g.world.groundAt(s.pos.x, s.pos.z);
        const swimming = here < SEA_LEVEL - .75;
        let speed = target ? (ai.dist > 55 ? ai.speed * 1.25 : ai.speed * .8) : ai.speed * (ml > 40 ? 1.3 : 1);
        if (swimming) speed *= .42;
        const nx = clamp(s.pos.x + dx * speed * dt, -limit, limit);
        const nz = clamp(s.pos.z + dz * speed * dt, -limit, limit);
        s.pos.x = nx; s.pos.z = nz;
        if (!swimming) g.world.resolveCollision(s.pos, .5);
        const gh = g.world.groundAt(s.pos.x, s.pos.z);
        const deep = gh < SEA_LEVEL - .75;
        s.swimming = deep;
        if (deep && s.pos.y > SEA_LEVEL + 1.4) {
          // Walked off the carrier deck / pier: enter the water cleanly instead
          // of slowly sinking through the sea floor.
          s.pos.y = SEA_LEVEL + .46;
          g.fx?.dust?.(new THREE.Vector3(s.pos.x, SEA_LEVEL + .1, s.pos.z), 1.1, 0xcfe4e3);
        } else {
          const targetY = deep ? Math.max(gh + .2, SEA_LEVEL + .46) : gh;
          s.pos.y = THREE.MathUtils.lerp(s.pos.y, targetY, Math.min(1, dt * (deep ? 9 : 18)));
        }
        s.yaw = Math.atan2(-dx, -dz);
        moving = true;
      } else {
        const gh = g.world.groundAt(s.pos.x, s.pos.z);
        const deep = gh < SEA_LEVEL - .75;
        s.swimming = deep;
        if (deep && s.pos.y > SEA_LEVEL + 1.4) {
          s.pos.y = SEA_LEVEL + .46;
          g.fx?.dust?.(new THREE.Vector3(s.pos.x, SEA_LEVEL + .1, s.pos.z), .9, 0xcfe4e3);
        } else {
          s.pos.y = THREE.MathUtils.lerp(s.pos.y, deep ? Math.max(gh + .2, SEA_LEVEL + .46) : gh, Math.min(1, dt * (deep ? 9 : 14)));
        }
      }

      // Last-resort safety net: no bot is ever allowed to leave the map or
      // fall through the terrain/sea floor.
      const gh2 = g.world.groundAt(s.pos.x, s.pos.z);
      if (!Number.isFinite(s.pos.x) || !Number.isFinite(s.pos.z) || !Number.isFinite(s.pos.y) ||
        s.pos.y < Math.min(gh2, SEA_LEVEL) - 6) {
        const base = g.capturePoints.find(c => g.captureState[c.id]?.owner === s.team) || g.capturePoints[0];
        const sp = g.pickSpawn(base, 'infantry') || { x: base.x, z: base.z };
        s.pos.set(sp.x, g.world.groundAt(sp.x, sp.z), sp.z);
        s.swimming = false;
      }
      s.pos.x = clamp(s.pos.x, -limit, limit);
      s.pos.z = clamp(s.pos.z, -limit, limit);
      // Final feet-on-ground correction: never let a live bot sink below the
      // terrain (or carrier deck) it is standing on.
      if (!s.swimming) {
        const gy = g.world.groundAt(s.pos.x, s.pos.z);
        if (s.pos.y < gy - .2) s.pos.y = gy;
      }

      s.animate(dt);
      s.speedVis = moving ? (s.swimming ? 3 : 5) : 0;
      s.running = moving && !s.swimming && (target ? ai.dist > 55 : ml > 50);
      s.crouch = false;

      // shooting
      s.fireT = (s.fireT || 0) - dt;
      if (target && !s.swimming && s.fireT <= 0) {
        const tpos = target.inVehicle ? target.inVehicle.pos : target.pos;
        const tEye = target.inVehicle
          ? _b.set(tpos.x, tpos.y + 1.6, tpos.z)
          : ai.targetVehicle
            ? _b.set(target.pos.x, target.pos.y + 1.8, target.pos.z)
            : target.aimPos;
        const d = dist2(s.pos.x, s.pos.z, tpos.x, tpos.z);
        if (d < 175 && this.los(s.aimPos, tEye)) {
          s.fireT = rand(.32, .62) * (s.role === 'support' ? .7 : 1);
          _a.copy(tEye);
          _a.x += rand(-1.4, 1.4); _a.y += rand(-1.2, 1.2); _a.z += rand(-1.4, 1.4);
          const muzzle = s.aimPos.clone();
          g.fx.muzzle(muzzle, _a.clone().sub(muzzle).normalize(), .55);
          g.fx.tracer(muzzle, _a, s.team === 'blue' ? 0x9fd8ff : 0xffb09a);
          if (dist2(g.camera.position.x, g.camera.position.z, s.pos.x, s.pos.z) < 120) g.audio.gun(null, .3);
          const chance = clamp(.46 - d * .0024, .08, .4) * diff;
          if (Math.random() < chance) {
            const dmg = (s.role === 'support' ? rand(11, 17) : s.role === 'scout' ? rand(16, 24) : rand(9, 15)) * (0.75 + diff * .25);
            target.takeDamage(dmg, s);
          }
        }
      }

      // Stuck recovery: probe sideways, then re-route, then reposition safely.
      ai.stuckT += dt;
      if (ai.stuckT > 2.2) {
        const travelled = dist2(ai.lastX, ai.lastZ, s.pos.x, s.pos.z);
        if (travelled < .55 && !target) {
          ai.stuckCount = (ai.stuckCount || 0) + 1;
          ai.move = null;
          ai.strafe *= -1;
          ai.hold = 0;
          if (ai.stuckCount >= 3) {
            const obj = ai.targetObj || this.objectiveFor(s);
            const ang = Math.random() * 6.283;
            let sx = obj.x + Math.cos(ang) * obj.r * .5;
            let sz = obj.z + Math.sin(ang) * obj.r * .5;
            if (g.world.groundAt(sx, sz) < -.5) { sx = obj.x; sz = obj.z; }
            s.pos.set(sx, g.world.groundAt(sx, sz), sz);
            ai.stuckCount = 0;
            ai.lastX = sx; ai.lastZ = sz;
          }
        } else if (travelled >= .55) {
          ai.stuckCount = 0;
        }
        ai.lastX = s.pos.x; ai.lastZ = s.pos.z; ai.stuckT = 0;
      }
    }
  }

  // A bot may climb into a truck/APC/heli/landing craft when its objective
  // is far away or across water.
  tryBoarding() {
    const g = this.game;
    for (const s of g.soldiers) {
      if (s.isPlayer || s.dead || s.inVehicle || s.knocked || s.bailing) continue;
      const obj = this.objectiveFor(s);
      const far = obj && dist2(s.pos.x, s.pos.z, obj.x, obj.z) > 165;
      const wet = g.world.groundAt(s.pos.x, s.pos.z) < 1.2;
      if (!far && !wet) continue;
      let bestV = null, bd = 999;
      for (const v of g.vehicles) {
        if (v.destroyed || v.controlled || v.inTransport || v.team !== s.team) continue;
        if (!(v.isLanding || v.type === 'truck' || v.type === 'apc' || v.type === 'heli' || v.type === 'boat')) continue;
        if (v.passengerSpace() <= 0) continue;
        const d = dist2(v.pos.x, v.pos.z, s.pos.x, s.pos.z);
        if (d > 32) continue;
        if (!v.isLanding && d > 12 && Math.abs(v.speed) > 5) continue;
        if (d < bd) { bd = d; bestV = v; }
      }
      if (bestV && bestV.addPassenger(s)) {
        s.aiState = null;
        s.swimming = false;
      }
    }
  }

  unloadVehicle(v) {
    const g = this.game;
    const riders = v.removePassengers();
    riders.forEach((s, i) => {
      const a = (i / Math.max(1, riders.length)) * 6.283;
      const r = 4 + (i % 3) * 1.6;
      let x = v.pos.x + Math.cos(a) * r, z = v.pos.z + Math.sin(a) * r;
      if (g.world.groundAt(x, z) < .4) { x = v.pos.x; z = v.pos.z; }
      s.pos.set(x, g.world.groundAt(x, z), z);
      s.group.position.copy(s.pos);
      s.hidden = false;
      s.group.visible = true;
      s.swimming = false;
      s.aiState = null;
    });
    v.aiTarget = null;
  }

  // Landing craft ferry loop: load at the friendly beach, sail to an enemy
  // objective, run aground and let the vehicles/infantry disembark.
  manageTransports() {
    const g = this.game;
    for (const craft of g.vehicles) {
      if (!craft.isLanding || craft.destroyed || !craft.ai || craft.inTransport) continue;
      const loading = craft.transportPhase === 'load';
      const loadRadius = craft.beached ? 70 : 58;
      if (loading && craft.cargoSpace() > 0) {
        // Send the nearest friendly armour/lorries to the ramp so they can
        // actually drive aboard rather than waiting on the far side of the
        // beach.
        const ground = g.vehicles
          .filter(v => v !== craft && !v.destroyed && !v.controlled && !v.inTransport &&
            v.team === craft.team && v.type !== 'jet' && v.type !== 'heli' && v.type !== 'boat')
          .sort((a, b) => dist2(craft.pos.x, craft.pos.z, a.pos.x, a.pos.z) - dist2(craft.pos.x, craft.pos.z, b.pos.x, b.pos.z))
          .slice(0, craft.cargoSpace());
        for (const v of ground) {
          const d = dist2(craft.pos.x, craft.pos.z, v.pos.x, v.pos.z);
          if (d > 190) continue;
          v.aiTarget = { x: craft.pos.x, z: craft.pos.z };
        }
      }
      if (craft.cargoSpace() > 0) {
        for (const v of g.vehicles) {
          if (v === craft || v.destroyed || v.controlled || v.inTransport) continue;
          if (v.type === 'jet' || v.type === 'heli' || v.type === 'boat') continue;
          if (v.team !== craft.team) continue;
          const d = dist2(craft.pos.x, craft.pos.z, v.pos.x, v.pos.z);
          if (d > loadRadius) continue;
          if (craft.embarkCargo(v)) v.speed = 0;
        }
      }
      if (craft.passengerSpace() > 0) {
        for (const s of g.soldiers) {
          if (s.isPlayer || s.dead || s.inVehicle || s.knocked || s.bailing) continue;
          if (s.team !== craft.team) continue;
          const d = dist2(craft.pos.x, craft.pos.z, s.pos.x, s.pos.z);
          if (d > loadRadius) continue;
          craft.addPassenger(s);
        }
      }
    }
    // Normal transports stop and disgorge their riders at the objective.
    for (const v of g.vehicles) {
      if (v.isLanding || v.destroyed || v.inTransport || !v.ai || !v.passengers.length) continue;
      if (!v.aiTarget) continue;
      const d = dist2(v.pos.x, v.pos.z, v.aiTarget.x, v.aiTarget.z);
      if (d < (v.type === 'heli' ? 42 : 34)) this.unloadVehicle(v);
    }
  }

  // --------------------------------------------------------------- VEHICLES
  updateVehicleTargets(dt) {
    const g = this.game;
    this.transportT -= dt;
    if (this.transportT <= 0) { this.transportT = .55; this.manageTransports(); }
    this.vehicleScanT -= dt;
    if (this.vehicleScanT > 0) return;
    this.vehicleScanT = 1.2;
    for (const v of g.vehicles) {
      if (v.controlled || v.destroyed || v.inTransport) continue;
      // Ground threat (used by tanks, helicopters and attack runs).
      let best = null, bd = 380;
      for (const s of g.soldiers) {
        if (s.dead || s.team === v.team) continue;
        const d = dist2(v.pos.x, v.pos.z, s.pos.x, s.pos.z);
        if (d < bd) { bd = d; best = s; }
      }
      v.aiEnemy = best;

      // Air-to-air awareness: fighters and helicopters actively hunt enemy
      // aircraft instead of ignoring them.
      if ((v.type === 'jet' || v.type === 'heli') && v.variant !== 'bomber') {
        let bestAir = null, bad = 1200;
        for (const o of g.vehicles) {
          if (o === v || o.team === v.team || o.destroyed) continue;
          if (o.type !== 'jet' && o.type !== 'heli') continue;
          if (o.onGround && o.pos.y < 22) continue;
          const d = dist2(v.pos.x, v.pos.z, o.pos.x, o.pos.z);
          if (d < bad) { bad = d; bestAir = o; }
        }
        v.aiAirTarget = bestAir;
      }

      if (!v.ai) continue;
      const reached = v.aiTarget && dist2(v.pos.x, v.pos.z, v.aiTarget.x, v.aiTarget.z) < (v.type === 'boat' ? 55 : 30);
      if (v.isLanding) {
        const loaded = v.cargo.length || v.passengers.length;
        v.transportT = (v.transportT || 0) + 1.2;
        if (v.transportPhase === 'load') {
          // Wait near the friendly beach for troops and vehicles to swim/walk
          // out to the ramp.
          v.aiTarget = v.basePos;
          if ((loaded >= 4 || v.cargo.length >= 1 || v.transportT > 42) && v.transportT > 6) {
            v.transportPhase = 'assault';
            v.transportT = 0;
          }
        } else if (v.transportPhase === 'assault') {
          if (!v.aiTarget || reached || v.aiTarget.owner === v.team || Math.random() < .05) {
            const targets = g.capturePoints.filter(c => c.type !== 'carrier' &&
              c.id !== 'B' && g.captureState[c.id].owner !== v.team);
            const all = g.capturePoints.filter(c => c.type !== 'carrier' && c.id !== 'B');
            v.aiTarget = targets.length ? pick(targets) : (all.length ? pick(all) : null);
          }
        } else {
          // Return to the home beach and reload.
          v.aiTarget = v.basePos;
          if (dist2(v.pos.x, v.pos.z, v.basePos.x, v.basePos.z) < 45 || v.transportT > 90) {
            v.transportPhase = 'load'; v.transportT = 0; v.beached = false;
          }
        }
      } else if (!v.aiTarget || reached || Math.random() < .06) {
        if (v.type === 'boat') {
          // patrol a random stretch of nearby open water
          let found = null;
          for (let i = 0; i < 12; i++) {
            const a = Math.random() * 6.283, r = 60 + Math.random() * 160;
            const x = v.basePos.x + Math.cos(a) * r, z = v.basePos.z + Math.sin(a) * r;
            if (terrainHeight(x, z) < -2.5) { found = { x, z }; break; }
          }
          v.aiTarget = found || { x: v.basePos.x, z: v.basePos.z };
        } else {
          const targets = g.capturePoints.filter(c => g.captureState[c.id].owner !== v.team);
          v.aiTarget = targets.length ? pick(targets) : pick(g.capturePoints);
        }
      }
    }
  }

  // --------------------------------------------------------------- RESPAWN
  maintain(dt) {
    const g = this.game, m = g.match;
    if (!m || !m.active || m.over) return;
    this.cleanupT -= dt;
    this.respawnT -= dt;

    if (this.cleanupT <= 0) {
      this.cleanupT = 1.5;
      for (let i = g.soldiers.length - 1; i >= 0; i--) {
        const s = g.soldiers[i];
        if (!s.isPlayer && s.dead && g.time - (s.deathTime || 0) > 12) {
          s.dispose();
          g.soldiers.splice(i, 1);
        }
      }
    }
    if (this.respawnT > 0) return;
    this.respawnT = 2.4;

    for (const team of ['blue', 'red']) {
      const target = g.botTarget?.[team] || 0;
      const alive = g.soldiers.filter(s => s.team === team && !s.dead && !s.isPlayer).length;
      if (alive >= target) continue;
      if (m[team + 'Tickets'] <= 0) continue;
      const bases = g.capturePoints.filter(c => g.captureState[c.id].owner === team);
      if (!bases.length) continue;
      const count = Math.min(3, target - alive);
      for (let i = 0; i < count; i++) {
        const base = pick(bases);
        const sp = g.pickSpawn(base, 'infantry');
        if (!sp) continue;
        g.spawnBot(team, sp.x + rand(-4, 4), sp.z + rand(-4, 4));
      }
    }
  }
}
