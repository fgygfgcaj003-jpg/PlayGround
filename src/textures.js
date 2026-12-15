import * as THREE from 'three'

const cache = new Map()

export function rng(seed = 1) {
  let a = seed >>> 0
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  return c
}

function finish(canvas, { srgb = true, repeat = null, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = aniso
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(repeat[0], repeat[1])
  }
  t.needsUpdate = true
  return t
}

function cached(key, fn) {
  if (!cache.has(key)) cache.set(key, fn())
  return cache.get(key)
}

export function grassTexture() {
  return cached('grass', () => {
    const W = 256, c = makeCanvas(W, W), x = c.getContext('2d'), r = rng(11)
    const g = x.createLinearGradient(0, 0, W, W)
    g.addColorStop(0, '#7eaa57'); g.addColorStop(0.5, '#76a250'); g.addColorStop(1, '#6d994b')
    x.fillStyle = g; x.fillRect(0, 0, W, W)
    for (let i = 0; i < 48; i++) {
      x.fillStyle = `rgba(${r() > 0.5 ? '160,190,100' : '70,110,55'},${0.05 + r() * 0.07})`
      x.beginPath(); x.ellipse(r() * W, r() * W, 15 + r() * 32, 10 + r() * 24, r() * 3, 0, 7); x.fill()
    }
    for (let i = 0; i < 850; i++) {
      const px = r() * W, py = r() * W
      x.strokeStyle = `rgba(${40 + r() * 60},${90 + r() * 55},${35 + r() * 40},${0.25 + r() * 0.3})`
      x.lineWidth = 1
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 4, py - 2 - r() * 4); x.stroke()
    }
    // subtle cell border so the grid is readable on the grass
    x.strokeStyle = 'rgba(38,72,36,0.20)'; x.lineWidth = 3; x.strokeRect(0, 0, W, W)
    x.strokeStyle = 'rgba(230,244,205,0.10)'; x.lineWidth = 1; x.strokeRect(3, 3, W - 6, W - 6)
    const t = finish(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    return t
  })
}

export function outerGrassTexture() {
  return cached('outerGrass', () => {
    const W = 256, c = makeCanvas(W, W), x = c.getContext('2d'), r = rng(7)
    x.fillStyle = '#5e8a4a'; x.fillRect(0, 0, W, W)
    for (let i = 0; i < 40; i++) {
      x.fillStyle = `rgba(${r() > 0.5 ? '120,155,85' : '55,90,50'},0.14)`
      x.beginPath(); x.ellipse(r() * W, r() * W, 15 + r() * 40, 10 + r() * 30, r() * 3, 0, 7); x.fill()
    }
    const t = finish(c, { repeat: [36, 36] })
    return t
  })
}

export function asphaltTexture() {
  return cached('asphalt', () => {
    const W = 256, c = makeCanvas(W, W), x = c.getContext('2d'), r = rng(21)
    x.fillStyle = '#3c4148'; x.fillRect(0, 0, W, W)
    for (let i = 0; i < 22; i++) {
      x.fillStyle = `rgba(${r() > 0.5 ? '120,128,136' : '25,28,34'},${0.04 + r() * 0.05})`
      x.beginPath(); x.ellipse(r() * W, r() * W, 20 + r() * 50, 10 + r() * 25, r() * 3, 0, 7); x.fill()
    }
    for (let i = 0; i < 1700; i++) {
      const v = 45 + Math.floor(r() * 55)
      x.fillStyle = `rgba(${v},${v + 3},${v + 8},${0.25 + r() * 0.35})`
      x.fillRect(r() * W, r() * W, 1 + r(), 1 + r())
    }
    x.strokeStyle = 'rgba(20,22,26,0.35)'; x.lineWidth = 2; x.strokeRect(1, 1, W - 2, W - 2)
    return finish(c)
  })
}

export function concreteTexture() {
  return cached('concrete', () => {
    const W = 128, c = makeCanvas(W, W), x = c.getContext('2d'), r = rng(4)
    x.fillStyle = '#b7b9b8'; x.fillRect(0, 0, W, W)
    for (let i = 0; i < 500; i++) {
      const v = 150 + Math.floor(r() * 50)
      x.fillStyle = `rgba(${v},${v},${v - 2},${0.15 + r() * 0.25})`
      x.fillRect(r() * W, r() * W, 1.5, 1.5)
    }
    x.strokeStyle = 'rgba(80,84,86,0.35)'; x.lineWidth = 1.5; x.strokeRect(0, 0, W, W)
    return finish(c)
  })
}

