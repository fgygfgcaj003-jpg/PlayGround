import * as THREE from 'three';
import { STATIONS, BRIDGES, SETTLEMENTS, DEPOTS } from '../data/route.js';
import { catmullRom, clamp, fbm1, lerp, mod, mulberry32, smoothstep, valueNoise2 } from '../core/utils.js';

const LAT0 = 62.6, LON0 = 34.4;
const M_PER_DEG_LAT = 110574;
const M_PER_DEG_LON = 111320 * Math.cos(LAT0 * Math.PI / 180);

export function projectLL(lat, lon) {
  return { x: (lon - LON0) * M_PER_DEG_LON, z: -(lat - LAT0) * M_PER_DEG_LAT };
}

// The route center line: two parallel tracks separated by 4.1 m.
export class Line {
  constructor(seed = 20240607) {
    this.seed = seed;
    this.rnd = mulberry32(seed);
    this._buildControlPoints();
    this._sample();
    this._buildSpatialIndex();
    this._placeObjects();
    this._tmp = { x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, s: 0 };
  }

  _buildControlPoints() {
    const pts = [];
    const stationAt = [];
    const rnd = this.rnd;
    const add = (lat, lon, elev, stationIndex = -1) => {
      const p = projectLL(lat, lon);
      const cp = { x: p.x, y: elev, z: p.z, station: stationIndex };
      pts.push(cp);
      if (stationIndex >= 0) stationAt[stationIndex] = pts.length - 1;
      return cp;
    };

    for (let i = 0; i < STATIONS.length; i++) {
      const st = STATIONS[i];
      if (i === 0) add(st.lat, st.lon, st.elev, i);
      const next = STATIONS[i + 1];
      if (!next) continue;

      const a = projectLL(st.lat, st.lon);
      const b = projectLL(next.lat, next.lon);
      const dx = b.x - a.x, dz = b.z - a.z;
      const dist = Math.hypot(dx, dz);
      const nx = -dz / dist, nz = dx / dist; // perpendicular
      const n = Math.max(1, Math.round(dist / 1100));

      // smooth, seeded lateral meander between stations
      const bendScale = Math.min(1, dist / 15000);
      const amp1 = (220 + rnd() * 420) * bendScale;
      const amp2 = (70 + rnd() * 170) * bendScale;
      const k1 = 1 + Math.floor(rnd() * 2);
      const k2 = 2 + Math.floor(rnd() * 3);
      const ph1 = rnd() * Math.PI * 2;
      const ph2 = rnd() * Math.PI * 2;
      const yNoiseSeed = Math.floor(rnd() * 9999);

      for (let j = 1; j < n; j++) {
        const t = j / n;
        const env = Math.pow(Math.sin(Math.PI * t), 2);
        const off = env * (amp1 * Math.sin(t * Math.PI * k1 + ph1) + amp2 * Math.sin(t * Math.PI * k2 + ph2));
        const x = lerp(a.x, b.x, t) + nx * off;
        const z = lerp(a.z, b.z, t) + nz * off;
        const y = lerp(st.elev, next.elev, t) + (fbm1(t * 6 + yNoiseSeed * 0.01, 3, yNoiseSeed) - 0.5) * 34 * env;
        pts.push({ x, y, z, station: -1 });
      }
      add(next.lat, next.lon, next.elev, i + 1);
    }

    // light vertical smoothing to avoid abrupt grades
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i < pts.length - 1; i++) {
        if (pts[i].station >= 0) continue;
        pts[i].y = (pts[i - 1].y + pts[i].y * 2 + pts[i + 1].y) / 4;
      }
    }
    // enforce realistic max grade ~1.4% by clamping relative heights over distance
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z) || 1;
      const maxDy = d * 0.014;
      const dy = pts[i].y - pts[i - 1].y;
      if (Math.abs(dy) > maxDy) {
        if (pts[i].station < 0) pts[i].y = pts[i - 1].y + Math.sign(dy) * maxDy;
        else pts[i - 1].y = pts[i].y - Math.sign(dy) * maxDy;
      }
    }
    // never let the line dive below the water table
    for (const p of pts) p.y = Math.max(p.y, 12);

    this.controlPoints = pts;
    this.stationControl = stationAt;
  }

  _sample() {
    const cp = this.controlPoints;
    const step = 10;
    const px = [], py = [], pz = [], ss = [];
    const stationSample = [];
    const tmp = new THREE.Vector3();
    let s = 0;
    let lastX = 0, lastY = 0, lastZ = 0;

    for (let i = 0; i < cp.length - 1; i++) {
      const p0 = cp[i - 1] || cp[i];
      const p1 = cp[i], p2 = cp[i + 1];
      const p3 = cp[i + 2] || cp[i + 1];
      const dist = Math.hypot(p2.x - p1.x, p2.z - p1.z);
      const steps = Math.max(2, Math.ceil(dist / step));
      for (let j = 0; j < steps; j++) {
        const t = j / steps;
        catmullRom(p0, p1, p2, p3, t, tmp);
        if (px.length > 0) {
          s += Math.hypot(tmp.x - lastX, tmp.y - lastY, tmp.z - lastZ);
        }
        // record the station at the start of the segment, where the control point actually is
        if (j === 0 && p1.station >= 0) stationSample[p1.station] = px.length;
        px.push(tmp.x); py.push(tmp.y); pz.push(tmp.z); ss.push(s);
        lastX = tmp.x; lastY = tmp.y; lastZ = tmp.z;
      }
    }
    // final control point
    const last = cp[cp.length - 1];
    s += Math.hypot(last.x - lastX, last.y - lastY, last.z - lastZ);
    px.push(last.x); py.push(last.y); pz.push(last.z); ss.push(s);
    if (last.station >= 0) stationSample[last.station] = px.length - 1;

    this.n = px.length;
    this.px = new Float32Array(px);
    this.py = new Float32Array(py);
    this.pz = new Float32Array(pz);
    this.ps = new Float32Array(ss);
    this.stationSample = stationSample;
    this.totalLength = s;

    // tangents + curvature
    this.tx = new Float32Array(this.n);
    this.ty = new Float32Array(this.n);
    this.tz = new Float32Array(this.n);
    this.curv = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) {
      const a = Math.max(0, i - 2), b = Math.min(this.n - 1, i + 2);
      let dx = this.px[b] - this.px[a], dy = this.py[b] - this.py[a], dz = this.pz[b] - this.pz[a];
      const len = Math.hypot(dx, dy, dz) || 1;
      this.tx[i] = dx / len; this.ty[i] = dy / len; this.tz[i] = dz / len;
    }
    for (let i = 1; i < this.n - 1; i++) {
      const dot = this.tx[i - 1] * this.tx[i + 1] + this.tz[i - 1] * this.tz[i + 1];
      const ang = Math.acos(clamp(dot, -1, 1));
      const ds = (this.ps[i + 1] - this.ps[i - 1]) || 1;
      this.curv[i] = ang / ds;
    }
    this.curv[0] = this.curv[1] || 0;
    this.curv[this.n - 1] = this.curv[this.n - 2] || 0;
  }

  _buildSpatialIndex() {
    this.cellSize = 500;
    this.hash = new Map();
    const stride = 5; // one entry per ~50 m
    for (let i = 0; i < this.n; i += stride) {
      const cx = Math.floor(this.px[i] / this.cellSize);
      const cz = Math.floor(this.pz[i] / this.cellSize);
      const key = cx + ',' + cz;
      let arr = this.hash.get(key);
      if (!arr) this.hash.set(key, arr = []);
      arr.push(i);
    }
  }

  _placeObjects() {
    this.stations = STATIONS.map((def, i) => {
      const idx = this.stationSample[i];
      const s = this.ps[idx];
      return { def, index: i, s, sampleIndex: idx, km: s / 1000, x: this.px[idx], z: this.pz[idx], y: this.py[idx] };
    });
    this.bridges = BRIDGES.map(b => {
      const p = projectLL(b.lat, b.lon);
      const near = this.nearest(p.x, p.z, 10);
      return { ...b, s: near.s, x: this.px[near.index], z: this.pz[near.index], y: this.py[near.index], tx: this.tx[near.index], tz: this.tz[near.index] };
    }).sort((a, b) => a.s - b.s);
    this.settlements = SETTLEMENTS.map(st => {
      const p = projectLL(st.lat, st.lon);
      const near = this.nearest(p.x, p.z, 10);
      return { ...st, s: near.s, wx: p.x, wz: p.z };
    });
    this.depots = DEPOTS.map(id => this.stations.find(s => s.def.id === id)).filter(Boolean);
  }

  nearest(x, z, maxCells = 3) {
    const cs = this.cellSize;
    const cx = Math.floor(x / cs), cz = Math.floor(z / cs);
    let best = Infinity, bestI = 0;
    for (let r = 0; r <= maxCells; r++) {
      for (let i = -r; i <= r; i++) {
        for (let j = -r; j <= r; j++) {
          if (r > 0 && Math.abs(i) !== r && Math.abs(j) !== r) continue;
          const arr = this.hash.get((cx + i) + ',' + (cz + j));
          if (!arr) continue;
          for (const idx of arr) {
            const d2 = (this.px[idx] - x) ** 2 + (this.pz[idx] - z) ** 2;
            if (d2 < best) { best = d2; bestI = idx; }
          }
        }
      }
      if (best < (r * cs) ** 2) break;
    }
    // refine locally
    const a = Math.max(0, bestI - 8), b = Math.min(this.n - 1, bestI + 8);
    for (let i = a; i <= b; i++) {
      const d2 = (this.px[i] - x) ** 2 + (this.pz[i] - z) ** 2;
      if (d2 < best) { best = d2; bestI = i; }
    }
    return { s: this.ps[bestI], index: bestI, dist: Math.sqrt(best) };
  }

  indexAtS(s) {
    s = clamp(s, 0, this.totalLength);
    let lo = 0, hi = this.n - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (this.ps[mid] <= s) lo = mid; else hi = mid;
    }
    return lo;
  }

  sample(s, out = {}) {
    s = clamp(s, 0, this.totalLength);
    const i = this.indexAtS(s);
    const j = Math.min(this.n - 1, i + 1);
    const s0 = this.ps[i], s1 = this.ps[j];
    const t = s1 > s0 ? (s - s0) / (s1 - s0) : 0;
    out.x = lerp(this.px[i], this.px[j], t);
    out.y = lerp(this.py[i], this.py[j], t);
    out.z = lerp(this.pz[i], this.pz[j], t);
    let tx = lerp(this.tx[i], this.tx[j], t);
    let ty = lerp(this.ty[i], this.ty[j], t);
    let tz = lerp(this.tz[i], this.tz[j], t);
    const l = Math.hypot(tx, ty, tz) || 1;
    out.tx = tx / l; out.ty = ty / l; out.tz = tz / l;
    out.s = s;
    out.curv = lerp(this.curv[i], this.curv[j], t);
    out.index = i;
    return out;
  }

  // height of the rail top at a given distance
  heightAt(s) { return this.sample(s, this._tmp).y; }

  gradeAt(s) {
    const a = this.sample(s - 15, {});
    const b = this.sample(s + 15, {});
    return (b.y - a.y) / 30;
  }

  stationAtS(s, tolerance = 500) {
    let best = null, bd = tolerance;
    for (const st of this.stations) {
      const d = Math.abs(st.s - s);
      if (d < bd) { bd = d; best = st; }
    }
    return best;
  }

  stationIndexAhead(s, dir = 1) {
    let best = null;
    for (const st of this.stations) {
      if (dir > 0 && st.s > s + 1) { if (!best || st.s < best.s) best = st; }
      if (dir < 0 && st.s < s - 1) { if (!best || st.s > best.s) best = st; }
    }
    return best;
  }

  stationIndexBehind(s, dir = 1) {
    let best = null;
    for (const st of this.stations) {
      if (dir > 0 && st.s < s - 1) { if (!best || st.s > best.s) best = st; }
      if (dir < 0 && st.s > s + 1) { if (!best || st.s < best.s) best = st; }
    }
    return best;
  }

  getPosition(s, lateral = 0, out = new THREE.Vector3()) {
    const p = this.sample(s, this._tmp);
    // right vector of forward direction
    const rx = -p.tz, rz = p.tx;
    out.set(p.x + rx * lateral, p.y, p.z + rz * lateral);
    return out;
  }

  getHeading(s) {
    const p = this.sample(s, this._tmp);
    return Math.atan2(p.tx, p.tz);
  }

  // speed limit derived from curvature, region and station proximity (km/h)
  speedLimitAt(s) {
    const p = this.sample(s, this._tmp);
    let v = 120;
    const r = p.curv > 1e-6 ? 1 / p.curv : 1e6;
    if (r < 2000) v = Math.min(v, Math.max(45, Math.sqrt(r * 0.55) * 3.6 * 0.55));
    // station approach limits
    for (const st of this.stations) {
      const d = Math.abs(st.s - s);
      if (d < 900) v = Math.min(v, 40 + (d / 900) * 60);
      else if (d < 2000) v = Math.min(v, 100);
    }
    for (const br of this.bridges) {
      const d = Math.abs(br.s - s);
      if (d < 400) v = Math.min(v, 60 + (d / 400) * 40);
    }
    return Math.round(v / 5) * 5;
  }

  regionAt(s) {
    const st = this.stationAtS(s, 1e9);
    return st ? st.def.region : 'Республика Карелия';
  }
}

export const lineProjection = { LAT0, LON0, M_PER_DEG_LAT, M_PER_DEG_LON };
