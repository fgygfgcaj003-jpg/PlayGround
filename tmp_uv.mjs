import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const buf = fs.readFileSync(process.argv[2]);
const target = process.argv[3];
new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', (gltf) => {
  const root = gltf.scene; root.updateMatrixWorld(true);
  const mesh = root.getObjectByName(target);
  if (!mesh) { console.log('missing'); return; }
  const p = mesh.geometry.attributes.position, uv = mesh.geometry.attributes.uv, idx = mesh.geometry.index?.array;
  const n = idx ? idx.length : p.count;
  const stats = (getA, getB) => {
    let sa=0,sb=0,sa2=0,sb2=0,sab=0,mina=1e9,maxa=-1e9,minb=1e9,maxb=-1e9;
    for (let i=0;i<n;i++){const vi=idx?idx[i]:i;const a=getA(vi),b=getB(vi);sa+=a;sb+=b;sa2+=a*a;sb2+=b*b;sab+=a*b;mina=Math.min(mina,a);maxa=Math.max(maxa,a);minb=Math.min(minb,b);maxb=Math.max(maxb,b);}
    const ma=sa/n,mb=sb/n;const cov=sab/n-ma*mb;const va=sa2/n-ma*ma,vb=sb2/n-mb*mb;
    return {corr:+ (cov/Math.sqrt(va*vb||1)).toFixed(2), rangeA:[+mina.toFixed(2),+maxa.toFixed(2)], rangeB:[+minb.toFixed(2),+maxb.toFixed(2)]};
  };
  console.log('x-u', stats(i=>p.getX(i),i=>uv.getX(i)));
  console.log('x-v', stats(i=>p.getX(i),i=>uv.getY(i)));
  console.log('y-u', stats(i=>p.getY(i),i=>uv.getX(i)));
  console.log('y-v', stats(i=>p.getY(i),i=>uv.getY(i)));
  console.log('z-u', stats(i=>p.getZ(i),i=>uv.getX(i)));
  console.log('z-v', stats(i=>p.getZ(i),i=>uv.getY(i)));
});
