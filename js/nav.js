// ============================================================
// Навигационная сетка A* и проверка прямой видимости
// ============================================================
export class NavGrid {
  constructor(bounds, rects, cell = 4) {
    this.b = bounds; this.cell = cell;
    this.min = -bounds; this.n = Math.ceil((bounds * 2) / cell);
    this.rects = rects.map(r => ({ minX: r.minX - .45, maxX: r.maxX + .45, minZ: r.minZ - .45, maxZ: r.maxZ + .45 }));
    this.blocked = new Uint8Array(this.n * this.n);
    this._build();
  }
  _cx(i) { return this.min + (i + .5) * this.cell; }
  _idx(i, j) { return j * this.n + i; }
  _ci(x) { return Math.floor((x - this.min) / this.cell); }
  _free(i, j) {
    if (i < 0 || j < 0 || i >= this.n || j >= this.n) return false;
    return !this.blocked[j * this.n + i];
  }
  _build() {
    const n = this.n;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = this._cx(i), z = this._cx(j);
      let b = 0;
      for (const r of this.rects) if (x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ) { b = 1; break; }
      // край арены
      if (Math.abs(x) > this.b - 2 || Math.abs(z) > this.b - 2) b = 1;
      this.blocked[j * n + i] = b;
    }
  }
  nearestFree(x, z) {
    let i = this._ci(x), j = this._ci(z);
    i = Math.max(0, Math.min(this.n - 1, i)); j = Math.max(0, Math.min(this.n - 1, j));
    if (this._free(i, j)) return [i, j];
    for (let r = 1; r < 12; r++) {
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.abs(di) !== r && Math.abs(dj) !== r) continue;
        if (this._free(i + di, j + dj)) return [i + di, j + dj];
      }
    }
    return [i, j];
  }
  findPath(sx, sz, tx, tz) {
    const n = this.n;
    const [si, sj] = this.nearestFree(sx, sz);
    const [ti, tj] = this.nearestFree(tx, tz);
    const start = this._idx(si, sj), goal = this._idx(ti, tj);
    if (start === goal) return [{ x: this._cx(ti), z: this._cx(tj) }];
    const total = n * n;
    const gScore = new Float32Array(total).fill(Infinity);
    const fScore = new Float32Array(total).fill(Infinity);
    const came = new Int32Array(total).fill(-1);
    const closed = new Uint8Array(total);
    const open = [start]; gScore[start] = 0;
    const h = (i, j) => { const dx = Math.abs(i - ti), dz = Math.abs(j - tj); return (dx + dz) + (Math.SQRT2 - 2) * Math.min(dx, dz); };
    fScore[start] = h(si, sj);
    const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
    let guard = 0;
    while (open.length && guard++ < 6000) {
      // выбор минимального f (open маленький, линейный поиск достаточен)
      let bi = 0; for (let k = 1; k < open.length; k++) if (fScore[open[k]] < fScore[open[bi]]) bi = k;
      const cur = open[bi]; open[bi] = open[open.length - 1]; open.pop();
      if (cur === goal) break;
      if (closed[cur]) continue; closed[cur] = 1;
      const ci = cur % n, cj = (cur - ci) / n;
      for (const [di, dj, cost] of dirs) {
        const ni = ci + di, nj = cj + dj;
        if (!this._free(ni, nj)) continue;
        if (di && dj && (!this._free(ci + di, cj) || !this._free(ci, cj + dj))) continue;
        const nidx = this._idx(ni, nj); if (closed[nidx]) continue;
        const ng = gScore[cur] + cost;
        if (ng < gScore[nidx]) {
          came[nidx] = cur; gScore[nidx] = ng; fScore[nidx] = ng + h(ni, nj);
          open.push(nidx);
        }
      }
    }
    if (came[goal] === -1) return [];
    const raw = []; let c = goal; let guard2 = 0;
    while (c !== -1 && guard2++ < 3000) { const i = c % n, j = (c - i) / n; raw.push({ x: this._cx(i), z: this._cx(j) }); if (c === start) break; c = came[c]; }
    raw.reverse();
    // сглаживание по свободным клеткам
    const smooth = [raw[0]];
    let a = 0;
    while (a < raw.length - 1) {
      let far = a + 1;
      for (let b = raw.length - 1; b > a + 1; b--) { if (this._lineFree(raw[a].x, raw[a].z, raw[b].x, raw[b].z)) { far = b; break; } }
      smooth.push(raw[far]); a = far;
    }
    return smooth.slice(1);
  }
  _lineFree(ax, az, bx, bz) {
    const dist = Math.hypot(bx - ax, bz - az); const steps = Math.ceil(dist / (this.cell * .35));
    for (let k = 0; k <= steps; k++) {
      const t = k / steps, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      const i = this._ci(x), j = this._ci(z);
      if (!this._free(i, j)) return false;
    }
    return true;
  }
}

// Пересечение отрезка с прямоугольником (slab method)
export function segRect(ax, az, bx, bz, r) {
  let tmin = 0, tmax = 1; const dx = bx - ax, dz = bz - az;
  if (Math.abs(dx) < 1e-8) { if (ax < r.minX || ax > r.maxX) return false; }
  else {
    let t1 = (r.minX - ax) / dx, t2 = (r.maxX - ax) / dx; if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) return false;
  }
  if (Math.abs(dz) < 1e-8) { if (az < r.minZ || az > r.maxZ) return false; }
  else {
    let t1 = (r.minZ - az) / dz, t2 = (r.maxZ - az) / dz; if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) return false;
  }
  return true;
}

export function hasLOS(ax, az, bx, bz, rects, ignoreKind = true) {
  for (const r of rects) {
    if (ignoreKind && r.kind === 'barrier') continue;
    if (segRect(ax, az, bx, bz, r)) return false;
  }
  return true;
}
