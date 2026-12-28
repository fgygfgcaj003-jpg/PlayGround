import {
  THREE, $, scene, camera, renderer, lam, box, rand, clamp, lerp, save, persist, droneSpec, audio,
  fxState, updateFx, explosionFx, smokePool, resizeView, mergeStatic,
} from './core.js';
import { buildWorld, LAUNCH, terrainHeight, RUIN_BOXES } from './world.js';
import {
  battle, battleHooks, createBattle, collideVehicles, absorbInNet, directImpact, splashAt, updateBattle,
  battlePending, nearestTarget,
} from './battle.js';
import { makeSoldier, poseSoldier } from './models.js';
import { makeDrone, createFlight, resetFlight, stepFlight, setDroneVisual, batteryEta } from './drone.js';
import {
  showScreen, hideScreens, transition, toast, notice, clearNotice, feed, clearFeed, updateCredits, renderGarage,
  buildPips, updatePips, showBanner, hideBanner, buildMarkers, removeMarker, updateMarkers, resetHudCache,
  updateHud, setPrompt, fmtTime,
} from './ui.js';

/* ================================================================ world + actors */
buildWorld();
mergeStatic(scene);
createBattle();

const LX = LAUNCH.x, LZ = LAUNCH.z;
const TARGET_FOCUS = new THREE.Vector3(0, 2.2, -140);

const operator = makeSoldier({
  operator: true, rifle: false, camo: 0x56603f, camoDark: 0x363c2c, vest: 0x3e4434, helmetColor: 0x454c36,
});
scene.add(operator);
const handDrone = makeDrone();
handDrone.scale.setScalar(0.52);
handDrone.position.set(0.27, 1.06, -0.42);
handDrone.rotation.set(-0.15, 0.55, 0.08);
operator.add(handDrone);

const droneModel = makeDrone();
droneModel.visible = false;
scene.add(droneModel);

const flight = createFlight();
const CAM_TILT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.34, 0, 0, 'YXZ'));
const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _off = new THREE.Vector3();

/* ================================================================ state */
const state = {
  mode: 'menu',
  roundActive: false,
  alive: false,
  dronesUsed: 0,
  kit: 5,
  roundTime: 0,
  deadTimer: 0,
  deadElapsed: 0,
  finishing: false,
  finishT: 0,
  signalT: 0,
  rssi: -52,
  glitch: false,
  menuT: 0,
  resultT: 0,
  intro: { t: 0, phase: 0, textIdx: -1 },
  deathPos: new THREE.Vector3(),
  deathQuat: new THREE.Quaternion(),
  deathFov: 72,
};

/* ================================================================ intro path */
const INTRO = {
  sx: LX - 3.2, sz: LZ + 9.4, ex: LX - 2.0, ez: LZ + 1.9,
  walk: 6.4, dur: 8.1,
  lines: [
    [0.0, '19:42 · СЕКТОР «ГРАНИТ». ОПЕРАТОР FPV ВЫДВИГАЕТСЯ НА ПУСКОВУЮ ТОЧКУ.'],
    [2.1, 'В РУКАХ — «ГРАНИТ-5» С ОСКОЛОЧНО-ФУГАСНОЙ БЧ. ВПЕРЕДИ КОЛОННА ГСМ, БРОНЕГРУППА И СКЛАД БК.'],
    [4.2, 'АНТИДРОНОВАЯ СЕТКА ГАСИТ ПЕРВЫЙ УДАР. ЗАХОДИ ПОВТОРНО ИЛИ БЕЙ В НЕЗАЩИЩЁННЫЙ КОРПУС.'],
    [6.3, 'ПУСК РАЗРЕШЁН. СВЯЗЬ УСТОЙЧИВА.'],
  ],
};

