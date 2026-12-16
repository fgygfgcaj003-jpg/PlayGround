import {
  GRID, TILE, BRIDGE_H, HALF_EXTENT, JAM_LIMIT, JAM_FLOW_THRESHOLD, JAM_MIN_CARS,
  SIGNAL_CYCLE, SIGNAL_GREEN, SIGNAL_YELLOW, BUILDINGS, HOME_IDS, SERVICE_IDS, DEST_IDS, TOOLS,
  CAR_MODELS, CAR_COLORS, CAR_COLORS_CIS, CAR_COLORS_CN, BUS_COLORS, START_ROADS, START_BUILDINGS, riverX, RIVER_HALF_TILES,
  key, inGrid, tileToWorld, worldToTile, SAVE_VERSION, MODES, speedLimitFor,
  BOT_TOWNS, BOT_BUILD_INTERVAL, BOT_HUB, DEST_WEIGHTS, TRAIN, trainConsistLength, trainCapacity,
} from './config.js';
import {
  DIRS, DIR, rotForSide, rotateLocal, slotLayout, SIDE_VEC,
  railDockLocal, buildingLocalToWorld,
} from './layouts.js';

export const R_RING = 7.05;
export const edgeWidthForLanes = (lanes) => (lanes <= 2 ? 4.8 : lanes === 3 ? 6.3 : 7.4);
export const ringRadius = R_RING;

const PACK_FIELDS = ['lanes', 'bridge', 'sign', 'signRot', 'ix', 'iz', 'role', 'side', 'bot'];

// Sparse RLE for the 320×320 tile map: empty grass/water runs collapse to a
// few bytes, so even a fully built city fits comfortably into localStorage.
function packTile(t) {
  if ((t.k === 'grass' || t.k === 'water') && !PACK_FIELDS.some(f => t[f] !== undefined && t[f] !== null && t[f] !== false)) {
    return t.k === 'grass' ? 0 : 1;
  }
  const o = { k: t.k };
  for (const f of PACK_FIELDS) if (t[f] !== undefined && t[f] !== null && t[f] !== false) o[f] = t[f];
  return o;
}
function unpackTile(c) {
  if (c === 0) return { k: 'grass' };
  if (c === 1) return { k: 'water' };
  return { ...c };
}
function packRow(row) {
  const out = [];
  let cur = null, curKey = null, count = 0;
  for (const t of row) {
    const c = packTile(t);
    const k = typeof c === 'number' ? `n${c}` : JSON.stringify(c);
    if (count && k === curKey) { count++; continue; }
    if (count) out.push([cur, count]);
    cur = c; curKey = k; count = 1;
  }
  if (count) out.push([cur, count]);
  return out;
}
function unpackRow(row) {
  const out = [];
  for (const run of row) {
    if (!Array.isArray(run) || run.length !== 2) continue;
    const [c, n] = run;
    for (let i = 0; i < n; i++) out.push(unpackTile(c));
  }
  return out;
}

const LANE_MARGIN = 0.85;
const STOP_LOOKAHEAD = 4.4;
const ENTRY_SPACE = 0.45;
const RING_LEN = (Math.PI / 2) * R_RING;

