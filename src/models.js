import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { signTexture, glowSprite, smokeSprite, coalTexture } from './textures.js';
import { BUILDINGS, footprint } from './catalog.js';

const TILE = 8;
const rand = (() => { let s = 1999; return () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff; })();

// ---------- shared materials ----------
const M = {};
function mat(key, color, opts = {}) {
  if (!M[key]) {
    M[key] = new THREE.MeshStandardMaterial({
      color, roughness: opts.roughness ?? 0.9, metalness: opts.metalness ?? 0.02,
      map: opts.map || null, side: opts.side || THREE.FrontSide,
      transparent: opts.transparent || false, opacity: opts.opacity ?? 1,
      emissive: opts.emissive || 0x000000, emissiveIntensity: opts.emissiveIntensity || 0,
      flatShading: opts.flatShading || false,
    });
    if (opts.map) M[key].map = opts.map;
  }
  return M[key];
}
function texMat(key, color, texture, opts = {}) {
  if (!M[key]) {
    const t = texture.clone();
    t.needsUpdate = true;
    M[key] = new THREE.MeshStandardMaterial({
      color, map: t, roughness: opts.roughness ?? 0.92, metalness: opts.metalness ?? 0.02,
      side: opts.side || THREE.FrontSide, transparent: opts.transparent || false,
      opacity: opts.opacity ?? 1, emissive: opts.emissive || 0x000000,
      emissiveIntensity: opts.emissiveIntensity || 0,
    });
  }
  return M[key];
}

import { concreteTexture, brickTexture, roofTexture, metalTexture, dirtTexture, woodTexture, asphaltTexture } from './textures.js';

const MAT = {
  concrete: () => texMat('concrete', 0xb2afa3, concreteTexture(), { roughness: .92 }),
  concreteWarm: () => texMat('concreteWarm', 0xc4b9a2, concreteTexture(), { roughness: .92 }),
  brick: () => texMat('brick', 0x9c7a60, brickTexture(), { roughness: .95 }),
  brickRed: () => texMat('brickRed', 0xb0836a, brickTexture(), { roughness: .95 }),
  roof: () => texMat('roof', 0x606260, roofTexture(), { roughness: .98 }),
  metal: () => texMat('metal', 0x9aa1a1, metalTexture(), { roughness: .55, metalness: .55 }),
  metalDark: () => mat('metalDark', 0x55605f, { roughness: .5, metalness: .6 }),
  rust: () => mat('rust', 0x7a4d35, { roughness: .95 }),
  wood: () => texMat('wood', 0x8a6844, woodTexture(), { roughness: .9 }),
  asphalt: () => texMat('asphalt', 0x8a8c86, asphaltTexture(), { roughness: .96 }),
  dirt: () => texMat('dirt', 0x9a8566, dirtTexture(), { roughness: 1 }),
  white: () => mat('white', 0xd8d6cc, { roughness: .85 }),
  cream: () => mat('cream', 0xcfc4a9, { roughness: .85 }),
  glass: () => mat('glass', 0x2b3f46, { roughness: .18, metalness: .55 }),
  glassBlue: () => mat('glassBlue', 0x3b5a63, { roughness: .2, metalness: .5 }),
  dark: () => mat('dark', 0x252d2d, { roughness: .9 }),
  coal: () => texMat('coal', 0x33373b, coalTexture(), { roughness: 1 }),
  red: () => mat('red', 0x9d3a2a, { roughness: .8 }),
  green: () => mat('green', 0x5c7247, { roughness: .9 }),
  greenDark: () => mat('greenDark', 0x3d5034, { roughness: .95 }),
  gold: () => mat('gold', 0xb78b3f, { roughness: .5, metalness: .4 }),
  orange: () => mat('orange', 0xb36a36, { roughness: .7 }),
  blue: () => mat('blue', 0x466c85, { roughness: .75 }),
  grey: () => mat('grey', 0x808988, { roughness: .9 }),
  snow: () => mat('snow', 0xdde5e5, { roughness: .95 }),
};

