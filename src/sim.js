import { BUILDINGS, ROAD, VEHICLES, footprint } from './catalog.js';

export const TILE = 8;
// Большая карта: Заречье с пригородами, промзоной и речным берегом.
export const GRID_W = 56;
export const GRID_H = 42;
export const SAVE_KEY = 'zarechye1999_save_v2';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const key = (x, z) => `${x},${z}`;
const neighbors4 = (x, z) => [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]];

// 1999-й: города почти нет. Есть только грунтовый подъезд с запада.
// Стройбазу, дороги и всю инфраструктуру игрок создаёт сам.
const START_ROADS = (() => {
  const r = [];
  for (let x = 1; x <= 7; x++) r.push([x, 12]);
  return r;
})();

const START_BUILDINGS = [];

const MONTH_NAMES = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

export class Simulation {
  constructor(opts = {}) {
    this.callbacks = {};
    this.roads = new Set();
    this.buildings = [];
    this.occupancy = new Map();
    this.nextId = 1;
    this.dayIndex = 0;
    this.date = new Date(Date.UTC(1999, 2, 1));
    this.money = 6500000;
    this.taxRate = 13;
    this.stocks = { coal: 240, ore: 0, oil: 0, timber: 0, steel: 0, fuel: 0, chemicals: 0, machinery: 0, cement: 0, bricks: 0, electronics: 0, food: 30, goods: 16 };
    this.population = 0;
    this.happiness = 45;
    this.happinessTarget = 45;
    this.fleet = { taxi: 0, bus: 0, truck: 0, crane: 0, ambulance: 0, fire: 0, police: 0, snowplow: 0, ship: 0, train: 0 };
    this.weather = { temp: -5, snow: 0.55, precip: 'snow', noise: 0 };
    this.flags = {};
    this.objectivesDone = {};
    this.firedEvents = new Set();
    this.pendingEvent = null;
    this.nextEventDay = 10;
    this.debtDays = 0;
    this.won = false;
    this.ended = false;
    this.lastFinance = null;
    this.lastDayStats = null;
    this.alertCooldowns = {};
    this.daily = {
      powerRatio: 1, heatRatio: 1, waterRatio: 1, powerSupply: 0, powerDemand: 0,
      heatSupply: 0, heatDemand: 0, waterSupply: 0, waterDemand: 0,
      staffing: 1, jobs: 0, workforce: 0, employed: 0, unemployment: 0,
      foodSat: 1, goodsSat: 1, schoolCover: 0, healthCover: 0, parkCover: 0, shopCover: 0,
      pollution: 0, fuelFactor: 1, coalNeed: 0, coalMined: 0,
      powerCover: 1, heatCover: 1, waterCover: 1,
    };
    this.breakdown = {};
    if (opts.save) this.hydrate(opts.save);
    else this.initTown();
  }

  on(name, fn) { this.callbacks[name] = fn; return this; }
  emit(name, ...a) { try { this.callbacks[name]?.(...a); } catch (e) { console.error(e); } }

  // ---------- setup ----------
  initTown() {
    for (const [x, z] of START_ROADS) this.roads.add(key(x, z));
    for (const b of START_BUILDINGS) this.addRecord(b.type, b.gx, b.gz, b.rot, { status: 'active' });
    this.distributePopulation(0);
    this.computeAll();
    this.happiness = 45;
    this.happinessTarget = 45;
  }

  hydrate(save) {
    this.date = new Date(save.date);
    this.dayIndex = save.dayIndex || 0;
    this.money = save.money ?? 6500000;
    this.taxRate = save.taxRate ?? 13;
    this.stocks = { coal: 240, ore: 0, oil: 0, timber: 0, steel: 0, fuel: 0, chemicals: 0, machinery: 0, cement: 0, bricks: 0, electronics: 0, food: 30, goods: 16, ...(save.stocks || {}) };
    this.fleet = { taxi: 0, bus: 0, truck: 0, crane: 0, ambulance: 0, fire: 0, police: 0, snowplow: 0, ship: 0, train: 0, ...(save.fleet || {}) };
    this.happiness = save.happiness ?? 45;
    this.happinessTarget = this.happiness;
    this.flags = save.flags || {};
    this.objectivesDone = save.objectivesDone || {};
    this.firedEvents = new Set(save.firedEvents || []);
    this.nextEventDay = save.nextEventDay ?? 20;
    this.weather = save.weather || this.weather;
    this.won = !!save.won;
    this.ended = !!save.ended;
    for (const k of save.roads || []) this.roads.add(k);
    for (const b of save.buildings || []) {
      const rec = this.addRecord(b.type, b.gx, b.gz, b.rot, {
        status: b.status, residents: b.residents, progress: b.progress,
        id: b.id,
      });
      if (rec) rec.buildDays = b.buildDays ?? rec.buildDays;
    }
    this.population = this.buildings.filter(b => b.status === 'active').reduce((s, b) => s + (b.residents || 0), 0);
    this.nextId = Math.max(this.nextId, ...this.buildings.map(b => b.id + 1), 1);
    this.computeAll();
    this.updateHappiness();
  }

  serialize() {
    return {
      version: 1,
      date: this.date.toISOString(),
      dayIndex: this.dayIndex,
      money: this.money,
      taxRate: this.taxRate,
      stocks: { ...this.stocks },
      fleet: { ...this.fleet },
      happiness: this.happiness,
      weather: this.weather,
      flags: this.flags,
      objectivesDone: this.objectivesDone,
      firedEvents: [...this.firedEvents],
      nextEventDay: this.nextEventDay,
      won: this.won,
      ended: this.ended,
      roads: [...this.roads],
      buildings: this.buildings.map(b => ({
        id: b.id, type: b.type, gx: b.gx, gz: b.gz, rot: b.rot,
        status: b.status, residents: b.residents, progress: b.progress, buildDays: b.buildDays,
      })),
    };
  }

  addRecord(type, gx, gz, rot = 0, opts = {}) {
    const def = BUILDINGS[type];
    if (!def) return null;
    const fp = footprint(type, rot);
    const b = {
      id: opts.id ?? this.nextId++,
      type, gx, gz, rot: rot % (Math.PI * 2),
      w: fp.w, h: fp.h,
      status: opts.status || 'construction',
      progress: opts.progress ?? 0,
      buildDays: opts.buildDays ?? def.buildDays,
      residents: opts.residents ?? 0,
      servicePower: 0, serviceHeat: 0, serviceWater: 0,
      connectedPower: false, connectedHeat: false, connectedWater: false,
      staffing: 0,
      access: { shop: false, school: false, health: false, park: false },
      problems: [],
    };
    this.buildings.push(b);
    this.occupy(b, true);
    return b;
  }

  occupy(b, occupied) {
    for (let x = b.gx; x < b.gx + b.w; x++) {
      for (let z = b.gz; z < b.gz + b.h; z++) {
        if (occupied) this.occupancy.set(key(x, z), b.id);
        else this.occupancy.delete(key(x, z));
      }
    }
  }

