import * as THREE from 'three';

export function makeCanvasTexture(w, h, draw, { repeatX = 1, repeatY = 1, aniso = 4 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

function rngFrom(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shade(hex, amt) {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, amt);
  return '#' + c.getHexString();
}

function drawWindow(ctx, x, y, w, h, st, rnd, ground) {
  const { frame = '#f0ece2', glassTop = '#6f879b', glassBot = '#2a3b4b', arch = false, litChance = 0.26, sill = true, tallDoor = false } = st;
  const lit = rnd() < litChance;
  const curtain = rnd();
  // recess shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
  // frame
  ctx.fillStyle = frame;
  if (arch) {
    ctx.beginPath();
    ctx.moveTo(x - 2, y + h + 2); ctx.lineTo(x - 2, y + w * 0.5);
    ctx.arc(x + w / 2, y + w * 0.5, w / 2 + 2, Math.PI, 0);
    ctx.lineTo(x + w + 2, y + h + 2); ctx.closePath(); ctx.fill();
  } else ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  // glass
  const pad = Math.max(2, w * 0.055);
  const gx = x + pad, gy = y + pad, gw = w - pad * 2, gh = h - pad * 2;
  let grad;
  if (lit) {
    grad = ctx.createLinearGradient(gx, gy, gx, gy + gh);
    grad.addColorStop(0, '#ffe2a3'); grad.addColorStop(0.55, '#ffc36e'); grad.addColorStop(1, '#d58e42');
  } else {
    grad = ctx.createLinearGradient(gx, gy, gx + gw * 0.4, gy + gh);
    grad.addColorStop(0, glassTop); grad.addColorStop(0.45, '#415e77'); grad.addColorStop(1, glassBot);
  }
  ctx.fillStyle = grad;
  if (arch) {
    ctx.beginPath();
    ctx.moveTo(gx, gy + gh); ctx.lineTo(gx, gy + gw * 0.5);
    ctx.arc(gx + gw / 2, gy + gw * 0.5, gw / 2, Math.PI, 0);
    ctx.lineTo(gx + gw, gy + gh); ctx.closePath(); ctx.fill();
  } else ctx.fillRect(gx, gy, gw, gh);
  // curtains / silhouettes
  if (curtain < 0.32) {
    ctx.fillStyle = lit ? 'rgba(150,90,40,0.45)' : 'rgba(235,230,220,0.55)';
    ctx.fillRect(gx, gy, gw * 0.24, gh);
    ctx.fillRect(gx + gw * 0.76, gy, gw * 0.24, gh);
  } else if (curtain > 0.74 && !lit) {
    ctx.fillStyle = 'rgba(220,215,205,0.25)';
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw * 0.55, gy); ctx.lineTo(gx, gy + gh * 0.7); ctx.fill();
  }
  // mullions
  ctx.fillStyle = frame;
  ctx.fillRect(gx + gw / 2 - Math.max(1, w * 0.022), gy, Math.max(2, w * 0.044), gh);
  if (st.cross !== false) ctx.fillRect(gx, gy + gh * 0.36, gw, Math.max(2, h * 0.028));
  if (tallDoor) {
    ctx.fillStyle = frame;
    ctx.fillRect(gx, gy + gh * 0.58, gw, Math.max(2, h * 0.035));
  }
  if (sill) {
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(x - 5, y + h + 2, w + 10, Math.max(2, h * 0.035));
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fillRect(x - 5, y + h + 5 + Math.max(2, h * 0.035), w + 10, 3);
  }
  // arch keystone
  if (arch) {
    ctx.fillStyle = frame;
    ctx.fillRect(x + w / 2 - 4, y - 7, 8, Math.max(5, w * 0.16));
  }
}

const STYLE_INFO = {
  three: {
    wall: '#c9a16b', trim: '#eadfc7', frame: '#f2ecdf', floorsTint: 0.02,
    drawBase(ctx, x, y, w, h, rnd) {
      // plaster + gentle stains
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, '#d3ad78'); g.addColorStop(1, '#c39a63');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = `rgba(80,55,30,${0.025 + rnd() * 0.03})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 20 + rnd() * 50, 8 + rnd() * 40);
      }
    },
    afterBay(ctx, x, y, w, h, floor, rnd) { /* reserved */ },
  },
  panel: {
    wall: '#b5b2a8', trim: '#d8d5cb', frame: '#e9e7df',
    drawBase(ctx, x, y, w, h, rnd) {
      const tones = ['#bdb9ae', '#b2afa5', '#b9b5a9', '#c1bdb1'];
      ctx.fillStyle = tones[Math.floor(rnd() * tones.length)]; ctx.fillRect(x, y, w, h);
      // concrete streaks
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = `rgba(70,68,62,${0.025 + rnd() * 0.035})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 3 + rnd() * 8, 25 + rnd() * 70);
      }
      ctx.strokeStyle = 'rgba(72,70,64,0.35)'; ctx.lineWidth = 3;
      ctx.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    },
  },
  stalin: {
    wall: '#c69b5d', trim: '#ead9b8', frame: '#f1e8d5',
    drawBase(ctx, x, y, w, h, rnd) {
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, '#d0a769'); g.addColorStop(1, '#bd9054');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = `rgba(90,60,25,${0.025 + rnd() * 0.03})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 15 + rnd() * 40, 6 + rnd() * 30);
      }
    },
  },
  podium: {
    wall: '#514b45', trim: '#7a7068', frame: '#c8b89a',
    drawBase(ctx, x, y, w, h, rnd) {
      ctx.fillStyle = '#57504a'; ctx.fillRect(x, y, w, h);
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = `rgba(${rnd() > 0.5 ? '255,235,200' : '0,0,0'},${0.025 + rnd() * 0.03})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 8 + rnd() * 30, 4 + rnd() * 20);
      }
    },
  },
  glass: {
    wall: '#33495f', trim: '#8ea6bb', frame: '#41566a',
    drawBase(ctx, x, y, w, h, rnd) {
      ctx.fillStyle = '#31465b'; ctx.fillRect(x, y, w, h);
    },
  },
  school: {
    wall: '#bf8b5c', trim: '#f0e4cf', frame: '#f4eee0',
    drawBase(ctx, x, y, w, h, rnd) {
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, '#c99666'); g.addColorStop(1, '#b07d51');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      // warm brick courses
      ctx.fillStyle = 'rgba(84,48,26,0.18)';
      for (let yy = y + 10; yy < y + h; yy += 22) ctx.fillRect(x, yy, w, 2);
      ctx.fillStyle = 'rgba(255,235,205,0.08)';
      for (let yy = y + 12; yy < y + h; yy += 44) ctx.fillRect(x, yy, w, 3);
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = `rgba(70,40,20,${0.02 + rnd() * 0.04})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 24 + rnd() * 50, 10 + rnd() * 30);
      }
    },
  },
  kindergarten: {
    wall: '#e9cfa4', trim: '#fbf2df', frame: '#fff7ea',
    drawBase(ctx, x, y, w, h, rnd) {
      ctx.fillStyle = '#efd6aa'; ctx.fillRect(x, y, w, h);
      // pastel plaster panels with a warm lower band
      ctx.fillStyle = 'rgba(232,150,110,0.28)'; ctx.fillRect(x, y + h - 28, w, 28);
      ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fillRect(x + 6, y + 6, w - 12, h - 34);
      for (let i = 0; i < 2; i++) {
        ctx.fillStyle = `rgba(140,100,60,${0.025 + rnd() * 0.03})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 18 + rnd() * 30, 6 + rnd() * 20);
      }
    },
  },
  hospital: {
    wall: '#e1e7e4', trim: '#f7faf7', frame: '#ffffff',
    drawBase(ctx, x, y, w, h, rnd) {
      ctx.fillStyle = '#e8eeeb'; ctx.fillRect(x, y, w, h);
      // ceramic tile grid + pale blue floor band
      ctx.strokeStyle = 'rgba(150,170,175,0.16)'; ctx.lineWidth = 2;
      for (let yy = y; yy <= y + h; yy += 32) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); }
      for (let xx = x; xx <= x + w; xx += 32) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); }
      ctx.fillStyle = 'rgba(110,160,185,0.2)'; ctx.fillRect(x, y + h - 14, w, 14);
      for (let i = 0; i < 2; i++) {
        ctx.fillStyle = `rgba(90,110,115,${0.02 + rnd() * 0.03})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 10 + rnd() * 24, 18 + rnd() * 40);
      }
    },
  },
  station: {
    wall: '#d9b878', trim: '#f4e6c8', frame: '#fbf2dc',
    drawBase(ctx, x, y, w, h, rnd) {
      const g = ctx.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, '#e2c384'); g.addColorStop(1, '#c9a468');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      // stucco pilasters + mosaic frieze tint
      const px = x + 8;
      const pg = ctx.createLinearGradient(px, 0, px + 18, 0);
      pg.addColorStop(0, 'rgba(255,245,215,0.4)'); pg.addColorStop(1, 'rgba(100,70,30,0.22)');
      ctx.fillStyle = pg; ctx.fillRect(px, y + 6, 18, h - 10);
      ctx.fillStyle = 'rgba(120,70,35,0.12)'; ctx.fillRect(x, y + h - 22, w, 22);
      for (let i = 0; i < 2; i++) {
        ctx.fillStyle = `rgba(90,60,25,${0.02 + rnd() * 0.03})`;
        ctx.fillRect(x + rnd() * w, y + rnd() * h, 18 + rnd() * 36, 6 + rnd() * 22);
      }
    },
  },
};

// Builds one facade texture. `bays` columns × `floors` rows, with a ground-floor entrance in the middle bay if `front`.
export function facadeTexture(style, bays, floors, { front = false, seed = 1, doorBay = null } = {}) {
  const cell = 128;
  const W = bays * cell, H = floors * cell;
  const tex = makeCanvasTexture(W, H, (ctx) => {
    const rnd = rngFrom(seed * 7919 + bays * 131 + floors * 17 + (front ? 3 : 0));
    const info = STYLE_INFO[style] || STYLE_INFO.panel;
    // Base grid of bays/floors. floors row 0 is ground (canvas bottom).
    for (let fy = 0; fy < floors; fy++) {
      for (let bx = 0; bx < bays; bx++) {
        const cx = bx * cell, cy = H - (fy + 1) * cell;
        info.drawBase(ctx, cx, cy, cell, cell, rnd);
        const isGround = fy === 0;
        let winW = 0.46 * cell, winH = 0.54 * cell, wx = cx + (cell - winW) / 2, wy = cy + cell * 0.2;
        const st = {
          frame: info.frame, arch: false, litChance: style === 'glass' ? 0.42 : 0.24,
          glassTop: style === 'glass' ? '#6a8aa8' : '#6d879c', glassBot: style === 'glass' ? '#1d2e42' : '#283847',
        };
        if (style === 'glass') {
          ctx.fillStyle = rnd() < 0.28 ? 'rgba(255,214,150,0.85)' : (rnd() < 0.5 ? '#3e5c79' : '#294159');
          ctx.fillRect(cx + 3, cy + 3, cell - 6, cell - 6);
          const g = ctx.createLinearGradient(cx, cy, cx + cell, cy + cell);
          g.addColorStop(0, 'rgba(160,200,235,0.32)'); g.addColorStop(0.5, 'rgba(20,35,55,0.08)'); g.addColorStop(1, 'rgba(10,20,35,0.35)');
          ctx.fillStyle = g; ctx.fillRect(cx + 3, cy + 3, cell - 6, cell - 6);
          if (rnd() < 0.5) { ctx.fillStyle = 'rgba(10,20,32,0.28)'; ctx.fillRect(cx + 3, cy + cell * 0.55, cell - 6, cell * 0.2); }
          // mullions
          ctx.fillStyle = '#233443'; ctx.fillRect(cx + cell / 2 - 2, cy, 4, cell);
          ctx.fillStyle = '#6f879c'; ctx.fillRect(cx, cy, cell, 4); ctx.fillRect(cx, cy + cell - 4, cell, 4);
          ctx.fillStyle = '#5d7387'; ctx.fillRect(cx, cy + cell * 0.5 - 1.5, cell, 3);
          continue;
        }
        if (style === 'podium') {
          // tall shop windows with warm interior light
          if (isGround) {
            const gx = cx + 14, gy = cy + 22, gw = cell - 28, gh = cell - 44;
            const g = ctx.createLinearGradient(gx, gy, gx, gy + gh);
            g.addColorStop(0, '#ffe0a0'); g.addColorStop(0.5, '#e8a85d'); g.addColorStop(1, '#8c5a33');
            ctx.fillStyle = '#1d1916'; ctx.fillRect(gx - 5, gy - 5, gw + 10, gh + 10);
            ctx.fillStyle = g; ctx.fillRect(gx, gy, gw, gh);
            ctx.fillStyle = 'rgba(40,25,15,0.55)';
            for (let k = 0; k < 3; k++) ctx.fillRect(gx + 8 + rnd() * (gw - 30), gy + gh * 0.45 + rnd() * gh * 0.3, 6, gh * 0.5);
            ctx.fillStyle = info.frame; ctx.fillRect(gx + gw / 2 - 2, gy, 4, gh);
          } else {
            winW = 0.38 * cell; winH = 0.66 * cell; wx = cx + (cell - winW) / 2; wy = cy + 18;
            st.litChance = 0.15; st.sill = false;
            drawWindow(ctx, wx, wy, winW, winH, st, rnd, false);
          }
          continue;
        }
        if (isGround && front && (doorBay === null ? bx === Math.floor(bays / 2) : bx === doorBay)) {
          // entrance door
          const dw = 0.34 * cell, dh = 0.64 * cell, dx = cx + (cell - dw) / 2, dy = cy + cell - dh - 8;
          ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(dx - 7, dy - 7, dw + 14, dh + 10);
          ctx.fillStyle = info.frame; ctx.fillRect(dx - 4, dy - 4, dw + 8, dh + 8);
          const g = ctx.createLinearGradient(0, dy, 0, dy + dh);
          g.addColorStop(0, '#4a3425'); g.addColorStop(1, '#2c1d14');
          ctx.fillStyle = g; ctx.fillRect(dx, dy, dw, dh);
          ctx.fillStyle = '#e6c37a'; ctx.fillRect(dx + dw - 10, dy + dh * 0.52, 4, 4);
          ctx.fillStyle = 'rgba(255,220,160,0.7)'; ctx.fillRect(dx + 5, dy + 6, dw - 10, dh * 0.24);
          // canopy highlight
          ctx.fillStyle = info.trim; ctx.fillRect(cx + 10, cy + 10, cell - 20, 9);
        } else {
          if (style === 'stalin' && isGround) { st.arch = true; winW = 0.42 * cell; winH = 0.6 * cell; wx = cx + (cell - winW) / 2; wy = cy + cell * 0.18; }
          if (style === 'panel') { winW = 0.52 * cell; winH = 0.47 * cell; wx = cx + (cell - winW) / 2; wy = cy + cell * 0.22; st.cross = false; }
          if (style === 'panel' && rnd() < 0.42) {
            // balcony door + window combo
            drawWindow(ctx, cx + cell * 0.2, cy + cell * 0.17, cell * 0.27, cell * 0.61, st, rnd, isGround);
            drawWindow(ctx, cx + cell * 0.53, cy + cell * 0.22, cell * 0.28, cell * 0.46, st, rnd, isGround);
          } else if (style === 'panel' && rnd() < 0.3) {
            // loggia (glazed balcony recess)
            const lx = cx + 16, ly = cy + 20, lw = cell - 32, lh = cell - 40;
            ctx.fillStyle = '#6c6a64'; ctx.fillRect(lx - 4, ly - 4, lw + 8, lh + 8);
            ctx.fillStyle = rnd() < 0.4 ? '#d8b171' : '#38546c'; ctx.fillRect(lx, ly, lw, lh);
            ctx.fillStyle = info.frame;
            ctx.fillRect(lx + lw / 2 - 2, ly, 4, lh); ctx.fillRect(lx, ly + lh * 0.4, lw, 3);
            ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(lx, ly, lw, 4);
          } else if (style === 'stalin' && rnd() < 0.6) {
            // tall balcony door next to main window
            drawWindow(ctx, cx + 18, cy + 18, cell * 0.1, cell * 0.64, st, rnd, isGround);
            drawWindow(ctx, cx + 22 + cell * 0.1, cy + 22, cell * 0.58, cell * 0.5, st, rnd, isGround);
          } else if (style === 'three') {
            // wide sash windows
            drawWindow(ctx, wx, wy, winW, winH, st, rnd, isGround);
          } else {
            drawWindow(ctx, wx, wy, winW, winH, st, rnd, isGround);
          }
        }
      }
    }
    // Horizontal floor expression bands
    if (style === 'three') {
      ctx.fillStyle = 'rgba(242,231,208,0.9)'; ctx.fillRect(0, H - cell - 6, W, 10); ctx.fillRect(0, H - 2 * cell - 3, W, 6);
      ctx.fillStyle = 'rgba(70,45,25,0.16)'; ctx.fillRect(0, H - 8, W, 8);
      // rusticated stone ground floor strips
      ctx.fillStyle = 'rgba(255,245,225,0.13)';
      for (let y = H - cell + 10; y < H; y += 26) ctx.fillRect(0, y, W, 3);
    }
    if (style === 'stalin') {
      // pilasters on bay edges + heavy crowning cornice
      for (let bx = 0; bx <= bays; bx++) {
        const px = Math.min(W - 14, Math.max(0, bx * cell - 8));
        const g = ctx.createLinearGradient(px, 0, px + 16, 0);
        g.addColorStop(0, 'rgba(255,238,200,0.34)'); g.addColorStop(0.5, 'rgba(245,220,170,0.5)'); g.addColorStop(1, 'rgba(80,50,20,0.24)');
        ctx.fillStyle = g; ctx.fillRect(px, 4, 16, H - 16);
      }
      ctx.fillStyle = '#ead8b5'; ctx.fillRect(0, 0, W, 12); ctx.fillStyle = 'rgba(80,50,20,0.3)'; ctx.fillRect(0, 12, W, 6);
      ctx.fillStyle = '#d8c09a'; ctx.fillRect(0, H - cell - 5, W, 8);
    }
    if (style === 'panel') {
      // roof parapet shadow at the top of texture
      ctx.fillStyle = 'rgba(40,38,34,0.35)'; ctx.fillRect(0, 0, W, 5);
    }
  });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function woodPlankTexture(base = '#9b6a3f') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const rnd = rngFrom(19);
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      const c = shade(base, (rnd() - 0.5) * 0.12);
      ctx.fillStyle = c; ctx.fillRect(0, y + 2, w, 21);
      ctx.fillStyle = 'rgba(40,22,10,0.38)'; ctx.fillRect(0, y, w, 3);
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = `rgba(50,28,12,${0.05 + rnd() * 0.08})`;
        ctx.fillRect(rnd() * w, y + 5 + rnd() * 13, 20 + rnd() * 60, 1.5);
      }
      ctx.fillStyle = 'rgba(40,22,10,0.25)'; ctx.fillRect(((y / 24) % 2) * 70 + 30, y, 2, 24);
    }
  }, { repeatX: 1, repeatY: 1 });
}

export function shingleTexture(base = '#7a3f2f') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const rnd = rngFrom(37);
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    const rows = 8, rh = h / rows, cw = w / 8;
    for (let r = 0; r < rows; r++) {
      for (let i = -1; i < 9; i++) {
        const x = i * cw + (r % 2) * cw * 0.5, y = r * rh;
        ctx.fillStyle = shade(base, (rnd() - 0.5) * 0.11);
        ctx.fillRect(x + 1, y + 1, cw - 2, rh - 2);
        ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(x, y + rh - 2.5, cw, 2.5);
        ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x + 1, y + 1, cw - 2, 2);
      }
    }
  }, { repeatX: 2.2, repeatY: 2.2 });
}

export function concreteTexture(base = '#9b9b95') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const rnd = rngFrom(53);
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rnd() * 0.04})`;
      ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, 8 + rnd() * 32, 0, 7); ctx.fill();
    }
  }, { repeatX: 2, repeatY: 2 });
}