const mulberry32 = (a) => () => {
  a |= 0; a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

class MinHeap {
  constructor() { this.a = []; }
  push(item) {
    const a = this.a; a.push(item); let i = a.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (a[p].d <= a[i].d) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
  }
  pop() {
    const a = this.a; const top = a[0]; const last = a.pop();
    if (a.length) {
      a[0] = last; let i = 0;
      for (;;) {
        const l = i * 2 + 1, r = l + 1; let m = i;
        if (l < a.length && a[l].d < a[m].d) m = l;
        if (r < a.length && a[r].d < a[m].d) m = r;
        if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m;
      }
    }
    return top;
  }
  get size() { return this.a.length; }
}

export class CityGame {
  constructor({ slotId, name, mode, seed, load = null }) {
    this.slotId = slotId;
    this.name = name;
    this.mode = mode;
    this.seed = seed ?? ((Date.now() ^ (Math.random() * 0x7fffffff)) >>> 0);
    this.rng = mulberry32(this.seed);
    this.events = [];
    this.vers = 0;
    this.vehicles = new Map();
    this.roadDirty = true;
    this.buildingDirty = true;
    this.centerUse = new Map();
    this.nodeLocks = new Map();
    this.lanes = new Map();
    this.edges = new Map();
    this.nodes = new Map();
    this.out = new Map();
    this.inEdges = new Map();
    this._clearT = 0;
    this.pedestrians = [];
    this._pedId = 1;
    this._pedAcc = 0;
    this._honkGap = 0;
    this.train = null;
    this.rail = null;
    this.bots = {};
    this.botConnections = {};
    if (load) this.loadState(load);
    else this.initNew();
  }

  emit(type, payload = {}) { this.events.push({ type, ...payload }); }
  drainEvents() { const e = this.events; this.events = []; return e; }

  genId(prefix) { return `${prefix}${this.nextId++}`; }

  initNew() {
    this.status = 'active';
    this.time = 0;
    this.budget = 300000;
    this.nextId = 1;
    this.createdAt = Date.now();
    this.savedAt = Date.now();
    this.tiles = [];
    for (let z = 0; z < GRID; z++) {
      const row = [];
      for (let x = 0; x < GRID; x++) {
        const water = Math.abs(x - riverX(z)) <= RIVER_HALF_TILES;
        row.push(water ? { k: 'water' } : { k: 'grass' });
      }
      this.tiles.push(row);
    }
    this.buildings = new Map();
    this.buildingOrder = [];
    this.interchanges = [];
    this.stats = {
      incomeTotal: 0, moneyEarned: 0, trips: 0, busRides: 0, busTripsAvoided: 0,
      buildingsBuilt: 0, roadsBuilt: 0, jamCount: 0, busLaunched: 0, peakPop: 0,
      railRides: 0, railIncome: 0, railsBuilt: 0, honks: 0, wagonsBought: 0,
    };
    this.incomeWindow = [];
    this.busStops = [];
    this.busRouteValid = false;
    this.busSystemActive = false;
    this._busKey = '';
    this.rail = { wagons: 0, rides: 0, income: 0, routeValid: false, shortReason: '' };
    this.train = null;
    this.pedestrians = [];
    this._pedAcc = 0;
    this._honkGap = 0;
    this.bots = {};
    this.botConnections = {};
    this.jamSec = 0;
    this.jamActive = false;
    this.flow = 1;
    this.avgSpeed = 0;
    this.activeDrivers = 0;
    this.passengersInTransit = 0;

    for (const r of START_ROADS) {
      const t = this.tiles[r.gz]?.[r.gx];
      if (!t) continue;
      if (t.k === 'water' && !r.bridge) continue;
      t.k = 'road'; t.lanes = r.lanes || 2; t.bridge = !!r.bridge; t.sign = null;
    }
    for (const b of START_BUILDINGS) {
      const res = this.findPlacement(b.type, b.gx, b.gz);
      if (!res.ok) { console.warn('Start building not placed', b, res.reason); continue; }
      this._placeBuildingRaw(b.type, b.gx, b.gz, res.side, res.idx, res.localX, res.accessNodeId, null, true);
    }
    this._initBotTowns();
    this.rebuildGraph();
    for (const b of this.buildingOrder) if (BUILDINGS[b.type].cat === 'homes') this.spawnCarsForHome(b, true);
    this.syncBusSystem(true);
    this.syncRailSystem(true, true);
    this._updateBotConnections(true);
    this.recalcPopulation();
    this.budget = 300000;
    this.stats.incomeTotal = 0;
    this.incomeWindow = [];
    this.time = 0;
    this.roadDirty = true;
    this.buildingDirty = true;
  }

  loadState(data) {
    this.status = data.status || 'active';
    this.time = data.time || 0;
    this.budget = data.budget ?? 240000;
    this.nextId = data.nextId || 1;
    this.seed = data.seed ?? this.seed;
    this.rng = mulberry32(this.seed);
    this.createdAt = data.createdAt || Date.now();
    this.savedAt = data.savedAt || Date.now();
    // Older versions stored a 48×48 or 160×160 map. Centre it inside the open
    // world so existing cities survive the enlargement, and fill the new
    // outskirts with the matching river/grass landscape.
    const srcTiles = Array.isArray(data.tiles) ? data.tiles : [];
    const encoded = srcTiles.length > 0 && Array.isArray(srcTiles[0]?.[0]);
    const srcRows = encoded ? srcTiles.map(unpackRow) : srcTiles;
    const srcN = srcRows.length;
    const srcW = srcRows[0]?.length || 0;
    const shift = Math.round((GRID - srcN) / 2);
    if (srcN !== GRID || srcW !== GRID) {
      this.tiles = [];
      for (let z = 0; z < GRID; z++) {
        const row = [];
        for (let x = 0; x < GRID; x++) {
          const src = srcRows[z - shift]?.[x - shift];
          if (src) row.push({ ...src });
          else row.push(Math.abs(x - riverX(z)) <= RIVER_HALF_TILES ? { k: 'water' } : { k: 'grass' });
        }
        this.tiles.push(row);
      }
    } else {
      this.tiles = srcRows.map(row => row.map(t => ({ ...t })));
    }
    this.buildings = new Map();
    this.buildingOrder = [];
    this.interchanges = (data.interchanges || []).map(i => ({ ...i, ix: i.ix + shift, iz: i.iz + shift }));
    this.stats = {
      incomeTotal: 0, moneyEarned: 0, trips: 0, busRides: 0, busTripsAvoided: 0,
      buildingsBuilt: 0, roadsBuilt: 0, jamCount: 0, busLaunched: 0, peakPop: 0,
      railRides: 0, railIncome: 0, railsBuilt: 0, honks: 0, wagonsBought: 0,
      ...(data.stats || {}),
    };
    this.rail = {
      wagons: Math.max(0, Math.min(TRAIN.maxWagons, data.rail?.wagons || 0)),
      rides: data.rail?.rides || this.stats.railRides || 0,
      income: data.rail?.income || this.stats.railIncome || 0,
      routeValid: false,
      shortReason: '',
    };
    this.train = null;
    this.pedestrians = [];
    this._pedId = 1;
    this._pedAcc = 0;
    this._honkGap = 0;
    this.bots = {};
    this.botConnections = {};
    this.incomeWindow = [];
    this.busStops = [];
    this.busRouteValid = false;
    this.busSystemActive = false;
    this._busKey = '';
    this.jamSec = data.jamSec || 0;
    this.jamActive = false;
    this.flow = 1;
    this.avgSpeed = 0;
    this.activeDrivers = 0;
    this.passengersInTransit = 0;
    this.centerUse = new Map();
    this.nodeLocks = new Map();
    this.lanes = new Map();
    this.edges = new Map();
    this.nodes = new Map();
    this.out = new Map();
    this.inEdges = new Map();

    for (const bd of (data.buildings || [])) {
      const cfg = BUILDINGS[bd.type];
      if (!cfg) continue; // Drop objects from unknown/removed building types.
      const b = this._makeBuildingRecord(bd.id, bd.type, bd.gx + shift, bd.gz + shift, bd.side, bd.accessIdx, bd.seq);
      b.bot = bd.bot || null;
      b.waiting = bd.waiting || 0;
      this.buildings.set(b.id, b);
      this.buildingOrder.push(b);
    }
    // Occupancy is rebuilt from the authoritative building list: saved tiles can
    // carry stale bId markers (e.g. after demolishing in an older build), which
    // used to block free land with a phantom "Участок занят".
    for (let z = 0; z < GRID; z++) for (let x = 0; x < GRID; x++) {
      const t = this.tiles[z][x];
      if (t.bId) delete t.bId;
    }
    for (const b of this.buildingOrder) {
      for (const [x, z] of this._cellsForFootprint(b.gx, b.gz, b.w, b.d) || []) this.tiles[z][x].bId = b.id;
    }
    // Restore bot-town metadata; older saves (without bot settlements) get
    // their neighbouring towns generated around the existing city.
    if (Array.isArray(data.bots) && data.bots.length) {
      for (const bs of data.bots) {
        if (!BOT_TOWNS.some(t => t.id === bs.id)) continue;
        this.bots[bs.id] = {
          id: bs.id, built: bs.built || 0, next: bs.next || bs.built || 0,
          timer: Number.isFinite(bs.timer) ? bs.timer : 18,
        };
      }
      for (const def of BOT_TOWNS) {
        if (!this.bots[def.id]) this.bots[def.id] = { id: def.id, built: 0, next: 0, timer: 12 + this.rng() * 12 };
      }
    } else {
      this._initBotTowns();
    }
    this.rebuildGraph();
    for (const b of this.buildingOrder) if (BUILDINGS[b.type].cat === 'homes') this.spawnCarsForHome(b, true);
    this.syncBusSystem(true, true);
    this.syncRailSystem(true, true);
    this._updateBotConnections(true);
    this.recalcPopulation(true);
    this.roadDirty = true;
    this.buildingDirty = true;
  }

  serialize() {
    return {
      v: SAVE_VERSION, slotId: this.slotId, name: this.name, mode: this.mode, status: this.status,
      seed: this.seed, createdAt: this.createdAt, savedAt: Date.now(), time: this.time,
      budget: this.budget, nextId: this.nextId, pop: this.pop || 0, stats: { ...this.stats }, jamSec: this.jamSec,
      interchanges: this.interchanges.map(i => ({ ...i })),
      rail: { wagons: this.rail?.wagons || 0, rides: this.rail?.rides || 0, income: this.rail?.income || 0 },
      bots: BOT_TOWNS.map(def => {
        const st = this.bots[def.id] || {};
        return { id: def.id, built: st.built || 0, next: st.next || 0, timer: st.timer ?? 20 };
      }),
      tiles: this.tiles.map(row => packRow(row)),
      buildings: this.buildingOrder.map(b => ({
        id: b.id, type: b.type, gx: b.gx, gz: b.gz, side: b.side, accessIdx: b.accessIdx, seq: b.seq,
        bot: b.bot || undefined, waiting: b.type === 'station' || b.type === 'busstop' ? b.waiting || 0 : undefined,
      })),
    };
  }

  // ------------------------------------------------------------------ economy
  recalcPopulation(silent = false) {
    let pop = 0;
    for (const b of this.buildingOrder) if (!b.bot) pop += BUILDINGS[b.type].capacity || 0;
    const prev = this.pop || 0;
    this.pop = pop;
    this.stats.peakPop = Math.max(this.stats.peakPop || 0, pop);
    if (!silent && pop > prev) {
      for (const id of HOME_IDS) {
        const need = BUILDINGS[id].unlockPop;
        if (prev < need && pop >= need) {
          this.emit('unlock', { type: id, name: BUILDINGS[id].name });
        }
      }
    }
    return pop;
  }

  getIncomePerMin() {
    let sum = 0;
    const cutoff = this.time - 60;
    for (const e of this.incomeWindow) if (e.t >= cutoff) sum += e.amount;
    return sum;
  }

  addBudget(amount, category = 'income') {
    this.budget += amount;
    if (category === 'income') {
      this.stats.incomeTotal += amount;
      this.stats.moneyEarned += amount;
      this.incomeWindow.push({ t: this.time, amount });
      if (this.incomeWindow.length > 300) this.incomeWindow.splice(0, this.incomeWindow.length - 300);
    }
  }

  _tickEconomy(dt) {
    for (const b of this.buildingOrder) {
      if (b.bot) continue; // Bot towns run their own budgets.
      const cfg = BUILDINGS[b.type];
      if (cfg.cat === 'homes') {
        b.taxT -= dt;
        if (b.taxT <= 0) {
          b.taxT += 20;
          this.addBudget(cfg.tax, 'income');
        }
      } else if (cfg.income) {
        b.incomeT -= dt;
        if (b.incomeT <= 0) {
          b.incomeT += (cfg.interval || 24000) / 1000;
          this.addBudget(cfg.income, 'income');
        }
      }
    }
    const cutoff = this.time - 65;
    while (this.incomeWindow.length && this.incomeWindow[0].t < cutoff) this.incomeWindow.shift();
  }

  // ------------------------------------------------------------------ tiles & buildings
  tileAt(gx, gz) { return inGrid(gx, gz) ? this.tiles[gz][gx] : null; }

  isRiverWater(gx, gz) {
    return Math.abs(gx - riverX(gz)) <= RIVER_HALF_TILES;
  }

  nodeIdAt(gx, gz) {
    const t = this.tileAt(gx, gz);
    if (!t) return null;
    if (t.k === 'road') return `t:${gx},${gz}`;
    if (t.k === 'interchange' && t.role === 'port') return `p:${t.ix},${t.iz}:${t.side}`;
    return null;
  }

  isUnlocked(type) {
    const cfg = BUILDINGS[type] || TOOLS[type];
    if (!cfg || !cfg.unlockPop) return true;
    const reached = Math.max(this.pop || 0, this.stats?.peakPop || 0);
    return reached >= cfg.unlockPop;
  }

  _cellsForFootprint(gx, gz, w, d) {
    const cells = [];
    for (let z = gz; z < gz + d; z++) for (let x = gx; x < gx + w; x++) {
      if (!inGrid(x, z)) return null;
      cells.push([x, z]);
    }
    return cells;
  }

  _sideRoadCells(gx, gz, w, d, side) {
    // Returns road cells in local-front order (index i corresponds to local x on the front).
    const res = [];
    const span = side === 'S' || side === 'N' ? w : d;
    for (let i = 0; i < span; i++) {
      let cx, cz;
      if (side === 'S') { cx = gx + i; cz = gz + d; }
      else if (side === 'N') { cx = gx + w - 1 - i; cz = gz - 1; }
      else if (side === 'E') { cx = gx + w; cz = gz + d - 1 - i; }
      else { cx = gx - 1; cz = gz + i; }
      const nid = this.nodeIdAt(cx, cz);
      if (nid) res.push({ i, cx, cz, nid });
    }
    return res;
  }

  findAccess(gx, gz, w, d) {
    const square = w === d;
    const sides = square ? ['S', 'N', 'E', 'W'] : ['S', 'N'];
    let best = null;
    for (const side of sides) {
      const roads = this._sideRoadCells(gx, gz, w, d, side);
      if (!roads.length) continue;
      const span = side === 'S' || side === 'N' ? w : d;
      let pick = roads[0];
      for (const r of roads) {
        const d1 = Math.abs(r.i - (span - 1) / 2), d2 = Math.abs(pick.i - (span - 1) / 2);
        if (d1 < d2 - 1e-6 || (Math.abs(d1 - d2) < 1e-6 && r.i > pick.i)) pick = r;
      }
      if (!best || roads.length > best.count) {
        best = { side, count: roads.length, idx: pick.i, localX: (pick.i - (span - 1) / 2) * TILE, accessNodeId: pick.nid };
      }
    }
    return best;
  }

  // What blocks a single tile for a new building. Also self-heals stale
  // occupancy markers left by older saves (bId without a real building).
  tileBlock(x, z) {
    if (!inGrid(x, z)) return { kind: 'outside', label: 'край карты' };
    const t = this.tiles[z][x];
    if (t.bId) {
      const b = this.buildings.get(t.bId);
      if (b) return { kind: 'building', label: BUILDINGS[b.type]?.name || 'здание', bId: t.bId };
      delete t.bId;
    }
    if (t.k === 'road') return { kind: 'road', label: t.bridge ? 'мост' : 'дорога' };
    if (t.k === 'interchange') return { kind: 'interchange', label: 'развязка' };
    if (t.k === 'rail') return { kind: 'rail', label: 'железная дорога' };
    if (t.k === 'water') return { kind: 'water', label: 'вода' };
    if (t.k !== 'grass') return { kind: 'terrain', label: 'рельеф' };
    return null;
  }

  _placementError(blockers) {
    const first = blockers[0];
    if (!first) return 'Участок занят';
    if (first.kind === 'building') return `Здесь уже стоит «${first.label}» — подвиньте объект`;
    if (first.kind === 'road') return 'Участок задевает дорогу — отступите от проезжей части';
    if (first.kind === 'interchange') return 'Участок задевает развязку — выберите другое место';
    if (first.kind === 'rail') return 'Участок задевает железную дорогу — отступите от путей';
    if (first.kind === 'water') return 'Участок уходит в воду — выберите берег';
    if (first.kind === 'outside') return 'Участок выходит за край карты';
    return 'Участок занят';
  }

  findPlacement(type, gx, gz) {
    const cfg = BUILDINGS[type] || TOOLS[type];
    if (!cfg) return { ok: false, reason: 'Неизвестный объект' };
    const w = cfg.w || 1, d = cfg.d || 1;
    const cells = this._cellsForFootprint(gx, gz, w, d);
    if (!cells) return { ok: false, reason: 'За границей города' };
    const blockers = [];
    for (const [x, z] of cells) {
      const hit = this.tileBlock(x, z);
      if (hit) blockers.push({ x, z, ...hit });
    }
    if (blockers.length) {
      return {
        ok: false, reason: this._placementError(blockers), w, d, cells,
        blocked: blockers.map(b => ({ gx: b.x, gz: b.z, kind: b.kind, label: b.label })),
      };
    }
    const acc = this.findAccess(gx, gz, w, d);
    if (!acc) return { ok: false, reason: (w === d ? 'Нужна дорога рядом с участком' : 'Нужна дорога с севера или юга участка'), w, d, cells };
    return { ok: true, ...acc, w, d, cells, gx, gz };
  }

  // Placement anchored at the tapped tile: the footprint is centred on the tap
  // when possible and snaps slightly so the whole building always covers the
  // tile the player touched. This stops "Участок занят" when the tap itself is
  // free but a corner of the footprint touches a road or a neighbouring house.
  findPlacementNear(type, gx, gz) {
    const cfg = BUILDINGS[type];
    if (!cfg) return this.findPlacement(type, gx, gz);
    const w = cfg.w || 1, d = cfg.d || 1;
    const idealX = gx - Math.floor((w - 1) / 2);
    const idealZ = gz - Math.floor((d - 1) / 2);
    const cands = [];
    for (let oz = gz - (d - 1); oz <= gz; oz++) {
      for (let ox = gx - (w - 1); ox <= gx; ox++) {
        cands.push({ ox, oz, score: Math.abs(ox - idealX) + Math.abs(oz - idealZ) });
      }
    }
    cands.sort((a, b) => a.score - b.score || a.oz - b.oz || a.ox - b.ox);
    let centeredMiss = null;
    for (const c of cands) {
      const res = this.findPlacement(type, c.ox, c.oz);
      if (c.ox === idealX && c.oz === idealZ) centeredMiss = res;
      if (res.ok) return { ...res, gx: c.ox, gz: c.oz, snapped: c.ox !== idealX || c.oz !== idealZ };
    }
    return centeredMiss || this.findPlacement(type, gx, gz);
  }

  placeBuildingNear(type, gx, gz) {
    const res = this.findPlacementNear(type, gx, gz);
    if (!res.ok) return res;
    return this.placeBuilding(type, res.gx, res.gz);
  }

  _makeBuildingRecord(id, type, gx, gz, side, accessIdx, seq) {
    const cfg = BUILDINGS[type];
    const w = cfg.w, d = cfg.d;
    const cx = (gx + (w - 1) / 2 - HALF_EXTENT) * TILE;
    const cz = (gz + (d - 1) / 2 - HALF_EXTENT) * TILE;
    const rotY = rotForSide(side);
    const layout = slotLayout(type);
    const globalById = (b) => b;
    const slots = layout.slots.map((s, index) => {
      const p = rotateLocal(s.lx, s.lz, rotY);
      const out = rotateLocal(0, 1, rotY);
      return { index, lx: s.lx, lz: s.lz, x: cx + p.x, z: cz + p.z, yaw: s.lyaw - rotY, out, by: null };
    });
    let bay = null;
    if (layout.bay) {
      const p = rotateLocal(layout.bay.lx, layout.bay.lz, rotY);
      bay = { x: cx + p.x, z: cz + p.z, yaw: layout.bay.lyaw - rotY };
    }
    const sideAccess = this._sideRoadCells(gx, gz, w, d, side).find(r => r.i === accessIdx);
    const accessNodeId = sideAccess ? sideAccess.nid : null;
    return {
      id, type, gx, gz, w, d, cx, cz, side, rotY, accessIdx, accessNodeId, seq,
      slots, bay, waiting: 0, taxT: 5 + this.rng() * 14, incomeT: 5 + this.rng() * 9,
      builtAt: this.time, name: cfg.name,
    };
  }

  _placeBuildingRaw(type, gx, gz, side, idx, localX, accessNodeId, seq = null, silent = false, bot = null) {
    const id = this.genId('b');
    const b = this._makeBuildingRecord(id, type, gx, gz, side, idx, seq ?? this.nextId++);
    if (bot) b.bot = bot;
    for (const [x, z] of this._cellsForFootprint(b.gx, b.gz, b.w, b.d)) this.tiles[z][x].bId = id;
    this.buildings.set(id, b);
    this.buildingOrder.push(b);
    if (!bot) this.stats.buildingsBuilt = (this.stats.buildingsBuilt || 0) + 1;
    this.buildingDirty = true;
    if (!silent && !bot) this.recalcPopulation();
    return b;
  }

  placeBuilding(type, gx, gz) {
    const cfg = BUILDINGS[type];
    if (!cfg) return { ok: false, reason: 'Неизвестный объект' };
    if (!this.isUnlocked(type)) return { ok: false, reason: `Откроется при ${cfg.unlockPop} жителях` };
    if (this.budget < cfg.cost) return { ok: false, reason: 'Недостаточно средств' };
    const res = this.findPlacement(type, gx, gz);
    if (!res.ok) return res;
    const popBefore = this.pop || 0;
    this.budget -= cfg.cost;
    const seq = this.nextId++;
    const b = this._placeBuildingRaw(type, gx, gz, res.side, res.idx, res.localX, res.accessNodeId, seq, true);
    this.rebuildGraph();
    if (cfg.cat === 'homes') this.spawnCarsForHome(b);
    if (type === 'busstop') this.syncBusSystem(true);
    if (type === 'station' || type === 'depot') this.syncRailSystem(false);
    this.recalcPopulation();
    // Unlock notifications are based on population before this building.
    for (const id of HOME_IDS) {
      const need = BUILDINGS[id].unlockPop;
      if (popBefore < need && this.pop >= need) this.emit('unlock', { type: id, name: BUILDINGS[id].name });
    }
    this.emit('built', { btype: type, name: cfg.name, id: b.id });
    return { ok: true, building: b };
  }

  upgradeCost(tile) {
    if (!tile || tile.k !== 'road') return 0;
    if (tile.lanes >= 4) return 0;
    return tile.lanes === 2 ? 1800 : 2600;
  }

  placeRoad(gx, gz, bridge = false) {
    const t = this.tileAt(gx, gz);
    if (!t) return { ok: false, reason: 'За границей города' };
    if (t.bId) return { ok: false, reason: 'Здесь стоит здание' };
    const isWater = t.k === 'water';
    const asBridge = !!bridge && isWater;
    const buildable = bridge ? (isWater || t.k === 'grass') : t.k === 'grass';
    if (!buildable) {
      return { ok: false, reason: isWater ? 'Через воду нужен мост' : 'Здесь нельзя проложить дорогу' };
    }
    // A bridge tool dragged from the bank lays ordinary approach road on grass
    // and raises only the water span, so the carriageway meets the bridge flush.
    const cost = asBridge ? TOOLS.bridge.cost : TOOLS.road.cost;
    if (this.budget < cost) return { ok: false, reason: 'Недостаточно средств' };
    this.budget -= cost;
    t.k = 'road'; t.lanes = 2; t.bridge = asBridge; t.sign = null; delete t.bot;
    this.stats.roadsBuilt++;
    this.rebuildGraph();
    this._updateBotConnections(false);
    this.emit('roadChanged');
    return { ok: true, cost, bridge: asBridge };
  }

  // ------------------------------------------------------------------ railway
  placeRail(gx, gz) {
    const t = this.tileAt(gx, gz);
    if (!t) return { ok: false, reason: 'За границей города' };
    if (t.bId) return { ok: false, reason: 'Здесь стоит здание' };
    if (t.k !== 'grass') {
      return { ok: false, reason: t.k === 'water' ? 'Через воду железную дорогу не проложить' : t.k === 'road' ? 'Участок занят дорогой' : 'Нужна свободная земля' };
    }
    if (this.budget < TOOLS.rail.cost) return { ok: false, reason: 'Недостаточно средств' };
    this.budget -= TOOLS.rail.cost;
    t.k = 'rail';
    delete t.lanes; delete t.bridge; delete t.sign; delete t.bot;
    this.stats.railsBuilt = (this.stats.railsBuilt || 0) + 1;
    this.roadDirty = true;
    this.syncRailSystem(false);
    this.emit('roadChanged');
    this.emit('railChanged');
    return { ok: true, cost: TOOLS.rail.cost };
  }

  removeRailTile(gx, gz, silent = false) {
    const t = this.tileAt(gx, gz);
    if (!t || t.k !== 'rail') return { ok: false, reason: 'Здесь нет железной дороги' };
    const refund = Math.round(TOOLS.rail.cost * 0.4);
    t.k = 'grass';
    if (!silent) {
      this._refund(refund);
      this.roadDirty = true;
      this.syncRailSystem(false);
      this.emit('roadChanged');
      this.emit('railChanged');
    }
    return { ok: true, refund };
  }

  // ------------------------------------------------------------------ railway: route, consist, passengers
  _railDock(b) {
    const cfg = BUILDINGS[b.type];
    const dock = railDockLocal(b.type, cfg.w, cfg.d);
    if (!dock) return null;
    const anchor = buildingLocalToWorld(b, dock.lx, dock.tileZ);
    const pt = buildingLocalToWorld(b, dock.lx, dock.dockZ);
    const cell = worldToTile(anchor.x, anchor.z);
    return { anchor, pt, gx: cell.gx, gz: cell.gz };
  }

  _findRailPath(from, to) {
    const startK = key(from.gx, from.gz), goalK = key(to.gx, to.gz);
    if (startK === goalK) return [from];
    const prev = new Map([[startK, null]]);
    const queue = [from];
    let head = 0;
    while (head < queue.length) {
      const c = queue[head++];
      for (const d of DIRS) {
        const nx = c.gx + d.dx, nz = c.gz + d.dz;
        if (!inGrid(nx, nz)) continue;
        const k = key(nx, nz);
        if (prev.has(k)) continue;
        const t = this.tiles[nz][nx];
        if (t.k !== 'rail') continue;
        prev.set(k, c);
        if (k === goalK) {
          const path = [];
          let cur = { gx: nx, gz: nz };
          while (cur) { path.push(cur); cur = prev.get(key(cur.gx, cur.gz)); }
          path.reverse();
          return path;
        }
        queue.push({ gx: nx, gz: nz });
      }
    }
    return null;
  }

  _makeRailRoute(depDock, staDock, tilePath) {
    const pts = [{ x: depDock.pt.x, z: depDock.pt.z }];
    for (const c of tilePath) { const w = tileToWorld(c.gx, c.gz); pts.push({ x: w.x, z: w.z }); }
    pts.push({ x: staDock.pt.x, z: staDock.pt.z });
    const segs = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      if (len <= 0.05) continue;
      segs.push({ x0: a.x, z0: a.z, x1: b.x, z1: b.z, len, start: total, yaw: Math.atan2(dz, dx) });
      total += len;
    }
    return { segs, totalLen: total };
  }

  syncRailSystem(force = false, initial = false) {
    if (!this.rail) this.rail = { wagons: 0, rides: 0, income: 0, routeValid: false, shortReason: '' };
    const stations = this.buildingOrder.filter(b => b.type === 'station');
    const depots = this.buildingOrder.filter(b => b.type === 'depot');
    let reason = '';
    let found = null;
    if (!stations.length && !depots.length) reason = 'Постройте вокзал и локомотивное депо';
    else if (!stations.length) reason = 'Постройте вокзал для пассажиров';
    else if (!depots.length) reason = 'Постройте локомотивное депо';
    else {
      let anyConnected = false, shortMsg = '';
      outer:
      for (const dep of depots) {
        const dd = this._railDock(dep);
        if (!dd) continue;
        const dtile = this.tileAt(dd.gx, dd.gz);
        if (!dtile || dtile.k !== 'rail') continue;
        for (const st of stations) {
          const sd = this._railDock(st);
          if (!sd) continue;
          const stile = this.tileAt(sd.gx, sd.gz);
          if (!stile || stile.k !== 'rail') continue;
          const tilePath = this._findRailPath(dd, sd);
          if (!tilePath) continue;
          anyConnected = true;
          const route = this._makeRailRoute(dd, sd, tilePath);
          if (route.totalLen < TRAIN.minRouteLen) {
            shortMsg = `Путь ${Math.round(route.totalLen)} м — нужно не менее ${TRAIN.minRouteLen} м`;
            continue;
          }
          found = { dep, st, dd, sd, tilePath, route };
          break outer;
        }
      }
      if (!found) reason = anyConnected ? shortMsg : 'Соедините вокзал и депо непрерывным путём';
    }
    const wagons = Math.max(0, Math.min(TRAIN.maxWagons, this.rail.wagons || 0));
    if (found) {
      const consistLen = trainConsistLength(wagons);
      if (found.route.totalLen < consistLen + 6) {
        reason = `Путь короткий для состава с ${wagons} ваг. (нужно ${Math.ceil(consistLen + 6)} м)`;
        found = null;
      }
    }
    const wasValid = !!this.rail.routeValid;
    const prevTrain = this.train;
    this.rail.routeValid = !!found;
    this.rail.connected = !!found;
    this.rail.shortReason = found ? '' : (reason || 'Маршрут не готов');
    if (!found) {
      this.train = null;
      this._railSig = '';
      if (!initial && wasValid) this.emit('railChanged');
      return;
    }
    const sig = `${found.dep.id}|${found.st.id}|${found.tilePath.map(c => c.gx + ',' + c.gz).join(';')}`;
    if (!force && this.train && this._railSig === sig) {
      if (this.train.wagons !== wagons) this._resizeTrain(wagons);
      return;
    }
    const t = {
      routeSig: sig, depotId: found.dep.id, stationId: found.st.id,
      segs: found.route.segs, totalLen: found.route.totalLen,
      wagons, capacity: trainCapacity(wagons), consistLen: trainConsistLength(wagons),
      mode: 'dwell', location: 'depot', dir: 1, lead: trainConsistLength(wagons), speed: 0,
      timer: TRAIN.dwellDepot + (initial ? 0 : 0.6), passengers: 0, cars: [],
    };
    if (prevTrain && prevTrain.routeSig === sig) {
      t.mode = prevTrain.mode; t.location = prevTrain.location; t.dir = prevTrain.dir;
      t.speed = prevTrain.speed; t.timer = prevTrain.timer; t.passengers = prevTrain.passengers;
      let lead = prevTrain.lead;
      if (t.mode === 'dwell') {
        if (t.location === 'depot') lead = t.dir > 0 ? t.consistLen : 0;
        else lead = t.dir > 0 ? t.totalLen : t.totalLen - t.consistLen;
      } else if (t.dir > 0) lead = Math.max(t.consistLen, Math.min(t.totalLen, lead));
      else lead = Math.max(0, Math.min(t.totalLen - t.consistLen, lead));
      t.lead = lead;
    }
    this.train = t;
    this._railSig = sig;
    if (!Number.isFinite(found.st.waiting)) found.st.waiting = 0;
    this._updateTrainCars();
    if (!initial && !wasValid && !prevTrain) this.emit('railLaunched', { capacity: t.capacity });
  }

  _resizeTrain(wagons) {
    const t = this.train;
    if (!t) return;
    t.wagons = wagons;
    t.capacity = trainCapacity(wagons);
    t.consistLen = trainConsistLength(wagons);
    if (t.mode === 'dwell') {
      if (t.location === 'depot') t.lead = t.dir > 0 ? t.consistLen : 0;
      else t.lead = t.dir > 0 ? t.totalLen : t.totalLen - t.consistLen;
    } else if (t.dir > 0) t.lead = Math.max(t.consistLen, Math.min(t.totalLen, t.lead));
    else t.lead = Math.max(0, Math.min(t.totalLen - t.consistLen, t.lead));
    this._updateTrainCars();
  }

  _sampleTrainPath(segs, totalLen, u) {
    const d = Math.max(0, Math.min(totalLen, u));
    let seg = segs[segs.length - 1], local = d - seg.start;
    for (let i = 0; i < segs.length; i++) {
      const s = segs[i];
      if (d <= s.start + s.len + 1e-6) { seg = s; local = d - s.start; break; }
    }
    const f = seg.len > 0 ? Math.max(0, Math.min(1, local / seg.len)) : 0;
    return { x: seg.x0 + (seg.x1 - seg.x0) * f, z: seg.z0 + (seg.z1 - seg.z0) * f, yaw: seg.yaw };
  }

  _updateTrainCars() {
    const t = this.train;
    if (!t) return;
    const lo = t.dir > 0 ? t.lead - t.consistLen : t.lead;
    let u = Math.max(0, lo);
    const list = [];
    const add = (key, kind, len) => {
      const p = this._sampleTrainPath(t.segs, t.totalLen, u + len / 2);
      let yaw = p.yaw;
      if (t.dir < 0) yaw += Math.PI;
      list.push({ key, kind, x: p.x, y: 0.33, z: p.z, yaw });
      u += len + TRAIN.gap;
    };
    add('control', 'control', TRAIN.controlLen);
    for (let i = 0; i < t.wagons; i++) add('wagon' + i, 'wagon', TRAIN.wagonLen);
    add('loco', 'loco', TRAIN.locoLen);
    t.cars = list;
  }

  _stepTrain(dt) {
    // Waiting passengers accumulate at every station, even while the train is away.
    for (const b of this.buildingOrder) {
      if (b.type !== 'station') continue;
      const cap = Math.max(80, trainCapacity(this.rail?.wagons || 0) * 2.5);
      const rate = 0.25 + Math.min(2.6, (this.pop || 0) / 200) + this.buildingOrder.length * 0.006;
      if (!Number.isFinite(b.waiting)) b.waiting = 0;
      b.waiting = Math.min(cap, b.waiting + dt * rate);
    }
    const t = this.train;
    if (!t || !this.rail?.routeValid) return;
    const st = this.buildings.get(t.stationId);
    if (t.mode === 'dwell') {
      t.timer -= dt;
      if (t.timer <= 0) {
        if (t.location === 'depot') { t.dir = 1; t.lead = t.consistLen; t.mode = 'move'; t.speed = 0; }
        else { t.dir = -1; t.lead = Math.max(0, t.totalLen - t.consistLen); t.mode = 'move'; t.speed = 0; }
      }
    } else if (t.mode === 'move') {
      const target = t.dir > 0 ? t.totalLen : 0;
      const remain = Math.abs(target - t.lead);
      const vBrake = Math.sqrt(Math.max(0, 2 * TRAIN.brake * Math.max(0, remain - 0.02)));
      let v = Math.min(TRAIN.cruise, (t.speed || 0) + TRAIN.accel * dt);
      if (v > vBrake) v = Math.max(vBrake, (t.speed || 0) - TRAIN.brake * dt);
      v = Math.max(0, v);
      const step = v * dt;
      if (step >= remain || remain <= 0.02) {
        t.lead = target; t.speed = 0;
        if (t.dir > 0) {
          t.location = 'station'; t.mode = 'dwell'; t.timer = TRAIN.dwellStation;
          if (st) {
            const free = Math.max(0, t.capacity - t.passengers);
            const board = Math.min(Math.floor(st.waiting || 0), free);
            if (board > 0) {
              st.waiting = Math.max(0, (st.waiting || 0) - board);
              t.passengers += board;
              this.stats.railRides = (this.stats.railRides || 0) + board;
              const fare = board * TRAIN.fare;
              this.stats.railIncome = (this.stats.railIncome || 0) + fare;
              this.rail.rides = (this.rail.rides || 0) + board;
              this.rail.income = (this.rail.income || 0) + fare;
              this.addBudget(fare, 'income');
            }
          }
        } else {
          t.location = 'depot'; t.mode = 'dwell'; t.timer = TRAIN.dwellDepot;
          t.passengers = 0;
        }
      } else {
        t.lead += t.dir * step; t.speed = v;
      }
    }
    this._updateTrainCars();
  }

  buyWagon() {
    if (!this.rail) this.rail = { wagons: 0, rides: 0, income: 0, routeValid: false, shortReason: '' };
    if (!this.buildingOrder.some(b => b.type === 'depot')) return { ok: false, reason: 'Сначала постройте локомотивное депо' };
    if (!this.buildingOrder.some(b => b.type === 'station')) return { ok: false, reason: 'Сначала постройте вокзал' };
    if (!this.rail.routeValid) return { ok: false, reason: this.rail.shortReason || 'Маршрут поезда не готов' };
    const cur = this.rail.wagons || 0;
    if (cur >= TRAIN.maxWagons) return { ok: false, reason: `Максимум ${TRAIN.maxWagons} вагонов` };
    const next = cur + 1;
    if (this.train && trainConsistLength(next) + 6 > this.train.totalLen) {
      return { ok: false, reason: 'Путь слишком короткий для ещё одного вагона — удлините дорогу' };
    }
    if (this.budget < TRAIN.wagonCost) return { ok: false, reason: 'Недостаточно средств' };
    this.budget -= TRAIN.wagonCost;
    this.rail.wagons = next;
    this.stats.wagonsBought = (this.stats.wagonsBought || 0) + 1;
    if (this.train) this._resizeTrain(next);
    this.emit('wagonBought', { wagons: next, capacity: trainCapacity(next) });
    this.emit('railChanged');
    return { ok: true, cost: TRAIN.wagonCost, wagons: next, capacity: trainCapacity(next) };
  }

  getRailSummary() {
    const t = this.train;
    const wagons = this.rail?.wagons || 0;
    return {
      routeValid: !!this.rail?.routeValid,
      shortReason: this.rail?.shortReason || '',
      wagons, maxWagons: TRAIN.maxWagons,
      capacity: trainCapacity(wagons),
      passengers: t?.passengers || 0,
      trainState: !t ? 'Не запущен' : t.mode === 'move' ? 'В пути' : (t.location === 'station' ? 'На вокзале' : 'В депо'),
      rides: this.rail?.rides || 0,
      income: this.rail?.income || 0,
      wagonCost: TRAIN.wagonCost,
    };
  }

  // ------------------------------------------------------------------ pedestrians
  _spawnPedestrian() {
    const buildings = this.buildingOrder.filter(b => b.accessNodeId && !b.bot);
    if (!buildings.length) return false;
    const b = buildings[Math.floor(this.rng() * buildings.length)];
    const node = this.nodes.get(b.accessNodeId);
    if (!node) return false;
    const start = buildingLocalToWorld(b, (this.rng() - 0.5) * Math.max(1.5, b.w * 2.2), b.d * 4 + 0.9);
    const pts = [{ x: start.x, z: start.z }, { x: node.x, z: node.z }];
    let curNode = node, prevEdgeId = null;
    const steps = 2 + Math.floor(this.rng() * 4);
    for (let st = 0; st < steps; st++) {
      const out = this.out.get(curNode.id) || [];
      let opts = out.map(id => this.edges.get(id)).filter(e => e && e.type === 'road' && e.id !== prevEdgeId);
      if (!opts.length) opts = out.map(id => this.edges.get(id)).filter(e => e && e.type === 'road');
      if (!opts.length) break;
      const e = opts[Math.floor(this.rng() * opts.length)];
      const to = this.nodes.get(e.to);
      if (!to) break;
      const sideSign = (st % 2 === 0 ? 1 : -1);
      const off = e.width / 2 + 0.85;
      const L = e.length || 1;
      const ux = e.dx / L, uz = e.dz / L;
      pts.push({ x: to.x + (-uz) * off * sideSign, z: to.z + ux * off * sideSign });
      prevEdgeId = e.id; curNode = to;
    }
    const clean = [];
    for (const p of pts) {
      const last = clean[clean.length - 1];
      if (!last || Math.hypot(p.x - last.x, p.z - last.z) > 0.45) clean.push(p);
    }
    const seg = [];
    let total = 0;
    for (let i = 0; i < clean.length - 1; i++) {
      const a = clean[i], c = clean[i + 1];
      const len = Math.hypot(c.x - a.x, c.z - a.z);
      if (len <= 0.05) continue;
      seg.push({ a, c, len });
      total += len;
    }
    if (!seg.length) return false;
    const first = seg[0];
    this.pedestrians.push({
      id: this._pedId++, seg, s: 0, total, speed: 1.1 + this.rng() * 0.7,
      x: first.a.x, y: 0.14, z: first.a.z, yaw: Math.atan2(first.c.z - first.a.z, first.c.x - first.a.x),
      phase: this.rng() * 6.28, color: Math.floor(this.rng() * 8),
      pause: this.rng() < 0.22 ? this.rng() * 0.9 : 0,
    });
    return true;
  }

  _stepPedestrians(dt) {
    const peds = this.pedestrians;
    const maxPeds = 72;
    const rate = 0.3 + Math.min(2.0, this.buildingOrder.length * 0.03) + Math.min(1.0, (this.pop || 0) / 1400);
    this._pedAcc = (this._pedAcc || 0) + dt * rate;
    let guard = 0;
    while (this._pedAcc >= 1 && guard++ < 6) {
      this._pedAcc -= 1;
      if (peds.length < maxPeds) this._spawnPedestrian();
    }
    if (this._pedAcc > 3) this._pedAcc = 3;
    for (let i = peds.length - 1; i >= 0; i--) {
      const p = peds[i];
      p.phase += dt * 7.5;
      if (p.pause > 0) { p.pause -= dt; continue; }
      p.s = Math.min(p.total, p.s + p.speed * dt);
      let rem = p.s, sg = p.seg[p.seg.length - 1], local = rem;
      for (const s of p.seg) {
        if (rem <= s.len + 1e-6) { sg = s; local = rem; break; }
        rem -= s.len;
      }
      const f = sg.len > 0 ? Math.max(0, Math.min(1, local / sg.len)) : 0;
      p.x = sg.a.x + (sg.c.x - sg.a.x) * f;
      p.z = sg.a.z + (sg.c.z - sg.a.z) * f;
      p.yaw = Math.atan2(sg.c.z - sg.a.z, sg.c.x - sg.a.x);
      if (p.s >= p.total - 1e-3) peds.splice(i, 1);
    }
  }

  // ------------------------------------------------------------------ neighbouring bot towns
  _botPlan(def) {
    const plan = [];
    for (let i = 0; i < def.max; i++) {
      if (i % 2 === 0) plan.push(def.homes[Math.floor(i / 2) % def.homes.length]);
      else plan.push(def.services[Math.floor(i / 2) % def.services.length]);
    }
    // Make sure every advertised service appears early.
    for (let i = 0; i < def.services.length && i * 2 + 1 < plan.length; i++) plan[i * 2 + 1] = def.services[i];
    return plan;
  }

  _botSetRoad(townId, gx, gz) {
    const t = this.tileAt(gx, gz);
    if (!t) return;
    if (t.bId) return;
    if (t.k === 'road') return;
    if (t.k === 'grass' || t.k === 'water') {
      const water = t.k === 'water';
      t.k = 'road'; t.lanes = 2; t.bridge = water;
      delete t.sign; delete t.signRot; delete t.ix; delete t.iz; delete t.role; delete t.side;
      t.bot = townId;
    }
  }

  _botLine(townId, x0, z0, x1, z1) {
    if (z0 === z1) {
      const a = Math.min(x0, x1), b = Math.max(x0, x1);
      for (let x = a; x <= b; x++) this._botSetRoad(townId, x, z0);
    } else {
      const a = Math.min(z0, z1), b = Math.max(z0, z1);
      for (let z = a; z <= b; z++) this._botSetRoad(townId, x0, z);
    }
  }

  _botTryPlaceBuilding(def, type, rnd, radius = 14) {
    for (let i = 0; i < 90; i++) {
      const gx = def.gx + Math.floor((rnd() * 2 - 1) * radius);
      const gz = def.gz + Math.floor((rnd() * 2 - 1) * radius);
      if (!inGrid(gx, gz)) continue;
      const res = this.findPlacementNear(type, gx, gz);
      if (!res.ok || !res.accessNodeId) continue;
      if (Math.max(Math.abs(res.gx - def.gx), Math.abs(res.gz - def.gz)) > radius + 2) continue;
      const b = this._placeBuildingRaw(type, res.gx, res.gz, res.side, res.idx, res.localX, res.accessNodeId, null, true, def.id);
      return b;
    }
    return null;
  }

  _initBotTowns() {
    this.bots = this.bots || {};
    this.botConnections = this.botConnections || {};
    for (let ti = 0; ti < BOT_TOWNS.length; ti++) {
      const def = BOT_TOWNS[ti];
      if (!this.bots[def.id]) {
        this.bots[def.id] = { id: def.id, built: 0, next: 0, timer: 16 + ti * 7 + this.rng() * 12 };
      }
      const st = this.bots[def.id];
      // Compact street grid inside the settlement.
      const offs = [-12, -6, 0, 6, 12];
      for (const off of offs) {
        this._botLine(def.id, def.gx + off, def.gz - 12, def.gx + off, def.gz + 12);
        this._botLine(def.id, def.gx - 12, def.gz + off, def.gx + 12, def.gz + off);
      }
      // Own dead-end arterial to a separate gate near the central square.
      // Neighbouring towns are intentionally not joined to each other, so the
      // player has to connect a road to each town separately.
      const gate = BOT_HUB.gates?.[def.id] || { x: def.gx, z: def.gz };
      if (gate.z !== def.gz) {
        this._botLine(def.id, def.gx, def.gz, gate.x, def.gz);
        this._botLine(def.id, gate.x, def.gz, gate.x, gate.z);
      } else {
        this._botLine(def.id, def.gx, def.gz, gate.x, def.gz);
      }
      // A few seed buildings are already standing; the rest grow while playing.
      const plan = this._botPlan(def);
      const seed = 6;
      const rnd = mulberry32(0x51f15e + ti * 9719);
      for (let i = 0; i < seed && i < plan.length; i++) {
        const b = this._botTryPlaceBuilding(def, plan[i], rnd, 14);
        st.next = i + 1;
        if (b) st.built += 1;
      }
    }
  }

  _tickBots(dt) {
    for (const def of BOT_TOWNS) {
      const st = this.bots?.[def.id];
      if (!st) continue;
      st.timer -= dt;
      if (st.timer > 0) continue;
      // Growth slows down as the town matures so neighbours never snowball
      // into a mega-city while the player is still developing.
      const pace = 1 + Math.min(2.4, (st.built || 0) * 0.16);
      st.timer = (BOT_BUILD_INTERVAL[0] + this.rng() * (BOT_BUILD_INTERVAL[1] - BOT_BUILD_INTERVAL[0])) * pace;
      const plan = this._botPlan(def);
      if (st.next >= plan.length) continue;
      const type = plan[st.next];
      const rnd = mulberry32((0xb07 + st.next * 7919 + def.gx * 131 + def.gz * 17) >>> 0);
      const b = this._botTryPlaceBuilding(def, type, rnd, 15);
      st.next += 1;
      if (!b) continue;
      st.built += 1;
      this.rebuildGraph();
      if (BUILDINGS[type].cat === 'homes') this.spawnCarsForHome(b, false);
      this.emit('botBuilt', { town: def.name, botTown: def.id, name: BUILDINGS[type].name });
    }
  }

  _botIsConnected(def) {
    const start = this.tileAt(def.gx, def.gz);
    if (!start || (start.k !== 'road' && start.k !== 'interchange')) return false;
    const seen = new Set([key(def.gx, def.gz)]);
    const queue = [[def.gx, def.gz]];
    let head = 0;
    while (head < queue.length) {
      const [x, z] = queue[head++];
      for (const d of DIRS) {
        const nx = x + d.dx, nz = z + d.dz;
        if (!inGrid(nx, nz)) continue;
        const k = key(nx, nz);
        if (seen.has(k)) continue;
        const t = this.tiles[nz][nx];
        if (t.k === 'road') {
          if (!t.bot) return true;
          seen.add(k); queue.push([nx, nz]);
        } else if (t.k === 'interchange') {
          seen.add(k); queue.push([nx, nz]);
        }
      }
    }
    return false;
  }

  _updateBotConnections(silent = false) {
    for (const def of BOT_TOWNS) {
      const was = !!this.botConnections[def.id];
      const now = this._botIsConnected(def);
      this.botConnections[def.id] = now;
      if (!silent && now && !was) this.emit('botConnected', { id: def.id, name: def.name });
    }
  }

  getBotSummary() {
    return BOT_TOWNS.map(def => ({
      id: def.id, name: def.name, connected: !!this.botConnections[def.id],
      built: this.bots?.[def.id]?.built || 0, max: def.max,
    }));
  }

  upgradeRoad(gx, gz) {
    const t = this.tileAt(gx, gz);
    if (!t || t.k !== 'road') return { ok: false, reason: 'Выберите дорогу для расширения' };
    if (t.lanes >= 4) return { ok: false, reason: 'Уже 4 полосы — максимум' };
    const cost = this.upgradeCost(t);
    if (this.budget < cost) return { ok: false, reason: 'Недостаточно средств' };
    this.budget -= cost;
    t.lanes += 1;
    this.rebuildGraph();
    this.emit('roadChanged');
    this.emit('upgraded', { lanes: t.lanes, gx, gz });
    return { ok: true, cost, lanes: t.lanes };
  }

  // Face direction of a sign in world yaw (same convention as road3d.js):
  // local +Z is the face normal. Signs default to facing oncoming traffic on
  // the right-hand shoulder (E-W roads face -X, N-S roads face +Z).
  _signYaw(node) {
    if (!node) return 0;
    let axis = 'x';
    for (const eid of this.out?.get(node.id) || []) {
      const e = this.edges.get(eid);
      if (e && e.type === 'road') { axis = e.axis; break; }
    }
    const base = axis === 'x' ? 3 : 0;
    return ((base + (node.signRot || 0)) % 4 + 4) % 4 * Math.PI / 2;
  }

  // A sign only applies to traffic moving towards its face (near the sign).
  // The same travel direction is kept before and after passing the tile.
  _signAffectsEdge(node, edge) {
    if (!node || !node.sign || !edge || edge.type === 'ring') return false;
    const len = Math.hypot(edge.dx || 0, edge.dz || 0);
    if (len < 1e-4) return false;
    const yaw = this._signYaw(node);
    const nx = Math.sin(yaw), nz = Math.cos(yaw);
    const tx = edge.dx / len, tz = edge.dz / len;
    return tx * nx + tz * nz <= -0.35;
  }

  // Human-readable direction the sign face looks at (for the inspector).
  getSignFacing(gx, gz) {
    const node = this.nodes.get(`t:${gx},${gz}`);
    if (!node?.sign) return '';
    const yaw = ((this._signYaw(node) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const quarter = Math.round(yaw / (Math.PI / 2)) % 4;
    return ['юг', 'восток', 'север', 'запад'][quarter] || 'юг';
  }

  placeSign(gx, gz, sign, rot = 0) {
    const t = this.tileAt(gx, gz);
    const tool = TOOLS[sign];
    if (!t || t.k !== 'road') return { ok: false, reason: 'Знак ставится на дорогу' };
    if (t.sign === sign && (t.signRot || 0) === (((rot | 0) % 4) + 4) % 4) return { ok: false, reason: 'Такой знак уже установлен' };
    if (this.budget < tool.cost) return { ok: false, reason: 'Недостаточно средств' };
    this.budget -= tool.cost;
    t.sign = sign;
    t.signRot = (((rot | 0) % 4) + 4) % 4;
    this.rebuildGraph();
    this.emit('roadChanged');
    this.emit('signPlaced', { name: tool.name, gx, gz });
    return { ok: true, cost: tool.cost, rot: t.signRot };
  }

  rotateSign(gx, gz, delta = 1) {
    const t = this.tileAt(gx, gz);
    if (!t || t.k !== 'road' || !t.sign) return { ok: false, reason: 'Здесь нет знака' };
    if (t.sign === 'signal') return { ok: false, reason: 'Светофор настраивается самой развязкой' };
    const rot = ((((t.signRot || 0) + (delta | 0)) % 4) + 4) % 4;
    t.signRot = rot;
    const node = this.nodes.get(`t:${gx},${gz}`);
    if (node) node.signRot = rot;
    this.roadDirty = true;
    this.emit('roadChanged');
    return { ok: true, rot };
  }

  removeSign(gx, gz, silent = false) {
    const t = this.tileAt(gx, gz);
    if (!t || t.k !== 'road' || !t.sign) return { ok: false, reason: 'Здесь нет знака' };
    const sign = t.sign;
    delete t.sign;
    delete t.signRot;
    const refund = Math.round((TOOLS[sign]?.cost || 0) * 0.5);
    if (!silent) {
      this._refund(refund);
      this.rebuildGraph();
      this.emit('signRemoved', { sign, gx, gz, refund });
      this.emit('roadChanged');
    }
    return { ok: true, refund };
  }

  placeInterchange(ox, oz) {
    if (this.budget < TOOLS.interchange.cost) return { ok: false, reason: 'Недостаточно средств' };
    for (let z = oz - 1; z <= oz + 1; z++) for (let x = ox - 1; x <= ox + 1; x++) {
      const t = this.tileAt(x, z);
      if (!t) return { ok: false, reason: 'Развязка не помещается' };
      if (t.k !== 'grass' || t.bId) return { ok: false, reason: 'Нужна свободная площадка 3×3' };
    }
    this.budget -= TOOLS.interchange.cost;
    for (let z = oz - 1; z <= oz + 1; z++) for (let x = ox - 1; x <= ox + 1; x++) {
      const dx = x - ox, dz = z - oz;
      let role = 'corner', side = null;
      if (dx === 0 && dz === 0) role = 'center';
      else if (dx === 0 && dz === -1) { role = 'port'; side = 'N'; }
      else if (dx === 0 && dz === 1) { role = 'port'; side = 'S'; }
      else if (dx === 1 && dz === 0) { role = 'port'; side = 'E'; }
      else if (dx === -1 && dz === 0) { role = 'port'; side = 'W'; }
      this.tiles[z][x] = { k: 'interchange', ix: ox, iz: oz, role, side };
    }
    this.interchanges.push({ ix: ox, iz: oz });
    this.rebuildGraph();
    this.emit('interchangePlaced', { ix: ox, iz: oz });
    return { ok: true };
  }

  // ------------------------------------------------------------------ demolition
  _edgesTouchingNodes(nodeIds) {
    const ids = new Set();
    for (const [id, e] of this.edges) if (nodeIds.has(e.from) || nodeIds.has(e.to)) ids.add(id);
    return ids;
  }

  _buildingsOnNodes(nodeIds) {
    const out = [];
    for (const b of this.buildingOrder) if (nodeIds.has(b.accessNodeId)) out.push(b);
    return out;
  }

  _trafficBlocksRemoval(nodeIds) {
    const removedEdges = this._edgesTouchingNodes(nodeIds);
    for (const [nid, vid] of this.nodeLocks) {
      if (nodeIds.has(nid) && this.vehicles?.has(vid)) return true;
    }
    if (!this.vehicles) return false;
    for (const v of this.vehicles.values()) {
      if (v.edgeId && removedEdges.has(v.edgeId)) return true;
      if (v.cleared && v.nextEdgeId && removedEdges.has(v.nextEdgeId)) return true;
      if (v.transition && v.transition.nextEdgeId && removedEdges.has(v.transition.nextEdgeId)) return true;
    }
    return false;
  }

  _refund(amount) { this.budget += Math.round(amount); }

  removeRoadTile(gx, gz, silent = false) {
    const t = this.tileAt(gx, gz);
    if (!t || t.k !== 'road') return { ok: false, reason: 'Здесь нет дороги' };
    if (t.bot) return { ok: false, reason: 'Магистраль города-соседа нельзя снести' };
    const nid = `t:${gx},${gz}`;
    const nodeIds = new Set([nid]);
    const blocking = this._buildingsOnNodes(nodeIds);
    if (blocking.length) {
      const hasAlt = blocking.every(b => this._sideRoadCells(b.gx, b.gz, b.w, b.d, b.side).some(r => r.nid !== nid));
      if (!hasAlt) return { ok: false, reason: 'Это единственный въезд к зданию. Сначала снесите здание' };
    }
    if (this._trafficBlocksRemoval(nodeIds)) return { ok: false, reason: 'По дороге едет транспорт — подождите секунду' };
    const refund = t.bridge ? 1100 : 300 + (t.lanes - 2) * 500;
    const wasBridge = !!t.bridge;
    delete t.bridge; delete t.lanes; delete t.sign; delete t.signRot; delete t.bot;
    if (wasBridge && this.isRiverWater(gx, gz)) { t.k = 'water'; t.sign = null; delete t.signRot; }
    else t.k = 'rail' === t.k ? t.k : 'grass';
    if (!silent) { this._refund(refund); this.rebuildGraph(); this.syncBusSystem(false); this._updateBotConnections(false); this.emit('roadChanged'); }
    return { ok: true, refund };
  }

  removeInterchange(ix, iz, silent = false) {
    const idx = this.interchanges.findIndex(i => i.ix === ix && i.iz === iz);
    if (idx < 0) return { ok: false, reason: 'Здесь нет развязки' };
    const nodeIds = new Set(['N', 'E', 'S', 'W'].map(s => `p:${ix},${iz}:${s}`));
    const blocking = this._buildingsOnNodes(nodeIds);
    if (blocking.length) return { ok: false, reason: 'К развязке примыкает здание. Сначала снесите его' };
    if (this._trafficBlocksRemoval(nodeIds)) return { ok: false, reason: 'По развязке едет транспорт — подождите секунду' };
    for (let z = iz - 1; z <= iz + 1; z++) for (let x = ix - 1; x <= ix + 1; x++) {
      const t = this.tiles[z][x];
      if (t.k === 'interchange' && t.ix === ix && t.iz === iz) this.tiles[z][x] = { k: 'grass' };
    }
    this.interchanges.splice(idx, 1);
    if (!silent) { this._refund(TOOLS.interchange.cost * 0.35); this.rebuildGraph(); this.syncBusSystem(true); this.emit('roadChanged'); }
    return { ok: true };
  }

  bulldozeBuilding(id, silent = false) {
    const b = this.buildings.get(id);
    if (!b) return { ok: false, reason: 'Здание не найдено' };
    if (b.bot) return { ok: false, reason: 'Это здание города-соседа — его нельзя снести' };
    const cfg = BUILDINGS[b.type];
    const oldNode = b.accessNodeId;
    const oldCx = b.cx, oldCz = b.cz;
    // Buses are respawned from scratch when a stop disappears.
    if (b.type === 'busstop' && this.vehicles) {
      for (const v of [...this.vehicles.values()]) if (v.kind === 'bus') this.despawnVehicle(v, true);
    }
    // Remove cars owned by a house, redirect visitors of a service.
    if (this.vehicles) {
      for (const v of [...this.vehicles.values()]) {
        if (v.kind === 'bus') continue;
        if (v.homeId === id) { this.despawnVehicle(v, true); continue; }
        const targetHit = v.destId === id || (v.goal && v.goal.buildingId === id) || v.parkedBuildingId === id && (v.parkedAt === 'dest' || v.parkedAt === 'curb');
        if (targetHit) {
          // Release any slot reference inside the doomed building before redirecting.
          if (v.slotRef && this._slotOf(v.slotRef)?.by === v.id) this._slotOf(v.slotRef).by = null;
          v.slotRef = null;
          if (v.parkedAt === 'stop') continue;
          this.redirectVehicleHome(v, oldNode, oldCx, oldCz);
        }
      }
    }
    for (const [x, z] of this._cellsForFootprint(b.gx, b.gz, b.w, b.d)) {
      const t = this.tiles[z][x];
      if (t.bId === id) { t.bId = null; delete t.bId; }
    }
    for (const s of b.slots) if (s.by && !this.vehicles?.has(s.by)) s.by = null;
    this.buildings.delete(id);
    this.buildingOrder = this.buildingOrder.filter(x => x.id !== id);
    this.buildingDirty = true;
    if (!silent) {
      this._refund(cfg.cost * 0.4);
      this.recalcPopulation();
      if (b.type === 'busstop') this.syncBusSystem(true);
      this.syncBusSystem(false);
      if (b.type === 'station' || b.type === 'depot') this.syncRailSystem(false);
      this.emit('demolished', { name: cfg.name });
    }
    return { ok: true, refund: cfg.cost * 0.4 };
  }

  bulldoze(gx, gz) {
    const t = this.tileAt(gx, gz);
    if (!t) return { ok: false, reason: 'За границей города' };
    let res;
    if (t.bId) {
      if (this.buildings.has(t.bId)) res = this.bulldozeBuilding(t.bId);
      else { delete t.bId; this.roadDirty = true; res = { ok: true, refund: 0 }; }
    } else if (t.k === 'interchange') {
      res = this.removeInterchange(t.ix, t.iz);
    } else if (t.k === 'road' && t.sign) {
      res = this.removeSign(gx, gz);
    } else if (t.k === 'road') {
      res = this.removeRoadTile(gx, gz);
    } else if (t.k === 'rail') {
      res = this.removeRailTile(gx, gz);
    } else {
      res = { ok: false, reason: 'Здесь нечего сносить' };
    }
    if (res.ok) this.emit('roadChanged');
    return res;
  }
  // ------------------------------------------------------------------ road graph
  rebuildGraph() {
    this.vers++;
    const oldLanes = this.lanes || new Map();
    const oldCenter = this.centerUse || new Map();
    this.nodes = new Map();
    this.edges = new Map();
    this.out = new Map();
    this.inEdges = new Map();

    // Regular road tiles become nodes.
    for (let z = 0; z < GRID; z++) for (let x = 0; x < GRID; x++) {
      const t = this.tiles[z][x];
      if (t.k !== 'road') continue;
      const id = `t:${x},${z}`;
      const w = tileToWorld(x, z);
      const node = {
        id, kind: 'tile', gx: x, gz: z, x: w.x, z: w.z,
        lanes: t.lanes || 2, bridge: !!t.bridge, elev: t.bridge ? BRIDGE_H : 0,
        signal: t.sign === 'signal', sign: t.sign || null, signRot: t.signRot || 0, mainAxis: null, tile: t,
      };
      this.nodes.set(id, node);
    }
    // Roundabout ports.
    for (const ic of this.interchanges) {
      const c = tileToWorld(ic.ix, ic.iz);
      for (const side of ['N', 'W', 'S', 'E']) {
        const v = SIDE_VEC[side];
        const id = `p:${ic.ix},${ic.iz}:${side}`;
        this.nodes.set(id, {
          id, kind: 'port', ix: ic.ix, iz: ic.iz, side, x: c.x + v[0] * TILE, z: c.z + v[1] * TILE,
          lanes: null, bridge: false, elev: 0, signal: false, sign: null, mainAxis: null, center: c, tile: null,
        });
      }
    }
    for (const id of this.nodes.keys()) { this.out.set(id, []); this.inEdges.set(id, []); }

    // Road edges between adjacent tiles and to interchange ports.
    for (const node of [...this.nodes.values()]) {
      if (node.kind !== 'tile') continue;
      for (const d of DIRS) {
        const nx = node.gx + d.dx, nz = node.gz + d.dz;
        const nid = this.nodeIdAt(nx, nz);
        if (!nid || nid === node.id) continue;
        this._addRoadEdge(node.id, nid);
        this._addRoadEdge(nid, node.id);
      }
    }
    // Ring arcs N→W→S→E→N (right-hand traffic, counter-clockwise on the map).
    for (const ic of this.interchanges) {
      const c = tileToWorld(ic.ix, ic.iz);
      const order = ['N', 'W', 'S', 'E'];
      for (let k = 0; k < 4; k++) {
        const from = this.nodes.get(`p:${ic.ix},${ic.iz}:${order[k]}`);
        const to = this.nodes.get(`p:${ic.ix},${ic.iz}:${order[(k + 1) % 4]}`);
        const id = `${from.id}>${to.id}`;
        const edge = {
          id, from: from.id, to: to.id, type: 'ring', lanes: 1, lanesPerDir: 1, width: 3.0,
          length: RING_LEN, axis: 'ring', elevFrom: 0, elevTo: 0, dx: 0, dz: 0,
          ringStartAngle: -Math.PI / 2 - k * (Math.PI / 2), cx: c.x, cz: c.z,
        };
        this._registerEdge(edge);
      }
    }
    // Main-road priority axis for "Главная дорога" signs.
    for (const node of this.nodes.values()) {
      if (node.kind !== 'tile' || node.sign !== 'main') continue;
      let tx = 0, tz = 0;
      for (const eid of this.out.get(node.id) || []) {
        const e = this.edges.get(eid); if (e.type === 'ring') continue;
        if (e.axis === 'x') tx += e.lanes; else tz += e.lanes;
      }
      node.mainAxis = tx >= tz ? 'x' : 'z';
    }

    // Keep lane queues for edges that still exist; lanes of removed edges must be empty.
    const lanes = new Map();
    for (const [k, arr] of oldLanes) {
      const eid = k.slice(0, k.lastIndexOf('#'));
      if (!this.edges.has(eid)) continue;
      const kept = arr.filter(v => !this.vehicles || this.vehicles.has(v.id));
      if (kept.length) lanes.set(k, kept);
    }
    this.lanes = lanes;
    const center = new Map();
    for (const [k, claim] of oldCenter) {
      const e = this.edges.get(claim.dir);
      if (e && claim.count > 0) {
        const rev = this.edges.get(`${e.to}>${e.from}`);
        if (rev) center.set(k, claim);
      }
    }
    this.centerUse = center;
    this.roadDirty = true;
  }

  _addRoadEdge(fromId, toId) {
    const id = `${fromId}>${toId}`;
    if (this.edges.has(id)) return;
    const from = this.nodes.get(fromId), to = this.nodes.get(toId);
    if (!from || !to) return;
    const dx = to.x - from.x, dz = to.z - from.z, length = Math.hypot(dx, dz);
    let lanes = Math.min(from.lanes ?? to.lanes ?? 2, to.lanes ?? from.lanes ?? 2);
    lanes = Math.max(2, Math.min(4, lanes));
    const edge = {
      id, from: fromId, to: toId, type: 'road', lanes, lanesPerDir: lanes === 4 ? 2 : 1,
      width: edgeWidthForLanes(lanes), length, axis: Math.abs(dx) > Math.abs(dz) ? 'x' : 'z',
      elevFrom: from.elev || 0, elevTo: to.elev || 0, dx, dz,
    };
    this._registerEdge(edge);
  }

  _registerEdge(edge) {
    this.edges.set(edge.id, edge);
    this.out.get(edge.from)?.push(edge.id);
    this.inEdges.get(edge.to)?.push(edge.id);
  }

  findPath(fromId, toId) {
    if (!this.nodes.has(fromId) || !this.nodes.has(toId)) return null;
    if (fromId === toId) return [];
    const dist = new Map([[fromId, 0]]);
    const prev = new Map();
    const heap = new MinHeap();
    heap.push({ id: fromId, d: 0 });
    while (heap.size) {
      const cur = heap.pop();
      if (cur.d > (dist.get(cur.id) ?? Infinity) + 1e-9) continue;
      if (cur.id === toId) break;
      for (const eid of this.out.get(cur.id) || []) {
        const e = this.edges.get(eid);
        // Cost blends travel time and a small capacity bonus for wider roads and roundabouts.
        const cost = e.type === 'ring' ? e.length * 0.9 : (e.length + 3.0) * (e.lanes === 2 ? 1 : e.lanes === 3 ? 0.9 : 0.82);
        const nd = cur.d + cost;
        if (nd < (dist.get(e.to) ?? Infinity) - 1e-9) {
          dist.set(e.to, nd);
          prev.set(e.to, { node: cur.id, edgeId: eid });
          heap.push({ id: e.to, d: nd });
        }
      }
    }
    if (!dist.has(toId)) return null;
    const path = [];
    let cur = toId;
    let guard = 0;
    while (cur !== fromId && guard++ < 10000) {
      const p = prev.get(cur);
      if (!p) return null;
      path.push(p.edgeId);
      cur = p.node;
    }
    if (cur !== fromId) return null;
    path.reverse();
    // Defensive: every consecutive edge must connect.
    for (let i = 0; i < path.length; i++) {
      const e = this.edges.get(path[i]);
      if (!e) return null;
      if (i > 0 && this.edges.get(path[i - 1]).to !== e.from) return null;
    }
    return path;
  }

  // ------------------------------------------------------------------ geometry helpers
  laneOffset(edge, laneCode) {
    if (edge.type === 'ring' || laneCode === 'C') return 0;
    const W = edge.width;
    if (edge.lanes === 3) return W / 3; // the middle lane is the reversible center lane
    const laneW = W / edge.lanes;
    return (Number(laneCode) + 0.5) * laneW;
  }

  // Rate-limited heading change so sharp junction / driveway geometry never
  // produces a visible one-frame yaw snap.
  _turnToward(cur, target, maxStep) {
    if (cur == null || !Number.isFinite(cur)) return target;
    let d = target - cur;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    if (Math.abs(d) <= maxStep) return target;
    return cur + Math.sign(d) * maxStep;
  }

  edgeSample(edge, s, laneCode = '0') {
    if (edge.type === 'ring') {
      const ang = edge.ringStartAngle - (Math.max(0, Math.min(edge.length, s)) / edge.length) * (Math.PI / 2);
      return {
        x: edge.cx + Math.cos(ang) * R_RING, y: 0.14, z: edge.cz + Math.sin(ang) * R_RING,
        yaw: Math.atan2(-Math.cos(ang), Math.sin(ang)), pitch: 0,
      };
    }
    const L = edge.length;
    const t = Math.max(0, Math.min(1, s / L));
    const ux = edge.dx / L, uz = edge.dz / L;
    const rx = -uz, rz = ux;
    const off = this.laneOffset(edge, laneCode);
    const from = this.nodes.get(edge.from), to = this.nodes.get(edge.to);
    const e0 = from?.elev || 0, e1 = to?.elev || 0;
    const sm = t; // linear ramp, matches the bridge deck geometry
    const dy = (e1 - e0) / L;
    return {
      x: from.x + edge.dx * t + rx * off, y: 0.14 + e0 + (e1 - e0) * sm, z: from.z + edge.dz * t + rz * off,
      yaw: Math.atan2(edge.dz, edge.dx), pitch: Math.atan(dy),
    };
  }

  stopPosFor(edge, v) {
    return Math.max(0.05, edge.length - LANE_MARGIN - v.len / 2);
  }

  // Forward travel direction at a point on an edge (curved for roundabout arcs).
  edgeTravelDir(edge, s, laneCode = '0') {
    if (edge.type !== 'ring') {
      const L = edge.length || 1;
      return { x: edge.dx / L, z: edge.dz / L };
    }
    const a = this.edgeSample(edge, Math.max(0, s - 0.6), laneCode);
    const b = this.edgeSample(edge, Math.min(edge.length, s + 0.6), laneCode);
    const dx = b.x - a.x, dz = b.z - a.z;
    const l = Math.hypot(dx, dz) || 1;
    return { x: dx / l, z: dz / l };
  }

  laneKey(edgeId, laneCode) { return `${edgeId}#${laneCode}`; }
  laneCandidates(edge) {
    if (edge.type === 'ring' || edge.lanesPerDir === 1) return ['0'];
    return Array.from({ length: edge.lanesPerDir }, (_, i) => String(i));
  }
  undirectedKey(edge) { return edge.from < edge.to ? `${edge.from}|${edge.to}` : `${edge.to}|${edge.from}`; }
  _centerLaneKey(edge) { return `${edge.id}#C`; }

  axisForApproach(node, edge) {
    if (edge.type === 'ring') return 'ring';
    return edge.axis;
  }

  isGreen(node, edge, now = this.time) {
    if (!node.signal) return true;
    if (edge.type === 'ring' || edge.axis === 'ring') return true;
    const phase = ((now % SIGNAL_CYCLE) + SIGNAL_CYCLE) % SIGNAL_CYCLE;
    if (edge.axis === 'x') return phase < SIGNAL_GREEN;
    return phase >= SIGNAL_GREEN + SIGNAL_YELLOW && phase < SIGNAL_CYCLE - SIGNAL_YELLOW;
  }

  signalPhase(now = this.time) {
    const phase = ((now % SIGNAL_CYCLE) + SIGNAL_CYCLE) % SIGNAL_CYCLE;
    if (phase < SIGNAL_GREEN) return { axis: 'x', color: 'green' };
    if (phase < SIGNAL_GREEN + SIGNAL_YELLOW) return { axis: 'x', color: 'yellow' };
    if (phase < SIGNAL_CYCLE - SIGNAL_YELLOW) return { axis: 'z', color: 'green' };
    return { axis: 'z', color: 'yellow' };
  }

  hasMainApproach(node, mainAxis) {
    for (const eid of this.inEdges.get(node.id) || []) {
      const e = this.edges.get(eid);
      if (e.type === 'ring' || e.axis !== mainAxis) continue;
      for (const code of ['0', '1', 'C']) {
        const arr = this.lanes.get(this.laneKey(eid, code));
        if (arr && arr.some(v => v.s > 1.0)) return true;
      }
    }
    return false;
  }

  _ringCarNear(portNode) {
    for (const eid of this.inEdges.get(portNode.id) || []) {
      const e = this.edges.get(eid);
      if (e.type !== 'ring') continue;
      const arr = this.lanes.get(this.laneKey(eid, '0'));
      if (arr && arr.length) return true;
    }
    return false;
  }

  // ------------------------------------------------------------------ slot helpers
  _slotOf(ref) {
    if (!ref) return null;
    const b = this.buildings.get(ref.buildingId);
    return b?.slots?.[ref.index] || null;
  }

  releaseSlotRef(v) {
    if (!v.slotRef) return;
    const slot = this._slotOf(v.slotRef);
    if (slot && slot.by === v.id) slot.by = null;
    v.slotRef = null;
  }

  findFreeHomeSlot(home, car) {
    if (!home) return -1;
    const preferred = home.slots[car.homeSlotIndex];
    if (preferred && (!preferred.by || preferred.by === car.id)) return preferred.index;
    const alt = home.slots.find(s => !s.by || s.by === car.id);
    return alt ? alt.index : -1;
  }

  // Make sure the current goal has a parking slot reserved for this vehicle.
  // For home goals this also swaps the reservation away from an old destination slot.
  ensureGoalReservation(v) {
    const goal = v.goal;
    if (!goal) return false;
    if (goal.kind === 'stop') return !!this.buildings.get(goal.buildingId);
    if (goal.kind === 'dest') {
      const slot = this._slotOf({ buildingId: goal.buildingId, index: goal.slotIndex });
      return !!slot;
    }
    if (goal.kind === 'home') {
      const home = this.buildings.get(goal.buildingId);
      if (!home) return false;
      if (v.slotRef && v.slotRef.buildingId === goal.buildingId && v.slotRef.index === goal.slotIndex) return true;
      const slot = home.slots[goal.slotIndex];
      if (!slot) return false;
      if (slot.by && slot.by !== v.id) {
        const idx = this.findFreeHomeSlot(home, v);
        if (idx < 0) return false;
        goal.slotIndex = idx;
      }
      const target = home.slots[goal.slotIndex];
      this.releaseSlotRef(v);
      target.by = v.id;
      v.slotRef = { buildingId: home.id, index: goal.slotIndex };
      return true;
    }
    return false;
  }
  // ------------------------------------------------------------------ vehicles & parking
  _newVehicle(kind, opts) {
    const v = {
      id: this.genId('v'), kind, model: opts.model || null, color: opts.color ?? 0xf2f3f5,
      len: opts.len, wid: opts.wid, hgt: opts.hgt ?? null, homeId: opts.homeId ?? null, homeSlotIndex: opts.homeSlotIndex ?? 0,
      state: 'parked', parkedAt: null, parkedBuildingId: null, parkOut: null,
      edgeId: null, laneKey: null, laneCode: null, s: 0, speed: 0, cleared: false, nodeId: null,
      nextLaneCode: null, nextEdgeId: null, nextEdges: [], goal: null, destId: null, timer: 0,
      transition: null, centerNextKey: null, centerCurrentKey: null, slotRef: null, anchorNode: null,
      needReroute: false, x: 0, y: 0.14, z: 0, yaw: 0, pitch: 0,
      // bus only
      stopIndex: -1, passengers: 0,
    };
    this.vehicles.set(v.id, v);
    return v;
  }

  spawnCarsForHome(home, initial = false) {
    const cfg = BUILDINGS[home.type];
    if (!cfg || !cfg.cars) return;
    const models = [];
    for (const m of CAR_MODELS) for (let i = 0; i < m.weight; i++) models.push(m);
    // Neighbour towns keep a small local fleet so they add life without
    // flooding the map or outgrowing the player's own city.
    const count = Math.min(cfg.cars, home.slots.length, home.bot ? 2 : cfg.cars);
    for (let i = 0; i < count; i++) {
      const slot = home.slots[i];
      if (!slot) break;
      const m = models[Math.floor(this.rng() * models.length)];
      const palette = m.region === 'cis' ? CAR_COLORS_CIS : m.region === 'cn' ? CAR_COLORS_CN : CAR_COLORS;
      const v = this._newVehicle('car', {
        model: m.name,
        color: m.name === 'taxi' ? 0xf0c419 : palette[Math.floor(this.rng() * palette.length)],
        len: m.len, wid: m.wid, hgt: m.hgt, homeId: home.id, homeSlotIndex: i,
      });
      slot.by = v.id;
      v.slotRef = { buildingId: home.id, index: i };
      v.state = 'parked'; v.parkedAt = 'home'; v.parkedBuildingId = home.id;
      v.anchorNode = home.accessNodeId;
      v.x = slot.x; v.z = slot.z; v.y = 0.14; v.yaw = slot.yaw; v.parkOut = slot.out;
      v.timer = initial ? 2.5 + this.rng() * 11 : 1.5 + this.rng() * 4;
    }
  }

  despawnVehicle(v, silent = false) {
    if (!v) return;
    if (v.laneKey) {
      const arr = this.lanes.get(v.laneKey);
      if (arr) { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); }
    }
    if (this.nodeLocks.get(v.nodeId) === v.id) this.nodeLocks.delete(v.nodeId);
    if (v.transition?.lockedNodeId && this.nodeLocks.get(v.transition.lockedNodeId) === v.id) this.nodeLocks.delete(v.transition.lockedNodeId);
    this.releaseCenterNext(v);
    this._releaseCenterCurrent(v);
    if (v.slotRef && this._slotOf(v.slotRef)?.by === v.id) this._slotOf(v.slotRef).by = null;
    v.slotRef = null;
    this.vehicles.delete(v.id);
    if (!silent) this.buildingDirty = false;
  }

  releaseCenterNext(v) {
    if (!v.centerNextKey) return;
    const c = this.centerUse.get(v.centerNextKey);
    if (c) { c.count -= 1; if (c.count <= 0) this.centerUse.delete(v.centerNextKey); }
    v.centerNextKey = null;
  }

  _releaseCenterCurrent(v) {
    if (!v.centerCurrentKey) return;
    const c = this.centerUse.get(v.centerCurrentKey);
    if (c) { c.count -= 1; if (c.count <= 0) this.centerUse.delete(v.centerCurrentKey); }
    v.centerCurrentKey = null;
  }

  _entryGap(edge, code) {
    const arr = this.lanes.get(this.laneKey(edge.id, code));
    if (!arr || !arr.length) return 100000;
    return arr[arr.length - 1].s;
  }

  laneHasSpace(edge, code, newLen) {
    const arr = this.lanes.get(this.laneKey(edge.id, code));
    if (!arr || !arr.length) return true;
    const last = arr[arr.length - 1];
    if (last.edgeId !== edge.id) return true;
    const gap = last.s - 0 - (last.len + newLen) / 2;
    return gap >= ENTRY_SPACE - 1e-6;
  }

  chooseLane(edge, v) {
    if (!edge) return null;
    const options = [];
    for (const code of this.laneCandidates(edge)) {
      if (this.laneHasSpace(edge, code, v.len)) {
        const gap = this._entryGap(edge, code);
        options.push({ code, gap, centerKey: null });
      }
    }
    if (edge.type === 'road' && edge.lanes === 3) {
      const uk = this.undirectedKey(edge);
      const claim = this.centerUse.get(uk);
      const can = !claim || claim.dir === edge.id;
      if (can && this.laneHasSpace(edge, 'C', v.len)) {
        options.push({ code: 'C', gap: this._entryGap(edge, 'C') + 0.35, centerKey: uk });
      }
    }
    if (!options.length) return null;
    options.sort((a, b) => b.gap - a.gap);
    const pick = options[0];
    if (pick.code === 'C') {
      this.releaseCenterNext(v);
      let c = this.centerUse.get(pick.centerKey);
      if (!c) { c = { dir: edge.id, count: 0 }; this.centerUse.set(pick.centerKey, c); }
      c.count += 1;
      v.centerNextKey = pick.centerKey;
    }
    return pick.code;
  }

  _addToLane(v, edge, code) {
    const key = this.laneKey(edge.id, code);
    let arr = this.lanes.get(key);
    if (!arr) { arr = []; this.lanes.set(key, arr); }
    arr.push(v);
    v.laneKey = key;
  }

  // ------------------------------------------------------------------ trip planning
  chooseDestination(home) {
    const byType = { shop: 5.0, kiosk: 2.4, farm: 3.0, bath: 1.6, factory: 2.8 };
    let total = 0;
    for (const b of this.buildingOrder) {
      if (!DEST_IDS.includes(b.type) || !b.accessNodeId) continue;
      if (!b.slots.some(s => !s.by)) continue;
      total += byType[b.type] || 1;
    }
    if (total <= 0) return null;
    for (let attempt = 0; attempt < 8; attempt++) {
      let roll = this.rng() * total, chosen = null;
      for (const b of this.buildingOrder) {
        if (!DEST_IDS.includes(b.type) || !b.accessNodeId) continue;
        const free = b.slots.filter(s => !s.by);
        if (!free.length) continue;
        roll -= byType[b.type] || 1;
        if (roll <= 0) { chosen = b; break; }
      }
      if (!chosen) continue;
      if (this.findPath(home.accessNodeId, chosen.accessNodeId) === null) continue;
      const free = chosen.slots.filter(s => !s.by);
      const slot = free[Math.floor(this.rng() * free.length)];
      return { b: chosen, slotIndex: slot.index };
    }
    return null;
  }

  nearestBusStop(home) {
    if (!this.busSystemActive) return null;
    let best = null, bestD = Infinity;
    for (const s of this.busStops) {
      if (!s.accessNodeId || s.waiting >= 14) continue;
      const d = Math.hypot(s.cx - home.cx, s.cz - home.cz);
      if (d <= 34 && d < bestD) { best = s; bestD = d; }
    }
    return best;
  }

  goalWorldPos(goal) {
    if (!goal) return null;
    const b = this.buildings.get(goal.buildingId);
    if (!b) return null;
    if (goal.kind === 'stop') {
      if (!b.bay) return null;
      return { x: b.bay.x, y: 0.14, z: b.bay.z, yaw: b.bay.yaw };
    }
    const slot = b.slots[goal.slotIndex];
    if (!slot) return null;
    return { x: slot.x, y: 0.14, z: slot.z, yaw: slot.yaw, out: slot.out };
  }

  // Start driving from a parked position toward v.goal. Returns false if the
  // driveway node or the first lane is busy (the caller retries shortly).
  tryBeginDeparture(v, fromNodeId) {
    if (v.state !== 'parked') return false;
    const goal = v.goal;
    const fromNode = this.nodes.get(fromNodeId);
    if (!goal || !fromNode) return false;
    if (this.nodeLocks.has(fromNodeId)) return false;

    const planned = v._plannedEdges || null;
    v._plannedEdges = null;
    let route = planned || this.findPath(fromNodeId, goal.nodeId);
    if (route === null) return false;
    let firstEdge = null, laneCode = null, p2 = null;
    let enterS = 0;
    if (route.length) {
      firstEdge = this.edges.get(route[0]);
      if (!firstEdge || firstEdge.from !== fromNodeId) return false;
      // If the car is parked past the start of the first edge, merge at the
      // nearest point along that edge — or advance to the next edge if the
      // parking bay sits beyond the edge end (avoids looping curves).
      let ux = firstEdge.dx / firstEdge.length, uz = firstEdge.dz / firstEdge.length;
      let proj = (v.x - fromNode.x) * ux + (v.z - fromNode.z) * uz;
      let ri = 0;
      while (proj > firstEdge.length + 0.25 && ri + 1 < route.length) {
        const ne = this.edges.get(route[ri + 1]);
        if (!ne || ne.from !== firstEdge.to || ne.type !== 'road') break;
        proj -= firstEdge.length;
        ri++;
        firstEdge = ne;
        ux = firstEdge.dx / firstEdge.length; uz = firstEdge.dz / firstEdge.length;
      }
      if (ri > 0) route = route.slice(ri);
      const p0node = this.nodes.get(firstEdge.from);
      proj = (v.x - p0node.x) * ux + (v.z - p0node.z) * uz;
      enterS = Math.max(0, Math.min(firstEdge.length * 0.8, proj));
      if (enterS < 0.5) enterS = 0;
      laneCode = this.chooseLane(firstEdge, v);
      if (laneCode === null) return false;
      const p = this.edgeSample(firstEdge, enterS, laneCode);
      p2 = { x: p.x, y: p.y, z: p.z };
    } else {
      if (goal.nodeId !== fromNodeId) return false;
      const sp = this.goalWorldPos(goal);
      if (!sp) return false;
      p2 = { x: sp.x, y: sp.y, z: sp.z };
    }

    // Reserve the home slot right before committing if we are returning home.
    if (goal.kind === 'home') {
      if (!this.ensureGoalReservation(v)) { this.releaseCenterNext(v); return false; }
    }
    // Switch slot reservation from home to destination (destination slot is already reserved by 'by').
    if (goal.kind === 'dest' && v.slotRef && !(v.slotRef.buildingId === goal.buildingId && v.slotRef.index === goal.slotIndex)) {
      this.releaseSlotRef(v);
      v.slotRef = { buildingId: goal.buildingId, index: goal.slotIndex };
    }

    // Lock the driveway node while we pull out.
    this.nodeLocks.set(fromNodeId, v.id);
    const p0 = { x: v.x, y: v.y ?? 0.14, z: v.z };
    const fromSlot = (v.parkedAt === 'home' || v.parkedAt === 'dest') && v.parkOut;
    const reverseStart = !!(v.kind === 'car' && fromSlot);
    const firstDir = firstEdge ? this.edgeTravelDir(firstEdge, enterS, laneCode) : null;
    const dx = p2.x - p0.x, dz = p2.z - p0.z;
    const dist = Math.hypot(dx, dz);
    let tr;
    if (firstDir && dist > 0.4) {
      // Cubic departure: starts along the driveway/facing direction and ends
      // tangent to the first road edge — no yaw snap when merging into traffic.
      let sx = dx / dist, sz = dz / dist;
      if (fromSlot) { sx = v.parkOut.x; sz = v.parkOut.z; }
      else if (v.yaw != null) { sx = Math.cos(v.yaw); sz = Math.sin(v.yaw); }
      if (sx * dx + sz * dz < -0.05) { sx = dx / dist; sz = dz / dist; }
      const sl = Math.hypot(sx, sz) || 1;
      sx /= sl; sz /= sl;
      const span = dist;
      const k0 = Math.max(0.6, Math.min(reverseStart ? 2.9 : 2.2, span * 0.48));
      const along = dx * firstDir.x + dz * firstDir.z;
      const k1 = Math.max(0.12, Math.min(2.6, Math.max(0, along) * 0.55));
      const p1 = { x: p0.x + sx * k0, y: p0.y, z: p0.z + sz * k0 };
      const p2c = { x: p2.x - firstDir.x * k1, y: p2.y, z: p2.z - firstDir.z * k1 };
      const p3 = { x: p2.x, y: p2.y, z: p2.z };
      const curveLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) + Math.hypot(p2c.x - p1.x, p2c.z - p1.z) + Math.hypot(p3.x - p2c.x, p3.z - p2c.z);
      const dur = Math.max(reverseStart ? 1.25 : 0.6, Math.min(2.6, curveLen / (v.kind === 'bus' ? 4.6 : 5.6) + (reverseStart ? 0.6 : 0.22)));
      tr = {
        p0, p1, p2: p2c, p3, t: 0, dur, speed: Math.min(9.5, curveLen / Math.max(0.2, dur)),
        nextEdgeId: firstEdge.id, nextLaneCode: laneCode, enterS, reverseStart,
        fromNodeId, toNodeId: goal.nodeId, isDeparture: true, lockedNodeId: fromNodeId, forcedCurb: false,
      };
    } else {
      // Fallback (no first edge / parking right at the node): straight-ish curve.
      const p1 = { x: p0.x + dx * 0.35, y: 0.2, z: p0.z + dz * 0.35 };
      const p2q = { x: p2.x, y: p2.y, z: p2.z };
      const dd = Math.hypot(p1.x - p0.x, p1.z - p0.z) + Math.hypot(p2q.x - p1.x, p2q.z - p1.z);
      const dur = Math.max(reverseStart ? 1.1 : 0.55, Math.min(2.4, dist / (v.kind === 'bus' ? 4.6 : 5.4) + (reverseStart ? 0.55 : 0.22)) + (route.length === 0 ? 0.25 : 0));
      tr = {
        p0, p1, p2: p2q, t: 0, dur, speed: Math.min(9.5, dd / Math.max(0.2, dur)),
        nextEdgeId: firstEdge ? firstEdge.id : null, nextLaneCode: laneCode, reverseStart,
        fromNodeId, toNodeId: goal.nodeId, isDeparture: true, lockedNodeId: fromNodeId, forcedCurb: false,
      };
    }

    v.state = 'transition';
    v.transition = tr;
    v.edgeId = null; v.laneKey = null; v.laneCode = null; v.s = 0; v.speed = 0; v.cleared = false;
    v.nodeId = fromNodeId; v.nextEdgeId = null; v.nextLaneCode = null;
    v.nextEdges = firstEdge ? route.slice(1) : [];
    v.destId = goal.kind === 'dest' ? goal.buildingId : null;
    v.parkedAt = null; v.parkedBuildingId = null; v.parkOut = null; v.timer = 0;
    v.anchorNode = fromNodeId; v.needReroute = false;
    v.slotCode = laneCode;
    v.cruise = false;
    return true;
  }

  // A round trip without destination parking: the driver simply crosses the city
  // (to a shop/farm/factory and back). This keeps traffic pressure proportional to
  // the number of households even when all shop parking spaces are occupied.
  tryPlanCruise(v, home) {
    const weights = { shop: 5.0, farm: 3.0, factory: 2.4 };
    const options = this.buildingOrder.filter(b => DEST_IDS.includes(b.type) && b.accessNodeId && b.id !== home.id);
    if (!options.length) return false;
    for (let attempt = 0; attempt < 5; attempt++) {
      let total = 0;
      for (const b of options) total += weights[b.type] || 1;
      let roll = this.rng() * total, target = null;
      for (const b of options) { roll -= weights[b.type] || 1; if (roll <= 0) { target = b; break; } }
      if (!target) continue;
      const there = this.findPath(home.accessNodeId, target.accessNodeId);
      const back = this.findPath(target.accessNodeId, home.accessNodeId);
      if (!there || !back || there.length + back.length < 2) continue;
      const idx = this.findFreeHomeSlot(home, v);
      if (idx < 0) return false;
      v.goal = { buildingId: home.id, slotIndex: idx, nodeId: home.accessNodeId, kind: 'home' };
      v.destId = target.id;
      v._plannedEdges = [...there, ...back];
      const ok = this.tryBeginDeparture(v, home.accessNodeId);
      if (!ok) { v.goal = null; v.destId = null; return false; }
      v.destId = target.id;
      v.cruise = true;
      return true;
    }
    return false;
  }

  tryStartHomeTrip(v) {
    const home = this.buildings.get(v.homeId);
    if (!home || !home.accessNodeId) { v.timer = 1.5; return; }
    // Public transport: nearby residents leave the car at home and wait for the bus.
    if (this.busSystemActive && this.rng() < 0.42) {
      const stop = this.nearestBusStop(home);
      if (stop) {
        stop.waiting += 1;
        this.stats.busTripsAvoided += 1;
        v.timer = 8 + this.rng() * 9;
        return;
      }
    }
    // Every private car now has a real purpose: work, shopping or a service.
    // If all destination parking lots are full, the resident waits at home
    // instead of cruising around the block without a destination.
    const dest = this.chooseDestination(home);
    if (!dest) {
      v.timer = 2.2 + this.rng() * 2.4;
      return;
    }
    const slot = dest.b.slots[dest.slotIndex];
    if (!slot || slot.by) { v.timer = 0.5; return; }
    slot.by = v.id;
    v.goal = { buildingId: dest.b.id, slotIndex: dest.slotIndex, nodeId: dest.b.accessNodeId, kind: 'dest' };
    v.destId = dest.b.id;
    const ok = this.tryBeginDeparture(v, home.accessNodeId);
    if (!ok) {
      if (slot.by === v.id) slot.by = null;
      v.goal = null; v.destId = null; v.timer = 0.45;
      return;
    }
    this.stats.trips += 1;
  }

  tryReturnHome(v) {
    const home = this.buildings.get(v.homeId);
    if (!home || !home.accessNodeId) { v.timer = 1.5; return; }
    const idx = this.findFreeHomeSlot(home, v);
    if (idx < 0) { v.timer = 1.2; return; }
    const anchor = v.anchorNode || (v.parkedBuildingId && this.buildings.get(v.parkedBuildingId)?.accessNodeId);
    if (!anchor) { v.timer = 1.2; return; }
    v.goal = { buildingId: home.id, slotIndex: idx, nodeId: home.accessNodeId, kind: 'home' };
    v.destId = null;
    const ok = this.tryBeginDeparture(v, anchor);
    if (!ok) { v.goal = null; v.timer = 0.45; return; }
    this.stats.trips += 1;
  }

  tryReturnFromCurb(v) {
    const home = this.buildings.get(v.homeId);
    if (!home || !home.accessNodeId || !v.anchorNode) { v.timer = 1; return; }
    const idx = this.findFreeHomeSlot(home, v);
    if (idx < 0) { v.timer = 1.2; return; }
    v.goal = { buildingId: home.id, slotIndex: idx, nodeId: home.accessNodeId, kind: 'home' };
    v.destId = null;
    const ok = this.tryBeginDeparture(v, v.anchorNode);
    if (!ok) { v.timer = 0.45; return; }
    this.stats.trips += 1;
  }

  // Send a car whose destination disappeared back home without teleporting it.
  redirectVehicleHome(v, oldNodeId) {
    if (!v || v.kind === 'bus') return;
    const home = this.buildings.get(v.homeId);
    if (!home || !home.accessNodeId) { this.despawnVehicle(v, true); return; }
    if (v.parkedAt === 'home' && v.parkedBuildingId === home.id) return;

    if (v.state === 'parked') {
      this.releaseSlotRef(v);
      v.goal = { buildingId: home.id, slotIndex: v.homeSlotIndex, nodeId: home.accessNodeId, kind: 'home' };
      v.destId = null; v.parkedAt = 'curb'; v.parkedBuildingId = null; v.parkOut = null;
      v.anchorNode = oldNodeId; v.timer = 0; v.nextEdges = []; v.needReroute = false;
      return;
    }
    if (v.state === 'drive') {
      // Cancel any held intersection reservation and re-route from the next node.
      if (v.cleared && v.nodeId && this.nodeLocks.get(v.nodeId) === v.id) this.nodeLocks.delete(v.nodeId);
      v.cleared = false; v.nodeId = null; v.nextEdgeId = null; v.nextLaneCode = null;
      this.releaseCenterNext(v);
      this.releaseSlotRef(v);
      v.goal = { buildingId: home.id, slotIndex: v.homeSlotIndex, nodeId: home.accessNodeId, kind: 'home' };
      v.destId = null; v.nextEdges = []; v.needReroute = true;
      return;
    }
    if (v.state === 'transition') {
      this.releaseSlotRef(v);
      v.goal = { buildingId: home.id, slotIndex: v.homeSlotIndex, nodeId: home.accessNodeId, kind: 'home' };
      v.destId = null; v.nextEdges = []; v.needReroute = true;
      if (!v.transition.nextEdgeId) v.transition.forcedCurb = true;
    }
  }

  _fallbackGoal(v) {
    if (!v.goal) return false;
    if (v.goal.kind !== 'home' && v.homeId) {
      const home = this.buildings.get(v.homeId);
      if (home && home.accessNodeId && home.id !== v.goal.buildingId) {
        this.releaseSlotRef(v);
        v.goal = { buildingId: home.id, slotIndex: v.homeSlotIndex, nodeId: home.accessNodeId, kind: 'home' };
        v.destId = null;
        return true;
      }
    }
    return false;
  }

  // Recompute the remaining path from a node to the current goal. Returns false if unreachable.
  recalcNext(v, fromNodeId) {
    if (!v.goal) return false;
    let path = this.findPath(fromNodeId, v.goal.nodeId);
    if (path === null && v._fallbackGoal(v)) {
      path = this.findPath(fromNodeId, v.goal.nodeId);
    }
    if (path === null) return false;
    v.nextEdges = path;
    return true;
  }

  // Called when a car approaches the end of its lane and needs a junction reservation.
  tryAcquire(v, edge) {
    if (v.cleared) return;
    const node = this.nodes.get(edge.to);
    if (!node) return;
    if (this.nodeLocks.has(node.id)) return;
    if (!this.isGreen(node, edge, this.time)) return;
    if (node.sign === 'main' && node.mainAxis && edge.type !== 'ring' && edge.axis !== node.mainAxis && this.hasMainApproach(node, node.mainAxis)) return;
    if (node.kind === 'port' && edge.type !== 'ring' && this._ringCarNear(node)) return;

    // Validate / repair the remaining path.
    if (v.nextEdges.length) {
      const ne = this.edges.get(v.nextEdges[0]);
      if (!ne || ne.from !== edge.to) { if (!this.recalcNext(v, edge.to)) return; }
    }
    if (!v.nextEdges.length && edge.to !== v.goal?.nodeId) {
      if (!this.recalcNext(v, edge.to)) return;
    }
    if (v.nextEdges.length) {
      let ne = this.edges.get(v.nextEdges[0]);
      if (!ne || ne.from !== edge.to) {
        if (!this.recalcNext(v, edge.to)) return;
        ne = this.edges.get(v.nextEdges[0]);
      }
      if (ne) {
        const lane = this.chooseLane(ne, v);
        if (lane === null) return;
        this.nodeLocks.set(node.id, v.id);
        v.nodeId = node.id; v.cleared = true; v.nextEdgeId = ne.id; v.nextLaneCode = lane;
        return;
      }
    }
    // No more edges: turn into the goal slot/bay. Ensure its reservation exists.
    if (!this.ensureGoalReservation(v)) {
      if (!this._fallbackGoal(v) || !v.nextEdges.length) return;
      if (!this.ensureGoalReservation(v)) return;
    }
    this.nodeLocks.set(node.id, v.id);
    v.nodeId = node.id; v.cleared = true; v.nextEdgeId = null; v.nextLaneCode = null;
  }
  // ------------------------------------------------------------------ simulation step
  update(dt) {
    if (this.status !== 'active') return;
    let rem = Math.max(0, Math.min(dt, 0.6));
    while (rem > 1e-6 && this.status === 'active') {
      const h = Math.min(1 / 30, rem);
      this._step(h);
      rem -= h;
    }
  }

  _step(dt) {
    this.time += dt;
    this._tickEconomy(dt);
    this._tickBots(dt);
    this._stepTrain(dt);
    this._stepPedestrians(dt);
    if (this._honkGap > 0) this._honkGap -= dt;

    // 1. Parked vehicles: timers, trip planning, driveway departures.
    for (const v of this.vehicles.values()) {
      if (v.honkCd > 0) v.honkCd -= dt;
      if (v.honkT > 0) v.honkT -= dt;
      if (v.state === 'parked') { v.stoppedT = 0; this._parkedTick(v, dt); }
    }
    // 2. Vehicles crossing a junction or driveway curve.
    for (const v of this.vehicles.values()) {
      if (v.state === 'transition') this._advanceTransition(v, dt);
    }
    // 3. Lane traffic (car-following + junction reservations).
    for (const snapshot of Array.from(this.lanes.values())) {
      if (!snapshot.length) continue;
      const arr = snapshot.slice();
      const front = arr[0];
      if (front && front.state === 'drive' && !front.cleared) {
        const edge = this.edges.get(front.edgeId);
        if (edge) {
          const stopS = this.stopPosFor(edge, front);
          if (front.s >= stopS - STOP_LOOKAHEAD) this.tryAcquire(front, edge);
        }
      }
      for (let i = 0; i < arr.length; i++) {
        const v = arr[i];
        if (v.state !== 'drive') continue;
        const edge = this.edges.get(v.edgeId);
        if (!edge) { this._recoverMissingEdge(v); continue; }
        const stopS = this.stopPosFor(edge, v);
        const leader = i > 0 ? arr[i - 1] : null;
        let gap = Infinity, vLead = 0;
        if (leader) {
          gap = leader.s - v.s - (leader.len + v.len) / 2;
          vLead = leader.speed || 0;
        }
        if (!v.cleared) {
          const stopGap = stopS - v.s;
          if (stopGap < gap) { gap = stopGap; vLead = 0; }
        }
        const vMax = this._desiredSpeed(edge, v);
        // Ease off the throttle before a bend instead of stopping at the line.
        let v0 = vMax;
        const stopGap = stopS - v.s;
        if (stopGap < 26) {
          const cap = this._turnTargetSpeed(edge, v);
          if (cap < v0) {
            const k = Math.max(0, Math.min(1, stopGap / 26));
            v0 = cap + (v0 - cap) * k;
          }
        }
        let acc = this._idm(v.speed, v0, Math.max(0, gap), vLead);
        let nv = Math.max(0, v.speed + acc * dt);
        if (gap <= 0.08 && nv * dt > Math.max(0, gap)) nv = 0;
        if (!v.cleared && gap > 1.2 && v.speed < 0.25) nv = Math.max(nv, 1.2); // breakaway from a stop line
        v.speed = Math.max(0, Math.min(vMax, nv));
        v.s = Math.min(stopS, v.s + v.speed * dt);
        if (!v.cleared && v.s >= stopS - 1e-4) { v.s = stopS; v.speed = 0; }
        const p = this.edgeSample(edge, v.s, v.laneCode);
        v.x = p.x; v.y = p.y; v.z = p.z;
        v.yaw = this._turnToward(v.yaw, p.yaw, dt * 7.5);
        // Ease nose pitch when entering/leaving bridge ramps.
        const targetPitch = p.pitch || 0;
        v.pitch = (v.pitch || 0) + (targetPitch - (v.pitch || 0)) * Math.min(1, dt * 7);
        // Impatient honking when a car sits stuck for a long time, faster during a jam.
        if (v.speed < 0.42) v.stoppedT = (v.stoppedT || 0) + dt;
        else v.stoppedT = Math.max(0, (v.stoppedT || 0) - dt * 1.8);
        const honkLimit = this.jamActive ? TRAIN.honkAfterJam : TRAIN.honkAfter;
        if (v.stoppedT >= honkLimit && (v.honkCd || 0) <= 0) {
          v.stoppedT = honkLimit * 0.3;
          v.honkCd = 2.8 + this.rng() * 3.4;
          v.honkT = 0.6;
          if ((this._honkGap || 0) <= 0) {
            this._honkGap = 0.24;
            this.stats.honks = (this.stats.honks || 0) + 1;
            this.emit('honk', { x: v.x, y: v.y, z: v.z, kind: v.kind });
          }
        }
        if (v.cleared && v.s >= stopS - 1e-4) {
          const arrNow = this.lanes.get(v.laneKey);
          if (arrNow && arrNow[0] === v) this._startJunctionTransition(v, edge, stopS);
        }
      }
    }
    this._updateMetrics(dt);
  }

  _idm(v, v0, gap, vLead) {
    if (gap <= 0.03) return -9;
    const a = 3.7, b = 5.2, T = 0.85, s0 = 1.35;
    const dv = v - vLead;
    const sStar = s0 + Math.max(0, v * T + (v * dv) / (2 * Math.sqrt(a * b)));
    const acc = a * (1 - Math.pow(v / v0, 4) - Math.pow(sStar / gap, 2));
    return Math.max(-9, Math.min(a, acc));
  }

  _desiredSpeed(edge, v) {
    let base;
    if (edge.type === 'ring') base = 7.4;
    else {
      const f = this.nodes.get(edge.from), t = this.nodes.get(edge.to);
      // A sign caps traffic moving towards its face near the sign tile. The
      // same travel direction stays covered on the outgoing segment, while
      // oncoming traffic on the other side is not affected.
      let cap = 99;
      for (const n of [f, t]) {
        if (!this._signAffectsEdge(n, edge)) continue;
        if (n.sign === 'speedend') continue;
        if (n.sign) cap = Math.min(cap, speedLimitFor(n.sign));
      }
      base = Math.min(10.6, cap);
    }
    if (v.kind === 'bus') base *= 0.88;
    return base;
  }

  // Cars brake for bends, not for every intersection. A straight-through
  // movement keeps full speed; a sharp turn is approached much slower.
  _turnTargetSpeed(edge, v) {
    if (!v.nextEdges || !v.nextEdges.length) {
      return edge.to === v.goal?.nodeId ? 3.6 : Infinity;
    }
    const ne = this.edges.get(v.nextEdges[0]);
    if (!ne) return 3.6;
    const d0 = this.edgeTravelDir(edge, Math.max(0, edge.length - 1.5), v.laneCode || '0');
    const d1 = this.edgeTravelDir(ne, 0.4, this.laneCandidates(ne)[0]);
    const cos = d0.x * d1.x + d0.z * d1.z;
    if (cos > 0.995) return Infinity;
    const sharp = Math.max(0, Math.min(1, (1 - cos) / 2));
    return 7.8 - 5.0 * sharp;
  }

  _parkedTick(v, dt) {
    v.timer -= dt;
    if (v.timer > 0) return;
    if (v.kind === 'bus') {
      if (v.parkedAt === 'stop') this._tryBusDepart(v);
      else v.timer = 1;
      return;
    }
    if (v.parkedAt === 'home') this.tryStartHomeTrip(v);
    else if (v.parkedAt === 'dest') this.tryReturnHome(v);
    else if (v.parkedAt === 'curb') this.tryReturnFromCurb(v);
    else v.timer = 1;
  }

  _startJunctionTransition(v, edge, stopS) {
    const arr = this.lanes.get(v.laneKey);
    if (arr) {
      const i = arr.indexOf(v);
      if (i === 0) arr.shift(); else if (i > 0) arr.splice(i, 1);
    }
    this._releaseCenterCurrent(v);
    const p0 = this.edgeSample(edge, stopS, v.laneCode);
    const node = this.nodes.get(edge.to);
    const nextEdgeId = v.nextEdgeId;
    const nextLaneCode = v.nextLaneCode;
    const dir0 = this.edgeTravelDir(edge, stopS, v.laneCode);
    let p3, back, enterS = 0, forcedCurb = false, turnCos = 0.15;
    if (nextEdgeId) {
      const ne = this.edges.get(nextEdgeId);
      if (!ne) { this._recoverMissingEdge(v, edge.to, p0); return; }
      let dir1 = this.edgeTravelDir(ne, 0, nextLaneCode);
      p3 = this.edgeSample(ne, 0, nextLaneCode);
      // Right turns start the outgoing lane slightly behind the stop line
      // because of lane offset; move the merge point forward so the curve
      // never doubles back on itself.
      const d1 = (p3.x - p0.x) * dir1.x + (p3.z - p0.z) * dir1.z;
      if (d1 < 0.75) {
        enterS = Math.min(ne.length * 0.45, 0.75 - d1);
        p3 = this.edgeSample(ne, enterS, nextLaneCode);
        dir1 = this.edgeTravelDir(ne, enterS, nextLaneCode);
      }
      turnCos = dir0.x * dir1.x + dir0.z * dir1.z;
      back = { x: -dir1.x, z: -dir1.z };
    } else {
      const sp = this.goalWorldPos(v.goal);
      if (!sp) {
        // Goal vanished at the last moment: stop at the curb and retry from the node.
        p3 = { x: node.x, y: 0.14, z: node.z };
        back = { x: -dir0.x, z: -dir0.z };
        forcedCurb = true;
      } else {
        p3 = { x: sp.x, y: sp.y, z: sp.z };
        // Arrive pointing along the parking/bay heading so the final tangent
        // matches the parked yaw exactly (no snap on arrival).
        const ay = sp.yaw || 0;
        back = { x: -Math.cos(ay), z: -Math.sin(ay) };
      }
    }
    // Cubic Bezier with controls along the travel tangents. Handle lengths are
    // capped by the projections of the chord onto each tangent, so the curve
    // stays monotone (smooth arc, no loops or sudden heading flips).
    const dx = p3.x - p0.x, dz = p3.z - p0.z;
    const span = Math.hypot(dx, dz);
    const d0 = dx * dir0.x + dz * dir0.z;
    const d1 = -(dx * back.x + dz * back.z);
    const k = Math.min(2.9, Math.max(0.45, span * 0.43));
    // On junctions, keep handles within the chord projections so the curve
    // never loops. For driveway arrivals a small lateral overshoot is normal
    // (the lane sits beside the parking bay), so the start handle is free.
    const k0 = Math.max(0.12, nextEdgeId ? Math.min(k, Math.max(0, d0) * 0.88) : k);
    const k1 = Math.max(0.12, Math.min(k, Math.max(0, d1) * 0.88));
    const p1 = { x: p0.x + dir0.x * k0, y: p0.y, z: p0.z + dir0.z * k0 };
    const p2 = { x: p3.x + back.x * k1, y: p3.y, z: p3.z + back.z * k1 };
    const curveLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) + Math.hypot(p2.x - p1.x, p2.z - p1.z) + Math.hypot(p3.x - p2.x, p3.z - p2.z);
    // Slow down for bends, keep momentum when the movement is straight.
    const turnFactor = nextEdgeId ? (0.45 + 0.55 * Math.max(0, turnCos)) : 0.4;
    const speed = Math.max(2.4, Math.min(9.6, (v.speed || 0) * turnFactor));
    const dur = Math.max(0.3, Math.min(1.35, curveLen / speed));
    v.transition = {
      p0, p1, p2, p3, t: 0, dur, speed: Math.max(2.0, curveLen / dur), nextEdgeId, nextLaneCode, enterS, reverseStart: false,
      fromNodeId: edge.from, toNodeId: edge.to, lockedNodeId: edge.to, isDeparture: false, forcedCurb,
    };
    v.state = 'transition'; v.edgeId = null; v.laneKey = null; v.laneCode = null;
    v.s = 0; v.speed = Math.max(v.speed || 0, 2.2); v.cleared = false; v.nodeId = null;
    v.nextEdgeId = null; v.nextLaneCode = null; v.anchorNode = edge.to; v.needReroute = false;
    v.stoppedT = 0;
  }

  _advanceTransition(v, dt) {
    const tr = v.transition;
    if (!tr) { v.state = 'parked'; v.timer = 0.5; return; }
    tr.t += dt / tr.dur;
    if (tr.t < 1) {
      const t = tr.t, u = 1 - t;
      const p0 = tr.p0, p1 = tr.p1, p2 = tr.p2, p3 = tr.p3 || tr.p2;
      if (tr.p3) {
        // Cubic Bezier: seamlessly joins the incoming and outgoing road tangents.
        const u2 = u * u, t2 = t * t;
        v.x = u2 * u * p0.x + 3 * u2 * t * p1.x + 3 * u * t2 * p2.x + t2 * t * p3.x;
        v.y = Math.max(0.14, u2 * u * p0.y + 3 * u2 * t * p1.y + 3 * u * t2 * p2.y + t2 * t * p3.y);
        v.z = u2 * u * p0.z + 3 * u2 * t * p1.z + 3 * u * t2 * p2.z + t2 * t * p3.z;
        const tx = 3 * u2 * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t2 * (p3.x - p2.x);
        const ty = 3 * u2 * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t2 * (p3.y - p2.y);
        const tz = 3 * u2 * (p1.z - p0.z) + 6 * u * t * (p2.z - p1.z) + 3 * t2 * (p3.z - p2.z);
        const flat = Math.hypot(tx, tz);
        if (flat > 1e-5) {
          const by = Math.atan2(tz, tx);
          let targetYaw = by;
          if (tr.reverseStart) {
            const k = Math.max(0, Math.min(1, (t - 0.14) / 0.68));
            const sm = k * k * (3 - 2 * k);
            targetYaw = by + Math.PI * (1 - sm);
          }
          v.yaw = this._turnToward(v.yaw, targetYaw, dt * 6.5);
          // Follow bridge ramps smoothly instead of snapping the nose flat.
          const tp = Math.max(-0.5, Math.min(0.5, Math.atan2(ty, flat)));
          v.pitch = (v.pitch || 0) + (tp - (v.pitch || 0)) * Math.min(1, dt * 9);
        }
      } else {
        // Legacy quadratic (driveway departure).
        v.x = u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x;
        v.y = Math.max(0.14, u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y);
        v.z = u * u * p0.z + 2 * u * t * p1.z + t * t * p2.z;
        const tx = 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
        const tz = 2 * u * (p1.z - p0.z) + 2 * t * (p2.z - p1.z);
        if (tx * tx + tz * tz > 1e-6) {
          const by = Math.atan2(tz, tx);
          let targetYaw = by;
          if (tr.reverseStart) {
            const k = Math.max(0, Math.min(1, (t - 0.14) / 0.68));
            const sm = k * k * (3 - 2 * k);
            targetYaw = by + Math.PI * (1 - sm);
          }
          v.yaw = this._turnToward(v.yaw, targetYaw, dt * 6.5);
        }
        v.pitch = 0;
      }
      v.speed = tr.speed || 4;
      return;
    }
    this.completeTransition(v);
  }

  completeTransition(v) {
    const tr = v.transition;
    if (!tr) return;
    v.transition = null;
    if (tr.lockedNodeId && this.nodeLocks.get(tr.lockedNodeId) === v.id) this.nodeLocks.delete(tr.lockedNodeId);
    v.nodeId = null; v.cleared = false; v.nextEdgeId = null; v.nextLaneCode = null; v.s = 0; v.speed = 0;

    if (tr.nextEdgeId && this.edges.has(tr.nextEdgeId)) {
      const ne = this.edges.get(tr.nextEdgeId);
      if (v.nextEdges[0] === tr.nextEdgeId) v.nextEdges.shift();
      if (v.needReroute) { v.nextEdges = []; v.needReroute = false; }
      v.centerCurrentKey = v.centerNextKey; v.centerNextKey = null;
      this.enterEdge(v, ne, tr.nextLaneCode, Math.max(2.4, (tr.speed || 4) * 0.92), tr.enterS || 0);
      return;
    }
    this.releaseCenterNext(v);
    this._releaseCenterCurrent(v);
    this.arriveAtGoal(v, tr.toNodeId, tr);
  }

  enterEdge(v, edge, laneCode, initialSpeed = 0, startS = 0) {
    v.state = 'drive'; v.edgeId = edge.id; v.laneCode = laneCode; v.s = startS; v.speed = initialSpeed;
    v.cleared = false; v.nodeId = null; v.nextEdgeId = null; v.nextLaneCode = null;
    v.needReroute = false; v.anchorNode = edge.to; v.edgeId = edge.id;
    this._addToLane(v, edge, laneCode);
    const p = this.edgeSample(edge, startS, laneCode);
    v.x = p.x; v.y = p.y; v.z = p.z;
    if (v.yaw == null) v.yaw = p.yaw;
    if (v.pitch == null) v.pitch = 0;
  }

  arriveAtGoal(v, toNodeId, tr = null) {
    const forcedCurb = !!tr?.forcedCurb;
    const goal = v.goal;
    const b = goal ? this.buildings.get(goal.buildingId) : null;
    if (forcedCurb || !goal || !b) {
      // Stop at the curb and re-plan (used when a destination disappeared mid-trip).
      v.edgeId = null; v.laneKey = null; v.laneCode = null; v.cleared = false; v.nodeId = null; v.s = 0; v.speed = 0;
      v.nextEdges = []; v.nextEdgeId = null; v.nextLaneCode = null; v.needReroute = false;
      v.state = 'parked'; v.parkedAt = 'curb'; v.parkedBuildingId = null; v.parkOut = null;
      v.anchorNode = toNodeId; v.timer = 0; v.y = 0.14; v.pitch = 0;
      if (!goal || goal.kind !== 'home') {
        const home = this.buildings.get(v.homeId);
        v.goal = home && home.accessNodeId ? { buildingId: home.id, slotIndex: v.homeSlotIndex, nodeId: home.accessNodeId, kind: 'home' } : null;
        v.destId = null; this.releaseSlotRef(v);
      }
      return;
    }
    const sp = this.goalWorldPos(goal);
    if (!sp) {
      v.state = 'parked'; v.parkedAt = 'curb'; v.timer = 0; v.anchorNode = toNodeId; v.y = 0.14; v.pitch = 0;
      return;
    }
    v.edgeId = null; v.laneKey = null; v.laneCode = null; v.cleared = false; v.nodeId = null; v.s = 0; v.speed = 0;
    v.nextEdges = []; v.nextEdgeId = null; v.nextLaneCode = null; v.needReroute = false; v.anchorNode = toNodeId;
    v.x = sp.x; v.y = sp.y; v.z = sp.z; v.yaw = sp.yaw; v.pitch = 0;
    if (v.kind === 'bus') { this._busArrive(v, b, toNodeId); return; }
    v.state = 'parked';
    v.timer = 0;
    if (goal.kind === 'home') {
      v.parkedAt = 'home'; v.parkedBuildingId = b.id; v.parkOut = sp.out || null;
      const dwell = BUILDINGS[b.type].dwell || [8000, 12000];
      v.timer = dwell[0] / 1000 + this.rng() * ((dwell[1] - dwell[0]) / 1000);
      v.goal = null; v.destId = null; v.cruise = false;
    } else {
      v.parkedAt = 'dest'; v.parkedBuildingId = b.id; v.parkOut = sp.out || null;
      const cfg = BUILDINGS[b.type];
      const dwell = cfg.dwell || [10000, 15000];
      v.timer = dwell[0] / 1000 + this.rng() * ((dwell[1] - dwell[0]) / 1000);
    }
  }

  _recoverMissingEdge(v, nodeId = null, samplePos = null) {
    // Safety net for unexpected topology changes: pull over at the next/current node and re-plan.
    if (v.laneKey) {
      const arr = this.lanes.get(v.laneKey);
      if (arr) { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); }
    }
    if (v.nodeId && this.nodeLocks.get(v.nodeId) === v.id) this.nodeLocks.delete(v.nodeId);
    this.releaseCenterNext(v);
    this._releaseCenterCurrent(v);
    const anchor = nodeId || v.anchorNode || this.buildings.get(v.homeId)?.accessNodeId;
    v.edgeId = null; v.laneKey = null; v.laneCode = null; v.nextEdges = []; v.nextEdgeId = null; v.nextLaneCode = null;
    v.cleared = false; v.nodeId = null; v.speed = 0; v.s = 0; v.needReroute = false;
    if (samplePos) { v.x = samplePos.x; v.y = samplePos.y; v.z = samplePos.z; }
    v.state = 'parked'; v.parkedAt = 'curb'; v.parkedBuildingId = null; v.parkOut = null;
    v.anchorNode = anchor; v.timer = 0;
    const home = this.buildings.get(v.homeId);
    this.releaseSlotRef(v);
    v.goal = home && home.accessNodeId && anchor ? { buildingId: home.id, slotIndex: v.homeSlotIndex, nodeId: home.accessNodeId, kind: 'home' } : null;
    v.destId = null;
  }

  // ------------------------------------------------------------------ metrics, traffic collapse
  _updateMetrics(dt) {
    let total = 0, moving = 0, sumSpeed = 0;
    for (const v of this.vehicles.values()) {
      if (v.state === 'drive') {
        total += 1; sumSpeed += v.speed;
        if (v.speed > 0.75) moving += 1;
      } else if (v.state === 'transition') {
        total += 1; moving += 1; sumSpeed += v.transition?.speed || 5.5;
      }
    }
    this.activeDrivers = total;
    this.flow = total > 0 ? moving / total : 1;
    this.avgSpeed = total > 0 ? sumSpeed / total : 0;
    if (this.mode === 'hard' && this.status === 'active') {
      const stopped = total >= JAM_MIN_CARS && this.flow < JAM_FLOW_THRESHOLD;
      if (stopped) {
        this._clearT = 0;
        this.jamSec += dt;
        if (!this.jamActive && this.jamSec >= 1.2) {
          this.jamActive = true;
          this.stats.jamCount = (this.stats.jamCount || 0) + 1;
          this.emit('jamStart', { seconds: JAM_LIMIT });
        }
        if (this.jamActive && this.jamSec >= JAM_LIMIT) {
          this._triggerGameOver();
        }
      } else {
        this._clearT = (this._clearT || 0) + dt;
        if (this.jamActive && this._clearT >= 1.5) {
          this.jamActive = false;
          this.jamSec = 0;
          this.emit('jamEnd');
        } else if (!this.jamActive && this._clearT >= 1.5) {
          this.jamSec = 0;
        }
      }
    } else {
      this.jamActive = false;
      this.jamSec = 0;
    }
  }

  _triggerGameOver() {
    if (this.status !== 'active') return;
    this.status = 'failed';
    this.jamSec = JAM_LIMIT;
    this.emit('gameover', {
      mode: this.mode, name: this.name, pop: this.pop, budget: this.budget, time: this.time,
      stats: { ...this.stats, cars: this.vehicles?.size || 0 },
    });
  }
  // ------------------------------------------------------------------ public transport
  syncBusSystem(force = false, initial = false) {
    const stops = this.buildingOrder.filter(b => b.type === 'busstop' && b.accessNodeId);
    const key = stops.map(b => b.id).join(',');
    let ready = false;
    if (stops.length >= 2) {
      ready = true;
      for (let i = 0; i < stops.length; i++) {
        if (this.findPath(stops[i].accessNodeId, stops[(i + 1) % stops.length].accessNodeId) === null) { ready = false; break; }
      }
    }
    const need = ready ? Math.min(4, Math.max(1, Math.floor(stops.length / 2))) : 0;
    const keyChanged = initial || key !== this._busKey;
    const existing = [...(this.vehicles?.values() || [])].filter(v => v.kind === 'bus');
    const wasActive = this.busSystemActive;

    if (!force && !initial && !keyChanged && existing.length === need && (ready || need === 0)) {
      this.busStops = stops;
      this.busRouteValid = ready;
      this.busSystemActive = ready && need > 0;
      return;
    }
    if (!force && !initial && !keyChanged && !ready && existing.length === 0) {
      this.busStops = stops;
      this.busRouteValid = false;
      this.busSystemActive = false;
      return;
    }

    // Rebuild buses from scratch: old buses are transit vehicles and simply return to depot.
    for (const v of existing) this.despawnVehicle(v, true);
    this.busStops = stops;
    this.busRouteValid = ready;
    this._busKey = key;
    this.busSystemActive = ready && need > 0;
    this.busCount = need;
    if (!this.busSystemActive) {
      if (!initial && stops.length >= 2 && !ready) this.emit('busUnavailable', { stops: stops.length });
      return;
    }
    for (let k = 0; k < need; k++) {
      const idx = Math.floor(k * stops.length / need);
      const stop = stops[idx];
      const v = this._newVehicle('bus', {
        model: 'bus', color: BUS_COLORS[k % BUS_COLORS.length], len: 9.4, wid: 2.5, hgt: 3.05, homeId: null, homeSlotIndex: 0,
      });
      v.state = 'parked'; v.parkedAt = 'stop'; v.parkedBuildingId = stop.id; v.goal = null;
      v.stopIndex = idx; v.passengers = 0;
      v.x = stop.bay.x; v.y = 0.14; v.z = stop.bay.z; v.yaw = stop.bay.yaw; v.anchorNode = stop.accessNodeId;
      v.timer = 3.4 + k * 2.1;
    }
    this.stats.busLaunched = Math.max(this.stats.busLaunched || 0, need);
    if (!initial) {
      this.emit('busLaunched', { count: need, stops: stops.length });
    } else if (!wasActive) {
      // silent on load
    }
  }

  _tryBusDepart(v) {
    const stops = this.busStops;
    if (stops.length < 2) { v.timer = 2; return; }
    let curIdx = stops.findIndex(s => s.id === v.parkedBuildingId);
    if (curIdx < 0) curIdx = Math.max(0, Math.min(stops.length - 1, v.stopIndex));
    const nextIdx = (curIdx + 1) % stops.length;
    const stop = stops[nextIdx];
    const anchor = stops[curIdx]?.accessNodeId || v.anchorNode;
    if (!stop || !stop.accessNodeId || !anchor) { v.timer = 1.5; return; }
    v.goal = { buildingId: stop.id, slotIndex: 0, nodeId: stop.accessNodeId, kind: 'stop' };
    v.destId = null;
    const ok = this.tryBeginDeparture(v, anchor);
    if (!ok) { v.goal = null; v.timer = 0.5; return; }
    v.stopIndex = curIdx;
  }

  _busArrive(v, stop, toNodeId) {
    v.state = 'parked'; v.parkedAt = 'stop'; v.parkedBuildingId = stop.id; v.parkOut = null;
    v.anchorNode = toNodeId; v.goal = null; v.destId = null; v.passengers = 0;
    const idx = this.busStops.findIndex(s => s.id === stop.id);
    v.stopIndex = idx >= 0 ? idx : v.stopIndex;
    if (stop.bay) { v.x = stop.bay.x; v.y = 0.14; v.z = stop.bay.z; v.yaw = stop.bay.yaw; }
    const take = Math.min(16, stop.waiting || 0);
    if (take > 0) {
      stop.waiting -= take;
      this.stats.busRides = (this.stats.busRides || 0) + take;
    }
    v.passengers = take;
    v.timer = 3.4 + this.rng() * 1.3 + take * 0.07;
  }

  // ------------------------------------------------------------------ live stats for HUD / lobby
  getStats() {
    let cars = 0, buses = 0, moving = 0;
    for (const v of this.vehicles.values()) {
      if (v.kind === 'bus') buses += 1; else cars += 1;
      if (v.state === 'drive' && v.speed > 0.75) moving += 1;
    }
    return {
      cars, buses, moving, activeDrivers: this.activeDrivers, flow: this.flow, avgSpeed: this.avgSpeed,
      jamSec: this.jamSec, jamActive: this.jamActive, budget: this.budget, pop: this.pop,
      incomePerMin: this.getIncomePerMin(), time: this.time, status: this.status,
      busRides: this.stats.busRides, busTripsAvoided: this.stats.busTripsAvoided,
      busSystemActive: this.busSystemActive, waiting: this.busStops.reduce((s, b) => s + (b.waiting || 0), 0),
      trainActive: !!this.train, railRouteValid: !!this.rail?.routeValid, wagons: this.rail?.wagons || 0,
      railRides: this.rail?.rides || 0, railIncome: this.rail?.income || 0,
      honks: this.stats.honks || 0, pedestrians: this.pedestrians.length,
    };
  }
}
