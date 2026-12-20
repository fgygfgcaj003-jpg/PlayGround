import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/oswald/400.css'
import '@fontsource/oswald/500.css'
import '@fontsource/oswald/600.css'
import '@fontsource/oswald/700.css'
import '@fontsource/russo-one/400.css'
import './styles.css'
import './hud.css'
import './modals.css'
import './touch.css'

import * as THREE from 'three'
import { VEHICLES, BASES, MAP } from './config.js'
import { createTerrain } from './terrain.js'
import { createWorld } from './world.js'
import { Battle } from './battle.js'
import { AudioEngine } from './audio.js'
import { HUD, WEAPON_UI } from './hud.js'
import { buildVehicleModel, updateWheelSuspension, animateAirModel } from './models.js'
import { clamp, formatTime } from './utils.js'

const $ = id => document.getElementById(id)
const KINDS = ['tank', 'spaa', 'heli', 'plane']
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()))
const sleep = ms => new Promise(r => setTimeout(r, ms))
const PROFILE_KEY = 'iron-front-profile-v1', MUTE_KEY = 'iron-front-muted'

const state = {
  mode: 'boot', paused: false, ended: false, selectedKind: 'tank', respawnKind: 'tank',
  playerDead: false, activeKind: 'tank', helpFromBattle: false, internalUnlock: false,
  respawnTimer: null, endTimer: null, endShown: false,
  hangarAngle: 2.46, hangarElev: 0.19, hangarZoom: 1, lastInteract: -10, dragId: null, dragX: 0, dragY: 0,
  hangarPos: new THREE.Vector3(), hangarPlatformY: 0, time: 0, showcase: null,
  profile: { battles: 0, wins: 0, kills: 0, score: 0, best: 0 },
}

let renderer, scene, camera, terrain, world, battle, audio, hud
let hangarGroup, platform, ringOrange, ringDark, hangarLight, hangarRim
const canvas = $('viewport')
const isTouch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 0

// ============================================================
//  Small UI helpers
// ============================================================
function setLoad(p, text) {
  const fill = $('loader-fill'); if (fill) fill.style.width = clamp(p, 0, 100) + '%'
  if (text) { const sub = document.querySelector('.loader-sub'); if (sub) sub.textContent = text }
}
function loadProfile() {
  try { const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null'); if (p && typeof p === 'object') Object.assign(state.profile, p) } catch { /* private mode */ }
}
function saveProfile() { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(state.profile)) } catch { /* ignore */ } }
function updateProfileUI() {
  const p = state.profile
  $('profile-line').textContent = `Боёв: ${p.battles} · Побед: ${p.wins}` + (p.kills ? ` · Фрагов: ${p.kills}` : '')
}
function updateMuteUI() {
  const b = $('btn-sound'); if (!b) return
  b.classList.toggle('off', audio.muted); b.title = audio.muted ? 'Звук выключен' : 'Звук включён'
}

// ============================================================
//  Boot
// ============================================================
async function boot() {
  loadProfile(); updateProfileUI()
  try {
    setLoad(8, 'ИНИЦИАЛИЗАЦИЯ ДВИЖКА'); await nextFrame()
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2))
    renderer.setSize(window.innerWidth, window.innerHeight, false)
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.06
    renderer.outputColorSpace = THREE.SRGBColorSpace

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.2, 9500)
    camera.position.set(40, 20, 510)

    setLoad(24, 'ГЕНЕРАЦИЯ РЕЛЬЕФА ДОЛИНЫ'); await nextFrame()
    terrain = createTerrain()
    setLoad(48, 'СБОРКА ЛАНДШАФТА И УКРЕПРАЙОНОВ'); await nextFrame()
    world = createWorld(scene, terrain)
    setLoad(72, 'РАЗМЕЩЕНИЕ ТЕХНИКИ И ЭКИПАЖЕЙ'); await nextFrame()
    initHangarScene()
    audio = new AudioEngine()
    audio.muted = localStorage.getItem(MUTE_KEY) === '1'
    battle = new Battle(renderer, scene, camera, world, audio, callbacks)
    hud = new HUD(battle, terrain)
    setupHangarUI()
    updateMuteUI()

    setLoad(92, 'КАЛИБРОВКА ПРИЦЕЛОВ'); await nextFrame()
    window.addEventListener('resize', onResize)
    setupInput()
    bindUI()
    onResize()
    toHangar(true)
    setLoad(100, 'АНГАР ГОТОВ К БОЮ'); await sleep(280)
    $('loader').classList.add('done')
    requestAnimationFrame(loop)
  } catch (err) {
    console.error('Boot failure', err)
    const sub = document.querySelector('.loader-sub'); if (sub) sub.textContent = 'ОШИБКА ЗАПУСКА: ' + (err?.message || err)
    setLoad(100)
  }
}

