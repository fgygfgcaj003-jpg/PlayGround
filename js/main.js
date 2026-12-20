// Main entry: renderer, game loop, cab/chase cameras, mission logic and HUD.
import * as THREE from 'three';
import {
  Route, STATIONS, LINE_LENGTH, CROSSING_S, SIGNALS,
  limitAt, nextLimit, formatClock, timeToMinutes,
} from './route.js';
import { createMaterials, clamp, damp } from './assets.js';
import { World } from './world.js';
import { Train, CAR_LEN, CAR_PITCH } from './train.js';
import { GameAudio } from './audio.js';

// ------------------------------------------------------------------ dom
const $ = (id) => document.getElementById(id);
const canvas = $('game');
const loadingEl = $('loading');
const menuEl = $('menu');
const hudEl = $('hud');
const pauseEl = $('pause');
const resultsEl = $('results');
const loadStatus = $('load-status');
const loadTech = $('load-tech');
const toastsEl = $('toasts');
const overspeedEl = $('overspeed');
const rainOverlay = $('rain-overlay');

// ------------------------------------------------------------------ constants
const TIME_SCALE = 12;            // game seconds per real second
const DWELL_REQUIRED = 8;         // seconds of passenger exchange
const STATION_STOP_RADIUS = 26;   // metres from the station board
const MISS_DISTANCE = 52;         // metres past the station before it counts as missed
const BEST_KEY = 'er2_linia_best';

const CAMERA_MODES = [
  { id: 'cab', label: 'КАБИНА' },
  { id: 'chase', label: 'СНАРУЖИ' },
  { id: 'orbit', label: 'ОБЛЁТ' },
  { id: 'trackside', label: 'У ПУТИ' },
];

// ------------------------------------------------------------------ state
let renderer, scene, camera, route, M, world, train, audio;
let ready = false;
let phase = 'loading'; // loading | menu | running | paused | results
let elapsed = 0;
let lastTime = 0;
let hudAccum = 0;
let rain = false;
let camModeIndex = 0;
let camMode = 'cab';
let tracksideS = 0;
let lookYaw = 0;
let lookPitch = 0;
let dragging = false;
let dragX = 0;
let dragY = 0;
let hornHeld = false;
let muted = false;
let menuBest = 0;
let software = false;

const held = {
  throttleUp: false,
  throttleDown: false,
  brakeUp: false,
  brakeDown: false,
};

const signalCache = new Map();
const stationSignal = {};
for (const sig of SIGNALS) if (sig.station) stationSignal[sig.station] = sig.id;

const mission = {
  idx: 1,
  status: 'approach', // approach | stopped | dwell | served | missed
  statuses: new Map(),
  dwell: 0,
  ready: false,
  approachToast: false,
  earlyWarn: false,
  score: 0,
  violations: 0,
  servedCount: 1,
  missedCount: 0,
  bestStop: 0,
  overspeedTimer: 0,
  overspeedTick: 0,
  redPassed: new Set(),
  lastFrontS: 0,
  depotDeparted: false,
  finished: false,
  startedAt: 0,
  finalScore: 0,
  resultTimer: 0,
};

const camPos = new THREE.Vector3();
const camQuat = new THREE.Quaternion();
const camLook = new THREE.Vector3();
const camSmooth = new THREE.Vector3();
const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();
const tmpV3 = new THREE.Vector3();
const tmpQ = new THREE.Quaternion();

// ------------------------------------------------------------------ helpers
function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

function setLoad(text, tech) {
  if (loadStatus) loadStatus.textContent = text;
  if (tech && loadTech) loadTech.textContent = tech;
}

function toast(text, type = 'info', ms = 3200) {
  if (!toastsEl) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = text;
  toastsEl.appendChild(el);
  while (toastsEl.children.length > 4) toastsEl.firstElementChild.remove();
  setTimeout(() => el.classList.add('out'), ms);
  setTimeout(() => el.remove(), ms + 420);
}

