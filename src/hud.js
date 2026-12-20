import * as THREE from 'three'
import { MAP, CAP_DEFS } from './config.js'
import { clamp, formatTime } from './utils.js'

const START_TICKETS = 800
const $ = id => document.getElementById(id)
const setText = (el, v) => { if (el && el._t !== v) { el._t = v; el.textContent = v } }
const CIRC = 2 * Math.PI * 31, CAP_CIRC = 2 * Math.PI * 25

export const WEAPON_UI = {
  tank: {
    primary: '125-мм 2А46М · БОПС', secondary: '', secondaryKey: 'ПКМ', touchSecondary: 'ЗУР',
    hints: [['WASD', 'ход / поворот'], ['Мышь', 'башня и орудие'], ['ЛКМ', 'выстрел'], ['ПКМ / Колесо', 'оптика'], ['Shift', 'форсаж двигателя'], ['F', 'огнетушитель'], ['H', 'пополнение экипажа']],
    pause: [['W A S D', 'движение и поворот корпуса'], ['Мышь', 'наведение башни и орудия'], ['ЛКМ', 'выстрел из 125-мм орудия'], ['ПКМ / колесо мыши', 'оптический прицел'], ['Shift', 'ускоренный ход'], ['F', 'потушить пожар (2 заряда)'], ['H', 'пополнить экипаж (1 раз)'], ['Esc', 'пауза']],
  },
  spaa: {
    primary: '2×30-мм 2А38 · ОЧЕРЕДЬ', secondary: 'ЗУР «Стрела»', secondaryKey: 'ПКМ', touchSecondary: 'ЗУР',
    hints: [['WASD', 'ход / поворот'], ['Мышь', 'наведение'], ['ЛКМ', 'огонь 30-мм'], ['ПКМ', 'пуск ЗУР'], ['Колесо', 'оптика'], ['F', 'огнетушитель'], ['H', 'экипаж']],
    pause: [['W A S D', 'движение и поворот корпуса'], ['Мышь', 'наведение установки'], ['ЛКМ', 'стрельба из 30-мм пушек'], ['ПКМ', 'пуск ЗУР по захваченной цели'], ['Колесо мыши', 'оптика'], ['F', 'потушить пожар'], ['H', 'пополнить экипаж'], ['Esc', 'пауза']],
  },
  heli: {
    primary: '30-мм 2А42 · ОЧЕРЕДЬ', secondary: 'НАР С-8 · 20', secondaryKey: 'ПКМ', touchSecondary: 'НАР',
    hints: [['W / S', 'вперёд / назад'], ['A / D', 'смещение вбок'], ['Мышь', 'обзор и прицел'], ['Space / C', 'набор / сброс высоты'], ['Shift', 'форсаж'], ['ЛКМ', 'пушка'], ['ПКМ', 'пуск НАР']],
    pause: [['W / S', 'полёт вперёд / назад'], ['A / D', 'боковое смещение'], ['Мышь', 'поворот и наклон прицела'], ['Space / C', 'набор / сброс высоты'], ['Shift', 'форсированный режим'], ['ЛКМ', 'стрельба из 30-мм пушки'], ['ПКМ', 'залп НАР (2 ракеты)'], ['F / H', 'пожар / пополнение экипажа'], ['Esc', 'пауза']],
  },
  plane: {
    primary: '30-мм ГШ-30-2 · ОЧЕРЕДЬ', secondary: 'РС-25 · 16', secondaryKey: 'ПКМ', touchSecondary: 'РС',
    hints: [['W / S', 'тяга двигателя'], ['A / D / Мышь', 'крен и тангаж'], ['Shift', 'форсаж'], ['ЛКМ', 'пушка'], ['ПКМ', 'пуск РС'], ['Esc', 'пауза']],
    pause: [['W / S', 'увеличить / уменьшить тягу'], ['A / D или Мышь', 'маневр по курсу и тангажу'], ['Shift', 'форсаж (при тяге > 55%)'], ['ЛКМ', 'стрельба из 30-мм пушки'], ['ПКМ', 'залп ракет РС-25'], ['F / H', 'пожар / пополнение экипажа'], ['Esc', 'пауза']],
  },
}