// night-controlled materials
export const nightMaterials = [];
export const nightSprites = [];
const windowMats = [
  new THREE.MeshStandardMaterial({ color: 0x17252a, roughness: .25, metalness: .35, emissive: 0xffc274, emissiveIntensity: 0 }),
  new THREE.MeshStandardMaterial({ color: 0x1b282d, roughness: .25, metalness: .35, emissive: 0xffd79a, emissiveIntensity: 0 }),
  new THREE.MeshStandardMaterial({ color: 0x142126, roughness: .25, metalness: .35, emissive: 0xffb35e, emissiveIntensity: 0 }),
  new THREE.MeshStandardMaterial({ color: 0x101b20, roughness: .3, metalness: .3, emissive: 0x0c161a, emissiveIntensity: 0 }),
];
const windowDark = new THREE.MeshStandardMaterial({ color: 0x101a1e, roughness: .2, metalness: .45 });
nightMaterials.push({ mat: windowMats[0], day: 0, night: 2.2 }, { mat: windowMats[1], day: 0, night: 2.0 }, { mat: windowMats[2], day: 0, night: 1.7 });
export const lampGlowMat = new THREE.SpriteMaterial({ map: glowSprite(), color: 0xffc477, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
nightMaterials.push({ mat: lampGlowMat, day: 0, night: 1, isSprite: true });

// ---------- helpers ----------
function add(parent, geo, material, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, cast = true) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = cast; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(parent, w, h, d, material, x = 0, y = 0, z = 0, ry = 0) {
  return add(parent, new THREE.BoxGeometry(w, h, d), material, x, y, z, ry);
}
function cyl(parent, rt, rb, h, material, x = 0, y = 0, z = 0, seg = 12, rx = 0, rz = 0) {
  return add(parent, new THREE.CylinderGeometry(rt, rb, h, seg), material, x, y, z, 0, rx, rz);
}
function cone(parent, r, h, material, x = 0, y = 0, z = 0, seg = 10) {
  return add(parent, new THREE.ConeGeometry(r, h, seg), material, x, y, z);
}
function plane(parent, w, h, material, x, y, z, ry = 0, rx = -Math.PI / 2) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  m.position.set(x, y, z); m.rotation.set(rx, ry, 0);
  m.receiveShadow = true; parent.add(m); return m;
}
function gable(parent, w, d, h, material, x = 0, y = 0, z = 0, ry = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, h); shape.lineTo(-w / 2, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, steps: 1 });
  geo.translate(0, 0, -d / 2);
  return add(parent, geo, material, x, y, z, ry);
}
function sign(parent, text, { w = 4, h = 1, x = 0, y = 3, z = 0, ry = 0, sub = '', bg = '#8f2e20', fg = '#f4ead2', star = false } = {}) {
  const tex = signTexture(text, { bg, fg, sub, star, w: 512, h: sub ? 150 : 112 });
  const material = new THREE.MeshStandardMaterial({
    map: tex, roughness: .65, metalness: .05,
    emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .12,
  });
  nightMaterials.push({ mat: material, day: .12, night: .85 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  m.position.set(x, y, z); m.rotation.y = ry;
  parent.add(m);
  return m;
}
function billboardGlow(parent, x, y, z, scale = 2.6, color = 0xffc477) {
  const material = new THREE.SpriteMaterial({
    map: glowSprite(), color, transparent: true, opacity: 0, depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  nightMaterials.push({ mat: material, day: 0, night: 1, isSprite: true });
  const s = new THREE.Sprite(material);
  s.position.set(x, y, z); s.scale.set(scale, scale, 1);
  parent.add(s); return s;
}
class Windows {
  constructor() { this.lit = [[], [], []]; this.dark = []; }
  wall({ width, floors, floorH, y0, face, offset, cols, winW = 1.05, winH = 1.3, litChance = .7, skip = .05, w = 0, d = 0, yBottomShift = 0, ox = 0, oz = 0 }) {
    const c = Math.max(1, cols);
    const bw = w, bd = d;
    for (let f = 0; f < floors; f++) {
      const y = y0 + f * floorH + yBottomShift;
      for (let i = 0; i < c; i++) {
        if (Math.random() < skip) continue;
        const spread = (i - (c - 1) / 2) * (width / c);
        const g = new THREE.PlaneGeometry(winW, winH);
        let x = 0, z = 0, ry = 0;
        if (face === 'front') { x = spread; z = bd / 2 + offset; ry = 0; }
        else if (face === 'back') { x = -spread; z = -bd / 2 - offset; ry = Math.PI; }
        else if (face === 'right') { x = bw / 2 + offset; z = -spread; ry = Math.PI / 2; }
        else { x = -bw / 2 - offset; z = spread; ry = -Math.PI / 2; }
        g.translate(ox, 0, oz);
        g.rotateY(ry); g.translate(x, y, z);
        const r = Math.random();
        if (r < litChance) this.lit[Math.floor(Math.random() * 3)].push(g);
        else this.dark.push(g);
      }
    }
  }
  finish(parent) {
    const make = (arr, material) => {
      if (!arr.length) return;
      const merged = mergeGeometries(arr, false);
      if (!merged) return;
      const m = new THREE.Mesh(merged, material);
      m.castShadow = false; m.receiveShadow = false; parent.add(m);
    };
    this.lit.forEach((arr, i) => make(arr, windowMats[i]));
    make(this.dark, windowDark);
  }
}

function roofProps(parent, w, d, y, randSeed = 0) {
  box(parent, 2.2, 1.1, 2.0, MAT.grey(), w * .18, y + .55, -d * .18);
  cyl(parent, .1, .1, 2.8, MAT.metalDark(), -w * .25, y + 1.4, d * .2, 6);
  box(parent, .9, .45, .5, MAT.metalDark(), w * .28, y + .22, d * .3);
  // antenna
  cyl(parent, .05, .08, 4.2, MAT.metalDark(), -w * .38, y + 2.1, -d * .3, 4);
  // satellite dish
  const dish = new THREE.Mesh(new THREE.SphereGeometry(.55, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), MAT.white());
  dish.position.set(w * .3, y + 1.0, -d * .28); dish.rotation.x = -0.7; dish.rotation.z = .3;
  dish.castShadow = true; parent.add(dish);
}
function pipesAlong(parent, w, d, h, color = MAT.rust()) {
  for (const sx of [-1, 1]) {
    cyl(parent, .09, .09, h, color, sx * (w / 2 + .05), h / 2, d * .38, 5);
    cyl(parent, .09, .09, h, color, sx * (w / 2 + .05), h / 2, -d * .38, 5);
  }
}
function bench(parent, x, z, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
  box(g, 1.5, .12, .42, MAT.wood(), 0, .42, 0);
  box(g, 1.5, .35, .09, MAT.wood(), 0, .62, -.2);
  for (const sx of [-.55, .55]) { box(g, .08, .42, .34, MAT.metalDark(), sx, .21, 0); }
}

// ---------- buildings ----------
function panelBuilding(floors, opts = {}) {
  const g = new THREE.Group();
  const w = 13.6, d = 11.2, fh = 2.85, h = floors * fh + .55;
  const bodyMat = floors >= 9 ? MAT.concrete() : MAT.concreteWarm();
  box(g, w, h, d, bodyMat, 0, h / 2, 0);
  // ground plinth
  box(g, w + .25, 1.0, d + .25, MAT.grey(), 0, .5, 0);
  // roof
  box(g, w + .3, .35, d + .3, MAT.roof(), 0, h + .17, 0);
  const par = MAT.concrete();
  box(g, w + .3, 1.0, .4, par, 0, h + .7, d / 2 + .05);
  box(g, w + .3, 1.0, .4, par, 0, h + .7, -d / 2 - .05);
  box(g, .4, 1.0, d + .3, par, w / 2 + .05, h + .7, 0);
  box(g, .4, 1.0, d + .3, par, -w / 2 - .05, h + .7, 0);
  roofProps(g, w, d, h + .35);
  // windows
  const win = new Windows();
  const y0 = 1.8, winH = 1.28;
  win.wall({ width: w - 2.4, floors, floorH: fh, y0, face: 'front', offset: .06, cols: 5, w, d, winH });
  win.wall({ width: w - 2.4, floors, floorH: fh, y0, face: 'back', offset: .06, cols: 5, w, d, winH });
  win.wall({ width: d - 2.4, floors, floorH: fh, y0, face: 'right', offset: .06, cols: 4, w, d, winH: winH * .95 });
  win.wall({ width: d - 2.4, floors, floorH: fh, y0, face: 'left', offset: .06, cols: 4, w, d, winH: winH * .95 });
  win.finish(g);
  // balconies on front
  const balcMat = MAT.concreteWarm();
  for (let f = 1; f < floors; f += 1) {
    for (const col of [-1, 1]) {
      if ((f + col) % 3 === 0) continue;
      const x = col * 3.6;
      const y = 1.8 + f * fh - .6;
      box(g, 2.5, .14, 1.15, balcMat, x, y, d / 2 + .35);
      box(g, 2.5, .75, .08, MAT.metalDark(), x, y + .38, d / 2 + .92);
      box(g, .08, .75, 1.05, MAT.metalDark(), x + 1.25, y + .38, d / 2 + .38);
      box(g, .08, .75, 1.05, MAT.metalDark(), x - 1.25, y + .38, d / 2 + .38);
    }
  }
  // entrances
  for (const x of [-3.6, 3.6]) {
    box(g, 2.8, 2.2, .25, MAT.dark(), x, 1.1, d / 2 + .13);
    box(g, 2.9, .17, 1.5, MAT.grey(), x, 2.35, d / 2 + .7);
    box(g, 1.1, 1.75, .08, MAT.wood(), x, .95, d / 2 + .27);
    box(g, 2.0, .18, .8, MAT.concrete(), x, .09, d / 2 + .55);
    // lamp above door
    box(g, .18, .12, .18, MAT.gold(), x + 1.4, 2.3, d / 2 + .35);
    billboardGlow(g, x + 1.4, 2.3, d / 2 + .4, 1.5);
  }
  // address plate
  sign(g, opts.address || 'ул. ЛЕНИНА, 12', { w: 2.4, h: .5, x: 3.6, y: 2.5, z: d / 2 + .16, bg: '#e6ddc8', fg: '#263236', sub: '', star: false });
  pipesAlong(g, w, d, h, MAT.rust());
  // courtyard bits
  bench(g, -w / 2 - 1.0, d / 2 - .5, Math.PI / 2);
  const tree = makeTree('birch', 2.2); tree.position.set(w / 2 + 1.2, 0, d / 2 - 1.2); g.add(tree);
  return g;
}

function houseModel() {
  const g = new THREE.Group();
  const w = 6.2, d = 5.0, h = 3.1;
  box(g, w, h, d, MAT.brickRed(), 0, h / 2, 0);
  box(g, w + .3, .35, d + .3, MAT.grey(), 0, .18, 0);
  gable(g, w + .9, d + .9, 2.1, MAT.roof(), 0, h, 0);
  // chimney
  box(g, .65, 2.0, .65, MAT.brick(), 1.6, h + 1.4, -.4);
  // windows
  const win = new Windows();
  win.wall({ width: w - 1.6, floors: 1, floorH: 3, y0: 1.65, face: 'front', offset: .06, cols: 2, w, d, winW: 1.0, winH: 1.15, litChance: .65, skip: 0 });
  win.wall({ width: w - 1.6, floors: 1, floorH: 3, y0: 1.65, face: 'back', offset: .06, cols: 2, w, d, winW: 1.0, winH: 1.15, skip: .1 });
  win.wall({ width: d - 1.6, floors: 1, floorH: 3, y0: 1.65, face: 'right', offset: .06, cols: 2, w, d, winW: 1.0, winH: 1.15 });
  win.finish(g);
  // porch
  box(g, 1.7, .22, 1.2, MAT.wood(), 0, .12, d / 2 + .5);
  box(g, 1.9, .18, 1.3, MAT.roof(), 0, 2.5, d / 2 + .5);
  box(g, .12, 2.4, .12, MAT.wood(), -.8, 1.2, d / 2 + 1.0);
  box(g, .12, 2.4, .12, MAT.wood(), .8, 1.2, d / 2 + 1.0);
  box(g, 1.0, 1.8, .1, MAT.wood(), 0, .95, d / 2 + .06);
  // fence
  const fmat = MAT.wood();
  for (let i = 0; i < 9; i++) {
    box(g, .12, 1.0, .12, fmat, -3.9 + i * .98, .5, -3.9);
    box(g, .12, 1.0, .12, fmat, -3.9 + i * .98, .5, 3.9);
  }
  for (let i = 0; i < 7; i++) {
    box(g, .12, 1.0, .12, fmat, -3.9, .5, -2.9 + i * .98);
    box(g, .12, 1.0, .12, fmat, 3.9, .5, -2.9 + i * .98);
  }
  box(g, 7.8, .08, .08, fmat, 0, .85, -3.9);
  box(g, 7.8, .08, .08, fmat, 0, .85, 3.9);
  // garden beds
  box(g, 2.4, .18, 1.2, MAT.dirt(), -2.0, .1, 2.0);
  for (let i = 0; i < 3; i++) cyl(g, .18, .18, .4, MAT.green(), -2.7 + i * .7, .32, 2.0, 5);
  const tree = makeTree('apple', 1.8); tree.position.set(2.4, 0, -2.1); g.add(tree);
  return g;
}

function dormModel() {
  const g = new THREE.Group();
  const w = 13.2, d = 6.4, fh = 2.7, h = 4 * fh + .4;
  box(g, w, h, d, MAT.brick(), 0, h / 2, 0);
  box(g, w + .3, .5, d + .3, MAT.grey(), 0, h + .1, 0);
  box(g, w + .3, .8, .35, MAT.concrete(), 0, h + .65, d / 2);
  roofProps(g, w, d, h + .35);
  const win = new Windows();
  win.wall({ width: w - 2, floors: 4, floorH: fh, y0: 1.65, face: 'front', offset: .06, cols: 6, w, d, winW: .95, winH: 1.2 });
  win.wall({ width: w - 2, floors: 4, floorH: fh, y0: 1.65, face: 'back', offset: .06, cols: 6, w, d, winW: .95, winH: 1.2 });
  win.wall({ width: d - 2, floors: 4, floorH: fh, y0: 1.65, face: 'right', offset: .06, cols: 2, w, d });
  win.finish(g);
  box(g, 2.4, 2.1, .2, MAT.dark(), 0, 1.05, d / 2 + .12);
  box(g, 2.8, .16, 1.1, MAT.grey(), 0, 2.25, d / 2 + .5);
  bench(g, -3.8, d / 2 + .9);
  bench(g, 3.8, d / 2 + .9);
  sign(g, 'ОБЩЕЖИТИЕ №2', { w: 3.6, h: .7, x: 0, y: 2.8, z: d / 2 + .17, bg: '#d9d0b9', fg: '#2c383b' });
  return g;
}

function shopModel() {
  const g = new THREE.Group();
  const w = 6.4, d = 5.6, h = 3.7;
  box(g, w, h, d, MAT.cream(), 0, h / 2, 0);
  box(g, w + .3, .3, d + .3, MAT.grey(), 0, .15, 0);
  box(g, w + .4, .35, d + .4, MAT.roof(), 0, h + .17, 0);
  // glass front
  box(g, w - .7, 2.0, .12, MAT.glassBlue(), 0, 1.65, d / 2 + .07);
  for (let i = 0; i < 4; i++) box(g, .08, 2.0, .15, MAT.metalDark(), -w / 2 + .55 + i * 1.55, 1.65, d / 2 + .1);
  box(g, 1.2, 2.1, .12, MAT.wood(), -1.7, 1.1, d / 2 + .09);
  // sign
  sign(g, 'ПРОДУКТЫ', { w: 5.2, h: 1.0, x: 0, y: 3.25, z: d / 2 + .14, bg: '#8f2e20', fg: '#f6ecd4', star: true });
  // awning
  const aw = new THREE.Mesh(new THREE.BoxGeometry(w - .4, .12, 1.5), MAT.red());
  aw.position.set(0, 2.55, d / 2 + .78); aw.rotation.x = -.16; aw.castShadow = true; g.add(aw);
  for (const x of [-2.4, 2.4]) cyl(g, .05, .05, 2.6, MAT.metalDark(), x, 1.3, d / 2 + 1.45, 5);
  // crates outside
  for (let i = 0; i < 3; i++) {
    box(g, .8, .55, .7, MAT.wood(), 3.0, .28, 2.6 + i * .55);
    box(g, .8, .55, .7, MAT.wood(), 2.2, .28, 3.0 + i * .25);
  }
  // roof units
  box(g, 1.5, .7, 1.0, MAT.metal(), 1.4, h + .5, -.8);
  bench(g, -2.7, 3.5);
  billboardGlow(g, 0, 3.3, d / 2 + .5, 4.0, 0xffb45e);
  return g;
}

function kioskModel() {
  const g = new THREE.Group();
  const w = 4.2, d = 3.2, h = 2.7;
  box(g, w, h, d, MAT.metal(), 0, h / 2, 0);
  box(g, w - .5, 1.0, .1, MAT.glass(), 0, 1.8, d / 2 + .06);
  box(g, 1.7, .8, .1, MAT.wood(), 0, 1.15, d / 2 + .1);
  box(g, w + .4, .18, d + 1.4, MAT.red(), 0, h + .1, d / 2 + .4);
  // awning stripes
  for (let i = 0; i < 4; i++) box(g, w / 4 - .05, .02, d + 1.4, i % 2 ? MAT.white() : MAT.red(), -w / 2 + w / 8 + i * w / 4, h + .2, d / 2 + .4);
  sign(g, 'ПРЕССА', { w: 3.2, h: .65, x: 0, y: 2.95, z: d / 2 + .08, bg: '#1f3b4a', fg: '#f1e6cb' });
  box(g, .9, .6, .7, MAT.wood(), 2.0, .3, 2.3);
  billboardGlow(g, 0, 3.0, d / 2 + .4, 3.0, 0xffc477);
  return g;
}

function schoolModel() {
  const g = new THREE.Group();
  // courtyard asphalt
  plane(g, 15.2, 15.2, MAT.asphalt(), 0, .02, 0);
  const mainW = 10.4, mainD = 6.4, h = 2 * 3.2 + .5;
  box(g, mainW, h, mainD, MAT.cream(), -1.6, h / 2, -2.6);
  box(g, mainW + .3, .3, mainD + .3, MAT.roof(), -1.6, h + .15, -2.6);
  box(g, 6.2, 2 * 3.2 + .5, 6.2, MAT.brick(), 4.7, (2 * 3.2 + .5) / 2, 3.3);
  box(g, 6.5, .3, 6.5, MAT.roof(), 4.7, 6.65, 3.3);
  box(g, 4.2, 1.0, 5.0, MAT.concrete(), -1.6, h + .7, -2.6);
  const win = new Windows();
  win.wall({ width: mainW - 1.6, floors: 2, floorH: 3.2, y0: 1.9, face: 'front', offset: .06, cols: 6, w: mainW, d: mainD, winW: 1.7, winH: 1.8, litChance: .6, ox: -1.6, oz: -2.6 });
  win.wall({ width: mainW - 1.6, floors: 2, floorH: 3.2, y0: 1.9, face: 'back', offset: .06, cols: 6, w: mainW, d: mainD, winW: 1.7, winH: 1.8, ox: -1.6, oz: -2.6 });
  win.wall({ width: mainD - 1.6, floors: 2, floorH: 3.2, y0: 1.9, face: 'right', offset: .06, cols: 3, w: mainW, d: mainD, winW: 1.4, winH: 1.8, ox: -1.6, oz: -2.6 });
  win.wall({ width: mainD - 1.6, floors: 2, floorH: 3.2, y0: 1.9, face: 'left', offset: .06, cols: 3, w: mainW, d: mainD, winW: 1.4, winH: 1.8, ox: -1.6, oz: -2.6 });
  win.wall({ width: 5.0, floors: 2, floorH: 3.2, y0: 1.9, face: 'front', offset: .06, cols: 3, w: 6.2, d: 6.2, winW: 1.2, winH: 1.6, ox: 4.7, oz: 3.3 });
  win.finish(g);
  sign(g, 'ШКОЛА №3', { w: 5.0, h: .95, x: -1.6, y: 5.3, z: -2.6 + mainD / 2 + .1, bg: '#1f3b4a', fg: '#f4ead2' });
  // entrance
  box(g, 3.4, 2.6, 1.8, MAT.concrete(), -1.6, 1.3, -2.6 + mainD / 2 + .8);
  box(g, 3.8, .2, 2.3, MAT.grey(), -1.6, 2.75, -2.6 + mainD / 2 + 1.0);
  // flagpole
  cyl(g, .06, .08, 7.2, MAT.metal(), 6.8, 3.6, -1.2, 6);
  const flag = new THREE.Group(); flag.position.set(6.8, 6.6, -1.2); g.add(flag);
  box(flag, 1.4, .3, .05, MAT.white(), .7, 0, 0);
  box(flag, 1.4, .3, .05, mat('flagBlue', 0x2b4d7e), .7, -.3, 0);
  box(flag, 1.4, .3, .05, MAT.red(), .7, -.6, 0);
  // basketball court
  plane(g, 5.2, 6.2, mat('court', 0x6c5a48), 3.8, .03, -4.2);
  for (const z of [-6.8, -1.6]) {
    cyl(g, .08, .08, 3.2, MAT.metalDark(), 4.8, 1.6, z, 5);
    box(g, 1.3, .9, .08, MAT.white(), 4.8, 3.2, z);
    box(g, .55, .06, .06, MAT.red(), 4.8, 3.05, z + .25);
  }
  bench(g, 2.0, 4.5); bench(g, 4.6, 5.8, Math.PI);
  const tree1 = makeTree('birch', 2.4); tree1.position.set(-6.4, 0, 5.0); g.add(tree1);
  return g;
}

function clinicModel() {
  const g = new THREE.Group();
  const w = 11.6, d = 9.2, h = 7.0;
  box(g, w, h, d, MAT.white(), 0, h / 2, 0);
  box(g, w + .4, .35, d + .4, MAT.grey(), 0, .17, 0);
  box(g, w + .3, .3, d + .3, MAT.roof(), 0, h + .15, 0);
  box(g, 4.4, 1.0, 4.4, MAT.concrete(), -2.2, h + .65, -1.0);
  const win = new Windows();
  win.wall({ width: w - 2.2, floors: 2, floorH: 3.1, y0: 1.7, face: 'front', offset: .06, cols: 5, w, d, winW: 1.35, winH: 1.5, litChance: .55 });
  win.wall({ width: w - 2.2, floors: 2, floorH: 3.1, y0: 1.7, face: 'back', offset: .06, cols: 5, w, d, winW: 1.35, winH: 1.5 });
  win.wall({ width: d - 2.0, floors: 2, floorH: 3.1, y0: 1.7, face: 'right', offset: .06, cols: 4, w, d, winW: 1.2, winH: 1.5 });
  win.wall({ width: d - 2.0, floors: 2, floorH: 3.1, y0: 1.7, face: 'left', offset: .06, cols: 4, w, d, winW: 1.2, winH: 1.5 });
  win.finish(g);
  // entrance
  box(g, 3.8, 2.8, 2.0, MAT.blue(), 0, 1.4, d / 2 + .9);
  box(g, 4.2, .2, 2.5, MAT.grey(), 0, 2.9, d / 2 + 1.1);
  sign(g, 'ПОЛИКЛИНИКА', { w: 5.6, h: 1.0, x: 0, y: 6.0, z: d / 2 + .14, bg: '#1f3b4a', fg: '#ece3ce' });
  // red cross
  box(g, 1.6, .5, .12, MAT.red(), -3.6, 5.4, d / 2 + .12);
  box(g, .5, 1.6, .12, MAT.red(), -3.6, 5.4, d / 2 + .12);
  // ambulance
  const ambulance = new THREE.Group(); ambulance.position.set(6.0, 0, 2.4); ambulance.rotation.y = .2; g.add(ambulance);
  box(ambulance, 4.0, 1.7, 1.9, MAT.white(), 0, 1.0, 0);
  box(ambulance, 1.5, .9, 1.8, MAT.white(), -2.0, .8, 0);
  box(ambulance, 4.0, .18, 1.9, MAT.red(), .2, 1.25, 0);
  box(ambulance, .8, .3, .1, mat('ambGlow', 0x2a5b86, { emissive: 0x5f9fd0, emissiveIntensity: .3 }), -1.4, 1.75, .9);
  for (const x of [-1.7, 1.2]) for (const z of [-.95, .95]) cyl(ambulance, .4, .4, .3, MAT.dark(), x, .4, z, 10, 0, Math.PI / 2);
  bench(g, -4.2, 5.4); bench(g, 4.2, 5.4);
  const tree1 = makeTree('pine', 2.6); tree1.position.set(-6.6, 0, -4.4); g.add(tree1);
  return g;
}

function parkModel() {
  const g = new THREE.Group();
  plane(g, 15.4, 15.4, MAT.green(), 0, .025, 0);
  // paths
  plane(g, 2.0, 15.0, MAT.dirt(), 0, .04, 0);
  plane(g, 15.0, 2.0, MAT.dirt(), 0, .041, 0);
  // fountain
  cyl(g, 2.6, 2.8, .7, MAT.concrete(), 0, .35, 0, 16);
  cyl(g, 2.25, 2.25, .12, mat('water', 0x4f7c86, { roughness: .1, metalness: .3, transparent: true, opacity: .8 }), 0, .68, 0, 16);
  cyl(g, .5, .7, 1.4, MAT.concrete(), 0, 1.2, 0, 10);
  cyl(g, 1.2, .2, .5, MAT.concrete(), 0, 2.0, 0, 12);
  cone(g, .22, 1.2, mat('waterJet', 0x9ac3c9, { transparent: true, opacity: .65 }), 0, 2.6, 0, 8);
  // benches and lamps
  for (const [x, z, r] of [[-2.4, 4.2, 0], [2.4, 4.2, 0], [-2.4, -4.2, Math.PI], [2.4, -4.2, Math.PI], [4.2, 2.4, -Math.PI / 2], [-4.2, -2.4, Math.PI / 2]]) {
    bench(g, x, z, r);
  }
  for (const [x, z] of [[-2.2, 2.2], [2.2, -2.2], [-2.2, -2.2], [2.2, 2.2]]) {
    cyl(g, .05, .07, 3.4, MAT.metalDark(), x, 1.7, z, 5);
    box(g, .34, .22, .34, mat('lamp', 0xffdda0, { emissive: 0xffc477, emissiveIntensity: .6 }), x, 3.45, z);
    billboardGlow(g, x, 3.45, z, 2.3);
  }
  // statue
  box(g, 2.2, 1.1, 2.2, MAT.concrete(), 0, .55, -4.6);
  box(g, .7, 1.7, .7, MAT.concrete(), 0, 2.0, -4.6);
  cyl(g, .28, .4, 1.7, mat('statue', 0x5b6461, { metalness: .65, roughness: .5 }), 0, 3.6, -4.6, 8);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), mat('statue', 0x5b6461, { metalness: .65, roughness: .5 }));
  head.position.set(0, 4.65, -4.6); head.castShadow = true; g.add(head);
  // trees
  for (const [x, z, k, s] of [[-5.6, 5.8, 'birch', 2.6], [5.8, 5.8, 'pine', 2.8], [-5.8, -1.4, 'pine', 2.3], [5.6, -1.6, 'birch', 2.4], [-5.4, -5.8, 'birch', 2.0], [5.6, -5.8, 'pine', 2.5]]) {
    const t = makeTree(k, s); t.position.set(x, 0, z); g.add(t);
  }
  // flowerbeds
  for (const [x, z] of [[-3.6, 3.6], [3.6, 3.6], [-3.6, -3.6], [3.6, -3.6]]) {
    cyl(g, .9, 1.0, .22, MAT.dirt(), x, .11, z, 10);
    for (let i = 0; i < 5; i++) {
      const c = [0xb5563c, 0xd9a441, 0xc9c0a6][i % 3];
      cyl(g, .1, .1, .3, mat('flower' + i, c), x + (Math.random() - .5) * 1.2, .35, z + (Math.random() - .5) * 1.2, 5);
    }
  }
  // playground
  box(g, 2.6, .14, 1.4, MAT.wood(), -4.6, 1.1, 4.6);
  for (const x of [-5.8, -3.4]) box(g, .1, 2.3, .1, MAT.metalDark(), x, 1.15, 4.6);
  const slide = new THREE.Mesh(new THREE.BoxGeometry(.9, .12, 2.2), MAT.red());
  slide.position.set(-3.4, 1.0, 3.6); slide.rotation.x = .45; slide.castShadow = true; g.add(slide);
  return g;
}

function boilerModel() {
  const g = new THREE.Group();
  box(g, 9.0, 5.6, 8.0, MAT.brick(), -1.0, 2.8, 0);
  box(g, 9.3, .4, 8.3, MAT.roof(), -1.0, 5.8, 0);
  // chimney
  cyl(g, 1.25, 1.55, 17.0, MAT.brick(), 3.6, 8.5, -2.2, 12);
  cyl(g, 1.35, 1.35, .7, MAT.red(), 3.6, 12.5, -2.2, 12);
  cyl(g, 1.35, 1.35, .7, MAT.white(), 3.6, 14.2, -2.2, 12);
  cyl(g, 1.45, 1.55, .9, MAT.metalDark(), 3.6, 17.1, -2.2, 12);
  // windows
  const win = new Windows();
  win.wall({ width: 5.4, floors: 1, floorH: 3, y0: 3.2, face: 'front', offset: .06, cols: 3, w: 9.0, d: 8.0, winW: 1.3, winH: 1.2, litChance: .75, ox: -1.0, oz: 0 });
  win.finish(g);
  // pipes
  cyl(g, .28, .28, 5.2, MAT.orange(), 1.6, 2.6, 4.3, 8);
  cyl(g, .28, .28, 5.2, MAT.orange(), -2.0, 2.6, 4.3, 8);
  box(g, 4.6, .5, .56, MAT.orange(), -.2, 4.9, 4.3);
  // coal pile + conveyor
  const pile = cone(g, 3.3, 2.0, MAT.coal(), -4.6, 1.0, 4.2, 12);
  cone(g, 1.2, 1.1, MAT.coal(), -5.4, .55, 5.4, 8);
  const belt = new THREE.Mesh(new THREE.BoxGeometry(.9, .2, 6.0), MAT.metalDark());
  belt.position.set(-4.0, 2.1, 1.0); belt.rotation.x = -.55; belt.castShadow = true; g.add(belt);
  // fence
  for (let i = 0; i < 8; i++) { box(g, .08, .8, .08, MAT.metalDark(), -7.0 + i * 1.7, .4, 6.2); }
  box(g, 12.0, .06, .06, MAT.metalDark(), -.4, .75, 6.2);
  sign(g, 'КОТЕЛЬНАЯ', { w: 4.2, h: .8, x: -1.0, y: 4.4, z: 4.06, bg: '#5a3f30', fg: '#f0e1c6' });
  smokeStack(g, 3.6, 17.6, -2.2, .55);
  smokeStack(g, -4.6, 2.1, 4.2, .9, 0x9a958c);
  billboardGlow(g, 3.6, 3.0, 4.3, 2.0);
  return g;
}

function tppModel() {
  const g = new THREE.Group();
  // concrete-yard
  plane(g, 23.4, 23.4, mat('industrialYard', 0x6d6d64), 0, .02, 0);
  // turbine hall
  const hallW = 13.5, hallD = 8.5, hallH = 9.0;
  box(g, hallW, hallH, hallD, MAT.brick(), -3.1, hallH / 2, 3.2);
  box(g, hallW + .5, .45, hallD + .5, MAT.roof(), -3.1, hallH + .2, 3.2);
  // arched roof
  const roofArc = new THREE.Mesh(new THREE.CylinderGeometry(hallD / 2, hallD / 2, hallW, 14, 1, false, 0, Math.PI), MAT.metalDark());
  roofArc.rotation.set(0, 0, Math.PI / 2); roofArc.position.set(-3.1, hallH + .4, 3.2);
  roofArc.castShadow = true; g.add(roofArc);
  // steel windows
  const win = new Windows();
  win.wall({ width: hallW - 2, floors: 2, floorH: 3.4, y0: 2.1, face: 'front', offset: .06, cols: 7, w: hallW, d: hallD, winW: 1.2, winH: 2.0, litChance: .9, skip: .02, ox: -3.1, oz: 3.2 });
  win.wall({ width: hallW - 2, floors: 2, floorH: 3.4, y0: 2.1, face: 'back', offset: .06, cols: 7, w: hallW, d: hallD, winW: 1.2, winH: 2.0, litChance: .8, ox: -3.1, oz: 3.2 });
  win.finish(g);
  // boiler house
  box(g, 7.0, 13.0, 6.5, MAT.brick(), 6.9, 6.5, 1.0);
  box(g, 7.3, .4, 6.8, MAT.metalDark(), 6.9, 13.2, 1.0);
  win.wall({ width: 4.4, floors: 3, floorH: 3.2, y0: 2.6, face: 'right', offset: .06, cols: 3, w: 7.0, d: 6.5, winW: .8, winH: 1.3, litChance: .8, ox: 6.9, oz: 1.0 });
  win.finish(g);
  sign(g, 'ТЭЦ-4', { w: 5.4, h: 1.3, x: -3.1, y: 7.3, z: 3.2 + hallD / 2 + .08, bg: '#8f2e20', fg: '#f5ead2', star: true });
  // smokestacks
  for (const z of [-5.8, -2.0]) {
    const sx = -8.7;
    cyl(g, 1.05, 1.55, 25.0, MAT.concrete(), sx, 12.5, z, 14);
    for (let i = 0; i < 4; i++) {
      cyl(g, 1.12 + i * .11, 1.12 + i * .11, 1.3, i % 2 ? MAT.white() : MAT.red(), sx, 4.0 + i * 6.2, z, 14);
    }
    cyl(g, 1.4, 1.4, .6, MAT.metalDark(), sx, 25.3, z, 14);
    smokeStack(g, sx, 25.7, z, .75);
  }
  // cooling towers
  for (const [x, z, s] of [[7.6, -7.2, 1.0], [3.4, -8.2, .72]]) {
    coolingTower(g, x, 0, z, 4.6 * s, 13.0 * s, 0.9);
    smokeStack(g, x, 12.0 * s, z, 1.25, 0xe4e8e6);
  }
  // coal yard
  const pile = cone(g, 3.8, 2.3, MAT.coal(), -7.4, 1.15, 7.0, 12);
  cone(g, 2.1, 1.4, MAT.coal(), -4.2, .7, 8.4, 10);
  // conveyor
  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.1, .25, 10.5), MAT.metalDark());
  belt.position.set(-7.6, 3.4, 2.2); belt.rotation.x = -.62; belt.castShadow = true; g.add(belt);
  // pipes
  for (const [x, z] of [[1.8, 3.0], [3.2, 3.0], [1.8, 5.0], [3.2, 5.0]]) {
    cyl(g, .22, .22, 9.0, MAT.metal(), x, 4.5, z, 8);
  }
  // transformers
  for (const [x, z] of [[-10.4, 8.0], [-9.0, 8.0]]) {
    box(g, 1.8, 2.2, 2.6, MAT.metalDark(), x, 1.1, z);
    for (let i = 0; i < 3; i++) cyl(g, .12, .12, 1.5, MAT.rust(), x - .5 + i * .5, 2.9, z, 6);
  }
  // perimeter fence
  for (let i = 0; i < 10; i++) {
    box(g, .1, 1.4, .1, MAT.metalDark(), -11.2 + i * 2.5, .7, 11.3);
    box(g, .1, 1.4, .1, MAT.metalDark(), -11.2 + i * 2.5, .7, -11.3);
  }
  box(g, 23, .08, .08, MAT.metalDark(), 0, 1.35, 11.3);
  box(g, 23, .08, .08, MAT.metalDark(), 0, 1.35, -11.3);
  billboardGlow(g, -3.1, 7.3, 8.5, 5.0, 0xffb45e);
  return g;
}

