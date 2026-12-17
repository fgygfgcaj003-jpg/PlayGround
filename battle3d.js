
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.171.0/build/three.module.js';

const view = document.querySelector('#threeBattle');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9b9f91);
scene.fog = new THREE.Fog(0x9b9f91, 190, 780);
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 1200);
const renderer = new THREE.WebGLRenderer({ canvas: view, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

scene.add(new THREE.HemisphereLight(0xdce5e4, 0x484333, 2.0));
const sun = new THREE.DirectionalLight(0xffedce, 3.0);
sun.position.set(-110, 150, 70);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -260; sun.shadow.camera.right = 260;
sun.shadow.camera.top = 260; sun.shadow.camera.bottom = -260;
sun.shadow.bias = -0.0004;
scene.add(sun);

const mats = {
  grass: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, map: makeGroundTexture() }),
  dark: new THREE.MeshStandardMaterial({ color: 0x252721, roughness: 0.96, metalness: 0.08 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x56574d, roughness: 0.72, metalness: 0.35 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x514535, roughness: 1 }),
  foliage: new THREE.MeshStandardMaterial({ color: 0x3e4835, roughness: 1 }),
  stone: new THREE.MeshStandardMaterial({ color: 0x676556, roughness: 1 }),
  smoke: new THREE.MeshStandardMaterial({ color: 0x363832, roughness: 1 })
};
let player = null, entities = [], shells = [], particles = [], entityMeshes = new Map(), shellMeshes = [], particleMeshes = [], worldGroup = null;

function makeGroundTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'); g.fillStyle = '#77765b'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) {
    const shade = 62 + Math.random() * 92;
    g.fillStyle = `rgba(${shade * .78 | 0},${shade * .78 | 0},${shade * .56 | 0},${Math.random() * .23})`;
    const size = 1 + Math.random() * 5; g.fillRect(Math.random() * 512, Math.random() * 512, size, size * .7);
  }
  const texture = new THREE.CanvasTexture(c); texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(28, 28); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}
function box(parent, w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z); mesh.castShadow = cast; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function cylinder(parent, rt, rb, h, material, x, y, z, segments = 12) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material);
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function makeTerrain() {
  worldGroup = new THREE.Group(); scene.add(worldGroup);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1100, 1100), mats.grass);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; worldGroup.add(ground);
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x514c3c, roughness: 1 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(900, 42), roadMat);
  road.rotation.x = -Math.PI / 2; road.position.set(0, 0.035, -85); worldGroup.add(road);
  const road2 = new THREE.Mesh(new THREE.PlaneGeometry(28, 620), roadMat);
  road2.rotation.x = -Math.PI / 2; road2.position.set(95, 0.04, -25); worldGroup.add(road2);
  for (let i = 0; i < 26; i++) {
    const x = (Math.random() - .5) * 780, z = (Math.random() - .5) * 720;
    if (Math.abs(z + 85) < 33 || Math.abs(x - 95) < 25) continue;
    if (i % 5 === 0) makeRuin(worldGroup, x, z);
    else makeTree(worldGroup, x, z, .8 + Math.random() * 1.2);
  }
  for (let i = 0; i < 42; i++) {
    const x = (Math.random() - .5) * 700, z = (Math.random() - .5) * 700;
    if (Math.abs(z + 85) < 28) continue;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + Math.random() * 2.5, 0), i % 2 ? mats.stone : mats.wood);
    rock.position.set(x, .6, z); rock.scale.y = .45; rock.rotation.set(Math.random(), Math.random(), Math.random());
    rock.castShadow = true; rock.receiveShadow = true; worldGroup.add(rock);
  }
  makeBunker(worldGroup, 170, -110);
  makeCrashedPlane(worldGroup, -120, -20);
}
function makeTree(parent, x, z, scale) {
  const tree = new THREE.Group(); tree.position.set(x, 0, z); tree.scale.setScalar(scale); parent.add(tree);
  cylinder(tree, .22, .42, 4.2, mats.wood, 0, 2.1, 0, 7);
  for (let i = 0; i < 3; i++) {
    const crown = new THREE.Mesh(new THREE.ConeGeometry(2.1 - i * .38, 3.8, 7), mats.foliage);
    crown.position.set(0, 4 + i * 1.6, 0); crown.rotation.y = i * .7; crown.castShadow = true; tree.add(crown);
  }
}
function makeRuin(parent, x, z) {
  const ruin = new THREE.Group(); ruin.position.set(x, 0, z); ruin.rotation.y = Math.random() * Math.PI; parent.add(ruin);
  const wall = new THREE.MeshStandardMaterial({ color: 0x676052, roughness: 1 });
  box(ruin, 10, 4, .8, wall, 0, 2, 0); box(ruin, .8, 3, 8, wall, -4.7, 1.5, -3.4);
  box(ruin, 3, 2, .8, wall, 3.2, 1, 3.5);
  box(ruin, 12, .5, 10, mats.wood, 0, .25, 0, false);
}
function makeBunker(parent, x, z) {
  const bunker = new THREE.Group(); bunker.position.set(x, 0, z); bunker.rotation.y = -.35; parent.add(bunker);
  box(bunker, 17, 5.5, 12, mats.stone, 0, 2.75, 0);
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 3, 4), mats.stone);
  roof.rotation.y = Math.PI / 4; roof.position.set(0, 6.3, 0); roof.scale.set(1, .6, .8); roof.castShadow = true; bunker.add(roof);
  box(bunker, 5.6, 1.5, .5, mats.dark, 0, 3, 6.15, false);
  box(bunker, 1, 2.4, .65, mats.steel, 0, 1.3, 6.1, false);
}
function makeCrashedPlane(parent, x, z) {
  const plane = new THREE.Group(); plane.position.set(x, .45, z); plane.rotation.y = .6; plane.rotation.z = .12; parent.add(plane);
  box(plane, 3.2, 1.2, 18, mats.steel, 0, 1.3, 0);
  box(plane, 23, .42, 5, mats.steel, 0, 1.55, -1.5);
  box(plane, 9, .3, 3, mats.steel, 0, 1.6, 7.5);
  const prop = new THREE.Group(); prop.position.set(0, 1.3, 9); plane.add(prop);
  for (let i = 0; i < 3; i++) { const blade = box(prop, .25, 5, .2, mats.dark, 0, 0, 0, false); blade.rotation.z = i * Math.PI * 2 / 3; }
  plane.rotation.x = -.14;
}

