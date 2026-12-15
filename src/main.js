import '@fontsource/manrope/400.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/manrope/800.css'
import '@fontsource/russo-one/400.css'
import './styles.css'
import { World } from './world.js'
import { Game } from './game.js'
import { icon } from './icons.js'
import {
  MODES, BUILDINGS, BUILDING_ORDER, ROAD_COST, ROAD_UPGRADE_COST, BRIDGE_COST, ROUNDABOUT_COST,
  SIGN_COST, BUS_STOP_COST, BUS_COST, SIGN_SPEEDS, BUDGET_PERIOD, JAM_LIMIT,
  formatMoney, formatNumber, formatTime,
} from './constants.js'

const $ = sel => document.querySelector(sel)
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

/* ====================================================================== */
/* Bootstrap                                                              */
/* ====================================================================== */

const canvas = $('#scene')
let world, game
try {
  world = new World(canvas)
  game = new Game(world)
} catch (err) {
  console.error(err)
  const fatal = $('#fatal')
  fatal.classList.remove('hidden')
  fatal.textContent = 'Не удалось запустить 3D-движок. Обновите браузер или включите аппаратное ускорение WebGL. ' + (err?.message || '')
  throw err
}

// expose for debugging / automated checks
window.__megapolis = { world, game }

/* ====================================================================== */
/* Static icons & definitions                                             */
/* ====================================================================== */

$('#brand-mark').innerHTML = icon('megapolis')
$('#start-ico').innerHTML = icon('flag')
$('#hud-city-ico').innerHTML = icon('home')
$('#btn-pause').innerHTML = icon('pause')
$('#btn-help').innerHTML = icon('info')
$('#btn-menu').innerHTML = icon('menu')
$('#dock-toggle').innerHTML = icon('arrow')
$('#jam-warning-ico').innerHTML = icon('warning')
$('#paused-ico').innerHTML = icon('pause')
$('#gameover-ico').innerHTML = icon('warning')
document.querySelectorAll('.chip-ico').forEach(el => { el.innerHTML = icon(el.dataset.icon) })

const CAM_ICONS = {
  rotl: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>',
  rotr: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/></svg>',
  zoomin: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M11 8v6M8 11h6M16 16l4.5 4.5"/></svg>',
  zoomout: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M8 11h6M16 16l4.5 4.5"/></svg>',
  center: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10V5a1 1 0 0 1 1-1h5M20 10V5a1 1 0 0 0-1-1h-5M4 14v5a1 1 0 0 0 1 1h5M20 14v5a1 1 0 0 1-1 1h-5"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',
}
document.querySelectorAll('[data-cam]').forEach(b => { b.innerHTML = CAM_ICONS[b.dataset.cam] || '' })

const TOOL_DEFS = [
  { kind: 'inspect', name: 'Осмотр', icon: 'info', hint: 'Нажмите на здание или дорогу, чтобы осмотреть объект' },
  { kind: 'road', name: 'Дорога', icon: 'road', hint: 'Кликните или проведите по клеткам, чтобы проложить дорогу' },
  { kind: 'widen', name: 'Расширение', icon: 'widen', hint: 'Нажмите на существующую дорогу, чтобы расширить её' },
  { kind: 'bridge', name: 'Мост', icon: 'bridge', hint: 'Мост строится на клетках реки' },
  { kind: 'roundabout', name: 'Развязка', icon: 'roundabout', hint: 'Кольцевая развязка занимает площадку 3×3' },
  { kind: 'sign', name: 'Знак', icon: 'sign', hint: 'Установите ограничение скорости на дороге' },
  { kind: 'busstop', name: 'Остановка', icon: 'busstop', hint: 'Разместите 2+ остановки, затем купите автобус' },
  { kind: 'bus', name: 'Автобус', icon: 'bus', hint: 'Купите автобус для маршрута между остановками' },
  { kind: 'bulldoze', name: 'Снос', icon: 'bulldoze', hint: 'Сносите дороги, здания и объекты' },
]

/* ====================================================================== */
/* DOM references                                                         */
/* ====================================================================== */

const lobbyEl = $('#lobby')
const hudEl = $('#hud')
const savesListEl = $('#saves-list')
const savesCountEl = $('#saves-count')
const modeGridEl = $('#mode-grid')
const cityNameInput = $('#city-name')
const buildingRowEl = $('#building-row')
const toolRowEl = $('#tool-row')
const dockEl = $('#dock')
const toolOptionsEl = $('#tool-options')
const hoverTipEl = $('#hover-tip')
const toastsEl = $('#toasts')
const inspectPanelEl = $('#inspect-panel')
const modalRootEl = $('#modal-root')
const modalCardEl = $('#modal-card')
const gameoverEl = $('#gameover')
const jamWarningEl = $('#jam-warning')
const pausedBannerEl = $('#paused-banner')
const hudMoneyEl = $('#hud-money')

/* ====================================================================== */
/* Lobby                                                                  */
/* ====================================================================== */

let selectedMode = 'challenge'

function renderModes() {
  modeGridEl.innerHTML = Object.values(MODES).map(m => `
    <button type="button" class="mode-card ${m.id === selectedMode ? 'selected' : ''}" data-mode="${m.id}">
      <span class="mode-card-top">
        <strong>${esc(m.title)}</strong>
        <span class="mode-check">${icon('check')}</span>
      </span>
      <span class="mode-short">${esc(m.short)}</span>
      <p>${esc(m.description)}</p>
      <span class="mode-money">Старт: ${formatMoney(m.money)}</span>
    </button>
  `).join('')
  modeGridEl.querySelectorAll('.mode-card').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedMode = btn.dataset.mode
      renderModes()
    })
  })
}