// ============================================================
//  Hangar 3D showcase
// ============================================================
function initHangarScene() {
  hangarGroup = new THREE.Group(); scene.add(hangarGroup)
  const hx = BASES.ally.x, hz = BASES.ally.z
  const gy = terrain.heightAt(hx, hz) + 0.31
  state.hangarPos.set(hx, gy + 0.20, hz); state.hangarPlatformY = gy + 0.20
  const platMat = new THREE.MeshStandardMaterial({ color: 0x12191d, roughness: 0.36, metalness: 0.72 })
  platform = new THREE.Mesh(new THREE.CylinderGeometry(7.3, 7.7, 0.2, 72, 1, false), platMat)
  platform.position.set(hx, gy + 0.10, hz); platform.receiveShadow = true; platform.castShadow = false; hangarGroup.add(platform)
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(5.9, 6.1, 0.06, 64), new THREE.MeshStandardMaterial({ color: 0x1c2529, roughness: 0.5, metalness: 0.55 }))
  inner.position.set(hx, gy + 0.215, hz); inner.receiveShadow = true; hangarGroup.add(inner)
  ringOrange = new THREE.Mesh(new THREE.TorusGeometry(6.55, 0.045, 6, 128), new THREE.MeshBasicMaterial({ color: 0xff6a1a, toneMapped: false }))
  ringOrange.rotation.x = Math.PI / 2; ringOrange.position.set(hx, gy + 0.225, hz); hangarGroup.add(ringOrange)
  ringDark = new THREE.Mesh(new THREE.TorusGeometry(7.0, 0.075, 6, 128), new THREE.MeshStandardMaterial({ color: 0x69757c, roughness: 0.35, metalness: 0.85 }))
  ringDark.rotation.x = Math.PI / 2; ringDark.position.set(hx, gy + 0.215, hz); hangarGroup.add(ringDark)
  // tick marks around the pad
  const tickMat = new THREE.MeshBasicMaterial({ color: 0x9aa4aa, toneMapped: false })
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, big = i % 6 === 0
    const m = new THREE.Mesh(new THREE.BoxGeometry(big ? 0.11 : 0.06, 0.025, big ? 0.72 : 0.36), big ? ringOrange.material : tickMat)
    m.position.set(hx + Math.cos(a) * (inner.geometry.parameters.radiusTop - 0.45), gy + 0.25, hz + Math.sin(a) * (inner.geometry.parameters.radiusTop - 0.45))
    m.rotation.y = -a + Math.PI / 2; hangarGroup.add(m)
  }
  hangarLight = new THREE.SpotLight(0xffb377, 620, 90, 0.64, 0.85, 1.3)
  hangarLight.position.set(hx - 7, gy + 14, hz - 9); hangarLight.target.position.set(hx, gy + 2, hz)
  hangarRim = new THREE.SpotLight(0x6fb4ff, 380, 80, 0.62, 0.9, 1.35)
  hangarRim.position.set(hx + 9, gy + 10, hz + 7); hangarRim.target.position.set(hx, gy + 2, hz)
  hangarGroup.add(hangarLight, hangarLight.target, hangarRim, hangarRim.target)
}

function buildShowcase(kind) {
  if (state.showcase) { hangarGroup.remove(state.showcase) }
  const model = buildVehicleModel(kind, 'ally')
  model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false } })
  model.rotation.order = 'YXZ'
  model.rotation.set(0, 0, 0)
  model.position.copy(state.hangarPos)
  hangarGroup.add(model); state.showcase = model
}

function updateHangarCamera(dt) {
  const kind = state.selectedKind, pos = state.hangarPos
  if (state.time - state.lastInteract > 4.5 && state.dragId === null) state.hangarAngle += dt * 0.11
  const radius = (kind === 'plane' ? 18.6 : kind === 'heli' ? 16.6 : 14.6) * state.hangarZoom
  const a = state.hangarAngle, e = state.hangarElev
  const ty = pos.y + (kind === 'plane' ? 2.2 : kind === 'heli' ? 2.5 : 2.0)
  camera.position.set(pos.x + Math.sin(a) * Math.cos(e) * radius, ty + Math.sin(e) * radius, pos.z + Math.cos(a) * Math.cos(e) * radius)
  const target = new THREE.Vector3(pos.x, ty, pos.z)
  if (!isTouch && window.innerWidth >= 900) {
    const fwd = new THREE.Vector3().subVectors(target, camera.position).normalize()
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize()
    target.addScaledVector(right, -(kind === 'plane' ? 2.2 : 2.5) * Math.min(1, window.innerWidth / 1440))
  }
  camera.up.set(0, 1, 0); camera.lookAt(target)
  if (Math.abs(camera.fov - 38) > 0.01) { camera.fov = 38; camera.updateProjectionMatrix() }
}

function updateHangar(dt) {
  state.time += dt
  const kind = state.selectedKind, model = state.showcase
  if (!model) return
  if (kind === 'tank' || kind === 'spaa') {
    model.position.copy(state.hangarPos); model.rotation.set(0, 0, 0)
    updateWheelSuspension(model, state.hangarPos, 0, 0, dt, () => state.hangarPlatformY)
  } else {
    const t = state.time
    const bob = kind === 'heli' ? 0.9 + Math.sin(t * 1.1) * 0.25 : 2.4 + Math.sin(t * 0.9) * 0.28
    model.position.set(state.hangarPos.x, state.hangarPos.y + bob, state.hangarPos.z)
    model.rotation.set(kind === 'heli' ? 0.02 + Math.sin(t * 0.8) * 0.018 : 0.015, 0, kind === 'heli' ? Math.sin(t * 0.7) * 0.025 : -0.07)
    animateAirModel(model, kind, dt, 0.35 + Math.sin(t * 0.5) * 0.08)
  }
  world.update(dt, state.time, null)
  updateHangarCamera(dt)
}

