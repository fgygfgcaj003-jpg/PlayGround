import './style.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-500.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/cyrillic-800.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import '@fontsource/oswald/cyrillic-500.css';
import '@fontsource/oswald/cyrillic-600.css';
import '@fontsource/oswald/cyrillic-700.css';
import '@fontsource/oswald/latin-500.css';
import '@fontsource/oswald/latin-600.css';
import '@fontsource/oswald/latin-700.css';

import { CityGame } from './game/sim.js';
import { World3D } from './game/world3d.js';
import { SaveStore, newSlotId, formatDate } from './game/save.js';
import { buildDemoCity } from './game/demo.js';
import {
  BUILDINGS, TOOLS, CATEGORIES, CATEGORY_ITEMS, MODES, JAM_LIMIT, GRID, TILE, START_VIEW,
  fmtMoney, fmtNum, fmtTime, inGrid, tileToWorld, SAVE_VERSION,
} from './game/config.js';
import { icon } from './ui/icons.js';
import { loadSignModels } from './game/signs3d.js';

const $ = (id) => document.getElementById(id);
const canvas = $('scene');
const lobbyEl = $('lobby');
const hudEl = $('hud');
const modalRoot = $('modal-root');
const toastsEl = $('toasts');
const body = document.body;

const isCoarse = window.matchMedia('(pointer: coarse)').matches;
const store = new SaveStore();
let world;
let demoGame = null;

const state = {
  screen: 'lobby',
  game: null,
  mode: store.meta.mode === 'endless' ? 'endless' : 'hard',
  selected: 'road',
  category: 'roads',
  inspectTile: null,
  modal: null,
  modalBeforePause: false,
  paused: false,
  speed: 1,
  keys: new Set(),
  drag: null,
  stroke: null,
  tapPlan: null,
  gesture: null,
  mouse: { x: 0, y: 0 },
  mouseInside: false,
  touchPointers: new Map(),
  hoverTile: null,
  lastError: { text: '', t: 0 },
  pendingDelete: null,
  autosaveT: 0,
  hudT: 0,
  minimapT: 0,
  planHtml: '',
  inspectHtml: '',
  lastInspectKey: '',
  gameOverShown: false,
  savedFlashT: 0,
  lastHonkPlay: 0,
  lastHonkToast: 0,
  botToastT: 0,
};

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(text, type = 'info', ttl = 3200) {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const ico = type === 'success' ? 'check' : type === 'danger' ? 'jam' : type === 'warn' ? 'info' : 'info';
  el.innerHTML = `<span class="toast-ic">${icon(ico)}</span><span>${esc(text)}</span>`;
  toastsEl.appendChild(el);
  while (toastsEl.children.length > 4) toastsEl.removeChild(toastsEl.firstChild);
  window.setTimeout(() => { el.classList.add('out'); window.setTimeout(() => el.remove(), 320); }, ttl);
}

function errorToast(text) {
  const now = performance.now();
  if (state.lastError.text === text && now - state.lastError.t < 1800) return;
  state.lastError = { text, t: now };
  toast(text, 'warn', 2400);
}

// ------------------------------------------------------------ audio (horns)
let audioCtx = null;
function ensureAudio() {
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  } catch { /* audio is optional */ }
  return audioCtx;
}

function playHonk(kind = 'car', volume = 1, pan = 0) {
  const vel = Math.max(0, Math.min(1, volume));
  if (vel <= 0.02) return;
  const now = performance.now();
  if (now - state.lastHonkPlay < 170) return;
  state.lastHonkPlay = now;
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + 0.008;
    const bus = kind === 'bus';
    const dur = bus ? 0.66 : 0.44;
    const base = bus ? 208 : 392;
    const detune = 1 + (Math.random() - 0.5) * 0.03;
    const out = ctx.createGain();
    // Horn body: two reedy tones a major third apart (classic dual car horn),
    // mild saturation and a low-pass so it reads as a horn, not a synth beep.
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bus ? 1700 : 2250, t0);
    filter.Q.value = 0.75;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i / 255) * 2 - 1;
      curve[i] = Math.tanh(x * 1.8) / Math.tanh(1.8);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    const mix = ctx.createGain();
    mix.gain.value = 0.5;
    const freqs = [base * detune, base * 1.26 * detune];
    for (let i = 0; i < 2; i++) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.62 : 0.46;
      osc.frequency.setValueAtTime(freqs[i] * 0.96, t0);
      osc.frequency.exponentialRampToValueAtTime(freqs[i], t0 + 0.045);
      osc.connect(g); g.connect(mix);
      osc.start(t0); osc.stop(t0 + dur + 0.04);
    }
    mix.connect(shaper); shaper.connect(filter); filter.connect(out);
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      const p = Math.max(-1, Math.min(1, Number.isFinite(pan) ? pan : 0));
      panner.pan.setValueAtTime(p, t0);
      out.connect(panner);
      panner.connect(ctx.destination);
    } else {
      out.connect(ctx.destination);
    }
    const peak = (bus ? 0.17 : 0.135) * vel;
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + 0.015);
    out.gain.setTargetAtTime(peak * 0.82, t0 + 0.05, 0.09);
    out.gain.setValueAtTime(peak * 0.82, t0 + Math.max(0.1, dur - 0.09));
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  } catch { /* ignore audio errors */ }
}

// ============================================================ LOBBY
function renderLobby() {
  state.screen = 'lobby';
  body.dataset.screen = 'lobby';
  hudEl.classList.add('hidden');
  lobbyEl.classList.remove('hidden');
  lobbyEl.innerHTML = `
    <div class="lobby-shade"></div>
    <div class="lobby-inner">
      <header class="brand">
        <div class="brand-logo">М</div>
        <div>
          <div class="brand-kicker">3D-симулятор города и транспорта</div>
          <h1>МЕГАПОЛИС</h1>
          <p class="brand-sub">Город, который едет</p>
        </div>
      </header>
      <div class="lobby-cols">
        <section class="glass panel new-panel">
          <div class="panel-title"><span>Новый город</span><span class="pill">С нуля</span></div>
          <p class="panel-lead">Чистая долина с рекой в вашем распоряжении. Проектируйте дороги, расширяйте магистрали, стройте районы и управляйте потоками.</p>
          <label class="field-label" for="city-name">Название города</label>
          <input id="city-name" class="text-input" maxlength="26" autocomplete="off" placeholder="Например, Новоречье" value="${esc(store.meta.name || '')}" />
          <div class="mode-cards" id="mode-cards">
            ${Object.values(MODES).map(m => `
              <button type="button" class="mode-card ${m.id === state.mode ? 'active' : ''}" data-act="mode" data-mode="${m.id}">
                <span class="mode-ico ${m.id}">${icon(m.id === 'hard' ? 'jam' : 'leaf')}</span>
                <span class="mode-body"><b>${m.name}</b><em>${m.tag}</em><small>${m.desc}</small></span>
                <span class="mode-check">${icon('check')}</span>
              </button>`).join('')}
          </div>
          <button type="button" class="btn primary big" data-act="new-game">${icon('play')}<span>Основать город</span></button>
          <div class="lobby-controls">
            <span>${icon('cursor')} Перетаскивание — камера</span>
            <span>${icon('expand')} Колесо / щипок — масштаб</span>
            <span>${icon('road')} Клик — строительство</span>
          </div>
        </section>
        <section class="glass panel saves-panel">
          <div class="panel-title"><span>Сохранения</span><span class="pill" id="saves-count">0</span></div>
          <div id="saves-list" class="saves-list"></div>
        </section>
      </div>
      <footer class="lobby-foot">
        <span>МЕГАПОЛИС · открытый город без готовых шаблонов<br><span class="credit">Дорожные знаки: «Modular Russian Road Signs Pack (URBAN)» — Unka II, CC-BY-4.0</span></span>
        <button type="button" class="link-btn" data-act="controls">${icon('info')} Управление и правила</button>
      </footer>
    </div>`;
  refreshSaves();
}

function refreshSaves() {
  const list = store.list();
  const listEl = $('saves-list');
  const countEl = $('saves-count');
  if (!listEl) return;
  countEl.textContent = String(list.length);
  if (!list.length) {
    listEl.innerHTML = `<div class="saves-empty">
      <div class="empty-ico">${icon('save')}</div>
      <b>Пока нет сохранений</b>
      <span>Оснуйте город — он появится здесь. Игра также сохраняется автоматически.</span>
    </div>`;
    return;
  }
  listEl.innerHTML = list.map(item => {
    const d = item.data;
    const mode = MODES[d.mode] || MODES.endless;
    const failed = d.status === 'failed';
    return `<div class="save-card ${failed ? 'failed' : ''}">
      <div class="save-main">
        <div class="save-name"><span>${esc(d.name || 'Без названия')}</span><span class="tag ${d.mode}">${failed ? 'Провал' : mode.name}</span></div>
        <div class="save-meta">
          <span>${icon('people')} ${fmtNum(d.pop || d.stats?.peakPop || 0)}</span>
          <span>${icon('money')} ${fmtMoney(d.budget || 0)}</span>
          <span>${icon('clock')} ${formatDate(d.savedAt)}</span>
        </div>
      </div>
      <div class="save-actions">
        <button type="button" class="btn small primary-ghost" data-act="load-save" data-id="${esc(item.id)}">${icon('play')}<span>${failed ? 'Открыть' : 'Продолжить'}</span></button>
        <button type="button" class="icon-btn danger" data-act="delete-save" data-id="${esc(item.id)}" title="Удалить сохранение">${icon('trash')}</button>
      </div>
    </div>`;
  }).join('');
}

function selectMode(mode) {
  state.mode = mode === 'endless' ? 'endless' : 'hard';
  document.querySelectorAll('.mode-card').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
}

