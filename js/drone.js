import { THREE, lam, box, cyl, clamp, rand } from './core.js';

/* ================================================================ FPV quadcopter model */
export function makeDrone() {
  const g = new THREE.Group();
  const carbon = lam(0x1a1c1b), carbon2 = lam(0x2b2e2c), plate = lam(0x3b403a);
  const lime = lam(0xd8ff6e, { emissive: 0x3c4a12 });
  const red = lam(0xc23a2a), metal = lam(0x6b7069), dark = lam(0x0e1112);
  const lens = lam(0x16344a, { emissive: 0x1d5b86, emissiveIntensity: 1.2 });
  const warhead = lam(0x5a5f43), warheadDark = lam(0x3c4030);

  // main body stack: carbon base, side plates, top plate
  box(g, carbon, 0, 0, -0.02, 0.24, 0.035, 0.4);
  for (const s of [-1, 1]) box(g, carbon2, s * 0.105, 0.035, 0.02, 0.03, 0.075, 0.32);
  box(g, plate, 0, 0.075, 0.03, 0.2, 0.028, 0.3);
  box(g, lime, 0, 0.092, 0.13, 0.14, 0.01, 0.05);
  box(g, lime, 0.075, 0.092, -0.04, 0.04, 0.01, 0.11);
  // battery pack (LiPo 6S) strapped on top
  box(g, lam(0x23282a), 0, 0.118, 0.04, 0.17, 0.065, 0.26);
  box(g, lam(0x3c553f), 0, 0.152, 0.04, 0.175, 0.012, 0.16);
  // FPV camera up front, tilted up a little
  const camBox = box(g, carbon, 0, 0.085, -0.185, 0.13, 0.115, 0.1);
  camBox.rotation.x = -0.22;
  cyl(g, metal, 0, 0.092, -0.238, 0.05, 0.056, 0.07, 10, Math.PI / 2, 0, 0);
  cyl(g, lens, 0, 0.092, -0.278, 0.039, 0.039, 0.014, 10, Math.PI / 2, 0, 0);
  box(g, carbon, -0.06, 0.14, -0.22, 0.02, 0.11, 0.07);
  box(g, carbon, 0.06, 0.14, -0.22, 0.02, 0.11, 0.07);
  // VTX antenna at rear
  cyl(g, dark, -0.08, 0.17, 0.2, 0.009, 0.012, 0.26, 6, 0.35, 0, 0.12);
  box(g, carbon2, -0.06, 0.1, 0.18, 0.05, 0.045, 0.06);
  // warhead: shaped charge canister slung under the nose
  cyl(g, warhead, 0, -0.095, -0.09, 0.078, 0.088, 0.3, 12, Math.PI / 2, 0, 0);
  cyl(g, warheadDark, 0, -0.095, -0.245, 0.055, 0.08, 0.075, 12, Math.PI / 2, 0, 0);
  cyl(g, red, 0, -0.095, -0.288, 0.034, 0.052, 0.028, 12, Math.PI / 2, 0, 0);
  for (const s of [-1, 1]) box(g, warheadDark, s * 0.09, -0.095, -0.07, 0.03, 0.06, 0.2);
  // standoffs + skids
  for (const s of [-1, 1]) {
    box(g, carbon2, s * 0.095, -0.055, -0.1, 0.03, 0.07, 0.03);
    box(g, carbon2, s * 0.095, -0.055, 0.12, 0.03, 0.07, 0.03);
    box(g, carbon2, s * 0.095, -0.092, 0.01, 0.022, 0.022, 0.3);
  }

  // arms, motors, LEDs and props
  const props = [];
  const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  for (let i = 0; i < corners.length; i++) {
    const [sx, sz] = corners[i], ax = sx * 0.25, az = sz * 0.215;
    const arm = box(g, carbon, ax * 0.5, 0.004, az * 0.5, 0.052, 0.026, Math.hypot(ax, az) * 0.95);
    arm.rotation.y = Math.atan2(ax, az);
    // motor bell
    cyl(g, carbon2, ax, 0.022, az, 0.05, 0.056, 0.05, 10);
    cyl(g, metal, ax, 0.058, az, 0.044, 0.05, 0.03, 10);
    cyl(g, red, ax, 0.078, az, 0.016, 0.016, 0.014, 6);
    // navigation LED (front white, rear red)
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.02, 0.035), new THREE.MeshBasicMaterial({ color: sz < 0 ? 0xeaffb0 : 0xff4a2e }));
    led.position.set(ax + sx * 0.05, 0.012, az + sz * 0.05); g.add(led);
    // prop: two blades + blur disc
    const prop = new THREE.Group(); prop.position.set(ax, 0.088, az); g.add(prop);
    for (let b = 0; b < 2; b++) {
      const blade = box(prop, carbon2, 0, 0, 0, 0.34, 0.006, 0.03);
      blade.rotation.y = b * Math.PI / 2 + 0.4 * (i % 2 ? 1 : -1);
      blade.rotation.z = 0.18;
    }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.18, 18), new THREE.MeshBasicMaterial({ color: 0xdfe6d2, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }));
    disc.rotation.x = -Math.PI / 2; prop.add(disc);
    props.push({ obj: prop, dir: (sx * sz > 0 ? 1 : -1) * (i < 2 ? 1 : -1) });
  }
  g.userData.props = props;
  return g;
}

/* ================================================================ flight model */
const GRAV = 9.81;
const MAX_TILT = 0.7;
const _up = new THREE.Vector3(), _acc = new THREE.Vector3(), _euler = new THREE.Euler(0, 0, 0, 'YXZ');