function formatSaveDate(ts) {
  const d = new Date(ts || Date.now())
  if (Number.isNaN(d.getTime())) return ''
  const today = new Date()
  const sameDay = d.toDateString() === today.toDateString()
  if (sameDay) return 'сегодня, ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}

const pendingDelete = new Map()

function renderSaves() {
  const list = game.listSaves()
  savesCountEl.textContent = `${list.length} / 6`
  if (!list.length) {
    savesListEl.innerHTML = `
      <div class="save-empty">
        ${icon('home')}
        <span>Пока нет сохранённых городов.<br>Выберите режим, придумайте название и основайте первый город!</span>
      </div>`
    return
  }
  savesListEl.innerHTML = list.map(s => {
    const mode = MODES[s.modeId] || MODES.challenge
    const confirm = pendingDelete.get(s.id) === true
    return `
      <article class="save-card" data-save="${esc(s.id)}">
        <div class="save-top">
          <span class="save-name">${esc(s.name || 'Мой город')}</span>
          <span class="save-mode ${esc(mode.id)}">${esc(mode.title)}</span>
        </div>
        <div class="save-meta">
          <span>Население: <b>${formatNumber(s.population || 0)}</b></span>
          <span>Бюджет: <b>${formatMoney(s.money ?? 0)}</b></span>
          <span>Доход: <b>${formatMoney(s.income || 0)}</b></span>
        </div>
        <div class="save-bottom">
          <span class="save-date">${esc(formatSaveDate(s.updatedAt))}</span>
          <span class="save-actions">
            <button type="button" class="btn small ghost light js-load" data-id="${esc(s.id)}">${icon('arrow')}Открыть</button>
            <button type="button" class="btn small ${confirm ? '' : 'ghost light'} ${confirm ? 'danger' : ''} js-delete" data-id="${esc(s.id)}">${confirm ? 'Точно?' : icon('trash')}</button>
          </span>
        </div>
      </article>`
  }).join('')

  savesListEl.querySelectorAll('.js-load').forEach(btn => {
    btn.addEventListener('click', () => openSave(btn.dataset.id))
  })
  savesListEl.querySelectorAll('.js-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id
      if (pendingDelete.get(id) === true) {
        pendingDelete.delete(id)
        game.deleteSaveById(id)
        renderSaves()
        showToast('Сохранение удалено', 'info')
      } else {
        pendingDelete.clear()
        pendingDelete.set(id, true)
        renderSaves()
        setTimeout(() => { if (pendingDelete.get(id)) { pendingDelete.delete(id); if (game.mode === 'lobby') renderSaves() } }, 3500)
      }
    })
  })
}

function openSave(id) {
  pendingDelete.clear()
  if (game.loadSavedGame(id)) {
    // enterGame event handles the rest
  } else {
    showToast('Не удалось загрузить город', 'error')
    renderSaves()
  }
}

$('#start-game-btn').addEventListener('click', () => {
  const name = cityNameInput.value.trim()
  cityNameInput.value = ''
  game.startNewGame(selectedMode, name)
})
cityNameInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); $('#start-game-btn').click() }
})
$('#lobby-help-btn').addEventListener('click', () => openHelp(false))

/* ====================================================================== */
/* Toasts                                                                 */
/* ====================================================================== */

const TOAST_ICON = { info: 'info', success: 'check', warn: 'warning', error: 'close', unlock: 'bolt', budget: 'coins' }

function showToast(text, kind = 'info', duration = 3200) {
  if (!text) return
  while (toastsEl.children.length >= 4) toastsEl.firstElementChild.remove()
  const el = document.createElement('div')
  el.className = `toast ${kind}`
  el.innerHTML = `${icon(TOAST_ICON[kind] || 'info')}<span>${esc(text)}</span>`
  toastsEl.appendChild(el)
  setTimeout(() => {
    el.classList.add('out')
    setTimeout(() => el.remove(), 280)
  }, duration)
}

/* ====================================================================== */
/* Dock: buildings & tools                                                */
/* ====================================================================== */

const buildingBtns = new Map()
const toolBtns = new Map()
let lastOptionsKey = ''

function buildDock() {
  buildingRowEl.innerHTML = BUILDING_ORDER.map(type => {
    const def = BUILDINGS[type]
    return `
      <button type="button" class="b-card" data-type="${type}" data-cat="${def.category}" title="${esc(def.name)} — ${esc(def.desc)}">
        <span class="bc-ico">${icon(type)}</span>
        <span class="bc-main">
          <span class="bc-name">${esc(def.short)}</span>
          <span class="bc-cost">${formatMoney(def.cost)}</span>
        </span>
      </button>`
  }).join('')
  buildingRowEl.querySelectorAll('.b-card').forEach(btn => {
    buildingBtns.set(btn.dataset.type, btn)
    btn.addEventListener('click', () => {
      const type = btn.dataset.type
      const def = BUILDINGS[type]
      if (!game.isUnlocked(type)) {
        showToast(`${def.name} откроется при населении ${def.unlockPop} жителей`, 'warn')
        return
      }
      game.selectTool({ kind: 'building', type })
    })
  })

  toolRowEl.innerHTML = TOOL_DEFS.map(t => `
    <button type="button" class="t-card ${t.kind === 'bus' ? 'bus-action' : ''}" data-kind="${t.kind}" title="${esc(t.hint)}">
      <span class="tc-ico">${icon(t.icon)}</span>
      <span class="tc-text">
        <span class="tc-name">${esc(t.name)}</span>
        <span class="tc-sub"></span>
      </span>
    </button>`).join('')
  toolRowEl.querySelectorAll('.t-card').forEach(btn => {
    toolBtns.set(btn.dataset.kind, btn)
    btn.addEventListener('click', () => onToolButton(btn.dataset.kind))
  })
}

function onToolButton(kind) {
  if (kind === 'bus') {
    const ok = game.buyBus()
    if (ok) {
      const btn = toolBtns.get('bus')
      btn.classList.remove('flash'); void btn.offsetWidth; btn.classList.add('flash')
    }
    refreshDockState()
    return
  }
  game.selectTool({ kind })
}