  getBuilding(id) { return this.buildings.find(b => b.id === id); }
  buildingAt(x, z) {
    const id = this.occupancy.get(key(x, z));
    return id ? this.getBuilding(id) : null;
  }
  isRoad(x, z) { return this.roads.has(key(x, z)); }
  inBounds(x, z) { return x >= 0 && z >= 0 && x < GRID_W && z < GRID_H; }

  hasActive(type) {
    return this.buildings.some(b => b.status === 'active' && b.type === type);
  }

  hasUtilities() {
    return this.hasActive('water') && (this.hasActive('tpp') || this.hasActive('boiler'));
  }

  residentialCapacity() {
    return this.buildings
      .filter(b => b.status === 'active' && BUILDINGS[b.type].residents)
      .reduce((s, b) => s + BUILDINGS[b.type].residents, 0);
  }

  // Поэтапное открытие застройки: стройбаза → сети → жильё → большая энергетика.
  unlockRequirement(type) {
    const def = BUILDINGS[type];
    if (!def) return 'Неизвестный объект';
    if (type === 'stroybase') return null;
    if (!this.hasActive('stroybase')) return 'Сначала постройте стройбазу';
    if (type === 'npp') {
      if (!this.hasActive('tpp')) return 'Сначала запустите ТЭЦ';
      if (this.population < 300) return `Нужно не меньше 300 жителей (сейчас ${Math.round(this.population)})`;
      return null;
    }
    if (def.cat === 'utility') return null;
    if (def.cat === 'housing' || def.cat === 'service' || def.cat === 'industry') {
      if (!this.hasUtilities()) return 'Сначала запустите воду и энергетику (ТЭЦ или котельную)';
      return null;
    }
    return null;
  }

  vehicleRequirement(id) {
    const def = VEHICLES[id];
    if (!def) return 'Неизвестная машина';
    if (!this.hasActive('stroybase')) return 'Сначала постройте стройбазу';
    if (def.requires && !this.hasActive(def.requires)) return `Нужно: ${BUILDINGS[def.requires].name}`;
    return null;
  }

  // Текущий этап освоения территории. Используется в панели строительства.
  stageInfo() {
    if (!this.hasActive('stroybase')) {
      return { roman: 'I', name: 'СТРОЙБАЗА', hint: 'Поставьте стройбазу у подъездной дороги на западе. Это единственный объект, доступный без неё.' };
    }
    if (!this.hasUtilities()) {
      return { roman: 'II', name: 'СЕТИ', hint: 'Проложите дороги, постройте водонапорную башню и котельную или ТЭЦ. Без воды и тепла жильё не примут.' };
    }
    if (this.residentialCapacity() === 0) {
      return { roman: 'III', name: 'ПЕРВОЕ ЖИЛЬЁ', hint: 'Сети работают. Сдайте первый дом или общежитие и подведите к нему дорогу.' };
    }
    if (!this.hasActive('tpp')) {
      return { roman: 'IV', name: 'БОЛЬШАЯ ЭНЕРГЕТИКА', hint: 'Городу нужна ТЭЦ-4: 45 МВт и тепло. Затем можно думать об АЭС.' };
    }
    if (this.population < 300) {
      return { roman: 'V', name: 'РАССЕЛЕНИЕ', hint: 'Доведите население до 300 человек, чтобы область разрешила атомный проект.' };
    }
    return { roman: 'VI', name: 'АТОМНЫЙ ПРОЕКТ', hint: 'Можно закладывать АЭС «Заречье». Это 260 МВт, но стройка на полгода и сотни рабочих.' };
  }

  buyVehicle(id) {
    const def = VEHICLES[id];
    const req = this.vehicleRequirement(id);
    if (req) return { ok: false, reason: req };
    if (this.money < def.cost) return { ok: false, reason: 'Недостаточно средств в казне' };
    this.money -= def.cost;
    this.fleet[id] = (this.fleet[id] || 0) + 1;
    this.emit('fleetChanged', id);
    this.emit('notify', `Закуплено: ${def.name}. Расходы ${Math.round(def.cost / 1000)} тыс. ₽.`, 'ok');
    this.emit('uiUpdate');
    return { ok: true, vehicle: def };
  }

  recruitMigrants(count = 25, unitCost = 90000) {
    const capacity = this.residentialCapacity();
    const room = Math.floor(capacity - this.population);
    if (room < 5) return { ok: false, reason: 'Нет свободного жилья — сначала сдайте дом' };
    const total = Math.min(count, room);
    const cost = Math.round(unitCost * total / count);
    if (this.money < cost) return { ok: false, reason: 'Недостаточно средств на вербовку' };
    this.money -= cost;
    this.population += total;
    this.distributePopulation(this.population);
    this.flags.migrantPull = (this.flags.migrantPull || 0) + total * .55;
    this.flags.migrantPullUntil = this.dayIndex + 60;
    this.emit('notify', `Завербованы рабочие: +${total} человек. Расходы ${Math.round(cost / 1000)} тыс. ₽.`, 'ok');
    this.emit('uiUpdate');
    return { ok: true, arrived: total, cost };
  }

  // ---------- placement ----------
  canPlace(type, gx, gz, rot = 0) {
    const def = BUILDINGS[type];
    if (!def) return { ok: false, reason: 'Неизвестный объект' };
    const unlock = this.unlockRequirement(type);
    if (unlock) return { ok: false, reason: unlock };
    const fp = footprint(type, rot);
    if (!this.inBounds(gx, gz) || !this.inBounds(gx + fp.w - 1, gz + fp.h - 1)) {
      return { ok: false, reason: 'За границей района' };
    }
    for (let x = gx; x < gx + fp.w; x++) {
      for (let z = gz; z < gz + fp.h; z++) {
        if (this.roads.has(key(x, z))) return { ok: false, reason: 'Здесь проходит дорога' };
        if (this.occupancy.has(key(x, z))) return { ok: false, reason: 'Участок занят' };
      }
    }
    let road = false;
    for (let x = gx; x < gx + fp.w; x++) {
      if (this.isRoad(x, gz - 1) || this.isRoad(x, gz + fp.h)) road = true;
    }
    for (let z = gz; z < gz + fp.h; z++) {
      if (this.isRoad(gx - 1, z) || this.isRoad(gx + fp.w, z)) road = true;
    }
    if (!road) return { ok: false, reason: 'Нужен подъезд: дорога рядом' };
    return { ok: true };
  }

  autoRot(type, gx, gz) {
    const fp = footprint(type, 0);
    // Определяем, с какой стороны дорога, и разворачиваем фасад (+z) к ней.
    for (let x = gx; x < gx + fp.w; x++) if (this.isRoad(x, gz - 1)) return Math.PI;
    for (let x = gx; x < gx + fp.w; x++) if (this.isRoad(x, gz + fp.h)) return 0;
    for (let z = gz; z < gz + fp.h; z++) if (this.isRoad(gx - 1, z)) return -Math.PI / 2;
    for (let z = gz; z < gz + fp.h; z++) if (this.isRoad(gx + fp.w, z)) return Math.PI / 2;
    return 0;
  }

