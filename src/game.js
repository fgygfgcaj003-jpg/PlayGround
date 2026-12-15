import * as THREE from 'three';
import { createWorld, ROAD_XS, ROAD_ZS, GROUND_Y, LAND, AIRPORT } from './world.js';
import {
  createHuman, animateHuman, createVehicleMesh, createPlaneMesh, createHeliMesh,
  createJetMesh, createAttackHeliMesh, createBoatMesh, createTrainLocoMesh, createTrainWagonMesh,
  createBarricadeMesh, createSoldierMesh, VEHICLE_SPECS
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
    this.guards = [];
    this.barricades = [];
    this.tracers = [];
    this.fx = [];
    this.pendingCalls = [];
    this.policeSearch = null;
    this.searchCd = 0;
    this.barricadeCd = 0;
    this.phoneTheme = 'cyan';
    this.guardCooldown = 0;
    this.settings = { minimap: true, feed: true, shake: true, brief: true };
    this.camYaw = 0; this.camPitch = 0.18; this.camDist = 6.2;
    this.player = {
      mesh: null, pos: new THREE.Vector3(20, GROUND_Y, 38), heading: Math.PI, speed: 0,
      health: 100, maxHealth: 100, armor: 0, cash: 245, wanted: 0, wantedDecay: 0,
      vehicle: null, jacketName: '', jacketColor: 0x2a4f6e, plate: 'LS-4821',
      dead: false, deadTimer: 0, shootCd: 0, arrestedCd: 0, pulse: 0,
      flash: 0, lastCrime: 'нарушение общественного порядка', call911: null,
      identified: false, policeDesc: null, lastKnown: { x: 20, z: 38 }, seenT: 0, hiddenT: 0,
      rotorHits: 0, rotorBroken: false
    };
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
    p.skin = pick(SKINS);
    p.hair = pick([0x241912, 0x17110d, 0x3b2a1c, 0x6b5a44]);
    p.shoes = pick([0x2a2320, 0x1b1b1e, 0x5a4a3a]);
    p.mesh = createHuman({ jacket: jc, pants: pick(PANTS), skin: p.skin, hair: p.hair, shoes: p.shoes });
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

  // ------------------------------------------------------------------ phone services
  _pay(amount) {
    const p = this.player;
    if (p.cash < amount) { this.toast(`Недостаточно средств: нужно $${amount.toLocaleString('en-US')}`); return false; }
    p.cash -= amount;
    this.hooks.onCash?.(p.cash);
    return true;
  }

  buyItem(kind) {
    const p = this.player;
    if (p.dead) return false;
    if (kind === 'medkit') {
      if (p.health >= p.maxHealth) { this.toast('Здоровье уже в порядке'); return false; }
      if (!this._pay(250)) return false;
      p.health = Math.min(p.maxHealth, p.health + 50);
      this.toast('Аптечка использована · +50 здоровья');
      this.feed('<b>Медик:</b> аптечка доставлена. Состояние стабилизировано.');
      return true;
    }
    if (kind === 'armor') {
      if (p.armor >= 100) { this.toast('Бронежилет уже надет'); return false; }
      if (!this._pay(1200)) return false;
      p.armor = 100;
      this.toast('Бронежилет надет · 100 единиц защиты');
      this.feed('<b>Магазин 24/7:</b> бронежилет выдан. Теперь вас сложнее остановить.');
      return true;
    }
    if (kind === 'outfit') {
      if (!this._pay(150)) return false;
      this.changeOutfit();
      return true;
    }
    if (kind === 'lawyer') {
      if (p.wanted <= 0) { this.toast('Розыск уже снят'); return false; }
      if (!this._pay(4000)) return false;
      this.setWanted(0);
      this.feed('<b>Адвокат:</b> дело закрыто, ориентировки отозваны. Больше никаких вопросов.');
      this.toast('Адвокат снял розыск');
      return true;
    }
    return false;
  }

  changeOutfit() {
    const p = this.player;
    let next = pick(JACKETS);
    if (JACKETS.length > 1) { let guard = 0; while (next[0] === p.jacketColor && guard++ < 8) next = pick(JACKETS); }
    p.jacketColor = next[0]; p.jacketName = next[1];
    // rebuild the rig so the vertex-coloured jacket actually changes
    const old = p.mesh;
    const mesh = createHuman({ jacket: p.jacketColor, pants: pick(PANTS), skin: p.skin, hair: p.hair, shoes: p.shoes });
    mesh.position.copy(old.position); mesh.rotation.copy(old.rotation);
    mesh.visible = !p.vehicle;
    this.scene.remove(old);
    this.scene.add(mesh);
    p.mesh = mesh;
    if (p.wanted > 0 && !p.identified && this.policeSearch?.desc) {
      // witnesses described the old clothes: the search is now chasing the wrong look
      this.policeSearch.age = 0;
      this.feed(`<b>Диспетчер:</b> поиск продолжается по старому описанию. На вас теперь ${p.jacketName}.`);
      this.toast('Одежда сменена — ориентировка устарела');
    } else {
      this.feed(`<b>Гардероб:</b> вы переоделись. Теперь на вас ${p.jacketName}.`);
      this.toast(`Новая одежда: ${p.jacketName}`);
    }
  }

  callGuard() {
    const p = this.player;
    if (p.dead) return false;
    if (this.time < this.guardCooldown) {
      this.toast(`Охрана будет доступна через ${Math.ceil(this.guardCooldown - this.time)} с`);
      return false;
    }
    if (this.guards.filter(g => !g.dead).length >= 2) { this.toast('Охрана уже рядом с вами'); return false; }
    if (!this._pay(2500)) return false;
    this.guardCooldown = this.time + 45;
    const spots = [
      { x: p.pos.x + Math.cos(p.heading) * 2.6, z: p.pos.z - Math.sin(p.heading) * 2.6 },
      { x: p.pos.x - Math.cos(p.heading) * 2.6, z: p.pos.z + Math.sin(p.heading) * 2.6 }
    ];
    for (let i = 0; i < 2; i++) {
      const s = spots[i];
      const x = this.world.isLand(s.x, s.z) && !this._insideBuilding(s.x, s.z, 0.8) ? s.x : p.pos.x + rand(-3, 3);
      const z = this.world.isLand(x, s.z) && !this._insideBuilding(x, s.z, 0.8) ? s.z : p.pos.z + rand(-3, 3);
      const mesh = createSoldierMesh({ skin: i ? p.skin : pick(SKINS) });
      mesh.position.set(x, GROUND_Y, z);
      mesh.rotation.y = p.heading;
      this.scene.add(mesh);
      this.guards.push({
        mesh, pos: new THREE.Vector3(x, GROUND_Y, z), heading: p.heading,
        health: 140, shootCd: rand(0.4, 1.2), born: this.time, dead: false, target: null
      });
    }
    this.feed('<b>Частная охрана:</b> группа из двух бойцов прибыла и готова прикрывать вас. Они откроют огонь по полиции.');
    this.toast('Охрана прибыла · 2 бойца');
    return true;
  }

  callArmySupport(type = 'bmd2') {
    const p = this.player;
    if (p.dead) return false;
    const price = type === 't90' ? 6000 : 3500;
    if (!VEHICLE_SPECS[type]) return false;
    if (!this._pay(price)) return false;
    const spot = this._supportSpot(18);
    const heading = Math.atan2(spot.x - p.pos.x, spot.z - p.pos.z);
    const v = this.addVehicle(type, spot.x, spot.z, heading, { driver: 'none', color: VEHICLE_SPECS[type].color });
    v.deliveryContract = true;
    v.deliveredAt = this.time;
    v.sirenOn = false;
    this.feed(`<b>Russian Army:</b> техника «${VEHICLE_SPECS[type].name}» выгружена неподалёку по контракту. Подойдите и нажмите E.`);
    this.toast(`${VEHICLE_SPECS[type].name} доставлен · ищите рядом`);
    return true;
  }

  _supportSpot(dist = 18) {
    const p = this.player;
    for (const r of [dist, dist + 6, dist + 12, 11]) {
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2;
        const x = p.pos.x + Math.sin(a) * r, z = p.pos.z + Math.cos(a) * r;
        if (!this.world.isLand(x, z) || this._insideBuilding(x, z, 3.2)) continue;
        if (this.vehicles.some(v => v && !v.removed && v.pos && dist2d(v.pos, { x, z }) < 7.5)) continue;
        if (this.train && Math.hypot(this.train.cars[0].mesh.position.x - x, this.train.cars[0].mesh.position.z - z) < 9) continue;
        return { x, z };
      }
    }
    return { x: p.pos.x + 10, z: p.pos.z };
  }

  setWanted(n, quiet = false, opts = {}) {
    const p = this.player;
    n = clamp(Math.round(n), 0, 6);
    if (n === p.wanted && !opts.force) return;
    const prev = p.wanted;
    p.wanted = n;
    p.wantedDecay = 0;
    if (n > 0) {
      const cx = opts.center?.x ?? p.pos.x, cz = opts.center?.z ?? p.pos.z;
      if (!this.policeSearch || opts.fresh) {
        this._startSearch(cx, cz, n, opts.desc || this._suspectSnapshot());
      } else {
        this.policeSearch.radius = Math.max(this.policeSearch.radius, this.searchRadiusFor(n));
        if (opts.desc) { this.policeSearch.desc = opts.desc; p.policeDesc = opts.desc; }
        if (opts.center && !this.policeSearch.identified) this.policeSearch.center = { x: cx, z: cz };
      }
      if (opts.identified) {
        p.identified = true; this.policeSearch.identified = true;
        this.policeSearch.center = { x: p.pos.x, z: p.pos.z };
      } else {
        p.identified = !!this.policeSearch.identified;
      }
    } else {
      this.policeSearch = null; p.identified = false; p.policeDesc = null;
      this.pendingCalls.length = 0;
      for (const b of this.barricades) this._removeBarricade(b);
    }
    if (n > prev) {
      const label = WANTED_LABELS[n];
      this.feed(`<b>${label}</b>`, true);
      this.toast(`Уровень розыска: ${'★'.repeat(n)}`);
      if (n >= 3) this.feed('Диспетчер: на площадь стягиваются спецподразделения.', true);
    } else if (n === 0) {
      this.feed('Патруль: подозреваемый потерян. Розыск прекращён.');
      this.toast('Вы ушли от погони');
    }
    if (!quiet) this.syncPolice();
  }
  setWantedRaw(n) { this.player.wanted = clamp(Math.round(n), 0, 6); }

  searchRadiusFor(w) { return 34 + w * 17; }

  _suspectSnapshot() {
    const p = this.player;
    const v = p.vehicle;
    return {
      outfit: this.playerOutfit(),
      vehicle: v && v !== this.train ? (v.spec?.name || v.kind) : (v === this.train ? 'локомотив LS-7' : null),
      plate: v && v !== this.train ? p.plate : null,
      jacket: p.jacketColor
    };
  }

  _startSearch(x, z, w, desc) {
    const p = this.player;
    p.policeDesc = desc || this._suspectSnapshot();
    p.lastKnown = { x, z };
    this.policeSearch = {
      center: { x, z }, radius: this.searchRadiusFor(w), identified: false,
      desc: p.policeDesc, lastSeen: 0, age: 0
    };
  }

  _identifyPlayer(unit = null) {
    const p = this.player;
    if (p.wanted <= 0) return;
    const was = p.identified;
    p.identified = true;
    p.seenT = 0;
    if (this.policeSearch) {
      this.policeSearch.identified = true;
      this.policeSearch.center = { x: p.pos.x, z: p.pos.z };
      this.policeSearch.lastSeen = this.time;
    }
    if (!was) {
      this.feed('<b>Патруль:</b> подозреваемый опознан! Передаём точные координаты всем экипажам.', true);
      this.toast('Вас опознали — полиция знает, где вы');
    }
    for (const u of this.policeUnits) {
      if (u && !u.removed && u.ai) u.ai.lostT = 0;
    }
  }

  // A crime is not known to the police instantly: witnesses reach for their
  // phones, and dispatch only learns the suspect's clothing / vehicle once
  // they call. Direct attacks on officers are reported at once.
  crime(severity = 1, desc = null) {
    const p = this.player;
    if (p.dead) return;
    if (desc) p.lastCrime = desc;
    p.pulse = 1;
    if (p.wanted > 0) { this._escalate(severity, desc); return; }
    this._scheduleWitnessCall(severity, desc);
  }

  directCrime(severity = 1, desc = null) {
    const p = this.player;
    if (p.dead) return;
    if (desc) p.lastCrime = desc;
    p.pulse = 1;
    if (p.wanted > 0) this._escalate(severity, desc);
    else this.setWanted(Math.max(1, severity), false, { identified: true, center: { x: p.pos.x, z: p.pos.z } });
  }

  _escalate(severity, desc) {
    const p = this.player;
    if (desc) p.lastCrime = desc;
    const target = clamp(p.wanted + severity, 1, 6);
    if (p.identified && this.policeSearch) {
      this.policeSearch.center = { x: p.pos.x, z: p.pos.z };
      this.policeSearch.radius = this.searchRadiusFor(target);
      this.policeSearch.age = 0;
    }
    this.setWanted(target);
  }

  _scheduleWitnessCall(severity, desc) {
    const p = this.player;
    const witnesses = this.peds.filter(o => o.state !== 'down' && dist2d(o.pos, p.pos) < 55).length;
    const cops = this.policeUnits.some(u => u && !u.removed && u.pos && dist2d(u.pos, p.pos) < 48);
    if (cops) { this.directCrime(severity, desc); return; }
    const delay = witnesses > 0 ? rand(3.2, 5.4) : rand(6.5, 10.5);
    const snapshot = this._suspectSnapshot();
    const existing = this.pendingCalls[0];
    if (existing) {
      existing.severity = Math.max(existing.severity, severity);
      existing.desc = desc || existing.desc;
      existing.when = Math.min(existing.when, this.time + Math.max(1.4, delay * 0.55));
      existing.count = Math.max(existing.count, witnesses);
      return;
    }
    this.pendingCalls.push({
      when: this.time + delay, x: p.pos.x, z: p.pos.z, severity,
      desc: desc || p.lastCrime, snapshot, count: witnesses
    });
    if (witnesses > 0) {
      this.feed(`<b>Очевидцы:</b> ${witnesses > 1 ? 'несколько прохожих' : 'прохожий'} достаёт телефон. Патруль пока не знает, кто вы.`);
      this.toast('Свидетели вызывают 911…');
    } else {
      this.feed('<b>Городская камера:</b> запись отправлена в диспетчерскую. Сигнал обрабатывается.');
    }
  }

  _updateWitnessCalls(dt) {
    const p = this.player;
    for (let i = this.pendingCalls.length - 1; i >= 0; i--) {
      const c = this.pendingCalls[i];
      // witnesses get nervous and call sooner if the suspect is still nearby
      const near = dist2d(p.pos, c) < 26;
      if (near && p.wanted <= 0) c.when = Math.min(c.when, this.time + 0.8);
      if (this.time < c.when) continue;
      this.pendingCalls.splice(i, 1);
      if (p.wanted <= 0) {
        this.setWanted(Math.max(1, c.severity), true, { center: { x: c.x, z: c.z }, desc: c.snapshot });
        p.identified = false;
        this.policeSearch.identified = false;
        const d = p.policeDesc || {};
        this.feed(`<b>Диспетчер 911:</b> вызов принят. Ориентировка: ${d.vehicle ? d.vehicle + (d.plate ? ', номер ' + d.plate : '') : 'подозреваемый пешком'}; одежда — ${d.outfit}. Точное место неизвестно, ведём поиск в квадрате.`, true);
        this.toast('Полиция получила ориентировку и ищет вас');
        this.syncPolice();
      } else {
        this._escalate(c.severity, c.desc);
        if (this.policeSearch) this.policeSearch.center = { x: c.x, z: c.z };
      }
    }
  }

  // Police learn the exact position by seeing the suspect, not by magic.
  _updateSearch(dt) {
    const p = this.player;
    if (p.wanted <= 0 || !this.policeSearch) return;
    const s = this.policeSearch;
    s.age += dt;
    // the search circle widens slowly while the suspect is missing
    s.radius = Math.min(this.searchRadiusFor(p.wanted) * 1.7, s.radius + dt * 1.6);
    if (p.identified) {
      s.center = { x: p.pos.x, z: p.pos.z };
      s.lastSeen = this.time;
      let near = false;
      for (const u of this.policeUnits) {
        if (!u || u.removed || u.wrecked || u.kind === 'policeHeli' || u.kind === 'heli') continue;
        if (dist2d(u.pos, p.pos) < 62) { near = true; break; }
      }
      const airborne = p.vehicle && (p.vehicle.kind === 'plane' || p.vehicle.kind === 'heli') && p.vehicle.pos.y > 18;
      if (!near && !airborne) p.hiddenT += dt; else p.hiddenT = 0;
      if (p.hiddenT > 9 || airborne && dist2d(p.pos, s.center) > 220) {
        p.identified = false; s.identified = false; s.age = 0;
        p.lastKnown = { x: p.pos.x, z: p.pos.z };
        s.center = { ...p.lastKnown };
        this.feed('<b>Диспетчер:</b> патрульные потеряли подозреваемого из виду. Поиск по ориентировке.', true);
      }
      return;
    }
    // detection: a nearby officer with clear line of sight identifies the suspect
    for (const u of this.policeUnits) {
      if (!u || u.removed || u.wrecked || !u.pos) continue;
      const d = dist2d(u.pos, p.pos);
      const eye = u.kind === 'policeHeli' || u.kind === 'heli' ? 40 : 26;
      if (d < eye && this._hasLineOfSight(u.pos, p.pos)) { this._identifyPlayer(u); break; }
    }
  }

  _hasLineOfSight(a, b) {
    const d = dist2d(a, b);
    if (d > 150) return false;
    const steps = Math.min(26, Math.ceil(d / 4));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t;
      if (this._insideBuilding(x, z, 0.2)) return false;
    }
    return true;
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
      pos: new THREE.Vector3(x, opts.y ?? 1.085, z), heading, speed: 0, steer: 4,
      roll: 0, rollV: 0, pitch: 0, driver: opts.driver || 'none',
      ai: opts.ai || null, health: spec.armored ? 300 : 100, maxHealth: spec.armored ? 300 : 100,
      mass: spec.mass || 1, radius: Math.max(spec.w, spec.l) * 0.42, halfL: spec.l * 0.5, halfW: spec.w * 0.5,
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
    const type = forceType || (r < 0.32 ? 'sedan' : r < 0.44 ? 'taxi' : r < 0.56 ? 'van' : r < 0.67 ? 'sports'
      : r < 0.78 ? 'compact' : r < 0.88 ? 'suv' : 'pickup');
    const spec = VEHICLE_SPECS[type];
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

  _trafficUpdate(v, dt, t) {
    const ai = v.ai, spec = v.spec, f = this._tmp.set(Math.sin(v.heading), 0, Math.cos(v.heading));
    const nodeX = ROAD_XS[ai.tx], nodeZ = ROAD_ZS[ai.tz];
    // lane target
    const laneX = nodeX + (ai.dx > 0 ? -3.5 : ai.dx < 0 ? 3.5 : 0);
    const laneZ = nodeZ + (ai.dz > 0 ? 3.5 : ai.dz < 0 ? -3.5 : 0);
    const toNode = Math.hypot(nodeX - v.pos.x, nodeZ - v.pos.z);
    // advance at node
    if (toNode < 4.2) {
      ai.ix = ai.tx; ai.iz = ai.tz;
      const options = [];
      for (const [ddx, ddz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (ddx === -ai.dx && ddz === -ai.dz) continue;
        const nix = ai.ix + ddx, niz = ai.iz + ddz;
        if (nix < 0 || nix >= ROAD_XS.length || niz < 0 || niz >= ROAD_ZS.length) continue;
        options.push([ddx, ddz, (ddx === ai.dx && ddz === ai.dz) ? 2.2 : 1]);
      }
      if (!options.length) options.push([-ai.dx, -ai.dz, 1]);
      let total = options.reduce((s, o) => s + o[2], 0), r = Math.random() * total, chosen = options[0];
      for (const o of options) { r -= o[2]; if (r <= 0) { chosen = o; break; } }
      ai.dx = chosen[0]; ai.dz = chosen[1]; ai.tx = ai.ix + ai.dx; ai.tz = ai.iz + ai.dz; ai.axis = ai.dx !== 0 ? 'x' : 'z';
    }
    const desiredH = Math.atan2(laneX - v.pos.x, laneZ - v.pos.z);
    const err = wrap(desiredH - v.heading);
    let targetSpeed = spec.shape === 'bus' ? 10 : 13.5;
    if (toNode < 20) targetSpeed = Math.min(targetSpeed, 7.5);
    // traffic lights: only central grid intersections
    const light = this.world.getTrafficState(t)[ai.axis];
    if (light !== 'green' && toNode > 4 && toNode < 22) {
      const align = (nodeX - v.pos.x) * ai.dx + (nodeZ - v.pos.z) * ai.dz;
      if (align > 0 && (light === 'red' || toNode > 9)) targetSpeed = 0;
    }
    // car ahead scan
    let brakeForCar = false;
    for (const o of this.vehicles) {
      if (o === v || o.kind !== 'car' || o.pos.y < 0.5) continue;
      const dx = o.pos.x - v.pos.x, dz = o.pos.z - v.pos.z;
      if (Math.abs(dx) > 22 || Math.abs(dz) > 22) continue;
      const ahead = dx * f.x + dz * f.z;
      const side = dx * Math.cos(v.heading) - dz * Math.sin(v.heading);
      if (ahead > 0 && ahead < 8 + Math.abs(v.speed) * 0.9 && Math.abs(side) < 2.5) {
        brakeForCar = true; targetSpeed = Math.min(targetSpeed, Math.max(0, o.speed * 0.7));
      }
    }
    // pedestrians ahead: brake early and firmly so NPC cars never plough into NPCs
    let brakeForPed = false;
    for (const ped of this.peds) {
      if (ped.state === 'down') continue;
      const dx = ped.pos.x - v.pos.x, dz = ped.pos.z - v.pos.z;
      if (Math.abs(dx) > 22 || Math.abs(dz) > 22) continue;
      const ahead = dx * f.x + dz * f.z;
      const side = dx * Math.cos(v.heading) - dz * Math.sin(v.heading);
      if (ahead > -1 && ahead < 7 + Math.abs(v.speed) * 1.7 && Math.abs(side) < 2.6) {
        brakeForPed = true;
        targetSpeed = Math.min(targetSpeed, Math.max(0, (ahead - 3.4) * 1.2));
      }
    }
    const steer = clamp(err * 2.0, -1, 1);
    // err > 0 means the lane target is to increasing heading: rotate directly toward it
    v.heading += steer * clamp(Math.abs(v.speed) / 6, 0, 1.5) * (spec.shape === 'bus' ? 1.0 : 1.4) * dt;
    const rate = brakeForPed ? 26 : 12;
    v.speed += clamp(targetSpeed - v.speed, -rate * dt, rate * dt);
    if (v.ai.wait > 0) { v.ai.wait -= dt; v.speed = 0; }
    v.steer = steer * 0.5;
    if (v.speed < 0.1 && targetSpeed > 2) v.ai.wait = 0.4;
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
    // modern civilian variety
    this.addVehicle('suv', 12.5, -88, Math.PI / 2, { driver: 'none', color: 0x232a30 });
    this.addVehicle('pickup', -6.5, 118, -Math.PI / 2, { driver: 'none', color: 0x6c3a22 });
    this.addVehicle('compact', 124.5, 72.5, Math.PI, { driver: 'none', color: 0x4b6a7a });
    this.addVehicle('sports', -34.5, -122, Math.PI / 2, { driver: 'none', color: 0xd8c23a });
    // military motor pool at Charge Port
    for (const [x, z, h, t, c] of [
      [-206, 356, Math.PI / 2, 't90', 0x4d5a3a], [-198, 372, Math.PI / 2, 'bmd2', 0x59613e],
      [-238, 358, Math.PI / 2, 'gazTiger', 0x59613e], [-230, 374, Math.PI / 2, 'humvee', 0x55613f]
    ]) this.addVehicle(t, x, z, h, { driver: 'none', color: c });
    // other islands
    for (const [x, z, h, t, c] of [
      [-375, 66, Math.PI / 2, 'sedan', 0x7a1f24], [-372, 116, -Math.PI / 2, 'taxi', 0xf0b51d],
      [-420, 126, Math.PI / 2, 'van', 0xdcdfe1], [-326, 20, 0, 'sedan', 0x365c7a],
      [300, -62, Math.PI / 2, 'sports', 0x1f2a24], [455, -60, Math.PI / 2, 'sedan', 0xdcdfe1],
      [379, 20, 0, 'taxi', 0xf0b51d], [30, -300, Math.PI / 2, 'sedan', 0x8d98a2],
      [-44, -300, Math.PI / 2, 'van', 0x6b8f71], [300, -22, 0, 'sedan', 0x2c3e50],
      [-320, 390, Math.PI / 2, 'van', 0x7a1f24], [-262, 372, 0, 'sedan', 0xb9b3a6],
      [380, 300, 0, 'sedan', 0xdcdfe1]
    ]) this.addVehicle(t, x, z, h, { driver: 'none', color: c });

    // plane on the runway
    this.plane = this._addAircraft('plane');
    // strike fighter parked at the airport apron
    this.jet = this._addAircraft('jet');
    // helicopter on the downtown helipad
    this.heli = this._addAircraft('heli');
    // attack helicopter at the airport apron
    this.attackHeli = this._addAircraft('attackHeli');
    // boats on the water
    this.boats = [];
    for (const [x, z, kind] of [[-118, 468, 'speedboat'], [548, 210, 'police'], [-360, 260, 'yacht'], [545, 30, 'speedboat']]) {
      this.boats.push(this._addAircraft('boat', x, z, kind));
    }
  }

  _addAircraft(kind, x, z, boatKind = 'speedboat') {
    let mesh, spec, startX = x, startZ = z, heading = 0, y = 1.1, vkind = kind;
    if (kind === 'plane') {
      mesh = createPlaneMesh(0xf0f2f1); spec = mesh.userData.spec;
      startX = AIRPORT.runwayX1 + 55; startZ = AIRPORT.runwayZ; heading = Math.PI / 2; y = 1.25;
      mesh.rotation.order = 'YXZ';
    } else if (kind === 'jet') {
      mesh = createJetMesh(); spec = mesh.userData.spec; vkind = 'plane';
      startX = AIRPORT.runwayX1 + 160; startZ = AIRPORT.runwayZ - 18; heading = Math.PI / 2; y = 1.25;
      mesh.rotation.order = 'YXZ';
    } else if (kind === 'heli') {
      mesh = createHeliMesh(false); spec = mesh.userData.spec;
      startX = this.world.helipad.x; startZ = this.world.helipad.z; heading = -Math.PI / 2; y = 1.2;
    } else if (kind === 'attackHeli') {
      mesh = createAttackHeliMesh(); spec = mesh.userData.spec; vkind = 'heli';
      startX = 336; startZ = 352; heading = 0; y = 1.2;
    } else {
      mesh = createBoatMesh(boatKind); spec = mesh.userData.spec;
      heading = Math.random() * 6; y = 0.3;
    }
    const v = {
      kind: vkind, type: kind === 'boat' ? boatKind : kind, mesh, spec,
      pos: new THREE.Vector3(startX, y, startZ), heading, speed: 0, steer: 0,
      roll: 0, pitch: 0, yawVel: 0, driver: 'none', health: 100, maxHealth: 100, mass: 1,
      radius: kind === 'plane' ? 5 : kind === 'heli' ? 3 : 2.4, halfL: (spec.l || 6) * 0.5, halfW: (spec.w || 2.5) * 0.5,
      airborne: false, groundY: y, lightbar: mesh.userData.lightbar || null, sirenT: 0, spawn: { x: startX, z: startZ, heading },
      rotorHits: 0, rotorBroken: false, pitchV: 0, rollV: 0, vy: 0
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
    // airport shuttle jet: lands on the runway, rolls out, then takes off again
    const jet = createPlaneMesh(0xeef2f4);
    jet.scale.setScalar(1.06);
    jet.rotation.order = 'YXZ';
    this.landingJet = {
      mesh: jet, state: 'approach', speed: 62, wait: 0, wp: 0,
      pos: new THREE.Vector3(178, 55, AIRPORT.runwayZ), heading: Math.PI / 2,
      pitch: -0.06, roll: 0
    };
    jet.position.copy(this.landingJet.pos);
    jet.rotation.y = this.landingJet.heading + Math.PI;
    this.scene.add(jet);
  }

  // ------------------------------------------------------------------ train
  _spawnTrain() {
    const tr = this.world.track;
    this.train = {
      s: tr.length * 0.16, speed: 9, dir: 1, throttle: 0, derailed: false, derailT: 0, pauseT: 0,
      L: tr.length, playerDriving: false, cars: [], smokeT: 0, impact: 0, reversing: false,
      sway: 0, swayV: 0
    };
    const loco = createTrainLocoMesh(); loco.rotation.order = 'YXZ';
    this.scene.add(loco);
    this.train.loco = loco;
    this.train.cars.push({ mesh: loco, off: 0, isLoco: true });
    for (let i = 0; i < 4; i++) {
      const w = createTrainWagonMesh(i); w.rotation.order = 'YXZ'; this.scene.add(w);
      this.train.cars.push({ mesh: w, off: 17.6 * (i + 1) });
    }
    this._placeTrain(0.016);
  }

  _placeTrain(dt) {
    const tr = this.train, track = this.world.track;
    const accel = tr.lastSpeed == null ? 0 : (tr.speed - tr.lastSpeed) / Math.max(dt, 0.001);
    tr.lastSpeed = tr.speed;
    for (const car of tr.cars) {
      // Cars trail behind the locomotive in the direction it is currently travelling.
      let u = (tr.s - car.off * (tr.dir >= 0 ? 1 : -1)) / tr.L;
      u = clamp(u, 0, 1);
      const p = track.pointAt(u);
      const tan = track.tangentAt(u);
      car.mesh.position.set(p.x, p.y + 0.28, p.z);
      const yaw = Math.atan2(tan.x, tan.z);
      // The locomotive always faces increasing track distance; when it reverses it backs up,
      // so coaches never flip 180° at the end of the line.
      car.mesh.rotation.y = yaw + Math.PI;
      car.mesh.rotation.x = 0; car.mesh.rotation.z = 0;
      // body sway from track curvature and acceleration (all cars lean in a curve)
      const du = 0.004;
      const t0 = track.tangentAt(clamp(u - du, 0, 1)), t1 = track.tangentAt(clamp(u + du, 0, 1));
      const curvature = wrap(Math.atan2(t1.x, t1.z) - Math.atan2(t0.x, t0.z)) / (du * 2);
      const speedK = clamp(Math.abs(tr.speed) / 24, 0, 1.5);
      const lean = clamp(curvature * tr.speed * Math.abs(tr.speed) * 0.0022, -0.12, 0.12);
      const wobble = Math.sin(this.time * 8 + car.off * 0.7) * 0.004 * speedK;
      car.mesh.rotation.z = lean + wobble;
      car.mesh.rotation.x = clamp(-accel * 0.0018, -0.035, 0.035);
      // slight vertical bounce over rail joints
      car.mesh.position.y += Math.sin(this.time * 6 + car.off) * 0.006 * speedK;
      if (tr.derailed) {
        const tt = clamp(tr.derailT, 0, 4);
        const k = Math.min(1, tt * 0.9);
        car.mesh.rotation.z = (car.isLoco ? 1.08 : 0.7 + 0.22 * Math.sin(car.off)) * k
          + Math.sin(tt * 5 + car.off) * 0.14 * Math.max(0, 1 - tt * 0.4);
        car.mesh.rotation.x = (-0.18 + 0.22 * Math.sin(car.off * 1.7 + tt)) * k;
        car.mesh.rotation.y += Math.sin(tt * 2 + car.off) * 0.18 * k;
        car.mesh.position.x += Math.cos(car.off) * 0.9 * k;
        car.mesh.position.z += Math.sin(car.off * 1.3) * 0.9 * k;
        car.mesh.position.y -= Math.max(0, 0.55 - tt * 0.18) + Math.abs(Math.sin(tt * 3 + car.off)) * 0.35 * Math.max(0, 1 - tt * 0.5);
        if (tr.derailT > 0.4 && car.mesh.position.y > 1.75) this.smokePuff?.(car.mesh.position);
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
      tr.speed = Math.max(0, Math.abs(tr.speed) - 14 * dt) * (tr.speed < 0 ? -1 : 1);
      if (tr.derailT > 7) this._resetTrain();
      this._placeTrain(dt);
      return;
    }
    const driving = tr.playerDriving && p.vehicle === tr;
    if (driving) {
      const inp = this.input || {};
      const thr = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
      // W pulls in the current direction, S brakes and then reverses out of a dead end.
      tr.speed += thr * (thr > 0 ? 5.2 : 7.4) * tr.dir * dt;
      tr.speed -= tr.speed * 0.12 * dt;
      tr.speed = clamp(tr.speed, -34, 46);
      if (inp.brake) tr.speed *= Math.pow(0.15, dt);
    } else {
      // autonomous shuttle service: brake for the dead ends, pause, reverse, pull away.
      const toEnd = tr.dir > 0 ? tr.L - tr.s : tr.s;
      if (tr.pauseT > 0) {
        tr.pauseT -= dt;
        tr.speed = 0;
        if (tr.pauseT <= 0) {
          tr.dir *= -1;
          tr.pauseT = 0;
          tr.reversing = false;
          tr.speed = 3.2 * tr.dir; // pull away from the bumper, do not re-park every frame
        }
      } else {
        let target = 15;
        if (toEnd < 130) target = Math.min(target, 2.2 + toEnd * 0.105);
        tr.speed += clamp(target * tr.dir - tr.speed, -10 * dt, 6 * dt);
      }
    }
    tr.s += tr.speed * dt;
    let derail = false;
    if (tr.s >= tr.L) {
      tr.s = tr.L;
      if (tr.speed > 13) derail = true;
      else {
        if (tr.speed > 0) tr.speed = 0;
        if (driving) { tr.dir = -1; tr.s -= 0.05; }
        else if (tr.pauseT <= 0 && !tr.reversing) { tr.pauseT = 2.2; tr.reversing = true; }
        else if (tr.reversing) tr.s -= 0.05;
      }
    } else if (tr.s <= 0) {
      tr.s = 0;
      if (tr.speed < -13) derail = true;
      else {
        if (tr.speed < 0) tr.speed = 0;
        if (driving) { tr.dir = 1; tr.s += 0.05; }
        else if (tr.pauseT <= 0 && !tr.reversing) { tr.pauseT = 2.2; tr.reversing = true; }
        else if (tr.reversing) tr.s += 0.05;
      }
    }
    if (tr.impact > 22 && !tr.derailed) derail = true;
    if (derail) {
      tr.derailed = true; tr.derailT = 0; tr.s = clamp(tr.s, 2, tr.L - 2);
      this.feed('<b>ЧП на железной дороге:</b> состав сошёл с рельсов на тупиковой станции!', true);
      this.toast('Поезд сошёл с рельсов!');
      this.explode(tr.cars[0].mesh.position.clone());
      if (p.vehicle === tr) { this.exitVehicle(true); this.damagePlayer(34, 'Крушение поезда'); }
    }
    tr.impact = Math.max(0, tr.impact - dt * 8);
    if (driving && p.vehicle === tr) {
      const pos = tr.cars[0].mesh.position;
      p.pos.set(pos.x, pos.y + 2.5, pos.z);
    }
    this._placeTrain(dt);
    this._trainTrafficCollisions(dt);
  }

  _trainTrafficCollisions(dt) {
    const tr = this.train;
    if (tr.derailed) return;
    for (const car of tr.cars) {
      const cp = car.mesh.position;
      for (const v of this.vehicles) {
        if (!v || v.removed || v.kind !== 'car' || v === this.player.vehicle) continue;
        v._trainHitT = v._trainHitT || -99;
        if (this.time - v._trainHitT < 0.35) continue;
        const dx = v.pos.x - cp.x, dz = v.pos.z - cp.z;
        if (Math.abs(dx) > 16 || Math.abs(dz) > 16) continue;
        const d = Math.hypot(dx, dz);
        const r = (car.isLoco ? 8.2 : 8.0) + Math.max(v.halfL, v.halfW) * 0.8;
        if (d > r || d < 0.001) continue;
        v._trainHitT = this.time;
        const impact = Math.abs(tr.speed) * 0.7 + Math.abs(v.speed) * 1.3;
        const nx = dx / d, nz = dz / d, push = r - d + 0.25;
        v.pos.x += nx * push; v.pos.z += nz * push;
        v.speed *= -0.25;
        v.rollV = (v.rollV || 0) + clamp(impact * 0.06, 0, 2.4) * (Math.random() < 0.5 ? -1 : 1);
        v.health -= impact * 0.8;
        if (v.health <= 0 && !v.wrecked) this._wreckCar(v);
        if (impact > 8) {
          tr.impact += impact * (v.mass > 2 ? 1.5 : 0.9);
          this.feed('<b>Железная дорога:</b> столкновение с составом!', true);
        }
        break;
      }
    }
    // The player's own vehicle can shove the train hard enough to derail it.
    const pv = this.player.vehicle;
    if (pv && pv.kind === 'car' && !pv.wrecked) {
      pv._trainHitT = pv._trainHitT || -99;
      for (const car of tr.cars) {
        if (this.time - pv._trainHitT < 0.6) break;
        const cp = car.mesh.position;
        const dx = pv.pos.x - cp.x, dz = pv.pos.z - cp.z;
        const d = Math.hypot(dx, dz);
        const r = (car.isLoco ? 8.7 : 8.4) + Math.max(pv.halfL, pv.halfW) * 0.85;
        if (d > r || d < 0.001) continue;
        pv._trainHitT = this.time;
        const impact = Math.abs(tr.speed) * 0.8 + Math.abs(pv.speed) * 1.5;
        const nx = dx / d, nz = dz / d, push = r - d + 0.2;
        pv.pos.x += nx * push; pv.pos.z += nz * push;
        pv.speed *= pv.mass > 2.5 ? -0.08 : -0.32;
        pv.rollV = clamp((pv.rollV || 0) + (Math.random() < 0.5 ? -1 : 1) * clamp(impact * 0.09, 0.3, 2.6), -2.6, 2.6);
        pv.health -= impact * (pv.spec?.armored ? 0.35 : 0.9);
        if (impact > 10) {
          tr.impact += impact * (pv.mass > 2.5 ? 1.8 : 1.0);
          this.damagePlayer(clamp(impact * 0.6, 4, 42), 'Столкновение с поездом');
          this.toast(pv.mass > 2.5 ? 'Тяжёлая техника таранит состав!' : 'Столкновение с поездом!');
          this.feed('<b>Железная дорога:</b> автомобиль протаранил состав. Сход с рельсов возможен!', true);
          this.crime(1, 'таран железнодорожного состава');
        }
        if (pv.health <= 0 && !pv.wrecked) this._wreckCar(pv);
        break;
      }
    }
  }

  _resetTrain() {
    const tr = this.train;
    tr.derailed = false; tr.derailT = 0; tr.s = tr.L * 0.42; tr.speed = 8; tr.dir = -1; tr.pauseT = 0;
    tr.impact = 0; tr.reversing = false;
    this.feed('Железнодорожная служба: путь восстановлен, движение возобновлено.');
    this._placeTrain(0.016);
  }

  // ------------------------------------------------------------------ driving physics for player/police
  _driveCar(v, dt, throttle, steer, handbrake) {
    const spec = v.spec, shape = spec.shape;
    const maxSpeed = spec.maxSpeed, accel = spec.accel;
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
    v.heading -= steer * speedFactor * turnRate * dt * (v.speed >= 0 ? 1 : -1);
    v.steer += (steer - v.steer) * Math.min(1, dt * 7);
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    v.pos.x += f.x * v.speed * dt; v.pos.z += f.z * v.speed * dt;
    // body roll from cornering and impacts
    const targetRoll = -steer * clamp(Math.abs(v.speed) / maxSpeed, 0, 1) * 0.085 * (shape === 'bus' || shape === 'van' ? 1.9 : 1.2);
    v.rollV += (targetRoll - v.roll) * 22 * dt; v.rollV *= Math.pow(0.06, dt); v.roll += v.rollV * dt;
    v.roll = clamp(v.roll, -1.35, 1.35);
    if (Math.abs(v.roll) > 1.28) { v.speed *= Math.pow(0.2, dt); if (Math.random() < dt * 2) this.feed('<b>Патруль:</b> перевёрнутая машина на дороге. Движение затруднено.', true); }
    // wheels
    v.wheelSpin += v.speed * dt / (spec.wheelR || 0.37);
    for (const wh of (v.mesh.userData.wheels || [])) wh.pivot.rotation.x = v.wheelSpin * (wh.radius ? (spec.wheelR || 0.37) / wh.radius : 1);
    for (const wh of (v.mesh.userData.frontWheels || [])) wh.pivot.rotation.y = clamp(steer, -1, 1) * 0.42;
  }

  // ------------------------------------------------------------------ messaging / damage
  feed(html, warn = false) { this.hooks.onFeed?.(html, warn); }
  toast(text) { this.hooks.onToast?.(text); }

  damagePlayer(amount, reason = '') {
    const p = this.player;
    if (p.dead || amount <= 0) return;
    let dmg = amount;
    if (p.armor > 0) {
      const absorbed = Math.min(p.armor, dmg * 0.72);
      p.armor = Math.max(0, p.armor - absorbed);
      dmg -= absorbed;
      if (p.armor <= 0) this.toast('Бронежилет пробит');
    }
    p.health = Math.max(0, p.health - dmg);
    p.flash = 1;
    this.hooks.onDamage?.(dmg);
    if (p.health <= 0) this._die(reason || 'Тяжёлые ранения');
  }

  _die(reason, title = 'WASTED') {
    const p = this.player;
    if (p.dead) return;
    p.dead = true; p.deadTimer = 0; p.deathTitle = title; p.deathReason = reason;
    if (p.vehicle) this.exitVehicle(true);
    p.vy = 0; p.onGround = true;
    p.mesh.visible = true; p.mesh.rotation.x = 0;
    this.footMode = null;
    this.hooks.onWasted?.(title, title === 'BUSTED' ? `${reason} · залог $150` : `${reason} · доставлены в центральную больницу`);
    this._clearPolice(true);
  }

  _respawn() {
    const p = this.player;
    p.pos.set(20, GROUND_Y, 38); p.heading = Math.PI; p.speed = 0; p.health = 100; p.armor = 0; p.dead = false; p.deadTimer = 0;
    p.vy = 0; p.onGround = true; p.cash = Math.max(0, p.cash - (p.deathTitle === 'BUSTED' ? 150 : 100));
    p.mesh.visible = true; p.mesh.rotation.set(0, p.heading, 0); p.mesh.position.copy(p.pos);
    for (const g of this.guards) this.scene.remove(g.mesh);
    this.guards.length = 0;
    for (const b of this.barricades) this._removeBarricade(b);
    this.barricades.length = 0;
    this.camYaw = 0; this.camPitch = 0.18;
    this.setWantedRaw(0); p.wantedDecay = 0; this.policePlan = null;
    this.policeSearch = null; p.identified = false; p.policeDesc = null; p.hiddenT = 0;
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
      const moving = Math.abs(this.train.speed) > 7;
      consider(this.train, 'train', lp.x, lp.z, 9, moving ? 'Дождитесь остановки локомотива' : 'Сесть в локомотив LS-7');
    }
    for (const v of this.vehicles) {
      if (v.isAmbient) continue;
      if (v.kind === 'car') {
        if (v.wrecked) continue;
        if (v.driver === 'police') continue;
        if (v.driver === 'player') continue;
        const nm = v.spec.name;
        consider(v, 'car', v.pos.x, v.pos.z, 5.2, v.driver === 'ai' ? `Угнать ${nm}` : `Сесть в ${nm}`);
      } else if (v.kind === 'plane') {
        if (v.driver === 'player') continue;
        consider(v, 'plane', v.pos.x, v.pos.z, 7.5, 'Сесть в самолёт Shamal');
      } else if (v.kind === 'heli') {
        if (v.driver === 'player') continue;
        consider(v, 'heli', v.pos.x, v.pos.z, 6, 'Сесть в вертолёт Maverick');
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
      if (this.train.derailed) { this.toast('Состав сошёл с рельсов — посадка невозможна'); return; }
      if (Math.abs(this.train.speed) > 7) { this.toast('Слишком быстро — дождитесь остановки состава'); return; }
      this.train.playerDriving = true; p.vehicle = this.train; p.mesh.visible = false;
      this.train.throttle = 0;
      this.train.dir = Math.abs(this.train.speed) < 0.2 ? this.train.dir : Math.sign(this.train.speed);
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
      const msg = v.kind === 'plane' ? 'Самолёт Shamal · W — разгон, на скорости 35 м/с взлёт; Пробел — вверх, Ctrl — вниз' :
        v.kind === 'heli' ? 'Вертолёт Maverick · W/S — вперёд/назад, Пробел — вверх, Ctrl — вниз, A/D — поворот' :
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
      let moved = false;
      if (this.world.isLand(nx, nz) && !this._insideBuilding(nx, nz, 0.45)) { p.pos.x = nx; p.pos.z = nz; moved = true; }
      else if (this.world.isLand(nx, p.pos.z) && !this._insideBuilding(nx, p.pos.z, 0.45)) { p.pos.x = nx; moved = true; }
      else if (this.world.isLand(p.pos.x, nz) && !this._insideBuilding(p.pos.x, nz, 0.45)) { p.pos.z = nz; moved = true; }
      p.heading += wrap(Math.atan2(vx, vz) - p.heading) * Math.min(1, dt * 12);
      p.mesh.rotation.y = p.heading;
      p.speed = speed;
      animateHuman(p.mesh, dt, true, running, 1, { speed, air: !p.onGround });
    } else {
      p.speed = 0;
      animateHuman(p.mesh, dt, false, false, 1, { speed: 0, air: !p.onGround });
    }
    p.mesh.position.copy(p.pos);
    // police proximity: on-foot arrest at 1–2 stars; 3+ units shoot on sight
    for (const u of this.policeUnits) {
      if (u.kind === 'policeHeli' || !u.pos || u.wrecked) continue;
      if (u.unitRole === 'police' && p.wanted > 0 && p.wanted <= 2 && dist2d(u.pos, p.pos) < 7.8 && Math.abs(u.speed) < 4.2) {
        this._die('Полиция LCPD задержала подозреваемого', 'BUSTED');
        return;
      }
    }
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
      if (v.mesh.userData.rotor2) v.mesh.userData.rotor2.rotation.y -= dt * 34;
      if (tail) tail.rotation.x += dt * 40;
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
  _integrateCar(v, dt) {
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    v.pos.x += f.x * v.speed * dt; v.pos.z += f.z * v.speed * dt;
    v.wheelSpin = (v.wheelSpin || 0) + v.speed * dt / (v.spec.wheelR || 0.37);
    for (const wh of (v.mesh.userData.wheels || [])) wh.pivot.rotation.x = v.wheelSpin * (wh.radius ? (v.spec.wheelR || 0.37) / wh.radius : 1);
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
      v.speed *= -0.2; v.rollV += (Math.random() - 0.5) * 1.5; v.rollV = clamp(v.rollV, -2.2, 2.2);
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
      const into = -(f.x * (dx / d) + f.z * (dz / d)) * Math.sign(v.speed || 1) + 1;
      const impact = Math.abs(v.speed);
      if (impact > 1.5) {
        v.speed *= -0.18;
        // one impact per contact, not every frame of it
        if (this.time - (v.lastDmgT || -99) > 0.5) {
          v.lastDmgT = this.time;
          const isPlayer = v === p.vehicle;
          v.rollV += (Math.random() - 0.5) * Math.min(1.8, impact * 0.07);
          if (isPlayer && impact > 9 && dt > 0) { this.damagePlayer(Math.min(14, impact * 0.3), 'Столкновение со зданием'); v.rollV += 0.8; }
          const scale = isPlayer ? 1 : 0.45;
          v.health -= impact * (v.spec.armored ? 0.6 : 1.1) * scale;
        }
      }
      break;
    }
    if (v.health <= 0 && !v.wrecked) this._wreckCar(v);
  }

  _wreckCar(v) {
    v.wrecked = true; v.health = 5; v.driver = 'none'; v.wreckT = 0; v.sirenOn = false;
    v.speed = 0;
    if (v === this.player.vehicle) { this.toast('Машина уничтожена!'); this.exitVehicle(true); this.damagePlayer(28, 'Взрыв автомобиля'); }
    else if (v.mesh === this.player.vehicle?.mesh) { /* noop */ }
    this.explode(v.pos.clone().add(new THREE.Vector3(0, 1, 0)));
    // char the paint
    v.mesh.traverse(o => { if (o.isMesh && o.material && o.material.color && o !== v.mesh) { if (o.material.emissive) return; o.material = o.material.clone(); o.material.color.multiplyScalar(0.12); } });
    this.feed('<b>Пожарная служба:</b> возгорание транспортного средства. Будьте осторожны.');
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
        if (v.driver === 'ai') {
          this._trafficUpdate(v, dt, t);
          this._integrateCar(v, dt);
          // traffic cars roll from steering
          const tgtRoll = -v.steer * clamp(Math.abs(v.speed) / 30, 0, 1) * 0.05;
          v.roll += (tgtRoll - v.roll) * Math.min(1, dt * 5);
        } else if (v.driver === 'police') {
          this._policeDrive(v, dt, t);
        } else if (v.driver === 'none') {
          v.speed *= Math.pow(0.03, dt);
          if (Math.abs(v.speed) > 0.02) this._integrateCar(v, dt); else v.speed = 0;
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
        if (v.driver !== 'player') {
          if (v.kind === 'boat') {
            v.pos.y = this.world.waveHeight(v.pos.x, v.pos.z, t) + 0.42;
            v.mesh.position.copy(v.pos);
            v.mesh.rotation.z = Math.sin(t * 1.3 + v.pos.x) * 0.06;
            v.mesh.rotation.x = Math.sin(t * 1.1 + v.pos.z) * 0.04;
          } else {
            const rotor = v.mesh.userData.rotor;
            const live = v.driver === 'police' ? 30 : 1.4;
            if (rotor) rotor.rotation.y += dt * live;
            if (v.mesh.userData.rotor2) v.mesh.userData.rotor2.rotation.y -= dt * live;
            const tail = v.mesh.userData.tailRotor;
            if (tail) tail.rotation.x += dt * live * 1.4;
            v.mesh.position.copy(v.pos);
            v.mesh.rotation.y = v.heading + Math.PI;
          }
        }
      }
    }
    this._vehiclePairs(dt);
    this._cleanupTraffic();
  }

  _vehiclePairs(dt) {
    const cars = this.vehicles.filter(v => v && !v.removed && v.kind === 'car');
    const p = this.player;
    for (let i = 0; i < cars.length; i++) {
      const a = cars[i];
      for (let j = i + 1; j < cars.length; j++) {
        const b = cars[j];
        const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z;
        if (Math.abs(dx) > 10 || Math.abs(dz) > 10) continue;
        const d = Math.hypot(dx, dz);
        const ra = a.halfL * 0.62 + a.halfW * 0.34, rb = b.halfL * 0.62 + b.halfW * 0.34;
        const minD = ra + rb;
        if (d >= minD || d < 0.001) continue;
        const nx = dx / d, nz = dz / d, overlap = minD - d;
        const wa = a.wrecked ? 0 : 1 / a.mass, wb = b.wrecked ? 0 : 1 / b.mass;
        const ws = wa + wb || 1;
        if (wa) { a.pos.x -= nx * overlap * (wa / ws); a.pos.z -= nz * overlap * (wa / ws); }
        if (wb) { b.pos.x += nx * overlap * (wb / ws); b.pos.z += nz * overlap * (wb / ws); }
        const fa = { x: Math.sin(a.heading), z: Math.cos(a.heading) }, fb = { x: Math.sin(b.heading), z: Math.cos(b.heading) };
        const vax = fa.x * a.speed, vaz = fa.z * a.speed, vbx = fb.x * b.speed, vbz = fb.z * b.speed;
        const rel = (vax - vbx) * nx + (vaz - vbz) * nz;
        if (rel < 0) {
          // approaching: exchange normal momentum softly
          const jimp = -(1.35 * rel) / ws;
          if (wa) { a.speed += (jimp * nx * fa.x + jimp * nz * fa.z) * 0.55 * -1; a.speed *= 0.88; }
          if (wb) { b.speed += (jimp * nx * fb.x + jimp * nz * fb.z) * 0.55; b.speed *= 0.88; }
          const impact = -rel;
          const freshHit = this.time - (a.lastPairHit || -99) > 0.5 || this.time - (b.lastPairHit || -99) > 0.5;
          if (impact > 3 && freshHit) {
            a.lastPairHit = b.lastPairHit = this.time;
            if (wa) a.rollV += clamp(-impact * 0.09 * (Math.random() * 0.6 + 0.4), -1.6, 1.6);
            if (wb) b.rollV += clamp(impact * 0.09 * (Math.random() * 0.6 + 0.4), -1.6, 1.6);
            if (p.vehicle === a || p.vehicle === b) {
              const other = p.vehicle === a ? b : a;
              const hvy = other.mass || 1;
              this.damagePlayer(clamp(impact * 0.32 * (hvy > 1.5 ? 1.3 : 0.8), 1, 22), 'Дорожно-транспортное происшествие');
              if (impact > 7) this.toast('Столкновение!');
              p.flash = 0.8;
            }
            if (!a.spec.armored) a.health -= impact * 0.6 * (a.driver === 'player' ? 1 : 0.5);
            if (!b.spec.armored) b.health -= impact * 0.6 * (b.driver === 'player' ? 1 : 0.5);
            if (a.health <= 0 && !a.wrecked) this._wreckCar(a);
            if (b.health <= 0 && !b.wrecked) this._wreckCar(b);
          }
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
    const plan = { police: 0, swat: 0, fbi: 0, army: 0, tank: 0, heli: 0 };
    if (w <= 0) return plan;
    plan.police = w === 1 ? 1 : w === 2 ? 3 : w <= 4 ? 3 : 4;
    if (w >= 3) plan.swat = w >= 5 ? 2 : 1;
    if (w >= 4) plan.fbi = w >= 6 ? 2 : 1;
    if (w >= 5) plan.army = w >= 6 ? 2 : 1;
    if (w >= 6) plan.tank = 1;
    if (w >= 3) plan.heli = 1;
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
      if (u.kind === 'car') {
        const i = this.vehicles.indexOf(u);
        if (i >= 0) this.vehicles.splice(i, 1);
      }
    }
    this.policeUnits = [];
    this.policeSpawnCd = 0;
  }

  syncPolice() {
    const w = this.player.wanted;
    if (w <= 0) { this._clearPolice(); return; }
    const plan = this._planFor(w);
    const count = { police: 0, swat: 0, fbi: 0, army: 0, tank: 0, heli: 0 };
    for (const u of this.policeUnits) if (u && !u.removed) count[u.unitRole] = (count[u.unitRole] || 0) + 1;
    // immediate first responders so escalation is felt right away
    const order = ['police', 'police', 'swat', 'fbi', 'army', 'tank', 'heli'];
    for (const role of order) {
      if (this.policeUnits.length >= 12) break;
      if ((count[role] || 0) < plan[role]) {
        this._spawnPoliceUnit(role);
        count[role] = (count[role] || 0) + 1;
        if (this.policeUnits.length >= 4 && role !== 'police') break;
      }
    }
    // the wanted level just dropped: surplus units leave immediately
    for (const role of Object.keys(plan)) {
      while ((count[role] || 0) > plan[role]) {
        const candidates = this.policeUnits.filter(u => u && !u.removed && u.unitRole === role && u !== this.player.vehicle && !u.wrecked);
        if (!candidates.length) break;
        const far = candidates.sort((a, b) => dist2d(b.pos, this.player.pos) - dist2d(a.pos, this.player.pos))[0];
        this.scene.remove(far.mesh); far.removed = true;
        const vi = this.vehicles.indexOf(far); if (vi >= 0) this.vehicles.splice(vi, 1);
        const pi = this.policeUnits.indexOf(far); if (pi >= 0) this.policeUnits.splice(pi, 1);
        count[role]--;
      }
    }
  }

  _spotClear(x, z) {
    return this.world.isLand(x, z) && !this._insideBuilding(x, z, 3.2);
  }

  // Find a road-level point on land at roughly the requested distance from the player,
  // working on any island (not only the central grid).
  _spawnSpot(nearHint) {
    const p = this.player;
    const want = nearHint || (p.wantedDecay > 0.8 ? rand(115, 165) : rand(62, 110));
    let spot = null;
    for (let k = 0; k < 70 && !spot; k++) {
      const ang = Math.random() * Math.PI * 2;
      const r = want + rand(-16, 16);
      const x = p.pos.x + Math.cos(ang) * r, z = p.pos.z + Math.sin(ang) * r;
      if (this._spotClear(x, z) && dist2d({ x, z }, p.pos) > 34) spot = { x, z };
    }
    if (!spot) {
      for (const r of [want, want - 20, want + 20, 45, 30, 20]) {
        for (let a = 0; a < 16 && !spot; a++) {
          const x = p.pos.x + Math.cos(a / 16 * 6.283) * r, z = p.pos.z + Math.sin(a / 16 * 6.283) * r;
          if (r > 8 && this._spotClear(x, z)) spot = { x, z };
        }
        if (spot) break;
      }
    }
    return spot || { x: p.pos.x + 40, z: p.pos.z + 40 };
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
    if (this.policeUnits.length >= 12) return;
    if (role === 'heli') {
      const mesh = createHeliMesh(true); mesh.rotation.order = 'YXZ';
      const ang = Math.random() * 6.28;
      const u = {
        kind: 'policeHeli', type: 'policeHeli', mesh, spec: mesh.userData.spec, driver: 'police',
        pos: new THREE.Vector3(p.pos.x + Math.cos(ang) * 90, Math.max(42, p.pos.y + 34), p.pos.z + Math.sin(ang) * 90),
        heading: ang, orbitA: ang, speed: 0, mass: 2, radius: 4, halfL: 4, halfW: 2,
        health: 170, maxHealth: 170, unitRole: 'heli', wantedAtSpawn: Math.max(1, p.wanted),
        ai: { shootT: rand(1.2, 2.2) }, sirenT: 0, sirenOn: true, lightbar: mesh.userData.lightbar
      };
      this.scene.add(mesh); this.vehicles.push(u); this.policeUnits.push(u);
      return u;
    }
    const type = this._roleType(role);
    const spot = this._spawnSpot(nearHint);
    const heading = Math.atan2(p.pos.x - spot.x, p.pos.z - spot.z);
    const v = this.addVehicle(type, spot.x, spot.z, heading, { driver: 'police' });
    v.unitRole = role; v.wantedAtSpawn = Math.max(1, p.wanted);
    v.ai = { shootT: rand(0.7, 1.8), stuckT: 0, unstickT: 0, unstickSteer: 1, blockT: 0 };
    v.sirenOn = true;
    const hp = role === 'swat' || role === 'fbi' ? 280 : role === 'army' ? 340 : role === 'tank' ? 640 : 210;
    v.health = hp; v.maxHealth = hp;
    v.speed = role === 'tank' ? 4 : 14;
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
    if (total >= Object.values(plan).reduce((a, b) => a + b, 0) || total >= 12) return;
    for (const role of ['police', 'swat', 'fbi', 'army', 'tank', 'heli']) {
      if ((counts[role] || 0) < plan[role]) {
        this._spawnPoliceUnit(role);
        this.policeSpawnCd = 1.15;
        break;
      }
    }
  }

  // ------------------------------------------------------------------ roadblocks & private guards
  _findBarricadeSpot(center, range = 110) {
    const p = this.player;
    const roads = this.world.roads || [];
    const candidates = [];
    for (const r of roads) {
      const horizontal = r.w > r.d;
      const distRoad = Math.hypot(r.cx - center.x, r.cz - center.z);
      if (distRoad > range + Math.max(r.w, r.d) * 0.5) continue;
      for (let i = 0; i < 5; i++) {
        const along = rand(-0.4, 0.4) * Math.max(r.w, r.d);
        const x = horizontal ? r.cx + along : r.cx;
        const z = horizontal ? r.cz : r.cz + along;
        if (Math.abs(x - r.cx) > r.w / 2 - 3 || Math.abs(z - r.cz) > r.d / 2 - 3) continue;
        const dPlayer = dist2d({ x, z }, p.pos);
        if (dPlayer < 42 || dPlayer > range) continue;
        if (!this.world.isLand(x, z) || this._insideBuilding(x, z, 3.6)) continue;
        if (this.barricades.some(b => Math.hypot(b.x - x, b.z - z) < 55)) continue;
        candidates.push({ x, z, horizontal, score: Math.abs(dPlayer - 80) + rand(0, 18) });
      }
    }
    candidates.sort((a, b) => a.score - b.score);
    return candidates[0] || null;
  }

  _spawnBarricade() {
    const p = this.player;
    const center = this.policeSearch?.center || p.pos;
    const spot = this._findBarricadeSpot(center);
    if (!spot) return null;
    const mesh = createBarricadeMesh();
    mesh.position.set(spot.x, GROUND_Y - 0.02, spot.z);
    mesh.rotation.y = spot.horizontal ? Math.PI / 2 : 0;
    this.scene.add(mesh);
    const axis = spot.horizontal ? 'z' : 'x';
    const b = {
      mesh, x: spot.x, z: spot.z, axis, halfLen: 6.4, halfWidth: 1.35,
      lights: mesh.userData.lights, born: this.time, phase: Math.random() * 6
    };
    this.barricades.push(b);
    const units = this.policeUnits.filter(u => u && !u.removed && u.unitRole === 'police').length;
    this.feed('<b>Диспетчер:</b> на маршруте выставлен дорожный блокпост. Оцепление перекрывает полосы.', true);
    this.toast('Впереди дорожный блокпост');
    this.callBlipUntil = this.time + 30;
    if (units === 0 && p.wanted >= 2) this._spawnPoliceUnit('police', 70);
    return b;
  }

  _removeBarricade(b) {
    if (!b) return;
    if (b.mesh) this.scene.remove(b.mesh);
    const i = this.barricades.indexOf(b);
    if (i >= 0) this.barricades.splice(i, 1);
  }

  _updateBarricades(dt) {
    const p = this.player;
    if (p.wanted <= 0) {
      for (const b of [...this.barricades]) this._removeBarricade(b);
      this.barricadeCd = 0;
      return;
    }
    const max = p.wanted >= 4 ? 3 : p.wanted >= 2 ? 2 : 0;
    if (!max) return;
    if (this.barricades.length < max) {
      this.barricadeCd -= dt;
      if (this.barricadeCd <= 0) {
        this._spawnBarricade();
        this.barricadeCd = p.wanted >= 3 ? 9 : 16;
      }
    }
    for (const b of this.barricades) {
      if (b.lights) {
        b.phase += dt;
        const on = Math.sin(b.phase * 9) > 0;
        b.lights.red.emissiveIntensity = on ? 2.4 : 0.15;
        b.lights.blue.emissiveIntensity = on ? 0.15 : 2.4;
      }
      if (dist2d(p.pos, b) > 340) { this._removeBarricade(b); break; }
    }
    // physical blockers: cars bounce, the player takes damage and spins out
    for (const b of this.barricades) {
      for (const v of this.vehicles) {
        if (!v || v.removed || v.kind !== 'car' || v.wrecked) continue;
        const dx = v.pos.x - b.x, dz = v.pos.z - b.z;
        const along = b.axis === 'x' ? dx : dz;
        const cross = b.axis === 'x' ? dz : dx;
        const vHalfAlong = (b.axis === 'x' ? v.halfL : v.halfW) * 0.8;
        const vHalfCross = (b.axis === 'x' ? v.halfW : v.halfL) * 0.8;
        if (Math.abs(along) > b.halfLen + vHalfAlong || Math.abs(cross) > b.halfWidth + vHalfCross) continue;
        const sign = cross >= 0 ? 1 : -1;
        const push = b.halfWidth + vHalfCross - Math.abs(cross);
        if (b.axis === 'x') v.pos.z += sign * push; else v.pos.x += sign * push;
        const impact = Math.abs(v.speed);
        v.speed *= -0.16;
        v.rollV = clamp(v.rollV + sign * clamp(impact * 0.12, 0.4, 2.2), -2.4, 2.4);
        if (v === p.vehicle) {
          if (impact > 5) this.damagePlayer(clamp(impact * 1.5, 3, 26), 'Столкновение с блокпостом');
          this.toast('Дорожный блокпост! Объезжайте или тараньте');
          this.crime(1, 'таран полицейского оцепления');
        } else if (v.driver === 'ai' && impact > 3) {
          v.health -= impact * 1.2;
          if (v.health <= 0 && !v.wrecked) this._wreckCar(v);
        }
      }
      if (!p.vehicle && !p.dead) {
        const dx = p.pos.x - b.x, dz = p.pos.z - b.z;
        const along = b.axis === 'x' ? dx : dz, cross = b.axis === 'x' ? dz : dx;
        if (Math.abs(along) < b.halfLen + 0.5 && Math.abs(cross) < b.halfWidth + 0.5) {
          const sign = cross >= 0 ? 1 : -1;
          if (b.axis === 'x') p.pos.z = b.z + sign * (b.halfWidth + 0.6);
          else p.pos.x = b.x + sign * (b.halfWidth + 0.6);
        }
      }
    }
  }

  _updateGuards(dt) {
    const p = this.player;
    for (let gi = this.guards.length - 1; gi >= 0; gi--) {
      const g = this.guards[gi];
      if (g.dead) {
        g.deadT = (g.deadT || 0) + dt;
        if (g.deadT > 14) { this.scene.remove(g.mesh); this.guards.splice(gi, 1); }
        continue;
      }
      if (p.dead) { animateHuman(g.mesh, dt, false, false, 1); continue; }
      let dx = p.pos.x - g.pos.x, dz = p.pos.z - g.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 46) {
        const s = this._supportSpot(4);
        g.pos.set(s.x, GROUND_Y, s.z);
      }
      const followDist = p.vehicle ? 5.5 : 2.8;
      let moving = false;
      if (dist > followDist) {
        const step = Math.min(dist - followDist, 4.9 * dt);
        const nx = g.pos.x + (dx / (dist || 1)) * step, nz = g.pos.z + (dz / (dist || 1)) * step;
        if (this.world.isLand(nx, nz) && !this._insideBuilding(nx, nz, 0.5)) {
          g.pos.x = nx; g.pos.z = nz; moving = true;
          g.heading += wrap(Math.atan2(dx, dz) - g.heading) * Math.min(1, dt * 9);
        }
      }
      g.mesh.position.copy(g.pos); g.mesh.rotation.y = g.heading;
      g.mesh.rotation.x = 0;
      animateHuman(g.mesh, dt, moving, dist > 9, 1, { speed: moving ? 4.9 : 0 });
      g.shootCd -= dt;
      if (g.shootCd <= 0) {
        let target = null, best = 58;
        for (const u of this.policeUnits) {
          if (!u || u.removed || u.wrecked || !u.pos) continue;
          if (u.kind === 'policeHeli' || u.pos.y > 12) continue;
          const d = dist2d(u.pos, g.pos);
          if (d < best && this._hasLineOfSight(g.pos, u.pos)) { best = d; target = u; }
        }
        if (target) {
          g.shootCd = rand(0.85, 1.45);
          const from = new THREE.Vector3(g.pos.x, g.pos.y + 1.35, g.pos.z);
          const to = new THREE.Vector3(target.pos.x, target.pos.y + 0.8, target.pos.z);
          const hit = Math.random() < 0.62;
          this.spawnTracer(from, hit ? to : to.clone().add(new THREE.Vector3(rand(-2, 2), rand(-1, 1), rand(-2, 2))), 0x8df3b0);
          if (hit) {
            target.health = (target.health ?? 150) - rand(9, 17);
            target.smokeT = 0;
            if (target.health <= 0 && !target.wrecked) this._wreckCar(target);
          }
          g.heading = Math.atan2(target.pos.x - g.pos.x, target.pos.z - g.pos.z);
        } else g.shootCd = 0.5;
      }
    }
    // delivered military hardware is towed away after the contract expires
    for (const v of [...this.vehicles]) {
      if (!v || v.removed || !v.deliveryContract) continue;
      if (this.time - v.deliveredAt > 420 && v !== this.player.vehicle) {
        this.scene.remove(v.mesh); v.removed = true;
        const i = this.vehicles.indexOf(v); if (i >= 0) this.vehicles.splice(i, 1);
        const pi = this.policeUnits.indexOf(v); if (pi >= 0) this.policeUnits.splice(pi, 1);
      }
    }
  }

  _policeShoot(v, dist) {
    const p = this.player;
    const tank = v.type === 'army';
    const f = { x: Math.sin(v.heading), z: Math.cos(v.heading) };
    const from = new THREE.Vector3(v.pos.x + f.x * (tank ? 2.5 : 1.0), v.pos.y + (tank ? 2.2 : 1.45), v.pos.z + f.z * (tank ? 2.5 : 1.0));
    const target = new THREE.Vector3(p.pos.x, p.pos.y + 1.25, p.pos.z);
    const acc = tank ? 0.34 : clamp(0.46 - dist * 0.004 + (p.vehicle ? -0.08 : 0.04), 0.16, 0.5);
    const hit = Math.random() < acc;
    if (hit) {
      if (tank) {
        this.spawnTracer(from, target, 0xffe08a, 0.16);
        this.spawnTracer(from, target, 0xffb347, 0.22);
        this.explode(target.clone());
        this.damagePlayer(clamp(26 + (p.vehicle ? 12 : 0), 0, 42), 'Выстрел из танка');
        this.hooks.shake?.(0.5);
      } else {
        this.spawnTracer(from, target, 0xffe6a0);
        const dmg = rand(3, 6.5) * (v.unitRole === 'swat' || v.unitRole === 'fbi' || v.unitRole === 'army' ? 1.15 : 1);
        this.damagePlayer(dmg, `Огонь ${v.spec.name}`);
      }
      if (this.time > (this._lastHitToast || 0)) {
        this._lastHitToast = this.time + 4;
        this.feed('<b>Патруль:</b> открыт огонь на поражение! Подозреваемый вооружён и опасен.', true);
      }
    } else {
      const miss = target.clone().add(new THREE.Vector3(rand(-3.2, 3.2), rand(-1, 2.2), rand(-3.2, 3.2)));
      this.spawnTracer(from, miss, 0xffe6a0);
    }
  }

  _policeDrive(v, dt, t) {
    const p = this.player;
    const ai = v.ai || (v.ai = { shootT: 1, stuckT: 0, unstickT: 0, unstickSteer: 1, blockT: 0 });
    if (p.dead) { this._driveCar(v, dt, 0, 0, true); this._blinkLightbar(v, dt); return; }
    const dx = p.pos.x - v.pos.x, dz = p.pos.z - v.pos.z, dist = Math.hypot(dx, dz);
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
        const s = this._spawnSpot(clamp(dist * 0.55, 38, 75));
        v.pos.set(s.x, 1.085, s.z); v.speed = 0; v.roll = 0; v.rollV = 0; v.steer = 0;
        v.heading = Math.atan2(p.pos.x - s.x, p.pos.z - s.z);
        ai.blockT = 0;
        ai.unstickT = 0;
      } else {
        ai.unstickT = rand(0.8, 1.25);
        ai.unstickSteer = Math.random() < 0.5 ? 1 : -1;
      }
    }
    // steering target: straight at the suspect when the corridor is clear, else slide around obstacles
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
    let throttle = 1, brake = false;
    let steer = -clamp(err * 2.0, -1, 1);
    if (Math.abs(err) > 0.9) throttle = 0.55;
    if (Math.abs(err) > 1.75) { throttle = sp > 8 ? -0.5 : 0.35; brake = sp > 14; }
    // one-star patrol is deliberately soft: no ramming, early braking, no shooting
    if (p.wanted <= 1) {
      throttle = Math.min(throttle, 0.6);
      if (dist < 13) { throttle = 0; brake = sp > 2.4; }
    }
    const onFoot = !p.vehicle;
    const stopDist = tank ? 34 : onFoot ? (p.wanted <= 2 ? 6.2 : 13) : 4.5;
    if (!tank && dist < stopDist + sp * 0.45) {
      if (sp > 10) throttle = -1; else if (sp > 3.5) { throttle = 0; brake = true; } else throttle = 0;
      if (dist < stopDist - 0.6) throttle = sp > 0.5 ? -0.7 : 0;
      brake = brake || (dist < stopDist + 1.2 && sp > 2.2);
      steer *= 0.4;
    }
    if (tank && dist < 46 && sp > 4) { throttle = -1; brake = false; }
    if (!p.dead) {
      ai.shootT -= dt;
      const canShoot = p.wanted >= 2 || v.wantedAtSpawn >= 2;
      const range = tank ? 68 : 34;
      const minR = tank ? 20 : 6;
      // ground units cannot hit a suspect flying high above them
      const targetAlt = p.vehicle && (p.vehicle.kind === 'heli' || p.vehicle.kind === 'plane') ? p.vehicle.pos.y : 0;
      if (canShoot && dist < range && dist > minR && ai.shootT <= 0 && targetAlt < 16) {
        ai.shootT = tank ? rand(3.6, 4.8) : rand(1.4, 2.2) / (1 + (p.wanted - 1) * 0.06);
        this._policeShoot(v, dist);
      }
    }
    this._driveCar(v, dt, throttle, steer, brake);
    v.sirenOn = true;
    this._blinkLightbar(v, dt);
  }

  _updatePoliceHeli(v, dt, t) {
    const p = this.player, ai = v.ai;
    v.orbitA += dt * 0.42;
    const R = 42, alt = Math.min(240, Math.max(36, p.pos.y + 30));
    const desired = { x: p.pos.x + Math.cos(v.orbitA) * R, z: p.pos.z + Math.sin(v.orbitA) * R, y: alt + Math.sin(t * 0.6) * 3 };
    const k = Math.min(1, dt * 1.1);
    v.pos.x += (desired.x - v.pos.x) * k; v.pos.z += (desired.z - v.pos.z) * k; v.pos.y += (desired.y - v.pos.y) * k;
    const lx = p.pos.x - v.pos.x, lz = p.pos.z - v.pos.z;
    v.heading = Math.atan2(lx, lz);
    v.mesh.position.copy(v.pos);
    v.mesh.rotation.y = v.heading + Math.PI;
    v.mesh.rotation.x = -0.12; v.mesh.rotation.z = 0.16;
    if (v.mesh.userData.rotor) v.mesh.userData.rotor.rotation.y += dt * 36;
    if (v.mesh.userData.rotor2) v.mesh.userData.rotor2.rotation.y -= dt * 36;
    if (v.mesh.userData.tailRotor) v.mesh.userData.tailRotor.rotation.x += dt * 44;
    this._blinkLightbar(v, dt);
    // spotlight cone under the helicopter
    if (!v.cone) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(5.5, 26, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.09, depthWrite: false, side: THREE.DoubleSide }));
      cone.position.set(0, -13, 0); v.mesh.add(cone); v.cone = cone;
    }
    ai.shootT -= dt;
    const dist = Math.hypot(lx, lz);
    if (!p.dead && p.wanted >= 3 && dist < 48 && ai.shootT <= 0) {
      ai.shootT = rand(2.0, 3.0);
      const from = v.pos.clone(); from.y -= 1.0;
      const target = new THREE.Vector3(p.pos.x, p.pos.y + 1.2, p.pos.z);
      if (Math.random() < 0.30) { this.spawnTracer(from, target, 0xfff0b0); this.damagePlayer(rand(4, 7), 'Полицейский вертолёт'); }
      else this.spawnTracer(from, target.clone().add(new THREE.Vector3(rand(-4, 4), rand(-2, 2), rand(-4, 4))), 0xfff0b0);
    }
  }

  _updateWantedDecay(dt) {
    const p = this.player;
    if (p.wanted <= 0 || p.dead) { if (p.wanted <= 0) p.wantedDecay = 0; return; }
    let engaged = false, heliNear = false;
    const airborne = p.vehicle && (p.vehicle.kind === 'heli' || p.vehicle.kind === 'plane') && p.vehicle.pos.y > 8;
    for (const u of this.policeUnits) {
      if (!u || u.removed) continue;
      const d = dist2d(u.pos, p.pos);
      if (u.kind === 'policeHeli') { if (d < 72) heliNear = true; continue; }
      if (u.wrecked || airborne) continue;
      if (d < 30) { engaged = true; break; }
    }
    // active pursuit keeps the heat on; breaking away starts the search clock
    if (engaged) { p.wantedDecay = Math.max(0, p.wantedDecay - dt * 2.5); return; }
    p.wantedDecay += dt * (heliNear ? 0.75 : 1);
    const threshold = 9 + p.wanted * 3;
    if (p.wantedDecay > threshold) {
      const nw = p.wanted - 1;
      p.wantedDecay = threshold * 0.3;
      if (nw > 0) {
        p.wanted = nw;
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
        if (this.time > (p.policeShotT || 0)) { p.policeShotT = this.time + 3.5; this.crime(1, 'вооружённое нападение на полицию'); }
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
    this._updateLandingJet(dt);
  }

  _updateLandingJet(dt) {
    const j = this.landingJet;
    if (!j) return;
    const route = this._jetRoute || (this._jetRoute = [
      [660, 105, 420], [640, 118, 270], [500, 125, 175],
      [320, 122, 170], [165, 105, 250], [128, 78, 405], [180, 58, 410]
    ]);
    if (j.state === 'approach') {
      j.heading = Math.PI / 2; j.speed = 62; j.roll = 0;
      j.pos.x += j.speed * dt;
      const targetY = 1.25 + Math.pow(clamp((470 - j.pos.x) / 292, 0, 1), 1.55) * 54;
      j.pos.y += (targetY - j.pos.y) * Math.min(1, dt * 2.6);
      j.pitch = -clamp((j.pos.y - 1.25) / 60, 0, 1) * 0.12;
      if (j.pos.x >= 470) { j.state = 'rollout'; j.speed = 58; j.pos.y = 1.25; j.pitch = 0.01; }
    } else if (j.state === 'rollout') {
      j.speed = Math.max(0, j.speed - 20 * dt);
      j.pos.x += j.speed * dt; j.pos.y = 1.25; j.pitch = 0.02; j.roll *= 0.9;
      if (j.speed < 0.4) { j.state = 'wait'; j.wait = 4.5; this.feed('<b>Аэропорт Liberty:</b> борт выполнил посадку и освобождает полосу.', false); }
    } else if (j.state === 'wait') {
      j.wait -= dt;
      if (j.wait <= 0) { j.state = 'takeoff'; j.speed = 0; }
    } else if (j.state === 'takeoff') {
      j.speed = Math.min(48, j.speed + 10.5 * dt);
      j.pos.x += j.speed * dt;
      if (j.speed > 29) { j.pos.y += 7.5 * dt; j.pitch = -0.16; }
      if (j.pos.y > 78) { j.state = 'route'; j.wp = 0; }
    } else {
      const target = route[j.wp] || route[route.length - 1];
      const dx = target[0] - j.pos.x, dz = target[2] - j.pos.z;
      const dist = Math.hypot(dx, dz);
      const desired = Math.atan2(dx, dz);
      const err = wrap(desired - j.heading);
      j.heading += clamp(err, -0.95 * dt, 0.95 * dt);
      j.roll = clamp(-err * 0.75, -0.65, 0.65);
      j.pos.x += Math.sin(j.heading) * 65 * dt;
      j.pos.z += Math.cos(j.heading) * 65 * dt;
      j.pos.y += clamp(target[1] - j.pos.y, -14 * dt, 14 * dt);
      j.pitch = clamp((target[1] - j.pos.y) * 0.02, -0.16, 0.18);
      if (dist < 20) {
        j.wp++;
        if (j.wp >= route.length) {
          j.state = 'approach'; j.pos.set(178, 58, AIRPORT.runwayZ);
          j.heading = Math.PI / 2; j.speed = 62; j.roll = 0;
        }
      }
    }
    j.mesh.position.copy(j.pos);
    j.mesh.rotation.y = j.heading + Math.PI;
    j.mesh.rotation.x = j.pitch;
    j.mesh.rotation.z = j.roll;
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
    this._updatePeds(dt);
    this._updatePoliceSpawn(dt);
    this._updateWitnessCalls(dt);
    this._updateSearch(dt);
    this._updateBarricades(dt);
    this._updateGuards(dt);
    this._updateWantedDecay(dt);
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

