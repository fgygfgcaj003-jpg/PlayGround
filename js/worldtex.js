// ============================================================
// Процедурные текстуры и canvas-хелперы для ПРИПЯТЬ 15×15
// ============================================================
import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pickFrom = (rng, arr) => arr[Math.floor(rng() * arr.length)];

export function mkCanvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); draw(x, w, h); return c;
}
export function mkTex(w, h, draw, { repeat = null, srgb = true, aniso = 4 } = {}) {
  const t = new THREE.CanvasTexture(mkCanvas(w, h, draw));
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = aniso;
  return t;
}
function fitText(x, text, maxW, baseSize, weight = '', family = 'Russo One') {
  let s = baseSize;
  do {
    x.font = `${weight} ${s}px "${family}", Impact, Arial, sans-serif`;
    if (x.measureText(text).width <= maxW) break;
    s -= 2;
  } while (s > 8);
  return s;
}

// ---------------- земля ----------------
export function texGrass() {
  return mkTex(512, 512, (x, w, h) => {
    const r = mulberry32(11);
    x.fillStyle = '#3b4424'; x.fillRect(0, 0, w, h);
    const cols = ['#44512a', '#35401f', '#4d5630', '#565232', '#4b472b', '#2f3a1d', '#5d5a36', '#3f4c23'];
    for (let i = 0; i < 260; i++) {
      x.fillStyle = pickFrom(r, cols); x.globalAlpha = .18 + r() * .35;
      const rad = 14 + r() * 70;
      x.beginPath(); x.ellipse(r() * w, r() * h, rad, rad * (.4 + r() * .6), r() * 6.28, 0, 6.283); x.fill();
    }
    x.globalAlpha = 1;
    for (let i = 0; i < 5200; i++) {
      const gx = r() * w, gy = r() * h, len = 2 + r() * 6;
      x.strokeStyle = pickFrom(r, ['#697842', '#7c814b', '#536332', '#8c7d4e', '#36441f', '#9a8e59']);
      x.globalAlpha = .25 + r() * .45; x.lineWidth = 1;
      x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (r() - .5) * 4, gy - len); x.stroke();
    }
    for (let i = 0; i < 42; i++) {
      x.fillStyle = pickFrom(r, ['#7d6a45', '#6d5b3e', '#86724c', '#4f452c']); x.globalAlpha = .35 + r() * .35;
      x.beginPath(); x.ellipse(r() * w, r() * h, 2 + r() * 9, 1 + r() * 4, r() * 6, 0, 6.283); x.fill();
    }
    x.globalAlpha = 1;
  }, { repeat: [26, 26], aniso: 8 });
}

export function texAsphalt() {
  return mkTex(512, 512, (x, w, h) => {
    const r = mulberry32(22);
    x.fillStyle = '#4a4945'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 180; i++) {
      x.fillStyle = pickFrom(r, ['#55534e', '#3e3d39', '#514c44', '#444540', '#5a554b']); x.globalAlpha = .25 + r() * .3;
      x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 70, 12 + r() * 45, r() * 6, 0, 6.283); x.fill();
    }
    x.globalAlpha = 1;
    for (let i = 0; i < 9000; i++) {
      x.fillStyle = r() > .5 ? 'rgba(200,195,180,.25)' : 'rgba(20,19,17,.35)'; x.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5);
    }
    // трещины
    for (let k = 0; k < 12; k++) {
      let cx = r() * w, cy = r() * h; x.strokeStyle = 'rgba(18,17,15,.7)'; x.lineWidth = .8 + r() * 1.4;
      x.beginPath(); x.moveTo(cx, cy);
      for (let s = 0; s < 14; s++) { cx += (r() - .5) * 36; cy += (r() - .5) * 36; x.lineTo(cx, cy); }
      x.stroke();
      if (r() > .5) { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + (r() - .5) * 50, cy + (r() - .5) * 50); x.stroke(); }
    }
    // заплаты и следы масла
    for (let i = 0; i < 8; i++) { x.fillStyle = 'rgba(24,23,22,.28)'; x.beginPath(); x.ellipse(r() * w, r() * h, 15 + r() * 40, 10 + r() * 25, r() * 3, 0, 6.283); x.fill(); }
    // трава у краёв
    x.strokeStyle = 'rgba(70,88,42,.55)';
    for (let i = 0; i < 80; i++) { const ex = r() * w; x.lineWidth = 1.2; x.beginPath(); x.moveTo(ex, h); x.lineTo(ex + (r() - .5) * 9, h - 6 - r() * 14); x.stroke(); }
  }, { repeat: [6, 22], aniso: 8 });
}