function toolSubText(kind) {
  switch (kind) {
    case 'inspect': return 'Инфо'
    case 'road': return `от ${formatMoney(ROAD_COST[2])}`
    case 'widen': return 'до 4 полос'
    case 'bridge': return `от ${formatMoney(BRIDGE_COST[2])}`
    case 'roundabout': return formatMoney(ROUNDABOUT_COST)
    case 'sign': return formatMoney(SIGN_COST)
    case 'busstop': return formatMoney(BUS_STOP_COST)
    case 'bus': return `${formatMoney(BUS_COST)} · ${game.getBusCount()}`
    case 'bulldoze': return 'возврат 25–50%'
    default: return ''
  }
}

function refreshDockState() {
  const money = game.money
  const tool = game.tool
  for (const type of BUILDING_ORDER) {
    const btn = buildingBtns.get(type)
    if (!btn) continue
    const def = BUILDINGS[type]
    const unlocked = game.isUnlocked(type)
    btn.classList.toggle('locked', !unlocked)
    btn.classList.toggle('unaffordable', unlocked && money < def.cost)
    btn.classList.toggle('active', tool.kind === 'building' && tool.type === type)
    const costEl = btn.querySelector('.bc-cost')
    const label = unlocked ? formatMoney(def.cost) : `Нужно ${def.unlockPop} жит.`
    if (costEl.textContent !== label) costEl.textContent = label
    costEl.classList.toggle('lock', !unlocked)
  }
  const costs = {
    road: ROAD_COST[Math.max(2, game.roadLanes)],
    widen: 90,
    bridge: BRIDGE_COST[Math.max(2, game.roadLanes)],
    roundabout: ROUNDABOUT_COST,
    sign: SIGN_COST,
    busstop: BUS_STOP_COST,
    bus: BUS_COST,
  }
  for (const t of TOOL_DEFS) {
    const btn = toolBtns.get(t.kind)
    if (!btn) continue
    btn.classList.toggle('active', t.kind !== 'bus' && tool.kind === t.kind)
    btn.classList.toggle('unaffordable', t.kind !== 'inspect' && t.kind !== 'bulldoze' && t.kind !== 'widen' && costs[t.kind] > money)
    const sub = btn.querySelector('.tc-sub')
    const label = toolSubText(t.kind)
    if (sub.textContent !== label) sub.textContent = label
  }
  renderToolOptions()
}

function laneCost(kind, n) {
  if (kind === 'bridge') return BRIDGE_COST[n]
  return ROAD_COST[n]
}

function renderToolOptions(force = false) {
  const tool = game.tool
  const kind = tool.kind
  const busCount = game.getBusCount()
  const key = [kind, tool.type || '', game.roadLanes, game.signSpeed, game.rotation, game.busStops.length, busCount].join('|')
  if (!force && key === lastOptionsKey) return
  lastOptionsKey = key

  let html = ''
  if (kind === 'inspect') {
    toolOptionsEl.classList.add('hidden')
    toolOptionsEl.innerHTML = ''
    return
  }
  if (kind === 'road' || kind === 'widen' || kind === 'bridge') {
    const table = kind === 'widen' ? ROAD_UPGRADE_COST : (kind === 'bridge' ? BRIDGE_COST : ROAD_COST)
    html += `<span class="opt-label">Полос:</span>`
    for (const n of [2, 3, 4]) {
      const disabled = kind === 'widen' && n === 2
      const cost = kind === 'widen' ? table[n] : table[n]
      html += `<button type="button" class="opt-btn ${game.roadLanes === n ? 'active' : ''}" data-lanes="${n}" ${disabled ? 'disabled style="opacity:.4;cursor:not-allowed"' : ''}>
        ${n} пол. <span class="opt-cost">${kind === 'widen' ? 'до ' : ''}${formatMoney(cost)}</span></button>`
    }
    html += `<span class="opt-note">${kind === 'bridge' ? 'Только по реке' : kind === 'widen' ? 'Кликните по дороге для расширения' : 'Кликните или проведите по клеткам'}</span>`
  } else if (kind === 'sign') {
    html += `<span class="opt-label">Ограничение:</span>`
    for (const sp of SIGN_SPEEDS) {
      html += `<button type="button" class="opt-btn ${game.signSpeed === sp ? 'active' : ''}" data-sign="${sp}">${sp} км/ч</button>`
    }
    html += `<span class="opt-note">Знак: <b>${formatMoney(SIGN_COST)}</b> · замена 50 ₽</span>`
  } else if (kind === 'building') {
    const def = BUILDINGS[tool.type]
    html += `<span class="opt-note"><b>${esc(def.name)}</b> · ${formatMoney(def.cost)}${def.pop ? ` · +${def.pop} жителей` : def.jobs ? ` · ${def.jobs} рабочих мест` : ''}</span>`
    html += `<button type="button" class="opt-btn" data-rotate="1">Повернуть <span class="opt-cost">${game.rotation * 90}° · R</span></button>`
  } else if (kind === 'roundabout') {
    html += `<span class="opt-note">Кольцевая развязка <b>3×3</b> · ${formatMoney(ROUNDABOUT_COST)} · вокруг центральной клетки</span>`
  } else if (kind === 'busstop') {
    html += `<span class="opt-note">Остановок: <b>${game.busStops.length}/12</b> · автобусов: <b>${busCount}</b> · ${game.busStops.length < 2 ? 'нужно минимум 2 остановки' : 'маршрут работает'}</span>`
  } else if (kind === 'bulldoze') {
    html += `<span class="opt-note">Снос дороги и зданий. Возврат: <b>25–50%</b> стоимости. Машины в здании должны уехать.</span>`
  }
  toolOptionsEl.innerHTML = html
  toolOptionsEl.classList.toggle('hidden', !html)
  toolOptionsEl.querySelectorAll('[data-lanes]').forEach(b => {
    b.addEventListener('click', () => { game.setRoadLanes(Number(b.dataset.lanes)); refreshDockState() })
  })
  toolOptionsEl.querySelectorAll('[data-sign]').forEach(b => {
    b.addEventListener('click', () => { game.setSignSpeed(Number(b.dataset.sign)); refreshDockState() })
  })
  toolOptionsEl.querySelectorAll('[data-rotate]').forEach(b => {
    b.addEventListener('click', () => { game.rotateTool(); refreshDockState() })
  })
}

