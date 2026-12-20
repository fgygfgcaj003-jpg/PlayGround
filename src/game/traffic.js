import * as THREE from 'three';
import { Train } from './train.js';
import { STATION_INDEX, LIVERIES } from '../data/route.js';
import { clamp, lerp, mulberry32, smoothstep } from '../core/utils.js';

const LIVERIES_AI = ['rzd', 'red', 'grey', 'blue', 'green'];

export class Traffic {
  constructor(scene, line, opts = {}) {
    this.scene = scene;
    this.line = line;
    this.quality = opts.quality || 'medium';
    this.rnd = mulberry32(424242 + (opts.seed || 0));
    this.ais = [];
    this.maxAI = { low: 3, medium: 4, high: 5, ultra: 6 }[this.quality] || 4;
    this.oncomingTimer = 2;
    this.sameDirTimer = 12;
    this.emu = null;
    this.emuEnabled = opts.emuEnabled !== false;
    this.audio = opts.audio || null;
    this.onHorn = opts.onHorn || null;
    this.stations = line.stations;
    this.emuStations = this.stations.filter(st => st.s >= this.stations[0].s - 1 && st.def.id !== 'vykhodnoy' && st.def.id !== 'magnetity' && st.def.id !== 'loparskaya' && st.s <= this.stations[STATION_INDEX.kandalaksha].s + 5);
    this.emuMinS = this.stations[0].s;
    this.emuMaxS = this.stations[STATION_INDEX.kandalaksha].s;
    this.hornCooldown = 0;
    this.emuHomeDir = 1;
  }

  _carSet(kind) {
    const rnd = this.rnd;
    if (kind === 'freight') {
      const n = { low: 8, medium: 12, high: 16, ultra: 20 }[this.quality] || 12;
      const pool = ['gondola', 'gondola', 'gondola', 'tank', 'tank', 'platform', 'container', 'boxcar', 'timber', 'gondola'];
      const cars = [];
      for (let i = 0; i < n; i++) cars.push(pool[Math.floor(rnd() * pool.length)]);
      return { loco: rnd() < 0.5 ? 'vl80' : 'es5k', livery: rnd() < 0.5 ? 'green' : 'grey', cars };
    }
    // passenger
    const n = Math.max(4, Math.min(12, Math.round(({ low: 6, medium: 8, high: 10, ultra: 12 }[this.quality] || 8) + (rnd() - 0.5) * 2)));
    const pool = ['plackart', 'plackart', 'plackart', 'coupe', 'coupe', 'sv', 'restaurant', 'plackart', 'double'];
    const cars = [];
    for (let i = 0; i < n; i++) {
      if (i === Math.floor(n / 2) && rnd() < 0.6) cars.push('restaurant');
      else cars.push(pool[Math.floor(rnd() * pool.length)]);
    }
    return { loco: 'ep1m', livery: rnd() < 0.6 ? 'rzd' : rnd() < 0.5 ? 'red' : LIVERIES_AI[Math.floor(rnd() * LIVERIES_AI.length)], cars };
  }

  _stopsFor(s0, dir, kind, maxDist = 90000) {
    const stops = [];
    for (const st of this.stations) {
      const d = (st.s - s0) * dir;
      if (d < 400 || d > maxDist) continue;
      if (kind === 'passenger' && st.def.tier > 2) continue;
      stops.push(st);
    }
    stops.sort((a, b) => ((a.s - s0) * dir) - ((b.s - s0) * dir));
    return stops;
  }

  _createAI({ kind, s, dir, cruise, livery, loco, cars, stops, emu = false, maxDist = 90000, isPlayerDir = 1 }) {
    const line = this.line;
    const cfg = emu
      ? { locoKind: 'ed9m', livery: livery || 'emu', cars: cars || null, dir, s }
      : { locoKind: loco, livery: livery || 'red', cars, dir, s };
    const train = new Train(line, cfg, { isPlayer: false, side: 1, lightsOn: true });
    this.scene.add(train.group);
    const ai = {
      train, kind, dir, cruise: cruise || 22, stops: stops || [], stopIdx: 0, state: 'moving',
      dwell: 0, speed: 0, emu, age: 0, hornDone: false, lastHorn: 0, name: '', active: true, routeMin: 0, routeMax: line.totalLength, reversing: false,
    };
    if (stops && stops.length) ai.stopIdx = 0;
    train.s = clamp(s, 0, line.totalLength);
    this.ais.push(ai);
    return ai;
  }