function setupHangarUI() {
  document.querySelectorAll('.vcard').forEach(btn => {
    btn.addEventListener('click', () => { audio.ensure(); audio.ui(); selectHangarKind(btn.dataset.id) })
  })
}
function selectHangarKind(kind) {
  if (!VEHICLES[kind] || kind === state.selectedKind) return
  state.selectedKind = kind
  updateHangarUI(); buildShowcase(kind)
  state.lastInteract = state.time
}
function updateHangarUI() {
  const kind = state.selectedKind, cfg = VEHICLES[kind], idx = KINDS.indexOf(kind) + 1
  $('veh-index').textContent = `МАШИНА 0${idx} / 04`
  $('veh-class').textContent = cfg.cls
  const sp = cfg.name.indexOf(' ')
  $('veh-title').innerHTML = sp > 0 ? `${cfg.name.slice(0, sp)}<br><em>${cfg.name.slice(sp + 1)}</em>` : cfg.name
  $('veh-desc').textContent = cfg.desc
  $('veh-note').textContent = cfg.hpNote
  for (const k of ['fire', 'armor', 'speed', 'aa']) {
    const bar = document.querySelector(`#veh-stats i[data-k="${k}"]`), val = document.querySelector(`#veh-stats span[data-v="${k}"]`)
    if (bar) { bar.style.width = '0%'; requestAnimationFrame(() => { bar.style.width = (cfg.stats[k] ?? 0) + '%' }) }
    if (val) val.textContent = cfg.stats[k] ?? '—'
  }
  $('veh-loadout').innerHTML = cfg.weapons.map(w => `<span>${w}</span>`).join('')
  document.querySelectorAll('.vcard').forEach(b => b.classList.toggle('selected', b.dataset.id === kind))
}

// ============================================================
//  Mode transitions & modals
// ============================================================
function closeAllModals() {
  for (const id of ['pause-modal', 'help-modal', 'respawn-modal', 'end-modal']) $(id).classList.add('hidden')
}
function clearInputs() {
  if (!battle) return
  battle.input.keys.clear(); battle.input.primary = false; battle.input.firePulse = false; battle.input.rmbHeld = false
  battle.input.secondaryPressed = false; battle.input.joyX = 0; battle.input.joyY = 0
  battle.input.touchUp = false; battle.input.touchDown = false; battle.input.touchFire = false
  battle.input.mouseDX = 0; battle.input.mouseDY = 0; battle.input.touchDX = 0; battle.input.touchDY = 0
  $('joy-knob').style.transform = 'translate(0px, 0px)'
  document.querySelectorAll('.tbtn.active').forEach(b => b.classList.remove('active'))
}
function lockPointer() {
  if (isTouch || !canvas.requestPointerLock) return
  try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}) } catch { /* ignore */ }
}
function releaseLock() {
  if (document.pointerLockElement === canvas) { state.internalUnlock = true; try { document.exitPointerLock() } catch { /* ignore */ } }
  if (battle) { battle.input.primary = false; battle.input.rmbHeld = false }
}
function chargeUI() {
  // Called before spawning so HUD exists and callbacks can run.
}

function startBattle(kind) {
  if (!battle) return
  const k = kind || state.selectedKind
  if (!VEHICLES[k]) return
  clearTimeout(state.respawnTimer); clearTimeout(state.endTimer)
  state.respawnTimer = state.endTimer = null
  state.paused = false; state.ended = false; state.playerDead = false; state.endShown = false
  state.activeKind = k; state.selectedKind = k
  closeAllModals()
  audio.ensure(); audio.ui()
  $('hangar').classList.add('hidden'); $('hud').classList.remove('hidden')
  hangarGroup.visible = false
  battle.unitsGroup.visible = true; battle.fxGroup.visible = true
  clearInputs(); hud.reset(); battle.reset()
  battle.input.zoomToggle = false; battle.player = null
  state.mode = 'battle'
  spawnPlayerNow(k)
  lockPointer()
}
function spawnPlayerNow(kind) {
  clearInputs()
  battle.input.zoomToggle = false; battle.input.zoomTarget = false
  $('btn-touch-zoom').classList.remove('active')
  battle.spawnPlayer(kind)
  hud.setPlayer(battle.playerUnit)
}
function toHangar(first = false) {
  clearTimeout(state.respawnTimer); clearTimeout(state.endTimer); state.respawnTimer = state.endTimer = null
  state.mode = 'hangar'; state.paused = false; state.playerDead = false; state.ended = false; state.endShown = false
  closeAllModals(); releaseLock(); clearInputs(); audio.stopEngine()
  $('hud').classList.add('hidden'); $('hangar').classList.remove('hidden'); $('loader').classList.add('done')
  battle.unitsGroup.visible = false; battle.fxGroup.visible = false
  hangarGroup.visible = true
  state.hangarAngle = 2.46; state.hangarElev = 0.19; state.hangarZoom = 1; state.lastInteract = state.time
  updateProfileUI(); updateHangarUI(); buildShowcase(state.selectedKind)
  if (!first) audio.ui()
}

