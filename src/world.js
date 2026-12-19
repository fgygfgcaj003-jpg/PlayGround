import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  MAP_SIZE, BASE, CAPS, LAKE_INFO, WATER_LEVEL, heightAt, slopeAt, fbm, smoothstep,
  lerp, clamp, mulberry32, inLake,
} from './terrain.js';

const SKY_TOP = new THREE.Color(0x2a5f97);
const SKY_MID = new THREE.Color(0xa9c1cf);
const SKY_HORIZON = new THREE.Color(0xf3d2a2);
export const FOG_COLOR = 0xdcc6aa;

const C = (hex) => new THREE.Color(hex);

function boxGeo(w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z);
  return g;
}

function makeCloudTexture() {
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 128;
  const g = cv.getContext('2d');
  const rnd = mulberry32(77);
  for (let i = 0; i < 26; i++) {
    const x = 40 + rnd() * 176;
    const y = 50 + rnd() * 40;
    const r = 22 + rnd() * 34;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,250,242,0.55)');
    grd.addColorStop(0.55, 'rgba(255,246,235,0.22)');
    grd.addColorStop(1, 'rgba(255,246,235,0)');
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowTexture(inner = 'rgba(255,240,210,0.95)', outer = 'rgba(255,190,110,0)') {
  const cv = document.createElement('canvas');
  cv.width = 128; cv.height = 128;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.35, 'rgba(255,210,150,0.45)');
  grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeGrassTexture() {
  const cv = document.createElement('canvas');
  cv.width = 64; cv.height = 64;
  const g = cv.getContext('2d');
  const rnd = mulberry32(9);
  const img = g.createImageData(64, 64);
  for (let i = 0; i < 64 * 64; i++) {
    const v = 190 + Math.floor((rnd() - 0.5) * 70);
    img.data[i * 4] = v;
    img.data[i * 4 + 1] = v;
    img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(260, 260);
  return t;
}

function letterTexture(letter, color) {
  const cv = document.createElement('canvas');
  cv.width = 128; cv.height = 128;
  const g = cv.getContext('2d');
  g.font = '900 92px Arial Narrow, Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 10;
  g.strokeStyle = 'rgba(0,0,0,0.75)';
  g.strokeText(letter, 64, 68);
  g.fillStyle = color;
  g.fillText(letter, 64, 68);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.clouds = [];
    this.caps = {};
    this.time = 0;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.buildSky();
    this.buildTerrain();
    this.buildWater();
    this.buildTrees();
    this.buildRocks();
    this.buildVillages();
    this.buildAirfield();
    this.buildCaps();
    this.buildClouds();
    this.buildBoundary();
  }

  buildSky() {
    const scene = this.scene;
    scene.fog = new THREE.Fog(FOG_COLOR, 1300, 4600);
    const hemi = new THREE.HemisphereLight(0xcfe0ee, 0x5b5840, 1.05);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffe2b8, 2.1);
    sun.position.set(1500, 950, 900);
    scene.add(sun);
    scene.add(sun.target);
    this.sunDir = new THREE.Vector3(1500, 950, 900).normalize();

    const skyGeo = new THREE.SphereGeometry(6200, 32, 18);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        top: { value: SKY_TOP },
        mid: { value: SKY_MID },
        horizon: { value: SKY_HORIZON },
        sunDir: { value: this.sunDir },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          vec4 mv = viewMatrix * vec4(position + cameraPosition, 1.0);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 sunDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, h));
          col = mix(col, top, smoothstep(0.16, 0.72, h));
          col = mix(col, horizon * 0.82, smoothstep(0.0, -0.25, h));
          float s = max(dot(d, normalize(sunDir)), 0.0);
          col += vec3(1.0, 0.72, 0.4) * pow(s, 24.0) * 0.55;
          col += vec3(1.0, 0.85, 0.65) * pow(s, 350.0) * 1.5;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const sky = new THREE.Mesh(skyGeo, skyMat);
    sky.frustumCulled = false;
    sky.renderOrder = -10;
    scene.add(sky);
    this.sky = sky;

    const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowTexture(), transparent: true, depthWrite: false, depthTest: false,
      blending: THREE.AdditiveBlending, fog: false, opacity: 0.9,
    }));
    sunSprite.position.copy(this.sunDir).multiplyScalar(5600);
    sunSprite.scale.set(1500, 1500, 1);
    sunSprite.renderOrder = -9;
    scene.add(sunSprite);
  }

  buildTerrain() {
    const seg = 190;
    const geo = new THREE.PlaneGeometry(MAP_SIZE, MAP_SIZE, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const grassA = C(0x4d5e31);
    const grassB = C(0x6c7440);
    const dry = C(0x877b4e);
    const rock = C(0x6c675f);
    const rockDark = C(0x4c4a45);
    const snow = C(0xe9ecec);
    const sand = C(0xa3946c);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = heightAt(x, z);
      pos.setY(i, h);
      const slope = slopeAt(x, z, 10);
      const n1 = fbm(x * 0.008 + 3, z * 0.008 - 2, 2);
      const n2 = fbm(x * 0.03, z * 0.03, 2);
      tmp.copy(grassA).lerp(grassB, clamp(n1 * 1.5 - 0.25, 0, 1));
      tmp.lerp(dry, clamp((n2 - 0.45) * 1.6, 0, 0.55));
      // rock on slopes and high ground
      tmp.lerp(rock, clamp((slope - 0.3) * 2.6, 0, 1));
      if (h > 170) tmp.lerp(rockDark, clamp((h - 170) / 120, 0, 0.6));
      if (h > 290) tmp.lerp(snow, clamp((h - 290) / 90, 0, 1) * clamp(1.3 - slope, 0, 1));
      // lake shore sand
      const dl = Math.hypot(x - LAKE_INFO.x, z - LAKE_INFO.z) / LAKE_INFO.r;
      if (dl < 1.35) tmp.lerp(sand, (1 - smoothstep(1.0, 1.35, dl)) * 0.85);
      // airfield concrete tint
      if (Math.abs(x) < 620 && Math.abs(z) < 460) tmp.lerp(C(0x5f6c3b), 0.55);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({
      vertexColors: true, map: makeGrassTexture(),
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = false;
    this.group.add(mesh);
  }

  buildWater() {
    const geo = new THREE.CircleGeometry(LAKE_INFO.r * 0.83, 56);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshLambertMaterial({
      color: 0x2b5b6c, transparent: true, opacity: 0.93, emissive: 0x0b2530,
      emissiveIntensity: 0.6,
    });
    const water = new THREE.Mesh(geo, mat);
    water.position.set(LAKE_INFO.x, WATER_LEVEL, LAKE_INFO.z);
    this.group.add(water);
    this.water = water;
  }

  buildTrees() {
    const rnd = mulberry32(4242);
    const count = 2700;
    const trunkGeo = new THREE.CylinderGeometry(0.35, 0.6, 5, 5);
    trunkGeo.translate(0, 2.5, 0);
    const crownGeo = new THREE.ConeGeometry(2.7, 10.5, 6);
    crownGeo.translate(0, 8.0, 0);
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x4a3827 });
    const crownMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
    const crowns = new THREE.InstancedMesh(crownGeo, crownMat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const col = new THREE.Color();
    let placed = 0;
    let tries = 0;
    const capList = CAPS;
    while (placed < count && tries < 40000) {
      tries++;
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 2380;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.abs(x) < 580 && Math.abs(z) < 450) continue;
      if (inLake(x, z) || Math.hypot(x - LAKE_INFO.x, z - LAKE_INFO.z) < LAKE_INFO.r * 1.02) continue;
      let skip = false;
      for (const c of capList) if (Math.hypot(x - c.x, z - c.z) < 125) { skip = true; break; }
      if (skip) continue;
      // keep villages mostly clear
      const h = heightAt(x, z);
      if (h > 270 || slopeAt(x, z) > 0.62) continue;
      if (fbm(x * 0.004 + 9, z * 0.004 - 5, 2) < 0.43) continue;
      const sc = 0.65 + rnd() * 1.15;
      p.set(x, h - 0.2, z);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2);
      s.set(sc, sc * (0.85 + rnd() * 0.45), sc);
      m.compose(p, q, s);
      trunks.setMatrixAt(placed, m);
      crowns.setMatrixAt(placed, m);
      const v = rnd();
      col.setHSL(0.24 + v * 0.07, 0.32 + rnd() * 0.18, 0.2 + rnd() * 0.11);
      crowns.setColorAt(placed, col);
      placed++;
    }
    trunks.count = placed;
    crowns.count = placed;
    trunks.instanceMatrix.needsUpdate = true;
    crowns.instanceMatrix.needsUpdate = true;
    if (crowns.instanceColor) crowns.instanceColor.needsUpdate = true;
    this.group.add(trunks, crowns);
  }

  buildRocks() {
    const rnd = mulberry32(991);
    const count = 420;
    const geo = new THREE.DodecahedronGeometry(2.2, 0);
    const mat = new THREE.MeshLambertMaterial({ color: 0x82807a });
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const col = new THREE.Color();
    let placed = 0;
    let tries = 0;
    while (placed < count && tries < 8000) {
      tries++;
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 2450;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (Math.abs(x) < 660 && Math.abs(z) < 520) continue;
      if (inLake(x, z)) continue;
      if (slopeAt(x, z) > 0.9) continue;
      const sc = 0.5 + rnd() * rnd() * 4.2;
      const h = heightAt(x, z);
      p.set(x, h + sc * 0.7, z);
      q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3));
      s.set(sc, sc * (0.6 + rnd() * 0.6), sc * (0.7 + rnd() * 0.5));
      m.compose(p, q, s);
      mesh.setMatrixAt(placed, m);
      const v = 0.42 + rnd() * 0.22;
      col.setRGB(v, v * 0.98, v * 0.93);
      mesh.setColorAt(placed, col);
      placed++;
    }
    mesh.count = placed;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    this.group.add(mesh);
  }

  buildVillages() {
    const rnd = mulberry32(31337);
    const villages = [
      { x: -1660, z: -430, n: 24 }, { x: 1040, z: -1330, n: 22 }, { x: 170, z: 1790, n: 20 },
      { x: -700, z: -1480, n: 16 }, { x: 1720, z: -520, n: 15 }, { x: -1320, z: 1160, n: 16 },
      { x: 520, z: 620, n: 10 }, { x: -300, z: -800, n: 9 }, { x: 1900, z: 350, n: 12 },
    ];
    const list = [];
    for (const v of villages) {
      let placed = 0;
      let tries = 0;
      while (placed < v.n && tries < 500) {
        tries++;
        const a = rnd() * Math.PI * 2;
        const r = 22 + Math.sqrt(rnd()) * 190;
        const x = v.x + Math.cos(a) * r;
        const z = v.z + Math.sin(a) * r;
        if (inLake(x, z) || Math.hypot(x - LAKE_INFO.x, z - LAKE_INFO.z) < LAKE_INFO.r * 0.98) continue;
        if (slopeAt(x, z) > 0.22) continue;
        // avoid runway zone
        if (Math.abs(x) < 560 && Math.abs(z) < 110) continue;
        list.push({ x, z, yaw: rnd() * Math.PI * 2, w: 6.5 + rnd() * 3, h: 4 + rnd() * 2.4, d: 8 + rnd() * 4, c: rnd(), rc: rnd() });
        placed++;
      }
    }
    const N = list.length;
    const wallGeo = new THREE.BoxGeometry(1, 1, 1);
    const roofGeo = new THREE.ConeGeometry(0.74, 1, 4, 1);
    roofGeo.rotateY(Math.PI / 4);
    const walls = new THREE.InstancedMesh(wallGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), N);
    const roofs = new THREE.InstancedMesh(roofGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), N);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    const col = new THREE.Color();
    const wallPalette = [0xb9ac97, 0xa58f76, 0x8f6a55, 0xc7c0ae, 0x7c6a54, 0x92785a];
    const roofPalette = [0x6a3b2e, 0x4d3f38, 0x5b4a3a, 0x71472f, 0x3e4a4c];
    list.forEach((b, i) => {
      const h = heightAt(b.x, b.z);
      p.set(b.x, h + b.h * 0.5 - 0.2, b.z);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.yaw);
      s.set(b.w, b.h + 0.4, b.d);
      m.compose(p, q, s);
      walls.setMatrixAt(i, m);
      col.setHex(wallPalette[Math.floor(b.c * wallPalette.length)]);
      walls.setColorAt(i, col);
      const rh = 2.8 + b.rc * 1.8;
      p.set(b.x, h + b.h + rh * 0.5 - 0.2, b.z);
      s.set(b.w * 1.25, rh, b.d * 1.25);
      m.compose(p, q, s);
      roofs.setMatrixAt(i, m);
      col.setHex(roofPalette[Math.floor(b.rc * roofPalette.length)]);
      roofs.setColorAt(i, col);
    });
    walls.instanceMatrix.needsUpdate = true;
    roofs.instanceMatrix.needsUpdate = true;
    if (walls.instanceColor) walls.instanceColor.needsUpdate = true;
    if (roofs.instanceColor) roofs.instanceColor.needsUpdate = true;
    this.group.add(walls, roofs);
  }

  buildAirfield() {
    const y0 = heightAt(0, 0) + 0.08;
    const g = new THREE.Group();
    const asphalt = new THREE.MeshLambertMaterial({ color: 0x363b3e });
    const asphaltLite = new THREE.MeshLambertMaterial({ color: 0x43494c });
    const white = new THREE.MeshLambertMaterial({ color: 0xd9d6c9 });
    const concrete = new THREE.MeshLambertMaterial({ color: 0x7b7d75 });

    const flat = (w, d, x, z, mat, y = 0) => {
      const geo = new THREE.PlaneGeometry(w, d);
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y0 + 0.03 + y, z);
      g.add(mesh);
      return mesh;
    };

    flat(1040, 72, 0, 0, asphalt);
    flat(16, 40, -420, 52, asphaltLite);
    flat(16, 40, -140, 52, asphaltLite);
    flat(16, 40, 140, 52, asphaltLite);
    flat(16, 40, 420, 52, asphaltLite);
    flat(880, 14, 0, 70, asphaltLite);
    flat(360, 190, 230, 190, concrete, 0.01);
    flat(190, 120, -330, 170, concrete, 0.01);

    // runway markings
    const marks = [];
    for (let x = -450; x <= 450; x += 52) marks.push(boxGeo(26, 0.15, 1.1, x, y0 + 0.12, 0));
    for (let i = 0; i < 8; i++) {
      const z = -28 + i * 8;
      marks.push(boxGeo(34, 0.15, 2.6, -486, y0 + 0.12, z));
      marks.push(boxGeo(34, 0.15, 2.6, 486, y0 + 0.12, z));
    }
    for (const x of [-420, -140, 140, 420]) marks.push(boxGeo(2.2, 0.15, 14, x, y0 + 0.12, 70));
    const markMesh = new THREE.Mesh(mergeGeometries(marks), white);
    g.add(markMesh);

    // Helipads
    const padMat = new THREE.MeshLambertMaterial({ color: 0x494e4a });
    for (const [px, pz] of [[-370, 140], [-410, 200]]) {
      const pad = new THREE.Mesh(new THREE.CircleGeometry(13, 28), padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(px, y0 + 0.08, pz);
      g.add(pad);
      const ring = new THREE.Mesh(new THREE.RingGeometry(10.5, 12, 28), new THREE.MeshBasicMaterial({ color: 0xe8c35a }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(px, y0 + 0.1, pz);
      g.add(ring);
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 10), new THREE.MeshBasicMaterial({ color: 0xe8e4d5 }));
      h1.position.set(px, y0 + 0.12, pz);
      const h2 = h1.clone(); h2.position.x = px - 3.2;
      const h3 = h1.clone(); h3.position.x = px + 3.2;
      const hb = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.1, 1.4), new THREE.MeshBasicMaterial({ color: 0xe8e4d5 }));
      hb.position.set(px, y0 + 0.12, pz);
      g.add(h1, h2, h3, hb);
    }

    // Hangars
    const hangarMat = new THREE.MeshLambertMaterial({ color: 0x5f6a5c });
    const hangarRoofMat = new THREE.MeshLambertMaterial({ color: 0x77806f });
    const doorMat = new THREE.MeshLambertMaterial({ color: 0x1c2124, emissive: 0x0a0d0f });
    for (let i = 0; i < 5; i++) {
      const hx = 120 + i * 62;
      const hz = 248;
      const hh = heightAt(hx, hz);
      const body = new THREE.Mesh(new THREE.BoxGeometry(44, 15, 34), hangarMat);
      body.position.set(hx, hh + 7.5, hz);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(22, 22, 34, 16, 1, false, 0, Math.PI), hangarRoofMat);
      roof.rotation.z = Math.PI / 2;
      roof.rotation.y = Math.PI / 2;
      roof.scale.set(1, 1, 0.36);
      roof.position.set(hx, hh + 15, hz);
      const door = new THREE.Mesh(new THREE.BoxGeometry(30, 11, 0.6), doorMat);
      door.position.set(hx, hh + 5.5, hz - 17.2);
      g.add(body, roof, door);
    }

    // Control tower
    {
      const tx = -70, tz = 232;
      const th = heightAt(tx, tz);
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(11, 26, 11), new THREE.MeshLambertMaterial({ color: 0x9a9a8e }));
      shaft.position.set(tx, th + 13, tz);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(19, 8, 19), new THREE.MeshLambertMaterial({ color: 0x36444a, emissive: 0x0c1a20 }));
      cab.position.set(tx, th + 30, tz);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(22, 1.4, 22), new THREE.MeshLambertMaterial({ color: 0xd0cbb8 }));
      cap.position.set(tx, th + 34.8, tz);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 16, 5), new THREE.MeshLambertMaterial({ color: 0xb9b9b0 }));
      mast.position.set(tx, th + 43, tz);
      g.add(shaft, cab, cap, mast);
    }

    // Fuel tanks
    for (let i = 0; i < 3; i++) {
      const fx = -430 + i * 26;
      const fh = heightAt(fx, 220);
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 11, 18), new THREE.MeshLambertMaterial({ color: 0xbfc3bb }));
      tank.position.set(fx, fh + 5.5, 220);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(9.1, 9.1, 1.4, 18), new THREE.MeshLambertMaterial({ color: 0xb0552a }));
      stripe.position.set(fx, fh + 8.4, 220);
      g.add(tank, stripe);
    }

    // Barracks
    for (let i = 0; i < 4; i++) {
      const bx = -540 + (i % 2) * 26;
      const bz = 150 + Math.floor(i / 2) * 34;
      const bh = heightAt(bx, bz);
      const b = new THREE.Mesh(new THREE.BoxGeometry(20, 6, 12), new THREE.MeshLambertMaterial({ color: 0x7e8268 }));
      b.position.set(bx, bh + 3, bz);
      const r = new THREE.Mesh(new THREE.BoxGeometry(22, 1.2, 14), new THREE.MeshLambertMaterial({ color: 0x4e5246 }));
      r.position.set(bx, bh + 6.6, bz);
      g.add(b, r);
    }

    // Base flagpole
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 22, 6), new THREE.MeshLambertMaterial({ color: 0xc8c8c0 }));
    pole.position.set(55, y0 + 11, 128);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.5, 6, 1), new THREE.MeshLambertMaterial({ color: 0x3d8fd6, side: THREE.DoubleSide, emissive: 0x102c44 }));
    flag.position.set(60, y0 + 18.5, 128);
    g.add(pole, flag);
    this.baseFlag = flag;

    this.group.add(g);
    this.airfieldY = y0;
  }

  buildCaps() {
    for (const c of CAPS) {
      const h = heightAt(c.x, c.z);
      const grp = new THREE.Group();
      grp.position.set(c.x, h, c.z);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xe8d9a8, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false,
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(72, 77, 64), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.35;
      grp.add(ring);
      const inner = new THREE.Mesh(new THREE.RingGeometry(20, 21.5, 32), ringMat.clone());
      inner.rotation.x = -Math.PI / 2;
      inner.position.y = 0.36;
      grp.add(inner);

      // flag pole and cloth
      const poleMat = new THREE.MeshLambertMaterial({ color: 0xcfcfc6 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 26, 6), poleMat);
      pole.position.y = 13;
      grp.add(pole);
      const flagMat = new THREE.MeshLambertMaterial({ color: 0xe8e1c8, side: THREE.DoubleSide, emissive: 0x222018 });
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(11, 6.4, 6, 1), flagMat);
      flag.position.set(-5.5, 22.4, 0);
      grp.add(flag);

      // sandbag emplacements
      const bags = [];
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        for (let lvl = 0; lvl < 2; lvl++) {
          bags.push(boxGeo(5.2, 1.6, 2.4, Math.cos(a) * 24, 0.8 + lvl * 1.55, Math.sin(a) * 24, 0, -a + Math.PI / 2, 0));
        }
      }
      const bagMat = new THREE.MeshLambertMaterial({ color: 0x8a7a58 });
      grp.add(new THREE.Mesh(mergeGeometries(bags), bagMat));

      // crates
      const crateMat = new THREE.MeshLambertMaterial({ color: 0x6b5a3d });
      for (let i = 0; i < 5; i++) {
        const a = i * 1.7 + 0.6;
        const crate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3, 3.4), crateMat);
        crate.position.set(Math.cos(a) * 38, 1.5, Math.sin(a) * 38);
        crate.rotation.y = a;
        grp.add(crate);
      }

      const letter = new THREE.Sprite(new THREE.SpriteMaterial({
        map: letterTexture(c.id, '#f4ead0'), transparent: true, depthTest: false, fog: false,
      }));
      letter.position.set(0, 36, 0);
      letter.scale.set(16, 16, 1);
      grp.add(letter);

      // small pole lights
      this.group.add(grp);
      this.caps[c.id] = { group: grp, ring, ringMat, inner, innerMat: inner.material, flag, flagMat, letterMat: letter.material, owner: 'neutral' };
    }
  }

  setCapOwner(id, owner) {
    const cap = this.caps[id];
    if (!cap || cap.owner === owner) return;
    cap.owner = owner;
    const color = owner === 'ally' ? 0x4fc3ff : owner === 'enemy' ? 0xff4238 : 0xe8d9a8;
    const css = owner === 'ally' ? '#8fdcff' : owner === 'enemy' ? '#ff7a70' : '#f4ead0';
    cap.ringMat.color.setHex(color);
    cap.innerMat.color.setHex(color);
    cap.flagMat.color.setHex(owner === 'ally' ? 0x3d8fd6 : owner === 'enemy' ? 0xc0392b : 0xe8e1c8);
    cap.flagMat.emissive.setHex(owner === 'ally' ? 0x0c2b44 : owner === 'enemy' ? 0x3a0c08 : 0x222018);
    const old = cap.letterMat.map;
    cap.letterMat.map = letterTexture(id, css);
    cap.letterMat.needsUpdate = true;
    if (old) old.dispose();
  }

  buildClouds() {
    const tex = makeCloudTexture();
    const rnd = mulberry32(2024);
    for (let i = 0; i < 64; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex, transparent: true, opacity: 0.42 + rnd() * 0.4, depthWrite: false, fog: true,
        color: new THREE.Color().setHSL(0.09, 0.25, 0.86 + rnd() * 0.1),
      });
      const sp = new THREE.Sprite(mat);
      const x = (rnd() - 0.5) * 8200;
      const z = (rnd() - 0.5) * 8200;
      const y = 520 + rnd() * 620;
      const sc = 380 + rnd() * 520;
      sp.position.set(x, y, z);
      sp.scale.set(sc * 2.1, sc * 0.82, 1);
      sp.userData = { x, speed: 5 + rnd() * 6, baseY: y, phase: rnd() * 6.28 };
      this.scene.add(sp);
      this.clouds.push(sp);
    }
  }

  buildBoundary() {
    // Faint ring of warning markers at play radius for aircraft orientation.
    const pts = [];
    const R = 2500;
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      const x = Math.cos(a) * R;
      const z = Math.sin(a) * R;
      pts.push(new THREE.Vector3(x, heightAt(x, z) + 3, z));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: 0xff7a3a, dashSize: 40, gapSize: 30, transparent: true, opacity: 0.35 }));
    line.computeLineDistances();
    this.group.add(line);
  }

  update(dt, time) {
    this.time = time;
    for (const sp of this.clouds) {
      let x = sp.userData.x + time * sp.userData.speed;
      if (x > 4300) x -= 8600;
      sp.position.x = x;
      sp.position.y = sp.userData.baseY + Math.sin(time * 0.05 + sp.userData.phase) * 6;
    }
    if (this.water) {
      this.water.position.y = WATER_LEVEL + Math.sin(time * 0.7) * 0.06;
    }
    // flags flutter
    for (const id of ['A', 'B', 'C']) {
      const cap = this.caps[id];
      if (cap) {
        cap.flag.rotation.y = Math.sin(time * 2.2 + cap.group.position.x) * 0.22;
        cap.flag.scale.x = 1 + Math.sin(time * 3.1) * 0.06;
      }
    }
    if (this.baseFlag) this.baseFlag.rotation.y = Math.sin(time * 2) * 0.2;
  }
}
