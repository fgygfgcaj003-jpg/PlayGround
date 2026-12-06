import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const path = process.argv[2];
const buf = fs.readFileSync(path);
const loader = new GLTFLoader();
loader.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', (gltf) => {
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  const fmt = v => v.toArray().map(x => +x.toFixed(2));
  for (const n of process.argv.slice(3)) {
    const o = root.getObjectByName(n);
    if (!o) { console.log(n, 'MISSING'); continue; }
    console.log('\n###', n, 'localpos', fmt(o.position), 'worldpos', fmt(o.getWorldPosition(new THREE.Vector3())));
    o.traverse(c => {
      if (!c.isMesh) return;
      const b = new THREE.Box3().setFromObject(c);
      console.log('  mesh', c.name, 'tris', (c.geometry.index?.count || c.geometry.attributes.position.count) / 3 | 0, 'box', fmt(b.min), fmt(b.max));
    });
  }
});