function startNewGame() {
  const input = $('city-name');
  const name = (input?.value || '').trim().slice(0, 26) || 'Новый город';
  store.setMeta({ name, mode: state.mode });
  const game = new CityGame({ slotId: newSlotId(), name, mode: state.mode, seed: (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0 });
  enterGame(game);
  toast('Добро пожаловать! Начните с прокладки дороги — выберите «Дорога» и ведите по земле.', 'info', 5200);
}

function loadGame(id) {
  const data = store.load(id);
  if (!data) { toast('Сохранение не найдено', 'warn'); refreshSaves(); return; }
  try {
    const game = new CityGame({ slotId: id, name: data.name, mode: data.mode, seed: data.seed, load: data });
    enterGame(game);
    if (game.status === 'failed') showGameOver(true);
    else toast(`Город «${game.name}» загружен`, 'success');
  } catch (e) {
    console.error(e);
    toast('Не удалось загрузить сохранение', 'danger');
  }
}

function deleteSaveFlow(id) {
  const item = store.get(id);
  if (!item) return;
  state.pendingDelete = id;
  openModal(`
    <div class="modal-card small">
      <div class="modal-ico danger">${icon('trash')}</div>
      <h2>Удалить сохранение?</h2>
      <p>Город «${esc(item.data.name)}» будет удалён без возможности восстановления.</p>
      <div class="modal-actions">
        <button type="button" class="btn ghost" data-act="close-modal">Отмена</button>
        <button type="button" class="btn danger" data-act="confirm-delete">${icon('trash')}<span>Удалить</span></button>
      </div>
    </div>`);
}

// ============================================================ HUD
function renderHUD() {
  hudEl.classList.remove('hidden');
  hudEl.innerHTML = `
    <header class="hud-top">
      <div class="hud-city">
        <div class="city-logo">М</div>
        <div class="city-title"><b id="hud-city-name"></b><span id="hud-mode" class="tag"></span></div>
      </div>
      <div class="hud-stats">
        <div class="stat money" title="Бюджет города"><span class="stat-ic">${icon('money')}</span><div><b id="st-money">0 ₽</b><small id="st-income">+0 ₽/мин</small></div></div>
        <div class="stat" title="Население города"><span class="stat-ic">${icon('people')}</span><div><b id="st-pop">0</b><small>жителей</small></div></div>
        <div class="stat" id="stat-flow" title="Доля автомобилей в движении"><span class="stat-ic">${icon('flow')}</span><div><b id="st-flow">100%</b><small>поток</small></div></div>
        <div class="stat" title="Автомобили и автобусы"><span class="stat-ic">${icon('car')}</span><div><b id="st-cars">0</b><small id="st-buses">авто</small></div></div>
        <div class="stat jam-stat" id="stat-jam" title="Время до остановки города"><span class="stat-ic">${icon('jam')}</span><div><b id="st-jam">05:00</b><small id="st-jam-label">запас до коллапса</small><i class="jam-bar"><span id="jam-bar-fill"></span></i></div></div>
      </div>
      <div class="hud-actions">
        <div class="speed-group" role="group" aria-label="Скорость игры">
          <button type="button" class="icon-btn" data-act="pause" id="btn-pause" title="Пауза (Пробел)">${icon('pause')}</button>
          <button type="button" class="speed-btn active" data-act="speed" data-speed="1">1×</button>
          <button type="button" class="speed-btn" data-act="speed" data-speed="2">2×</button>
          <button type="button" class="speed-btn" data-act="speed" data-speed="3">3×</button>
        </div>
        <button type="button" class="icon-btn" data-act="save" id="btn-save" title="Сохранить город">${icon('save')}</button>
        <button type="button" class="icon-btn" data-act="menu" title="Меню (Esc)">${icon('menu')}</button>
      </div>
    </header>
    <aside class="hud-left">
      <div class="glass minimap-card">
        <div class="card-head"><span>Карта города</span><span id="mini-time">00:00</span></div>
        <canvas id="minimap" width="288" height="288"></canvas>
        <div class="mini-legend"><span><i class="dot road"></i>Дороги</span><span><i class="dot home"></i>Жильё</span><span><i class="dot car"></i>Транспорт</span></div>
      </div>
      <div class="glass plan-card" id="plan-card"></div>
    </aside>
    <aside class="glass inspect-card hidden" id="inspect-card"></aside>
    <div class="hud-bottom">
      <div id="plan-chip" class="plan-chip hidden">
        <span class="plan-chip-ic">${icon('road')}</span>
        <span id="plan-chip-text"></span>
        <button type="button" class="plan-chip-cancel" data-act="cancel-plan">Отмена</button>
      </div>
      <div id="tool-hint" class="tool-hint"></div>
      <div class="glass dock">
        <div class="dock-top">
          <div class="dock-tabs" id="dock-tabs"></div>
          <div class="dock-quick">
            <button type="button" class="quick-btn" data-act="select" data-key="inspect" id="btn-inspect">${icon('cursor')}<span>Обзор</span></button>
            <button type="button" class="quick-btn danger" data-act="select" data-key="bulldoze" id="btn-bulldoze">${icon('bulldoze')}<span>Снести</span></button>
          </div>
        </div>
        <div class="dock-items" id="dock-items"></div>
      </div>
    </div>`;
  bindMinimap();
  renderTouchControls();
  renderDock();
  updateToolUI();
}

function currentToolInfo() {
  const key = state.selected;
  if (TOOLS[key]) return { key, type: 'tool', cfg: TOOLS[key], kind: TOOLS[key].kind };
  const cfg = BUILDINGS[key];
  if (cfg) return { key, type: 'building', cfg, kind: 'building', btype: cfg.id };
  return { key: 'inspect', type: 'tool', cfg: TOOLS.inspect, kind: 'inspect' };
}

function costLabel(key, cfg) {
  if (BUILDINGS[key]) return fmtMoney(cfg.cost);
  if (key === 'bridge') return `${fmtNum(cfg.cost)} ₽ / вода`;
  if (cfg.tileCost) return `от ${fmtNum(cfg.cost)} ₽ / кл.`;
  return cfg.cost ? fmtMoney(cfg.cost) : 'бесплатно';
}

function renderDock() {
  const tabsEl = $('dock-tabs');
  const itemsEl = $('dock-items');
  if (!tabsEl || !itemsEl) return;
  const tabIcons = { roads: 'road', homes: 'cottage', services: 'shop', signs: 'signal' };
  tabsEl.innerHTML = CATEGORIES.map(c => `
    <button type="button" class="tab ${c.id === state.category ? 'active' : ''}" data-act="category" data-cat="${c.id}">
      ${icon(tabIcons[c.id] || 'info')}<span>${c.label}</span>
    </button>`).join('');
  itemsEl.innerHTML = (CATEGORY_ITEMS[state.category] || []).map(key => {
    const isB = !!BUILDINGS[key];
    const cfg = isB ? BUILDINGS[key] : TOOLS[key];
    if (!cfg) return '';
    const ico = isB ? key : (TOOLS[key]?.icon || 'info');
    const locked = isB && !state.game?.isUnlocked(key);
    const cost = costLabel(key, cfg);
    const sub = isB ? cfg.sub : (cfg.hint || '');
    return `<button type="button" class="item-card ${state.selected === key ? 'active' : ''} ${locked ? 'locked' : ''}" data-act="select" data-key="${key}">
      <span class="item-ic">${icon(ico)}</span>
      <span class="item-body"><b>${cfg.name}</b><small>${sub}</small><em>${cost}</em></span>
      ${locked ? `<span class="item-lock">${icon('lock')}<span>${cfg.unlockPop} жителей</span></span>` : ''}
    </button>`;
  }).join('');
  updatePaletteState();
}

function updatePaletteState() {
  const game = state.game;
  if (!game) return;
  document.querySelectorAll('.item-card').forEach(el => {
    const key = el.dataset.key;
    const cfg = BUILDINGS[key] || TOOLS[key];
    if (!cfg) return;
    el.classList.toggle('active', state.selected === key);
    const locked = !!BUILDINGS[key] && !game.isUnlocked(key);
    el.classList.toggle('locked', locked);
    el.classList.toggle('poor', !locked && state.screen === 'game' && game.budget < (cfg.cost || 0));
  });
  document.querySelectorAll('.tab').forEach(el => el.classList.toggle('active', el.dataset.cat === state.category));
  document.querySelectorAll('.quick-btn').forEach(el => el.classList.toggle('active', state.selected === el.dataset.key));
}

function updateToolUI() {
  const info = currentToolInfo();
  const hintEl = $('tool-hint');
  if (hintEl) {
    let text = '';
    if (info.kind === 'inspect') text = '<b>Обзор</b> — нажмите на здание или дорогу. Перетаскивание мышью вращает камеру.';
    else if (info.kind === 'bulldoze') text = `<b>Снести</b> — кликните по объекту. Возвращается часть стоимости.${isCoarse ? ' Два пальца — камера.' : ''}`;
    else if (info.type === 'building') text = `<b>${info.cfg.name}</b> — ${info.cfg.desc} <span class="hint-cost">${costLabel(info.key, info.cfg)}</span>`;
    else if (info.kind === 'sign') text = `<b>${info.cfg.name}</b> — ${info.cfg.hint}. После установки знак можно повернуть клавишей <b>R</b> или в «Обзоре». <span class="hint-cost">${costLabel(info.key, info.cfg)}</span>`;
    else text = `<b>${info.cfg.name}</b> — ${info.cfg.hint}. <span class="hint-cost">${costLabel(info.key, info.cfg)}</span>`;
    hintEl.innerHTML = text;
  }
  document.querySelectorAll('.item-card').forEach(el => el.classList.toggle('active', state.selected === el.dataset.key));
  document.querySelectorAll('.quick-btn').forEach(el => el.classList.toggle('active', state.selected === el.dataset.key));
}

function selectItem(key) {
  if (!TOOLS[key] && !BUILDINGS[key]) return;
  const game = state.game;
  if (!game) return;
  if (BUILDINGS[key] && !game.isUnlocked(key)) {
    toast(`${BUILDINGS[key].name} откроется при ${BUILDINGS[key].unlockPop} жителях`, 'warn');
    return;
  }
  cancelPlan();
  state.selected = key;
  if (TOOLS[key]) {
    if (['road', 'bridge', 'upgrade', 'rail'].includes(key)) state.category = 'roads';
    if (['signal', 'speed40', 'main'].includes(key)) state.category = 'signs';
  } else {
    state.category = BUILDINGS[key].cat;
  }
  renderDock();
  updateToolUI();
  world.showHover([], 'none');
}

function updateHudStats() {
  const game = state.game;
  if (!game) return;
  const s = game.getStats();
  const set = (id, v) => { const el = $(id); if (el && el.textContent !== v) el.textContent = v; };
  set('st-money', fmtMoney(s.budget));
  set('st-income', `${s.incomePerMin >= 0 ? '+' : ''}${fmtMoney(Math.round(s.incomePerMin))}/мин`);
  set('st-pop', fmtNum(s.pop));
  set('st-flow', `${Math.round((s.flow ?? 1) * 100)}%`);
  set('st-cars', fmtNum(s.cars));
  let carsSub = s.buses ? `авто · ${s.buses} авт.` : 'авто';
  if (s.trainActive) carsSub += ' · поезд';
  set('st-buses', carsSub);
  set('mini-time', fmtTime(s.time));
  set('hud-city-name', game.name || 'Новый город');
  const modeEl = $('hud-mode');
  if (modeEl) {
    const modeName = (MODES[game.mode] || MODES.hard).name;
    if (modeEl.textContent !== modeName) {
      modeEl.textContent = modeName;
      modeEl.className = `tag ${game.mode}`;
    }
  }
  const flowEl = $('stat-flow');
  if (flowEl) flowEl.dataset.level = s.flow >= 0.55 ? 'good' : s.flow >= 0.25 ? 'warn' : 'bad';
  const jamStat = $('stat-jam');
  if (jamStat) {
    const hard = game.mode === 'hard';
    jamStat.style.display = hard ? '' : 'none';
    if (hard) {
      const left = Math.max(0, JAM_LIMIT - s.jamSec);
      set('st-jam', fmtTime(left));
      set('st-jam-label', s.jamActive ? 'ГОРОД В ПРОБКЕ' : 'запас до коллапса');
      const fill = $('jam-bar-fill');
      if (fill) fill.style.width = `${Math.min(100, (s.jamSec / JAM_LIMIT) * 100).toFixed(1)}%`;
      jamStat.classList.toggle('active', s.jamActive);
    }
  }
  body.classList.toggle('jam-active', game.mode === 'hard' && s.jamActive);
  const pauseBtn = $('btn-pause');
  if (pauseBtn) pauseBtn.innerHTML = icon(state.paused || game.status !== 'active' ? 'play' : 'pause');
}

function updatePlanCard() {
  const game = state.game;
  const el = $('plan-card');
  if (!game || !el) return;
  let homes = 0, shops = 0, roads = 0, roadTiles = 0;
  for (const b of game.buildingOrder) {
    if (b.bot) continue;
    if (BUILDINGS[b.type].cat === 'homes') homes++;
    if (['shop', 'kiosk', 'farm', 'bath', 'factory'].includes(b.type)) shops++;
  }
  for (const row of game.tiles) for (const t of row) if (t.k === 'road' && !t.bot) roadTiles++;
  roads = roadTiles;
  const dataPoints = game.stats.trips || 0;
  const botConnected = Object.values(game.botConnections || {}).some(Boolean);
  const tasks = [
    { done: roads > 0, text: 'Проложите первые дороги', tip: 'Вкладка «Дороги» → «Дорога», тяните по земле' },
    { done: homes > 0, text: 'Постройте жильё', tip: 'Дом приводит жителей, налоги и автомобили' },
    { done: shops > 0, text: 'Постройте магазин или производство', tip: 'Жителям нужны места для поездок и работы' },
    { done: !!game.busSystemActive, text: 'Запустите автобусный маршрут', tip: 'Две остановки на связанных дорогах' },
    { done: !!game.rail?.routeValid, text: 'Запустите поезд: вокзал, депо и путь', tip: 'Вкладка «Дороги» → «Ж/Д путь»: соедините вокзал и депо, вагоны докупаются в депо' },
    { done: botConnected, text: 'Соедините город с соседями', tip: 'У каждого из четырёх городов-соседей своя тупиковая магистраль: проведите к каждому отдельную дорогу' },
    { done: dataPoints > 0 && (game.flow > 0.35 || game.pop < 10), text: 'Держите транспорт в движении', tip: 'Расширяйте узкие места и ставьте светофоры' },
  ];
  const firstOpen = tasks.findIndex(t => !t.done);
  const doneCount = tasks.filter(t => t.done).length;
  const html = `
    <div class="card-head"><span>${state.mode === 'hard' ? 'План развития' : 'Развитие города'}</span><span class="plan-count">${doneCount}/${tasks.length}</span></div>
    <ul class="plan-list">
      ${tasks.map((t, i) => `<li class="${t.done ? 'done' : i === firstOpen ? 'now' : ''}">
        <span class="plan-check">${t.done ? icon('check') : `<i>${i + 1}</i>`}</span>
        <span class="plan-body"><b>${t.text}</b>${i === firstOpen ? `<small>${t.tip}</small>` : ''}</span>
      </li>`).join('')}
    </ul>
    ${state.mode === 'hard'
      ? `<div class="plan-note danger">${icon('jam')}<span>Если движение встанет и продержится 5 минут подряд — город остановится.</span></div>`
      : `<div class="plan-note">${icon('leaf')}<span>Бесконечный режим: стройте город любого размера без риска проиграть.</span></div>`}
  `;
  if (html !== state.planHtml) { state.planHtml = html; el.innerHTML = html; }
}

function updateInspectCard() {
  const game = state.game;
  const el = $('inspect-card');
  if (!game || !el) return;
  if (!state.inspectTile) {
    if (!el.classList.contains('hidden')) { el.classList.add('hidden'); state.inspectHtml = ''; state.lastInspectKey = ''; }
    return;
  }
  const { gx, gz } = state.inspectTile;
  const t = game.tileAt(gx, gz);
  if (!t) { state.inspectTile = null; el.classList.add('hidden'); return; }
  let html = '';
  const key = `${gx},${gz}`;
  if (t.bId) {
    const b = game.buildings.get(t.bId);
    if (!b) { state.inspectTile = null; el.classList.add('hidden'); return; }
    const cfg = BUILDINGS[b.type];
    const isHome = cfg.cat === 'homes';
    const cars = isHome ? [...game.vehicles.values()].filter(v => v.kind === 'car' && v.homeId === b.id) : [];
    const freeSlots = b.slots.filter(s => !s.by).length;
    const rows = [];
    if (isHome) {
      rows.push(['Жители', `${fmtNum(cfg.capacity)} чел.`]);
      rows.push(['Автомобили', `${cars.length} шт.`]);
      rows.push(['Парковка', `${freeSlots} из ${b.slots.length} своб.`]);
      rows.push(['Налог', `${fmtMoney(cfg.tax)} / 20 с`]);
    } else if (b.type === 'busstop') {
      rows.push(['Маршрут', game.busSystemActive ? 'активен' : 'нужны 2 связанные остановки']);
      rows.push(['Ожидают', `${b.waiting || 0} чел.`]);
      rows.push(['Автобусы', `${[...game.vehicles.values()].filter(v => v.kind === 'bus').length} шт.`]);
      rows.push(['Посадки', fmtNum(game.stats.busRides || 0)]);
    } else if (b.type === 'station' || b.type === 'depot') {
      const rs = game.getRailSummary();
      if (cfg.income) rows.push(['Доход', `${fmtMoney(cfg.income)} / ${Math.round((cfg.interval || 20000) / 1000)} с`]);
      rows.push(['Ж/Д маршрут', rs.routeValid ? 'активен' : `не готов: ${rs.shortReason}`]);
      rows.push(['Поезд', rs.trainState]);
      rows.push(['Вагоны', `${rs.wagons} / ${rs.maxWagons} · ${rs.capacity} мест`]);
      rows.push(['Пассажиры', b.type === 'station' ? `${rs.passengers} в поезде · ${Math.floor(b.waiting || 0)} ждут` : `${rs.passengers} в поезде`]);
      rows.push(['Перевезено', `${fmtNum(rs.rides)} пасс. · ${fmtMoney(rs.income)}`]);
      rows.push(['Парковка', `${freeSlots} из ${b.slots.length} своб.`]);
    } else {
      rows.push(['Доход', `${fmtMoney(cfg.income)} / ${Math.round((cfg.interval || 20000) / 1000)} с`]);
      rows.push(['Рабочих мест', `${cfg.job || 0}`]);
      rows.push(['Парковка', `${freeSlots} из ${b.slots.length} своб.`]);
      rows.push(['Посетителей', `${game.vehicles.size ? [...game.vehicles.values()].filter(v => v.destId === b.id).length : 0} в пути`]);
    }
    const refund = Math.round(cfg.cost * 0.4);
    const rs = (b.type === 'station' || b.type === 'depot') ? game.getRailSummary() : null;
    const buyBtn = (b.type === 'depot' && rs && rs.routeValid)
      ? (rs.wagons < rs.maxWagons
        ? `<button type="button" class="btn primary-ghost" data-act="buy-wagon">${icon('rail')}<span>Купить вагон (${fmtMoney(rs.wagonCost)})</span></button>`
        : `<button type="button" class="btn ghost" disabled><span>Максимум вагонов</span></button>`)
      : '';
    const kicker = isHome ? 'Жильё' : b.type === 'busstop' ? 'Транспорт' : (b.type === 'station' || b.type === 'depot') ? 'Железная дорога' : 'Сервис';
    html = `<div class="inspect-head"><div><span class="inspect-kicker">${kicker}</span><h3>${cfg.name}</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${icon('close')}</button></div>
      <div class="inspect-rows">${rows.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
      <div class="inspect-actions">${buyBtn}<button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${icon('bulldoze')}<span>Снести (+${fmtMoney(refund)})</span></button></div>`;
  } else if (t.k === 'road') {
    const nid = `t:${gx},${gz}`;
    const node = game.nodes.get(nid);
    const lanes = t.lanes || 2;
    const upCost = lanes >= 4 ? 0 : (lanes === 2 ? 1800 : 2600);
    const signName = t.sign ? (TOOLS[t.sign]?.name || t.sign) : 'нет';
    const isSignal = t.sign === 'signal';
    const facing = t.sign && !isSignal ? game.getSignFacing(gx, gz) : '';
    const signRefund = t.sign ? Math.round((TOOLS[t.sign]?.cost || 0) * 0.5) : 0;
    html = `<div class="inspect-head"><div><span class="inspect-kicker">${t.bridge ? 'Мост' : 'Дорога'}</span><h3>${t.bridge ? 'Мостовая переправа' : 'Участок дороги'}</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${icon('close')}</button></div>
      <div class="inspect-rows">
        <div><span>Полос</span><b>${lanes} ${lanes === 3 ? '(реверсивная)' : ''}</b></div>
        <div><span>Знак</span><b>${signName}</b></div>
        ${facing ? `<div><span>Смотрит</span><b>на ${facing} · действует навстречу</b></div>` : ''}
        <div><span>Транспорт рядом</span><b>${node ? [...game.vehicles.values()].filter(v => v.edgeId === `${node.id}>${node.id}` || (v.edgeId && v.edgeId.split('>').includes(node.id))).length : 0}</b></div>
      </div>
      <div class="inspect-actions">
        ${t.sign && !isSignal ? `<button type="button" class="btn primary-ghost" data-act="inspect-rotate-sign" title="Клавиша R">${icon('rotate')}<span>Повернуть 90°</span></button>` : ''}
        ${t.sign ? `<button type="button" class="btn ghost" data-act="inspect-remove-sign">${icon('close')}<span>Убрать знак (+${fmtMoney(signRefund)})</span></button>` : ''}
        ${lanes < 4 ? `<button type="button" class="btn primary-ghost" data-act="inspect-upgrade">${icon('lanes')}<span>+ Полоса (${fmtMoney(upCost)})</span></button>` : ''}
        <button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${icon('bulldoze')}<span>Снести</span></button>
      </div>`;
  } else if (t.k === 'rail') {
    const rs = game.getRailSummary();
    html = `<div class="inspect-head"><div><span class="inspect-kicker">Железная дорога</span><h3>Путь</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${icon('close')}</button></div>
      <div class="inspect-rows">
        <div><span>Маршрут</span><b>${rs.routeValid ? 'вокзал ↔ депо' : rs.shortReason}</b></div>
        <div><span>Поезд</span><b>${rs.trainState}</b></div>
        <div><span>Вагоны</span><b>${rs.wagons} / ${rs.maxWagons} · ${rs.capacity} мест</b></div>
        <div><span>Перевезено</span><b>${fmtNum(rs.rides)} пасс.</b></div>
      </div>
      <div class="inspect-actions"><button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${icon('bulldoze')}<span>Снести путь</span></button></div>`;
  } else if (t.k === 'interchange') {
    html = `<div class="inspect-head"><div><span class="inspect-kicker">Развязка</span><h3>Кольцевой перекрёсток</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${icon('close')}</button></div>
      <div class="inspect-rows"><div><span>Пропускная способность</span><b>высокая</b></div><div><span>Подключение</span><b>со всех 4 сторон</b></div></div>
      <div class="inspect-actions"><button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${icon('bulldoze')}<span>Снести (+${fmtMoney(Math.round(TOOLS.interchange.cost * 0.35))})</span></button></div>`;
  } else {
    html = `<div class="inspect-head"><div><span class="inspect-kicker">Участок</span><h3>${t.k === 'water' ? 'Река' : 'Свободная земля'}</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${icon('close')}</button></div>
      <p class="inspect-note">${t.k === 'water' ? 'Через реку можно перекинуть мост: выберите «Мост» во вкладке «Дороги».' : 'Постройте рядом дорогу, чтобы возвести здесь здание. Площадь участка 8 × 8 м.'}</p>`;
  }
  if (html !== state.inspectHtml) {
    state.inspectHtml = html;
    state.lastInspectKey = key;
    el.innerHTML = html;
  }
  el.classList.remove('hidden');
}

// minimap
let miniCtx = null;
let miniBase = null;
let miniBaseCtx = null;
let miniBaseVers = -1;
let miniBaseBuildings = -1;
function bindMinimap() {
  const c = $('minimap');
  if (!c) return;
  miniCtx = c.getContext('2d');
  if (!miniBase) {
    miniBase = document.createElement('canvas');
    miniBase.width = miniBase.height = 288;
    miniBaseCtx = miniBase.getContext('2d');
  }
  c.addEventListener('click', (e) => {
    const game = state.game;
    if (!game) return;
    const r = c.getBoundingClientRect();
    const gx = Math.max(0, Math.min(GRID - 1, Math.floor(((e.clientX - r.left) / r.width) * GRID)));
    const gz = Math.max(0, Math.min(GRID - 1, Math.floor(((e.clientY - r.top) / r.height) * GRID)));
    world.focusTile(gx, gz);
  });
}

function drawMiniBase(game) {
  const S = 288, cell = S / GRID;
  miniBaseCtx.clearRect(0, 0, S, S);
  miniBaseCtx.fillStyle = '#6f9a58'; miniBaseCtx.fillRect(0, 0, S, S);
  for (let z = 0; z < GRID; z++) for (let x = 0; x < GRID; x++) {
    const t = game.tiles[z]?.[x];
    if (!t) continue;
    if (t.k === 'water') { miniBaseCtx.fillStyle = '#4a90b4'; miniBaseCtx.fillRect(x * cell, z * cell, cell + 0.35, cell + 0.35); }
    else if (t.k === 'road') { miniBaseCtx.fillStyle = t.bridge ? '#b9c1c8' : '#3b4249'; miniBaseCtx.fillRect(x * cell, z * cell, cell + 0.3, cell + 0.3); }
    else if (t.k === 'interchange') { miniBaseCtx.fillStyle = '#4b535a'; miniBaseCtx.fillRect(x * cell, z * cell, cell + 0.3, cell + 0.3); }
    else if (t.k === 'rail') { miniBaseCtx.fillStyle = '#6d5238'; miniBaseCtx.fillRect(x * cell, z * cell, cell + 0.35, cell + 0.35); }
    if (t.bId) {
      const b = game.buildings.get(t.bId);
      if (b) {
        miniBaseCtx.fillStyle = b.type === 'busstop' ? '#ffd45c' : BUILDINGS[b.type].cat === 'homes' ? '#f1e3c2' : '#ef9a5a';
        miniBaseCtx.fillRect(x * cell, z * cell, cell + 0.4, cell + 0.4);
      }
    }
  }
  miniBaseVers = game.vers;
  miniBaseBuildings = game.buildingOrder.length;
}

function drawMinimap() {
  const game = state.game;
  if (!game || !miniCtx) return;
  const c = $('minimap');
  if (!c) return;
  const ctx = miniCtx, S = 288, cell = S / GRID;
  if (!miniBase) return;
  if (miniBaseVers !== game.vers || miniBaseBuildings !== game.buildingOrder.length) drawMiniBase(game);
  ctx.clearRect(0, 0, S, S);
  ctx.drawImage(miniBase, 0, 0);
  for (const v of game.vehicles.values()) {
    const px = (v.x / TILE + GRID / 2) * cell, pz = (v.z / TILE + GRID / 2) * cell;
    if (v.kind === 'bus') { ctx.fillStyle = '#ffcc33'; ctx.fillRect(px - 2.2, pz - 2.2, 4.4, 4.4); }
    else { ctx.fillStyle = v.state === 'drive' || v.state === 'transition' ? '#ffffff' : '#c7d2d9'; ctx.fillRect(px - 1.1, pz - 1.1, 2.2, 2.2); }
  }
  for (const car of game.train?.cars || []) {
    const tx = (car.x / TILE + GRID / 2) * cell, tz = (car.z / TILE + GRID / 2) * cell;
    ctx.fillStyle = car.kind === 'loco' ? '#ffb347' : '#ffe08a';
    ctx.fillRect(tx - 2, tz - 2, 4, 4);
  }
  for (const p of game.pedestrians || []) {
    const px = (p.x / TILE + GRID / 2) * cell, pz = (p.z / TILE + GRID / 2) * cell;
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillRect(px - 0.7, pz - 0.7, 1.4, 1.4);
  }
  // camera footprint
  const cc = world.cur;
  const px = (cc.tx / TILE + GRID / 2) * cell, pz = (cc.tz / TILE + GRID / 2) * cell;
  const rad = Math.max(7, Math.min(S * 0.46, cc.dist * 0.42 * (cell / 6)));
  ctx.strokeStyle = 'rgba(255,214,107,0.95)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(px, pz, rad, rad * 0.78, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(255,214,107,0.12)'; ctx.fill();
}

// PART2_MARKER
// ============================================================ PART 2: INTERACTION, CAMERA, MENUS, LOOP

const PLAN_KINDS = new Set(['road', 'bridge', 'upgrade', 'rail', 'bulldoze']);
const DRAG_PAINT = PLAN_KINDS;

function saveGameSilent() {
  const game = state.game;
  if (!game || game.status !== 'active') return false;
  try { store.save(game); return true; } catch { return false; }
}

function flashSaveBtn() {
  const btn = $('btn-save');
  if (!btn) return;
  btn.classList.add('flash');
  window.setTimeout(() => btn.classList.remove('flash'), 900);
}

function saveGame(silent = false) {
  const game = state.game;
  if (!game) return false;
  if (game.status !== 'active') {
    if (!silent) toast('Партия завершена — результат уже в архиве', 'warn', 2200);
    return false;
  }
  try {
    store.save(game);
    if (!silent) toast('Город сохранён', 'success', 2000);
    flashSaveBtn();
    return true;
  } catch (e) {
    if (!silent) toast('Не удалось сохранить город', 'danger', 2400);
    return false;
  }
}

function updateSpeedUI() {
  document.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.speed) === state.speed));
}