export class HUD {
  constructor(battle, terrain) {
    this.b = battle; this.terrain = terrain
    this.root = $('hud'); this.markersWrap = $('markers')
    this.markerEls = new Map(); this._v = new THREE.Vector3(); this._dir = new THREE.Vector3()
    this.timers = {}; this.lockT = 0; this.unit = null
    this.crewEls = []; this.modEls = []
    this._banner = { hit: null, warn: null, kill: null, hitmarker: null }
    this._last = { tickets: {}, kills: -1, score: -1, kind: null, capKey: '' }
    this.buildStatic()
  }

  buildStatic() {
    // Capture-point pills
    $('cap-strip').innerHTML = CAP_DEFS.map(c => `<div class="cap-pill" data-cap="${c.id}"><span class="cap-badge"><b>${c.letter}</b></span><span class="cap-name">${c.short}</span></div>`).join('')
    this.capPills = CAP_DEFS.map(c => document.querySelector(`.cap-pill[data-cap="${c.id}"]`))

    // Compass ticks every 15 degrees
    const names = { 0: 'С', 45: 'СВ', 90: 'В', 135: 'ЮВ', 180: 'Ю', 225: 'ЮЗ', 270: 'З', 315: 'СЗ' }
    const strip = $('compass-strip'); strip.innerHTML = ''
    this.ticks = []
    for (let deg = 0; deg < 360; deg += 15) {
      const el = document.createElement('span')
      const cardinal = deg % 90 === 0, major = deg % 45 === 0
      el.className = 'ctick' + (cardinal ? ' cardinal' : major ? ' major' : '')
      el.innerHTML = `<span>${names[deg] ?? deg}</span><i></i>`
      strip.appendChild(el); this.ticks.push({ el, deg })
    }

    // Legend / labels
    $('reticle-mode').textContent = 'БОПС'
    this.mini = $('minimap'); this.mctx = this.mini.getContext('2d')
    this.buildMiniBase()
  }