  placeBuilding(type, gx, gz, rot = 0, opts = {}) {
    const def = BUILDINGS[type];
    if (!def) return { ok: false, reason: 'Неизвестный объект' };
    const unlock = this.unlockRequirement(type);
    if (unlock) return { ok: false, reason: unlock };
    if (type !== 'stroybase' && !this.hasActive('stroybase')) {
      return { ok: false, reason: 'Нужна действующая стройбаза' };
    }
    const check = this.canPlace(type, gx, gz, rot);
    if (!check.ok) return check;
    const cost = opts.instant ? 0 : def.cost;
    if (this.money < cost) return { ok: false, reason: 'Недостаточно средств в казне' };
    if (!opts.instant) this.money -= cost;
    const selfBuilt = !!def.selfBuild;
    const b = this.addRecord(type, gx, gz, rot, {
      status: (opts.instant || selfBuilt) ? 'active' : 'construction',
      progress: 0,
    });
    this.recomputeNetworks();
    this.emit('buildingAdded', b);
    if (selfBuilt || opts.instant) {
      this.emit('notify', `Введено в строй: ${def.name}.`, 'ok');
    } else {
      this.emit('notify', `Начато строительство: ${def.name}. Смета ${Math.round(cost / 1000)} тыс. ₽.`, 'ok');
    }
    if (this.hasActive('stroybase')) this.emit('uiUpdate');
    return { ok: true, building: b };
  }

  placeRoad(gx, gz, opts = {}) {
    if (!this.inBounds(gx, gz)) return false;
    const k = key(gx, gz);
    if (this.roads.has(k) || this.occupancy.has(k)) return false;
    const cost = opts.instant ? 0 : ROAD.cost;
    if (this.money < cost && !opts.instant) {
      this.throttledAlert('road-money', 'В казне нет средств на дорожные работы.', 'err', 20);
      return false;
    }
    if (!opts.instant) this.money -= cost;
    this.roads.add(k);
    this.emit('roadChanged', gx, gz);
    this.recomputeNetworks();
    return true;
  }

  demolishBuilding(id, { refund = true } = {}) {
    const i = this.buildings.findIndex(b => b.id === id);
    if (i < 0) return false;
    const b = this.buildings[i];
    const def = BUILDINGS[b.type];
    if (refund) {
      const reverse = b.status === 'construction' ? .5 : .22;
      this.money += def.cost * reverse;
    }
    this.occupy(b, false);
    this.buildings.splice(i, 1);
    this.emit('buildingRemoved', b);
    this.recomputeNetworks();
    this.distributePopulation(this.population);
    return true;
  }

  removeRoad(gx, gz) {
    const k = key(gx, gz);
    if (!this.roads.has(k)) return false;
    this.roads.delete(k);
    if (this.money >= 0) this.money += ROAD.cost * .2;
    this.emit('roadChanged', gx, gz);
    this.recomputeNetworks();
    return true;
  }

  setTaxRate(v) {
    this.taxRate = clamp(Math.round(v), 0, 35);
    this.emit('uiUpdate');
  }

  // ---------- networks ----------
  adjacentRoads(b) {
    const out = [];
    for (let x = b.gx; x < b.gx + b.w; x++) {
      if (this.isRoad(x, b.gz - 1)) out.push([x, b.gz - 1]);
      if (this.isRoad(x, b.gz + b.h)) out.push([x, b.gz + b.h]);
    }
    for (let z = b.gz; z < b.gz + b.h; z++) {
      if (this.isRoad(b.gx - 1, z)) out.push([b.gx - 1, z]);
      if (this.isRoad(b.gx + b.w, z)) out.push([b.gx + b.w, z]);
    }
    return out;
  }

  bfs(starts, maxDist) {
    const dist = new Map();
    const q = [];
    for (const [x, z] of starts) {
      const k = key(x, z);
      if (this.roads.has(k) && !dist.has(k)) { dist.set(k, 0); q.push([x, z, 0]); }
    }
    let head = 0;
    while (head < q.length) {
      const [x, z, d] = q[head++];
      if (d >= maxDist) continue;
      for (const [nx, nz] of neighbors4(x, z)) {
        const nk = key(nx, nz);
        if (!this.roads.has(nk) || dist.has(nk)) continue;
        dist.set(nk, d + 1);
        q.push([nx, nz, d + 1]);
      }
    }
    return dist;
  }

  recomputeNetworks() {
    const active = this.buildings.filter(b => b.status === 'active');
    for (const b of this.buildings) {
      b.adjRoads = this.adjacentRoads(b);
      b.hasRoad = b.adjRoads.length > 0;
    }
    const util = (prop, radiusKey, supplyKey, serviceKey, connKey, demandKey, sourceFilter) => {
      const sources = active.filter(b => (BUILDINGS[b.type][supplyKey] || 0) > 0 && b.hasRoad);
      const starts = sources.flatMap(b => b.adjRoads);
      const dist = starts.length ? this.bfs(starts, 220) : new Map();
      const connected = [];
      for (const b of active) {
        const def = BUILDINGS[b.type];
        const demand = def[demandKey] || 0;
        let connectedFlag = false;
        const rad = sources.reduce((m, s) => Math.max(m, BUILDINGS[s.type][radiusKey] || 0), 0);
        for (const [x, z] of b.adjRoads) {
          const d = dist.get(key(x, z));
          if (d !== undefined && d <= rad) { connectedFlag = true; break; }
        }
        b[connKey] = connectedFlag;
        const demandHere = demand * (demandKey === 'heat' ? this.heatScale() : 1);
        if (connectedFlag && demandHere > 0) connected.push({ b, demand: demandHere });
      }
      return { sources, connected };
    };

    // Электричество
    const p = util('power', 'powerRadius', 'supplyPower', 'servicePower', 'connectedPower', 'power');
    const powerSources = p.sources.filter(b => BUILDINGS[b.type].supplyPower);
    let powerCap = powerSources.reduce((s, b) => s + BUILDINGS[b.type].supplyPower, 0) * (this.daily?.fuelFactor ?? 1);
    let powerDem = p.connected.reduce((s, x) => s + x.demand, 0);
    const powerRatio = powerDem > 0 ? clamp(powerCap / powerDem, 0, 1) : (powerCap > 0 ? 1 : 0);
    for (const b of active) {
      const def = BUILDINGS[b.type];
      b.servicePower = (def.power || 0) > 0 ? (b.connectedPower ? powerRatio : 0) : (powerCap > 0 ? 1 : 0);
    }
    this.daily.powerSupply = powerCap;
    this.daily.powerDemand = powerDem;
    this.daily.powerRatio = powerRatio;

    // Вода (насосы требуют электричества)
    const w = util('water', 'waterRadius', 'supplyWater', 'serviceWater', 'connectedWater', 'water');
    let waterCap = w.sources.reduce((s, b) => {
      const dep = b.servicePower;
      return s + BUILDINGS[b.type].supplyWater * clamp(dep, 0, 1);
    }, 0);
    let waterDem = w.connected.reduce((s, x) => s + x.demand, 0);
    const waterRatio = waterDem > 0 ? clamp(waterCap / waterDem, 0, 1) : (waterCap > 0 ? 1 : 0);
    for (const b of active) {
      const def = BUILDINGS[b.type];
      b.serviceWater = (def.water || 0) > 0 ? (b.connectedWater ? waterRatio : 0) : (waterCap > 0 ? 1 : 0);
    }
    this.daily.waterSupply = waterCap;
    this.daily.waterDemand = waterDem;
    this.daily.waterRatio = waterRatio;

    // Тепло
    const h = util('heat', 'heatRadius', 'supplyHeat', 'serviceHeat', 'connectedHeat', 'heat');
    let heatCap = h.sources.reduce((s, b) => {
      const def = BUILDINGS[b.type];
      let cap = def.supplyHeat || 0;
      if (b.type === 'boiler') cap *= clamp(b.servicePower, 0, 1);
      return s + cap;
    }, 0) * (this.daily?.fuelFactor ?? 1);
    let heatDem = h.connected.reduce((s, x) => s + x.demand, 0);
    const heatRatio = heatDem > 0 ? clamp(heatCap / heatDem, 0, 1) : 1;
    for (const b of active) {
      const def = BUILDINGS[b.type];
      b.serviceHeat = (def.heat || 0) > 0 ? (b.connectedHeat ? heatRatio : 0) : 1;
    }
    this.daily.heatSupply = heatCap;
    this.daily.heatDemand = heatDem;
    this.daily.heatRatio = heatDem > 0 ? heatRatio : (this.isCold() ? 0.75 : 1);

    // Покрытие жилого фонда (взвешенное по вместимости)
    let capSum = 0, pc = 0, hc = 0, wc = 0;
    for (const b of active) {
      const def = BUILDINGS[b.type];
      const cap = def.residents || 0;
      if (!cap) continue;
      capSum += cap;
      pc += cap * clamp(b.servicePower, 0, 1);
      hc += cap * clamp(b.serviceHeat, 0, 1);
      wc += cap * clamp(b.serviceWater, 0, 1);
    }
    this.daily.powerCover = capSum ? pc / capSum : 0;
    this.daily.heatCover = capSum ? hc / capSum : 0;
    this.daily.waterCover = capSum ? wc / capSum : 0;
  }