function setSpeed(n) {
  const game = state.game;
  if (!game || game.status !== 'active' || state.modal) return;
  state.speed = Math.max(1, Math.min(3, n | 0));
  state.paused = false;
  updateSpeedUI();
  updateHudStats();
}

function updatePauseIcon() {
  const btn = $('btn-pause');
  if (!btn) return;
  const game = state.game;
  const paused = state.paused || !!state.modal || game?.status !== 'active';
  btn.innerHTML = icon(paused ? 'play' : 'pause');
  btn.classList.toggle('active', paused);
}

function togglePause(force = null) {
  const game = state.game;
  if (!game || game.status !== 'active' || state.modal) return;
  state.paused = force === null ? !state.paused : !!force;
  updatePauseIcon();
  updateHudStats();
}

// ------------------------------------------------------------ modal helpers
function openModal(html, opts = {}) {
  const first = !state.modal;
  if (first) {
    state.modalBeforePause = state.paused;
    if (state.screen === 'game' && state.game?.status === 'active' && !state.paused) state.paused = true;
  }
  state.modal = opts.id || 'modal';
  state.modalClosable = opts.closable !== false;
  state.modalOnClose = opts.onClose || null;
  modalRoot.innerHTML = `<div class="modal-overlay" data-overlay="1"><div class="modal-wrap">${html}</div></div>`;
  const ov = modalRoot.firstElementChild;
  if (ov) requestAnimationFrame(() => ov.classList.add('show'));
  updatePauseIcon();
  updateHudStats();
}

