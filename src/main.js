import * as THREE from 'three';
import { Line } from './world/line.js';
import { Terrain } from './world/terrain.js';
import { TrackManager } from './world/track.js';
import { StationManager } from './world/stations.js';
import { SkySystem } from './world/sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Train } from './game/train.js';
import { Traffic } from './game/traffic.js';
import { AudioEngine } from './game/audio.js';
import { Menu } from './ui/menu.js';
import { STATIONS, STATION_BY_ID, STATION_INDEX, MODES, LOCOMOTIVES, LIVERIES } from './data/route.js';
import { clamp, lerp, formatClock, formatKm, formatDistance, MONTHS_RU } from './core/utils.js';

const SAVE_KEY = 'rzd3d.save.v2';
const SETTINGS_KEY = 'rzd3d.settings.v1';
const CAM_MODES = ['cab', 'nose', 'side', 'chase', 'free'];
const QUALITY_PIXEL = { low: 1, medium: 1.35, high: 1.75, ultra: 2 };
const QUALITY_DIST = { low: 1900, medium: 2700, high: 3400, ultra: 4200 };

const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));
const delay = ms => new Promise(r => setTimeout(r, ms));

function $(id) { return document.getElementById(id); }

class App {
  constructor() {
    this.canvas = $('view');
    this.state = 'menu';
    this.world = null;
    this.paused = false;
    this.camMode = 'cab';
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.freeYaw = 0;
    this.freePitch = 0.34;
    this.freeDist = 52;
    this.joyX = 0;
    this.joyY = 0;
    this.keys = new Set();
    this.settings = { volume: 0.8, quality: 'medium', camSensitivity: 1, timeScale: 1 };
    this._camPos = new THREE.Vector3();
    this._camInit = false;
    this._hudT = 0;
    this._mapT = 0;
    this._scheduleT = 0;
    this._toastTimer = 0;
    this._announceTimer = 0;
    this._subtitleTimer = 0;
    this._limitWarn = 0;
    this._autosave = 0;
    this._night = null;
    this._pointer = null;
    this._pointerMoved = 0;

    this.loadSettings();

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.shadowMap.enabled = false;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PIXEL[this.settings.quality] || 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0f16);
    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.05, 22000);

    // Cinematic post stack: HDR bloom for lamps/sun, then a custom colour-grade + vignette pass.
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.24, 0.4, 1.05);
    this.gradePass = new ShaderPass({
      uniforms: {
        tDiffuse: { value: null },
        uVignette: { value: 0.34 },
        uSat: { value: 1.07 },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform float uVignette, uSat;
        void main() {
          vec4 c = texture2D(tDiffuse, vUv);
          // gentle filmic contrast + cool shadows / warm highlights
          vec3 col = c.rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          col = mix(vec3(lum), col, uSat);
          col *= mix(vec3(0.94, 0.99, 1.05), vec3(1.04, 1.01, 0.97), smoothstep(0.25, 0.9, lum));
          vec2 q = vUv - 0.5;
          float vig = smoothstep(0.95, 0.28, length(q) * 1.12);
          col *= mix(1.0, vig, uVignette);
          gl_FragColor = vec4(col, c.a);
        }`,
    });
    this.outputPass = new OutputPass();
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.gradePass);
    this.composer.addPass(this.outputPass);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PIXEL[this.settings.quality] || 1.5));
    this.composer.setSize(window.innerWidth, window.innerHeight);

    this.audio = new AudioEngine();
    this.audio.setVolume(this.settings.volume);

    this.menu = new Menu(this);
    this.menu.state.quality = this.settings.quality;
    if (this.menu.el.quality) this.menu.el.quality.value = this.settings.quality;
    this.menu.resizePreview(window.innerWidth, window.innerHeight);

    this.bindGlobalInput();
    this.bindHud();
    this.bindMenuExtras();
    this.updateMenuSaveInfo();
    this.onResize();

    this.clock = new THREE.Clock();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  // ------------------------------------------------------------------ settings / save
  loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) Object.assign(this.settings, JSON.parse(raw));
    } catch (e) { /* storage optional */ }
  }

  saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings)); } catch (e) { /* ignore */ }
  }

  hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; }
  }

  readSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  updateMenuSaveInfo() {
    const info = $('menu-save-info');
    const cont = $('btn-continue');
    const data = this.readSave();
    if (!data || !data.config) {
      if (info) info.textContent = 'нет';
      if (cont) cont.classList.add('disabled');
      return;
    }
    const from = STATION_BY_ID[data.config.from];
    const to = STATION_BY_ID[data.config.to];
    if (info) {
      const km = Number.isFinite(data.s) ? ` · ${formatKm(data.s)} км` : '';
      info.textContent = `${from ? from.name : '—'} → ${to ? to.name : '—'}${km}`;
    }
    if (cont) cont.classList.remove('disabled');
  }

  saveGame(silent = false) {
    const w = this.world;
    if (!w || this.state !== 'game') return false;
    const p = w.player;
    const data = {
      version: 2,
      savedAt: Date.now(),
      config: w.config,
      s: p.s,
      speed: p.speed,
      throttle: p.throttle,
      brake: p.brake,
      lightsOn: p.lightsOn,
      doors: p.doorsTarget,
      hours: w.hours,
      elapsedHours: w.elapsedHours,
      odometer: w.odometer,
      camMode: this.camMode,
      timeScale: this.settings.timeScale,
      finished: w.finished,
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      this.updateMenuSaveInfo();
      if (!silent) this.toast('Поездка сохранена');
      return true;
    } catch (e) {
      if (!silent) this.toast('Не удалось сохранить поездку');
      return false;
    }
  }

  clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    this.updateMenuSaveInfo();
    this.toast('Сохранение удалено');
  }

  continueGame() {
    const data = this.readSave();
    if (!data || !data.config) { this.toastMenu('Сохранение не найдено'); return; }
    this.audio.resume();
    this.startGame(data.config, data);
  }

  // ------------------------------------------------------------------ loop
  onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.composer) {
      this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PIXEL[this.settings.quality] || 1.5));
      this.composer.setSize(w, h);
    }
    if (this.menu) this.menu.resizePreview(w, h);
  }

  loop() {
    requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, this.clock.getDelta());
    if (this.state === 'menu' || !this.world) {
      if (this.menu && this.menu.preview) {
        this.menu.renderPreview(dt);
        this.renderPass.scene = this.menu.preview.scene;
        this.renderPass.camera = this.menu.preview.camera;
        this.composer.render();
      }
      return;
    }
    try {
      this.updateGame(dt);
      this.renderPass.scene = this.world.scene;
      this.renderPass.camera = this.camera;
      this.composer.render();
    } catch (err) {
      console.error('Game loop error', err);
      this.toast('Ошибка рендеринга: ' + (err && err.message ? err.message : err));
    }
  }

  // ------------------------------------------------------------------ game setup
  async startGame(config, save = null) {
    if (this.state === 'loading') return;
    this.state = 'loading';
    this.paused = false;
    this.audio.resume();
    this.audio.setPaused(false);
    this.audio.setCabin(true);
    this.closePanels();
    $('finish-modal').classList.add('hidden');
    this.menu.el.menu.classList.add('hidden');
    $('game').classList.add('hidden');
    $('loading').classList.remove('hidden');
    this.setLoading(0.02, 'Формирование маршрута…');

    try {
      await this.initWorld(config, save);
    } catch (err) {
      console.error('Failed to start game', err);
      this.setLoading(0.02, 'Ошибка запуска: ' + (err && err.message ? err.message : err));
      await delay(2200);
      this.state = 'menu';
      $('loading').classList.add('hidden');
      this.menu.el.menu.classList.remove('hidden');
      this.world = null;
      return;
    }

    this.state = 'game';
    this.paused = false;
    $('loading').classList.add('hidden');
    $('game').classList.remove('hidden');
    $('finish-modal').classList.add('hidden');
    this._camInit = false;
    this.lookYaw = 0;
    this.lookPitch = 0;
    if (this.camMode === 'cab') this.showCabHint();
    this.toast(`${MODES[config.mode]?.name || 'ПОЕЗДКА'} · ${LOCOMOTIVES[config.locoKind]?.name || ''}`);
    const from = STATION_BY_ID[config.from];
    const to = STATION_BY_ID[config.to];
    if (from && to) {
      this.showAnnounce(`Маршрут ${from.name} → ${to.name}. Отправление готово.`, 5200);
      this.audio.speak(`Поезд ${LOCOMOTIVES[config.locoKind]?.name || ''} следует по маршруту ${from.name} — ${to.name}`);
    }
    this.audio.setPaused(false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PIXEL[config.quality] || 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PIXEL[config.quality] || 1.5));
    this.composer.setSize(window.innerWidth, window.innerHeight);
  }

  setLoading(p, text) {
    const fill = $('loader-fill');
    const label = $('loader-text');
    if (fill) fill.style.width = Math.round(clamp(p, 0, 1) * 100) + '%';
    if (label && text) label.textContent = text;
  }

  async initWorld(config, save) {
    this.disposeWorld();
    const quality = config.quality || 'medium';

    this.setLoading(0.05, 'Построение магистрали…');
    await nextFrame();
    const line = new Line();

    this.setLoading(0.2, 'Создание неба и погоды…');
    await nextFrame();
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f16);
    const sky = new SkySystem(scene, this.renderer, quality, config.season, config.weather, config.hour);
    const terrain = new Terrain(scene, line, quality, config.season);
    terrain.maxBuilds = quality === 'low' || quality === 'medium' ? 1 : 2;

    this.setLoading(0.34, 'Прокладка рельсов…');
    await nextFrame();
    const track = new TrackManager(scene, line, terrain, quality);
    const stations = new StationManager(scene, line, terrain, quality);

    this.setLoading(0.48, 'Формирование состава…');
    await nextFrame();
    const traffic = new Traffic(scene, line, {
      quality,
      audio: this.audio,
      onHorn: ai => {
        if (ai && ai.kind !== 'freight') this.audio.farHorn(ai.train.locoKind, 0.14);
      },
    });

    const fromIdx = STATION_INDEX[config.from] ?? 0;
    const toIdx = STATION_INDEX[config.to] ?? line.stations.length - 1;
    const fromSt = line.stations[fromIdx] || line.stations[0];
    const toSt = line.stations[toIdx] || line.stations[line.stations.length - 1];
    const dir = config.dir || (toIdx >= fromIdx ? 1 : -1);
    const startS = Number.isFinite(save?.s)
      ? save.s
      : clamp(fromSt.s + dir * 40, 10, line.totalLength - 10);

    const player = new Train(line, {
      locoKind: config.locoKind,
      livery: config.livery,
      cars: config.cars,
      dir,
      s: startS,
    }, { isPlayer: true, side: 1, lightsOn: true });
    player.dir = dir;
    player.s = startS;
    scene.add(player.group);

    this.setLoading(0.6, 'Загрузка окружения…');
    await nextFrame();

    const world = {
      scene, line, terrain, track, stations, traffic, sky, player,
      config, fromSt, toSt, toS: toSt.s, startS, dir,
      startHour: config.hour,
      hours: config.hour,
      elapsedHours: 0,
      odometer: 0,
      finished: false,
      lastDwell: 0,
      stationsPassed: 0,
    };
    this.world = world;
    this.camMode = save?.camMode && CAM_MODES.includes(save.camMode) ? save.camMode : 'cab';
    this.settings.timeScale = save?.timeScale || config.timeScale || this.settings.timeScale || 1;
    const tsSelect = $('time-scale-select');
    if (tsSelect) tsSelect.value = String(this.settings.timeScale);

    track.getAspect = s => traffic.getAspect(s, player.dir);

    // restore saved state before the first visual update
    if (save) {
      player.s = clamp(save.s, 5, line.totalLength - 5);
      player.speed = save.speed || 0;
      player.throttle = clamp(save.throttle || 0, 0, 1);
      player.brake = clamp(save.brake || 0, 0, 1);
      player.brakeApplied = player.brake;
      player.lightsOn = save.lightsOn !== false;
      player.doorsTarget = save.doors || 0;
      player.doorsOpen = player.doorsTarget;
      world.hours = Number.isFinite(save.hours) ? save.hours : config.hour;
      world.elapsedHours = save.elapsedHours || 0;
      world.odometer = save.odometer || 0;
      world.finished = !!save.finished;
      world.startS = save.startS ?? startS;
    }

    const head = player.headPosition(new THREE.Vector3());
    player.updateVisual(0.016, 0, sky.isNight);
    player.group.updateMatrixWorld(true);

    this.setLoading(0.72, 'Подготовка рельефа…');
    await nextFrame();
    terrain.update(head.x, head.z, true);
    track.rebuildFurniture(player.s);
    track.update(player.s, 0.016);

    this.setLoading(0.86, 'Расстановка станций…');
    await nextFrame();
    stations.update(player.s, 0.016, null);
    stations.setNight(sky.isNight);
    this._night = sky.isNight;

    this.setLoading(0.93, 'Расчёт расписания…');
    await nextFrame();
    this.buildSchedule();
    this.computeMapBounds();

    // initial camera
    this.updateCamera(0.016);
    sky.update(0.016, this.camera.position);
    this._lastHud = 0;
    this._autosave = 0;
    this.currentStationId = null;
    this.dwellEnd = 0;
    this._dwellAnnounced = false;
    this._limitWarn = 0;
    this.updateHud(0.016, true);

    this.setLoading(1, 'Готово');
    await delay(260);
  }

  disposeWorld() {
    const w = this.world;
    if (!w) return;
    try {
      for (const ai of w.traffic.ais.slice()) w.traffic._removeAI(ai);
    } catch (e) { /* ignore */ }
    try {
      w.scene.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.isInstancedMesh && o.dispose) o.dispose();
      });
    } catch (e) { /* ignore */ }
    this.world = null;
  }

  buildSchedule() {
    const w = this.world;
    const fromIdx = STATION_INDEX[w.config.from] ?? 0;
    const toIdx = STATION_INDEX[w.config.to] ?? w.line.stations.length - 1;
    const dir = w.dir;
    const avg = w.player.locoKind === 'ep1m' ? 82 : w.player.locoKind === 'ed9m' ? 58 : 54;
    const rows = [];
    let t = w.startHour * 3600;
    let prevS = w.fromSt.s;
    for (let i = fromIdx; ; i += dir) {
      const st = w.line.stations[i];
      if (!st) break;
      const dist = Math.abs(st.s - prevS);
      if (rows.length) t += dist / (avg / 3.6);
      const dwell = (st.def.dwell || 1) * 60;
      rows.push({ station: st, arr: t, dep: t + (rows.length ? dwell : 0), dwell });
      t += rows.length ? dwell : 0;
      prevS = st.s;
      if (i === toIdx) break;
      if (i < 0 || i >= w.line.stations.length) break;
    }
    this.schedule = rows;
  }

  computeMapBounds() {
    const w = this.world;
    const l = w.line;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < l.n; i += 12) {
      if (l.px[i] < minX) minX = l.px[i];
      if (l.px[i] > maxX) maxX = l.px[i];
      if (l.pz[i] < minZ) minZ = l.pz[i];
      if (l.pz[i] > maxZ) maxZ = l.pz[i];
    }
    w.mapBounds = { minX, maxX, minZ, maxZ };
  }

  // ------------------------------------------------------------------ simulation
  updateGame(dt) {
    const w = this.world;
    if (!w) return;

    if (!this.paused) {
      this.applyKeyInput(dt);
      const p = w.player;
      const sample = w.line.sample(p.s, {});
      const grade = w.line.gradeAt(p.s);
      p.updatePhysics(dt, grade, sample.curv);

      if ((p.s <= 0.6 && p.speed < 0) || (p.s >= w.line.totalLength - 0.6 && p.speed > 0)) p.speed = 0;

      w.elapsedHours += dt * this.settings.timeScale / 3600;
      w.hours = w.startHour + w.elapsedHours;
      w.odometer += Math.abs(p.speed) * dt;

      p.updateVisual(dt, w.elapsedHours * 3600, w.sky.isNight);
      p.group.updateMatrixWorld(true);

      w.traffic.update(dt, p.s, p.dir, p, w.elapsedHours * 3600);
      for (const ai of w.traffic.ais) ai.train.updateVisual(dt, w.elapsedHours * 3600, w.sky.isNight);

      const head = p.headPosition(new THREE.Vector3());
      w.terrain.update(head.x, head.z);
      w.track.update(p.s, dt);
      const boarding = this.boardingStation ? this.boardingStation.def.id : null;
      w.stations.update(p.s, dt, boarding);
      if (w.sky.isNight !== this._night) {
        this._night = w.sky.isNight;
        w.stations.setNight(this._night);
      }

      this.updateStationLogic(dt);
      this.checkCompletion();

      this._autosave += dt;
      if (this._autosave > 30) {
        this._autosave = 0;
        this.saveGame(true);
      }
    }

    this.updateCamera(dt);
    w.sky.update(dt, this.camera.position);
    this.updateAudio(dt);
    this.updateHud(dt);

    if (this._scheduleT > 0) {
      this._scheduleT -= dt;
      if (this._scheduleT <= 0 && !$('schedule-panel').classList.contains('hidden')) this.renderSchedule();
    }
  }

  applyKeyInput(dt) {
    const w = this.world;
    if (!w) return;
    const p = w.player;
    const k = this.keys;
    const accel = k.has('ShiftLeft') || k.has('ShiftRight') ? 1.15 : 0.55;

    if (k.has('KeyW') || k.has('ArrowUp')) p.throttle = clamp(p.throttle + dt * accel, 0, 1);
    if (k.has('KeyQ') || k.has('ArrowDown')) p.throttle = clamp(p.throttle - dt * 0.7, 0, 1);
    if (k.has('KeyS')) p.brake = clamp(p.brake + dt * 0.7, 0, 1);
    if (k.has('KeyZ')) p.brake = clamp(p.brake - dt * 0.7, 0, 1);
    if (k.has('Space')) p.brake = 1;
  }

  // ------------------------------------------------------------------ input
  bindGlobalInput() {
    this.raycaster = new THREE.Raycaster();
    const blocked = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab']);
    const isField = t => t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA');

    window.addEventListener('keydown', e => {
      if (blocked.has(e.code)) e.preventDefault();
      if (isField(e.target) && e.code !== 'Tab') return;
      if (this.state !== 'game') {
        if (e.code === 'Escape') this.closePanels();
        return;
      }
      this.keys.add(e.code);
      if (e.repeat) return;
      this.handleActionKey(e.code);
    });

    window.addEventListener('keyup', e => {
      this.keys.delete(e.code);
      if (e.code === 'KeyH') this.hornStop();
    });

    window.addEventListener('blur', () => {
      this.keys.clear();
      this.hornStop();
    });

    // camera look / free orbit
    this.canvas.addEventListener('pointerdown', e => {
      if (this.state !== 'game') return;
      this._pointer = { x: e.clientX, y: e.clientY, id: e.pointerId };
      this._pointerMoved = 0;
      try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });

    window.addEventListener('pointermove', e => {
      if (!this._pointer) {
        if (this.camMode === 'cab' && this.state === 'game') this.updateCabTooltip(e);
        return;
      }
      const dx = e.clientX - this._pointer.x;
      const dy = e.clientY - this._pointer.y;
      this._pointerMoved += Math.abs(dx) + Math.abs(dy);
      this._pointer.x = e.clientX;
      this._pointer.y = e.clientY;
      const sens = this.settings.camSensitivity || 1;
      if (this.camMode === 'free') {
        this.freeYaw -= dx * 0.004 * sens;
        this.freePitch = clamp(this.freePitch + dy * 0.003 * sens, 0.04, 1.4);
      } else {
        this.lookYaw = clamp(this.lookYaw - dx * 0.0035 * sens, -1.45, 1.45);
        this.lookPitch = clamp(this.lookPitch - dy * 0.0025 * sens, -0.55, 0.55);
      }
      if (this.camMode === 'cab') this.updateCabTooltip(e);
    });

    window.addEventListener('pointerup', e => {
      if (!this._pointer) return;
      const wasClick = this._pointerMoved < 7;
      this._pointer = null;
      if (wasClick && this.camMode === 'cab' && this.state === 'game') this.handleCabClick(e);
      const tip = $('cab-tooltip');
      if (tip) tip.classList.remove('show');
    });

    this.canvas.addEventListener('wheel', e => {
      if (this.state !== 'game') return;
      if (this.camMode === 'free') {
        e.preventDefault();
        this.freeDist = clamp(this.freeDist * Math.exp(e.deltaY * 0.0012), 12, 320);
      }
    }, { passive: false });

    // mobile look joystick
    const joy = $('touch-joystick');
    const stick = $('stick');
    if (joy && stick) {
      let joyId = null;
      const move = e => {
        const r = joy.getBoundingClientRect();
        let dx = e.clientX - (r.left + r.width / 2);
        let dy = e.clientY - (r.top + r.height / 2);
        const max = r.width * 0.32;
        const len = Math.hypot(dx, dy);
        if (len > max) { dx = dx / len * max; dy = dy / len * max; }
        this.joyX = dx / max;
        this.joyY = dy / max;
        stick.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      const end = () => {
        joyId = null;
        this.joyX = 0; this.joyY = 0;
        stick.style.transform = '';
      };
      joy.addEventListener('pointerdown', e => {
        e.stopPropagation();
        joyId = e.pointerId;
        try { joy.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        move(e);
      });
      joy.addEventListener('pointermove', e => { if (joyId === e.pointerId) move(e); });
      joy.addEventListener('pointerup', end);
      joy.addEventListener('pointercancel', end);
    }

    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 200));
    window.addEventListener('pointerdown', () => this.audio.resume(), { once: true });
  }

  handleActionKey(code) {
    switch (code) {
      case 'KeyC': this.cycleCamera(); break;
      case 'KeyH': this.hornStart(); break;
      case 'KeyL': this.toggleLights(); break;
      case 'KeyN': this.toggleWipers(); break;
      case 'KeyT': this.toggleDoors(); break;
      case 'KeyM': this.togglePanel('map-panel'); break;
      case 'Tab': this.togglePanel('schedule-panel'); break;
      case 'KeyP': case 'Escape': this.togglePanel('pause-panel'); break;
      case 'KeyA': this.setDirection(-1); break;
      case 'KeyD': this.setDirection(1); break;
      case 'KeyB': case 'Space': this.playerEmergencyBrake(); break;
      default: break;
    }
  }

  setDirection(d) {
    const w = this.world;
    if (!w) return;
    if (Math.abs(w.player.speed) > 0.6) { this.toast('Реверс возможен только на стоянке'); return; }
    if (w.player.dir === d) return;
    w.player.dir = d;
    w.player.reverser = d;
    w.dir = d;
    w.player.speed = 0;
    this.toast(d > 0 ? 'Реверс: вперёд' : 'Реверс: назад');
    this.audio.relay();
  }

  playerEmergencyBrake() {
    const w = this.world;
    if (!w) return;
    w.player.brake = 1;
    w.player.throttle = 0;
    this.toast('Экстренное торможение');
    this.audio.relay();
  }

  cycleCamera() {
    const i = CAM_MODES.indexOf(this.camMode);
    this.setCameraMode(CAM_MODES[(i + 1) % CAM_MODES.length]);
  }

  setCameraMode(mode) {
    if (!CAM_MODES.includes(mode)) return;
    this.camMode = mode;
    this.lookYaw = 0;
    this.lookPitch = 0;
    this._camInit = false;
    if (mode === 'cab') {
      this.showCabHint();
    } else {
      const hint = $('interact-hint');
      if (hint) hint.classList.remove('show');
      clearTimeout(this._cabHintTimer);
    }
    const w = this.world;
    if (mode === 'free' && w) this.freeYaw = w.player.getHeading() + Math.PI;
    const names = { cab: 'Кабина', nose: 'Локомотив', side: 'Сбоку', chase: 'Снаружи', free: 'Свободная камера' };
    this.toast('Камера: ' + names[mode]);
    for (const b of document.querySelectorAll('#cam-modes button')) b.classList.toggle('active', b.dataset.cam === mode);
    this.audio.setCabin(mode === 'cab');
  }

  toggleLights() {
    const w = this.world;
    if (!w) return;
    const p = w.player;
    p.lightsOn = !p.lightsOn;
    p._lightsDirty = true;
    p._lightsNight = null;
    if (p.cab) p.cab.setButton('lights', p.lightsOn);
    $('btn-lights').classList.toggle('on', p.lightsOn);
    this.audio.relay();
    this.toast(p.lightsOn ? 'Прожектор включён' : 'Прожектор выключен');
  }

  toggleWipers() {
    const w = this.world;
    if (!w) return;
    this.wipersOn = !this.wipersOn;
    w.player.cab?.setWipers(this.wipersOn);
    w.player.cab?.setButton('wipers', this.wipersOn);
    $('btn-wipers').classList.toggle('on', this.wipersOn);
    this.toast(this.wipersOn ? 'Стеклоочистители включены' : 'Стеклоочистители выключены');
  }

  toggleDoors() {
    const w = this.world;
    if (!w) return;
    const p = w.player;
    const near = w.line.stationAtS(p.s, 220);
    if (p.doorsTarget < 0.5) {
      if (!near || Math.abs(near.s - p.s) > 210 || Math.abs(p.speed) > 0.4) {
        this.toast('Двери открываются только на стоянке у платформы');
        return;
      }
      p.setDoors(true);
      this.audio.chime();
      this.showSubtitle('Двери открыты. Посадка пассажиров.');
    } else {
      p.setDoors(false);
      this.showSubtitle('Двери закрыты. Поезд готов к отправлению.');
    }
    $('btn-doors').classList.toggle('on', p.doorsTarget > 0.5);
  }

  hornStart() {
    if (!this.world) return;
    this.audio.startHorn(this.world.player.locoKind);
    $('btn-horn').classList.add('on');
  }

  hornStop() {
    this.audio.stopHorn();
    const b = $('btn-horn');
    if (b) b.classList.remove('on');
  }

  // ------------------------------------------------------------------ camera
  updateCamera(dt) {
    const w = this.world;
    if (!w) return;
    const p = w.player;
    p.group.updateMatrixWorld(true);
    // The cab interior is modelled separately from the exterior shell. In first-person
    // cab view the outer shell would otherwise fill the windscreen, so hide it.
    const shell = p.locoGroup.userData;
    const hideShell = this.camMode === 'cab';
    if (shell.bodyMesh) shell.bodyMesh.visible = !hideShell;
    if (shell.glassMesh) shell.glassMesh.visible = !hideShell;
    if (shell.decals) shell.decals.visible = !hideShell;
    const head = p.headPosition(new THREE.Vector3());
    const heading = p.getHeading();
    const fwd = new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading));
    const right = new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading));
    const speed = Math.abs(p.speed);
    const now = performance.now() * 0.001;
    const sens = this.settings.camSensitivity || 1;

    if (this.joyX || this.joyY) {
      if (this.camMode === 'free') {
        this.freeYaw -= this.joyX * dt * 1.8 * sens;
        this.freePitch = clamp(this.freePitch - this.joyY * dt * 1.1 * sens, 0.04, 1.4);
      } else {
        this.lookYaw = clamp(this.lookYaw - this.joyX * dt * 1.5 * sens, -1.45, 1.45);
        this.lookPitch = clamp(this.lookPitch - this.joyY * dt * 1.0 * sens, -0.55, 0.55);
      }
    }

    let fov = 62;
    const aspect = this.camera.aspect || 1;
    const portraitK = aspect < 1 ? clamp(0.62 / aspect, 1, 1.38) : 1;
    if (this.camMode === 'cab') {
      const eye = p.getCabEye(new THREE.Vector3());
      const shake = Math.min(1, speed / 34);
      eye.x += Math.sin(now * 4.3) * 0.0022 * shake;
      eye.y += Math.sin(now * 7.1) * 0.0018 * shake;
      this.camera.position.copy(eye);
      const yaw = heading + Math.PI + this.lookYaw;
      const pitch = -0.035 + this.lookPitch + Math.sin(now * 3.1) * 0.0014 * shake;
      this.camera.rotation.set(pitch, yaw, Math.sin(now * 2.3) * 0.0016 * shake, 'YXZ');
      fov = 70 * portraitK;
    } else if (this.camMode === 'nose') {
      this.camera.position.copy(head).addScaledVector(fwd, 1.3).add(new THREE.Vector3(0, 4.1, 0));
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(head.clone().addScaledVector(fwd, 240).add(new THREE.Vector3(0, 3.1, 0)));
      this.camera.rotateY(this.lookYaw);
      this.camera.rotateX(this.lookPitch);
      fov = 64 * portraitK;
    } else {
      let desired;
      const target = head.clone().add(new THREE.Vector3(0, 2.6, 0));
      if (this.camMode === 'chase') {
        // three-quarter front view of the locomotive with the consist trailing behind
        desired = head.clone().addScaledVector(fwd, 36).addScaledVector(right, 15).add(new THREE.Vector3(0, 10, 0));
        target.addScaledVector(fwd, -3);
        target.y = head.y + 2.2;
      } else if (this.camMode === 'side') {
        desired = head.clone().addScaledVector(fwd, -10).addScaledVector(right, 15).add(new THREE.Vector3(0, 6.5, 0));
        target.addScaledVector(fwd, -6);
      } else {
        const cp = Math.cos(this.freePitch);
        desired = head.clone().add(new THREE.Vector3(
          Math.sin(this.freeYaw) * cp,
          Math.sin(this.freePitch),
          Math.cos(this.freeYaw) * cp,
        ).multiplyScalar(this.freeDist)).add(new THREE.Vector3(0, 2.4, 0));
        target.addScaledVector(fwd, -this.freeDist * 0.25);
      }
      if (!this._camInit) this._camPos.copy(desired);
      this._camPos.lerp(desired, 1 - Math.exp(-dt * 5.5));
      this.camera.position.copy(this._camPos);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(target);
      fov = 52 * portraitK;
    }
    this._camInit = true;
    if (Math.abs(this.camera.fov - fov) > 0.1) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
  }

  showCabHint() {
    const el = $('interact-hint');
    if (!el) return;
    el.classList.add('show');
    clearTimeout(this._cabHintTimer);
    this._cabHintTimer = setTimeout(() => el.classList.remove('show'), 6500);
  }

  updateCabTooltip(e) {
    const w = this.world;
    const tip = $('cab-tooltip');
    if (!w || !w.player.cab || !tip) return;
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      -((e.clientY - r.top) / r.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(w.player.cab.interactables, true);
    if (hits.length && hits[0].object.userData.interactive) {
      tip.textContent = hits[0].object.userData.interactive.name;
      tip.style.left = e.clientX + 'px';
      tip.style.top = e.clientY + 'px';
      tip.classList.add('show');
    } else {
      tip.classList.remove('show');
    }
  }

  handleCabClick(e) {
    const w = this.world;
    if (!w || !w.player.cab) return;
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      -((e.clientY - r.top) / r.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(w.player.cab.interactables, true);
    if (!hits.length) return;
    const action = hits[0].object.userData.interactive?.action;
    if (action) this.cabAction(action);
  }

  cabAction(action) {
    const w = this.world;
    if (!w) return;
    const p = w.player;
    const cab = p.cab;
    switch (action) {
      case 'throttle':
        p.throttle = p.throttle >= 0.99 ? 0 : clamp(p.throttle + 0.25, 0, 1);
        cab?.setThrottle(p.throttle);
        this.audio.relay();
        break;
      case 'brake':
        p.brake = p.brake >= 0.99 ? 0 : clamp(p.brake + 0.25, 0, 1);
        cab?.setBrake(p.brake);
        this.audio.relay();
        break;
      case 'reverser':
        this.setDirection(p.dir > 0 ? -1 : 1);
        cab?.setReverser(p.dir);
        break;
      case 'lights': this.toggleLights(); break;
      case 'horn': this.hornStart(); setTimeout(() => this.hornStop(), 700); break;
      case 'wipers': this.toggleWipers(); break;
      case 'pantograph': {
        const next = p.pantograph > 0.5 ? 0 : 1;
        p.setPantograph(next);
        cab?.setButton('pantograph', next > 0.5);
        this.audio.relay();
        this.toast(next > 0.5 ? 'Пантограф поднят' : 'Пантограф опущен');
        break;
      }
      case 'cablight':
        if (cab) {
          cab.setCabLight(!cab.cabLightOn);
          this.toast(cab.cabLightOn ? 'Свет кабины включён' : 'Свет кабины выключен');
        }
        break;
      case 'radio':
        this.audio.radio();
        cab?.setButton('radio', true);
        setTimeout(() => cab?.setButton('radio', false), 900);
        break;
      default: break;
    }
  }

  // ------------------------------------------------------------------ stations / mission
  updateStationLogic(dt) {
    const w = this.world;
    const p = w.player;
    const near = w.line.stationAtS(p.s, 260);
    const stopped = Math.abs(p.speed) < 0.35;
    this.boardingStation = (stopped && near && Math.abs(near.s - p.s) < 175) ? near : null;

    if (near && Math.abs(near.s - p.s) < 260) {
      if (this.currentStationId !== near.def.id) {
        this.currentStationId = near.def.id;
        this.onStationEnter(near);
      }
    } else if (!near) {
      this.currentStationId = null;
    }

    const limit = w.line.speedLimitAt(p.s);
    if (Math.abs(p.speed) * 3.6 > limit + 4 && !this.paused) {
      this._limitWarn -= dt;
      if (this._limitWarn <= 0) {
        this._limitWarn = 9;
        this.toast(`Превышение скорости: ${Math.round(Math.abs(p.speed) * 3.6)} км/ч при ограничении ${limit} км/ч`);
      }
    }

    if (this.boardingStation && this.dwellEnd > 0) {
      if (w.hours >= this.dwellEnd && !this._dwellAnnounced) {
        this._dwellAnnounced = true;
        this.showAnnounce(`Стоянка на станции ${this.boardingStation.def.name} завершена. Можно отправляться.`, 4200);
        this.audio.chime();
      }
    }
    if (Math.abs(p.speed) > 1.5) this._dwellAnnounced = false;
  }

  onStationEnter(st) {
    const w = this.world;
    this.dwellEnd = w.hours + (st.def.dwell || 1) / 60;
    this._dwellAnnounced = false;
    w.stationsPassed++;
    this.audio.chime();
    let tierText = st.def.tier === 1 ? 'Конечная станция маршрута' : st.def.tier === 2 ? 'Крупный узел' : 'Станция';
    if (st.def.id === w.fromSt.def.id) tierText = 'Начальная станция маршрута';
    else if (st.def.id === w.toSt.def.id) tierText = 'Конечная станция маршрута';
    this.showAnnounce(`${st.def.name}. ${tierText}. Стоянка ${st.def.dwell || 1} мин.`, 6000);
    this.audio.speak(`Станция ${st.def.name}. Стоянка ${st.def.dwell || 1} минут`);
    this._scheduleT = 0.5;
    if (!this.schedulePanelOpen()) this.renderSchedule();
  }

  checkCompletion() {
    const w = this.world;
    if (w.finished) return;
    if (w.config.from === w.config.to) return;
    const travelled = Math.abs(w.player.s - w.startS);
    if (travelled < 300) return;
    const d = w.dir * (w.player.s - w.toS);
    // toS may sit a few centimetres beyond the sampled line end, so allow a small tolerance
    if (d >= -2.5 && (Math.abs(w.player.speed) < 1.6 || d > 140)) this.finishTrip();
  }

  finishTrip() {
    const w = this.world;
    if (!w || w.finished) return;
    w.finished = true;
    this.paused = true;
    this.audio.setPaused(true);
    this.saveGame(true);

    const km = w.odometer / 1000;
    const hours = w.elapsedHours;
    const avg = hours > 0.002 ? km / hours : 0;
    $('finish-title').textContent = `${w.fromSt.def.name.toUpperCase()} — ${w.toSt.def.name.toUpperCase()}`;
    $('finish-text').textContent = `Поезд ${w.player.locoDef.name} прибыл на станцию ${w.toSt.def.name}. Рейс выполнен.`;
    $('finish-stats').innerHTML = `
      <div><b>${formatKm(w.odometer)} км</b><span>Пройдено</span></div>
      <div><b>${formatDuration(hours)}</b><span>В пути</span></div>
      <div><b>${Math.round(avg)} км/ч</b><span>Средняя скорость</span></div>
      <div><b>${w.stationsPassed}</b><span>Станций</span></div>`;
    $('finish-modal').classList.remove('hidden');
    this.showAnnounce('Рейс завершён. Поезд прибыл на конечную станцию.', 6000);
    this.audio.chime();
  }

  finishContinue() {
    const w = this.world;
    $('finish-modal').classList.add('hidden');
    this.paused = false;
    this.audio.setPaused(false);
    if (w) {
      w.finished = true;
      this.toast('Свободное движение после прибытия');
    }
  }

  // ------------------------------------------------------------------ audio / hud
  updateAudio(dt) {
    const w = this.world;
    if (!w) return;
    const p = w.player;
    const near = w.traffic.nearestTrainInfo(p.s, p.dir);
    const sample = w.line.sample(p.s, {});
    this.audio.update(dt, {
      running: !this.paused && !w.finished,
      speed: p.speed,
      throttle: p.throttle,
      brake: p.brakeApplied,
      curvature: sample.curv,
      bridge: w.line.bridges.some(b => Math.abs(b.s - p.s) < b.width),
      rain: w.sky.weather.rain || 0,
      snow: w.sky.weather.snow || 0,
      wind: w.sky.weather.wind || 0,
      nearestTrainDist: near ? near.dist : null,
      nearestRel: near ? near.rel : 0,
      wipers: !!this.wipersOn,
    });
  }

  updateHud(dt, force = false) {
    const w = this.world;
    if (!w) return;
    this._hudT += dt;
    if (!force && this._hudT < 0.1) return;
    const hudDt = this._hudT;
    this._hudT = 0;

    const p = w.player;
    const kmh = Math.abs(p.speed) * 3.6;
    const limit = w.line.speedLimitAt(p.s);
    const aspect = w.traffic.getAspect(p.s, p.dir);

    $('speed-value').textContent = String(Math.round(kmh));
    const limEl = $('speed-limit');
    limEl.textContent = String(limit);
    limEl.classList.toggle('over', kmh > limit + 2);

    let stateText = 'СТОЯНКА';
    if (kmh > 1) stateText = p.brakeApplied > 0.06 ? 'ТОРМОЖЕНИЕ' : p.throttle > 0.03 ? 'ТЯГА' : 'ВЫБЕГ';
    if (kmh > limit + 2) stateText = 'ПРЕВЫШЕНИЕ';
    $('speed-state').textContent = stateText;

    const lights = document.querySelectorAll('.signal-lights i');
    if (lights.length === 3) {
      lights[0].classList.toggle('on', aspect === 'red');
      lights[1].classList.toggle('on', aspect === 'yellow');
      lights[2].classList.toggle('on', aspect === 'green');
    }
    $('signal-label').textContent = aspect === 'red' ? 'КРАСНЫЙ' : aspect === 'yellow' ? 'ЖЁЛТЫЙ' : 'ЗЕЛЁНЫЙ';

    const fromS = w.fromSt.s;
    const tripSpan = w.toSt.s - fromS;
    $('route-from').textContent = w.fromSt.def.name;
    $('route-to').textContent = w.toSt.def.name;
    const pct = tripSpan !== 0 ? clamp((p.s - fromS) / tripSpan, 0, 1) : clamp(p.s / w.line.totalLength, 0, 1);
    $('route-progress').style.width = (pct * 100).toFixed(2) + '%';
    $('route-marker').style.left = (pct * 100).toFixed(2) + '%';
    const tripLen = Math.abs(tripSpan) || w.line.totalLength;
    $('route-km').textContent = `${formatKm(clamp(Math.abs(p.s - fromS), 0, tripLen))} / ${formatKm(tripLen)} км`;

    const remaining = Math.abs(w.toS - p.s);
    const ahead = w.line.stationIndexAhead(p.s, p.dir) || w.toSt;
    const avg = w.player.locoKind === 'ep1m' ? 82 : w.player.locoKind === 'ed9m' ? 58 : 54;
    $('route-eta').textContent = remaining < 300 ? 'ПРИБЫТИЕ' : `~${formatDuration(remaining / (avg / 3.6) / 3600)}`;

    $('clock-time').textContent = formatClock(w.hours % 24);
    const dayOffset = Math.floor(w.hours / 24);
    const date = new Date(2026, 11, 19 + dayOffset);
    $('clock-date').textContent = `${date.getDate()} ${MONTHS_RU[date.getMonth()]}`;
    const wi = w.sky.getWeatherInfo();
    $('weather-icon').textContent = wi.icon;
    $('weather-temp').textContent = wi.temp;

    const mode = MODES[w.config.mode] || MODES.free;
    $('objective-title').textContent = mode.name;
    let objective = `Следуйте по маршруту ${w.fromSt.def.name} — ${w.toSt.def.name}`;
    if (ahead) objective = `Следующая остановка: ${ahead.def.name} · ${formatDistance(Math.abs(ahead.s - p.s))}`;
    if (w.config.mode === 'freight') objective = `Доставить состав: ${w.toSt.def.name} · ${formatDistance(remaining)}`;
    if (w.config.mode === 'suburban') objective = `Пригородный рейс · ${ahead ? ahead.def.name : w.toSt.def.name}`;
    $('objective-text').textContent = objective;

    const nextEl = $('next-stop');
    if (this.boardingStation && kmh < 1.2) {
      const left = Math.max(0, (this.dwellEnd - w.hours) * 60);
      nextEl.innerHTML = `СТОЯНКА · <b>${this.boardingStation.def.name}</b> · ${Math.ceil(left)} МИН`;
    } else if (ahead) {
      nextEl.innerHTML = `СЛЕДУЮЩАЯ · <b>${ahead.def.name}</b> · ${formatDistance(Math.abs(ahead.s - p.s))}`;
    }

    // levers
    $('throttle-fill').style.height = (p.throttle * 100).toFixed(1) + '%';
    $('throttle-knob').style.bottom = (p.throttle * 100).toFixed(1) + '%';
    $('throttle-value').textContent = String(Math.round(p.throttle * 100));
    $('brake-fill').style.height = (p.brake * 100).toFixed(1) + '%';
    $('brake-knob').style.bottom = (p.brake * 100).toFixed(1) + '%';
    $('brake-value').textContent = String(Math.round(p.brake * 100));
    $('btn-lights').classList.toggle('on', p.lightsOn);
    $('btn-doors').classList.toggle('on', p.doorsTarget > 0.5);
    $('btn-wipers').classList.toggle('on', !!this.wipersOn);

    if (p.cab) {
      p.cab.setThrottle(p.throttle);
      p.cab.setBrake(p.brake);
      p.cab.setReverser(p.dir);
      p.cab.update({
        speed: kmh,
        brakePipe: 5.0 + p.brakeApplied * 3.6,
        mainRes: 8.6,
        current: p.throttle * 1100,
        voltage: 3000,
        motorVoltage: p.throttle * 1900,
        next: ahead ? ahead.def.name : '—',
        dist: ahead ? formatDistance(Math.abs(ahead.s - p.s)) : '—',
        signal: aspect,
        throttle: p.throttle,
        brake: p.brake,
        clock: formatClock(w.hours % 24),
        km: formatKm(p.s) + ' км',
        loco: p.locoDef.name,
      }, hudDt);
    }
  }

  // ------------------------------------------------------------------ panels / map / schedule
  schedulePanelOpen() {
    return !$('schedule-panel').classList.contains('hidden');
  }

  closePanels() {
    for (const id of ['map-panel', 'schedule-panel', 'pause-panel', 'settings-panel']) {
      const el = $(id);
      if (el) el.classList.add('hidden');
    }
    this.paused = false;
    this.audio.setPaused(false);
  }

  togglePanel(id) {
    const el = $(id);
    if (!el) return;
    const open = el.classList.contains('hidden');
    this.closePanels();
    if (!open) return;
    el.classList.remove('hidden');
    if (id === 'pause-panel' || id === 'settings-panel') {
      this.paused = true;
      this.audio.setPaused(true);
      this.audio.stopHorn();
    }
    if (id === 'map-panel') {
      this.drawMap();
      const info = $('map-info');
      if (info) info.textContent = 'Нажмите на станцию, чтобы увидеть информацию';
    }
    if (id === 'schedule-panel') this.renderSchedule();
  }

  renderSchedule() {
    const w = this.world;
    const list = $('schedule-list');
    if (!w || !list || !this.schedule) return;
    let nextIdx = -1;
    for (let i = 0; i < this.schedule.length; i++) {
      if (w.dir * (w.player.s - this.schedule[i].station.s) < 0) { nextIdx = i; break; }
    }
    const nowSec = w.hours * 3600;
    list.innerHTML = this.schedule.map((row, i) => {
      const passed = w.dir * (w.player.s - row.station.s) > 0;
      const late = !passed && nowSec > row.arr + 90;
      const cls = ['schedule-row'];
      if (passed) cls.push('passed');
      if (i === nextIdx) cls.push('next');
      const dwellMin = Math.round(row.dwell / 60);
      return `<div class="${cls.join(' ')}">
        <div class="st-name"><i></i><b>${row.station.def.name}</b></div>
        <span class="${late ? 'late' : ''}">${formatClock(row.arr / 3600)}</span>
        <span>${formatClock(row.dep / 3600)}</span>
        <span>${dwellMin ? dwellMin + ' мин' : '—'}</span>
      </div>`;
    }).join('');
  }

  drawMap() {
    const w = this.world;
    const canvas = $('map-canvas');
    if (!w || !canvas || !w.mapBounds) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = rect.width, H = rect.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#070b10';
    ctx.fillRect(0, 0, W, H);

    const b = w.mapBounds;
    const pad = 28;
    const bw = Math.max(1, b.maxX - b.minX);
    const bh = Math.max(1, b.maxZ - b.minZ);
    const scale = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh);
    const ox = (W - bw * scale) / 2 - b.minX * scale;
    const oy = (H - bh * scale) / 2 - b.minZ * scale;
    const px = x => ox + x * scale;
    const py = z => oy + z * scale;
    this._mapTransform = { scale, ox, oy };

    // faint grid
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 42) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 42) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // full route
    const l = w.line;
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#566575';
    ctx.beginPath();
    for (let i = 0; i < l.n; i += 10) {
      const X = px(l.px[i]), Y = py(l.pz[i]);
      if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke();

    // travelled portion
    const iStart = l.indexAtS(w.startS);
    const iNow = l.indexAtS(w.player.s);
    const lo = Math.min(iStart, iNow), hi = Math.max(iStart, iNow);
    ctx.strokeStyle = '#e0364a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = lo; i <= hi; i += 6) {
      const X = px(l.px[i]), Y = py(l.pz[i]);
      if (i === lo) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
    }
    ctx.stroke();

    // stations
    for (const st of l.stations) {
      const X = px(st.x), Y = py(st.z);
      const r = st.def.tier === 1 ? 4.6 : st.def.tier === 2 ? 3.4 : 2.2;
      ctx.beginPath();
      ctx.arc(X, Y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#f4c65a';
      ctx.fill();
      if (st.def.tier <= 2) {
        ctx.fillStyle = 'rgba(220,228,236,0.82)';
        ctx.font = '9px Inter, Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(st.def.name, X + 7, Y + 3);
      }
    }

    // AI trains
    for (const ai of w.traffic.ais) {
      const p = l.sample(ai.train.s, {});
      ctx.beginPath();
      ctx.arc(px(p.x), py(p.z), 2.6, 0, Math.PI * 2);
      ctx.fillStyle = '#5aa9ff';
      ctx.fill();
    }

    // player
    const pp = l.sample(w.player.s, {});
    const X = px(pp.x), Y = py(pp.z);
    ctx.beginPath();
    ctx.arc(X, Y, 8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,59,59,0.22)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(X, Y, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ff3b3b';
    ctx.fill();
  }

  bindMapClick() {
    const canvas = $('map-canvas');
    if (!canvas) return;
    canvas.addEventListener('pointerdown', e => {
      const w = this.world;
      if (!w || !this._mapTransform) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const t = this._mapTransform;
      let best = null, bd = 22;
      for (const st of w.line.stations) {
        const sx = t.ox + st.x * t.scale;
        const sy = t.oy + st.z * t.scale;
        const d = Math.hypot(sx - x, sy - y);
        if (d < bd) { bd = d; best = st; }
      }
      if (best) {
        const info = $('map-info');
        const dist = Math.abs(best.s - w.player.s);
        info.innerHTML = `<b>${best.def.name}</b> · ${best.def.region} · ${formatKm(best.s)} км от Мурманска · ${formatDistance(dist)} от поезда<br><span style="color:#8d97a4">${best.def.desc}</span>`;
      }
    });
  }

  // ------------------------------------------------------------------ UI bindings
  bindHud() {
    const on = (id, ev, fn) => {
      const el = $(id);
      if (el) el.addEventListener(ev, fn);
    };

    on('btn-map', 'click', () => this.togglePanel('map-panel'));
    on('btn-schedule', 'click', () => this.togglePanel('schedule-panel'));
    on('btn-pause', 'click', () => this.togglePanel('pause-panel'));
    on('btn-resume', 'click', () => this.closePanels());
    on('btn-save', 'click', () => {
      this.saveGame(false);
      const info = $('pause-info');
      if (info) info.textContent = `Сохранено · ${formatKm(this.world?.player.s || 0)} км · ${formatClock((this.world?.hours || 0) % 24)}`;
    });
    on('btn-settings', 'click', () => this.togglePanel('settings-panel'));
    on('btn-quit', 'click', () => {
      this.saveGame(true);
      this.toMenu();
    });

    on('btn-cam', 'click', () => this.cycleCamera());
    for (const b of document.querySelectorAll('#cam-modes button')) {
      b.addEventListener('click', () => this.setCameraMode(b.dataset.cam));
    }

    const horn = $('btn-horn');
    if (horn) {
      horn.addEventListener('pointerdown', e => { e.stopPropagation(); this.hornStart(); });
      horn.addEventListener('pointerup', () => this.hornStop());
      horn.addEventListener('pointerleave', () => this.hornStop());
      horn.addEventListener('pointercancel', () => this.hornStop());
    }

    on('btn-lights', 'click', () => this.toggleLights());
    on('btn-wipers', 'click', () => this.toggleWipers());
    on('btn-doors', 'click', () => this.toggleDoors());

    on('btn-finish-menu', 'click', () => this.toMenu());
    on('btn-finish-continue', 'click', () => this.finishContinue());

    for (const b of document.querySelectorAll('[data-close]')) {
      b.addEventListener('click', () => this.closePanels());
    }

    on('time-scale-select', 'change', e => {
      this.settings.timeScale = Number(e.target.value) || 1;
      this.saveSettings();
      this.toast(`Скорость времени ×${this.settings.timeScale}`);
    });
    on('game-quality-select', 'change', e => {
      this.settings.quality = e.target.value;
      this.saveSettings();
      this.applyQuality();
      this.toast('Графика: ' + e.target.value);
    });
    on('cam-sensitivity', 'input', e => {
      this.settings.camSensitivity = Number(e.target.value) || 1;
      this.saveSettings();
    });
    on('volume-range', 'input', e => {
      this.settings.volume = Number(e.target.value);
      this.audio.setVolume(this.settings.volume);
      this.saveSettings();
    });
    on('btn-reset-layout', 'click', () => {
      this.lookYaw = 0;
      this.lookPitch = 0;
      this.freePitch = 0.34;
      this.freeDist = 52;
      this.toast('Расположение камеры и кнопок сброшено');
    });

    const sens = $('cam-sensitivity');
    if (sens) sens.value = String(this.settings.camSensitivity);
    const vol = $('volume-range');
    if (vol) vol.value = String(this.settings.volume);
    const qs = $('game-quality-select');
    if (qs) qs.value = this.settings.quality;

    // vertical lever drag
    const bindLever = (columnId, setter) => {
      const track = document.querySelector(`#${columnId} .lever-track`);
      if (!track) return;
      let active = false;
      const apply = e => {
        const r = track.getBoundingClientRect();
        const v = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
        setter(v);
      };
      track.addEventListener('pointerdown', e => {
        e.stopPropagation();
        active = true;
        try { track.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        apply(e);
      });
      track.addEventListener('pointermove', e => {
        if (!active) return;
        e.stopPropagation();
        apply(e);
      });
      const end = () => { active = false; };
      track.addEventListener('pointerup', end);
      track.addEventListener('pointercancel', end);
    };
    bindLever('throttle-column', v => {
      if (!this.world) return;
      this.world.player.throttle = v;
      this.world.player.cab?.setThrottle(v);
    });
    bindLever('brake-column', v => {
      if (!this.world) return;
      this.world.player.brake = v;
      this.world.player.cab?.setBrake(v);
    });

    this.bindMapClick();
  }

  bindMenuExtras() {
    const modal = $('menu-settings-modal');
    const open = $('btn-menu-settings');
    const close = $('btn-menu-settings-close');
    if (open) open.addEventListener('click', () => modal.classList.remove('hidden'));
    if (close) close.addEventListener('click', () => modal.classList.add('hidden'));
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) modal.classList.add('hidden'); });

    const mv = $('menu-volume-range');
    if (mv) {
      mv.value = String(this.settings.volume);
      mv.addEventListener('input', () => {
        this.settings.volume = Number(mv.value);
        this.audio.setVolume(this.settings.volume);
        this.saveSettings();
      });
    }
    const mq = $('menu-quality-select');
    if (mq) {
      mq.value = this.settings.quality;
      mq.addEventListener('change', () => {
        this.settings.quality = mq.value;
        this.menu.state.quality = mq.value;
        if (this.menu.el.quality) this.menu.el.quality.value = mq.value;
        this.saveSettings();
        this.toastMenu('Графика по умолчанию: ' + mq.value);
      });
    }
    const clear = $('btn-menu-clear-save');
    if (clear) clear.addEventListener('click', () => this.clearSave());

    const setupClose = $('btn-setup-close');
    if (setupClose) {
      setupClose.addEventListener('click', () => {
        const panel = $('setup-panel');
        if (panel) panel.classList.add('hidden');
      });
    }
  }

  applyQuality() {
    const q = this.settings.quality;
    const pr = Math.min(window.devicePixelRatio || 1, QUALITY_PIXEL[q] || 1.5);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (this.composer) {
      this.composer.setPixelRatio(pr);
      this.composer.setSize(window.innerWidth, window.innerHeight);
    }
    const w = this.world;
    if (!w) return;
    w.terrain.viewDist = QUALITY_DIST[q] || 2700;
    w.terrain.maxBuilds = q === 'low' || q === 'medium' ? 1 : 2;
    w.track.maxChunkBuilds = q === 'low' ? 1 : 2;
    w.traffic.maxAI = { low: 3, medium: 4, high: 5, ultra: 6 }[q] || 4;
  }

  toMenu() {
    this.state = 'menu';
    this.keys.clear();
    this.hornStop();
    this.closePanels();
    this.paused = false;
    this.audio.setPaused(true);
    this.disposeWorld();
    $('game').classList.add('hidden');
    $('finish-modal').classList.add('hidden');
    $('loading').classList.add('hidden');
    this.menu.el.menu.classList.remove('hidden');
    this.menu.preview.currentKey = '';
    this.menu.rebuildPreview();
    this.menu.resizePreview(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (this.composer) {
      this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.composer.setSize(window.innerWidth, window.innerHeight);
    }
    this.updateMenuSaveInfo();
    this.camMode = 'cab';
    this._camInit = false;
  }

  // ------------------------------------------------------------------ small UI helpers
  toast(text, ms = 3200) {
    const el = $('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  toastMenu(text, ms = 2800) {
    let el = $('menu-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'menu-toast';
      el.style.cssText = 'position:fixed;left:50%;bottom:34px;transform:translateX(-50%) translateY(8px);' +
        'background:rgba(8,12,17,.94);border:1px solid rgba(255,255,255,.16);border-left:3px solid #f4c65a;' +
        'padding:10px 18px;border-radius:8px;font-size:12px;color:#eef1f4;opacity:0;transition:.25s;z-index:80;pointer-events:none';
      document.getElementById('app').appendChild(el);
    }
    el.textContent = text;
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(this._menuToastTimer);
    this._menuToastTimer = setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(-50%) translateY(8px)';
    }, ms);
  }

  showAnnounce(text, ms = 5000) {
    const el = $('announce');
    const tx = $('announce-text');
    if (!el || !tx) return;
    tx.textContent = text;
    el.classList.add('show');
    clearTimeout(this._announceTimer);
    this._announceTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  showSubtitle(text, ms = 3600) {
    const el = $('subtitle');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this._subtitleTimer);
    this._subtitleTimer = setTimeout(() => el.classList.remove('show'), ms);
  }
}

function formatDuration(hours) {
  const totalMin = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h <= 0) return `${m} мин`;
  return `${h} ч ${m} мин`;
}

function boot() {
  try {
    window.__rzd = new App();
  } catch (err) {
    console.error('RZD simulator failed to boot', err);
    const label = document.getElementById('loader-text');
    if (label) label.textContent = 'Не удалось запустить WebGL: ' + (err && err.message ? err.message : err);
    const loading = document.getElementById('loading');
    if (loading) loading.classList.remove('hidden');
    const menu = document.getElementById('menu');
    if (menu) menu.classList.add('hidden');
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
