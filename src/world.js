import * as THREE from 'three';
import { mergeNonIndexed, std } from './entities.js';

// shared basic materials for city dressing (cached so static batching can merge meshes)
const basicMatCache = new Map();
const basicMat = (color) => { if (!basicMatCache.has(color)) basicMatCache.set(color, new THREE.MeshBasicMaterial({ color })); return basicMatCache.get(color); };
const trunkMat = std(0x5a4030, 0.95, 0.02);
const leafMats = [0x3f6b3f, 0x4c7a45, 0x35603a].map(c => std(c, 0.9, 0.02));
const lampPoleMat = std(0x30393f, 0.55, 0.65);
const lampHeadMat = std(0x2e353a, 0.5, 0.2);
const lampGlowMat = basicMat(0xffedc2);
const craneMat = std(0xd28a2e, 0.6, 0.3);
const craneCabMat = std(0x3e4c55, 0.4, 0.4);

export const GROUND_Y = 1.08;
export const ROAD_XS = [-150, -90, -30, 30, 90, 150];
export const ROAD_ZS = [-180, -120, -60, 0, 60, 120, 180];
export const AIRPORT = { x1: 220, x2: 575, z1: 255, z2: 515, runwayZ: 410, runwayX1: 278, runwayX2: 602 };

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
let seed = 20261215;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

export const LAND = [
  { name: 'central', label: 'ALGONQUIN', x1: -195, x2: 195, z1: -215, z2: 215 },
  { name: 'bohan', label: 'BOHAN', x1: -95, x2: 95, z1: -420, z2: -285 },
  { name: 'east', label: 'BROKER · DUKES', x1: 250, x2: 510, z1: -175, z2: 115 },
  { name: 'west', label: 'ALDERNEY', x1: -505, x2: -250, z1: -135, z2: 195 },
  { name: 'airport', label: 'LIBERTY AIRPORT', x1: AIRPORT.x1, x2: AIRPORT.x2, z1: AIRPORT.z1, z2: AIRPORT.z2 },
  { name: 'port', label: 'CHARGE PORT', x1: -340, x2: -105, z1: 300, z2: 455 },
  { name: 'south', label: 'PALETO BAY', x1: -420, x2: -60, z1: 480, z2: 730 },
  { name: 'east2', label: 'SEASIDE', x1: 560, x2: 820, z1: -170, z2: 170 },
  { name: 'northwest', label: 'NORTHWOOD', x1: -780, x2: -535, z1: -170, z2: 170 }
];

export const BRIDGES = [
  { name: 'West Bridge', x1: -262, x2: -184, z1: 52, z2: 68, axis: 'x' },
  { name: 'East Bridge', x1: 184, x2: 262, z1: -68, z2: -52, axis: 'x' },
  { name: 'North Bridge', x1: 22, x2: 38, z1: -297, z2: -203, axis: 'z' },
  { name: 'Airport Bridge', x1: 372, x2: 388, z1: 103, z2: 267, axis: 'z' },
  { name: 'Port Bridge', x1: -328, x2: -312, z1: 183, z2: 312, axis: 'z' },
  { name: 'South Bridge', x1: -328, x2: -312, z1: 455, z2: 482, axis: 'z' },
  { name: 'Seaside Bridge', x1: 505, x2: 568, z1: -105, z2: -91, axis: 'x' },
  { name: 'Northwood Bridge', x1: -545, x2: -499, z1: 53, z2: 67, axis: 'x' }
];

const STYLES = [
  { wall: 0x6f7d88, glass: 0x284157, lit: '#ffd48a' },
  { wall: 0x8b796b, glass: 0x303f4b, lit: '#ffe2a2' },
  { wall: 0x4f5e6b, glass: 0x20384d, lit: '#d6edff' },
  { wall: 0x7c888a, glass: 0x254052, lit: '#ffd994' },
  { wall: 0x5d6a62, glass: 0x263e46, lit: '#e7f2ff' },
  { wall: 0x9c9283, glass: 0x2f4152, lit: '#ffe1a4' }
];

function canvasTexture(w, h, draw, repX = 1, repY = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repX, repY);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

function noiseTexture(hex, amount = 18, size = 128, repX = 2, repY = 2) {
  const col = new THREE.Color(hex); const r = col.r * 255, g = col.g * 255, b = col.b * 255;
  return canvasTexture(size, size, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      const n = (rnd() - 0.5) * 2 * amount;
      img.data[i * 4] = Math.max(0, Math.min(255, r + n));
      img.data[i * 4 + 1] = Math.max(0, Math.min(255, g + n));
      img.data[i * 4 + 2] = Math.max(0, Math.min(255, b + n));
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.06})`; ctx.fillRect(rnd() * w, rnd() * h, rnd() * 18 + 2, 1); }
  }, repX, repY);
}

function facadeTexture(style) {
  return canvasTexture(192, 320, (ctx, w, h) => {
    const base = new THREE.Color(style.wall);
    ctx.fillStyle = '#' + base.getHexString(); ctx.fillRect(0, 0, w, h);
    for (let f = 0; f < 10; f++) {
      const y = f * 32;
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, y + 27, w, 3);
      ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fillRect(0, y + 2, w, 2);
      for (let c = 0; c < 5; c++) {
        const x = 10 + c * 36;
        ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.fillRect(x - 2, y + 5, 30, 22);
        const lit = rnd() < 0.2;
        const g = new THREE.Color(style.glass).multiplyScalar(0.75 + rnd() * 0.5);
        ctx.fillStyle = lit ? style.lit : '#' + g.getHexString();
        ctx.fillRect(x, y + 7, 26, 17);
        ctx.fillStyle = 'rgba(255,255,255,.12)';
        ctx.beginPath(); ctx.moveTo(x + 2, y + 7); ctx.lineTo(x + 12, y + 7); ctx.lineTo(x + 4, y + 24); ctx.lineTo(x, y + 24); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(x + 12, y + 7, 1.5, 17);
      }
    }
  });
}

function roadTexture(horizontal) {
  const cw = horizontal ? 512 : 128, ch = horizontal ? 128 : 512;
  return canvasTexture(cw, ch, (ctx) => {
    ctx.fillStyle = '#2a2d31'; ctx.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 1500; i++) {
      const v = 30 + Math.floor(rnd() * 34);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},.35)`;
      ctx.fillRect(rnd() * cw, rnd() * ch, 2, 2);
    }
    ctx.save();
    if (horizontal) { ctx.translate(cw / 2, ch / 2); ctx.rotate(Math.PI / 2); ctx.translate(-64, -256); }
    // logical road strip: width 128, length 512
    ctx.fillStyle = 'rgba(240,239,225,.82)'; ctx.fillRect(6, 0, 3, 512); ctx.fillRect(119, 0, 3, 512);
    ctx.fillStyle = 'rgba(245,196,66,.92)'; ctx.fillRect(60, 0, 2.5, 512); ctx.fillRect(66, 0, 2.5, 512);
    ctx.fillStyle = 'rgba(235,238,238,.72)';
    for (let y = 0; y < 512; y += 128) { ctx.fillRect(37, y, 2.5, 62); ctx.fillRect(89, y, 2.5, 62); }
    ctx.restore();
  });
}

function cloudTexture() {
  return canvasTexture(256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      const x = 30 + rnd() * (w - 60), y = 45 + rnd() * 45, r = 18 + rnd() * 26;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,.45)'); g.addColorStop(.6, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  });
}