/* ================================================================ background cameras */
function updateMenuCamera(dt, view = 'menu') {
  state.menuT += dt;
  const t = state.menuT;
  let px, py, pz, lx, ly, lz, fov;
  if (view === 'menu' && window.innerWidth / Math.max(1, window.innerHeight) < 0.85) {
    // portrait phones: frame the operator and launch pad behind the menu copy
    px = LX - 2.6 + Math.sin(t * 0.1) * 0.9; py = 3.7 + Math.sin(t * 0.17) * 0.25; pz = LZ + 12.5 + Math.cos(t * 0.08) * 0.7;
    lx = LX + 0.6; ly = 1.55; lz = LZ - 4.5; fov = 54;
  } else if (view === 'garage') {
    px = LX + 6.4 + Math.sin(t * 0.13) * 1.8; py = 3.4 + Math.sin(t * 0.19) * 0.25; pz = LZ + 6.2 + Math.cos(t * 0.11) * 1.2;
    lx = LX - 4.5; ly = 1.7; lz = LZ - 12; fov = 50;
  } else if (view === 'result') {
    px = LX + 10 + Math.sin(t * 0.09) * 3.5; py = 7.5 + Math.sin(t * 0.15) * 0.6; pz = LZ - 6 + Math.cos(t * 0.07) * 4;
    lx = 4; ly = 2.4; lz = LZ - 70; fov = 54;
  } else {
    px = LX - 8.5 + Math.sin(t * 0.1) * 2.4; py = 6.3 + Math.sin(t * 0.17) * 0.45; pz = LZ + 12.2 + Math.cos(t * 0.08) * 1.8;
    lx = LX + 5.2 + Math.sin(t * 0.06) * 3.2; ly = 2.4; lz = LZ - 27; fov = 52;
  }
  camera.position.lerp(_v.set(px, py, pz), 1 - Math.exp(-2.2 * dt));
  camera.lookAt(lx, ly, lz);
  camera.fov += (fov - camera.fov) * Math.min(1, dt * 2.5);
  camera.updateProjectionMatrix();
}

/* ================================================================ operator placement helpers */
function placeOperatorIdle() {
  operator.visible = true; handDrone.visible = true;
  operator.position.set(LX - 1.9, 0, LZ + 2.4);
  operator.rotation.set(0, -0.25, 0);
  poseSoldier(operator, 0, 0, 0.7);
  handDrone.position.set(0.27, 1.08, -0.42);
  handDrone.rotation.set(-0.15, 0.55, 0.08);
}
function placeOperatorAtPad() {
  operator.visible = true; handDrone.visible = false;
  operator.position.set(LX + 1.9, 0, LZ + 1.2);
  operator.rotation.set(0, 0.42, 0);
  poseSoldier(operator, 0, 0, 0.8);
}

/* ================================================================ screens / flow */
function bootUi() {
  $('#sound-label').textContent = audio.enabled ? 'ВКЛ' : 'ВЫКЛ';
  $('#menu-lead-extra') || null;
  updateCredits();

  $('#btn-sound').addEventListener('click', toggleSound);
  $('#btn-play').addEventListener('click', () => transition(startIntro));
  $('#btn-garage').addEventListener('click', () => transition(openGarage));
  $('#btn-help').addEventListener('click', openHelp);
  $('#btn-garage-back').addEventListener('click', () => transition(openMenu));
  $('#btn-help-back').addEventListener('click', () => transition(openMenu));
  $('#btn-deploy').addEventListener('click', () => transition(() => enterRound()));
  $('#btn-resume').addEventListener('click', resumeGame);
  $('#btn-restart').addEventListener('click', () => transition(() => { hideScreens(); enterRound(); }));
  $('#btn-to-menu').addEventListener('click', () => transition(openMenu));
  $('#btn-again').addEventListener('click', () => transition(() => { hideScreens(); enterRound(); }));
  $('#btn-res-garage').addEventListener('click', () => transition(openGarage));
  $('#btn-res-menu').addEventListener('click', () => transition(openMenu));
  $('#btn-skip').addEventListener('click', skipIntro);
  $('#btn-pause-hud').addEventListener('click', e => { e.stopPropagation(); pauseGame(); });

  $('#kit-minus').addEventListener('click', () => {
    save.kitCount = clamp(save.kitCount - 1, 1, droneSpec().maxDrones); persist(); renderGarage();
  });
  $('#kit-plus').addEventListener('click', () => {
    save.kitCount = clamp(save.kitCount + 1, 1, droneSpec().maxDrones); persist(); renderGarage();
  });

  $('#upgrade-list').addEventListener('click', () => {});
}

function toggleSound() {
  const on = audio.toggle();
  $('#sound-label').textContent = on ? 'ВКЛ' : 'ВЫКЛ';
  if (!on) audio.setEngine(0, 0, false);
}

function clearBodyState() {
  document.body.classList.remove('flying', 'acro', 'lowbat', 'glitching');
}

function hideHud() { $('#hud').classList.add('hidden'); }
function showHud() { $('#hud').classList.remove('hidden'); }

function openMenu() {
  state.mode = 'menu'; state.roundActive = false; state.alive = false;
  hideScreens(); showScreen('screen-menu');
  clearBodyState(); hideHud(); $('#intro-ui').classList.add('hidden');
  droneModel.visible = false; hideBanner(); clearNotice(); clearFeed(); setPrompt(null);
  createBattle(); placeOperatorIdle(); updateCredits();
  audio.setEngine(0, 0, false);
  keys.clear(); resetSticks();
}

