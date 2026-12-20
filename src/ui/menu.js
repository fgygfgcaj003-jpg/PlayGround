import * as THREE from 'three';
import { STATIONS, LOCOMOTIVES, LIVERIES, CAR_TYPES, MODES, STATION_INDEX } from '../data/route.js';
import { buildLocomotive, buildCar } from '../trains/models.js';
import { clamp } from '../core/utils.js';

const LOCO_ORDER = ['ep1m', 'vl80', 'es5k', 'ed9m'];
const LOCO_TAGS = { ep1m: 'ПАССАЖИРСКИЙ', vl80: 'ГРУЗОВОЙ', es5k: 'ГРУЗОВОЙ', ed9m: 'ЭЛЕКТРОПОЕЗД' };
const CAR_SETS = {
  ep1m: [
    ['mixed', 'Смешанный'], ['plackart', 'Плацкарт'], ['coupe', 'Купе'], ['sv', 'СВ'], ['double', 'Двухэтажный'], ['restaurant', 'Ресторан'], ['baggage', 'Багажный'],
  ],
  vl80: [
    ['mixed', 'Смешанный'], ['gondola', 'Полувагон'], ['tank', 'Цистерна'], ['platform', 'Платформа'], ['container', 'Контейнеры'], ['boxcar', 'Крытый'], ['timber', 'Лес'],
  ],
  es5k: [
    ['mixed', 'Смешанный'], ['gondola', 'Полувагон'], ['tank', 'Цистерна'], ['platform', 'Платформа'], ['container', 'Контейнеры'], ['boxcar', 'Крытый'], ['timber', 'Лес'],
  ],
  ed9m: [['emu', 'Электропоезд']],
};

export function makeConsistCars(locoKind, carCount, carType) {
  if (locoKind === 'ed9m') {
    if (carCount <= 4) return ['motor', 'motor', 'head'];
    if (carCount <= 6) return ['motor', 'trailer', 'trailer', 'motor', 'head'];
    return ['motor', 'trailer', 'motor', 'motor', 'trailer', 'motor', 'head'];
  }
  const isFreight = locoKind !== 'ep1m';
  const pool = isFreight
    ? ['gondola', 'gondola', 'tank', 'platform', 'gondola', 'boxcar', 'container', 'gondola', 'timber', 'gondola']
    : ['plackart', 'plackart', 'coupe', 'coupe', 'sv', 'plackart', 'restaurant', 'plackart', 'coupe', 'plackart', 'double', 'plackart'];
  const cars = [];
  const n = carCount;
  for (let i = 0; i < n; i++) {
    if (carType && carType !== 'mixed') cars.push(carType);
    else cars.push(pool[i % pool.length]);
  }
  return cars;
}

export class Menu {
  constructor(app) {
    this.app = app;
    this.el = {
      menu: document.getElementById('menu'),
      panel: document.getElementById('setup-panel'),
      locoSelect: document.getElementById('loco-select'),
      carTypes: document.getElementById('car-type-select'),
      carsRange: document.getElementById('cars-range'),
      carsBadge: document.getElementById('cars-badge'),
      livery: document.getElementById('livery-select'),
      number: document.getElementById('loco-number'),
      from: document.getElementById('from-station'),
      to: document.getElementById('to-station'),
      season: document.getElementById('season-select'),
      weather: document.getElementById('weather-select'),
      time: document.getElementById('time-select'),
      quality: document.getElementById('quality-select'),
      summary: document.getElementById('train-summary'),
      modeSelect: document.getElementById('mode-select'),
      modeHint: document.getElementById('mode-hint'),
      consistField: document.getElementById('consist-field'),
      btnStart: document.getElementById('btn-start'),
      btnPlay: document.getElementById('btn-play'),
      btnContinue: document.getElementById('btn-continue'),
      btnAbout: document.getElementById('btn-about'),
      about: document.getElementById('about-modal'),
      btnAboutClose: document.getElementById('btn-about-close'),
    };

    this.state = {
      mode: 'free',
      locoKind: 'ep1m',
      livery: 'rzd',
      carType: 'mixed',
      carCount: 10,
      from: 'murmansk',
      to: 'moscow',
      season: 'summer',
      weather: 'cloudy',
      hour: 14,
      quality: 'medium',
    };

    // populate station selects
    for (const st of STATIONS) {
      const o1 = document.createElement('option'); o1.value = st.id; o1.textContent = st.name;
      this.el.from.appendChild(o1);
      const o2 = document.createElement('option'); o2.value = st.id; o2.textContent = st.name;
      this.el.to.appendChild(o2);
    }
    this.el.from.value = 'murmansk';
    this.el.to.value = 'moscow';

    this.initPreview();
    this.bind();
    this.renderLocoCards();
    this.refresh(true);
  }