const sovietPaint = new THREE.MeshStandardMaterial({ color: 0x586044, roughness: .8, metalness: .22 });
const germanPaint = new THREE.MeshStandardMaterial({ color: 0x55564b, roughness: .72, metalness: .28 });
const playerPaint = new THREE.MeshStandardMaterial({ color: 0x777b54, roughness: .72, metalness: .24 });
const markingMat = new THREE.MeshStandardMaterial({ color: 0xb8b18d, roughness: .8 });
function tankModel(entity, isPlayer = false) {
  const root = new THREE.Group(); const paint = isPlayer ? playerPaint : entity.team === 'ally' ? sovietPaint : germanPaint;
  const german = entity.team === 'enemy'; const heavy = /kv|tiger|sturm/i.test(entity.type || '');
  const hullW = heavy ? 4.7 : 3.8, hullL = heavy ? 7.5 : 6.2;
  const trackMat = mats.dark;
  box(root, hullW + 1.5, 1.25, hullL + .25, trackMat, 0, .66, 0);
  box(root, hullW, 1.4, hullL, paint, 0, 1.35, -.15);
  const glacis = box(root, hullW - .24, .65, 2.2, paint, 0, 1.88, 2.0);
  glacis.rotation.x = -.22;
  box(root, hullW + .1, .24, .9, mats.steel, 0, 1.75, -3.1);
  for (const side of [-1, 1]) {
    box(root, .85, 1.3, hullL + .3, trackMat, side * (hullW / 2 + .28), .8, 0);
    for (let i = 0; i < 6; i++) {
      const wheel = cylinder(root, .68, .68, .22, i % 2 ? mats.steel : mats.dark, side * (hullW / 2 + .36), .8, -2.45 + i * .96, 12);
      wheel.rotation.z = Math.PI / 2;
      const hub = cylinder(root, .24, .24, .24, german ? markingMat : paint, side * (hullW / 2 + .49), .8, -2.45 + i * .96, 10);
      hub.rotation.z = Math.PI / 2;
    }
    box(root, .96, .14, hullL + .25, mats.steel, side * (hullW / 2 + .28), 1.52, 0, false);
  }
  if (german) {
    for (let i = -1; i <= 1; i++) box(root, .18, .5, 1.1, mats.steel, i * .48, 2.04, -2.7, false);
  }
  const turret = new THREE.Group(); turret.position.set(0, 2.05, -.15); root.add(turret);
  const turretW = entity.type === 'kv' ? 3.8 : entity.type === 'tiger' ? 3.2 : 2.7;
  const turretL = entity.type === 'kv' ? 3.4 : 2.75;
  box(turret, turretW, entity.type === 'kv' ? 2.0 : 1.25, turretL, paint, 0, .55, 0);
  box(turret, turretW - .35, .16, turretL - .3, paint, 0, 1.27, -.04, false);
  cylinder(turret, 1.35, 1.35, .28, mats.steel, 0, -.18, -.1, 20);
  const barrel = cylinder(turret, .16, .25, entity.type === 'sturm' ? 3.8 : 4.2, mats.steel, 0, .57, 2.25, 12);
  barrel.rotation.x = Math.PI / 2;
  const muzzle = cylinder(turret, .28, .22, .45, mats.dark, 0, .57, entity.type === 'sturm' ? 4.1 : 4.4, 12);
  muzzle.rotation.x = Math.PI / 2;
  box(turret, .7, .55, .8, paint, 0, 1.45, -.65);
  if (!german) {
    const star = new THREE.Mesh(new THREE.CircleGeometry(.44, 5), new THREE.MeshBasicMaterial({ color: 0xa54232, side: THREE.DoubleSide }));
    star.position.set(0, 1.37, .1); star.rotation.x = -Math.PI / 2; turret.add(star);
  }
  root.userData.turret = turret; root.userData.entity = entity;
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return root;
}
function addEntity(entity, isPlayer = false) {
  const model = tankModel(entity, isPlayer); scene.add(model); entityMeshes.set(entity, model); return model;
}
function syncEntities() {
  const active = new Set([player, ...entities].filter(Boolean));
  for (const [entity, model] of entityMeshes) {
    if (!active.has(entity)) { scene.remove(model); disposeGroup(model); entityMeshes.delete(entity); }
  }
  for (const entity of active) {
    let model = entityMeshes.get(entity);
    if (!model) model = addEntity(entity, entity === player);
    model.visible = entity === player || entity.alive !== false;
    model.position.set(entity.x || 0, 0, entity.z || 0);
    model.rotation.y = entity.yaw || 0;
    const turret = model.userData.turret;
    if (turret) turret.rotation.y = entity === player ? 0 : Math.sin(performance.now() * .0003 + (entity.x || 0)) * .06;
    if (!model.visible && entity.hp <= 0) model.rotation.z = .12;
  }
}
function disposeGroup(group) {
  group.traverse(o => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); });
}
function syncShells() {
  while (shellMeshes.length < shells.length) {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(new THREE.SphereGeometry(.22, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffc66b })));
    group.add(new THREE.Mesh(new THREE.SphereGeometry(.42, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff8a36, transparent: true, opacity: .35 })));
    scene.add(group); shellMeshes.push(group);
  }
  for (let i = 0; i < shellMeshes.length; i++) {
    const mesh = shellMeshes[i], shell = shells[i]; mesh.visible = !!shell;
    if (shell) { mesh.position.set(shell.x, shell.y, shell.z); mesh.rotation.y = Math.atan2(shell.vx, shell.vz); }
  }
  while (shellMeshes.length > shells.length) scene.remove(shellMeshes.pop());
}
function syncParticles() {
  const shown = particles.slice(0, 120);
  while (particleMeshes.length < shown.length) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(.18, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffa04b, transparent: true }));
    scene.add(mesh); particleMeshes.push(mesh);
  }
  for (let i = 0; i < particleMeshes.length; i++) {
    const mesh = particleMeshes[i], p = shown[i]; mesh.visible = !!p;
    if (p) { mesh.position.set(p.x, p.y, p.z); mesh.scale.setScalar(Math.max(.25, Math.min(2, p.life || 0))); mesh.material.opacity = Math.max(.12, Math.min(1, p.life || 0)); }
  }
}
function resize() {
  const width = Math.max(1, window.innerWidth), height = Math.max(1, window.innerHeight);
  renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
function renderBattle3D(state) {
  if (!state?.player) return;
  resize();
  player = state.player; entities = state.enemies || []; shells = state.shells || []; particles = state.particles || [];
  syncEntities(); syncShells(); syncParticles();
  const yaw = player.yaw || 0, pitch = player.pitch || 0;
  const forwardX = Math.sin(yaw), forwardZ = Math.cos(yaw);
  const desired = new THREE.Vector3(player.x - forwardX * 15, 8.5, player.z - forwardZ * 15);
  camera.position.lerp(desired, .16);
  const look = new THREE.Vector3(player.x + forwardX * 13, 2.4 + pitch * 18, player.z + forwardZ * 13);
  camera.lookAt(look);
  renderer.render(scene, camera);
}
makeTerrain();
resize();
window.renderBattle3D = renderBattle3D;
window.battle3DReady = true;