function closeModal(force = false) {
  if (!state.modal) return;
  if (!force && !state.modalClosable) return;
  const onClose = state.modalOnClose;
  state.modal = null;
  state.modalOnClose = null;
  state.modalClosable = true;
  const ov = modalRoot.firstElementChild;
  if (ov) {
    ov.classList.remove('show');
    window.setTimeout(() => { if (!state.modal) modalRoot.innerHTML = ''; }, 170);
  } else modalRoot.innerHTML = '';
  if (state.screen === 'game' && state.game?.status === 'active') state.paused = state.modalBeforePause;
  updatePauseIcon();
  if (typeof onClose === 'function') onClose();
}

function openMenuModal() {
  const game = state.game;
  if (!game) return;
  const mode = MODES[game.mode] || MODES.hard;
  openModal(`
    <div class="modal-card menu-card">
      <div class="modal-top">
        <div class="modal-ico">${icon('settings')}</div>
        <button type="button" class="icon-btn ghost" data-act="close-modal" title="Продолжить">${icon('close')}</button>
      </div>
      <h2>Меню города</h2>
      <p class="modal-sub">«${esc(game.name)}» · ${mode.name} · в игре ${fmtTime(game.time)}</p>
      <div class="menu-grid">
        <button type="button" class="menu-item primary" data-act="menu-continue">${icon('play')}<span><b>Продолжить</b><small>Вернуться в город</small></span></button>
        <button type="button" class="menu-item" data-act="save">${icon('save')}<span><b>Сохранить город</b><small>Записать текущее состояние</small></span></button>
        <button type="button" class="menu-item" data-act="controls" data-from="menu">${icon('info')}<span><b>Управление и правила</b><small>Мышь, клавиатура и сенсор</small></span></button>
        <button type="button" class="menu-item" data-act="menu-lobby">${icon('home')}<span><b>В главное меню</b><small>Город сохранится автоматически</small></span></button>
      </div>
      <div class="menu-foot">${icon('save')} Автосохранение каждые 20 секунд</div>
    </div>`, { id: 'menu' });
}