  // ---------------- 3D preview ----------------
  initPreview() {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a0f);
    scene.fog = new THREE.Fog(0x070a0f, 90, 300);
    this.preview = {
      scene,
      camera: new THREE.PerspectiveCamera(34, 1, 0.1, 400),
      trainGroup: new THREE.Group(),
      rotY: 0.0,
      dragging: false,
      lastX: 0,
      t: 0,
      currentKey: '',
    };
    scene.add(this.preview.trainGroup);
    const hemi = new THREE.HemisphereLight(0xbdd6f0, 0x262a2e, 1.15);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff0d8, 2.6);
    key.position.set(16, 22, 20); scene.add(key);
    const rim = new THREE.DirectionalLight(0x6aa6ff, 1.7);
    rim.position.set(-18, 10, -16); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xff8a6a, 0.7);
    fill.position.set(6, 3, -22); scene.add(fill);

    // ground + track
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshStandardMaterial({ color: 0x14191f, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; scene.add(ground);
    const ballast = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.45, 180), new THREE.MeshStandardMaterial({ color: 0x4c4b46, roughness: 0.95 }));
    ballast.position.y = -0.2; scene.add(ballast);
    for (const x of [-0.76, 0.76]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.17, 180), new THREE.MeshStandardMaterial({ color: 0xb6c0ca, roughness: 0.22, metalness: 0.95 }));
      rail.position.set(x, 0.02, 0); scene.add(rail);
    }
    const sleeperGeo = new THREE.BoxGeometry(2.7, 0.14, 0.26);
    const sleepers = new THREE.InstancedMesh(sleeperGeo, new THREE.MeshStandardMaterial({ color: 0x77756e, roughness: 0.95 }), 240);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 240; i++) { m4.makeTranslation(0, -0.14, -72 + i * 0.6); sleepers.setMatrixAt(i, m4); }
    scene.add(sleepers);
    // silhouettes of catenary masts in the distance
    for (let i = 0; i < 6; i++) {
      const mast = new THREE.Mesh(new THREE.BoxGeometry(0.22, 7, 0.22), new THREE.MeshStandardMaterial({ color: 0x2a3038 }));
      mast.position.set(3.4, 3.4, -45 + i * 18); scene.add(mast);
    }
    this.preview.ground = ground;
    this.preview.group = this.preview.trainGroup;
  }

  rebuildPreview() {
    const s = this.state;
    const key = `${s.locoKind}|${s.carType}|${s.carCount}|${s.livery}`;
    if (key === this.preview.currentKey) return;
    this.preview.currentKey = key;
    const g = this.preview.trainGroup;
    while (g.children.length) {
      const c = g.children.pop();
      c.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    }
    const livery = LIVERIES[s.livery] || LIVERIES.rzd;
    const loco = buildLocomotive(s.locoKind, livery);
    const locoLen = loco.userData.length;
    const cars = makeConsistCars(s.locoKind, s.locoKind === 'ed9m' ? 6 : Math.min(4, s.carCount), s.carType);
    const parts = [loco];
    let total = locoLen;
    let z = locoLen / 2;
    const rzdCars = LIVERIES.rzd;
    for (const kind of cars) {
      const isPassengerCar = ['plackart', 'coupe', 'sv', 'double', 'restaurant', 'baggage'].includes(kind);
      const c = buildCar(kind, isPassengerCar ? rzdCars : livery);
      const len = c.userData.length;
      c.position.z = -(z + len / 2);
      z += len; total += len;
      parts.push(c);
    }
    g.add(loco);
    for (const c of parts.slice(1)) g.add(c);
    for (const c of parts) {
      if (c.userData.wheels) {
        // keep wheels static in preview
      }
    }
    // centre the consist
    g.position.z = total / 2;
    this.preview.length = total;
    // showcase framing: three-quarter front close-up on the locomotive with the consist trailing away
    const d = 17 + Math.min(20, total * 0.16);
    this.preview.camera.position.set(d * 0.78, 6.0, total * 0.5 + d * 0.75);
    this.preview.camera.lookAt(0, 2.8, total * 0.44);
    this.preview.camera.updateProjectionMatrix();
  }

  renderPreview(dt) {
    const p = this.preview;
    p.t += dt;
    if (!p.dragging) p.rotY += dt * 0.12;
    p.trainGroup.rotation.y = 0.45 + Math.sin(p.t * 0.13) * 0.55;
  }

  resizePreview(w, h) {
    const c = this.preview.camera;
    c.aspect = w / h;
    // shift the train toward the visible centre-left area (gap between copy and setup panel)
    if (w > 1100) c.setViewOffset(w, h, -w * 0.17, -h * 0.02, w, h);
    else if (w > 820) c.setViewOffset(w, h, -w * 0.1, 0, w, h);
    else c.clearViewOffset();
    c.updateProjectionMatrix();
  }

  // ---------------- DOM ----------------
  bind() {
    const el = this.el;
    const s = this.state;
    el.modeSelect.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      s.mode = btn.dataset.mode;
      this.applyMode(s.mode);
      this.refresh();
    });
    el.locoSelect.addEventListener('click', e => {
      const card = e.target.closest('.loco-card'); if (!card) return;
      s.locoKind = card.dataset.loco;
      const def = LOCOMOTIVES[s.locoKind];
      s.livery = def.livery;
      s.carType = 'mixed';
      s.carCount = s.locoKind === 'ed9m' ? 6 : s.locoKind === 'ep1m' ? 10 : 14;
      if (s.locoKind === 'ed9m') { s.from = 'murmansk'; s.to = 'kandalaksha'; s.mode = 'suburban'; }
      else if (['vl80', 'es5k'].includes(s.locoKind) && ['suburban'].includes(s.mode)) s.mode = 'free';
      if (s.locoKind === 'ep1m' && s.mode === 'freight') s.mode = 'passenger';
      if (s.locoKind !== 'ep1m' && s.mode === 'passenger') s.mode = 'free';
      el.from.value = s.from; el.to.value = s.to;
      this.refresh();
    });
    el.carTypes.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      s.carType = btn.dataset.type;
      this.refresh();
    });
    el.carsRange.addEventListener('input', () => {
      s.carCount = Number(el.carsRange.value);
      this.refresh();
    });
    el.livery.addEventListener('click', e => {
      const btn = e.target.closest('.livery-swatch'); if (!btn) return;
      s.livery = btn.dataset.livery;
      this.refresh();
    });
    el.number.addEventListener('input', () => { this.refresh(false, false); });
    el.from.addEventListener('change', () => { s.from = el.from.value; this.fixRoute(); this.refresh(); });
    el.to.addEventListener('change', () => { s.to = el.to.value; this.fixRoute(); this.refresh(); });
    el.season.addEventListener('change', () => { s.season = el.season.value; this.autoWeather(); this.refresh(); });
    el.weather.addEventListener('change', () => { s.weather = el.weather.value; this.refresh(); });
    el.time.addEventListener('change', () => { s.hour = Number(el.time.value); this.refresh(); });
    el.quality.addEventListener('change', () => { s.quality = el.quality.value; this.refresh(); });

    el.btnPlay.addEventListener('click', () => {
      el.panel.classList.remove('hidden');
      el.panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      // on desktop the setup panel is always visible; just pulse
      el.btnStart.classList.remove('pulse'); void el.btnStart.offsetWidth; el.btnStart.classList.add('pulse');
    });
    el.btnStart.addEventListener('click', () => {
      this.app.startGame(this.getConfig());
    });
    el.btnAbout.addEventListener('click', () => el.about.classList.remove('hidden'));
    el.btnAboutClose.addEventListener('click', () => el.about.classList.add('hidden'));
    el.about.addEventListener('click', e => { if (e.target === el.about) el.about.classList.add('hidden'); });
    el.btnContinue.addEventListener('click', () => {
      if (this.app.hasSave()) this.app.continueGame();
      else this.app.toastMenu('Сохранение не найдено');
    });
    if (!this.app.hasSave()) { el.btnContinue.classList.add('disabled'); el.btnContinue.title = 'Нет сохранённой поездки'; }

    // preview drag
    const canvas = this.app.canvas;
    let drag = false, lx = 0;
    canvas.addEventListener('pointerdown', e => {
      if (this.app.state !== 'menu') return;
      if (e.target !== canvas) return;
      drag = true; lx = e.clientX;
    });
    window.addEventListener('pointermove', e => {
      if (!drag || this.app.state !== 'menu') return;
      this.preview.trainGroup.rotation.y += (e.clientX - lx) * 0.008;
      lx = e.clientX;
    });
    window.addEventListener('pointerup', () => { drag = false; });
  }

  applyMode(mode) {
    const s = this.state;
    if (mode === 'passenger') { s.locoKind = 'ep1m'; s.livery = 'rzd'; s.carType = 'mixed'; s.carCount = Math.max(6, Math.min(s.carCount, 16)); }
    else if (mode === 'freight') { if (s.locoKind === 'ep1m' || s.locoKind === 'ed9m') { s.locoKind = 'vl80'; s.livery = 'green'; } s.carType = 'mixed'; s.carCount = Math.max(8, Math.min(s.carCount, 24)); }
    else if (mode === 'suburban') { s.locoKind = 'ed9m'; s.livery = 'emu'; s.from = 'murmansk'; s.to = 'kandalaksha'; s.carCount = 6; s.carType = 'emu'; }
    else if (mode === 'free' && s.locoKind === 'ed9m') { /* keep emu free ride */ }
    const locoDef = LOCOMOTIVES[s.locoKind];
    s.livery = locoDef.livery;
    this.el.from.value = s.from; this.el.to.value = s.to;
  }

  fixRoute() {
    const s = this.state;
    if (s.from === s.to) {
      const fi = STATION_INDEX[s.from];
      s.to = STATIONS[fi + 1]?.id || STATIONS[fi - 1].id;
      this.el.to.value = s.to;
    }
  }

  autoWeather() {
    const s = this.state;
    if (s.season === 'winter') {
      s.weather = ['snow', 'clear', 'blizzard', 'cloudy'].includes(s.weather) ? s.weather : 'snow';
      if (!['snow', 'blizzard', 'clear', 'cloudy'].includes(s.weather)) s.weather = 'snow';
      if (s.hour > 16 || s.hour < 9) this.el.time.value = '14';
    }
    this.el.weather.value = s.weather;
  }

  renderLocoCards() {
    const el = this.el.locoSelect;
    el.innerHTML = '';
    for (const kind of LOCO_ORDER) {
      const def = LOCOMOTIVES[kind];
      const b = document.createElement('button');
      b.className = 'loco-card';
      b.dataset.loco = kind;
      b.innerHTML = `<b>${def.name}</b><span>${def.desc}</span><i>${LOCO_TAGS[kind]}</i>`;
      el.appendChild(b);
    }
  }

  refresh(syncInputs = true, updateNumber = true) {
    const s = this.state, el = this.el;
    // segmented mode
    for (const b of el.modeSelect.querySelectorAll('button')) b.classList.toggle('active', b.dataset.mode === s.mode);
    el.modeHint.textContent = MODES[s.mode].hint;
    // loco cards
    for (const c of el.locoSelect.querySelectorAll('.loco-card')) c.classList.toggle('active', c.dataset.loco === s.locoKind);
    // car types
    const set = CAR_SETS[s.locoKind];
    if (!set.find(([id]) => id === s.carType)) s.carType = set[0][0];
    el.carTypes.innerHTML = '';
    for (const [id, name] of set) {
      const b = document.createElement('button');
      b.dataset.type = id; b.textContent = name; b.className = s.carType === id ? 'active' : '';
      el.carTypes.appendChild(b);
    }
    // car count
    const isEmu = s.locoKind === 'ed9m';
    el.carsRange.min = isEmu ? 4 : s.locoKind === 'ep1m' ? 2 : 4;
    el.carsRange.max = isEmu ? 8 : s.locoKind === 'ep1m' ? 20 : 24;
    el.carsRange.step = isEmu ? 2 : 1;
    if (isEmu) s.carCount = clamp(Math.round(s.carCount / 2) * 2, 4, 8);
    s.carCount = clamp(s.carCount, Number(el.carsRange.min), Number(el.carsRange.max));
    el.carsRange.value = s.carCount;
    const cars = makeConsistCars(s.locoKind, s.carCount, s.carType);
    el.carsBadge.textContent = isEmu ? `${cars.length + 1} вагонов (ЭД9М)` : `${s.carCount} ${pluralCars(s.carCount)}`;
    // liveries
    el.livery.innerHTML = '';
    for (const [id, lv] of Object.entries(LIVERIES)) {
      if (s.locoKind === 'ed9m' && id !== 'emu' && id !== 'red' && id !== 'blue') continue;
      const b = document.createElement('button');
      b.className = 'livery-swatch' + (id === s.livery ? ' active' : '');
      b.dataset.livery = id; b.title = lv.name;
      b.style.background = `linear-gradient(135deg, #${lv.body.toString(16).padStart(6, '0')} 55%, #${lv.accent.toString(16).padStart(6, '0')} 55%)`;
      el.livery.appendChild(b);
    }
    if (syncInputs) {
      el.from.value = s.from; el.to.value = s.to;
      el.season.value = s.season; el.weather.value = s.weather;
      el.quality.value = s.quality;
    }
    if (updateNumber) el.number.value = `№ ${LOCOMOTIVES[s.locoKind].full}`;
    // summary
    const from = STATIONS[STATION_INDEX[s.from]], to = STATIONS[STATION_INDEX[s.to]];
    const totalCars = isEmu ? cars.length + 1 : s.carCount + 1;
    const locoDef = LOCOMOTIVES[s.locoKind];
    const avgSpeed = s.locoKind === 'ep1m' ? 82 : s.locoKind === 'ed9m' ? 58 : 52;
    const approxKm = Math.abs(stationKm(s.to) - stationKm(s.from));
    const estH = approxKm / avgSpeed;
    el.summary.innerHTML = `<span>${locoDef.name} + ${totalCars - 1} ваг. · ${from.name} → ${to.name}</span><span><b>~${estH < 1 ? Math.round(estH * 60) + ' мин' : estH.toFixed(1) + ' ч'}</b> в пути</span>`;
    this.rebuildPreview();
  }

  getConfig() {
    const s = this.state;
    const cars = makeConsistCars(s.locoKind, s.carCount, s.carType);
    const fi = STATION_INDEX[s.from], ti = STATION_INDEX[s.to];
    const dir = ti >= fi ? 1 : -1;
    const numberRaw = this.el.number.value.replace(/^№\s*/, '').trim() || LOCOMOTIVES[s.locoKind].full;
    return {
      mode: s.mode, locoKind: s.locoKind, livery: s.livery, cars,
      locoNumber: numberRaw,
      from: s.from, to: s.to, dir,
      season: s.season, weather: s.weather, hour: s.hour, quality: s.quality,
      timeScale: 1,
    };
  }
}

function pluralCars(n) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return 'вагон';
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'вагона';
  return 'вагонов';
}

// approximate chainage used for the estimate before the line is built
const KM = {};
(function () {
  let km = 0;
  for (let i = 0; i < STATIONS.length; i++) {
    if (i > 0) {
      const a = STATIONS[i - 1], b = STATIONS[i];
      const dy = (a.lat - b.lat) * 110.6, dx = (a.lon - b.lon) * 111.3 * Math.cos((a.lat + b.lat) * 0.0087);
      km += Math.hypot(dx, dy) * 1.06;
    }
    KM[STATIONS[i].id] = km;
  }
})();
function stationKm(id) { return KM[id] || 0; }