function coolingTower(parent, x, y, z, baseR, height, squash = 1) {
  const pts = [];
  pts.push(new THREE.Vector2(baseR, 0));
  pts.push(new THREE.Vector2(baseR * .94, .18));
  pts.push(new THREE.Vector2(baseR * .68, .35));
  pts.push(new THREE.Vector2(baseR * .59, .55));
  pts.push(new THREE.Vector2(baseR * .61, .75));
  pts.push(new THREE.Vector2(baseR * .74, .9));
  pts.push(new THREE.Vector2(baseR * .88, 1.0));
  const geo = new THREE.LatheGeometry(pts, 22);
  geo.scale(1, height, squash);
  const m = new THREE.Mesh(geo, mat('cooling', 0xb5b2a7, { roughness: .95, side: THREE.DoubleSide }));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(baseR * .88 * squash, .16, 5, 22), MAT.metalDark());
  ring.rotation.x = Math.PI / 2; ring.position.set(x, y + height, z); parent.add(ring);
  return m;
}

function waterTowerModel() {
  const g = new THREE.Group();
  box(g, 7.4, 3.4, 6.6, MAT.brick(), -2.0, 1.7, 1.0);
  box(g, 7.7, .3, 6.9, MAT.roof(), -2.0, 3.55, 1.0);
  // legs
  for (const [x, z] of [[2.9, -3.2], [-2.9, -3.2], [2.9, 3.2], [-2.9, 3.2]]) {
    cyl(g, .17, .23, 11.0, MAT.metalDark(), x + 2.2, 5.5, z, 7);
  }
  // lattice rings
  for (let i = 0; i < 3; i++) {
    const r = 3.0 - i * .3;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .09, 4, 16), MAT.metalDark());
    ring.rotation.x = Math.PI / 2; ring.position.set(2.2, 3.0 + i * 3.0, 0); g.add(ring);
  }
  // tank
  cyl(g, 2.9, 3.0, 4.2, mat('waterTank', 0x5c7a86, { metalness: .4, roughness: .5 }), 2.2, 12.9, 0, 18);
  cyl(g, 3.1, 3.1, .28, MAT.metal(), 2.2, 15.0, 0, 18);
  cone(g, 3.15, 1.4, MAT.metalDark(), 2.2, 15.85, 0, 18);
  cyl(g, .24, .24, 12.0, MAT.orange(), 2.2, 6.0, 0, 8);
  // ladder
  for (let i = 0; i < 8; i++) box(g, .5, .08, .08, MAT.metalDark(), 5.1, 5.4 + i * .9, 0);
  // pump equipment
  cyl(g, .55, .55, 2.2, MAT.green(), -4.0, 1.1, 3.4, 8);
  box(g, 1.2, 1.0, 1.0, MAT.metalDark(), -4.4, 2.4, 2.4);
  sign(g, 'ВОДОКАНАЛ', { w: 4.6, h: .8, x: -2.0, y: 2.6, z: 2.2 + 3.3, bg: '#1f3b4a', fg: '#ece3ce' });
  billboardGlow(g, 2.2, 14.5, 3.0, 2.0);
  return g;
}

