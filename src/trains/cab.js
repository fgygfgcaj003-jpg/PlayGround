import * as THREE from 'three';
import { PartBuilder, MAT } from '../trains/parts.js';

const GAUGE = 160;

function makeGauge(label, max, unit, color = '#e8eef4', accent = '#e01f2d') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = GAUGE;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: false });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.135, 24), mat);
  let last = -1;

  function draw(value) {
    value = Math.max(0, Math.min(max, value));
    if (Math.abs(value - last) < max * 0.002) return;
    last = value;
    const c = GAUGE / 2;
    const r = c - 12;
    ctx.clearRect(0, 0, GAUGE, GAUGE);
    ctx.fillStyle = '#0c1116';
    ctx.beginPath(); ctx.arc(c, c, r + 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#39424c'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.fillStyle = '#12181f'; ctx.fill();
    // ticks
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      const inner = i % 5 === 0 ? r - 18 : r - 11;
      ctx.strokeStyle = i >= 8 ? accent : '#9aa5b0';
      ctx.lineWidth = i % 5 === 0 ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(c + Math.cos(a) * inner, c + Math.sin(a) * inner);
      ctx.lineTo(c + Math.cos(a) * (r - 2), c + Math.sin(a) * (r - 2));
      ctx.stroke();
    }
    // numbers
    ctx.fillStyle = '#c9d3dc';
    ctx.font = 'bold 15px Arial';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i <= 10; i += 2) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      ctx.fillText(String(Math.round(max * i / 10)), c + Math.cos(a) * (r - 33), c + Math.sin(a) * (r - 33));
    }
    // needle
    const a = Math.PI * 0.75 + (value / max) * Math.PI * 1.5;
    ctx.strokeStyle = '#ff5a4a';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ff5a4a'; ctx.shadowBlur = 8;
    ctx.beginPath(); ctx.moveTo(c - Math.cos(a) * 8, c - Math.sin(a) * 8);
    ctx.lineTo(c + Math.cos(a) * (r - 22), c + Math.sin(a) * (r - 22)); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.arc(c, c, 7, 0, Math.PI * 2); ctx.fillStyle = '#d8e0e8'; ctx.fill();
    // label + value
    ctx.fillStyle = color;
    ctx.font = 'bold 12px Arial';
    ctx.fillText(label, c, c + 34);
    ctx.fillStyle = '#f2c65a';
    ctx.font = 'bold 17px Arial';
    ctx.fillText(String(Math.round(value)), c, c + 55);
    ctx.fillStyle = '#7b8794';
    ctx.font = '9px Arial';
    ctx.fillText(unit, c, c + 70);
    tex.needsUpdate = true;
  }
  draw(0);
  return { mesh, draw };
}

function makeScreen(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.28), mat);
  let last = '';
  function draw(state) {
    const key = JSON.stringify(state);
    if (key === last) return;
    last = key;
    ctx.fillStyle = '#050b10'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1e3b4a'; ctx.lineWidth = 3; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#7fd7ff'; ctx.font = 'bold 22px monospace';
    ctx.fillText('МАШИНИСТ · ' + (state.loco || ''), 22, 38);
    ctx.fillStyle = '#dff3ff'; ctx.font = 'bold 78px monospace';
    ctx.fillText(String(Math.round(state.speed || 0)).padStart(3, ' '), 22, 128);
    ctx.fillStyle = '#7fd7ff'; ctx.font = 'bold 20px monospace';
    ctx.fillText('км/ч', 200, 124);
    ctx.font = '18px monospace';
    ctx.fillStyle = state.signal === 'red' ? '#ff5a5a' : state.signal === 'yellow' ? '#ffc94a' : '#5aff9a';
    ctx.fillText('СИГНАЛ: ' + (state.signal === 'red' ? 'КРАСНЫЙ' : state.signal === 'yellow' ? 'ЖЁЛТЫЙ' : 'ЗЕЛЁНЫЙ'), 300, 58);
    ctx.fillStyle = '#9fb4c4';
    ctx.fillText('СЛЕД.: ' + (state.next || '—'), 22, 178);
    ctx.fillText('ДО СТ.: ' + (state.dist || '—'), 22, 208);
    ctx.fillStyle = '#f2c65a';
    ctx.fillText('ТЯГА ' + Math.round((state.throttle || 0) * 100) + '%', 300, 178);
    ctx.fillText('ТОРМ ' + Math.round((state.brake || 0) * 100) + '%', 300, 208);
    ctx.fillStyle = '#55707f';
    ctx.font = '16px monospace';
    ctx.fillText(state.clock || '', 22, 238);
    ctx.textAlign = 'right';
    ctx.fillText(state.km || '', w - 22, 238);
    ctx.textAlign = 'left';
    tex.needsUpdate = true;
  }
  return { mesh, draw };
}

