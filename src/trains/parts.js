import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);
const _color = new THREE.Color();

// Shared environment uniforms for the train window / paint shaders. SkySystem updates these
// every frame so the clearcoat sheen and window reflections match the weather and time of day.
export const TRAIN_ENV = {
  uSunDir: { value: new THREE.Vector3(0.3, 0.7, 0.2) },
  uSunColor: { value: new THREE.Color(0xfff1d4) },
  uSkyTop: { value: new THREE.Color(0x2f6fb8) },
  uSkyHor: { value: new THREE.Color(0xb9d2e6) },
  uNight: { value: 0 },
  uWet: { value: 0 },
};

export function updateTrainEnv({ sunDir, sunColor, skyTop, skyHor, night, wet }) {
  if (sunDir) TRAIN_ENV.uSunDir.value.copy(sunDir);
  if (sunColor) TRAIN_ENV.uSunColor.value.copy(sunColor);
  if (skyTop) TRAIN_ENV.uSkyTop.value.copy(skyTop);
  if (skyHor) TRAIN_ENV.uSkyHor.value.copy(skyHor);
  if (night !== undefined) TRAIN_ENV.uNight.value = night;
  if (wet !== undefined) TRAIN_ENV.uWet.value = wet;
}

// Glossy railway paint: vertex-coloured physical material with a procedural clearcoat shader
// (fresnel sheen + rain/grime streaks along the lower body, wetter when the weather is rainy).
function makePaintMaterial() {
  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.44,
    metalness: 0.1,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
  });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWet = TRAIN_ENV.uWet;
    shader.uniforms.uSkyTop = TRAIN_ENV.uSkyTop;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjPos = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vObjPos;
        uniform float uWet;
        uniform vec3 uSkyTop;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          // dark grime creeping up from the underframe + vertical rain streaks
          float low = smoothstep(2.05, 0.85, vObjPos.y);
          float streak = 0.5 + 0.5 * sin(vObjPos.z * 2.9 + sin(vObjPos.x * 9.0) * 1.7);
          float grime = low * 0.2 + smoothstep(2.9, 1.2, vObjPos.y) * streak * (0.05 + uWet * 0.1);
          diffuseColor.rgb *= 1.0 - grime;
        }`)
      .replace('#include <opaque_fragment>', `{
          // cool sky-coloured fresnel rim, stronger when the body is wet
          vec3 vn = normalize(vNormal);
          vec3 vv = normalize(vViewPosition);
          float fres = pow(1.0 - clamp(dot(vn, vv), 0.0, 1.0), 3.0);
          outgoingLight += mix(vec3(0.45, 0.58, 0.78), uSkyTop, 0.35) * fres * (0.22 + uWet * 0.32);
        }
        #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'rzd-train-paint-v1';
  return mat;
}