function formatDuration(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function clamp01(v) { return Math.max(0, Math.min(1, v)); }

function currentStation() {
  return STATIONS[mission.idx] || null;
}

function setSignalCached(id, state) {
  if (!world) return;
  if (signalCache.get(id) === state) return;
  signalCache.set(id, state);
  world.setSignalState(id, state);
}

// ------------------------------------------------------------------ boot
async function boot() {
  setLoad('Прокладка маршрута…');
  await nextFrame();

  route = new Route(LINE_LENGTH);

  setLoad('Материалы, текстуры и подвижной состав…');
  await nextFrame();
  M = createMaterials();

  setLoad('Строительство станций, депо и посёлков…');
  await nextFrame();

  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xd7c1a4, 280, 1350);

  camera = new THREE.PerspectiveCamera(66, window.innerWidth / window.innerHeight, 0.08, 5200);
  camera.position.set(0, 20, 20);

  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !software,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, software ? 1 : 1.7));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = !software;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Detect software rasterisation early so the world can trim shadow maps.
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  software = software || /swiftshader|llvmpipe|software|mesa offscreen/i.test(gpuName);
  if (software) {
    renderer.shadowMap.enabled = false;
    renderer.setPixelRatio(1);
  }
  if (loadTech) {
    loadTech.textContent = software
      ? 'WebGL · программный рендеринг'
      : `WebGL · ${gpuName || 'аппаратное ускорение'}`;
  }

  setLoad('Укладка путей и монтаж контактной сети…');
  await nextFrame();

  world = new World(scene, route, M, { software });

  setLoad('Подготовка электропоезда ЭР2…');
  await nextFrame();

  train = new Train(scene, route, { frontS: STATIONS[0].s });
  train.brake = 0.42;
  train.throttle = 0;
  train.doorsOpen = true;
  train.update(0, 0);

  audio = new GameAudio();
  mission.statuses = new Map(STATIONS.map((st) => [st.id, 'pending']));
  mission.statuses.set(STATIONS[0].id, 'served');
  mission.lastFrontS = train.frontS;

  // Initial signals: station exits red, blocks green, work zone caution.
  for (const sig of world.signals) {
    if (sig.kind === 'block') setSignalCached(sig.id, 'green');
    else if (sig.kind === 'work') setSignalCached(sig.id, 'yellow');
    else setSignalCached(sig.id, 'red');
  }

  menuBest = Number(localStorage.getItem(BEST_KEY) || 0);
  updateMenuBest();
  if (loadTech) {
    $('menu-quality').textContent = software ? 'Программный WebGL' : 'Аппаратный WebGL';
  }

  // Place the menu camera before the first frame.
  phase = 'menu';
  ready = true;
  window.__game = {
    scene, camera, renderer, route, world, train, audio, mission,
    STATIONS, limitAt, formatClock,
    get phase() { return phase; },
    get elapsed() { return elapsed; },
    get camMode() { return camMode; },
    startGame, toggleDoors, toggleEmergency, cycleCamera, toggleRain, finishMission,
    setThrottle(v) { train.throttle = clamp(v, 0, 1); },
    setBrake(v) { train.brake = clamp(v, 0, 1); },
    teleport(s) { train.frontS = s; mission.lastFrontS = s; },
  };
  updateCamera(0.016, 0);
  loadingEl.classList.add('hidden');
  menuEl.classList.remove('hidden');
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

function updateMenuBest() {
  const el = $('menu-best');
  if (el) el.textContent = menuBest > 0 ? `Рекорд: ${menuBest}` : 'Рекорд: —';
}

// ------------------------------------------------------------------ input
function setHeld(name, value) {
  if (name in held) held[name] = value;
}

function action(name) {
  if (name === 'pause') { togglePause(); return; }
  if (name === 'mute') { toggleMute(); return; }
  if (name === 'camera') { cycleCamera(); return; }
  if (phase !== 'running') return;

  switch (name) {
    case 'doors': toggleDoors(); break;
    case 'lights': toggleLights(); break;
    case 'panto': togglePanto(); break;
    case 'emergency': toggleEmergency(); break;
    case 'horn': hornHeld ? releaseHorn() : pressHorn(); break;
    default: break;
  }
}

function pressHorn() {
  if (!audio) return;
  if (!hornHeld) {
    hornHeld = true;
    audio.horn(true);
    const btn = document.querySelector('[data-action="horn"]');
    if (btn) btn.classList.add('active');
  }
}

function releaseHorn() {
  hornHeld = false;
  if (audio) audio.horn(false);
  const btn = document.querySelector('[data-action="horn"]');
  if (btn) btn.classList.remove('active');
}

function toggleDoors() {
  if (!train) return;
  if (!train.doorsOpen) {
    if (Math.abs(train.speed) > 0.35) {
      toast('Двери заблокированы на ходу', 'bad');
      return;
    }
    train.doorsOpen = true;
    audio?.door();
    toast('Двери открыты', 'info', 1800);
  } else {
    train.doorsOpen = false;
    audio?.door();
    if (mission.status === 'dwell' && mission.dwell < 2) {
      toast('Слишком короткая стоянка — пассажиры не успели войти', 'warn');
    } else {
      toast('Двери закрыты', 'info', 1500);
    }
  }
}

function toggleLights() {
  train.lightsOn = !train.lightsOn;
  audio?.ui();
  toast(train.lightsOn ? 'Фары включены' : 'Фары выключены', 'info', 1400);
}

function togglePanto() {
  if (train.pantographUp && Math.abs(train.speed) > 0.3) {
    toast('Опускание пантографа на ходу заблокировано', 'bad');
    return;
  }
  train.pantographUp = !train.pantographUp;
  audio?.ui();
  toast(train.pantographUp ? 'Пантограф поднят' : 'Пантограф опущен', 'info', 1600);
}

function toggleEmergency() {
  train.emergency = !train.emergency;
  if (train.emergency) {
    train.throttle = 0;
    train.brake = 1;
    toast('АВАРИЙНЫЙ ТОРМОЗ', 'bad', 2200);
  } else {
    toast('Аварийный тормоз отпущен — снимите тормоз вручную', 'warn', 2400);
  }
}

function toggleMute() {
  if (!audio) return;
  muted = audio.toggleMute();
  toast(muted ? 'Звук выключен' : 'Звук включён', 'info', 1300);
  const btn = document.querySelector('.top-buttons [data-action="mute"]');
  if (btn) btn.textContent = muted ? '×' : '♪';
}

function cycleCamera() {
  camModeIndex = (camModeIndex + 1) % CAMERA_MODES.length;
  camMode = CAMERA_MODES[camModeIndex].id;
  const label = $('camera-label');
  if (label) label.textContent = `КАМЕРА: ${CAMERA_MODES[camModeIndex].label}`;
  toast(`Камера: ${CAMERA_MODES[camModeIndex].label.toLowerCase()}`, 'info', 1200);
  audio?.ui();
}