  _spawnOncoming(playerS, playerDir) {
    const line = this.line;
    const s = playerS + playerDir * (2500 + this.rnd() * 1400);
    if (s < 300 || s > line.totalLength - 300) return null;
    const dir = -playerDir;
    // avoid spawning on another train
    for (const ai of this.ais) if (Math.abs(ai.train.s - s) < 500 && ai.dir === dir) return null;

    // chance for ED9M inside its route
    const r = this.rnd();
    const emuZone = s > this.emuMinS + 100 && s < this.emuMaxS - 100;
    if (emuZone && r < 0.22 && this.emuEnabled) return null; // handled by emu manager

    if (r < 0.48) {
      const spec = this._carSet('passenger');
      const stops = this._stopsFor(s, dir, 'passenger');
      return this._createAI({ kind: 'passenger', s, dir, cruise: 21 + this.rnd() * 6, livery: spec.livery, loco: spec.loco, cars: spec.cars, stops, isPlayerDir: playerDir });
    } else {
      const spec = this._carSet('freight');
      return this._createAI({ kind: 'freight', s, dir, cruise: 14 + this.rnd() * 6, livery: spec.livery, loco: spec.loco, cars: spec.cars, stops: [], isPlayerDir: playerDir });
    }
  }

  _spawnSameDir(playerS, playerDir) {
    const line = this.line;
    const s = playerS + playerDir * (1700 + this.rnd() * 1600);
    if (s < 300 || s > line.totalLength - 300) return null;
    for (const ai of this.ais) if (Math.abs(ai.train.s - s) < 600 && ai.dir === playerDir) return null;
    const r = this.rnd();
    if (r < 0.55) {
      const spec = this._carSet('passenger');
      const stops = this._stopsFor(s, playerDir, 'passenger');
      return this._createAI({ kind: 'passenger', s, dir: playerDir, cruise: 18 + this.rnd() * 5, livery: spec.livery, loco: spec.loco, cars: spec.cars, stops });
    } else {
      const spec = this._carSet('freight');
      return this._createAI({ kind: 'freight', s, dir: playerDir, cruise: 13 + this.rnd() * 6, livery: spec.livery, loco: spec.loco, cars: spec.cars, stops: [] });
    }
  }

  _createEMU(playerS, playerDir) {
    if (!this.emuEnabled) return;
    const line = this.line;
    const nCars = { low: 4, medium: 6, high: 6, ultra: 6 }[this.quality] || 4;
    const cars = nCars >= 6 ? ['motor', 'trailer', 'trailer', 'motor', 'head'] : ['motor', 'motor', 'head'];
    // choose direction and position: aim to meet the player
    let dir, s;
    const lo = this.emuMinS + 300, hi = this.emuMaxS - 300;
    if (playerS > hi - 1000) {
      // player is beyond Kandalaksha - put the EMU at Kandalaksha, heading toward Murmansk (its terminus) or sitting there
      dir = -1; s = hi - 200;
    } else if (playerDir > 0) {
      // player heading north toward Kandalaksha: EMU ahead of player heading south (toward Murmansk) → oncoming
      dir = -1;
      s = Math.min(hi, Math.max(lo, playerS + 3200));
      if (s - playerS < 500) { dir = 1; s = Math.min(hi, playerS + 3600); }
    } else {
      // player heading south toward Murmansk: EMU ahead heading north → oncoming
      dir = 1;
      s = Math.max(lo, Math.min(hi, playerS - 3200));
      if (playerS - s < 500) { dir = -1; s = Math.max(lo, playerS - 3600); }
    }
    const stops = this.emuStations.filter(st => (st.s - s) * dir > 150).sort((a, b) => (a.s - s) * dir - (b.s - s) * dir);
    const ai = this._createAI({ kind: 'emu', s, dir, cruise: 19 + this.rnd() * 3, cars, stops, emu: true, livery: 'emu' });
    if (!ai) return;
    ai.routeMin = this.emuMinS; ai.routeMax = this.emuMaxS;
    ai.name = 'ЭД9М';
    ai.dwellBase = 9;
    // first stop at the far terminus must be included
    const term = this.emuStations[this.emuStations.length - 1];
    const termStart = this.emuStations[0];
    const endSt = dir > 0 ? term : termStart;
    if ((endSt.s - s) * dir > 0 && !ai.stops.includes(endSt)) ai.stops.push(endSt);
    this.emu = ai;
    return ai;
  }