// Reflective glazing: reflects the procedural sky gradient and sun/specular with fresnel,
// plus a warm interior glow at night.
function makeGlassMaterial() {
  return new THREE.ShaderMaterial({
    fog: true,
    uniforms: {
      uSunDir: TRAIN_ENV.uSunDir,
      uSunColor: TRAIN_ENV.uSunColor,
      uSkyTop: TRAIN_ENV.uSkyTop,
      uSkyHor: TRAIN_ENV.uSkyHor,
      uNight: TRAIN_ENV.uNight,
      fogColor: { value: new THREE.Color(0x9aa6b0) },
      fogDensity: { value: 0.0001 },
      fogNear: { value: 1 },
      fogFar: { value: 1000 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying float vFogDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = mat3(modelMatrix) * normal;
        vec4 mv = viewMatrix * wp;
        vFogDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying float vFogDepth;
      uniform vec3 uSunDir, uSunColor, uSkyTop, uSkyHor;
      uniform float uNight;
      uniform vec3 fogColor;
      uniform float fogDensity, fogNear, fogFar;
      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        if (dot(N, V) < 0.0) N = -N;
        vec3 R = reflect(-V, N);
        float up = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 sky = mix(uSkyHor, uSkyTop, pow(up, 0.65));
        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
        float spec = pow(max(dot(R, normalize(uSunDir)), 0.0), 180.0) * 3.0;
        vec3 col = mix(vec3(0.016, 0.03, 0.045), sky, 0.26 + fres * 0.6);
        col += uSunColor * spec;
        col += vec3(1.0, 0.72, 0.4) * uNight * (0.08 + fres * 0.3);
        #ifdef USE_FOG
          #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
          #else
            float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
          #endif
          col = mix(col, fogColor, fogFactor);
        #endif
        gl_FragColor = vec4(col, 0.8 + fres * 0.2);
      }`,
  });
}

export const MAT = {
  body: makePaintMaterial(),
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.06 }),
  glass: makeGlassMaterial(),
  darkGlass: new THREE.MeshStandardMaterial({ color: 0x060d14, roughness: 0.12, metalness: 0.7 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.5, metalness: 0.8 }),
  wheel: new THREE.MeshStandardMaterial({ color: 0x24282c, roughness: 0.62, metalness: 0.55 }),
  rail: new THREE.MeshStandardMaterial({ color: 0x9aa3ad, roughness: 0.28, metalness: 0.92 }),
  lamp: new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0xfff2c0, emissiveIntensity: 3 }),
  redLamp: new THREE.MeshStandardMaterial({ color: 0x3a0707, emissive: 0xff1a1a, emissiveIntensity: 0.4 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0x9b9b96, roughness: 0.95, metalness: 0 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 0.9 }),
};

export class PartBuilder {
  constructor() { this.geos = []; }

  add(geo, color, matrix) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (matrix) g.applyMatrix4(matrix);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    if (typeof color === 'function') {
      // Per-vertex procedural paint: colour may vary across the surface (stripes, noses, roofs).
      const p = g.attributes.position;
      for (let i = 0; i < n; i++) {
        const c = color(p.getX(i), p.getY(i), p.getZ(i));
        _color.set(c);
        arr[i * 3] = _color.r; arr[i * 3 + 1] = _color.g; arr[i * 3 + 2] = _color.b;
      }
    } else {
      _color.set(color);
      for (let i = 0; i < n; i++) { arr[i * 3] = _color.r; arr[i * 3 + 1] = _color.g; arr[i * 3 + 2] = _color.b; }
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    g.deleteAttribute('uv'); g.deleteAttribute('uv1'); g.deleteAttribute('tangent');
    this.geos.push(g);
    return this;
  }

  // Loft a closed cross-section [[x,y],...] along Z through a list of stations. Each station
  // is { z, sx, sy, dy } — scaling lets us sculpt rounded noses, raked cab fronts and tails.
  // A colour function (x,y,z) paints stripes / ends directly into vertex colours.
  loft(section, stations, color, baseY = 1.1) {
    const n = section.length;
    const m = stations.length;
    const pos = [];
    const idx = [];
    for (let j = 0; j < m; j++) {
      const st = stations[j];
      const sx = st.sx ?? 1, sy = st.sy ?? 1, dy = st.dy ?? 0;
      for (let i = 0; i < n; i++) {
        const [x, y] = section[i];
        pos.push(x * sx, baseY + (y - baseY) * sy + dy, st.z);
      }
    }
    for (let j = 0; j < m - 1; j++) {
      for (let i = 0; i < n; i++) {
        const a = j * n + i, b = j * n + (i + 1) % n;
        const c = (j + 1) * n + i, d = (j + 1) * n + (i + 1) % n;
        idx.push(a, b, c, b, d, c);
      }
    }
    // end caps (fan around the centroid of each end ring)
    for (const end of [0, m - 1]) {
      let cx = 0, cy = 0;
      for (let i = 0; i < n; i++) { cx += pos[(end * n + i) * 3]; cy += pos[(end * n + i) * 3 + 1]; }
      cx /= n; cy /= n;
      const ci = pos.length / 3;
      pos.push(cx, cy, stations[end].z);
      for (let i = 0; i < n; i++) {
        const a = end * n + i, b = end * n + (i + 1) % n;
        if (end === 0) idx.push(ci, b, a);
        else idx.push(ci, a, b);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    // Weld normals across the caps/rim for smooth shading, then hand off the indexed -> non-indexed
    // conversion to add() with our procedural colour function.
    if (g.index && g.attributes.normal) {
      // toNonIndexed in add() preserves the computed smooth normals.
    }
    return this.add(g, color);
  }

  // Rounded body cross-section with a soft roof arc. Returns points ordered around the loop.
  static bodySection(w, yBottom = 1.08, ySide = 3.45, yTop = 4.26, shoulder = 0.55) {
    const hw = w / 2;
    const pts = [];
    pts.push([hw * 0.94, yBottom]);
    pts.push([hw, yBottom + 0.25]);
    pts.push([hw, ySide]);
    // roof shoulder arcs over to the crown
    const steps = 6;
    for (let i = 1; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 0.5;
      const x = hw * (1 - Math.pow(Math.sin(a), 1.35) * 0.94);
      const y = ySide + (yTop - ySide) * Math.pow(Math.sin(a), 0.85);
      pts.push([x, y]);
    }
    // mirror down the other side (skip the crown duplicate)
    for (let i = pts.length - 2; i >= 0; i--) pts.push([-pts[i][0], pts[i][1]]);
    return pts;
  }

  _mat(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    _e.set(rx, ry, rz);
    _q.setFromEuler(_e);
    _v.set(x, y, z);
    return _m.compose(_v, _q, _s);
  }

  box(w, h, d, x, y, z, color, rx = 0, ry = 0, rz = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    return this.add(g, color, this._mat(x, y, z, rx, ry, rz));
  }

  cyl(rt, rb, h, seg, x, y, z, color, rx = 0, ry = 0, rz = 0, open = false) {
    const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
    return this.add(g, color, this._mat(x, y, z, rx, ry, rz));
  }

  sphere(r, x, y, z, color, sx = 1, sy = 1, sz = 1, seg = 10) {
    const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 2));
    g.scale(sx, sy, sz);
    return this.add(g, color, this._mat(x, y, z));
  }

  // Extrude a side profile [[z,y],...] along X (width). Great for locomotive bodies.
  profile(points, width, color, x = 0, y = 0, z = 0, ry = 0) {
    const n = points.length;
    const pos = [];
    const half = width / 2;
    // side caps (fan) + rim
    const push = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
      pos.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    };
    // perimeter quads
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const z1 = points[i][0], y1 = points[i][1];
      const z2 = points[j][0], y2 = points[j][1];
      push(-half, y1, z1, half, y2, z2, half, y1, z1);
      push(-half, y1, z1, -half, y2, z2, half, y2, z2);
    }
    // caps
    for (let i = 1; i < n - 1; i++) {
      const z1 = points[i][0], y1 = points[i][1];
      const z2 = points[i + 1][0], y2 = points[i + 1][1];
      push(-half, points[0][1], points[0][0], -half, y2, z2, -half, y1, z1);
      push(half, points[0][1], points[0][0], half, y1, z1, half, y2, z2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    return this.add(g, color, this._mat(x, y, z, 0, ry, 0));
  }

  // A rounded roof arc profile helper
  static roofProfile(z0, z1, yTop, yRoof, r = 1.5) {
    const pts = [];
    const arcN = 7;
    pts.push([z0, yTop]);
    for (let i = 0; i <= arcN; i++) {
      const a = (i / arcN) * Math.PI;
      pts.push([z0 + (z1 - z0) * 0.0, yTop]); // placeholder (not used)
    }
    pts.length = 0;
    pts.push([z0, yTop]);
    // front cap arc across the top (in z-y side view we just chamfer the ends)
    pts.push([z0, yRoof - r * 0.3]);
    pts.push([z0 + r * 0.5, yRoof]);
    pts.push([z1 - r * 0.5, yRoof]);
    pts.push([z1, yRoof - r * 0.3]);
    pts.push([z1, yTop]);
    return pts;
  }

  build(material = MAT.body, shadows = false) {
    if (!this.geos.length) return null;
    const merged = mergeGeometries(this.geos, false);
    for (const g of this.geos) g.dispose();
    this.geos = [];
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = shadows;
    mesh.receiveShadow = shadows;
    return mesh;
  }
}

export function makeWheelGeometry(radius = 0.46, width = 0.14) {
  const parts = [];
  const tire = new THREE.CylinderGeometry(radius, radius, width, 18, 1);
  tire.rotateZ(Math.PI / 2);
  parts.push(tire);
  const flange = new THREE.CylinderGeometry(radius + 0.045, radius + 0.045, 0.035, 18, 1);
  flange.rotateZ(Math.PI / 2);
  flange.translate(width / 2, 0, 0);
  parts.push(flange);
  const hub = new THREE.CylinderGeometry(radius * 0.36, radius * 0.36, width + 0.03, 10, 1);
  hub.rotateZ(Math.PI / 2);
  parts.push(hub);
  const merged = mergeGeometries(parts.map(p => p.toNonIndexed()), false);
  for (const p of parts) p.dispose();
  return merged;
}

export const WHEEL_GEO = makeWheelGeometry(0.46, 0.13);

// Pantograph: group with articulated arms, setRaise(0..1)
export function makePantograph(color = 0x2b3036, scale = 1) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.6 });
  const insulatorMat = new THREE.MeshStandardMaterial({ color: 0x6b5b4b, roughness: 0.8 });

  for (const x of [-0.62, 0.62]) {
    for (const z of [-0.55, 0.55]) {
      const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.3, 8), insulatorMat);
      ins.position.set(x, 0.15, z);
      g.add(ins);
    }
  }
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 1.3), mat);
  base.position.y = 0.32;
  g.add(base);

  const lower = new THREE.Group();
  lower.position.y = 0.34;
  g.add(lower);
  for (const x of [-0.55, 0.55]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.55 * scale, 0.07), mat);
    arm.position.set(x, 0.75 * scale, 0.18);
    arm.rotation.x = -0.32;
    lower.add(arm);
  }
  const upper = new THREE.Group();
  upper.position.set(0, 1.42 * scale, -0.36);
  lower.add(upper);
  for (const x of [-0.55, 0.55]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.3 * scale, 0.055), mat);
    arm.position.set(x, 0.62 * scale, -0.12);
    arm.rotation.x = 0.42;
    upper.add(arm);
  }
  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.05, 0.16), new THREE.MeshStandardMaterial({ color: 0x8a8f94, metalness: 0.9, roughness: 0.3 }));
  strip.position.set(0, 1.25 * scale, -0.55);
  upper.add(strip);
  const horn = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.03, 0.06), mat);
  horn.position.set(0, 1.32 * scale, -0.55);
  upper.add(horn);

  g.userData.setRaise = (t) => {
    const r = 0.04 + t * 0.96;
    lower.rotation.x = -0.32 + r * 0.42;
    lower.scale.y = 0.35 + r * 0.65;
    upper.rotation.x = 0.42 - r * 0.36;
    upper.scale.y = 0.35 + r * 0.65;
  };
  g.userData.setRaise(0);
  return g;
}

export function makeBogie(builder, z, wheelRadius = 0.46, axles = [-1.9, 0, 1.9], dark = 0x23272b) {
  builder.box(2.3, 0.42, 3.1, 0, 0.78, z, dark);
  builder.box(2.5, 0.2, 0.6, 0, 0.95, z - 0.9, 0x1b1f23);
  builder.box(2.5, 0.2, 0.6, 0, 0.95, z + 0.9, 0x1b1f23);
  for (const ax of axles) {
    builder.cyl(0.09, 0.09, 1.9, 6, 0, wheelRadius, z + ax, 0x30363c, 0, 0, Math.PI / 2);
    builder.box(0.28, 0.42, 0.5, -0.98, wheelRadius + 0.22, z + ax, dark);
    builder.box(0.28, 0.42, 0.5, 0.98, wheelRadius + 0.22, z + ax, dark);
  }
}

export function addHeadlight(group, x, y, z, color = 0xfff4cf, radius = 0.16) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xfffbe8, emissive: color, emissiveIntensity: 2.6 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.08, 12), mat);
  m.rotation.x = Math.PI / 2;
  m.position.set(x, y, z);
  group.add(m);
  return m;
}

export function createWheelSet(wheelRadius = 0.46) {
  return { wheelRadius, data: [] };
}

// ---------------------------------------------------------------------------
// Texture decals (RZD branding, locomotive/car numbers). Drawn to canvas so the
// game stays fully self-contained with no external image assets.
// ---------------------------------------------------------------------------
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function makeTextDecal(text, opts = {}) {
  const { color = '#e01b24', font = 'italic 900 150px Arial', w = 512, h = 256, size = 1.6, italic = 0.18 } = opts;
  const tex = canvasTexture(w, h, (ctx) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.transform(1, 0, -italic, 1, 0, 0);
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 8);
    ctx.restore();
  });
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: true });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size * (h / w)), mat);
  mesh.renderOrder = 2;
  return mesh;
}

export function makeRzdLogo(size = 2.5) {
  const tex = canvasTexture(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2 - 4);
    ctx.transform(1, 0, -0.2, 1, 0, 0);
    ctx.fillStyle = '#e3222b';
    ctx.font = 'italic 900 150px Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('РЖД', 0, 0);
    // signature sweeping underline of the RZD mark
    ctx.beginPath();
    ctx.moveTo(-196, 78);
    ctx.bezierCurveTo(-70, 52, 80, 52, 198, 22);
    ctx.lineTo(198, 44);
    ctx.bezierCurveTo(80, 76, -70, 84, -196, 104);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: true });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size * 0.5), mat);
  mesh.renderOrder = 2;
  return mesh;
}

export function addWheel(set, x, y, z) {
  set.data.push({ x, y, z });
}