function toggleRain() {
  rain = !rain;
  world?.setRain(rain);
  rainOverlay?.classList.toggle('on', rain);
  if (scene?.fog) {
    scene.fog.color.setHex(rain ? 0x8f9b9b : 0xd7c1a4);
    scene.fog.near = rain ? 110 : 280;
    scene.fog.far = rain ? 900 : 1350;
  }
  toast(rain ? 'Начался дождь. Видимость ухудшилась.' : 'Дождь прекратился.', rain ? 'warn' : 'info', 2200);
}

function togglePause() {
  if (phase === 'running') {
    phase = 'paused';
    pauseEl.classList.remove('hidden');
    fillPauseStats();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  } else if (phase === 'paused') {
    phase = 'running';
    pauseEl.classList.add('hidden');
    lastTime = performance.now();
  }
}

function startGame() {
  if (phase !== 'menu') return;
  audio?.init();
  audio?.resume();
  audio?.chime();
  phase = 'running';
  mission.startedAt = elapsed;
  menuEl.classList.add('hidden');
  hudEl.classList.remove('hidden');
  camModeIndex = 0;
  camMode = 'cab';
  const label = $('camera-label');
  if (label) label.textContent = 'КАМЕРА: КАБИНА';
  toast('Смена началась. Закройте двери (O) и отправляйтесь.', 'good', 4200);
  lastTime = performance.now();
}

function restartGame() {
  location.reload();
}

// keyboard
window.addEventListener('keydown', (e) => {
  const code = e.code;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) e.preventDefault();
  if (e.repeat) return;

  if (code === 'Escape') {
    if (phase === 'running' || phase === 'paused') togglePause();
    return;
  }
  if (code === 'KeyM') { toggleMute(); return; }
  if (code === 'KeyC' && phase !== 'loading') { cycleCamera(); return; }
  if (phase !== 'running') return;

  switch (code) {
    case 'KeyW': held.throttleUp = true; break;
    case 'KeyS': held.throttleDown = true; break;
    case 'ArrowUp': held.brakeUp = true; break;
    case 'ArrowDown': held.brakeDown = true; break;
    case 'Space': toggleEmergency(); break;
    case 'KeyO': toggleDoors(); break;
    case 'KeyL': toggleLights(); break;
    case 'KeyP': togglePanto(); break;
    case 'KeyR': toggleRain(); break;
    case 'KeyH': pressHorn(); break;
    default: break;
  }
});

window.addEventListener('keyup', (e) => {
  switch (e.code) {
    case 'KeyW': held.throttleUp = false; break;
    case 'KeyS': held.throttleDown = false; break;
    case 'ArrowUp': held.brakeUp = false; break;
    case 'ArrowDown': held.brakeDown = false; break;
    case 'KeyH': releaseHorn(); break;
    default: break;
  }
});

window.addEventListener('blur', () => {
  held.throttleUp = held.throttleDown = held.brakeUp = held.brakeDown = false;
  releaseHorn();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && phase === 'running') togglePause();
});

// UI buttons (horn uses press-and-hold handlers below instead of click).
for (const btn of document.querySelectorAll('[data-action]')) {
  if (btn.dataset.action === 'horn') continue;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    action(btn.dataset.action);
  });
}

// Hold buttons (touch throttle/brake)
for (const btn of document.querySelectorAll('[data-hold]')) {
  // data-hold uses kebab-case (throttle-up); the held state uses camelCase (throttleUp).
  const name = btn.dataset.hold.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
  const down = (e) => {
    e.preventDefault();
    e.stopPropagation();
    btn.classList.add('active');
    setHeld(name, true);
    try { btn.setPointerCapture(e.pointerId); } catch {}
  };
  const up = (e) => {
    e.preventDefault();
    e.stopPropagation();
    btn.classList.remove('active');
    setHeld(name, false);
  };
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointercancel', up);
  btn.addEventListener('pointerleave', up);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Horn is press-and-hold
const hornButton = document.querySelector('[data-action="horn"]');
if (hornButton) {
  hornButton.addEventListener('pointerdown', (e) => { e.preventDefault(); pressHorn(); });
  hornButton.addEventListener('pointerup', (e) => { e.preventDefault(); releaseHorn(); });
  hornButton.addEventListener('pointercancel', releaseHorn);
  hornButton.addEventListener('pointerleave', releaseHorn);
}

$('btn-start')?.addEventListener('click', startGame);
$('btn-resume')?.addEventListener('click', togglePause);
$('btn-restart')?.addEventListener('click', restartGame);
$('btn-again')?.addEventListener('click', restartGame);

// Drag to look around from the cab (mouse or touch on the canvas).
canvas.addEventListener('pointerdown', (e) => {
  if (phase !== 'running' || camMode !== 'cab') return;
  dragging = true;
  dragX = e.clientX;
  dragY = e.clientY;
  try { canvas.setPointerCapture(e.pointerId); } catch {}
});
canvas.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragX;
  const dy = e.clientY - dragY;
  dragX = e.clientX;
  dragY = e.clientY;
  lookYaw = clamp(lookYaw - dx * 0.0024, -0.9, 0.9);
  lookPitch = clamp(lookPitch - dy * 0.0018, -0.5, 0.45);
});
const endDrag = () => { dragging = false; };
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('pointerleave', endDrag);