  _emuReverse(ai) {
    const line = this.line;
    const t = ai.train;
    // move front coordinate to the other end of the train
    const oldDir = ai.dir;
    const rearS = t.s - oldDir * t.totalLength;
    t.s = clamp(rearS, ai.routeMin, ai.routeMax);
    t.dir = -oldDir;
    t.dir = -oldDir;
    ai.dir = -oldDir;
    ai.state = 'moving';
    ai.dwell = 0;
    // new stops
    let pot = this.emuStations.filter(st => (st.s - t.s) * ai.dir > 200);
    pot.sort((a, b) => (a.s - t.s) * ai.dir - (b.s - t.s) * ai.dir);
    // ensure the far terminus is the last stop
    const endSt = ai.dir > 0 ? this.emuStations[this.emuStations.length - 1] : this.emuStations[0];
    pot = pot.filter(st => st.def.id !== endSt.def.id);
    pot.push(endSt);
    ai.stops = pot;
    ai.stopIdx = 0;
    ai.dwellBase = 9;
  }

  update(dt, playerS, playerDir, playerTrain, simTime) {
    const line = this.line;
    // ----- manage ED9M -------------------------------------------------
    if (this.emuEnabled) {
      const emuZone = playerS > this.emuMinS - 3000 && playerS < this.emuMaxS + 4500;
      const playerOnEMU = playerTrain && playerTrain.locoKind === 'ed9m' && playerS < this.emuMaxS + 2000;
      if (this.emu === null && emuZone && !playerOnEMU) {
        if (simTime > 4) this._createEMU(playerS, playerDir);
      }
      if (this.emu) {
        const emu = this.emu;
        const d = Math.abs(emu.train.s - playerS);
        if (!emuZone || d > 35000 || (playerOnEMU && d < 800)) {
          this._removeAI(emu);
          this.emu = null;
        }
      }
    }

    // ----- spawn traffic ----------------------------------------------
    this.oncomingTimer -= dt;
    this.sameDirTimer -= dt;
    const sameDirCount = this.ais.filter(a => a.dir === playerDir && !a.emu).length;
    const totalCount = this.ais.filter(a => !a.emu).length;
    if (this.oncomingTimer <= 0 && totalCount < this.maxAI) {
      const ai = this._spawnOncoming(playerS, playerDir);
      this.oncomingTimer = ai ? 16 + this.rnd() * 22 : 5;
    }
    if (this.sameDirTimer <= 0 && sameDirCount < 1 && totalCount < this.maxAI) {
      const ai = this._spawnSameDir(playerS, playerDir);
      this.sameDirTimer = ai ? 35 + this.rnd() * 40 : 10;
    }

    // ----- update AI trains -------------------------------------------
    for (let i = this.ais.length - 1; i >= 0; i--) {
      const ai = this.ais[i];
      const t = ai.train;
      ai.age += dt;
      const dirS = (t.s - playerS) * playerDir; // >0 means ahead of player in player's travel direction

      // despawn rules
      let remove = false;
      if (!ai.emu) {
        if (dirS < -2600 || dirS > 6500 || ai.age > 420) remove = true;
        if (ai.dir === -playerDir && dirS < -2200) remove = true;
      }
      if (remove) { this._removeAI(ai); continue; }

      // movement
      if (ai.state === 'dwelling') {
        ai.dwell -= dt;
        ai.speed = 0;
        if (ai.dwell <= 0.1) {
          // close doors & depart
          t.setDoors(false);
          ai.state = 'moving';
          if (ai.stopIdx < ai.stops.length && Math.abs(ai.stops[ai.stopIdx].s - t.s) < 12) ai.stopIdx++;
          // if at terminus for EMU -> reverse
          if (ai.emu && (Math.abs(t.s - ai.routeMin) < 20 || Math.abs(t.s - ai.routeMax) < 20) && ai.dwell <= 0.09) {
            this._emuReverse(ai);
          }
        }
      } else {
        const nextStop = ai.stopIdx < ai.stops.length ? ai.stops[ai.stopIdx] : null;
        let distToStop = Infinity;
        if (nextStop) distToStop = (nextStop.s - t.s) * ai.dir;
        if (nextStop && distToStop < -80) {
          // passed the stop (missed) -> skip
          ai.stopIdx++;
        }
        const limit = line.speedLimitAt(t.s) / 3.6;
        let cruise = Math.min(ai.cruise, limit * 0.92);
        if (ai.kind === 'freight') cruise = Math.min(cruise, limit * 0.8);
        // curvature safety
        let target = cruise;
        const decel = ai.kind === 'freight' ? 0.32 : 0.5;
        if (nextStop && distToStop < 900 && distToStop > 0) {
          const vStop = Math.sqrt(2 * decel * Math.max(0, distToStop - 1.5));
          target = Math.min(target, vStop);
        }
        if (!Number.isFinite(distToStop)) target = cruise;
        // don't rear-end player/other AI on the same track ahead
        let gapStop = Infinity;
        if (ai.dir === playerDir && dirS > 0) gapStop = Math.min(gapStop, 900);
        for (const other of this.ais) {
          if (other === ai || other.dir !== ai.dir) continue;
          const gap = (other.train.s - t.s) * ai.dir;
          if (gap > 0 && gap < 1200) gapStop = Math.min(gapStop, gap);
        }
        if (gapStop < Infinity) {
          const vGap = Math.sqrt(2 * 0.5 * Math.max(0, gapStop - 320));
          if (vGap < target) target = Math.max(0, vGap);
        }
        if (t.s <= line.totalLength - 10 && t.s >= 10) {
          const acc = ai.kind === 'freight' ? 0.26 : 0.42;
          if (t.speed < target) ai.speed = Math.min(target, ai.speed + acc * dt);
          else ai.speed = Math.max(target, ai.speed - decel * 1.35 * dt);
        } else ai.speed = 0;
        t.s += ai.dir * ai.speed * dt;
        t.s = clamp(t.s, 0, line.totalLength);
        t.speed = ai.speed;

        if (nextStop && distToStop <= 2.2 && ai.speed < 0.45) {
          ai.state = 'dwelling';
          ai.speed = 0; t.speed = 0; t.s = nextStop.s;
          const big = nextStop.def.tier <= 2;
          ai.dwell = ai.emu ? (nextStop.def.id === 'kandalaksha' || nextStop.def.id === 'murmansk' ? 28 : (ai.dwellBase || 9) + this.rnd() * 5) : (big ? 22 : 12) + this.rnd() * 12;
          if (ai.dwell < 1) ai.dwell = 1;
          t.setDoors(true);
        }
        // horn on approach
        if (!ai.hornDone && ai.dir === -playerDir && dirS < 700 && dirS > 250 && ai.kind !== 'freight') {
          ai.hornDone = true;
          this.onHorn && this.onHorn(ai);
        }
      }

      // visual update (updateVisual called by game for all trains)
      // lights always on for AI
    }

    // make sure train.dir follows ai.dir (EMU reverse updates)
    for (const ai of this.ais) if (ai.train.dir !== ai.dir) ai.train.dir = ai.dir;
  }