export function createFlight() {
  return {
    pos: new THREE.Vector3(), vel: new THREE.Vector3(), yaw: 0, pitch: 0, roll: 0,
    quat: new THREE.Quaternion(), throttle: 0.5, thrust: 0.5, battery: 1, voltage: 25, drain: 0.001,
    acro: false, age: 0, propSpin: 0, windT: 0,
  };
}

export function resetFlight(f, x, y, z, yaw, spec) {
  f.pos.set(x, y, z); f.vel.set(0, 0, 0);
  f.yaw = yaw; f.pitch = 0; f.roll = 0;
  f.throttle = 0.5; f.thrust = 0.45; f.battery = 1; f.voltage = 25; f.drain = 0.001;
  f.age = 0; f.quat.identity();
  f.quat.setFromEuler(_euler.set(0, yaw, 0, 'YXZ'));
}

function wrapPi(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }

/**
 * inp = { pitch, roll, yaw, lift, liftUp, liftDown }
 *   pitch/roll/yaw in [-1..1] (pitch + = nose down, roll + = bank right, yaw + = turn left)
 *   lift: analog vertical axis (-1..1) used by touch stick; liftUp/liftDown: digital keys
 */
export function stepFlight(f, dt, inp, spec) {
  f.age += dt;
  const rates = spec.rates;
  let thrust = 0;
  let climb = 0;

  if (!f.acro) {
    // ---------------- ANGLE (self-levelling, altitude hold) ----------------
    const tp = clamp(inp.pitch, -1, 1) * MAX_TILT;
    const tr = -clamp(inp.roll, -1, 1) * MAX_TILT;
    const k = 1 - Math.exp(-7.2 * rates * dt);
    f.pitch += (tp - f.pitch) * k;
    f.roll += (tr - f.roll) * k;
    f.yaw = wrapPi(f.yaw + clamp(inp.yaw, -1, 1) * 1.95 * rates * dt);

    climb = clamp((inp.lift || 0) + (inp.liftUp ? 1 : 0) - (inp.liftDown ? 1 : 0), -1, 1);
    const targetVy = climb >= 0 ? climb * 6.4 : climb * 5.2;
    const upDot = Math.max(0.32, Math.cos(f.pitch) * Math.cos(f.roll));
    let aNeed = (targetVy - f.vel.y) * 3.0 + GRAV;
    let aThrust = clamp(aNeed / upDot, 0, spec.accel);
    thrust = aThrust / spec.accel;
    if (f.battery <= 0) thrust = 0;
  } else {
    // ---------------- ACRO (manual, rate mode) ----------------
    f.pitch = wrapPi(f.pitch + clamp(inp.pitch, -1, 1) * 3.5 * rates * dt);
    f.roll = wrapPi(f.roll - clamp(inp.roll, -1, 1) * 4.1 * rates * dt);
    f.yaw = wrapPi(f.yaw + clamp(inp.yaw, -1, 1) * 2.5 * rates * dt);
    const up = (inp.liftUp ? 1 : 0) + Math.max(0, inp.lift || 0);
    const dn = (inp.liftDown ? 1 : 0) + Math.max(0, -(inp.lift || 0));
    f.throttle = clamp(f.throttle + (up - dn) * 1.15 * dt, 0, 1);
    climb = up - dn;
    thrust = f.battery > 0 ? f.throttle : 0;
  }

  f.thrust = thrust;
  _euler.set(-f.pitch, f.yaw, f.roll, 'YXZ');
  f.quat.setFromEuler(_euler);

  _up.set(0, 1, 0).applyQuaternion(f.quat);
  _acc.copy(_up).multiplyScalar(spec.accel * thrust);
  _acc.y -= GRAV;

  // aerodynamic drag + turbulent wind
  _acc.x -= f.vel.x * 0.44; _acc.z -= f.vel.z * 0.44; _acc.y -= f.vel.y * 0.58;
  _acc.x += Math.sin(f.age * 0.37) * 0.38 + Math.sin(f.age * 1.31) * 0.14;
  _acc.z += Math.cos(f.age * 0.29) * 0.32 + Math.sin(f.age * 1.07) * 0.1;

  f.vel.addScaledVector(_acc, dt);
  f.pos.addScaledVector(f.vel, dt);

  // battery drain & voltage sag under load
  const sp = f.vel.length();
  let load = 0.34 + 0.86 * thrust + 0.12 * Math.min(1.5, sp / 16) + (climb > 0.1 ? 0.12 * climb : 0);
  if (f.acro) load = 0.3 + 0.95 * thrust + 0.1 * Math.min(1.5, sp / 16);
  f.drain = load / spec.battSec;
  if (f.battery > 0) f.battery = Math.max(0, f.battery - dt * f.drain);
  const sag = 0.5 * Math.pow(thrust, 1.7) + 0.08 * Math.min(1.5, sp / 20);
  const cells = 4.18 - 0.74 * Math.pow(1 - f.battery, 1.12) - sag;
  f.voltage += (cells * 6 - f.voltage) * Math.min(1, dt * 10);
  f.propSpin += dt * (6 + thrust * 70 * (f.battery > 0 ? 1 : 0.1));
  return { sp };
}

export function setDroneVisual(model, f) {
  model.position.copy(f.pos);
  model.quaternion.copy(f.quat);
  const spin = f.propSpin * (f.battery > 0 ? 1 : 0.05);
  const props = model.userData.props;
  if (props) for (let i = 0; i < props.length; i++) props[i].obj.rotation.y = spin * 14 * props[i].dir + i;
}

export function batteryEta(f) {
  if (f.battery <= 0) return 0;
  return f.battery / Math.max(0.0001, f.drain);
}