// ------------------------------------------------------------------ mission
function stationDistance() {
  const st = currentStation();
  if (!st) return 0;
  return Math.max(0, st.s - train.frontS);
}

function updateSignals() {
  if (!world) return;
  for (const st of STATIONS) {
    const id = stationSignal[st.id];
    if (!id) continue;
    const status = mission.statuses.get(st.id);
    let state = 'red';
    if (status === 'served') state = 'green';
    if (st.id === STATIONS[0].id) {
      // The depot starter signal only clears once the doors are closed.
      state = train.doorsOpen ? 'red' : 'green';
    }
    setSignalCached(id, state);
  }
  setSignalCached('sig-work', 'yellow');
}

function scoreStop(st, offset) {
  const accuracy = clamp01(1 - Math.abs(offset) / STATION_STOP_RADIUS);
  const accuracyPoints = Math.round(70 + accuracy * 130);
  const nowMin = elapsed / (60 / TIME_SCALE);
  const schedMin = timeToMinutes(st.sched);
  const diff = nowMin - schedMin;
  const punctuality = Math.max(0, Math.round(60 - Math.abs(diff) * 14));
  const points = accuracyPoints + punctuality;
  mission.score += points;
  mission.bestStop = Math.max(mission.bestStop, Math.round(accuracy * 100));
  toast(
    `Остановка «${st.name}» · точность ${Math.round(accuracy * 100)}% · +${points}`,
    accuracy > 0.55 ? 'good' : 'warn',
    4200,
  );
  audio?.chime();
  mission.accuracyPoints = accuracyPoints;
  mission.punctualityPoints = punctuality;
  mission.stopOffset = offset;
}

function arriveAtStation(st) {
  mission.status = 'stopped';
  mission.dwell = 0;
  mission.ready = false;
  mission.earlyWarn = false;
  mission.approachToast = false;
  scoreStop(st, train.frontS - st.s);
  if (train.doorsOpen) {
    mission.status = 'dwell';
    mission.dwell = 0;
    audio?.announce();
    toast(`Посадка пассажиров · ${st.name}`, 'info', 2600);
  } else {
    toast('Откройте двери (O) для посадки пассажиров', 'info', 3600);
  }
}

function missStation(st, reason = '') {
  mission.statuses.set(st.id, 'missed');
  mission.missedCount += 1;
  mission.violations += 1;
  mission.score -= 150;
  mission.idx += 1;
  mission.status = 'approach';
  mission.dwell = 0;
  mission.ready = false;
  mission.approachToast = false;
  mission.earlyWarn = false;
  const text = reason === 'doors'
    ? `Поезд ушёл со станции «${st.name}» без высадки · −150`
    : `Станция «${st.name}» пропущена · −150`;
  toast(text, 'bad', 4200);
  audio?.ui();
  if (mission.idx >= STATIONS.length) finishMission();
}

function serveStation(st) {
  mission.statuses.set(st.id, 'served');
  mission.servedCount += 1;
  const bonus = mission.dwell >= DWELL_REQUIRED ? 60 : 25;
  mission.score += bonus;
  toast(`Отправление · «${st.name}» · +${bonus}`, 'good', 3000);
  audio?.chime();
  mission.idx += 1;
  mission.status = 'approach';
  mission.dwell = 0;
  mission.ready = false;
  mission.approachToast = false;
  mission.earlyWarn = false;
  if (mission.idx >= STATIONS.length) finishMission();
}

function updateMission(dt) {
  if (mission.finished) return;
  const st = currentStation();
  if (!st) { finishMission(); return; }

  const d = train.frontS - st.s;
  const absSpeed = Math.abs(train.speed);
  const nowMin = elapsed / (60 / TIME_SCALE);

  if (!mission.depotDeparted && train.frontS > 260) mission.depotDeparted = true;

  if (mission.status === 'approach') {
    if (!mission.approachToast && d > -180 && d < -60) {
      mission.approachToast = true;
      const late = nowMin - timeToMinutes(st.sched);
      const punct = late > 2 ? ` · опоздание ${Math.round(late)} мин` : ' · по графику';
      toast(`Приближаемся: ${st.name}${punct}`, 'info', 3200);
    }
    if (absSpeed < 0.15 && Math.abs(d) <= STATION_STOP_RADIUS) {
      arriveAtStation(st);
    } else if (d > MISS_DISTANCE) {
      missStation(st);
    }
  } else if (mission.status === 'stopped') {
    if (train.doorsOpen) {
      mission.status = 'dwell';
      mission.dwell = 0;
      audio?.announce();
      toast(`Посадка пассажиров · ${st.name}`, 'info', 2600);
    } else if (d > 38) {
      missStation(st, 'doors');
    }
  } else if (mission.status === 'dwell') {
    if (train.doorsOpen) {
      if (absSpeed < 0.3) mission.dwell += dt;
      if (mission.dwell >= DWELL_REQUIRED && !mission.ready) {
        mission.ready = true;
        toast('Посадка окончена. Закройте двери (O) и отправляйтесь.', 'good', 3800);
        audio?.chime();
      }
    } else if (mission.dwell >= 1.5) {
      serveStation(st);
    } else if (!mission.earlyWarn) {
      mission.earlyWarn = true;
      toast('Слишком короткая стоянка. Откройте двери ещё раз.', 'warn', 3200);
    }
    if (d > 38 && train.doorsOpen) {
      missStation(st, 'doors');
    }
  }

  // Overspeed
  const limit = limitAt(train.frontS);
  const kmh = Math.abs(train.speed) * 3.6;
  if (kmh > limit + 3) {
    mission.overspeedTimer += dt;
    mission.overspeedTick += dt;
    mission.score -= dt * 4;
    if (mission.overspeedTick > 1.2) {
      mission.overspeedTick = 0;
      mission.violations += 0;
      toast(`Превышение скорости: ${Math.round(kmh)} км/ч при ограничении ${limit}`, 'bad', 2400);
    }
    overspeedEl.classList.remove('hidden');
  } else {
    mission.overspeedTimer = 0;
    mission.overspeedTick = 0;
    overspeedEl.classList.add('hidden');
  }

  // Red signal passed?
  for (const sig of world.signals) {
    if (sig.state !== 'red') continue;
    if (mission.redPassed.has(sig.id)) continue;
    if (mission.lastFrontS < sig.s && train.frontS >= sig.s) {
      mission.redPassed.add(sig.id);
      mission.violations += 1;
      mission.score -= 100;
      toast('Проезд запрещающего сигнала! −100', 'bad', 4200);
      audio?.ui();
    }
  }

  mission.lastFrontS = train.frontS;
}

