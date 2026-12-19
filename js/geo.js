// Geometry helpers for following the curving railway.
import * as THREE from 'three';

export function ribbonGeometry(route, s0, s1, latCenter, width, y, step = 2, uScale = 1, vScale = 0.08) {
  const n = Math.max(2, Math.ceil((s1 - s0) / step) + 1);
  const positions = [];
  const uvs = [];
  const normals = [];
  const indices = [];
  const half = width / 2;
  for (let i = 0; i < n; i++) {
    const s = s0 + ((s1 - s0) * i) / (n - 1);
    const nrm = route.normalAt(s);
    const p = route.pointAt(s, latCenter, y);
    const lx = p.x - nrm.x * half, lz = p.z - nrm.z * half;
    const rx = p.x + nrm.x * half, rz = p.z + nrm.z * half;
    positions.push(lx, y, lz, rx, y, rz);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(0, s * vScale, uScale, s * vScale);
    if (i < n - 1) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  return g;
}

// Vertical strip following the line, facing outward (side = +1 toward +lat, -1 toward -lat).
export function verticalRibbon(route, s0, s1, lat, y0, y1, side = 1, step = 2, vScale = 0.1) {
  const n = Math.max(2, Math.ceil((s1 - s0) / step) + 1);
  const positions = [];
  const uvs = [];
  const normals = [];
  const indices = [];
  for (let i = 0; i < n; i++) {
    const s = s0 + ((s1 - s0) * i) / (n - 1);
    const nrm = route.normalAt(s);
    const p = route.pointAt(s, lat, 0);
    positions.push(p.x, y0, p.z, p.x, y1, p.z);
    normals.push(nrm.x * side, 0, nrm.z * side, nrm.x * side, 0, nrm.z * side);
    uvs.push(0, s * vScale, 1, s * vScale);
    if (i < n - 1) {
      const a = i * 2;
      if (side > 0) indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      else indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  return g;
}

export function localToWorld(base, yaw, lx, lz) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return { x: base.x + lx * c + lz * s, z: base.z - lx * s + lz * c };
}

export function addLocalBox(sb, base, yaw, lx, ly, lz, w, h, d, mat, rx = 0, ry = 0, rz = 0) {
  const p = localToWorld(base, yaw, lx, lz);
  sb.box(w, h, d, mat, p.x, ly, p.z, rx, yaw + ry, rz);
  return p;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