export function shingleTexture(hex = '#9c4a32') {
  return cached('shingle' + hex, () => {
    const W = 128, H = 128, c = makeCanvas(W, H), x = c.getContext('2d'), r = rng(33)
    x.fillStyle = hex; x.fillRect(0, 0, W, H)
    const rows = 8, cols = 8, rh = H / rows, cw = W / cols
    for (let j = 0; j < rows; j++) {
      for (let i = -1; i < cols; i++) {
        const ox = (j % 2) * cw * 0.5
        x.fillStyle = `rgba(${r() > 0.5 ? '255,230,200' : '20,10,5'},${0.04 + r() * 0.12})`
        x.fillRect(i * cw + ox, j * rh, cw - 1.2, rh - 1)
        x.strokeStyle = 'rgba(20,10,5,0.35)'; x.lineWidth = 1
        x.strokeRect(i * cw + ox, j * rh, cw, rh)
      }
      x.fillStyle = 'rgba(15,8,4,0.25)'; x.fillRect(0, j * rh, W, 1.5)
    }
    const t = finish(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    return t
  })
}

export function roofMembraneTexture() {
  return cached('membrane', () => {
    const W = 128, c = makeCanvas(W, W), x = c.getContext('2d'), r = rng(9)
    x.fillStyle = '#8b9297'; x.fillRect(0, 0, W, W)
    for (let i = 0; i < 300; i++) {
      const v = 110 + Math.floor(r() * 55)
      x.fillStyle = `rgba(${v},${v + 3},${v + 5},0.2)`; x.fillRect(r() * W, r() * W, 2 + r() * 5, 1 + r() * 2)
    }
    x.strokeStyle = 'rgba(55,60,65,0.3)'; x.lineWidth = 2
    for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(W, i * 32); x.stroke() }
    return finish(c)
  })
}

function drawWindow(x, px, py, w, h, {
  frame = '#f1ede3', glassTop = '#93bfdc', glassBottom = '#355875', lit = false,
  curtain = null, mullions = true, sill = '#d8d4ca', arch = false, r = Math.random,
  frameW = 4,
} = {}) {
  // outer frame
  x.fillStyle = frame
  if (arch) {
    x.beginPath(); x.moveTo(px - frameW, py + h + frameW); x.lineTo(px - frameW, py + w * 0.5)
    x.arc(px + w / 2, py + w * 0.5, w / 2 + frameW, Math.PI, 0); x.lineTo(px + w + frameW, py + h + frameW); x.closePath(); x.fill()
  } else x.fillRect(px - frameW, py - frameW, w + frameW * 2, h + frameW * 2)
  // glass
  const g = x.createLinearGradient(px, py, px + w * 0.5, py + h)
  if (lit) { g.addColorStop(0, '#ffe6a6'); g.addColorStop(1, '#e2a34a') }
  else { g.addColorStop(0, glassTop); g.addColorStop(0.55, '#5f8cac'); g.addColorStop(1, glassBottom) }
  x.fillStyle = g
  if (arch) {
    x.beginPath(); x.moveTo(px, py + h); x.lineTo(px, py + w * 0.5)
    x.arc(px + w / 2, py + w * 0.5, w / 2, Math.PI, 0); x.lineTo(px + w, py + h); x.closePath(); x.fill()
  } else x.fillRect(px, py, w, h)
  // sky reflection
  if (!lit) {
    x.save(); x.beginPath(); x.rect(px, py, w, h); x.clip()
    x.fillStyle = 'rgba(255,255,255,0.22)'
    x.beginPath(); x.moveTo(px - 4, py + h * 0.55); x.lineTo(px + w * 0.45, py - 2); x.lineTo(px + w * 0.72, py - 2); x.lineTo(px + w * 0.1, py + h); x.lineTo(px - 4, py + h); x.fill()
    x.restore()
  }
  // curtains / blinds
  if (curtain === 'blind') {
    x.fillStyle = 'rgba(240,232,214,0.8)'
    for (let yy = py + 2; yy < py + h * 0.55; yy += 4) x.fillRect(px + 1, yy, w - 2, 2)
  } else if (curtain === 'side') {
    x.fillStyle = 'rgba(238,226,200,0.85)'
    x.fillRect(px, py, w * 0.22, h); x.fillRect(px + w * 0.78, py, w * 0.22, h)
  } else if (curtain === 'color') {
    x.fillStyle = ['#e8c4b0', '#b7d2c4', '#e6d6a8'][Math.floor(r() * 3)]
    x.globalAlpha = 0.8; x.fillRect(px, py, w * 0.28, h); x.fillRect(px + w * 0.72, py, w * 0.28, h); x.globalAlpha = 1
  }
  if (mullions) {
    x.fillStyle = frame
    x.fillRect(px + w / 2 - 1.5, py, 3, h)
    x.fillRect(px, py + h * 0.46 - 1.5, w, 3)
  }
  // sill
  if (sill) {
    x.fillStyle = sill; x.fillRect(px - frameW - 2, py + h + frameW, w + frameW * 2 + 4, Math.max(3, frameW))
    x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(px - frameW - 2, py + h + frameW + Math.max(3, frameW), w + frameW * 2 + 4, 2)
  }
}

