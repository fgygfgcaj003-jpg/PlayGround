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
  let last = null;

  function draw(value) {
    value = Math.max(0, Math.min(max, value));
    if (last !== null && Math.abs(value - last) < max * 0.002) return;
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
    // numbers (skip the two end values so the bottom gap holds the caption cleanly)
    ctx.fillStyle = '#c9d3dc';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 2; i <= 8; i += 2) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      ctx.fillText(String(Math.round(max * i / 10)), c + Math.cos(a) * (r - 32), c + Math.sin(a) * (r - 32));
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
    // label + value (inside the open bottom gap of the scale)
    ctx.fillStyle = color;
    ctx.font = 'bold 12px Arial';
    ctx.fillText(label, c, c + 26);
    ctx.fillStyle = '#f2c65a';
    ctx.font = 'bold 19px Arial';
    ctx.fillText(String(Math.round(value)), c, c + 46);
    ctx.fillStyle = '#7b8794';
    ctx.font = 'bold 10px Arial';
    ctx.fillText(unit, c, c + 61);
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
  ep1m: { wall: 0x3a2f2a, console: 0x241e1b, dash: 0x302824, floor: 0x1f1b19, seat: 0x30231e, trim: 0x5e5243, lever: 0xd9d2c4 },
  vl80: { wall: 0x8f9081, console: 0x343930, dash: 0x44463b, floor: 0x2b2b26, seat: 0x4a3a2c, trim: 0x8a8674, lever: 0xe0d8c8 },
  es5k: { wall: 0x3c4249, console: 0x22272c, dash: 0x2a3036, floor: 0x1c2024, seat: 0x2a3038, trim: 0x5a636d, lever: 0xd8dde2 },
  ed9m: { wall: 0x807d74, console: 0x2f3438, dash: 0x3a4045, floor: 0x24272a, seat: 0x3a3430, trim: 0x817e73, lever: 0xd8dde2 },
};