$('#dock-toggle').addEventListener('click', () => {
  dockEl.classList.toggle('collapsed')
  $('#dock-toggle').setAttribute('aria-label', dockEl.classList.contains('collapsed') ? 'Развернуть панель' : 'Свернуть панель')
})

/* ====================================================================== */
/* Inspect panel                                                          */
/* ====================================================================== */

let inspectedId = null

function renderInspect(b) {
  inspectedId = b ? b.id : null
  if (!b) {
    inspectPanelEl.classList.add('hidden')
    inspectPanelEl.innerHTML = ''
    return
  }
  const def = BUILDINGS[b.type]
  if (!def) { renderInspect(null); return }
  const refund = Math.floor(def.cost * 0.5)
  const isHome = def.category === 'home'
  const roadConnected = b.connected
  inspectPanelEl.innerHTML = `
    <div class="inspect-head">
      <span class="inspect-icon">${icon(b.type)}</span>
      <div>
        <h3>${esc(def.name)}</h3>
        <span class="inspect-sub">${isHome ? 'Жильё' : def.category === 'service' ? 'Услуги' : 'Экономика'} · клетка ${b.r}:${b.c}</span>
      </div>
      <button type="button" class="inspect-close" id="inspect-close-btn" aria-label="Закрыть">${icon('close')}</button>
    </div>
    <p class="inspect-desc">${esc(def.desc)}</p>
    <div class="inspect-grid">
      ${isHome ? `<div class="inspect-cell"><span>Жители</span><b>+${def.pop}</b></div>
        <div class="inspect-cell"><span>Машин</span><b>${def.cars}</b></div>` :
        `<div class="inspect-cell"><span>Рабочие места</span><b>${def.jobs}</b></div>
         <div class="inspect-cell"><span>Посетители</span><b>${game.hasVisitors(b.id) ? 'есть' : 'нет'}</b></div>`}
      <div class="inspect-cell"><span>Доход</span><b>+${formatMoney(def.income)} / 8 с</b></div>
      <div class="inspect-cell"><span>Подъезд</span><b class="${roadConnected ? 'ok' : 'bad'}">${roadConnected ? 'к дороге' : 'нет дороги'}</b></div>
    </div>
    <div class="inspect-actions">
      <button type="button" class="btn small danger" id="inspect-sell-btn">${icon('trash')}Снести · ${formatMoney(refund)}</button>
    </div>`
  inspectPanelEl.classList.remove('hidden')
  $('#inspect-close-btn').addEventListener('click', () => {
    game.selectedBuildingId = null
    game.emit('inspect', null)
  })
  $('#inspect-sell-btn').addEventListener('click', () => {
    game.sellSelectedBuilding()
  })
}

/* ====================================================================== */
/* HUD updates                                                            */
/* ====================================================================== */

function updatePauseUI() {
  const paused = game.paused || game.gameOver
  pausedBannerEl.classList.toggle('hidden', !(game.paused && !game.gameOver))
  const btn = $('#btn-pause')
  btn.innerHTML = icon(paused && !game.gameOver ? 'play' : 'pause')
  btn.classList.toggle('active', game.paused && !game.gameOver)
  document.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.speed) === game.simSpeed && !game.paused))
}

function updateHudValues() {
  const moneyStr = formatMoney(game.money)
  if (hudMoneyEl.textContent !== moneyStr) hudMoneyEl.textContent = moneyStr
  $('#hud-income').textContent = `+${formatMoney(game.income)}`
  $('#hud-budget-timer').textContent = `через ${formatTime(Math.max(0, BUDGET_PERIOD - game.cycleTimer))}`
  $('#hud-pop').textContent = formatNumber(game.population)
  const flow = Math.round(game.flow)
  const flowEl = $('#hud-flow')
  flowEl.textContent = `${flow}%`
  flowEl.style.color = flow >= 60 ? '#8beac4' : flow >= 35 ? '#ffcf85' : '#ff8a8a'
  $('#hud-speed').textContent = `${Math.round(game.avgSpeedKmh)} км/ч`

  const endless = !!MODES[game.modeId]?.endless
  const jamStat = $('#hud-jam')
  jamStat.style.display = endless ? 'none' : ''
  if (!endless) {
    const jam = clamp(game.jamTimer, 0, JAM_LIMIT)
    const remaining = JAM_LIMIT - jam
    const pressure = !!game.metrics?.jamPressure
    const danger = pressure || jam > JAM_LIMIT * 0.55
    $('#hud-jam-left').textContent = formatTime(remaining)
    $('#hud-jam-fill').style.width = `${(jam / JAM_LIMIT) * 100}%`
    jamStat.classList.toggle('active', jam > 0.2 || pressure)
    jamStat.classList.toggle('danger', danger)
    jamWarningEl.classList.toggle('hidden', !(pressure && !game.gameOver && game.mode === 'game'))
    $('#jam-warning-time').textContent = formatTime(remaining)
  } else {
    jamWarningEl.classList.add('hidden')
    jamStat.classList.remove('danger', 'active')
  }
  updatePauseUI()
}