export function texPlaza() {
  return mkTex(512, 512, (x, w, h) => {
    const r = mulberry32(33);
    x.fillStyle = '#77746b'; x.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const off = (j % 2) * s * .5;
      x.fillStyle = pickFrom(r, ['#7e7b72', '#726f67', '#858176', '#6b6962', '#7a766c', '#8b8579']);
      x.fillRect(i * s + off - s, j * s, s - 4, s - 4);
      x.fillStyle = 'rgba(255,250,235,.08)'; x.fillRect(i * s + off - s + 2, j * s + 2, s - 8, 3);
      x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(i * s + off - s + 2, j * s + s - 9, s - 8, 4);
    }
    x.fillStyle = '#3f3d37';
    for (let i = 0; i <= n; i++) { x.fillRect(i * s - 2, 0, 4, h); x.fillRect(0, i * s - 2, w, 4); }
    for (let i = 0; i < 70; i++) {
      x.fillStyle = pickFrom(r, ['rgba(40,38,32,.25)', 'rgba(25,24,21,.32)', 'rgba(120,112,88,.18)']);
      x.beginPath(); x.ellipse(r() * w, r() * h, 5 + r() * 26, 4 + r() * 16, r() * 6, 0, 6.283); x.fill();
    }
    for (let k = 0; k < 7; k++) {
      let cx = r() * w, cy = r() * h; x.strokeStyle = 'rgba(20,19,17,.55)'; x.lineWidth = 1 + r();
      x.beginPath(); x.moveTo(cx, cy);
      for (let q = 0; q < 10; q++) { cx += (r() - .5) * 40; cy += (r() - .5) * 30; x.lineTo(cx, cy); } x.stroke();
    }
    // мох в швах
    x.strokeStyle = 'rgba(74,94,48,.6)';
    for (let i = 0; i < 26; i++) { const px = Math.floor(r() * n) * s, py = r() * h; x.lineWidth = 2 + r() * 3; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - .5) * 4, py + 10 + r() * 28); x.stroke(); }
  }, { repeat: [5, 4], aniso: 8 });
}

export function texConcrete() {
  return mkTex(256, 256, (x, w, h) => {
    const r = mulberry32(44);
    x.fillStyle = '#8b877d'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 150; i++) { x.fillStyle = pickFrom(r, ['#98948a', '#7d7a72', '#716d64', '#a09b8e', '#858074']); x.globalAlpha = .2 + r() * .28; x.fillRect(r() * w, r() * h, 8 + r() * 50, 6 + r() * 30); }
    x.globalAlpha = 1;
    for (let i = 0; i < 8; i++) { const gx = r() * w, gy = r() * h; const g = x.createLinearGradient(0, gy, 0, gy + 40 + r() * 80); g.addColorStop(0, 'rgba(40,32,22,.35)'); g.addColorStop(1, 'rgba(40,32,22,0)'); x.fillStyle = g; x.fillRect(gx, gy, 3 + r() * 8, 130); }
    for (let i = 0; i < 500; i++) { x.fillStyle = r() > .5 ? 'rgba(255,250,240,.15)' : 'rgba(20,18,15,.25)'; x.fillRect(r() * w, r() * h, 1.5, 1.5); }
  }, { repeat: [2, 1], aniso: 4 });
}

// ---------------- фасады ----------------
/**
 * Универсальный генератор советского фасада. Рисует этажи, окна, панельные швы,
 * балконы, потёки, разбитые стёкла, двери подъездов и объявления.
 */
