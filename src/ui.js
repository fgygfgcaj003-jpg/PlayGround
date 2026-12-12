import { WORLD, CAPTURE_POINTS, clamp, formatTime } from './util.js';
import { canUseSpawnBase, usableSpawnBases, isAmphibiousMode } from './spawnRules.js';

const $ = id => document.getElementById(id);
const OWNER = { blue: '#4b9fe8', red: '#e8614f', neutral: '#9aa6a6' };
const SCREENS = ['loading', 'menu', 'deploy', 'settings', 'controlsScreen', 'about', 'results', 'mapScreen'];

const TIPS = [
  'TIP // Capture points bleed enemy tickets. Hold more flags than the enemy to win.',
  'TIP // Vehicles spawn at friendly capture points. Lose the flag, lose the armour.',
  'TIP // Helicopters need collective input. SPACE lifts, CTRL settles.',
  'TIP // A tank round carries splash damage. Aim for clustered infantry.',
  'TIP // First person is tighter; third person shows more of the battlefield.',
  'TIP // Enter any vehicle with E. Touch players use the USE button.',
  'TIP // The carrier is a mobile airbase. Jets launch from its deck.',
];

function mapFit(canvas) {
  const size = Math.min(canvas.width, canvas.height) * .94;
  return { size, x: (canvas.width - size) / 2, y: (canvas.height - size) / 2 };
}
function toPx(x, z, fit) {
  return [fit.x + (x + WORLD / 2) / WORLD * fit.size, fit.y + (z + WORLD / 2) / WORLD * fit.size];
}
function fromPx(px, py, fit) {
  return { x: (px - fit.x) / fit.size * WORLD - WORLD / 2, z: (py - fit.y) / fit.size * WORLD - WORLD / 2 };
}

export class UI {
  constructor(game) {
    this.game = game;
    this.team = 'blue';
    this.selectedSpawn = null;
    this.pendingMode = 'play';
    this.returnTo = 'menu';
    this.tipIdx = 0;
    this.loadT = 0;
    this._bind();
    this._buildSpawnPanel();
    this._applyDeviceLabels();
    this.renderSpawnList();
    this.drawMenuMap();
    this.drawLoadMap();
    this._setTips();
    setInterval(() => this._setTips(), 5200);
    window.addEventListener('resize', () => {
      this.drawMenuMap(); this.drawDeployMap();
      this.updateRotateWarn();
    });
    this.updateRotateWarn();
  }

  $(id) { return $(id); }
  qsa(sel) { return Array.from(document.querySelectorAll(sel)); }

  // ---------------------------------------------------------------- SCREENS
  showScreen(id) {
    for (const s of SCREENS) {
      const el = $(s);
      if (el) el.classList.toggle('hidden', s !== id);
    }
    this.game.mapOpen = id === 'mapScreen';
  }

  hideScreens() { this.showScreen(null); }

  showMenu() {
    this.showScreen('menu');
    this.game.paused = true;
    this.selectedSpawn = this._firstOwned(this.team);
    this.drawMenuMap();
  }

  _mode() {
    return this.pendingMode || this.game.lastConfig?.mode || 'play';
  }

  _firstOwned(team) {
    const g = this.game;
    const owned = usableSpawnBases(g.capturePoints, g.captureState, team, this._mode());
    const preferredId = team === 'blue' ? (isAmphibiousMode(this._mode()) ? 'F' : 'B') : 'A';
    const chosen = owned.find(c => c.id === preferredId) || owned.find(c => c.key === 'landing' || c.key === 'airstrip') ||
      owned[0] || g.capturePoints.find(c => c.id === preferredId) || g.capturePoints[0];
    return chosen?.id;
  }

  openDeploy(mode = 'play') {
    this.pendingMode = mode;
    this.team = this.game.playerTeamPref || 'blue';
    this.selectedSpawn = this._firstOwned(this.team);
    this.showScreen('deploy');
    this.syncDeploy();
    this.game.paused = true;
    $('condition-readout').textContent = mode === 'play' ? 'CONQUEST' : mode === 'sandbox' ? 'SANDBOX' : 'CONQUEST';
  }