function mineModel() {
  const g = new THREE.Group();
  plane(g, 23.4, 15.4, MAT.dirt(), 0, .02, 0);
  // pit rings
  for (let i = 0; i < 4; i++) {
    const r = 7.8 - i * 1.5;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(r, r + .16, .35, 20), mat('pit' + i, 0x4b4235 - i * 0x060504));
    ring.position.set(-3.2, -.18 + i * .12, 2.2); ring.receiveShadow = true; g.add(ring);
  }
  const pit = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.5, .7, 16), mat('pitDeep', 0x241f1a));
  pit.position.set(-3.2, .1, 2.2); g.add(pit);
  // headframe
  const steel = MAT.metalDark();
  for (const [x, z, rz] of [[4.5, -2.5, .22], [7.5, -2.5, -.22]]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(.26, 14.0, .26), steel);
    leg.position.set(x, 7.0, z); leg.rotation.z = rz; leg.castShadow = true; g.add(leg);
  }
  box(g, 4.2, .35, .5, steel, 6.0, 13.4, -2.5);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.5, .2, 6, 18), MAT.rust());
  wheel.position.set(6.0, 14.0, -2.5); wheel.rotation.y = Math.PI / 2; wheel.castShadow = true; g.add(wheel);
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(.12, 2.7, .12), steel);
    spoke.position.set(6.0, 14.0, -2.5); spoke.rotation.x = i * Math.PI / 6; g.add(spoke);
  }
  // shed
  box(g, 6.4, 4.4, 6.2, MAT.metal(), 6.0, 2.2, 4.0);
  box(g, 6.8, .3, 6.6, MAT.roof(), 6.0, 4.45, 4.0);
  sign(g, 'РАЗРЕЗ', { w: 4.4, h: .9, x: 6.0, y: 3.4, z: 4.0 + 3.15, bg: '#3b4a43', fg: '#f0e1c6' });
  // conveyor
  const conv = new THREE.Mesh(new THREE.BoxGeometry(1.0, .3, 9.4), MAT.rust());
  conv.position.set(2.0, 4.0, -.2); conv.rotation.x = -.5; conv.rotation.y = .25; conv.castShadow = true; g.add(conv);
  // coal heaps
  cone(g, 3.0, 1.8, MAT.coal(), -8.0, .9, -4.6, 12);
  cone(g, 1.8, 1.1, MAT.coal(), -5.9, .55, -6.0, 10);
  // spoil heap
  cone(g, 4.6, 3.4, MAT.dirt(), -7.0, 1.7, 5.6, 14);
  // machinery
  box(g, 3.0, 1.4, 1.6, MAT.gold(), 8.5, .8, -6.2);
  for (const x of [7.8, 9.2]) for (const z of [-6.8, -5.6]) cyl(g, .5, .5, .4, MAT.dark(), x, .45, z, 8, 0, Math.PI / 2);
  // warning sign
  sign(g, 'ОПАСНО', { w: 1.8, h: .55, x: 1.5, y: 1.1, z: 7.2, bg: '#b39437', fg: '#26221b' });
  for (let i = 0; i < 7; i++) box(g, .1, 1.5, .1, MAT.metalDark(), -10.0 + i * 3.0, .75, 7.6);
  box(g, 19.5, .06, .06, MAT.metalDark(), -1.0, 1.45, 7.6);
  return g;
}

