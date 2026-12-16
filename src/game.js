import * as THREE from 'three';
import { createWorld, ROAD_XS, ROAD_ZS, GROUND_Y, LAND, AIRPORT } from './world.js';
import {
  createHuman, animateHuman, createVehicleMesh, createPlaneMesh, createHeliMesh,
  createJetMesh, createAttackHeliMesh, createBoatMesh, createTrainLocoMesh, createTrainWagonMesh, VEHICLE_SPECS
} from './entities.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const dist2d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

const CAR_COLORS = [0x8d98a2, 0x2c3e50, 0x7a1f24, 0xdcdfe1, 0x1f2a24, 0x365c7a, 0xb9b3a6, 0x4c4f55, 0x6b8f71, 0xc48a2a];
const JACKETS = [[0x2a4f6e, 'синяя куртка'], [0x6e2a2a, 'красная куртка'], [0x2f5b3a, 'зелёная куртка'], [0x4b4b55, 'серая куртка'], [0x1c1c22, 'чёрная куртка'], [0x8a6a34, 'коричневая куртка']];
const PANTS = [0x1d2a3a, 0x24201c, 0x353a40, 0x2c3542, 0x1a1e24];
const SKINS = [0xb98262, 0x8d5d42, 0xd6a27e, 0x6f4631, 0xc79272];

const WANTED_LABELS = ['РОЗЫСК НЕ ВЕДЁТСЯ', 'РОЗЫСК 1 · ПАТРУЛЬ LCPD', 'РОЗЫСК 2 · ПОДКРЕПЛЕНИЕ LCPD', 'РОЗЫСК 3 · SWAT / ESU', 'РОЗЫСК 4 · ФБР В КОМАНДИРОВКЕ', 'РОЗЫСК 5 · НАЦГВАРДИЯ', 'РОЗЫСК 6 · АРМИЯ · ТАНКИ'];

export class Game {
  constructor(scene, hooks = {}) {
    this.scene = scene;
    this.hooks = hooks;
    this.world = createWorld(scene);
    this.time = 0;
    this.paused = false;
    this.vehicles = [];
    this.peds = [];
    this.policeUnits = [];
    this.allies = [];
    this.barricades = [];
    this.dynamicColliders = [];
    this.pendingReports = [];
    this.tracers = [];
    this.fx = [];
    this.camYaw = 0; this.camPitch = 0.18; this.camDist = 6.2;
    this.player = {
      mesh: null, pos: new THREE.Vector3(20, GROUND_Y, 38), heading: Math.PI, speed: 0,
      health: 100, maxHealth: 100, cash: 245, wanted: 0, wantedDecay: 0,
      vehicle: null, jacketName: '', jacketColor: 0x2a4f6e, plate: 'LS-4821',
      dead: false, deadTimer: 0, shootCd: 0, arrestedCd: 0, pulse: 0,
      flash: 0, lastCrime: 'нарушение общественного порядка', call911: null,
      lastKnown: null, lastSeenAt: -99, searchRadius: 0, policeKnown: false,
      knownOutfit: '', knownVehicle: '', reportPending: 0,
      arrestT: 0, arrestBy: null
    };
    this.barricadeCd = 10;
    this.allyCrimeT = 0;
    this.officers = [];
    this.allyCap = 12;
    this.allyShop = [
      { id: 'infantry', name: 'Пехота', price: 0, desc: 'Отделение стрелков с автоматами' },
      { id: 'tiger', name: 'ГАЗ «Тигр»', price: 0, desc: 'Бронированный внедорожник' },
      { id: 'btr', name: 'БТР-82А', price: 0, desc: 'Колёсный бронетранспортёр с 30-мм пушкой' },
      { id: 'bmd', name: 'БМД-2', price: 0, desc: 'Боевая машина десанта' },
      { id: 't90', name: 'Т-90М «Прорыв»', price: 0, desc: 'Основной боевой танк' },
      { id: 'ka52', name: 'Ка-52 «Аллигатор»', price: 0, desc: 'Ударный вертолёт' },
      { id: 'su24', name: 'Су-24М', price: 0, desc: 'Фронтовой бомбардировщик' }
    ];
    this.started = false;
    this.cheatCursor = 0;
    this._tmp = new THREE.Vector3();
    this._setupPlayer();
    this._spawnPeds();
    this._spawnTraffic(24);
    this._spawnLandmarks();
    this._spawnTrain();
    this._spawnAmbient();
    this.syncCamera(1, true);
  }

  // ------------------------------------------------------------------ player
  _setupPlayer() {
    const p = this.player;
    const [jc, jn] = pick(JACKETS);
    p.jacketColor = jc; p.jacketName = jn;
    p.mesh = createHuman({ jacket: jc, pants: pick(PANTS), skin: pick(SKINS), hair: pick([0x241912, 0x17110d, 0x3b2a1c, 0x6b5a44]), shoes: pick([0x2a2320, 0x1b1b1e, 0x5a4a3a]) });
    p.mesh.position.copy(p.pos); p.mesh.rotation.y = p.heading;
    this.scene.add(p.mesh);
    this.scene.add(this.world.sun);
    this.world.sun.userData.focus = new THREE.Vector3(p.pos.x, GROUND_Y, p.pos.z);
  }

  playerOutfit() {
    return `${this.player.jacketName}, тёмные брюки`;
  }
  playerVehicleDesc() {
    const v = this.player.vehicle;
    if (!v) return 'передвигается пешком';
    const nm = v.spec?.name || v.kind;
    return `управляет: ${nm}, номер ${this.player.plate}`;
  }

  setWanted(n, quiet = false) {
    const p = this.player;
    n = clamp(Math.round(n), 0, 6);
    if (n === p.wanted) return;
    const prev = p.wanted;
    p.wanted = n;
    p.wantedDecay = 0;
    if (n > 0 && !p.lastKnown) {
      // testing / scripted escalation: start the search around the suspect
      p.lastKnown = { x: p.pos.x, z: p.pos.z };
      p.lastSeenAt = this.time;
      p.searchRadius = 26 + n * 14;
      p.policeKnown = true;
      p.knownOutfit = this.playerOutfit();
      p.knownVehicle = this.playerVehicleDesc();
    }
    if (n > prev) {
      const label = WANTED_LABELS[n];
      this.feed(`<b>${label}</b>`, true);
      this.toast(`Уровень розыска: ${'★'.repeat(n)}`);
      if (n >= 3) this.feed('Диспетчер: на площадь стягиваются спецподразделения.', true);
      if (n >= 6) this.feed('Диспетчер: в город введены армейские подразделения и бронетехника.', true);
    } else if (n === 0) {
      this.feed('Патруль: подозреваемый потерян. Розыск прекращён.');
      this.toast('Вы ушли от погони');
      p.lastKnown = null; p.searchRadius = 0; p.policeKnown = false;
      this.pendingReports.length = 0;
      this._clearBarricades();
    }
    if (!quiet) this.syncPolice();
  }
  setWantedRaw(n) { this.player.wanted = clamp(Math.round(n), 0, 6); }

  // A crime is not reported instantly: frightened witnesses run and hide first,
  // then call 911 with a description of the suspect's car and clothes.
  crime(severity = 1, desc = null, immediate = false, at = null) {
    const p = this.player;
    if (p.dead) return;
    if (desc) p.lastCrime = desc;
    this.player.pulse = 1;
    const report = {
      severity, desc: desc || p.lastCrime, due: this.time + rand(3.2, 6.8),
      x: at?.x ?? p.pos.x, z: at?.z ?? p.pos.z,
      outfit: this.playerOutfit(), vehicle: this.playerVehicleDesc(), immediate
    };
    if (immediate) { this._fileReport(report); return; }
    // keep the most severe pending report, refresh its location
    const existing = this.pendingReports.find(r => !r.immediate);
    if (existing) {
      existing.severity = Math.max(existing.severity, severity);
      existing.desc = report.desc;
      existing.x = report.x; existing.z = report.z;
      existing.vehicle = report.vehicle; existing.outfit = report.outfit;
      existing.due = Math.min(existing.due, report.due);
    } else {
      this.pendingReports.push(report);
      p.reportPending = Math.max(p.reportPending || 0, 1);
      this.toast('Свидетели прячутся и звонят в 911…');
      this.feed('<b>Очевидцы:</b> кто-то убегает с места происшествия и набирает 911.', true);
    }
  }

  _fileReport(report) {
    const p = this.player;
    if (p.dead) return;
    const target = p.wanted === 0 ? Math.max(1, report.severity) : Math.min(6, p.wanted + report.severity);
    p.lastCrime = report.desc || p.lastCrime;
    p.lastKnown = { x: report.x, z: report.z };
    p.lastSeenAt = this.time;
    p.searchRadius = 28 + Math.max(1, target) * 14;
    p.policeKnown = true;
    p.knownOutfit = report.outfit;
    p.knownVehicle = report.vehicle;
    p.reportPending = 0;
    this.setWanted(target, true);
    this.syncPolice();
    this.feed(`<b>Диспетчер 911:</b> звонок принят. Ориентировка: ${report.vehicle}; ${report.outfit}. Район поиска отмечен на карте.`, true);
    this.toast(`Полиция начала поиск · ${'★'.repeat(p.wanted)}`);
  }

  _updateReports(dt) {
    if (!this.pendingReports.length) return;
    for (let i = this.pendingReports.length - 1; i >= 0; i--) {
      const r = this.pendingReports[i];
      if (this.time >= r.due) { this.pendingReports.splice(i, 1); this._fileReport(r); }
    }
  }

  // ------------------------------------------------------------------ peds
  _spawnPeds() {
    const anchors = [
      [24, 0, 'z'], [24, 60, 'z'], [-24, 60, 'z'], [36, 0, 'z'], [36, 60, 'z'], [96, 0, 'x'], [96, 30, 'x'],
      [24, 66, 'x'], [-24, 6, 'x'], [30, -54, 'z'], [20, -60, 'z'], [36, 18, 'x'], [60, 66, 'x'],
      [84, -66, 'x'], [-30, 114, 'x'], [-60, 126, 'x'], [150, -60, 'z'], [120, -66, 'x'], [-150, 54, 'z'],
      [0, 114, 'x'], [0, -114, 'x'], [90, 126, 'x'], [-90, 66, 'x'], [60, -114, 'x'], [-60, -54, 'x']
    ];
    for (let i = 0; i < 46; i++) {
      const a = anchors[i % anchors.length];
      const h = createHuman({ jacket: pick(JACKETS)[0], pants: pick(PANTS), skin: pick(SKINS), hair: pick([0x241912, 0x17110d, 0x3b2a1c, 0x8a7a5c]), shoes: pick([0x24201d, 0x18181b, 0x4b3d30]), scale: rand(0.93, 1.04), shadow: false });
      const ped = {
        mesh: h,
        pos: new THREE.Vector3(a[0] + rand(-14, 14), GROUND_Y, a[1] + rand(-14, 14)),
        dir: new THREE.Vector3(), speed: rand(1.15, 1.75), state: 'walk', timer: 0,
        wanderT: rand(1, 5), heading: rand(0, Math.PI * 2), axis: Math.random() < 0.5 ? 'x' : 'z',
        panic: 0, homeX: a[0], homeZ: a[1]
      };
      // peds must start on land and clear of buildings
      if (!this.world.isLandRaw(ped.pos.x, ped.pos.z) || this._insideBuilding(ped.pos.x, ped.pos.z, 1.2)) {
        ped.pos.set(a[0], GROUND_Y, a[1]);
      }
      ped.dir.set(Math.sin(ped.heading), 0, Math.cos(ped.heading));
      h.position.copy(ped.pos); h.rotation.y = ped.heading; this.scene.add(h);
      this.peds.push(ped);
    }
  }

