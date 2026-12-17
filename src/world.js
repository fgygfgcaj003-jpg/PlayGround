import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  WORLD_SIZE, HALF, SEGMENTS, WATER_LEVEL, QUARRY_WATER, MAX_HEIGHT, TIME_PRESETS, ROADS, POIS,
  QUARRY, LAKE, RIVER_MAIN, RIVER_INFLOW, distToPolyline,
} from './config.js';
import {
  N, GN, CELL, heightAtGrid, heightAt, bilinear, clamp, lerp, sstep, fbm, ridged, noise2, smoothSamples,
  generateCloudTexture, singleHeightTexture,
} from './terrain.js';
import { makeRoadTextures } from './textures.js';
import { buildVegetation } from './vegetation.js';
import { buildStructures } from './structures.js';

function srgbColor(hex) { return new THREE.Color(hex); }

// ---------------------------------------------------------------------------
// Материал рельефа: альбедо + нормали + детальный тайл
// ---------------------------------------------------------------------------
function buildTerrainMaterial(maps, maxAniso) {
  const map = new THREE.CanvasTexture(maps.albedo);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso; map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping; map.needsUpdate = true;
  const normalMap = new THREE.CanvasTexture(maps.normal);
  normalMap.anisotropy = Math.min(8, maxAniso); normalMap.wrapS = normalMap.wrapT = THREE.ClampToEdgeWrapping; normalMap.needsUpdate = true;
  const detail = new THREE.CanvasTexture(maps.detail);
  detail.wrapS = detail.wrapT = THREE.RepeatWrapping; detail.anisotropy = Math.min(8, maxAniso); detail.colorSpace = THREE.NoColorSpace; detail.needsUpdate = true;
  const detailNormal = new THREE.CanvasTexture(maps.detailNormal);
  detailNormal.wrapS = detailNormal.wrapT = THREE.RepeatWrapping; detailNormal.anisotropy = Math.min(8, maxAniso); detailNormal.colorSpace = THREE.NoColorSpace; detailNormal.needsUpdate = true;

  const mat = new THREE.MeshStandardMaterial({
    map, normalMap, normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.94, metalness: 0.0,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uDetailMap = { value: detail };
    shader.uniforms.uDetailNormal = { value: detailNormal };
    shader.fragmentShader = 'uniform sampler2D uDetailMap;\nuniform sampler2D uDetailNormal;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      vec3 dA = texture2D(uDetailMap, vMapUv * 196.0).rgb;
      vec3 dB = texture2D(uDetailMap, vMapUv * 41.0).rgb;
      vec3 dC = texture2D(uDetailMap, vMapUv * 610.0).rgb;
      diffuseColor.rgb *= (0.44 + dA.r * 0.66) * (0.62 + dB.g * 0.44) * (0.87 + dC.r * 0.16);
    `);
    shader.fragmentShader = shader.fragmentShader.replace(
      'normal = normalize( tbn * mapN );',
      `vec3 detN = texture2D(uDetailNormal, vMapUv * 280.0).xyz * 2.0 - 1.0;
       vec3 detN2 = texture2D(uDetailNormal, vMapUv * 67.0).xyz * 2.0 - 1.0;
       mapN.xy += detN.xy * 0.42 + detN2.xy * 0.3;
       normal = normalize( tbn * mapN );`
    );
  };
  mat.customProgramCacheKey = () => 'polygon-terrain-v2';
  return mat;
}

function buildTerrainGeometry(H) {
  const count = GN * GN;
  const pos = new Float32Array(count * 3);
  const uv = new Float32Array(count * 2);
  for (let j = 0; j < GN; j++) {
    const z = -HALF + j * CELL;
    for (let i = 0; i < GN; i++) {
      const idx = j * GN + i;
      pos[idx * 3] = -HALF + i * CELL;
      pos[idx * 3 + 1] = H[idx];
      pos[idx * 3 + 2] = z;
      uv[idx * 2] = i / N;
      uv[idx * 2 + 1] = 1 - j / N;
    }
  }
  const idx = new Uint32Array(N * N * 6);
  let p = 0;
  for (let j = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const a = j * GN + i, b = a + 1, c = a + GN, d = c + 1;
      // с учётом того, что z растёт с j, а uv.v убывает — порядок обхода против часовой (нормаль вверх)
      idx[p++] = a; idx[p++] = b; idx[p++] = c;
      idx[p++] = b; idx[p++] = d; idx[p++] = c;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

// ---------------------------------------------------------------------------
// Дальние гряды (кольцо вокруг карты, бесшовное по границе)
// ---------------------------------------------------------------------------
function farBoost(px, pz, d) {
  const X = px / 1000, Z = pz / 1000;
  const north = sstep(2600, -7500, pz) * 0.65 + 0.35;
  const rid = ridged(X * 0.075 + 7.1, Z * 0.075 - 3.3, 4);
  const rid2 = ridged(X * 0.18 - 2.2, Z * 0.18 + 8.8, 3);
  const amp = sstep(120, 9000, d);
  return amp * (90 + (520 + 1350 * Math.pow(rid, 1.4) + 230 * rid2) * north + 180 * fbm(X * 0.12 + 1.3, Z * 0.12 - 4.4, 3));
}

function buildOuterRing(heightAtH) {
  const P = 4 * N;
  const bx = new Float32Array(P), bz = new Float32Array(P), nx = new Float32Array(P), nz = new Float32Array(P), baseH = new Float32Array(P);
  const push = (i, x, z, ox, oz) => {
    bx[i] = x; bz[i] = z; nx[i] = ox; nz[i] = oz;
    baseH[i] = heightAtGrid(heightAtH, clamp(x, -HALF, HALF), clamp(z, -HALF, HALF));
  };
  for (let i = 0; i < N; i++) push(i, -HALF + i * CELL, -HALF, i === 0 ? -0.7071 : 0, -1);       // север (с СЗ угла)
  for (let i = 0; i < N; i++) push(N + i, HALF, -HALF + i * CELL, 1, i === 0 ? -0.7071 : 0);      // восток
  for (let i = 0; i < N; i++) push(2 * N + i, HALF - i * CELL, HALF, i === 0 ? 0.7071 : 0, 1);   // юг
  for (let i = 0; i < N; i++) push(3 * N + i, -HALF, HALF - i * CELL, -1, i === 0 ? 0.7071 : 0); // запад
  // нормали для последних вершин у углов
  nx[N - 1] = 0.7071; nz[N - 1] = -0.7071; // перед NE углом (угол — первая точка восточной стороны)
  // фактически углы: NW(0), NE(N), SE(2N), SW(3N) — уже заданы; соседние с углом вершины идут по сторонам
  nx[N - 1] = 0; nz[N - 1] = -1;
  nx[N + 1] = 1; nz[N + 1] = 0;
  // для стыка сторон достаточно посекторных нормалей; углы расходятся диагонально

  const dists = [0, 22, 60, 130, 250, 430, 700, 1100, 1700, 2500, 3500, 4800, 6400, 8400, 10800, 14000];
  const R = dists.length;
  const count = P * R;
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const c = new THREE.Color();
  for (let r = 0; r < R; r++) {
    const d = dists[r];
    for (let i = 0; i < P; i++) {
      const px = bx[i] + nx[i] * d, pz = bz[i] + nz[i] * d;
      const h = baseH[i] + farBoost(px, pz, d);
      const k = r * P + i;
      pos[k * 3] = px; pos[k * 3 + 1] = h; pos[k * 3 + 2] = pz;
      // цвет по высоте и характеру
      const X = px / 1000, Z = pz / 1000;
      const n = fbm(X * 0.5 + 4.2, Z * 0.5 - 1.7, 3) * 0.5 + 0.5;
      const forest = clamp(n * 0.9, 0, 1);
      let cr = lerp(118, 58, forest), cg = lerp(122, 82, forest), cb = lerp(72, 46, forest);
      const rock = sstep(520, 980, h + n * 90);
      cr = lerp(cr, 112 + 20 * n, rock); cg = lerp(cg, 107 + 18 * n, rock); cb = lerp(cb, 99 + 16 * n, rock);
      const snow = sstep(1080, 1380, h + n * 140) * sstep(1900, 1250, d);
      cr = lerp(cr, 236, snow); cg = lerp(cg, 240, snow); cb = lerp(cb, 246, snow);
      c.setRGB(cr / 255, cg / 255, cb / 255, THREE.SRGBColorSpace);
      col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    }
  }
  const idx = new Uint32Array((R - 1) * P * 6);
  let q = 0;
  for (let r = 0; r < R - 1; r++) {
    for (let i = 0; i < P; i++) {
      const i2 = (i + 1) % P;
      const a = r * P + i, b = r * P + i2, c2 = (r + 1) * P + i, d2 = (r + 1) * P + i2;
      idx[q++] = a; idx[q++] = c2; idx[q++] = b;
      idx[q++] = b; idx[q++] = c2; idx[q++] = d2;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'outer-ring';
  mesh.receiveShadow = false;
  return mesh;
}

// ---------------------------------------------------------------------------
// Небо
// ---------------------------------------------------------------------------
function buildSky(scene) {
  const uniforms = {
    uZenith: { value: new THREE.Color('#1c5fb4') },
    uHorizon: { value: new THREE.Color('#a8c9e8') },
    uSunColor: { value: new THREE.Color('#fff4df') },
    uSunDir: { value: new THREE.Vector3(0, 0.7, 0.2) },
    uSunDisk: { value: 1.0 },
    uStars: { value: 0.0 },
    uTime: { value: 0.0 },
    uGlow: { value: 0.55 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vDir;
      uniform vec3 uZenith, uHorizon, uSunColor, uSunDir;
      uniform float uSunDisk, uStars, uTime, uGlow;
      float hash31(vec3 p) {
        p = fract(p * vec3(0.1031, 0.1030, 0.0973));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        float t = pow(clamp(h, 0.0, 1.0), 0.46);
        vec3 col = mix(uHorizon, uZenith, t);
        float sd = max(dot(d, uSunDir), 0.0);
        // тёплое свечение у горизонта со стороны солнца
        float low = 1.0 - clamp(h * 1.7, 0.0, 1.0);
        col += uSunColor * pow(sd, 5.0) * low * uGlow * 0.55;
        col += uSunColor * pow(sd, 46.0) * 0.22 * uGlow;
        // диск солнца / луны
        col += uSunColor * smoothstep(0.99962, 0.99988, sd) * uSunDisk;
        col += uSunColor * pow(sd, 900.0) * 0.9 * uSunDisk;
        // звёзды
        if (uStars > 0.01 && h > 0.01) {
          vec3 p = d * 290.0;
          vec3 cell = floor(p);
          vec3 f = fract(p) - 0.5;
          float rnd = hash31(cell);
          vec3 off = vec3(hash31(cell + 1.7), hash31(cell + 3.1), hash31(cell + 5.3)) - 0.5;
          float dd = length(f - off * 0.62);
          float star = smoothstep(0.075, 0.0, dd) * step(0.86, rnd);
          float tw = 0.65 + 0.35 * sin(uTime * (1.5 + rnd * 3.0) + rnd * 40.0);
          col += vec3(0.82, 0.9, 1.0) * star * tw * uStars * (0.55 + 0.75 * fract(rnd * 17.3)) * smoothstep(0.01, 0.12, h);
        }
        // под горизонтом
        col = mix(col, uHorizon * 0.72, smoothstep(0.0, -0.12, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(48000, 48, 24), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  mesh.name = 'sky';
  scene.add(mesh);
  return { mesh, mat, uniforms };
}

function buildClouds(scene, cloudCanvas) {
  const tex = new THREE.CanvasTexture(cloudCanvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 4; tex.needsUpdate = true;
  const layers = [
    { y: 5200, scale: 4.2, speed: 0.0018, opacity: 0.95, size: 105000, offset: [0.13, 0.31] },
    { y: 7200, scale: 2.8, speed: 0.0011, opacity: 0.7, size: 125000, offset: [0.57, 0.12] },
  ];
  const mat0 = {
    uMap: { value: tex }, uLit: { value: new THREE.Color('#ffffff') }, uShade: { value: new THREE.Color('#7f90ad') },
    uCover: { value: 0.5 }, uOpacity: { value: 0.9 }, uFade: { value: 42000 },
  };
  const meshes = [];
  for (const L of layers) {
    const uniforms = {
      uMap: { value: tex },
      uLit: { value: new THREE.Color('#ffffff') },
      uShade: { value: new THREE.Color('#7f90ad') },
      uCover: { value: 0.5 },
      uOpacity: { value: L.opacity },
      uScale: { value: L.scale },
      uOffset: { value: new THREE.Vector2(L.offset[0], L.offset[1]) },
      uTime: { value: 0 },
      uSpeed: { value: L.speed },
      uSize: { value: L.size },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide, fog: false,
      vertexShader: /* glsl */`
        varying vec2 vUv; varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uMap; uniform vec3 uLit, uShade;
        uniform float uCover, uOpacity, uScale, uTime, uSpeed, uSize;
        uniform vec2 uOffset;
        varying vec2 vUv; varying vec3 vWorld;
        void main() {
          vec2 uv = vUv * uScale + uOffset + vec2(uTime * uSpeed, uTime * uSpeed * 0.37);
          vec4 c = texture2D(uMap, uv);
          float thr = uCover * 0.62;
          float a = smoothstep(thr, thr + 0.28, c.a);
          if (a < 0.004) discard;
          float shade = clamp(c.r * 1.35 - 0.18, 0.0, 1.0);
          vec3 col = mix(uShade, uLit, shade);
          float edgeFade = smoothstep(0.5, 0.36, length(vUv - 0.5));
          a *= uOpacity * smoothstep(0.0, 0.25, edgeFade);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(L.size, L.size, 1, 1), mat);
    mesh.rotation.x = -Math.PI / 2; // плоскость в XZ, нормаль вверх
    mesh.position.y = L.y;
    mesh.renderOrder = 3;
    mesh.frustumCulled = false;
    scene.add(mesh);
    meshes.push(mesh);
  }
  return { meshes, layers };
}

// ---------------------------------------------------------------------------
// Вода
// ---------------------------------------------------------------------------
function buildWaterMaterial(heightTex, { waterY, waveScale = 1.0, shallowAlpha = 0.62 }) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    uniforms: {
      uHeight: { value: heightTex }, uWaterY: { value: waterY }, uTime: { value: 0 },
      uDeep: { value: new THREE.Color('#062a3b') }, uShallow: { value: new THREE.Color('#2c7772') },
      uSkyHorizon: { value: new THREE.Color('#a8c9e8') }, uSkyZenith: { value: new THREE.Color('#1c5fb4') },
      uSunDir: { value: new THREE.Vector3(0, 0.7, 0.2) }, uSunColor: { value: new THREE.Color('#fff4df') },
      uFogColor: { value: new THREE.Color('#b8d2e8') }, uFogDensity: { value: 0.00006 },
      uWaveScale: { value: waveScale }, uShallowAlpha: { value: shallowAlpha }, uSpec: { value: 1.0 },
    },
    vertexShader: /* glsl */`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uHeight;
      uniform float uWaterY, uTime, uWaveScale, uShallowAlpha, uFogDensity, uSpec;
      uniform vec3 uDeep, uShallow, uSkyHorizon, uSkyZenith, uSunDir, uSunColor, uFogColor;
      varying vec3 vWorld;
      void main() {
        vec2 tuv = vec2((vWorld.x + 6000.0) / 12000.0, (vWorld.z + 6000.0) / 12000.0);
        float ground = texture2D(uHeight, clamp(tuv, 0.001, 0.999)).r * 400.0;
        float depth = max(uWaterY - ground, 0.0);
        float above = smoothstep(-0.5, 1.0, uWaterY - ground);
        // мелкая рябь: сумма направленных волн
        vec2 p = vWorld.xz;
        float t = uTime;
        vec2 g = vec2(0.0);
        g += vec2(0.86, 0.5) * cos(dot(p, vec2(0.86, 0.5)) * 0.34 + t * 1.25) * 0.020;
        g += vec2(-0.42, 0.9) * cos(dot(p, vec2(-0.42, 0.9)) * 0.57 - t * 1.65) * 0.015;
        g += vec2(0.3, -0.95) * cos(dot(p, vec2(0.3, -0.95)) * 1.13 + t * 2.2) * 0.010;
        g += vec2(-0.8, -0.6) * cos(dot(p, vec2(-0.8, -0.6)) * 2.35 - t * 2.9) * 0.006;
        g *= uWaveScale;
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(cameraPosition - vWorld);
        float NdV = max(dot(n, V), 0.0);
        float fres = 0.035 + 0.965 * pow(1.0 - NdV, 5.0);
        vec3 R = reflect(-V, n);
        vec3 skyRef = mix(uSkyHorizon, uSkyZenith, pow(clamp(R.y, 0.0, 1.0), 0.5));
        vec3 wcol = mix(uShallow, uDeep, smoothstep(0.0, 8.0, depth));
        wcol = mix(wcol, uShallow * 1.16, smoothstep(2.2, 0.0, depth) * 0.45);
        vec3 col = mix(wcol, skyRef, clamp(fres, 0.0, 0.88));
        vec3 H = normalize(V + uSunDir);
        float nh = max(dot(n, H), 0.0);
        col += uSunColor * pow(nh, 420.0) * 2.6 * uSpec;
        col += uSunColor * pow(nh, 26.0) * 0.06 * uSpec;
        float alpha = mix(uShallowAlpha, 0.97, smoothstep(0.0, 5.0, depth));
        // прибрежная пена
        float foam = smoothstep(0.85, 0.05, depth) * (0.45 + 0.55 * sin(0.0 + depth * 9.0 - t * 2.1)) * 0.45;
        foam = clamp(foam, 0.0, 0.55);
        col = mix(col, vec3(0.82, 0.88, 0.86), foam);
        alpha = max(alpha, foam * 0.8);
        float dist = length(cameraPosition - vWorld);
        float fogF = 1.0 - exp(-pow(uFogDensity * dist, 2.0));
        col = mix(col, uFogColor, clamp(fogF, 0.0, 0.95));
        alpha *= above;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

// ---------------------------------------------------------------------------
// Дороги
// ---------------------------------------------------------------------------
function buildRoad(def, roadTextures, heightAtH) {
  const pts = def.pts.map(([x, z]) => [x * 1000, z * 1000]);
  const step = def.closed ? 7 : 9;
  let samples = smoothSamples(pts, def.closed, step);
  if (def.closed) samples = samples.slice(0, -1);
  const count = samples.length;
  const n = def.closed ? count : count - 1;
  const pos = new Float32Array(count * 2 * 3);
  const uv = new Float32Array(count * 2 * 2);
  const idx = new Uint32Array(n * 6);
  const w = def.width;
  let acc = 0;
  const ys = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const [x, z] = samples[i];
    let y = heightAtH(x, z) + def.lift;
    if (def.bridge) {
      const b = def.bridge, X = x / 1000;
      if (X >= b.x0 && X <= b.x1) y = b.y;
      else if (X > b.x0 - b.blend && X < b.x0) y = lerp(y, b.y, sstep(b.x0 - b.blend, b.x0, X));
      else if (X > b.x1 && X < b.x1 + b.blend) y = lerp(y, b.y, sstep(b.x1 + b.blend, b.x1, X));
    }
    ys[i] = y;
  }
  for (let i = 0; i < count; i++) {
    const prev = samples[def.closed ? (i - 1 + count) % count : Math.max(0, i - 1)];
    const next = samples[def.closed ? (i + 1) % count : Math.min(count - 1, i + 1)];
    let tx = next[0] - prev[0], tz = next[1] - prev[1];
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const lx = tz, lz = -tx;
    const [x, z] = samples[i];
    const y = ys[i];
    const a = i * 2, b = a + 1;
    pos[a * 3] = x + lx * w / 2; pos[a * 3 + 1] = y; pos[a * 3 + 2] = z + lz * w / 2;
    pos[b * 3] = x - lx * w / 2; pos[b * 3 + 1] = y; pos[b * 3 + 2] = z - lz * w / 2;
    if (i > 0) acc += Math.hypot(x - samples[i - 1][0], z - samples[i - 1][1]);
    const v = acc / def.repeat;
    uv[a * 2] = 0; uv[a * 2 + 1] = v;
    uv[b * 2] = 1; uv[b * 2 + 1] = v;
  }
  for (let i = 0; i < n; i++) {
    const a = i * 2, b = a + 1;
    const c = def.closed ? ((i + 1) % count) * 2 : (i + 1) * 2;
    const d = c + 1;
    idx[i * 6] = a; idx[i * 6 + 1] = b; idx[i * 6 + 2] = c;
    idx[i * 6 + 3] = c; idx[i * 6 + 4] = b; idx[i * 6 + 5] = d;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    map: roadTextures[def.type] || roadTextures.asphalt, roughness: 0.93, metalness: 0.0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -3, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.castShadow = false;
  mesh.name = 'road-' + def.type;
  return mesh;
}

function buildBridge() {
  // Мост через Чёрную по шоссе (z ≈ 2985 м)
  const parts = [];
  const paint = (geom, hex) => {
    if (geom.index) geom = geom.toNonIndexed();
    const c = new THREE.Color(hex);
    const cnt = geom.attributes.position.count;
    const arr = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
    geom.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return geom;
  };
  const add = (w, h, d, x, y, z, hex, ry = 0) => {
    const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(x, y, z); parts.push(paint(g, hex));
  };
  const x0 = -90, x1 = 180, cx = (x0 + x1) / 2, len = x1 - x0, z = 2985;
  const deckTop = 102.72;
  // пролётное строение
  add(len, 0.55, 13.6, cx, deckTop - 0.45, z, '#6b6d70');
  add(len, 0.55, 0.7, cx, deckTop - 0.6, z - 6.9, '#c7c4b9');
  add(len, 0.55, 0.7, cx, deckTop - 0.6, z + 6.9, '#c7c4b9');
  add(len, 1.5, 0.5, cx, deckTop - 1.35, z - 6.5, '#7c8388');
  add(len, 1.5, 0.5, cx, deckTop - 1.35, z + 6.5, '#7c8388');
  // перила
  for (let x = x0 + 4; x <= x1; x += 11) {
    for (const s of [-1, 1]) {
      add(0.28, 1.25, 0.28, x, deckTop + 0.62, z + s * 6.45, '#8d9598');
    }
  }
  for (const s of [-1, 1]) {
    add(len, 0.16, 0.2, cx, deckTop + 1.22, z + s * 6.45, '#9aa1a4');
    add(len, 0.12, 0.16, cx, deckTop + 0.72, z + s * 6.45, '#7d8588');
  }
  // опоры
  for (const px of [-70, 36, 76, 160]) {
    add(7, 60, 10.5, px, deckTop - 30.6, z, '#9a978d');
    add(10, 2.2, 13, px, deckTop - 0.7, z, '#aaa79d');
  }
  // фонарные столбы на въездах
  for (const px of [x0 + 2, x1 - 2]) for (const s of [-1, 1]) {
    add(0.32, 8, 0.32, px, deckTop + 4, z + s * 6.4, '#4a5356');
    add(2.2, 0.3, 0.4, px, deckTop + 8.05, z + s * 5.6, '#4a5356');
  }
  const merged = mergeGeometries(parts, false);
  const mesh = new THREE.Mesh(merged, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.05 }));
  mesh.castShadow = true; mesh.receiveShadow = true; mesh.name = 'bridge';
  return mesh;
}

// ---------------------------------------------------------------------------
// Сборка мира
// ---------------------------------------------------------------------------
export function buildWorld(scene, renderer, maps, H, forestGrid, houses) {
  const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  const heightAtH = (x, z) => heightAt(x, z);

  // Рельеф
  const terrainMat = buildTerrainMaterial(maps, maxAniso);
  const terrain = new THREE.Mesh(buildTerrainGeometry(H), terrainMat);
  terrain.receiveShadow = true; terrain.castShadow = false; terrain.name = 'terrain';
  terrain.frustumCulled = false;
  scene.add(terrain);

  const outer = buildOuterRing(H);
  scene.add(outer);

  // Небо, облака, свет
  const sky = buildSky(scene);
  const clouds = buildClouds(scene, generateCloudTexture(1024));

  const sun = new THREE.DirectionalLight(0xffffff, 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 100; sun.shadow.camera.far = 5200;
  sun.shadow.camera.left = -620; sun.shadow.camera.right = 620;
  sun.shadow.camera.top = 620; sun.shadow.camera.bottom = -620;
  sun.shadow.bias = -0.00035; sun.shadow.normalBias = 1.4;
  scene.add(sun); scene.add(sun.target);
  const hemi = new THREE.HemisphereLight(0xb8d5ff, 0x6d6252, 1.0);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0xffffff, 0.12);
  scene.add(ambient);
  scene.fog = new THREE.FogExp2(0xb8d2e8, 0.00006);

  // Вода
  const heightTex = singleHeightTexture(H, 400);
  const waterMat = buildWaterMaterial(heightTex, { waterY: WATER_LEVEL, waveScale: 1.0, shallowAlpha: 0.6 });
  const waterGeo = new THREE.PlaneGeometry(15600, 15600, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.y = WATER_LEVEL; water.renderOrder = 2; water.name = 'water-main';
  scene.add(water);

  const quarryMat = buildWaterMaterial(heightTex, { waterY: QUARRY_WATER, waveScale: 0.65, shallowAlpha: 0.72 });
  const quarryGeo = new THREE.CircleGeometry(185, 48);
  quarryGeo.rotateX(-Math.PI / 2);
  const quarryWater = new THREE.Mesh(quarryGeo, quarryMat);
  quarryWater.position.set(QUARRY.x * 1000, QUARRY_WATER, QUARRY.z * 1000);
  quarryWater.renderOrder = 2; quarryWater.name = 'water-quarry';
  scene.add(quarryWater);

  // Дороги
  const roadTextures = makeRoadTextures();
  for (const key in ROADS) {
    const road = buildRoad(ROADS[key], roadTextures, heightAtH);
    scene.add(road);
  }
  scene.add(buildBridge());

  // Растительность
  const veg = buildVegetation(scene, H, forestGrid, heightAtH, houses || []);

  // Сооружения
  const structures = buildStructures(scene, heightAtH);

  const sunDir = new THREE.Vector3();
  let atmo = TIME_PRESETS.day;
  let shadowFocus = new THREE.Vector3(0, 0, 0);

  function applyAtmosphere(presetKey) {
    const a = TIME_PRESETS[presetKey] || TIME_PRESETS.day;
    atmo = a;
    const az = THREE.MathUtils.degToRad(a.sunAzimuth), el = THREE.MathUtils.degToRad(a.sunElevation);
    sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
    sun.color.set(a.sunColor); sun.intensity = a.sunIntensity;
    hemi.color.set(a.hemiSky); hemi.groundColor.set(a.hemiGround); hemi.intensity = a.hemiIntensity;
    ambient.intensity = presetKey === 'night' ? 0.16 : 0.1;
    renderer.toneMappingExposure = a.exposure;
    scene.fog.color.set(a.fogColor); scene.fog.density = a.fogDensity;

    sky.uniforms.uZenith.value.set(a.zenith);
    sky.uniforms.uHorizon.value.set(a.horizon);
    sky.uniforms.uSunColor.value.set(a.sunColor);
    sky.uniforms.uSunDir.value.copy(sunDir);
    sky.uniforms.uStars.value = a.starOpacity;
    sky.uniforms.uGlow.value = presetKey === 'night' ? 0.25 : 1.0;
    sky.uniforms.uSunDisk.value = presetKey === 'night' ? 0.85 : 1.0;

    for (const m of clouds.meshes) {
      m.material.uniforms.uLit.value.set(a.cloudLit);
      m.material.uniforms.uShade.value.set(a.cloudShade);
      m.material.uniforms.uCover.value = a.cloudCover;
    }
    for (const mat of [waterMat, quarryMat]) {
      const u = mat.uniforms;
      u.uDeep.value.set(a.waterDeep); u.uShallow.value.set(a.waterShallow);
      u.uSkyHorizon.value.set(a.horizon); u.uSkyZenith.value.set(a.zenith);
      u.uSunDir.value.copy(sunDir); u.uSunColor.value.set(a.sunColor);
      u.uFogColor.value.set(a.fogColor); u.uFogDensity.value = a.fogDensity;
      u.uSpec.value = presetKey === 'night' ? 0.35 : 1.0;
    }
    structures.update(0, 0, a);
  }

  function setShadowFocus(x, y, z) {
    shadowFocus.set(x, y, z);
  }

  function update(dt, time, camera) {
    sky.mesh.position.copy(camera.position);
    sky.uniforms.uTime.value = time;
    sun.target.position.copy(shadowFocus);
    sun.position.copy(shadowFocus).addScaledVector(sunDir, 2500);
    sun.target.updateMatrixWorld();
    for (const m of clouds.meshes) {
      m.position.x = camera.position.x; m.position.z = camera.position.z;
      m.material.uniforms.uTime.value = time;
    }
    waterMat.uniforms.uTime.value = time;
    quarryMat.uniforms.uTime.value = time;
    structures.update(dt, time, atmo);
  }

  return {
    terrain, outer, sky, clouds, sun, hemi, ambient, water, quarryWater, waterMat, quarryMat,
    structures, vegetation: veg, applyAtmosphere, update, setShadowFocus,
    get atmo() { return atmo; },
    heightTex,
  };
}