function setPaused(v) {
  if (state.mode !== 'battle' || state.ended) return
  if (v && state.playerDead) return
  if (v) { state.paused = true; fillPause(); $('pause-modal').classList.remove('hidden'); clearInputs(); releaseLock() }
  else { state.paused = false; $('pause-modal').classList.add('hidden'); clearInputs(); if (!isTouch) lockPointer() }
}
function fillPause() {
  const s = battle.playerStats()
  const acc = s.accuracy ?? 0
  $('pause-stats').innerHTML = [
    [s.kills, 'УНИЧТОЖЕНО'], [Math.round(s.score), 'ОЧКОВ'], [acc + '%', 'ТОЧНОСТЬ'], [s.caps, 'СЕКТОРОВ'],
  ].map(([v, l]) => `<div class="ps-item"><b>${v}</b><span>${l}</span></div>`).join('')
  const kind = battle.playerUnit?.kind || state.selectedKind
  $('pause-controls').innerHTML = WEAPON_UI[kind].pause.map(([k, v]) => `<div class="ctrl-row"><kbd>${k}</kbd><span>${v}</span></div>`).join('')
}

function openHelp() {
  const kind = state.mode === 'hangar' ? state.selectedKind : (battle?.playerUnit?.kind || state.selectedKind)
  if (state.mode === 'battle') {
    if (state.playerDead || state.ended) return
    state.paused = true; state.helpFromBattle = true; clearInputs(); releaseLock()
    $('pause-modal').classList.add('hidden')
  }
  $('help-grid').innerHTML = buildHelpHTML(kind)
  $('help-modal').classList.remove('hidden')
}
function closeHelp() {
  if ($('help-modal').classList.contains('hidden')) return
  $('help-modal').classList.add('hidden')
  if (state.helpFromBattle && state.mode === 'battle' && !state.playerDead && !state.ended) {
    state.helpFromBattle = false; state.paused = false
  }
  state.helpFromBattle = false
}
function buildHelpHTML(activeKind) {
  const icons = { tank: 'ic-tank', spaa: 'ic-spaa', heli: 'ic-heli', plane: 'ic-plane' }
  const labels = { tank: 'Т-72 «Витязь» · основной танк', spaa: 'ЗСУ «Шквал» · ПВО', heli: 'Ми-24 «Крокодил» · вертолёт', plane: 'Су-25 «Грач» · штурмовик' }
  let html = KINDS.map(k => `<div class="help-block"${k === activeKind ? ' style="border-color:rgba(255,106,26,.55);border-top-color:#ff6a1a"' : ''}><h3><svg><use href="#${icons[k]}"/></svg>${labels[k]}</h3><div class="ctrl-list">${WEAPON_UI[k].pause.map(([key, v]) => `<div class="ctrl-row"><kbd>${key}</kbd><span>${v}</span></div>`).join('')}</div></div>`).join('')
  html += `<div class="help-block wide"><h3>РЕАЛИСТИЧНАЯ МОДЕЛЬ ПОВРЕЖДЕНИЙ</h3><div class="ctrl-list"><div class="ctrl-row"><span>У техники нет полосы здоровья. Броня считается по зонам: лоб, борт, корма, башня и верхняя проекция имеют разную толщину, а угол встречи увеличивает приведённую броню.</span></div><div class="ctrl-row"><span>Пробитие повреждает модули и экипаж: двигатель, трансмиссия, гусеницы, орудие, затвор, привод башни, боекомплект, топливные баки, оптика, РЛС, винты и крылья. Потеря экипажа, детонация БК или разрушение ключевых узлов уничтожают машину.</span></div></div></div>`
  return html
}

function showRespawn(reason, info) {
  if (state.mode !== 'battle' || battle.ended || state.ended) return
  state.paused = true; clearInputs(); releaseLock()
  $('respawn-reason').textContent = (reason || 'Машина уничтожена').toUpperCase()
  const killer = info?.killerName ? `<b>${info.killerName}</b> · ${info.weapon || '—'}` : 'Потеря машины'
  $('respawn-killer').innerHTML = `Уничтожен: ${killer} · Выберите машину для нового выезда`
  state.respawnKind = VEHICLES[state.respawnKind] ? state.respawnKind : state.activeKind
  buildRespawnCards()
  $('respawn-modal').classList.remove('hidden')
}
function buildRespawnCards() {
  const meta = {
    tank: ['ОБТ · 125-ММ', 'БОПС · 22 выстр.', 'Экипаж 4', 'Тяжёлая броня'],
    spaa: ['ПВО · 30-ММ + ЗУР', '900 выстр. · 6 ЗУР', 'Экипаж 4', 'РЛС-захват'],
    heli: ['ВЕРТОЛЁТ · НАР', '30-ММ · 20 НАР', 'Экипаж 2', 'Манёвренный'],
    plane: ['ШТУРМОВИК · РС', '30-ММ · 16 РС', 'Пилот 1', 'Форсаж'],
  }
  const icons = { tank: 'ic-tank', spaa: 'ic-spaa', heli: 'ic-heli', plane: 'ic-plane' }
  $('respawn-cards').innerHTML = KINDS.map((k, i) => {
    const c = VEHICLES[k]
    return `<button class="rcard${k === state.respawnKind ? ' selected' : ''}" data-kind="${k}"><div class="rc-top"><svg><use href="#${icons[k]}"/></svg><span class="rc-idx">0${i + 1}</span></div><div><div class="rc-role">${c.role}</div><div class="rc-name">${c.name}</div></div><div class="rc-desc">${c.desc}</div><div class="rc-meta">${meta[k].map(m => `<span>${m}</span>`).join('')}</div></button>`
  }).join('')
  document.querySelectorAll('#respawn-cards .rcard').forEach(card => {
    card.addEventListener('click', () => {
      state.respawnKind = card.dataset.kind
      document.querySelectorAll('#respawn-cards .rcard').forEach(c => c.classList.toggle('selected', c === card))
      audio.ensure(); audio.ui()
    })
  })
}
function confirmRespawn() {
  if (state.mode !== 'battle' || battle.ended) return
  const k = state.respawnKind
  $('respawn-modal').classList.add('hidden')
  state.paused = false; state.playerDead = false
  audio.ensure(); audio.ui()
  spawnPlayerNow(k)
  lockPointer()
}