function openControlsModal(fromMenu = false) {
  openModal(`
    <div class="modal-card help-card">
      <div class="modal-top">
        <div class="modal-ico">${icon('info')}</div>
        <button type="button" class="icon-btn ghost" data-act="close-modal" title="Закрыть">${icon('close')}</button>
      </div>
      <h2>Управление и правила</h2>
      <div class="help-grid">
        <section class="help-block">
          <h3>${icon('cursor')} Мышь и клавиатура</h3>
          <ul>
            <li><b>ЛКМ</b> — построить, выбрать, поставить знак. С выбранной «Дорогой», «Мостом», «+ Полосой» или «Снести» можно вести мышь, чтобы строить/сносить серию клеток.</li>
            <li><b>ЛКМ с перетаскиванием</b> (в «Обзоре», на зданиях и знаках) — вращение камеры. <b>ПКМ</b> — тоже вращение.</li>
            <li><b>СКМ</b> или <b>Shift + ЛКМ</b> — перемещение камеры. <b>Колесо</b> — масштаб.</li>
            <li><b>W A S D</b> / стрелки — двигать камеру, <b>Q / E</b> — поворот, <b>+ / −</b> — масштаб.</li>
            <li><b>Пробел</b> — пауза, <b>1 2 3</b> — скорость, <b>R</b> — повернуть знак под курсором, <b>Esc</b> — меню.</li>
            <li><b>Знаки</b> можно поворачивать (в «Обзоре» или клавишей <b>R</b>) и убирать отдельно: знак действует на транспорт, который едет к его лицу.</li>
          </ul>
        </section>
        <section class="help-block">
          <h3>${icon('expand')} Сенсорные экраны</h3>
          <ul>
            <li><b>Касание</b> — постройка, выбор здания или клетки в «Обзоре».</li>
            <li><b>Один палец</b> — рисует дорогу/сносит выбранным инструментом; в «Обзоре» и на точечных инструментах перетаскивание вращает камеру.</li>
            <li><b>Два пальца</b> — перемещение, щипок для масштаба и поворот двумя пальцами.</li>
            <li>Кнопки <b>+ − ⟲ ⟳</b> и прицел справа — камера и быстрый возврат к центру города.</li>
          </ul>
        </section>
        <section class="help-block">
          <h3>${icon('jam')} Режим «Испытание»</h3>
          <p>Если движение полностью встанет (меньше 16% машин двигаются, на дороге хотя бы 5 автомобилей) и продержится так <b>300 секунд подряд</b>, город остановится и партия завершится. Светофоры, расширение дорог, дублирующие маршруты и автобусы помогают разгрузить улицы.</p>
        </section>
        <section class="help-block">
          <h3>${icon('leaf')} «Бесконечный город»</h3>
          <p>Тот же город и экономика, но без поражения: пробки не завершают игру. Стройте, экспериментируйте и сохраняйте город в любой момент. В обоих режимах прогресс хранится в браузере.</p>
        </section>
        <section class="help-block">
          <h3>${icon('rail')} Железная дорога и соседи</h3>
          <p>Постройте вокзал и локомотивное депо, соедините их путями — поезд повезёт пассажиров, а вагоны докупаются в депо. Четыре города-соседа растут неспешно и не соединены друг с другом: к магистрали каждого нужно провести свою дорогу.</p>
        </section>
      </div>
      <p class="help-credit">3D-модели дорожных знаков: «Modular Russian Road Signs Pack (URBAN)» © <a href="https://sketchfab.com/UnkaII" target="_blank" rel="noopener">Unka II</a>, лицензия <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC-BY-4.0</a>.</p>
    </div>`, { id: 'help', onClose: fromMenu ? openMenuModal : null });
}

function showGameOver(reopened = false) {
  const game = state.game;
  if (!game) return;
  state.gameOverShown = true;
  state.paused = true;
  state.drag = null; state.stroke = null; state.tapPlan = null; state.gesture = null; state.keys.clear();
  hidePlanChip();
  body.classList.remove('jam-active');
  if (game.status === 'failed') { try { store.save(game); } catch { /* ignore */ } }
  const s = game.getStats();
  const modeName = (MODES[game.mode] || MODES.hard).name;
  modalRoot.innerHTML = `
    <div class="modal-overlay gameover-overlay show">
      <div class="modal-wrap">
        <div class="modal-card gameover-card">
          <div class="go-badge">${icon('jam')}</div>
          <span class="go-kicker">${reopened ? 'Сохранённая партия' : 'Испытание провалено'}${modeName !== 'Испытание' ? ' · ' + modeName : ''}</span>
          <h2>Город остановился</h2>
          <p class="modal-sub">Движение полностью встало и не восстановилось за 5 минут. «${esc(game.name)}» прожил ${fmtTime(game.time)}, но улицы не выдержали потока.</p>
          <div class="go-stats">
            <div><span>Население</span><b>${fmtNum(s.pop)}</b></div>
            <div><span>Поездок</span><b>${fmtNum(game.stats.trips || 0)}</b></div>
            <div><span>Автомобилей</span><b>${fmtNum(s.cars)}</b></div>
            <div><span>Бюджет</span><b>${fmtMoney(s.budget)}</b></div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-act="gameover-lobby">${icon('home')}<span>В главное меню</span></button>
            <button type="button" class="btn primary" data-act="gameover-new">${icon('play')}<span>Новый город</span></button>
          </div>
        </div>
      </div>
    </div>`;
  state.modal = 'gameover';
  state.modalClosable = false;
  state.modalOnClose = null;
  updateHudStats();
}

// ------------------------------------------------------------ events from simulation
function processEvents() {
  const game = state.game;
  if (!game) return;
  const events = game.drainEvents();
  if (events.length) {
    for (const e of events) {
      if (e.type === 'unlock') {
        toast(`Открыто новое здание: ${e.name}`, 'success', 3600);
        state.planHtml = '';
        renderDock();
        updateToolUI();
      } else if (e.type === 'jamStart') {
        toast('Пробка! Если движение не восстановится за 5 минут — город остановится.', 'danger', 5200);
      } else if (e.type === 'jamEnd') {
        toast('Движение восстановилось — отсчёт пробки сброшен.', 'success', 2600);
      } else if (e.type === 'busLaunched') {
        toast(`Автобусный маршрут запущен: ${e.count} авт. · ${e.stops} остановок`, 'success', 3600);
        state.planHtml = '';
      } else if (e.type === 'busUnavailable') {
        toast('Остановки есть, но между ними нет дороги — автобус не вышел.', 'warn', 3200);
      } else if (e.type === 'railLaunched') {
        toast(`Поезд вышел на маршрут: вокзал ↔ депо · ${e.capacity} мест`, 'success', 3800);
        state.planHtml = '';
        state.inspectHtml = '';
      } else if (e.type === 'wagonBought') {
        toast(`Вагон прицеплен: ${e.wagons} ваг. · ${e.capacity} мест`, 'success', 3000);
        state.inspectHtml = '';
      } else if (e.type === 'botConnected') {
        toast(`Город-сосед «${e.name}» соединён с вашей дорожной сетью`, 'success', 4000);
      } else if (e.type === 'botBuilt') {
        const now = performance.now();
        if (now - (state.botToastT || 0) > 5000) {
          state.botToastT = now;
          toast(`${e.town}: построено «${e.name}»`, 'info', 2400);
        }
      } else if (e.type === 'honk') {
        // Horns are only audible near the camera focus (not across the whole map).
        const view = world?.cur;
        let vol = 0;
        if (view && Number.isFinite(e.x) && Number.isFinite(e.z)) {
          const dx = e.x - view.tx, dz = e.z - view.tz;
          const d = Math.hypot(dx, dz);
          const HEAR = 125, FULL = 28;
          const t = Math.max(0, Math.min(1, (HEAR - d) / (HEAR - FULL)));
          vol = t * t * (3 - 2 * t);
        }
        if (vol > 0.035) {
          // Stereo pan follows the source relative to the camera's right vector.
          const az = view.az || 0;
          const side = (e.x - view.tx) * Math.cos(az) - (e.z - view.tz) * Math.sin(az);
          const pan = Math.max(-1, Math.min(1, side / Math.max(16, Math.hypot(e.x - view.tx, e.z - view.tz)))) * 0.85;
          playHonk(e.kind, vol, pan);
          const now = performance.now();
          if (vol > 0.25 && now - (state.lastHonkToast || 0) > 14000) {
            state.lastHonkToast = now;
            toast('Водители сигналят — транспорт подолгу стоит на месте', 'warn', 2800);
          }
        }
      } else if (e.type === 'gameover') {
        if (!state.gameOverShown) showGameOver(false);
      }
    }
  }
  if (state.game && state.game.status === 'failed' && !state.gameOverShown) showGameOver(false);
}

// ------------------------------------------------------------ tile hover & tools
function updateHoverAt(clientX, clientY) {
  if (!world || state.screen !== 'game' || !state.game || state.modal) return;
  const tile = world.screenToTile(clientX, clientY, true);
  state.hoverTile = tile;
  if (!tile) { world.showHover([], 'none'); return; }
  const game = state.game;
  const info = currentToolInfo();
  const t = game.tileAt(tile.gx, tile.gz);
  if (!t) { world.showHover([], 'none'); return; }
  const single = [{ gx: tile.gx, gz: tile.gz }];
  if (info.kind === 'inspect') { world.showHover(single, 'sel'); return; }
  if (info.kind === 'bulldoze') {
    if (t.bId || t.k === 'road' || t.k === 'interchange') world.showHover(single, 'bad');
    else world.showHover([], 'none');
    return;
  }
  if (info.kind === 'road') {
    const ok = t.k === 'grass' && !t.bId && game.budget >= TOOLS.road.cost;
    world.showHover(single, ok ? 'ok' : 'bad');
    return;
  }
  if (info.kind === 'bridge') {
    const cost = t.k === 'water' ? TOOLS.bridge.cost : TOOLS.road.cost;
    const ok = (t.k === 'water' || t.k === 'grass') && !t.bId && game.budget >= cost;
    world.showHover(single, ok ? 'ok' : 'bad');
    return;
  }
  if (info.kind === 'upgrade') {
    const lanes = t.lanes || 2;
    const ok = t.k === 'road' && lanes < 4 && game.budget >= game.upgradeCost(t);
    world.showHover(single, ok ? 'ok' : 'bad');
    return;
  }
  if (info.kind === 'rail') {
    const ok = t.k === 'grass' && !t.bId && game.budget >= TOOLS.rail.cost;
    world.showHover(single, ok ? 'ok' : 'bad');
    return;
  }
  if (info.kind === 'sign') {
    const ok = t.k === 'road' && t.sign !== info.cfg.sign && game.budget >= info.cfg.cost;
    world.showHover(single, ok ? 'ok' : 'bad');
    return;
  }
  if (info.kind === 'interchange') {
    const cells = [];
    let ok = game.budget >= TOOLS.interchange.cost;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const x = tile.gx + dx, z = tile.gz + dz;
      if (!inGrid(x, z)) { ok = false; continue; }
      cells.push({ gx: x, gz: z });
      const tt = game.tileAt(x, z);
      if (!tt || tt.k !== 'grass' || tt.bId) ok = false;
    }
    world.showHover(cells, ok ? 'ok' : 'bad');
    return;
  }
  if (info.kind === 'building') {
    const cfg = info.cfg;
    const near = game.findPlacementNear(info.key, tile.gx, tile.gz);
    const cells = (near.cells || []).map(([x, z]) => ({ gx: x, gz: z }));
    if (!cells.length) { world.showHover([], 'none'); return; }
    const ok = near.ok && game.isUnlocked(info.key) && game.budget >= cfg.cost;
    world.showHover(cells, ok ? 'ok' : 'bad');
    return;
  }
  world.showHover([], 'none');
}