  heatScale() {
    const t = this.weather.temp;
    return clamp((9 - t) / 18, .12, 1.25);
  }
  isCold() { return this.weather.temp < 8; }
  isWinter() { const m = this.date.getUTCMonth(); return m <= 1 || m >= 11; }

  // ---------- daily simulation ----------
  tickDay() {
    if (this.ended) return;
    this.dayIndex++;
    this.date.setUTCDate(this.date.getUTCDate() + 1);
    this.updateWeather();

    this.recomputeNetworks();

    // Строительство: бригады стройбазы и автобазы выезжают на площадки по дорогам.
    const bases = this.buildings.filter(b => b.status === 'active' && (BUILDINGS[b.type].crews || 0) > 0 && b.hasRoad);
    const baseRoads = bases.flatMap(b => b.adjRoads);
    const reach = baseRoads.length ? this.bfs(baseRoads, 999) : new Map();
    const fleetTrucks = (this.fleet.truck || 0) * .35 + (this.fleet.crane || 0) * .8;
    const crewFactor = clamp(.55 + (this.daily?.staffing || 0) * .45, .55, 1);
    let crews = bases.reduce((s, b) => s + (BUILDINGS[b.type].crews || 0) * crewFactor, 0) + fleetTrucks;
    let stalled = false;
    for (const b of this.buildings) {
      if (b.status !== 'construction') { b.constructionStalled = false; continue; }
      const linked = b.adjRoads.some(([x, z]) => reach.has(key(x, z)));
      if (!bases.length || !linked || crews < .3) {
        b.constructionStalled = true;
        stalled = true;
        continue;
      }
      b.constructionStalled = false;
      const rate = Math.min(1, crews);
      b.progress += rate;
      crews -= rate;
      if (b.progress >= b.buildDays) {
        b.status = 'active';
        b.progress = b.buildDays;
        this.recomputeNetworks();
        this.emit('buildingCompleted', b);
        this.emit('notify', `Сдан объект: ${BUILDINGS[b.type].name}.`, 'ok');
      }
    }
    if (stalled) {
      if (!bases.length) this.throttledAlert('no-base', 'СТРОЙКА: нет действующей стройбазы — бригады не выходят на площадки.', 'err', 15);
      else this.throttledAlert('site-road', 'СТРОЙКА: автоколонна не может добраться до площадки. Проложите дорогу от стройбазы.', 'err', 18);
    }

    this.recomputeNetworks();
    const workforce = this.population * 0.58;
    const jobs = this.buildings.filter(b => b.status === 'active').reduce((s, b) => s + (BUILDINGS[b.type].jobs || 0), 0);
    const employed = Math.min(workforce, jobs);
    const staffing = jobs > 0 ? clamp(employed / jobs, 0, 1) : 1;
    this.daily.workforce = workforce;
    this.daily.jobs = jobs;
    this.daily.employed = employed;
    this.daily.staffing = staffing;
    this.daily.unemployment = workforce > 0 ? clamp((workforce - employed) / workforce, 0, 1) : 0;

    // добыча угля (с учётом прошлого электроснабжения)
    const active = this.buildings.filter(b => b.status === 'active');
    const storage = this.storageCap();
    let mined = 0;
    for (const b of active) {
      if (b.type !== 'mine') continue;
      const def = BUILDINGS[b.type];
      const prod = (def.produces?.coal || def.supplyCoal || 0) * staffing * clamp(b.servicePower, 0, 1) * (b.serviceWater > .1 ? .9 : .55);
      mined += prod;
    }
    this.stocks.coal = Math.min(storage, this.stocks.coal + mined);
    this.daily.coalMined = mined;

    // сжигание угля
    const tpps = active.filter(b => b.type === 'tpp');
    const boilers = active.filter(b => b.type === 'boiler');
    const heatScale = this.heatScale();
    const coalNeed = tpps.reduce((s, b) => s + 18 * (b.serviceWater > .1 ? 1 : .6), 0)
      + boilers.reduce((s, b) => s + 5.2 * (this.isCold() ? heatScale : .35) * clamp(b.servicePower, 0, 1), 0);
    const fuelFactor = coalNeed > 0 ? clamp(this.stocks.coal / coalNeed, 0, 1) : 1;
    this.daily.fuelFactor = fuelFactor;
    this.daily.coalNeed = coalNeed;
    this.stocks.coal = Math.max(0, this.stocks.coal - coalNeed * fuelFactor);
    this.recomputeNetworks();

    // Каталожные производственные цепочки: запасы сырья расходуются по consumes,
    // затем output пополняет соответствующие склады. Дефицит пропорционально снижает выпуск.
    const season = this.farmSeason();
    let foodProduced = 0, goodsProduced = 0;
    const chain = { coal: mined };
    for (const b of active) {
      const def = BUILDINGS[b.type];
      const chainEff = staffing * clamp(b.servicePower, 0, 1) * clamp(b.serviceWater > .05 ? 1 : .55, 0, 1);
      if (chainEff <= 0) continue;

      let shortage = 1;
      for (const [stock, need] of Object.entries(def.consumes || {})) {
        const available = this.stocks[stock] ?? 0;
        shortage = Math.min(shortage, available / (need * chainEff));
      }
      shortage = clamp(shortage, 0, 1);
      if (shortage > 0) {
        for (const [stock, need] of Object.entries(def.consumes || {})) {
          const used = need * chainEff * shortage;
          this.stocks[stock] = Math.max(0, (this.stocks[stock] ?? 0) - used);
          chain[stock] = (chain[stock] || 0) - used;
        }
      }

      const eff = chainEff * shortage;
      for (const [stock, amount] of Object.entries(def.produces || {})) {
        // Угольный разрез уже учтён до сжигания топлива, чтобы снабжать ТЭЦ в этот же день.
        if (stock === 'coal' && b.type === 'mine') continue;
        let produced = amount * eff;
        if (stock === 'food' && ['farm', 'wheat', 'potato'].includes(b.type)) produced *= season;
        this.stocks[stock] = Math.min(storage, (this.stocks[stock] ?? 0) + produced);
        chain[stock] = (chain[stock] || 0) + produced;
        if (stock === 'food') foodProduced += produced;
        if (stock === 'goods') goodsProduced += produced;
      }
    }
    this.lastProduction = { food: foodProduced, goods: goodsProduced, coal: mined, season, chain: { ...chain } };

    const foodNeed = this.population * 0.004;
    const goodsNeed = this.population * 0.0011;
    const foodSat = foodNeed > 0 ? clamp(this.stocks.food / foodNeed, 0, 1) : 1;
    const goodsSat = goodsNeed > 0 ? clamp(this.stocks.goods / goodsNeed, 0, 1) : 1;
    this.stocks.food = Math.max(0, this.stocks.food - Math.min(this.stocks.food, foodNeed));
    this.stocks.goods = Math.max(0, this.stocks.goods - Math.min(this.stocks.goods, goodsNeed));
    this.daily.foodSat = foodSat;
    this.daily.goodsSat = goodsSat;

    this.updateServices(active);
    this.updateHappiness();
    this.updatePopulation();
    this.computePollution(active);
    this.checkAlerts();

    // ежемесячные расчёты
    if (this.date.getUTCDate() === 1) this.monthlyFinance();
    this.checkObjectives();
    if (!this.won && this.population >= 500 && this.happiness >= 65) {
      this.won = true;
      this.emit('notify', 'Область отметила Заречье: 500 жителей и достойная жизнь. Так держать!', 'ok');
      this.emit('objectiveDone', { id: 'main' });
    }
    if (this.date.getUTCFullYear() > 2000) this.emit('end', { reason: 'time' });
    this.debtDays = this.money < -250000 ? this.debtDays + 1 : 0;
    if (this.debtDays > 25) this.emit('end', { reason: 'bankrupt' });

    this.maybeTriggerEvent();
    this.daily.population = this.population;
    this.daily.happiness = this.happiness;
    this.lastDayStats = this.daily;
    this.emit('day', this.daily);
  }

