import * as THREE from 'three';
import { Game } from './game.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const canvas = $('game');

// Software rasterizers (headless CI, VMs without GPU) get a lighter pipeline so the game stays playable.
// Detect before creating the main renderer so MSAA can be disabled there as well.
const SOFT_RE = /swiftshader|llvmpipe|software|basic render/i;
let LOW_FX = new URLSearchParams(location.search).has('lowfx');
try {
  const probe = document.createElement('canvas');
  const pgl = probe.getContext('webgl2') || probe.getContext('webgl');
  if (pgl) {
    const dbg = pgl.getExtension('WEBGL_debug_renderer_info');
    const name = dbg ? String(pgl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
    if (SOFT_RE.test(name)) LOW_FX = true;
    const lose = pgl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
  }
} catch {}

const renderer = new THREE.WebGLRenderer({ canvas, antialias: !LOW_FX, powerPreference: 'high-performance' });
renderer.setPixelRatio(LOW_FX ? 1 : Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.shadowMap.enabled = !LOW_FX;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 4200);
scene.add(camera);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight, false);
});

// ------------------------------------------------------------------ HUD helpers
const feedEl = $('feed'), toastEl = $('toast'), wastedEl = $('wasted');
const starsEl = $('stars');
starsEl.innerHTML = Array.from({ length: 6 }, () => '<i>★</i>').join('');
const starEls = [...starsEl.querySelectorAll('i')];
const FEED = [];
let toastTimer = 0;

function pushFeed(html, warn = false) {
  if (game && game.settings && game.settings.feed === false) return;
  const el = document.createElement('div');
  el.className = 'feed-item' + (warn ? ' warn' : '');
  el.innerHTML = html;
  feedEl.prepend(el);
  FEED.unshift({ el, t: 0 });
  while (FEED.length > 5) { const old = FEED.pop(); old.el.remove(); }
}
function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

const SETTINGS_KEY = 'liberty.settings.v1';
const DEFAULT_SETTINGS = { minimap: true, feed: true, shake: true, brief: true };
let settings = { ...DEFAULT_SETTINGS };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); } catch {}
function applySettings() {
  if (game) game.settings = { ...settings };
  const map = $('minimapWrap'); if (map) map.classList.toggle('hidden', !settings.minimap);
  const radio = $('radio'); if (radio) radio.classList.toggle('hidden', !settings.feed);
  const pairs = [['setMinimap', 'minimap'], ['setFeed', 'feed'], ['setShake', 'shake'], ['setBrief', 'brief']];
  for (const [id, key] of pairs) { const el = $(id); if (el) el.checked = !!settings[key]; }
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch {}
}

let game = null;
const hooks = {
  onFeed: pushFeed,
  onToast: showToast,
  onDamage: (amount) => {
    const f = $('damageFlash');
    f.classList.add('on');
    setTimeout(() => f.classList.remove('on'), 95);
  },
  onWasted: (title, sub) => {
    wastedEl.querySelector('b').textContent = title || 'WASTED';
    wastedEl.querySelector('span').textContent = sub || '';
    wastedEl.classList.remove('hidden');
    closeModals();
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  },
  onRespawn: () => { wastedEl.classList.add('hidden'); },
  onVehicle: (v) => {
    if (game && v && v.kind === 'car') game.player.plate = 'LS-' + Math.floor(1000 + Math.random() * 8999);
  },
  onCall911: () => { $('mapBlip').classList.remove('hidden'); },
  onCash: () => { refreshPhone(); },
  shake: (v) => { if (game && game.settings && game.settings.shake === false) return; if (game) { game.player.flash = Math.max(game.player.flash, Math.min(1, v)); } }
};

try {
  game = new Game(scene, hooks);
  game.camera = camera;
  game.syncCamera(0.016, true);
  applySettings();
} catch (err) {
  console.error(err);
  const box = $('loadError');
  box.textContent = 'Ошибка инициализации 3D-сцены: ' + (err && err.message ? err.message : err);
  box.classList.remove('hidden');
}