function openGarage() {
  state.mode = 'garage'; state.roundActive = false; state.alive = false;
  hideScreens(); showScreen('screen-garage');
  clearBodyState(); hideHud(); droneModel.visible = false; hideBanner(); clearNotice(); setPrompt(null);
  createBattle(); placeOperatorIdle();
  renderGarage(); audio.setEngine(0, 0, false);
  keys.clear(); resetSticks();
}

function openHelp() {
  state.mode = 'help';
  showScreen('screen-help');
}

/* ================================================================ intro cutscene */
function startIntro() {
  state.mode = 'intro'; state.roundActive = false; state.alive = false;
  hideScreens(); $('#intro-ui').classList.remove('hidden'); hideHud();
  clearBodyState(); hideBanner(); clearNotice(); clearFeed(); setPrompt(null);
  droneModel.visible = false;
  createBattle();
  state.intro = { t: 0, phase: 0, textIdx: -1 };
  state.menuT = 0;
  operator.visible = true; handDrone.visible = true;
  const dx = INTRO.ex - INTRO.sx, dz = INTRO.ez - INTRO.sz;
  operator.position.set(INTRO.sx, 0, INTRO.sz);
  operator.rotation.set(0, Math.atan2(-dx, -dz), 0);
  poseSoldier(operator, 0, 0.7, 0);
  handDrone.position.set(0.28, 1.06, -0.44);
  handDrone.rotation.set(-0.1, 0.5 + 0.1, 0.05);
  $('#intro-text').textContent = INTRO.lines[0][1];
  positionIntroCamera(0, true);
  audio.setEngine(0, 0, false);
  keys.clear(); resetSticks();
}

function skipIntro() {
  if (state.mode !== 'intro') return;
  $('#intro-ui').classList.add('hidden');
  transition(() => enterRound());
}

function positionIntroCamera(t, snap = false) {
  const u = clamp(t / INTRO.walk, 0, 1);
  const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  const dx = INTRO.ex - INTRO.sx, dz = INTRO.ez - INTRO.sz;
  const len = Math.hypot(dx, dz) || 1;
  const fx = dx / len, fz = dz / len;           // path forward
  const rx = -fz, rz = fx;                      // right vector
  const ox = lerp(INTRO.sx, INTRO.ex, e), oz = lerp(INTRO.sz, INTRO.ez, e);
  const push = e * e * 0.9;
  const back = 3.65 - push, side = 1.55 - push * 0.7;
  const sway = Math.sin(t * 1.7) * 0.035 + Math.sin(t * 0.7) * 0.02;
  const cx = ox - fx * back + rx * side + rx * sway;
  const cz = oz - fz * back + rz * side + rz * sway;
  const cy = 1.92 + Math.sin(t * 2.1) * 0.018 - e * 0.1;
  _v.set(cx, cy, cz);
  if (snap) camera.position.copy(_v); else camera.position.lerp(_v, 0.5);
  camera.lookAt(ox + fx * (2.6 + push * 2), 1.22 + Math.sin(t * 1.3) * 0.015, oz + fz * (2.6 + push * 2));
  camera.fov += ((e > 0.85 ? 40 : 47) - camera.fov) * 0.08;
  camera.updateProjectionMatrix();
}

function updateIntro(dt) {
  const I = state.intro;
  I.t += dt;
  const t = I.t;
  const u = clamp(t / INTRO.walk, 0, 1);
  const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  const dx = INTRO.ex - INTRO.sx, dz = INTRO.ez - INTRO.sz;
  operator.position.set(lerp(INTRO.sx, INTRO.ex, e), 0, lerp(INTRO.sz, INTRO.ez, e));
  operator.rotation.y = Math.atan2(-dx, -dz);
  if (u < 1) {
    const speedK = u < 0.12 || u > 0.88 ? 0.55 : 1;
    I.phase += dt * 8.6 * speedK;
    poseSoldier(operator, I.phase, 0.68 * speedK, 0);
    operator.position.y = Math.abs(Math.sin(I.phase)) * 0.04;
    handDrone.position.y = 1.06 + Math.sin(I.phase * 2) * 0.012;
  } else {
    poseSoldier(operator, 0, 0, 0.6);
    operator.position.y = lerp(operator.position.y, -0.05, Math.min(1, dt * 5));
    handDrone.position.y = 0.92;
    handDrone.rotation.x = -0.35;
  }
  // captions
  let idx = 0;
  for (let i = 0; i < INTRO.lines.length; i++) if (t >= INTRO.lines[i][0]) idx = i;
  if (idx !== I.textIdx) {
    I.textIdx = idx;
    const el = $('#intro-text');
    el.style.opacity = '0';
    setTimeout(() => { el.textContent = INTRO.lines[idx][1]; el.style.opacity = '1'; }, 140);
    audio.beep(520 + idx * 40, 0.05, 0.035);
  }
  positionIntroCamera(t);
  if (t >= INTRO.dur) {
    $('#intro-ui').classList.add('hidden');
    transition(() => enterRound());
  }
}