function showHud() {
  lobbyEl.classList.add('hidden')
  hudEl.classList.remove('hidden')
  gameoverEl.classList.add('hidden')
  closeModal(true)
  $('#hud-city-name').textContent = game.cityName
  const mode = MODES[game.modeId] || MODES.challenge
  const badge = $('#hud-mode-badge')
  badge.textContent = mode.title
  badge.classList.toggle('sandbox', mode.id === 'sandbox')
  renderInspect(null)
  lastOptionsKey = ''
  refreshDockState()
  updateHudValues()
  dockEl.classList.remove('collapsed')
}

function showLobby() {
  hudEl.classList.add('hidden')
  lobbyEl.classList.remove('hidden')
  gameoverEl.classList.add('hidden')
  closeModal(true)
  hoverTipEl.classList.add('hidden')
  renderModes()
  renderSaves()
}

/* ====================================================================== */
/* Modals                                                                 */
/* ====================================================================== */

let modalPrevPaused = null

function closeModal(silent = false) {
  modalRootEl.classList.add('hidden')
  modalCardEl.innerHTML = ''
  if (modalPrevPaused !== null) {
    if (!silent && game.mode === 'game' && !game.gameOver) game.paused = modalPrevPaused
    modalPrevPaused = null
  }
  if (!silent) updatePauseUI()
}

function openModal(html, { wide = false, pause = true } = {}) {
  if (pause && game.mode === 'game' && modalPrevPaused === null) {
    modalPrevPaused = game.paused
    game.paused = true
  }
  modalCardEl.className = `modal-card card glass${wide ? ' wide' : ''}`
  modalCardEl.innerHTML = html
  modalRootEl.classList.remove('hidden')
  modalCardEl.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal()))
  updatePauseUI()
}

function openHelp(fromGame = true) {
  const html = `
    <div class="modal-head">
      <h2>Как играть</h2>
      <button type="button" class="icon-btn" data-close-modal aria-label="Закрыть">${icon('close')}</button>
    </div>
    <div class="modal-body">
      <p>Вы — мэр растущего города. Стройте дороги, подключайте здания к сети и зарабатывайте налоги каждые 8 секунд. Жители ездят на машинах в магазины, на заводы и фермы — следите за потоком.</p>
      <div class="help-grid">
        <div class="help-box">
          <h3>Дороги и трафик</h3>
          <ul>
            <li>Дороги бывают на 2, 3 и 4 полосы — расширяйте узкие улицы.</li>
            <li>Мосты прокладываются через реку, кольцевая развязка занимает 3×3.</li>
            <li>Знаки 30/50/70 км/ч меняют скорость на клетке.</li>
            <li>Перекрёстки с 3+ подходами регулируются светофорами.</li>
          </ul>
        </div>
        <div class="help-box">
          <h3>Жильё и экономика</h3>
          <ul>
            <li>Домик → 2 этажа → 3 этажа → хрущёвка → сталинка → мегаполис.</li>
            <li>Новое жильё открывается с ростом населения.</li>
            <li>Магазины, заводы и фермы приносят доход, если стоят у дороги.</li>
            <li>Дом без подъезда не приносит доход и не имеет машин.</li>
          </ul>
        </div>
        <div class="help-box">
          <h3>Автобусы</h3>
          <ul>
            <li>Поставьте минимум 2 остановки на дорогах.</li>
            <li>Купите автобус — он поедет по кругу между остановками.</li>
            <li>Каждый автобус сокращает число поездок на машинах.</li>
          </ul>
        </div>
        <div class="help-box">
          <h3>Режимы</h3>
          <ul>
            <li><b>Испытание:</b> если движение стоит 5 минут подряд — поражение.</li>
            <li><b>Свободный режим:</b> без таймера и поражений.</li>
            <li>Город автоматически сохраняется; до 6 городов в лобби.</li>
          </ul>
        </div>
      </div>
      <div class="help-box">
        <h3>Управление</h3>
        <div class="keys-table">
          <kbd>ЛКМ</kbd><span>Построить / выбрать объект, провести дорогу</span>
          <kbd>ПКМ / зажать</kbd><span>Вращать камеру · <kbd>Shift</kbd> + перетаскивание — сдвиг</span>
          <kbd>Колесо</kbd><span>Приблизить / отдалить камеру</span>
          <kbd>W A S D</kbd><span>Перемещение по карте</span>
          <kbd>Q / E</kbd><span>Повернуть камеру</span>
          <kbd>R</kbd><span>Повернуть здание</span>
          <kbd>1–8</kbd><span>Быстрый выбор инструмента</span>
          <kbd>B</kbd><span>Купить автобус</span>
          <kbd>Пробел</kbd><span>Пауза</span>
          <kbd>Esc</kbd><span>Отменить инструмент / закрыть окно</span>
        </div>
        <p style="margin-top:8px">На телефоне: касание — постройка, перетаскивание — рисование дорог, два пальца — масштаб и поворот, кнопки справа — камера.</p>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn primary" data-close-modal>Понятно</button>
      </div>
    </div>`
  openModal(html, { wide: true, pause: fromGame })
}