export function texFacade(opts = {}) {
  const {
    w = 1024, h = 512, cols = 10, floors = 5, base = '#8f887c', seed = 1,
    balcony = true, panel = true, groundDoors = [4], brokenChance = .3, boardChance = .15,
    curtainChance = .25, litChance = 0.0, plinth = '#56534c', roofBand = '#66635d',
    shop = false, grime = 1, art = null,
  } = opts;
  return mkTex(w, h, (x) => {
    const r = mulberry32(seed * 7919 + 17);
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    // пятна бетона
    for (let i = 0; i < 180; i++) {
      x.fillStyle = pickFrom(r, ['rgba(255,250,235,.08)', 'rgba(20,18,15,.1)', 'rgba(110,100,80,.14)', 'rgba(60,58,50,.1)']);
      x.fillRect(r() * w, r() * h, 10 + r() * w * .12, 6 + r() * 30);
    }
    const fh = h / floors, cw = w / cols;
    // цоколь
    const ph = fh * .72;
    const pg = x.createLinearGradient(0, h - ph, 0, h);
    pg.addColorStop(0, plinth); pg.addColorStop(1, '#3a3732');
    x.fillStyle = pg; x.fillRect(0, h - ph, w, ph);
    // верхний карниз
    x.fillStyle = roofBand; x.fillRect(0, 0, w, Math.max(5, fh * .11));
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, Math.max(5, fh * .11), w, 2);

    const isEntrance = (f, c) => f === floors - 1 && groundDoors.includes(c);

    // окна
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * cw, cy = f * fh;
        // панельные швы
        if (panel) {
          x.strokeStyle = 'rgba(28,25,21,.28)'; x.lineWidth = 1.5;
          x.strokeRect(cx + .5, cy + .5, cw - 1, fh - 1);
          x.fillStyle = 'rgba(255,248,230,.06)'; x.fillRect(cx + 2, cy + 2, cw - 4, 2);
        }
        if (f === floors - 1) {
          if (isEntrance(f, c)) {
            // подъезд
            const dw = cw * .44, dh = fh * .62, dx = cx + (cw - dw) / 2, dy = cy + fh - dh - 6;
            x.fillStyle = '#2d2c29'; x.fillRect(cx + cw * .18, cy + fh * .28, cw * .64, fh * .72);
            x.fillStyle = '#14181a'; x.fillRect(dx, dy, dw, dh);
            x.strokeStyle = 'rgba(190,180,150,.35)'; x.lineWidth = 2; x.strokeRect(dx, dy, dw, dh);
            x.beginPath(); x.moveTo(dx + dw * .5, dy); x.lineTo(dx + dw * .5, dy + dh); x.stroke();
            x.fillStyle = 'rgba(180,200,210,.12)'; x.beginPath(); x.moveTo(dx + 2, dy + 2); x.lineTo(dx + dw * .32, dy + 2); x.lineTo(dx + 4, dy + dh * .6); x.closePath(); x.fill();
            // козырёк
            x.fillStyle = '#6d6a61'; x.fillRect(cx + cw * .12, cy + fh * .22, cw * .76, fh * .07);
            x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(cx + cw * .12, cy + fh * .29, cw * .76, fh * .03);
            if (r() < .7) { // объявление
              x.fillStyle = 'rgba(230,220,190,.6)'; x.fillRect(dx - cw * .16, dy + dh * .18, cw * .11, dh * .28);
              x.fillStyle = 'rgba(40,30,20,.7)'; for (let l = 0; l < 4; l++) x.fillRect(dx - cw * .15, dy + dh * .21 + l * dh * .055, cw * .09, 1.5);
            }
            continue;
          }
          if (shop) {
            // витрина
            const sw = cw * .78, sh = fh * .56, sx = cx + (cw - sw) / 2, sy = cy + fh * .3;
            x.fillStyle = '#1b2226'; x.fillRect(sx, sy, sw, sh);
            const g = x.createLinearGradient(sx, sy, sx + sw, sy + sh); g.addColorStop(0, 'rgba(140,170,180,.26)'); g.addColorStop(.45, 'rgba(20,30,35,.05)'); g.addColorStop(1, 'rgba(120,140,150,.13)');
            x.fillStyle = g; x.fillRect(sx, sy, sw, sh);
            x.strokeStyle = '#6e6a60'; x.lineWidth = 3; x.strokeRect(sx, sy, sw, sh);
            x.lineWidth = 2; x.beginPath(); x.moveTo(sx + sw / 2, sy); x.lineTo(sx + sw / 2, sy + sh); x.stroke();
            if (r() < .35) { x.fillStyle = 'rgba(10,12,13,.9)'; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + sw * (.3 + r() * .5), sy); x.lineTo(sx + sw * .2, sy + sh); x.lineTo(sx, sy + sh); x.closePath(); x.fill(); }
            continue;
          }
        }
        const ww = cw * .56, wh = fh * .5, wx = cx + (cw - ww) / 2;
        const wyy = cy + fh * .2;
        // рама
        x.fillStyle = 'rgba(215,208,190,.55)'; x.fillRect(wx - 3, wyy - 3, ww + 6, wh + 6);
        x.fillStyle = 'rgba(30,28,24,.5)'; x.fillRect(wx - 1, wyy - 1, ww + 2, wh + 2);
        // стекло
        const gl = x.createLinearGradient(wx, wyy, wx + ww * .4, wyy + wh);
        gl.addColorStop(0, r() < .18 ? '#35454b' : '#1d2a30'); gl.addColorStop(.55, '#121a1f'); gl.addColorStop(1, '#080c0f');
        x.fillStyle = gl; x.fillRect(wx, wyy, ww, wh);
        // отражение неба
        x.fillStyle = 'rgba(190,210,215,.12)'; x.beginPath(); x.moveTo(wx + ww * .1, wyy); x.lineTo(wx + ww * .42, wyy); x.lineTo(wx + ww * .08, wyy + wh); x.lineTo(wx, wyy + wh); x.closePath(); x.fill();
        if (litChance && r() < litChance) { x.fillStyle = 'rgba(255,176,90,.5)'; x.fillRect(wx, wyy, ww, wh); }
        // переплёт
        x.strokeStyle = 'rgba(205,198,180,.5)'; x.lineWidth = Math.max(1.5, cw * .012);
        x.beginPath(); x.moveTo(wx + ww / 2, wyy); x.lineTo(wx + ww / 2, wyy + wh); x.stroke();
        if (r() < .45) { x.beginPath(); x.moveTo(wx, wyy + wh * .38); x.lineTo(wx + ww, wyy + wh * .38); x.stroke(); }
        // занавеска / доски / разбитое стекло
        const q = r();
        if (q < brokenChance) {
          x.fillStyle = '#050708';
          const shards = 3 + Math.floor(r() * 4);
          x.beginPath(); x.moveTo(wx, wyy);
          for (let s = 0; s <= shards; s++) x.lineTo(wx + ww * (s / shards), wyy + (s % 2 ? .14 + r() * .2 : .04) * wh);
          x.lineTo(wx + ww, wyy + wh); x.lineTo(wx + ww * .55, wyy + wh - .06 * wh); x.lineTo(wx + ww * .38, wyy + wh); x.lineTo(wx, wyy + wh); x.closePath(); x.fill();
          x.strokeStyle = 'rgba(200,220,225,.35)'; x.lineWidth = 1;
          for (let s = 0; s < 3; s++) { x.beginPath(); x.moveTo(wx + r() * ww, wyy); x.lineTo(wx + r() * ww, wyy + wh * (.25 + r() * .3)); x.stroke(); }
        } else if (q < brokenChance + boardChance) {
          x.save(); x.translate(wx, wyy); x.rotate((r() - .5) * .12);
          for (let b = 0; b < 3; b++) { x.fillStyle = pickFrom(r, ['#5a4733', '#6b5339', '#46382a', '#77603f']); x.fillRect(-ww * .06, wh * (.1 + b * .28), ww * 1.12, wh * .2); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(-ww * .06, wh * (.1 + b * .28) + wh * .17, ww * 1.12, 2); }
          x.restore();
        } else if (q < brokenChance + boardChance + curtainChance) {
          x.fillStyle = pickFrom(r, ['rgba(170,160,135,.28)', 'rgba(125,140,145,.24)', 'rgba(150,120,100,.22)']);
          x.fillRect(wx, wyy, ww * (.25 + r() * .25), wh);
          x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(wx + ww * .16, wyy, 2, wh);
        }
        // подоконник
        x.fillStyle = 'rgba(225,218,200,.35)'; x.fillRect(wx - 4, wyy + wh + 3, ww + 8, 3);
        // балкон
        if (balcony && f > 0 && f < floors - 1 && c % 2 === (seed % 2) && r() < .78) {
          const bx = cx + cw * .08, bw = cw * .84, by = wyy + wh + fh * .04;
          x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(bx + 3, by + 4, bw, fh * .12);
          x.fillStyle = pickFrom(r, ['#8a877f', '#7b786f', '#939086']); x.fillRect(bx, by, bw, fh * .14);
          x.fillStyle = 'rgba(255,250,235,.14)'; x.fillRect(bx, by, bw, 3);
          x.strokeStyle = 'rgba(60,58,52,.65)'; x.lineWidth = Math.max(1, cw * .009);
          const ry0 = by - fh * .32, ry1 = by;
          x.beginPath(); x.moveTo(bx, ry0); x.lineTo(bx + bw, ry0); x.stroke();
          for (let k = 0; k <= 8; k++) { const px = bx + bw * k / 8; x.beginPath(); x.moveTo(px, ry0); x.lineTo(px, ry1); x.stroke(); }
          if (r() < .18) { x.fillStyle = 'rgba(120,140,150,.32)'; x.fillRect(bx + bw * .1, ry0 + 2, bw * .45, fh * .22); }
          if (r() < .12) { x.fillStyle = 'rgba(80,60,40,.55)'; x.fillRect(bx + bw * .55, ry0 - 2, bw * .26, fh * .16); }
        }
      }
    }
    if (art) art(x, w, h, r);
    // грязь, потёки, ржавчина
    for (let i = 0; i < 46 * grime; i++) {
      const gx = r() * w, gy = r() * h * .55, gl = 30 + r() * 200;
      const g = x.createLinearGradient(0, gy, 0, gy + gl);
      g.addColorStop(0, pickFrom(r, ['rgba(30,24,16,.34)', 'rgba(48,36,22,.28)', 'rgba(20,22,18,.3)'])); g.addColorStop(1, 'rgba(30,24,16,0)');
      x.fillStyle = g; x.fillRect(gx, gy, 2 + r() * 9, gl);
    }
    // мох и грязь снизу
    const mg = x.createLinearGradient(0, h * .78, 0, h);
    mg.addColorStop(0, 'rgba(46,56,30,0)'); mg.addColorStop(1, `rgba(38,48,24,${.5 * grime})`);
    x.fillStyle = mg; x.fillRect(0, h * .78, w, h * .22);
    // общий шум
    for (let i = 0; i < 2400; i++) { x.fillStyle = r() > .5 ? 'rgba(255,250,235,.05)' : 'rgba(0,0,0,.08)'; x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    const vg = x.createLinearGradient(0, 0, 0, h); vg.addColorStop(0, 'rgba(0,0,0,.18)'); vg.addColorStop(.25, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.3)');
    x.fillStyle = vg; x.fillRect(0, 0, w, h);
  }, { aniso: 8 });
}