// ------------------------------------------------------------------ state
let started = false;
const keys = new Set();
let touch = { x: 0, y: 0, jump: false, brake: false, shoot: false, active: false };
let dragging = false, lastMX = 0, lastMY = 0;
let modalOpen = null; // 'phone' | 'help' | null
let activeInput = null;

function buildInput() {
  if (!started) return {};
  if (modalOpen) return {};
  const k = (c) => keys.has(c);
  const fwd = k('KeyW') || k('ArrowUp') || touch.y < -0.25;
  const back = k('KeyS') || k('ArrowDown') || touch.y > 0.25;
  const left = k('KeyA') || k('ArrowLeft') || touch.x < -0.3;
  const right = k('KeyD') || k('ArrowRight') || touch.x > 0.3;
  return {
    f: fwd, b: back, l: left, r: right,
    run: k('ShiftLeft') || k('ShiftRight'),
    jump: k('Space') || touch.jump,
    down: k('ControlLeft') || k('ControlRight') || k('KeyC') || touch.brake,
    brake: k('Space') || touch.brake
  };
}

function startGame() {
  if (started) return;
  started = true;
  $('startScreen').classList.add('hide');
  $('hud').classList.remove('hidden-ui');
  document.body.classList.add('playing');
  setTimeout(() => { $('startScreen').style.display = 'none'; }, 800);
  if (game) {
    game.camYaw = 0; game.camPitch = 0.18; game.syncCamera(0.016, true);
    pushFeed('<b>Добро пожаловать в Liberty Shores.</b> Вы у Центрального парка. Рядом такси — нажмите E, чтобы сесть.');
    pushFeed('<b>Патруль:</b> город на связи. P — телефон 911, G — выстрел, H — помощь.');
    const coarse = window.matchMedia?.('(pointer: coarse)').matches || window.innerWidth <= 720;
    showToast(coarse ? 'Джойстик — движение · E — сесть в транспорт · 911 — вызов' : 'WASD — движение · E — сесть в транспорт · P — 911');
  }
  try { canvas.focus(); } catch {}
}

function openModal(name) {
  closeModals();
  modalOpen = name;
  if (name === 'phone') {
    $('phone').classList.remove('hidden');
    refreshPhone();
    const inp = $('phoneInput');
    setTimeout(() => { try { inp.focus(); inp.select(); } catch {} }, 30);
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  } else if (name === 'help') {
    $('helpModal').classList.remove('hidden');
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  }
}
function closeModals() {
  modalOpen = null;
  $('phone').classList.add('hidden');
  $('helpModal').classList.add('hidden');
}
function togglePhone() { if (modalOpen === 'phone') closeModals(); else openModal('phone'); }
function toggleHelp() { if (modalOpen === 'help') closeModals(); else openModal('help'); }
function callFromPhone() {
  if (!game) return;
  const val = $('phoneInput').value;
  const ok = game.call911(val);
  if (ok) closeModals();
}