function finishMission() {
  if (mission.finished) return;
  mission.finished = true;
  phase = 'results';
  train.throttle = 0;
  train.brake = 1;
  train.emergency = true;
  train.speed = 0;
  train.doorsOpen = false;
  mission.finalScore = Math.max(0, Math.round(mission.score));
  const prevBest = menuBest;
  const isRecord = mission.finalScore > prevBest;
  if (isRecord) {
    menuBest = mission.finalScore;
    localStorage.setItem(BEST_KEY, String(menuBest));
    updateMenuBest();
  }

  const totalTime = elapsed - mission.startedAt;
  $('final-score').textContent = String(mission.finalScore);
  $('final-time').textContent = formatDuration(totalTime);
  $('final-stops').textContent = `${mission.servedCount} / ${STATIONS.length}`;
  $('final-violations').textContent = String(mission.violations);
  $('final-best').textContent = `${mission.bestStop}%`;
  $('final-distance').textContent = `${Math.round(train.frontS)} м`;
  $('final-record').textContent = isRecord ? 'НОВЫЙ' : (menuBest > 0 ? String(menuBest) : '—');

  let rank = 'ТРЕБУЕТСЯ ПЕРЕПОДГОТОВКА';
  if (mission.finalScore >= 1200 && mission.violations === 0) rank = 'ЗНАК КАЧЕСТВА';
  else if (mission.finalScore >= 950) rank = 'ОТЛИЧНАЯ СМЕНА';
  else if (mission.finalScore >= 650) rank = 'РАБОЧАЯ СМЕНА';
  $('result-rank').textContent = rank;

  resultsEl.classList.remove('hidden');
  hudEl.classList.add('hidden');
  releaseHorn();
  audio?.chime();
}

function fillPauseStats() {
  $('pause-time').textContent = formatDuration(elapsed - mission.startedAt);
  $('pause-score').textContent = String(Math.max(0, Math.round(mission.score)));
  $('pause-stops').textContent = `${mission.servedCount} / ${STATIONS.length}`;
}

// ------------------------------------------------------------------ update
function updateInput(dt) {
  if (phase !== 'running') return;
  if (held.throttleUp) train.throttle = clamp(train.throttle + dt * 0.62, 0, 1);
  if (held.throttleDown) train.throttle = clamp(train.throttle - dt * 0.92, 0, 1);
  if (held.brakeUp) train.brake = clamp(train.brake + dt * 0.82, 0, 1);
  if (held.brakeDown) train.brake = clamp(train.brake - dt * 1.05, 0, 1);
  if (train.throttle < 0.004 || train.throttle > 0.996) train.throttle = Math.round(train.throttle);
  if (train.brake < 0.004 || train.brake > 0.996) train.brake = Math.round(train.brake);
}

function updateGame(dt, time) {
  // Sub-step input and train physics so motion stays real-time even at low frame rates.
  let remaining = dt;
  while (remaining > 1e-4 && phase === 'running') {
    const step = Math.min(0.05, remaining);
    updateInput(step);
    train.physics(step);
    remaining -= step;
  }
  train.update(dt, time);
  updateCamera(dt, time);
  world.update(dt, time, camera, train);
  updateSignals();
  updateMission(dt);

  audio?.update(dt, {
    speed: train.speed,
    throttle: train.throttle,
    brake: train.brake,
    doorsOpen: train.doorsOpen,
    pantographUp: train.pantographUp,
    rain,
    crossingActive: world.crossing.active,
    crossingDist: Math.abs(train.frontS - CROSSING_S),
  });

  hudAccum += dt;
  if (hudAccum > 0.09) {
    hudAccum = 0;
    updateHud();
  }
  drawSpeedo(Math.abs(train.speed) * 3.6, limitAt(train.frontS));
}