  syncDeploy() {
    const g = this.game;
    this.qsa('.team-btn').forEach(b => b.classList.toggle('active', b.dataset.team === this.team));
    $('spawn-owner').textContent = this.team.toUpperCase() + ' HELD';
    $('spawn-owner').className = 'owner ' + this.team;
    $('bots-val').textContent = g.settings.botCount;
    $('bots-range').value = g.settings.botCount;
    this.qsa('#difficulty button').forEach(b => b.classList.toggle('active', b.dataset.diff === g.settings.difficulty));
    this.qsa('#tickets button').forEach(b => b.classList.toggle('active', +b.dataset.tick === g.settings.tickets));
    this.renderSpawnList();
    this.drawDeployMap();
  }

  renderSpawnList() {
    const g = this.game, list = $('spawn-list');
    if (!list) return;
    list.innerHTML = '';
    for (const cp of g.capturePoints) {
      const st = g.captureState[cp.id];
      const owned = canUseSpawnBase(cp, g.captureState, this.team, this._mode());
      const row = document.createElement('div');
      row.className = 'spawn-row' + (this.selectedSpawn === cp.id ? ' active' : '') + (owned ? '' : ' unavailable');
      row.dataset.spawn = cp.id;
      row.innerHTML = `<i class="sdot" style="background:${OWNER[st.owner]}"></i><span class="sname">${cp.name}</span><small>${cp.id}</small>` +
        `<b class="sgo">${owned ? 'DEPLOY' : 'LOCKED'}</b>`;
      row.title = owned ? `Deploy at ${cp.name}` : `${cp.name} is held by ${st.owner}`;
      row.addEventListener('click', () => {
        if (!owned) { $('spawn-note').textContent = 'That point is not under your control. Choose another insertion point.'; return; }
        this.selectedSpawn = cp.id;
        this.game.selectedSpawnId = cp.id;
        this.renderSpawnList(); this.drawDeployMap();
        $('spawn-note').textContent = `${cp.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(cp.id)}.`;
      });
      const go = row.querySelector('.sgo');
      go.addEventListener('click', e => {
        e.stopPropagation();
        if (!owned) { $('spawn-note').textContent = 'That point is not under your control. Choose another insertion point.'; return; }
        this.selectedSpawn = cp.id;
        this.game.selectedSpawnId = cp.id;
        this._deployNow();
      });
      list.appendChild(row);
    }
    if (this.selectedSpawn) {
      const cp = g.capturePoints.find(c => c.id === this.selectedSpawn);
      if (cp) $('spawn-note').textContent = `${cp.name} — safe infantry insertion. Vehicles available at this point: ${this._vehicleSummary(cp.id)}.`;
    }
  }

  _deployNow() {
    this.game.deploy({
      mode: this.pendingMode, team: this.team, spawnId: this.selectedSpawn,
      bots: this.game.settings.botCount, tickets: this.game.settings.tickets,
      difficulty: this.game.settings.difficulty
    });
  }

  _vehicleSummary(id) {
    const s = this.game.world.spawns[id];
    if (!s) return 'none';
    // Team-specific staging (the carrier) exposes its own vehicle table so the
    // deploy screen never advertises the opposing faction's hardware.
    const table = s.byTeam?.[this.team] || s;
    const parts = [];
    for (const k of ['tanks', 'apcs', 'trucks', 'buggies', 'helis', 'jets', 'boats']) {
      if (table[k] && table[k].length) parts.push(`${table[k].length} ${k}`);
    }
    return parts.length ? parts.join(', ') : 'infantry only';
  }