function refreshHoverIfMouse() {
  if (state.mouseInside && !state.drag && !state.stroke && state.screen === 'game') {
    updateHoverAt(state.mouse.x, state.mouse.y);
  }
}

function applyToolAt(gx, gz, opts = {}) {
  const game = state.game;
  if (!game || game.status !== 'active') return { ok: false };
  const info = currentToolInfo();
  let res = { ok: false, reason: '' };
  if (info.kind === 'road') res = game.placeRoad(gx, gz, false);
  else if (info.kind === 'bridge') res = game.placeRoad(gx, gz, true);
  else if (info.kind === 'upgrade') res = game.upgradeRoad(gx, gz);
  else if (info.kind === 'rail') res = game.placeRail(gx, gz);
  else if (info.kind === 'interchange') res = game.placeInterchange(gx, gz);
  else if (info.kind === 'sign') res = game.placeSign(gx, gz, info.cfg.sign);
  else if (info.kind === 'building') res = game.placeBuildingNear(info.key, gx, gz);
  else if (info.kind === 'bulldoze') res = game.bulldoze(gx, gz);

  if (!res.ok) {
    if (!opts.quiet && res.reason && !(state.stroke && info.kind === 'bulldoze')) errorToast(res.reason);
    return res;
  }
  if (!opts.quiet) {
    if (info.kind === 'bulldoze') {
      if (res.refund) toast(`Снесено · +${fmtMoney(res.refund)}`, 'info', 1600);
    } else if (info.kind === 'building') {
      toast(`${info.cfg.name} построен`, 'success', 1600);
    } else if (info.kind === 'interchange') {
      toast('Кольцевая развязка готова — подведите к ней дороги', 'success', 2800);
    } else if (info.kind === 'sign') {
      toast(`${info.cfg.name} установлен`, 'success', 1500);
    }
  }
  if (state.inspectTile) {
    state.inspectHtml = '';
    if (state.game?.status === 'active') updateInspectCard();
  }
  updatePaletteState();
  return res;
}

function clickAt(tile) {
  if (!tile || state.screen !== 'game' || !state.game || state.modal) return;
  const info = currentToolInfo();
  if (info.kind === 'inspect') {
    state.inspectTile = { gx: tile.gx, gz: tile.gz };
    state.inspectHtml = '';
    updateInspectCard();
    return;
  }
  applyToolAt(tile.gx, tile.gz);
}

function* lineCells(a, b) {
  let x0 = a.gx, y0 = a.gz;
  const x1 = b.gx, y1 = b.gz;
  const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
  const dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (let guard = 0; guard < 256; guard++) {
    yield { gx: x0, gz: y0 };
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}

// City roads look best as clean orthogonal runs. A diagonal drag becomes an
// L-shaped street with one tidy corner instead of a staircase of tiles.
function roadPathCells(a, b) {
  const cells = [];
  const seen = new Set();
  const push = (c) => {
    const k = `${c.gx},${c.gz}`;
    if (seen.has(k)) return;
    seen.add(k);
    cells.push(c);
  };
  const horizontalFirst = Math.abs(b.gx - a.gx) >= Math.abs(b.gz - a.gz);
  const corner = horizontalFirst
    ? { gx: b.gx, gz: a.gz }
    : { gx: a.gx, gz: b.gz };
  for (const c of lineCells(a, corner)) push(c);
  for (const c of lineCells(corner, b)) push(c);
  return cells;
}

function planCellCost(info, cell) {
  const game = state.game;
  const t = game?.tileAt(cell.gx, cell.gz);
  if (!t) return { ok: false, cost: 0 };
  if (info.kind === 'road') return { ok: t.k === 'grass' && !t.bId, cost: TOOLS.road.cost };
  if (info.kind === 'bridge') {
    if (t.bId || (t.k !== 'water' && t.k !== 'grass')) return { ok: false, cost: 0 };
    return { ok: true, cost: t.k === 'water' ? TOOLS.bridge.cost : TOOLS.road.cost };
  }
  if (info.kind === 'rail') return { ok: t.k === 'grass' && !t.bId, cost: TOOLS.rail.cost };
  if (info.kind === 'upgrade') {
    const lanes = t.lanes || 2;
    return { ok: t.k === 'road' && lanes < 4, cost: game.upgradeCost(t) };
  }
  if (info.kind === 'bulldoze') return { ok: !!(t.bId || t.k === 'road' || t.k === 'interchange'), cost: 0 };
  return { ok: false, cost: 0 };
}

function planSummary(info, cells) {
  let cost = 0, bad = 0;
  for (const c of cells) {
    const p = planCellCost(info, c);
    if (!p.ok) bad++;
    cost += p.cost;
  }
  return { cost, bad, affordable: (state.game?.budget ?? 0) >= cost };
}

function updatePlanPreview(info, cells, mode = 'draft') {
  const chip = $('plan-chip');
  const { cost, bad, affordable } = planSummary(info, cells);
  const ok = bad === 0 && affordable;
  world.showHover(cells, ok ? 'ok' : 'bad');
  if (!chip) return;
  const text = $('plan-chip-text');
  if (text) {
    const verb = mode === 'tap' ? 'Коснитесь конца' : 'Чертёж';
    text.innerHTML = `<b>${esc(info.cfg.name)}</b> · ${verb}: ${cells.length} кл. · ${cost ? '−' + fmtMoney(cost) : 'бесплатно'}${bad ? ` · <em>${bad} нельзя</em>` : ''}`;
  }
  chip.classList.remove('hidden');
  chip.classList.toggle('bad', !ok);
}

function hidePlanChip() {
  const chip = $('plan-chip');
  if (chip) chip.classList.add('hidden');
}

function startPlan(tile, mode = 'drag') {
  const info = currentToolInfo();
  if (!PLAN_KINDS.has(info.kind)) return false;
  state.tapPlan = null;
  state.stroke = {
    mode, tool: state.selected, start: { gx: tile.gx, gz: tile.gz },
    cells: [{ gx: tile.gx, gz: tile.gz }], startedAt: performance.now(),
  };
  updatePlanPreview(info, state.stroke.cells, mode);
  return true;
}

function updatePlan(tile) {
  const stroke = state.stroke;
  if (!stroke) return;
  const info = currentToolInfo();
  if (stroke.tool !== state.selected) { cancelPlan(); return; }
  const cells = (info.kind === 'road' || info.kind === 'bridge' || info.kind === 'upgrade' || info.kind === 'rail')
    ? roadPathCells(stroke.start, tile)
    : [...lineCells(stroke.start, tile)];
  if (cells.length > 192) cells.length = 192;
  stroke.cells = cells;
  updatePlanPreview(info, cells, stroke.mode);
}

function commitPlan() {
  const stroke = state.stroke;
  if (!stroke) return;
  const info = currentToolInfo();
  if (stroke.tool !== state.selected) { cancelPlan(); return; }
  state.stroke = null;
  hidePlanChip();
  world.showHover([], 'none');
  let built = 0, spent = 0, refund = 0, reason = '';
  for (const c of stroke.cells) {
    const res = applyToolAt(c.gx, c.gz, { quiet: true });
    if (res.ok) { built++; spent += res.cost || 0; refund += res.refund || 0; }
    else if (res.reason && !reason) reason = res.reason;
  }
  if (!built) {
    if (reason) errorToast(reason);
    return;
  }
  if (info.kind === 'bulldoze') {
    if (refund || built > 1) toast(`Снесено: ${built} · +${fmtMoney(refund)}`, 'info', 2200);
  } else if (built > 1 || spent > 0) {
    toast(`${info.cfg.name}: ${built} кл. · −${fmtMoney(spent)}${built < stroke.cells.length ? ` · ${stroke.cells.length - built} пропущено` : ''}`, 'success', 2200);
  }
  if (state.inspectTile) { state.inspectHtml = ''; updateInspectCard(); }
  updateToolUI();
}

function cancelPlan() {
  state.stroke = null;
  state.tapPlan = null;
  hidePlanChip();
  if (world) world.showHover([], 'none');
}

function beginStroke(tile) {
  return startPlan(tile, 'drag');
}

function paintTile(tile) {
  updatePlan(tile);
}

function touchToolTap(tile) {
  if (!tile) return;
  const info = currentToolInfo();
  if (!PLAN_KINDS.has(info.kind) || info.kind === 'bulldoze') { clickAt(tile); return; }
  const now = performance.now();
  if (state.stroke && state.stroke.mode === 'tap' && state.stroke.tool === state.selected) {
    if (now - state.stroke.startedAt > 12000) { startPlan(tile, 'tap'); return; }
    updatePlan(tile);
    commitPlan();
    return;
  }
  if (state.stroke) cancelPlan();
  startPlan(tile, 'tap');
}

function inspectAction(kind) {
  const game = state.game;
  const pos = state.inspectTile;
  if (!game || !pos || state.modal) return;
  let res;
  if (kind === 'upgrade') res = game.upgradeRoad(pos.gx, pos.gz);
  else if (kind === 'rotate-sign') res = game.rotateSign(pos.gx, pos.gz, 1);
  else if (kind === 'remove-sign') res = game.removeSign(pos.gx, pos.gz);
  else res = game.bulldoze(pos.gx, pos.gz);
  if (!res.ok) { if (res.reason) errorToast(res.reason); return; }
  if (kind === 'bulldoze') {
    toast(`Снесено${res.refund ? ' · +' + fmtMoney(res.refund) : ''}`, 'info', 1700);
    state.inspectTile = null;
  } else if (kind === 'rotate-sign') {
    toast('Знак повернут', 'info', 1000);
  } else if (kind === 'remove-sign') {
    toast(`Знак убран${res.refund ? ' · +' + fmtMoney(res.refund) : ''}`, 'info', 1500);
  } else {
    toast('Дорога расширена', 'success', 1400);
  }
  state.inspectHtml = '';
  updateInspectCard();
  updatePaletteState();
  renderDock();
}

// ------------------------------------------------------------ camera
function centerCamera() {
  if (!world) return;
  world.orbit = false;
  world.desired.tx = START_VIEW.tx; world.desired.tz = START_VIEW.tz;
  world.desired.az = 0.52; world.desired.el = 0.64;
  world.desired.dist = window.innerWidth < 800 ? 240 : 190;
  refreshHoverIfMouse();
}

function resetDemoView(instant = true) {
  if (!world) return;
  const mobile = window.innerWidth < 900;
  world.orbit = false;
  world.desired.tx = 30; world.desired.tz = 8;
  world.desired.dist = mobile ? 235 : 152;
  world.desired.az = 0.58; world.desired.el = mobile ? 0.52 : 0.4;
  if (instant) world.cur = { ...world.desired };
}

function renderTouchControls() {
  if ($('touch-controls') || !hudEl) return;
  hudEl.insertAdjacentHTML('beforeend', `
    <div class="touch-controls" id="touch-controls" aria-label="Камера">
      <button type="button" class="touch-btn" data-act="cam-zoom-in" title="Приблизить" aria-label="Приблизить">+</button>
      <button type="button" class="touch-btn" data-act="cam-zoom-out" title="Отдалить" aria-label="Отдалить">−</button>
      <button type="button" class="touch-btn" data-act="cam-rot-l" title="Повернуть влево" aria-label="Повернуть влево">⟲</button>
      <button type="button" class="touch-btn" data-act="cam-rot-r" title="Повернуть вправо" aria-label="Повернуть вправо">⟳</button>
      <button type="button" class="touch-btn wide" data-act="cam-home" title="Центр города" aria-label="Центр города">${icon('target')}</button>
    </div>`);
}

// ------------------------------------------------------------ pointer controls
function touchMidDistAngle() {
  const pts = [...state.touchPointers.values()];
  if (pts.length < 2) return null;
  const [a, b] = pts;
  const dx = b.x - a.x, dy = b.y - a.y;
  return { midX: (a.x + b.x) / 2, midY: (a.y + b.y) / 2, dist: Math.hypot(dx, dy), angle: Math.atan2(dy, dx) };
}

function startGesture() {
  const m = touchMidDistAngle();
  if (!m) { state.gesture = null; return; }
  state.gesture = { prevMidX: m.midX, prevMidY: m.midY, prevDist: m.dist, prevAngle: m.angle };
  if (world) world.orbit = false;
}

function cancelPointerWork() {
  state.drag = null;
  state.stroke = null;
  state.tapPlan = null;
  state.gesture = null;
  state.touchPointers.clear();
  hidePlanChip();
}

function onPointerDown(e) {
  ensureAudio();
  if (state.screen !== 'game' || !state.game || state.modal) return;
  if (e.target !== canvas) return;
  if (state.game.status !== 'active') return;
  if (e.pointerType === 'mouse') {
    e.preventDefault();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    state.mouse.x = e.clientX; state.mouse.y = e.clientY; state.mouseInside = true;
    if (e.button === 2) {
      state.drag = { mode: 'orbit', lastX: e.clientX, lastY: e.clientY, button: 2 };
      return;
    }
    if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
      e.preventDefault();
      state.drag = { mode: 'pan', lastX: e.clientX, lastY: e.clientY, button: e.button };
      return;
    }
    if (e.button !== 0) return;
    const info = currentToolInfo();
    const tile = world.screenToTile(e.clientX, e.clientY, true);
    if (DRAG_PAINT.has(info.kind) && tile) {
      try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      beginStroke(tile);
      state.drag = { mode: 'paint', pointerId: e.pointerId };
      return;
    }
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    state.drag = {
      mode: 'maybe-orbit', pointerId: e.pointerId, button: 0,
      lastX: e.clientX, lastY: e.clientY, startX: e.clientX, startY: e.clientY,
      moved: false, tile, clickable: true,
    };
    return;
  }
  if (e.pointerType === 'touch') {
    e.preventDefault();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    state.touchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    if (state.touchPointers.size === 1) {
      const info = currentToolInfo();
      const tile = world.screenToTile(e.clientX, e.clientY, true);
      state.gesture = null;
      state.drag = {
        mode: 'touch-pending', pointerId: e.pointerId,
        startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY,
        tile, toolKind: info.kind, painting: false, moved: false,
      };
      // Show the footprint on touch too, so a phone player sees exactly which
      // tiles the object will take before lifting the finger.
      if (tile) updateHoverAt(e.clientX, e.clientY);
    } else if (state.touchPointers.size === 2) {
      if (state.drag) state.drag = null;
      cancelPlan();
      startGesture();
      state.mouseInside = false;
    }
  }
}