function setPhoneTab(name) {
  document.querySelectorAll('#phone .phone-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('#phone .phone-page').forEach(p => p.classList.toggle('active', p.dataset.page === name));
  refreshPhone();
}
function refreshPhone() {
  if (!game) return;
  const cash = '$' + Math.round(game.player.cash).toLocaleString('en-US');
  const a = $('shopCash'); if (a) a.textContent = cash;
  const b = $('guardCash'); if (b) b.textContent = cash;
  const t = $('phoneTime'); if (t) {
    const mins = Math.floor((14 * 60 + 20 + game.time * 1.2) % 1440);
    t.textContent = `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  }
}
function buyItem(kind) {
  if (!game) return;
  game.buyItem(kind);
  refreshPhone();
}
function hireService(kind) {
  if (!game) return;
  if (kind === 'guards') game.callGuard();
  else game.callArmySupport(kind);
  refreshPhone();
}

// ------------------------------------------------------------------ UI events
$('startBtn').addEventListener('click', startGame);
$('callBtn').addEventListener('click', callFromPhone);
$('closePhone').addEventListener('click', closeModals);
$('closeHelp').addEventListener('click', closeModals);
for (const id of ['closeShop', 'closeGuard', 'closeSettings']) {
  const el = $(id); if (el) el.addEventListener('click', closeModals);
}
document.querySelectorAll('#phone .phone-tab').forEach(tab => {
  tab.addEventListener('click', () => setPhoneTab(tab.dataset.tab));
});
document.querySelectorAll('.shop-item[data-buy]').forEach(btn => {
  btn.addEventListener('click', () => buyItem(btn.dataset.buy));
});
document.querySelectorAll('.shop-item[data-hire]').forEach(btn => {
  btn.addEventListener('click', () => hireService(btn.dataset.hire));
});
for (const [id, key] of [['setMinimap', 'minimap'], ['setFeed', 'feed'], ['setShake', 'shake'], ['setBrief', 'brief']]) {
  const el = $(id); if (!el) continue;
  el.checked = !!settings[key];
  el.addEventListener('change', () => { settings[key] = el.checked; applySettings(); });
}
const resetSettingsBtn = $('resetSettings');
if (resetSettingsBtn) resetSettingsBtn.addEventListener('click', () => {
  settings = { ...DEFAULT_SETTINGS };
  applySettings(); refreshPhone();
  if (game) game.toast('Настройки сброшены');
});
$('phoneInput').addEventListener('keydown', (e) => {
  e.stopPropagation();
  if (e.key === 'Enter') callFromPhone();
  if (e.key === 'Escape') closeModals();
});
$('wasted').addEventListener('click', () => { /* respawn automatic */ });

// ------------------------------------------------------------------ keyboard
window.addEventListener('keydown', (e) => {
  const code = e.code;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) e.preventDefault();
  keys.add(code);
  if (!started) {
    if (code === 'Enter' || code === 'NumpadEnter') startGame();
    return;
  }
  if (e.repeat) return;
  if (modalOpen) {
    if (code === 'Escape') { closeModals(); return; }
    if (modalOpen === 'help' && (code === 'KeyH' || code === 'Enter')) { closeModals(); return; }
    if (modalOpen === 'phone') return;
  }
  if (code === 'Escape') { if (document.pointerLockElement === canvas) document.exitPointerLock?.(); closeModals(); return; }
  if (code === 'KeyE') { if (game) game.interact(); }
  else if (code === 'KeyG') { if (game) game.shoot(); }
  else if (code === 'KeyP') { togglePhone(); }
  else if (code === 'KeyH') { toggleHelp(); }
  else if (/^Digit[1-6]$/.test(code)) {
    const n = Number(code.slice(5));
    if (game) {
      game.setWanted(n);
      game.toast(n === 0 ? 'Розыск снят' : `Тест: уровень розыска ${n} ★`);
    }
  } else if (code === 'Digit0') { if (game) { game.setWanted(0); game.toast('Розыск снят'); } }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); touch = { x: 0, y: 0, jump: false, brake: false, shoot: false, active: false }; });

// ------------------------------------------------------------------ mouse look (pointer lock + drag fallback)
canvas.addEventListener('mousedown', (e) => {
  if (!started || modalOpen) return;
  dragging = true; lastMX = e.clientX; lastMY = e.clientY;
  if (e.button === 0) {
    try {
      const p = canvas.requestPointerLock?.();
      if (p && p.catch) p.catch(() => {});
    } catch {}
  }
});
window.addEventListener('mouseup', () => { dragging = false; });
window.addEventListener('mousemove', (e) => {
  if (!started || modalOpen || !game) return;
  if (document.pointerLockElement === canvas) {
    game.look(e.movementX || 0, e.movementY || 0);
  } else if (dragging) {
    const dx = e.clientX - lastMX, dy = e.clientY - lastMY;
    lastMX = e.clientX; lastMY = e.clientY;
    game.look(dx * 1.3, dy * 1.3);
  }
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// ------------------------------------------------------------------ touch controls
const stick = $('stick'), knob = $('stickKnob');
let stickId = null;
function updateStick(e) {
  const r = stick.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let dx = (e.clientX - cx) / (r.width * 0.36), dy = (e.clientY - cy) / (r.height * 0.36);
  const len = Math.hypot(dx, dy); if (len > 1) { dx /= len; dy /= len; }
  touch.x = dx; touch.y = dy;
  knob.style.transform = `translate(${dx * 34}px, ${dy * 34}px)`;
}
stick.addEventListener('pointerdown', (e) => { stickId = e.pointerId; stick.setPointerCapture(e.pointerId); updateStick(e); e.preventDefault(); });
stick.addEventListener('pointermove', (e) => { if (e.pointerId === stickId) updateStick(e); });
const endStick = (e) => { if (e.pointerId === stickId) { stickId = null; touch.x = 0; touch.y = 0; knob.style.transform = ''; } };
stick.addEventListener('pointerup', endStick); stick.addEventListener('pointercancel', endStick);
document.querySelectorAll('#touchBtns button').forEach(btn => {
  const act = btn.dataset.touch;
  const down = (e) => {
    e.preventDefault();
    if (!started || !game) return;
    if (act === 'jump') touch.jump = true;
    else if (act === 'brake') touch.brake = true;
    else if (act === 'shoot') game.shoot();
    else if (act === 'phone') togglePhone();
    else if (act === 'interact') game.interact();
  };
  const up = (e) => {
    if (act === 'jump') touch.jump = false;
    if (act === 'brake') touch.brake = false;
  };
  btn.addEventListener('pointerdown', down); btn.addEventListener('pointerup', up); btn.addEventListener('pointercancel', up); btn.addEventListener('pointerleave', up);
});
// touch drag look on canvas
let touchLookId = null, tlx = 0, tly = 0;
canvas.addEventListener('touchstart', (e) => {
  if (!started || modalOpen || !game) return;
  for (const t of e.changedTouches) { if (touchLookId === null) { touchLookId = t.identifier; tlx = t.clientX; tly = t.clientY; } }
}, { passive: true });
canvas.addEventListener('touchmove', (e) => {
  if (!started || modalOpen || !game) return;
  for (const t of e.changedTouches) if (t.identifier === touchLookId) {
    game.look((t.clientX - tlx) * 1.6, (t.clientY - tly) * 1.6); tlx = t.clientX; tly = t.clientY;
  }
}, { passive: true });
const endTouchLook = (e) => { for (const t of e.changedTouches) if (t.identifier === touchLookId) touchLookId = null; };
canvas.addEventListener('touchend', endTouchLook); canvas.addEventListener('touchcancel', endTouchLook);

// ------------------------------------------------------------------ minimap
const mapCanvas = $('minimap'), mctx = mapCanvas.getContext('2d');
const MAP_RANGE = 150;
function drawMinimap() {
  if (!game) return;
  const p = game.player, W = 380, H = 380, cx = W / 2, cy = H / 2;
  const s = W / (MAP_RANGE * 2);
  const px = p.pos.x, pz = p.pos.z;
  const mx = (x) => (x - px) * s + cx, mz = (z) => (z - pz) * s + cy;
  mctx.clearRect(0, 0, W, H);
  mctx.save();
  mctx.beginPath(); mctx.arc(cx, cy, W / 2, 0, Math.PI * 2); mctx.clip();
  mctx.fillStyle = '#0e303c'; mctx.fillRect(0, 0, W, H);
  // land
  for (const l of game.world.land) {
    const x = mx(l.x1), z = mz(l.z1), w = (l.x2 - l.x1) * s, d = (l.z2 - l.z1) * s;
    if (x > W || z > H || x + w < 0 || z + d < 0) continue;
    mctx.fillStyle = l.name === 'airport' ? '#7e8a8c' : '#7a8884';
    mctx.fillRect(x, z, w, d);
    mctx.strokeStyle = 'rgba(15,30,36,.55)'; mctx.lineWidth = 2; mctx.strokeRect(x, z, w, d);
  }
  for (const b of game.world.bridges) {
    mctx.fillStyle = '#7b898d'; mctx.fillRect(mx(b.x1), mz(b.z1), (b.x2 - b.x1) * s, (b.z2 - b.z1) * s);
  }
  // park & runway
  const pk = game.world.park;
  mctx.fillStyle = '#5f8a5d'; mctx.fillRect(mx(pk.x - 22), mz(pk.z - 22), 44 * s, 44 * s);
  const ap = game.world.airport;
  mctx.fillStyle = '#3a4044'; mctx.fillRect(mx(ap.runwayX1), mz(ap.runwayZ - 15), (ap.runwayX2 - ap.runwayX1) * s, 30 * s);
  mctx.strokeStyle = 'rgba(255,255,255,.55)'; mctx.lineWidth = 1.5; mctx.setLineDash([5, 6]);
  mctx.beginPath(); mctx.moveTo(mx(ap.runwayX1 + 8), mz(ap.runwayZ)); mctx.lineTo(mx(ap.runwayX2 - 8), mz(ap.runwayZ)); mctx.stroke(); mctx.setLineDash([]);
  // roads
  mctx.fillStyle = '#474f55';
  for (const r of game.world.roads) {
    const x = mx(r.cx - r.w / 2), z = mz(r.cz - r.d / 2), w = r.w * s, d = r.d * s;
    if (x > W || z > H || x + w < 0 || z + d < 0) continue;
    mctx.fillRect(x, z, w, d);
  }
  // road center lines for the central grid (subtle)
  mctx.strokeStyle = 'rgba(255,208,96,.30)'; mctx.lineWidth = 1;
  for (const rx of [-150, -90, -30, 30, 90, 150]) { mctx.beginPath(); mctx.moveTo(mx(rx), mz(-212)); mctx.lineTo(mx(rx), mz(212)); mctx.stroke(); }
  for (const rz of [-180, -120, -60, 0, 60, 120, 180]) { mctx.beginPath(); mctx.moveTo(mx(-196), mz(rz)); mctx.lineTo(mx(196), mz(rz)); mctx.stroke(); }
  // railway
  const pts = game.world.track.samples;
  mctx.strokeStyle = '#d8c27c'; mctx.lineWidth = 2.4; mctx.beginPath();
  let startedPath = false;
  for (let i = 0; i < pts.length; i += 5) {
    const x = mx(pts[i].x), z = mz(pts[i].z);
    if (x < -20 || z < -20 || x > W + 20 || z > H + 20) { startedPath = false; continue; }
    if (!startedPath) { mctx.moveTo(x, z); startedPath = true; } else mctx.lineTo(x, z);
  }
  mctx.stroke();
  // helipad
  mctx.fillStyle = '#f0c341'; mctx.beginPath(); mctx.arc(mx(game.world.helipad.x), mz(game.world.helipad.z), 5.5, 0, Math.PI * 2); mctx.fill();
  mctx.fillStyle = '#0e303c'; mctx.font = 'bold 9px Arial'; mctx.textAlign = 'center'; mctx.fillText('H', mx(game.world.helipad.x), mz(game.world.helipad.z) + 3.2);
  // train blip
  if (game.train && !game.train.derailed) {
    const lp = game.train.cars[0].mesh.position;
    mctx.fillStyle = '#ffe08a'; mctx.fillRect(mx(lp.x) - 4, mz(lp.z) - 4, 8, 8);
    mctx.strokeStyle = '#1d1d1d'; mctx.lineWidth = 1; mctx.strokeRect(mx(lp.x) - 4, mz(lp.z) - 4, 8, 8);
  }
  // police search area: the wanted suspect is somewhere inside this circle
  const search = game.policeSearch;
  if (search && game.player.wanted > 0) {
    const sx = mx(search.center.x), sz = mz(search.center.z), sr = search.radius * s;
    mctx.save();
    mctx.strokeStyle = game.player.identified ? 'rgba(255,90,110,.75)' : 'rgba(255,170,90,.55)';
    mctx.lineWidth = 2; mctx.setLineDash([7, 7]);
    mctx.beginPath(); mctx.arc(sx, sz, sr, 0, Math.PI * 2); mctx.stroke();
    mctx.setLineDash([]);
    mctx.fillStyle = game.player.identified ? 'rgba(255,60,80,.12)' : 'rgba(255,160,80,.08)';
    mctx.beginPath(); mctx.arc(sx, sz, sr, 0, Math.PI * 2); mctx.fill();
    mctx.restore();
  }
  // roadblocks
  for (const b of game.barricades || []) {
    const x = mx(b.x), z = mz(b.z);
    if (x < -20 || z < -20 || x > W + 20 || z > H + 20) continue;
    mctx.save(); mctx.translate(x, z); mctx.rotate(b.axis === 'z' ? Math.PI / 2 : 0);
    mctx.fillStyle = 'rgba(255,110,60,.9)'; mctx.fillRect(-7, -2, 14, 4);
    mctx.restore();
  }
  // private guards
  for (const g of game.guards || []) {
    if (!g || g.dead) continue;
    const x = mx(g.pos.x), z = mz(g.pos.z);
    if (x < 0 || z < 0 || x > W || z > H) continue;
    mctx.fillStyle = '#8df3b0'; mctx.beginPath(); mctx.arc(x, z, 3.5, 0, Math.PI * 2); mctx.fill();
  }
  // police units
  for (const u of game.policeUnits) {
    if (!u || u.removed || !u.pos) continue;
    const x = mx(u.pos.x), z = mz(u.pos.z);
    if (x < 0 || z < 0 || x > W || z > H) continue;
    const blink = Math.sin(game.time * 12 + (u.sirenT || 0)) > 0;
    mctx.fillStyle = blink ? '#ff4d5f' : '#3d8bff';
    mctx.beginPath(); mctx.arc(x, z, u.kind === 'policeHeli' ? 7 : 5.5, 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = '#fff'; mctx.lineWidth = 1.5; mctx.stroke();
  }
  // viewed direction cone / player arrow
  const heading = p.vehicle && p.vehicle !== game.train ? p.vehicle.heading : p.heading;
  mctx.save();
  mctx.translate(cx, cy);
  mctx.fillStyle = 'rgba(87,212,255,.16)';
  const camAng = Math.PI - game.camYaw;
  mctx.beginPath(); mctx.moveTo(0, 0); mctx.arc(0, 0, 62, camAng - Math.PI / 2 - 0.5, camAng - Math.PI / 2 + 0.5); mctx.closePath(); mctx.fill();
  mctx.rotate(Math.PI - heading);
  mctx.fillStyle = '#ffffff'; mctx.strokeStyle = '#0b1a24'; mctx.lineWidth = 2.5;
  mctx.beginPath(); mctx.moveTo(0, -11); mctx.lineTo(7.5, 8); mctx.lineTo(0, 4.5); mctx.lineTo(-7.5, 8); mctx.closePath(); mctx.fill(); mctx.stroke();
  mctx.restore();
  // 911 call blip ring
  if (game.callBlipUntil && game.time < game.callBlipUntil) {
    const ring = (game.time * 50) % 46;
    mctx.strokeStyle = `rgba(255,92,108,${1 - ring / 46})`; mctx.lineWidth = 3;
    mctx.beginPath(); mctx.arc(cx, cy, 14 + ring, 0, Math.PI * 2); mctx.stroke();
  } else if (game.callBlipUntil && game.time >= game.callBlipUntil) {
    game.callBlipUntil = 0; $('mapBlip').classList.add('hidden');
  }
  mctx.restore();
  // north indicator (north = -Z on the minimap)
  mctx.fillStyle = 'rgba(5,12,18,.7)'; mctx.fillRect(cx - 10, 14, 20, 18);
  mctx.fillStyle = '#fff'; mctx.font = 'bold 12px Arial'; mctx.textAlign = 'center'; mctx.fillText('N', cx, 28);
}

// ------------------------------------------------------------------ HUD update
let hudT = 0, lastDistrict = '', lastWanted = -1, lastPrompt = '', lastFeedClean = 0;
let lastKmh = -1, lastVname = '', lastCash = '', lastPlateTxt = '', lastHp = -1, lastArmor = -1, lastLow = null, lastAim = null, lastWantedTxt = '';
function updateHUD(dt) {
  if (!game) return;
  const p = game.player, hud = $('hud');
  // feed fade
  for (const f of FEED) { f.t += dt; if (f.t > 9) f.el.classList.add('fade'); }
  if (FEED.length && FEED[0].t > 16) { const old = FEED.pop(); old.el.remove(); }
  // stars
  if (p.wanted !== lastWanted) {
    lastWanted = p.wanted;
    starEls.forEach((s, i) => s.classList.toggle('on', i < p.wanted));
    const wl = game.getWantedLabel();
    if (wl !== lastWantedTxt) { lastWantedTxt = wl; $('wantedLabel').textContent = wl; }
    $('vignette').classList.toggle('wanted', p.wanted > 0 && !p.dead);
  }
  // speed & vehicle
  const veh = p.vehicle;
  let kmh = 0, vname = 'Пешком';
  if (veh) {
    kmh = Math.round(Math.abs(veh.speed || 0) * 3.6);
    vname = veh === game.train ? 'Локомотив LS-7' : (veh.spec?.name || 'Транспорт');
  }
  if (kmh !== lastKmh) { lastKmh = kmh; $('speed').textContent = kmh; }
  if (vname !== lastVname) { lastVname = vname; $('vehicleName').textContent = vname; }
  const cashTxt = '$' + Math.round(p.cash).toLocaleString('en-US');
  if (cashTxt !== lastCash) { lastCash = cashTxt; $('cash').textContent = cashTxt; }
  const plateTxt = veh ? p.plate : '—';
  if (plateTxt !== lastPlateTxt) { lastPlateTxt = plateTxt; $('plate').textContent = plateTxt; }
  const hp = Math.max(0, Math.min(100, Math.round(p.health)));
  if (hp !== lastHp) {
    lastHp = hp;
    const hb = $('healthBar');
    hb.style.width = hp + '%';
    const low = hp < 32;
    if (low !== lastLow) { lastLow = low; hb.classList.toggle('low', low); }
  }
  const armor = Math.max(0, Math.min(100, Math.round(p.armor || 0)));
  if (armor !== lastArmor) {
    lastArmor = armor;
    const ab = $('armorBar');
    ab.style.width = armor + '%';
    ab.classList.toggle('on', armor > 0);
  }
  const aim = p.wanted > 0 && !veh && !p.dead;
  if (aim !== lastAim) { lastAim = aim; hud.classList.toggle('aim', aim); }
  // prompt
  const pr = game.getPrompt();
  const prKey = pr ? pr.text : '';
  if (prKey !== lastPrompt) {
    lastPrompt = prKey;
    const el = $('prompt');
    if (pr) { $('promptText').textContent = pr.text; el.classList.remove('hidden'); }
    else el.classList.add('hidden');
  }
  // throttled DOM text
  hudT -= dt;
  if (hudT <= 0) {
    hudT = 0.25;
    const district = game.world.getDistrict(p.pos.x, p.pos.z);
    if (district !== lastDistrict) {
      lastDistrict = district; $('district').textContent = district;
      $('mapLabel').textContent = game.world.getDistrictLabel(p.pos.x, p.pos.z);
    }
    const mins = Math.floor((14 * 60 + 20 + game.time * 1.2) % 1440);
    $('weather').textContent = `☀ 18°C · Ясно · ${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
    const label = game.getWantedLabel();
    $('wantedLabel').textContent = label;
    refreshPhone();
    if (p.wanted <= 0) $('reportText').textContent = 'Патруль на связи. Город живёт своей жизнью.';
    else {
      const units = game.policeUnits.filter(u => u && !u.removed).length;
      const d = p.policeDesc || {};
      const vehicle = d.vehicle ? `${d.vehicle}${d.plate ? ', номер ' + d.plate : ''}` : 'подозреваемый пешком';
      const where = p.identified ? 'местоположение подтверждено' : (game.policeSearch ? 'поиск в квадрате, точное место неизвестно' : 'ориентировка принята');
      const agency = game.getAgencyFor(p.wanted);
      const head = `${agency} · ${units} экипаж${units === 1 ? '' : units < 5 ? 'а' : 'ей'}.`;
      $('reportText').textContent = settings.brief
        ? `${head} ${where}. Ориентировка: ${vehicle}; одежда — ${d.outfit || game.playerOutfit()}.`
        : `${head} ${where}.`;
    }
  }
}

// ------------------------------------------------------------------ main loop
let prev = performance.now(), acc = 0, frameT = 0;
let mapT = 0, perfT = 0, perfFrames = 0, perfSum = 0, dprScale = 1, perfCooldown = 0;
const DPR_CAP = () => Math.min(window.devicePixelRatio || 1, 2);
const MIN_PR = LOW_FX ? 0.62 : 0.7;
function adaptResolution(rawMs) {
  // dynamic resolution: trade internal render scale for a smooth frame rate
  perfT += rawMs / 1000; perfFrames++; perfSum += rawMs / 1000;
  if (perfT < 0.75) return;
  const avg = perfSum / perfFrames;
  perfT = 0; perfFrames = 0; perfSum = 0;
  if (perfCooldown > 0) { perfCooldown--; return; }
  const base = LOW_FX ? 1 : DPR_CAP();
  const minScale = MIN_PR / base;
  let next = dprScale;
  if (avg > 0.040) {
    // scale down proportionally to the measured frame time (fast convergence on software GL)
    next = Math.max(minScale, dprScale * Math.max(0.72, Math.sqrt(0.028 / avg)));
  } else if (avg < 0.022) {
    next = Math.min(1, dprScale + 0.06);
  }
  if (Math.abs(next - dprScale) < 0.01) return;
  dprScale = next;
  const pr = Math.max(MIN_PR, base * dprScale);
  // only touch the canvas when the effective pixel ratio actually changes (setPixelRatio reallocates buffers)
  if (Math.abs(renderer.getPixelRatio() - pr) > 0.005) {
    renderer.setPixelRatio(pr);
    perfCooldown = avg > 0.040 ? 1 : 2;
  }
}
function frame(now) {
  requestAnimationFrame(frame);
  const rawMs = Math.max(0, now - prev);
  const dtRaw = Math.min(0.1, rawMs / 1000); prev = now;
  adaptResolution(rawMs);
  const dt = Math.min(dtRaw, 0.05);
  if (game) {
    const inp = buildInput();
    if (started) game.update(dt, inp);
    else {
      // attract mode: slow cinematic orbit around the spawn while the world stays alive
      game.camYaw += dt * 0.07;
      game.update(dt, {});
    }
    updateHUD(dt);
    // minimap doesn't need 60 fps — refresh at 15 Hz to save CPU
    mapT -= dtRaw;
    if (mapT <= 0) { mapT = 1 / 15; drawMinimap(); }
    renderer.render(scene, camera);
  }
}
requestAnimationFrame(frame);

// expose for debugging / automated checks
window.__LIBERTY__ = { game, get started() { return started; }, startGame, togglePhone, camera, renderer, scene };

window.addEventListener('error', (e) => {
  const box = $('loadError');
  if (box && !box.textContent && e && e.message) { box.textContent = 'Ошибка: ' + e.message; box.classList.remove('hidden'); }
});