  _removeAI(ai) {
    const idx = this.ais.indexOf(ai);
    if (idx >= 0) this.ais.splice(idx, 1);
    ai.train.dispose(this.scene);
    if (this.emu === ai) this.emu = null;
  }

  // Signal aspect for the player's track ahead of s (in player's travel direction)
  getAspect(s, playerDir) {
    let aspect = 'green';
    const BLOCK = 2200;
    for (const ai of this.ais) {
      if (ai.dir !== playerDir) continue;
      const d = (ai.train.s - s) * playerDir;
      const len = ai.train.totalLength;
      if (d + len > 30 && d < BLOCK) aspect = 'red';
    }
    if (aspect === 'green') {
      // look at the next signal ahead: if the block beyond it is occupied, yellow
      const nextSig = s + playerDir * ((2200 - (s % 2200)) || 2200);
      for (const ai of this.ais) {
        if (ai.dir !== playerDir) continue;
        const d = (ai.train.s - nextSig) * playerDir;
        if (d + ai.train.totalLength > 0 && d < BLOCK) { aspect = 'yellow'; break; }
      }
    }
    return aspect;
  }

  nearestTrainInfo(playerS, playerDir) {
    let best = null, bestD = Infinity;
    for (const ai of this.ais) {
      const rel = ai.train.s - playerS;
      const d = Math.abs(rel);
      if (d < bestD) { bestD = d; best = { ai, rel, relSpeed: ai.speed * ai.dir - 0 }; }
    }
    return best ? { dist: bestD, ai: best.ai, rel: best.rel } : null;
  }
}