function onPointerMove(e) {
  if (state.screen !== 'game' || !state.game || !world) return;
  if (e.pointerType === 'mouse') {
    state.mouse.x = e.clientX; state.mouse.y = e.clientY;
    if (!state.drag && !state.stroke) {
      state.mouseInside = e.target === canvas;
      return;
    }
    const d = state.drag;
    if (d) {
      if (d.mode === 'paint') {
        const tile = world.screenToTile(e.clientX, e.clientY, true);
        if (tile) paintTile(tile);
        return;
      }
      if (d.mode === 'maybe-orbit') {
        const dx = e.clientX - d.lastX, dy = e.clientY - d.lastY;
        if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 6) d.moved = true;
        if (d.moved) {
          d.mode = 'orbit';
          world.rotateBy(-dx * 0.0055, -dy * 0.0038);
          d.lastX = e.clientX; d.lastY = e.clientY;
          state.mouseInside = false;
        }
        return;
      }
      const dx = e.clientX - d.lastX, dy = e.clientY - d.lastY;
      d.lastX = e.clientX; d.lastY = e.clientY;
      if (d.mode === 'orbit') world.rotateBy(-dx * 0.0055, -dy * 0.0038);
      else if (d.mode === 'pan') world.panPixels(dx, dy);
      state.mouseInside = false;
      return;
    }
    if (state.stroke) {
      const tile = world.screenToTile(e.clientX, e.clientY, true);
      if (tile) paintTile(tile);
    }
    return;
  }
  if (e.pointerType !== 'touch') return;
  const p = state.touchPointers.get(e.pointerId);
  if (p) { p.x = e.clientX; p.y = e.clientY; }
  if (state.gesture && state.touchPointers.size >= 2) {
    const m = touchMidDistAngle();
    if (!m || m.dist < 4) return;
    const g = state.gesture;
    if (g.prevDist > 4) world.desired.dist = Math.max(15, Math.min(900, world.desired.dist * (g.prevDist / m.dist)));
    const dmx = m.midX - g.prevMidX, dmy = m.midY - g.prevMidY;
    if (Math.abs(dmx) + Math.abs(dmy) > 0.01) world.panPixels(dmx, dmy);
    let da = m.angle - g.prevAngle;
    while (da > Math.PI) da -= Math.PI * 2;
    while (da < -Math.PI) da += Math.PI * 2;
    if (Math.abs(da) < 0.6) world.desired.az -= da * 0.85;
    world.orbit = false;
    g.prevMidX = m.midX; g.prevMidY = m.midY; g.prevDist = m.dist; g.prevAngle = m.angle;
    return;
  }
  const d = state.drag;
  if (!d || d.pointerId !== e.pointerId) return;
  if (!d.moved) {
    if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) <= 8) return;
    d.moved = true;
    if (world) world.showHover([], 'none');
  }
  const mdx = e.clientX - d.lastX, mdy = e.clientY - d.lastY;
  d.lastX = e.clientX; d.lastY = e.clientY;
  world.rotateBy(-mdx * 0.0065, -mdy * 0.0045);
  state.mouseInside = false;
}

function onPointerUp(e) {
  if (state.screen !== 'game' || !state.game) return;
  if (e.pointerType === 'touch') {
    state.touchPointers.delete(e.pointerId);
    if (state.gesture) {
      if (state.touchPointers.size < 2) {
        state.gesture = null;
        state.drag = null;
        cancelPlan();
      }
    } else if (state.drag && state.drag.pointerId === e.pointerId) {
      const d = state.drag;
      state.drag = null;
      if (e.type !== 'pointercancel' && d.painting) commitPlan();
      else if (e.type !== 'pointercancel' && !d.moved && d.mode === 'touch-pending') touchToolTap(d.tile);
      if (!state.stroke && world) world.showHover([], 'none');
    }
    if (state.touchPointers.size === 0) state.gesture = null;
    return;
  }
  if (e.pointerType === 'mouse') {
    const d = state.drag;
    if (d) {
      state.drag = null;
      if (e.type !== 'pointercancel' && d.mode === 'paint') commitPlan();
      else if (e.type !== 'pointercancel' && d.mode === 'maybe-orbit' && !d.moved && d.clickable) clickAt(d.tile);
      else if (state.stroke) cancelPlan();
      if (!state.stroke && world) world.showHover([], 'none');
    } else if (state.stroke) {
      commitPlan();
    }
  }
}

function onWheel(e) {
  if (state.screen !== 'game' || state.modal || !world) return;
  e.preventDefault();
  const factor = Math.exp(Math.max(-70, Math.min(70, e.deltaY)) * 0.0015);
  world.zoomBy(factor);
  refreshHoverIfMouse();
}

function bindCanvas() {
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: false });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('pointerleave', () => {
    if (state.screen === 'game' && !state.drag && !state.stroke) {
      state.mouseInside = false;
      if (world) world.showHover([], 'none');
    }
  });
  window.addEventListener('blur', cancelPointerWork);
  window.addEventListener('resize', () => { if (world) world.resize(); });
  window.addEventListener('orientationchange', () => { window.setTimeout(() => { if (world) world.resize(); }, 200); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.screen === 'game' && state.game?.status === 'active') saveGameSilent();
  });
  window.addEventListener('pagehide', () => {
    if (state.screen === 'game' && state.game?.status === 'active') saveGameSilent();
  });
}

function onKeyDown(e) {
  ensureAudio();
  const tag = (e.target && e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea') {
    if (e.code === 'Enter' && state.screen === 'lobby') startNewGame();
    return;
  }
  if (e.code === 'Escape') {
    e.preventDefault();
    if (state.modal) { closeModal(); return; }
    if (state.screen === 'game' && state.game) openMenuModal();
    return;
  }
  if (state.screen !== 'game' || !state.game || state.modal) return;
  const code = e.code;
  if (code === 'Space') {
    e.preventDefault();
    if (!e.repeat) togglePause();
    return;
  }
  if (code === 'Digit1' || code === 'Numpad1') { setSpeed(1); return; }
  if (code === 'Digit2' || code === 'Numpad2') { setSpeed(2); return; }
  if (code === 'Digit3' || code === 'Numpad3') { setSpeed(3); return; }
  if (code === 'KeyR' && !e.repeat) {
    const game = state.game;
    const candidates = [state.hoverTile, state.inspectTile].filter(Boolean);
    const pos = candidates.find(p => game.tileAt(p.gx, p.gz)?.sign);
    if (pos) {
      const res = game.rotateSign(pos.gx, pos.gz, 1);
      if (!res.ok) { if (res.reason) errorToast(res.reason); }
      else {
        state.inspectHtml = '';
        updateInspectCard();
        refreshHoverIfMouse();
      }
    }
    return;
  }
  const navKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'Equal', 'Minus', 'NumpadAdd', 'NumpadSubtract'];
  if (navKeys.includes(code)) {
    e.preventDefault();
    state.keys.add(code);
    if (code === 'Equal' || code === 'NumpadAdd') { world.zoomBy(0.92); refreshHoverIfMouse(); }
    if (code === 'Minus' || code === 'NumpadSubtract') { world.zoomBy(1.09); refreshHoverIfMouse(); }
  }
}