export function texMosaic() {
  return mkTex(1024, 256, (x, w, h) => {
    const r = mulberry32(77);
    x.fillStyle = '#3a3a35'; x.fillRect(0, 0, w, h);
    const pal = ['#d78b32', '#e2ba56', '#3d8391', '#b64730', '#2f5f8a', '#d9d2bf', '#6f9a7c', '#8c4a7a', '#e07a3d'];
    const tw = 32, th = 32;
    for (let gy = 0; gy < h; gy += th) for (let gx = 0; gx < w; gx += tw) {
      const u = gx / w, v = gy / h;
      let col;
      // абстрактная советская мозаика: солнце, атомные орбиты, колосья, волны
      const cx = (u - .5) * 2.6, cy = (v - .5) * 2.2;
      const atom = [Math.abs(Math.hypot(cx, cy) - .55), Math.abs(Math.hypot(cx * .86 - cy * .5, cx * .5 + cy * .86) - .55), Math.abs(Math.hypot(cx * .86 + cy * .5, -cx * .5 + cy * .86) - .55)].some(d => d < .085);
      const sun = Math.hypot((u - .13) * 2.3, v - .5) < .34;
      const wave = Math.abs((v - .55) - Math.sin(u * 22) * .12) < .09;
      const checker = ((Math.floor(gx / 64) + Math.floor(gy / 64)) % 2 === 0);
      const idx = Math.floor(r() * pal.length);
      if (atom) col = '#f1df9c';
      else if (sun) col = (Math.floor(Math.atan2(v - .5, u - .13) * 4) % 2 === 0) ? '#e8912f' : '#c7522c';
      else if (wave) col = checker ? '#3f8896' : '#2c5f7e';
      else col = pal[(idx + (checker ? 2 : 0)) % pal.length];
      x.fillStyle = col; x.fillRect(gx + 1, gy + 1, tw - 2, th - 2);
      x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(gx + 1, gy + 1, tw - 2, 2);
      x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(gx + 1, gy + th - 3, tw - 2, 2);
    }
    // отсутствующие плитки и трещины
    for (let i = 0; i < 34; i++) { x.fillStyle = pickFrom(r, ['#34332f', '#4b4942', '#292824']); x.fillRect(Math.floor(r() * w / tw) * tw, Math.floor(r() * h / th) * th, tw, th); }
    for (let k = 0; k < 9; k++) { let cx = r() * w, cy = r() * h; x.strokeStyle = 'rgba(15,14,12,.75)'; x.lineWidth = 1.5 + r() * 2; x.beginPath(); x.moveTo(cx, cy); for (let q = 0; q < 9; q++) { cx += (r() - .5) * 70; cy += (r() - .5) * 40; x.lineTo(cx, cy); } x.stroke(); }
    const dg = x.createLinearGradient(0, 0, 0, h); dg.addColorStop(0, 'rgba(20,18,14,.3)'); dg.addColorStop(.4, 'rgba(0,0,0,0)'); dg.addColorStop(1, 'rgba(25,28,18,.5)');
    x.fillStyle = dg; x.fillRect(0, 0, w, h);
  }, { aniso: 8 });
}

