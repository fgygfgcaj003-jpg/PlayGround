import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { GRID, TILE, HALF, HALF_EXTENT, BRIDGE_H, riverX, RIVER_HALF_TILES } from './config.js';
import { makeCanvasTexture } from './textures.js';

const Y_WATER = 0.018;

function noiseCanvas(base, blobs, seed = 1, repeat = [1, 1], size = 256) {
  return makeCanvasTexture(size, size, (ctx, w, h) => {
    let a = seed | 0;
    const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < blobs; i++) {
      const x = rnd() * w, y = rnd() * h, r = 6 + rnd() * 42;
      ctx.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${0.015 + rnd() * 0.04})` : `rgba(0,0,0,${0.02 + rnd() * 0.05})`;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * (0.5 + rnd()), rnd() * 3, 0, 7); ctx.fill();
    }
  }, { repeatX: repeat[0], repeatY: repeat[1], aniso: 8 });
}

function grassTexture() {
  return makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#759d5e'; ctx.fillRect(0, 0, w, h);
    let a = 4242;
    const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    for (let i = 0; i < 900; i++) {
      const g = 110 + Math.floor(rnd() * 55);
      ctx.fillStyle = `rgba(${50 + Math.floor(rnd() * 30)},${g},${50 + Math.floor(rnd() * 30)},${0.06 + rnd() * 0.1})`;
      ctx.beginPath(); ctx.ellipse(rnd() * w, rnd() * h, 4 + rnd() * 28, 3 + rnd() * 16, rnd() * 3, 0, 7); ctx.fill();
    }
    for (let i = 0; i < 1400; i++) {
      ctx.strokeStyle = rnd() > 0.5 ? 'rgba(168,196,120,0.16)' : 'rgba(52,84,44,0.18)';
      ctx.lineWidth = 1;
      const x = rnd() * w, y = rnd() * h;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 4, y - 2 - rnd() * 4); ctx.stroke();
    }
  }, { repeatX: 60, repeatY: 60, aniso: 8 });
}

function waterTexture() {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#4f93b4'); g.addColorStop(0.5, '#3c81a6'); g.addColorStop(1, '#4a8eb0');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    let a = 7331;
    const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = `rgba(210,238,250,${0.05 + rnd() * 0.12})`;
      ctx.lineWidth = 1 + rnd() * 2.5;
      const y = rnd() * h, x = rnd() * w;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + 18, y - 3, x + 34, y + 3, x + 58 + rnd() * 40, y);
      ctx.stroke();
    }
  }, { repeatX: 1, repeatY: 1, aniso: 4 });
}

function skyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x4d8cc6) },
      midColor: { value: new THREE.Color(0xa9cfe8) },
      horizonColor: { value: new THREE.Color(0xf3e7cf) },
      bottomColor: { value: new THREE.Color(0xb9c6c8) },
    },
    vertexShader: `varying vec3 vWorld;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 topColor; uniform vec3 midColor; uniform vec3 horizonColor; uniform vec3 bottomColor; varying vec3 vWorld;
      void main(){
        vec3 d = normalize(vWorld - cameraPosition);
        float h = d.y;
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
        col = mix(col, topColor, smoothstep(0.18, 0.75, h));
        col = mix(bottomColor, col, smoothstep(-0.12, 0.02, h));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
}

function riverWorldX(z) {
  const gz = z / TILE + HALF_EXTENT;
  return (riverX(gz) - HALF_EXTENT) * TILE;
}

// Ribbon along the river outside the tile grid, width in metres.
function ribbon(centerAt, z0, z1, width, y, uvScale) {
  const steps = Math.max(2, Math.round(Math.abs(z1 - z0) / 12));
  const pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= steps; i++) {
    const z = z0 + (z1 - z0) * (i / steps);
    const cx = centerAt(z);
    pos.push(cx - width / 2, y, z, cx + width / 2, y, z);
    nor.push(0, 1, 0, 0, 1, 0);
    uv.push((cx - width / 2) / uvScale, z / uvScale, (cx + width / 2) / uvScale, z / uvScale);
    if (i < steps) {
      const k = i * 2;
      idx.push(k, k + 2, k + 1, k + 2, k + 3, k + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function rect(cx, y, cz, sx, sz, uvScale) {
  const hx = sx / 2, hz = sz / 2;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([
    cx - hx, y, cz - hz, cx + hx, y, cz - hz, cx + hx, y, cz + hz, cx - hx, y, cz + hz,
  ], 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([
    (cx - hx) / uvScale, (cz - hz) / uvScale, (cx + hx) / uvScale, (cz - hz) / uvScale,
    (cx + hx) / uvScale, (cz + hz) / uvScale, (cx - hx) / uvScale, (cz + hz) / uvScale,
  ], 2));
  g.setIndex([0, 2, 1, 0, 3, 2]);
  return g;
}

export function createEnvironment(scene) {
  const group = new THREE.Group();
  group.name = 'environment';
  scene.add(group);

  scene.fog = new THREE.Fog(0xdce6ea, 260, 980);

  // --- sky dome
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 32, 20), skyMaterial());
  sky.renderOrder = -10;
  scene.add(sky);

  // --- lights
  const hemi = new THREE.HemisphereLight(0xdfefff, 0x8d846f, 1.0);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.5);
  sun.position.set(130, 190, 110);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -165; sun.shadow.camera.right = 165;
  sun.shadow.camera.top = 165; sun.shadow.camera.bottom = -165;
  sun.shadow.camera.near = 20; sun.shadow.camera.far = 540;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  scene.add(sun); scene.add(sun.target);

  // --- ground
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), grassMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  ground.receiveShadow = true;
  group.add(ground);

  // A muted darker apron around the playable square so the 48×48 buildable area reads clearly.
  const half = HALF;
  const apronShape = new THREE.Shape();
  apronShape.moveTo(-half, -half); apronShape.lineTo(half, -half); apronShape.lineTo(half, half); apronShape.lineTo(-half, half); apronShape.closePath();
  const borderMat = new THREE.MeshStandardMaterial({ color: 0x5d8550, roughness: 1 });
  const border = new THREE.Group();
  const bw = 390;
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(i % 2 === 0 ? bw : 5, 0.04, i % 2 === 0 ? 5 : bw), borderMat);
    const ang = i * Math.PI / 2;
    m.position.set(Math.sin(ang) * (half + 2.5), 0.005, Math.cos(ang) * (half + 2.5));
    m.receiveShadow = true;
    border.add(m);
  }
  group.add(border);

  // --- water (tile grid + river beyond the city)
  const waterTex = waterTexture();
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex, color: 0xffffff, roughness: 0.16, metalness: 0.25,
    transparent: true, opacity: 0.93, side: THREE.DoubleSide,
  });
  const waterGeos = [];
  const bankGeos = [];
  const bankMat = new THREE.MeshStandardMaterial({ color: 0xbfb59f, roughness: 0.95 });
  const isWater = (gx, gz) => gz >= 0 && gz < GRID && gx >= 0 && gx < GRID && Math.abs(gx - riverX(gz)) <= RIVER_HALF_TILES;
  for (let gz = 0; gz < GRID; gz++) {
    for (let gx = 0; gx < GRID; gx++) {
      if (!isWater(gx, gz)) continue;
      const wx = (gx - HALF_EXTENT) * TILE, wz = (gz - HALF_EXTENT) * TILE;
      waterGeos.push(rect(wx, Y_WATER, wz, TILE, TILE, 26));
      // bank stones on sides that neighbour land
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [dx, dz] of dirs) {
        if (isWater(gx + dx, gz + dz)) continue;
        const bg = new THREE.BoxGeometry(dx !== 0 ? 0.9 : TILE + 0.3, 0.12, dz !== 0 ? 0.9 : TILE + 0.3);
        bg.translate(wx + dx * (TILE / 2 + 0.28), 0.045, wz + dz * (TILE / 2 + 0.28));
        bankGeos.push(bg);
      }
    }
  }
  // river outside the playable square
  const edge = half + 0.2;
  waterGeos.push(ribbon(riverWorldX, edge, 720, (RIVER_HALF_TILES * 2 + 0.1) * TILE, Y_WATER, 26));
  waterGeos.push(ribbon(riverWorldX, -edge, -720, (RIVER_HALF_TILES * 2 + 0.1) * TILE, Y_WATER, 26));
  for (const dir of [1, -1]) {
    const z0 = dir > 0 ? edge : -edge, z1 = dir > 0 ? 720 : -720;
    for (const side of [-1, 1]) {
      const off = side * ((RIVER_HALF_TILES + 0.06) * TILE + 0.35);
      bankGeos.push(ribbon((z) => riverWorldX(z) + off, z0, z1, 0.9, 0.05, 6));
    }
  }
  const water = new THREE.Mesh(mergeGeometries(waterGeos, false), waterMat);
  water.receiveShadow = true; water.renderOrder = 1;
  group.add(water);
  for (const g of waterGeos) g.dispose();
  const banks = new THREE.Mesh(mergeGeometries(bankGeos, false), bankMat);
  banks.receiveShadow = true; banks.castShadow = false;
  group.add(banks);
  for (const g of bankGeos) g.dispose();

  // --- distant hills
  const rand = (() => { let a = 20261; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const hillCols = [0x7f9a86, 0x8fa392, 0x748c82, 0x99ab99, 0x6f897c];
  for (let i = 0; i < 18; i++) {
    const ang = (i / 18) * Math.PI * 2 + rand() * 0.25;
    const rad = 560 + rand() * 190;
    const h = 34 + rand() * 62;
    const r = 85 + rand() * 95;
    const geo = new THREE.ConeGeometry(r, h, 7, 2);
    const mat = new THREE.MeshStandardMaterial({ color: hillCols[i % hillCols.length], roughness: 1, flatShading: true });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(20 + Math.cos(ang) * rad, h * 0.5 - 3, Math.sin(ang) * rad - 20);
    m.rotation.y = rand() * 3;
    group.add(m);
  }

  // --- clouds
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, transparent: true, opacity: 0.86, depthWrite: false, fog: false });
  const cloudGeo = new THREE.IcosahedronGeometry(1, 1);
  const clouds = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const ang = rand() * Math.PI * 2, rad = 190 + rand() * 480;
    const cx = Math.cos(ang) * rad, cz = Math.sin(ang) * rad, cy = 120 + rand() * 80;
    const c = new THREE.Group();
    const s = 16 + rand() * 22;
    for (let k = 0; k < 4; k++) {
      const m = new THREE.Mesh(cloudGeo, cloudMat);
      m.position.set((k - 1.5) * s * 0.95, (rand() - 0.5) * s * 0.25, (rand() - 0.5) * s * 0.5);
      m.scale.set(s * (0.7 + rand() * 0.4), s * (0.32 + rand() * 0.16), s * (0.5 + rand() * 0.3));
      c.add(m);
    }
    c.position.set(cx, cy, cz);
    clouds.add(c);
  }
  group.add(clouds);

  // --- forest outside the buildable grid (instanced)
  const treeGoal = 320;
  const conifers = [], broadleaf = [];
  let guard = 0;
  while (conifers.length + broadleaf.length < treeGoal && guard++ < 4000) {
    const ang = rand() * Math.PI * 2;
    const rad = 208 + rand() * 190;
    const x = 20 + Math.cos(ang) * rad * 1.1;
    const z = -10 + Math.sin(ang) * rad;
    if (Math.abs(x) < 202 && Math.abs(z) < 202) continue;
    if (Math.abs(x - riverWorldX(z)) < 20) continue;
    const item = { x, z, s: 1.3 + rand() * 1.6, rot: rand() * 6.28, tone: rand() };
    if (rand() < 0.42) conifers.push(item); else broadleaf.push(item);
  }
  const dummy = new THREE.Object3D();
  const trunkGeo = new THREE.CylinderGeometry(0.28, 0.42, 2.6, 6);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5f4530, roughness: 1 });
  const all = [...conifers, ...broadleaf];
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, all.length);
  trunks.castShadow = true; trunks.receiveShadow = true;
  all.forEach((t, i) => {
    dummy.position.set(t.x, 1.3 * t.s, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s, t.s, t.s);
    dummy.updateMatrix(); trunks.setMatrixAt(i, dummy.matrix);
  });
  trunks.instanceMatrix.needsUpdate = true; group.add(trunks);

  const coneGeo = new THREE.ConeGeometry(2.5, 6.2, 7);
  coneGeo.translate(0, 3.1, 0);
  const coneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  const coniferMesh = new THREE.InstancedMesh(coneGeo, coneMat, conifers.length);
  coniferMesh.castShadow = true; coniferMesh.receiveShadow = true;
  const cCols = [new THREE.Color(0x3f6a48), new THREE.Color(0x4d7a52), new THREE.Color(0x35604a), new THREE.Color(0x587f57)];
  conifers.forEach((t, i) => {
    dummy.position.set(t.x, 1.9 * t.s, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s, t.s, t.s);
    dummy.updateMatrix(); coniferMesh.setMatrixAt(i, dummy.matrix);
    coniferMesh.setColorAt(i, cCols[Math.floor(t.tone * cCols.length)]);
  });
  coniferMesh.instanceMatrix.needsUpdate = true; if (coniferMesh.instanceColor) coniferMesh.instanceColor.needsUpdate = true;
  group.add(coniferMesh);

  const blobGeo = new THREE.IcosahedronGeometry(2.9, 1);
  const blobMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 });
  const broadMesh = new THREE.InstancedMesh(blobGeo, blobMat, broadleaf.length);
  broadMesh.castShadow = true; broadMesh.receiveShadow = true;
  const bCols = [new THREE.Color(0x5d8c4d), new THREE.Color(0x6d9a54), new THREE.Color(0x4f7d45), new THREE.Color(0x7ca25c), new THREE.Color(0x8aa64b)];
  broadleaf.forEach((t, i) => {
    dummy.position.set(t.x, 2.1 * t.s + 2.6 * t.s, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s * 1.1, t.s * 0.95, t.s * 1.1);
    dummy.updateMatrix(); broadMesh.setMatrixAt(i, dummy.matrix);
    broadMesh.setColorAt(i, bCols[Math.floor(t.tone * bCols.length)]);
  });
  broadMesh.instanceMatrix.needsUpdate = true; if (broadMesh.instanceColor) broadMesh.instanceColor.needsUpdate = true;
  group.add(broadMesh);

  return {
    group, sky, sun, hemi, waterMat, waterTex, clouds,
    update(dt, camera) {
      waterTex.offset.x += dt * 0.012;
      waterTex.offset.y += dt * 0.005;
      sky.position.copy(camera.position);
      clouds.rotation.y += dt * 0.0016;
    },
  };
}

export function createTuning() {
  return { Y_ROAD: 0.12, Y_MARK: 0.137, Y_PATCH: 0.124, BRIDGE_H };
}
