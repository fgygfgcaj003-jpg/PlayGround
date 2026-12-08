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

    for (const s of g.soldiers) {
      if (s.isPlayer || s.dead || s.inVehicle) continue;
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
      const target = ai.target;
      if (target) {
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
        const targetY = deep ? Math.max(gh + .2, SEA_LEVEL + .46) : gh;
        s.pos.y = THREE.MathUtils.lerp(s.pos.y, targetY, Math.min(1, dt * (deep ? 5 : 18)));
        s.yaw = Math.atan2(-dx, -dz);
        moving = true;
      } else {
        const gh = g.world.groundAt(s.pos.x, s.pos.z);
        const deep = gh < SEA_LEVEL - .75;
        s.swimming = deep;
        s.pos.y = THREE.MathUtils.lerp(s.pos.y, deep ? Math.max(gh + .2, SEA_LEVEL + .46) : gh, Math.min(1, dt * (deep ? 5 : 14)));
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

  // --------------------------------------------------------------- VEHICLES
  updateVehicleTargets(dt) {
    const g = this.game;
    this.vehicleScanT -= dt;
    if (this.vehicleScanT > 0) return;
    this.vehicleScanT = 1.4;
    for (const v of g.vehicles) {
      if (!v.ai || v.controlled || v.destroyed) continue;
      let best = null, bd = 340;
      for (const s of g.soldiers) {
        if (s.dead || s.team === v.team) continue;
        const d = dist2(v.pos.x, v.pos.z, s.pos.x, s.pos.z);
        if (d < bd) { bd = d; best = s; }
      }
      v.aiEnemy = best;

      const reached = v.aiTarget && dist2(v.pos.x, v.pos.z, v.aiTarget.x, v.aiTarget.z) < (v.type === 'boat' ? 55 : 30);
      if (!v.aiTarget || reached || Math.random() < .06) {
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
