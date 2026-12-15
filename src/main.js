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
  shake: (v) => { if (game) { game.player.flash = Math.max(game.player.flash, Math.min(1, v)); } }
};

try {
  game = new Game(scene, hooks);
  game.camera = camera;
  game.syncCamera(0.016, true);
} catch (err) {
  console.error(err);
  const box = $('loadError');
  box.textContent = 'Ошибка инициализации 3D-сцены: ' + (err && err.message ? err.message : err);
  box.classList.remove('hidden');
}

// ------------------------------------------------------------------ state
let started = false;
const keys = new Set();
let touch = { f: false, b: false, l: false, r: false, jump: false, brake: false, shoot: false, active: false };
let dragging = false, lastMX = 0, lastMY = 0;
let modalOpen = null; // 'phone' | 'help' | null
let activeInput = null;

function buildInput() {
  if (!started) return {};
  if (modalOpen) return {};
  const k = (c) => keys.has(c);
  const fwd = k('KeyW') || k('ArrowUp') || touch.f;
  const back = k('KeyS') || k('ArrowDown') || touch.b;
  const left = k('KeyA') || k('ArrowLeft') || touch.l;
  const right = k('KeyD') || k('ArrowRight') || touch.r;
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
    showToast(coarse ? 'Стрелки — движение · E — сесть в транспорт · 911 — вызов' : 'WASD / стрелки — движение · E — сесть в транспорт · P — 911');
  }
  try { canvas.focus(); } catch {}
}

function openModal(name) {
  closeModals();
  modalOpen = name;
  if (name === 'phone') {
    $('phone').classList.remove('hidden');
    renderShop();
    if (activePhoneTab === 'call') {
      const inp = $('phoneInput');
      setTimeout(() => { try { inp.focus(); inp.select(); } catch {} }, 30);
    }
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  } else if (name === 'help') {
    $('helpModal').classList.remove('hidden');
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  } else if (name === 'map') {
    $('mapModal').classList.remove('hidden');
    if (game) { mapView.x = game.player.pos.x; mapView.z = game.player.pos.z; }
    drawBigMap();
    if (document.pointerLockElement === canvas) document.exitPointerLock?.();
  }
}
function closeModals() {
  modalOpen = null;
  $('phone').classList.add('hidden');
  $('helpModal').classList.add('hidden');
  $('mapModal').classList.add('hidden');
}
function togglePhone() { if (modalOpen === 'phone') closeModals(); else openModal('phone'); }
function toggleHelp() { if (modalOpen === 'help') closeModals(); else openModal('help'); }
function toggleMap() { if (modalOpen === 'map') closeModals(); else openModal('map'); }

// ------------------------------------------------------------------ phone appearance & shop
const phoneEl = $('phone');
const PHONE_ACCENTS = { cyan: '#57d4ff', red: '#ff5567', gold: '#ffc857', green: '#7df2a4', violet: '#b28dff' };
let phoneLook = { color: 'cyan', shape: 'rounded' };
try { phoneLook = { ...phoneLook, ...JSON.parse(localStorage.getItem('libertyPhoneLook') || '{}') }; } catch {}
let activePhoneTab = 'call';
function applyPhoneLook() {
  phoneEl.style.setProperty('--phone-accent', PHONE_ACCENTS[phoneLook.color] || PHONE_ACCENTS.cyan);
  phoneEl.classList.toggle('shape-sharp', phoneLook.shape === 'sharp');
  phoneEl.classList.toggle('shape-compact', phoneLook.shape === 'compact');
  document.querySelectorAll('[data-phone-color]').forEach(b => b.classList.toggle('active', b.dataset.phoneColor === phoneLook.color));
  document.querySelectorAll('[data-phone-shape]').forEach(b => b.classList.toggle('active', b.dataset.phoneShape === phoneLook.shape));
  try { localStorage.setItem('libertyPhoneLook', JSON.stringify(phoneLook)); } catch {}
}
function setPhoneTab(name) {
  activePhoneTab = name;
  document.querySelectorAll('[data-phone-tab]').forEach(b => b.classList.toggle('active', b.dataset.phoneTab === name));
  document.querySelectorAll('[data-phone-page]').forEach(p => p.classList.toggle('hidden', p.dataset.phonePage !== name));
  if (name === 'call') setTimeout(() => { try { $('phoneInput').focus(); $('phoneInput').select(); } catch {} }, 30);
  if (name === 'shop') renderShop();
}
function renderShop() {
  const list = $('allyShop');
  if (!list) return;
  if (!game) { list.innerHTML = '<div class="phone-hint">Магазин недоступен.</div>'; return; }
  const allies = game.allies.filter(a => a && !a.dead && !a.removed).length;
  const cap = game.allyCap || 12;
  list.innerHTML = game.allyShop.map(item => {
    const can = item.price <= 0 || game.player.cash >= item.price;
    const affordable = can && allies < cap;
    const priceText = item.price > 0 ? `$${item.price}` : 'бесплатно';
    return `<div class="shop-item"><div class="si-txt"><b>${item.name}</b><span>${item.desc} · ${priceText}</span></div><button data-ally="${item.id}" ${affordable ? '' : 'disabled'}>Вызвать</button></div>`;
  }).join('');
  list.querySelectorAll('[data-ally]').forEach(btn => btn.addEventListener('click', () => {
    if (game.callAlly(btn.dataset.ally)) { renderShop(); updateHUD(0); }
  }));
}
document.querySelectorAll('[data-phone-tab]').forEach(b => b.addEventListener('click', () => setPhoneTab(b.dataset.phoneTab)));
document.querySelectorAll('[data-phone-color]').forEach(b => b.addEventListener('click', () => { phoneLook.color = b.dataset.phoneColor; applyPhoneLook(); }));
document.querySelectorAll('[data-phone-shape]').forEach(b => b.addEventListener('click', () => { phoneLook.shape = b.dataset.phoneShape; applyPhoneLook(); }));
applyPhoneLook();
setPhoneTab('call');
function callFromPhone() {
  if (!game) return;
  const val = $('phoneInput').value;
  const ok = game.call911(val);
  if (ok) closeModals();
}