  // ---------------------------------------------------------------- MAPS
  drawMenuMap() {
    const cv = $('menu-map'); if (!cv) return;
    const c = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    c.clearRect(0, 0, W, H);
    const map = this.game.world?.mapCanvas;
    if (map) {
      c.drawImage(map, 0, 0, W, H);
      c.fillStyle = 'rgba(3,9,12,.42)'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(120,180,200,.16)'; c.lineWidth = 1;
      for (let i = 1; i < 8; i++) {
        c.beginPath(); c.moveTo(W * i / 8, 0); c.lineTo(W * i / 8, H); c.stroke();
        c.beginPath(); c.moveTo(0, H * i / 8); c.lineTo(W, H * i / 8); c.stroke();
      }
      for (const cp of this.game.capturePoints) {
        const st = this.game.captureState[cp.id];
        const [x, y] = toPx(cp.x, cp.z, { size: W, x: 0, y: 0 });
        c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = OWNER[st.owner]; c.fill();
        c.strokeStyle = 'rgba(0,0,0,.5)'; c.stroke();
        c.font = 'bold 9px "Courier New"'; c.fillStyle = '#eaf2f4'; c.textAlign = 'center';
        c.fillText(cp.id, x, y - 12);
      }
      const carrier = this.game.world.carrier;
      if (carrier) {
        const [x, y] = toPx(carrier.center.x, carrier.center.z, { size: W, x: 0, y: 0 });
        c.save(); c.translate(x, y); c.fillStyle = '#e9b95a'; c.fillRect(-5, -12, 10, 24);
        c.strokeStyle = '#071014'; c.strokeRect(-5, -12, 10, 24); c.restore();
      }
    } else {
      c.fillStyle = '#071014'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(120,180,200,.15)';
      for (let i = 1; i < 12; i++) {
        c.beginPath(); c.moveTo(W * i / 12, 0); c.lineTo(W * i / 12, H); c.stroke();
        c.beginPath(); c.moveTo(0, H * i / 12); c.lineTo(W, H * i / 12); c.stroke();
      }
    }
    // sweep
    c.save(); c.globalCompositeOperation = 'lighter';
    const grd = c.createLinearGradient(0, 0, W, 0);
    grd.addColorStop(0, 'rgba(80,180,220,0)'); grd.addColorStop(1, 'rgba(80,180,220,.12)');
    c.fillStyle = grd; c.fillRect(0, 0, W, H); c.restore();
    this.menuTime = performance.now();
  }

  drawDeployMap() {
    const cv = $('deploy-map'); if (!cv) return;
    // Size the backing store to the on-screen panel so the whole square map is
    // visible instead of being cropped or stretched by CSS.
    const rect = cv.getBoundingClientRect();
    if (rect.width > 20 && rect.height > 20) {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    }
    const g = this.game, c = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#04090c'; c.fillRect(0, 0, W, H);
    const fit = mapFit(cv);
    const map = g.world?.mapCanvas;
    if (map) {
      c.imageSmoothingEnabled = true;
      c.drawImage(map, fit.x, fit.y, fit.size, fit.size);
      c.fillStyle = 'rgba(2,8,11,.36)'; c.fillRect(fit.x, fit.y, fit.size, fit.size);
    }
    c.strokeStyle = 'rgba(120,180,200,.14)'; c.lineWidth = 1;
    for (let i = 1; i < 12; i++) {
      c.beginPath(); c.moveTo(fit.x + fit.size * i / 12, fit.y); c.lineTo(fit.x + fit.size * i / 12, fit.y + fit.size); c.stroke();
      c.beginPath(); c.moveTo(fit.x, fit.y + fit.size * i / 12); c.lineTo(fit.x + fit.size, fit.y + fit.size * i / 12); c.stroke();
    }
    for (const cp of g.capturePoints) {
      const st = g.captureState[cp.id];
      const [x, y] = toPx(cp.x, cp.z, fit);
      const r = cp.r / WORLD * fit.size;
      const owned = st.owner === this.team;
      c.beginPath(); c.arc(x, y, Math.max(16, r), 0, 7);
      c.fillStyle = OWNER[st.owner] + '22'; c.fill();
      c.strokeStyle = OWNER[st.owner]; c.lineWidth = owned ? 2.4 : 1.4; c.stroke();
      c.beginPath(); c.arc(x, y, 5, 0, 7); c.fillStyle = OWNER[st.owner]; c.fill();
      c.font = 'bold 16px "Courier New"'; c.fillStyle = '#eef5f7'; c.textAlign = 'center';
      c.fillText(cp.id, x, y - Math.max(16, r) - 8);
      c.font = '10px "Courier New"'; c.fillStyle = 'rgba(215,232,238,.82)';
      c.fillText(cp.name, x, y + Math.max(16, r) + 15);
      c.font = 'bold 8px "Courier New"';
      c.fillStyle = owned ? '#e9b95a' : 'rgba(160,180,190,.7)';
      c.fillText(owned ? 'DEPLOYABLE' : st.owner.toUpperCase(), x, y + Math.max(16, r) + 27);
      if (this.selectedSpawn === cp.id) {
        const t = performance.now() / 400;
        c.beginPath(); c.arc(x, y, Math.max(16, r) + 7 + Math.sin(t) * 3, 0, 7);
        c.strokeStyle = '#e9b95a'; c.lineWidth = 2; c.setLineDash([7, 7]); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.moveTo(x, y - Math.max(16, r) - 24); c.lineTo(x - 5, y - Math.max(16, r) - 33); c.lineTo(x + 5, y - Math.max(16, r) - 33); c.closePath();
        c.fillStyle = '#e9b95a'; c.fill();
      }
    }
    const carrier = g.world?.carrier;
    if (carrier) {
      const [x, y] = toPx(carrier.center.x, carrier.center.z, fit);
      c.save(); c.translate(x, y); c.fillStyle = '#e9b95a'; c.fillRect(-8, -26, 16, 52);
      c.strokeStyle = '#071014'; c.lineWidth = 2; c.strokeRect(-8, -26, 16, 52);
      c.fillStyle = '#071014'; c.fillRect(-2, -22, 4, 24); c.restore();
    }
    c.font = '9px "Courier New"'; c.fillStyle = 'rgba(150,180,190,.55)'; c.textAlign = 'left';
    c.fillText('RAVEN ISLAND // TACTICAL OVERVIEW', fit.x + 10, fit.y + 18);
    c.textAlign = 'right';
    c.fillText('CLICK A FRIENDLY FLAG TO SELECT', fit.x + fit.size - 10, fit.y + fit.size - 10);
  }