function factoryModel() {
  const g = new THREE.Group();
  plane(g, 23.4, 15.4, mat('yard2', 0x6f6c62), 0, .02, 0);
  const w = 17.5, d = 9.2, h = 7.0;
  box(g, w, h, d, MAT.brick(), -1.5, h / 2, 0);
  // sawtooth roof
  for (let i = 0; i < 4; i++) {
    const x = -1.5 - w / 2 + 2.4 + i * 4.4;
    const shape = new THREE.Shape();
    shape.moveTo(-2.2, 0); shape.lineTo(2.2, 0); shape.lineTo(2.2, 2.4); shape.lineTo(-2.2, 0);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: d + .4, bevelEnabled: false });
    geo.translate(0, 0, -(d + .4) / 2);
    const m = new THREE.Mesh(geo, MAT.roof()); m.position.set(x, h, 0); m.castShadow = true; g.add(m);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.2, d + .4), MAT.glass());
    glass.position.set(x + 2.2, h + 1.2, 0); glass.rotation.y = Math.PI / 2; glass.rotation.z = -Math.PI / 4; g.add(glass);
  }
  // windows
  const win = new Windows();
  win.wall({ width: w - 2, floors: 2, floorH: 3.2, y0: 1.8, face: 'front', offset: .06, cols: 8, w, d, winW: 1.35, winH: 1.7, litChance: .85, skip: .03, ox: -1.5, oz: 0 });
  win.wall({ width: w - 2, floors: 2, floorH: 3.2, y0: 1.8, face: 'back', offset: .06, cols: 8, w, d, winW: 1.35, winH: 1.7, litChance: .7, ox: -1.5, oz: 0 });
  win.wall({ width: d - 2, floors: 2, floorH: 3.2, y0: 1.8, face: 'right', offset: .06, cols: 3, w, d, winW: 1.2, winH: 1.7, ox: -1.5, oz: 0 });
  win.wall({ width: d - 2, floors: 2, floorH: 3.2, y0: 1.8, face: 'left', offset: .06, cols: 3, w, d, winW: 1.2, winH: 1.7, ox: -1.5, oz: 0 });
  win.finish(g);
  // chimney
  cyl(g, 1.0, 1.4, 21.0, MAT.brick(), 6.2, 10.5, -2.2, 12);
  cyl(g, 1.1, 1.1, .7, MAT.metalDark(), 6.2, 21.3, -2.2, 12);
  smokeStack(g, 6.2, 21.7, -2.2, .55);
  // loading dock
  box(g, 7.0, 1.2, 2.5, MAT.concrete(), 3.6, .6, d / 2 + 1.2);
  box(g, 3.0, 3.2, .2, MAT.metalDark(), 2.0, 2.8, d / 2 + .12);
  box(g, 3.0, 3.2, .2, MAT.metalDark(), 5.5, 2.8, d / 2 + .12);
  for (let i = 0; i < 3; i++) { box(g, 1.1, 1.0, 1.0, MAT.wood(), -6.8 + i * 1.3, .5, d / 2 + 2.0); box(g, 1.1, 1.0, 1.0, MAT.wood(), -6.8 + i * 1.3, 1.5, d / 2 + 2.0); }
  sign(g, 'ЗАВОД им. КИРОВА', { w: 8.2, h: 1.2, x: -1.5, y: 6.0, z: d / 2 + .08, bg: '#8f2e20', fg: '#f4ead2', star: true });
  billboardGlow(g, -1.5, 6.0, d / 2 + .6, 5.0, 0xffb45e);
  // fence
  for (let i = 0; i < 7; i++) box(g, .1, 1.3, .1, MAT.metalDark(), -10.0 + i * 3.1, .65, 7.2);
  box(g, 20.0, .06, .06, MAT.metalDark(), -1.0, 1.25, 7.2);
  return g;
}

function farmModel() {
  const g = new THREE.Group();
  plane(g, 23.4, 15.4, MAT.greenDark(), 0, .02, 0);
  // field rows
  for (let i = 0; i < 14; i++) {
    plane(g, 1.1, 6.4, i % 2 ? mat('wheat', 0x9a8b4c) : mat('soil', 0x6a5a40), -9.6, .05, -4.8 + (i % 2) * .55 + Math.floor(i / 2) * .55);
  }
  // barn
  box(g, 10.0, 5.2, 7.2, MAT.brickRed(), -2.0, 2.6, 2.4);
  gable(g, 11.2, 8.4, 3.4, MAT.roof(), -2.0, 5.2, 2.4);
  box(g, 4.0, 4.2, .2, MAT.wood(), -2.0, 2.1, 2.4 + 3.6);
  for (let i = 0; i < 4; i++) box(g, .12, 4.2, .24, MAT.wood(), -3.4 + i * .9, 2.1, 2.4 + 3.65);
  sign(g, 'СОВХОЗ «ЗАРЯ»', { w: 5.6, h: .9, x: -2.0, y: 4.8, z: 2.4 + 3.62, bg: '#2c4536', fg: '#f0e1c6' });
  // silo
  cyl(g, 2.0, 2.0, 13.0, MAT.metal(), 6.5, 6.5, -2.0, 14);
  cone(g, 2.1, 2.0, MAT.metalDark(), 6.5, 14.0, -2.0, 14);
  for (let i = 0; i < 4; i++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(2.03, .08, 4, 14), MAT.metalDark()); ring.rotation.x = Math.PI / 2; ring.position.set(6.5, 2.0 + i * 3.0, -2.0); g.add(ring); }
  // greenhouse
  box(g, 6.2, 2.4, 4.4, mat('greenhouseGlass', 0x9fc6c3, { transparent: true, opacity: .42, roughness: .1, metalness: .15 }), 4.0, 1.2, 4.8);
  for (let i = 0; i < 3; i++) {
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 6.2, 10, 1, true, 0, Math.PI), MAT.metal());
    arch.rotation.z = Math.PI / 2; arch.position.set(4.0, 2.4, 4.8 + (i - 1) * 1.4); arch.scale.set(1, 1, .55); g.add(arch);
  }
  for (let i = 0; i < 6; i++) box(g, .1, 1.8, .1, MAT.metal(), 1.2 + i * 1.1, .9, 6.9);
  // hay bales
  for (let i = 0; i < 4; i++) cyl(g, .8, .8, 1.0, mat('hay', 0xb59c61), 8.8, .5, 6.0 + (i % 2) * .2, 8, 0, Math.PI / 2).rotation.z = 0;
  // tractor
  const tractor = new THREE.Group(); tractor.position.set(-8.0, 0, 5.8); tractor.rotation.y = .4; g.add(tractor);
  box(tractor, 2.4, 1.1, 1.4, MAT.red(), 0, .9, 0);
  box(tractor, 1.0, 1.2, 1.3, MAT.glass(), -.6, 2.0, 0);
  for (const x of [-1.0, 1.0]) cyl(tractor, .7, .7, .3, MAT.dark(), x, .55, -.8, 10, 0, Math.PI / 2);
  for (const x of [-1.0, 1.0]) cyl(tractor, .7, .7, .3, MAT.dark(), x, .55, .8, 10, 0, Math.PI / 2);
  // fence
  for (let i = 0; i < 10; i++) box(g, .1, 1.1, .1, MAT.wood(), -11.0 + i * 2.4, .55, 7.3);
  box(g, 22.0, .07, .07, MAT.wood(), 0, 1.05, 7.3);
  return g;
}

// ---------- объекты позднего этапа и транспортные узлы ----------
function russianFlag(parent, x, y, z, s = 1) {
  cyl(parent, .045, .065, 5.4, MAT.metalDark(), x, y + 2.7, z, 6);
  const f = new THREE.Group();
  f.position.set(x + .03, y + 4.55, z);
  f.scale.setScalar(s);
  parent.add(f);
  box(f, 1.55, .34, .04, mat('flagWhite', 0xf4f0e4), .8, 0, 0);
  box(f, 1.55, .34, .04, mat('flagBlue', 0x2f5f92), .8, -.34, 0);
  box(f, 1.55, .34, .04, mat('flagRed', 0xb23a2b), .8, -.68, 0);
  box(f, .06, 1.06, .06, MAT.metalDark(), .02, -.34, 0);
}