/* ================================================================ round flow */
function countsDone() {
  const c = battle.counts;
  return c.fuel >= battle.targets.fuel && c.armor >= battle.targets.armor && c.ammo >= battle.targets.ammo;
}

function enterRound() {
  createBattle();
  const spec = droneSpec();
  state.kit = clamp(Math.round(save.kitCount || spec.maxDrones), 1, spec.maxDrones);
  state.dronesUsed = 0; state.roundTime = 0; state.alive = true;
  state.deadTimer = 0; state.deadElapsed = 0; state.finishing = false; state.finishT = 0;
  state.signalT = 0; state.rssi = -52; state.glitch = false; state.roundActive = true;
  state.deathPos.set(0, 0, 0); state.menuT = 0;

  hideScreens(); $('#intro-ui').classList.add('hidden'); showHud();
  clearBodyState(); document.body.classList.add('flying');
  hideBanner(); clearNotice(); clearFeed(); setPrompt(null); resetHudCache();
  buildPips(state.kit); buildMarkers(battle.vehicles);
  updatePips(0, state.kit);
  placeOperatorAtPad();

  flight.acro = false;
  resetFlight(flight, LX, 1.55, LZ, 0, spec);
  setDroneVisual(droneModel, flight);
  droneModel.visible = true;
  camera.fov = 76; camera.updateProjectionMatrix();
  camera.position.copy(flight.pos);

  state.mode = 'flight';
  keys.clear(); resetSticks();
  notice(`ДРОН 1 / ${state.kit} · НА БОЕВОМ КУРСЕ`, '', 2.6);
}

function spawnNextDrone() {
  const spec = droneSpec();
  resetFlight(flight, LX, 1.55, LZ, 0, spec);
  flight.acro = false;
  setDroneVisual(droneModel, flight);
  droneModel.visible = true;
  state.alive = true; state.deadTimer = 0; state.deadElapsed = 0;
  hideBanner();
  document.body.classList.add('flying');
  updatePips(state.dronesUsed, state.kit);
  notice(`ДРОН ${state.dronesUsed + 1} / ${state.kit} · НА БОЕВОМ КУРСЕ`, '', 2.2);
  audio.beep(760, 0.07, 0.05);
}

function toggleAcro() {
  if (!state.alive || state.mode !== 'flight') return;
  flight.acro = !flight.acro;
  if (flight.acro) flight.throttle = clamp(flight.thrust, 0.3, 0.85);
  notice(flight.acro ? 'ACRO · РУЧНОЙ РЕЖИМ' : 'ANGLE · СТАБИЛИЗАЦИЯ', 'warn', 1.4);
  audio.beep(flight.acro ? 620 : 880, 0.08, 0.06);
}

/* ================================================================ damage / fuse */
function boomAt(pos, size = 1, huge = false) {
  const d = camera.position.distanceTo(pos);
  const att = clamp(1.2 - d / 280, 0.1, 1);
  const s = Math.max(0.3, size * (0.45 + 0.65 * att) + (huge ? 0.25 : 0));
  audio.explosion(s);
}

function detonate(forced = null) {
  if (!state.alive || state.mode !== 'flight') return;
  const spec = droneSpec();
  const pos = flight.pos.clone();
  explosionFx(pos, 1.3 + (spec.blast - 4.6) * 0.1, false);
  boomAt(pos, 1.05, false);
  fxState.shake = Math.min(1.4, fxState.shake + 0.45);
  let near = forced;
  if (!near) near = nearestTarget(pos, spec.blast + 6);
  if (near) {
    const v = forced ? forced.v : near.v;
    if (forced || near.dist <= spec.blast + 1.5) {
      const loc = forced ? forced.local : v.group.worldToLocal(pos.clone());
      directImpact(v, loc, pos, spec.blast);
    } else splashAt(pos, spec.blast, null);
  } else {
    splashAt(pos, spec.blast, null);
  }
  destroyDrone('fuse', true);
}