// ------------------------------------------------------------------ UI events
$('startBtn').addEventListener('click', startGame);
$('callBtn').addEventListener('click', callFromPhone);
$('closePhone').addEventListener('click', closeModals);
$('closeHelp').addEventListener('click', closeModals);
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
    if (modalOpen === 'map' && code === 'KeyM') { closeModals(); return; }
    if (modalOpen === 'phone' || modalOpen === 'map') return;
  }
  if (code === 'Escape') { if (document.pointerLockElement === canvas) document.exitPointerLock?.(); closeModals(); return; }
  if (code === 'KeyE') { if (game) game.interact(); }
  else if (code === 'KeyG') { if (game) game.shoot(); }
  else if (code === 'KeyP') { togglePhone(); }
  else if (code === 'KeyM') { toggleMap(); }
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
window.addEventListener('blur', () => {
  keys.clear();
  touch = { f: false, b: false, l: false, r: false, jump: false, brake: false, shoot: false, active: false };
  document.querySelectorAll('#dpad button.down').forEach(b => b.classList.remove('down'));
});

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
// Arrow pad: each button is an independent hold key (multi-touch friendly).
document.querySelectorAll('#dpad button').forEach(btn => {
  const dir = btn.dataset.move;
  const ids = new Set();
  const down = (e) => {
    e.preventDefault();
    ids.add(e.pointerId);
    try { btn.setPointerCapture(e.pointerId); } catch {}
    touch[dir] = true;
    btn.classList.add('down');
  };
  const up = (e) => {
    ids.delete(e.pointerId);
    if (ids.size === 0) { touch[dir] = false; btn.classList.remove('down'); }
  };
  btn.addEventListener('pointerdown', down);
  btn.addEventListener('pointerup', up);
  btn.addEventListener('pointercancel', up);
  btn.addEventListener('lostpointercapture', up);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
});
document.querySelectorAll('#touchBtns button').forEach(btn => {
  const act = btn.dataset.touch;
  const down = (e) => {
    e.preventDefault();
    if (!started || !game) return;
    if (act === 'jump') touch.jump = true;
    else if (act === 'brake') touch.brake = true;
    else if (act === 'shoot') game.shoot();
    else if (act === 'phone') togglePhone();
    else if (act === 'map') toggleMap();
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
  // police search circle around the last known position
  if (p.wanted > 0 && p.lastKnown) {
    const sx = mx(p.lastKnown.x), sz = mz(p.lastKnown.z), sr = Math.max(8, (p.searchRadius || 40) * s);
    mctx.fillStyle = 'rgba(255,77,95,.13)';
    mctx.beginPath(); mctx.arc(sx, sz, sr, 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = 'rgba(255,120,135,.75)'; mctx.lineWidth = 1.6; mctx.setLineDash([5, 5]);
    mctx.beginPath(); mctx.arc(sx, sz, sr, 0, Math.PI * 2); mctx.stroke(); mctx.setLineDash([]);
  }
  // helipad
  mctx.fillStyle = '#f0c341'; mctx.beginPath(); mctx.arc(mx(game.world.helipad.x), mz(game.world.helipad.z), 5.5, 0, Math.PI * 2); mctx.fill();
  mctx.fillStyle = '#0e303c'; mctx.font = 'bold 9px Arial'; mctx.textAlign = 'center'; mctx.fillText('H', mx(game.world.helipad.x), mz(game.world.helipad.z) + 3.2);
  // train blip
  if (game.train && !game.train.derailed) {
    const lp = game.train.cars[0].mesh.position;
    mctx.fillStyle = '#ffe08a'; mctx.fillRect(mx(lp.x) - 4, mz(lp.z) - 4, 8, 8);
    mctx.strokeStyle = '#1d1d1d'; mctx.lineWidth = 1; mctx.strokeRect(mx(lp.x) - 4, mz(lp.z) - 4, 8, 8);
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
  // allied units
  for (const a of game.allies) {
    if (!a || a.dead || a.removed || !a.pos) continue;
    const x = mx(a.pos.x), z = mz(a.pos.z);
    if (x < 0 || z < 0 || x > W || z > H) continue;
    mctx.fillStyle = '#7df2a4';
    mctx.beginPath(); mctx.arc(x, z, 5, 0, Math.PI * 2); mctx.fill();
    mctx.strokeStyle = '#08301c'; mctx.lineWidth = 1.5; mctx.stroke();
  }
  // barricades
  for (const b of game.barricades) {
    const x = mx(b.x), z = mz(b.z);
    if (x < 0 || z < 0 || x > W || z > H) continue;
    mctx.save(); mctx.translate(x, z); mctx.rotate(-b.rot);
    mctx.fillStyle = '#ffc857'; mctx.fillRect(-7, -2, 14, 4);
    mctx.strokeStyle = '#4a2d00'; mctx.lineWidth = 1; mctx.strokeRect(-7, -2, 14, 4);
    mctx.restore();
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

// ------------------------------------------------------------------ full map
const bigCanvas = $('bigmap'), bctx = bigCanvas.getContext('2d');
const mapView = { x: 0, z: 0, zoom: 1 };
let mapDragging = false, mapLastX = 0, mapLastY = 0;
function mapScale() { return 900 / ((760 / mapView.zoom) * 2); }
function drawBigMap() {
  if (!game) return;
  const W = 900, H = 900, s = mapScale();
  const px = mapView.x, pz = mapView.z;
  const mx = (x) => (x - px) * s + W / 2, mz = (z) => (z - pz) * s + H / 2;
  bctx.clearRect(0, 0, W, H);
  bctx.fillStyle = '#0b2a35'; bctx.fillRect(0, 0, W, H);
  // land masses
  for (const l of game.world.land) {
    const x = mx(l.x1), z = mz(l.z1), w = (l.x2 - l.x1) * s, d = (l.z2 - l.z1) * s;
    bctx.fillStyle = l.name === 'airport' ? '#7e8a8c' : '#6f7f7a';
    bctx.fillRect(x, z, w, d);
    bctx.strokeStyle = 'rgba(15,30,36,.75)'; bctx.lineWidth = 2; bctx.strokeRect(x, z, w, d);
    if (l.label) {
      bctx.fillStyle = 'rgba(235,245,250,.65)'; bctx.font = 'bold 12px Arial'; bctx.textAlign = 'center';
      bctx.fillText(l.label, mx((l.x1 + l.x2) / 2), mz((l.z1 + l.z2) / 2));
    }
  }
  // bridges
  for (const b of game.world.bridges) {
    bctx.fillStyle = '#7b898d'; bctx.fillRect(mx(b.x1), mz(b.z1), (b.x2 - b.x1) * s, (b.z2 - b.z1) * s);
  }
  // park & runway
  const pk = game.world.park;
  bctx.fillStyle = '#5f8a5d'; bctx.fillRect(mx(pk.x - 22), mz(pk.z - 22), 44 * s, 44 * s);
  const ap = game.world.airport;
  bctx.fillStyle = '#3a4044'; bctx.fillRect(mx(ap.runwayX1), mz(ap.runwayZ - 15), (ap.runwayX2 - ap.runwayX1) * s, 30 * s);
  bctx.strokeStyle = 'rgba(255,255,255,.6)'; bctx.lineWidth = 2; bctx.setLineDash([7, 8]);
  bctx.beginPath(); bctx.moveTo(mx(ap.runwayX1 + 8), mz(ap.runwayZ)); bctx.lineTo(mx(ap.runwayX2 - 8), mz(ap.runwayZ)); bctx.stroke(); bctx.setLineDash([]);
  // roads
  bctx.fillStyle = '#474f55';
  for (const r of game.world.roads) bctx.fillRect(mx(r.cx - r.w / 2), mz(r.cz - r.d / 2), r.w * s, r.d * s);
  // railway
  const pts = game.world.track.samples;
  bctx.strokeStyle = '#d8c27c'; bctx.lineWidth = 3; bctx.beginPath();
  for (let i = 0; i < pts.length; i += 3) { const x = mx(pts[i].x), z = mz(pts[i].z); if (i === 0) bctx.moveTo(x, z); else bctx.lineTo(x, z); }
  bctx.stroke();
  // helipad
  bctx.fillStyle = '#f0c341'; bctx.beginPath(); bctx.arc(mx(game.world.helipad.x), mz(game.world.helipad.z), 8, 0, Math.PI * 2); bctx.fill();
  bctx.fillStyle = '#0e303c'; bctx.font = 'bold 11px Arial'; bctx.textAlign = 'center'; bctx.fillText('H', mx(game.world.helipad.x), mz(game.world.helipad.z) + 4);
  const p = game.player;
  // search circle
  if (p.wanted > 0 && p.lastKnown) {
    const sx = mx(p.lastKnown.x), sz = mz(p.lastKnown.z), sr = Math.max(12, (p.searchRadius || 40) * s);
    bctx.fillStyle = 'rgba(255,77,95,.14)';
    bctx.beginPath(); bctx.arc(sx, sz, sr, 0, Math.PI * 2); bctx.fill();
    bctx.strokeStyle = 'rgba(255,120,135,.85)'; bctx.lineWidth = 2.4; bctx.setLineDash([9, 8]);
    bctx.beginPath(); bctx.arc(sx, sz, sr, 0, Math.PI * 2); bctx.stroke(); bctx.setLineDash([]);
    bctx.fillStyle = 'rgba(255,190,198,.9)'; bctx.font = 'bold 12px Arial';
    bctx.fillText(`ЗОНА ПОИСКА ~${Math.round(p.searchRadius || 0)} М`, sx, sz - sr - 8);
  }
  // barricades
  for (const b of game.barricades) {
    bctx.save(); bctx.translate(mx(b.x), mz(b.z)); bctx.rotate(-b.rot);
    bctx.fillStyle = '#ffc857'; bctx.fillRect(-9, -3, 18, 6);
    bctx.strokeStyle = '#4a2d00'; bctx.lineWidth = 1.5; bctx.strokeRect(-9, -3, 18, 6);
    bctx.restore();
  }
  // train
  if (game.train && !game.train.derailed) {
    const lp = game.train.cars[0].mesh.position;
    bctx.fillStyle = '#ffe08a'; bctx.fillRect(mx(lp.x) - 6, mz(lp.z) - 6, 12, 12);
    bctx.strokeStyle = '#1d1d1d'; bctx.lineWidth = 2; bctx.strokeRect(mx(lp.x) - 6, mz(lp.z) - 6, 12, 12);
  }
  // police
  for (const u of game.policeUnits) {
    if (!u || u.removed || !u.pos) continue;
    const blink = Math.sin(game.time * 12 + (u.sirenT || 0)) > 0;
    bctx.fillStyle = blink ? '#ff4d5f' : '#3d8bff';
    bctx.beginPath(); bctx.arc(mx(u.pos.x), mz(u.pos.z), u.kind === 'policeHeli' ? 7 : 5.5, 0, Math.PI * 2); bctx.fill();
    bctx.strokeStyle = '#fff'; bctx.lineWidth = 1.6; bctx.stroke();
  }
  // allies
  for (const a of game.allies) {
    if (!a || a.dead || a.removed || !a.pos) continue;
    bctx.fillStyle = '#7df2a4';
    bctx.beginPath(); bctx.arc(mx(a.pos.x), mz(a.pos.z), 5.5, 0, Math.PI * 2); bctx.fill();
    bctx.strokeStyle = '#08301c'; bctx.lineWidth = 1.6; bctx.stroke();
  }
  // player
  const heading = p.vehicle && p.vehicle !== game.train ? p.vehicle.heading : p.heading;
  bctx.save(); bctx.translate(mx(p.pos.x), mz(p.pos.z)); bctx.rotate(Math.PI - heading);
  bctx.fillStyle = '#fff'; bctx.strokeStyle = '#0b1a24'; bctx.lineWidth = 3;
  bctx.beginPath(); bctx.moveTo(0, -13); bctx.lineTo(9, 9); bctx.lineTo(0, 5); bctx.lineTo(-9, 9); bctx.closePath(); bctx.fill(); bctx.stroke();
  bctx.restore();
  // north
  bctx.fillStyle = 'rgba(5,12,18,.75)'; bctx.fillRect(W - 44, 14, 28, 24);
  bctx.fillStyle = '#fff'; bctx.font = 'bold 14px Arial'; bctx.textAlign = 'center'; bctx.fillText('N', W - 30, 32);
  const info = p.wanted > 0
    ? `розыск ${'★'.repeat(p.wanted)} · зона поиска ~${Math.round(p.searchRadius || 0)} м · ${game.getAgencyFor(p.wanted)}`
    : 'розыск не ведётся';
  $('mapSearchInfo').textContent = info;
  $('mapSub').textContent = `${game.world.getDistrict(p.pos.x, p.pos.z)} · масштаб ${Math.round(mapView.zoom * 100)}% · M — закрыть`;
}
function mapPointerPos(e) {
  const r = bigCanvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (900 / r.width), y: (e.clientY - r.top) * (900 / r.height) };
}
bigCanvas.addEventListener('pointerdown', (e) => {
  mapDragging = true; const p = mapPointerPos(e); mapLastX = p.x; mapLastY = p.y;
  bigCanvas.setPointerCapture(e.pointerId);
});
bigCanvas.addEventListener('pointermove', (e) => {
  if (!mapDragging) return;
  const p = mapPointerPos(e), s = mapScale();
  mapView.x -= (p.x - mapLastX) / s; mapView.z -= (p.y - mapLastY) / s;
  mapLastX = p.x; mapLastY = p.y; drawBigMap();
});
const endMapDrag = () => { mapDragging = false; };
bigCanvas.addEventListener('pointerup', endMapDrag);
bigCanvas.addEventListener('pointercancel', endMapDrag);
bigCanvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  mapView.zoom = clamp(mapView.zoom * Math.exp(-e.deltaY * 0.0012), 0.35, 4);
  drawBigMap();
}, { passive: false });
$('mapZoomIn').addEventListener('click', () => { mapView.zoom = clamp(mapView.zoom * 1.3, 0.35, 4); drawBigMap(); });
$('mapZoomOut').addEventListener('click', () => { mapView.zoom = clamp(mapView.zoom / 1.3, 0.35, 4); drawBigMap(); });
$('mapCenter').addEventListener('click', () => { if (game) { mapView.x = game.player.pos.x; mapView.z = game.player.pos.z; mapView.zoom = 1; drawBigMap(); } });
$('mapClose').addEventListener('click', closeModals);
$('mapFromPhone').addEventListener('click', () => { closeModals(); openModal('map'); });

// ------------------------------------------------------------------ HUD update
let hudT = 0, lastDistrict = '', lastWanted = -1, lastPrompt = '', lastFeedClean = 0;
let lastKmh = -1, lastVname = '', lastCash = '', lastPlateTxt = '', lastHp = -1, lastLow = null, lastAim = null, lastWantedTxt = '';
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
  // arrest countdown (10 s next to an officer)
  const at = p.arrestT || 0;
  if (at > 0.02 && !p.dead) {
    $('arrest').classList.remove('hidden');
    $('arrestBar').style.width = Math.min(100, at / 10 * 100) + '%';
    $('arrestLeft').textContent = Math.max(0, 10 - at).toFixed(1) + ' с';
  } else {
    $('arrest').classList.add('hidden');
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
    if (p.wanted <= 0) {
      $('reportText').textContent = p.reportPending
        ? 'Свидетели ещё не дозвонились в 911. Полиция пока не знает о происшествии.'
        : 'Патруль на связи. Город живёт своей жизнью.';
    } else {
      const units = game.policeUnits.filter(u => u && !u.removed).length;
      const radius = Math.round(p.searchRadius || 0);
      const outfit = p.knownOutfit || game.playerOutfit();
      const vehicle = p.knownVehicle || game.playerVehicleDesc();
      $('reportText').textContent = `${game.getAgencyFor(p.wanted)} · ${units} экипаж${units === 1 ? '' : units < 5 ? 'а' : 'ей'} в операции. Ориентировка: ${p.lastCrime}. Разыскивается: ${outfit}; ${vehicle}. Зона поиска ~${radius} м.`;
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
    if (mapT <= 0) { mapT = 1 / 15; if (modalOpen === 'map') drawBigMap(); else drawMinimap(); }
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
