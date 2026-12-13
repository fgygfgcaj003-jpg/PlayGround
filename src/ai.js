import * as THREE from 'three';
import { clamp, rand, terrainHeight, dist2, pick, SEA_LEVEL, WORLD } from './util.js';
import {
  isCarrierBase, isAmphibiousMode, usableSpawnBases, defaultSpawnBase, recoverySpawnBase, homeStagingBase
} from './spawnRules.js';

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
    this._land = null;
  }

  // --------------------------------------------------------- LANDMASS MAP
  // Coarse flood-fill of connected dry land. Used to stop infantry from trying
  // to swim hundreds of metres of open ocean toward an objective: if the goal
  // is on another island and there is no transport, the squad patrols/defends
  // the ground it can actually reach instead of treading water forever.
  ensureLandmass() {
    if (this._land) return;
    const W = this.game.world;
    const N = 120;
    const half = WORLD / 2;
    const cell = WORLD / N;
    const ids = new Int16Array(N * N).fill(-1);
    const dry = new Uint8Array(N * N);
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const x = -half + (i + .5) * cell, z = -half + (j + .5) * cell;
        const h = Math.max(
          W.groundAt(x, z), W.groundAt(x - cell * .35, z), W.groundAt(x + cell * .35, z),
          W.groundAt(x, z - cell * .35), W.groundAt(x, z + cell * .35)
        );
        if (h > -1.4) dry[j * N + i] = 1;
      }
    }
    let comp = 0;
    const stack = [];
    for (let idx = 0; idx < N * N; idx++) {
      if (!dry[idx] || ids[idx] !== -1) continue;
      comp++;
      ids[idx] = comp; stack.push(idx);
      while (stack.length) {
        const c = stack.pop(), ci = c % N, cj = (c / N) | 0;
        if (ci > 0) { const n = c - 1; if (dry[n] && ids[n] === -1) { ids[n] = comp; stack.push(n); } }
        if (ci < N - 1) { const n = c + 1; if (dry[n] && ids[n] === -1) { ids[n] = comp; stack.push(n); } }
        if (cj > 0) { const n = c - N; if (dry[n] && ids[n] === -1) { ids[n] = comp; stack.push(n); } }
        if (cj < N - 1) { const n = c + N; if (dry[n] && ids[n] === -1) { ids[n] = comp; stack.push(n); } }
      }
    }
    this._land = { N, half, cell, ids };
  }

  landmassAt(x, z) {
    this.ensureLandmass();
    const { N, half, cell, ids } = this._land;
    const ci = clamp(Math.floor((x + half) / cell), 0, N - 1);
    const cj = clamp(Math.floor((z + half) / cell), 0, N - 1);
    let id = ids[cj * N + ci];
    if (id > 0) return id;
    // Point sits in shallow water next to shore: borrow the nearest land cell.
    for (let r = 1; r <= 2 && id <= 0; r++) {
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        const i2 = ci + di, j2 = cj + dj;
        if (i2 < 0 || j2 < 0 || i2 >= N || j2 >= N) continue;
        const v = ids[j2 * N + i2];
        if (v > 0) { id = v; break; }
      }
    }
    return id > 0 ? id : -1;
  }

  sameLand(a, b) {
    const la = this.landmassAt(a.x, a.z), lb = this.landmassAt(b.x, b.z);
    return la > 0 && la === lb;
  }

  nearestLandPoint(x, z) {
    this.ensureLandmass();
    const { N, half, cell, ids } = this._land;
    const ci = clamp(Math.floor((x + half) / cell), 0, N - 1);
    const cj = clamp(Math.floor((z + half) / cell), 0, N - 1);
    for (let r = 1; r <= 46; r++) {
      for (let dj = -r; dj <= r; dj++) {
        for (let di = -r; di <= r; di++) {
          if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
          const i2 = ci + di, j2 = cj + dj;
          if (i2 < 0 || j2 < 0 || i2 >= N || j2 >= N) continue;
          if (ids[j2 * N + i2] > 0) {
            return { x: -half + (i2 + .5) * cell, z: -half + (j2 + .5) * cell };
          }
        }
      }
    }
    return null;
  }

  // Is the bot standing on the carrier flight deck? Infantry spawned there
  // must defend the ship, not walk off the edge and swim for the mainland.
  onCarrier(s) {
    const c = this.game.world.carrier;
    if (!c) return false;
    const cx = c.position ? c.position.x : (c.x ?? 0);
    const cz = c.position ? c.position.z : (c.z ?? 3850);
    // The stern stair landing sits ~223 units aft of the carrier's centre;
    // the radius must cover the whole hull or bots at the bottom of the tower
    // stop being treated as crew and wander off into the sea.
    if (dist2(s.pos.x, s.pos.z, cx, cz) > 240) return false;
    return this.game.world.groundAt(s.pos.x, s.pos.z, s.pos.y) > .8;
  }

  // Footprint of the carrier hull, used to catch units that have fallen below
  // the walkable decks instead of letting them swim around under the ship.
  inCarrierHull(x, z) {
    const c = this.game.world.carrier;
    if (!c) return false;
    return Math.abs(x - c.x) < 80 && Math.abs(z - c.z) < 210;
  }

  // If a bot somehow ends up below the carrier decks, put it back on the
  // vehicle deck at a legal spawn instead of leaving it under the hull.
  recoverCarrierBot(s, force = false) {
    if (s.inVehicle || s.boardCraft) return false;
    // Normal recovery only catches bots below the decks.  `force` also catches
    // a bot left standing in mid-air over the ship (no deck surface beneath it)
    // so it is returned to a real deck instead of hanging or sinking slowly.
    if (!force && s.pos.y > 1.0) return false;
    if (!this.inCarrierHull(s.pos.x, s.pos.z)) return false;
    const g = this.game, c = g.world.carrier;
    const base = g.capturePoints.find(isCarrierBase);
    const sp = base ? g.pickSpawn(base, 'infantry', s.team) : null;
    if (sp) {
      s.pos.set(sp.x, Number.isFinite(sp.y) ? sp.y : c.spawnDeckY, sp.z);
    } else {
      s.pos.set(c.x, c.spawnDeckY, c.z + 60);
    }
    s.swimming = false;
    s.swimT = 0;
    s.group.position.copy(s.pos);
    if (s.aiState) { s.aiState.move = null; s.aiState.stuckCount = 0; }
    return true;
  }

  // Choose an objective the bot can actually walk to. Used when the squad's
  // assigned flag is across deep water and no transport is available.
  reachableObjective(s, fallback) {
    const g = this.game;
    let best = null, bd = Infinity;
    for (const c of g.capturePoints) {
      if (c.type === 'carrier') continue;
      if (!this.sameLand(s.pos, c)) continue;
      // Prefer flags not already ours (something to attack), then nearest.
      const owner = g.captureState[c.id]?.owner;
      const d = dist2(s.pos.x, s.pos.z, c.x, c.z) + (owner === s.team ? 220 : 0);
      if (d < bd) { bd = d; best = c; }
    }
    if (best) return { ...best, defend: g.captureState[best.id]?.owner === s.team };
    // Island with no capturable point: garrison the nearest friendly ground.
    let own = null, od = Infinity;
    for (const c of g.capturePoints) {
      if (c.type === 'carrier') continue;
      if (g.captureState[c.id]?.owner !== s.team) continue;
      const d = dist2(s.pos.x, s.pos.z, c.x, c.z);
      if (d < od) { od = d; own = c; }
    }
    if (own) return { ...own, defend: true };
    return { ...fallback, defend: true };
  }

  // A friendly flag currently being taken by the enemy. Defenders converge on
  // the nearest one they can actually reach instead of wandering off to attack.
  threatenedFriendly(s) {
    const g = this.game;
    let best = null, bd = Infinity;
    for (const c of g.capturePoints) {
      if (c.type === 'carrier') continue;
      const st = g.captureState[c.id];
      if (!st || st.owner !== s.team) continue;
      const underAttack = st.contested ||
        (st.captureTeam && st.captureTeam !== s.team && st.progress > 0 && st.progress < 100);
      if (!underAttack) continue;
      if (!this.sameLand(s.pos, c)) continue;
      const d = dist2(s.pos.x, s.pos.z, c.x, c.z);
      if (d < bd) { bd = d; best = c; }
    }
    return best ? { ...best, defend: true, threat: true } : null;
  }

  // Called the instant a flag changes hands. The losing side's nearby bots
  // fall back to the nearest sector their team still owns (rather than
  // wandering through the newly hostile one), and every squad re-evaluates
  // its objective immediately instead of waiting for the 9s refresh timer.
  onCapture(cp, team) {
    const g = this.game;
    this.pickSquadTargets();
    const enemy = team === 'blue' ? 'red' : 'blue';
    const mode = g.lastConfig?.mode || 'play';
    let fallback = null, bd = Infinity;
    for (const b of usableSpawnBases(g.capturePoints, g.captureState, enemy, mode)) {
      if (isCarrierBase(b)) continue; // never drag island squads to the carrier
      const d = dist2(b.x, b.z, cp.x, cp.z);
      if (d < bd) { bd = d; fallback = b; }
    }
    if (!fallback) return;
    const radius = Math.max(cp.r * 2.4, 190);
    for (const s of g.soldiers) {
      if (s.dead || s.isPlayer || s.team !== enemy) continue;
      if (dist2(s.pos.x, s.pos.z, cp.x, cp.z) > radius) continue;
      const ai = s.aiState;
      if (!ai) continue;
      ai.targetObj = { ...fallback, defend: true, retreat: true };
      ai.defend = true;
      ai.move = {
        x: fallback.x + rand(-fallback.r * .55, fallback.r * .55),
        z: fallback.z + rand(-fallback.r * .55, fallback.r * .55)
      };
      ai.hold = 0;
      ai.stuckCount = 0;
      s.boardCraft = null;
    }
  }

  // Is there a friendly transport the bot could plausibly use to cross water?
  transportAvailable(s) {
    const g = this.game;
    for (const v of g.vehicles) {
      if (v.destroyed || v.team !== s.team || v.controlled || v.inTransport) continue;
      if (!(v.isLanding || v.type === 'truck' || v.type === 'apc' || v.type === 'boat' || v.type === 'heli')) continue;
      if (v.isLanding && v.transportPhase !== 'load') continue;
      if (v.passengerSpace() <= 0) continue;
      const d = dist2(v.pos.x, v.pos.z, s.pos.x, s.pos.z);
      if (d < (v.isLanding ? 320 : 60)) return true;
    }
    return false;
  }

  // Short deployment setup: give vehicles and infantry time to establish
  // their real starting state without forcing squads into a single rally point
  // or assigning passengers before an actual loading/idle opportunity exists.
  beginDeployment() {
    this.deployT = 2.5;
    this.boardT = 1.25;
    this.transportT = .5;
    this.pickSquadTargets();
    const g = this.game;
    for (const s of g.soldiers) {
      if (s.isPlayer || s.dead) continue;
      if (!s.aiState) {
        s.aiSquad = s.aiSquad ?? Math.floor(Math.random() * 10);
        s.aiState = {
          scanT: rand(0, .5), target: null, targetVehicle: false, move: null,
          stuckT: 0, stuckCount: 0, lastX: s.pos.x, lastZ: s.pos.z,
          strafe: Math.random() < .5 ? 1 : -1, hold: rand(0, .3), speed: rand(6.2, 6.7),
          mode: 'objective', blockedT: 0, detourSide: Math.random() < .5 ? 1 : -1,
          waypointAge: 0, lastProgress: 0
        };
      } else {
        s.aiState.move = null;
        s.aiState.stuckT = 0;
        s.aiState.lastX = s.pos.x;
        s.aiState.lastZ = s.pos.z;
      }
    }
  }

  // --------------------------------------------------------------- SQUADS
  pickSquadTargets() {
    const g = this.game;
    for (const team of ['blue', 'red']) {
      const enemy = team === 'blue' ? 'red' : 'blue';
      const ownPoints = g.capturePoints.filter(c => g.captureState[c.id].owner === team);
      const targetPoints = g.capturePoints
        .filter(c => g.captureState[c.id].owner !== team && c.type !== 'carrier');
      const nearestOwn = c => {
        if (!ownPoints.length) return 9999;
        return Math.min(...ownPoints.map(o => dist2(c.x, c.z, o.x, o.z)));
      };
      const targets = targetPoints.slice().sort((a, b) => nearestOwn(a) - nearestOwn(b)).slice(0, 4);
      // Defensive squads garrison the towns we already hold. Prefer a friendly
      // flag that is actively being captured, then the big settlements so
      // CITY / INDUSTRY / DOCKS visibly have patrols.
      const guardOrder = { city: 0, industry: 0, port: 1, fort: 2, beach: 3 };
      const threatened = ownPoints.filter(c => {
        if (c.type === 'carrier') return false;
        const st = g.captureState[c.id];
        return st.contested || (st.captureTeam && st.captureTeam !== team && st.progress > 0 && st.progress < 100);
      });
      const guards = ownPoints
        .filter(c => c.type !== 'carrier')
        .sort((a, b) => (guardOrder[a.type] ?? 4) - (guardOrder[b.type] ?? 4));
      for (const t of threatened.reverse()) {
        const i = guards.indexOf(t);
        if (i > 0) { guards.splice(i, 1); guards.unshift(t); }
      }
      const fallback = ownPoints[0] || g.capturePoints.find(c => c.id === (team === 'blue' ? 'B' : 'A')) ||
        g.capturePoints.find(c => g.captureState[c.id]?.owner === team);
      const list = [];
      for (let squad = 0; squad < 10; squad++) {
        const defending = squad >= 7;
        let t;
        if (defending && guards.length) t = guards[squad % guards.length];
        else if (targets.length) t = targets[squad % targets.length];
        else t = fallback;
        t = { ...t, defend: defending };
        list.push(t);
      }
      this.squadTarget[team] = list;
    }
  }

  objectiveFor(s) {
    const list = this.squadTarget[s.team] || [];
    const sq = s.aiSquad ?? 0;
    if (list.length) return list[sq % list.length];
    const g = this.game;
    return g.capturePoints.find(c => g.captureState[c.id]?.owner === s.team) ||
      g.capturePoints.find(c => c.id === (s.team === 'blue' ? 'B' : 'A')) || null;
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
    let best = null, bd = 230;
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
        s.aiSquad = Math.floor(Math.random() * 10);
        s.aiState = {
          scanT: rand(0, .5), target: null, targetVehicle: false, move: null,
          stuckT: 0, stuckCount: 0, lastX: s.pos.x, lastZ: s.pos.z,
          strafe: Math.random() < .5 ? 1 : -1, hold: rand(0, .35), speed: rand(6.2, 6.7),
          mode: 'objective', blockedT: 0, detourSide: Math.random() < .5 ? 1 : -1,
          waypointAge: 0, lastProgress: 0
        };
      }
      const ai = s.aiState;
      ai.scanT -= dt;
      ai.hold -= dt;
      ai.blockedT = Math.max(0, ai.blockedT || 0);
      ai.detourSide = ai.detourSide || (Math.random() < .5 ? 1 : -1);
      ai.waypointAge = (ai.waypointAge || 0) + dt;
      ai.lastProgress = ai.lastProgress || 0;

      if (ai.scanT <= 0) {
        ai.scanT = rand(.3, .55);
        // Opening staging phase: nobody starts shooting before the fleets meet.
        const hold = g.matchTime < (g.combatHoldUntil || 0);
        const found = hold ? null : this.findTarget(s);
        ai.target = found ? found.target : null;
        ai.targetVehicle = found ? found.isVehicle : false;
        ai.dist = found ? found.dist : 0;
      }
      if (ai.target && (ai.target.dead || ai.target.destroyed)) ai.target = null;

      let moveX = 0, moveZ = 0;
      const target = this.deployT > 0 ? null : ai.target;
      let craft = s.boardCraft && !s.boardCraft.destroyed && !s.boardCraft.inTransport ? s.boardCraft : null;
      // Only chase a craft that is still loading at the beach. Once it puts to
      // sea, would-be passengers switch to walking/swimming to the objective.
      if (craft && (craft.destroyed || craft.controlled || craft.inTransport ||
        (craft.isLanding && craft.transportPhase !== 'load') ||
        craft.passengerSpace?.() <= 0 ||
        dist2(s.pos.x, s.pos.z, craft.pos.x, craft.pos.z) > 320)) {
        s.boardCraft = null;
        craft = null;
      }
      if (craft) {
        // Walk (or swim) to the landing craft ramp until picked up. The
        // commit run stops only at the boarding radius, leaving tryBoarding()
        // to perform the exact pickup check.  The point is snapshotted once:
        // vehicle scans and recovery must never replace or retarget this commit.
        if (!s.boardPoint) {
          const bp = craft.boardingPoint ? craft.boardingPoint() : craft.pos;
          s.boardPoint = { x: bp.x, z: bp.z };
        }
        const bp = s.boardPoint;
        const d = dist2(s.pos.x, s.pos.z, bp.x, bp.z);
        if (d > 3.6) { moveX = bp.x - s.pos.x; moveZ = bp.z - s.pos.z; }
        s.aiming = false;
      } else if (this.deployT > 0) {
        // Deployment is a true staging pause, not a forced rally.  Bots keep
        // their legal spawn position and begin objective movement when staging ends.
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
        // Carrier crew patrol the flight deck instead of jumping overboard.
        if (this.onCarrier(s)) {
          ai.targetObj = { id: 'F', x: s.pos.x, z: s.pos.z, r: 12, defend: true };
          ai.defend = true;
          const path = g.world.carrier?.accessPath;
          // Every third deckhand walks the full stern-access route (dock ->
          // catwalk -> stair -> flight deck) so the route is visibly used.
          if (path && path.length > 2 && (s.aiSquad ?? 0) % 3 === 0) {
            if (ai.accessIdx == null || ai.accessDir == null) {
              // Deckhands already up top start at the flight-deck end of the
              // route and walk it downward; vehicle-deck crew start at the
              // bottom and climb.  Either way nobody is sent to the wrong end
              // of the ship through a bulkhead.
              const high = s.pos.y > 12;
              ai.accessIdx = high ? path.length - 2 : 0;
              ai.accessDir = high ? -1 : 1;
            }
            let dest = path[ai.accessIdx];
            if (dist2(s.pos.x, s.pos.z, dest.x, dest.z) < 2.6) {
              ai.accessIdx += ai.accessDir;
              if (ai.accessIdx >= path.length) { ai.accessIdx = path.length - 2; ai.accessDir = -1; }
              else if (ai.accessIdx < 0) { ai.accessIdx = 1; ai.accessDir = 1; }
              dest = path[ai.accessIdx];
            }
            ai.move = { x: dest.x, z: dest.z };
          } else if (!ai.move || dist2(s.pos.x, s.pos.z, ai.move.x, ai.move.z) < 3.5) {
            let mx = s.pos.x, mz = s.pos.z;
            // Only wander onto the deck level the bot is already standing on.
            // Sampling without a height used to pick the flight deck from the
            // well dock, sending deckhands straight off an edge.
            const deckY = s.pos.y;
            for (let k = 0; k < 12; k++) {
              const a = Math.random() * 6.283, r = 4 + Math.random() * 18;
              const tx = s.pos.x + Math.cos(a) * r, tz = s.pos.z + Math.sin(a) * r;
              const gh = g.world.groundAt(tx, tz, deckY);
              if (gh > 1.0 && Math.abs(gh - deckY) < 1.6) { mx = tx; mz = tz; break; }
            }
            ai.move = { x: mx, z: mz };
          }
          const dd = dist2(s.pos.x, s.pos.z, ai.move.x, ai.move.z);
          if (dd > 1.6) { moveX = ai.move.x - s.pos.x; moveZ = ai.move.z - s.pos.z; }
          s.aiming = false;
        } else {
        let obj = this.objectiveFor(s);
        // Defenders (and nearby attackers) respond to a friendly flag that is
        // being captured: head for the closest threatened sector we hold.
        const defensiveSquad = (s.aiSquad ?? 0) >= 7;
        const threat = this.threatenedFriendly(s);
        if (threat && (defensiveSquad || dist2(s.pos.x, s.pos.z, threat.x, threat.z) < 260)) obj = threat;
        // Don't march infantry into deep water toward an unreachable flag.
        // If the objective is on another island and no transport is around,
        // fall back to a flag/garrison the bot can actually reach on foot.
        if (!this.sameLand(s.pos, obj) && !this.transportAvailable(s)) {
          obj = this.reachableObjective(s, obj);
        }
        const defend = !!obj.defend;
        if (!ai.move || (!ai.targetObj || ai.targetObj.id !== obj.id) ||
          dist2(s.pos.x, s.pos.z, ai.move.x, ai.move.z) < 6) {
          ai.targetObj = obj;
          ai.defend = defend;
          const ang = Math.random() * 6.283;
          const rad = obj.r * (defend ? 1.08 : .7) * Math.sqrt(Math.random());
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
        else {
          ai.move = null;
          // Only pause briefly at a captured objective; keep patrolling so
          // infantry never looks frozen on the flag.
          ai.hold = defend ? rand(.5, 1.6) : 0;
        }
        s.aiming = false;
        }
      }

      // Movement. Capture the position before the step and derive all animation
      // state from the real resulting displacement, not from an intended vector.
      const moveBeforeX = s.pos.x, moveBeforeZ = s.pos.z;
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
        const here = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
        const swimming = here < SEA_LEVEL - .75;
        // Bots move at infantry pace: a walking bot matches the player and a
        // bot running to a distant objective approaches the player's sprint.
        let speed = target ? (ai.dist > 55 ? ai.speed * 1.55 : ai.speed * .82) : ai.speed * (ml > 40 ? 1.55 : 1);
        // Amphibious pace close to the player's 4.8 m/s swim.  The old 50%
        // penalty made crossings take several minutes.
        if (swimming) speed = 5.1;
        let nx = clamp(s.pos.x + dx * speed * dt, -limit, limit);
        let nz = clamp(s.pos.z + dz * speed * dt, -limit, limit);
        // Deck-edge guard: a bot standing on the carrier must not step off a
        // walkable deck into the flooded well or over the side of the ship.
        if (s.pos.y > 1.0 && !s.boardCraft && this.inCarrierHull(s.pos.x, s.pos.z)) {
          // The next step must land on a surface at roughly the same height.
          // Testing only "is there ground below?" let a flight-deck bot walk
          // over the open well dock (1.8 m deck far below) and sink through
          // the ship in slow motion.
          const support = g.world.surfaceAt(nx, nz, s.pos.y);
          if (support === null || Math.abs(support - s.pos.y) > 1.8) {
            nx = s.pos.x; nz = s.pos.z; ai.move = null;
          }
        }
        s.pos.x = nx; s.pos.z = nz;
        if (!swimming) g.world.resolveCollision(s.pos, .5, s.pos.y);
        const gh = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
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
        const gh = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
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
      const gh2 = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
      if (s.swimming) {
        s.swimT = (s.swimT || 0) + dt;
        // If a bot has been swimming for a long time with no transport, it is
        // probably chasing an objective across open sea. Turn it back toward
        // land so infantry keeps fighting instead of treading water forever.
        if (s.swimT > 20 && !ai.target) {
          // Head to the nearest reachable shore instead of the nearest flag
          // (which may be on the far side of the ocean).
          let land = null, ld = 1e9;
          for (const c of g.capturePoints) {
            if (c.type === 'carrier' || c.id === ai.targetObj?.id) continue;
            if (!this.sameLand({ x: s.pos.x, z: s.pos.z }, c)) continue;
            const d = dist2(s.pos.x, s.pos.z, c.x, c.z);
            if (d < ld) { ld = d; land = c; }
          }
          if (land) {
            ai.targetObj = { ...land, defend: ai.targetObj?.owner === s.team };
            ai.defend = ai.targetObj.defend;
            ai.move = { x: land.x, z: land.z };
          } else {
            // No reachable flag: make for the closest dry cell on this island.
            const spot = g.ai?.nearestLandPoint?.(s.pos.x, s.pos.z);
            if (spot) ai.move = spot;
          }
          s.swimT = 0;
        }
      } else s.swimT = 0;
      if (!Number.isFinite(s.pos.x) || !Number.isFinite(s.pos.z) || !Number.isFinite(s.pos.y) ||
        s.pos.y < Math.min(gh2, SEA_LEVEL) - 6) {
        const base = recoverySpawnBase(g.capturePoints, g.captureState, s.team,
          g.lastConfig?.mode || 'play', s.pos.x, s.pos.z);
        if (!base) continue;
        const sp = g.pickSpawn(base, 'infantry', s.team) ||
          (isCarrierBase(base) ? null : { x: base.x, z: base.z });
        if (!sp) continue;
        s.pos.set(sp.x, g.world.groundAt(sp.x, sp.z), sp.z);
        s.swimming = false;
      }
      s.pos.x = clamp(s.pos.x, -limit, limit);
      s.pos.z = clamp(s.pos.z, -limit, limit);
      // Final feet-on-ground correction: never let a live bot sink below the
      // terrain (or carrier deck) it is standing on.
      if (!s.swimming) {
        const gy = g.world.groundAt(s.pos.x, s.pos.z, s.pos.y);
        if (s.pos.y < gy - .2) s.pos.y = gy;
        // Carrier height integrity: a bot whose feet are far above the deck
        // below it gets put back on a legal deck instead of hovering.  This is
        // the fix for bots that appeared to stand in mid-air and then slowly
        // sink through the hull.
        if (this.inCarrierHull(s.pos.x, s.pos.z) && s.pos.y > 2) {
          const under = g.world.surfaceAt(s.pos.x, s.pos.z, s.pos.y + .2);
          if (under === null || s.pos.y - under > 10) this.recoverCarrierBot(s, true);
          else if (s.pos.y > under + 1.2) s.pos.y = under;
        } else if (s.pos.y > gy + 2.4) {
          // Off the ship: snap any unsupported bot down to the ground rather
          // than letting it descend at a visible walking pace.
          s.pos.y = gy;
        }
      }
      // Carrier safety net: never leave a bot floating or swimming under the
      // hull.  Port / beach bot traffic is unaffected because the check is
      // restricted to the ship footprint.
      this.recoverCarrierBot(s);

      const actualDx = s.pos.x - moveBeforeX;
      const actualDz = s.pos.z - moveBeforeZ;
      const actualDistance = Math.hypot(actualDx, actualDz);
      moving = moving && actualDistance > .0008;
      s.speedVis = moving ? (s.swimming ? 3 : 5) : 0;
      s.running = moving && !s.swimming && (actualDistance / Math.max(dt, .001) > 7.5);
      s.crouch = false;
      s.animate(dt);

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
        if (d < 200 && this.los(s.aimPos, tEye)) {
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

      // Unified progress/stuck recovery.  Track the actual distance from the
      // bot's last two-second position, probe the forward/side cells, and vary
      // the detour side instead of repeatedly pressing the same collider.
      ai.stuckT = (ai.stuckT || 0) + dt;
      if (ai.stuckT >= 2.0) {
        const travelled = dist2(ai.lastX ?? s.pos.x, ai.lastZ ?? s.pos.z, s.pos.x, s.pos.z);
        const recoveryCooldown = (g.time - (ai.recoveryAt || -10)) > 4;
        const intended = ml > 2 && ai.hold <= 0 && actualDistance < .75;
        if (travelled < .42 && intended && !target && recoveryCooldown) {
          ai.recoveryAt = g.time;
          ai.stuckCount = (ai.stuckCount || 0) + 1;
          ai.blockedT = (ai.blockedT || 0) + ai.stuckT;
          ai.detourSide = ai.detourSide === 1 ? -1 : 1;
          ai.hold = 0;

          // Replace the waypoint with a sideways detour only for normal
          // objective movement.  A committed boarding run must never leave its
          // snapshotted ramp/door point: recovery always ends at boardPoint.
          const boardingCraft = s.boardCraft && !s.boardCraft.destroyed ? s.boardCraft : null;
          const boardingPoint = boardingCraft ? s.boardPoint : null;
          if (boardingPoint) {
            const tx = boardingPoint.x - s.pos.x;
            const tz = boardingPoint.z - s.pos.z;
            const tl = Math.hypot(tx, tz) || 1;
            const sx = -tz / tl * ai.detourSide;
            const sz = tx / tl * ai.detourSide;
            const px = s.pos.x + sx * 14 + tx / tl * 7;
            const pz = s.pos.z + sz * 14 + tz / tl * 7;
            ai.move = { x: px, z: pz };
          } else {
            const tx = ai.move ? ai.move.x - s.pos.x : 0;
            const tz = ai.move ? ai.move.z - s.pos.z : 0;
            const tl = Math.hypot(tx, tz) || 1;
            const sx = -tz / tl * ai.detourSide;
            const sz = tx / tl * ai.detourSide;
            const px = s.pos.x + sx * 14 + tx / tl * 7;
            const pz = s.pos.z + sz * 14 + tz / tl * 7;
            ai.move = { x: px, z: pz };
          }

          // After several failures, test a fresh objective-adjacent waypoint.
          // For committed boarding this branch is intentionally suppressed.
          if (ai.stuckCount >= 3 && !boardingPoint) {
            const obj = ai.targetObj || this.objectiveFor(s);
            if (obj) {
              const ang = Math.random() * 6.283;
              const rr = Math.max(8, Math.min(35, obj.r || 20));
              let sx2 = obj.x + Math.cos(ang) * rr;
              let sz2 = obj.z + Math.sin(ang) * rr;
              if (g.world.groundAt(sx2, sz2, s.pos.y) < SEA_LEVEL - 1.2 && !this.transportAvailable(s)) {
                sx2 = obj.x; sz2 = obj.z;
              }
              ai.move = { x: sx2, z: sz2 };
            }
            ai.stuckCount = 0;
          }
        } else {
          ai.stuckCount = 0;
          ai.blockedT = Math.max(0, (ai.blockedT || 0) - dt * 2);
          ai.lastProgress = travelled;
        }
        ai.lastX = s.pos.x;
        ai.lastZ = s.pos.z;
        ai.stuckT = 0;
      }
    }
  }

  // A bot may climb into a truck/APC/heli/landing craft when its objective
  // is far away or across water.
  tryBoarding() {
    const g = this.game;
    for (const s of g.soldiers) {
      if (s.isPlayer || s.dead || s.inVehicle || s.knocked || s.bailing) continue;
      // Carrier deck crew defend the ship; they never swim down into the
      // flooded well to chase a transport.
      if (this.onCarrier(s)) continue;
      // Already committed to a loading landing craft: don't peel off to a truck.
      if (s.boardCraft && !s.boardCraft.destroyed && s.boardCraft.team === s.team &&
        (!s.boardCraft.isLanding || s.boardCraft.transportPhase === 'load')) {
        // Preserve the committed landing point.  Re-scanning nearby vehicles
        // here used to clear or replace the target and leave the bot stationary
        // while its intended transport remained within visual range.
        // Keep using the one snapped boarding point until addPassenger succeeds.
        // Never scan or replace the commit while it is already in boarding state.
        if (!s.boardPoint) {
          const live = s.boardCraft.boardingPoint ? s.boardCraft.boardingPoint() : s.boardCraft.pos;
          s.boardPoint = { x: live.x, z: live.z };
        }
        const bp = s.boardPoint;
        const bd = dist2(bp.x, bp.z, s.pos.x, s.pos.z);
        if (bd <= 3.6) {
          if (!s.boardAt) s.boardAt = g.time + rand(.35, .85);
          if (g.time >= s.boardAt && s.boardCraft.passengerSpace() > 0 && s.boardCraft.addPassenger(s)) {
            s.boardAt = 0;
            s.boardPoint = null;
            s.aiState = null;
            s.swimming = false;
            s.group.visible = false;
            g.fx?.dust?.(new THREE.Vector3(s.pos.x, s.pos.y + .1, s.pos.z), .35, 0xb9b3a2);
          }
        }
        continue;
      }
      // Nearby idle transports are valid targets regardless of whether the
      // bot's current objective is close or far.
      let bestV = null, bd = 999;
      for (const v of g.vehicles) {
        if (v.destroyed || v.controlled || v.inTransport || v.team !== s.team) continue;
        if (v.state && v.state !== 'idle') continue;
        if (!(v.isLanding || v.type === 'truck' || v.type === 'apc' || v.type === 'boat' || v.type === 'heli')) continue;
        if (v.isLanding && v.ai === false) continue; // reserved for the player
        if (v.isLanding && v.transportPhase !== 'load') continue;
        if (v.passengerSpace() <= 0) continue;
        const d = dist2(v.pos.x, v.pos.z, s.pos.x, s.pos.z);
        // Landing craft may be a beach walk away; other transports must be close.
        // On the carrier the whole lowest deck is a short walk from the dock.
        const reach = v.isLanding ? ((this.sameLand(s.pos, v.pos) || this.onCarrier(s)) ? 320 : 36) : 32;
        if (d > reach) continue;
        if (!v.isLanding && d > 12 && Math.abs(v.speed) > 5) continue;
        if (d < bd) { bd = d; bestV = v; }
      }
      if (bestV) {
        const bp = bestV.boardingPoint ? bestV.boardingPoint() : bestV.pos;
        const d = dist2(bp.x, bp.z, s.pos.x, s.pos.z);
        if (d > 3.6) {
          // Walk to the ramp / door first; visible boarding run instead of
          // teleporting straight into the hull.  Snapshot the physical point.
          s.boardCraft = bestV;
          s.boardPoint = { x: bp.x, z: bp.z };
        } else {
          if (!s.boardAt) s.boardAt = g.time + rand(.35, .85);
          if (g.time >= s.boardAt && bestV.addPassenger(s)) {
            s.boardAt = 0;
            s.boardPoint = null;
            s.aiState = null;
            s.swimming = false;
            s.group.visible = false;
            g.fx?.dust?.(new THREE.Vector3(s.pos.x, s.pos.y + .1, s.pos.z), .35, 0xb9b3a2);
          }
        }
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
      s.boardCraft = null;
      s.boardAt = 0;
      s.boardPoint = null;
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
      // Only load while the ramp is actually down at the friendly beach.
      if (loading && craft.cargoSpace() > 0) {
        for (const v of g.vehicles) {
          if (v === craft || v.destroyed || v.controlled || v.inTransport) continue;
          if (v.type === 'jet' || v.type === 'heli' || v.type === 'boat') continue;
          if (v.team !== craft.team) continue;
          const d = dist2(craft.pos.x, craft.pos.z, v.pos.x, v.pos.z);
          if (d > loadRadius) continue;
          if (craft.embarkCargo(v)) v.speed = 0;
        }
      }
      if (loading && craft.passengerSpace() > 0) {
        const bp = craft.boardingPoint();
        for (const s of g.soldiers) {
          if (s.isPlayer || s.dead || s.inVehicle || s.knocked || s.bailing) continue;
          if (s.team !== craft.team) continue;
          const d = dist2(craft.pos.x, craft.pos.z, s.pos.x, s.pos.z);
          const bd = dist2(bp.x, bp.z, s.pos.x, s.pos.z);
          if (d > loadRadius || bd > 18) continue;
          // Boarding is intentionally strict and actual, never proximity-only.
          // Bots that are already committed remain within 3.6 units of the
          // stern ramp in tryBoarding(), so addPassenger() here is the fallback
          // used by the ferry manager while the craft is stationary in a dock.
          if (bd > 4.2) continue;
          if (!s.boardAt) s.boardAt = g.time + rand(.3, .7);
          if (g.time < s.boardAt) continue;
          if (craft.addPassenger(s)) {
            s.boardAt = 0;
            g.fx?.dust?.(new THREE.Vector3(s.pos.x, s.pos.y + .1, s.pos.z), .3, 0xb9b3a2);
          }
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
    // Opening staging: hold offensive vehicle behaviour until the fleets are
    // released, otherwise jets and patrol boats would engage immediately.
    // Transport craft still launch and sail during this window so the crossing
    // itself provides the roughly five-minute quiet opening.
    const hold = g.matchTime < (g.combatHoldUntil || 0);
    for (const v of g.vehicles) {
      if (v.controlled || v.destroyed || v.inTransport) continue;
      if (hold) {
        v.aiEnemy = null; v.aiAirTarget = null;
      } else {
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
            // Helicopters are not interceptors: only engage low, nearby aircraft
            // instead of climbing to 200 m to chase a jet across the map.
            if (v.type === 'heli' && (o.pos.y > 68 || d > 560)) continue;
            if (d < bad) { bad = d; bestAir = o; }
          }
          v.aiAirTarget = bestAir;
        }
      }

      if (!v.ai) continue;
      const reached = v.aiTarget && dist2(v.pos.x, v.pos.z, v.aiTarget.x, v.aiTarget.z) < (v.type === 'boat' ? 55 : 30);
      if (v.isLanding) {
        const loaded = v.cargo.length || v.passengers.length;
        v.transportT = (v.transportT || 0) + 1.2;
        if (v.transportPhase === 'load') {
          // Hold at the friendly dock for the configured staging delay. A
          // craft may depart only after real passengers or cargo have boarded;
          // this lets cargo-only ferries sail without ever sending an empty hull.
          v.aiTarget = v.basePos;
          if (v.loadStart == null) v.loadStart = g.time;
          const waited = g.time - v.loadStart;
          const delay = 4 + (v.departDelay || 0);
          const troopsAboard = v.passengers.length >= Math.min(10, v.seats);
          const hasPayload = v.passengers.length > 0 || v.cargo.length > 0;
          // A cargo-only ferry (tank/APC deck) may sail once its vehicles are
          // lashed down; waiting for ten infantry that cannot fit through the
          // hull left the landing craft stuck in the well dock all match.
          const cargoReady = v.cargo.length > 0 && waited > delay + 4;
          if (waited > delay && (troopsAboard || (v.passengers.length >= 7 && hasPayload) || cargoReady)) {
            v.transportPhase = 'assault';
            v.transportT = 0;
            v.loadStart = null;
            // Abandon any stragglers so they fall back to normal movement
            // instead of chasing the boat across the ocean forever. Those
            // close enough to the ramp clamber aboard as it comes up.
            for (const s of g.soldiers) {
              if (s.boardCraft !== v || s.inVehicle) continue;
              if (v.passengerSpace() > 0 && !s.isPlayer && !s.dead && s.team === v.team &&
                dist2(s.pos.x, s.pos.z, v.pos.x, v.pos.z) < 55) {
                if (v.addPassenger(s)) {
                  s.boardCraft = null;
                  s.swimming = false;
                  continue;
                }
              }
              s.boardCraft = null;
            }
          }
        } else if (v.transportPhase === 'assault') {
          if (!v.aiTarget || reached || v.aiTarget.owner === v.team) {
            // Send every craft to the nearest hostile/neutral beach so the
            // landing force concentrates on one contested flag instead of
            // scattering troops across far islands.
            const base = v.basePos || v.pos;
            const targets = g.capturePoints
              .filter(c => c.type !== 'carrier' && g.captureState[c.id].owner !== v.team)
              .sort((a, b) => dist2(base.x, base.z, a.x, a.z) - dist2(base.x, base.z, b.x, b.z));
            const all = g.capturePoints.filter(c => c.type !== 'carrier');
            v.aiTarget = targets.length ? targets[0] : (all.length ? pick(all) : null);
          }
        } else {
          // Return to the home beach and reload.
          v.aiTarget = v.basePos;
          if (dist2(v.pos.x, v.pos.z, v.basePos.x, v.basePos.z) < 45 || v.transportT > 90) {
            v.transportPhase = 'load'; v.transportT = 0; v.beached = false; v.loadStart = null;
          }
        }
      } else if (!hold && (!v.aiTarget || reached || Math.random() < .06)) {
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
          const targets = g.capturePoints.filter(c => c.type !== 'carrier' && g.captureState[c.id].owner !== v.team);
          v.aiTarget = targets.length ? pick(targets) : null;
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
      const mode = g.lastConfig?.mode || 'play';
      let bases = usableSpawnBases(g.capturePoints, g.captureState, team, mode);
      // Random reinforcement point among everything the faction holds: ground
      // flags and (for blue) the carrier.  Red never receives the carrier.
      if (!bases.length) {
        const home = homeStagingBase(g.capturePoints, team);
        bases = home ? [home] : [];
      }
      if (!bases.length) continue;
      const count = Math.min(3, target - alive);
      for (let i = 0; i < count; i++) {
        const base = pick(bases);
        const sp = g.pickSpawn(base, 'infantry', team);
        if (!sp) continue;
        g.spawnBot(team, sp.x + rand(-1.5, 1.5), sp.z + rand(-1.5, 1.5));
      }
    }
  }
}