export function texSign(text, opts = {}) {
  const { w = 1024, h = 180, fg = '#ffbe62', bg = 'rgba(8,10,9,.72)', weight = '', family = 'Russo One', border = null, glow = true, size = 110 } = opts;
  return mkTex(w, h, (x) => {
    if (bg) {
      x.fillStyle = bg; x.fillRect(8, 12, w - 16, h - 24);
      if (border) { x.strokeStyle = border; x.lineWidth = 4; x.strokeRect(12, 16, w - 24, h - 32); }
    }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    const s = fitText(x, text, w * .88, size, weight, family);
    if (glow) { x.shadowColor = fg; x.shadowBlur = 22; }
    x.fillStyle = fg; x.fillText(text, w / 2, h / 2 + 3);
    if (glow) { x.shadowBlur = 0; x.globalAlpha = .5; x.fillStyle = '#fff'; x.fillText(text, w / 2, h / 2 + 3); x.globalAlpha = 1; }
    // потёртости
    const r = mulberry32(text.length * 31 + w);
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(0,0,0,${.15 + r() * .5})`; x.fillRect(r() * w, 10 + r() * (h - 20), 2 + r() * 12, 1 + r() * 3); }
    x.globalCompositeOperation = 'source-over';
  }, { aniso: 8 });
}

export function texSignBoard(lines, opts = {}) {
  const { w = 640, h = 300, bg = '#1d3b55', fg = '#f3ead4', accent = '#ffc15a' } = opts;
  return mkTex(w, h, (x) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.strokeStyle = accent; x.lineWidth = 8; x.strokeRect(10, 10, w - 20, h - 20);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    lines.forEach((ln, i) => {
      const size = ln.size || (i === 0 ? 76 : 52);
      const s = fitText(x, ln.t, w * .86, size, ln.weight || '', ln.family || 'Russo One');
      x.font = `${ln.weight || ''} ${s}px "${ln.family || 'Russo One'}", Impact, sans-serif`;
      x.fillStyle = ln.color || (i === 0 ? accent : fg);
      x.fillText(ln.t, w / 2, h * (ln.y || (lines.length === 1 ? .5 : (i + .7) / (lines.length + .4))));
    });
    const r = mulberry32(5);
    for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(0,0,0,${.1 + r() * .3})`; x.fillRect(r() * w, r() * h, 2 + r() * 14, 2 + r() * 4); }
  }, { aniso: 8 });
}

