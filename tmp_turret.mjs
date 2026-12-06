import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const buf = fs.readFileSync(process.argv[2]);
const cutoff = Number(process.argv[3]);
new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', (gltf) => {
  const root = gltf.scene; root.updateMatrixWorld(true);
  let count = 0, sx = 0, sy = 0, sz = 0;
  const min = new THREE.Vector3(1e9, 1e9, 1e9), max = new THREE.Vector3(-1e9, -1e9, -1e9);
  const v = new THREE.Vector3();
  const perMat = new Map();
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    const g = mesh.geometry; const pos = g.attributes.position; const idx = g.index?.array;
    const nTri = (idx ? idx.length : pos.count) / 3;
    let mc = 0, mcx = 0, mcy = 0, mcz = 0;
    for (let t = 0; t < nTri; t++) {
      const a = idx ? idx[t*3] : t*3, b = idx ? idx[t*3+1] : t*3+1, c = idx ? idx[t*3+2] : t*3+2;
      const ax = pos.getX(a), ay = pos.getY(a), az = pos.getZ(a);
      const bx = pos.getX(b), by = pos.getY(b), bz = pos.getZ(b);
      const cx = pos.getX(c), cy = pos.getY(c), cz = pos.getZ(c);
      const ty = (ay + by + cy) / 3;
      if (ty < cutoff) continue;
      const tx = (ax + bx + cx) / 3, tz = (az + bz + cz) / 3;
      count++; sx += tx; sy += ty; sz += tz;
      v.set(tx, ty, tz); min.min(v); max.max(v);
      mc++; mcx += tx; mcy += ty; mcz += tz;
    }
    if (mc) perMat.set(mesh.material.name || mesh.name, (perMat.get(mesh.material.name || mesh.name) || 0) + mc);
  });
  console.log('cutoff', cutoff, 'tris', count, 'centroid', [sx/count, sy/count, sz/count].map(v=>+v.toFixed(2)));
  console.log('bbox', min.toArray().map(v=>+v.toFixed(2)), max.toArray().map(v=>+v.toFixed(2)));
  console.log('by material', [...perMat.entries()].sort((a,b)=>b[1]-a[1]));
});
