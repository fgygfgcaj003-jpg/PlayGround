import * as THREE from 'three';
import {
  WORLD, CAPTURE_POINTS, terrainHeight, terrainNormal, landColor, clamp, lerp,
  smoothstep, fbm2, makeCanvasTexture, PartBuilder, vertexMat, taperBox
} from './util.js';
import { buildPalmGeometry, buildRockGeometry } from './models.js';
import { buildAllBases } from './bases.js';

const HALF = WORLD / 2;
// Maximum step a unit can climb onto a surface.  Stairs use smaller steps.
const SURFACE_STEP = 1.7;

function makeDepthMap(size = 512) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size); const d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const wx = (x / size) * WORLD - HALF, wz = (y / size) * WORLD - HALF;
    const v = clamp((terrainHeight(wx, wz) + 24) / 64, 0, 1) * 255;
    const i = (y * size + x) * 4; d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
  return { texture: t, canvas: c };
}

function makeMapCanvas(size, roads) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size); const d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const wx = (x / size) * WORLD - HALF, wz = (y / size) * WORLD - HALF;
    const h = terrainHeight(wx, wz);
    let r, g, b;
    if (h < -0.8) {
      const dep = clamp(-h / 24, 0, 1);
      r = lerp(48, 8, dep); g = lerp(136, 36, dep); b = lerp(142, 55, dep);
      const sh = 1 - smoothstep(.3, 5, -h);
      r = lerp(r, 86, sh * .22); g = lerp(g, 196, sh * .3); b = lerp(b, 194, sh * .3);
    } else {
      const n = fbm2(wx * .012, wz * .012, 2, 9);
      const shade = 1 - clamp((terrainHeight(wx + 5, wz + 5) - h) * .028, -.18, .18);
      if (h < 2.4) { r = 208; g = 192; b = 148; }
      else if (h < 40) { r = lerp(76, 62, n); g = lerp(104, 86, n); b = lerp(58, 49, n); }
      else if (h < 62) { r = 91; g = 93; b = 70; }
      else { r = 112; g = 107; b = 90; }
      r *= shade; g *= shade; b *= shade;
      if (h > 3 && h < 9) { r = lerp(r, 190, .25); g = lerp(g, 178, .25); b = lerp(b, 140, .25); }
      // Elevation contours make the tactical map readable at a glance.
      const step = WORLD / size;
      const hl = terrainHeight(wx - step, wz), hu = terrainHeight(wx, wz - step);
      for (let band = 10; band < 70; band += 10) {
        if ((h >= band && (hl < band || hu < band)) || (h < band && (hl >= band || hu >= band))) {
          const k = .2;
          r = lerp(r, 228, k); g = lerp(g, 220, k); b = lerp(b, 188, k);
          break;
        }
      }
      // Reef / sandbar speckle around the southern atoll.
      if (h > 2.4 && h < 7) {
        const reef = fbm2(wx * .03 + 11, wz * .03 - 7, 2, 5);
        if (reef > .58) { r = lerp(r, 116, .35); g = lerp(g, 150, .35); b = lerp(b, 112, .35); }
      }
    }
    const i = (y * size + x) * 4; d[i] = r; d[i + 1] = g; d[i + 2] = b; d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // roads
  const P = (wx, wz) => [((wx + HALF) / WORLD) * size, ((wz + HALF) / WORLD) * size];
  for (const road of roads) {
    ctx.beginPath();
    road.points.forEach((p, i) => { const q = P(p.x, p.z); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
    ctx.strokeStyle = road.bridge ? 'rgba(200,190,160,.6)' : 'rgba(206,196,160,.5)';
    ctx.lineWidth = road.bridge ? 2 : 1.4; ctx.stroke();
  }
  // coast highlight
  try {
    const src = ctx.getImageData(0, 0, size, size); const sd = src.data;
    const out = ctx.createImageData(size, size); const od = out.data;
    for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
      const i = (y * size + x) * 4;
      const rr = sd[i] + sd[i + 1] + sd[i + 2];
      if (rr < 250) {
        const right = sd[i + 4] + sd[i + 5] + sd[i + 6], dn = sd[i + size * 4] + sd[i + size * 4 + 1] + sd[i + size * 4 + 2];
        if (right > 300 || dn > 300) { od[i] = 150; od[i + 1] = 210; od[i + 2] = 205; od[i + 3] = 255; }
        else { od[i] = 30; od[i + 1] = 70; od[i + 2] = 80; od[i + 3] = 255; }
      } else { od[i] = sd[i]; od[i + 1] = sd[i + 1]; od[i + 2] = sd[i + 2]; od[i + 3] = 255; }
    }
    ctx.putImageData(out, 0, 0);
  } catch (e) { }
  return c;
}

const OCEAN_VERT = `
uniform float uTime;
varying vec3 vWorld;
varying float vWave;
void main(){
  vec3 p = position;
  vec4 wp = modelMatrix * vec4(p,1.0);
  float w1 = sin(wp.x*0.031 + uTime*0.9)*0.30;
  float w2 = sin(wp.z*0.043 - uTime*1.15)*0.24;
  float w3 = sin((wp.x+wp.z)*0.018 + uTime*0.65)*0.42;
  float w4 = sin((wp.x*0.7-wp.z)*0.095 + uTime*1.8)*0.08;
  wp.y += w1+w2+w3+w4;
  vWorld = wp.xyz;
  vWave = w1+w2+w3;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const OCEAN_FRAG = `
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uFogColor;
uniform sampler2D uDepth;
uniform float uNight;
uniform float uStorm;
varying vec3 vWorld;
varying float vWave;

float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }

void main(){
  vec2 uv = (vec2(vWorld.x, vWorld.z) + ${HALF.toFixed(1)}) / ${WORLD.toFixed(1)};
  float h = texture2D(uDepth, uv).r * 64.0 - 24.0;
  vec3 view = normalize(cameraPosition - vWorld);
  float t = uTime;
  float dx = cos(vWorld.x*0.031+t*0.9)*0.031*0.30 + cos((vWorld.x+vWorld.z)*0.018+t*0.65)*0.018*0.42;
  float dz = cos(vWorld.z*0.043-t*1.15)*0.043*0.24 + cos((vWorld.x+vWorld.z)*0.018+t*0.65)*0.018*0.42;
  float n1 = noise(vec2(vWorld.x, vWorld.z)*0.22 + vec2(t*0.12, -t*0.09));
  float n2 = noise(vec2(vWorld.x, vWorld.z)*0.7 - vec2(t*0.25, t*0.18));
  float n3 = noise(vec2(vWorld.x, vWorld.z)*1.65 + vec2(-t*0.42, t*0.33));
  float dist = length(cameraPosition - vWorld);
  // Damp the micro-wavelets with distance so the open sea reads as a soft,
  // rolling swell instead of a field of aliased dark speckles.
  float detail = 1.0 - smoothstep(40.0, 900.0, dist) * .95;
  dx += ((n1-0.5)*0.15 + (n2-0.5)*0.07)*detail;
  dz += ((n2-0.5)*0.15 + (n1-0.5)*0.07)*detail;
  vec3 N = normalize(vec3(-dx, 1.0, -dz));
  float shallow = smoothstep(-9.0, -0.5, h);
  vec3 base = mix(uDeep, uShallow, shallow*0.9);
  base = mix(base, vec3(0.28,0.66,0.62), smoothstep(-2.5,-0.1,h)*0.55);
  // Caustic bands over the reef shelf.
  float reef = smoothstep(-0.4, -2.2, h) * smoothstep(-14.0, -4.0, h);
  base += vec3(0.05, 0.11, 0.09) * reef * (0.55 + 0.45*sin((vWorld.x+vWorld.z)*0.11 + t*0.8));
  float fres = pow(1.0 - max(dot(view,N),0.0), 3.0);
  vec3 col = mix(base, uSky, fres*0.58);
  vec3 H = normalize(uSunDir + view);
  float spec = pow(max(dot(N,H),0.0), 180.0) * .9;
  col += uSunColor * spec;
  float band = smoothstep(1.8, -0.2, h) * smoothstep(-3.8, -0.3, h);
  float foam = band * (0.35 + 0.65*smoothstep(0.40,0.72, noise(vec2(vWorld.x, vWorld.z)*0.32 + vec2(t*0.35, t*0.22))) + 0.28*smoothstep(0.48,0.82,n2));
  // Patchy surf instead of height-banded rings.
  foam += smoothstep(1.4,-0.4,h) * 0.24 * smoothstep(0.52,0.92, n2);
  // Sparse whitecaps driven by the high-frequency octave (reusing n3 avoids a
  // second expensive noise sample per pixel on the open ocean).
  foam += smoothstep(0.80, 1.14, n3*0.9) * 0.07 * detail;
  col = mix(col, vec3(0.87,0.94,0.93), clamp(foam,0.0,1.0)*0.86);
  col *= (1.0 - uNight*0.62);
  // Blend to the atmospheric horizon with distance; the old 1400 m falloff
  // left the outer ocean almost black once the map was enlarged.
  vec3 haze = mix(uSky, uFogColor, .45);
  col = mix(col, haze, smoothstep(650.0, 5200.0, dist)*0.92);
  gl_FragColor = vec4(col, 1.0);
}`;

const SKY_VERT = `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const SKY_FRAG = `
uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uSunColor; uniform float uNight; uniform float uStorm;
varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  float h = clamp(vDir.y*1.1+0.06, 0.0, 1.0);
  vec3 col = mix(uHorizon, uTop, pow(h,0.72));
  float sd = max(dot(normalize(vDir), normalize(uSun)), 0.0);
  col += uSunColor * pow(sd, 380.0) * 2.2;
  col += uSunColor * pow(sd, 12.0) * 0.10;
  vec2 sp = vDir.xz/(abs(vDir.y)+0.25);
  float stars = step(0.9965, hash(floor(sp*280.0))) * smoothstep(0.02,0.25,vDir.y);
  col += vec3(0.7,0.8,1.0) * stars * uNight * 0.9;
  col = mix(col, vec3(0.25,0.27,0.29), uStorm*0.55*smoothstep(0.0,0.5,h));
  gl_FragColor = vec4(col,1.0);
}`;

export class World {
  constructor(scene, renderer, quality = 'high', onProgress = () => { }) {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = quality;
    this.colliders = [];
    this.surfaces = [];
    this.buildings = [];
    this.capturePoints = CAPTURE_POINTS.map(c => ({ ...c, owner: c.start, progress: c.start === 'neutral' ? 0 : 100, contested: false }));
    this.spawns = {};
    this.roadPaths = [];
    this.timeOfDay = 8.2;
    this.weather = 'clear';
    this.rain = null;
    this.waterUniforms = null;
    this.sunDir = new THREE.Vector3(.5, .7, .3).normalize();
    this.tmp = new THREE.Vector3();
    this.extraLights = [];
    this.onProgress = onProgress;
    this.flakCooldown = 0;
    this.ready = this.build(scene);
  }