function destroyDrone(cause, silent = false) {
  if (!state.alive) return;
  state.alive = false;
  const p = flight.pos.clone();
  if (!silent) {
    explosionFx(p, 0.75, false);
    boomAt(p, 0.65, false);
  }
  state.deathPos.copy(flight.pos);
  state.deathQuat.copy(flight.quat).multiply(CAM_TILT);
  state.deathFov = camera.fov;
  state.deadElapsed = 0;
  droneModel.visible = false;
  state.dronesUsed++;
  const remaining = Math.max(0, state.kit - state.dronesUsed);
  state.deadTimer = cause === 'fuse' ? 2.25 : 2.6;
  const titles = { fuse: 'БЧ СРАБОТАЛА', net: 'СЕТЬ ПОГЛОТИЛА ДРОН', battery: 'АКБ РАЗРЯЖЕНА', signal: 'СИГНАЛ ПОТЕРЯН', crash: 'ДРОН РАЗБИТ' };
  showBanner(titles[cause] || 'СИГНАЛ ПОТЕРЯН', remaining > 0
    ? `ЗАПУСК СЛЕДУЮЩЕГО ДРОНА · В КОМПЛЕКТЕ ОСТАЛОСЬ ${remaining}`
    : 'ДРОНЫ ЗАКОНЧИЛИСЬ · СВЯЗЬ С ОПЕРАТОРОМ ПОТЕРЯНА');
  updatePips(state.dronesUsed, state.kit);
  document.body.classList.remove('flying', 'glitching');
  setPrompt(null);
  audio.setEngine(0, 0, false);
  if (remaining === 0) {
    state.finishing = true; state.finishT = 0;
  }
}

function finishRound(win) {
  if (state.mode === 'result') return;
  state.mode = 'result'; state.roundActive = false; state.alive = false; state.finishing = false; state.resultT = 0;
  hideBanner(); setPrompt(null); droneModel.visible = false; hideHud(); clearNotice(); clearFeed();
  clearBodyState(); audio.setEngine(0, 0, false);
  keys.clear(); resetSticks();

  const c = battle.counts;
  const left = Math.max(0, state.kit - state.dronesUsed);
  const timeBonus = win ? Math.max(0, 90 - state.roundTime) * 2 : 0;
  const reward = Math.round(c.fuel * 110 + c.armor * 160 + c.ammo * 220 + (win ? 350 : 0) + left * 45 + timeBonus);
  save.credits += reward; persist(); updateCredits();

  $('#result-eyebrow').textContent = win ? 'РЕЙД ЗАВЕРШЁН // СЕКТОР «ГРАНИТ»' : 'СВЯЗЬ ПОТЕРЯНА // СЕКТОР «ГРАНИТ»';
  $('#result-title').textContent = win ? 'ЦЕЛИ ПОРАЖЕНЫ' : 'РЕЙД ПРОВАЛЕН';
  $('#result-sub').textContent = win
    ? 'Колонна ГСМ сожжена, бронегруппа выведена из строя, склад БК детонировал. Передовая прикрыта — награда зачислена на счёт оператора.'
    : 'Комплект FPV исчерпан, часть целей уцелела. Противник продолжает движение к передовой — собери новый комплект в ангаре и зайди снова.';
  $('#res-fuel').textContent = `${c.fuel} / ${battle.targets.fuel}`;
  $('#res-armor').textContent = `${c.armor} / ${battle.targets.armor}`;
  $('#res-ammo').textContent = `${c.ammo} / ${battle.targets.ammo}`;
  $('#res-time').textContent = fmtTime(state.roundTime);
  $('#res-drones').textContent = `${state.dronesUsed} / ${state.kit}`;
  $('#res-credits').textContent = `+${reward}`;
  showScreen('screen-result');
}

function pauseGame() {
  if (state.mode !== 'flight') return;
  state.mode = 'pause';
  showScreen('screen-pause');
  document.body.classList.remove('flying');
  audio.setEngine(0, 0, false);
  keys.clear(); resetSticks();
}
function resumeGame() {
  if (state.mode !== 'pause') return;
  state.mode = 'flight';
  hideScreens();
  if (state.alive) document.body.classList.add('flying');
}
function handleEscape() {
  if (state.mode === 'flight') pauseGame();
  else if (state.mode === 'pause') resumeGame();
  else if (state.mode === 'garage' || state.mode === 'help') transition(openMenu);
}

/* ================================================================ input: keyboard */
const keys = new Set();
const FLIGHT_CODES = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'KeyC', 'KeyF', 'KeyX', 'ShiftLeft', 'ShiftRight',
  'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);