export function texBusSide() {
  return mkTex(1024, 320, (x, w, h) => {
    const r = mulberry32(101);
    x.fillStyle = '#c99a3d'; x.fillRect(0, 0, w, h);
    // низ и верх
    x.fillStyle = '#d8cfb6'; x.fillRect(0, 0, w, 42);
    x.fillStyle = '#7d5d24'; x.fillRect(0, h - 58, w, 58);
    x.fillStyle = 'rgba(40,28,10,.7)'; x.fillRect(0, h - 20, w, 20);
    // окна-лента
    const n = 7, m = 36, gap = 16, ww = (w - 2 * m - (n - 1) * gap) / n;
    for (let i = 0; i < n; i++) {
      const wx = m + i * (ww + gap), wy = 62, wh = 126;
      x.fillStyle = '#c7c1ae'; x.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
      const g = x.createLinearGradient(wx, wy, wx + ww * .3, wy + wh);
      g.addColorStop(0, '#2c3d44'); g.addColorStop(.5, '#151f24'); g.addColorStop(1, '#0c1215');
      x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
      x.fillStyle = 'rgba(180,205,210,.14)'; x.beginPath(); x.moveTo(wx + ww * .1, wy); x.lineTo(wx + ww * .46, wy); x.lineTo(wx + ww * .1, wy + wh); x.lineTo(wx, wy + wh); x.closePath(); x.fill();
      if (r() < .35) { x.fillStyle = '#070a0b'; x.beginPath(); x.moveTo(wx + ww * .55, wy); x.lineTo(wx + ww, wy); x.lineTo(wx + ww, wy + wh * (.4 + r() * .5)); x.lineTo(wx + ww * .6, wy + wh); x.closePath(); x.fill(); }
      x.strokeStyle = 'rgba(200,195,180,.35)'; x.lineWidth = 2; x.strokeRect(wx, wy, ww, wh);
    }
    // двери
    x.fillStyle = '#b78a32'; x.fillRect(w - 84, 58, 50, 178);
    x.strokeStyle = 'rgba(40,30,15,.6)'; x.lineWidth = 3; x.strokeRect(w - 84, 58, 50, 178); x.beginPath(); x.moveTo(w - 59, 58); x.lineTo(w - 59, 236); x.stroke();
    // маршрут и надпись
    x.fillStyle = '#e9e1ca'; x.fillRect(70, 36, 184, 30);
    x.fillStyle = '#2f2a22'; x.font = '700 23px "Roboto Condensed", Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ПРИПЯТЬ · АВТОПАРК', 162, 52);
    // ржавчина и грязь
    for (let i = 0; i < 45; i++) { const gx = r() * w, gy = 40 + r() * 220; const g = x.createLinearGradient(0, gy, 0, gy + 80); g.addColorStop(0, 'rgba(70,38,14,.45)'); g.addColorStop(1, 'rgba(70,38,14,0)'); x.fillStyle = g; x.fillRect(gx, gy, 4 + r() * 20, 84); }
    for (let i = 0; i < 20; i++) { x.fillStyle = 'rgba(30,50,24,.35)'; x.beginPath(); x.ellipse(r() * w, h - r() * 30, 30 + r() * 60, 6 + r() * 12, 0, 0, 6.28); x.fill(); }
  }, { aniso: 8 });
}