function stroybaseModel() {
  const g = new THREE.Group();
  plane(g, 23.6, 15.6, MAT.dirt(), 0, .02, 0);
  // бетонная площадка
  plane(g, 15.2, 7.6, MAT.concrete(), -2.0, .035, 1.2);
  // ремонтный бокс
  box(g, 9.8, 4.4, 6.4, MAT.metal(), -5.0, 2.2, -2.2);
  box(g, 10.2, .35, 6.8, MAT.roof(), -5.0, 4.55, -2.2);
  for (let i = 0; i < 3; i++) {
    box(g, 2.5, 2.8, .18, MAT.dark(), -8.2 + i * 3.1, 1.55, 1.15);
    box(g, 2.5, .12, .1, MAT.metalDark(), -8.2 + i * 3.1, 2.7, 1.26);
  }
  // бытовка-контора
  box(g, 6.4, 2.9, 3.4, MAT.cream(), 6.0, 1.45, -4.2);
  box(g, 6.7, .28, 3.7, MAT.roof(), 6.0, 2.98, -4.2);
  box(g, 1.1, 1.0, .12, MAT.glass(), 4.4, 1.75, -2.48);
  box(g, 1.1, 1.0, .12, MAT.glass(), 7.2, 1.75, -2.48);
  box(g, .9, 1.9, .12, MAT.wood(), 8.4, .95, -2.48);
  // забор и ворота
  for (let i = 0; i < 10; i++) box(g, .1, 1.3, .1, MAT.metalDark(), -11.1 + i * 2.45, .65, 7.5);
  box(g, 23, .07, .07, MAT.metalDark(), 0, 1.25, 7.5);
  // трубы и блоки
  for (let i = 0; i < 6; i++) cyl(g, .34, .34, 4.8, MAT.rust(), 9.1 - (i % 3) * .8, .42, 4.7 + Math.floor(i / 3) * .8, 8, 0, Math.PI / 2);
  for (let i = 0; i < 5; i++) box(g, 1.4, .7, .7, MAT.concrete(), 3.0, .35 + (i % 2) * .7, 4.2 + Math.floor(i / 2) * 1.1);
  // кран
  const crane = new THREE.Group(); crane.position.set(-9.0, 0, 4.8); crane.rotation.y = .55; g.add(crane);
  box(crane, 1.5, .8, 2.5, MAT.gold(), 0, .55, 0);
  box(crane, .45, 8.0, .45, MAT.gold(), 0, 4.5, 0);
  box(crane, 6.4, .28, .3, MAT.gold(), -2.7, 8.2, 0);
  cyl(crane, .025, .025, 4.2, MAT.metalDark(), -5.4, 6.1, 0, 3);
  box(crane, 1.1, .35, .6, MAT.wood(), -5.4, 3.9, 0);
  for (const [x, z] of [[-.65, -1.0], [.65, -1.0], [-.65, 1.0], [.65, 1.0]]) cyl(crane, .34, .34, .24, MAT.dark(), x, .32, z, 8, 0, Math.PI / 2);
  // техника
  const truck = makeTruck(0x5f6d5f); truck.position.set(4.8, 0, 3.2); truck.rotation.y = -.35; g.add(truck);
  box(g, 3.0, 1.2, 1.5, MAT.gold(), -1.0, .8, 5.2);
  for (const x of [-2.0, 0.0]) for (const z of [4.6, 5.8]) cyl(g, .48, .48, .34, MAT.dark(), x, .44, z, 8, 0, Math.PI / 2);
  // флаг и вывеска
  russianFlag(g, 9.8, 0, -6.2, 1.0);
  box(g, .12, 2.4, .12, MAT.wood(), -10.6, 1.2, 6.6);
  sign(g, 'СТРОЙБАЗА', { w: 4.4, h: .9, x: -8.0, y: 2.5, z: 6.65, bg: '#8f2e20', fg: '#f4ead2' });
  billboardGlow(g, 6.0, 2.7, -2.4, 2.2);
  return g;
}

function avtoparkModel() {
  const g = new THREE.Group();
  plane(g, 15.6, 15.6, mat('avtoparkYard', 0x676b63), 0, .02, 0);
  // боксы
  box(g, 14.0, 5.2, 7.0, MAT.brick(), 0, 2.6, -3.0);
  box(g, 14.3, .35, 7.3, MAT.roof(), 0, 5.35, -3.0);
  for (let i = 0; i < 4; i++) {
    box(g, 2.9, 3.6, .16, MAT.dark(), -5.2 + i * 3.5, 1.85, .55);
    for (let j = 0; j < 5; j++) box(g, 2.9, .07, .12, MAT.metalDark(), -5.2 + i * 3.5, .5 + j * .68, .66);
  }
  // диспетчерская
  box(g, 3.8, 2.4, 3.0, MAT.cream(), 5.3, 1.2, 4.6);
  box(g, 4.0, .25, 3.2, MAT.roof(), 5.3, 2.45, 4.6);
  box(g, 1.0, .85, .12, MAT.glass(), 4.5, 1.45, 6.12);
  // автобусы и грузовик
  const b1 = makeBus(0x9d9169); b1.position.set(-4.4, 0, 3.8); b1.rotation.y = .04; g.add(b1);
  const b2 = makeBus(0x8a3f32); b2.position.set(-4.4, 0, 7.0); b2.rotation.y = .04; g.add(b2);
  const tr = makeTruck(0x65705f); tr.position.set(6.0, 0, -0.4); tr.rotation.y = 1.52; g.add(tr);
  // заправка
  for (const x of [-1.6, 1.0]) box(g, .22, .22, 3.4, MAT.metalDark(), x + 6.6, 3.1, 6.2);
  box(g, 3.2, .18, 3.4, MAT.metalDark(), 7.2, 4.2, 6.2);
  cyl(g, .55, .55, 1.8, MAT.green(), 8.2, .9, 8.3, 10);
  box(g, .6, .8, .5, MAT.metalDark(), 8.2, 2.0, 8.3);
  // забор
  for (let i = 0; i < 7; i++) box(g, .1, 1.2, .1, MAT.metalDark(), -7.2 + i * 2.4, .6, 7.7);
  box(g, 14.6, .07, .07, MAT.metalDark(), 0, 1.15, 7.7);
  sign(g, 'АВТОБАЗА', { w: 4.0, h: .85, x: 0, y: 4.2, z: .65, bg: '#304654', fg: '#f0e1c6' });
  billboardGlow(g, 0, 4.2, .9, 3.0);
  return g;
}

function nppModel() {
  const g = new THREE.Group();
  plane(g, 31.6, 31.6, mat('nppYard', 0x777970), 0, .02, 0);
  // машинный зал
  box(g, 19.0, 8.0, 10.5, MAT.concrete(), -3.0, 4.0, 4.0);
  box(g, 19.4, .5, 10.9, MAT.metalDark(), -3.0, 8.25, 4.0);
  const win = new Windows();
  win.wall({ width: 17.0, floors: 1, floorH: 4.4, y0: 3.0, face: 'front', offset: .06, cols: 9, w: 19.0, d: 10.5, winW: 1.3, winH: 2.2, litChance: .96, ox: -3.0, oz: 4.0 });
  win.wall({ width: 17.0, floors: 1, floorH: 4.4, y0: 3.0, face: 'back', offset: .06, cols: 9, w: 19.0, d: 10.5, winW: 1.3, winH: 2.2, litChance: .9, ox: -3.0, oz: 4.0 });
  win.finish(g);
  // реакторный блок
  const rx = 9.0, rz = -3.7;
  cyl(g, 5.0, 5.4, 10.0, MAT.concrete(), rx, 5.0, rz, 18);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(5.0, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), MAT.metal());
  dome.position.set(rx, 10.0, rz); dome.castShadow = true; dome.receiveShadow = true; g.add(dome);
  cyl(g, 5.2, 5.2, .45, MAT.metalDark(), rx, 10.1, rz, 18);
  box(g, 3.0, 5.6, 3.0, MAT.concrete(), 6.0, 2.8, -8.6);
  // градирни
  coolingTower(g, -12.0, 0, -9.4, 5.4, 18.0, .92);
  smokeStack(g, -12.0, 17.0, -9.4, 1.6, 0xe8ecea);
  coolingTower(g, -3.0, 0, -10.9, 4.3, 14.0, .92);
  smokeStack(g, -3.0, 13.2, -10.9, 1.2, 0xe8ecea);
  // трубы и трансформаторы
  for (const [x, z] of [[1.0, 9.6], [2.4, 9.6], [1.0, 11.2], [2.4, 11.2]]) cyl(g, .24, .24, 8.0, MAT.metal(), x, 4.0, z, 8);
  for (const [x, z] of [[-12.6, 12.0], [-10.9, 12.0]]) {
    box(g, 1.8, 2.4, 2.8, MAT.metalDark(), x, 1.2, z);
    for (let i = 0; i < 3; i++) cyl(g, .12, .12, 1.6, MAT.rust(), x - .5 + i * .5, 3.2, z, 6);
  }
  // ограждение
  for (let i = 0; i < 13; i++) {
    box(g, .12, 1.8, .12, MAT.metalDark(), -15.0 + i * 2.5, .9, 15.2);
    box(g, .12, 1.8, .12, MAT.metalDark(), -15.0 + i * 2.5, .9, -15.2);
  }
  box(g, 31, .08, .08, MAT.metalDark(), 0, 1.75, 15.2);
  box(g, 31, .08, .08, MAT.metalDark(), 0, 1.75, -15.2);
  sign(g, 'АЭС «ЗАРЕЧЬЕ»', { w: 8.6, h: 1.3, x: -3.0, y: 7.0, z: 9.3, bg: '#244457', fg: '#f4ead2' });
  russianFlag(g, 13.6, 0, 13.2, 1.35);
  billboardGlow(g, -3.0, 7.0, 9.9, 6.0, 0xffb45e);
  return g;
}

function railModel() {
  const g = new THREE.Group();
  plane(g, 23.6, 15.6, mat('railYard', 0x6c6d66), 0, .02, 0);
  // насыпь и рельсы
  box(g, 23.0, .32, 4.6, MAT.dirt(), 0, .16, 3.0);
  for (const z of [1.9, 4.1]) {
    box(g, 23.0, .12, .14, MAT.metal(), 0, .42, z);
    box(g, 23.0, .08, .1, MAT.rust(), 0, .5, z);
  }
  for (let i = 0; i < 12; i++) box(g, .7, .09, 3.0, MAT.wood(), -10.6 + i * 1.9, .36, 3.0);
  // платформа
  box(g, 10.0, 1.0, 3.4, MAT.concrete(), -5.4, .5, -2.0);
  box(g, 10.2, .12, 3.6, MAT.metalDark(), -5.4, 1.06, -2.0);
  // вокзал
  box(g, 8.0, 4.6, 5.6, MAT.brickRed(), -6.0, 2.3, -6.2);
  box(g, 8.4, .4, 6.0, MAT.roof(), -6.0, 4.75, -6.2);
  box(g, 3.0, 2.4, .16, MAT.glass(), -6.0, 2.1, -3.32);
  box(g, .16, 2.2, 1.0, MAT.glass(), -2.08, 2.1, -6.2);
  box(g, .16, 2.2, 1.0, MAT.glass(), -9.92, 2.1, -6.2);
  // навес
  for (const x of [-9.4, -1.0]) box(g, .18, 3.2, .18, MAT.metalDark(), x, 2.6, .4);
  box(g, 9.4, .16, 4.2, MAT.metalDark(), -5.2, 4.2, .4);
  // тепловоз с вагоном
  const train = makeTrain(0x4f6256); train.position.set(5.0, .5, 3.0); train.rotation.y = 0; g.add(train);
  // семафор
  cyl(g, .08, .1, 4.4, MAT.metalDark(), 9.8, 2.2, -.8, 6);
  box(g, 1.4, .25, .25, MAT.metalDark(), 9.8, 4.0, -.8);
  for (const x of [10.4, 9.2]) {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(.16, 8, 6), mat('railLamp' + x, x > 10 ? 0x3c8a54 : 0xb5362b, { emissive: x > 10 ? 0x2f7a45 : 0x8a1f18, emissiveIntensity: .8 }));
    lamp.position.set(x, 4.0, -.8); g.add(lamp);
  }
  // забор
  for (let i = 0; i < 10; i++) box(g, .1, 1.2, .1, MAT.metalDark(), -10.6 + i * 2.3, .6, 6.8);
  box(g, 22.0, .07, .07, MAT.metalDark(), 0, 1.15, 6.8);
  sign(g, 'Ж/Д СТАНЦИЯ', { w: 5.2, h: .9, x: -6.0, y: 3.6, z: -3.22, bg: '#3f4a4d', fg: '#ece3ce' });
  russianFlag(g, 11.2, 0, -5.8, .9);
  billboardGlow(g, -6.0, 3.6, -3.0, 3.0);
  return g;
}