function brickPattern(x, W, H, base = '#a85742', r = Math.random, bw = 22, bh = 10) {
  x.fillStyle = base; x.fillRect(0, 0, W, H)
  for (let row = 0; row * bh < H; row++) {
    const off = (row % 2) * bw * 0.5
    for (let col = -1; col * bw < W + bw; col++) {
      const v = r()
      x.fillStyle = v > 0.55 ? `rgba(255,200,165,${0.035 + r() * 0.09})` : `rgba(35,12,8,${0.04 + r() * 0.12})`
      x.fillRect(col * bw + off + 1, row * bh + 1, bw - 2, bh - 2)
    }
    x.fillStyle = 'rgba(225,210,195,0.25)'; x.fillRect(0, row * bh, W, 1.2)
  }
}

function plasterPattern(x, W, H, base = '#d9b676', r = Math.random) {
  x.fillStyle = base; x.fillRect(0, 0, W, H)
  const g = x.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, 'rgba(255,255,255,0.16)'); g.addColorStop(0.5, 'rgba(0,0,0,0.02)'); g.addColorStop(1, 'rgba(60,35,10,0.12)')
  x.fillStyle = g; x.fillRect(0, 0, W, H)
  for (let i = 0; i < 420; i++) {
    x.fillStyle = `rgba(${r() > 0.5 ? '255,240,200' : '80,50,20'},${0.02 + r() * 0.05})`
    x.beginPath(); x.ellipse(r() * W, r() * H, 5 + r() * 22, 3 + r() * 12, r() * 3, 0, 7); x.fill()
  }
}

/* ------------------------------------------------------------------ */
/* Facade factory                                                     */
/* ------------------------------------------------------------------ */

export function facadeTexture(spec) {
  const key = 'facade:' + JSON.stringify(spec)
  return cached(key, () => drawFacade(spec))
}

function drawFacade(spec) {
  const {
    style = 'brick', W = 384, H = 512, floors = 2, bays = 3, base = '#a85742',
    seed = 1, front = false, groundFloor = 'normal',
  } = spec
  const c = makeCanvas(W, H), x = c.getContext('2d'), r = rng(seed)
  const m = Math.max(8, Math.round(W * 0.035))

  if (style === 'brick') {
    brickPattern(x, W, H, base, r, Math.round(W / 15), Math.round(H / 48))
    // corner quoins
    x.fillStyle = 'rgba(240,225,205,0.7)'
    for (let y = 6; y < H; y += 34) {
      x.fillRect(0, y, 18, 22)
      x.fillRect(W - 18, y + 17, 18, 22)
    }
  } else if (style === 'plaster' || style === 'stalinka') {
    plasterPattern(x, W, H, base, r)
  } else if (style === 'panel') {
    drawPanelWall(x, W, H, spec, r)
  } else if (style === 'glass') {
    drawGlassWall(x, W, H, spec, r)
  } else if (style === 'wood') {
    drawLogWall(x, W, H, base, r)
  } else if (style === 'barn') {
    drawBarnWall(x, W, H, r)
  } else if (style === 'factory') {
    brickPattern(x, W, H, '#8f5847', r, Math.round(W / 17), Math.round(H / 44))
    x.fillStyle = 'rgba(40,24,18,0.25)'; x.fillRect(0, H * 0.12, W, 6); x.fillRect(0, H - 12, W, 12)
  } else if (style === 'shop') {
    plasterPattern(x, W, H, base, r)
  }

  if (style === 'wood' || style === 'barn' || style === 'factory' || style === 'glass' || style === 'panel') {
    // these styles draw their own openings below (or need decorative extras)
    if (style === 'wood' || style === 'barn') drawOpenings(x, W, H, floors, bays, r, { style, front, groundFloor })
    if (style === 'factory') drawFactoryOpenings(x, W, H, floors, bays, r, spec)
    if (style === 'glass') drawGlassExtras(x, W, H, r, spec)
    if (style === 'panel') drawPanelOpenings(x, W, H, floors, bays, r, spec)
    return finish(c)
  }

  // Brick / plaster / stalinka / shop facade openings
  if (style === 'stalinka') {
    drawStalinkaDetails(x, W, H, floors, bays, r, front, spec)
  } else if (style === 'shop') {
    drawShopFront(x, W, H, r, front)
  } else {
    drawOpenings(x, W, H, floors, bays, r, { style, front, groundFloor, base })
  }
  return finish(c)
}