export function brickTexture(base = '#9c4f3a') {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const rnd = rngFrom(71);
    ctx.fillStyle = '#c9b8a4'; ctx.fillRect(0, 0, w, h);
    const bh = 16, bw = 38;
    for (let r = 0; r < 16; r++) {
      for (let i = -1; i < 8; i++) {
        const x = i * bw + (r % 2) * bw * 0.5, y = r * bh;
        ctx.fillStyle = shade(base, (rnd() - 0.5) * 0.12);
        ctx.fillRect(x + 1.5, y + 1.5, bw - 3, bh - 3);
      }
    }
  }, { repeatX: 2, repeatY: 2 });
}

export function signTexture(text, { bg = '#1e6fb8', fg = '#ffffff', sub = '', round = false, border = '#ffffff', width = 256, height = 128, decor = null } = {}) {
  const tex = makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = bg;
    if (round) { ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(w, h) / 2 - 4, 0, 7); ctx.fill(); }
    else { ctx.fillRect(0, 0, w, h); }
    if (border) {
      ctx.strokeStyle = border; ctx.lineWidth = Math.max(4, h * 0.05);
      if (round) { ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(w, h) / 2 - 12, 0, 7); ctx.stroke(); }
      else ctx.strokeRect(7, 7, w - 14, h - 14);
    }
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (sub) {
      ctx.font = `800 ${h * 0.42}px "Arial Black", Arial, sans-serif`;
      ctx.fillText(text, w / 2, h * 0.42);
      ctx.font = `700 ${h * 0.22}px Arial, sans-serif`;
      ctx.fillText(sub, w / 2, h * 0.76);
    } else {
      ctx.font = `900 ${h * (text.length > 3 ? 0.44 : 0.62)}px "Arial Black", Arial, sans-serif`;
      ctx.fillText(text, w / 2, h * 0.53);
    }
    if (typeof decor === 'function') decor(ctx, w, h);
  });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
