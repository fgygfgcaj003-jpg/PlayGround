import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const buf = fs.readFileSync(process.argv[2]);
const name = process.argv[3];
new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', (gltf) => {
  const root = gltf.scene; root.updateMatrixWorld(true);
  const mesh = root.getObjectByName(name);
  if (!mesh) { console.log('missing', name); return; }
  mesh.updateMatrixWorld(true);
  const g = mesh.geometry;
  const pos = g.attributes.position;
  const idx = g.index ? g.index.array : null;
  const nTri = (idx ? idx.length : pos.count) / 3;
  const parent = new Int32Array(pos.count);
  for (let i = 0; i < parent.length; i++) parent[i] = i;
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a, b) => { a = find(a); b = find(b); if (a !== b) parent[b] = a; };
  for (let t = 0; t < nTri; t++) {
    const a = idx ? idx[t * 3] : t * 3, b = idx ? idx[t * 3 + 1] : t * 3 + 1, c = idx ? idx[t * 3 + 2] : t * 3 + 2;
    union(a, b); union(b, c);
  }
  const comps = new Map();
  const v = new THREE.Vector3();
  for (let t = 0; t < nTri; t++) {
    const a = idx ? idx[t * 3] : t * 3;
    const r = find(a);
    let c = comps.get(r);
    if (!c) { c = { tris: 0, min: new THREE.Vector3(1e9, 1e9, 1e9), max: new THREE.Vector3(-1e9, -1e9, -1e9) }; comps.set(r, c); }
    c.tris++;
    for (let k = 0; k < 3; k++) {
      const vi = idx ? idx[t * 3 + k] : t * 3 + k;
      v.fromBufferAttribute(pos, vi).applyMatrix4(mesh.matrixWorld);
      c.min.min(v); c.max.max(v);
    }
  }
  const rows = [...comps.values()].sort((a, b) => b.tris - a.tris);
  console.log('mesh', name, 'tris', nTri, 'components', rows.length);
  for (const c of rows.slice(0, 40)) {
    const size = c.max.clone().sub(c.min);
    console.log('tris', c.tris, 'center', c.min.clone().add(c.max).multiplyScalar(.5).toArray().map(x => +x.toFixed(2)), 'size', size.toArray().map(x => +x.toFixed(2)));
  }
});