// ------------------------------------------------------------------ camera
function updateCamera(dt, time) {
  if (!camera || !train) return;
  camera.up.set(0, 1, 0);

  if (phase === 'menu') {
    const center = route.pointAt(112, 2, 2.6);
    const angle = time * 0.075 + 1.15;
    const radius = 54;
    camera.position.set(
      center.x + Math.cos(angle) * radius,
      17.5 + Math.sin(time * 0.17) * 1.6,
      center.z + Math.sin(angle) * radius,
    );
    camera.lookAt(center.x, 3.1, center.z);
    if (camera.fov !== 58) { camera.fov = 58; camera.updateProjectionMatrix(); }
    return;
  }

  if (phase === 'results') {
    const center = route.pointAt(train.frontS - 25, 0, 2.4);
    const angle = time * 0.12;
    camera.position.set(
      center.x + Math.cos(angle) * 38,
      14 + Math.sin(time * 0.23) * 2,
      center.z + Math.sin(angle) * 38,
    );
    camera.lookAt(center.x, 3.2, center.z);
    if (camera.fov !== 58) { camera.fov = 58; camera.updateProjectionMatrix(); }
    return;
  }

  if (phase === 'paused') return;

  const speedNorm = Math.min(1, Math.abs(train.speed) / 28);

  if (camMode === 'cab') {
    train.cabCamera(camPos, camQuat);
    const sway = Math.sin(time * 2.1) * 0.008 + Math.sin(time * 5.7) * 0.003;
    const bob = Math.sin(time * 1.7) * 0.006 + Math.sin(time * 4.9) * 0.002;
    camera.position.copy(camPos);
    camera.position.y += bob * (0.4 + speedNorm);
    camera.position.x += sway * (0.4 + speedNorm);
    camera.quaternion.copy(camQuat);
    camera.rotateY(lookYaw + Math.sin(time * 0.73) * 0.004);
    camera.rotateX(lookPitch + Math.sin(time * 1.13) * 0.003);
    camera.rotateZ(Math.sin(time * 1.31) * 0.0022 * (0.4 + speedNorm));
    if (!dragging) {
      lookYaw = damp(lookYaw, 0, 1.6, dt);
      lookPitch = damp(lookPitch, 0, 1.6, dt);
    }
    const fov = 64 + speedNorm * 7;
    if (Math.abs(camera.fov - fov) > 0.02) { camera.fov = damp(camera.fov, fov, 3, dt); camera.updateProjectionMatrix(); }
  } else if (camMode === 'chase') {
    const front = route.pointAt(train.frontS, 0, 0);
    const tangent = route.tangentAt(train.frontS, tmpV);
    const normal = route.normalAt(train.frontS, tmpV2);
    tmpV3.set(
      front.x - tangent.x * 30 + normal.x * 11,
      11.5,
      front.z - tangent.z * 30 + normal.z * 11,
    );
    camera.position.lerp(tmpV3, 1 - Math.exp(-3.2 * dt));
    camLook.set(front.x - tangent.x * 6, 3.2, front.z - tangent.z * 6);
    camSmooth.lerp(camLook, 1 - Math.exp(-5 * dt));
    camera.lookAt(camSmooth);
    if (Math.abs(camera.fov - 58) > 0.02) { camera.fov = damp(camera.fov, 58, 3, dt); camera.updateProjectionMatrix(); }
  } else if (camMode === 'orbit') {
    const center = route.pointAt(train.frontS - 26, 0, 2.6);
    const angle = time * 0.16 + 0.6;
    const radius = 40 + Math.sin(time * 0.09) * 4;
    camera.position.set(
      center.x + Math.cos(angle) * radius,
      15 + Math.sin(time * 0.19) * 2.5,
      center.z + Math.sin(angle) * radius,
    );
    camera.lookAt(center.x, 3.4, center.z);
    if (Math.abs(camera.fov - 56) > 0.02) { camera.fov = damp(camera.fov, 56, 3, dt); camera.updateProjectionMatrix(); }
  } else if (camMode === 'trackside') {
    if (tracksideS === 0 || train.frontS > tracksideS + 35 || train.frontS < tracksideS - 420) {
      tracksideS = train.frontS + 185;
    }
    const p = route.pointAt(tracksideS, 23, 7.2);
    camera.position.copy(p);
    const look = route.pointAt(train.frontS, 0, 2.8);
    camera.lookAt(look);
    if (Math.abs(camera.fov - 48) > 0.02) { camera.fov = damp(camera.fov, 48, 4, dt); camera.updateProjectionMatrix(); }
  }
}