export function texBusFront(back = false) {
  return mkTex(512, 512, (x, w, h) => {
    const r = mulberry32(back ? 303 : 202);
    x.fillStyle = '#c99a3d'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#d8cfb6'; x.fillRect(0, 0, w, 86);
    x.fillStyle = '#6d5120'; x.fillRect(0, h - 86, w, 86);
    // лобовое / заднее стекло
    const wx = 44, wy = 92, ww = w - 88, wh = 210;
    x.fillStyle = '#c7c1ae'; x.fillRect(wx - 8, wy - 8, ww + 16, wh + 16);
    const g = x.createLinearGradient(wx, wy, wx + ww * .3, wy + wh);
    g.addColorStop(0, '#33474f'); g.addColorStop(.5, '#182329'); g.addColorStop(1, '#0b1114');
    x.fillStyle = g; x.fillRect(wx, wy, ww, wh);
    if (!back) {
      x.beginPath(); x.moveTo(wx + ww / 2, wy); x.lineTo(wx + ww / 2, wy + wh); x.lineTo(wx + ww / 2 - 5, wy + wh); x.lineTo(wx + ww / 2 - 5, wy); x.fill();
      x.fillStyle = 'rgba(190,210,215,.16)'; x.beginPath(); x.moveTo(wx + 20, wy); x.lineTo(wx + 120, wy); x.lineTo(wx + 40, wy + wh); x.lineTo(wx, wy + wh); x.closePath(); x.fill();
      // маршрут
      x.fillStyle = '#151716'; x.fillRect(120, 32, w - 240, 46);
      x.fillStyle = '#ffb84d'; x.font = '700 28px "Roboto Condensed", Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('АВТОПАРК · 7', w / 2, 56);
      // фары
      [-1, 1].forEach(s => { x.fillStyle = '#d9d4c3'; x.beginPath(); x.arc(w / 2 + s * 168, h - 150, 30, 0, 6.28); x.fill(); x.fillStyle = '#8d918f'; x.beginPath(); x.arc(w / 2 + s * 168, h - 150, 21, 0, 6.28); x.fill(); });
      x.fillStyle = '#2a2620'; x.fillRect(60, h - 94, w - 120, 26);
    } else {
      x.fillStyle = 'rgba(8,10,11,.85)'; x.beginPath(); x.moveTo(wx, wy + wh); x.lineTo(wx + ww * .42, wy + wh * .3); x.lineTo(wx + ww * .58, wy + wh); x.closePath(); x.fill();
      x.fillStyle = '#8f2f25'; x.fillRect(50, h - 170, 70, 34); x.fillRect(w - 120, h - 170, 70, 34);
      x.fillStyle = '#d9d4c3'; x.fillRect(118, h - 122, 130, 42); x.fillStyle = '#23211d'; x.font = '700 30px "JetBrains Mono", monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('47-19 КХ', 183, h - 101);
    }
    // ржавчина
    for (let i = 0; i < 32; i++) { const gx = r() * w, gy = r() * h; const gg = x.createLinearGradient(0, gy, 0, gy + 110); gg.addColorStop(0, 'rgba(72,38,15,.42)'); gg.addColorStop(1, 'rgba(72,38,15,0)'); x.fillStyle = gg; x.fillRect(gx, gy, 3 + r() * 15, 115); }
    x.fillStyle = 'rgba(25,40,20,.35)'; x.fillRect(0, h - 26, w, 26);
  }, { aniso: 8 });
}