function showEnd(result, stats) {
  state.endShown = true; state.ended = true; state.playerDead = true; state.paused = true
  clearInputs(); releaseLock(); closeAllModals()
  const card = document.querySelector('#end-modal .end-card')
  card.classList.remove('victory', 'defeat'); card.classList.add(result === 'victory' ? 'victory' : 'defeat')
  $('end-title').textContent = result === 'victory' ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ'
  $('end-sub').textContent = result === 'victory' ? 'Секторы удержаны. Противник исчерпал резервы.' : 'Подкрепления исчерпаны. Противник удержал инициативу.'
  $('end-eyebrow').innerHTML = `<i></i><span>ИТОГИ СРАЖЕНИЯ · ДОЛИНА ТИГРА</span>`
  const acc = stats.shots ? Math.round(stats.hits / Math.max(1, stats.shots) * 100) : 0
  const items = [
    [stats.kills, 'УНИЧТОЖЕНО ТЕХНИКИ'], [Math.round(stats.score), 'ОЧКОВ ЗА БОЙ'], [acc + '%', 'ТОЧНОСТЬ ОГНЯ'],
    [stats.caps, 'СЕКТОРОВ ЗАХВАЧЕНО'], [formatTime(battle.time), 'ДЛИТЕЛЬНОСТЬ БОЯ'], [stats.deaths, 'ПОТЕРЬ ТЕХНИКИ'],
  ]
  $('end-stats').innerHTML = items.map(([v, l]) => `<div class="es-item"><b>${v}</b><span>${l}</span></div>`).join('')
  $('end-modal').classList.remove('hidden')
}

