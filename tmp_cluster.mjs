import fs from 'fs';
import { NodeIO } from '@gltf-transform/core';
import { Primitive } from '@gltf-transform/core';

const input = process.argv[2];
const output = process.argv[3];
const gridSize = Number(process.argv[4] || 0.25);
const overrides = JSON.parse(process.argv[5] || '{}');

const io = new NodeIO();
const doc = await io.read(input);
const root = doc.getRoot();

// Map mesh -> node names
const meshNames = new Map();
for (const node of root.listNodes()) {
  const mesh = node.getMesh();
  if (!mesh) continue;
  const arr = meshNames.get(mesh) || [];
  arr.push(node.getName());
  meshNames.set(mesh, arr);
}

let before = 0, after = 0, changed = 0;
for (const mesh of root.listMeshes()) {
  const names = meshNames.get(mesh) || [mesh.getName()];
  for (const prim of mesh.listPrimitives()) {
    const posAcc = prim.getAttribute('POSITION');
    if (!posAcc) continue;
    const pos = posAcc.getArray();
    const vertCount = posAcc.getCount();
    const indexAcc = prim.getIndices();
    const indices = indexAcc ? indexAcc.getArray() : null;
    const triCount = (indices ? indices.length : vertCount) / 3;
    before += triCount;

    // choose grid size by matching node/mesh name
    let grid = gridSize;
    for (const [key, val] of Object.entries(overrides)) {
      if (names.some(n => n.includes(key)) || mesh.getName().includes(key)) grid = val;
    }
    if (grid <= 0 || triCount < 40) { after += triCount; continue; }

    const normalAcc = prim.getAttribute('NORMAL');
    const uvAcc = prim.getAttribute('TEXCOORD_0');
    const normals = normalAcc ? normalAcc.getArray() : null;
    const uvs = uvAcc ? uvAcc.getArray() : null;
    const inv = 1 / grid;
    const cellMap = new Map(); // key -> {pos:[x,y,z], n:[x,y,z], uv:[u,v], count, index}
    const remap = new Int32Array(vertCount);
    const reps = [];
    for (let i = 0; i < vertCount; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
      const key = `${Math.round(x * inv)},${Math.round(y * inv)},${Math.round(z * inv)}`;
      let c = cellMap.get(key);
      if (!c) {
        c = { pos: [0, 0, 0], n: [0, 0, 0], uv: [0, 0], count: 0, index: reps.length };
        cellMap.set(key, c);
        reps.push(c);
      }
      c.pos[0] += x; c.pos[1] += y; c.pos[2] += z; c.count++;
      if (normals) { c.n[0] += normals[i * 3]; c.n[1] += normals[i * 3 + 1]; c.n[2] += normals[i * 3 + 2]; }
      if (uvs) { c.uv[0] += uvs[i * 2]; c.uv[1] += uvs[i * 2 + 1]; }
      remap[i] = c.index;
    }
    const outPos = new Float32Array(reps.length * 3);
    const outNrm = normals ? new Float32Array(reps.length * 3) : null;
    const outUv = uvs ? new Float32Array(reps.length * 2) : null;
    for (let i = 0; i < reps.length; i++) {
      const c = reps[i];
      outPos[i * 3] = c.pos[0] / c.count;
      outPos[i * 3 + 1] = c.pos[1] / c.count;
      outPos[i * 3 + 2] = c.pos[2] / c.count;
      if (outNrm) {
        let nx = c.n[0], ny = c.n[1], nz = c.n[2];
        const len = Math.hypot(nx, ny, nz) || 1;
        outNrm[i * 3] = nx / len; outNrm[i * 3 + 1] = ny / len; outNrm[i * 3 + 2] = nz / len;
      }
      if (outUv) {
        outUv[i * 2] = c.uv[0] / c.count;
        outUv[i * 2 + 1] = c.uv[1] / c.count;
      }
    }
    const srcTris = indices ? indices : null;
    const outIndices = [];
    const nTris = triCount;
    for (let t = 0; t < nTris; t++) {
      const a = srcTris ? srcTris[t * 3] : t * 3;
      const b = srcTris ? srcTris[t * 3 + 1] : t * 3 + 1;
      const c = srcTris ? srcTris[t * 3 + 2] : t * 3 + 2;
      const na = remap[a], nb = remap[b], nc = remap[c];
      if (na === nb || nb === nc || na === nc) continue;
      outIndices.push(na, nb, nc);
    }
    if (outIndices.length < 9) { after += triCount; continue; }
    after += outIndices.length / 3;
    changed++;

    const buffer = root.listBuffers()[0];
    posAcc.setArray(outPos);
    normalAcc?.setArray(outNrm);
    uvAcc?.setArray(outUv);
    let newIdx = indexAcc;
    if (!newIdx) {
      newIdx = doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(outIndices)).setBuffer(buffer);
    } else {
      const Ctor = newIdx.getArray() instanceof Uint32Array ? Uint32Array : newIdx.getArray() instanceof Uint16Array ? Uint32Array : Uint32Array;
      newIdx.setArray(new Uint32Array(outIndices));
    }
    prim.setIndices(newIdx);
  }
}
console.log('tris', Math.round(before), '->', Math.round(after), 'prims changed', changed);
await io.write(output, doc);