function drawLogWall(x, W, H, base, r) {
  const logs = Math.max(7, Math.round(H / 26))
  const lh = H / logs
  for (let i = 0; i < logs; i++) {
    const y = i * lh
    const g = x.createLinearGradient(0, y, 0, y + lh)
    const light = 20 + Math.floor(r() * 14)
    g.addColorStop(0, shade(base, 1.16)); g.addColorStop(0.35, shade(base, 1.02 + r() * 0.06)); g.addColorStop(0.82, shade(base, 0.82)); g.addColorStop(1, shade(base, 0.55))
    x.fillStyle = g; x.fillRect(0, y, W, lh)
    x.fillStyle = 'rgba(40,22,8,0.35)'; x.fillRect(0, y + lh - 2, W, 2)
    // wood grain
    x.strokeStyle = 'rgba(60,32,10,0.22)'; x.lineWidth = 1
    for (let k = 0; k < 4; k++) {
      const gy = y + 4 + r() * (lh - 8)
      x.beginPath(); x.moveTo(r() * W * 0.3, gy); x.bezierCurveTo(W * 0.3, gy + (r() - 0.5) * 4, W * 0.6, gy + (r() - 0.5) * 4, W * 0.7 + r() * W * 0.3, gy); x.stroke()
    }
    // knots
    if (r() > 0.72) {
      x.fillStyle = 'rgba(55,30,12,0.4)'; x.beginPath(); x.ellipse(r() * W, y + lh * 0.5, 4 + r() * 4, 2.5 + r() * 2, 0, 0, 7); x.fill()
    }
  }
}

function drawBarnWall(x, W, H, r) {
  x.fillStyle = '#a8322d'; x.fillRect(0, 0, W, H)
  const boards = 22, bw = W / boards
  for (let i = 0; i < boards; i++) {
    x.fillStyle = `rgba(${r() > 0.5 ? '255,180,140' : '40,5,5'},${0.03 + r() * 0.1})`
    x.fillRect(i * bw, 0, bw - 1, H)
    x.fillStyle = 'rgba(30,8,8,0.35)'; x.fillRect(i * bw, 0, 1.5, H)
  }
  x.strokeStyle = '#f3e9da'; x.lineWidth = Math.max(5, W * 0.018)
  x.strokeRect(W * 0.04, H * 0.05, W * 0.92, H * 0.9)
}