// ============================================================
//  Battle callbacks
// ============================================================
const callbacks = {
  onFrame() { hud.frame() },
  onMessage(text, type) { hud.warning(text, type === 'warn' ? 'warn' : '', 3400) },
  onPlayerSpawn(u) {
    state.playerDead = false
    hud.setPlayer(u)
  },
  onHit(ev, u, pr, point, splash) {
    let kind = 'pen', title = 'ПРОБИТИЕ'
    if (ev.type === 'ricochet') { kind = 'ricochet'; title = 'РИКОШЕТ' }
    else if (ev.type === 'nonpen') { kind = 'nonpen'; title = 'БРОНЯ НЕ ПРОБИТА' }
    else if (ev.type === 'splash') { kind = 'splash'; title = 'ОСКОЛОЧНОЕ ВОЗДЕЙСТВИЕ' }
    else if (ev.critical || ev.ammo || ev.fire) title = 'КРИТИЧЕСКОЕ ПРОБИТИЕ'
    const head = splash ? `${title} · ${u.short}` : `${title} · ${u.short}`
    const lines = []
    if (ev.text) lines.push(ev.text)
    lines.push(`${pr.weapon} · дистанция ${Math.round(battle.playerUnit.pos.distanceTo(u.pos))} м`)
    hud.hitBanner(kind, head, lines.join('\n'), 3200)
    hud.hitMarker(ev.type === 'penetrated' ? 'hit' : 'nopen')
  },
  onCritical() {},
  onPlayerHit(ev, pr) {
    let title = 'ВХОДЯЩЕЕ ПОВРЕЖДЕНИЕ', kind = 'incoming'
    if (ev.type === 'ricochet') { title = 'РИКОШЕТ'; kind = 'incoming ricochet' }
    else if (ev.type === 'nonpen') { title = 'БРОНЯ ВЫДЕРЖАЛА'; kind = 'incoming nonpen' }
    else if (ev.type === 'penetrated') { title = 'ВХОДЯЩЕЕ ПРОБИТИЕ'; kind = 'incoming pen' }
    else if (ev.type === 'splash') { title = 'ОСКОЛОЧНОЕ ПОВРЕЖДЕНИЕ'; kind = 'incoming splash' }
    hud.hitBanner(kind, title, [ev.text || '', pr?.weapon || ''].filter(Boolean).join('\n'), 2900)
  },
  onPlayerDamageMsg(text, type) {
    hud.warning(text, type === 'warn' ? 'warn' : type === 'fire' ? 'warn' : type === 'good' ? 'good' : '', 3200)
  },
  onKill(info) {
    const killer = info.killerName || 'Неизвестно', victim = info.victimName || '—', weapon = info.weapon || '—'
    const cls = info.killerIsPlayer ? 'you' : info.victimIsPlayer ? 'enemy' : info.killerTeam === 'ally' ? 'ally' : 'enemy'
    hud.killfeed(`<b>${killer}</b><em>${weapon}</em>${victim}`, cls)
    if (info.playerKill) {
      hud.killBanner('ЦЕЛЬ УНИЧТОЖЕНА', `${victim} · ${weapon} · +${info.reward} очков`)
      hud.hitMarker('kill')
      setTimeout(() => { if (state.mode === 'battle' && !battle.ended) hud.warning(`${victim} УНИЧТОЖЕН · +${info.reward} ОЧКОВ`, 'good', 2600) }, 350)
    }
  },
  onPlayerDeath(reason, info) {
    state.playerDead = true; state.paused = false
    clearInputs(); releaseLock(); audio.stopEngine()
    hud.warning('МАШИНА УНИЧТОЖЕНА · ' + (reason || 'ПОТЕРЯ ТЕХНИКИ').toUpperCase(), 'warn', 1700)
    clearTimeout(state.respawnTimer)
    state.respawnTimer = setTimeout(() => {
      if (state.mode === 'battle' && !battle.ended && !state.ended) showRespawn(reason, info)
    }, 1500)
  },
  onCapture(cap, team, old, type) {
    if (type === 'captured') {
      const good = team === 'ally'
      hud.warning(`СЕКТОР ${cap.letter} ${cap.short.toUpperCase()} · ${good ? 'ЗАХВАЧЕН СОЮЗНИКАМИ' : 'ЗАХВАЧЕН ПРОТИВНИКОМ'}`, good ? 'good' : 'warn', 3600)
      hud.killfeed(`<b>${good ? 'СОЮЗНИКИ' : 'ПРОТИВНИК'}</b><em>ЗАХВАТ</em>Сектор ${cap.letter} · ${cap.short}`, good ? 'ally' : 'enemy')
    } else if (type === 'neutralized') {
      hud.warning(`СЕКТОР ${cap.letter} ${cap.short.toUpperCase()} · НЕЙТРАЛИЗОВАН`, team === 'ally' ? 'good' : 'warn', 3200)
    }
  },
  onBattleEnd(result, stats) {
    state.ended = true; state.playerDead = true; state.paused = true
    clearTimeout(state.respawnTimer); clearTimeout(state.endTimer)
    $('respawn-modal').classList.add('hidden')
    clearInputs(); releaseLock(); audio.stopEngine()
    const p = state.profile
    p.battles++; p.wins += result === 'victory' ? 1 : 0; p.kills += stats.kills; p.score += Math.round(stats.score); p.best = Math.max(p.best || 0, Math.round(stats.score))
    saveProfile(); updateProfileUI()
    hud.updateTop(battle)
    state.endTimer = setTimeout(() => { if (state.mode === 'battle') showEnd(result, stats) }, 1400)
  },
}