// ------------------------------------------------------------------ HUD
function updateHud() {
  if (!train) return;
  const st = currentStation();
  const limit = limitAt(train.frontS);
  const kmh = Math.abs(train.speed) * 3.6;
  const nowMin = elapsed / (60 / TIME_SCALE);

  $('clock').textContent = formatClock(nowMin);
  $('weather').textContent = rain ? 'ДОЖДЬ' : 'ЯСНО';
  $('score').textContent = String(Math.max(0, Math.round(mission.score)));
  $('violations').textContent = String(mission.violations);
  $('speed-limit').textContent = String(limit);
  $('speed-digital').textContent = String(Math.round(kmh));
  $('mobile-speed-val').textContent = String(Math.round(kmh));
  const mobileLimit = $('mobile-limit-val');
  if (mobileLimit) {
    mobileLimit.textContent = `≤${limit}`;
    mobileLimit.classList.toggle('over', kmh > limit + 3);
  }
  $('throttle-val').textContent = `${Math.round(train.throttle * 100)}%`;
  $('brake-val').textContent = `${Math.round(train.brake * 100)}%`;
  $('throttle-fill').style.width = `${train.throttle * 100}%`;
  $('brake-fill').style.width = `${train.brake * 100}%`;
  $('progress-fill').style.width = `${clamp01(train.frontS / STATIONS[STATIONS.length - 1].s) * 100}%`;

  if (st) {
    $('next-name').textContent = st.name;
    $('next-dist').textContent = `${Math.round(stationDistance())} м`;
    $('next-sched').textContent = st.sched;
    $('next-state').textContent = stationStateLabel(st);
  } else {
    $('next-name').textContent = 'КОНЕЧНАЯ';
    $('next-dist').textContent = '0 м';
    $('next-sched').textContent = '—';
    $('next-state').textContent = 'СМЕНА ЗАВЕРШЕНА';
  }

  // signal ahead
  let sig = null;
  for (const s of world.signals) {
    if (s.s >= train.frontS - 2) { sig = s; break; }
  }
  if (!sig) sig = world.signals[world.signals.length - 1];
  if (sig) {
    const pill = $('signal-pill');
    pill.classList.remove('red', 'yellow', 'green');
    pill.classList.add(sig.state);
    const names = { red: 'КРАСНЫЙ', yellow: 'ЖЁЛТЫЙ', green: 'ЗЕЛЁНЫЙ' };
    $('signal-text').textContent = `СИГНАЛ: ${names[sig.state] || '—'}`;
    $('signal-dist').textContent = `${Math.max(0, Math.round(sig.s - train.frontS))} м`;
  }

  // state chips
  const doorsChip = $('doors-chip');
  doorsChip.textContent = train.doorsOpen ? 'ДВЕРИ: ОТКР' : 'ДВЕРИ: ЗАКР';
  doorsChip.className = `chip ${train.doorsOpen ? 'on' : ''}`;
  const pantoChip = $('panto-chip');
  pantoChip.textContent = train.pantographUp ? 'ПАНТОГРАФ: ВВЕРХ' : 'ПАНТОГРАФ: ВНИЗ';
  pantoChip.className = `chip ${train.pantographUp ? 'good' : 'bad'}`;
  const lightsChip = $('lights-chip');
  lightsChip.textContent = train.lightsOn ? 'ФАРЫ: ВКЛ' : 'ФАРЫ: ВЫКЛ';
  lightsChip.className = `chip ${train.lightsOn ? 'on' : ''}`;
  $('limit-chip').textContent = `V ДОП: ${limit}`;

  // objective
  const obj = $('objective');
  const objText = $('objective-text');
  obj.classList.remove('ready', 'bad');
  let text = '';
  if (mission.finished) {
    text = 'Смена завершена. Откройте итоги.';
  } else if (!mission.depotDeparted && mission.idx === 1) {
    if (train.doorsOpen) text = 'Закройте двери (O), затем отпустите тормоз (↓)';
    else if (train.brake > 0.03) text = 'Отпустите тормоз (↓) и наберите тягу (W)';
    else if (train.throttle < 0.06) text = 'Наберите тягу (W) и следуйте к станции ЗАВОДСКАЯ';
    else text = 'Следуйте до станции ЗАВОДСКАЯ · соблюдайте ограничение';
  } else if (st) {
    if (mission.status === 'approach') {
      if (kmh > limit + 3) {
        text = `Снизьте скорость до ${limit} км/ч`;
        obj.classList.add('bad');
      } else {
        text = `Следующая остановка: ${st.name} · ${Math.round(stationDistance())} м`;
      }
    } else if (mission.status === 'stopped') {
      text = `Остановка «${st.name}» · откройте двери (O)`;
      obj.classList.add('ready');
    } else if (mission.status === 'dwell') {
      if (train.doorsOpen && mission.dwell < DWELL_REQUIRED) {
        text = `Посадка пассажиров · ещё ${Math.max(0, Math.ceil(DWELL_REQUIRED - mission.dwell))} с`;
        obj.classList.add('ready');
      } else if (mission.ready) {
        text = 'Посадка окончена · закройте двери (O) и отправляйтесь';
        obj.classList.add('ready');
      } else {
        text = 'Откройте двери для посадки пассажиров (O)';
      }
    } else {
      text = `Следующая остановка: ${st.name}`;
    }
  } else {
    text = 'Смена завершена';
  }
  objText.textContent = text;

  // camera label
  const camLabel = $('camera-label');
  if (camLabel) camLabel.textContent = `КАМЕРА: ${CAMERA_MODES[camModeIndex].label}`;
}

function stationStateLabel(st) {
  if (mission.statuses.get(st.id) === 'missed') return 'ПРОПУЩЕНА';
  if (mission.statuses.get(st.id) === 'served') return 'ОБСЛУЖЕНА';
  if (mission.idx >= STATIONS.length) return 'КОНЕЧНАЯ';
  if (mission.status === 'approach') return 'ПРИБЛИЖЕНИЕ';
  if (mission.status === 'stopped') return 'ОСТАНОВКА';
  if (mission.status === 'dwell') {
    if (mission.ready) return 'ГОТОВ К ОТПРАВЛЕНИЮ';
    return `ПОСАДКА · ${Math.max(0, Math.ceil(DWELL_REQUIRED - mission.dwell))} с`;
  }
  return 'ПРИБЛИЖЕНИЕ';
}