function drawPanelWall(x, W, H, spec, r) {
  const base = spec.base || '#b8c1c6'
  x.fillStyle = base; x.fillRect(0, 0, W, H)
  const cols = spec.bays, rows = spec.floors
  const pxW = W / cols, pxH = H / rows
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const v = r()
      x.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.02 + r() * 0.08})` : `rgba(40,50,58,${0.03 + r() * 0.1})`
      x.fillRect(i * pxW + 3, j * pxH + 3, pxW - 6, pxH - 6)
      x.strokeStyle = 'rgba(50,58,66,0.45)'; x.lineWidth = 2
      x.strokeRect(i * pxW + 2, j * pxH + 2, pxW - 4, pxH - 4)
    }
  }
  // weather stains
  for (let i = 0; i < 25; i++) {
    x.fillStyle = `rgba(60,65,70,${0.03 + r() * 0.06})`
    x.fillRect(r() * W, r() * H * 0.4, 3 + r() * 6, 30 + r() * 90)
  }
}

function drawPanelOpenings(x, W, H, floors, bays, r, spec) {
  const pxW = W / bays, pxH = H / floors
  for (let j = 0; j < floors; j++) {
    const ground = j === floors - 1
    for (let i = 0; i < bays; i++) {
      const ww = pxW * (ground ? 0.36 : 0.4), wh = pxH * (ground ? 0.44 : 0.46)
      const px = i * pxW + (pxW - ww) / 2 + (ground ? pxW * 0.08 : 0)
      const py = j * pxH + (ground ? pxH * 0.36 : pxH * 0.28)
      drawWindow(x, px, py, ww, wh, {
        frame: '#e7e4dc', glassTop: '#9ec6df', glassBottom: '#3e617b', mullions: true, r,
        lit: r() > 0.86, curtain: r() > 0.45 ? 'side' : null, sill: '#d5d8d8', frameW: Math.max(3, W / 150),
      })
      // little vent under window
      if (!ground) { x.fillStyle = 'rgba(70,78,84,0.5)'; x.fillRect(px + ww * 0.25, py + wh + 12, ww * 0.5, 3) }
    }
  }
  // ground floor entrances on some bays
  for (let i = 0; i < bays; i += 2) {
    const px = i * pxW + pxW * 0.56, py = H - (H / floors) * 0.36
    x.fillStyle = '#4d3629'; x.fillRect(px, py, pxW * 0.24, (H / floors) * 0.36)
    x.fillStyle = '#7b5a44'; x.fillRect(px + 3, py + 4, pxW * 0.24 - 6, (H / floors) * 0.36 - 4)
  }
}

function drawGlassWall(x, W, H, spec, r) {
  const g = x.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#6b9ec4'); g.addColorStop(0.35, '#8dbcdb'); g.addColorStop(0.7, '#4f7c9e'); g.addColorStop(1, '#375d7e')
  x.fillStyle = g; x.fillRect(0, 0, W, H)
  const cols = spec.bays || 4, rows = spec.floors || 16
  const cw = W / cols, rh = H / rows
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const v = r()
      if (v > 0.72) { x.fillStyle = `rgba(225,244,255,${0.12 + r() * 0.25})`; x.fillRect(i * cw + 2, j * rh + 2, cw - 4, rh - 4) }
      else if (v < 0.14) { x.fillStyle = `rgba(30,55,82,${0.2 + r() * 0.2})`; x.fillRect(i * cw + 2, j * rh + 2, cw - 4, rh - 4) }
      else if (v > 0.55 && v < 0.62) { x.fillStyle = 'rgba(255,225,160,0.32)'; x.fillRect(i * cw + 2, j * rh + 2, cw - 4, rh - 4) }
    }
    // spandrel band
    x.fillStyle = 'rgba(25,42,62,0.82)'; x.fillRect(0, j * rh, W, Math.max(3, rh * 0.15))
    x.fillStyle = 'rgba(190,215,235,0.25)'; x.fillRect(0, j * rh + Math.max(3, rh * 0.15), W, 1.5)
  }
  // vertical mullions
  for (let i = 0; i <= cols; i++) {
    x.fillStyle = 'rgba(28,46,64,0.8)'; x.fillRect(i * cw - 1.5, 0, 3.5, H)
    x.fillStyle = 'rgba(200,225,245,0.3)'; x.fillRect(i * cw + 2.5, 0, 1.2, H)
  }
  // broad diagonal reflection
  x.save(); x.globalAlpha = 0.12; x.fillStyle = '#ffffff'
  x.beginPath(); x.moveTo(W * 0.1, 0); x.lineTo(W * 0.35, 0); x.lineTo(W * 0.75, H); x.lineTo(W * 0.5, H); x.fill()
  x.beginPath(); x.moveTo(W * 0.55, 0); x.lineTo(W * 0.64, 0); x.lineTo(W * 1.0, H); x.lineTo(W * 0.92, H); x.fill()
  x.restore()
  // vertical corner fins
  x.fillStyle = '#d9e1e6'; x.fillRect(0, 0, 9, H); x.fillRect(W - 9, 0, 9, H)
}

function drawGlassExtras(x, W, H, r, spec) {
  // top crown line
  x.fillStyle = 'rgba(232,239,244,0.9)'; x.fillRect(0, 0, W, Math.max(5, H * 0.012))
}

function drawOpenings(x, W, H, floors, bays, r, { style, front, groundFloor, base }) {
  const mX = W * 0.07
  const usableW = W - mX * 2
  const bayW = usableW / bays
  const floorH = H / floors
  const isBrick = style === 'brick'
  const frame = isBrick ? '#f2ede1' : '#f4f0e6'
  for (let j = 0; j < floors; j++) {
    const isGround = j === floors - 1
    // string course
    if (j > 0) {
      x.fillStyle = isBrick ? 'rgba(240,228,212,0.62)' : 'rgba(255,248,232,0.62)'
      x.fillRect(0, j * floorH - 3, W, 6)
      x.fillStyle = 'rgba(30,18,10,0.22)'; x.fillRect(0, j * floorH + 3, W, 2)
    }
    for (let i = 0; i < bays; i++) {
      const door = isGround && front && i === 1
      const ww = bayW * (door ? 0.4 : 0.46)
      const wh = floorH * (isGround ? 0.44 : 0.52)
      const px = mX + i * bayW + (bayW - ww) / 2
      const py = j * floorH + floorH * (isGround ? 0.25 : 0.24)
      if (door) {
        drawDoor(x, px, py - 4, ww + 6, wh + 10, { frame, r })
        // small canopy
        x.fillStyle = '#5b3b2e'; x.fillRect(px - 12, py - 14, ww + 24, 7)
      } else {
        drawWindow(x, px, py, ww, wh, {
          frame, r, lit: r() > 0.9, curtain: r() > 0.55 ? (r() > 0.5 ? 'side' : 'blind') : null,
          frameW: Math.max(3, W / 110), sill: '#dedad0', glassTop: '#9cc4df', glassBottom: '#3a5c77',
        })
        // decorative lintel for brick
        if (isBrick) {
          x.fillStyle = 'rgba(240,225,208,0.75)'; x.fillRect(px - 7, py - 12, ww + 14, 5)
          x.fillStyle = 'rgba(30,15,10,0.25)'; x.fillRect(px - 7, py - 7, ww + 14, 2)
        }
        // tiny flower box occasionally
        if (r() > 0.8) {
          x.fillStyle = '#6a4a32'; x.fillRect(px - 2, py + wh + 8, ww + 4, 7)
          x.fillStyle = '#e0627a'; x.fillRect(px + 2, py + wh + 4, ww * 0.4, 5)
          x.fillStyle = '#68a357'; x.fillRect(px + ww * 0.35, py + wh + 5, ww * 0.5, 5)
        }
      }
    }
  }
  // cornice
  x.fillStyle = 'rgba(245,238,225,0.8)'; x.fillRect(0, 0, W, 8)
  x.fillStyle = 'rgba(30,20,10,0.25)'; x.fillRect(0, 8, W, 3)
}

function drawDoor(x, px, py, w, h, { frame, r, color = '#5a3a2a' }) {
  x.fillStyle = frame; x.fillRect(px - 5, py - 5, w + 10, h + 5)
  x.fillStyle = color; x.fillRect(px, py, w, h)
  x.fillStyle = 'rgba(255,220,180,0.25)'; x.fillRect(px + 3, py + 3, w - 6, h * 0.42)
  x.fillStyle = 'rgba(255,220,180,0.18)'; x.fillRect(px + 3, py + h * 0.52, w - 6, h * 0.4)
  x.fillStyle = '#e6c36a'; x.beginPath(); x.arc(px + w - 7, py + h * 0.55, 2.5, 0, 7); x.fill()
  // steps
  x.fillStyle = '#c7c1b6'; x.fillRect(px - 8, py + h - 1, w + 16, 7)
}

function drawStalinkaDetails(x, W, H, floors, bays, r, front, spec = {}) {
  const mX = W * 0.075
  const usableW = W - mX * 2
  const bayW = usableW / bays
  const floorH = H / floors
  // rusticated ground floor
  x.fillStyle = 'rgba(120,88,48,0.16)'; x.fillRect(0, H - floorH, W, floorH)
  x.strokeStyle = 'rgba(95,65,30,0.35)'; x.lineWidth = 2
  for (let y = H - floorH + floorH * 0.25; y < H; y += floorH * 0.19) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke() }
  // pilasters
  for (let i = 0; i <= bays; i++) {
    const px = mX + i * bayW - bayW * 0.09
    x.fillStyle = 'rgba(255,248,228,0.75)'; x.fillRect(px, H * 0.075, bayW * 0.18, H * 0.86)
    x.fillStyle = 'rgba(120,90,50,0.25)'; x.fillRect(px + bayW * 0.18, H * 0.075, 2.5, H * 0.86)
    x.fillStyle = '#f1e2bf'; x.fillRect(px - 3, H * 0.07, bayW * 0.18 + 6, 8)
    x.fillStyle = '#ead6ae'; x.fillRect(px - 4, H - floorH - 6, bayW * 0.18 + 8, 12)
  }
  for (let j = 0; j < floors; j++) {
    const isGround = j === floors - 1
    if (j > 0) {
      x.fillStyle = 'rgba(255,246,222,0.7)'; x.fillRect(0, j * floorH - 3, W, 6)
      x.fillStyle = 'rgba(90,60,25,0.25)'; x.fillRect(0, j * floorH + 3, W, 2.5)
    }
    for (let i = 0; i < bays; i++) {
      const ww = bayW * 0.43, wh = floorH * (isGround ? 0.5 : 0.58)
      const px = mX + i * bayW + (bayW - ww) / 2
      const py = j * floorH + floorH * 0.22
      if (isGround && front && i === 2) {
        // grand arched entrance
        const dw = bayW * 0.62, dh = floorH * 0.72
        const dx = mX + i * bayW + (bayW - dw) / 2, dy = H - dh
        x.fillStyle = '#f2e4c4'; x.beginPath(); x.moveTo(dx - 10, H); x.lineTo(dx - 10, dy + dw / 2); x.arc(dx + dw / 2, dy + dw / 2, dw / 2 + 10, Math.PI, 0); x.lineTo(dx + dw + 10, H); x.fill()
        x.fillStyle = '#4a2f22'; x.beginPath(); x.moveTo(dx, H); x.lineTo(dx, dy + dw / 2); x.arc(dx + dw / 2, dy + dw / 2, dw / 2, Math.PI, 0); x.lineTo(dx + dw, H); x.fill()
        x.fillStyle = 'rgba(255,220,160,0.32)'; x.fillRect(dx + dw / 2 - 2, dy + 4, dw / 2 - 6, dh - 8)
        x.fillStyle = '#d9b56a'; x.beginPath(); x.arc(dx + dw / 2 - 8, dy + dh * 0.56, 3, 0, 7); x.fill()
      } else {
        const isFeature = !isGround && (i === 2 || (spec.featureBays || []).includes(i))
        drawWindow(x, px, py, ww, wh, {
          frame: '#fbf4e0', r, lit: r() > 0.9, curtain: r() > 0.5 ? 'side' : null,
          glassTop: '#8fb8d4', glassBottom: '#345572', frameW: Math.max(3, W / 120), sill: '#f2e6cb',
          arch: isGround && i !== 2 && i !== 0 && i !== bays - 1 && j === floors - 1,
        })
        // ornate lintel
        x.fillStyle = '#f5e8c9'; x.fillRect(px - 10, py - 15, ww + 20, 8)
        x.fillStyle = '#e8d2a3'; x.fillRect(px - 4, py - 21, ww + 8, 6)
        x.fillStyle = 'rgba(90,60,25,0.28)'; x.fillRect(px - 10, py - 7, ww + 20, 2)
        if (isFeature) {
          // small balcony balustrade on facade
          x.fillStyle = 'rgba(30,22,14,0.25)'; x.fillRect(px - 14, py + wh + 15, ww + 28, 5)
          x.fillStyle = '#f5ecd7'
          for (let k = 0; k < 9; k++) x.fillRect(px - 12 + k * ((ww + 24) / 9), py + wh + 5, 3.5, 12)
          x.fillRect(px - 14, py + wh + 1, ww + 28, 5)
        }
      }
    }
  }
  // top cornice & frieze
  x.fillStyle = '#f3e6c8'; x.fillRect(0, 0, W, 16)
  x.fillStyle = '#e6d0a4'; x.fillRect(0, 16, W, 10)
  x.fillStyle = 'rgba(90,60,25,0.3)'; x.fillRect(0, 26, W, 3)
  x.fillStyle = 'rgba(255,250,235,0.8)'
  for (let i = 0; i < W; i += 18) x.fillRect(i + 4, 21, 8, 5)
}

function drawFactoryOpenings(x, W, H, floors, bays, r, spec) {
  const bayW = W / bays, floorH = H / floors
  for (let j = 0; j < floors; j++) {
    for (let i = 0; i < bays; i++) {
      const ww = bayW * 0.42, wh = floorH * 0.56
      const px = i * bayW + (bayW - ww) / 2, py = j * floorH + floorH * 0.22
      drawWindow(x, px, py, ww, wh, {
        frame: '#3a3f42', r, mullions: true, sill: '#7b7e7d', frameW: 4,
        glassTop: '#8ab0c6', glassBottom: '#2e4a5e', arch: true, curtain: null, lit: r() > 0.93,
      })
      // industrial grid
      x.fillStyle = 'rgba(40,45,48,0.75)'
      for (let k = 1; k < 4; k++) x.fillRect(px, py + (wh * k) / 4, ww, 2.5)
      x.fillStyle = 'rgba(240,235,225,0.75)'; x.fillRect(px - 8, py + wh + 6, ww + 16, 5)
    }
  }
  x.fillStyle = 'rgba(235,228,214,0.6)'; x.fillRect(0, 0, W, 7)
}

function drawShopFront(x, W, H, r, front) {
  if (!front) {
    // side/back: plaster wall, small window and vent
    drawWindow(x, W * 0.36, H * 0.28, W * 0.28, H * 0.3, { frame: '#f7f2e7', r, frameW: 4 })
    x.fillStyle = 'rgba(40,40,40,0.35)'; x.fillRect(W * 0.42, H * 0.72, W * 0.16, 5)
    x.fillStyle = 'rgba(30,25,20,0.25)'; x.fillRect(0, H - 8, W, 8)
    return
  }
  // brick base band
  brickPatternBand(x, W, H * 0.13, '#b55a42', 0, H - H * 0.13)
  // big storefront glazing
  const gy = H * 0.23, gh = H * 0.6
  x.fillStyle = '#28353f'; x.fillRect(W * 0.05, gy, W * 0.62, gh)
  const g = x.createLinearGradient(0, gy, W * 0.4, gy + gh)
  g.addColorStop(0, '#c5e2ee'); g.addColorStop(0.45, '#78a5be'); g.addColorStop(1, '#3e6079')
  x.fillStyle = g; x.fillRect(W * 0.065, gy + 4, W * 0.59, gh - 8)
  // shelves and goods silhouettes
  x.fillStyle = 'rgba(255,240,205,0.25)'; x.fillRect(W * 0.08, gy + gh * 0.48, W * 0.55, 5)
  for (let i = 0; i < 18; i++) {
    x.fillStyle = ['#e3654c', '#e8b84a', '#5b9b6a', '#e7e2d6', '#7f6cb0'][Math.floor(r() * 5)]
    x.globalAlpha = 0.75; x.fillRect(W * 0.08 + r() * W * 0.52, gy + gh * (0.52 + r() * 0.33), 7 + r() * 8, 8 + r() * 10); x.globalAlpha = 1
  }
  // reflection streaks
  x.fillStyle = 'rgba(255,255,255,0.25)'
  x.beginPath(); x.moveTo(W * 0.12, gy + gh); x.lineTo(W * 0.28, gy); x.lineTo(W * 0.4, gy); x.lineTo(W * 0.24, gy + gh); x.fill()
  // mullions
  x.fillStyle = '#e9e4d8'
  for (let i = 1; i < 4; i++) x.fillRect(W * 0.05 + (W * 0.62 * i) / 4 - 2.5, gy, 5, gh)
  x.fillRect(W * 0.05, gy, W * 0.62, 6); x.fillRect(W * 0.05, gy + gh - 5, W * 0.62, 5)
  // door
  const dx = W * 0.72, dw = W * 0.2
  x.fillStyle = '#2d3c47'; x.fillRect(dx, gy + 2, dw, gh + H * 0.1)
  const dg = x.createLinearGradient(dx, gy, dx + dw, gy + gh)
  dg.addColorStop(0, '#b6d6e5'); dg.addColorStop(1, '#4e7189')
  x.fillStyle = dg; x.fillRect(dx + 4, gy + 8, dw - 8, gh - 4)
  x.fillStyle = '#e9e4d8'; x.fillRect(dx + dw / 2 - 2, gy, 4, gh + H * 0.1)
  x.fillStyle = '#e2b85a'; x.fillRect(dx + dw * 0.2, gy + gh * 0.56, 4, 16)
  // top plaster strip
  x.fillStyle = '#efe6d4'; x.fillRect(0, 0, W, H * 0.2)
  x.fillStyle = 'rgba(100,70,40,0.2)'; x.fillRect(0, H * 0.2 - 4, W, 4)
}

function brickPatternBand(x, W, h, base, y0, y1) {
  x.fillStyle = base; x.fillRect(0, y0, W, y1 - y0)
  x.strokeStyle = 'rgba(40,20,15,0.25)'; x.lineWidth = 1
  for (let y = y0; y < y1; y += 8) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke() }
  for (let y = y0; y < y1; y += 8) for (let xx = ((y / 8) % 2) * 12; xx < W; xx += 24) { x.beginPath(); x.moveTo(xx, y); x.lineTo(xx, y + 8); x.stroke() }
}

export function shade(hex, f) {
  const c = new THREE.Color(hex)
  c.multiplyScalar(f)
  return '#' + c.getHexString()
}

/* ------------------------------------------------------------------ */
/* Signs and labels                                                    */
/* ------------------------------------------------------------------ */

export function signTexture(kmh) {
  return cached('sign' + kmh, () => {
    const S = 128, c = makeCanvas(S, S), x = c.getContext('2d')
    x.clearRect(0, 0, S, S)
    x.fillStyle = '#c9242b'; x.beginPath(); x.arc(S / 2, S / 2, 60, 0, 7); x.fill()
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(S / 2, S / 2, 46, 0, 7); x.fill()
    x.fillStyle = '#1a1d21'; x.font = '700 54px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'
    x.fillText(String(kmh), S / 2, S / 2 + 3)
    const t = finish(c)
    return t
  })
}

export function busStopTexture() {
  return cached('busStop', () => {
    const W = 128, H = 128, c = makeCanvas(W, H), x = c.getContext('2d')
    x.fillStyle = '#1b62b8'; x.beginPath(); x.roundRect(10, 10, 108, 108, 16); x.fill()
    x.strokeStyle = '#ffffff'; x.lineWidth = 6; x.beginPath(); x.roundRect(14, 14, 100, 100, 12); x.stroke()
    // bus pictogram
    x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect(28, 36, 72, 40, 8); x.fill()
    x.fillStyle = '#1b62b8'; x.fillRect(36, 44, 16, 14); x.fillRect(56, 44, 16, 14); x.fillRect(76, 44, 16, 14)
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(44, 80, 8, 0, 7); x.arc(84, 80, 8, 0, 7); x.fill()
    x.fillStyle = '#ffffff'; x.font = '700 20px Arial, sans-serif'; x.textAlign = 'center'; x.fillText('АВТОБУС', 64, 108)
    return finish(c)
  })
}

export function labelTexture(text, { bg = '#d7412f', fg = '#fff8e8', W = 256, H = 64, font = '700 34px Arial', border = '#ffffff' } = {}) {
  const key = 'label:' + text + bg + W + H
  return cached(key, () => {
    const c = makeCanvas(W, H), x = c.getContext('2d')
    x.fillStyle = bg; x.beginPath(); x.roundRect(2, 2, W - 4, H - 4, 12); x.fill()
    x.strokeStyle = border; x.lineWidth = 4; x.beginPath(); x.roundRect(5, 5, W - 10, H - 10, 9); x.stroke()
    x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'
    x.fillText(text, W / 2, H / 2 + 2)
    return finish(c)
  })
}

export function starTexture() {
  return cached('star', () => {
    const S = 128, c = makeCanvas(S, S), x = c.getContext('2d')
    x.fillStyle = '#e5b84b'
    x.beginPath()
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 === 0 ? 54 : 23
      const px = 64 + Math.cos(a) * rr, py = 64 + Math.sin(a) * rr
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py)
    }
    x.closePath(); x.fill()
    return finish(c)
  })
}

export function shopSignTexture() {
  return labelTexture('ПРОДУКТЫ 24', { bg: '#c73a2e', fg: '#fff6e6', W: 384, H: 80, font: '700 40px Arial' })
}