function openMenu() {
  if (game.mode !== 'game' || game.gameOver) return
  const mode = MODES[game.modeId] || MODES.challenge
  const html = `
    <div class="modal-head">
      <h2>Меню города</h2>
      <button type="button" class="icon-btn" data-close-modal aria-label="Закрыть">${icon('close')}</button>
    </div>
    <div class="modal-body">
      <div class="menu-summary">
        <div class="inspect-cell"><span>Город</span><b style="font-size:13px">${esc(game.cityName)}</b></div>
        <div class="inspect-cell"><span>Режим</span><b style="font-size:13px">${esc(mode.title)}</b></div>
        <div class="inspect-cell"><span>Бюджет</span><b style="font-size:13px">${formatMoney(game.money)}</b></div>
        <div class="inspect-cell"><span>Население</span><b style="font-size:13px">${formatNumber(game.population)}</b></div>
        <div class="inspect-cell"><span>Доход</span><b style="font-size:13px">+${formatMoney(game.income)}</b></div>
        <div class="inspect-cell"><span>Поток</span><b style="font-size:13px">${Math.round(game.flow)}%</b></div>
      </div>
      <p class="muted">Игра автоматически сохраняется. При выходе прогресс также будет записан.</p>
      <div class="modal-actions">
        <button type="button" class="btn primary" data-close-modal>${icon('play')}Продолжить игру</button>
        <button type="button" class="btn ghost light" id="menu-save">${icon('save')}Сохранить сейчас</button>
        <button type="button" class="btn ghost light" id="menu-help">${icon('info')}Как играть</button>
        <button type="button" class="btn ghost light" id="menu-restart">${icon('restart')}Начать город заново</button>
        <button type="button" class="btn danger" id="menu-exit">${icon('exit')}Сохранить и выйти в лобби</button>
      </div>
    </div>`
  openModal(html, { pause: true })
  $('#menu-save').addEventListener('click', () => {
    game.saveNow()
    showToast('Город сохранён', 'success')
  })
  $('#menu-help').addEventListener('click', () => openHelp(true))
  $('#menu-restart').addEventListener('click', () => {
    modalPrevPaused = null
    closeModal(true)
    game.restartGame()
  })
  $('#menu-exit').addEventListener('click', () => {
    modalPrevPaused = null
    closeModal(true)
    game.exitToLobby()
  })
}

$('#btn-help').addEventListener('click', () => openHelp(true))
$('#btn-menu').addEventListener('click', () => openMenu())
$('#modal-backdrop').addEventListener('click', () => closeModal())
$('#btn-pause').addEventListener('click', () => {
  if (game.mode !== 'game' || game.gameOver) return
  game.paused = !game.paused
  updatePauseUI()
})
document.querySelectorAll('.speed-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (game.mode !== 'game' || game.gameOver) return
    game.simSpeed = Number(btn.dataset.speed)
    game.paused = false
    updatePauseUI()
  })
})

$('#gameover-retry').addEventListener('click', () => {
  gameoverEl.classList.add('hidden')
  game.restartGame()
})
$('#gameover-lobby').addEventListener('click', () => {
  gameoverEl.classList.add('hidden')
  game.exitToLobby()
})

/* ====================================================================== */
/* Game event wiring                                                      */
/* ====================================================================== */

game.listeners = {
  enterLobby() { showLobby() },
  enterGame() { showHud() },
  notify(payload) {
    if (!payload) return
    showToast(payload.text, payload.kind || 'info')
  },
  toolChanged() {
    refreshDockState()
  },
  inspect(b) {
    renderInspect(b)
  },
  stateChanged() {
    refreshDockState()
    if (game.mode === 'game') updateHudValues()
  },
  budget({ income }) {
    if (game.mode !== 'game') return
    hudMoneyEl.classList.remove('pulse'); void hudMoneyEl.offsetWidth; hudMoneyEl.classList.add('pulse')
    if (income > 0) showToast(`+${formatMoney(income)} налогов за 8 секунд`, 'budget', 2000)
  },
  hover(payload) {
    if (!payload || !payload.ev || game.mode !== 'game' || game.gameOver) {
      hoverTipEl.classList.add('hidden')
      return
    }
    if (lastPointerType === 'touch') { hoverTipEl.classList.add('hidden'); return }
    const ev = payload.ev
    if (!ev.title) { hoverTipEl.classList.add('hidden'); return }
    hoverTipEl.className = `hover-tip ${ev.ok ? 'ok' : 'bad'}`
    hoverTipEl.innerHTML = `
      <div class="ht-title">${esc(ev.title)}</div>
      ${ev.meta ? `<div class="ht-meta">${esc(ev.meta)}</div>` : ''}
      ${ev.reason ? `<div class="ht-reason">${esc(ev.reason)}</div>` : ''}`
    hoverTipEl.classList.remove('hidden')
    const s = payload.screen || { x: 0, y: 0 }
    const rect = hoverTipEl.getBoundingClientRect()
    let x = s.x + 16
    let y = s.y + 18
    if (x + rect.width > window.innerWidth - 8) x = s.x - rect.width - 14
    if (y + rect.height > window.innerHeight - 8) y = s.y - rect.height - 14
    hoverTipEl.style.left = `${Math.max(6, x)}px`
    hoverTipEl.style.top = `${Math.max(6, y)}px`
  },
  gameover(payload) {
    fillGameOver(payload)
    gameoverEl.classList.remove('hidden')
    updatePauseUI()
  },
}

/* ====================================================================== */
/* Game over                                                              */
/* ====================================================================== */