window.addEventListener('keydown', e => {
  if (FLIGHT_CODES.has(e.code) && (state.mode === 'flight' || state.mode === 'intro')) e.preventDefault();
  if (e.repeat) return;
  keys.add(e.code);
  if (e.code === 'KeyF' && state.mode === 'flight') detonate();
  if (e.code === 'KeyC' && state.mode === 'flight') toggleAcro();
  if (e.code === 'KeyM') toggleSound();
  if (e.code === 'KeyP' || e.code === 'Escape') handleEscape();
  if (e.code === 'Space' && state.mode === 'intro') skipIntro();
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); resetSticks(); });

/* ================================================================ input: mouse / touch */
const touch = { lx: 0, ly: 0, rx: 0, ry: 0 };
const stickState = { left: null, right: null };

function resetSticks() {
  touch.lx = touch.ly = touch.rx = touch.ry = 0;
  stickState.left = stickState.right = null;
  for (const id of ['#stick-l', '#stick-r']) {
    const el = $(id); if (!el) continue;
    const knob = el.querySelector('i');
    if (knob) knob.style.transform = 'translate(-50%,-50%)';
  }
}
function bindStick(sel, side) {
  const el = $(sel); const knob = el.querySelector('i');
  const R = 38;
  const update = e => {
    const r = el.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const m = Math.hypot(dx, dy);
    if (m > R) { dx = dx / m * R; dy = dy / m * R; }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    const nx = dx / R, ny = dy / R;
    if (side === 'left') { touch.lx = nx; touch.ly = ny; }
    else { touch.rx = nx; touch.ry = ny; }
  };
  el.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    stickState[side] = e.pointerId;
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    update(e);
  });
  el.addEventListener('pointermove', e => {
    if (stickState[side] !== e.pointerId) return;
    e.preventDefault(); update(e);
  });
  const end = e => {
    if (stickState[side] !== e.pointerId) return;
    stickState[side] = null;
    knob.style.transform = 'translate(-50%,-50%)';
    if (side === 'left') { touch.lx = touch.ly = 0; } else { touch.rx = touch.ry = 0; }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
}

const fireBtn = $('#btn-fire-touch');
fireBtn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); detonate(); });
fireBtn.addEventListener('contextmenu', e => e.preventDefault());

const canvasEl = $('#world');
canvasEl.addEventListener('pointerdown', e => {
  if (state.mode === 'flight' && state.alive) { e.preventDefault(); detonate(); }
});
canvasEl.addEventListener('contextmenu', e => e.preventDefault());
window.addEventListener('touchmove', e => { if (state.mode === 'flight' || state.mode === 'intro') e.preventDefault(); }, { passive: false });

function readInput() {
  const k = c => keys.has(c);
  let pitch = 0, roll = 0, yaw = 0;
  if (k('KeyW')) pitch += 1; if (k('KeyS')) pitch -= 1;
  if (k('KeyD')) roll += 1; if (k('KeyA')) roll -= 1;
  if (k('KeyQ') || k('ArrowLeft')) yaw += 1; if (k('KeyE') || k('ArrowRight')) yaw -= 1;
  pitch = clamp(pitch - touch.ry, -1, 1);
  roll = clamp(roll + touch.rx, -1, 1);
  yaw = clamp(yaw - touch.lx, -1, 1);
  const lift = clamp(-touch.ly, -1, 1);
  const liftUp = k('ShiftLeft') || k('ShiftRight') || k('ArrowUp');
  const liftDown = k('KeyX') || k('ArrowDown');
  return { pitch, roll, yaw, lift, liftUp, liftDown };
}