  farmSeason() {
    const m = this.date.getUTCMonth(); // 0..11
    if (m <= 1 || m >= 10) return 0.04;
    if (m === 2) return 0.15;
    if (m === 3) return 0.45;
    if (m === 4) return 0.8;
    if (m >= 5 && m <= 8) return 1.0;
    return 0.55;
  }

  storageCap() {
    let cap = 120;
    for (const b of this.buildings) {
      if (b.status === 'active' && BUILDINGS[b.type].storage) cap += BUILDINGS[b.type].storage;
    }
    return cap;
  }

  updateWeather() {
    const start = Date.UTC(1999, 0, 1);
    const doy = Math.floor((this.date.getTime() - start) / 86400000);
    const seasonal = 4.5 + 15.5 * Math.sin((Math.PI * 2 * (doy - 105)) / 365);
    this.weather.noise = clamp((this.weather.noise || 0) * .82 + (Math.random() - .5) * 6, -7, 7);
    const temp = seasonal + this.weather.noise;
    this.weather.temp = Math.round(temp * 10) / 10;
    this.weather.snow = clamp((this.weather.snow || 0) + (temp < 1 ? .07 : -.09), 0, 1);
    const r = Math.random();
    this.weather.precip = temp < 1.2 ? (r < .55 ? 'snow' : 'cloud') : temp > 8 && r < .3 ? 'rain' : r < .55 ? 'cloud' : 'clear';
  }

  updateServices(active) {
    const shops = active.filter(b => b.type === 'shop' || b.type === 'kiosk');
    const schools = active.filter(b => b.type === 'school');
    const clinics = active.filter(b => b.type === 'clinic');
    const parks = active.filter(b => b.type === 'park');
    const res = this.buildings.filter(b => b.status === 'active' && BUILDINGS[b.type].residents);
    const stockOk = this.stocks.food + this.stocks.goods > .5;
    let shopCov = 0, schoolCov = 0, healthCov = 0, parkCov = 0, total = 0;
    for (const b of res) {
      const cap = BUILDINGS[b.type].residents;
      total += cap;
      const within = (list, keyName) => {
        for (const s of list) {
          const def = BUILDINGS[s.type];
          const rad = def.service?.[keyName] || 0;
          if (!rad) continue;
          const dx = (s.gx + s.w / 2) - (b.gx + b.w / 2);
          const dz = (s.gz + s.h / 2) - (b.gz + b.h / 2);
          if (Math.hypot(dx, dz) <= rad) {
            if (keyName === 'shop' && !stockOk) continue;
            if (keyName !== 'park' && s.servicePower < .2) continue;
            return true;
          }
        }
        return false;
      };
      b.access.shop = within(shops, 'shop');
      b.access.school = within(schools, 'school');
      b.access.health = within(clinics, 'health');
      b.access.park = within(parks, 'park');
      if (b.access.shop) shopCov += cap;
      if (b.access.school) schoolCov += cap;
      if (b.access.health) healthCov += cap;
      if (b.access.park) parkCov += cap;
    }
    this.daily.shopCover = total ? shopCov / total : 0;
    this.daily.schoolCover = total ? schoolCov / total : 0;
    this.daily.healthCover = total ? healthCov / total : 0;
    this.daily.parkCover = total ? parkCov / total : 0;
    const f = this.fleet || {};
    this.daily.transit = this.population > 0 ? clamp((f.bus || 0) / Math.max(1, this.population / 90), 0, 1) : 0;
    this.daily.healthCover = clamp(this.daily.healthCover + Math.min(.28, (f.ambulance || 0) * .045), 0, 1);
    this.daily.fireSafety = clamp((f.fire || 0) * .08, 0, .8);
    this.daily.policeCover = clamp((f.police || 0) * .06, 0, .7);
    this.daily.snowClear = clamp((f.snowplow || 0) * .12, 0, .8);
  }