// Tileable equirectangular cloud density map (x wraps around the horizon, y = elevation 0..1).
// Sampled by the sky shader; generated once at startup.
function skyCloudTexture() {
  const W = 512, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H);
  const hash = (x, y, p) => {
    x = ((x % p) + p) % p; y = ((y % p) + p) % p;
    let n = (x * 374761393 + y * 668265263 + 1013904223) | 0;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  const vnoise = (u, v, per) => {
    const x = u * per, y = v * per;
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const sx = xf * xf * (3 - 2 * xf), sy = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi, per), b = hash(xi + 1, yi, per), cc = hash(xi, yi + 1, per), d = hash(xi + 1, yi + 1, per);
    return a + (b - a) * sx + (cc - a) * sy + (a - b - cc + d) * sx * sy;
  };
  const fbm = (u, v, basePer, oct) => {
    let f = 0, amp = 0.5, per = basePer, norm = 0;
    for (let o = 0; o < oct; o++) { f += vnoise(u, v, per) * amp; norm += amp; amp *= 0.52; per *= 2; }
    return f / norm;
  };
  const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let y = 0; y < H; y++) {
    const el = y / (H - 1); // row 0 = horizon, flipY=false
    // clouds live in the lower/middle sky, fade towards zenith
    const band = smooth(0.015, 0.11, el) * (1 - smooth(0.55, 0.98, el));
    for (let x = 0; x < W; x++) {
      const u = x / W;
      // domain warp for billowy shapes
      const wx = fbm(u, el * 1.6 + 0.37, 4, 3) - 0.5;
      const wy = fbm(u + 0.53, el * 1.6 + 0.11, 4, 3) - 0.5;
      const f = fbm(u + wx * 0.10, el * 2.3 + wy * 0.16, 5, 5);
      let dens = smooth(0.47, 0.73, f) * band;
      dens = Math.pow(dens, 1.08);
      const i = (y * W + x) * 4;
      img.data[i] = 255; img.data[i + 1] = 255; img.data[i + 2] = 255;
      img.data[i + 3] = Math.round(dens * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

export function createWorld(scene) {
  const roadTextures = { v: roadTexture(false), h: roadTexture(true) };
  const asphaltNoise = noiseTexture(0x2b2e32, 14, 128, 1, 1);
  const colliders = [];
  const roads = [];
  const clouds = [];

  // ---------------- rail curve (single line visiting every island, two dead ends) ----------------
  const railControl = [
    [-475, -100], [-430, -100], [-360, -100], [-300, -100], [-245, -100], [-196, -100], [-170, -100],
    [-170, -40], [-170, 30], [-170, 100], [-170, 160], [-170, 195],
    [-154, 224], [-125, 246], [-110, 292], [-112, 350], [-118, 372], [-140, 412], [-172, 438], [-198, 452],
    [-130, 468], [20, 456], [160, 472], [252, 480], [310, 480], [420, 486], [554, 486], [590, 470],
    [596, 420], [596, 300], [554, 262], [532, 220], [514, 168], [490, 110], [488, 95], [488, 20],
    [488, -60], [488, -135], [466, -168], [428, -200], [350, -230], [260, -262], [170, -286],
    [102, -300], [70, -332], [58, -382], [32, -404], [6, -400]
  ];
  const railCurve = new THREE.CatmullRomCurve3(railControl.map(([x, z]) => new THREE.Vector3(x, GROUND_Y, z)), false, 'catmullrom', 0.35);
  railCurve.arcLengthDivisions = 1600;
  const railLength = railCurve.getLength();
  const railSamples = railCurve.getSpacedPoints(1000);
  const railCoarse = railCurve.getSpacedPoints(360);

  function isLandRaw(x, z) { for (const l of LAND) if (x >= l.x1 && x <= l.x2 && z >= l.z1 && z <= l.z2) return true; return false; }
  function nearTrack(x, z, radius) {
    for (let i = 0; i < railCoarse.length; i++) {
      const dx = railCoarse[i].x - x, dz = railCoarse[i].z - z;
      if (dx * dx + dz * dz < radius * radius) return true;
    }
    return false;
  }

  // ---------------- sky & light ----------------
  const sunDir = new THREE.Vector3(-0.46, 0.80, -0.36).normalize();
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(0x2c6cb6) }, mid: { value: new THREE.Color(0x8cc1e7) },
      bottom: { value: new THREE.Color(0xe7eff4) }, sunColor: { value: new THREE.Color(0xfff0d2) },
      sunDir: { value: sunDir.clone() }, uTime: { value: 0 }, uClouds: { value: skyCloudTexture() }
    },
    vertexShader: `
      varying vec3 vDir;
      void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      varying vec3 vDir;
      uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor;
      uniform float uTime; uniform sampler2D uClouds;
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        // atmospheric gradient: warm haze on the horizon, deep blue overhead
        vec3 col = mix(bottom, mid, smoothstep(0.0, 0.22, h));
        col = mix(col, top, smoothstep(0.16, 0.88, h));
        float sd = max(dot(d, sunDir), 0.0);
        // sun disc, tight halo and broad warm scattering near the horizon
        vec3 glow = sunColor * (pow(sd, 1400.0) * 4.2 + pow(sd, 90.0) * 0.55 + pow(sd, 9.0) * 0.16);
        col += glow * (0.55 + 0.65 * (1.0 - smoothstep(0.0, 0.42, h)));
        col += vec3(0.98, 0.88, 0.76) * pow(1.0 - h, 9.0) * 0.20;
        // drifting cloud layers (two taps for depth)
        float el = clamp(asin(clamp(d.y, 0.0, 1.0)) / 1.5707963, 0.0, 1.0);
        float az = atan(d.x, d.z) / 6.2831853 + 0.5;
        float c1 = texture2D(uClouds, vec2(az * 2.0 + uTime * 0.0022, el)).a;
        float c2 = texture2D(uClouds, vec2(az * 3.0 - uTime * 0.0031 + 0.31, el * 1.55 + 0.06)).a * 0.55;
        float dens = clamp(c1 + c2 * (1.0 - c1), 0.0, 1.0);
        float sunSide = pow(max(dot(d, sunDir), 0.0), 2.2);
        vec3 cloudShade = vec3(0.70, 0.77, 0.86);
        vec3 cloudLit = vec3(1.0, 0.965, 0.92);
        vec3 cloudCol = mix(cloudShade, cloudLit, clamp(0.35 + sunSide * 0.55 + (1.0 - dens) * 0.28, 0.0, 1.0));
        cloudCol += sunColor * pow(sd, 10.0) * 0.35;
        dens *= smoothstep(0.015, 0.13, el) * (1.0 - 0.45 * smoothstep(0.78, 1.0, el));
        col = mix(col, cloudCol, dens * 0.80);
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2500, 32, 20), skyMat); sky.frustumCulled = false; scene.add(sky);

  const cloudTex = cloudTexture();
  for (let i = 0; i < 16; i++) {
    const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.24 + rnd() * 0.22, depthWrite: false, fog: false });
    const s = new THREE.Sprite(mat); const ang = rnd() * Math.PI * 2, rad = 620 + rnd() * 900;
    s.position.set(Math.cos(ang) * rad, 210 + rnd() * 170, Math.sin(ang) * rad);
    s.scale.set(230 + rnd() * 280, 82 + rnd() * 80, 1); scene.add(s); clouds.push(s);
  }

  scene.fog = new THREE.FogExp2(0xc2d8e4, 0.00054);
  const hemi = new THREE.HemisphereLight(0xd7ecff, 0x55614d, 1.35); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.9);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -125; sun.shadow.camera.right = 125; sun.shadow.camera.top = 125; sun.shadow.camera.bottom = -125;
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 460; sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.035;
  scene.add(sun); scene.add(sun.target);

  // ---------------- animated water ----------------
  const waterMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uSunDir: { value: sunDir.clone() } },
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorld; varying float vWave; varying vec3 vNormalW;
      void main(){
        vec3 p = position;
        float a = p.x * 0.022 + uTime * 0.75;
        float b = p.y * 0.037 - uTime * 0.55;
        float c = (p.x + p.y) * 0.011 + uTime * 0.32;
        float w = sin(a) * 0.34 + sin(b) * 0.22 + sin(c) * 0.16;
        // analytic slope of the swell for smooth vertex normals
        float dwdx = cos(a) * 0.022 * 0.34 + cos(c) * 0.011 * 0.16;
        float dwdy = cos(b) * 0.037 * 0.22 + cos(c) * 0.011 * 0.16;
        p.z += w; vWave = w;
        vec4 wp = modelMatrix * vec4(p, 1.0); vWorld = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * vec3(-dwdx, -dwdy, 1.0));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uSunDir;
      varying vec3 vWorld; varying float vWave; varying vec3 vNormalW;
      void main(){
        vec3 toCam = cameraPosition - vWorld;
        float dist = length(toCam);
        vec3 V = toCam / dist;
        vec2 p = vWorld.xz;
        float t = uTime;
        // layered directional ripples give a shifting normal without textures
        vec2 q = p * 0.115;
        vec2 g = vec2(0.0);
        g += vec2(0.70, 0.32) * cos(dot(q, vec2(0.70, 0.32)) + t * 1.35) * 0.085;
        g += vec2(-0.42, 0.90) * cos(dot(q, vec2(-0.42, 0.90)) - t * 1.05) * 0.068;
        float nearFade = 1.0 - smoothstep(60.0, 420.0, dist);
        g += vec2(0.88, -0.47) * cos(dot(q * 2.15, vec2(0.88, -0.47)) + t * 2.05) * 0.050 * nearFade;
        g += vec2(-0.25, 0.97) * cos(dot(q * 3.4, vec2(-0.25, 0.97)) - t * 2.8) * 0.036 * nearFade;
        vec3 N = normalize(vNormalW + vec3(g.x, 0.0, g.y));
        float ndv = max(dot(N, V), 0.0);
        float fres = pow(1.0 - ndv, 3.0);
        // reflected sky gradient along the reflected ray (richer blues than the hazy horizon)
        vec3 R = reflect(-V, N);
        float rh = clamp(R.y, 0.0, 1.0);
        vec3 skyRefl = mix(vec3(0.42, 0.68, 0.87), vec3(0.15, 0.42, 0.78), smoothstep(0.0, 0.62, rh));
        // sun reflection: sharp glint + soft sheen
        float rs = max(dot(R, uSunDir), 0.0);
        float spec = pow(rs, 180.0) * 2.3 + pow(rs, 22.0) * 0.22;
        // body colour: deep navy in troughs, turquoise on crests
        float swell = clamp(0.46 + vWave * 0.85 + 0.12 * sin(p.x * 0.034 + t * 0.42) * sin(p.y * 0.041 - t * 0.29), 0.0, 1.0);
        vec3 deep = vec3(0.010, 0.095, 0.195);
        vec3 shallow = vec3(0.040, 0.345, 0.455);
        vec3 col = mix(deep, shallow, swell * 0.85);
        // sun-facing wave faces brighten (cheap subsurface scatter)
        float facing = clamp(dot(N, normalize(uSunDir + V)) * 0.5 + 0.5, 0.0, 1.0);
        col *= 0.80 + facing * 0.38;
        col = mix(col, skyRefl, clamp(0.05 + fres * 0.64, 0.0, 1.0));
        // crest foam and tiny ripple highlights close to camera
        float crest = smoothstep(0.30, 0.72, vWave + 0.16) * nearFade;
        float fleck = pow(max(0.0, sin(p.x * 0.83 + t * 2.2) * sin(p.y * 0.71 - t * 1.8)), 5.0);
        col += vec3(0.86, 0.96, 1.0) * crest * (0.14 + fleck * 0.36);
        col += vec3(1.0, 0.94, 0.80) * spec * smoothstep(-0.05, 0.18, R.y);
        // haze into the horizon
        col = mix(col, vec3(0.74, 0.84, 0.90), clamp((dist - 160.0) / 1500.0, 0.0, 0.85));
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(4200, 4200, 112, 112), waterMat);
  water.rotation.x = -Math.PI / 2; water.position.y = 0; scene.add(water);
  const waveHeight = (x, z, t) => Math.sin(x * 0.022 + t * 0.75) * 0.34 + Math.sin(z * 0.037 - t * 0.55) * 0.22 + Math.sin((x + z) * 0.011 + t * 0.32) * 0.16;

  // ---------------- islands ----------------
  const concreteTex = noiseTexture(0xa4a6a1, 12, 128, 14, 14);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x58625c, roughness: 0.95 });
  const quayMat = new THREE.MeshStandardMaterial({ color: 0xb6b2a7, roughness: 0.9 });
  const landTopMatA = new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.93 });
  const landTopMatB = new THREE.MeshStandardMaterial({ map: concreteTex.clone(), roughness: 0.92, color: 0xdde0d8 });
  for (const land of LAND) {
    const w = land.x2 - land.x1, d = land.z2 - land.z1, cx = (land.x1 + land.x2) / 2, cz = (land.z1 + land.z2) / 2;
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 4.2, d), rockMat);
    base.position.set(cx, -1.15, cz); base.receiveShadow = true; scene.add(base);
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), land.name === 'central' ? landTopMatA : landTopMatB);
    top.position.set(cx, 0.97, cz); top.receiveShadow = true; scene.add(top);
    const qs = [[cx, 0.98, land.z1 + 0.25, w + 0.8, 0.5, 0.5], [cx, 0.98, land.z2 - 0.25, w + 0.8, 0.5, 0.5], [land.x1 + 0.25, 0.98, cz, 0.5, 0.5, d], [land.x2 - 0.25, 0.98, cz, 0.5, 0.5, d]];
    for (const q of qs) { const m = new THREE.Mesh(new THREE.BoxGeometry(q[3], q[4], q[5]), quayMat); m.position.set(q[0], q[1], q[2]); m.receiveShadow = true; scene.add(m); }
  }

  // ---------------- roads ----------------
  const stripY = 1.075;
  const roadMatH = new THREE.MeshStandardMaterial({ map: roadTextures.h, roughness: 0.86, metalness: 0.04 });
  const roadMatV = new THREE.MeshStandardMaterial({ map: roadTextures.v, roughness: 0.86, metalness: 0.04 });
  function addRoad(cx, cz, w, d) {
    const horizontal = w > d, len = Math.max(w, d);
    const geo = new THREE.PlaneGeometry(w, d);
    // bake texture tiling into UVs so every road shares one of two materials (enables batching)
    const uv = geo.attributes.uv, rep = len / 26;
    for (let i = 0; i < uv.count; i++) {
      if (horizontal) uv.setX(i, uv.getX(i) * rep); else uv.setY(i, uv.getY(i) * rep);
    }
    const mesh = new THREE.Mesh(geo, horizontal ? roadMatH : roadMatV);
    mesh.rotation.x = -Math.PI / 2; mesh.position.set(cx, stripY, cz); mesh.receiveShadow = true; scene.add(mesh);
    roads.push({ cx, cz, w, d });
  }
  for (const x of ROAD_XS) addRoad(x, 2, 14, 424);
  for (const z of ROAD_ZS) addRoad(0, z, 392, 14);
  addRoad(-375, 60, 252, 14); addRoad(-377, 122, 256, 14);
  addRoad(-320, 33, 14, 328); addRoad(-418, 33, 14, 332);
  addRoad(379, -60, 58, 14); addRoad(379, 55, 58, 14);
  addRoad(30, -352, 132, 14); addRoad(30, -355, 14, 148); addRoad(-48, -352, 14, 130);
  addRoad(380, -28, 14, 120); addRoad(300, -28, 14, 292);
  addRoad(380, -98, 266, 14); addRoad(380, 58, 266, 14); addRoad(455, -20, 14, 270);
  addRoad(380, 345, 14, 180); addRoad(380, 380, 250, 14);
  addRoad(-320, 334, 14, 240); addRoad(-320, 376, 240, 14);
  // Paleto Bay (southern residential island)
  addRoad(-320, 601, 14, 238);
  addRoad(-240, 520, 340, 12); addRoad(-240, 590, 340, 12); addRoad(-240, 660, 340, 12);
  addRoad(-360, 598, 12, 176); addRoad(-250, 598, 12, 176); addRoad(-140, 598, 12, 176);
  // Seaside (eastern coastal town)
  addRoad(684, -98, 232, 14);
  addRoad(684, 0, 250, 12); addRoad(684, 98, 250, 12);
  addRoad(610, 0, 12, 320); addRoad(690, 0, 12, 320); addRoad(770, 0, 12, 320);
  // Northwood (north-western suburb)
  addRoad(-657, 60, 225, 14);
  addRoad(-657, -60, 232, 12); addRoad(-657, 135, 232, 12);
  addRoad(-600, 0, 12, 320); addRoad(-680, 0, 12, 320); addRoad(-755, 0, 12, 320);

  // ---------------- bridges ----------------
  const deckMat = new THREE.MeshStandardMaterial({ map: asphaltNoise.clone(), roughness: 0.88, metalness: 0.08, color: 0xb4bdc1 });
  const railBridgeMat = new THREE.MeshStandardMaterial({ color: 0xc0cacf, roughness: 0.55, metalness: 0.45 });
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xa4a9a6, roughness: 0.9 });
  for (const b of BRIDGES) {
    const w = b.x2 - b.x1, d = b.z2 - b.z1, cx = (b.x1 + b.x2) / 2, cz = (b.z1 + b.z2) / 2;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(w, 0.55, d), deckMat); deck.position.set(cx, 0.78, cz); deck.receiveShadow = true; scene.add(deck);
    const alongX = b.axis === 'x';
    const sideGeo = alongX ? new THREE.BoxGeometry(w, 0.75, 0.35) : new THREE.BoxGeometry(0.35, 0.75, d);
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(sideGeo, railBridgeMat);
      m.position.set(cx + (alongX ? 0 : s * (w / 2 - 0.2)), 1.35, cz + (alongX ? s * (d / 2 - 0.2) : 0)); m.castShadow = true; scene.add(m);
    }
    const rt = (alongX ? roadTextures.h : roadTextures.v).clone(); rt.needsUpdate = true;
    rt.repeat.set(alongX ? Math.max(w, d) / 26 : 1, alongX ? 1 : Math.max(w, d) / 26);
    const rm = new THREE.Mesh(new THREE.PlaneGeometry(alongX ? w : 14, alongX ? 14 : d), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.86 }));
    rm.rotation.x = -Math.PI / 2; rm.position.set(cx, 1.064, cz); scene.add(rm);
    const n = Math.max(2, Math.round(Math.max(w, d) / 22));
    for (let i = 1; i < n; i++) {
      const t = i / n, px = alongX ? b.x1 + w * t : cx, pz = alongX ? cz : b.z1 + d * t;
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(alongX ? 1.4 : w * 0.7, 3.4, alongX ? d * 0.7 : 1.4), pillarMat);
        p.position.set(px + (alongX ? 0 : s * w * 0.28), -0.85, pz + (alongX ? s * d * 0.28 : 0)); scene.add(p);
      }
    }
  }

  // ---------------- railway visuals ----------------
  {
    const ribbon = new Float32Array(railSamples.length * 2 * 3); const idx = [];
    const leftPts = [], rightPts = [];
    for (let i = 0; i < railSamples.length; i++) {
      const p = railSamples[i], a = railSamples[Math.max(0, i - 1)], b = railSamples[Math.min(railSamples.length - 1, i + 1)];
      const tx = b.x - a.x, tz = b.z - a.z, tl = Math.hypot(tx, tz) || 1, nx = tz / tl, nz = -tx / tl, halfW = 2.15;
      ribbon.set([p.x - nx * halfW, p.y + 0.015, p.z - nz * halfW, p.x + nx * halfW, p.y + 0.015, p.z + nz * halfW], i * 6);
      leftPts.push(new THREE.Vector3(p.x - nx * 0.8, p.y + 0.2, p.z - nz * 0.8));
      rightPts.push(new THREE.Vector3(p.x + nx * 0.8, p.y + 0.2, p.z + nz * 0.8));
      if (i < railSamples.length - 1) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(ribbon, 3)); rg.setIndex(idx); rg.computeVertexNormals();
    const rm = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0x514c48, roughness: 0.97 })); rm.receiveShadow = true; scene.add(rm);
    const railMat = new THREE.MeshStandardMaterial({ color: 0xa9b2b8, roughness: 0.32, metalness: 0.8 });
    for (const pts of [leftPts, rightPts]) {
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.12);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 850, 0.075, 5, false), railMat); tube.castShadow = true; scene.add(tube);
    }
    const tieGeo = new THREE.BoxGeometry(2.9, 0.14, 0.32), tieMat = new THREE.MeshStandardMaterial({ color: 0x4d3627, roughness: 0.95 });
    const step = 5, count = Math.floor(railSamples.length / step);
    const ties = new THREE.InstancedMesh(tieGeo, tieMat, count), dummy = new THREE.Object3D();
    for (let n = 0; n < count; n++) {
      const i = n * step, p = railSamples[i], a = railSamples[Math.max(0, i - 1)], b = railSamples[Math.min(railSamples.length - 1, i + 1)];
      dummy.position.set(p.x, p.y + 0.11, p.z); dummy.rotation.set(0, Math.atan2(b.x - a.x, b.z - a.z), 0); dummy.updateMatrix(); ties.setMatrixAt(n, dummy.matrix);
    }
    ties.receiveShadow = true; ties.castShadow = true; scene.add(ties);
    const trestleMat = new THREE.MeshStandardMaterial({ color: 0x8f9698, roughness: 0.88 });
    for (let i = 24; i < railSamples.length - 24; i += 24) {
      const p = railSamples[i];
      if (!isLandRaw(p.x, p.z)) {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(3.4, 3.3, 1.2), trestleMat); pier.position.set(p.x, -0.55, p.z);
        const a = railSamples[i - 2], b = railSamples[i + 2]; pier.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); pier.castShadow = true; scene.add(pier);
      }
    }
  }

  // ---------------- buildings ----------------
  const facadeMaps = STYLES.map(s => facadeTexture(s));
  const facadeMats = STYLES.map((s, i) => new THREE.MeshStandardMaterial({ map: facadeMaps[i], roughness: 0.62, metalness: 0.18 }));
  const podiumMats = [
    new THREE.MeshStandardMaterial({ map: noiseTexture(0x3d4348, 10, 64, 2, 1), roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ map: noiseTexture(0x5f4c41, 12, 64, 2, 1), roughness: 0.86 }),
    new THREE.MeshStandardMaterial({ map: noiseTexture(0x7a746c, 10, 64, 2, 1), roughness: 0.86 })
  ];
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x4a5056, roughness: 0.92 });
  const roofDetailMat = new THREE.MeshStandardMaterial({ color: 0x798188, roughness: 0.8, metalness: 0.35 });
  const canopyMats = [0x1c6f8f, 0xa43b34, 0xba8b2f, 0x3b6b4c].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
  const roofDummy = new THREE.Object3D();

  function addBuilding(cx, cz, w, d, h, styleIdx, opts = {}) {
    const mat = facadeMats[styleIdx % facadeMats.length];
    const repX = Math.max(1, Math.round(w / 13)), repY = Math.max(1, Math.round(h / 24));
    const geo = new THREE.BoxGeometry(w, h, d);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * repX, uv.getY(i) * repY);
    const baseY = 1.04;
    const body = new THREE.Mesh(geo, mat);
    body.position.set(cx, baseY + h / 2, cz); body.castShadow = true; body.receiveShadow = true; scene.add(body);
    const ph = Math.min(5.2, h * 0.35);
    const podium = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, ph, d + 0.9), podiumMats[(styleIdx + (opts.podium || 0)) % 3]);
    podium.position.set(cx, baseY + ph / 2, cz); podium.castShadow = true; podium.receiveShadow = true; scene.add(podium);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w * 0.42, 10), 0.28, 2.3), canopyMats[styleIdx % canopyMats.length]);
    canopy.position.set(cx, baseY + ph - 0.7, cz + d / 2 + 1.2); canopy.castShadow = true; scene.add(canopy);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.55, d + 0.6), roofMat); slab.position.set(cx, baseY + h + 0.27, cz); slab.castShadow = true; slab.receiveShadow = true; scene.add(slab);
    const bits = opts.rooftop ?? 2;
    for (let i = 0; i < bits; i++) {
      const bw = 2.5 + rnd() * 3.5, bh = 1.2 + rnd() * 2.2, bd = 2.2 + rnd() * 3;
      const u = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), roofDetailMat);
      u.position.set(cx + (rnd() - 0.5) * Math.max(2, w - bw - 5), baseY + h + 0.55 + bh / 2, cz + (rnd() - 0.5) * Math.max(2, d - bd - 5)); u.castShadow = true; scene.add(u);
    }
    if (opts.antenna) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 12, 6), roofDetailMat); mast.position.set(cx, baseY + h + 6.6, cz); scene.add(mast);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff4040 })); tip.position.set(cx, baseY + h + 12.7, cz); scene.add(tip);
    }
    colliders.push({ x: cx, z: cz, minX: cx - w / 2 - 0.5, maxX: cx + w / 2 + 0.5, minZ: cz - d / 2 - 0.5, maxZ: cz + d / 2 + 0.5, w: w + 1, d: d + 1, h: h + 6 });
    return body;
  }

  // Central towers with a park, helipad and car lot cut out of the grid.
  const cityX = [-120, -60, 0, 60, 120], cityZ = [-150, -90, -30, 30, 90, 150];
  for (const x of cityX) for (const z of cityZ) {
    if ((x === 0 && z === 30) || (x === 120 && z === 150) || (x === 60 && z === -90)) continue;
    const w = 35 + Math.floor(rnd() * 5), d = 35 + Math.floor(rnd() * 5);
    const dist = Math.hypot(x, z + 20);
    let h = Math.round(48 + Math.max(0, 1 - dist / 210) * 105 + rnd() * 42);
    if (x === 0 && z === -30) h = 188;
    if (h > 138) h = 132 + Math.round(rnd() * 34);
    addBuilding(x, z, w, d, h, Math.floor(rnd() * 6), { antenna: h > 135 || (x === 0 && z === -30), rooftop: 2 + Math.floor(rnd() * 3), podium: (x / 10 + z) & 3 });
  }

  // spawn positions for street lamps and trees need function definitions; helpers are declared below (hoisted)
  // ---------------- park at cell (0, 30) ----------------
  {
    const parkMat = new THREE.MeshStandardMaterial({ map: noiseTexture(0x5f8052, 22, 128, 3, 3), roughness: 0.97 });
    const park = new THREE.Mesh(new THREE.BoxGeometry(44, 0.08, 44), parkMat); park.position.set(0, 1.055, 30); park.receiveShadow = true; scene.add(park);
    const pathMat = new THREE.MeshStandardMaterial({ map: noiseTexture(0xc9c0ac, 10, 64, 2, 2), roughness: 0.9 });
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(46, 0.09, 4.2), pathMat); p1.position.set(0, 1.07, 30); p1.receiveShadow = true; scene.add(p1);
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.09, 46), pathMat); p2.position.set(13, 1.07, 30); p2.receiveShadow = true; scene.add(p2);
    const stone = new THREE.MeshStandardMaterial({ color: 0xb7b1a3, roughness: 0.82 });
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.5, 0.75, 28), stone); basin.position.set(0, 1.42, 30); basin.castShadow = true; basin.receiveShadow = true; scene.add(basin);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(4.65, 4.65, 0.12, 28), new THREE.MeshStandardMaterial({ color: 0x3a9ec0, roughness: 0.12, metalness: 0.5 })); dish.position.set(0, 1.81, 30); scene.add(dish);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 3, 12), stone); ped.position.set(0, 3.0, 30); ped.castShadow = true; scene.add(ped);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 0.9, 0.6, 20), stone); bowl.position.set(0, 4.5, 30); bowl.castShadow = true; scene.add(bowl);
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0x8fdcf3, transparent: true, opacity: 0.72, roughness: 0.1 })); jet.position.set(0, 5.7, 30); scene.add(jet);
    addTree(0, 9, 1.3); addTree(-16, 16, 1.05); addTree(16, 44, 1.15); addTree(-15, 44, 1.2); addTree(17, 13, 0.95);
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x5a3e2b, roughness: 0.85 });
    for (const [bx, bz, ry] of [[-7, 35, 0], [8, 34, Math.PI], [-8, 25, 0], [9, 25, Math.PI]]) {
      const bench = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 0.8), benchMat); bench.position.set(bx, 1.58, bz); bench.rotation.y = ry; bench.castShadow = true; scene.add(bench);
      const back = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.14), benchMat); back.position.set(bx, 2.0, bz + Math.cos(ry) * 0.36); scene.add(back);
    }
    addLamp(-11, 20, 1); addLamp(15, 37, -1);
  }

  // ---------------- helipad at (120, 150) ----------------
  {
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(11, 11.3, 0.16, 40), new THREE.MeshStandardMaterial({ color: 0x5d6468, roughness: 0.8 })); pad.position.set(120, 1.07, 150); pad.receiveShadow = true; scene.add(pad);
    const ring = new THREE.Mesh(new THREE.RingGeometry(8.9, 9.6, 40), new THREE.MeshBasicMaterial({ color: 0xf0c341, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.set(120, 1.18, 150); scene.add(ring);
    const hm = new THREE.MeshStandardMaterial({ color: 0xf2f2ea, roughness: 0.8 });
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 7), hm); b1.position.set(117.7, 1.18, 150); scene.add(b1);
    const b2 = b1.clone(); b2.position.x = 122.3; scene.add(b2);
    const b3 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.05, 1.2), hm); b3.position.set(120, 1.18, 150); scene.add(b3);
  }

  // ---------------- car lot at (60, -90) ----------------
  {
    const lot = new THREE.Mesh(new THREE.BoxGeometry(42, 0.06, 42), new THREE.MeshStandardMaterial({ map: asphaltNoise.clone(), roughness: 0.92 })); lot.position.set(60, 1.06, -60 + -30); lot.receiveShadow = true; scene.add(lot);
    const lm = new THREE.MeshBasicMaterial({ color: 0xe8e6d8 });
    for (let i = -2; i <= 2; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 9), lm); l.rotation.x = -Math.PI / 2; l.position.set(60 + i * 7, 1.1, -78); scene.add(l); }
  }

  // ---------------- other districts ----------------
  function tryBuilding(cx, cz, w, d, h, style, opts) {
    const corners = [[cx - w / 2 - 2, cz - d / 2 - 2], [cx + w / 2 + 2, cz - d / 2 - 2], [cx - w / 2 - 2, cz + d / 2 + 2], [cx + w / 2 + 2, cz + d / 2 + 2]];
    for (const [x, z] of corners) if (!isLandRaw(x, z)) return false;
    if (nearTrack(cx, cz, Math.max(w, d) / 2 + 22)) return false;
    for (const r of roads) {
      if (cx + w / 2 + 8 > r.cx - r.w / 2 && cx - w / 2 - 8 < r.cx + r.w / 2 && cz + d / 2 + 8 > r.cz - r.d / 2 && cz - d / 2 - 8 < r.cz + r.d / 2) return false;
    }
    addBuilding(cx, cz, w, d, h, style, opts); return true;
  }
  // Alderney
  tryBuilding(-450, -5, 40, 38, 54, 0, { antenna: true }); tryBuilding(-360, -12, 40, 40, 82, 2, { antenna: true });
  tryBuilding(-452, 160, 42, 34, 28, 1); tryBuilding(-365, 163, 40, 30, 36, 4); tryBuilding(-452, 92, 36, 26, 24, 3); tryBuilding(-285, 10, 26, 34, 44, 5);
  // Bohan
  tryBuilding(-68, -362, 28, 28, 32, 1); tryBuilding(-68, -398, 26, 22, 24, 4); tryBuilding(0, -400, 24, 24, 28, 3);
  tryBuilding(68, -310, 22, 26, 26, 0); tryBuilding(-22, -306, 22, 22, 22, 5);
  // Broker / Dukes
  tryBuilding(335, -122, 28, 30, 42, 2); tryBuilding(432, -122, 28, 30, 56, 0, { antenna: true });
  tryBuilding(335, -2, 28, 32, 38, 3); tryBuilding(432, 0, 28, 32, 64, 5, { antenna: true });
  tryBuilding(270, -5, 22, 28, 30, 1); tryBuilding(462, -125, 20, 26, 30, 4);
  // Charge Port
  tryBuilding(-262, 418, 42, 24, 16, 1, { rooftop: 1, podium: 0 }); tryBuilding(-162, 342, 34, 22, 14, 4, { rooftop: 1 });
  addCrane(-326, 438); addCrane(-150, 438);
  // Airport terminal / hangar / tower
  tryBuilding(292, 305, 56, 30, 18, 3, { rooftop: 2, podium: 1 }); tryBuilding(474, 316, 78, 26, 17, 0, { rooftop: 2 });
  {
    const towerMat = new THREE.MeshStandardMaterial({ color: 0xcfd5d6, roughness: 0.6 });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(7, 37, 7), towerMat); shaft.position.set(530, 19.5, 336); shaft.castShadow = true; scene.add(shaft);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 6.2, 5.2, 8), new THREE.MeshStandardMaterial({ color: 0x244f64, roughness: 0.16, metalness: 0.7, transparent: true, opacity: 0.92 })); cab.position.set(530, 40.5, 336); cab.castShadow = true; scene.add(cab);
    const cabRoof = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, 0.8, 8), towerMat); cabRoof.position.set(530, 43.5, 336); scene.add(cabRoof);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 9, 6), towerMat); mast.position.set(530, 48.2, 336); scene.add(mast);
    colliders.push({ x: 530, z: 336, minX: 525, maxX: 535, minZ: 331, maxZ: 341, w: 10, d: 10, h: 45 });
  }

  // ---------------- runway & apron ----------------
  {
    const rwMat = new THREE.MeshStandardMaterial({ map: noiseTexture(0x33373a, 10, 128, 1, 1), roughness: 0.9 });
    const rw = new THREE.Mesh(new THREE.BoxGeometry(AIRPORT.runwayX2 - AIRPORT.runwayX1, 0.08, 30), rwMat);
    rw.position.set((AIRPORT.runwayX1 + AIRPORT.runwayX2) / 2, 1.085, AIRPORT.runwayZ); rw.receiveShadow = true; scene.add(rw);
    const markMat = new THREE.MeshBasicMaterial({ color: 0xf2f2e8 });
    for (let x = AIRPORT.runwayX1 + 20; x < AIRPORT.runwayX2 - 20; x += 26) { const m = new THREE.Mesh(new THREE.PlaneGeometry(12, 0.85), markMat); m.rotation.x = -Math.PI / 2; m.position.set(x, 1.133, AIRPORT.runwayZ); scene.add(m); }
    for (const zoff of [-11.5, 11.5]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(AIRPORT.runwayX2 - AIRPORT.runwayX1 - 16, 0.55), markMat); m.rotation.x = -Math.PI / 2; m.position.set((AIRPORT.runwayX1 + AIRPORT.runwayX2) / 2, 1.133, AIRPORT.runwayZ + zoff); scene.add(m); }
    for (let i = 0; i < 8; i++) for (const side of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 8), markMat); m.rotation.x = -Math.PI / 2; m.position.set(AIRPORT.runwayX1 + 20 + i * 2.8, 1.134, AIRPORT.runwayZ + side * 6.5); scene.add(m); }
    const apron = new THREE.Mesh(new THREE.BoxGeometry(120, 0.07, 50), new THREE.MeshStandardMaterial({ map: noiseTexture(0x656a6e, 10, 128, 8, 4), roughness: 0.93 })); apron.position.set(330, 1.07, 352); apron.receiveShadow = true; scene.add(apron);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd0d4d5 })); pole.position.set(600, 5.1, 393); scene.add(pole);
    const sock = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3.2, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0xff6a2a, side: THREE.DoubleSide })); sock.rotation.z = Math.PI / 2; sock.position.set(602, 8.6, 393); scene.add(sock);
  }

  // ---------------- residential houses ----------------
  // Shared material palettes keep the hundreds of houses batchable while giving
  // every street a varied look: plaster, brick, timber, siding, tiled or flat roofs.
  const houseWallMats = [
    [0xd8cbb4, 0.9, 0.02], [0xc9a98a, 0.92, 0.02], [0xb7c4c6, 0.88, 0.04], [0xd9b39a, 0.9, 0.02],
    [0xe3dccb, 0.88, 0.03], [0x94a58f, 0.92, 0.02], [0xc4b6a2, 0.9, 0.02], [0xa7b1bc, 0.86, 0.05],
    [0xd6c6a2, 0.9, 0.02], [0xb98f74, 0.92, 0.03], [0xa6b8bf, 0.86, 0.06], [0xc7b9a8, 0.92, 0.02]
  ].map(([c, rough, metal]) => new THREE.MeshStandardMaterial({ map: noiseTexture(c, 9, 64, 1, 1), roughness: rough, metalness: metal }));
  const houseRoofMats = [0x5a3c34, 0x3f4b55, 0x6b3d38, 0x4a4f45, 0x7d5a45, 0x39434b, 0x6a4a3c, 0x4f5b52].map(c => std(c, 0.86, 0.04));
  const houseDoorMats = [0x5a3b28, 0x2f4a5e, 0x6b2d2d, 0x3e5a3e, 0x30343a, 0x8a6a3a].map(c => std(c, 0.68, 0.1));
  const houseTrimMat = std(0xe7e1d6, 0.72, 0.04);
  const houseFoundationMat = new THREE.MeshStandardMaterial({ map: noiseTexture(0x858681, 10, 64, 1, 1), roughness: 0.94 });
  const houseWindowMat = new THREE.MeshStandardMaterial({ color: 0x203a4a, roughness: 0.12, metalness: 0.72 });
  const houseWindowLitMat = new THREE.MeshBasicMaterial({ color: 0xffdd96 });
  const houseChimneyMat = new THREE.MeshStandardMaterial({ map: noiseTexture(0x7c4d3d, 9, 64, 1, 1), roughness: 0.92 });
  const houseGarageMat = std(0x9da3a3, 0.55, 0.35);
  const houseACMat = std(0x8a9398, 0.6, 0.3);

  function addGableRoof(cx, cz, span, len, baseY, rise, ridgeAlongX, mat) {
    const shape = new THREE.Shape();
    shape.moveTo(-span / 2, 0); shape.lineTo(span / 2, 0); shape.lineTo(0, rise); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false, steps: 1, curveSegments: 1 });
    geo.translate(0, 0, -len / 2);
    if (ridgeAlongX) geo.rotateY(Math.PI / 2);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.position.set(cx, baseY, cz); m.castShadow = true; m.receiveShadow = true; scene.add(m);
  }

  function addHipRoof(cx, cz, w, d, baseY, rise, mat) {
    const geo = new THREE.ConeGeometry(1, 1, 4, 1);
    geo.rotateY(Math.PI / 4);
    geo.scale((w + 0.95) / 1.4142, rise, (d + 0.95) / 1.4142);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.position.set(cx, baseY + rise / 2, cz); m.castShadow = true; m.receiveShadow = true; scene.add(m);
  }

  // face: 0 = +Z, 1 = +X, 2 = -Z, 3 = -X
  function faceIsX(face) { return face === 1 || face === 3; }

  function addHouse(cx, cz, w, d, floors, face = 0) {
    const baseY = 1.04;
    const floorH = 2.68 + rnd() * 0.42;
    const bodyH = floors * floorH;
    const wallMat = houseWallMats[Math.floor(rnd() * houseWallMats.length)];
    const roofMat = houseRoofMats[Math.floor(rnd() * houseRoofMats.length)];
    const doorMat = houseDoorMats[Math.floor(rnd() * houseDoorMats.length)];
    const bottomY = baseY + 0.28;
    const topY = bottomY + bodyH;
    const box = (bw, bh, bd, mat, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
      m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m;
    };
    // foundation and main walls
    box(w + 0.26, 0.3, d + 0.26, houseFoundationMat, cx, baseY + 0.15, cz);
    box(w, bodyH, d, wallMat, cx, bottomY + bodyH / 2, cz);
    for (let f = 1; f < floors; f++) box(w + 0.08, 0.16, d + 0.08, houseTrimMat, cx, bottomY + f * floorH, cz);
    // corner quoins / downpipes add a little depth
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.16, bodyH, 0.16, houseTrimMat, cx + sx * (w / 2 - 0.06), bottomY + bodyH / 2, cz + sz * (d / 2 - 0.06));

    // roof ----------------------------------------------------------------
    let roofRise = 0;
    const roofKindRoll = rnd();
    const roofKind = roofKindRoll < 0.14 ? 'flat' : roofKindRoll < 0.56 ? 'hip' : 'gable';
    if (roofKind === 'flat') {
      box(w + 0.56, 0.3, d + 0.56, roofMat, cx, topY + 0.15, cz);
      // parapet + rooftop AC unit
      box(w + 0.66, 0.34, 0.2, roofMat, cx, topY + 0.42, cz + d / 2 + 0.22);
      box(w + 0.66, 0.34, 0.2, roofMat, cx, topY + 0.42, cz - d / 2 - 0.22);
      box(0.2, 0.34, d + 0.66, roofMat, cx + w / 2 + 0.22, topY + 0.42, cz);
      box(0.2, 0.34, d + 0.66, roofMat, cx - w / 2 - 0.22, topY + 0.42, cz);
      box(1.5 + rnd() * 0.7, 0.55, 1.1 + rnd() * 0.5, houseACMat, cx + (rnd() - 0.5) * w * 0.4, topY + 0.58, cz + (rnd() - 0.5) * d * 0.3);
      roofRise = 0.8;
    } else if (roofKind === 'hip') {
      const span = Math.min(w, d) * 0.34;
      roofRise = clamp(span, 1.15, 2.5);
      addHipRoof(cx, cz, w, d, topY - 0.05, roofRise, roofMat);
    } else {
      const ridgeAlongX = w > d;
      const across = ridgeAlongX ? d : w;
      const along = ridgeAlongX ? w : d;
      roofRise = clamp(across * 0.34, 1.15, 2.75);
      addGableRoof(cx, cz, across + 0.85, along + 0.85, topY - 0.05, roofRise, ridgeAlongX, roofMat);
      // fascia board at the eaves
      if (ridgeAlongX) {
        for (const sz of [-1, 1]) box(w + 0.95, 0.14, 0.16, houseTrimMat, cx, topY - 0.06, cz + sz * (d / 2 + 0.44));
      } else {
        for (const sx of [-1, 1]) box(0.16, 0.14, d + 0.95, houseTrimMat, cx + sx * (w / 2 + 0.44), topY - 0.06, cz);
      }
      // brick chimney
      if (rnd() < 0.62) {
        const off = (rnd() < 0.5 ? -1 : 1) * across * 0.22;
        const chH = roofRise * 0.8 + 1.15;
        const chX = ridgeAlongX ? cx + (rnd() - 0.5) * w * 0.5 : cx + off;
        const chZ = ridgeAlongX ? cz + off : cz + (rnd() - 0.5) * d * 0.5;
        box(0.62, chH, 0.62, houseChimneyMat, chX, topY + chH / 2 - 0.1, chZ);
        box(0.76, 0.14, 0.76, houseChimneyMat, chX, topY + chH - 0.02, chZ);
      }
    }
    colliders.push({
      x: cx, z: cz, minX: cx - w / 2 - 0.32, maxX: cx + w / 2 + 0.32,
      minZ: cz - d / 2 - 0.32, maxZ: cz + d / 2 + 0.32,
      w: w + 0.64, d: d + 0.64, h: bodyH + roofRise + 2.4
    });

    // face helpers --------------------------------------------------------
    const faces = [
      { id: 0, alongX: true, nx: 0, nz: 1, span: w, ox: cx, oz: cz + d / 2 },
      { id: 1, alongX: false, nx: 1, nz: 0, span: d, ox: cx + w / 2, oz: cz },
      { id: 2, alongX: true, nx: 0, nz: -1, span: w, ox: cx, oz: cz - d / 2 },
      { id: 3, alongX: false, nx: -1, nz: 0, span: d, ox: cx - w / 2, oz: cz }
    ];
    const appendage = (fc, along, y, alongSize, height, depth, mat, out = 0.05) => {
      if (fc.alongX) return box(alongSize, height, depth, mat, fc.ox + along, y, fc.oz + fc.nz * (out + depth / 2));
      return box(depth, height, alongSize, mat, fc.ox + fc.nx * (out + depth / 2), y, fc.oz + along);
    };
    const windowAt = (fc, along, y, ww, wh) => {
      const mat = rnd() < 0.16 ? houseWindowLitMat : houseWindowMat;
      appendage(fc, along, y, ww, wh, 0.09, mat, 0.01);
      appendage(fc, along, y - wh / 2 - 0.07, ww + 0.24, 0.09, 0.13, houseTrimMat, 0.01);
    };

    // door on the road-facing side
    const doorFace = faces[((face % 4) + 4) % 4];
    const doorAlong = doorFace.span > 10 ? -doorFace.span * 0.2 : (doorFace.span > 8 ? -doorFace.span * 0.16 : 0);
    appendage(doorFace, doorAlong, bottomY + 1.08, 1.28, 2.24, 0.1, houseTrimMat, 0.01);
    appendage(doorFace, doorAlong, bottomY + 1.04, 0.96, 2.08, 0.14, doorMat, 0.01);
    appendage(doorFace, doorAlong + 0.28, bottomY + 1.0, 0.07, 0.07, 0.05, std(0xd9b84a, 0.4, 0.7), 0.16);
    // doorstep
    appendage(doorFace, doorAlong, baseY + 0.12, 1.8, 0.16, 0.85, houseFoundationMat, 0.0);
    // small porch canopy and posts on most houses
    if (rnd() < 0.62) {
      const pW = Math.min(3.0, doorFace.span * 0.45);
      appendage(doorFace, doorAlong, bottomY + 2.32, pW, 0.14, 1.35, roofMat, 0.0);
      const side = pW / 2 - 0.16;
      if (doorFace.alongX) {
        for (const s of [-1, 1]) box(0.13, 2.24, 0.13, houseTrimMat, doorFace.ox + doorAlong + s * side, baseY + 0.28 + 1.12, doorFace.oz + doorFace.nz * 1.28);
      } else {
        for (const s of [-1, 1]) box(0.13, 2.24, 0.13, houseTrimMat, doorFace.ox + doorFace.nx * 1.28, baseY + 0.28 + 1.12, doorFace.oz + doorAlong + s * side);
      }
    }
    // garage door on the road-facing side of wider houses
    if (w >= 11.6 && doorFace.span >= 10.5 && rnd() < 0.7) {
      const gAlong = doorFace.span * 0.25;
      appendage(doorFace, gAlong, bottomY + 1.05, 2.55, 2.1, 0.12, houseGarageMat, 0.01);
      for (let i = 0; i < 4; i++) appendage(doorFace, gAlong, bottomY + 0.45 + i * 0.42, 2.3, 0.04, 0.06, houseTrimMat, 0.11);
    }

    // windows on all four sides
    for (const fc of faces) {
      const usable = fc.span - 2.2;
      if (usable < 1.4) continue;
      const count = Math.max(1, Math.floor(fc.span / 3.1));
      for (let f = 0; f < floors; f++) {
        const yWin = bottomY + f * floorH + floorH * 0.56;
        for (let i = 0; i < count; i++) {
          const along = -usable / 2 + (i + 0.5) * usable / count;
          if (f === 0 && fc.id === doorFace.id && Math.abs(along - doorAlong) < 1.65) continue;
          if (f === 0 && fc.id === doorFace.id && w >= 11.6 && doorFace.span >= 10.5 && Math.abs(along - doorFace.span * 0.25) < 1.7) continue;
          windowAt(fc, along, yWin, 1.0 + rnd() * 0.22, 1.22 + rnd() * 0.16);
        }
      }
    }
    // upper-floor balcony over the entrance on some two-storey homes
    if (floors >= 2 && rnd() < 0.4) {
      const bAlong = doorFace.span > 10 ? 0 : 0;
      const bw = Math.min(3.6, doorFace.span * 0.55);
      const by = bottomY + floorH + 0.08;
      appendage(doorFace, bAlong, by, bw, 0.14, 1.25, houseTrimMat, 0.0);
      appendage(doorFace, bAlong, by + 0.55, bw, 0.08, 0.08, houseTrimMat, 1.17);
      if (doorFace.alongX) {
        for (const s of [-1, 1]) box(0.07, 0.72, 0.07, houseTrimMat, doorFace.ox + bAlong + s * (bw / 2 - 0.05), by + 0.42, doorFace.oz + doorFace.nz * 1.18);
        for (let i = -2; i <= 2; i++) box(0.05, 0.52, 0.05, houseTrimMat, doorFace.ox + bAlong + i * bw * 0.17, by + 0.38, doorFace.oz + doorFace.nz * 1.18);
      } else {
        for (const s of [-1, 1]) box(0.07, 0.72, 0.07, houseTrimMat, doorFace.ox + doorFace.nx * 1.18, by + 0.42, doorFace.oz + bAlong + s * (bw / 2 - 0.05));
        for (let i = -2; i <= 2; i++) box(0.05, 0.52, 0.05, houseTrimMat, doorFace.ox + doorFace.nx * 1.18, by + 0.38, doorFace.oz + bAlong + i * bw * 0.17);
      }
    }
  }

  function nearestFaceDir(cx, cz) {
    let best = null, bestD = Infinity;
    for (const r of roads) {
      const qx = Math.max(Math.abs(cx - r.cx) - r.w / 2, 0);
      const qz = Math.max(Math.abs(cz - r.cz) - r.d / 2, 0);
      const dd = Math.hypot(qx, qz);
      if (dd < bestD) { bestD = dd; best = r; }
    }
    if (!best) return 0;
    if (best.w >= best.d) return cz > best.cz ? 2 : 0;
    return cx > best.cx ? 3 : 1;
  }

  function houseCollides(x, z, w, d, pad = 1.2) {
    for (const c of colliders) {
      if (x + w / 2 + pad > c.minX && x - w / 2 - pad < c.maxX && z + d / 2 + pad > c.minZ && z - d / 2 - pad < c.maxZ) return true;
    }
    return false;
  }

  function tryHouse(cx, cz, w, d, floors, opts = {}) {
    const pad = 2.1;
    const corners = [
      [cx - w / 2 - pad, cz - d / 2 - pad], [cx + w / 2 + pad, cz - d / 2 - pad],
      [cx - w / 2 - pad, cz + d / 2 + pad], [cx + w / 2 + pad, cz + d / 2 + pad]
    ];
    for (const [x, z] of corners) if (!isLandRaw(x, z)) return false;
    if (nearTrack(cx, cz, Math.max(w, d) / 2 + 7.5)) return false;
    for (const r of roads) {
      const gap = 2.0;
      if (cx + w / 2 + gap > r.cx - r.w / 2 && cx - w / 2 - gap < r.cx + r.w / 2 &&
          cz + d / 2 + gap > r.cz - r.d / 2 && cz - d / 2 - gap < r.cz + r.d / 2) return false;
    }
    if (houseCollides(cx, cz, w, d, 1.4)) return false;
    const face = nearestFaceDir(cx, cz);
    addHouse(cx, cz, w, d, floors, face);
    return true;
  }

  function scatterHouses(x1, x2, z1, z2, step, chance = 0.88) {
    for (let z = z1 + 8; z <= z2 - 6; z += step) {
      for (let x = x1 + 8; x <= x2 - 6; x += step) {
        if (rnd() > chance) continue;
        const roll = rnd();
        let w, d, floors;
        if (roll < 0.34) {
          // narrow townhouse
          w = 7.6 + rnd() * 1.8; d = 10.4 + rnd() * 3.2; floors = 2 + (rnd() < 0.32 ? 1 : 0);
        } else if (roll < 0.74) {
          // family house
          w = 10.0 + rnd() * 2.7; d = 9.0 + rnd() * 2.6; floors = rnd() < 0.55 ? 1 : 2;
        } else {
          // larger villa / small apartment
          w = 12.4 + rnd() * 3.0; d = 10.0 + rnd() * 2.4; floors = rnd() < 0.3 ? 3 : (rnd() < 0.75 ? 2 : 1);
        }
        const jx = x + (rnd() - 0.5) * 5.0, jz = z + (rnd() - 0.5) * 4.2;
        tryHouse(jx, jz, w, d, floors);
      }
    }
  }

  // dense residential towns on the three new islands
  scatterHouses(-420, -60, 480, 730, 15, 0.92);   // Paleto Bay
  scatterHouses(560, 820, -170, 170, 15, 0.92);   // Seaside
  scatterHouses(-780, -535, -170, 170, 15, 0.92); // Northwood
  // fill remaining residential pockets on the original islands
  scatterHouses(-505, -250, -135, 195, 18, 0.8);  // Alderney
  scatterHouses(250, 510, -175, 115, 18, 0.8);    // Broker / Dukes
  scatterHouses(-95, 95, -420, -285, 16, 0.78);   // Bohan
  scatterHouses(-340, -105, 300, 455, 18, 0.7);   // Charge Port

  // ---------------- traffic signals ----------------
  const signalMats = {
    x: { red: new THREE.MeshBasicMaterial({ color: 0xff2b2b }), yellow: new THREE.MeshBasicMaterial({ color: 0x3a2e12 }), green: new THREE.MeshBasicMaterial({ color: 0x123a1e }) },
    z: { red: new THREE.MeshBasicMaterial({ color: 0xff2b2b }), yellow: new THREE.MeshBasicMaterial({ color: 0x3a2e12 }), green: new THREE.MeshBasicMaterial({ color: 0x123a1e }) }
  };
  {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x3c4348, roughness: 0.6, metalness: 0.55 });
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x181c1f, roughness: 0.55 });
    const sigXs = [-90, -30, 30, 90], sigZs = [-120, -60, 0, 60, 120];
    for (const x of sigXs) for (const z of sigZs) {
      for (const axis of ['x', 'z']) {
        const sx = x + (axis === 'x' ? 8.7 : -8.7), sz = z + (axis === 'x' ? -8.7 : 8.7);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 5.6, 6), poleMat); pole.position.set(sx, 1.04 + 2.8, sz); pole.castShadow = true; scene.add(pole);
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.55, 0.5), boxMat); housing.position.set(sx, 6.2, sz); scene.add(housing);
        ['red', 'yellow', 'green'].forEach((c, i) => {
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), signalMats[axis][c]); b.position.set(sx, 6.7 - i * 0.5, sz + 0.28); scene.add(b);
        });
      }
    }
  }
  let lastPhaseKey = '';
  function trafficState(t) {
    const c = ((t % 24) + 24) % 24;
    if (c < 10) return { x: 'green', z: 'red' };
    if (c < 12) return { x: 'yellow', z: 'red' };
    if (c < 22) return { x: 'red', z: 'green' };
    return { x: 'red', z: 'yellow' };
  }
  function updateSignals(t) {
    const st = trafficState(t), key = st.x + st.z; if (key === lastPhaseKey) return; lastPhaseKey = key;
    const ON = { green: 0x2dff6e, yellow: 0xffc52d, red: 0xff302f }, OFF = { green: 0x113a20, yellow: 0x30270f, red: 0x3a1215 };
    for (const axis of ['x', 'z']) for (const c of ['red', 'yellow', 'green']) signalMats[axis][c].color.setHex(st[axis] === c ? ON[c] : OFF[c]);
  }
  updateSignals(0);

  // ---------------- decorative city dressing ----------------
  function addTree(x, z, s = 1) {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * s, 0.42 * s, 3.6 * s, 7), trunkMat);
    trunk.position.y = 1.8 * s; trunk.castShadow = true; g.add(trunk);
    const leafMat = leafMats[Math.floor(rnd() * 3)];
    for (let i = 0; i < 3; i++) { const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry((2.2 - i * 0.35) * s, 1), leafMat); leaf.position.set((rnd() - 0.5) * 1.4 * s, 4 + i * 1.5 * s, (rnd() - 0.5) * 1.2 * s); leaf.castShadow = true; g.add(leaf); }
    g.position.set(x, 1.04, z); scene.add(g); return g;
  }
  function addLamp(x, z, side = 1) {
    const g = new THREE.Group();
    const pm = lampPoleMat;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 6.6, 7), pm); pole.position.y = 3.3; pole.castShadow = true; g.add(pole);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 2.6), pm); arm.position.set(0, 6.55, side * 1.15); g.add(arm);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.2, 0.95), lampHeadMat); head.position.set(0, 6.42, side * 2.35); g.add(head);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.7), lampGlowMat); glow.position.set(0, 6.31, side * 2.35); g.add(glow);
    g.position.set(x, 1.04, z); scene.add(g); return g;
  }
  function addCrane(x, z) {
    const cMat = craneMat;
    const g = new THREE.Group();
    for (const sx of [-2.8, 2.8]) for (const sz of [-2.2, 2.2]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 22, 0.45), cMat); leg.position.set(sx, 11, sz); leg.castShadow = true; g.add(leg); }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.7, 0.6), cMat); beam.position.set(0, 22, 0); g.add(beam);
    const boom = new THREE.Mesh(new THREE.BoxGeometry(34, 0.8, 0.8), cMat); boom.position.set(9, 24, 2); boom.rotation.y = 0.35; g.add(boom);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.6, 3), craneCabMat); cab.position.set(0, 19, 1); g.add(cab);
    g.position.set(x, 1.04, z); scene.add(g); return g;
  }

  const treePositions = [[-120, -96], [-120, 60], [-60, -126], [0, 72], [60, 66], [120, 66], [132, -150], [-84, 30], [82, 30], [96, 128], [140, -84], [-144, 132], [-24, -120], [48, 96], [-70, 182]];
  for (const [x, z] of treePositions) addTree(x, z, 0.85 + rnd() * 0.35);
  // street lamps on central avenues
  for (const x of [-150, -60, 60, 150]) for (const z of [-150, -30, 90, 150]) addLamp(x + 9.6, z, 1);
  for (const z of [-120, 0, 120]) for (const x of [-120, 0, 120]) addLamp(x, z - 9.6, 1);

  // ---------------- helpers & API ----------------
  const isBridgeRaw = (x, z) => BRIDGES.some(b => x >= b.x1 && x <= b.x2 && z >= b.z1 && z <= b.z2);
  const isLand = (x, z) => isLandRaw(x, z) || isBridgeRaw(x, z);
  const getTrafficState = trafficState;
  function getDistrict(x, z) {
    for (const l of LAND) {
      if (x >= l.x1 - 14 && x <= l.x2 + 14 && z >= l.z1 - 14 && z <= l.z2 + 14) {
        if (l.name === 'central') return Math.abs(x) < 30 && z > 0 && z < 60 ? 'Алгонкин · Центральный парк' : 'Алгонкин · Даунтаун';
        if (l.name === 'east') return 'Брокер · Дюкс';
        if (l.name === 'west') return 'Олдерни';
        if (l.name === 'bohan') return 'Бохан';
        if (l.name === 'airport') return 'Аэропорт Либерти';
        if (l.name === 'south') return 'Палето-Бей · Прибрежные кварталы';
        if (l.name === 'east2') return 'Сисайд · Курортный город';
        if (l.name === 'northwest') return 'Нортвуд · Пригород';
        return 'Порт Чардж';
      }
    }
    return 'Залив Либерти';
  }
  function getDistrictLabel(x, z) {
    for (const l of LAND) if (x >= l.x1 - 36 && x <= l.x2 + 36 && z >= l.z1 - 36 && z <= l.z2 + 36) return l.label;
    return 'LIBERTY BAY';
  }

  const track = {
    curve: railCurve, samples: railSamples, length: railLength,
    pointAt(u) { return railCurve.getPointAt(Math.max(0, Math.min(1, u))); },
    tangentAt(u) { return railCurve.getTangentAt(Math.max(0, Math.min(1, u))).normalize(); },
    nearestU(x, z) {
      let best = 0, bd = Infinity;
      for (let i = 0; i < railSamples.length; i += 2) { const dx = railSamples[i].x - x, dz = railSamples[i].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i / (railSamples.length - 1); } }
      return best;
    }
  };

  // ---------------- static geometry batching ----------------
  // Collapse the hundreds of static city meshes into a handful of per-material,
  // spatially-tiled meshes. Chunking keeps frustum culling effective and the
  // visuals are pixel-identical (transforms are baked into the vertices).
  (function batchStaticWorld() {
    scene.updateMatrixWorld(true);
    const buckets = new Map();
    scene.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh) return;
      const mat = o.material;
      if (!mat || Array.isArray(mat) || mat.isShaderMaterial) return;
      o.geometry.computeBoundingBox();
      const c = o.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(o.matrixWorld);
      const key = mat.uuid + '|' + (o.castShadow ? 1 : 0) + '|' + (o.receiveShadow ? 1 : 0) + '|' + Math.floor(c.x / 140) + '|' + Math.floor(c.z / 140);
      let b = buckets.get(key);
      if (!b) { b = { mat, castShadow: o.castShadow, receiveShadow: o.receiveShadow, meshes: [] }; buckets.set(key, b); }
      b.meshes.push(o);
    });
    for (const b of buckets.values()) {
      if (b.meshes.length < 2) continue;
      const geos = [];
      for (const m of b.meshes) {
        let g = m.geometry.clone();
        g.applyMatrix4(m.matrixWorld);
        for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
        if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
        if (!g.attributes.normal) g.computeVertexNormals();
        if (g.index) { const ni = g.toNonIndexed(); g.dispose(); g = ni; }
        geos.push(g);
        m.parent.remove(m);
      }
      const merged = mergeNonIndexed(geos);
      for (const g of geos) g.dispose();
      const mesh = new THREE.Mesh(merged, b.mat);
      mesh.castShadow = b.castShadow; mesh.receiveShadow = b.receiveShadow;
      mesh.matrixAutoUpdate = false;
      scene.add(mesh);
    }
  })();

  function update(dt, t) {
    waterMat.uniforms.uTime.value = t;
    skyMat.uniforms.uTime.value = t;
    updateSignals(t);
    for (const c of clouds) { c.position.x += dt * 1.1; if (c.position.x > 1500) c.position.x = -1500; }
    if (sun.userData.focus) { const f = sun.userData.focus; sun.position.set(f.x - 110, 190, f.z - 85); sun.target.position.set(f.x, 0, f.z); }
  }

  return {
    sky, sun, water, land: LAND, bridges: BRIDGES, colliders, roads, track, clouds,
    park: { x: 0, z: 30 }, helipad: { x: 120, z: 150 }, airport: AIRPORT,
    isLand, isLandRaw, nearTrack, waveHeight, getTrafficState, getDistrict, getDistrictLabel, update
  };
}