export function createCab(type = 'ep1m', livery = null) {
  const scheme = SCHEMES[type] || SCHEMES.ep1m;
  const group = new THREE.Group();
  const b = new PartBuilder();
  const glassB = new PartBuilder();
  const interactables = [];
  const gauges = [];
  const screens = [];
  const W = 2.94, floorY = 2.06, ceilY = 4.24;
  const frontZ = 1.82, backZ = -1.55;

  // --- shell ---
  b.box(W, 0.12, frontZ - backZ, 0, floorY, (frontZ + backZ) / 2, scheme.floor);
  b.box(W, 0.1, frontZ - backZ, 0, ceilY, (frontZ + backZ) / 2, scheme.wall);
  b.box(W + 0.1, 0.5, 0.16, 0, 2.4, frontZ, scheme.wall); // front lower wall
  b.box(W + 0.1, 0.14, 0.16, 0, 4.12, frontZ, 0x2a2420); // above windshield (dark header)
  b.box(W, 2.2, 0.14, 0, 3.2, backZ, scheme.wall);          // rear wall
  b.box(0.9, 1.9, 0.05, 0.7, 3.05, backZ + 0.06, 0x1c2024); // door in rear wall
  // side walls with a real window opening (y 3.04..4.06, z -0.35..1.15)
  for (const sx of [-1, 1]) {
    const wallX = sx * W / 2;
    b.box(0.16, 0.98, frontZ - backZ, wallX, 2.55, (frontZ + backZ) / 2, scheme.wall);  // below window
    b.box(0.16, 0.18, frontZ - backZ, wallX, 4.15, (frontZ + backZ) / 2, scheme.wall);  // above window
    b.box(0.16, 1.02, 1.2, wallX, 3.55, -0.95, scheme.wall);                            // rear of window
    b.box(0.16, 1.02, 0.67, wallX, 3.55, 1.485, scheme.wall);                           // front of window
    // window frame trim
    const fx = sx * (W / 2 + 0.01);
    b.box(0.06, 0.07, 1.62, fx, 4.06, 0.4, scheme.trim);
    b.box(0.06, 0.07, 1.62, fx, 3.03, 0.4, scheme.trim);
    b.box(0.06, 1.1, 0.07, fx, 3.55, -0.35, scheme.trim);
    b.box(0.06, 1.1, 0.07, fx, 3.55, 1.15, scheme.trim);
    // glass pane
    glassB.box(0.035, 0.96, 1.45, sx * (W / 2 + 0.01), 3.55, 0.4, 0x8fb8cc);
  }

  // --- dashboard / console ---
  b.box(W - 0.06, 0.18, 0.62, 0, 3.02, frontZ - 0.35, scheme.dash);
  b.box(W - 0.1, 0.55, 0.75, 0, 2.75, frontZ - 0.45, scheme.console);
  b.box(W - 0.16, 0.4, 0.5, 0, 2.45, frontZ - 0.7, scheme.console);
  b.box(W - 0.2, 0.12, 0.4, 0, 2.24, 0.4, scheme.dash);
  // center pedestal
  b.box(0.7, 0.8, 1.1, 0, 2.5, 0.55, scheme.console);

  // windshield frame + two panes
  b.box(W - 0.1, 0.06, 0.1, 0, 4.02, frontZ - 0.02, scheme.trim);
  b.box(0.05, 1.0, 0.08, 0, 3.54, frontZ - 0.02, 0x1e1c1b);
  for (const sx of [-1, 1]) {
    glassB.box(1.26, 0.96, 0.025, sx * 0.69, 3.55, frontZ - 0.03, 0x8fb8cc);
  }
  // instrument binnacle sitting on the dash in front of the windscreen base
  b.box(W - 0.32, 0.25, 0.07, 0, 3.215, frontZ - 0.045, 0x14181c);
  b.box(W - 0.28, 0.035, 0.12, 0, 3.355, frontZ - 0.05, 0x0d1013);
  // sun visor
  b.box(2.3, 0.035, 0.2, 0, 4.035, frontZ - 0.15, 0x1c2024, -0.25, 0, 0);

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
  const EYE_X = 0.38;
  const gScale = nG > 3 ? 0.74 : 0.88;
  // screen-space slots relative to the driver's eye; +x points to the driver's left
  const slots = nG > 3
    ? [0.17, -0.51, -0.17, 0.51, 0.85, -0.85]   // speed in front of driver
    : [0.5, 0, -0.5];
  gaugeDefs.forEach(([label, max, unit], i) => {
    const g = makeGauge(label, max, unit);
    g.mesh.position.set(EYE_X + slots[i], 3.22, frontZ - 0.10);
    g.mesh.rotation.y = Math.PI;
    g.mesh.scale.setScalar(gScale);
    group.add(g.mesh);
    gauges.push(g);
  });

  // --- screens (mounted on the binnacle beside the gauge cluster) ---
  if (type === 'es5k' || type === 'ed9m') {
    const scr = makeScreen();
    scr.mesh.position.set(1.16, 3.25, 1.70);
    scr.mesh.rotation.order = 'YXZ';
    scr.mesh.rotation.set(-0.22, Math.PI, 0);
    scr.mesh.scale.setScalar(0.46);
    group.add(scr.mesh);
    screens.push(scr);
    const scr2 = makeScreen(512, 256);
    scr2.mesh.position.set(-0.38, 3.25, 1.70);
    scr2.mesh.rotation.order = 'YXZ';
    scr2.mesh.rotation.set(-0.22, Math.PI, 0);
    scr2.mesh.scale.setScalar(0.46);
    group.add(scr2.mesh);
    screens.push(scr2);
  }

  // --- levers ---
  function lever(x, z, color, action, name, height = 0.22) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 3.11, z);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.034, height, 0.034), new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.8, roughness: 0.3 }));
    arm.position.y = height / 2;
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.4 }));
    knob.position.y = height;
    pivot.add(arm, knob);
    pivot.rotation.x = -0.45;
    group.add(pivot);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.15, height + 0.12, 0.15), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = height / 2;
    pivot.add(hit);
    hit.userData.interactive = { action, name, type: 'lever' };
    interactables.push(hit);
    return { pivot, knob, hit, set(v) { pivot.rotation.x = -0.7 + v * 1.1; } };
  }

  const throttle = lever(1.08, 1.48, 0x2b2b2b, 'throttle', 'Контроллер тяги');
  const brake = lever(0.80, 1.48, 0xd83a3a, 'brake', 'Кран машиниста');
  throttle.set(0); brake.set(0);

  // reverser (small wheel on the console)
  const rev = new THREE.Group();
  rev.position.set(0.5, 3.135, 1.45);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.014, 8, 20), new THREE.MeshStandardMaterial({ color: 0x30363c, metalness: 0.8, roughness: 0.3 }));
  wheel.rotation.x = Math.PI / 2;
  rev.add(wheel);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, 0.15), new THREE.MeshStandardMaterial({ color: 0x565d64 }));
    spoke.rotation.y = i * Math.PI / 3;
    spoke.position.y = 0.012;
    rev.add(spoke);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 10), new THREE.MeshStandardMaterial({ color: 0x1c2024, metalness: 0.7, roughness: 0.35 }));
  rev.add(hub);
  group.add(rev);
  const revHit = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 12), new THREE.MeshBasicMaterial({ visible: false }));
  revHit.position.copy(rev.position);
  group.add(revHit);
  revHit.userData.interactive = { action: 'reverser', name: 'Реверсор', type: 'wheel' };
  interactables.push(revHit);

  // --- buttons on console (tilted toward the driver) ---
  const buttonDefs = [
    ['ФАРА', 'lights', 0.24, 3.155, 1.36, 0x2f7a4a],
    ['ГУДОК', 'horn', 0.06, 3.155, 1.36, 0xb04a2f],
    ['ДВОРНИКИ', 'wipers', -0.12, 3.155, 1.36, 0x2f5a7a],
    ['ПАНТОГРАФ', 'pantograph', 0.24, 3.155, 1.54, 0x7a6a2f],
    ['СВЕТ КАБ.', 'cablight', 0.06, 3.155, 1.54, 0x6a5a3a],
    ['РАДИО', 'radio', -0.12, 3.155, 1.54, 0x4a4a5a],
  ];
  const buttons = {};
  for (const [label, action, x, y, z, col] of buttonDefs) {
    const btn = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.15, roughness: 0.5, side: THREE.DoubleSide }));
    btn.position.set(x, y, z);
    btn.rotation.x = -0.55;
    btn.userData.interactive = { action, name: label, type: 'button' };
    group.add(btn);
    interactables.push(btn);
    buttons[action] = btn;
    const cap = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.032), new THREE.MeshBasicMaterial({ map: makeCanvasTexture(label, 128, 32, '#ffffff', 'rgba(0,0,0,0.35)'), transparent: true, side: THREE.DoubleSide }));
    cap.position.set(x, y + 0.023, z - 0.014);
    cap.rotation.set(-Math.PI / 2 - 0.55, 0, Math.PI);
    group.add(cap);
  }

  // --- radio unit (mounted on the right-hand wall) ---
  b.box(0.16, 0.32, 0.52, -1.36, 3.34, 0.5, 0x2b3036);
  b.box(0.02, 0.12, 0.34, -1.27, 3.36, 0.5, 0x1a2a32);
  const radioScreen = makeScreen(256, 128);
  radioScreen.mesh.scale.setScalar(0.42);
  radioScreen.mesh.rotation.order = 'YXZ';
  radioScreen.mesh.rotation.set(0, Math.PI / 2, 0);
  radioScreen.mesh.position.set(-1.268, 3.34, 0.5);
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
  lamp.position.set(0, 4.19, 0.1);
  group.add(lamp);
  const cabLight = new THREE.PointLight(0xffe6b8, 0.0, 5.5, 1.6);
  cabLight.position.set(0, 4.1, 0.0);
  cabLight.visible = false;
  group.add(cabLight);

  // soft instrument lighting so the cab stays readable even without the cab lamp
  const cabFill = new THREE.PointLight(0xffe6c6, 6.0, 8.0, 1.4);
  cabFill.position.set(0, 4.02, 0.25);
  group.add(cabFill);
  const dashFill = new THREE.PointLight(0x9fc6e8, 2.4, 4.0, 1.5);
  dashFill.position.set(0, 3.35, 1.2);
  group.add(dashFill);

  // --- wipers ---
  const wipers = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.35, 3.08, frontZ - 0.01);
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
  const eye = new THREE.Vector3(0.38, 3.6, 0.5);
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
    setCabLight(on) { cabLightOn = on; lampMat.emissiveIntensity = on ? 2.2 : 0.15; cabLight.visible = !!on; cabLight.intensity = on ? 22 : 0; },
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