  _insideBuilding(x, z, pad = 0) {
    for (const c of this.world.colliders) {
      if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) return true;
    }
    return false;
  }

  _updatePeds(dt) {
    const pl = this.player;
    for (const ped of this.peds) {
      if (ped.state === 'down') {
        ped.timer -= dt;
        if (ped.timer <= 0) {
          ped.state = 'walk'; ped.timer = 0; ped.panic = 4; ped.dead = false;
          ped.panicX = null; ped.panicZ = null;
          ped.mesh.rotation.x = 0; ped.mesh.rotation.z = 0;
          ped.mesh.position.y = GROUND_Y;
          ped.mesh.position.x = ped.pos.x; ped.mesh.position.z = ped.pos.z;
        } else {
          // lying on the pavement until they get up (or stay down after a shooting)
          const settle = clamp((ped.downAt || 0) > 0 ? (ped.downAt - ped.timer) / 0.25 : 1, 0, 1);
          ped.mesh.rotation.x = -settle * Math.PI * 0.49;
          ped.mesh.rotation.z = 0;
          ped.mesh.position.set(ped.pos.x, GROUND_Y + 0.24 * settle, ped.pos.z);
        }
        continue;
      }
      // look for threats: vehicles close by
      if (ped.panic > 0) ped.panic -= dt;
      let knocked = false;
      for (const v of this.vehicles) {
        if (v.kind !== 'car' || v.pos.y < 0.5) continue;
        const dxc = ped.pos.x - v.pos.x, dzc = ped.pos.z - v.pos.z;
        if (Math.abs(dxc) > 16 || Math.abs(dzc) > 16) continue;
        const sp = Math.abs(v.speed);
        const d = Math.hypot(dxc, dzc);
        // only the player's own car can knock pedestrians down
        if (v === pl.vehicle && v.driver !== 'none' && sp > 5.5 && d < 4.4 + sp * 0.25) {
          const impact = sp;
          ped.state = 'down'; ped.timer = 7; ped.downAt = 7; ped.dead = false;
          ped.knock = { x: v.pos.x - ped.pos.x, z: v.pos.z - ped.pos.z, sp: impact };
          this.damagePlayer(6, 'Наезд на пешехода');
          this.crime(1, 'наезд на пешехода');
          this.feed(`<b>Очевидец:</b> машина ${pl.plate} сбила человека на тротуаре!`, true);
          this.toast('Наезд на пешехода! Свидетели вызывают полицию');
          knocked = true;
          break;
        }
        const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
        const ahead = dxc * fx + dzc * fz;
        const side = dxc * fz - dzc * fx;
        // NPC vehicles never run NPC pedestrians over: keep peds out of their footprint
        if (v !== pl.vehicle && Math.abs(ahead) < v.halfL + 0.65 && Math.abs(side) < v.halfW + 0.5) {
          const dir = side >= 0 ? 1 : -1;
          const clear = (v.halfW + 0.60) - Math.abs(side);
          ped.pos.x += fz * dir * clear; ped.pos.z += -fx * dir * clear;
          ped.dir.set(fz * dir, 0, -fx * dir);
          ped.panic = Math.max(ped.panic, 1.5);
          ped.panicX = v.pos.x; ped.panicZ = v.pos.z;
        }
        if (sp > 2.0 && ahead > -2.0 && ahead < 6.5 + sp * 1.25 && Math.abs(side) < v.halfW + 2.2) {
          // approaching car: alert the pedestrian so they hurry out of the lane
          ped.panic = Math.max(ped.panic, 2.2);
          ped.panicX = v.pos.x; ped.panicZ = v.pos.z;
        } else if (sp > 8 && d < 16 && Math.random() < dt * 2) {
          ped.panic = 3; ped.panicX = v.pos.x; ped.panicZ = v.pos.z;
        }
      }
      if (knocked) continue;
      if (pl.vehicle === null && !pl.dead && pl.pos.distanceTo(ped.pos) < 14) {
        ped.panic = Math.max(ped.panic, pl.wanted > 0 ? 2.4 : 0.4);
        ped.panicX = pl.pos.x; ped.panicZ = pl.pos.z;
      }
      if (ped.panic > 0) {
        const sx = ped.panicX ?? pl.pos.x, sz = ped.panicZ ?? pl.pos.z;
        const dx = ped.pos.x - sx, dz = ped.pos.z - sz, dl = Math.hypot(dx, dz) || 1;
        ped.dir.set(dx / dl, 0, dz / dl); ped.speed = 3.6;
      } else {
        ped.wanderT -= dt;
        if (ped.wanderT <= 0) {
          ped.wanderT = rand(2.5, 6.5);
          ped.axis = Math.random() < 0.5 ? 'x' : 'z';
          const s = Math.random() < 0.5 ? 1 : -1;
          if (ped.axis === 'x') { ped.dir.set(s, 0, 0); } else { ped.dir.set(0, 0, s); }
        }
        ped.speed = Math.min(ped.speed, 1.9);
      }
      // steering around buildings / water
      const nx = ped.pos.x + ped.dir.x * ped.speed * dt, nz = ped.pos.z + ped.dir.z * ped.speed * dt;
      const blocked = !this.world.isLand(nx, nz) || this._insideBuilding(nx, nz, 0.6);
      if (blocked) {
        ped.dir.x = -ped.dir.x; ped.dir.z = -ped.dir.z; ped.wanderT = rand(1, 3);
        if (ped.panic > 0) { ped.panic = 0.1; ped.dir.set(-ped.dir.z, 0, ped.dir.x); }
      } else {
        // stay near home anchor
        if (Math.hypot(nx - ped.homeX, nz - ped.homeZ) > 42 && ped.panic <= 0) {
          const dx = ped.homeX - ped.pos.x, dz = ped.homeZ - ped.pos.z, dl = Math.hypot(dx, dz) || 1;
          ped.dir.set(dx / dl, 0, dz / dl);
        }
        ped.pos.x = nx; ped.pos.z = nz;
      }
      const targetH = Math.atan2(ped.dir.x, ped.dir.z);
      ped.heading += wrap(targetH - ped.mesh.rotation.y) * Math.min(1, dt * 10);
      ped.mesh.rotation.y = ped.heading;
      ped.mesh.position.copy(ped.pos);
      animateHuman(ped.mesh, dt, true, ped.panic > 0, 1, { speed: ped.speed });
    }
  }

  // ------------------------------------------------------------------ vehicles
  addVehicle(type, x, z, heading = 0, opts = {}) {
    const mesh = opts.mesh || createVehicleMesh(type, { color: opts.color });
    mesh.rotation.order = 'YXZ';
    const spec = mesh.userData.spec;
    const v = {
      kind: 'car', type, mesh, spec,
      pos: new THREE.Vector3(x, opts.y ?? 1.085, z), heading, speed: 0, steer: 0,
      roll: 0, rollV: 0, pitch: 0, driver: opts.driver || 'none',
      ai: opts.ai || null, health: spec.armored ? 300 : 100, maxHealth: spec.armored ? 300 : 100,
      mass: spec.mass || 1, radius: Math.max(spec.w, spec.l) * 0.42, halfL: spec.l * 0.5, halfW: spec.w * 0.5,
      vx: 0, vz: 0, yawV: 0,
      sirenT: Math.random() * 5, wrecked: false, honkT: 0, lastHitByPlayer: 0,
      color: opts.color ?? spec.color, wheelSpin: 0, lastDmgT: -99, lastPairHit: -99, wreckT: 0
    };
    mesh.position.copy(v.pos); mesh.rotation.y = heading + Math.PI;
    this.scene.add(mesh); this.vehicles.push(v);
    return v;
  }

  groundY(x, z) {
    if (this.world.isLand(x, z)) return 1.085;
    return this.world.waveHeight(x, z, this.time) + 0.25;
  }

  _spawnTraffic(count) {
    for (let i = 0; i < count; i++) this._spawnTrafficCar();
    // heavier mix: buses and taxis
    this._spawnTrafficCar('bus');
    this._spawnTrafficCar('taxi'); this._spawnTrafficCar('taxi');
  }

  _spawnTrafficCar(forceType) {
    const r = Math.random();
    // mixed city fleet: saloons, taxis, hatchbacks, vans, SUVs, pickups, estates, coupes and jeeps
    const type = forceType || (r < 0.18 ? 'sedan' : r < 0.29 ? 'taxi' : r < 0.38 ? 'compact' : r < 0.46 ? 'van'
      : r < 0.55 ? 'suv' : r < 0.63 ? 'pickup' : r < 0.72 ? 'wagon' : r < 0.81 ? 'sports'
      : r < 0.89 ? 'muscle' : r < 0.95 ? 'jeep' : 'sedan');
    const spec = VEHICLE_SPECS[type];
    if (!spec) return null;
    let ix, iz, dx = 0, dz = 0, guard = 0, tx, tz;
    do {
      if (Math.random() < 0.5) {
        iz = Math.floor(rand(0, ROAD_ZS.length)); ix = Math.floor(rand(0, ROAD_XS.length - 1));
        dx = Math.random() < 0.5 ? 1 : -1; dz = 0; tx = ix + dx; tz = iz;
      } else {
        ix = Math.floor(rand(0, ROAD_XS.length)); iz = Math.floor(rand(0, ROAD_ZS.length - 1));
        dz = Math.random() < 0.5 ? 1 : -1; dx = 0; tz = iz + dz; tx = ix;
      }
      guard++;
    } while ((tx < 0 || tx >= ROAD_XS.length || tz < 0 || tz >= ROAD_ZS.length) && guard < 30);
    if (tx < 0 || tx >= ROAD_XS.length || tz < 0 || tz >= ROAD_ZS.length) return null;
    const x0 = ROAD_XS[ix], z0 = ROAD_ZS[iz], x1 = ROAD_XS[tx], z1 = ROAD_ZS[tz];
    const t = rand(0.15, 0.8);
    const offX = dx > 0 ? -3.5 : dx < 0 ? 3.5 : 0;
    const offZ = dz > 0 ? 3.5 : dz < 0 ? -3.5 : 0;
    const x = x0 + (x1 - x0) * t + offX, z = z0 + (z1 - z0) * t + offZ;
    if (this._insideBuilding(x, z, 2)) return null;
    const heading = Math.atan2(dx, dz);
    const ai = { kind: 'traffic', ix, iz, tx, tz, dx, dz, axis: dx !== 0 ? 'x' : 'z', wait: 0 };
    const color = type === 'taxi' ? 0xf0b51d : type === 'bus' ? 0xe8ecee : pick(CAR_COLORS);
    const v = this.addVehicle(type, x, z, heading, { driver: 'ai', ai, color });
    v.speed = rand(4, 10);
    return v;
  }

  _trafficPickNext(ai, atX, atZ) {
    const options = [];
    for (const [ddx, ddz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (ddx === -ai.dx && ddz === -ai.dz) continue;
      const nix = atX + ddx, niz = atZ + ddz;
      if (nix < 0 || nix >= ROAD_XS.length || niz < 0 || niz >= ROAD_ZS.length) continue;
      options.push([ddx, ddz, (ddx === ai.dx && ddz === ai.dz) ? 2.2 : 1]);
    }
    if (!options.length) options.push([-ai.dx, -ai.dz, 1]);
    let total = options.reduce((s, o) => s + o[2], 0), r = Math.random() * total, chosen = options[0];
    for (const o of options) { r -= o[2]; if (r <= 0) { chosen = o; break; } }
    return { dx: chosen[0], dz: chosen[1] };
  }

  // Traffic AI: the route is chosen ahead of time, the car blends into the next
  // lane before the intersection, and both steering and throttle are filtered
  // over time so bots accelerate, brake and turn smoothly instead of snapping.
  _trafficUpdate(v, dt, t) {
    const ai = v.ai, spec = v.spec;
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    const nodeX = ROAD_XS[ai.tx], nodeZ = ROAD_ZS[ai.tz];
    const toNode = Math.hypot(nodeX - v.pos.x, nodeZ - v.pos.z);
    // pick the turn early so the car starts easing into it before the junction
    if (!ai.pending && toNode < 14) ai.pending = this._trafficPickNext(ai, ai.tx, ai.tz);
    const laneX = nodeX + (ai.dx > 0 ? -3.5 : ai.dx < 0 ? 3.5 : 0);
    const laneZ = nodeZ + (ai.dz > 0 ? 3.5 : ai.dz < 0 ? -3.5 : 0);
    // commit the chosen turn once the car reaches the junction
    if (toNode < 4.2) {
      ai.ix = ai.tx; ai.iz = ai.tz;
      const p = ai.pending || this._trafficPickNext(ai, ai.tx, ai.tz);
      ai.pending = null;
      ai.dx = p.dx; ai.dz = p.dz; ai.tx = ai.ix + ai.dx; ai.tz = ai.iz + ai.dz;
      ai.axis = ai.dx !== 0 ? 'x' : 'z';
      ai.turnBlend = 0;
    }
    // aim point: lane target, blended toward the outgoing lane through the turn
    let aimX = laneX, aimZ = laneZ;
    if (ai.pending && toNode < 11) {
      const p = ai.pending;
      const turn = p.dx !== ai.dx || p.dz !== ai.dz;
      const outX = nodeX + (p.dx > 0 ? -3.5 : p.dx < 0 ? 3.5 : 0) + p.dx * (turn ? 6.5 : 3.5);
      const outZ = nodeZ + (p.dz > 0 ? 3.5 : p.dz < 0 ? -3.5 : 0) + p.dz * (turn ? 6.5 : 3.5);
      const w = clamp((11 - toNode) / 7, 0, 1);
      const sw = w * w * (3 - 2 * w);
      aimX = laneX + (outX - laneX) * sw; aimZ = laneZ + (outZ - laneZ) * sw;
    }
    const desiredH = Math.atan2(aimX - v.pos.x, aimZ - v.pos.z);
    const err = wrap(desiredH - v.heading);
    let targetSpeed = spec.shape === 'bus' ? 10 : 13.5;
    // ease off approaching any junction, and brake more for a real turn
    if (toNode < 28) targetSpeed = Math.min(targetSpeed, 7.4 + toNode * 0.22);
    if (ai.pending && (ai.pending.dx !== ai.dx || ai.pending.dz !== ai.dz) && toNode < 18) {
      targetSpeed = Math.min(targetSpeed, 6.6 + toNode * 0.1);
    }
    // traffic lights: only central grid intersections
    const light = this.world.getTrafficState(t)[ai.axis];
    if (light !== 'green' && toNode > 4 && toNode < 26) {
      const align = (nodeX - v.pos.x) * ai.dx + (nodeZ - v.pos.z) * ai.dz;
      if (align > 0 && (light === 'red' || toNode > 10)) targetSpeed = 0;
    }
    // car ahead scan: follow smoothly instead of stamping on the brakes
    for (const o of this.vehicles) {
      if (o === v || o.kind !== 'car' || o.pos.y < 0.5) continue;
      const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z;
      if (Math.abs(dx) > 26 || Math.abs(dz) > 26) continue;
      const ahead = dx * f.x + dz * f.z;
      const side = dx * Math.cos(v.heading) - dz * Math.sin(v.heading);
      const gap = 7 + Math.abs(v.speed) * 1.05;
      if (ahead > 1 && ahead < gap && Math.abs(side) < 2.5) {
        const follow = Math.max(0, o.speed * 0.85 + (ahead - 5) * 0.8);
        targetSpeed = Math.min(targetSpeed, follow);
      }
    }
    // pedestrians ahead: brake early so NPC cars never plough into NPCs
    let brakeForPed = false;
    for (const ped of this.peds) {
      if (ped.state === 'down') continue;
      const dx = ped.pos.x - v.pos.x, dz = ped.pos.z - v.pos.z;
      if (Math.abs(dx) > 24 || Math.abs(dz) > 24) continue;
      const ahead = dx * f.x + dz * f.z;
      const side = dx * Math.cos(v.heading) - dz * Math.sin(v.heading);
      if (ahead > -1 && ahead < 7 + Math.abs(v.speed) * 1.8 && Math.abs(side) < 2.6) {
        brakeForPed = true;
        targetSpeed = Math.min(targetSpeed, Math.max(0, (ahead - 3.4) * 1.2));
      }
    }
    // smooth steering with damping so the car tracks the lane without wobble
    const steerCmd = clamp(err * 2.1 - (ai.yawRate || 0) * 0.32, -1, 1);
    const prevSteer = ai.steerS ?? 0;
    ai.steerS = prevSteer + (steerCmd - prevSteer) * Math.min(1, dt * 3.4);
    const turnGain = (spec.shape === 'bus' || spec.shape === 'van') ? 1.05 : 1.55;
    const speedTurn = clamp(Math.abs(v.speed) / 6.5, 0, 1);
    const yawDelta = ai.steerS * turnGain * speedTurn * dt;
    v.heading += yawDelta;
    ai.yawRate = dt > 0 ? yawDelta / dt : 0;
    // filtered throttle / brake
    const rate = brakeForPed ? 22 : (targetSpeed < v.speed ? 9.5 : 4.8);
    ai.speedTarget = ai.speedTarget ?? v.speed;
    ai.speedTarget += clamp(targetSpeed - ai.speedTarget, -rate * dt, rate * dt);
    const accCmd = clamp((ai.speedTarget - v.speed) * 2.2, -10, 5.4);
    const prevAcc = ai.acc ?? 0;
    ai.acc = prevAcc + (accCmd - prevAcc) * Math.min(1, dt * 3);
    v.speed += ai.acc * dt;
    if (v.speed < 0) v.speed = 0;
    if (targetSpeed === 0 && v.speed < 0.08) { v.speed = 0; ai.acc = 0; }
    v.steer = ai.steerS * (spec.shape === 'bus' || spec.shape === 'van' ? 0.8 : 1);
  }

  // ------------------------------------------------------------------ landmarks
  _spawnLandmarks() {
    // interactive taxi right beside the park spawn
    this.addVehicle('taxi', 24.2, 35.5, 0, { driver: 'none' });
    // car lot & street parking
    const lot = [[48, -84, 0, 'sports', 0xb3212a], [55, -84, 0, 'sedan', 0xdcdfe1], [66, -84, 0, 'van', 0x365c7a], [73, -84, 0, 'sedan', 0x2c3e50]];
    for (const [x, z, h, t, c] of lot) this.addVehicle(t, x, z, h, { driver: 'none', color: c });
    this.addVehicle('sports', 30.5, 28, 0, { driver: 'none', color: 0x1f2a24 });
    this.addVehicle('sedan', -24.5, 96, 0, { driver: 'none', color: 0x6b8f71 });
    this.addVehicle('van', 84.5, 60.5, Math.PI / 2, { driver: 'none', color: 0xdcdfe1 });
    this.addVehicle('bus', 60.5, -42, -Math.PI / 2, { driver: 'none', color: 0xe8ecee });
    this.addVehicle('sedan', -60.5, 156, 0, { driver: 'none', color: 0xb9b3a6 });
    this.addVehicle('taxi', 96.5, -120.5, Math.PI / 2, { driver: 'none' });
    // Russian military hardware parked around the city (stealable / usable)
    this.addVehicle('gazTiger', 42, -92, 0, { driver: 'none' });
    this.addVehicle('bmd2', 55, -94, 0, { driver: 'none' });
    this.addVehicle('btr', 62.5, -94, 0, { driver: 'none' });
    this.addVehicle('t90', 70, -94, 0, { driver: 'none' });
    this.addVehicle('gazTiger', -170.5, 34, Math.PI / 2, { driver: 'none' });
    // other islands
    for (const [x, z, h, t, c] of [
      [-375, 66, Math.PI / 2, 'sedan', 0x7a1f24], [-372, 116, -Math.PI / 2, 'taxi', 0xf0b51d],
      [-420, 126, Math.PI / 2, 'van', 0xdcdfe1], [-326, 20, 0, 'sedan', 0x365c7a],
      [300, -62, Math.PI / 2, 'sports', 0x1f2a24], [455, -60, Math.PI / 2, 'sedan', 0xdcdfe1],
      [379, 20, 0, 'taxi', 0xf0b51d], [30, -300, Math.PI / 2, 'sedan', 0x8d98a2],
      [-44, -300, Math.PI / 2, 'van', 0x6b8f71], [300, -22, 0, 'sedan', 0x2c3e50],
      [-320, 390, Math.PI / 2, 'van', 0x7a1f24], [-262, 372, 0, 'sedan', 0xb9b3a6],
      [380, 300, 0, 'sedan', 0xdcdfe1],
      // new residential districts: parked cars along the new town grids
      [-332, 540, Math.PI / 2, 'muscle', 0x7a1f24], [-236, 534, -Math.PI / 2, 'wagon', 0x4c5a66],
      [-144, 540, Math.PI / 2, 'compact', 0x6b8f71], [-236, 604, Math.PI / 2, 'jeep', 0x6b6a52],
      [-144, 674, -Math.PI / 2, 'pickup', 0x365c7a], [-338, 675, Math.PI / 2, 'suv', 0x2c3e50],
      [590, -60, Math.PI / 2, 'wagon', 0xdcdfe1], [676, -70, -Math.PI / 2, 'muscle', 0x1f2a24],
      [756, -60, Math.PI / 2, 'compact', 0xb3212a], [676, 55, Math.PI / 2, 'jeep', 0x55613f],
      [756, 110, -Math.PI / 2, 'pickup', 0x8d98a2], [596, 95, Math.PI / 2, 'suv', 0xe8ecee],
      [-592, 70, Math.PI / 2, 'sedan', 0xdcdfe1], [-672, -45, -Math.PI / 2, 'wagon', 0x3f5a48],
      [-742, 70, Math.PI / 2, 'muscle', 0x2f4f7a], [-672, 122, Math.PI / 2, 'compact', 0xc48a2a]
    ]) this.addVehicle(t, x, z, h, { driver: 'none', color: c });

    // plane on the runway
    this.plane = this._addAircraft('plane');
    // helicopter on the downtown helipad
    this.heli = this._addAircraft('heli');
    // strike fighter and attack helicopter at the airport
    this.jet = this._addAircraft('jet');
    this.attackHeli = this._addAircraft('attackHeli');
    // boats on the water
    this.boats = [];
    for (const [x, z, kind] of [[-118, 468, 'speedboat'], [548, 210, 'police'], [-360, 260, 'yacht'], [545, 30, 'speedboat']]) {
      this.boats.push(this._addAircraft('boat', x, z, kind));
    }
  }

  _addAircraft(kind, x, z, boatKind = 'speedboat') {
    let mesh, spec, startX = x, startZ = z, heading = 0, y = 1.1;
    if (kind === 'plane') {
      mesh = createPlaneMesh(0xf0f2f1); spec = mesh.userData.spec;
      startX = AIRPORT.runwayX1 + 55; startZ = AIRPORT.runwayZ; heading = Math.PI / 2; y = 1.25;
      mesh.rotation.order = 'YXZ';
    } else if (kind === 'heli') {
      mesh = createHeliMesh(false); spec = mesh.userData.spec;
      startX = this.world.helipad.x; startZ = this.world.helipad.z; heading = -Math.PI / 2; y = 1.2;
    } else if (kind === 'attackHeli') {
      mesh = createAttackHeliMesh(); spec = mesh.userData.spec;
      startX = 430; startZ = 300; heading = Math.PI; y = 1.2;
    } else if (kind === 'jet') {
      mesh = createJetMesh(); spec = mesh.userData.spec;
      startX = AIRPORT.runwayX1 + 110; startZ = AIRPORT.runwayZ + 18; heading = Math.PI / 2; y = 1.25;
    } else {
      mesh = createBoatMesh(boatKind); spec = mesh.userData.spec;
      heading = Math.random() * 6; y = 0.3;
    }
    const v = {
      kind: kind === 'jet' ? 'plane' : kind === 'attackHeli' ? 'heli' : kind,
      type: kind === 'boat' ? boatKind : kind === 'jet' ? 'su24' : kind === 'attackHeli' ? 'ka52' : kind,
      mesh, spec,
      pos: new THREE.Vector3(startX, y, startZ), heading, speed: 0, steer: 0,
      roll: 0, pitch: 0, yawVel: 0, driver: 'none', health: 100, maxHealth: 100, mass: 1,
      radius: kind === 'plane' ? 5 : kind === 'heli' ? 3 : 2.4, halfL: (spec.l || 6) * 0.5, halfW: (spec.w || 2.5) * 0.5,
      airborne: false, groundY: y, lightbar: mesh.userData.lightbar || null, sirenT: 0, spawn: { x: startX, z: startZ, heading }
    };
    mesh.position.copy(v.pos); mesh.rotation.y = heading + Math.PI;
    this.scene.add(mesh); this.vehicles.push(v);
    return v;
  }

  _spawnAmbient() {
    // container ship cruising up and down the bay
    const shipMesh = createBoatMesh('ship');
    this.ship = { mesh: shipMesh, pos: new THREE.Vector3(700, 0, -780), dir: 1, speed: 8, heading: 0, spec: shipMesh.userData.spec, kind: 'ship', isAmbient: true };
    shipMesh.position.copy(this.ship.pos); this.ship.mesh.rotation.y = Math.PI;
    this.scene.add(shipMesh);
    // ambient distant airliner circling the city
    const air = createPlaneMesh(0xdfe7ee);
    air.scale.setScalar(1.3);
    this.airliner = { mesh: air, angle: Math.random() * 6, radius: 620, alt: 150, speed: 0.06 };
    this.scene.add(air);
  }

  // ------------------------------------------------------------------ train
  _spawnTrain() {
    const tr = this.world.track;
    const nWagons = 4, spacing = 17.6;
    this.train = {
      s: tr.length * 0.32, speed: 12, dir: 1, throttle: 0, derailed: false, derailT: 0, pauseT: 0,
      L: tr.length, minS: spacing * nWagons + 4, playerDriving: false, cars: [], smokeT: 0
    };
    const loco = createTrainLocoMesh(); loco.rotation.order = 'YXZ';
    this.scene.add(loco);
    this.train.loco = loco;
    this.train.cars.push({ mesh: loco, off: 0, isLoco: true, s: this.train.s });
    for (let i = 0; i < nWagons; i++) {
      const w = createTrainWagonMesh(i); w.rotation.order = 'YXZ'; this.scene.add(w);
      this.train.cars.push({ mesh: w, off: spacing * (i + 1), s: this.train.s - spacing * (i + 1) });
    }
  }

  _placeTrain(dt) {
    const tr = this.train, track = this.world.track;
    // Each wagon keeps its own position along the rail and is pulled toward the
    // coupling point behind the car ahead of it. This gives the consist real slack:
    // it folds up at the dead end and whips around when the loco reverses.
    const MIN_S = tr.minS;
    if (!tr.derailed) {
      for (const car of tr.cars) {
        const want = clamp(tr.s - car.off, 0, tr.L);
        car.s += (want - car.s) * Math.min(1, dt * 9);
        car.s = clamp(car.s, 0, tr.L);
      }
    }
    for (const car of tr.cars) {
      const u = clamp(car.s / tr.L, 0, 1);
      const p = track.pointAt(u);
      const tan = track.tangentAt(u);
      const yaw = Math.atan2(tan.x, tan.z);
      car.mesh.position.set(p.x, p.y + 0.28, p.z);
      // the consist keeps the same orientation on the rails: the loco always sits
      // at the high-s end and leads in one direction, pushes in the other
      car.mesh.rotation.y = yaw + Math.PI;
      car.mesh.rotation.x = 0; car.mesh.rotation.z = 0;
      if (tr.derailed) {
        const tt = clamp(tr.derailT, 0, 3);
        car.mesh.rotation.z = (car.isLoco ? 0.9 : 0.55 + 0.15 * Math.sin(car.off)) * Math.min(1, tt);
        car.mesh.rotation.x = 0.12 * Math.sin(car.off * 2 + tt);
        car.mesh.position.y -= Math.max(0, 0.35 - tt * 0.15) + Math.abs(Math.sin(tt * 3 + car.off)) * 0.25 * Math.max(0, 1 - tt * 0.5);
        car.mesh.position.x += Math.sin(tt * 1.3 + car.off) * 0.35 * Math.min(1, tt);
      }
      if (car.mesh.userData.wheels && !tr.derailed) {
        for (const wh of car.mesh.userData.wheels) wh.pivot.rotation.x += tr.speed * dt / wh.radius;
      }
    }
  }

  _updateTrain(dt) {
    const tr = this.train, p = this.player;
    if (tr.derailed) {
      tr.derailT += dt;
      tr.speed = Math.max(0, tr.speed - 14 * dt);
      if (tr.derailT > 6) this._resetTrain();
      this._placeTrain(dt);
      return;
    }
    const driving = tr.playerDriving && p.vehicle === tr;
    if (driving) {
      const inp = this.input || {};
      const thr = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
      // W always pulls in the currently selected direction of travel
      tr.speed += thr * (thr > 0 ? 4.4 : 6.8) * tr.dir * dt;
      tr.speed -= tr.speed * 0.12 * dt;
      tr.speed = clamp(tr.speed, -34, 46);
    } else {
      // autonomous continuous service: approach the dead end, reverse without stopping
      const toEnd = tr.dir > 0 ? tr.L - tr.s : tr.s - tr.minS;
      let target = 14;
      if (toEnd < 90) target = Math.min(target, 4 + toEnd * 0.11);
      tr.speed += clamp(target * tr.dir - tr.speed, -8 * dt, 5 * dt);
    }
    tr.s += tr.speed * dt;
    let derail = false;
    if (tr.s >= tr.L) {
      tr.s = tr.L;
      if (tr.speed > 15) derail = true;
      else if (driving) { tr.speed = 0; tr.dir = -1; }
      else { tr.dir = -1; tr.speed = Math.max(-7, -Math.abs(tr.speed) * 0.35 - 3.5); }
    } else if (tr.s <= tr.minS) {
      tr.s = tr.minS;
      if (tr.speed < -15) derail = true;
      else if (driving) { tr.speed = 0; tr.dir = 1; }
      else { tr.dir = 1; tr.speed = Math.min(7, Math.abs(tr.speed) * 0.35 + 3.5); }
    }
    if (derail) this._derailTrain('превышение скорости на тупиковой станции');
    if (driving && p.vehicle === tr) {
      const pos = tr.cars[0].mesh.position;
      p.pos.set(pos.x, pos.y + 2.5, pos.z);
    }
    this._placeTrain(dt);
  }

  _resetTrain() {
    const tr = this.train;
    tr.derailed = false; tr.derailT = 0; tr.s = tr.L * 0.32; tr.speed = 8; tr.dir = 1; tr.pauseT = 0; tr.stress = 0;
    for (const car of tr.cars) car.s = clamp(tr.s - car.off, 0, tr.L);
    this.feed('Железнодорожная служба: путь восстановлен, движение возобновлено.');
    this._placeTrain(0.016);
  }

  // ------------------------------------------------------------------ driving physics for player/police
  _driveCar(v, dt, throttle, steer, handbrake) {
    const spec = v.spec, shape = spec.shape;
    const maxSpeed = spec.maxSpeed, accel = spec.accel;
    if (v.overturned) {
      v.speed *= Math.pow(0.08, dt);
      v.roll += (Math.sign(v.roll || 1) * 1.5 - v.roll) * Math.min(1, dt * 4);
      v.rollV *= Math.pow(0.1, dt);
      return;
    }
    if (throttle > 0) {
      if (v.speed < -0.5) v.speed += accel * 1.8 * dt;
      else v.speed += accel * throttle * dt;
    } else if (throttle < 0) {
      if (v.speed > 0.5) v.speed += accel * 2.0 * throttle * dt;
      else v.speed += accel * 0.6 * throttle * dt;
    }
    const drag = 0.12 + Math.abs(v.speed) * 0.004;
    v.speed -= v.speed * drag * dt;
    if (Math.abs(v.speed) < 0.25 && !throttle) v.speed = 0;
    v.speed = clamp(v.speed, -maxSpeed * 0.34, maxSpeed);
    if (handbrake) { v.speed -= v.speed * 2.8 * dt; if (Math.abs(v.speed) < 12) v.speed *= 0.8; }
    const speedFrac = clamp(Math.abs(v.speed) / maxSpeed, 0, 1);
    const speedFactor = clamp(Math.abs(v.speed) / 6, 0, 1.25) * (1 - speedFrac * 0.72);
    const turnRate = (shape === 'bus' || shape === 'van' ? 1.25 : 1.9) * (handbrake ? 1.6 : 1);
    // progressive steering: the wheels ease toward the input and recentre faster,
    // and the body follows the actual wheel angle so turns feel smooth, not twitchy
    const steerTarget = clamp(steer, -1, 1);
    const steerRate = steerTarget === 0 ? 5.6 : 3.8;
    v.steer += (steerTarget - v.steer) * Math.min(1, dt * steerRate);
    const wheelAngle = clamp(v.steer, -1, 1);
    const turnScale = 1 - Math.min(0.28, Math.abs(v.speed) / maxSpeed * 0.28);
    v.heading -= wheelAngle * turnScale * speedFactor * turnRate * dt * (v.speed >= 0 ? 1 : -1);
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    v.pos.x += f.x * v.speed * dt; v.pos.z += f.z * v.speed * dt;
    this._integrateShove(v, dt);
    // body roll from cornering and impacts
    const targetRoll = -wheelAngle * clamp(Math.abs(v.speed) / maxSpeed, 0, 1) * 0.085 * (shape === 'bus' || shape === 'van' ? 1.9 : 1.2);
    v.rollV += (targetRoll - v.roll) * 22 * dt; v.rollV *= Math.pow(0.06, dt); v.roll += v.rollV * dt;
    v.roll = clamp(v.roll, -1.55, 1.55);
    if (!v.overturned && Math.abs(v.roll) > 1.12 && Math.abs(v.speed) > 7) {
      v.overturned = true;
      v.rollV *= 0.3;
      if (v === this.player.vehicle) {
        this.toast('Машина перевернулась от удара!');
        this.damagePlayer(7, 'Опрокидывание транспорта');
      }
      this.feed('<b>Очевидец:</b> автомобиль перевернулся на дороге!', true);
    }
    if (v.overturned) { v.speed *= Math.pow(0.2, dt); if (Math.random() < dt * 1.5) this.smokePuff(v.pos); }
    // wheels: spin follows ground speed smoothly; front wheels follow the smoothed steer angle
    const spinDelta = v.speed * dt / (spec.wheelR || 0.37);
    v.wheelSpin = (v.wheelSpin || 0) + spinDelta;
    for (const wh of (v.mesh.userData.wheels || [])) wh.pivot.rotation.x = v.wheelSpin * (wh.radius ? (spec.wheelR || 0.37) / wh.radius : 1);
    for (const wh of (v.mesh.userData.frontWheels || [])) wh.pivot.rotation.y = wheelAngle * 0.52;
  }

  // ------------------------------------------------------------------ messaging / damage
  feed(html, warn = false) { this.hooks.onFeed?.(html, warn); }
  toast(text) { this.hooks.onToast?.(text); }

  damagePlayer(amount, reason = '') {
    const p = this.player;
    if (p.dead || amount <= 0) return;
    p.health = Math.max(0, p.health - amount);
    p.flash = 1;
    this.hooks.onDamage?.(amount);
    if (p.health <= 0) this._die(reason || 'Тяжёлые ранения');
  }

  _die(reason, title = 'WASTED') {
    const p = this.player;
    if (p.dead) return;
    p.dead = true; p.deadTimer = 0; p.deathTitle = title; p.deathReason = reason;
    p.arrestT = 0; p.arrestBy = null;
    this._clearOfficers();
    if (p.vehicle) this.exitVehicle(true);
    p.vy = 0; p.onGround = true;
    p.mesh.visible = true; p.mesh.rotation.x = 0;
    this.footMode = null;
    this.hooks.onWasted?.(title, title === 'BUSTED' ? `${reason} · залог $150` : `${reason} · доставлены в центральную больницу`);
    this._clearPolice(true);
  }

  _respawn() {
    const p = this.player;
    p.pos.set(20, GROUND_Y, 38); p.heading = Math.PI; p.speed = 0; p.health = 100; p.dead = false; p.deadTimer = 0;
    p.vy = 0; p.onGround = true; p.cash = Math.max(0, p.cash - (p.deathTitle === 'BUSTED' ? 150 : 100));
    p.mesh.visible = true; p.mesh.rotation.set(0, p.heading, 0); p.mesh.position.copy(p.pos);
    this.camYaw = 0; this.camPitch = 0.18;
    p.arrestT = 0; p.arrestBy = null;
    this.setWantedRaw(0); p.wantedDecay = 0; this.policePlan = null;
    this.hooks.onRespawn?.();
    this.feed('Центральная больница Liberty: пациент выписан. Полиция сняла розыск.');
    this.toast('Вы пришли в себя в Алгонкине');
  }

  // ------------------------------------------------------------------ prompts & interaction
  _nearestInteractable() {
    const p = this.player; if (p.dead) return null;
    const px = p.pos.x, pz = p.pos.z;
    let best = null, bestD = Infinity;
    const consider = (obj, kind, x, z, maxD, label) => {
      const d = Math.hypot(px - x, pz - z);
      if (d < maxD && d < bestD) { bestD = d; best = { obj, kind, label }; }
    };
    // train loco
    if (!this.train.derailed) {
      const lp = this.train.cars[0].mesh.position;
      if (this.train.playerDriving) {
        // can always leave
        return { obj: this.train, kind: 'train', label: 'Выйти из поезда' };
      }
      consider(this.train, 'train', lp.x, lp.z, 9, this.train.playerDriving ? 'Выйти из поезда' : 'Сесть в локомотив LS-7');
    }
    for (const v of this.vehicles) {
      if (v.isAmbient) continue;
      if (v.kind === 'car') {
        if (v.wrecked) continue;
        if (v.driver === 'police') continue;
        if (v.driver === 'player') continue;
        if (v.isBarricadeCar) continue;
        const nm = v.spec.name;
        consider(v, 'car', v.pos.x, v.pos.z, 5.2, v.driver === 'ai' ? `Угнать ${nm}` : `Сесть в ${nm}`);
      } else if (v.kind === 'plane') {
        if (v.driver === 'player') continue;
        consider(v, 'plane', v.pos.x, v.pos.z, 7.5, `Сесть в ${v.spec?.name || 'самолёт'}`);
      } else if (v.kind === 'heli') {
        if (v.driver === 'player') continue;
        consider(v, 'heli', v.pos.x, v.pos.z, 6, `Сесть в ${v.spec?.name || 'вертолёт'}`);
      } else if (v.kind === 'boat') {
        if (Math.abs(v.pos.y) > 2.2) continue;
        consider(v, 'boat', v.pos.x, v.pos.z, 5.5, 'Сесть в катер');
      }
    }
    return best;
  }

  _landNear(x, z, r) {
    if (this.world.isLand(x, z)) return true;
    for (let d = 2; d <= r; d += 2) {
      for (let a = 0; a < 12; a++) {
        if (this.world.isLand(x + Math.cos(a / 12 * 6.283) * d, z + Math.sin(a / 12 * 6.283) * d)) return true;
      }
    }
    return false;
  }

  _exitBlocker(v) {
    if (v === this.train) return Math.abs(v.speed) > 14 ? 'Слишком быстро — сначала сбросьте скорость' : null;
    if (v.kind === 'plane') {
      if (Math.abs(v.speed) > 4 || v.pos.y > 3.5) return 'Остановитесь и приземлитесь, чтобы выйти';
      if (!this._landNear(v.pos.x, v.pos.z, 24)) return 'Самолёт вне суши — выходите на аэродроме';
      return null;
    }
    if (v.kind === 'heli') {
      if (v.pos.y > 3.2) return 'Снизьтесь к земле, чтобы выйти';
      if (!this._landNear(v.pos.x, v.pos.z, 10)) return 'Сядьте на твёрдую землю, чтобы выйти';
      return null;
    }
    if (v.kind === 'boat') {
      if (Math.abs(v.speed) > 5) return 'Сбросьте скорость, чтобы выйти';
      if (!this._landNear(v.pos.x, v.pos.z, 14)) return 'Причальте к берегу, чтобы выйти';
      return null;
    }
    return null;
  }

  getPrompt() {
    const p = this.player;
    if (p.dead) return null;
    if (p.vehicle) {
      const v = p.vehicle;
      if (v === this.train) return { key: 'E', text: this._exitBlocker(v) || 'Выйти из поезда' };
      const block = this._exitBlocker(v);
      if (block) return { key: 'E', text: block };
      return { key: 'E', text: `Выйти · ${v.spec?.name || ''}` };
    }
    const n = this._nearestInteractable();
    return n ? { key: 'E', text: n.label } : null;
  }

  interact() {
    const p = this.player; if (p.dead) return;
    if (p.vehicle) {
      const v = p.vehicle;
      const block = this._exitBlocker(v);
      if (block) { this.toast(block); return; }
      this.exitVehicle(); return;
    }
    const n = this._nearestInteractable();
    if (!n) return;
    this.enterVehicle(n.obj);
  }

  enterVehicle(v) {
    const p = this.player;
    if (v === this.train) {
      this.train.playerDriving = true; p.vehicle = this.train; p.mesh.visible = false;
      this.train.throttle = 0;
      this.feed(`<b>Машинист:</b> локомотив LS-7 передан под ваше управление. W/S — тяга и реверс, тормозите заранее перед тупиком.`);
      this.toast('Вы за рулём поезда · W/S — тяга и тормоз');
      this.camYaw = v.cars[0].mesh.rotation.y - Math.PI;
      return;
    }
    if (v.kind === 'car') {
      const stealing = v.driver === 'ai';
      if (stealing) {
        // the previous driver bails out and runs
        const h = createHuman({ jacket: pick(JACKETS)[0], pants: pick(PANTS), skin: pick(SKINS) });
        const ped = { mesh: h, pos: v.pos.clone().add(new THREE.Vector3(rand(-2, 2), 0, rand(-2, 2))), dir: new THREE.Vector3(1, 0, 0), speed: 4, state: 'walk', timer: 0, wanderT: 3, heading: 0, axis: 'x', panic: 8, homeX: v.pos.x, homeZ: v.pos.z };
        ped.pos.y = GROUND_Y; h.position.copy(ped.pos); this.scene.add(h); this.peds.push(ped);
        v.ai = null; v.driver = 'none';
        const witnessed = this.peds.some(o => o !== ped && dist2d(o.pos, p.pos) < 26) || this.policeUnits.some(u => dist2d(u.pos, p.pos) < 60);
        if (witnessed) { this.crime(1, 'угон автомобиля'); this.feed(`<b>Очевидец:</b> угнан ${v.spec.name}, номер ${p.plate}. Подозреваемый — ${this.playerOutfit()}.`, true); }
        else this.toast('Угон прошёл незаметно');
      }
      v.driver = 'player'; p.vehicle = v; p.mesh.visible = false; p.vy = 0;
      v.rollV = 0;
      if (v.lightbar) v.sirenOn = true;
      this.camYaw = v.heading;
      this.hooks.onVehicle?.(v);
      return;
    }
    if (v.kind === 'plane' || v.kind === 'heli' || v.kind === 'boat') {
      v.driver = 'player'; p.vehicle = v; p.mesh.visible = false; p.vy = 0;
      this.camYaw = v.heading;
      const msg = v.kind === 'plane' ? `${v.spec?.name || 'Самолёт'} · W — разгон, на скорости 35 м/с взлёт; Пробел — вверх, Ctrl — вниз` :
        v.kind === 'heli' ? `${v.spec?.name || 'Вертолёт'} · W/S — вперёд/назад, Пробел — вверх, Ctrl — вниз, A/D — поворот` :
          'Катер Squalo · W/S — ход, A/D — руль';
      this.toast(msg);
      this.hooks.onVehicle?.(v);
    }
  }

  exitVehicle(silent = false) {
    const p = this.player, v = p.vehicle; if (!v) return;
    let ex, ez;
    if (v === this.train) {
      const lp = this.train.cars[0].mesh.position;
      ex = lp.x + 5.2; ez = lp.z + 2.5;
      this.train.playerDriving = false; v.driver = 'none';
    } else {
      if (v.driver === 'player') v.driver = 'none';
      if (v.kind === 'car') {
        const r = { x: Math.cos(v.heading), z: -Math.sin(v.heading) };
        const side = v.spec.w / 2 + 1.15;
        const spots = [[v.pos.x + r.x * side, v.pos.z + r.z * side], [v.pos.x - r.x * side, v.pos.z - r.z * side], [v.pos.x - Math.sin(v.heading) * (v.spec.l / 2 + 1.4), v.pos.z - Math.cos(v.heading) * (v.spec.l / 2 + 1.4)]];
        let picked = spots[0];
        for (const s of spots) { if (this.world.isLand(s[0], s[1]) && !this._insideBuilding(s[0], s[1], 0.6)) { picked = s; break; } }
        ex = picked[0]; ez = picked[1];
        if (v.speed > 3.5 && !silent) { v.speed = 0; this.damagePlayer(8, 'Выпрыгнули из машины на ходу'); }
      } else {
        ex = v.pos.x + Math.cos(v.heading) * (v.halfW + 1.3);
        ez = v.pos.z - Math.sin(v.heading) * (v.halfW + 1.3);
        if (!this.world.isLand(ex, ez)) { ex = v.pos.x; ez = v.pos.z; if (v.kind === 'boat') { ex = v.pos.x + 3; ez = v.pos.z + 2; } }
      }
    }
    const vx = v === this.train ? ex : v.pos.x, vz = v === this.train ? ez : v.pos.z;
    if (!this.world.isLand(ex, ez) && !this.world.isLand(vx, vz)) {
      // fallback: nearest land within 30m
      let ok = false;
      for (let a = 0; a < 16 && !ok; a++) for (let r = 2; r <= 30 && !ok; r += 2) {
        const x = vx + Math.cos(a / 16 * 6.283) * r, z = vz + Math.sin(a / 16 * 6.283) * r;
        if (this.world.isLand(x, z)) { ex = x; ez = z; ok = true; }
      }
      if (!ok) { ex = vx; ez = vz; }
    }
    p.vehicle = null; p.mesh.visible = true; p.heading = v.heading;
    p.pos.set(ex, GROUND_Y, ez); p.vy = 0; p.onGround = true;
    if (this._insideBuilding(p.pos.x, p.pos.z, 0.4)) { p.pos.x += 1.5; }
    p.mesh.position.copy(p.pos); p.mesh.rotation.set(0, p.heading, 0);
    this.camYaw = v.heading;
    if (!silent) this.hooks.onExit?.(v);
  }

  // ------------------------------------------------------------------ player update
  _updatePlayer(dt, inp) {
    const p = this.player;
    p.shootCd = Math.max(0, p.shootCd - dt);
    if (p.flash > 0) p.flash = Math.max(0, p.flash - dt * 3);
    if (p.pulse > 0) p.pulse = Math.max(0, p.pulse - dt);
    if (p.dead) {
      p.deadTimer += dt;
      if (p.vehicle) this.exitVehicle(true);
      // collapse animation
      p.mesh.visible = true;
      p.mesh.rotation.x = -Math.min(1, p.deadTimer * 2.2) * Math.PI * 0.48;
      p.mesh.position.y = GROUND_Y + 0.2 * Math.min(1, p.deadTimer * 2.2);
      if (p.deadTimer > 3.4) this._respawn();
      return;
    }
    if (p.vehicle) {
      const v = p.vehicle;
      if (v === this.train) {
        // train motion handled in _updateTrain; keep player reference at loco
        p.heading = this.train.cars[0].mesh.rotation.y;
        return;
      }
      if (v.kind === 'car') {
        const throttle = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
        const steer = (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
        this._driveCar(v, dt, throttle, steer, !!inp.brake);
        p.heading = v.heading;
      } else {
        this._updateCraft(v, dt, inp);
        p.heading = v.heading;
      }
      p.pos.set(v.pos.x, v.pos.y, v.pos.z);
      return;
    }
    // on foot
    if (p.pos.y === undefined) p.pos.y = GROUND_Y;
    const moveX = (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
    const moveZ = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
    const fx = Math.sin(this.camYaw), fz = Math.cos(this.camYaw);
    const rx = -fz, rz = fx;
    let vx = fx * moveZ + rx * moveX, vz = fz * moveZ + rz * moveX;
    const len = Math.hypot(vx, vz);
    const moving = len > 0.01;
    if (moving) { vx /= len; vz /= len; }
    const running = !!inp.run && moving;
    const speed = running ? 6.4 : 3.15;
    if (inp.jump && p.onGround) { p.vy = 5.4; p.onGround = false; }
    const pvy = p.vy ?? 0;
    if (!p.onGround) { p.vy = pvy - 16 * dt; p.pos.y += p.vy * dt; if (p.pos.y <= GROUND_Y) { p.pos.y = GROUND_Y; p.vy = 0; p.onGround = true; } }
    if (moving) {
      const nx = p.pos.x + vx * speed * dt, nz = p.pos.z + vz * speed * dt;
      const blockedAt = (x, z) => !this.world.isLand(x, z) || this._insideBuilding(x, z, 0.45) || this._insideDynamic(x, z, 0.35);
      let moved = false;
      if (!blockedAt(nx, nz)) { p.pos.x = nx; p.pos.z = nz; moved = true; }
      else if (!blockedAt(nx, p.pos.z)) { p.pos.x = nx; moved = true; }
      else if (!blockedAt(p.pos.x, nz)) { p.pos.z = nz; moved = true; }
      p.heading += wrap(Math.atan2(vx, vz) - p.heading) * Math.min(1, dt * 12);
      p.mesh.rotation.y = p.heading;
      p.speed = speed;
      animateHuman(p.mesh, dt, true, running, 1, { speed, air: !p.onGround });
    } else {
      p.speed = 0;
      animateHuman(p.mesh, dt, false, false, 1, { speed: 0, air: !p.onGround });
    }
    p.mesh.position.copy(p.pos);
  }

  _updateCraft(v, dt, inp) {
    const p = this.player;
    const throttle = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
    const steer = (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
    const fwd = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    if (v.kind === 'boat') {
      const wY = this.world.waveHeight(v.pos.x, v.pos.z, this.time);
      v.speed += throttle * 11 * dt; v.speed -= v.speed * (0.55 + (throttle === 0 ? 1.1 : 0)) * dt;
      v.speed = clamp(v.speed, -7, 27);
      v.heading -= steer * clamp(Math.abs(v.speed) / 8, 0, 1.2) * 1.25 * dt * (v.speed >= 0 ? 1 : -1);
      const nx = v.pos.x + fwd.x * v.speed * dt, nz = v.pos.z + fwd.z * v.speed * dt;
      if (!this.world.isLand(nx, nz) && !this._nearBridge(nx, nz)) { v.pos.x = nx; v.pos.z = nz; }
      else { v.speed *= -0.25; }
      v.pos.y = wY + 0.42;
      v.pitch = Math.sin(this.time * 1.7 + v.pos.x * 0.02) * 0.045 - clamp(v.speed / 27, 0, 1) * 0.07;
      v.roll = Math.sin(this.time * 1.2 + v.pos.z * 0.03) * 0.05 - steer * clamp(v.speed / 20, 0, 1) * 0.22;
      v.mesh.position.copy(v.pos); v.mesh.rotation.y = v.heading + Math.PI; v.mesh.rotation.x = v.pitch; v.mesh.rotation.z = v.roll;
      return;
    }
    if (v.kind === 'heli') {
      if (v.rotorBroken) {
        v.rotorFallT = (v.rotorFallT || 0) + dt;
        v.speed *= Math.pow(0.4, dt);
        v.vy = (v.vy || 0) - (10 + v.rotorFallT * 8) * dt;
        v.pos.x += fwd.x * v.speed * dt; v.pos.z += fwd.z * v.speed * dt;
        v.pos.y += v.vy * dt;
        v.mesh.rotation.y = v.heading + Math.PI;
        v.mesh.rotation.z += dt * 1.6; v.mesh.rotation.x += dt * 0.8;
        v.mesh.position.copy(v.pos);
        const ground = this.world.isLand(v.pos.x, v.pos.z) ? 1.1 : 0.3;
        if (v.pos.y <= ground + 0.8) {
          v.pos.y = ground + 0.8;
          this.explode(v.pos.clone()); this.hooks.shake?.(0.8);
          this.damagePlayer(70, 'Крушение вертолёта');
          v.speed = 0; v.vy = 0;
        }
        return;
      }
      v.speed += throttle * 14 * dt; v.speed -= v.speed * (throttle === 0 ? 1.5 : 0.55) * dt;
      v.speed = clamp(v.speed, -14, 34);
      v.heading -= steer * 1.25 * dt;
      let vy = (inp.jump ? 1 : 0) - (inp.down ? 1 : 0);
      v.vy = (v.vy || 0) + (vy * 13 - (v.vy || 0)) * Math.min(1, dt * 3);
      const terrain = (this.world.isLand(v.pos.x, v.pos.z) ? 1.1 : 0.3);
      v.pos.x += fwd.x * v.speed * dt; v.pos.z += fwd.z * v.speed * dt;
      v.pos.y = clamp(v.pos.y + v.vy * dt, terrain + 1.15, 220);
      if (v.pos.y <= terrain + 1.25 && v.vy < 0) { v.vy = 0; }
      v.pitch = clamp(-v.speed * 0.01, -0.28, 0.2);
      v.roll = -steer * clamp(Math.abs(v.speed) / 20 + 0.3, 0, 1) * 0.25;
      v.mesh.rotation.y = v.heading + Math.PI; v.mesh.rotation.x = v.pitch; v.mesh.rotation.z = v.roll;
      v.mesh.position.copy(v.pos);
      const rotor = v.mesh.userData.rotor, tail = v.mesh.userData.tailRotor;
      if (rotor) rotor.rotation.y += dt * 34;
      if (v.mesh.userData.rotor2) v.mesh.userData.rotor2.rotation.y -= dt * 32;
      if (tail) tail.rotation.x += dt * 40;
      this._checkRotor(v, dt);
      if (v.lightbar) this._blinkLightbar(v, dt);
      return;
    }
    if (v.kind === 'plane') {
      const baseGround = 1.25;
      if (!v.airborne) {
        v.speed += throttle > 0 ? 9.5 * dt : throttle < 0 ? (v.speed > 1 ? -14 * dt : -3 * dt) : -1.2 * dt;
        v.speed = clamp(v.speed, 0, 78); v.speed -= v.speed * 0.012 * dt;
        v.heading -= steer * clamp(v.speed / 16, 0, 1) * 0.5 * dt;
        const nx = v.pos.x + fwd.x * v.speed * dt, nz = v.pos.z + fwd.z * v.speed * dt;
        // stay on land; if rolling off an island edge, stop
        if (this.world.isLand(nx, nz)) { v.pos.x = nx; v.pos.z = nz; } else { v.speed *= -0.1; }
        v.pos.y = baseGround;
        v.pitch = 0; v.roll = -steer * 0.05 * clamp(v.speed / 30, 0, 1);
        if (v.speed >= 36) {
          v.airborne = true; v.pos.y = baseGround + 0.4; v.vy = 3.2;
          this.toast('Взлёт! Пробел — набор высоты, Ctrl — снижение');
          this.feed('<b>Диспетчер аэропорта:</b> борт Shamal взлетел. Доброго полёта.');
        }
      } else {
        if (throttle > 0) v.speed += 9 * dt; else if (throttle < 0) v.speed -= 11 * dt;
        v.speed -= v.speed * 0.06 * dt; v.speed = clamp(v.speed, 24, 88);
        v.heading -= steer * clamp(v.speed / 30, 0, 1) * 0.62 * dt;
        const climbCmd = (inp.jump ? 1 : 0) - (inp.down ? 1 : 0);
        const wantClimb = climbCmd * 14 + (v.speed > 42 && climbCmd === 0 ? 1.2 : -1.8 * clamp(1 - v.speed / 44, 0, 1));
        v.vy = (v.vy || 0) + (wantClimb - (v.vy || 0)) * Math.min(1, dt * 2.2);
        v.pos.x += fwd.x * v.speed * dt; v.pos.z += fwd.z * v.speed * dt;
        v.pos.y += v.vy * dt;
        if (v.pos.y > 320) { v.pos.y = 320; v.vy = Math.min(0, v.vy); }
        const terrain = (this.world.isLand(v.pos.x, v.pos.z) ? 1.1 : 0.3);
        if (v.pos.y < terrain + 0.15) {
          const inAirport = v.pos.x > AIRPORT.x1 && v.pos.x < AIRPORT.x2 && v.pos.z > AIRPORT.z1 && v.pos.z < AIRPORT.z2;
          if (inAirport && v.speed < 46 && Math.abs(v.vy) < 6) {
            v.airborne = false; v.vy = 0; v.speed *= 0.72; v.pos.y = baseGround;
            this.toast('Посадка в аэропорту Liberty');
            this.feed('<b>Диспетчер аэропорта:</b> борт Shamal выполнил посадку.');
          } else if (inAirport) {
            v.pos.y = baseGround + 0.3; v.vy = 3.5; v.speed *= 0.85;
            this.damagePlayer(12, 'Жёсткая посадка'); this.toast('Жёсткая посадка — сбросьте скорость и снижайтесь плавнее');
          } else {
            // belly landing / crash on terrain or water
            v.pos.y = terrain + 0.3; v.vy = 2.0; v.speed *= 0.35;
            this.damagePlayer(26, 'Крушение самолёта'); this.toast('Аварийная посадка вне аэропорта!');
            this.explode?.(v.pos.clone());
          }
        }
        v.pitch = clamp(climbCmd * 0.24 + (v.vy / 40) * 0.35, -0.4, 0.45);
        v.roll = -steer * 0.55;
      }
      v.mesh.position.copy(v.pos); v.mesh.rotation.y = v.heading + Math.PI; v.mesh.rotation.x = v.pitch; v.mesh.rotation.z = v.roll;
      v.wheelSpin = (v.wheelSpin || 0) + v.speed * dt / 0.34;
      for (const wh of (v.mesh.userData.wheels || [])) wh.pivot.rotation.x = v.wheelSpin;
    }
  }

  _nearBridge(x, z) {
    return false;
  }

  // ------------------------------------------------------------------ vehicles loop
  // World-space shove / yaw applied by collisions, explosions and heavy impacts.
  // Cars keep most of their drive velocity along their heading, while sideways
  // momentum bleeds away through tyre friction instead of bouncing back.
  _integrateShove(v, dt) {
    const vx = v.vx || 0, vz = v.vz || 0;
    if (Math.abs(vx) + Math.abs(vz) > 0.01) {
      v.pos.x += vx * dt; v.pos.z += vz * dt;
      const k = Math.pow(0.22, dt);
      v.vx = vx * k; v.vz = vz * k;
      if (Math.abs(v.vx) + Math.abs(v.vz) < 0.06) { v.vx = 0; v.vz = 0; }
    }
    const yw = v.yawV || 0;
    if (Math.abs(yw) > 0.002) {
      v.heading += yw * dt;
      v.yawV = yw * Math.pow(0.16, dt);
      if (Math.abs(v.yawV) < 0.01) v.yawV = 0;
    }
  }

  _applyVehicleDeltaVel(v, dvx, dvz) {
    if (!v || v.removed) return;
    const h = v.heading, fx = Math.sin(h), fz = Math.cos(h);
    const dvLong = dvx * fx + dvz * fz;
    const dvLat = dvx * Math.cos(h) - dvz * Math.sin(h);
    v.speed += dvLong;
    const maxSp = (v.spec?.maxSpeed || 30) * 1.4;
    v.speed = clamp(v.speed, -maxSp * 0.55, maxSp);
    if (Math.abs(dvLat) > 0.001) {
      v.vx = (v.vx || 0) + Math.cos(h) * dvLat;
      v.vz = (v.vz || 0) - Math.sin(h) * dvLat;
    }
  }

  _integrateCar(v, dt) {
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    v.pos.x += f.x * v.speed * dt; v.pos.z += f.z * v.speed * dt;
    this._integrateShove(v, dt);
    v.rollV = (v.rollV || 0) * Math.pow(0.22, dt);
    v.roll = clamp((v.roll || 0) + v.rollV * dt, -1.55, 1.55);
    if (!v.overturned && Math.abs(v.roll) > 1.1 && Math.abs(v.speed) > 6.5) {
      v.overturned = true;
      this.feed('<b>Очевидец:</b> автомобиль перевернулся на дороге!', true);
    }
    v.wheelSpin = (v.wheelSpin || 0) + v.speed * dt / (v.spec.wheelR || 0.37);
    for (const wh of (v.mesh.userData.wheels || [])) wh.pivot.rotation.x = v.wheelSpin * (wh.radius ? (v.spec.wheelR || 0.37) / wh.radius : 1);
    for (const wh of (v.mesh.userData.frontWheels || [])) wh.pivot.rotation.y = clamp(v.steer || 0, -1, 1) * 0.5;
    if (v.type === 'tank' && v.mesh.userData.turret) v.mesh.userData.turret.rotation.y += v.turretTurn || 0;
  }

  _collideWorldCar(v, dt) {
    const p = this.player;
    if (v.pos.y > 7) return;
    // water / off-quay check
    if (!this.world.isLand(v.pos.x, v.pos.z)) {
      const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
      let ok = false;
      for (let k = 1; k <= 8; k++) {
        const x = v.pos.x - f.x * k * 0.9, z = v.pos.z - f.z * k * 0.9;
        if (this.world.isLand(x, z)) { v.pos.x = x; v.pos.z = z; ok = true; break; }
      }
      if (!ok) { v.pos.x -= f.x * 2; v.pos.z -= f.z * 2; }
      const impact = Math.abs(v.speed);
      v.speed *= -0.05; v.vx = 0; v.vz = 0;
      v.rollV += (Math.random() - 0.5) * 1.1; v.rollV = clamp(v.rollV, -2.0, 2.0);
      if (v === p.vehicle && impact > 10) { this.damagePlayer(Math.min(16, impact * 0.4), 'Столкновение с ограждением'); }
    }
    // buildings (only low altitude road vehicles)
    const r = (v.spec.w || 2) * 0.46 + 0.35;
    for (const c of this.world.colliders) {
      if (v.pos.x < c.minX - r || v.pos.x > c.maxX + r || v.pos.z < c.minZ - r || v.pos.z > c.maxZ + r) continue;
      const qx = clamp(v.pos.x, c.minX, c.maxX), qz = clamp(v.pos.z, c.minZ, c.maxZ);
      let dx = v.pos.x - qx, dz = v.pos.z - qz, d = Math.hypot(dx, dz);
      if (d < 0.0001) {
        // center is inside the collider: push out along nearest face
        const l = v.pos.x - c.minX, rr = c.maxX - v.pos.x, t = v.pos.z - c.minZ, b = c.maxZ - v.pos.z;
        const m = Math.min(l, rr, t, b);
        if (m === l) { dx = -1; dz = 0; } else if (m === rr) { dx = 1; dz = 0; } else if (m === t) { dx = 0; dz = -1; } else { dx = 0; dz = 1; }
        d = 1; v.pos.x = qx + dx * r; v.pos.z = qz + dz * r;
      } else {
        const push = r - d; v.pos.x += dx / d * push; v.pos.z += dz / d * push;
      }
      const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
      const intoWall = f.x * dx + f.z * dz; // pointing away from wall
      const impact = Math.abs(v.speed);
      if (impact > 1.5) {
        // cancel motion into the wall and let the car settle instead of rebounding
        if (intoWall * v.speed < 0) v.speed *= -0.035;
        const sn = (v.vx || 0) * (dx / d) + (v.vz || 0) * (dz / d);
        if (sn < 0) { v.vx -= dx / d * sn; v.vz -= dz / d * sn; }
        v.vx *= 0.55; v.vz *= 0.55;
        // one impact per contact, not every frame of it
        if (this.time - (v.lastDmgT || -99) > 0.5) {
          v.lastDmgT = this.time;
          const isPlayer = v === p.vehicle;
          v.rollV += (Math.random() - 0.5) * Math.min(2.0, impact * 0.1);
          if (isPlayer && impact > 9 && dt > 0) { this.damagePlayer(Math.min(14, impact * 0.3), 'Столкновение со зданием'); v.rollV += 0.9; }
          const scale = isPlayer ? 1 : 0.45;
          v.health -= impact * (v.spec.armored ? 0.6 : 1.1) * scale;
        }
      }
      break;
    }
    // Police barricades are physical police cars, so they collide through the
    // regular car-to-car solver (_vehiclePairs) and can be shoved out of the way.
    if (v.health <= 0 && !v.wrecked) this._wreckCar(v);
  }

  _wreckCar(v) {
    if (!v || v.wrecked) return;
    const wasBarricade = v.isBarricadeCar;
    if (wasBarricade) this._dropBarricadeCar(v.barricadeGroup, v);
    v.wrecked = true; v.health = 5; v.driver = 'none'; v.wreckT = 0; v.sirenOn = false;
    v.speed = 0;
    if (v.faction === 'ally') v.dead = true;
    if (v === this.player.vehicle) { this.toast('Машина уничтожена!'); this.exitVehicle(true); this.damagePlayer(28, 'Взрыв автомобиля'); }
    else if (v.mesh === this.player.vehicle?.mesh) { /* noop */ }
    this.explode(v.pos.clone().add(new THREE.Vector3(0, 1, 0)));
    this.spawnDebris(v.pos.clone().add(new THREE.Vector3(0, 0.85, 0)), [v.spec?.color ?? 0x4a4f53, 0x24282b, 0x9aa0a4], wasBarricade ? 9 : 6, wasBarricade ? 1.15 : 0.9);
    // char the paint
    v.mesh.traverse(o => { if (o.isMesh && o.material && o.material.color && o !== v.mesh) { if (o.material.emissive) return; o.material = o.material.clone(); o.material.color.multiplyScalar(0.12); } });
    if (wasBarricade) {
      this.feed('<b>Патруль:</b> баррикада пробита — патрульная машина разбита и больше не перекрывает дорогу!', true);
      this.toast('Баррикада разрушена');
    } else {
      this.feed('<b>Пожарная служба:</b> возгорание транспортного средства. Будьте осторожны.');
    }
  }

  // A barricade cruiser has been wrecked or towed away: immediately remove its
  // box collider and drop it from the roadblock so the gap becomes passable.
  _dropBarricadeCar(b, v) {
    if (!b) return;
    for (let i = (b.colliders || []).length - 1; i >= 0; i--) {
      const c = b.colliders[i];
      if (!c || (v && c.car !== v)) continue;
      const ci = this.dynamicColliders.indexOf(c);
      if (ci >= 0) this.dynamicColliders.splice(ci, 1);
      b.colliders.splice(i, 1);
    }
    if (v) {
      const vi = (b.cars || []).indexOf(v);
      if (vi >= 0) b.cars.splice(vi, 1);
      v.isBarricadeCar = false; v.barricadeGroup = null;
    }
    if (!b.cars || !b.cars.length) {
      const bi = this.barricades.indexOf(b);
      if (bi >= 0) this.barricades.splice(bi, 1);
    }
  }

  _blinkLightbar(v, dt) {
    if (!v.lightbar) return;
    v.sirenT = (v.sirenT || 0) + dt;
    const on = v.sirenOn !== false;
    const ph = Math.sin(v.sirenT * 13);
    v.lightbar.red.emissiveIntensity = on && ph > 0 ? 2.6 : 0.12;
    v.lightbar.blue.emissiveIntensity = on && ph <= 0 ? 2.6 : 0.12;
  }

  _updateVehicles(dt, t) {
    const p = this.player;
    const list = this.vehicles;
    for (const v of list) {
      if (!v || v.removed || v.isAmbient) continue;
      if (v.kind === 'car') {
        if (v.wrecked) {
          v.speed *= Math.pow(0.02, dt);
          v.rollV += ((v.roll >= 0 ? 1 : -1) * Math.PI * 0.48 - v.roll) * 4 * dt; // settle on its side
          v.rollV *= Math.pow(0.2, dt); v.roll += v.rollV * dt;
          v.turretTurn = 0;
          this._integrateCar(v, dt);
          v.mesh.position.copy(v.pos); v.mesh.rotation.y = v.heading + Math.PI; v.mesh.rotation.z = v.roll;
          this._blinkLightbar(v, dt);
          if (Math.random() < dt * 2.2) this.smokePuff(v.pos);
          continue;
        }
        if (v.overturned) {
          v.speed *= Math.pow(0.05, dt);
          v.roll += (Math.sign(v.roll || 1) * 1.5 - v.roll) * Math.min(1, dt * 3);
          v.rollV *= Math.pow(0.1, dt);
          this._integrateCar(v, dt);
        } else if (v.driver === 'ai') {
          this._trafficUpdate(v, dt, t);
          this._integrateCar(v, dt);
          // traffic cars roll from steering
          const tgtRoll = -v.steer * clamp(Math.abs(v.speed) / 30, 0, 1) * 0.05;
          v.roll += (tgtRoll - v.roll) * Math.min(1, dt * 5);
        } else if (v.driver === 'police') {
          this._policeDrive(v, dt, t);
        } else if (v.driver === 'ally') {
          this._updateAllyGround(v, dt, t);
        } else if (v.driver === 'none') {
          v.speed *= Math.pow(0.16, dt);
          if (Math.abs(v.speed) < 0.06) v.speed = 0;
          const sliding = Math.hypot(v.vx || 0, v.vz || 0) > 0.02 || Math.abs(v.yawV || 0) > 0.005;
          if (Math.abs(v.speed) > 0.02 || sliding) this._integrateCar(v, dt);
          const tgtRoll = 0; v.roll += (tgtRoll - v.roll) * Math.min(1, dt * 5);
          v.steer *= Math.pow(0.05, dt);
        }
        this._collideWorldCar(v, dt);
        if (v.mesh) {
          v.mesh.position.copy(v.pos);
          v.mesh.rotation.y = v.heading + Math.PI;
          v.mesh.rotation.z = v.roll;
        }
        this._blinkLightbar(v, dt);
      } else if (v.kind === 'policeHeli') {
        this._updatePoliceHeli(v, dt, t);
      } else if (v.kind === 'plane' || v.kind === 'heli' || v.kind === 'boat') {
        if (v.driver === 'ally' && v.kind === 'heli') { this._updateAllyHeli(v, dt, t); continue; }
        if (v.driver === 'ally' && v.kind === 'plane') { this._updateAllyJet(v, dt, t); continue; }
        if (v.driver !== 'player') {
          if (v.kind === 'boat') {
            v.pos.y = this.world.waveHeight(v.pos.x, v.pos.z, t) + 0.42;
            v.mesh.position.copy(v.pos);
            v.mesh.rotation.z = Math.sin(t * 1.3 + v.pos.x) * 0.06;
            v.mesh.rotation.x = Math.sin(t * 1.1 + v.pos.z) * 0.04;
          } else {
            const rotor = v.mesh.userData.rotor;
            if (rotor) { rotor.rotation.y += dt * (v.driver === 'police' ? 30 : 0.6); }
            v.mesh.position.copy(v.pos);
            v.mesh.rotation.y = v.heading + Math.PI;
          }
        }
      }
    }
    this._vehiclePairs(dt);
    this._trainCollisions(dt);
    this._cleanupTraffic();
  }

  // Vehicles and heavy objects hitting the train transfer momentum to the
  // consist. A sufficiently violent hit knocks it off the rails.
  _trainCollisions(dt) {
    const tr = this.train;
    if (!tr || tr.derailed) return;
    for (const car of tr.cars) {
      const wp = car.mesh.position;
      for (const v of this.vehicles) {
        if (!v || v.removed || v === tr || v.kind !== 'car' || v.pos.y > 4) continue;
        const dx = v.pos.x - wp.x, dz = v.pos.z - wp.z;
        if (Math.abs(dx) > 14 || Math.abs(dz) > 14) continue;
        const d = Math.hypot(dx, dz);
        const minD = 5.2 + (v.halfW || 1.2);
        if (d >= minD || d < 0.001) continue;
        const nx = dx / d, nz = dz / d, overlap = minD - d;
        v.pos.x += nx * overlap; v.pos.z += nz * overlap;
        const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
        const vn = (f.x * v.speed) * nx + (f.z * v.speed) * nz;
        const closing = -vn + Math.abs(tr.speed) * 0.25;
        if (vn < -2) {
          this._applyVehicleDeltaVel(v, nx * closing * 0.35, nz * closing * 0.35);
          v.speed *= 0.15;
          v.rollV += clamp(clamp((Math.random() - 0.5) * 2, -1, 1) * closing * 0.08, -1.6, 1.6);
          const mass = v.mass || 1;
          if (v === this.player.vehicle) this.damagePlayer(clamp(closing * 0.6 * (mass > 1.5 ? 0.5 : 1), 2, 24), 'Столкновение с поездом');
          if (v.health !== undefined && !v.spec.armored) v.health -= closing * mass * 0.8;
          // heavier, faster machines can derail the train
          tr.stress = (tr.stress || 0) + Math.abs(closing) * mass;
          if (tr.stress > 34 || (mass >= 2.5 && Math.abs(closing) > 13)) {
            tr.stress = 0;
            this._derailTrain('Мощный удар по составу');
          }
        }
      }
    }
  }

  _derailTrain(reason = 'Сход с рельсов') {
    const tr = this.train, p = this.player;
    if (tr.derailed) return;
    tr.derailed = true; tr.derailT = 0; tr.dir = 1;
    this.feed(`<b>ЧП на железной дороге:</b> состав сошёл с рельсов — ${reason.toLowerCase()}!`, true);
    this.toast('Поезд сошёл с рельсов!');
    if (p.vehicle === tr) { this.exitVehicle(true); this.damagePlayer(34, 'Крушение поезда'); }
  }

  _vehiclePairs(dt) {
    const cars = this.vehicles.filter(v => v && !v.removed && v.kind === 'car' && v.pos.y <= 7);
    const p = this.player;
    for (let i = 0; i < cars.length; i++) {
      const a = cars[i];
      for (let j = i + 1; j < cars.length; j++) {
        const b = cars[j];
        const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
        const broad = (a.halfL || 2.5) + (b.halfL || 2.5) + 1;
        if (Math.abs(dx) > broad || Math.abs(dz) > broad) continue;
        // separating-axis test between the two oriented car footprints
        const af = { x: Math.sin(a.heading), z: Math.cos(a.heading) };
        const ar = { x: af.z, z: -af.x };
        const bf = { x: Math.sin(b.heading), z: Math.cos(b.heading) };
        const br = { x: bf.z, z: -bf.x };
        const axes = [af, ar, bf, br];
        let minOverlap = Infinity, nx = 0, nz = 0, separating = false;
        for (const ax of axes) {
          const ra = Math.abs(af.x * ax.x + af.z * ax.z) * a.halfL + Math.abs(ar.x * ax.x + ar.z * ax.z) * a.halfW;
          const rb = Math.abs(bf.x * ax.x + bf.z * ax.z) * b.halfL + Math.abs(br.x * ax.x + br.z * ax.z) * b.halfW;
          const dist = dx * ax.x + dz * ax.z;
          const ov = ra + rb - Math.abs(dist);
          if (ov <= 0) { separating = true; break; }
          if (ov < minOverlap) {
            minOverlap = ov;
            const sgn = dist >= 0 ? 1 : -1;
            nx = ax.x * sgn; nz = ax.z * sgn;
          }
        }
        if (separating || !isFinite(minOverlap)) continue;
        const overlap = Math.min(minOverlap, 1.8);
        const ma = (a.mass || 1) * (a.wrecked ? 2.6 : 1);
        const mb = (b.mass || 1) * (b.wrecked ? 2.6 : 1);
        const invA = 1 / ma, invB = 1 / mb, invSum = invA + invB;
        // Resolve overlap by mass: a heavy vehicle shoulders a light one aside.
        a.pos.x -= nx * overlap * (invA / invSum); a.pos.z -= nz * overlap * (invA / invSum);
        b.pos.x += nx * overlap * (invB / invSum); b.pos.z += nz * overlap * (invB / invSum);
        // Approach speed along the contact normal (including sideways shove).
        const vax = af.x * a.speed + (a.vx || 0), vaz = af.z * a.speed + (a.vz || 0);
        const vbx = bf.x * b.speed + (b.vx || 0), vbz = bf.z * b.speed + (b.vz || 0);
        const closing = (vax - vbx) * nx + (vaz - vbz) * nz;
        if (closing <= 0) continue;
        // Low restitution: sheet metal crumples and absorbs the impact instead of
        // springing back, which keeps multi-car pile-ups calm and readable.
        const e = 0.05;
        const jimp = (1 + e) * closing / invSum;
        const jx = nx * jimp, jz = nz * jimp;
        this._applyVehicleDeltaVel(a, -jx * invA, -jz * invA);
        this._applyVehicleDeltaVel(b, jx * invB, jz * invB);
        // Off-centre hits nudge the cars into a slight yaw instead of a rigid bounce.
        const raX = dx * 0.5, raZ = dz * 0.5;
        const rbX = -dx * 0.5, rbZ = -dz * 0.5;
        const tqA = raZ * (-jx) - raX * (-jz);
        const tqB = rbZ * jx - rbX * jz;
        const inertiaA = Math.max(0.7, ma * 2.6), inertiaB = Math.max(0.7, mb * 2.6);
        a.yawV = clamp((a.yawV || 0) + tqA * invA * 0.5 / inertiaA * 2.2, -1.8, 1.8);
        b.yawV = clamp((b.yawV || 0) + tqB * invB * 0.5 / inertiaB * 2.2, -1.8, 1.8);
        // Impact effects / damage, once per contact rather than every frame.
        const impact = closing;
        const freshHit = this.time - (a.lastPairHit ?? -99) > 0.35 || this.time - (b.lastPairHit ?? -99) > 0.35;
        if (impact > 2.4 && freshHit) {
          a.lastPairHit = b.lastPairHit = this.time;
          const rollA = clamp((Math.random() - 0.5) * impact * 0.07, -1.1, 1.1);
          const rollB = clamp((Math.random() - 0.5) * impact * 0.07, -1.1, 1.1);
          if (!a.wrecked) a.rollV += rollA / Math.max(0.8, a.mass || 1);
          if (!b.wrecked) b.rollV += rollB / Math.max(0.8, b.mass || 1);
          const otherForPlayer = p.vehicle === a ? b : p.vehicle === b ? a : null;
          if (otherForPlayer) {
            const hvy = otherForPlayer.mass || 1;
            const scale = hvy > 3 ? 0.5 : hvy > 1.5 ? 0.75 : 1;
            this.damagePlayer(clamp(impact * 0.34 * scale, 1.2, 20), 'Дорожно-транспортное происшествие');
            if (impact > 8) this.toast('Столкновение!');
            p.flash = Math.max(0.3, Math.min(0.85, impact * 0.05));
          }
          const dmgBase = impact * 0.65;
          if (!a.spec.armored) a.health -= dmgBase * (a.driver === 'player' ? 0.9 : 0.45);
          if (!b.spec.armored) b.health -= dmgBase * (b.driver === 'player' ? 0.9 : 0.45);
          // A roadblock cruiser is meant to be smashed aside: ramming it hard
          // buckles the body far faster than nudging normal traffic.
          if (a.isBarricadeCar) a.health -= impact * 1.35;
          if (b.isBarricadeCar) b.health -= impact * 1.35;
          if (a.health <= 0 && !a.wrecked) this._wreckCar(a);
          if (b.health <= 0 && !b.wrecked) this._wreckCar(b);
        }
      }
    }
  }
  _cleanupTraffic() {
    const p = this.player;
    // burned-out wrecks eventually get towed away
    for (const v of [...this.vehicles]) {
      if (!v || v.removed || v.kind !== 'car' || !v.wrecked) continue;
      v.wreckT = (v.wreckT || 0) + 0.016;
      const d = Math.hypot(v.pos.x - p.pos.x, v.pos.z - p.pos.z);
      if (v.wreckT > 38 || d > 260) {
        this.scene.remove(v.mesh); v.removed = true;
        const i = this.vehicles.indexOf(v); if (i >= 0) this.vehicles.splice(i, 1);
        const pi = this.policeUnits.indexOf(v); if (pi >= 0) this.policeUnits.splice(pi, 1);
      }
    }
    for (const v of this.vehicles) {
      if (!v || v.removed || v.kind !== 'car' || v.driver !== 'ai' || v.wrecked) continue;
      const d = Math.hypot(v.pos.x - p.pos.x, v.pos.z - p.pos.z);
      if (d > 330 || v.pos.y < -5) {
        // recycle far traffic back onto the central grid
        const savedColor = v.color;
        const idx = this.vehicles.indexOf(v);
        this.scene.remove(v.mesh);
        if (idx >= 0) this.vehicles.splice(idx, 1);
        const nv = this._spawnTrafficCar();
        if (nv) nv.color = savedColor;
        return;
      }
    }
  }

  // ------------------------------------------------------------------ police & wanted system
  _planFor(w) {
    const plan = { police: 0, swat: 0, fbi: 0, army: 0, tank: 0, heli: 0, militaryHeli: 0 };
    if (w <= 0) return plan;
    // 1 star is deliberately light: a single cruiser that mostly tries to box you in
    plan.police = w === 1 ? 1 : w === 2 ? 2 : w === 3 ? 2 : w === 4 ? 3 : 4;
    if (w >= 3) plan.swat = w >= 5 ? 2 : 1;
    if (w >= 4) plan.fbi = w >= 6 ? 2 : 1;
    if (w >= 6) plan.army = 2;
    if (w >= 6) plan.tank = 2;
    if (w >= 3) plan.heli = 1;
    if (w >= 6) plan.militaryHeli = 1;
    return plan;
  }

  _roleType(role) {
    return { police: 'police', swat: 'swat', fbi: 'fbi', army: 'humvee', tank: 'army' }[role] || 'police';
  }

  _clearPolice() {
    for (const u of this.policeUnits) {
      if (!u) continue;
      if (u.mesh) this.scene.remove(u.mesh);
      u.removed = true;
      const i = this.vehicles.indexOf(u);
      if (i >= 0) this.vehicles.splice(i, 1);
    }
    this.policeUnits = [];
    this.policeSpawnCd = 0;
  }

  syncPolice() {
    const w = this.player.wanted;
    if (w <= 0) { this._clearPolice(); return; }
    const plan = this._planFor(w);
    const count = { police: 0, swat: 0, fbi: 0, army: 0, tank: 0, heli: 0, militaryHeli: 0 };
    for (const u of this.policeUnits) if (u && !u.removed) count[u.unitRole] = (count[u.unitRole] || 0) + 1;
    // immediate first responders so escalation is felt right away
    const order = ['police', 'police', 'swat', 'fbi', 'army', 'tank', 'heli', 'militaryHeli'];
    for (const role of order) {
      if (this.policeUnits.length >= 14) break;
      if ((count[role] || 0) < plan[role]) {
        this._spawnPoliceUnit(role);
        count[role] = (count[role] || 0) + 1;
        if (this.policeUnits.length >= 4 && role !== 'police') break;
      }
    }
  }

  _spotClear(x, z) {
    return this.world.isLand(x, z) && !this._insideBuilding(x, z, 3.2);
  }

  // Find a road-level point on land at roughly the requested distance from the player,
  // working on any island (not only the central grid).
  _spawnSpot(nearHint, origin = null) {
    const p = this.player;
    const o = origin || p.pos;
    const want = nearHint || (p.wantedDecay > 0.8 ? rand(115, 165) : rand(62, 110));
    let spot = null;
    for (let k = 0; k < 70 && !spot; k++) {
      const ang = Math.random() * Math.PI * 2;
      const r = want + rand(-16, 16);
      const x = o.x + Math.cos(ang) * r, z = o.z + Math.sin(ang) * r;
      if (this._spotClear(x, z) && dist2d({ x, z }, o) > 34) spot = { x, z };
    }
    if (!spot) {
      for (const r of [want, want - 20, want + 20, 45, 30, 20]) {
        for (let a = 0; a < 16 && !spot; a++) {
          const x = o.x + Math.cos(a / 16 * 6.283) * r, z = o.z + Math.sin(a / 16 * 6.283) * r;
          if (r > 8 && this._spotClear(x, z)) spot = { x, z };
        }
        if (spot) break;
      }
    }
    return spot || { x: o.x + 40, z: o.z + 40 };
  }

  // True when a straight corridor in this direction is free of buildings and water.
  _clearAhead(x, z, heading, dist, margin = 2.3) {
    const fx = Math.sin(heading), fz = Math.cos(heading);
    for (const k of [0.4, 0.72, 1]) {
      const px = x + fx * dist * k, pz = z + fz * dist * k;
      if (!this.world.isLand(px, pz) || this._insideBuilding(px, pz, margin)) return false;
    }
    return true;
  }

  _spawnPoliceUnit(role, nearHint = 0) {
    const p = this.player; if (p.wanted <= 0 && role !== 'police') return;
    if (this.policeUnits.length >= 14) return;
    if (role === 'heli' || role === 'militaryHeli') {
      const military = role === 'militaryHeli';
      const mesh = military ? createAttackHeliMesh({ color: 0x5a6047 }) : createHeliMesh(true);
      mesh.rotation.order = 'YXZ';
      const ang = Math.random() * 6.28;
      const base = p.lastKnown || p.pos;
      const u = {
        kind: 'policeHeli', type: military ? 'militaryHeli' : 'policeHeli', mesh, spec: mesh.userData.spec, driver: 'police',
        pos: new THREE.Vector3(base.x + Math.cos(ang) * 90, Math.max(52, p.pos.y + 40), base.z + Math.sin(ang) * 90),
        heading: ang, orbitA: ang, speed: 0, mass: 2.4, radius: 4, halfL: 4, halfW: 2,
        health: military ? 300 : 170, maxHealth: military ? 300 : 170, unitRole: role, wantedAtSpawn: Math.max(1, p.wanted),
        ai: { shootT: rand(1.2, 2.2) }, sirenT: 0, sirenOn: true, lightbar: mesh.userData.lightbar,
        rotorHits: 0, rotorBroken: false, rotorCd: 0
      };
      this.scene.add(mesh); this.vehicles.push(u); this.policeUnits.push(u);
      return u;
    }
    const type = this._roleType(role);
    const origin = p.lastKnown || p.pos;
    const spot = this._spawnSpot(nearHint, origin);
    const heading = Math.atan2(p.pos.x - spot.x, p.pos.z - spot.z);
    const v = this.addVehicle(type, spot.x, spot.z, heading, { driver: 'police' });
    v.unitRole = role; v.wantedAtSpawn = Math.max(1, p.wanted);
    v.ai = { shootT: rand(0.7, 1.8), stuckT: 0, unstickT: 0, unstickSteer: 1, blockT: 0, searchTarget: null, searchAge: 0 };
    v.sirenOn = true;
    const hp = role === 'swat' || role === 'fbi' ? 280 : role === 'army' ? 340 : role === 'tank' ? 640 : 210;
    v.health = hp; v.maxHealth = hp;
    v.speed = role === 'tank' ? 4 : 14;
    v.rotorHits = 0; v.rotorBroken = false;
    this.policeUnits.push(v);
    return v;
  }

  _updatePoliceSpawn(dt) {
    const p = this.player;
    if (p.wanted <= 0 || p.dead) return;
    // clear out wrecked police cars after a while
    for (const u of [...this.policeUnits]) {
      if (!u || u.removed || u.kind === 'policeHeli' || !u.wrecked) continue;
      u.wreckT = (u.wreckT || 0) + dt;
      if (u.wreckT > 18 || dist2d(u.pos, p.pos) > 260) {
        this.scene.remove(u.mesh); u.removed = true;
        const vi = this.vehicles.indexOf(u); if (vi >= 0) this.vehicles.splice(vi, 1);
        const pi = this.policeUnits.indexOf(u); if (pi >= 0) this.policeUnits.splice(pi, 1);
      }
    }
    const plan = this._planFor(p.wanted);
    const units = this.policeUnits.filter(u => u && !u.removed);
    const counts = {};
    // wrecked cruisers are out of action: dispatch sends replacements
    for (const u of units) if (!u.wrecked) counts[u.unitRole] = (counts[u.unitRole] || 0) + 1;
    // remove surplus units when the wanted level drops
    let removedOne = false;
    for (const role of Object.keys(plan)) {
      if ((counts[role] || 0) > plan[role]) {
        const candidates = units.filter(u => u.unitRole === role && u !== p.vehicle);
        if (candidates.length) {
          const far = candidates.sort((a, b) => dist2d(b.pos, p.pos) - dist2d(a.pos, p.pos))[0];
          this.scene.remove(far.mesh); far.removed = true;
          const i = this.vehicles.indexOf(far); if (i >= 0) this.vehicles.splice(i, 1);
          this.policeUnits.splice(this.policeUnits.indexOf(far), 1);
          counts[role]--; removedOne = true;
        }
      }
    }
    // recycle units left far behind
    for (const u of this.policeUnits) {
      if (!u || u.removed || u.kind === 'policeHeli' || u === p.vehicle || u.wrecked) continue;
      if (dist2d(u.pos, p.pos) > 300) {
        const s = this._spawnSpot(rand(70, 120));
        u.pos.set(s.x, 1.085, s.z); u.speed = 0; u.roll = 0; u.rollV = 0; u.steer = 0;
        u.heading = Math.atan2(p.pos.x - s.x, p.pos.z - s.z);
        if (u.ai) { u.ai.stuckT = 0; u.ai.unstickT = 0; u.ai.blockT = 0; }
      }
    }
    this.policeSpawnCd -= dt;
    if (this.policeSpawnCd > 0) return;
    const total = this.policeUnits.length;
    if (total >= Object.values(plan).reduce((a, b) => a + b, 0) || total >= 14) return;
    for (const role of ['police', 'swat', 'fbi', 'army', 'tank', 'heli', 'militaryHeli']) {
      if ((counts[role] || 0) < plan[role]) {
        this._spawnPoliceUnit(role);
        this.policeSpawnCd = 1.15;
        break;
      }
    }
  }

  // Straight line of sight test against static city geometry.
  _lineClear(x1, z1, x2, z2, margin = 0.9) {
    const d = Math.hypot(x2 - x1, z2 - z1);
    const steps = Math.max(3, Math.min(16, Math.ceil(d / 6)));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (this._insideBuilding(x1 + (x2 - x1) * t, z1 + (z2 - z1) * t, margin)) return false;
    }
    return true;
  }

  // Does this unit actually see the suspect right now?
  _unitSees(u) {
    const p = this.player;
    if (p.dead || p.wanted <= 0) return false;
    const range = u.kind === 'policeHeli' ? 85 : 54;
    if (dist2d(u.pos, p.pos) > range) return false;
    if (u.kind !== 'policeHeli' && p.vehicle && (p.vehicle.kind === 'heli' || p.vehicle.kind === 'plane') && p.vehicle.pos.y > 22) return false;
    return this._lineClear(u.pos.x, u.pos.z, p.pos.x, p.pos.z, u.kind === 'policeHeli' ? 0.2 : 1.25);
  }

  _markSeen() {
    const p = this.player;
    p.lastKnown = { x: p.pos.x, z: p.pos.z };
    p.lastSeenAt = this.time;
    p.searchRadius = Math.max(26, 24 + p.wanted * 13);
    p.wantedDecay = 0;
  }

  _searchTargetFor(v, dt) {
    const p = this.player, ai = v.ai;
    const base = p.lastKnown || { x: p.pos.x, z: p.pos.z };
    const radius = Math.max(32, p.searchRadius || 45);
    ai.searchAge = (ai.searchAge || 0) + dt;
    if (!ai.searchTarget || ai.searchAge > 6 || dist2d(v.pos, ai.searchTarget) < 8) {
      let point = null;
      for (let k = 0; k < 18 && !point; k++) {
        const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * radius;
        const x = base.x + Math.cos(a) * r, z = base.z + Math.sin(a) * r;
        if (this._spotClear(x, z)) point = { x, z };
      }
      ai.searchTarget = point || { x: base.x + rand(-radius, radius), z: base.z + rand(-radius, radius) };
      ai.searchAge = 0;
    }
    return ai.searchTarget;
  }

  _nearestHostile(v, maxD = 120) {
    const p = this.player;
    let best = null;
    if (!p.dead) {
      const d = dist2d(v.pos, p.pos);
      if (d < maxD) best = { pos: p.pos, obj: p, isPlayer: true, d };
    }
    for (const a of this.allies) {
      if (!a || a.removed || a.dead || !a.pos) continue;
      const d = dist2d(v.pos, a.pos);
      if (d < maxD && (!best || d < best.d)) best = { pos: a.pos, obj: a, isPlayer: false, d };
    }
    return best;
  }

  _damageAlly(a, amount, reason = '') {
    if (!a || a.dead || a.removed) return;
    a.health -= amount;
    if (a.health <= 0) {
      a.dead = true;
      if (a.mesh) this.scene.remove(a.mesh);
      if (a.kind !== 'infantry') { const i = this.vehicles.indexOf(a); if (i >= 0) this.vehicles.splice(i, 1); }
      this.explode((a.pos || new THREE.Vector3()).clone().add(new THREE.Vector3(0, 1, 0)));
      this.feed(`<b>Союзник потерян:</b> ${a.name || a.spec?.name || 'боец'} уничтожен${reason ? ' (' + reason + ')' : ''}.`, true);
      this.toast('Союзное подразделение уничтожено');
    }
  }

  // ------------------------------------------------------------------ police barricades
  _insideDynamic(x, z, pad = 0) {
    for (const c of this.dynamicColliders) {
      if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) return true;
    }
    return false;
  }

  _spawnBarricade() {
    const p = this.player;
    const heading = p.vehicle ? p.vehicle.heading : p.heading;
    let x = 0, z = 0, ok = false;
    for (const off of [0, 0.5, -0.5, 1.0, -1.0]) {
      const h = heading + off;
      const dist = 42 + rand(0, 26);
      x = p.pos.x + Math.sin(h) * dist; z = p.pos.z + Math.cos(h) * dist;
      if (this._spotClear(x, z) && !this._insideDynamic(x, z, 11) && dist2d({ x, z }, p.pos) > 30) { ok = true; break; }
    }
    if (!ok) return;
    const lateralX = Math.cos(heading), lateralZ = -Math.sin(heading);
    const group = { cars: [], colliders: [], x, z, rot: heading + Math.PI / 2, expires: this.time + 95 };
    // three police cruisers parked broadside across the carriageway; each is a
    // real physical vehicle with its own mass, so impacts push and spin them.
    const offsets = [-4.85, 0, 4.85];
    for (let i = 0; i < offsets.length; i++) {
      const lx = x + lateralX * offsets[i], lz = z + lateralZ * offsets[i];
      if (!this._spotClear(lx, lz)) continue;
      const carHeading = heading + Math.PI / 2 + (i - 1) * 0.04;
      const v = this.addVehicle(i === 1 ? 'police' : (Math.random() < 0.4 ? 'sheriff' : 'police'), lx, lz, carHeading, { driver: 'none' });
      if (!v) continue;
      v.isBarricadeCar = true; v.unitRole = 'barricade'; v.barricadeGroup = group;
      v.sirenOn = true; v.health = v.maxHealth = 175;
      const c = { minX: lx - 3, maxX: lx + 3, minZ: lz - 3, maxZ: lz + 3, barricade: true, car: v };
      this.dynamicColliders.push(c);
      group.cars.push(v); group.colliders.push(c);
    }
    if (!group.cars.length) return;
    const mid = group.cars[Math.floor(group.cars.length / 2)];
    group.x = mid.pos.x; group.z = mid.pos.z; group.rot = mid.heading;
    this.barricades.push(group);
    this.feed('<b>Патруль:</b> перекрывает улицу патрульными машинами. Заслон можно объехать или столкнуть с дороги.', true);
    this.toast('Полиция выставила заслон из машин');
  }

  _removeBarricade(b) {
    if (!b) return;
    for (const c of b.colliders || []) {
      const i = this.dynamicColliders.indexOf(c);
      if (i >= 0) this.dynamicColliders.splice(i, 1);
    }
    for (const v of b.cars || []) {
      if (!v) continue;
      if (v.mesh) this.scene.remove(v.mesh);
      v.removed = true;
      const vi = this.vehicles.indexOf(v);
      if (vi >= 0) this.vehicles.splice(vi, 1);
    }
    b.colliders = []; b.cars = [];
  }

  _clearBarricades() {
    for (const b of this.barricades) this._removeBarricade(b);
    this.barricades.length = 0;
  }

  _updateBarricades(dt) {
    const p = this.player;
    if (p.wanted <= 0) { if (this.barricades.length) this._clearBarricades(); return; }
    this.barricadeCd -= dt;
    if (this.barricadeCd <= 0 && this.barricades.length < 2 && p.wanted >= 2 && !p.dead) {
      this.barricadeCd = rand(18, 30);
      this._spawnBarricade();
    }
    for (let i = this.barricades.length - 1; i >= 0; i--) {
      const b = this.barricades[i];
      const dead = this.time > b.expires;
      // drop references to cruisers that were wrecked and towed away
      if (dead) {
        this._removeBarricade(b);
        this.barricades.splice(i, 1);
        continue;
      }
      // Wrecked or towed cruisers no longer block the street: drop their
      // colliders immediately, leave the burnt hull on the road as a wreck.
      for (let k = b.cars.length - 1; k >= 0; k--) {
        const v = b.cars[k];
        if (!v || v.removed || v.wrecked) this._dropBarricadeCar(b, v);
      }
      if (!this.barricades.includes(b)) continue;
      if (!b.cars.length) {
        this._removeBarricade(b);
        const bi = this.barricades.indexOf(b);
        if (bi >= 0) this.barricades.splice(bi, 1);
        continue;
      }
      for (const v of b.cars) {
        const c = b.colliders.find(c => c.car === v);
        if (c) {
          const ch = Math.cos(v.heading), sh = Math.sin(v.heading);
          const ex = Math.abs(sh) * v.halfL + Math.abs(ch) * v.halfW;
          const ez = Math.abs(ch) * v.halfL + Math.abs(sh) * v.halfW;
          c.minX = v.pos.x - ex; c.maxX = v.pos.x + ex; c.minZ = v.pos.z - ez; c.maxZ = v.pos.z + ez;
        }
      }
      const mid = b.cars[Math.floor(b.cars.length / 2)];
      b.x = mid.pos.x; b.z = mid.pos.z; b.rot = mid.heading;
    }
  }

  // ------------------------------------------------------------------ allied Russian units
  _damageOfficer(o, amount) {
    if (!o || o.removed) return;
    o.health = (o.health ?? 55) - amount;
    if (o.health > 0) return;
    o.removed = true;
    if (o.mesh) this.scene.remove(o.mesh);
    const i = this.officers.indexOf(o);
    if (i >= 0) this.officers.splice(i, 1);
    if (o.car) o.car.officersOut = Math.max(0, (o.car.officersOut || 1) - 1);
    this.feed('<b>Союзники:</b> офицер, пытавшийся вас задержать, остановлен.', true);
    this.toast('Союзники не дали вас задержать');
  }

  _damagePolice(u, amount) {
    if (!u || u.removed || u.wrecked) return;
    const barricade = u.isBarricadeCar;
    u.health = (u.health ?? 150) - amount;
    if (u.health > 0) return;
    if (u.kind === 'policeHeli') {
      this.explode(u.pos.clone());
      this.scene.remove(u.mesh); u.removed = true;
      const i = this.vehicles.indexOf(u); if (i >= 0) this.vehicles.splice(i, 1);
      const pi = this.policeUnits.indexOf(u); if (pi >= 0) this.policeUnits.splice(pi, 1);
    } else {
      this._wreckCar(u);
    }
    const p = this.player;
    if (!barricade) this.feed('<b>Союзники:</b> уничтожен полицейский экипаж. Подкрепление уже в пути.', true);
    if (this.time > this.allyCrimeT) {
      this.allyCrimeT = this.time + 9;
      if (p.wanted > 0 && p.wanted < 6) this.setWanted(p.wanted + 1);
    }
  }

  // Pick the hostile that matters most: one threatening the player first, and
  // only then one close to this ally. Barricade cruisers count as targets too, so
  // the escort can actually shoot a roadblock apart instead of staring at it.
  _allyTarget(v, maxD = 170) {
    const p = this.player;
    const cands = [];
    const consider = (u) => {
      if (!u || u.removed || u.wrecked || !u.pos || u === v) return;
      const ds = dist2d(v.pos, u.pos);
      if (ds > maxD) return;
      const dp = dist2d(u.pos, p.pos);
      let score = dp * 0.62 + ds * 0.38;
      if (u.unitRole === 'heli' || u.unitRole === 'militaryHeli') score += 16;
      if (u.isBarricadeCar) score += 24;
      cands.push({ u, score });
    };
    for (const u of this.policeUnits) consider(u);
    for (const o of this.officers) consider(o);
    for (const b of this.barricades) for (const c of (b.cars || [])) consider(c);
    if (!cands.length) return null;
    cands.sort((a, b) => a.score - b.score);
    // Only run line-of-sight checks on the few best candidates, then prefer a
    // target we can actually shoot. If every corridor is blocked, keep the
    // nearest one and drive around the block.
    for (let i = 0; i < Math.min(5, cands.length); i++) {
      const u = cands[i].u;
      if (this._lineClear(v.pos.x, v.pos.z, u.pos.x, u.pos.z, 1.0)) return u;
    }
    return cands[0].u;
  }

  // Heavy vehicles aim their real turret at the target while the hull manoeuvres.
  _aimAllyTurret(v, target, dt) {
    const turret = v.mesh?.userData?.turret;
    if (!turret) return;
    let want = v.turretYaw || 0;
    if (target) want = wrap(Math.atan2(target.pos.x - v.pos.x, target.pos.z - v.pos.z) - v.heading);
    v.turretYaw = wrap((v.turretYaw || 0) + wrap(want - (v.turretYaw || 0)) * Math.min(1, dt * 3.0));
    turret.rotation.y = v.turretYaw;
  }

  _allyShoot(v, target) {
    if (!target || target.removed || target.wrecked) return;
    const tank = v.type === 't90' || v.type === 'bmd2' || v.type === 'army';
    const btr = v.type === 'btr';
    const from = new THREE.Vector3(v.pos.x, v.pos.y + (v.kind === 'car' ? (tank ? 2.4 : btr ? 2.1 : 1.7) : 1.4), v.pos.z);
    const aim = new THREE.Vector3(target.pos.x, target.pos.y + 1.0, target.pos.z);
    this.spawnTracer(from, aim, 0xffb36a, 0.12);
    if (tank || btr) this.explode(aim.clone());
    const acc = tank ? 0.78 : btr ? 0.66 : 0.55;
    if (Math.random() < acc) {
      const dmg = tank ? rand(45, 80) : btr ? rand(26, 44) : rand(16, 30);
      if (target.kind === 'officer') this._damageOfficer(target, dmg);
      else this._damagePolice(target, dmg);
      if (tank || btr) this.hooks.shake?.(tank ? 0.2 : 0.12);
    }
  }

  callAlly(kind) {
    const p = this.player;
    if (p.dead) return false;
    const item = (this.allyShop || []).find(i => i.id === kind);
    if (!item) return false;
    const cap = this.allyCap || 12;
    if (this.allies.filter(a => a && !a.dead && !a.removed).length >= cap) { this.toast(`Больше ${cap} союзных подразделений одновременно вызвать нельзя`); return false; }
    if (item.price > 0) {
      if (p.cash < item.price) { this.toast(`Недостаточно средств: нужно $${item.price}`); return false; }
      p.cash -= item.price;
    }
    this._spawnAlly(kind);
    this.toast(`Вызвано подразделение: ${item.name} · ${item.price > 0 ? '$' + item.price : 'бесплатно'}`);
    this.feed(`<b>Командир:</b> ${item.name} выдвигается на позицию. Огонь только по полиции и её технике.`, true);
    if (p.wanted === 0) this.crime(1, 'незаконное вооружённое формирование', true);
    return true;
  }

  _spawnAlly(kind) {
    const p = this.player;
    if (kind === 'infantry') {
      let x = p.pos.x + 6, z = p.pos.z + 6;
      for (let k = 0; k < 20; k++) {
        const a = Math.random() * Math.PI * 2, r = rand(7, 13);
        const nx = p.pos.x + Math.cos(a) * r, nz = p.pos.z + Math.sin(a) * r;
        if (this.world.isLand(nx, nz) && !this._insideBuilding(nx, nz, 0.8)) { x = nx; z = nz; break; }
      }
      const mesh = createHuman({ jacket: 0x4c5a3b, pants: 0x39412e, skin: pick(SKINS), hair: 0x1b1b18, shoes: 0x1d1d1a });
      const rifle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.05), new THREE.MeshStandardMaterial({ color: 0x1b1d1b, roughness: 0.62, metalness: 0.3 }));
      rifle.position.set(0.34, 1.28, 0.28); rifle.rotation.x = -0.12; mesh.add(rifle);
      const a = { kind: 'infantry', type: 'infantry', mesh, pos: new THREE.Vector3(x, GROUND_Y, z), heading: p.heading, speed: 4.2,
        health: 90, maxHealth: 90, dead: false, removed: false, name: 'Пехота', shootCd: rand(0.6, 1.4), faction: 'ally' };
      mesh.position.copy(a.pos); mesh.rotation.y = a.heading; this.scene.add(mesh); this.allies.push(a);
      return a;
    }
    const isAir = kind === 'ka52' || kind === 'su24';
    let x, z;
    if (isAir) {
      x = p.pos.x + rand(-35, 35); z = p.pos.z + rand(-35, 35);
      if (!this.world.isLand(x, z)) { x = p.pos.x; z = p.pos.z; }
    } else {
      const spot = this._spawnSpot(rand(24, 38), p.pos);
      x = spot.x; z = spot.z;
    }
    let v;
    if (kind === 'ka52') {
      const mesh = createAttackHeliMesh(); mesh.rotation.order = 'YXZ';
      v = { kind: 'heli', type: 'ka52', mesh, spec: mesh.userData.spec, driver: 'ally', faction: 'ally',
        pos: new THREE.Vector3(x, 36, z), heading: p.heading, speed: 0, vy: 0, mass: 2.4,
        health: 280, maxHealth: 280, dead: false, removed: false, name: 'Ка-52 «Аллигатор»',
        ai: { shootT: rand(1, 2), orbitA: Math.random() * 6.28 }, rotorHits: 0, rotorBroken: false, rotorCd: 0 };
      this.scene.add(mesh); this.vehicles.push(v);
    } else if (kind === 'su24') {
      const mesh = createJetMesh(); mesh.rotation.order = 'YXZ';
      v = { kind: 'plane', type: 'su24', mesh, spec: mesh.userData.spec, driver: 'ally', faction: 'ally',
        pos: new THREE.Vector3(x, 62, z), heading: p.heading, speed: 52, vy: 0, mass: 4,
        health: 300, maxHealth: 300, dead: false, removed: false, name: 'Су-24М',
        ai: { shootT: rand(1.5, 2.5), orbitA: Math.random() * 6.28 } };
      this.scene.add(mesh); this.vehicles.push(v);
    } else {
      const type = kind === 'tiger' ? 'gazTiger' : kind === 'btr' ? 'btr' : kind === 'bmd' ? 'bmd2' : 't90';
      v = this.addVehicle(type, x, z, Math.atan2(p.pos.x - x, p.pos.z - z), { driver: 'ally' });
      v.faction = 'ally'; v.unitRole = 'ally'; v.dead = false; v.name = v.spec.name;
      v.health = v.maxHealth = kind === 'tiger' ? 260 : kind === 'btr' ? 380 : kind === 'bmd' ? 340 : 520;
      v.ai = { shootT: rand(0.8, 1.6) };
    }
    this.allies.push(v);
    return v;
  }

  _updateAllies(dt, t) {
    const p = this.player;
    for (let i = this.allies.length - 1; i >= 0; i--) {
      const a = this.allies[i];
      if (!a) { this.allies.splice(i, 1); continue; }
      if (a.dead || a.removed) { this.allies.splice(i, 1); continue; }
      if (a.kind !== 'infantry') continue;
      const target = this._allyTarget(a, 130);
      a.shootCd -= dt;
      let tx, tz;
      if (target) { tx = target.pos.x; tz = target.pos.z; }
      else { tx = p.pos.x; tz = p.pos.z; }
      const dx = tx - a.pos.x, dz = tz - a.pos.z, d = Math.hypot(dx, dz);
      const stop = target ? 18 : 9;
      if (d > stop) {
        const nx = a.pos.x + dx / d * a.speed * dt, nz = a.pos.z + dz / d * a.speed * dt;
        if (this.world.isLand(nx, nz) && !this._insideBuilding(nx, nz, 0.5) && !this._insideDynamic(nx, nz, 0.3)) { a.pos.x = nx; a.pos.z = nz; }
        a.heading += wrap(Math.atan2(dx, dz) - a.heading) * Math.min(1, dt * 9);
        animateHuman(a.mesh, dt, true, d > 25, 1, { speed: a.speed });
      } else {
        a.heading += wrap(Math.atan2(dx, dz) - a.heading) * Math.min(1, dt * 7);
        animateHuman(a.mesh, dt, false, false, 1, { speed: 0 });
      }
      a.mesh.position.copy(a.pos); a.mesh.rotation.y = a.heading;
      if (target && d < 95 && a.shootCd <= 0 && this._lineClear(a.pos.x, a.pos.z, target.pos.x, target.pos.z, 0.8)) {
        a.shootCd = rand(1.0, 1.8);
        this._allyShoot(a, target);
      }
    }
  }

  _updateAllyGround(v, dt, t) {
    const p = this.player;
    const heavy = v.type === 't90' || v.type === 'bmd2';
    const btr = v.type === 'btr';
    const target = this._allyTarget(v, heavy ? 145 : btr ? 125 : 110);
    this._aimAllyTurret(v, target, dt);
    let tx, tz, stop;
    if (target) {
      const threat = dist2d(target.pos, p.pos);
      if (threat < 58) {
        // Bodyguard mode: stand between the suspect and the player, not on top
        // of either of them, so incoming fire is drawn away from the player.
        const ax = p.pos.x - target.pos.x, az = p.pos.z - target.pos.z;
        const ad = Math.hypot(ax, az) || 1;
        tx = p.pos.x - ax / ad * 11; tz = p.pos.z - az / ad * 11;
        stop = heavy ? 12 : 7;
      } else {
        tx = target.pos.x; tz = target.pos.z;
        stop = heavy ? 30 : btr ? 22 : 17;
      }
    } else {
      // Escort slot behind-left of the player so the unit visibly guards him.
      const fx = Math.sin(p.heading), fz = Math.cos(p.heading);
      tx = p.pos.x - fx * 10 + fz * 7;
      tz = p.pos.z - fz * 10 - fx * 7;
      if (!this.world.isLand(tx, tz)) { tx = p.pos.x - fx * 8; tz = p.pos.z - fz * 8; }
      stop = 3.6;
    }
    const dx = tx - v.pos.x, dz = tz - v.pos.z, dist = Math.hypot(dx, dz);
    const desired = Math.atan2(dx, dz);
    let targetHeading = desired;
    if (!this._clearAhead(v.pos.x, v.pos.z, desired, Math.min(dist + 2, 18), 2.4)) {
      for (const off of [0.5, -0.5, 1.0, -1.0, 1.6, -1.6]) {
        if (this._clearAhead(v.pos.x, v.pos.z, desired + off, 14, 2.2)) { targetHeading = desired + off; break; }
      }
    }
    const err = wrap(targetHeading - v.heading);
    let throttle = 1, brake = false;
    let steer = -clamp(err * 2.0, -1, 1);
    if (Math.abs(err) > 0.9) throttle = 0.5;
    if (dist < stop + Math.abs(v.speed) * 0.4) { throttle = 0; brake = Math.abs(v.speed) > 2.5; steer *= 0.3; }
    this._driveCar(v, dt, throttle, steer, brake);
    v.ai = v.ai || {};
    v.ai.shootT = (v.ai.shootT || 0) - dt;
    if (!target) return;
    const tdist = dist2d(v.pos, target.pos);
    const range = heavy ? 108 : btr ? 88 : 66;
    if (v.ai.shootT <= 0 && tdist < range && this._lineClear(v.pos.x, v.pos.z, target.pos.x, target.pos.z, 1.0)) {
      v.ai.shootT = heavy ? rand(1.9, 2.9) : btr ? rand(1.1, 1.8) : rand(0.9, 1.5);
      this._allyShoot(v, target);
    }
  }

  _updateAllyHeli(v, dt, t) {
    const p = this.player;
    if (v.rotorBroken) {
      v.rotorFallT = (v.rotorFallT || 0) + dt;
      v.pos.y -= (6 + v.rotorFallT * 10) * dt;
      v.mesh.position.copy(v.pos); v.mesh.rotation.z += dt * 1.7;
      const ground = this.world.isLand(v.pos.x, v.pos.z) ? 1.1 : 0.3;
      if (v.pos.y <= ground + 1) { this.explode(v.pos.clone()); this.scene.remove(v.mesh); v.removed = true; v.dead = true; }
      return;
    }
    const target = this._allyTarget(v, 190);
    const anchor = target ? target.pos : p.pos;
    v.ai.orbitA += dt * 0.55;
    const R = target ? 38 : 28;
    const desired = { x: anchor.x + Math.cos(v.ai.orbitA) * R, z: anchor.z + Math.sin(v.ai.orbitA) * R, y: (target ? Math.max(32, target.pos.y + 31) : 35) + Math.sin(t * 0.8) * 2 };
    const k = Math.min(1, dt * 1.3);
    v.pos.x += (desired.x - v.pos.x) * k; v.pos.z += (desired.z - v.pos.z) * k; v.pos.y += (desired.y - v.pos.y) * k;
    v.heading = Math.atan2(anchor.x - v.pos.x, anchor.z - v.pos.z);
    v.mesh.position.copy(v.pos); v.mesh.rotation.y = v.heading + Math.PI;
    v.mesh.rotation.x = -0.1; v.mesh.rotation.z = 0.12;
    if (v.mesh.userData.rotor) v.mesh.userData.rotor.rotation.y += dt * 36;
    if (v.mesh.userData.rotor2) v.mesh.userData.rotor2.rotation.y -= dt * 34;
    this._checkRotor(v, dt);
    v.ai.shootT -= dt;
    if (target && v.ai.shootT <= 0 && dist2d(v.pos, target.pos) < 88) { v.ai.shootT = rand(0.9, 1.7); this._allyShoot(v, target); }
  }

  _updateAllyJet(v, dt, t) {
    const p = this.player;
    const target = this._allyTarget(v, 220);
    const anchor = target ? target.pos : p.pos;
    v.ai.orbitA += dt * 0.32;
    const R = 95;
    const desired = { x: anchor.x + Math.cos(v.ai.orbitA) * R, z: anchor.z + Math.sin(v.ai.orbitA) * R, y: 58 + Math.sin(t * 0.4) * 6 };
    const k = Math.min(1, dt * 1.6);
    v.pos.x += (desired.x - v.pos.x) * k; v.pos.z += (desired.z - v.pos.z) * k; v.pos.y += (desired.y - v.pos.y) * k;
    v.heading = Math.atan2(desired.x - v.pos.x, desired.z - v.pos.z);
    v.mesh.position.copy(v.pos); v.mesh.rotation.y = v.heading + Math.PI;
    v.mesh.rotation.x = -0.1; v.mesh.rotation.z = -0.35;
    v.ai.shootT -= dt;
    if (target && v.ai.shootT <= 0 && dist2d(v.pos, target.pos) < 200) { v.ai.shootT = rand(1.4, 2.4); this._allyShoot(v, target); }
  }

  _policeShoot(v, dist, target) {
    const p = this.player;
    const tank = v.type === 'army';
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    const from = new THREE.Vector3(v.pos.x + f.x * (tank ? 2.5 : 1.0), v.pos.y + (tank ? 2.2 : 1.45), v.pos.z + f.z * (tank ? 2.5 : 1.0));
    const isPlayer = !target || target.isPlayer;
    const tpos = isPlayer ? p.pos : target.pos;
    const aim = new THREE.Vector3(tpos.x, (isPlayer ? p.pos.y : tpos.y) + 1.25, tpos.z);
    const acc = tank ? 0.34 : clamp(0.46 - dist * 0.004 + ((isPlayer && p.vehicle) ? -0.08 : 0.04), 0.16, 0.5);
    const hit = Math.random() < acc;
    if (hit) {
      if (tank) {
        this.spawnTracer(from, aim, 0xffe08a, 0.16);
        this.spawnTracer(from, aim, 0xffb347, 0.22);
        this.explode(aim.clone());
        if (isPlayer) this.damagePlayer(clamp(26 + (p.vehicle ? 12 : 0), 0, 42), 'Выстрел из танка');
        else this._damageAlly(target.obj, 44, 'огонь танка');
        this.hooks.shake?.(0.5);
      } else {
        this.spawnTracer(from, aim, 0xffe6a0);
        const dmg = rand(3, 6.5) * (v.unitRole === 'swat' || v.unitRole === 'fbi' || v.unitRole === 'army' ? 1.15 : 1);
        if (isPlayer) this.damagePlayer(dmg, `Огонь ${v.spec.name}`);
        else this._damageAlly(target.obj, dmg * 1.4, `огонь ${v.spec.name}`);
      }
      if (this.time > (this._lastHitToast || 0)) {
        this._lastHitToast = this.time + 4;
        this.feed('<b>Патруль:</b> открыт огонь на поражение! Подозреваемый вооружён и опасен.', true);
      }
    } else {
      const miss = aim.clone().add(new THREE.Vector3(rand(-3.2, 3.2), rand(-1, 2.2), rand(-3.2, 3.2)));
      this.spawnTracer(from, miss, 0xffe6a0);
    }
  }

  _policeDrive(v, dt, t) {
    const p = this.player;
    const ai = v.ai || (v.ai = { shootT: 1, stuckT: 0, unstickT: 0, unstickSteer: 1, blockT: 0, searchTarget: null, searchAge: 0 });
    if (v.parkedT > 0) {
      // crew is dismounting: hold the cruiser on the handbrake with lights going
      v.parkedT -= dt;
      this._driveCar(v, dt, 0, 0, true);
      v.sirenOn = true;
      this._blinkLightbar(v, dt);
      return;
    }
    if (p.dead && !this.allies.some(a => a && !a.dead && !a.removed)) { this._driveCar(v, dt, 0, 0, true); this._blinkLightbar(v, dt); return; }
    // target selection: only chase what the crew can actually see; otherwise search the circle
    let target = null;
    if (this._unitSees(v)) {
      this._markSeen();
      target = { pos: p.pos, obj: p, isPlayer: true };
    } else {
      const hostile = this._nearestHostile(v, 75);
      if (hostile && !hostile.isPlayer && this._lineClear(v.pos.x, v.pos.z, hostile.pos.x, hostile.pos.z, 1.0)) target = hostile;
    }
    const searching = !target;
    if (searching) target = { pos: this._searchTargetFor(v, dt), search: true };
    const dx = target.pos.x - v.pos.x, dz = target.pos.z - v.pos.z, dist = Math.hypot(dx, dz);
    const desired = Math.atan2(dx, dz);
    const tank = v.type === 'army';
    if (ai.unstickT > 0) {
      ai.unstickT -= dt;
      this._driveCar(v, dt, -1, ai.unstickSteer, false);
      this._blinkLightbar(v, dt);
      return;
    }
    const sp = Math.abs(v.speed);
    if (sp < 1.2) ai.stuckT += dt; else ai.stuckT = Math.max(0, ai.stuckT - dt * 0.8);
    if (ai.stuckT > 1.1 && dist > 11) {
      ai.blockT = (ai.blockT || 0) + 1;
      ai.stuckT = 0;
      if (ai.blockT >= 3) {
        // boxed in by traffic or geometry: dispatch sends the crew to a clear street nearby
        const s = this._spawnSpot(clamp(dist * 0.55, 38, 75), p.lastKnown || p.pos);
        v.pos.set(s.x, 1.085, s.z); v.speed = 0; v.roll = 0; v.rollV = 0; v.steer = 0;
        v.heading = Math.atan2(target.pos.x - s.x, target.pos.z - s.z);
        ai.blockT = 0;
        ai.unstickT = 0;
        ai.searchTarget = null;
      } else {
        ai.unstickT = rand(0.8, 1.25);
        ai.unstickSteer = Math.random() < 0.5 ? 1 : -1;
      }
    }
    // steering target: straight at the target when the corridor is clear, else slide around obstacles
    let targetHeading = null;
    const look = clamp(9 + sp * 0.55, 9, 20);
    if (this._clearAhead(v.pos.x, v.pos.z, desired, Math.min(dist + 2.5, look), 2.3)) {
      targetHeading = desired;
    } else {
      const base = sp > 2.5 ? v.heading : desired;
      const offsets = [0.38, -0.38, 0.78, -0.78, 1.2, -1.2, 1.65, -1.65, 2.2, -2.2];
      for (const off of offsets) {
        const h = base + off;
        if (this._clearAhead(v.pos.x, v.pos.z, h, look, 2.3)) { targetHeading = h; break; }
      }
      if (targetHeading === null) {
        for (let a = 1; a < 12; a++) {
          const h = base + (a % 2 ? 1 : -1) * Math.ceil(a / 2) * Math.PI / 6;
          if (this._clearAhead(v.pos.x, v.pos.z, h, 6.5, 1.9)) { targetHeading = h; break; }
        }
      }
      if (targetHeading === null) targetHeading = base + Math.PI;
    }
    const err = wrap(targetHeading - v.heading);
    // _driveCar steers as heading -= steerArg*... so negate the error to turn toward the target
    let throttle = searching ? 0.75 : 1, brake = false;
    let steer = -clamp(err * 2.0, -1, 1);
    if (Math.abs(err) > 0.9) throttle = searching ? 0.45 : 0.55;
    if (Math.abs(err) > 1.75) { throttle = sp > 8 ? -0.5 : 0.35; brake = sp > 14; }
    if (searching) {
      if (dist < 14) { throttle = 0; brake = sp > 3; }
    } else {
      const onFoot = target.isPlayer && !p.vehicle;
      const stopDist = tank ? 34 : onFoot ? (p.wanted <= 2 ? 6.2 : 13) : 4.5;
      if (!tank && dist < stopDist + sp * 0.45) {
        if (sp > 10) throttle = -1; else if (sp > 3.5) { throttle = 0; brake = true; } else throttle = 0;
        if (dist < stopDist - 0.6) throttle = sp > 0.5 ? -0.7 : 0;
        brake = brake || (dist < stopDist + 1.2 && sp > 2.2);
        steer *= 0.4;
      }
      if (tank && dist < 46 && sp > 4) { throttle = -1; brake = false; }
    }
    if (!target.search) {
      ai.shootT -= dt;
      const canShoot = target.isPlayer ? (p.wanted >= 2 || v.wantedAtSpawn >= 2) : true;
      const range = tank ? 68 : 34;
      const minR = tank ? 20 : 6;
      // ground units cannot hit a suspect flying high above them
      const targetAlt = target.isPlayer && p.vehicle && (p.vehicle.kind === 'heli' || p.vehicle.kind === 'plane') ? p.vehicle.pos.y : 0;
      if (canShoot && dist < range && dist > minR && ai.shootT <= 0 && targetAlt < 16) {
        ai.shootT = tank ? rand(3.6, 4.8) : rand(1.4, 2.2) / (1 + (p.wanted - 1) * 0.06);
        this._policeShoot(v, dist, target);
      }
    }
    this._driveCar(v, dt, throttle, steer, brake);
    v.sirenOn = true;
    this._blinkLightbar(v, dt);
  }

  // Rotor blades are physical: clipping a building, vehicle or the ground twice
  // destroys them, and a helicopter without rotors falls out of the sky.
  _checkRotor(v, dt) {
    if (!v || v.rotorBroken || !v.mesh?.userData?.rotor) return;
    v.rotorCd = (v.rotorCd || 0) - dt;
    if (v.rotorCd > 0) return;
    v.rotorCd = 0.1;
    const y = v.pos.y + (v.mesh.userData.rotorY || 2.9);
    const rad = (v.mesh.userData.rotorRadius || 5.2) * 0.47;
    let hit = null;
    for (const c of this.world.colliders) {
      if (y > c.h + 1.4) continue;
      const qx = clamp(v.pos.x, c.minX, c.maxX), qz = clamp(v.pos.z, c.minZ, c.maxZ);
      if (Math.hypot(v.pos.x - qx, v.pos.z - qz) < rad) { hit = 'building'; break; }
    }
    if (!hit) for (const o of this.vehicles) {
      if (o === v || o.removed || !o.pos || o.kind === 'policeHeli' || o.kind === 'heli' || o.kind === 'plane') continue;
      if (Math.abs((o.pos.y + 1.1) - y) > 3.4) continue;
      if (dist2d(v.pos, o.pos) < rad + (o.halfW || 1.4)) { hit = 'vehicle'; break; }
    }
    if (!hit) for (const b of this.barricades) {
      if (!b || b.removed) continue;
      for (const c of (b.cars || [])) {
        if (!c || c.removed) continue;
        if (Math.abs(y - 1.4) < 2.5 && dist2d(v.pos, c.pos) < rad + c.halfL * 0.72) { hit = 'barricade'; break; }
      }
      if (hit) break;
    }
    if (!hit) {
      const ground = this.world.isLand(v.pos.x, v.pos.z) ? 1.1 : 0.3;
      if (y < ground + 1.05) hit = 'ground';
    }
    if (hit) {
      v.rotorHits = (v.rotorHits || 0) + 1;
      v.rotorCd = 0.45;
      const from = new THREE.Vector3(v.pos.x, y, v.pos.z);
      this.spawnTracer(from, from.clone().add(new THREE.Vector3(rand(-2.4, 2.4), rand(0, 1.2), rand(-2.4, 2.4))), 0xffd27a, 0.16);
      if (v.rotorHits >= 2) this._breakRotor(v);
      else if (v === this.player.vehicle) this.toast('Лопасти задели препятствие! Ещё удар — и вертолёт рухнет');
    }
  }

  _breakRotor(v) {
    if (v.rotorBroken) return;
    v.rotorBroken = true; v.rotorFallT = 0;
    const ud = v.mesh.userData;
    for (const r of [ud.rotor, ud.rotor2, ud.tailRotor]) if (r) r.visible = false;
    this.explode(new THREE.Vector3(v.pos.x, v.pos.y + 3, v.pos.z));
    v.health = Math.min(v.health ?? 100, 30);
    if (v === this.player.vehicle) {
      this.damagePlayer(30, 'Разрушены лопасти вертолёта');
      this.toast('Лопасти разрушены! Вертолёт падает');
      this.feed('<b>Очевидец:</b> у вертолёта оторвало лопасти, машина теряет высоту!', true);
    } else {
      this.feed('<b>Патруль:</b> вертолёт получил повреждение несущего винта и падает.', true);
    }
  }

  _updatePoliceHeli(v, dt, t) {
    const p = this.player, ai = v.ai;
    if (v.rotorBroken) {
      v.rotorFallT = (v.rotorFallT || 0) + dt;
      v.pos.y -= (5 + v.rotorFallT * 9) * dt;
      v.pos.x += Math.sin(v.heading) * 4 * dt; v.pos.z += Math.cos(v.heading) * 4 * dt;
      v.mesh.rotation.z += dt * 1.8; v.mesh.rotation.x += dt * 0.9;
      v.mesh.position.copy(v.pos);
      const ground = this.world.isLand(v.pos.x, v.pos.z) ? 1.1 : 0.3;
      if (v.pos.y <= ground + 1.0) {
        this.explode(v.pos.clone()); this.hooks.shake?.(0.45);
        this.scene.remove(v.mesh); v.removed = true;
        const i = this.vehicles.indexOf(v); if (i >= 0) this.vehicles.splice(i, 1);
        const pi = this.policeUnits.indexOf(v); if (pi >= 0) this.policeUnits.splice(pi, 1);
      }
      return;
    }
    // look for the suspect or a hostile ally; otherwise sweep the last known area
    let target = null;
    if (this._unitSees(v)) { this._markSeen(); target = { pos: p.pos, isPlayer: true, obj: p }; }
    else {
      const h = this._nearestHostile(v, 110);
      if (h && !h.isPlayer && this._lineClear(v.pos.x, v.pos.z, h.pos.x, h.pos.z, 0.2)) target = h;
    }
    const anchor = target ? target.pos : (p.lastKnown || p.pos);
    v.orbitA += dt * (target ? 0.55 : 0.3);
    const R = target ? 40 : Math.max(36, Math.min(90, (p.searchRadius || 60) * 0.8));
    const alt = Math.min(240, Math.max(target ? 38 : 46, p.pos.y + 30));
    const desired = { x: anchor.x + Math.cos(v.orbitA) * R, z: anchor.z + Math.sin(v.orbitA) * R, y: alt + Math.sin(t * 0.6) * 3 };
    const k = Math.min(1, dt * 1.1);
    v.pos.x += (desired.x - v.pos.x) * k; v.pos.z += (desired.z - v.pos.z) * k; v.pos.y += (desired.y - v.pos.y) * k;
    const lx = anchor.x - v.pos.x, lz = anchor.z - v.pos.z;
    v.heading = Math.atan2(lx, lz);
    v.mesh.position.copy(v.pos);
    v.mesh.rotation.y = v.heading + Math.PI;
    v.mesh.rotation.x = -0.12; v.mesh.rotation.z = 0.16;
    if (v.mesh.userData.rotor) v.mesh.userData.rotor.rotation.y += dt * 36;
    if (v.mesh.userData.rotor2) v.mesh.userData.rotor2.rotation.y -= dt * 34;
    if (v.mesh.userData.tailRotor) v.mesh.userData.tailRotor.rotation.x += dt * 44;
    this._blinkLightbar(v, dt);
    this._checkRotor(v, dt);
    // spotlight cone under the helicopter
    if (!v.cone) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(5.5, 26, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide }));
      cone.position.set(0, -13, 0); v.mesh.add(cone); v.cone = cone;
    }
    ai.shootT -= dt;
    const dist = target ? Math.hypot(target.pos.x - v.pos.x, target.pos.z - v.pos.z) : 999;
    if (target && ai.shootT <= 0 && dist < 58 && (target.isPlayer ? p.wanted >= 3 : true)) {
      ai.shootT = rand(2.0, 3.0);
      const from = v.pos.clone(); from.y -= 1.0;
      const aim = new THREE.Vector3(target.pos.x, target.pos.y + 1.2, target.pos.z);
      if (Math.random() < 0.30) {
        this.spawnTracer(from, aim, 0xfff0b0);
        if (target.isPlayer) this.damagePlayer(rand(4, 7), 'Полицейский вертолёт');
        else this._damageAlly(target.obj, rand(5, 9), 'огонь вертолёта');
      } else this.spawnTracer(from, aim.clone().add(new THREE.Vector3(rand(-4, 4), rand(-2, 2), rand(-4, 4))), 0xfff0b0);
    }
  }

  // ------------------------------------------------------------------ on-foot arrest
  // Police officers must pull up, get out of the cruiser and walk right up to
  // the suspect. If the suspect stays next to an officer for 10 seconds, they cuff him.
  _removeOfficer(o) {
    if (!o) return;
    if (o.mesh) this.scene.remove(o.mesh);
    o.removed = true;
    if (o.car) o.car.officersOut = Math.max(0, (o.car.officersOut || 1) - 1);
  }

  _clearOfficers() {
    for (const o of this.officers) if (o && o.mesh) this.scene.remove(o.mesh);
    for (const o of this.officers) if (o && o.car) o.car.officersOut = 0;
    this.officers.length = 0;
  }

  _spawnOfficer(car) {
    if (!car || car.wrecked || car.removed) return null;
    car.officersOut = (car.officersOut || 0) + 1;
    const mesh = createHuman({
      jacket: 0x1d2c49, pants: 0x151b27, skin: pick(SKINS), hair: 0x161616, shoes: 0x111111
    });
    // peaked cap and a duty vest make the officer easy to tell apart from civilians
    const capMat = new THREE.MeshStandardMaterial({ color: 0x18233a, roughness: 0.75, metalness: 0.05 });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.15, 10), capMat);
    cap.position.set(0, 1.72, 0); mesh.add(cap);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 0.2), capMat);
    brim.position.set(0, 1.65, 0.17); mesh.add(brim);
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.03), new THREE.MeshStandardMaterial({ color: 0xd9b84a, roughness: 0.35, metalness: 0.8 }));
    badge.position.set(0.19, 1.28, 0.17); mesh.add(badge);
    const fx = Math.sin(car.heading), fz = Math.cos(car.heading);
    const sides = Math.random() < 0.5 ? [1, -1] : [-1, 1];
    let x = car.pos.x + fz * sides[0] * 1.9, z = car.pos.z - fx * sides[0] * 1.9;
    const badSpot = (px, pz) => !this.world.isLand(px, pz) || this._insideBuilding(px, pz, 0.65) || this._insideDynamic(px, pz, 0.35);
    if (badSpot(x, z)) {
      let found = false;
      for (const sd of sides) {
        const px = car.pos.x + fz * sd * 1.9, pz = car.pos.z - fx * sd * 1.9;
        if (!badSpot(px, pz)) { x = px; z = pz; found = true; break; }
      }
      if (!found) {
        const px = car.pos.x - fx * (car.halfL + 1.2), pz = car.pos.z - fz * (car.halfL + 1.2);
        if (!badSpot(px, pz)) { x = px; z = pz; }
      }
    }
    car.parkedT = Math.max(car.parkedT || 0, 2.6);
    const o = {
      mesh, kind: 'officer', car, pos: new THREE.Vector3(x, GROUND_Y, z),
      heading: car.heading, speed: 0, spawnT: this.time, noticeT: 0, removed: false, nearT: 0,
      health: 55, maxHealth: 55
    };
    mesh.position.copy(o.pos); mesh.rotation.y = o.heading;
    this.scene.add(mesh);
    this.officers.push(o);
    return o;
  }

  _updateArrest(dt) {
    const p = this.player;
    // clean up officers whose cruiser is gone or who are too far away
    for (let i = this.officers.length - 1; i >= 0; i--) {
      const o = this.officers[i];
      if (!o || o.removed) { this.officers.splice(i, 1); continue; }
      const car = o.car;
      const carGone = !car || car.removed || car.wrecked || !this.policeUnits.includes(car);
      if (carGone || p.dead || p.wanted <= 0 || dist2d(o.pos, p.pos) > 110) {
        this._removeOfficer(o); this.officers.splice(i, 1);
      }
    }
    if (p.dead || p.wanted <= 0) { p.arrestT = 0; p.arrestBy = null; return; }

    // dispatch officers out of cruisers that have stopped near the suspect.
    // They also dismount when the player is sitting in a parked/slow car, so the
    // crew is visibly on foot during normal play as well as on-foot standoffs.
    const canDismount = !p.vehicle || Math.abs(p.vehicle.speed || 0) < 2.2;
    if (canDismount) {
      for (const u of this.policeUnits) {
        if (!u || u.removed || u.wrecked || u.kind !== 'car' || u.faction === 'ally') continue;
        if (u.unitRole !== 'police' && u.unitRole !== 'swat' && u.unitRole !== 'fbi') continue;
        if (u.officersOut >= 2) continue;
        const d = dist2d(u.pos, p.pos);
        if (d > 48 || d < 1.5) continue;
        if (Math.abs(u.speed) > 5.4) continue;
        u.officerCd = (u.officerCd ?? rand(0.6, 1.4)) - dt;
        if (u.officerCd <= 0) {
          u.officerCd = rand(2.6, 3.8);
          const o = this._spawnOfficer(u);
          if (o && this.time > (this._lastCuffToast || 0)) {
            this._lastCuffToast = this.time + 12;
            this.feed('<b>Офицер LCPD:</b> «Стоять! Руки за спину, вы задержаны!» Подойдите и не двигайтесь — или уходите.', true);
            this.toast('Полицейский вышел из машины и идёт к вам');
          }
        }
      }
    } else {
      for (const u of this.policeUnits) if (u) u.officerCd = 1.2;
    }

    // officers walk up to the suspect and hold him if he stands still next to them
    let closest = null, closestD = Infinity;
    for (const o of this.officers) {
      const dx = p.pos.x - o.pos.x, dz = p.pos.z - o.pos.z, d = Math.hypot(dx, dz);
      const standoff = 1.55; // metres from the suspect where the officer stops to cuff
      if (d > standoff && !p.vehicle && d < 60) {
        const nx = dx / d, nz = dz / d;
        const step = (d > 10 ? 4.6 : 3.5) * dt;
        let mx = nx * step, mz = nz * step;
        const tx = o.pos.x + mx, tz = o.pos.z + mz;
        const blocked = (x, z) => !this.world.isLand(x, z) || this._insideBuilding(x, z, 0.55) || this._insideDynamic(x, z, 0.3);
        if (blocked(tx, tz)) {
          // slide around the corner: try perpendicular directions
          const sx = -nz, sz = nx;
          const pref = ((o.pos.x * 7 + o.pos.z * 3 + Math.floor(this.time)) % 2 < 1) ? 1 : -1;
          if (!blocked(o.pos.x + sx * pref * step, o.pos.z + sz * pref * step)) { mx = sx * pref * step; mz = sz * pref * step; }
          else if (!blocked(o.pos.x - sx * pref * step, o.pos.z - sz * pref * step)) { mx = -sx * pref * step; mz = -sz * pref * step; }
          else { mx = 0; mz = 0; }
        }
        o.pos.x += mx; o.pos.z += mz;
        o.speed = Math.hypot(mx, mz) / Math.max(dt, 0.0001);
        o.heading += wrap(Math.atan2(dx, dz) - o.heading) * Math.min(1, dt * 8);
        animateHuman(o.mesh, dt, true, o.speed > 4.2, 1, { speed: Math.max(o.speed, 1.2) });
      } else {
        o.speed = 0;
        if (d < 14) o.heading += wrap(Math.atan2(dx, dz) - o.heading) * Math.min(1, dt * 8);
        animateHuman(o.mesh, dt, false, false, 1, { speed: 0 });
      }
      o.mesh.position.copy(o.pos);
      o.mesh.rotation.y = o.heading;
      if (d < closestD) { closestD = d; closest = o; }
    }

    // 10 continuous seconds standing still next to an officer on foot = BUSTED
    const onFoot = !p.vehicle;
    const standingStill = onFoot && (p.speed || 0) < 0.65;
    if (standingStill && closest && closestD < 4.2) {
      p.arrestT = (p.arrestT || 0) + dt;
      p.arrestBy = closest;
      if (p.arrestT >= 10) {
        this._die('Вы 10 секунд простояли рядом с полицейским и были задержаны', 'BUSTED');
        return;
      }
    } else if (p.arrestT > 0) {
      // breaking away or simply walking off resets the countdown; a short grace buffer avoids flicker at the edge
      if (onFoot && closest && closestD < 5.4) p.arrestT = Math.max(0, p.arrestT - dt * 1.6);
      else p.arrestT = Math.max(0, p.arrestT - dt * 2.8);
      if (p.arrestT <= 0) p.arrestBy = null;
    }
  }

  _updateWantedDecay(dt) {
    const p = this.player;
    if (p.wanted <= 0 || p.dead) { if (p.wanted <= 0) p.wantedDecay = 0; return; }
    let seen = false, heliNear = false;
    for (const u of this.policeUnits) {
      if (!u || u.removed || u.wrecked) continue;
      if (u.kind === 'policeHeli') {
        if (dist2d(u.pos, p.pos) < 75) heliNear = true;
        if (this._unitSees(u)) seen = true;
      } else if (this._unitSees(u)) seen = true;
      if (seen) break;
    }
    if (seen) {
      p.wantedDecay = 0;
      this._markSeen();
      p.searchRadius = Math.max(26, 24 + p.wanted * 13);
      return;
    }
    // the search circle grows the longer the suspect stays hidden
    const base = 26 + p.wanted * 14;
    const maxR = 60 + p.wanted * 34;
    p.searchRadius = Math.min(maxR, Math.max(base, p.searchRadius || base) + dt * (2.2 + p.wanted * 0.35));
    p.wantedDecay += dt * (heliNear ? 0.7 : 1);
    const threshold = 10 + p.wanted * 3.5;
    if (p.wantedDecay > threshold) {
      const nw = p.wanted - 1;
      p.wantedDecay = threshold * 0.3;
      if (nw > 0) {
        p.wanted = nw;
        if (p.lastKnown) p.searchRadius = Math.max(26, 24 + nw * 14);
        this.syncPolice();
        this.feed(`<b>Диспетчер:</b> розыск снижен до ${nw} ★ — патрульные теряют след. Остаётся: ${WANTED_LABELS[nw]}.`);
        this.toast(`Розыск снижен: ${'★'.repeat(nw)}`);
      } else {
        this.setWanted(0);
      }
    }
  }

  // ------------------------------------------------------------------ player weapon
  shoot() {
    const p = this.player;
    if (p.dead || p.shootCd > 0) return;
    const veh = p.vehicle;
    if (veh && (veh === this.train || veh.kind === 'plane' || veh.kind === 'heli')) {
      if (this.time > (this._shootHint || 0)) { this._shootHint = this.time + 2; this.toast('Из поезда и авиации стрелять нельзя'); }
      return;
    }
    p.shootCd = veh ? 0.22 : 0.27;
    const yaw = this.camYaw;
    const dir = new THREE.Vector3(Math.sin(yaw), -0.045, Math.cos(yaw)).normalize();
    const right = new THREE.Vector3(-Math.cos(yaw), 0, Math.sin(yaw));
    let origin;
    if (veh) {
      // drive-by: muzzle just outside the driver window
      origin = new THREE.Vector3(veh.pos.x, veh.pos.y + 1.35, veh.pos.z)
        .addScaledVector(right, 0.72)
        .addScaledVector(new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), 0.7);
    } else {
      origin = p.pos.clone().add(new THREE.Vector3(0, 1.42, 0)).addScaledVector(right, 0.28);
    }
    let end = origin.clone().addScaledVector(dir, 62);
    // hit scan: nearest of pedestrians and vehicles along the line of fire
    let hitPed = null, hitVeh = null, hitD = 62;
    for (const ped of this.peds) {
      if (ped.state === 'down') continue;
      const to = new THREE.Vector3(ped.pos.x - origin.x, ped.pos.y + 1.1 - origin.y, ped.pos.z - origin.z);
      const ahead = to.dot(dir);
      if (ahead < 1 || ahead > hitD) continue;
      const lateral = to.clone().addScaledVector(dir, -ahead).length();
      if (lateral < 1.05) { hitPed = ped; hitD = ahead; end = origin.clone().addScaledVector(dir, ahead); }
    }
    for (const v of this.vehicles) {
      if (!v || v.removed || v === veh || v.isAmbient || v.kind !== 'car' || v.wrecked || !v.pos) continue;
      const to = new THREE.Vector3(v.pos.x - origin.x, v.pos.y + 0.75 - origin.y, v.pos.z - origin.z);
      const ahead = to.dot(dir);
      if (ahead < 1.5 || ahead > hitD) continue;
      const lateral = to.clone().addScaledVector(dir, -ahead).length();
      const radius = Math.min(1.7, Math.max(v.halfW || 1, v.halfL || 2.2) * 0.55);
      if (lateral < radius) { hitVeh = v; hitPed = null; hitD = ahead; end = origin.clone().addScaledVector(dir, ahead); }
    }
    if (hitPed) {
      hitPed.state = 'down'; hitPed.timer = 42; hitPed.downAt = 42; hitPed.dead = true; hitPed.panic = 0;
      this.feed('<b>Очевидец:</b> стрельба на улице! Человек ранен, вызвана полиция и скорая.', true);
      if (this.time > (p.hitCrimeT || 0)) { p.hitCrimeT = this.time + 5; this.crime(1, 'стрельба и ранение пешехода'); this.toast('Выстрел попал в пешехода!'); }
    } else if (hitVeh) {
      const v = hitVeh;
      const police = v.driver === 'police';
      if (police) {
        v.health = (v.health ?? 150) - (v.spec?.armored ? 24 : 42);
        this.feed('<b>Патруль:</b> «По нам стреляют!» Диспетчер, запросите подкрепление.', true);
        if (this.time > (p.policeShotT || 0)) { p.policeShotT = this.time + 3.5; this.crime(1, 'вооружённое нападение на полицию', true); }
        if (v.health <= 0 && !v.wrecked) this._wreckCar(v);
      } else {
        v.health = (v.health ?? 100) - 24;
        if (v.health <= 0 && !v.wrecked) this._wreckCar(v);
        if (this.time > (p.gunCrimeT || 0)) {
          p.gunCrimeT = this.time + 7; this.crime(1, 'стрельба по транспорту');
          this.feed('<b>Очевидец:</b> неизвестный стреляет по машинам!', true);
        }
      }
    } else if (this.time > (p.gunCrimeT || 0)) {
      p.gunCrimeT = this.time + 7;
      const witness = this.peds.some(o => dist2d(o.pos, p.pos) < 32);
      if (witness) { this.crime(1, 'стрельба в общественном месте'); this.feed('<b>Очевидец:</b> слышны выстрелы, подозреваемый в '+this.playerOutfit()+'.', true); }
    }
    this.spawnTracer(origin, end, 0xffd58a);
    this.camPitch = clamp(this.camPitch - 0.012, -0.2, 1.05);
    this.player.flash = Math.max(this.player.flash, 0.16);
  }

  // ------------------------------------------------------------------ 911 phone
  call911(number) {
    const num = String(number || '').replace(/[^0-9]/g, '');
    if (num === '911') {
      if (this.pending911) { this.toast('Линия 911 уже обрабатывает ваш вызов'); return false; }
      if (this.player.dead) { this.toast('Линия недоступна'); return false; }
      this.pending911 = this.time + 2.2;
      this.feed('<b>Диспетчер 911:</b> «Девять-один-один», слушаю. Примите вызов, патруль уже выехал.', false);
      this.toast('Дозвон 911… Ожидайте соединения');
      return true;
    }
    this.toast('Неверный номер. Экстренные службы: 911');
    return false;
  }

  _update911(dt) {
    if (this.pending911 && this.time >= this.pending911) {
      this.pending911 = 0;
      const p = this.player;
      const extra = { police: 1, swat: 0, fbi: 0, army: 0, tank: 0, heli: 0 };
      // dispatch dedicated patrol regardless of current wanted state
      const prior = p.wanted;
      if (p.wanted <= 0) p.wanted = 0;
      this._spawnPoliceUnit('police', 38);
      // hand the dispatched car a fresh immediate assignment
      const units = this.policeUnits.filter(u => u && !u.removed && u.unitRole === 'police');
      if (!units.length) this._spawnPoliceUnit('police', 38);
      this.feed('<b>Патруль 911:</b> «Вызов принят, следуем по вашим координатам». Ожидайте патрульную машину.');
      this.toast('Патруль 911 направлен к вам');
      this.callBlipUntil = this.time + 45;
      this.hooks.onCall911?.();
      p.wanted = prior;
    }
  }

  // ------------------------------------------------------------------ tracers & fx
  spawnTracer(from, to, color = 0xffd58a, life = 0.09) {
    const geo = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 });
    const line = new THREE.Line(geo, mat); this.scene.add(line);
    this.tracers.push({ line, life, max: life });
    if (this.tracers.length > 48) { const old = this.tracers.shift(); this.scene.remove(old.line); old.line.geometry.dispose(); old.line.material.dispose(); }
  }

  explode(pos) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.9, depthWrite: false }));
    mesh.position.copy(pos); this.scene.add(mesh);
    this.fx.push({ mesh, life: 0.55, max: 0.55, type: 'boom', baseScale: 1 });
    this.hooks.shake?.(0.6);
    // blast wave shoves nearby vehicles (including police barricade cars)
    for (const v of this.vehicles) {
      if (!v || v.removed || v.kind !== 'car' || v.wrecked || !v.pos) continue;
      const dx = v.pos.x - pos.x, dz = v.pos.z - pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 18 || d < 0.05) continue;
      const falloff = 1 - d / 18;
      const dv = (9.5 * falloff * falloff) / Math.max(0.7, v.mass || 1);
      this._applyVehicleDeltaVel(v, dx / d * dv, dz / d * dv);
      v.yawV = (v.yawV || 0) + clamp((Math.random() - 0.5) * falloff * 1.6, -0.9, 0.9);
      v.rollV += clamp((Math.random() - 0.5) * falloff * 1.5, -0.8, 0.8);
    }
  }

  // Small rigid box fragments: doors, fenders and glass thrown out of a wreck.
  spawnDebris(pos, colors = [0x4a4f53, 0x24282b, 0x9aa0a4], count = 7, power = 1) {
    if (this.fx.length > 110) return;
    for (let i = 0; i < count; i++) {
      const size = rand(0.12, 0.36);
      const mat = new THREE.MeshStandardMaterial({
        color: pick(colors), roughness: 0.74, metalness: 0.32, transparent: true, opacity: 1
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(size, size * rand(0.5, 1.5), size * rand(0.8, 1.8)), mat);
      mesh.position.set(pos.x + rand(-0.9, 0.9), pos.y + rand(0.2, 1.1), pos.z + rand(-0.9, 0.9));
      mesh.rotation.set(rand(0, 3), rand(0, 3), rand(0, 3));
      mesh.castShadow = true;
      this.scene.add(mesh);
      this.fx.push({
        mesh, life: rand(2.0, 3.4), max: 3.4, type: 'debris',
        vx: rand(-4.2, 4.2) * power, vy: rand(2.6, 7.5) * power, vz: rand(-4.2, 4.2) * power,
        rx: rand(-9, 9), ry: rand(-9, 9), rz: rand(-9, 9),
        floor: 0.22 + rand(0, 0.5)
      });
    }
  }

  smokePuff(pos) {
    if (this.fx.length > 60) return;
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.9, 6, 5), new THREE.MeshBasicMaterial({ color: 0x2c2e30, transparent: true, opacity: 0.5, depthWrite: false }));
    mesh.position.set(pos.x + rand(-0.6, 0.6), pos.y + rand(1.2, 2.0), pos.z + rand(-0.6, 0.6));
    this.scene.add(mesh);
    this.fx.push({ mesh, life: 2.4, max: 2.4, type: 'smoke', vx: rand(0.4, 1.4), vy: rand(1.6, 2.6) });
  }

  _updateFx(dt) {
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i]; tr.life -= dt;
      if (tr.life <= 0) { this.scene.remove(tr.line); tr.line.geometry.dispose(); tr.line.material.dispose(); this.tracers.splice(i, 1); }
      else tr.line.material.opacity = tr.life / tr.max;
    }
    for (let i = this.fx.length - 1; i >= 0; i--) {
      const f = this.fx[i]; f.life -= dt;
      if (f.life <= 0) { this.scene.remove(f.mesh); f.mesh.geometry.dispose(); f.mesh.material.dispose(); this.fx.splice(i, 1); continue; }
      const k = 1 - f.life / f.max;
      if (f.type === 'boom') {
        const s = 1 + k * 8.5; f.mesh.scale.setScalar(s); f.mesh.material.opacity = (1 - k) * 0.85;
      } else if (f.type === 'debris') {
        f.vy -= 17 * dt;
        f.mesh.position.x += f.vx * dt; f.mesh.position.y += f.vy * dt; f.mesh.position.z += f.vz * dt;
        if (f.mesh.position.y < f.floor) {
          f.mesh.position.y = f.floor; f.vy *= -0.26; f.vx *= 0.62; f.vz *= 0.62;
          f.rx *= 0.7; f.ry *= 0.7; f.rz *= 0.7;
        }
        f.mesh.rotation.x += f.rx * dt; f.mesh.rotation.y += f.ry * dt; f.mesh.rotation.z += f.rz * dt;
        f.mesh.material.opacity = clamp(1 - Math.max(0, k - 0.65) / 0.35, 0, 1);
      } else {
        f.mesh.position.x += f.vx * dt; f.mesh.position.y += f.vy * dt;
        const s = 1 + k * 2.8; f.mesh.scale.setScalar(s); f.mesh.material.opacity = (1 - k) * 0.45;
      }
    }
  }

  _updateAmbient(dt, t) {
    const s = this.ship;
    if (s) {
      s.pos.z += s.dir * s.speed * dt;
      if (s.pos.z > (this.player.pos.z + 1000) && s.dir > 0) s.dir = -1;
      if (s.pos.z < (this.player.pos.z - 1000) && s.dir < 0) s.dir = 1;
      if (s.dir < 0 && s.pos.z < -900) { s.dir = 1; }
      if (s.dir > 0 && s.pos.z > 900) { s.dir = -1; }
      s.pos.y = this.world.waveHeight(s.pos.x, s.pos.z, t) * 0.35;
      s.mesh.position.copy(s.pos);
      s.mesh.rotation.y = s.dir > 0 ? Math.PI : 0;
      s.mesh.rotation.z = Math.sin(t * 0.35) * 0.014;
    }
    const a = this.airliner;
    if (a) {
      a.angle += 0.055 * dt;
      const x = Math.cos(a.angle) * a.radius, z = Math.sin(a.angle) * a.radius;
      a.mesh.position.set(x, a.alt + Math.sin(t * 0.22) * 8, z);
      a.mesh.rotation.order = 'YXZ';
      a.mesh.rotation.y = -a.angle + Math.PI / 2 + Math.PI;
      a.mesh.rotation.z = -0.16;
    }
  }

  // ------------------------------------------------------------------ camera
  look(dx, dy) {
    this.camYaw -= dx * 0.0027;
    this.camPitch = clamp(this.camPitch + dy * 0.0022, -0.2, 1.05);
  }

  syncCamera(dt, snap = false) {
    const cam = this.camera; if (!cam) return;
    const p = this.player;
    let target = this._camTarget || (this._camTarget = new THREE.Vector3());
    let dist = 5.5, shoulder = 0.66, heightBase = 0.9;
    if (p.vehicle) {
      const v = p.vehicle;
      if (v === this.train) {
        const loco = this.train.cars[0].mesh;
        const hYaw = loco.rotation.y - Math.PI;
        if (snap) this.camYaw = hYaw; else this.camYaw += wrap(hYaw - this.camYaw) * Math.min(1, dt * 2.4);
        target.set(loco.position.x, loco.position.y + 4.2, loco.position.z);
        dist = 19; heightBase = 5.2; shoulder = 0;
      } else if (v.kind === 'car') {
        const rate = snap ? 1 : 3.4;
        this.camYaw += wrap(v.heading - this.camYaw) * Math.min(1, dt * rate);
        target.set(v.pos.x, v.pos.y + 1.75, v.pos.z);
        dist = v.spec.shape === 'bus' || v.spec.shape === 'van' ? 10.2 : 7.4;
        if (v.type === 'army') dist = 11.5;
        dist += clamp(Math.abs(v.speed || 0) / 42, 0, 1) * 1.3;
        heightBase = 1.25; shoulder = 0;
      } else if (v.kind === 'plane') {
        this.camYaw += wrap(v.heading - this.camYaw) * Math.min(1, dt * (snap ? 1 : 2.0));
        target.set(v.pos.x, v.pos.y + 2.3, v.pos.z);
        dist = 17; heightBase = 3.4; shoulder = 0;
      } else if (v.kind === 'heli') {
        this.camYaw += wrap(v.heading - this.camYaw) * Math.min(1, dt * (snap ? 1 : 2.6));
        target.set(v.pos.x, v.pos.y + 1.6, v.pos.z);
        dist = 11.5; heightBase = 2.0; shoulder = 0;
      } else {
        this.camYaw += wrap(v.heading - this.camYaw) * Math.min(1, dt * (snap ? 1 : 2.6));
        target.set(v.pos.x, v.pos.y + 1.3, v.pos.z);
        dist = 10.5; heightBase = 2.0; shoulder = 0;
      }
      this.camPitch += (0.19 - this.camPitch) * Math.min(1, dt * 1.2);
    } else {
      target.set(p.pos.x, p.pos.y + 1.48, p.pos.z);
      this.camPitch += (0.16 - this.camPitch) * Math.min(1, dt * 0.35);
    }
    this.camPitch = clamp(this.camPitch, -0.2, 1.05);
    const yaw = this.camYaw, pitch = this.camPitch;
    const fx = Math.sin(yaw), fz = Math.cos(yaw), rx = -fz, rz = fx;
    const horiz = dist * Math.cos(pitch), vert = heightBase + dist * Math.sin(pitch);
    const cx = target.x - fx * horiz + rx * shoulder;
    const cz = target.z - fz * horiz + rz * shoulder;
    let cy = target.y + vert * 0.72;
    const groundFloor = this.world.isLand(cx, cz) ? 1.7 : 0.9;
    if (cy < groundFloor) cy = groundFloor;
    const shake = p.flash > 0 ? p.flash * 0.12 : 0;
    cam.position.set(cx + (Math.random() - 0.5) * shake, cy + (Math.random() - 0.5) * shake, cz + (Math.random() - 0.5) * shake);
    cam.lookAt(target.x + rx * shoulder, target.y + 0.32, target.z + rz * shoulder);
    const spd = p.vehicle ? Math.abs(p.vehicle.speed || 0) : 0;
    const wantFov = 62 + clamp((spd - 12) * 0.3, 0, 9) + (p.vehicle?.kind === 'heli' || p.vehicle?.kind === 'plane' ? 2 : 0);
    if (Math.abs(cam.fov - wantFov) > 0.05) {
      cam.fov += (wantFov - cam.fov) * Math.min(1, dt * 4);
      cam.updateProjectionMatrix();
    }
    if (this.world.sun?.userData) {
      if (!this.world.sun.userData.focus || !this.world.sun.userData.focus.copy) this.world.sun.userData.focus = new THREE.Vector3();
      this.world.sun.userData.focus.copy(target);
    }
  }

  // ------------------------------------------------------------------ main update
  update(dt, inp) {
    dt = Math.min(Math.max(dt, 0.0005), 0.05);
    this.input = inp || {};
    this.time += dt;
    this._updatePlayer(dt, inp || {});
    this._updateTrain(dt);
    this._updateVehicles(dt, this.time);
    this._updateArrest(dt);
    this._updateAllies(dt, this.time);
    this._updatePeds(dt);
    this._updatePoliceSpawn(dt);
    this._updateBarricades(dt);
    this._updateWantedDecay(dt);
    this._updateReports(dt);
    this._updateFx(dt);
    this._updateAmbient(dt, this.time);
    this._update911(dt);
    const p = this.player;
    if (p.vehicle) {
      if (p.vehicle === this.train) { const lp = this.train.cars[0].mesh.position; p.pos.set(lp.x, lp.y + 2, lp.z); }
      else if (p.vehicle.pos && p.vehicle.kind !== 'policeHeli') p.pos.copy(p.vehicle.pos);
    }
    this.world.update(dt, this.time);
    this.syncCamera(dt);
  }

  // utility for the minimap / HUD
  getWantedLabel() { return WANTED_LABELS[this.player.wanted] || WANTED_LABELS[0]; }
  getAgencyFor(w) {
    if (w <= 0) return 'Патруль на связи';
    if (w <= 2) return 'LCPD';
    if (w === 3) return 'LCPD · SWAT / ESU';
    if (w === 4) return 'LCPD · SWAT · ФБР';
    if (w === 5) return 'LCPD · ФБР · Нацгвардия';
    return 'Армия США · ФБР · SWAT';
  }
}

