import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const q = new URLSearchParams(location.search);
const file = q.get('m') === 'apache' ? './apache.glb' : './mi35.glb';
const mode = q.get('mode') || 'parts';
const spin = q.get('spin') !== '0';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x18202a);
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.01, 5000);
const controls = new OrbitControls(camera, renderer.domElement);
scene.add(new THREE.HemisphereLight(0xbfd8ff, 0x29301f, 2.2));
const d1 = new THREE.DirectionalLight(0xffffff, 2.6); d1.position.set(4, 8, 6); scene.add(d1);
const d2 = new THREE.DirectionalLight(0xaad4ff, 1.2); d2.position.set(-6, -4, -5); scene.add(d2);

const palette = [0xff5959, 0x59a6ff, 0x7dff8a, 0xffd559, 0xff7de0, 0x59fff0, 0xb98cff, 0xff9a59, 0xc8ff59, 0x7d9bff, 0xff6b9e, 0x6bffbf, 0xe0e0e0];
const info = document.getElementById('info');
const gltf = await new GLTFLoader().loadAsync(file);
const root = gltf.scene;
const holder = new THREE.Group(); holder.add(root); scene.add(holder);
root.updateWorldMatrix(true, true);
let box = new THREE.Box3().setFromObject(root);
const size = box.getSize(new THREE.Vector3());
const center = box.getCenter(new THREE.Vector3());
// center the model
root.position.sub(center);
const maxDim = Math.max(size.x, size.y, size.z);
const scale = 6 / maxDim;
holder.scale.setScalar(scale);
holder.rotation.x = 0;

const rows = [];
let totalTris = 0;
root.traverse(o => {
  if (!o.isMesh) return;
  const g = o.geometry;
  const tris = g.index ? g.index.count / 3 : g.attributes.position.count / 3;
  totalTris += tris;
  const b = new THREE.Box3().setFromObject(o);
  const s = b.getSize(new THREE.Vector3());
  const c = b.getCenter(new THREE.Vector3());
  const matName = Array.isArray(o.material) ? o.material.map(m => m.name).join(',') : o.material?.name;
  rows.push({ name: o.name, mat: matName, tris: Math.round(tris), size: [s.x, s.y, s.z].map(v => +v.toFixed(2)), center: [c.x - center.x, c.y - center.y, c.z - center.z].map(v => +v.toFixed(2)) });
  if (mode === 'parts') {
    const idx = rows.length - 1;
    o.material = new THREE.MeshStandardMaterial({ color: palette[idx % palette.length], roughness: .6, metalness: .25, skinning: false });
    o.castShadow = false;
  } else if (o.material) {
    o.material.side = THREE.DoubleSide;
  }
});
info.textContent = [
  `file: ${file}  mode: ${mode}`,
  `overall size: ${[size.x, size.y, size.z].map(v => v.toFixed(2)).join(' x ')}  tris: ${Math.round(totalTris)}`,
  `mesh# | name | material | tris | size | center(rel)`,
  ...rows.map((r, i) => `${String(i).padStart(2)} | ${r.name.padEnd(16)} | ${String(r.mat).padEnd(18)} | ${String(r.tris).padStart(6)} | ${r.size.join(',')} | ${r.center.join(',')}`)
].join('\n');

// axes at model center: X red, Y green, Z blue
scene.add(new THREE.AxesHelper(Math.max(size.x, size.y, size.z) * scale * .65));
camera.position.set(7, 5, 7);
controls.target.set(0, 0, 0);
controls.update();
renderer.domElement.dataset.ready = '1';
window.THREE = THREE;
window.__view = { scene, camera, controls, root, holder, rows, size, center };
window.__setOnly = (idx) => { let i = 0; root.traverse(o => { if (o.isMesh) { o.visible = (idx == null || i === idx); i++; } }); };
window.__fit = () => {
  const b = new THREE.Box3();
  root.traverse(o => { if (o.isMesh && o.visible) b.expandByObject(o); });
  if (b.isEmpty()) return;
  const c = b.getCenter(new THREE.Vector3());
  const s = b.getSize(new THREE.Vector3());
  const r = Math.max(s.x, s.y, s.z) * 1.5;
  camera.position.set(c.x + r * .8, c.y + r * .7, c.z + r * .8);
  controls.target.copy(c); controls.update();
};
window.__setCam = (x, y, z, tx = 0, ty = 0, tz = 0) => { camera.position.set(x, y, z); controls.target.set(tx, ty, tz); controls.update(); };

let t = 0;
function loop() {
  requestAnimationFrame(loop);
  if (spin) { t += 0.004; holder.rotation.y = t * 3; }
  renderer.render(scene, camera);
}
loop();