  computePollution(active) {
    const res = this.buildings.filter(b => b.status === 'active' && BUILDINGS[b.type].residents);
    let sum = 0, count = 0;
    for (const b of res) {
      let p = 0;
      for (const f of active) {
        const def = BUILDINGS[f.type];
        let em = def.pollution || 0;
        if (em <= 0) continue;
        if (f.servicePower < .2 && f.type !== 'mine') em *= .35;
        const dx = (f.gx + f.w / 2) - (b.gx + b.w / 2);
        const dz = (f.gz + f.h / 2) - (b.gz + b.h / 2);
        p += em / (1 + Math.hypot(dx, dz) * .22);
      }
      for (const f of active) {
        if (f.type === 'park') {
          const dx = (f.gx + f.w / 2) - (b.gx + b.w / 2);
          const dz = (f.gz + f.h / 2) - (b.gz + b.h / 2);
          p -= 3 / (1 + Math.hypot(dx, dz) * .5);
        }
      }
      sum += Math.max(0, p); count++;
    }
    this.daily.pollution = count ? sum / count : 0;
  }

  updateHappiness() {
    const d = this.daily;
    const cold = this.isCold();
    if (this.flags.epidemicUntil && this.dayIndex > this.flags.epidemicUntil) this.flags.epidemic = false;
    this.flags.happyMod = (this.flags.happyMod || 0) * .995;
    const b = {};
    b.base = 38;
    b.food = d.foodSat * 8 - (1 - d.foodSat) * 20;
    b.goods = d.goodsSat * 4 - (1 - d.goodsSat) * 10;
    b.shop = d.shopCover * 5 - (1 - d.shopCover) * 7;
    b.power = d.powerCover * 5 - (1 - d.powerCover) * 20;
    b.heat = cold ? (d.heatCover * 6 - (1 - d.heatCover) * 32) : 2;
    b.water = d.waterCover * 3 - (1 - d.waterCover) * 14;
    b.jobs = d.unemployment > .12 ? -8 : (d.staffing < .85 ? 2 : 4);
    b.school = d.schoolCover * 4;
    b.health = d.healthCover * 4 + (this.flags.epidemic ? -8 : 0);
    b.park = d.parkCover * 3;
    b.pollution = -clamp(d.pollution * .8, 0, 14);
    b.transport = (d.transit || 0) * 4 + ((this.fleet.taxi || 0) > 0 ? 1 : 0);
    b.order = (d.policeCover || 0) * 3 + (d.fireSafety || 0) * 2;
    b.snow = this.isWinter() ? (d.snowClear || 0) * 3 - (1 - (d.snowClear || 0)) * 1 : 0;
    b.tax = (13 - this.taxRate) * .45 + (this.flags.taxUnrest ? -3 : 0);
    b.event = this.flags.happyMod || 0;
    b.deficit = this.money < 0 ? -5 : 0;
    let target = 0;
    for (const v of Object.values(b)) target += v;
    target = clamp(target, 4, 98);
    this.breakdown = b;
    this.happinessTarget = target;
    this.happiness += clamp(target - this.happiness, -.8, .9);
    this.happiness = clamp(this.happiness, 0, 100);
  }

  updatePopulation() {
    const res = this.buildings.filter(b => b.status === 'active' && BUILDINGS[b.type].residents);
    const capacity = res.reduce((s, b) => s + BUILDINGS[b.type].residents, 0);
    if (capacity === 0) {
      this.population = 0;
      return;
    }
    const jobs = this.daily.jobs;
    const workforce = this.population * .58;
    const jobFactor = jobs > workforce + 8 ? .09 : (jobs < workforce * .55 && jobs > 0 ? -.07 : 0);
    let target = capacity * clamp(.55 + (this.happiness - 30) / 140 + jobFactor, .06, 1.0);
    if (this.flags.epidemic) target *= .94;
    if ((this.flags.migrantPullUntil || 0) > this.dayIndex) {
      target = Math.min(capacity, target + (this.flags.migrantPull || 0));
      this.flags.migrantPull = Math.max(0, (this.flags.migrantPull || 0) * .985);
    }
    const maxStep = capacity * .006;
    const newTotal = clamp(this.population + clamp(target - this.population, -maxStep, maxStep), 0, capacity);
    this.population = newTotal;
    // распределение по домам пропорционально вместимости
    let assigned = 0;
    res.forEach((b, i) => {
      if (i === res.length - 1) b.residents = Math.max(0, Math.round(newTotal - assigned));
      else {
        b.residents = Math.round(newTotal * BUILDINGS[b.type].residents / capacity);
        assigned += b.residents;
      }
    });
  }

  distributePopulation(total) {
    const res = this.buildings.filter(b => b.status === 'active' && BUILDINGS[b.type].residents);
    const capacity = res.reduce((s, b) => s + BUILDINGS[b.type].residents, 0);
    if (!capacity) { this.population = 0; return; }
    const t = clamp(total, 0, capacity);
    let assigned = 0;
    res.forEach((b, i) => {
      if (i === res.length - 1) b.residents = Math.max(0, Math.round(t - assigned));
      else {
        b.residents = Math.round(t * BUILDINGS[b.type].residents / capacity);
        assigned += b.residents;
      }
    });
    this.population = t;
  }

  checkAlerts() {
    const cold = this.isCold();
    if (cold && this.daily.heatDemand > 0 && this.daily.heatRatio < .55) {
      this.throttledAlert('no-heat', 'ТЕПЛО: не хватает мощности. Люди мёрзнут — постройте котельную или расширьте сеть.', 'err', 12);
    }
    if (this.daily.powerDemand > 0 && this.daily.powerRatio < .6) {
      this.throttledAlert('no-power', 'ЭНЕРГИЯ: перегрузка сети. Нужна дополнительная генерация.', 'err', 12);
    }
    if (this.daily.foodSat < .25) this.throttledAlert('no-food', 'ПРИЛАВКИ ПУСТЫ: запасы еды на исходе. Купите продовольствие или постройте ферму.', 'err', 10);
    if (this.stocks.coal < this.daily.coalNeed * 4 && this.daily.coalNeed > 0) {
      this.throttledAlert('coal-low', 'УГОЛЬ: запасов меньше чем на четыре дня. ТЭЦ и котельная могут встать.', 'err', 10);
    }
    if (this.daily.unemployment > .16) {
      this.throttledAlert('unemployment', 'БЕЗРАБОТИЦА: рабочие места не успевают за ростом города.', 'err', 18);
    }
  }

  throttledAlert(id, text, type = 'info', days = 10) {
    const last = this.alertCooldowns[id] ?? -999;
    if (this.dayIndex - last < days) return;
    this.alertCooldowns[id] = this.dayIndex;
    this.emit('notify', text, type);
  }