function makeCanvasTexture(text, w = 256, h = 64, color = '#e8eef4', bg = 'transparent') {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (bg !== 'transparent') { ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); }
  ctx.fillStyle = color;
  ctx.font = `bold ${Math.floor(h * 0.55)}px Arial`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const SCHEMES = {
  ep1m: { wall: 0x4a3c36, console: 0x2b2420, dash: 0x3a302b, floor: 0x24201d, seat: 0x3a2a24, trim: 0x8b7a63, lever: 0xd9d2c4 },
  vl80: { wall: 0x9c9c8c, console: 0x3a3f35, dash: 0x4a4c40, floor: 0x2b2b26, seat: 0x4a3a2c, trim: 0xb0aa92, lever: 0xe0d8c8 },
  es5k: { wall: 0x3c4249, console: 0x22272c, dash: 0x2a3036, floor: 0x1c2024, seat: 0x2a3038, trim: 0x6a747e, lever: 0xd8dde2 },
  ed9m: { wall: 0x8e8a80, console: 0x2f3438, dash: 0x3a4045, floor: 0x24272a, seat: 0x3a3430, trim: 0xa8a496, lever: 0xd8dde2 },
};

export function createCab(type = 'ep1m', livery = null) {
  const scheme = SCHEMES[type] || SCHEMES.ep1m;
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glassB = new PartBuilder();
  const interactables = [];
  const gauges = [];
  const screens = [];
  const W = 2.94, floorY = 2.06, ceilY = 4.22;
  const frontZ = 1.82, backZ = -1.55;

  // --- shell ---
  b.box(W, 0.12, frontZ - backZ, 0, floorY, (frontZ + backZ) / 2, scheme.floor);
  b.box(W, 0.1, frontZ - backZ, 0, ceilY, (frontZ + backZ) / 2, scheme.wall);
  b.box(W + 0.1, 0.5, 0.16, 0, 2.4, frontZ, scheme.wall); // front lower wall
  b.box(W + 0.1, 0.16, 0.16, 0, 3.98, frontZ, scheme.wall); // above windshield
  b.box(0.16, 2.3, frontZ - backZ, -W / 2, 3.15, (frontZ + backZ) / 2, scheme.wall);
  b.box(0.16, 2.3, frontZ - backZ, W / 2, 3.15, (frontZ + backZ) / 2, scheme.wall);
  b.box(W, 2.2, 0.14, 0, 3.2, backZ, scheme.wall);
  // door in rear wall
  b.box(0.9, 1.9, 0.05, 0.7, 3.05, backZ + 0.06, 0x1c2024);
  // side window openings: punch visual frames over walls
  for (const sx of [-1, 1]) {
    b.box(0.05, 0.95, 1.5, sx * (W / 2 + 0.005), 3.5, -0.25, 0x161a1e);
    glassB.box(0.04, 0.86, 1.4, sx * (W / 2 + 0.012), 3.5, -0.25, 0x0a1822);
    // wall lower section behind window is already there; add trim
    b.box(0.05, 0.06, 1.55, sx * (W / 2 + 0.01), 2.99, -0.25, scheme.trim);
  }

  // --- dashboard / console ---
  b.box(W - 0.06, 0.18, 0.62, 0, 3.02, frontZ - 0.35, scheme.dash);
  b.box(W - 0.1, 0.55, 0.75, 0, 2.75, frontZ - 0.45, scheme.console);
  b.box(W - 0.16, 0.4, 0.5, 0, 2.45, frontZ - 0.7, scheme.console);
  b.box(W - 0.2, 0.12, 0.4, 0, 2.24, 0.4, scheme.dash);
  // center pedestal
  b.box(0.7, 0.8, 1.1, 0, 2.5, 0.55, scheme.console);

  // windshield frame + two panes
  b.box(W - 0.1, 0.12, 0.12, 0, 3.05, frontZ - 0.02, scheme.trim);
  b.box(0.09, 0.95, 0.1, 0, 3.5, frontZ - 0.02, scheme.trim);
  for (const sx of [-1, 1]) {
    glassB.box(1.26, 0.88, 0.025, sx * 0.69, 3.5, frontZ - 0.03, 0x8fb8cc);
  }
  // sun visor
  b.box(2.4, 0.06, 0.42, 0, 4.0, frontZ - 0.3, 0x2b3036, -0.25, 0, 0);

  // --- gauges ---
  const gaugeDefs = type === 'es5k' ? [
    ['U КС', 4000, 'В'], ['I ТЯГИ', 1500, 'А'], ['ТМ', 10, 'кгс/см²'],
  ] : type === 'ed9m' ? [
    ['СКОРОСТЬ', 160, 'км/ч'], ['ТМ', 10, 'кгс/см²'], ['U КС', 4000, 'В'],
  ] : [
    ['СКОРОСТЬ', 160, 'км/ч'], ['ТМ', 10, 'кгс/см²'], ['РК', 12, 'кгс/см²'],
    ['I ТЯГИ', 1500, 'А'], ['U КС', 4000, 'В'], ['U ТЭД', 2000, 'В'],
  ];
  const nG = gaugeDefs.length;
  const startX = nG > 3 ? -0.95 : -0.62;
  const step = nG > 3 ? 0.38 : 0.6;
  gaugeDefs.forEach(([label, max, unit], i) => {
    const g = makeGauge(label, max, unit);
    const x = startX + i * step;
    g.mesh.position.set(x, 3.22, frontZ - 0.06);
    g.mesh.rotation.y = Math.PI;
    g.mesh.scale.setScalar(nG > 3 ? 0.78 : 0.95);
    group.add(g.mesh);
    gauges.push(g);
  });

  // --- screens ---
  if (type === 'es5k' || type === 'ed9m') {
    const scr = makeScreen();
    scr.mesh.position.set(0.45, 2.68, 0.28);
    scr.mesh.rotation.x = -0.35;
    group.add(scr.mesh);
    screens.push(scr);
    const scr2 = makeScreen(512, 256);
    scr2.mesh.position.set(-0.45, 2.68, 0.28);
    scr2.mesh.rotation.x = -0.35;
    scr2.mesh.scale.setScalar(0.75);
    group.add(scr2.mesh);
    screens.push(scr2);
  }

  // --- levers ---
  function lever(x, z, color, action, name, height = 0.46) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 2.99, z);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, height, 0.055), new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.8, roughness: 0.3 }));
    arm.position.y = height / 2;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshStandardMaterial({ color, metalness: 0.3, roughness: 0.45 }));
    knob.position.y = height;
    pivot.add(arm, knob);
    pivot.rotation.x = -0.45;
    group.add(pivot);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.2, height + 0.15, 0.2), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = height / 2;
    pivot.add(hit);
    hit.userData.interactive = { action, name, type: 'lever' };
    interactables.push(hit);
    return { pivot, knob, hit, set(v) { pivot.rotation.x = -0.7 + v * 1.1; } };
  }

  const throttle = lever(0.95, 0.62, 0x2b2b2b, 'throttle', 'Контроллер тяги');
  const brake = lever(0.62, 0.62, 0xd83a3a, 'brake', 'Кран машиниста');
  throttle.set(0); brake.set(0);

  // reverser (small wheel)
  const rev = new THREE.Group();
  rev.position.set(0.3, 2.98, 0.62);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 18), new THREE.MeshStandardMaterial({ color: 0x30363c, metalness: 0.8, roughness: 0.3 }));
  wheel.rotation.x = Math.PI / 2;
  rev.add(wheel);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.24), new THREE.MeshStandardMaterial({ color: 0xb0b8c0 }));
    spoke.rotation.y = i * Math.PI / 3;
    spoke.position.y = 0.01;
    rev.add(spoke);
  }
  group.add(rev);
  const revHit = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.12, 12), new THREE.MeshBasicMaterial({ visible: false }));
  revHit.position.copy(rev.position);
  group.add(revHit);
  revHit.userData.interactive = { action: 'reverser', name: 'Реверсор', type: 'wheel' };
  interactables.push(revHit);

  // --- buttons on console ---
  const buttonDefs = [
    ['ФАРА', 'lights', -0.95, 2.98, 0.78, 0x2f7a4a],
    ['ГУДОК', 'horn', -0.72, 2.98, 0.78, 0xb04a2f],
    ['ДВОРНИКИ', 'wipers', -0.49, 2.98, 0.78, 0x2f5a7a],
    ['ПАНТОГРАФ', 'pantograph', -0.26, 2.98, 0.78, 0x7a6a2f],
    ['СВЕТ КАБ.', 'cablight', -1.18, 2.98, 0.78, 0x6a5a3a],
    ['РАДИО', 'radio', 1.22, 2.98, 0.78, 0x4a4a5a],
  ];
  const buttons = {};
  for (const [label, action, x, y, z, col] of buttonDefs) {
    const btn = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.12), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.15, roughness: 0.5 }));
    btn.position.set(x, y, z);
    btn.userData.interactive = { action, name: label, type: 'button' };
    group.add(btn);
    interactables.push(btn);
    buttons[action] = btn;
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.035), new THREE.MeshBasicMaterial({ map: makeCanvasTexture(label, 128, 32, '#d8e0e8'), transparent: true }));
    cap.position.set(x, y + 0.035, z);
    cap.rotation.x = -Math.PI / 2;
    group.add(cap);
  }

  // --- radio unit ---
  b.box(0.46, 0.26, 0.18, -1.05, 3.12, 0.0, 0x2b3036);
  b.box(0.3, 0.1, 0.03, -1.05, 3.16, 0.1, 0x1a2a32);
  const radioScreen = makeScreen(256, 128);
  radioScreen.mesh.scale.setScalar(0.5);
  radioScreen.mesh.position.set(-1.05, 3.12, 0.1);
  group.add(radioScreen.mesh);

  // --- seat ---
  function seat(x) {
    b.box(0.55, 0.12, 0.5, x, 2.42, -0.3, scheme.seat);
    b.box(0.55, 0.6, 0.12, x, 2.72, -0.55, scheme.seat, -0.12, 0, 0);
    b.box(0.36, 0.2, 0.12, x, 3.1, -0.6, scheme.seat, -0.12, 0, 0);
    b.box(0.08, 0.35, 0.5, x, 2.22, -0.3, 0x2a2e33);
  }
  seat(0.55); seat(-0.75);

  // --- ceiling light ---
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0xfff0c0, emissiveIntensity: 1.2 });
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.35), lampMat);
  lamp.position.set(0, 4.16, 0.1);
  group.add(lamp);
  const cabLight = new THREE.PointLight(0xffe6b8, 0.0, 5.5, 1.6);
  cabLight.position.set(0, 4.05, 0.0);
  cabLight.visible = false;
  group.add(cabLight);

  // --- wipers ---
  const wipers = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.35, 3.06, frontZ - 0.01);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.02, 0.85), new THREE.MeshStandardMaterial({ color: 0x121518 }));
    arm.position.z = 0.42;
    pivot.add(arm);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.7), new THREE.MeshStandardMaterial({ color: 0x0a0c0e }));
    blade.position.set(0, 0, 0.42);
    pivot.add(blade);
    pivot.rotation.y = sx * 0.5;
    group.add(pivot);
    wipers.push(pivot);
  }

  // --- mirrors / handbrake / small details ---
  b.box(0.1, 0.24, 0.1, -1.3, 2.95, 1.3, 0x1e2328);
  b.cyl(0.03, 0.03, 0.5, 6, -1.32, 3.2, 1.35, 0x555c63);
  b.box(0.14, 0.05, 0.14, -1.32, 3.45, 1.35, 0x1e2328);

  const shell = b.build(MAT.matte);
  group.add(shell);
  const glass = glassB.build(new THREE.MeshStandardMaterial({ color: 0x1a2a35, roughness: 0.05, metalness: 0.6, transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
  group.add(glass);

  // --- UI overlay helpers ---
  const eye = new THREE.Vector3(0.55, 3.62, 0.12);
  let wiperOn = false, wiperT = 0;
  let cabLightOn = false;

  const api = {
    group,
    eye,
    interactables,
    gauges,
    throttle, brake,
    buttons,
    radioScreen,
    setWipers(on) { wiperOn = on; },
    setCabLight(on) { cabLightOn = on; lampMat.emissiveIntensity = on ? 2.2 : 0.15; cabLight.visible = !!on; cabLight.intensity = on ? 0.9 : 0; },
    setButton(action, on) {
      const btn = buttons[action];
      if (btn) btn.material.emissiveIntensity = on ? 1.6 : 0.15;
    },
    setThrottle(v) { throttle.set(v); },
    setBrake(v) { brake.set(v); },
    setReverser(v) { rev.rotation.y = v * 0.9; },
    update(state, dt) {
      wiperT += dt * (wiperOn ? 4.5 : 0);
      const a = Math.sin(wiperT) * 0.85;
      wipers[0].rotation.y = 0.55 + a;
      wipers[1].rotation.y = -0.55 - a;
      // gauges
      const map = [
        state.speed, state.brakePipe, state.mainRes, state.current, state.voltage, state.motorVoltage,
      ];
      gauges.forEach((g, i) => g.draw(map[i] ?? 0));
      const scrState = {
        speed: state.speed, next: state.next, dist: state.dist, signal: state.signal,
        throttle: state.throttle, brake: state.brake, clock: state.clock, km: state.km, loco: state.loco,
      };
      for (const s of screens) s.draw(scrState);
      radioScreen.draw({ ...scrState, loco: 'РАДИО' });
    },
    get cabLightOn() { return cabLightOn; },
  };
  return api;
}

export function cabEyeWorld(cabGroup, eye, out = new THREE.Vector3()) {
  out.copy(eye);
  cabGroup.localToWorld(out);
  return out;
}