  drawLoadMap() {
    const cv = $('load-map'); if (!cv) return;
    const c = cv.getContext('2d'), W = cv.width, H = cv.height;
    c.fillStyle = '#05090c'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(90,150,170,.22)'; c.lineWidth = 1;
    for (let i = 1; i < 8; i++) {
      c.beginPath(); c.moveTo(W * i / 8, 0); c.lineTo(W * i / 8, H); c.stroke();
      c.beginPath(); c.moveTo(0, H * i / 8); c.lineTo(W, H * i / 8); c.stroke();
    }
    c.fillStyle = 'rgba(75,159,232,.24)';
    for (let i = 0; i < 14; i++) {
      const x = Math.random() * W, y = Math.random() * H, r = 1 + Math.random() * 3;
      c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
    c.strokeStyle = 'rgba(75,159,232,.5)'; c.beginPath(); c.arc(W / 2, H / 2, W * .34, 0, 7); c.stroke();
    c.font = '9px "Courier New"'; c.fillStyle = 'rgba(160,200,215,.65)'; c.textAlign = 'center';
    c.fillText('SCANNING THEATRE', W / 2, H - 18);
  }

  setLoading(p, status) {
    const bar = $('load-bar'), pct = $('load-pct'), st = $('load-status');
    if (bar) bar.style.width = Math.round(p * 100) + '%';
    if (pct) pct.textContent = Math.round(p * 100) + '%';
    if (st && status) st.textContent = status;
    if (this.game.world && p > .6) this.drawLoadMap();
  }

  _setTips() { const el = $('load-tip'); if (el) el.textContent = TIPS[this.tipIdx++ % TIPS.length]; }

  // ---------------------------------------------------------------- DEVICE
  _applyDeviceLabels() {
    const g = this.game, d = g.device;
    const dev = d.mobile ? (d.isAndroid ? 'ANDROID' : d.isIOS ? 'APPLE' : 'MOBILE') : 'DESKTOP';
    $('btn-device').textContent = 'DEVICE: ' + dev;
    $('device-foot').textContent = `${d.platform} · ${d.cores} CORES · ${(d.gpu || '').slice(0, 40)}`;
    $('settings-device').textContent = d.platform;
    $('controls-device').textContent = (d.touch ? 'TOUCH + ' : '') + 'KEYBOARD/MOUSE';
    $('dev-platform').textContent = d.platform;
    $('dev-class').textContent = d.mobile ? (d.coarse ? 'TOUCH MOBILE' : 'MOBILE BROWSER') : 'DESKTOP CLASS';
    $('dev-gpu').textContent = d.gpu || '—';
    $('dev-input').textContent = d.touch ? 'TOUCH / GESTURE' : 'MOUSE + KEYBOARD';
    $('dev-preset').textContent = (g.settings.quality || d.preset).toUpperCase();
  }

  updateRotateWarn() {
    const warn = $('rotate-warn'); if (!warn) return;
    const need = this.game.device.mobile && window.innerHeight > window.innerWidth && this.game.inMatch;
    warn.classList.toggle('hidden', !need);
  }

  _setTimeWeather() {
    const w = this.game.world;
    if (!w) return;
    const h = Math.floor(w.timeOfDay), m = Math.floor((w.timeOfDay % 1) * 60);
    $('menu-time').textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    $('menu-weather').textContent = (w.weather || 'clear').toUpperCase();
    $('settings-device').textContent = this.game.device.platform;
  }

  // ---------------------------------------------------------------- BINDING
  _bind() {
    // Menu
    this.qsa('[data-menu]').forEach(btn => btn.addEventListener('click', () => {
      const k = btn.dataset.menu;
      this.game.audioInit();
      if (k === 'play') this.openDeploy('play');
      else if (k === 'instant') this.game.startQuick('instant');
      else if (k === 'sandbox') this.game.startQuick('sandbox');
      else if (k === 'testing') this.game.startQuick('testing');
      else if (k === 'settings') { this.returnTo = 'menu'; this.showScreen('settings'); this.syncSettings(); }
      else if (k === 'controls') this.showScreen('controlsScreen');
      else if (k === 'about') this.showScreen('about');
    }));
    $('btn-device').addEventListener('click', () => { this.returnTo = 'menu'; this.showScreen('settings'); this.syncSettings(); });
    $('btn-sound').addEventListener('click', () => this.toggleSound());

    this.qsa('[data-back]').forEach(b => b.addEventListener('click', () => {
      this.game.audio.click();
      if (this.returnTo === 'pause') { this.returnTo = 'menu'; this.showScreen(null); this.showPause(true); }
      else this.showMenu();
    }));

    // Deploy
    this.qsa('.team-btn').forEach(btn => btn.addEventListener('click', () => {
      this.team = btn.dataset.team;
      this.game.playerTeamPref = this.team;
      const current = this.game.capturePoints.find(c => c.id === this.selectedSpawn);
      if (!canUseSpawnBase(current, this.game.captureState, this.team, this._mode())) {
        this.selectedSpawn = this._firstOwned(this.team);
      }
      this.game.selectedSpawnId = this.selectedSpawn;
      this.game.audio.click();
      this.syncDeploy();
    }));
    $('bots-range').addEventListener('input', e => {
      this.game.settings.botCount = +e.target.value;
      $('bots-val').textContent = e.target.value;
      this.game.saveSettings();
    });
    this.qsa('#difficulty button').forEach(b => b.addEventListener('click', () => {
      this.game.settings.difficulty = b.dataset.diff;
      this.qsa('#difficulty button').forEach(x => x.classList.toggle('active', x === b));
      this.game.saveSettings(); this.game.audio.click();
    }));
    this.qsa('#tickets button').forEach(b => b.addEventListener('click', () => {
      this.game.settings.tickets = +b.dataset.tick;
      this.qsa('#tickets button').forEach(x => x.classList.toggle('active', x === b));
      this.game.saveSettings(); this.game.audio.click();
    }));
    $('deploy-go').addEventListener('click', () => this._deployNow());
    $('deploy-map').addEventListener('mousemove', e => {
      const cv = e.currentTarget, r = cv.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width * cv.width;
      const py = (e.clientY - r.top) / r.height * cv.height;
      const w = fromPx(px, py, mapFit(cv));
      $('deploy-coords').textContent = `GRID ${Math.round((w.x + WORLD / 2) / 10)} / ${Math.round((w.z + WORLD / 2) / 10)}`;
    });
    $('deploy-map').addEventListener('click', e => {
      const cv = e.currentTarget, r = cv.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width * cv.width;
      const py = (e.clientY - r.top) / r.height * cv.height;
      const w = fromPx(px, py, mapFit(cv));
      let best = null, bd = 1e9;
      for (const cp of this.game.capturePoints) {
        const d = Math.hypot(cp.x - w.x, cp.z - w.z);
        if (d < bd) { bd = d; best = cp; }
      }
      if (best && bd < 120 && canUseSpawnBase(best, this.game.captureState, this.team, this._mode())) {
        this.selectedSpawn = best.id; this.game.selectedSpawnId = best.id;
        this.renderSpawnList(); this.drawDeployMap(); this.game.audio.click();
      }
    });

    // Settings segments
    const seg = (id, attr, cb) => {
      this.qsa(`#${id} button`).forEach(b => b.addEventListener('click', () => {
        this.qsa(`#${id} button`).forEach(x => x.classList.toggle('active', x === b));
        cb(b.dataset[attr]);
        this.game.saveSettings();
        this.game.audio.click();
      }));
    };
    seg('quality', 'q', v => this.game.applyQuality(v));
    seg('shadows', 'sh', v => { this.game.settings.shadows = v; this.game.applyRendererSettings(); });
    seg('fpslimit', 'fps', v => { this.game.settings.fpsLimit = +v; });
    seg('weather', 'w', v => { this.game.settings.weather = v; this.game.world.setWeather(v); this._setTimeWeather(); });
    seg('cameraPref', 'cam', v => { this.game.camPref = v; this.game.settings.camera = v; this.game.refreshPlayerVisibility(); });
    seg('layout', 'lay', v => { this.game.settings.layout = v; this.game.updateInputMode(); });

    $('adaptive').addEventListener('change', e => { this.game.settings.adaptive = e.target.checked; this.game.applyRendererSettings(); });
    $('scale').addEventListener('input', e => {
      this.game.settings.resolutionScale = +e.target.value / 100;
      $('scale-val').textContent = e.target.value + '%';
      this.game.applyRendererSettings();
    });
    $('draw').addEventListener('input', e => {
      this.game.settings.drawScale = +e.target.value / 100;
      $('draw-val').textContent = e.target.value + '%';
      this.game.applyRendererSettings();
    });
    $('perfToggle').addEventListener('change', e => { this.game.settings.perf = e.target.checked; $('perf').classList.toggle('hidden', !e.target.checked); });
    $('replayToggle').addEventListener('change', e => { this.game.settings.replayCamera = e.target.checked; });
    $('markersToggle').addEventListener('change', e => { this.game.settings.markers = e.target.checked; this.game.showMarkers = e.target.checked; });
    $('volume').addEventListener('input', e => {
      this.game.settings.volume = +e.target.value / 100;
      $('vol-val').textContent = e.target.value + '%';
      this.game.audio.setVolumes(this.game.settings.volume, this.game.settings.music);
    });
    $('music').addEventListener('input', e => {
      this.game.settings.music = +e.target.value / 100;
      $('mus-val').textContent = e.target.value + '%';
      this.game.audio.setVolumes(this.game.settings.volume, this.game.settings.music);
    });
    $('radioToggle').addEventListener('change', e => { this.game.settings.radio = e.target.checked; this.game.audio.radioOn = e.target.checked; });
    $('sensitivity').addEventListener('input', e => {
      this.game.settings.sensitivity = +e.target.value / 100;
      $('sens-val').textContent = (this.game.settings.sensitivity).toFixed(1) + 'x';
    });
    $('stickSize').addEventListener('input', e => {
      this.game.settings.stickScale = +e.target.value / 100;
      $('stick-val').textContent = e.target.value + '%';
      this.game.applyInputLayout();
    });
    $('invertY').addEventListener('change', e => { this.game.settings.invertY = e.target.checked; });
    $('reset-settings').addEventListener('click', () => { this.game.resetSettings(); this.syncSettings(); });

    // Maps
    $('map-close').addEventListener('click', () => this.game.closeMap());
    $('map-zoom-in').addEventListener('click', () => { this.game.hud.tacZoom = clamp(this.game.hud.tacZoom + .2, .7, 2.2); });
    $('map-zoom-out').addEventListener('click', () => { this.game.hud.tacZoom = clamp(this.game.hud.tacZoom - .2, .7, 2.2); });
    $('tac-objectives').addEventListener('click', e => {
      const dep = e.target.closest('[data-tacdeploy]');
      if (dep) {
        e.stopPropagation();
        this.game.requestDeploy(dep.dataset.tacdeploy);
        return;
      }
      const row = e.target.closest('[data-tacspawn]');
      if (!row) return;
      const id = row.dataset.tacspawn;
      this.game.setSelectedSpawn(id);
    });

    // Pause
    $('pause-resume').addEventListener('click', () => this.game.resume());
    $('pause-settings').addEventListener('click', () => {
      this.returnTo = 'pause'; this.showPause(false); this.showScreen('settings'); this.syncSettings();
    });
    $('pause-map').addEventListener('click', () => { this.showPause(false); this.game.openMap(); });
    $('pause-camera').addEventListener('click', () => { this.game.playerCtrl?.toggleCamera(); this.showPause(false); this.game.resume(); });
    $('pause-restart').addEventListener('click', () => { this.showPause(false); this.game.restartMatch(); });
    $('pause-quit').addEventListener('click', () => { this.showPause(false); this.game.quitToMenu(); });

    // Results
    $('res-menu').addEventListener('click', () => this.game.quitToMenu());
    $('res-again').addEventListener('click', () => this.game.restartMatch());

    // Sandbox panel
    $('sp-close').addEventListener('click', () => $('spawnPanel').classList.add('hidden'));
    $('spawnPanelBtn').addEventListener('click', () => $('spawnPanel').classList.toggle('hidden'));

    this.syncSettings();
  }

  _buildSpawnPanel() {
    const grid = $('sp-grid'); if (!grid) return;
    const items = [
      ['tank', 'MBT'], ['apc', 'APC'], ['truck', 'TRANSPORT'], ['buggy', 'RECON'],
      ['heli', 'HELICOPTER'], ['jet', 'FIGHTER'], ['boat', 'PATROL BOAT'],
    ];
    for (const [type, label] of items) {
      const b = document.createElement('button');
      b.textContent = '+ ' + label;
      b.addEventListener('click', () => this.game.spawnSandboxVehicle(type));
      grid.appendChild(b);
    }
    for (const [team, label] of [['blue', 'BLUE SQUAD'], ['red', 'RED SQUAD']]) {
      const b = document.createElement('button');
      b.textContent = '+ ' + label;
      b.addEventListener('click', () => this.game.spawnSandboxSquad(team));
      grid.appendChild(b);
    }
    const b = document.createElement('button');
    b.textContent = '+ AMMO / HEALTH';
    b.addEventListener('click', () => this.game.sandboxResupply());
    grid.appendChild(b);
  }

  toggleSound() {
    const g = this.game;
    g.soundOn = !g.soundOn;
    g.settings.sound = g.soundOn;
    g.saveSettings();
    $('btn-sound').textContent = g.soundOn ? 'AUDIO ON' : 'AUDIO OFF';
    if (g.soundOn) g.audioInit();
    g.audio.setVolumes(g.soundOn ? g.settings.volume : 0, g.soundOn ? g.settings.music : 0);
  }

  // ---------------------------------------------------------------- SETTINGS SYNC
  syncSettings() {
    const s = this.game.settings;
    const setSeg = (id, attr, val) => this.qsa(`#${id} button`).forEach(b => b.classList.toggle('active', b.dataset[attr] === String(val)));
    setSeg('quality', 'q', s.quality);
    setSeg('shadows', 'sh', s.shadows);
    setSeg('fpslimit', 'fps', s.fpsLimit);
    setSeg('weather', 'w', s.weather);
    setSeg('cameraPref', 'cam', s.camera);
    setSeg('layout', 'lay', s.layout);
    $('adaptive').checked = !!s.adaptive;
    $('scale').value = Math.round(s.resolutionScale * 100);
    $('scale-val').textContent = Math.round(s.resolutionScale * 100) + '%';
    $('draw').value = Math.round(s.drawScale * 100);
    $('draw-val').textContent = Math.round(s.drawScale * 100) + '%';
    $('perfToggle').checked = !!s.perf;
    $('replayToggle').checked = !!s.replayCamera;
    $('markersToggle').checked = !!s.markers;
    $('volume').value = Math.round(s.volume * 100);
    $('vol-val').textContent = Math.round(s.volume * 100) + '%';
    $('music').value = Math.round(s.music * 100);
    $('mus-val').textContent = Math.round(s.music * 100) + '%';
    $('radioToggle').checked = !!s.radio;
    $('sensitivity').value = Math.round(s.sensitivity * 100);
    $('sens-val').textContent = s.sensitivity.toFixed(1) + 'x';
    $('stickSize').value = Math.round(s.stickScale * 100);
    $('stick-val').textContent = Math.round(s.stickScale * 100) + '%';
    $('invertY').checked = !!s.invertY;
    $('perf').classList.toggle('hidden', !s.perf);
    this._applyDeviceLabels();
    this._setTimeWeather();
  }

  // ---------------------------------------------------------------- PAUSE / RESULTS
  showPause(show) {
    const el = $('pause');
    if (!el) return;
    el.classList.toggle('hidden', !show);
    if (show) {
      const g = this.game;
      const blue = g.capturePoints.filter(c => g.captureState[c.id].owner === 'blue').length;
      const red = g.capturePoints.filter(c => g.captureState[c.id].owner === 'red').length;
      $('pause-stats').textContent = `BLUE ${blue} — ${red} RED · ${formatTime(g.matchTime)} · ${Math.ceil(g.match?.blueTickets || 0)} / ${Math.ceil(g.match?.redTickets || 0)} TICKETS`;
    }
  }

  showResults(winner) {
    const g = this.game;
    this.showPause(false);
    this.showScreen('results');
    const won = winner === g.playerCtrl.team;
    const draw = winner === 'draw';
    $('results').classList.toggle('defeat', !won && !draw);
    $('res-title').textContent = draw ? 'STALEMATE' : won ? 'VICTORY' : 'DEFEAT';
    $('res-sub').textContent = draw
      ? 'OPERATION ENDS IN A DRAW — NO SIDE CONTROLS THE ISLAND'
      : won ? `${g.playerCtrl.team.toUpperCase()} FEDERATION HOLDS THE ISLAND` : 'THE ISLAND HAS FALLEN';
    const m = g.match;
    $('res-time').textContent = formatTime(g.matchTime);
    $('res-tickets').textContent = `${Math.ceil(m.blueTickets)} — ${Math.ceil(m.redTickets)}`;
    $('res-flags').textContent = `${g.blueFlags} — ${g.redFlags}`;
    $('res-bots').textContent = g.soldiers.filter(s => !s.isPlayer && !s.dead).length;
    const pc = g.playerCtrl;
    $('res-kills').textContent = pc.kills;
    $('res-deaths').textContent = pc.deaths;
    $('res-caps').textContent = pc.captures;
    $('res-vehicle').textContent = formatTime(pc.vehicleTime);
    $('res-report').textContent = draw
      ? 'Both fleets exhausted their reserves. The island remains contested; a new operation will decide its fate.'
      : won
        ? `Blue forces broke the Red Coalition's hold on the island. ${g.blueFlags} of ${g.capturePoints.length} flags were held at the close of the operation.`
        : `Red Coastal Defence outlasted the naval expeditionary force. Blue held ${g.blueFlags} flags when tickets ran dry.`;
    $('hud').classList.add('hidden');
    $('touch-controls').classList.add('hidden');
    $('spawnPanelBtn').classList.add('hidden');
    $('spawnPanel').classList.add('hidden');
    document.body.classList.remove('mode-infantry', 'mode-vehicle', 'mode-spectator');
    g.exitPointerLock();
  }
}