function onKeyUp(e) {
  state.keys.delete(e.code);
}

function bindKeys() {
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
}

// ------------------------------------------------------------ click actions
function handleAction(el) {
  const act = el.dataset.act;
  if (act === 'mode') { selectMode(el.dataset.mode); return; }
  if (act === 'new-game') { startNewGame(); return; }
  if (act === 'load-save') { loadGame(el.dataset.id); return; }
  if (act === 'delete-save') { deleteSaveFlow(el.dataset.id); return; }
  if (act === 'confirm-delete') {
    const id = state.pendingDelete;
    state.pendingDelete = null;
    if (id) store.remove(id);
    closeModal(true);
    refreshSaves();
    toast('Сохранение удалено', 'info', 1800);
    return;
  }
  if (act === 'close-modal') { closeModal(); return; }
  if (act === 'controls') { openControlsModal(el.dataset.from === 'menu'); return; }
  if (act === 'pause') { togglePause(); return; }
  if (act === 'speed') { setSpeed(Number(el.dataset.speed) || 1); return; }
  if (act === 'save') { saveGame(false); return; }
  if (act === 'menu') { if (state.game) openMenuModal(); return; }
  if (act === 'menu-continue') { closeModal(); return; }
  if (act === 'menu-lobby') { goLobbyFromGame(true); return; }
  if (act === 'gameover-lobby') { goLobbyFromGame(false); return; }
  if (act === 'gameover-new') {
    goLobbyFromGame(false);
    requestAnimationFrame(() => {
      const inp = $('city-name');
      if (inp) { inp.focus(); if (inp.select) inp.select(); }
    });
    return;
  }
  if (act === 'select') { selectItem(el.dataset.key); refreshHoverIfMouse(); return; }
  if (act === 'cancel-plan') { cancelPlan(); return; }
  if (act === 'category') {
    cancelPlan();
    state.category = el.dataset.cat;
    renderDock();
    updateToolUI();
    return;
  }
  if (act === 'close-inspect') {
    state.inspectTile = null; state.inspectHtml = '';
    updateInspectCard();
    return;
  }
  if (act === 'inspect-bulldoze') { inspectAction('bulldoze'); return; }
  if (act === 'inspect-rotate-sign') { inspectAction('rotate-sign'); return; }
  if (act === 'inspect-remove-sign') { inspectAction('remove-sign'); return; }
  if (act === 'buy-wagon') {
    const game = state.game;
    if (!game) return;
    const res = game.buyWagon();
    if (!res.ok) { if (res.reason) toast(res.reason, 'warn', 2800); return; }
    state.inspectHtml = '';
    updateInspectCard();
    updatePaletteState();
    state.planHtml = '';
    return;
  }
  if (act === 'inspect-upgrade') { inspectAction('upgrade'); return; }
  if (act === 'cam-zoom-in') { world?.zoomBy(0.8); return; }
  if (act === 'cam-zoom-out') { world?.zoomBy(1.25); return; }
  if (act === 'cam-rot-l') { world?.rotateBy(-0.38, 0); return; }
  if (act === 'cam-rot-r') { world?.rotateBy(0.38, 0); return; }
  if (act === 'cam-home') { centerCamera(); return; }
}

function bindClickDelegation() {
  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) {
      if (e.target && e.target.dataset && e.target.dataset.overlay && state.modal && state.modalClosable) closeModal();
      return;
    }
    e.preventDefault();
    ensureAudio();
    if (document.activeElement === el && el.blur) el.blur();
    handleAction(el);
  });
}

// ------------------------------------------------------------ entering / leaving a game
function enterGame(game) {
  state.game = game;
  state.screen = 'game';
  body.dataset.screen = 'game';
  state.mode = game.mode;
  state.paused = false;
  state.speed = 1;
  state.selected = 'road';
  state.category = 'roads';
  state.inspectTile = null;
  state.inspectHtml = '';
  state.lastInspectKey = '';
  state.lastInspectKey = '';
  state.planHtml = '';
  state.modal = null;
  state.modalClosable = true;
  state.modalOnClose = null;
  state.gameOverShown = game.status === 'failed';
  state.autosaveT = 0;
  state.hudT = 0;
  state.minimapT = 0;
  state.planT = 0;
  state.mouseInside = false;
  state.hoverTile = null;
  state.keys.clear();
  state.drag = null;
  state.stroke = null;
  state.tapPlan = null;
  state.gesture = null;
  state.touchPointers.clear();
  state.pendingDelete = null;
  simAcc = 0;
  modalRoot.innerHTML = '';
  body.classList.remove('jam-active');
  lobbyEl.classList.add('hidden');
  lobbyEl.innerHTML = '';
  renderHUD();
  updateSpeedUI();
  world.setGame(game);
  world.orbit = false;
  const mobile = window.innerWidth < 800;
  world.desired.tx = START_VIEW.tx; world.desired.tz = START_VIEW.tz;
  world.desired.dist = mobile ? 240 : 190;
  world.desired.az = 0.52; world.desired.el = 0.64;
  world.cur = { ...world.desired };
  world.showHover([], 'none');
  miniBaseVers = -1;
  miniBaseBuildings = -1;
  updateHudStats();
  updatePlanCard();
  drawMinimap();
  if (isCoarse) {
    window.setTimeout(() => {
      if (state.screen === 'game' && state.game === game && !state.paused && !state.modal) {
        toast('Коснитесь клетки, чтобы построить. Для дороги коснитесь начала и конца — появится чертёж. Ведите пальцем — камера, два пальца — масштаб.', 'info', 6200);
      }
    }, 400);
  }
}

function goLobbyFromGame(save = true) {
  const game = state.game;
  if (save && game && game.status === 'active') { try { store.save(game); } catch { /* ignore */ } }
  state.game = null;
  state.screen = 'lobby';
  state.paused = false;
  state.speed = 1;
  state.modal = null;
  state.modalClosable = true;
  state.modalOnClose = null;
  state.inspectTile = null;
  state.inspectHtml = '';
  state.planHtml = '';
  state.gameOverShown = false;
  state.keys.clear();
  state.drag = null;
  state.stroke = null;
  state.tapPlan = null;
  state.gesture = null;
  state.touchPointers.clear();
  state.mouseInside = false;
  hidePlanChip();
  modalRoot.innerHTML = '';
  body.classList.remove('jam-active');
  if (demoGame && world) {
    world.setGame(demoGame);
    resetDemoView(true);
    world.orbit = true;
    world.orbitSpeed = 0.028;
    world.showHover([], 'none');
  }
  renderLobby();
  lobbyEl.scrollTop = 0;
}

// ------------------------------------------------------------ frame loop
let lastFrame = performance.now();
let simAcc = 0;
let demoAcc = 0;

function frame(now) {
  const dtReal = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
  lastFrame = now;
  if (!world) { requestAnimationFrame(frame); return; }

  if (state.screen === 'lobby' && demoGame) {
    demoAcc += dtReal;
    const step = 1 / 30;
    let n = 0;
    while (demoAcc >= step && n < 3) { demoGame.update(step); demoAcc -= step; n++; }
    if (demoAcc > 0.1) demoAcc = 0;
    demoGame.drainEvents();
    world.orbit = true;
    world.orbitSpeed = 0.028;
    world.update(dtReal);
  } else if (state.screen === 'game' && state.game) {
    const game = state.game;
    processEvents();
    const canSim = game.status === 'active' && !state.paused && !state.modal;
    if (canSim) {
      if (state.keys.size) {
        world.panKeys(dtReal, state.keys);
        if (state.keys.has('KeyQ')) world.rotateBy(dtReal * 1.25, 0);
        if (state.keys.has('KeyE')) world.rotateBy(-dtReal * 1.25, 0);
      }
      simAcc += dtReal * state.speed;
      const step = 1 / 30;
      let n = 0;
      while (simAcc >= step && n < 8) {
        game.update(step);
        simAcc -= step; n++;
        if (game.status !== 'active') break;
      }
      if (simAcc > step * 2 || game.status !== 'active') simAcc = 0;
      state.autosaveT += dtReal;
      if (state.autosaveT >= 20 && game.status === 'active') {
        state.autosaveT = 0;
        if (saveGameSilent()) flashSaveBtn();
      }
      processEvents();
    } else {
      simAcc = 0;
      if (!state.modal && state.keys.size) {
        world.panKeys(dtReal, state.keys);
        if (state.keys.has('KeyQ')) world.rotateBy(dtReal * 1.25, 0);
        if (state.keys.has('KeyE')) world.rotateBy(-dtReal * 1.25, 0);
      }
    }
    if (state.mouseInside && !state.drag && !state.stroke && !state.modal) {
      updateHoverAt(state.mouse.x, state.mouse.y);
    }
    state.hudT = (state.hudT || 0) + dtReal;
    if (state.hudT >= 0.12) { state.hudT = 0; updateHudStats(); updateInspectCard(); }
    state.minimapT = (state.minimapT || 0) + dtReal;
    if (state.minimapT >= 0.16) { state.minimapT = 0; drawMinimap(); }
    state.planT = (state.planT || 0) + dtReal;
    if (state.planT >= 0.7) { state.planT = 0; updatePlanCard(); }
    world.update(dtReal);
  } else {
    world.update(dtReal);
  }
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------ startup
async function init() {
  if (!canvas) return;
  // Load the GLTF road-sign pack before any road scene is built, otherwise
  // buildRoads() falls back to procedural posters for the whole session.
  try {
    const res = await loadSignModels();
    console.info(`[signs] loaded ${res.loaded}/${res.total} GLTF sign models`);
  } catch (err) {
    console.warn('GLTF sign pack unavailable, using procedural signs', err);
  }
  try {
    world = new World3D(canvas);
  } catch (err) {
    console.error('3D init failed', err);
    lobbyEl.classList.remove('hidden');
    lobbyEl.innerHTML = `<div class="lobby-shade"></div><div class="lobby-inner"><div class="glass panel" style="max-width:560px;margin:10vh auto;padding:28px"><h2>Не удалось запустить 3D</h2><p class="panel-lead">Для игры нужен WebGL. Включите аппаратное ускорение в браузере или откройте игру в современном браузере и обновите страницу.</p></div></div>`;
    return;
  }
  demoGame = new CityGame({ slotId: 'demo', name: 'Демо', mode: 'endless', seed: 20260214 });
  buildDemoCity(demoGame);
  world.setGame(demoGame);
  resetDemoView(true);
  world.orbit = true;
  world.orbitSpeed = 0.028;
  renderLobby();
  bindCanvas();
  bindKeys();
  bindClickDelegation();
  if (import.meta.env.DEV) window.__MEGAPOLIS__ = { state, get world() { return world; }, get demo() { return demoGame; } };
  requestAnimationFrame(frame);
}

init();