// ============================================================
//  Input — desktop
// ============================================================
function canControl() { return state.mode === 'battle' && !state.paused && !state.playerDead && battle && !battle.ended && !state.ended }
function toggleZoom() {
  if (!battle || !battle.player) return
  if (battle.playerUnit?.kind !== 'tank' && battle.playerUnit?.kind !== 'spaa') return
  battle.input.zoomToggle = !battle.input.zoomToggle
  $('btn-touch-zoom').classList.toggle('active', battle.input.zoomToggle)
}
function setupInput() {
  if (isTouch) document.body.classList.add('touch')
  window.addEventListener('touchstart', () => { if (!document.body.classList.contains('touch')) document.body.classList.add('touch') }, { passive: true, once: true })

  // ---- Keyboard ----
  const blockCodes = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'])
  window.addEventListener('keydown', e => {
    if (e.code === 'Escape') {
      if (!$('help-modal').classList.contains('hidden')) { closeHelp(); e.preventDefault(); return }
      if (state.mode === 'hangar') return
      if (!$('pause-modal').classList.contains('hidden')) { setPaused(false); e.preventDefault(); return }
      if (canControl()) { setPaused(true); e.preventDefault() }
      return
    }
    if (!$('help-modal').classList.contains('hidden')) return
    if (state.mode === 'hangar') {
      const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code)
      if (n >= 0) { audio.ensure(); audio.ui(); selectHangarKind(KINDS[n]) }
      else if (e.code === 'Enter') { audio.ensure(); startBattle(state.selectedKind) }
      return
    }
    if (state.mode !== 'battle') return
    if (e.code === 'KeyP' && !e.repeat && !state.playerDead && !state.ended) { setPaused($('pause-modal').classList.contains('hidden')); e.preventDefault(); return }
    if (!canControl()) return
    if (blockCodes.has(e.code)) e.preventDefault()
    if (e.repeat) return
    if (e.code === 'KeyF') { battle.useFireExtinguisher(); return }
    if (e.code === 'KeyH') { battle.useCrewReplenish(); return }
    if (e.code === 'KeyQ') { toggleZoom(); return }
    battle.input.keys.add(e.code)
  })
  window.addEventListener('keyup', e => { if (battle) battle.input.keys.delete(e.code) })
  window.addEventListener('blur', () => { if (battle) { battle.input.keys.clear(); battle.input.primary = false; battle.input.rmbHeld = false } })

  // ---- Mouse ----
  canvas.addEventListener('contextmenu', e => e.preventDefault())
  canvas.addEventListener('mousedown', e => {
    if (state.mode !== 'battle' || state.playerDead || state.ended) return
    if (e.button === 0) {
      if (!canControl()) return
      audio.ensure()
      battle.input.primary = true; battle.input.firePulse = true
      if (!isTouch && document.pointerLockElement !== canvas) lockPointer()
    } else if (e.button === 2) {
      if (!canControl()) return
      battle.input.rmbHeld = true
      const k = battle.playerUnit?.kind
      if (k === 'spaa' || k === 'heli' || k === 'plane') battle.input.secondaryPressed = true
    }
  })
  window.addEventListener('mouseup', e => {
    if (!battle) return
    if (e.button === 0) { battle.input.primary = false; battle.input.touchFire = false }
    if (e.button === 2) battle.input.rmbHeld = false
  })
  window.addEventListener('mousemove', e => {
    if (!battle || state.mode !== 'battle' || !canControl()) return
    if (document.pointerLockElement === canvas) {
      battle.input.mouseDX += clamp(e.movementX || 0, -240, 240)
      battle.input.mouseDY += clamp(e.movementY || 0, -240, 240)
    }
  })
  window.addEventListener('wheel', e => {
    if (state.mode === 'battle' && canControl()) {
      const k = battle.playerUnit?.kind
      if (k === 'tank' || k === 'spaa') { e.preventDefault(); toggleZoom() }
    } else if (state.mode === 'hangar') {
      e.preventDefault(); state.hangarZoom = clamp(state.hangarZoom + Math.sign(e.deltaY) * 0.06, 0.78, 1.3); state.lastInteract = state.time
    }
  }, { passive: false })

  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) { state.internalUnlock = false; return }
    if (battle) { battle.input.primary = false; battle.input.rmbHeld = false; battle.input.keys.clear() }
    if (state.mode === 'battle' && !state.paused && !state.playerDead && !battle.ended && !state.ended && !state.internalUnlock) {
      setPaused(true)
    }
    state.internalUnlock = false
  })

  // ---- Hangar drag-to-rotate ----
  canvas.addEventListener('pointerdown', e => {
    if (state.mode !== 'hangar') return
    state.dragId = e.pointerId; state.dragX = e.clientX; state.dragY = e.clientY; state.lastInteract = state.time
    try { canvas.setPointerCapture(e.pointerId) } catch { /* ignore */ }
  })
  canvas.addEventListener('pointermove', e => {
    if (state.mode !== 'hangar' || state.dragId !== e.pointerId) return
    const dx = e.clientX - state.dragX, dy = e.clientY - state.dragY
    state.dragX = e.clientX; state.dragY = e.clientY; state.lastInteract = state.time
    state.hangarAngle -= dx * 0.0062
    state.hangarElev = clamp(state.hangarElev + dy * 0.0022, 0.06, 0.42)
  })
  const endDrag = e => { if (state.dragId === e.pointerId) { state.dragId = null; state.lastInteract = state.time } }
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag)

  setupTouch()
}