function portModel() {
  const g = new THREE.Group();
  plane(g, 23.6, 15.6, mat('portYard', 0x6a6c64), 0, .02, 0);
  // причальная стенка и вода
  plane(g, 23.0, 4.8, mat('portWater', 0x3c6170, { roughness: .22, metalness: .25 }), 0, .05, 6.9);
  box(g, 23.4, 1.1, .8, MAT.concrete(), 0, .55, 4.5);
  for (let i = 0; i < 6; i++) cyl(g, .22, .22, .9, MAT.metalDark(), -10.0 + i * 4.0, 1.05, 4.1, 8);
  // склад
  box(g, 11.0, 5.0, 6.4, MAT.metal(), -4.0, 2.5, -3.2);
  box(g, 11.3, .35, 6.7, MAT.roof(), -4.0, 5.15, -3.2);
  for (let i = 0; i < 3; i++) box(g, 2.8, 3.4, .18, MAT.dark(), -7.7 + i * 3.7, 1.7, .08);
  // портальный кран
  const crane = new THREE.Group(); crane.position.set(8.0, 0, 1.0); g.add(crane);
  for (const [x, z] of [[-2.4, -2.0], [2.4, -2.0], [-2.4, 2.0], [2.4, 2.0]]) box(crane, .28, 7.0, .28, MAT.gold(), x, 3.5, z);
  box(crane, 5.0, .3, 4.0, MAT.metalDark(), 0, 7.0, 0);
  box(crane, .5, 3.4, .5, MAT.gold(), 0, 8.7, 0);
  box(crane, 9.0, .32, .35, MAT.gold(), -2.2, 10.2, 0);
  cyl(crane, .03, .03, 5.0, MAT.metalDark(), -6.2, 7.7, 0, 3);
  box(crane, 2.2, .5, 1.0, MAT.metalDark(), -6.2, 5.1, 0);
  // контейнеры
  for (let i = 0; i < 4; i++) {
    box(g, 2.5, 1.0, 1.1, i % 2 ? MAT.rust() : MAT.blue(), 1.0 + (i % 2) * 2.7, .5 + Math.floor(i / 2) * 1.0, -1.8 + Math.floor(i / 2) * 0);
  }
  // буксир у причала
  const ship = makeShip(0x7e3c2f); ship.position.set(-2.0, .2, 7.4); ship.rotation.y = 0; g.add(ship);
  // вывеска
  box(g, .12, 2.6, .12, MAT.wood(), 10.6, 1.3, -6.8);
  sign(g, 'РЕЧНОЙ ПОРТ', { w: 4.6, h: .9, x: 8.0, y: 2.7, z: -6.75, bg: '#244457', fg: '#f4ead2' });
  russianFlag(g, 11.2, 0, -6.8, .95);
  billboardGlow(g, 8.0, 2.7, -6.4, 2.5);
  return g;
}

function warehouseModel() {
  const g = new THREE.Group();
  box(g, 13.0, 5.2, 10.4, MAT.metal(), 0, 2.6, 0);
  gable(g, 13.4, 11.2, 1.6, MAT.metalDark(), 0, 5.2, 0);
  // panel ribs
  for (let i = 0; i < 8; i++) box(g, .08, 5.0, .08, MAT.metalDark(), -6.1 + i * 1.75, 2.6, 5.22);
  // loading doors
  for (const x of [-3.2, 3.2]) {
    box(g, 3.2, 3.4, .2, MAT.dark(), x, 1.7, 5.2 + .12);
    for (let i = 0; i < 5; i++) box(g, 3.2, .06, .12, MAT.metalDark(), x, .5 + i * .68, 5.2 + .24);
    box(g, 3.8, .22, 1.6, MAT.metalDark(), x, 3.9, 5.2 + .7);
  }
  box(g, 13.4, 1.0, 2.2, MAT.concrete(), 0, .5, 5.6);
  sign(g, 'СКЛАД', { w: 4.0, h: .85, x: 0, y: 4.4, z: 5.3, bg: '#3f4a4d', fg: '#ece3ce' });
  // crates
  for (let i = 0; i < 4; i++) {
    box(g, 1.2, 1.0, 1.2, MAT.wood(), -5.6 + i * 1.4, .5, 7.0);
    if (i < 2) box(g, 1.2, 1.0, 1.2, MAT.wood(), -5.6 + i * 1.4, 1.5, 7.0);
  }
  for (let i = 0; i < 4; i++) cyl(g, .4, .4, .9, MAT.rust(), 5.6 + (i % 2) * .9, .45, 7.0 + Math.floor(i / 2) * .9, 8);
  // forklift
  const f = new THREE.Group(); f.position.set(2.4, 0, 7.2); g.add(f);
  box(f, 1.6, .9, 1.4, MAT.gold(), 0, .7, 0);
  box(f, .5, 2.4, .4, MAT.metalDark(), 1.0, 1.4, 0);
  box(f, 1.1, .08, .5, MAT.metalDark(), 1.2, .25, 0);
  for (const x of [-.6, .6]) for (const z of [-.6, .6]) cyl(f, .32, .32, .25, MAT.dark(), x, .3, z, 8, 0, Math.PI / 2);
  // truck
  const truck = makeTruck(0x6b7c66); truck.position.set(-8.7, 0, 5.8); truck.rotation.y = -.2; g.add(truck);
  return g;
}

function constructionModel(typeId, wTiles, hTiles) {
  const g = new THREE.Group();
  const b = BUILDINGS[typeId];
  const W = wTiles * TILE - 1.4, D = hTiles * TILE - 1.4;
  plane(g, wTiles * TILE - .5, hTiles * TILE - .5, MAT.dirt(), 0, .03, 0);
  box(g, W, .4, D, MAT.concrete(), 0, .2, 0);
  // foundation grid
  for (let i = 0; i < Math.floor(W / 3); i++) {
    box(g, .18, .8, D - 1.6, MAT.metalDark(), -W / 2 + 1 + i * 3, .8, 0);
  }
  // scaffolding
  const sh = 8.0;
  for (const [x, z] of [[-W / 2 + .4, -D / 2 + .4], [W / 2 - .4, -D / 2 + .4], [-W / 2 + .4, D / 2 - .4], [W / 2 - .4, D / 2 - .4]]) {
    for (let y = 0; y < sh; y += 2.0) box(g, .12, .12, D - .8, MAT.metal(), x, y, 0);
    box(g, .12, sh, .12, MAT.metal(), x, sh / 2, z);
  }
  for (let y = 2; y <= 6; y += 2) {
    box(g, W - .8, .1, .1, MAT.metal(), 0, y, -D / 2 + .4);
    box(g, W - .8, .1, .1, MAT.metal(), 0, y, D / 2 - .4);
  }
  // crane
  const cx = W / 2 + 2.0, cz = -D / 2 - .6;
  box(g, 1.0, 15.0, 1.0, MAT.gold(), cx, 7.5, cz);
  box(g, 8.0, .5, .5, MAT.gold(), cx - 3.0, 15.0, cz);
  box(g, 2.0, .12, .12, MAT.gold(), cx + 1.5, 14.6, cz);
  box(g, 1.2, 1.4, 1.2, MAT.metalDark(), cx, 12.8, cz);
  for (let i = 0; i < 4; i++) box(g, .08, 3.2, .08, MAT.metalDark(), cx - .6 + (i % 2) * 1.2, 13.8, cz - .6 + Math.floor(i / 2) * 1.2);
  // cable + load
  cyl(g, .03, .03, 5.0, MAT.metalDark(), cx - 6.5, 12.3, cz, 3);
  box(g, 2.2, .8, 1.4, MAT.wood(), cx - 6.5, 9.6, cz);
  // piles
  box(g, 1.4, .5, .6, MAT.brick(), -W / 2 + 1.0, .7, D / 2 - 1.0, .2);
  box(g, 1.4, .5, .6, MAT.brick(), -W / 2 + 1.0, 1.2, D / 2 - 1.0, .2);
  for (let i = 0; i < 4; i++) cyl(g, .2, .2, 3.6, MAT.metal(), W / 2 - 1.0 - i * .5, 1.8, D / 2 - 1.0, 6, .12);
  // sign
  box(g, .1, 2.6, .1, MAT.wood(), -W / 2 + .2, 1.3, D / 2 + .8);
  sign(g, 'СТРОИТСЯ', { w: 3.2, h: .8, x: .4, y: 2.6, z: D / 2 + .82, bg: '#b39437', fg: '#232019' });
  box(g, W, .1, .2, MAT.red(), 0, .7, D / 2 + .1);
  // blinking beacon
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), mat('beacon', 0xff3d26, { emissive: 0xff2e18, emissiveIntensity: 1.2 }));
  beacon.position.set(cx, 15.4, cz); g.add(beacon);
  billboardGlow(g, cx, 15.4, cz, 2.0, 0xff4a32);
  return g;
}

// ---------- vegetation / vehicles / people ----------
export function makeTree(kind = 'pine', scale = 1) {
  const g = new THREE.Group();
  if (kind === 'pine') {
    cyl(g, .16, .25, 2.3, MAT.wood(), 0, 1.15, 0, 6);
    const m = mat('pineGreen', 0x3c5637, { roughness: .95 });
    cone(g, 1.55, 2.6, m, 0, 3.3, 0, 8);
    cone(g, 1.2, 2.1, m, 0, 4.6, 0, 8);
    cone(g, .8, 1.7, m, 0, 5.8, 0, 8);
  } else if (kind === 'birch') {
    cyl(g, .1, .18, 3.7, mat('birchTrunk', 0xd7d4c7), 0, 1.85, 0, 6);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(.8 + Math.random() * .35, 7, 5), mat('birchLeaf', 0x6f8748, { roughness: .95 }));
      m.position.set((Math.random() - .5) * 1.2, 3.6 + Math.random() * 1.2, (Math.random() - .5) * 1.2);
      m.castShadow = true; g.add(m);
    }
  } else {
    cyl(g, .12, .2, 1.7, MAT.wood(), 0, .85, 0, 6);
    const m = new THREE.Mesh(new THREE.SphereGeometry(1.25, 7, 5), mat('appleLeaf', 0x617a40, { roughness: .95 }));
    m.position.y = 2.4; m.castShadow = true; g.add(m);
  }
  g.scale.setScalar(scale);
  return g;
}