  monthlyFinance() {
    const active = this.buildings.filter(b => b.status === 'active');
    const construction = this.buildings.filter(b => b.status === 'construction');
    const income = Math.round(this.population * 520 * (this.taxRate / 13));
    let upkeep = 0;
    for (const b of active) upkeep += BUILDINGS[b.type].upkeep;
    for (const b of construction) upkeep += Math.round(BUILDINGS[b.type].upkeep * .35);
    let purchases = 0;
    const cap = this.storageCap();
    const buy = (stock, targetLevel, unitPrice, label) => {
      if (this.stocks[stock] >= targetLevel) return 0;
      const need = Math.ceil(targetLevel - this.stocks[stock]);
      const cost = need * unitPrice;
      if (this.money < cost) return 0;
      this.stocks[stock] = Math.min(cap, this.stocks[stock] + need);
      purchases += cost;
      return cost;
    };
    const trainDiscount = this.hasActive('rail') && (this.fleet.train || 0) > 0 ? .78 : 1;
    if (this.stocks.coal < 170) buy('coal', 250, 900 * trainDiscount);
    if (this.stocks.food < 20) buy('food', 34, 1400);
    if (this.stocks.goods < 14) buy('goods', 26, 2200);
    // речные и железнодорожные поставки
    let freight = 0;
    if (this.hasActive('port') && (this.fleet.ship || 0) > 0) {
      const add = Math.min(cap - this.stocks.goods, 8 + (this.fleet.ship || 0) * 4);
      this.stocks.goods += Math.max(0, add);
      freight += Math.max(0, add);
    }
    if (this.hasActive('rail') && (this.fleet.train || 0) > 0) {
      const add = Math.min(cap - this.stocks.coal, 26 * (this.fleet.train || 0));
      this.stocks.coal += Math.max(0, add);
      freight += Math.max(0, add) * .2;
    }
    let fleetUpkeep = 0;
    for (const [id, n] of Object.entries(this.fleet || {})) fleetUpkeep += (VEHICLES[id]?.upkeep || 0) * n;
    const subsidy = Math.round(Math.max(0, 180000 * (1 - this.population / 260)));
    const net = income + subsidy - upkeep - purchases - fleetUpkeep;
    this.money += net;
    const f = { income, subsidy, upkeep, purchases, fleetUpkeep, freight, net, date: new Date(this.date), population: Math.round(this.population) };
    this.lastFinance = f;
    this.emit('monthly', f);
    if (net < 0) this.emit('notify', `Бюджет месяца: дефицит ${Math.abs(Math.round(net / 1000))} тыс. ₽. Проверьте расходы.`, 'err');
    else this.emit('notify', `Бюджет месяца: профицит ${Math.round(net / 1000)} тыс. ₽.`, 'ok');
    this.emit('save');
  }

  checkObjectives() {
    const d = this.daily;
    const cap = this.residentialCapacity();
    const utilities = this.hasUtilities();
    const objs = [
      { id: 'base', title: 'Построить стройбазу', progress: this.hasActive('stroybase') ? 'принята' : 'нет стройки', done: this.hasActive('stroybase') },
      { id: 'roads', title: 'Проложить 24 клетки дорог', progress: `${this.roads.size} / 24`, done: this.roads.size >= 24 },
      { id: 'utilities', title: 'Запустить воду и энергетику', progress: `вода ${this.hasActive('water') ? 'есть' : 'нет'} · ${this.hasActive('tpp') ? 'ТЭЦ' : this.hasActive('boiler') ? 'котельная' : 'энергии нет'}`, done: utilities },
      { id: 'housing', title: 'Сдать первое жильё', progress: `${Math.round(cap)} мест`, done: cap >= 30 },
      { id: 'powered', title: 'Дать свет 60 жителям', progress: `${Math.round(this.population)} / 60 · сеть ${Math.round(d.powerCover * 100)}%`, done: this.population >= 60 && d.powerCover >= .92 },
      { id: 'main', title: '500 жителей и счастье 65%', progress: `${Math.round(this.population)} / 500 · ${Math.round(this.happiness)}% / 65%`, done: this.population >= 500 && this.happiness >= 65 },
    ];
    for (const o of objs) {
      if (o.done && !this.objectivesDone[o.id]) {
        this.objectivesDone[o.id] = true;
        this.emit('objectiveDone', o);
      }
    }
    this.objectives = objs;
  }