export function texGrassTuft() {
  return mkTex(64, 64, (x, w, h) => {
    const r = mulberry32(909);
    x.clearRect(0, 0, w, h);
    for (let i = 0; i < 22; i++) {
      const bx = 8 + r() * 48, len = 22 + r() * 38, lean = (r() - .5) * 26;
      x.strokeStyle = pickFrom(r, ['#6d7e44', '#7f8c4f', '#586a35', '#8f8a52', '#a09558', '#4c5c2c']);
      x.lineWidth = 1.4 + r() * 1.6; x.lineCap = 'round';
      x.beginPath(); x.moveTo(bx, h); x.quadraticCurveTo(bx + lean * .3, h - len * .6, bx + lean, h - len); x.stroke();
    }
  }, { aniso: 2 });
}

export function texWindowGlow() {
  return mkTex(64, 64, (x, w, h) => {
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,235,190,.7)'); g.addColorStop(1, 'rgba(255,180,80,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
}

export function texFlag(letter) {
  return mkTex(256, 160, (x, w, h) => {
    x.fillStyle = 'rgba(255,255,255,.08)'; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 4; x.strokeRect(5, 5, w - 10, h - 10);
    x.fillStyle = 'rgba(255,255,255,.88)'; x.font = '400 104px "Russo One", Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(letter, w / 2, h / 2 + 6);
    const r = mulberry32(letter.charCodeAt(0));
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 18; i++) { x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(r() * w, r() * h, 3 + r() * 12, 2 + r() * 5); }
    x.globalCompositeOperation = 'source-over';
  });
}

export function texDust() {
  return mkTex(32, 32, (x, w, h) => {
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.4, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
}

export function texBlood() {
  return mkTex(64, 64, (x, w, h) => {
    const r = mulberry32(666);
    const g = x.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(120,8,6,.95)'); g.addColorStop(.6, 'rgba(85,4,3,.6)'); g.addColorStop(1, 'rgba(60,0,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, 6.283); x.fill();
    for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(70,2,2,.7)'; x.beginPath(); x.arc(8 + r() * 48, 8 + r() * 48, 2 + r() * 6, 0, 6.283); x.fill(); }
  });
}