export function makeCar(color = 0xb9b3a2, taxi = false) {
  const g = new THREE.Group();
  const body = mat('car' + color, color, { roughness: .55, metalness: .25 });
  box(g, 3.3, .62, 1.55, body, 0, .62, 0);
  box(g, 1.75, .55, 1.4, body, -.15, 1.14, 0);
  box(g, 1.5, .42, 1.45, MAT.glass(), -.15, 1.18, 0);
  box(g, 3.4, .12, 1.6, MAT.metalDark(), 0, .36, 0);
  for (const x of [-1.05, 1.05]) for (const z of [-.7, .7]) cyl(g, .32, .32, .26, MAT.dark(), x, .33, z, 8, 0, Math.PI / 2);
  for (const z of [-.55, .55]) box(g, .08, .2, .32, mat('headlight', 0xfff0c0, { emissive: 0xffe2a0, emissiveIntensity: .6 }), 1.68, .65, z);
  for (const z of [-.6, .6]) box(g, .06, .16, .28, mat('taillight', 0x9c2f24, { emissive: 0x8f1e18, emissiveIntensity: .3 }), -1.68, .64, z);
  if (taxi) {
    box(g, 1.0, .28, .5, MAT.white(), -.15, 1.55, 0);
    for (let i = 0; i < 4; i++) box(g, .12, .12, .12, MAT.dark(), -1.0 + i * .55, 1.55, 0);
  }
  return g;
}

export function makeTruck(color = 0x5c6b64) {
  const g = new THREE.Group();
  const body = mat('truck' + color, color, { roughness: .6, metalness: .2 });
  box(g, 2.0, 1.7, 2.0, body, 1.7, 1.1, 0);
  box(g, 1.5, .85, 1.8, MAT.glass(), 1.6, 1.8, 0);
  box(g, 4.1, 2.5, 2.1, mat('cargo', 0x8a846f), -1.5, 1.55, 0);
  for (let i = 0; i < 4; i++) box(g, 4.1, .06, 2.12, MAT.metalDark(), -1.5, .55 + i * .5, 0);
  box(g, 6.4, .25, 1.9, MAT.metalDark(), 0, .4, 0);
  for (const x of [1.8, -1.0, -2.7]) for (const z of [-1, 1]) cyl(g, .45, .45, .32, MAT.dark(), x, .5, z, 10, 0, Math.PI / 2);
  for (const z of [-.65, .65]) box(g, .08, .2, .32, mat('headlight2', 0xfff0c0, { emissive: 0xffe2a0, emissiveIntensity: .6 }), 2.72, 1.0, z);
  return g;
}

export function makeBus(color = 0x9b8f66) {
  const g = new THREE.Group();
  const body = mat('bus' + color, color, { roughness: .55, metalness: .2 });
  box(g, 8.0, 2.5, 2.4, body, 0, 1.55, 0);
  box(g, 7.4, .9, 2.42, MAT.glass(), 0, 2.1, 0);
  for (let i = 0; i < 5; i++) box(g, .12, 2.2, 2.44, body, -3.2 + i * 1.6, 1.6, 0);
  for (const x of [-2.8, 2.8]) for (const z of [-1.05, 1.05]) cyl(g, .48, .48, .32, MAT.dark(), x, .52, z, 10, 0, Math.PI / 2);
  box(g, 8.05, .18, 2.42, MAT.red(), 0, 1.2, 0);
  for (const z of [-.75, .75]) box(g, .08, .22, .36, mat('headlight3', 0xfff0c0, { emissive: 0xffe2a0, emissiveIntensity: .6 }), 4.02, .9, z);
  return g;
}

export function makeTrain(color = 0x3d5548) {
  const g = new THREE.Group();
  const body = mat('train' + color, color, { roughness: .55, metalness: .3 });
  // тепловоз
  box(g, 8.4, 2.5, 2.5, body, 0, 1.55, 0);
  box(g, 2.3, 1.9, 2.44, MAT.glass(), 2.1, 2.0, 0);
  box(g, 8.5, .28, 2.52, MAT.red(), 0, 1.05, 0);
  box(g, 8.45, .16, 2.54, MAT.metalDark(), 0, .55, 0);
  // кабина
  box(g, 2.2, .22, 2.5, MAT.metalDark(), 3.0, 2.95, 0);
  // вагон
  box(g, 10.2, 2.2, 2.4, mat('wagon', 0x66705f), 9.8, 1.5, 0);
  box(g, 10.0, .22, 2.42, MAT.roof(), 9.8, 2.65, 0);
  for (let i = 0; i < 5; i++) box(g, 1.3, .9, 2.44, MAT.glass(), 5.6 + i * 1.9, 1.75, 0);
  // тележки и колёса
  for (const x of [-2.7, 2.6, 7.0, 12.6]) {
    box(g, 2.7, .5, 2.1, MAT.dark(), x, .55, 0);
    for (const dx of [-.85, .85]) for (const z of [-1.12, 1.12]) cyl(g, .46, .46, .28, MAT.metalDark(), x + dx, .46, z, 10, 0, Math.PI / 2);
  }
  for (const z of [-.72, .72]) box(g, .08, .22, .36, mat('trainLight', 0xfff0c0, { emissive: 0xffe2a0, emissiveIntensity: .6 }), -4.22, 1.25, z);
  const flag = new THREE.Group(); flag.position.set(3.0, 3.1, 0); g.add(flag);
  box(flag, .9, .2, .03, mat('flagWhite', 0xf4f0e4), .48, .2, 0);
  box(flag, .9, .2, .03, mat('flagBlue', 0x2f5f92), .48, 0, 0);
  box(flag, .9, .2, .03, mat('flagRed', 0xb23a2b), .48, -.2, 0);
  return g;
}

export function makeShip(color = 0x7e3c2f) {
  const g = new THREE.Group();
  const hull = mat('shipHull' + color, color, { roughness: .55, metalness: .25 });
  // корпус
  box(g, 9.0, 1.4, 3.2, hull, 0, .8, 0);
  box(g, 7.0, .9, 2.6, hull, .2, 1.65, 0);
  // рубка
  box(g, 3.0, 2.1, 2.4, mat('shipCabin', 0xcfc6ad), -1.0, 2.7, 0);
  box(g, 3.1, .22, 2.5, MAT.metalDark(), -1.0, 3.85, 0);
  box(g, 1.8, .75, 2.42, MAT.glass(), -.8, 2.95, 0);
  // труба
  cyl(g, .32, .4, 2.0, MAT.metalDark(), 1.4, 4.6, 0, 8);
  cyl(g, .38, .38, .28, MAT.rust(), 1.4, 5.65, 0, 8);
  // мачта и флаг
  cyl(g, .05, .07, 4.0, MAT.metalDark(), -3.0, 4.4, 0, 6);
  const flag = new THREE.Group(); flag.position.set(-2.96, 5.7, 0); g.add(flag);
  box(flag, 1.25, .28, .04, mat('flagWhite', 0xf4f0e4), .65, .18, 0);
  box(flag, 1.25, .28, .04, mat('flagBlue', 0x2f5f92), .65, -.1, 0);
  box(flag, 1.25, .28, .04, mat('flagRed', 0xb23a2b), .65, -.38, 0);
  // ящики на палубе
  for (let i = 0; i < 3; i++) box(g, 1.1, .8, 1.0, MAT.wood(), 2.2 + i * 1.15, 2.45, .4);
  for (const x of [-3.2, 2.6]) cyl(g, .28, .28, .34, MAT.dark(), x, 1.25, 1.4, 8, 0, Math.PI / 2);
  return g;
}

export function makePerson(seed = 0) {
  const g = new THREE.Group();
  const coats = [0x4d5256, 0x5c4a3e, 0x3b4a54, 0x6b5a45, 0x444b3c, 0x54404a, 0x2f3d4a];
  const c = coats[seed % coats.length];
  const legs = new THREE.Group(); g.add(legs);
  box(legs, .34, .7, .3, mat('pants' + (seed % 3), [0x2c3135, 0x393b35, 0x3d332c][seed % 3], { roughness: .95 }), -.16, .35, 0);
  box(legs, .34, .7, .3, mat('pants' + (seed % 3), [0x2c3135, 0x393b35, 0x3d332c][seed % 3], { roughness: .95 }), .16, .35, 0);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.28, .34, .75, 6), mat('coat' + c, c, { roughness: .95 }));
  body.position.y = 1.05; body.castShadow = true; g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.19, 7, 6), mat('skin' + (seed % 3), [0xc9a58a, 0xbb9478, 0xd0ae94][seed % 3], { roughness: .9 }));
  head.position.y = 1.58; head.castShadow = true; g.add(head);
  if (seed % 4 === 0) {
    cyl(g, .22, .22, .12, MAT.dark(), 0, 1.72, 0, 8);
  }
  g.userData.legs = legs;
  return g;
}

// ---------- smoke ----------
export const smokeSystems = new Set();
function smokeStack(parent, x, y, z, scale = 1, color = 0x4d4d4d) {
  const count = Math.round(14 * scale);
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const seeds = [];
  for (let i = 0; i < count; i++) {
    seeds.push({ y: Math.random() * 8, a: Math.random() * Math.PI * 2, r: Math.random() * .5, sp: .6 + Math.random() * .7 });
    pos[i * 3] = 0; pos[i * 3 + 1] = Math.random() * 8; pos[i * 3 + 2] = 0;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const material = new THREE.PointsMaterial({
    map: smokeSprite(), color, size: 2.3 * scale, transparent: true, opacity: .3,
    depthWrite: false, sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, material);
  points.position.set(x, y, z);
  points.userData.smoke = { seeds, scale, color };
  parent.add(points);
  smokeSystems.add(points);
  return points;
}

// ---------- model assembly ----------
export function buildModel(type, opts = {}) {
  let g;
  switch (type) {
    case 'panel5': g = panelBuilding(5, { address: opts.address }); break;
    case 'panel9': g = panelBuilding(9, { address: opts.address }); break;
    case 'house': g = houseModel(); break;
    case 'dorm': g = dormModel(); break;
    case 'shop': g = shopModel(); break;
    case 'kiosk': g = kioskModel(); break;
    case 'school': g = schoolModel(); break;
    case 'clinic': g = clinicModel(); break;
    case 'park': g = parkModel(); break;
    case 'boiler': g = boilerModel(); break;
    case 'tpp': g = tppModel(); break;
    case 'water': g = waterTowerModel(); break;
    case 'mine': g = mineModel(); break;
    case 'factory': g = factoryModel(); break;
    case 'farm': g = farmModel(); break;
    case 'warehouse': g = warehouseModel(); break;
    case 'stroybase': g = stroybaseModel(); break;
    case 'avtopark': g = avtoparkModel(); break;
    case 'npp': g = nppModel(); break;
    case 'rail': g = railModel(); break;
    case 'port': g = portModel(); break;
    default: g = new THREE.Group();
  }
  g.userData.type = type;
  return g;
}

export function buildConstruction(type, rot = 0) {
  const b = BUILDINGS[type];
  if (!b) return new THREE.Group();
  const fp = footprint(type, rot);
  return constructionModel(type, fp.w, fp.h);
}

export function disposeGroup(group) {
  group.traverse(obj => {
    if (obj.userData?.smoke) smokeSystems.delete(obj);
    if (obj.geometry && !obj.geometry.userData?.shared) obj.geometry.dispose();
  });
}

export { MAT, TILE };
