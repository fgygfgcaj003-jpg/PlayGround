import * as THREE from 'three';
import { PartBuilder, MAT } from '../trains/parts.js';
import { mulberry32, hash2i, clamp, lerp, smoothstep, valueNoise2 } from '../core/utils.js';

function textTexture(text, opts = {}) {
  const w = opts.w || 512, h = opts.h || 128;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = opts.bg || '#10233a';
  ctx.fillRect(0, 0, w, h);
  if (opts.border !== false) {
    ctx.strokeStyle = opts.borderColor || 'rgba(255,255,255,0.55)';
    ctx.lineWidth = Math.max(3, h * 0.045);
    ctx.strokeRect(4, 4, w - 8, h - 8);
  }
  ctx.fillStyle = opts.color || '#f2f5f8';
  const fs = Math.floor(h * (opts.fontScale || 0.56));
  ctx.font = `${opts.weight || 'bold'} ${fs}px Arial, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + (opts.dy || 0));
  if (opts.sub) {
    ctx.font = `bold ${Math.floor(h * 0.17)}px Arial`;
    ctx.fillStyle = opts.subColor || '#f2c65a';
    ctx.fillText(opts.sub, w / 2, h * 0.86);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let personGeoCache = null;
function personGeometry(jacket) {
  const b = new PartBuilder();
  b.box(0.17, 0.78, 0.2, -0.11, 0.39, 0, 0x262b35);
  b.box(0.17, 0.78, 0.2, 0.11, 0.39, 0, 0x262b35);
  b.box(0.47, 0.64, 0.28, 0, 1.08, 0, jacket);
  b.box(0.12, 0.56, 0.17, -0.31, 1.04, 0, jacket);
  b.box(0.12, 0.56, 0.17, 0.31, 1.04, 0, jacket);
  b.box(0.2, 0.12, 0.22, 0, 1.42, 0, 0xd9a987);
  b.sphere(0.145, 0, 1.6, 0, 0xe0b090);
  b.box(0.3, 0.09, 0.32, 0, 1.71, 0, 0x2b2f38);
  return b.build(MAT.matte).geometry;
}

function makeStationPlan(def, index, line) {
  return {
    def, index,
    length: def.tier === 1 ? 520 : def.tier === 2 ? 380 : def.tier === 3 ? 260 : 160,
  };
}

function buildStation(def, index, line, quality) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const em = new PartBuilder(); // emissive-ish glass/lights
  const canvasMats = [];
  const lights = [];
  const L = def.tier === 1 ? 520 : def.tier === 2 ? 380 : def.tier === 3 ? 260 : 160;
  const half = L / 2;
  const tier = def.tier;
  const wallCol = tier <= 2 ? 0xd8d2c4 : 0xcfc9ba;
  const roofCol = tier === 1 ? 0x7a2a2a : tier === 2 ? 0x566b78 : 0x77706a;

  // ---------- platforms ----------
  const platW = 5.4;
  const px = 4.95 + platW / 2;
  b.box(platW, 0.32, L, px, 0.16, 0, 0x9a9a94);
  b.box(platW - 0.2, 0.08, L - 0.4, px, 0.34, 0, 0xa9a9a2);
  // yellow safety line
  b.box(0.28, 0.02, L - 2, 5.35, 0.39, 0, 0xe8c23a);
  // platform ends ramp
  for (const sz of [-1, 1]) {
    b.box(platW, 0.32, 6, px, 0.02, sz * (half + 2.8), 0x8f8f89, sz * 0.12, 0, 0);
  }
  if (tier <= 2) {
    // second side platform across the tracks
    b.box(platW, 0.32, L, -(4.95 + platW / 2), 0.16, 0, 0x9a9a94);
    b.box(platW - 0.2, 0.08, L - 0.4, -(4.95 + platW / 2), 0.34, 0, 0xa9a9a2);
    b.box(0.28, 0.02, L - 2, -5.35, 0.39, 0, 0xe8c23a);
  }

  // ---------- canopy ----------
  if (tier <= 2) {
    const cLen = L * (tier === 1 ? 0.62 : 0.42);
    const nCols = Math.max(3, Math.round(cLen / 26));
    for (let i = 0; i <= nCols; i++) {
      const z = -cLen / 2 + (i / nCols) * cLen;
      b.cyl(0.14, 0.16, 3.9, 8, px + 1.2, 2.3, z, 0x6b7278);
      b.box(0.12, 0.12, 2.4, px + 0.2, 4.1, z, 0x6b7278);
    }
    b.box(platW + 0.4, 0.16, cLen + 2, px, 4.28, 0, 0x7b838a);
    b.box(platW + 0.45, 0.1, cLen + 2.1, px, 4.2, 0, 0x39434c);
    const lampN = Math.max(2, Math.round(cLen / 24));
    for (let i = 0; i < lampN; i++) {
      const z = -cLen / 2 + (i + 0.5) * (cLen / lampN);
      const m = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffeec4, emissiveIntensity: 1.6 });
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.24), m);
      l.position.set(px, 4.1, z);
      group.add(l);
      lights.push(m);
    }
  }

  // ---------- lighting masts along platform ----------
  const mastEvery = tier <= 2 ? 42 : 60;
  for (let z = -half + 14; z <= half - 14; z += mastEvery) {
    b.cyl(0.08, 0.11, 7.2, 6, px + 2.1, 3.6, z, 0x6c7379);
    b.box(0.1, 0.1, 1.4, px + 1.5, 7.1, z, 0x6c7379);
    const m = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffeec4, emissiveIntensity: 1.4 });
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 0.3), m);
    l.position.set(px + 0.85, 7.05, z);
    group.add(l);
    lights.push(m);
  }

  // ---------- station building ----------
  const bx = tier === 1 ? 27 : tier === 2 ? 23 : tier === 3 ? 19 : 15.5;
  let bz = tier === 4 ? 0 : 18;
  let bw, bd, bh;
  if (tier === 1) { bw = 18; bd = 84; bh = 15; bz = 22; }
  else if (tier === 2) { bw = 14; bd = 46; bh = 11; bz = 14; }
  else if (tier === 3) { bw = 10; bd = 22; bh = 7; bz = 6; }
  else { bw = 6; bd = 11; bh = 4; bz = 0; }
  // main block
  b.box(bw, bh, bd, bx + bw / 2, bh / 2, bz, wallCol);
  // base
  b.box(bw + 0.5, 0.8, bd + 0.5, bx + bw / 2, 0.4, bz, 0x8a8780);
  // roof
  if (tier <= 2) {
    const rb = new PartBuilder();
    rb.box(bw + 1.2, 0.5, bd + 1.2, bx + bw / 2, bh + 0.25, bz, roofCol);
    rb.box(bw * 0.72, 0.9, bd * 0.72, bx + bw / 2, bh + 0.7, bz, roofCol);
    const rm = rb.build(MAT.matte);
    group.add(rm);
  } else {
    b.box(bw + 1.1, 0.45, bd + 1.1, bx + bw / 2, bh + 0.22, bz, roofCol);
  }
  // facade windows + entrance toward platform (x = bx side)
  const floors = tier === 1 ? 3 : tier === 2 ? 2 : 1;
  const winRows = tier === 1 ? [4.2, 8.0, 11.6] : tier === 2 ? [4.0, 7.6] : [4.0];
  const nWinZ = Math.max(2, Math.floor(bd / 6));
  for (const wy of winRows) {
    for (let i = 0; i < nWinZ; i++) {
      const z = bz - bd / 2 + 3 + i * ((bd - 6) / Math.max(1, nWinZ - 1));
      if (Math.abs(z - bz) < 3.2 && wy < 5) continue; // entrance space
      em.box(0.1, 2.2, 2.8, bx - 0.02, wy, z, 0x0a1620);
      b.box(0.16, 2.5, 3.1, bx + 0.02, wy, z, 0x8f8b81);
    }
    // side windows (front/back)
    for (const s of [-1, 1]) {
      for (let i = 0; i < Math.max(1, Math.floor(bw / 5)); i++) {
        const x = bx + bw / 2 - 3 + i * ((bw - 4) / Math.max(1, Math.floor(bw / 5) - 1));
        em.box(0.08, 2.0, 2.2, x, wy, bz + s * (bd / 2 + 0.02), 0x0a1620);
      }
    }
  }
  // entrance portal + canopy
  if (tier <= 3) {
    b.box(0.5, 4.2, 6.2, bx - 0.2, 2.1, bz, 0x2f383f);
    em.box(0.1, 3.2, 4.0, bx - 0.5, 1.9, bz, 0x0d1c27);
    b.box(3.6, 0.22, 8.0, bx - 1.6, 4.5, bz, roofCol);
    for (const sz of [-1, 1]) b.cyl(0.13, 0.13, 4.1, 8, bx - 3.0, 2.05, bz + sz * 3.4, 0x6b7278);
  }
  // station name on facade
  const nameTex = textTexture(def.name.toUpperCase(), { w: 1024, h: 160, bg: '#132b44', fontScale: 0.6 });
  const nameMat = new THREE.MeshBasicMaterial({ map: nameTex });
  canvasMats.push(nameMat);
  const namePlate = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(bd * 0.62, 16), Math.min(bd * 0.62, 16) * 0.156), nameMat);
  namePlate.position.set(bx - 0.08, bh - 2.0, bz);
  namePlate.rotation.y = -Math.PI / 2;
  group.add(namePlate);
  // clock on facade
  const clockMat = new THREE.MeshBasicMaterial({ map: textTexture('12:00', { w: 256, h: 256, bg: '#0e151c', fontScale: 0.44, borderColor: '#d8c27a' }) });
  const clockMesh = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), clockMat);
  clockMesh.position.set(bx - 0.1, bh - 4.6, bz);
  clockMesh.rotation.y = -Math.PI / 2;
  group.add(clockMesh);
  group.userData.clockMat = clockMat;

  // ---------- platform signs ----------
  const makeSign = (z, sub) => {
    const tex = textTexture(def.name.toUpperCase(), { w: 1024, h: 120, bg: '#0f2740', sub, fontScale: 0.56 });
    const mat = new THREE.MeshBasicMaterial({ map: tex });
    canvasMats.push(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.47), mat);
    m.position.set(px + 1.5, 2.6, z);
    m.rotation.y = 0;
    group.add(m);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 0.47), mat);
    back.position.set(px + 1.5, 2.6, z - 0.02);
    back.rotation.y = Math.PI;
    group.add(back);
    b.cyl(0.05, 0.05, 2.4, 6, px - 0.35, 1.5, z, 0x5a6168);
    b.cyl(0.05, 0.05, 2.4, 6, px + 3.35, 1.5, z, 0x5a6168);
  };
  makeSign(-half * 0.55, null);
  makeSign(half * 0.55, null);

  // timetable board
  if (tier <= 3) {
    const tt = new THREE.MeshBasicMaterial({ map: textTexture('РАСПИСАНИЕ', { w: 512, h: 320, bg: '#08131c', color: '#9fe0ff', fontScale: 0.12, borderColor: '#2a6a8a', sub: 'МОСКВА · МУРМАНСК' }) });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4), tt);
    board.position.set(px + 1.3, 2.0, bz + 8);
    board.rotation.y = -0.4;
    group.add(board);
    b.box(2.4, 1.5, 0.12, px + 1.1, 2.0, bz + 8.1, 0x1a2026, 0, -0.4, 0);
    b.cyl(0.06, 0.06, 2.2, 6, px + 1.5, 1.1, bz + 8.3, 0x555c63);
  }

  // benches
  for (let z = -half * 0.7; z <= half * 0.7; z += 48) {
    b.box(0.5, 0.1, 2.0, px + 2.2, 0.85, z, 0x5a4634);
    b.box(0.1, 0.55, 2.0, px + 2.42, 1.13, z, 0x5a4634);
    b.box(0.08, 0.45, 0.08, px + 2.2, 0.62, z - 0.8, 0x2f3438);
    b.box(0.08, 0.45, 0.08, px + 2.2, 0.62, z + 0.8, 0x2f3438);
  }

  // footbridge for the largest stations
  if (tier === 1) {
    const fz = -L * 0.22;
    b.box(28, 0.3, 3.2, 0, 7.4, fz, 0x6f777e);
    for (const sx of [-1, 1]) b.box(28, 0.95, 0.08, 0, 8.0, fz + sx * 1.55, 0x8a9299);
    // stairs toward platform
    for (let i = 0; i < 12; i++) {
      b.box(3.0, 0.2, 0.45, 8.2, 7.35 - i * 0.58, fz + 2.0 + i * 0.42, 0x777f86);
    }
    b.box(3.4, 0.25, 3.6, 8.2, 7.35, fz, 0x6f777e);
  }

  // ---------- people ----------
  const people = [];
  let pplMesh1 = null, pplMesh2 = null;
  if (tier <= 3) {
    const geoA = personGeometry(0x3b5a86);
    const geoB = personGeometry(0x7a3b3b);
    const nA = tier === 1 ? 18 : tier === 2 ? 12 : 7;
    const nB = tier === 1 ? 12 : tier === 2 ? 8 : 5;
    pplMesh1 = new THREE.InstancedMesh(geoA, MAT.matte, nA);
    pplMesh2 = new THREE.InstancedMesh(geoB, MAT.matte, nB);
    pplMesh1.frustumCulled = false; pplMesh2.frustumCulled = false;
    pplMesh1.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    pplMesh2.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const rnd = mulberry32(1000 + index * 37);
    const addPeople = (mesh, n) => {
      for (let i = 0; i < n; i++) {
        const along = (rnd() * 2 - 1) * (half - 22);
        const across = px + (rnd() * 2 - 1) * 1.9;
        const p = {
          x: px + (rnd() * 2 - 1) * 2.2, z: along, tx: px + (rnd() * 2 - 1) * 2.2, tz: along,
          speed: 0.5 + rnd() * 0.7, phase: rnd() * 6.28, wait: rnd() * 4, walk: rnd() > 0.35,
          visible: true, scale: 0.9 + rnd() * 0.18,
        };
        people.push({ inst: mesh, i, p });
      }
    };
    addPeople(pplMesh1, nA); addPeople(pplMesh2, nB);
    group.add(pplMesh1, pplMesh2);
    // instance colours
    const c = new THREE.Color();
    for (let i = 0; i < nA; i++) { c.setHSL(0.55 + rnd() * 0.12, 0.25 + rnd() * 0.25, 0.45 + rnd() * 0.3); pplMesh1.setColorAt(i, c); }
    for (let i = 0; i < nB; i++) { c.setHSL(0.02 + rnd() * 0.1, 0.25 + rnd() * 0.25, 0.42 + rnd() * 0.3); pplMesh2.setColorAt(i, c); }
    if (pplMesh1.instanceColor) pplMesh1.instanceColor.needsUpdate = true;
    if (pplMesh2.instanceColor) pplMesh2.instanceColor.needsUpdate = true;
  }

  const body = b.build(MAT.matte);
  group.add(body);
  const glass = em.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.1, metalness: 0.4, emissive: 0x16324a, emissiveIntensity: 0.6 }));
  group.add(glass);

  // night point light for larger stations
  let pointLight = null;
  if (tier <= 2) {
    pointLight = new THREE.PointLight(0xffe7b8, 0, 70, 1.5);
    pointLight.position.set(px, 6.5, 0);
    pointLight.visible = false;
    group.add(pointLight);
  }

  group.userData = {
    def, index, length: L, people, lights, pointLight, canvasMats, clockMat, tier,
    platformX: px, platformHalf: half,
    updatePeople(dt, boarding) {
      if (!people.length) return;
      const dummy = new THREE.Object3D();
      for (const { inst, i, p } of people) {
        if (!p.visible) { dummy.scale.set(0.001, 0.001, 0.001); dummy.position.set(0, -50, 0); dummy.updateMatrix(); inst.setMatrixAt(i, dummy.matrix); continue; }
        const dx = p.tx - p.x, dz = p.tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.25) {
          p.wait -= dt;
          if (p.wait <= 0) {
            // choose new target on the platform
            const zmax = half - 18;
            if (boarding && Math.random() < 0.55) {
              // move toward the train doors
              p.tx = 5.5; p.tz = clamp(p.z + (Math.random() * 2 - 1) * 40, -zmax, zmax);
              p.boarding = true;
            } else {
              p.tx = px + (Math.random() * 2 - 1) * 2.0;
              p.tz = clamp(p.z + (Math.random() * 2 - 1) * 60, -zmax, zmax);
              p.boarding = false;
            }
            p.walk = Math.random() > 0.3;
            p.wait = p.walk ? 0 : 2 + Math.random() * 5;
            p.speed = 0.5 + Math.random() * 0.8;
          }
        } else if (p.walk) {
          const v = p.speed * dt;
          p.x += dx / d * v; p.z += dz / d * v;
          p.phase += dt * p.speed * 5.5;
          if (p.boarding && d < 0.5) { p.visible = false; p.wait = 4 + Math.random() * 12; }
        }
        dummy.position.set(p.x, 0.4 + Math.abs(Math.sin(p.phase)) * 0.035, p.z);
        dummy.rotation.set(0, d > 0.1 ? Math.atan2(dx, dz) : 0, Math.sin(p.phase) * 0.025);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      for (const m of [pplMesh1, pplMesh2]) if (m) m.instanceMatrix.needsUpdate = true;
    },
  };
  return group;
}

// ---------- settlements ----------
function buildSettlement(st, line, terrain, quality) {
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glassB = new PartBuilder();
  const rnd = mulberry32(Math.abs(st.name.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7)) % 100000 + 13);
  const count = { low: 10, medium: 20, high: 30, ultra: 42 }[quality] || 20;
  const total = Math.round(count * (st.type === 'city' ? 1.6 : 1) * st.density + 4);
  const radius = st.radius;

  const near = line.nearest(st.wx, st.wz, 12);
  // direction from settlement centre away from the track
  const p = line.sample(near.s, {});
  const rx = -p.tz, rz = p.tx;
  const side = 1;

  for (let i = 0; i < total; i++) {
    const ang = rnd() * Math.PI * 2;
    const rad = 70 + Math.pow(rnd(), 0.6) * radius;
    const x = st.wx + Math.cos(ang) * rad;
    const z = st.wz + Math.sin(ang) * rad;
    const trackNear = line.nearest(x, z, 3);
    if (trackNear.dist < 70) continue;
    const h = terrain.heightAt(x, z);
    if (h < 2) continue;
    const kindR = rnd();
    const rot = rnd() * Math.PI * 2;
    const cs = Math.cos(rot), sn = Math.sin(rot);
    const place = (w, hh, d, ox, oz, y0, col) => {
      b.box(w, hh, d, x + (ox * cs + oz * sn), h + y0 + hh / 2, z + (-ox * sn + oz * cs), col, 0, rot, 0);
    };
    const roof = (w, hh, d, ox, oz, y0, col) => {
      // simple gabled roof using two sloped boxes
      const ry = h + y0 + hh;
      const ang = 0.5;
      b.box(w + 0.6, 0.18, d * 0.56, x + (ox * cs + oz * sn) - sn * 0 + cs * 0, ry + 0.9, z, col, 0, rot, 0);
      // Actually two halves: local x offset rotated
      const offX = (w + 0.6) / 4;
      b.box(w * 0.56, 0.18, d + 0.6, x + (ox * cs + oz * sn) + cs * offX, ry + 0.8, z + (-ox * sn + oz * cs) - sn * offX, col, 0, rot, 0.5);
      b.box(w * 0.56, 0.18, d + 0.6, x + (ox * cs + oz * sn) - cs * offX, ry + 0.8, z + (-ox * sn + oz * cs) + sn * offX, col, 0, rot, -0.5);
    };

    if (st.type === 'city' && kindR < 0.32) {
      // Soviet panel block
      const floors = 5 + Math.floor(rnd() * 4);
      const fh = 2.9;
      const w = 14 + rnd() * 8, d = 34 + rnd() * 14, hh = floors * fh;
      const cols = [0xa7a39a, 0xb8b3a8, 0x9aa0a4, 0xb9a898][Math.floor(rnd() * 4)];
      place(w, hh, d, 0, 0, 0, cols);
      place(w + 0.3, 0.5, d + 0.3, 0, 0, hh, 0x5d6266);
      // windows grid
      const rows = floors, nCols = Math.floor(d / 3.4);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < nCols; c++) {
          const oz = -d / 2 + 2 + c * ((d - 4) / Math.max(1, nCols - 1));
          const wy = h + 1.9 + r * fh;
          for (const sx of [-1, 1]) {
            const oxx = sx * (w / 2 + 0.03);
            glassB.box(0.08, 1.25, 1.35, x + (oxx * cs + oz * sn), wy, z + (-oxx * sn + oz * cs), 0x0a151d, 0, rot, 0);
          }
        }
      }
    } else if (st.type === 'city' && kindR < 0.52) {
      // modern block
      const floors = 8 + Math.floor(rnd() * 9);
      const fh = 3.0;
      const w = 18 + rnd() * 8, d = 22 + rnd() * 12, hh = floors * fh;
      const cols = [0x8f979e, 0xa4adb4, 0x7d868f, 0xb2b6b8][Math.floor(rnd() * 4)];
      place(w, hh, d, 0, 0, 0, cols);
      place(w + 0.4, 0.6, d + 0.4, 0, 0, hh, 0x4a5056);
      for (let r = 0; r < floors; r++) {
        for (const sx of [-1, 1]) {
          glassB.box(0.08, 1.7, d - 2.4, x + (sx * (w / 2 + 0.03) * cs), h + 2 + r * fh, z + (-sx * (w / 2 + 0.03) * sn), 0x0c1a24, 0, rot, 0);
        }
      }
    } else if (kindR < 0.82) {
      // wooden / dacha house
      const w = 7 + rnd() * 4, d = 8 + rnd() * 5, hh = 2.8 + rnd() * 1.2;
      const cols = [0x7a5c40, 0x8a6a4a, 0x6b5038, 0x927a5c, 0x7d6a55][Math.floor(rnd() * 5)];
      place(w, hh, d, 0, 0, 0, cols);
      roof(w, hh, d, 0, 0, 0, [0x5a3b2f, 0x4a4038, 0x6b3b32, 0x4b5560][Math.floor(rnd() * 4)]);
      // windows
      for (const sx of [-1, 1]) {
        const oxx = sx * (w / 2 + 0.03);
        glassB.box(0.08, 1.1, 1.2, x + (oxx * cs + 0.0 * sn), h + 1.7, z + (-oxx * sn), 0x22303a, 0, rot, 0);
      }
    } else if (st.type === 'city' && kindR < 0.92) {
      // industrial hall
      const w = 20 + rnd() * 16, d = 34 + rnd() * 20, hh = 9 + rnd() * 5;
      place(w, hh, d, 0, 0, 0, 0x8b8f92);
      place(w + 0.5, 0.7, d + 0.5, 0, 0, hh, 0x5a6168);
      // sawtooth-ish roof vents
      for (let k = -1; k <= 1; k++) place(w * 0.5, 1.4, 3, k * w * 0.28, 0, hh + 0.4, 0x6a7076);
      // chimney
      b.cyl(1.0, 1.5, 26, 10, x + 6, h + 13, z + 5, 0x9a9a94);
    } else {
      // small shed / garage
      const w = 4 + rnd() * 3, d = 6 + rnd() * 3, hh = 2.4 + rnd() * 0.6;
      place(w, hh, d, 0, 0, 0, [0x7a766e, 0x6a6f73, 0x8a7a68][Math.floor(rnd() * 3)]);
      place(w + 0.4, 0.2, d + 0.4, 0, 0, hh, 0x4a4f55);
    }
  }

  // road strip from the station side toward the settlement
  const rm = b.build(MAT.matte);
  group.add(rm);
  if (glassB.geos.length) {
    const gm = glassB.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.5, emissive: 0x0e2233, emissiveIntensity: 0.35 }));
    group.add(gm);
  }
  return group;
}

export class StationManager {
  constructor(scene, line, terrain, quality = 'medium') {
    this.scene = scene; this.line = line; this.terrain = terrain; this.quality = quality;
    this.stations = new Map();
    this.settlements = new Map();
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.lastUpdateS = 1e9;
    this.night = false;
  }

  setNight(night) {
    this.night = night;
    for (const g of this.stations.values()) {
      const ud = g.userData;
      for (const m of ud.lights) m.emissiveIntensity = night ? 3.6 : 0.8;
      if (ud.pointLight) { ud.pointLight.visible = !!night; ud.pointLight.intensity = night ? 40 : 0; }
      if (ud.glassMat) ud.glassMat.emissiveIntensity = night ? 0.9 : 0.25;
    }
  }

  _makeStationGroup(st) {
    const g = buildStation(st.def, st.index, this.line, this.quality);
    const p = this.line.sample(st.s, {});
    g.position.set(p.x, p.y, p.z);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    g.updateMatrixWorld(true);
    g.userData.station = st;
    const glass = g.children.find(c => c.material && c.material.emissive && c.material.vertexColors && c.material.roughness === 0.1);
    if (glass) g.userData.glassMat = glass.material;
    return g;
  }

  _makeSettlementGroup(st) {
    const g = buildSettlement(st, this.line, this.terrain, this.quality);
    g.userData.settlement = st;
    return g;
  }

  update(playerS, dt, boardingStationId = null) {
    // stations
    for (const [id, g] of this.stations) {
      const st = g.userData.station;
      if (Math.abs(st.s - playerS) > 3200) {
        this.group.remove(g);
        g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) { o.material.map.dispose(); o.material.dispose(); } });
        this.stations.delete(id);
      }
    }
    for (const st of this.line.stations) {
      if (Math.abs(st.s - playerS) < 3000 && !this.stations.has(st.def.id)) {
        const g = this._makeStationGroup(st);
        this.group.add(g);
        this.stations.set(st.def.id, g);
        if (this.night) {
          const ud = g.userData;
          for (const m of ud.lights) m.emissiveIntensity = 3.6;
          if (ud.pointLight) { ud.pointLight.visible = true; ud.pointLight.intensity = 40; }
          if (ud.glassMat) ud.glassMat.emissiveIntensity = 0.9;
        }
      }
    }
    for (const [id, g] of this.stations) {
      const st = g.userData.station;
      const dist = Math.abs(st.s - playerS);
      if (dist < 900 && g.userData.people) {
        g.userData.updatePeople(dt, boardingStationId === id);
        g.visible = true;
      } else {
        g.visible = dist < 3000;
      }
    }

    // settlements
    for (const [id, g] of this.settlements) {
      const st = g.userData.settlement;
      if (Math.abs(st.s - playerS) > 4200) {
        this.group.remove(g);
        g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
        this.settlements.delete(id);
      }
    }
    for (const st of this.line.settlements) {
      if (Math.abs(st.s - playerS) < 3800 && !this.settlements.has(st.name)) {
        const g = this._makeSettlementGroup(st);
        this.group.add(g);
        this.settlements.set(st.name, g);
      }
    }
  }
}