  // ---------- events ----------
  maybeTriggerEvent() {
    if (this.pendingEvent || this.dayIndex < this.nextEventDay) return;
    const m = this.date.getUTCMonth();
    const winter = m <= 1 || m >= 11;
    const pool = [];
    const add = (id, ev) => { if (!this.firedEvents.has(id) && ev.when()) pool.push({ id, ...ev }); };

    add('heatpipe', {
      when: () => this.dayIndex >= 8,
      title: 'Ржавая теплотрасса',
      kicker: 'ЖКХ · АВАРИЙНАЯ ЗАПИСКА',
      stamp: 'СРОЧНО',
      text: 'Обходчик доложил: на участке у старой котельной труба в четырех местах обмотана брезентом. До морозов ещё далеко, но если рванёт — без тепла останется полгорода.',
      choices: [
        { label: 'Выделить 180 000 ₽ на ремонт', detail: 'Сварка, изоляция, замена двух секций. Люди оценят.', effect: (s) => { s.money -= 180000; s.flags.happyMod = (s.flags.happyMod || 0) + 4; return 'Теплотрассу переварили. Сварщики просили не экономить на электродах.'; } },
        { label: 'Отложить до весны', detail: 'Сейчас дорого. Может, обойдётся.', effect: (s) => { s.flags.heatRisk = true; s.flags.happyMod = (s.flags.happyMod || 0) - 3; return 'Трубу подлатали синей изолентой. Зима покажет.'; } },
      ],
    });
    add('coal', {
      when: () => this.stocks.coal < 240 || this.dayIndex > 40,
      title: 'Угольный вопрос',
      kicker: 'СНАБЖЕНИЕ · ТЕЛЕКС',
      stamp: 'СНАБ',
      text: 'Разрез работает, но вагоны с Кузбасса застряли на станции. Посредник предлагает 150 тонн угля с наценкой — прямо сейчас, с колёс.',
      choices: [
        { label: 'Купить 150 т за 135 000 ₽', detail: 'Дорого, зато ТЭЦ не встанет.', effect: (s) => { s.money -= 135000; s.stocks.coal = Math.min(s.storageCap(), s.stocks.coal + 150); return 'Уголь привезли ночью. Кочегары довольны.'; } },
        { label: 'Обойтись своим разрезом', detail: 'Сэкономить, но рисковать теплом.', effect: (s) => { s.flags.happyMod = (s.flags.happyMod || 0) - 4; return 'Решили дотянуть до своих поставок.'; } },
      ],
    });
    add('shuttle', {
      when: () => this.stocks.goods < 26,
      title: 'Челноки из Китая',
      kicker: 'ТОРГОВЛЯ · ПРЕДЛОЖЕНИЕ',
      stamp: 'КОММЕРЦ',
      text: 'На базаре появились люди с болоньевыми куртками и телевизорами. Они готовы оптом загрузить ваш склад товаром — дешевле, чем у завода.',
      choices: [
        { label: 'Купить товары на 60 000 ₽', detail: '+25 т товаров на склады.', effect: (s) => { s.money -= 60000; s.stocks.goods = Math.min(s.storageCap(), s.stocks.goods + 25); return 'Товар разошёлся по магазинам за неделю.'; } },
        { label: 'Работать с отечественным заводом', detail: 'Патриотично, но полки пока пустоваты.', effect: (s) => { s.flags.happyMod = (s.flags.happyMod || 0) + 1; return 'Директор завода обещал ускорить поставки.'; } },
      ],
    });
    add('investor', {
      when: () => this.population > 250,
      title: 'Московский инвестор',
      kicker: 'ЗЕМЛЯ · КОММЕРЧЕСКОЕ ПИСЬМО',
      stamp: 'ВХОД',
      text: 'Столичная фирма просит участок под торговый центр у рынка. Обещают 450 000 ₽ в бюджет и рабочие места. Местные недовольны: на этом месте гуляют с детьми.',
      choices: [
        { label: 'Продать участок за 450 000 ₽', detail: 'Деньги сейчас, недовольство потом.', effect: (s) => { s.money += 450000; s.flags.happyMod = (s.flags.happyMod || 0) - 6; return 'Договор подписан. На месте сквера уже ставят забор.'; } },
        { label: 'Отказать, сохранить сквер', detail: 'Люди запомнят.', effect: (s) => { s.flags.happyMod = (s.flags.happyMod || 0) + 3; return 'Инвестор уехал, хлопнув дверью. Гуляющие довольны.'; } },
      ],
    });
    add('flu', {
      when: () => winter,
      title: 'Эпидемия гриппа',
      kicker: 'ЗДРАВООХРАНЕНИЕ · СВОДКА',
      stamp: 'МЕД',
      text: 'Поликлиника переполнена. Врачи просят деньги на вакцину и дополнительные койки. Без помощи заболеваемость ударит по всей смене завода.',
      choices: [
        { label: 'Выделить 120 000 ₽', detail: 'Вакцинация и лекарства.', effect: (s) => { s.money -= 120000; s.flags.happyMod = (s.flags.happyMod || 0) + 3; s.flags.epidemic = false; s.flags.epidemicUntil = 0; return 'Вакцину завезли. Очереди в поликлинике пошли на спад.'; } },
        { label: 'Обойтись имеющимися силами', detail: 'Сэкономить бюджет.', effect: (s) => { s.flags.epidemic = true; s.flags.epidemicUntil = s.dayIndex + 26; s.flags.happyMod = (s.flags.happyMod || 0) - 3; return 'Больничные листы выписывают пачками.'; } },
      ],
    });
    add('frost', {
      when: () => winter && this.weather.temp < -12,
      title: 'Мороз минус двадцать восемь',
      kicker: 'ПОГОДА · ШТАБ',
      stamp: 'ТРЕВОГА',
      text: 'Синоптики обещают неделю экстремальных морозов. Котельная на пределе, а угля — на три дня. Нужно срочное решение.',
      choices: [
        { label: 'Аварийно купить 80 т угля за 160 000 ₽', detail: 'Двойная цена, но город выстоит.', effect: (s) => { s.money -= 160000; s.stocks.coal = Math.min(s.storageCap(), s.stocks.coal + 80); s.flags.happyMod = (s.flags.happyMod || 0) + 2; return 'Уголь доставили колонной. Котельные работают в две смены.'; } },
        { label: 'Ввести режим экономии тепла', detail: 'Детские сады и школы — в первую очередь.', effect: (s) => { s.flags.happyMod = (s.flags.happyMod || 0) - 9; s.flags.epidemic = true; s.flags.epidemicUntil = s.dayIndex + 18; return 'В квартирах прохладно. Люди достали обогреватели.'; } },
      ],
    });
    add('election', {
      when: () => this.dayIndex > 90,
      title: 'Областная проверка',
      kicker: 'АДМИНИСТРАЦИЯ · КОМИССИЯ',
      stamp: 'ОБЛАСТЬ',
      text: 'Из области приехала комиссия по исполнению бюджета. Проверяют всё: котельные, дороги, жалобы жителей. Можно показать цифры — или попросить дотацию на развитие.',
      choices: [
        { label: 'Попросить дотацию 300 000 ₽', detail: 'Деньги на инфраструктуру, но проверка строже.', effect: (s) => { s.money += 300000; s.flags.taxUnrest = true; return 'Дотацию выделили. Комиссия будет проверять каждый чек.'; } },
        { label: 'Показать работу без дотаций', detail: 'Уверенность и доверие.', effect: (s) => { s.flags.happyMod = (s.flags.happyMod || 0) + 4; return 'Комиссия уехала с положительным заключением.'; } },
      ],
    });

    if (!pool.length) { this.nextEventDay = this.dayIndex + 20; return; }
    const ev = pool[Math.floor(Math.random() * pool.length)];
    this.pendingEvent = ev;
    this.nextEventDay = this.dayIndex + 30 + Math.floor(Math.random() * 22);
    this.emit('event', ev);
  }

  resolveEvent(index) {
    const ev = this.pendingEvent;
    if (!ev) return null;
    const ch = ev.choices[index];
    if (!ch) return null;
    const message = ch.effect(this) || ch.label;
    this.firedEvents.add(ev.id);
    this.pendingEvent = null;
    this.flags.happyMod = clamp(this.flags.happyMod || 0, -15, 15);
    this.emit('eventResolved', { event: ev, choice: ch, message });
    this.emit('uiUpdate');
    return message;
  }

  // ---------- summary ----------
  computeAll() {
    this.recomputeNetworks();
    const workforce = this.population * .58;
    const jobs = this.buildings.filter(b => b.status === 'active').reduce((s, b) => s + (BUILDINGS[b.type].jobs || 0), 0);
    this.daily.jobs = jobs;
    this.daily.workforce = workforce;
    this.daily.employed = Math.min(workforce, jobs);
    this.daily.staffing = jobs ? clamp(this.daily.employed / jobs, 0, 1) : 1;
    this.daily.unemployment = workforce ? clamp((workforce - this.daily.employed) / workforce, 0, 1) : 0;
    this.updateServices(this.buildings.filter(b => b.status === 'active'));
    this.computePollution(this.buildings.filter(b => b.status === 'active'));
    this.checkObjectives();
  }

  statusFor(type) {
    const def = BUILDINGS[type];
    return {
      power: def.power, heat: def.heat, water: def.water, jobs: def.jobs,
      residents: def.residents, upkeep: def.upkeep, radius: def.service || null,
    };
  }

  // Быстрый расчёт проблемы здания для UI
  buildingProblems(b) {
    const def = BUILDINGS[b.type];
    if (b.status !== 'active') return [];
    const p = [];
    if ((def.power || 0) > .01 && b.servicePower < .5) p.push({ kind: 'power', text: 'Нет электричества' });
    if ((def.heat || 0) > .01 && this.isCold() && b.serviceHeat < .5) p.push({ kind: 'heat', text: 'Нет тепла' });
    if ((def.water || 0) > .01 && b.serviceWater < .5) p.push({ kind: 'water', text: 'Нет воды' });
    if (!b.hasRoad) p.push({ kind: 'road', text: 'Нет подъезда' });
    return p;
  }
}