function fillGameOver(data) {
  const stats = data?.stats || {}
  const cells = [
    ['Город', data?.cityName || game.cityName],
    ['Население', formatNumber(data?.population ?? game.population)],
    ['Бюджет', formatMoney(data?.money ?? game.money)],
    ['Время в игре', formatTime(stats.playTime ?? 0)],
    ['Поездок', formatNumber(stats.trips ?? 0)],
    ['Построено зданий', formatNumber(stats.buildingsBuilt ?? 0)],
  ]
  $('#gameover-stats').innerHTML = cells.map(([k, v]) => `
    <div class="inspect-cell"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')
}

/* ====================================================================== */
/* Camera & pointer input                                                 */
/* ====================================================================== */

const pointers = new Map()
let active = null
let pinch = null
let lastPointerType = 'mouse'

function panByScreenPixels(dx, dy) {
  const yaw = world.camGoal.yaw
  const dist = world.camGoal.dist
  const fov = world.camera.fov * Math.PI / 180
  const k = (2 * dist * Math.tan(fov / 2)) / Math.max(320, window.innerHeight)
  const cos = Math.cos(yaw), sin = Math.sin(yaw)
  // dragging content by (dx, dy) moves the camera target in the opposite direction
  world.panWorld((-dx * cos + dy * sin) * k, (dx * sin + dy * cos) * k)
}

function refreshHover(x, y) {
  if (lastPointerType === 'mouse') game.setHoverFromClient(x, y)
}

function stopSingleDrag() {
  if (active?.mode === 'tool') game.endDrag()
  active = null
  canvas.classList.remove('cursor-grabbing')
}

function startPinch() {
  const pts = [...pointers.values()]
  if (pts.length < 2) return
  const [a, b] = pts
  pinch = {
    dist: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)),
    angle: Math.atan2(b.y - a.y, b.x - a.x),
    midX: (a.x + b.x) / 2,
    midY: (a.y + b.y) / 2,
  }
  game.clearHover()
}

function onPointerDown(e) {
  if (game.mode !== 'game' || game.gameOver) return
  if (e.pointerType === 'mouse' && e.button > 2) return
  lastPointerType = e.pointerType || 'mouse'
  if (modalRootEl.classList.contains('hidden') === false) return
  e.preventDefault()
  try { canvas.setPointerCapture(e.pointerId) } catch {}
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })

  if (pointers.size === 2) {
    stopSingleDrag()
    startPinch()
    return
  }
  if (pointers.size > 2) return

  const x = e.clientX, y = e.clientY
  if (e.pointerType === 'mouse') {
    const rotate = e.button === 2 || (e.button === 0 && e.altKey && !e.shiftKey)
    const pan = e.button === 1 || (e.button === 0 && (e.shiftKey || e.altKey) && !rotate)
    if (rotate || pan) {
      active = { mode: rotate ? 'rotate' : 'pan', id: e.pointerId, lastX: x, lastY: y, startX: x, startY: y, moved: false }
      canvas.classList.add('cursor-grabbing')
      hoverTipEl.classList.add('hidden')
      return
    }
  }

  const kind = game.tool.kind
  if (game.isDragTool(kind)) {
    active = { mode: 'tool', id: e.pointerId, startX: x, startY: y, lastX: x, lastY: y }
    canvas.classList.add('cursor-grabbing')
    game.beginPrimaryAt(x, y)
  } else if (kind === 'inspect') {
    active = { mode: 'panCandidate', id: e.pointerId, startX: x, startY: y, lastX: x, lastY: y, moved: false }
  } else {
    active = { mode: 'tap', id: e.pointerId, startX: x, startY: y, lastX: x, lastY: y, moved: false }
  }
}

function onPointerMove(e) {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  if (pinch) {
    if (pointers.size >= 2) {
      const pts = [...pointers.values()]
      const [a, b] = pts
      const d = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y))
      const ang = Math.atan2(b.y - a.y, b.x - a.x)
      const midX = (a.x + b.x) / 2, midY = (a.y + b.y) / 2
      const zoomDelta = -Math.log(d / pinch.dist) * 1.1
      if (Math.abs(zoomDelta) > 0.0001) world.zoomBy(clamp(zoomDelta, -0.2, 0.2))
      panByScreenPixels(midX - pinch.midX, midY - pinch.midY)
      let da = ang - pinch.angle
      while (da > Math.PI) da -= Math.PI * 2
      while (da < -Math.PI) da += Math.PI * 2
      if (Math.abs(da) > 0.004) world.rotateBy(da, 0)
      pinch.dist = d; pinch.angle = ang; pinch.midX = midX; pinch.midY = midY
    }
    return
  }

  if (!active || active.id !== e.pointerId) {
    if (game.mode === 'game' && e.pointerType === 'mouse' && game.gameOver === false) {
      game.setHoverFromClient(e.clientX, e.clientY)
    }
    return
  }

  if (active.mode === 'tool') {
    game.continuePrimaryAt(e.clientX, e.clientY)
    return
  }
  if (active.mode === 'rotate') {
    const dx = e.clientX - active.lastX, dy = e.clientY - active.lastY
    active.lastX = e.clientX; active.lastY = e.clientY
    if (dx || dy) {
      world.rotateBy(dx * 0.007, dy * 0.005)
      active.moved = true
      refreshHover(e.clientX, e.clientY)
    }
    return
  }
  if (active.mode === 'pan') {
    const dx = e.clientX - active.lastX, dy = e.clientY - active.lastY
    active.lastX = e.clientX; active.lastY = e.clientY
    if (dx || dy) {
      panByScreenPixels(dx, dy)
      active.moved = true
      refreshHover(e.clientX, e.clientY)
    }
    return
  }
  // panCandidate / tap
  if (!active.moved) {
    const dist = Math.hypot(e.clientX - active.startX, e.clientY - active.startY)
    if (dist > 7) {
      active.moved = true
      active.lastX = active.startX; active.lastY = active.startY
      hoverTipEl.classList.add('hidden')
      game.clearHover()
      panByScreenPixels(e.clientX - active.lastX, e.clientY - active.lastY)
      active.lastX = e.clientX; active.lastY = e.clientY
      canvas.classList.add('cursor-grabbing')
    }
  } else {
    const dx = e.clientX - active.lastX, dy = e.clientY - active.lastY
    active.lastX = e.clientX; active.lastY = e.clientY
    panByScreenPixels(dx, dy)
    refreshHover(e.clientX, e.clientY)
  }
}

function onPointerUp(e) {
  pointers.delete(e.pointerId)
  if (pinch) {
    if (pointers.size < 2) { pinch = null; active = null; canvas.classList.remove('cursor-grabbing') }
    return
  }
  if (!active || active.id !== e.pointerId) return
  const act = active
  active = null
  canvas.classList.remove('cursor-grabbing')
  if (act.mode === 'tool') {
    game.endDrag()
    refreshHover(e.clientX, e.clientY)
  } else if (act.mode === 'panCandidate' || act.mode === 'tap') {
    if (!act.moved) {
      game.beginPrimaryAt(e.clientX, e.clientY)
    } else {
      refreshHover(e.clientX, e.clientY)
    }
  } else if (act.mode === 'pan' || act.mode === 'rotate') {
    refreshHover(e.clientX, e.clientY)
  }
}

function onPointerCancel(e) {
  pointers.delete(e.pointerId)
  if (pinch) { if (pointers.size < 2) { pinch = null; active = null } return }
  if (active && active.id === e.pointerId) {
    if (active.mode === 'tool') game.endDrag()
    active = null
  }
  canvas.classList.remove('cursor-grabbing')
}

canvas.addEventListener('pointerdown', onPointerDown)
window.addEventListener('pointermove', onPointerMove)
window.addEventListener('pointerup', onPointerUp)
window.addEventListener('pointercancel', onPointerCancel)
canvas.addEventListener('contextmenu', e => e.preventDefault())
canvas.addEventListener('pointerleave', () => {
  if (!active && !pinch && game.mode === 'game') game.clearHover()
})
canvas.addEventListener('wheel', e => {
  if (game.mode !== 'game' || game.gameOver) return
  if (!modalRootEl.classList.contains('hidden')) return
  e.preventDefault()
  const delta = clamp(e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0011), -0.22, 0.22)
  world.zoomBy(delta)
  refreshHover(e.clientX, e.clientY)
}, { passive: false })

/* camera buttons */
$('#camera-controls').addEventListener('click', e => {
  const btn = e.target.closest('[data-cam]')
  if (!btn || game.mode !== 'game') return
  const cam = btn.dataset.cam
  if (cam === 'rotl') world.rotateBy(-0.45, 0)
  else if (cam === 'rotr') world.rotateBy(0.45, 0)
  else if (cam === 'zoomin') world.zoomBy(-0.2)
  else if (cam === 'zoomout') world.zoomBy(0.2)
  else if (cam === 'center') {
    world.rotateBy(0, 0)
    world.focusCell(19, 19, 118)
    world.camGoal.yaw = 0.42
    world.camGoal.pitch = 0.79
    game.clearHover()
  }
})

/* ====================================================================== */
/* Keyboard                                                               */
/* ====================================================================== */

const pressedKeys = new Set()

function isTypingTarget(t) {
  if (!t) return false
  const tag = t.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable
}

window.addEventListener('keydown', e => {
  if (isTypingTarget(e.target)) {
    if (e.code === 'Escape') e.target.blur()
    return
  }
  if (game.mode !== 'game') return
  if (!modalRootEl.classList.contains('hidden')) {
    if (e.code === 'Escape') { e.preventDefault(); closeModal() }
    return
  }
  if (game.gameOver) return
  const toolByKey = { Digit1: 'inspect', Digit2: 'road', Digit3: 'widen', Digit4: 'bridge', Digit5: 'roundabout', Digit6: 'sign', Digit7: 'busstop', Digit8: 'bulldoze' }
  if (toolByKey[e.code]) {
    e.preventDefault()
    onToolButton(toolByKey[e.code])
    return
  }
  if (e.code === 'Space') {
    e.preventDefault()
    if (game.mode === 'game') { game.paused = !game.paused; updatePauseUI() }
    return
  }
  if (e.code === 'Escape') {
    e.preventDefault()
    if (game.cancelTool()) return
    if (game.selectedBuildingId != null) {
      game.selectedBuildingId = null
      game.emit('inspect', null)
    }
    return
  }
  if (e.code === 'KeyR') { game.rotateTool(); refreshDockState(); return }
  if (e.code === 'KeyB') { onToolButton('bus'); return }
  if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Equal', 'Minus', 'NumpadAdd', 'NumpadSubtract'].includes(e.code)) {
    e.preventDefault()
    pressedKeys.add(e.code)
  }
})

window.addEventListener('keyup', e => { pressedKeys.delete(e.code) })
window.addEventListener('blur', () => pressedKeys.clear())

function updateKeyboardCamera(dt) {
  if (game.mode !== 'game' || pressedKeys.size === 0) return
  const speed = (e.shiftKey ? 900 : 520)
  let dx = 0, dy = 0
  if (pressedKeys.has('KeyA') || pressedKeys.has('ArrowLeft')) dx += speed * dt
  if (pressedKeys.has('KeyD') || pressedKeys.has('ArrowRight')) dx -= speed * dt
  if (pressedKeys.has('KeyW') || pressedKeys.has('ArrowUp')) dy += speed * dt
  if (pressedKeys.has('KeyS') || pressedKeys.has('ArrowDown')) dy -= speed * dt
  if (dx || dy) panByScreenPixels(dx, dy)
  if (pressedKeys.has('KeyQ')) world.rotateBy(1.1 * dt, 0)
  if (pressedKeys.has('KeyE')) world.rotateBy(-1.1 * dt, 0)
  const scale = world.camGoal.dist / 112
  if (pressedKeys.has('Equal') || pressedKeys.has('NumpadAdd')) world.zoomBy(-0.7 * dt * scale)
  if (pressedKeys.has('Minus') || pressedKeys.has('NumpadSubtract')) world.zoomBy(0.7 * dt * scale)
}

/* ====================================================================== */
/* Main loop                                                              */
/* ====================================================================== */

let last = performance.now()
let lastUi = 0

function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05)
  last = now
  const elapsed = now / 1000
  try {
    updateKeyboardCamera(dt)
    game.update(dt, elapsed)
    world.render(dt, elapsed)
  } catch (err) {
    console.error('frame error', err)
  }
  if (now - lastUi > 100) {
    lastUi = now
    if (game.mode === 'game') updateHudValues()
  }
  requestAnimationFrame(frame)
}

/* ====================================================================== */
/* Initial state                                                          */
/* ====================================================================== */

buildDock()
renderModes()
showLobby()
requestAnimationFrame(frame)

// helpful for screenshots and automated smoke tests
window.__megapolis.refreshHud = () => { refreshDockState(); updateHudValues() }