/* ================================================================ camera in flight */
function applyFlightCamera(dt) {
  _off.set(0, 0.09, -0.24).applyQuaternion(flight.quat);
  camera.position.copy(flight.pos).add(_off);
  _q.copy(flight.quat).multiply(CAM_TILT);
  camera.quaternion.copy(_q);
  const sh = Math.min(1.2, fxState.shake);
  if (sh > 0.01) {
    const t = performance.now() * 0.001;
    camera.position.x += Math.sin(t * 53) * sh * 0.05;
    camera.position.y += Math.cos(t * 47) * sh * 0.05;
    camera.rotateZ(Math.sin(t * 41) * sh * 0.02);
  }
  // subtle motor vibration + bank feel
  const sp = flight.vel.length();
  const t = performance.now() * 0.001;
  camera.rotateX(Math.sin(t * 38) * 0.0022 * (0.4 + flight.thrust));
  camera.rotateY(Math.sin(t * 31) * 0.0014);
  const fov = (window.innerWidth < 700 ? 82 : 74) + Math.min(14, sp * 0.5);
  camera.fov += (fov - camera.fov) * Math.min(1, dt * 3.5);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

function applyDeathCamera(dt) {
  state.deadElapsed += dt;
  camera.position.copy(state.deathPos);
  camera.position.y = Math.max(0.55, state.deathPos.y - state.deadElapsed * 0.7);
  camera.quaternion.copy(state.deathQuat);
  const t = performance.now() * 0.001;
  camera.rotateZ(t * 0.35);
  camera.fov += (68 - camera.fov) * Math.min(1, dt * 2);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}

/* ================================================================ flight frame update */
function updateFlight(dt) {
  state.roundTime += dt;
  updateBattle(dt);
  updateFx(dt);

  if (state.alive) {
    const spec = droneSpec();
    const inp = readInput();
    const prevY = flight.pos.y;
    stepFlight(flight, dt, inp, spec);
    setDroneVisual(droneModel, flight);

    const near = nearestTarget(flight.pos, 600);
    const opDist = Math.hypot(flight.pos.x - LX, flight.pos.y - 1.4, flight.pos.z - LZ);
    const t = performance.now() * 0.001;
    state.rssi = -(50 + opDist * 0.095) + Math.sin(t * 11) * 1.8 + Math.sin(t * 3.7) * 1.4;
    state.glitch = flight.battery < 0.1 || opDist > 455;
    if (opDist > 468) {
      state.signalT += dt;
      if (state.signalT > 1.1) {
        destroyDrone('signal');
      }
    } else state.signalT = Math.max(0, state.signalT - dt);

    // ---- world collisions (ground, ruins)
    if (state.alive) {
      let gy = terrainHeight(flight.pos.x, flight.pos.z);
      // ruins (AABB approximation)
      for (const r of RUIN_BOXES) {
        if (Math.abs(flight.pos.x - r.x) < r.hw && Math.abs(flight.pos.z - r.z) < r.hd && flight.pos.y < r.maxY + 0.15) {
          if (prevY >= r.maxY - 0.3 && flight.vel.y <= 0) {
            if (flight.vel.y < -7 || Math.abs(flight.vel.x) > 9 || Math.abs(flight.vel.z) > 9) {
              destroyDrone('crash');
            } else {
              flight.pos.y = r.maxY + 0.16; flight.vel.y = 0; flight.vel.x *= 0.65; flight.vel.z *= 0.65;
            }
          } else {
            const px = r.hw - Math.abs(flight.pos.x - r.x), pz = r.hd - Math.abs(flight.pos.z - r.z);
            const sp = flight.vel.length();
            if (sp > 6.5) { destroyDrone('crash'); }
            else if (px < pz) {
              flight.pos.x = r.x + Math.sign(flight.pos.x - r.x || 1) * (r.hw + 0.14); flight.vel.x *= -0.15;
            } else {
              flight.pos.z = r.z + Math.sign(flight.pos.z - r.z || 1) * (r.hd + 0.14); flight.vel.z *= -0.15;
            }
          }
          if (!state.alive) break;
        }
      }
      gy = Math.max(gy, terrainHeight(flight.pos.x, flight.pos.z));
      if (state.alive && flight.pos.y <= gy + 0.14) {
        flight.pos.y = gy + 0.14;
        const impact = Math.abs(flight.vel.y) + Math.hypot(flight.vel.x, flight.vel.z) * 0.4;
        if (flight.battery <= 0) {
          destroyDrone('battery', true);
        } else if (impact > 5.2) {
          destroyDrone('crash');
        } else {
          if (flight.vel.y < 0) flight.vel.y = -flight.vel.y * 0.16;
          flight.vel.x *= 0.68; flight.vel.z *= 0.68;
          if (impact > 2.2 && Math.random() < dt * 22) {
            for (let i = 0; i < 4; i++) smokePool.spawn(flight.pos.x, gy + 0.2, flight.pos.z, rand(-1.5, 1.5), rand(0.5, 1.4), rand(-1.5, 1.5), rand(0.8, 1.5), 0.35, 1.3, [0.32, 0.28, 0.2], [0.42, 0.4, 0.35], 0.5, 1.2, 0.2);
          }
          // in angle mode landing leaves the quad skidding on the ground
        }
      }
    }

    // ---- vehicle collisions (net / hull) => contact fuse
    if (state.alive) {
      const hit = collideVehicles(flight.pos, 0.16);
      if (hit) {
        if (hit.part === 'net') {
          absorbInNet(hit.v, flight.pos.clone());
          destroyDrone('net', true);
        } else {
          detonate({ v: hit.v, local: hit.local });
        }
      }
    }

    // ---- battery exhausted tilt / descent
    if (state.alive && flight.battery <= 0 && flight.pos.y <= terrainHeight(flight.pos.x, flight.pos.z) + 0.2) {
      destroyDrone('battery', true);
    }

    if (state.alive) {
      applyFlightCamera(dt);
      audio.setEngine(clamp(flight.thrust, 0, 1), flight.vel.length(), true);
    }
  } else {
    applyDeathCamera(dt);
    audio.setEngine(0, 0, false);
    if (state.deadTimer > 0) {
      state.deadTimer -= dt;
      if (state.deadTimer <= 0) {
        const remaining = state.kit - state.dronesUsed;
        if (remaining > 0 && !state.finishing) spawnNextDrone();
        else if (remaining > 0 && state.finishing && state.finishT < 0.5) spawnNextDrone();
      }
    }
  }

  // ---- objective completion / round end
  if (state.alive && countsDone() && !state.finishing) {
    state.finishing = true; state.finishT = 0;
    notice('ЗАДАЧА ВЫПОЛНЕНА · ВЫХОД ИЗ ЗОНЫ', '', 3.0);
    audio.beep(1100, 0.12, 0.07);
  }
  if (state.finishing) {
    state.finishT += dt;
    const settle = state.finishT < 2.3 || battlePending();
    if (!settle || state.finishT > 6.5) {
      finishRound(countsDone());
      return;
    }
  }

  // ---- HUD + markers
  const nearT = nearestTarget(flight.pos, 600);
  updateHud({
    flight, time: state.roundTime, speed: flight.vel.length(),
    alt: flight.pos.y - terrainHeight(flight.pos.x, flight.pos.z),
    dist: nearT ? nearT.dist : 0, eta: batteryEta(flight), rssi: state.rssi,
    counts: battle.counts, glitch: state.glitch,
  });
  updateMarkers(camera, battle.vehicles);
  if (state.alive) {
    const near = nearestTarget(flight.pos, 20);
    setPrompt(near ? { name: near.v.name, dist: near.dist } : null);
  }
}

/* ================================================================ battle hooks */
battleHooks.message = (msg, cls) => {
  if (state.mode !== 'flight') return;
  notice(msg, cls === 'warn' ? 'warn' : cls === 'bad' ? 'bad' : '', 2.1);
};
battleHooks.feed = (text, cls) => {
  if (state.mode !== 'flight' && state.mode !== 'pause') return;
  feed(text, cls === 'warn' ? 'warn' : cls === 'kill' ? 'kill' : '');
};
battleHooks.kill = (key, counts, v) => {
  removeMarker(v);
  if (state.mode !== 'flight') return;
  audio.beep(key === 'ammo' ? 1320 : key === 'armor' ? 880 : 1040, 0.11, 0.08);
};
battleHooks.boom = (pos, size, huge) => { boomAt(pos, size, huge); };
battleHooks.shell = () => {};
battleHooks.flash = () => {};
battleHooks.shake = () => {};

/* ================================================================ main loop */
let last = performance.now();
function update(dt) {
  switch (state.mode) {
    case 'menu':
    case 'garage':
    case 'help':
    case 'wait':
      updateBattle(dt); updateFx(dt); updateMenuCamera(dt, state.mode === 'garage' ? 'garage' : 'menu');
      break;
    case 'intro':
      updateBattle(dt); updateFx(dt); updateIntro(dt);
      break;
    case 'flight':
      updateFlight(dt);
      break;
    case 'result':
      state.resultT += dt;
      updateBattle(dt); updateFx(dt); updateMenuCamera(dt, 'result');
      break;
    case 'pause':
      // world frozen; keep camera as is
      break;
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
  last = now;
  update(dt);
  renderer.render(scene, camera);
}

/* ================================================================ boot */
bootUi();
bindStick('#stick-l', 'left');
bindStick('#stick-r', 'right');
placeOperatorIdle();
resetHudCache();
state.menuT = 0;
camera.position.set(LX - 8.5, 6.3, LZ + 12.2);
camera.lookAt(LX + 5.2, 2.4, LZ - 27);
resizeView();
requestAnimationFrame(frame);

// lightweight QA / automation handle
window.__fpv = {
  state, flight, battle, detonate, enterRound, openMenu, openGarage, startIntro, finishRound, toggleAcro, pauseGame, resumeGame, renderer, camera,
  teleport(x, y, z) { flight.pos.set(x, y, z); flight.vel.set(0, 0, 0); },
  targetOf(kind) { return battle.vehicles.find(v => v.kind === kind && !v.destroyed && !v.disabled) || battle.vehicles.find(v => v.kind === kind && !v.destroyed) || null; },
};