// ------------------------------------------------------------------ speedometer
const speedoCanvas = $('speedo');
const speedoCtx = speedoCanvas?.getContext('2d');

function drawSpeedo(kmh, limit) {
  if (!speedoCtx) return;
  const c = speedoCtx;
  const W = 220, H = 220, cx = 110, cy = 112, R = 102;
  const a0 = Math.PI * 0.75;
  const a1 = Math.PI * 2.25;
  const max = 120;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W, H);

  // dial body
  c.save();
  c.translate(cx, cy);
  const grad = c.createRadialGradient(0, -12, 10, 0, 0, R);
  grad.addColorStop(0, 'rgba(42, 47, 38, 0.94)');
  grad.addColorStop(1, 'rgba(12, 15, 12, 0.94)');
  c.beginPath();
  c.arc(0, 0, R, 0, Math.PI * 2);
  c.fillStyle = grad;
  c.fill();
  c.lineWidth = 2;
  c.strokeStyle = 'rgba(238, 228, 204, 0.26)';
  c.stroke();
  c.beginPath();
  c.arc(0, 0, R - 7, 0, Math.PI * 2);
  c.lineWidth = 1;
  c.strokeStyle = 'rgba(238, 228, 204, 0.08)';
  c.stroke();

  // ticks
  for (let v = 0; v <= max; v += 5) {
    const t = v / max;
    const a = a0 + (a1 - a0) * t;
    const major = v % 20 === 0;
    const mid = v % 10 === 0;
    const r1 = major ? 76 : mid ? 82 : 87;
    const r2 = 94;
    c.beginPath();
    c.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
    c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
    c.lineWidth = major ? 2.6 : mid ? 1.6 : 1;
    c.strokeStyle = major ? 'rgba(238, 228, 204, 0.9)' : 'rgba(238, 228, 204, 0.36)';
    c.stroke();
    if (major) {
      c.fillStyle = 'rgba(238, 228, 204, 0.82)';
      c.font = 'bold 14px "Arial Narrow", Arial, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(String(v), Math.cos(a) * 62, Math.sin(a) * 62);
    }
  }

  // limit marker
  const lt = clamp01(limit / max);
  const la = a0 + (a1 - a0) * lt;
  c.beginPath();
  c.moveTo(Math.cos(la) * 72, Math.sin(la) * 72);
  c.lineTo(Math.cos(la) * 99, Math.sin(la) * 99);
  c.lineWidth = 3.5;
  c.strokeStyle = '#ef4b36';
  c.stroke();

  // speed arc
  const st = clamp01(kmh / max);
  if (st > 0.001) {
    c.beginPath();
    c.arc(0, 0, 69, a0, a0 + (a1 - a0) * st);
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.strokeStyle = kmh > limit + 3 ? '#ef4b36' : '#e2ae4d';
    c.stroke();
  }

  // needle
  const na = a0 + (a1 - a0) * st;
  c.save();
  c.rotate(na);
  c.beginPath();
  c.moveTo(-8, 0);
  c.lineTo(64, 0);
  c.lineWidth = 3;
  c.lineCap = 'round';
  c.strokeStyle = '#ef4b36';
  c.stroke();
  c.restore();

  c.beginPath();
  c.arc(0, 0, 5.5, 0, Math.PI * 2);
  c.fillStyle = '#eee4cc';
  c.fill();
  c.beginPath();
  c.arc(0, 0, 2.2, 0, Math.PI * 2);
  c.fillStyle = '#8f2a20';
  c.fill();
  c.restore();
}

// ------------------------------------------------------------------ loop
function loop(now) {
  requestAnimationFrame(loop);
  if (!ready) return;
  const raw = (now - lastTime) / 1000;
  lastTime = now;
  const dt = Math.min(0.2, Math.max(0.001, raw));
  const time = now / 1000;

  if (phase === 'running') {
    elapsed += dt;
    updateGame(dt, time);
  } else if (phase === 'menu' || phase === 'results') {
    train.update(dt, time);
    updateCamera(dt, time);
    world.update(dt * 0.8, time, camera, train);
  } else if (phase === 'paused') {
    // Keep the world gently alive behind the pause card.
    world.update(dt * 0.08, time, camera, train);
  }

  if (phase !== 'paused') {
    drawSpeedo(Math.abs(train.speed) * 3.6, limitAt(train.frontS));
  }
  renderer.render(scene, camera);
}

// ------------------------------------------------------------------ resize
function onResize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, software ? 1 : 1.7));
  renderer.setSize(w, h, false);
}
window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));

// ------------------------------------------------------------------ errors
window.addEventListener('error', (e) => {
  if (!ready) {
    setLoad(`Ошибка запуска: ${e.message}`);
    if (loadTech) loadTech.textContent = 'Проверьте консоль браузера';
  }
  console.error(e.error || e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  console.error(e.reason);
  if (!ready) setLoad(`Ошибка запуска: ${e.reason?.message || e.reason}`);
});

// ------------------------------------------------------------------ go
software = new URLSearchParams(location.search).has('software') ||
  /swiftshader|llvmpipe|software/i.test(navigator.userAgent);
boot().catch((err) => {
  console.error(err);
  setLoad(`Не удалось построить мир: ${err.message}`);
  if (loadTech) loadTech.textContent = 'Смотрите консоль браузера';
});