  async build(scene) {
    const P = this.onProgress;
    P(.08, 'SHAPING TERRAIN');
    this.buildSky();
    await tick();
    P(.16, 'FLOODING OCEAN');
    this.buildTerrain();
    this.buildWater();
    await tick();
    P(.3, 'CONNECTING ROADS');
    this.buildRoads();
    await tick();
    P(.36, 'BORING TUNNELS');
    this.buildTunnels();
    await tick();
    P(.42, 'PLANTING VEGETATION');
    this.buildVegetation();
    await tick();
    P(.52, 'CONSTRUCTING BASES');
    buildAllBases(this);
    await tick();
    P(.72, 'PREPARING TACTICAL MAP');
    this.buildMap();
    await tick();
    P(.86, 'CALIBRATING WEATHER');
    this.buildWeather();
    this.setTime(8.2);
    this.setWeather('clear');
    P(.95, 'SYSTEMS READY');
  }

  // ------------------------------------------------------------ SKY & LIGHT
  buildSky() {
    const s = this.scene;
    this.skyUniforms = {
      uTop: { value: new THREE.Color(0x1b4d73) }, uHorizon: { value: new THREE.Color(0xb9cdd2) },
      uSun: { value: new THREE.Vector3(.5, .6, .3) }, uSunColor: { value: new THREE.Color(0xfff0cf) },
      uNight: { value: 0 }, uStorm: { value: 0 }
    };
    const skyMat = new THREE.ShaderMaterial({ uniforms: this.skyUniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 32, 16), skyMat);
    this.sky.renderOrder = -10; s.add(this.sky);

    const cloudTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        const x = Math.random() * w, y = Math.random() * h;
        const r = 10 + Math.random() * 34;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(255,255,255,0.16)');
        g.addColorStop(.6, 'rgba(255,255,255,0.06)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      }
    });
    cloudTex.wrapS = cloudTex.wrapT = THREE.RepeatWrapping;
    this.cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: .85, side: THREE.DoubleSide, color: 0xffffff });
    const cloudGeo = new THREE.PlaneGeometry(5600, 5600);
    this.clouds = new THREE.Mesh(cloudGeo, this.cloudMat);
    this.clouds.rotation.x = -Math.PI / 2; this.clouds.position.y = 520; this.clouds.renderOrder = -8;
    this.cloudTex = cloudTex; s.add(this.clouds);

    this.hemi = new THREE.HemisphereLight(0xbcd6e6, 0x6a6045, .85); s.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffe6bf, 2.3);
    this.sun.castShadow = true;
    const q = this.quality;
    const shadowSize = q === 'low' ? 512 : q === 'ultra' ? 2048 : 1024;
    this.sun.shadow.mapSize.set(shadowSize, shadowSize);
    this.sun.shadow.camera.left = -95; this.sun.shadow.camera.right = 95;
    this.sun.shadow.camera.top = 95; this.sun.shadow.camera.bottom = -95;
    this.sun.shadow.camera.near = 1; this.sun.shadow.camera.far = q === 'ultra' ? 420 : 300;
    this.sun.shadow.bias = -0.00045; this.sun.shadow.normalBias = .05;
    s.add(this.sun); s.add(this.sun.target);
    this.ambient = new THREE.AmbientLight(0x5c7386, .3); s.add(this.ambient);
    s.fog = new THREE.FogExp2(0xa8c0c8, .00036);
    this.fogColor = new THREE.Color(0xa8c0c8);
  }

  setTime(hours) {
    this.timeOfDay = ((hours % 24) + 24) % 24;
    const a = (this.timeOfDay - 6) / 12 * Math.PI;
    const elev = Math.sin(a) * 1.05;
    const dir = new THREE.Vector3(Math.cos(a) * .92, Math.max(elev, -.15), .32 + Math.sin(a) * .15).normalize();
    this.sunDir.copy(dir);
    this.sun.position.copy(dir).multiplyScalar(260);
    this.sun.target.position.set(0, 0, 0);
    const day = smoothstep(-.12, .18, dir.y);
    const night = 1 - day;
    const dawn = smoothstep(.0, .45, 1 - Math.abs(dir.y - .1) * 4);
    const sunCol = new THREE.Color().setHSL(lerp(.09, .13, smoothstep(.05, .5, dir.y)), lerp(.75, .42, day), lerp(.58, .92, day));
    this.sun.color.copy(sunCol);
    this.sun.intensity = 2.5 * day + .05;
    this.hemi.intensity = .85 * day + .12;
    // Remember the time-of-day baseline so weather can scale it without
    // compounding every time the weather is changed mid-match.
    this.baseSun = this.sun.intensity;
    this.baseHemi = this.hemi.intensity;
    this.hemi.color.setHSL(.57, .25, lerp(.18, .72, day));
    this.ambient.intensity = .1 + .16 * day;
    const top = new THREE.Color().setHSL(.58, .48, lerp(.03, .3, day));
    const hor = new THREE.Color().setHSL(lerp(.08, .52, day), lerp(.55, .22, day), lerp(.11, .73, day));
    this.skyUniforms.uTop.value.copy(top);
    this.skyUniforms.uHorizon.value.copy(hor);
    this.skyUniforms.uSun.value.copy(dir);
    this.skyUniforms.uSunColor.value.copy(sunCol);
    this.skyUniforms.uNight.value = night;
    this.fogColor.copy(hor).lerp(new THREE.Color(0x9fb8c2), .5);
    this.scene.fog.color.copy(this.fogColor);
    if (this.cloudMat) { this.cloudMat.color.copy(new THREE.Color(0xffffff)).multiplyScalar(.3 + .7 * day); this.cloudMat.opacity = .2 + .6 * day; this.baseCloudOpacity = this.cloudMat.opacity; }
    if (this.waterUniforms) {
      this.waterUniforms.uSunDir.value.copy(dir);
      this.waterUniforms.uSunColor.value.copy(sunCol);
      this.waterUniforms.uNight.value = night;
      this.waterUniforms.uSky.value.copy(hor).lerp(top, .5);
      this.waterUniforms.uFogColor.value.copy(this.fogColor);
    }
    if (this.hemi) this.scene.background = null;
    this.night = night;
    if (this.runwayLights) this.runwayLights.visible = night > .25;
    if (this.carrierLights) this.carrierLights.visible = night > .2;
    this.applyWeatherLight();
  }

  buildTerrain() {
    const q = this.quality;
    // Keep the terrain silhouette smooth even on the low preset; the terrain
    // is a single draw call, so extra vertices are much cheaper than the
    // blocky, "pixelated" hills a 180-segment mesh produced at range.
    const seg = q === 'low' ? 260 : q === 'medium' ? 320 : q === 'ultra' ? 460 : 380;
    const geo = new THREE.PlaneGeometry(WORLD, WORLD, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const e = 3;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);
      const hl = terrainHeight(x - e, z), hr = terrainHeight(x + e, z), hd = terrainHeight(x, z - e), hu = terrainHeight(x, z + e);
      const slope = Math.min(1, Math.hypot(hr - hl, hu - hd) / (2 * e) * 1.2);
      c.copy(landColor(h, slope, x, z));
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const noiseTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const v = 200 + Math.random() * 55;
        ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(x, y, 1, 1);
      }
    }, 150);
    noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping;
    noiseTex.repeat.set(WORLD / 16, WORLD / 16);
    noiseTex.anisotropy = Math.min(8, this.renderer?.capabilities?.getMaxAnisotropy?.() || 4);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: noiseTex, roughness: .95, metalness: .02 });
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.receiveShadow = true; this.terrain.name = 'terrain';
    this.scene.add(this.terrain);
    // underwater haze plane? ocean handles
  }

  buildWater() {
    const dm = makeDepthMap(512);
    this.depthMap = dm;
    const geo = new THREE.PlaneGeometry(WORLD * 1.5, WORLD * 1.5, this.quality === 'low' ? 120 : 240, this.quality === 'low' ? 120 : 240);
    geo.rotateX(-Math.PI / 2);
    const uniforms = {
      uTime: { value: 0 }, uSunDir: { value: this.sunDir.clone() }, uSunColor: { value: new THREE.Color(0xffe6bf) },
      uDeep: { value: new THREE.Color(0x0b3445) }, uShallow: { value: new THREE.Color(0x268f8c) },
      uSky: { value: new THREE.Color(0xb9cdd2) }, uFogColor: { value: this.fogColor.clone() },
      uDepth: { value: dm.texture }, uNight: { value: 0 }, uStorm: { value: 0 }
    };
    this.waterUniforms = uniforms;
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: OCEAN_VERT, fragmentShader: OCEAN_FRAG });
    this.water = new THREE.Mesh(geo, mat);
    this.water.position.y = .15; this.water.renderOrder = 1;
    this.scene.add(this.water);
  }

  buildRoads() {
    const pt = Object.fromEntries(CAPTURE_POINTS.map(p => [p.id, p]));
    const links = [
      // central island
      ['G', 'A'], ['G', 'I'], ['A', 'I'],
      // north-west island
      ['H', 'L'], ['L', 'B'], ['B', 'H'],
      // north-east island
      ['D', 'J'], ['J', 'E'], ['E', 'D'],
      // southern island
      ['C', 'M'], ['M', 'K'], ['K', 'C'],
    ];
    const paths = [];
    for (const [a, b] of links) {
      const p1 = pt[a], p2 = pt[b];
      if (!p1 || !p2) continue;
      const dx = p2.x - p1.x, dz = p2.z - p1.z, len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len, nz = dx / len;
      // gentle bow so long links read as country roads instead of rulers
      const bow = Math.sin((a.charCodeAt(0) + b.charCodeAt(0)) * 1.7) * Math.min(110, len * .12);
      const m1 = { x: p1.x + dx * .33 + nx * bow, z: p1.z + dz * .33 + nz * bow };
      const m2 = { x: p1.x + dx * .66 + nx * bow * .7, z: p1.z + dz * .66 + nz * bow * .7 };
      paths.push({ name: `${a}-${b}`, pts: [[p1.x, p1.z], [m1.x, m1.z], [m2.x, m2.z], [p2.x, p2.z]] });
    }
    // ring roads around the city and the larger settlements keep streets alive
    const rings = [['city-ring', 'G', 118], ['resort-ring', 'K', 84], ['station-ring', 'M', 84], ['industry-ring', 'H', 78], ['quarry-ring', 'L', 78]];
    for (const [name, id, r] of rings) {
      const p = pt[id];
      if (!p) continue;
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const a = i / 10 * Math.PI * 2;
        pts.push([p.x + Math.cos(a) * r, p.z + Math.sin(a) * r]);
      }
      paths.push({ name, pts });
    }
    this.roadPaths = [];
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x3f4038, roughness: .94, metalness: .02, polygonOffset: true, polygonOffsetFactor: -2 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xa8a48a, transparent: true, opacity: .55 });
    for (const path of paths) {
      const curve = new THREE.CatmullRomCurve3(path.pts.map(p => new THREE.Vector3(p[0], 0, p[1])));
      const N = 100, W = 3.8;
      const verts = [], uvs = [], idx = [];
      const centerLine = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const p = curve.getPoint(t);
        const tan = curve.getTangent(t);
        const nx = -tan.z, nz = tan.x;
        const y1 = terrainHeight(p.x + nx * W, p.z + nz * W) + .16;
        const y2 = terrainHeight(p.x - nx * W, p.z - nz * W) + .16;
        const yc = (y1 + y2) / 2;
        verts.push(p.x + nx * W, y1, p.z + nz * W, p.x - nx * W, y2, p.z - nz * W);
        uvs.push(0, t * 24, 1, t * 24);
        centerLine.push({ x: p.x, z: p.z, y: yc });
        if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx); g.computeVertexNormals();
      const m = new THREE.Mesh(g, roadMat); m.receiveShadow = true; this.scene.add(m);
      // center dashes
      const dg = [];
      for (let i = 0; i < centerLine.length - 2; i += 3) {
        const a = centerLine[i], b = centerLine[i + 1];
        const dx = b.x - a.x, dz = b.z - a.z; const l = Math.hypot(dx, dz) || 1;
        if (l < .5) continue;
        const px = -dz / l * .12, pz = dx / l * .12;
        dg.push(a.x - px, a.y + .04, a.z - pz, a.x + px, a.y + .04, a.z + pz,
          b.x + px, b.y + .04, b.z + pz, b.x - px, b.y + .04, b.z - pz);
      }
      if (dg.length) {
        const lg = new THREE.BufferGeometry();
        lg.setAttribute('position', new THREE.Float32BufferAttribute(dg, 3));
        lg.setIndex(dg.length / 3 > 65535 ? [] : Array.from({ length: dg.length / 12 }, (_, i) => [i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3]).flat());
        lg.computeVertexNormals();
        this.scene.add(new THREE.Mesh(lg, lineMat));
      }
      this.roadPaths.push({ name: path.name, points: curve.getPoints(150).map(p => ({ x: p.x, z: p.z })) });
    }
  }

  // Cut-and-cover road tunnels. These are built as a rock shell over a
  // low-variance road segment, so the road visibly disappears into the
  // hillside and re-emerges on the far side without needing to rewrite the
  // heightfield. Both portals are open and drivable.
  buildTunnels() {
    const specs = [
      { road: 'A-I', w: 12, h: 9, half: 10 },
      { road: 'H-L', w: 11, h: 8, half: 9 },
      { road: 'G-I', w: 10, h: 8, half: 8 },
    ];
    const stone = 0x6b675a, stone2 = 0x59564b, dark = 0x1d1b17;
    const walls = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .98, metalness: .01 });
    const lining = new THREE.MeshStandardMaterial({ color: dark, roughness: 1, metalness: 0 });
    const lamp = new THREE.MeshBasicMaterial({ color: 0xffd27a });
    for (const spec of specs) {
      const road = this.roadPaths.find(r => r.name === spec.road);
      if (!road || road.points.length < 28) continue;
      const pts = road.points;
      // Pick the flattest road segment of the requested span so the tunnel
      // floor is roughly level and does not clip through a hill.
      let best = null;
      for (let i = spec.half + 4; i < pts.length - spec.half - 4; i += 3) {
        const a = pts[i - spec.half], b = pts[i + spec.half], c = pts[i];
        let lo = Infinity, hi = -Infinity;
        for (let k = -spec.half; k <= spec.half; k += 2) {
          const h = terrainHeight(pts[i + k].x, pts[i + k].z);
          if (h < lo) lo = h; if (h > hi) hi = h;
        }
        const span = Math.hypot(b.x - a.x, b.z - a.z);
        const score = (hi - lo) * 3 + Math.abs(span - spec.half * 7) * .05;
        if (!best || score < best.score) best = { a, b, c, i, score, span, lo, hi };
      }
      if (!best) continue;
      const cx = (best.a.x + best.b.x) / 2, cz = (best.a.z + best.b.z) / 2;
      const yaw = Math.atan2(best.b.x - best.a.x, best.b.z - best.a.z);
      const cy = (best.lo + best.hi) / 2;
      const len = Math.max(spec.half * 6, best.span + 8);
      const w = spec.w, h = spec.h;
      const group = new THREE.Group();
      group.position.set(cx, cy, cz);
      group.rotation.y = yaw;

      const b = new PartBuilder();
      // outer rock shell: thick side walls + roof slab
      for (const side of [-1, 1]) {
        b.box(2.2, h + 1.4, len, stone2, [side * (w / 2 + 1.1), (h + 1.4) / 2 - .3, 0]);
      }
      b.box(w + 4.4, 1.6, len, stone, [0, h + .9, 0]);
      // heavy portal frames at both mouths
      for (const end of [-1, 1]) {
        const z = end * (len / 2 + .4);
        for (const side of [-1, 1]) {
          b.box(2.5, h + 2.4, 2.2, stone, [side * (w / 2 + 1.15), (h + 2.4) / 2 - .4, z]);
        }
        b.box(w + 5.2, 2.1, 2.2, stone2, [0, h + 1.5, z]);
        b.box(w + 4.2, .5, 2.6, 0x7d7867, [0, h + 2.7, z]);
        // rubble spilling out of each portal
        for (let k = 0; k < 12; k++) {
          const sx = (Math.random() - .5) * (w + 9);
          const sz = z + end * (2 + Math.random() * 9);
          const sy = .2 + Math.random() * 1.2;
          const g = new THREE.DodecahedronGeometry(.7 + Math.random() * 2.2, 0);
          const shade = k % 3 === 0 ? 0x827d6b : k % 3 === 1 ? 0x5e5a4d : 0x716d5e;
          b.add(g, shade, [sx, sy, sz], [Math.random() * 2, Math.random() * 3, Math.random() * 2], [1, .7, 1]);
        }
      }
      const shell = b.mesh(walls); shell.castShadow = true; shell.receiveShadow = true;
      group.add(shell);

      // dark inner lining so the tunnel reads as a void, not a stone box
      const lb = new PartBuilder();
      for (const side of [-1, 1]) lb.box(.22, h - .2, len - 1.2, dark, [side * (w / 2 - .12), (h - .2) / 2, 0]);
      lb.box(w, .22, len - 1.2, dark, [0, h - .12, 0]);
      const lmesh = lb.mesh(lining.clone(), false, false);
      group.add(lmesh);

      // ceiling lamps, spaced so a vehicle sees the exit
      for (let i = 0; i < 4; i++) {
        const z = -len / 2 + (i + .5) * (len / 4);
        const lampMesh = new THREE.Mesh(new THREE.BoxGeometry(1.2, .12, .45), lamp);
        lampMesh.position.set(0, h - .35, z);
        group.add(lampMesh);
      }
      const glow = new THREE.PointLight(0xffd7a0, 5.5, 26, 2);
      glow.position.set(0, h - 1.4, 0);
      group.add(glow);

      this.scene.add(group);
      // solid side walls (open at both ends)
      for (const side of [-1, 1]) {
        const wx = cx + Math.cos(yaw) * side * (w / 2 + 1.1);
        const wz = cz - Math.sin(yaw) * side * (w / 2 + 1.1);
        this.addCollider(wx, wz, 1.2, len / 2, -yaw);
      }
      this.tunnels = this.tunnels || [];
      this.tunnels.push({ x: cx, z: cz, yaw, len, w, h, y: cy });
    }
  }

  buildVegetation() {
    const rng = (() => { let s = 4242; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
    const q = this.quality;
    const palmN = q === 'low' ? 380 : q === 'ultra' ? 1250 : 900;
    const shrubN = q === 'low' ? 1000 : q === 'ultra' ? 3200 : 2400;
    const rockN = q === 'low' ? 260 : q === 'ultra' ? 700 : 540;
    const spread = WORLD - 240;
    const palms = buildPalmGeometry();
    const N = palmN;
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6a5237, roughness: 1, vertexColors: false });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x486f37, roughness: .9, side: THREE.DoubleSide });
    const trunks = new THREE.InstancedMesh(palms.trunk, trunkMat, N);
    const leaves = new THREE.InstancedMesh(palms.leaves, leafMat, N);
    const m = new THREE.Matrix4(), qq = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let n = 0, guard = 0;
    while (n < N && guard++ < 20000) {
      const x = (rng() - .5) * spread, z = (rng() - .5) * spread;
      const h = terrainHeight(x, z);
      if (h < 2.5 || h > 60) continue;
      if (this.nearRoad(x, z, 7)) continue;
      if (this.nearBase(x, z, 46)) continue;
      const s = .68 + rng() * .85;
      p.set(x, h - .1, z); qq.setFromAxisAngle(up, rng() * 6.28); sc.set(s, s * (0.9 + rng() * .25), s);
      m.compose(p, qq, sc); trunks.setMatrixAt(n, m); leaves.setMatrixAt(n, m); n++;
    }
    trunks.count = n; leaves.count = n;
    trunks.instanceMatrix.needsUpdate = true; leaves.instanceMatrix.needsUpdate = true;
    trunks.castShadow = this.quality !== 'low'; leaves.castShadow = this.quality === 'ultra';
    this.scene.add(trunks); this.scene.add(leaves);
    this.palms = { trunks, leaves };

    // rocks
    const rockGeo = buildRockGeometry();
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x6f6b5e, roughness: 1, flatShading: true });
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockN);
    n = 0; guard = 0;
    while (n < rockN && guard++ < 20000) {
      const x = (rng() - .5) * spread, z = (rng() - .5) * spread;
      const h = terrainHeight(x, z);
      if (h < .5 || h > 78) continue;
      if (this.nearBase(x, z, 30)) continue;
      // Bias boulders toward steep ground so ridgelines and cliff faces read
      // as broken rock instead of scattered decorative stones.
      const e = 4;
      const slope = Math.hypot(terrainHeight(x + e, z) - terrainHeight(x - e, z),
        terrainHeight(x, z + e) - terrainHeight(x, z - e)) / (2 * e);
      if (slope < .16 && rng() < .62) continue;
      const s = .75 + rng() * 3.2;
      p.set(x, h, z); qq.setFromAxisAngle(up, rng() * 6.28); sc.set(s, s * (.5 + rng() * .6), s * (.8 + rng() * .5));
      m.compose(p, qq, sc); rocks.setMatrixAt(n++, m);
    }
    rocks.count = n; rocks.instanceMatrix.needsUpdate = true; rocks.castShadow = false; rocks.receiveShadow = true;
    this.scene.add(rocks);

    // shrubs / grass clumps
    const shGeo = new THREE.IcosahedronGeometry(.6, 0);
    const shMat = new THREE.MeshStandardMaterial({ color: 0x4a6636, roughness: 1, flatShading: true });
    const shrubs = new THREE.InstancedMesh(shGeo, shMat, shrubN);
    n = 0; guard = 0;
    while (n < shrubN && guard++ < 22000) {
      const x = (rng() - .5) * spread, z = (rng() - .5) * spread;
      const h = terrainHeight(x, z);
      if (h < 2 || h > 56) continue;
      if (this.nearRoad(x, z, 3)) continue;
      if (this.nearBase(x, z, 20)) continue;
      const s = .45 + rng() * 1.1;
      p.set(x, h + .2, z); qq.setFromAxisAngle(up, rng() * 6.28); sc.set(s, s * (.6 + rng() * .8), s);
      m.compose(p, qq, sc); shrubs.setMatrixAt(n++, m);
    }
    shrubs.count = n; shrubs.instanceMatrix.needsUpdate = true;
    this.scene.add(shrubs);

    // coral around reef (shallow water)
    const coralMat = new THREE.MeshStandardMaterial({ color: 0xb56a5f, roughness: .9, flatShading: true });
    const coralGeo = new THREE.ConeGeometry(.6, 1.8, 5);
    const coral = new THREE.InstancedMesh(coralGeo, coralMat, 200);
    n = 0; guard = 0;
    while (n < 200 && guard++ < 6000) {
      const x = 430 + (rng() - .5) * 420, z = 820 + (rng() - .5) * 330;
      const h = terrainHeight(x, z);
      if (h > -0.8 || h < -8) continue;
      const s = .6 + rng() * 2;
      p.set(x, h + .6, z); qq.setFromAxisAngle(up, rng() * 6.28); sc.set(s, s, s);
      m.compose(p, qq, sc); coral.setMatrixAt(n++, m);
    }
    coral.count = n; coral.instanceMatrix.needsUpdate = true;
    this.scene.add(coral);
  }

  buildMap() {
    this.mapCanvas = makeMapCanvas(640, this.roadPaths);
    this.mapTexture = new THREE.CanvasTexture(this.mapCanvas);
    this.mapTexture.colorSpace = THREE.SRGBColorSpace;
  }

  buildWeather() {
    const N = 2200;
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { arr[i * 3] = (Math.random() - .5) * 90; arr[i * 3 + 1] = Math.random() * 50; arr[i * 3 + 2] = (Math.random() - .5) * 90; }
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.PointsMaterial({ color: 0x9fbdca, size: .32, transparent: true, opacity: .5, depthWrite: false, sizeAttenuation: true });
    this.rain = new THREE.Points(geo, mat); this.rain.frustumCulled = false; this.rain.visible = false;
    this.scene.add(this.rain);
    this.wind = 0;
  }

  setWeather(w) {
    this.weather = w;
    const fog = this.scene.fog;
    const clear = { fog: .00022, sun: 1, hemi: 1, rain: 0, storm: 0, wind: 0 };
    const rain = { fog: .0012, sun: .55, hemi: .75, rain: 1, storm: 0, wind: 3 };
    const foggy = { fog: .0035, sun: .5, hemi: .85, rain: 0, storm: .2, wind: 1 };
    const storm = { fog: .0022, sun: .26, hemi: .55, rain: 2, storm: 1, wind: 8 };
    const p = w === 'rain' ? rain : w === 'fog' ? foggy : w === 'storm' ? storm : clear;
    fog.density = p.fog;
    this.weatherSun = p.sun; this.weatherHemi = p.hemi; this.weatherCloud = w === 'clear' ? 1 : 1.25;
    if (this.rain) { this.rain.visible = p.rain > 0; this.rain.material.opacity = p.rain === 2 ? .7 : .42; this.rain.material.size = p.rain === 2 ? .24 : .3; }
    if (this.skyUniforms) this.skyUniforms.uStorm.value = p.storm;
    if (this.waterUniforms) this.waterUniforms.uStorm.value = p.storm;
    this.stormLevel = p.storm; this.wind = p.wind;
    this.applyWeatherLight();
  }

  applyWeatherLight() {
    if (this.sun) this.sun.intensity = (this.baseSun ?? this.sun.intensity) * (this.weatherSun || 1);
    if (this.hemi) this.hemi.intensity = (this.baseHemi ?? this.hemi.intensity) * (this.weatherHemi || 1);
    if (this.cloudMat) this.cloudMat.opacity = Math.min(1, (this.baseCloudOpacity ?? this.cloudMat.opacity) * (this.weatherCloud || 1));
  }

  // ------------------------------------------------------------ HELPERS
  // Colliders are 2D footprints.  Optional `y0`/`y1` bound them vertically so
  // internal spaces (the carrier well dock) do not create invisible walls on
  // the deck directly above.
  addCollider(x, z, hw, hd, rot = 0, y0 = -Infinity, y1 = Infinity) {
    this.colliders.push({
      x, z, hw, hd, rot, cos: Math.cos(-rot), sin: Math.sin(-rot), y0, y1
    });
  }
  addSurface(x, z, hw, hd, y, rot = 0) {
    this.surfaces.push({ x, z, hw, hd, y, rot, cos: Math.cos(-rot), sin: Math.sin(-rot) });
  }
  // Surfaces can stack (carrier well deck below, flight deck above).  When a
  // unit height `y` is supplied, return the highest surface the unit can stand
  // on from that height; surfaces far above its feet are ignored so a unit in
  // the well is not yanked up through the flight deck.  Without `y` the legacy
  // first-match lookup is kept for terrain/prop placement.
  surfaceAt(x, z, y = null) {
    let reachable = null;
    for (const s of this.surfaces) {
      const dx = x - s.x, dz = z - s.z;
      const lx = dx * s.cos - dz * s.sin, lz = dx * s.sin + dz * s.cos;
      if (Math.abs(lx) >= s.hw || Math.abs(lz) >= s.hd) continue;
      if (y === null) return s.y;
      if (s.y <= y + SURFACE_STEP && (reachable === null || s.y > reachable)) reachable = s.y;
    }
    return reachable;
  }
  groundAt(x, z, y = null) {
    const t = terrainHeight(x, z);
    const s = this.surfaceAt(x, z, y);
    return s !== null ? Math.max(t, s) : t;
  }
  resolveCollision(pos, radius, y = null) {
    for (const c of this.colliders) {
      if (y !== null && (y < c.y0 || y > c.y1)) continue;
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const lx = dx * c.cos - dz * c.sin, lz = dx * c.sin + dz * c.cos;
      const cx = clamp(lx, -c.hw, c.hw), cz = clamp(lz, -c.hd, c.hd);
      let ox = lx - cx, oz = lz - cz;
      let d = Math.hypot(ox, oz);
      if (d < radius) {
        if (d < .001) { ox = 1; oz = 0; d = 1; }
        const push = (radius - d) / d;
        const wx = ox * c.cos + oz * c.sin, wz = -ox * c.sin + oz * c.cos;
        pos.x += wx * push; pos.z += wz * push;
      }
    }
    return pos;
  }
  nearBase(x, z, d) {
    for (const b of CAPTURE_POINTS) if (Math.hypot(x - b.x, z - b.z) < b.r + d) return true;
    return false;
  }
  nearRoad(x, z, d) {
    for (const road of this.roadPaths) {
      for (let i = 0; i < road.points.length; i += 2) {
        const p = road.points[i];
        if (Math.abs(x - p.x) < d + 2 && Math.abs(z - p.z) < d + 2 && Math.hypot(x - p.x, z - p.z) < d) return true;
      }
    }
    return false;
  }
  addBuilding(group, opts = {}) {
    // Structures are authored from y=0; sit them on the local terrain.
    if (group.position.y === 0 && opts.ground !== false) {
      const bx = opts.x ?? group.position.x, bz = opts.z ?? group.position.z;
      group.position.y = this.groundAt(bx, bz);
    }
    const b = {
      group, hp: opts.hp || 500, maxHp: opts.hp || 500, destroyed: false,
      x: opts.x || 0, z: opts.z || 0, radius: opts.radius || 14, name: opts.name || 'STRUCTURE',
      materials: [], fire: null
    };
    group.traverse(o => { if (o.isMesh && o.material) b.materials.push(o.material); });
    this.buildings.push(b);
    if (opts.collide !== false) this.addCollider(opts.x, opts.z, opts.hw || 6, opts.hd || 6, opts.rot || 0);
    this.scene.add(group);
    return b;
  }
  damageBuilding(b, dmg) {
    if (b.destroyed) return false;
    b.hp -= dmg;
    const k = clamp(b.hp / b.maxHp, 0, 1);
    for (const m of b.materials) {
      if (m.color) m.color.setScalar(.35 + .65 * k);
    }
    if (b.hp <= 0) {
      b.destroyed = true; b.hp = 0;
      // Collapse the shell down toward its own footprint and scatter rubble.
      b.group.scale.y = .26 + Math.random() * .1;
      b.group.rotation.y += (Math.random() - .5) * .22;
      b.group.rotation.z += (Math.random() - .5) * .08;
      b.group.position.y = this.groundAt(b.x, b.z) - .25;
      for (const m of b.materials) if (m.color) m.color.setHex(0x26251f);
      this.spawnRubble(b);
      return true;
    }
    return false;
  }
  spawnRubble(b) {
    const r = Math.max(5, b.radius || 8);
    const pb = new PartBuilder();
    const n = 7 + Math.min(12, Math.round(r / 1.6));
    const palette = [0x3a3833, 0x4a463e, 0x5a544a, 0x2e2d29, 0x6a6156];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * r * .9;
      const w = 1 + Math.random() * 2.6, h = .4 + Math.random() * 1.4, dd = 1 + Math.random() * 2.4;
      pb.box(w, h, dd, palette[(Math.random() * palette.length) | 0],
        [Math.cos(a) * d, h / 2, Math.sin(a) * d], [0, Math.random() * 3, (Math.random() - .5) * .5]);
    }
    const mesh = pb.mesh(vertexMat(), false, true);
    const g = new THREE.Group();
    g.position.set(b.x, this.groundAt(b.x, b.z) + .05, b.z);
    g.add(mesh); this.scene.add(g);
  }
  nearestBuilding(x, z, r = 30) {
    let best = null, bd = r * r;
    for (const b of this.buildings) {
      if (b.destroyed) continue;
      const d = (b.x - x) ** 2 + (b.z - z) ** 2;
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }
  update(dt, time, playerPos, camera) {
    if (this.sky && camera) this.sky.position.copy(camera.position);
    if (this.clouds && camera) { this.clouds.position.x = camera.position.x; this.clouds.position.z = camera.position.z; }
    if (this.waterUniforms) this.waterUniforms.uTime.value = time;
    if (this.cloudTex) { this.cloudTex.offset.x = (time * .0009) % 1; this.cloudTex.offset.y = (time * .0004) % 1; }
    // sun follows player for stable shadows
    if (playerPos && this.sun) {
      this.sun.position.copy(playerPos).addScaledVector(this.sunDir, 210);
      this.sun.target.position.copy(playerPos);
      this.sun.target.updateMatrixWorld();
    }
    if (this.rain && this.rain.visible && camera) {
      const arr = this.rain.geometry.attributes.position.array;
      const count = arr.length / 3;
      const speed = this.weather === 'storm' ? 65 : 40;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] -= dt * speed;
        arr[i * 3] += dt * (this.wind || 0) * .4;
        if (arr[i * 3 + 1] < -4) {
          arr[i * 3] = (Math.random() - .5) * 90;
          arr[i * 3 + 1] = 42 + Math.random() * 20;
          arr[i * 3 + 2] = (Math.random() - .5) * 90;
        }
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
      this.rain.position.set(camera.position.x, 0, camera.position.z);
    }
    if (this.dynamicLights) {
      for (const l of this.dynamicLights) {
        if (l.userData.blink) l.material.opacity = (Math.sin(time * 3 + l.userData.phase) > .4) ? 1 : .15;
      }
    }
  }
  setQuality(q) {
    this.quality = q;
    if (this.sun) {
      const size = q === 'low' ? 512 : q === 'ultra' ? 2048 : 1024;
      if (this.sun.shadow.mapSize.x !== size) { this.sun.shadow.mapSize.set(size, size); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
      this.sun.shadow.camera.far = q === 'ultra' ? 420 : 300;
      this.sun.shadow.camera.updateProjectionMatrix();
      this.sun.castShadow = q !== 'low';
    }
    // The translucent cloud sheet covers the whole sky and costs a full-screen
    // overdraw pass; the low preset can live without it.
    if (this.clouds) this.clouds.visible = q !== 'low';
  }
  mapPoint(x, z, size) { return [((x + HALF) / WORLD) * size, ((z + HALF) / WORLD) * size]; }
}

function tick() { return new Promise(r => setTimeout(r, 0)); }