  buildMiniBase() {
    const S = 440, cells = 220, half = MAP.half
    const small = document.createElement('canvas'); small.width = cells; small.height = cells
    const c = small.getContext('2d'), img = c.createImageData(cells, cells), t = this.terrain
    const water = MAP.waterY
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
      const x = (i + 0.5) / cells * 2 * half - half, z = (j + 0.5) / cells * 2 * half - half
      const h = t.heightAt(x, z)
      const dx = t.heightAt(x + 22, z) - t.heightAt(x - 22, z), dz = t.heightAt(x, z + 22) - t.heightAt(x, z - 22)
      const shade = clamp(1 - (dx + dz) * 0.028, 0.55, 1.45)
      let r, g, b
      if (h < water) { const d = clamp((water - h) / 22, 0, 1); r = 34 + d * 8; g = 68 - d * 12; b = 84 + d * 14 }
      else {
        const k = clamp((h - 4) / 150, 0, 1)
        r = 73 + k * 33; g = 89 + k * 23; b = 61 + k * 22
        r = r * shade; g = g * shade; b = b * shade
      }
      const o = (j * cells + i) * 4
      img.data[o] = r; img.data[o + 1] = g; img.data[o + 2] = b; img.data[o + 3] = 255
    }
    c.putImageData(img, 0, 0)
    const base = document.createElement('canvas'); base.width = S; base.height = S
    const bc = base.getContext('2d'); bc.imageSmoothingEnabled = true; bc.drawImage(small, 0, 0, S, S)
    const toPx = (x, z) => [(x / half + 1) * 0.5 * S, (z / half + 1) * 0.5 * S]
    // roads
    bc.lineCap = 'round'; bc.lineJoin = 'round'
    for (const road of this.b.world.roads) {
      if (!road.pts.length) continue
      bc.beginPath(); road.pts.forEach((p, idx) => { const [x, y] = toPx(p.x, p.z); idx ? bc.lineTo(x, y) : bc.moveTo(x, y) })
      bc.strokeStyle = 'rgba(190,174,140,.34)'; bc.lineWidth = clamp(road.w * 0.12, 1.2, 3.4); bc.stroke()
    }
    // grid 500 m
    bc.strokeStyle = 'rgba(255,255,255,.055)'; bc.lineWidth = 1
    for (let g = 0; g <= 4; g++) { const p = g / 4 * S; bc.beginPath(); bc.moveTo(p, 0); bc.lineTo(p, S); bc.stroke(); bc.beginPath(); bc.moveTo(0, p); bc.lineTo(S, p); bc.stroke() }
    this.miniBase = base; this.miniS = S
  }

  reset() {
    this.resetBanners()
    for (const el of this.markerEls.values()) el.remove()
    this.markerEls.clear()
    $('killfeed').innerHTML = ''
    this._last = { tickets: {}, kills: -1, score: -1, kind: null, capKey: '' }
    this._lastReload = 0; this._reloadMax = 0; this.unit = null; this.crewEls = []; this.modEls = []
    $('capture-ring').classList.remove('show')
    $('reticle-status').textContent = ''
  }

  setPlayer(u) {
    this.unit = u; this.lockT = 0; this._last.kind = u.kind
    this.root.dataset.kind = u.kind
    const ui = WEAPON_UI[u.kind]
    $('vp-name').textContent = u.cfg.name; $('vp-sub').textContent = u.cfg.role
    $('wpn-primary').textContent = ui.primary
    $('wpn-secondary').textContent = ui.secondary || '—'
    document.querySelector('.weapon.secondary').classList.toggle('tank-no-secondary', !ui.secondary)
    document.querySelector('.weapon.secondary .w-key').textContent = ui.secondaryKey
    $('ammo-secondary-max').textContent = ui.secondary ? ' / ' + (this.b.player?.secondaryMax ?? 0) : ''
    $('ammo-secondary').textContent = ui.secondary ? String(this.b.player?.secondaryMax ?? 0) : '—'
    $('key-hints').innerHTML = ui.hints.map(([k, v]) => `<span><kbd>${k}</kbd>${v}</span>`).join('')
    $('joy-label').textContent = u.kind === 'tank' || u.kind === 'spaa' ? 'ХОД / ПОВОРОТ' : u.kind === 'heli' ? 'ПОЛЁТ / СБОК' : 'ТЯГА / КРЕН'
    const secB = document.querySelector('#btn-touch-secondary b'); if (secB) secB.textContent = ui.touchSecondary
    document.querySelector('.touch-right').classList.toggle('no-alt', u.kind === 'tank' || u.kind === 'spaa')

    // Crew chips
    $('vp-crew').innerHTML = u.crew.map((c, i) => `<div class="crew-chip" data-crew="${i}"><i></i><span>${c.role}</span></div>`).join('')
    this.crewEls = [...document.querySelectorAll('#vp-crew .crew-chip')]
    // Module bars
    const ids = Object.keys(u.modules)
    $('vp-modules').innerHTML = ids.map(id => {
      const m = u.modules[id]
      return `<div class="mod-item" data-mod="${id}"><div class="mod-top"><span class="mod-name">${m.short || m.label}</span><span class="mod-val"></span></div><div class="mod-bar"><i></i></div></div>`
    }).join('')
    this.modEls = ids.map(id => {
      const el = document.querySelector(`.mod-item[data-mod="${id}"]`)
      return { id, el, bar: el.querySelector('.mod-bar i'), val: el.querySelector('.mod-val') }
    })
    $('vp-status').className = 'vp-status'
    this.resetBanners()
  }

  resetBanners() {
    for (const k of ['hit', 'warn', 'kill']) { clearTimeout(this._banner[k]); this._banner[k] = null }
    $('hit-banner').className = 'hit-banner'
    $('warning-banner').className = 'warning-banner'
    $('kill-banner').className = 'kill-banner'
    $('hitmarker').className = ''
    $('lock-marker').classList.add('hidden')
    $('lead-marker').classList.add('hidden')
  }

  // ---------------- transient messages ----------------
  hitBanner(kind, title, lines, dur = 3200) {
    const el = $('hit-banner')
    el.className = `hit-banner show ${kind}`
    el.querySelector('.hb-title').textContent = title
    el.querySelector('.hb-lines').textContent = lines || ''
    clearTimeout(this._banner.hit)
    this._banner.hit = setTimeout(() => { el.classList.remove('show') }, dur)
  }
  warning(text, type = 'warn', dur = 2800) {
    const el = $('warning-banner')
    el.textContent = text
    el.className = `warning-banner show ${type === 'warn' ? 'warn' : type === 'good' ? 'good' : ''}`
    clearTimeout(this._banner.warn)
    this._banner.warn = setTimeout(() => el.classList.remove('show'), dur)
  }
  killBanner(title, sub = '', dur = 3000) {
    const el = $('kill-banner')
    el.querySelector('b').textContent = title; el.querySelector('span').textContent = sub
    el.classList.add('show'); clearTimeout(this._banner.kill)
    this._banner.kill = setTimeout(() => el.classList.remove('show'), dur)
  }
  hitMarker(kind = 'hit') {
    const el = $('hitmarker')
    el.className = ''
    void el.offsetWidth
    el.className = 'show' + (kind === 'kill' ? ' kill' : kind === 'nopen' ? ' nopen' : '')
  }
  killfeed(html, cls = '') {
    const feed = $('killfeed'), row = document.createElement('div')
    row.className = 'kf-row ' + cls; row.innerHTML = html
    feed.prepend(row)
    while (feed.children.length > 5) feed.lastElementChild.remove()
    setTimeout(() => { row.classList.add('fade'); setTimeout(() => row.remove(), 750) }, 7000)
  }

  // ---------------- per-frame ----------------
  frame() {
    const b = this.b, u = b.playerUnit, p = b.player
    if (!u || !p) return
    this.updateTop(b)
    this.updateCompass()
    this.updateMarkers(b, u, p)
    this.drawMinimap(b, u, p)
    this.updateVehicle(b, u, p)
    this.updateWeapons(b, u, p)
    this.updateReticle(b, u, p)
    $('damage-vignette').style.opacity = (p.hitFlash > 0 ? clamp(p.hitFlash, 0, 1) * 0.92 : 0).toFixed(2)
    $('fire-vignette').classList.toggle('on', u.fire > 0)
  }

  updateTop(b) {
    const ta = Math.ceil(b.tickets.ally), te = Math.ceil(b.tickets.enemy)
    if (this._last.tickets.ally !== ta) { this._last.tickets.ally = ta; $('tickets-ally').textContent = ta; $('bar-ally').style.width = clamp(ta / START_TICKETS * 100, 0, 100) + '%' }
    if (this._last.tickets.enemy !== te) { this._last.tickets.enemy = te; $('tickets-enemy').textContent = te; $('bar-enemy').style.width = clamp(te / START_TICKETS * 100, 0, 100) + '%' }
    setText($('battle-timer'), formatTime(b.time))
    const score = Math.round(b.stats.score), kills = b.stats.kills
    if (score !== this._last.score) { this._last.score = score; $('hud-score').textContent = score }
    if (kills !== this._last.kills) { this._last.kills = kills; $('hud-kills').textContent = `${kills} УНИЧТ.` }
    for (let i = 0; i < b.caps.length; i++) {
      const cap = b.caps[i], el = this.capPills[i]
      el.className = `cap-pill ${cap.owner ? 'owner-' + cap.owner : ''} ${cap.contested ? 'contested' : ''}`
      el.style.setProperty('--p', cap.contested ? 0.5 : clamp(cap.progress, 0, 1).toFixed(2))
    }
  }

  updateCompass() {
    const cam = this.b.camera
    cam.getWorldDirection(this._dir)
    const deg = (Math.atan2(this._dir.x, -this._dir.z) * 180 / Math.PI + 360) % 360
    const win = document.querySelector('.compass-window'), w = win.clientWidth || 340, ppd = w / 112
    for (const t of this.ticks) {
      let d = ((t.deg - deg + 540) % 360) - 180
      if (Math.abs(d) > 57) { if (t.el.style.display !== 'none') t.el.style.display = 'none'; continue }
      if (t.el.style.display === 'none') t.el.style.display = ''
      t.el.style.left = (w / 2 + d * ppd).toFixed(1) + 'px'
      t.el.style.opacity = (1 - clamp((Math.abs(d) - 40) / 18, 0, 1) * 0.7).toFixed(2)
    }
    setText($('compass-deg'), String(Math.round(deg) % 360).padStart(3, '0') + '°')
  }

  project(v, cam) {
    this._v.copy(v).project(cam)
    return { on: this._v.z > -1 && this._v.z < 1 && Math.abs(this._v.x) < 1.1 && Math.abs(this._v.y) < 1.1, x: (this._v.x * 0.5 + 0.5) * this.markersWrap.clientWidth, y: (-this._v.y * 0.5 + 0.5) * this.markersWrap.clientHeight }
  }

  markerEl(key) {
    let el = this.markerEls.get(key)
    if (!el) {
      el = document.createElement('div'); el.className = 'world-marker'
      el.innerHTML = '<div class="wm-badge"></div><div class="wm-tgt"></div><div class="wm-cap"></div><div class="wm-dist"></div>'
      this.markersWrap.appendChild(el); this.markerEls.set(key, el)
    }
    return el
  }

  updateMarkers(b, u, p) {
    const cam = b.camera, w = this.markersWrap.clientWidth, h = this.markersWrap.clientHeight
    if (!u.alive || p.dead) { for (const el of this.markerEls.values()) el.style.display = 'none'; return }
    const alive = new Set(), playerAir = u.kind === 'plane' || u.kind === 'heli'
    const pv = this._v.set(u.pos.x, u.pos.y + (playerAir ? 2 : 3), u.pos.z)
    for (const o of b.units) {
      if (!o.alive || o.isPlayer) continue
      const dx = o.pos.x - u.pos.x, dy = o.pos.y - u.pos.y, dz = o.pos.z - u.pos.z
      const dist = Math.hypot(dx, dy, dz)
      const isAir = o.kind === 'plane' || o.kind === 'heli'
      const maxD = o.team === u.team ? (isAir ? 1700 : 1300) : (playerAir ? (isAir ? 1700 : 1100) : (isAir ? 1100 : 880))
      const key = 'u' + o.id; alive.add(key)
      const el = this.markerEl(key)
      if (dist > maxD) { el.style.display = 'none'; continue }
      const pr = this.project(pv.set(o.pos.x, o.pos.y + o.hitCenter + (isAir ? 2.4 : 2.6), o.pos.z), cam)
      if (!pr.on) { el.style.display = 'none'; continue }
      el.style.display = ''
      const enemy = o.team !== u.team
      el.className = 'world-marker ' + (enemy ? 'enemy wm-enemy' : 'ally') + (enemy && isAir ? ' air' : '') + (p.lockTarget === o ? ' lock wm-lock' : '')
      const badge = el.querySelector('.wm-badge'), tgtEl = el.querySelector('.wm-tgt')
      const txt = isAir ? '✈' : '▲'
      if (badge._t !== txt) { badge._t = txt; badge.textContent = txt }
      badge.style.display = enemy ? 'none' : ''
      tgtEl.style.display = enemy ? '' : 'none'
      const distEl = el.querySelector('.wm-dist')
      distEl.textContent = enemy ? `${Math.round(dist)} м · ${o.short}` : `${Math.round(dist)} м`
      distEl.className = 'wm-dist'
      el.style.left = pr.x.toFixed(0) + 'px'; el.style.top = pr.y.toFixed(0) + 'px'
    }
    // capture markers
    for (let i = 0; i < b.caps.length; i++) {
      const cap = b.caps[i], key = 'c' + i; alive.add(key)
      const el = this.markerEl(key), gy = b.world.heightAt(cap.x, cap.z)
      const pr = this.project(pv.set(cap.x, gy + 17, cap.z), cam)
      const dist = Math.hypot(cap.x - u.pos.x, cap.z - u.pos.z)
      if (!pr.on || dist > 2300) { el.style.display = 'none'; continue }
      el.style.display = ''
      el.className = 'world-marker cap ' + (cap.owner || 'neutral') + (cap.contested ? ' contested' : '')
      const badge = el.querySelector('.wm-badge'); if (badge._t !== cap.letter) { badge._t = cap.letter; badge.textContent = cap.letter }
      badge.style.display = ''; el.querySelector('.wm-tgt').style.display = 'none'
      el.querySelector('.wm-dist').textContent = dist > 950 ? (dist / 1000).toFixed(1) + ' км' : Math.round(dist) + ' м'
      el.querySelector('.wm-dist').className = 'wm-dist'
      el.style.left = pr.x.toFixed(0) + 'px'; el.style.top = pr.y.toFixed(0) + 'px'
    }
    for (const [key, el] of this.markerEls) if (!alive.has(key) && el.style.display !== 'none') el.style.display = 'none'
  }

  drawMinimap(b, u, p) {
    const ctx = this.mctx, S = this.miniS, half = MAP.half
    const toPx = (x, z) => [(x / half + 1) * 0.5 * S, (z / half + 1) * 0.5 * S]
    ctx.clearRect(0, 0, S, S)
    ctx.drawImage(this.miniBase, 0, 0)
    // shaded player view cone
    if (u.alive && !p.dead) {
      const [px, py] = toPx(u.pos.x, u.pos.z)
      const yaw = u.kind === 'plane' ? u.yaw + p.aimYawOff : (u.kind === 'heli' || u.kind === 'tank' || u.kind === 'spaa') ? p.aimYaw : u.yaw
      const a = Math.atan2(-Math.cos(yaw), -Math.sin(yaw))
      const len = u.kind === 'plane' ? 110 : 150
      const g = ctx.createRadialGradient(px, py, 6, px, py, len)
      g.addColorStop(0, 'rgba(255,170,70,.34)'); g.addColorStop(1, 'rgba(255,150,50,0)')
      ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, len, a - 0.42, a + 0.42); ctx.closePath(); ctx.fillStyle = g; ctx.fill()
    }
    // capture zones
    for (const cap of b.caps) {
      const [x, y] = toPx(cap.x, cap.z), r = cap.r / (half * 2) * S
      const col = cap.owner === 'ally' ? '#4aa3ff' : cap.owner === 'enemy' ? '#ff5038' : '#d8d5cc'
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = cap.owner === 'ally' ? 'rgba(74,163,255,.16)' : cap.owner === 'enemy' ? 'rgba(255,80,56,.16)' : 'rgba(220,215,200,.08)'; ctx.fill()
      ctx.lineWidth = cap.contested ? 4 : 2.5; ctx.strokeStyle = cap.contested ? '#ffb03a' : col; ctx.stroke()
      ctx.font = '600 23px Oswald, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillText(cap.letter, x + 1.5, y + 2)
      ctx.fillStyle = col; ctx.fillText(cap.letter, x, y)
    }
    // units
    for (const o of b.units) {
      if (!o.alive) continue
      const [x, y] = toPx(o.pos.x, o.pos.z)
      const isAir = o.kind === 'plane' || o.kind === 'heli'
      const col = o.isPlayer ? '#ffb03a' : o.team === 'ally' ? '#5cb2ff' : '#ff5a42'
      if (o.isPlayer) continue
      ctx.beginPath()
      if (isAir) {
        ctx.moveTo(x, y - 7); ctx.lineTo(x + 6, y + 5); ctx.lineTo(x - 6, y + 5); ctx.closePath()
      } else ctx.arc(x, y, o.kind === 'spaa' ? 4.2 : 5.2, 0, Math.PI * 2)
      ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(5,8,11,.85)'; ctx.stroke()
      if (o.kind === 'spaa') { ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2); ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.65; ctx.stroke(); ctx.globalAlpha = 1 }
    }
    // player arrow
    if (u.alive && !p.dead) {
      const [x, y] = toPx(u.pos.x, u.pos.z)
      const yaw = u.kind === 'plane' ? u.yaw + p.aimYawOff : (u.kind === 'heli' ? p.aimYaw : (u.kind === 'tank' || u.kind === 'spaa') ? p.aimYaw : u.yaw)
      const a = Math.atan2(-Math.cos(yaw), -Math.sin(yaw))
      ctx.save(); ctx.translate(x, y); ctx.rotate(a)
      ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-9, -8); ctx.lineTo(-4, 0); ctx.lineTo(-9, 8); ctx.closePath()
      ctx.fillStyle = '#ffb43e'; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = '#1a0e02'; ctx.stroke()
      ctx.restore()
    }
    // frame
    ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, S - 2, S - 2)
    setText($('mini-coords'), `X ${String(Math.round(u.pos.x)).padStart(4, ' ')} · Z ${String(Math.round(u.pos.z)).padStart(4, ' ')}`)
  }

  updateVehicle(b, u, p) {
    const sp = Math.round(Math.abs(u.speed) * 3.6)
    setText($('vp-speed'), String(sp))
    for (let i = 0; i < this.crewEls.length; i++) {
      const el = this.crewEls[i], alive = !!u.crew[i]?.alive
      if (el._a !== alive) { el._a = alive; el.classList.toggle('dead', !alive) }
      const label = u.crew[i]?.role || ''; const span = el.lastElementChild
      setText(span, alive ? label : label + ' ✝')
    }
    let repairing = null
    for (const m of this.modEls) {
      const mod = u.modules[m.id]; if (!mod) continue
      const cond = clamp(mod.cond, 0, 100), dead = mod.dead || cond <= 0
      let cls = 'mod-item'
      if (dead) cls += ' dead'; else if (cond < 45) cls += ' warn'
      if (cond < 100 && mod.repairTimer <= 0 && !(dead && !mod.repairable)) cls += ' repairing'
      if (m.el._c !== cls) { m.el._c = cls; m.el.className = cls }
      m.bar.style.width = cond.toFixed(0) + '%'
      const val = dead ? (mod.repairable ? 'РЕМ' : 'ОТКЛ') : Math.round(cond) + '%'
      setText(m.val, val)
      if (cond < 100 && mod.repairable && !repairing) repairing = u.modules[m.id]
    }
    const st = $('vp-status'), txt = $('vp-repair'); let cls = 'vp-status show', line = ''
    if (u.doomed) { line = '⚠ ' + (u.doomed.reason || 'КРИТИЧЕСКОЕ ПОВРЕЖДЕНИЕ'); cls += ' fire' }
    else if (u.fire > 0) { line = `🔥 ПОЖАР ${Math.ceil(u.fire)} с · F — ОГНЕТУШИТЕЛЬ (${u.fireCharges})`; cls += ' fire' }
    else if (u.crewReplenishTimer > 0) line = `ПОПОЛНЕНИЕ ЭКИПАЖА · ${Math.ceil(u.crewReplenishTimer)} с`
    else if (repairing) line = `РЕМОНТ: ${repairing.label.toUpperCase()} · ${Math.ceil(repairing.cond)}%`
    else { cls = 'vp-status' }
    if (st._c !== cls) { st._c = cls; st.className = cls }
    setText(txt, line)
    const utilF = $('util-fire'), utilC = $('util-crew')
    if (utilF) setText(utilF, String(u.fireCharges ?? 0))
    if (utilC) setText(utilC, String(Math.max(0, 1 - (u.crewReplenishUsed || 0))))
    const ts = document.querySelector('#btn-touch-secondary span'); if (ts) setText(ts, String(p.secondaryAmmo ?? 0))
  }

  updateWeapons(b, u, p) {
    setText($('ammo-primary'), String(p.ammo))
    const pa = $('ammo-primary'); pa.classList.toggle('low', p.ammo <= p.ammoMax * 0.2)
    if (WEAPON_UI[u.kind].secondary) {
      setText($('ammo-secondary'), String(p.secondaryAmmo))
      $('ammo-secondary').classList.toggle('low', p.secondaryAmmo <= Math.max(1, p.secondaryMax * 0.2))
    }
  }

  updateReticle(b, u, p) {
    const aim = b.aim
    setText($('reticle-dist'), aim ? `${Math.round(aim.dist)} М` : '— М')
    let mode = 'БОПС'
    if (u.kind === 'tank') mode = p.zoomed ? 'ОПТИКА ×2.8 · БОПС' : 'БОПС'
    else if (u.kind === 'spaa') mode = p.zoomed ? 'ОПТИКА ×2.4 · 30-ММ' : '30-ММ · РЛС'
    else if (u.kind === 'heli') mode = p.accelerating ? 'ФОРСАЖ · 30-ММ' : '30-ММ · НАР'
    else if (u.kind === 'plane') mode = p.accelerating ? 'ФОРСАЖ · 30-ММ' : '30-ММ · РС'
    setText($('reticle-mode'), mode)
    const ring = $('reload-ring')
    if (p.reload > 0.001) {
      if (p.reload > this._lastReload) this._reloadMax = p.reload
      this._lastReload = p.reload
      ring.style.opacity = '1'
      ring.style.strokeDashoffset = (CIRC * clamp(p.reload / Math.max(0.12, this._reloadMax || p.reload), 0, 1)).toFixed(1)
    } else { ring.style.opacity = '0'; this._lastReload = 0 }
    let st = ''
    if (u.alive && !p.dead) {
      if (u.kind === 'tank' || u.kind === 'spaa') {
        if (!u.modOk('gun') || !u.modOk('breech')) st = 'ОРУДИЕ ПОВРЕЖДЕНО'
        else if (!p.align) st = 'СВЕДЕНИЕ БАШНИ'
        else if (p.reload > 0.01) st = `ПЕРЕЗАРЯДКА ${p.reload.toFixed(1)} С`
        else if (u.kind === 'spaa') st = p.lockTarget ? `ЦЕЛЬ: ${p.lockTarget.short.toUpperCase()}` : 'РЛС: ПОИСК ЦЕЛИ'
      } else {
        const alt = Math.max(0, Math.round(u.pos.y - b.world.heightAt(u.pos.x, u.pos.z)))
        st = `ВЫСОТА ${alt} М · ${Math.round(u.speed * 3.6)} КМ/Ч` + (u.kind === 'plane' ? ` · ТЯГА ${Math.round(p.throttle * 100)}%` : '')
      }
    }
    setText($('reticle-status'), st)

    // SPAA lock marker
    const lm = $('lock-marker'), tgt = p.lockTarget
    if (u.kind === 'spaa' && tgt && tgt.alive && u.alive && !p.dead) {
      const pr = this.project(this._v.set(tgt.pos.x, tgt.pos.y + tgt.hitCenter, tgt.pos.z), b.camera)
      if (pr.on) {
        lm.classList.remove('hidden'); lm.style.left = pr.x.toFixed(0) + 'px'; lm.style.top = pr.y.toFixed(0) + 'px'
        const locked = p.lockT > 0.65
        lm.classList.toggle('locked', locked)
        const d = Math.hypot(tgt.pos.x - u.pos.x, tgt.pos.y - u.pos.y, tgt.pos.z - u.pos.z)
        lm.querySelector('span').textContent = `${locked ? 'ЗАХВАТ' : 'СОПРОВОЖДЕНИЕ'} · ${tgt.short} · ${Math.round(d)} М`
      } else lm.classList.add('hidden')
    } else lm.classList.add('hidden')

    // Capture progress ring
    const cr = $('capture-ring'); let near = null
    if (u.alive && !p.dead && (u.kind === 'tank' || u.kind === 'spaa')) {
      for (const cap of b.caps) if (Math.hypot(u.pos.x - cap.x, u.pos.z - cap.z) <= cap.r) { near = cap; break }
    }
    if (near) {
      cr.classList.add('show'); setText($('capture-letter'), near.letter)
      $('capture-fg').style.strokeDashoffset = (CAP_CIRC * (1 - clamp(near.progress, 0, 1))).toFixed(1)
      let txt = 'ЗАХВАТ'
      if (near.contested) txt = 'СПОРНЫЙ СЕКТОР'
      else if (near.owner === u.team) txt = 'СЕКТОР ПОД КОНТРОЛЕМ'
      else if (near.owner) txt = 'ПОДАВЛЕНИЕ ПРОТИВНИКА'
      setText($('capture-text'), txt + ` · ${near.short.toUpperCase()}`)
    } else cr.classList.remove('show')
  }
}