// ============================================================
//  Input — touch (pointer events, multi-touch capable)
// ============================================================
function setupTouch() {
  const look = $('touch-look'), joy = $('joystick'), knob = $('joy-knob')
  let lookId = null, lookX = 0, lookY = 0, joyId = null
  const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts)

  on(look, 'pointerdown', e => {
    if (!canControl()) return
    lookId = e.pointerId; lookX = e.clientX; lookY = e.clientY
    try { look.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    e.preventDefault()
  })
  on(look, 'pointermove', e => {
    if (lookId !== e.pointerId || !canControl()) return
    const dx = e.clientX - lookX, dy = e.clientY - lookY
    lookX = e.clientX; lookY = e.clientY
    battle.input.touchDX += clamp(dx * 1.35, -120, 120)
    battle.input.touchDY += clamp(dy * 1.35, -120, 120)
    e.preventDefault()
  })
  const endLook = e => { if (lookId === e.pointerId) lookId = null }
  on(look, 'pointerup', endLook); on(look, 'pointercancel', endLook)

  const updateJoy = (e) => {
    const r = joy.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2
    let dx = e.clientX - cx, dy = e.clientY - cy
    const maxR = r.width * 0.34, len = Math.hypot(dx, dy)
    if (len > maxR) { dx *= maxR / len; dy *= maxR / len }
    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`
    if (battle) { battle.input.joyX = clamp(dx / maxR, -1, 1); battle.input.joyY = clamp(-dy / maxR, -1, 1) }
  }
  on(joy, 'pointerdown', e => {
    if (!canControl()) return
    joyId = e.pointerId
    try { joy.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    updateJoy(e); e.preventDefault(); e.stopPropagation()
  })
  on(joy, 'pointermove', e => { if (joyId === e.pointerId && canControl()) { updateJoy(e); e.preventDefault() } })
  const endJoy = e => {
    if (joyId !== e.pointerId) return
    joyId = null
    if (battle) { battle.input.joyX = 0; battle.input.joyY = 0 }
    knob.style.transform = 'translate(0px, 0px)'
  }
  on(joy, 'pointerup', endJoy); on(joy, 'pointercancel', endJoy)

  // Holdable buttons
  const hold = (id, down, up) => {
    const el = $(id); if (!el) return
    on(el, 'pointerdown', e => {
      if (!canControl()) return
      e.preventDefault(); e.stopPropagation()
      audio.ensure()
      try { el.setPointerCapture(e.pointerId) } catch { /* ignore */ }
      el.classList.add('active'); down(e)
    })
    const release = e => { el.classList.remove('active'); if (up) up(e) }
    on(el, 'pointerup', release); on(el, 'pointercancel', release); on(el, 'lostpointercapture', release)
  }
  hold('btn-touch-fire', () => { battle.input.primary = true; battle.input.firePulse = true; battle.input.touchFire = true }, () => { battle.input.primary = false; battle.input.touchFire = false })
  hold('btn-touch-secondary', () => { battle.input.secondaryPressed = true })
  hold('btn-touch-alt-up', () => { battle.input.touchUp = true }, () => { battle.input.touchUp = false })
  hold('btn-touch-alt-down', () => { battle.input.touchDown = true }, () => { battle.input.touchDown = false })
  on($('btn-touch-zoom'), 'pointerdown', e => { if (!canControl()) return; e.preventDefault(); e.stopPropagation(); toggleZoom() })
  on($('btn-touch-fire-ext'), 'pointerdown', e => { if (!canControl()) return; e.preventDefault(); e.stopPropagation(); battle.useFireExtinguisher() })
  on($('btn-touch-crew'), 'pointerdown', e => { if (!canControl()) return; e.preventDefault(); e.stopPropagation(); battle.useCrewReplenish() })
}

// ============================================================
//  DOM bindings
// ============================================================
function bindUI() {
  $('btn-battle').addEventListener('click', () => startBattle(state.selectedKind))
  $('btn-sound').addEventListener('click', () => {
    audio.ensure(); audio.setMuted(!audio.muted)
    try { localStorage.setItem(MUTE_KEY, audio.muted ? '1' : '0') } catch { /* ignore */ }
    updateMuteUI(); if (!audio.muted) audio.ui()
  })
  $('btn-help').addEventListener('click', () => { audio.ensure(); audio.ui(); openHelp() })
  $('btn-hud-help').addEventListener('click', () => { openHelp() })
  $('btn-help-close').addEventListener('click', closeHelp)
  $('help-modal').addEventListener('click', e => { if (e.target === $('help-modal')) closeHelp() })

  $('btn-pause').addEventListener('click', () => { audio.ui(); setPaused(true) })
  $('btn-resume').addEventListener('click', () => { audio.ui(); setPaused(false) })
  $('btn-pause-hangar').addEventListener('click', () => { toHangar() })
  $('pause-modal').addEventListener('click', e => { if (e.target === $('pause-modal')) setPaused(false) })

  $('btn-respawn').addEventListener('click', confirmRespawn)
  $('btn-end-hangar').addEventListener('click', () => toHangar())
  $('btn-end-again').addEventListener('click', () => startBattle(state.selectedKind))
}

// ============================================================
//  Resize + main loop
// ============================================================
function onResize() {
  if (!renderer) return
  const w = window.innerWidth, h = window.innerHeight
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2))
  renderer.setSize(w, h, false)
  camera.aspect = w / h; camera.updateProjectionMatrix()
}

let _last = 0
function loop(now) {
  requestAnimationFrame(loop)
  if (!renderer) return
  const dt = Math.min(0.05, Math.max(0.001, (now - _last) / 1000 || 0.016)); _last = now
  canvas.style.cursor = state.mode === 'hangar' ? (state.dragId !== null ? 'grabbing' : 'grab') : 'none'
  if (state.mode === 'hangar') {
    updateHangar(dt)
  } else if (state.mode === 'battle') {
    if (!state.paused) battle.update(dt)
  }
  renderer.render(scene, camera)
}

boot()

// Expose a tiny debug/automation surface for local verification and screenshots.
window.__ironFront = {
  state, get battle() { return battle }, get world() { return world }, get camera() { return camera }, get scene() { return scene }, get hud() { return hud }, get renderer() { return renderer },
  startBattle, toHangar, selectHangarKind, setPaused, openHelp, closeHelp, showEnd, spawnPlayerNow, toggleZoom,
  renderNow() { if (renderer) renderer.render(scene, camera) },
  step(n = 1, dt = 1 / 60, render = false) { for (let i = 0; i < n; i++) { if (state.mode === 'battle' && !state.paused && battle && !battle.ended) battle.update(dt); else if (state.mode === 'hangar') updateHangar(dt) } if (render) renderer.render(scene, camera) },
}
