// The railway route: an analytic, gently curving line with stations and limits.
import * as THREE from 'three';

export const LINE_LENGTH = 3200;
export const RAIL_TOP = 0.62;
export const TRACK_B_LAT = -4.4;
export const ROAD_LAT = 27;
export const CROSSING_S = 1690;

// x(s) gives the lateral sway of the line. z is -s.
function lateralAt(s) {
  return 27 * Math.sin(s / 520) + 9.5 * Math.sin(s / 205 + 1.7) - 9.5 * Math.sin(1.7);
}
function slopeAt(s) {
  return (27 / 520) * Math.cos(s / 520) + (9.5 / 205) * Math.cos(s / 205 + 1.7);
}

export const STATIONS = [
  { id: 'depot', name: 'ДЕПО', s: 120, sched: '17:42', stop: true, terminal: false, kind: 'depot', side: 1 },
  { id: 'zavod', name: 'ЗАВОДСКАЯ', s: 720, sched: '17:50', stop: true, kind: 'industrial', side: 1 },
  { id: 'solnechnaya', name: 'СОЛНЕЧНАЯ', s: 1380, sched: '17:58', stop: true, kind: 'town', side: 1 },
  { id: 'berezki', name: 'БЕРЁЗКИ', s: 1980, sched: '18:06', stop: true, kind: 'forest', side: 1 },
  { id: 'dachnaya', name: 'ДАЧНАЯ', s: 2520, sched: '18:14', stop: true, kind: 'village', side: 1 },
  { id: 'konechnaya', name: 'КОНЕЧНАЯ', s: 3060, sched: '18:23', stop: true, terminal: true, kind: 'village', side: 1 },
];

export const LIMITS = [
  { s: 0, limit: 40 },
  { s: 260, limit: 80 },
  { s: 650, limit: 50 },
  { s: 830, limit: 90 },
  { s: 1300, limit: 45 },
  { s: 1460, limit: 80 },
  { s: 1640, limit: 40 },
  { s: 1735, limit: 70 },
  { s: 1910, limit: 45 },
  { s: 2060, limit: 90 },
  { s: 2450, limit: 45 },
  { s: 2600, limit: 80 },
  { s: 2990, limit: 40 },
];

export function limitAt(s) {
  let v = LIMITS[0].limit;
  for (const l of LIMITS) { if (s >= l.s) v = l.limit; else break; }
  return v;
}

export function nextLimit(s) {
  for (const l of LIMITS) if (l.s > s + 2) return { s: l.s, limit: l.limit };
  return null;
}

export const SIGNALS = [
  { id: 'sig-depot', s: 210, kind: 'station', station: 'depot' },
  { id: 'sig-zavod', s: 810, kind: 'station', station: 'zavod' },
  { id: 'sig-solnce', s: 1470, kind: 'station', station: 'solnechnaya' },
  { id: 'sig-berezki', s: 2070, kind: 'station', station: 'berezki' },
  { id: 'sig-dacha', s: 2610, kind: 'station', station: 'dachnaya' },
  { id: 'sig-block-1', s: 430, kind: 'block' },
  { id: 'sig-block-2', s: 1120, kind: 'block' },
  { id: 'sig-work', s: 1780, kind: 'work' },
  { id: 'sig-block-3', s: 2320, kind: 'block' },
];

const _p = new THREE.Vector3();
const _t = new THREE.Vector3();
const _n = new THREE.Vector3();

export class Route {
  constructor(length = LINE_LENGTH) {
    this.length = length;
    this._buildSamples();
  }

  _buildSamples() {
    const N = this.length + 1;
    this.sx = new Float32Array(N);
    this.sz = new Float32Array(N);
    this.tx = new Float32Array(N);
    this.tz = new Float32Array(N);
    for (let s = 0; s <= this.length; s++) {
      const x = lateralAt(s);
      const dx = slopeAt(s);
      const len = Math.hypot(dx, 1);
      this.sx[s] = x; this.sz[s] = -s;
      this.tx[s] = dx / len; this.tz[s] = -1 / len;
    }
  }

  // Position at distance s with lateral offset (positive = right of travel).
  pointAt(s, lat = 0, y = 0, out = _p) {
    const sc = Math.max(0, Math.min(this.length - 0.001, s));
    const i = Math.floor(sc);
    const f = sc - i;
    const i2 = Math.min(this.length, i + 1);
    const x = this.sx[i] + (this.sx[i2] - this.sx[i]) * f;
    const z = this.sz[i] + (this.sz[i2] - this.sz[i]) * f;
    const tx = this.tx[i] + (this.tx[i2] - this.tx[i]) * f;
    const tz = this.tz[i] + (this.tz[i2] - this.tz[i]) * f;
    const len = Math.hypot(tx, tz) || 1;
    const nx = -tz / len;
    const nz = tx / len;
    return out.set(x + nx * lat, y, z + nz * lat);
  }

  tangentAt(s, out = _t) {
    const sc = Math.max(0, Math.min(this.length - 0.001, s));
    const i = Math.floor(sc);
    const f = sc - i;
    const i2 = Math.min(this.length, i + 1);
    const tx = this.tx[i] + (this.tx[i2] - this.tx[i]) * f;
    const tz = this.tz[i] + (this.tz[i2] - this.tz[i]) * f;
    const len = Math.hypot(tx, tz) || 1;
    return out.set(tx / len, 0, tz / len);
  }

  normalAt(s, out = _n) {
    const t = this.tangentAt(s, _t);
    return out.set(-t.z, 0, t.x);
  }

  // yaw so that a model whose "front" is -Z points along the line direction.
  yawAt(s) {
    const t = this.tangentAt(s, _t);
    return Math.atan2(-t.x, -t.z);
  }

  angleTo(s, latA, latB) {
    const a = this.pointAt(s, latA, 0, new THREE.Vector3());
    const b = this.pointAt(s, latB, 0, new THREE.Vector3());
    return Math.atan2(b.x - a.x, b.z - a.z);
  }
}

export function stationAt(s) {
  let best = null, bestD = Infinity;
  for (const st of STATIONS) {
    const d = Math.abs(s - st.s);
    if (d < bestD) { bestD = d; best = st; }
  }
  return { station: best, distance: bestD };
}

export function formatClock(minutes) {
  const total = 17 * 60 + 42 + Math.floor(minutes);
  const h = Math.floor(total / 60) % 24;
  const m = Math.floor(total % 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function timeToMinutes(str) {
  const [h, m] = str.split(':').map(Number);
  return (h - 17) * 60 + m - 42;
}
