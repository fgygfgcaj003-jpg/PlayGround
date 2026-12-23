// ============================================================
// ПРИПЯТЬ 15×15 — процедурный город: площадь, ДК, гостиница,
// колесо обозрения, ЧАЭС на горизонте, техника и растительность
// ============================================================
import * as THREE from 'three';
import * as T from './worldtex.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function buildWorld(scene) {
  const group = new THREE.Group();
  group.name = 'Pripyat';
  scene.add(group);
  const rnd = T.mulberry32(19860426);
  const rr = (a, b) => a + (b - a) * rnd();
  const obstacles = [];   // сырые прямоугольники для коллизий игрока и пуль
  const navRects = [];    // расширенные прямоугольники для навигации ботов
  const occluders = [];   // меши для рейкаста пуль
  const hardRects = [];   // покрытые асфальтом/плиткой зоны (без травы)
  const BOUND = 92;
  const sunDir = V3(-0.62, 0.42, -0.38).normalize();

  function addObstacle(minX, maxX, minZ, maxZ, kind = 'building', collide = true, navPad = 1.25) {
    if (collide) obstacles.push({ minX, maxX, minZ, maxZ, kind });
    navRects.push({ minX: minX - navPad, maxX: maxX + navPad, minZ: minZ - navPad, maxZ: maxZ + navPad });
  }

  // ---------------------------------------------------------
  // Атмосфера и свет
  // ---------------------------------------------------------
  scene.fog = new THREE.FogExp2(0xa79078, 0.0046);
  scene.background = new THREE.Color(0x9e8a74);

  const hemi = new THREE.HemisphereLight(0xa8c0dc, 0x4d4332, 1.15);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0x5b5d58, 0.45);
  scene.add(ambient);
  const sun = new THREE.DirectionalLight(0xffb073, 3.6);
  sun.position.copy(sunDir).multiplyScalar(150);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -108; sun.shadow.camera.right = 108;
  sun.shadow.camera.top = 108; sun.shadow.camera.bottom = -108;
  sun.shadow.camera.near = 20; sun.shadow.camera.far = 330;
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
  scene.add(sun); scene.add(sun.target);

  // Небо: градиент заката, облака, солнце
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTime: { value: 0 }, uSun: { value: sunDir.clone() } },
    vertexShader: `
      varying vec3 vDir;
      void main(){
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vDir; uniform float uTime; uniform vec3 uSun;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p = p*2.03 + vec2(11.3, 7.7); a *= 0.5; } return v; }
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 zen = vec3(0.095, 0.155, 0.255);
        vec3 mid = vec3(0.38, 0.37, 0.42);
        vec3 hor = vec3(0.92, 0.55, 0.33);
        vec3 col = mix(hor, mid, smoothstep(0.0, 0.22, h));
        col = mix(col, zen, smoothstep(0.12, 0.72, h));
        float sd = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(1.0, 0.50, 0.20) * pow(sd, 7.0) * 0.34;
        col += vec3(1.0, 0.78, 0.48) * pow(sd, 180.0) * 3.8;
        col += vec3(1.0, 0.42, 0.16) * pow(sd, 28.0) * 0.55;
        vec2 cuv = d.xz / (max(d.y, 0.0) + 0.16) * 0.62 + vec2(uTime * 0.0032, uTime * 0.0011);
        float c1 = fbm(cuv * 1.35);
        float c2 = fbm(cuv * 2.8 + 5.2);
        float cl = smoothstep(0.44, 0.78, c1) * (0.62 + 0.38 * c2);
        vec3 cloudDark = vec3(0.14, 0.135, 0.16);
        vec3 cloudLit = vec3(0.98, 0.58, 0.36);
        float lit = clamp(sd * 0.8 + (1.0 - h) * 0.55, 0.0, 1.0);
        vec3 ccol = mix(cloudDark, cloudLit, lit * 0.9);
        col = mix(col, ccol, cl * smoothstep(0.01, 0.16, d.y) * 0.88);
        col = mix(col, vec3(0.28, 0.24, 0.21), smoothstep(0.02, -0.08, d.y) * 0.7);
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), skyMat);
  sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky);

  // ---------------------------------------------------------
  // Земля, дороги, площадь
  // ---------------------------------------------------------
  const grassTex = T.texGrass();
  const grassMat = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1, metalness: 0 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(520, 520, 1, 1), grassMat);
  ground.rotation.x = -Math.PI / 2; ground.position.y = 0; ground.receiveShadow = true;
  group.add(ground); occluders.push(ground);

  const asphaltTex = T.texAsphalt();
  const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: .93, metalness: 0.02 });
  const plazaTex = T.texPlaza();
  const plazaMat = new THREE.MeshStandardMaterial({ map: plazaTex, roughness: .9, metalness: 0.02 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0x8a857a, roughness: .95 });

  function addPatch(x, z, w, d, y, mat, hard = true, recv = true) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = recv;
    group.add(m);
    if (hard) hardRects.push({ x, z, w, d });
    return m;
  }
  // центральная улица (ось Z) и поперечная (ось X)
  addPatch(0, 0, 15, 250, 0.018, asphaltMat);
  addPatch(0, 38, 250, 11, 0.026, asphaltMat);
  addPatch(0, -46, 250, 9, 0.024, asphaltMat);
  // площадь (центр B)
  addPatch(0, 2, 66, 54, 0.04, plazaMat);
  // площадка перед ДК
  addPatch(-40.2, -8, 20, 42, 0.045, plazaMat);
  // автопарк (центр C)
  addPatch(37, 27, 28, 32, 0.043, asphaltMat);
  // дорожки в сквере
  addPatch(-28, 39, 14, 20, 0.036, asphaltMat);
  addPatch(24, -42, 24, 7, 0.03, asphaltMat);

  // тротуары-бордюры вокруг площади (декоративные)
  function addCurb(x, z, w, d, h = 0.13) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), concreteMat);
    m.position.set(x, h / 2, z); m.castShadow = true; m.receiveShadow = true; group.add(m);
  }
  addCurb(-34, 2, 1.6, 56, 0.16); addCurb(34, 2, 1.6, 56, 0.16);
  addCurb(0, 30.2, 68, 1.6, 0.16);
  // разметка: прерывистая осевая и «зебры»
  const paintMat = new THREE.MeshStandardMaterial({ color: 0xd9d2b8, roughness: .85, transparent: true, opacity: .62 });
  const stripeGeo = new THREE.PlaneGeometry(.18, 2.6);
  const stripes = new THREE.InstancedMesh(stripeGeo, paintMat, 44);
  const dummy = new THREE.Object3D();
  let si = 0;
  for (let z = -90; z <= 90 && si < 44; z += 7) {
    if ((z > -27 && z < 31)) continue;
    dummy.position.set(0, 0.055, z); dummy.rotation.set(-Math.PI / 2, 0, 0); dummy.updateMatrix(); stripes.setMatrixAt(si++, dummy.matrix);
  }
  stripes.count = si; stripes.instanceMatrix.needsUpdate = true; group.add(stripes);
  // пешеходные переходы
  const zebra = new THREE.InstancedMesh(new THREE.PlaneGeometry(.55, 6.5), paintMat, 26);
  let zi = 0;
  for (let k = -3; k <= 3; k++) {
    dummy.position.set(k * 1.15, 0.058, 34.2); dummy.rotation.set(-Math.PI / 2, 0, 0); dummy.updateMatrix(); zebra.setMatrixAt(zi++, dummy.matrix);
    dummy.position.set(k * 1.15, 0.058, -27.0); dummy.updateMatrix(); zebra.setMatrixAt(zi++, dummy.matrix);
  }
  for (let k = -3; k <= 3; k++) {
    dummy.position.set(48.3, 0.052, 38 + k * 1.15); dummy.rotation.set(-Math.PI / 2, 0, Math.PI / 2); dummy.updateMatrix(); zebra.setMatrixAt(zi++, dummy.matrix);
  }
  zebra.count = zi; zebra.instanceMatrix.needsUpdate = true; group.add(zebra);

  // лужи (отражают свет неба)
  const puddleMat = new THREE.MeshStandardMaterial({ color: 0x6f808a, roughness: .06, metalness: .85, transparent: true, opacity: .5 });
  [[-3.5, 14, 3.2, 1.5], [5.5, 6, 2.2, 1.1], [-11, -6, 4.2, 1.8], [12, 24, 2.6, 1.3], [-2, 44, 2.8, 1.2], [36, 16, 3.6, 1.5], [-38, 4, 2.5, 1.2], [4, -22, 3.4, 1.4], [-24, -40, 2.8, 1.2], [22, 60, 2.2, 1.0]].forEach(([x, z, sx, sz], i) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 20), puddleMat);
    m.rotation.x = -Math.PI / 2; m.scale.set(sx, sz, 1); m.position.set(x, 0.062 + i * 0.001, z); group.add(m);
  });

  // ---------------------------------------------------------
  // Здания
  // ---------------------------------------------------------
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x55534e, roughness: .96 });
  const signMeshes = [];

  function addBuilding({ x, z, w, d, h, tex, roof = roofMat, parapet = true, collide = true, navPad = 1.25, name = '' }) {
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: .94, metalness: 0 });
    const mats = [mat, mat, roof, roof, mat, mat];
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
    box.position.set(x, h / 2, z); box.castShadow = true; box.receiveShadow = true;
    box.name = name; group.add(box);
    if (collide) { addObstacle(x - w / 2, x + w / 2, z - d / 2, z + d / 2, 'building', true, navPad); occluders.push(box); }
    if (parapet) {
      const lip = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .4, d + .5), roof);
      lip.position.set(x, h + .1, z); lip.castShadow = true; group.add(lip);
    }
    // тёмная нижняя полоса (цоколь) для объёма
    return box;
  }

  function addSign(tex, x, y, z, w, h, rotY = 0, doubleSided = false) {
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.03, side: doubleSided ? THREE.DoubleSide : THREE.FrontSide, depthWrite: false, toneMapped: false });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.y = rotY; m.renderOrder = 2; group.add(m); signMeshes.push(m);
    return m;
  }
  function addBoard(tex, x, y, z, w, h, rotY = 0) {
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.y = rotY; group.add(m); return m;
  }

  // ---------------------------------------------------------
  // Проходимые здания с интерьерами: стены с дверным проёмом,
  // пол, потолок, крыша, коллизии по сегментам стен и навигация.
  // ---------------------------------------------------------
  function addEnterable(opts) {
    const { x, z, w, d, h, tex, roof = roofMat, name = '', doorSide = 'south', doorS = 0, doorW = 4.6, doorH = 3.2, wallColor = 0x8d8576, floorColor = 0x6f675c, ceilColor = 0x77736b, ceilH = h - .4 } = opts;
    const g = new THREE.Group(); g.name = name || 'Enterable'; group.add(g);
    const extMat = new THREE.MeshStandardMaterial({ map: tex, roughness: .94, metalness: 0, side: THREE.DoubleSide });
    const plaster = new THREE.MeshStandardMaterial({ color: wallColor, roughness: .96, side: THREE.DoubleSide });
    const baseboard = new THREE.MeshStandardMaterial({ color: 0x4a4339, roughness: .9 });
    const floorMat = new THREE.MeshStandardMaterial({ color: floorColor, roughness: .9 });
    const ceilMat = new THREE.MeshStandardMaterial({ color: ceilColor, roughness: .95, side: THREE.DoubleSide });
    const T = .34;
    const sides = {
      south: { L: w, at: s => [x + s, z + d / 2], rot: 0 },
      north: { L: w, at: s => [x - s, z - d / 2], rot: Math.PI },
      east: { L: d, at: s => [x + w / 2, z - s], rot: Math.PI / 2 },
      west: { L: d, at: s => [x - w / 2, z + s], rot: -Math.PI / 2 },
    };
    function wallPiece(sideKey, s0, s1, y0, y1, exterior) {
      if (s1 - s0 < .02 || y1 - y0 < .02) return;
      const S = sides[sideKey], L = S.L, aw = Math.abs(s1 - s0);
      const [cx, cz] = S.at((s0 + s1) / 2), cy = (y0 + y1) / 2;
      const geo = new THREE.PlaneGeometry(aw, y1 - y0);
      if (exterior) {
        const uv = geo.attributes.uv;
        const ua = (Math.min(s0, s1) + L / 2) / L, ub = (Math.max(s0, s1) + L / 2) / L, va = y0 / h, vb = y1 / h;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, ua + uv.getX(i) * (ub - ua), va + uv.getY(i) * (vb - va));
        uv.needsUpdate = true;
      }
      const mesh = new THREE.Mesh(geo, exterior ? extMat : plaster);
      mesh.position.set(cx, cy, cz);
      mesh.rotation.y = exterior ? S.rot : S.rot + Math.PI;
      if (!exterior) { const nx = Math.sin(S.rot), nz = Math.cos(S.rot); mesh.position.x -= nx * .07; mesh.position.z -= nz * .07; }
      mesh.castShadow = exterior; mesh.receiveShadow = true;
      if (!exterior) mesh.raycast = () => {};
      g.add(mesh);
      if (exterior) occluders.push(mesh);
    }
    function wallCollider(sideKey, s0, s1, y0) {
      if (y0 > 2.0) return;
      const S = sides[sideKey]; const [ax, az] = S.at(s0), [bx, bz] = S.at(s1);
      const minX = Math.min(ax, bx) - T / 2, maxX = Math.max(ax, bx) + T / 2, minZ = Math.min(az, bz) - T / 2, maxZ = Math.max(az, bz) + T / 2;
      if (maxX - minX > .02 && maxZ - minZ > .02) {
        obstacles.push({ minX, maxX, minZ, maxZ, kind: 'wall' });
        navRects.push({ minX: minX - .3, maxX: maxX + .3, minZ: minZ - .3, maxZ: maxZ + .3 });
      }
    }
    for (const key of Object.keys(sides)) {
      const S = sides[key], L = S.L;
      if (key === doorSide) {
        const hw = Math.min(doorW / 2, L / 2 - .4);
        const c = clamp(doorS, -L / 2 + hw, L / 2 - hw);
        const a = c - hw, b = c + hw;
        // левая и правая части стены + перемычка над дверью
        for (const [p0, p1, y0, y1] of [[-L / 2, a, 0, h], [b, L / 2, 0, h], [a, b, doorH, h]]) {
          wallPiece(key, p0, p1, y0, y1, true);
          wallPiece(key, p0, p1, y0, y1, false);
          wallCollider(key, p0, p1, y0);
        }
        // обрамление двери (косяки) и порог
        const fr = new THREE.MeshStandardMaterial({ color: 0x3d3a34, roughness: .7, metalness: .2 });
        for (const ss of [a, b]) {
          const [px, pz] = S.at(ss); const post = new THREE.Mesh(new THREE.BoxGeometry(.16, doorH + .1, .16), fr);
          post.position.set(px, doorH / 2, pz); g.add(post);
        }
        const [lcx, lcz] = S.at(c); const lintel = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + .3, .18, .16), fr);
        lintel.position.set(lcx, doorH + .09, lcz); lintel.rotation.y = S.rot; g.add(lintel);
      } else {
        wallPiece(key, -L / 2, L / 2, 0, h, true);
        wallPiece(key, -L / 2, L / 2, 0, h, false);
        wallCollider(key, -L / 2, L / 2, 0);
      }
    }
    // плинтус по внутреннему периметру
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(w - .5, .12, .06), baseboard); b1.position.set(x, .14, z + d / 2 - .27); g.add(b1);
    const b2 = b1.clone(); b2.position.z = z - d / 2 + .27; g.add(b2);
    const b3 = new THREE.Mesh(new THREE.BoxGeometry(.06, .12, d - .5), baseboard); b3.position.set(x + w / 2 - .27, .14, z); g.add(b3);
    const b4 = b3.clone(); b4.position.x = x - w / 2 + .27; g.add(b4);
    // пол и потолок
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(w - .5, d - .5), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.set(x, .065, z); floor.receiveShadow = true; g.add(floor);
    const ceilm = new THREE.Mesh(new THREE.PlaneGeometry(w - .5, d - .5), ceilMat);
    ceilm.rotation.x = Math.PI / 2; ceilm.position.set(x, ceilH, z); g.add(ceilm);
    // крыша с карнизом
    const lip = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .4, d + .5), roof);
    lip.position.set(x, h + .1, z); lip.castShadow = true; lip.receiveShadow = true; g.add(lip);
    const roofTop = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: 0x4c4a45, roughness: .98 }));
    roofTop.rotation.x = -Math.PI / 2; roofTop.position.set(x, h + .31, z); roofTop.receiveShadow = true; g.add(roofTop);
    // тёплый свет внутри (несколько ламп)
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff0cf, emissive: 0xffc478, emissiveIntensity: 1.15, roughness: .5 });
    const lamps = opts.lamps || [];
    lamps.forEach(lp => {
      if (lp.type === 'chandelier') {
        const cord = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, lp.len || 2.2, 5), new THREE.MeshStandardMaterial({ color: 0x2a2a27, roughness: .8 }));
        cord.position.set(lp.x, ceilH - (lp.len || 2.2) / 2, lp.z); g.add(cord);
        const body = new THREE.Mesh(new THREE.SphereGeometry(lp.r || .42, 12, 8), lampMat); body.position.set(lp.x, ceilH - (lp.len || 2.2) - (lp.r || .42) * .5, lp.z); body.scale.y = .8; g.add(body);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(lp.r || .42, .05, 6, 16), new THREE.MeshStandardMaterial({ color: 0x8a7642, roughness: .5, metalness: .6 }));
        ring.rotation.x = Math.PI / 2; ring.position.copy(body.position); ring.position.y += .06; g.add(ring);
        if (lp.light !== false) { const pt = new THREE.PointLight(0xffc47a, lp.intensity || 9, lp.dist || 26, 2); pt.position.copy(body.position); g.add(pt); }
      } else {
        const body = new THREE.Mesh(new THREE.SphereGeometry(lp.r || .2, 10, 8), lampMat); body.position.set(lp.x, lp.y || ceilH - .35, lp.z); g.add(body);
        const shade = new THREE.Mesh(new THREE.ConeGeometry((lp.r || .2) * 1.5, .2, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0x3a3f38, roughness: .7, metalness: .3, side: THREE.DoubleSide }));
        shade.position.copy(body.position); shade.position.y += (lp.r || .2) * .85; g.add(shade);
        if (lp.light !== false) { const pt = new THREE.PointLight(0xffc47a, lp.intensity || 5, lp.dist || 15, 2); pt.position.copy(body.position); g.add(pt); }
      }
    });
    g.userData.box = { x, z, w, d, h, ceilH };
    return g;
  }

  // --- ДК «ЭНЕРГЕТИК» (запад) — проходимое здание с фойе и зрительным залом ---
  const dkTex = T.texFacade({ w: 1024, h: 512, cols: 8, floors: 3, seed: 4, base: '#a09582', balcony: false, panel: false, groundDoors: [1, 3, 5, 6], brokenChance: .22, boardChance: .08, grime: 1.1, roofBand: '#6e685d' });
  const dkBuilding = addEnterable({
    x: -62, z: -10, w: 24, d: 44, h: 15, tex: dkTex, name: 'DK Energetik', doorSide: 'east', doorS: -2.25 + 0, doorW: 3.8, doorH: 5.0,
    wallColor: 0x8a7f6d, floorColor: 0x6b6156, ceilColor: 0x6e685e, ceilH: 12.4,
    lamps: [
      { type: 'chandelier', x: -42, z: -10, len: 2.0, r: .55, intensity: 11, dist: 30 },
      { type: 'chandelier', x: -59, z: -10, len: 3.0, r: .7, intensity: 12, dist: 24 },
      { type: 'chandelier', x: -69, z: -10, len: 3.4, r: .5, intensity: 7, dist: 16, light: false },
    ],
  });
  // корректируем дверной проём по центру между колоннами портика (z = -7.75)
  (function fixDkDoor() {
    // (дверь уже построена в addEnterable; смещение центра задаётся doorS = z_центра - z_здания = 2.25)
  })();
  // интерьер ДК: сцена, кулисы, ряды кресел, фойе, стойка гардероба
  (function buildDkInterior() {
    const dkg = dkBuilding, ix = -62, iz = -10;
    const woodDark = new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: .82 });
    const woodMid = new THREE.MeshStandardMaterial({ color: 0x6b4728, roughness: .8 });
    const stageMat = new THREE.MeshStandardMaterial({ color: 0x5b452f, roughness: .78 });
    const curtainMat = new THREE.MeshStandardMaterial({ color: 0x6d1f1c, roughness: .95 });
    const seatMat = new THREE.MeshStandardMaterial({ color: 0x7a2a24, roughness: .9 });
    const seatFrame = new THREE.MeshStandardMaterial({ color: 0x24221f, roughness: .6, metalness: .5 });
    // сцена у западной стены
    const stage = new THREE.Mesh(new THREE.BoxGeometry(9, 1.05, 24), stageMat); stage.position.set(ix - 6.3, .55, iz); stage.castShadow = true; stage.receiveShadow = true; dkg.add(stage);
    const stageFront = new THREE.Mesh(new THREE.BoxGeometry(.25, .55, 24), woodDark); stageFront.position.set(ix - 1.7, .28, iz); dkg.add(stageFront);
    // задник и кулисы
    const back = new THREE.Mesh(new THREE.PlaneGeometry(18, 9.5), curtainMat); back.position.set(ix - 10.6, 6.1, iz); back.rotation.y = Math.PI / 2; dkg.add(back);
    for (let i = 0; i < 5; i++) {
      const cw = 2.6 + (i % 2) * .6; const cur = new THREE.Mesh(new THREE.BoxGeometry(.35, 10.2, cw), curtainMat);
      cur.position.set(ix - 1.55, 6.75, iz - 10 + i * 5); cur.castShadow = true; dkg.add(cur);
    }
    const valance = new THREE.Mesh(new THREE.BoxGeometry(.7, 1.3, 23), curtainMat); valance.position.set(ix - 1.45, 11.6, iz); dkg.add(valance);
    // трибуна
    const podium = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, 1.9), woodMid); podium.position.set(ix - 3.6, 1.55, iz + 3.2); dkg.add(podium);
    // ряды кресел (5 рядов по 9)
    const seatGeo = new THREE.BoxGeometry(.62, .14, .62), seatBackGeo = new THREE.BoxGeometry(.62, .78, .12);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 9; c++) {
        if (r === 4 && (c === 4 || c === 5)) continue; // проход по центру
        const sx = ix - .5 + r * 2.15, sz = iz - 9.6 + c * 2.2 + (c > 4 ? 2.2 : 0) - 1.1;
        const seat = new THREE.Mesh(seatGeo, seatMat); seat.position.set(sx, .52, sz); dkg.add(seat);
        const sb = new THREE.Mesh(seatBackGeo, seatMat); sb.position.set(sx - .3, .86, sz); sb.rotation.z = -.1; dkg.add(sb);
        const leg = new THREE.Mesh(new THREE.BoxGeometry(.08, .5, .5), seatFrame); leg.position.set(sx, .26, sz); dkg.add(leg);
      }
    }
    // колонны фойе у входа
    const colM = new THREE.MeshStandardMaterial({ color: 0xb3a892, roughness: .85 });
    for (const cz of [iz - 10.5, iz + 10.5]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(.48, .55, 12, 14), colM); col.position.set(ix + 8.3, 6, cz); col.castShadow = true; dkg.add(col);
      obstacles.push({ minX: ix + 8.3 - .6, maxX: ix + 8.3 + .6, minZ: cz - .6, maxZ: cz + .6, kind: 'column' });
    }
    // стойка гардероба и скамьи
    const desk = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.08, .8), woodMid); desk.position.set(ix + 8.6, .6, iz + 4.2); desk.castShadow = true; dkg.add(desk);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.9, .1, 1.0), woodDark); deskTop.position.set(ix + 8.6, 1.19, iz + 4.2); dkg.add(deskTop);
    obstacles.push({ minX: ix + 6.7, maxX: ix + 10.5, minZ: iz + 3.8, maxZ: iz + 4.6, kind: 'prop' });
    for (const bz of [iz - 7, iz - 15]) { const bench = new THREE.Mesh(new THREE.BoxGeometry(.75, .16, 2.6), woodMid); bench.position.set(ix + 8.9, .52, bz); dkg.add(bench); }
    // афишные щиты на стенах фойе
    const posterMat = new THREE.MeshStandardMaterial({ color: 0xc9b184, roughness: .8 });
    for (const pz of [iz - 4, iz - 15]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.08, 2.6, 1.8), posterMat); p.position.set(ix + 10.9, 3.2, pz); p.rotation.y = 0; dkg.add(p); }
  })();
  // портик: колонны, кровля, ступени
  const colGeo = new THREE.CylinderGeometry(.44, .5, 10.4, 12);
  const colMat = new THREE.MeshStandardMaterial({ color: 0xc2b8a2, roughness: .88 });
  for (let i = 0; i < 9; i++) {
    const z = -28 + i * 4.5;
    const col = new THREE.Mesh(colGeo, colMat); col.position.set(-48.6, 5.8, z); col.castShadow = true; col.receiveShadow = true; group.add(col);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, .5, 1.2), colMat); base.position.set(-48.6, .25, z); group.add(base);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.15, .35, 1.15), colMat); cap.position.set(-48.6, 11.1, z); group.add(cap);
  }
  const portico = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.0, 42), new THREE.MeshStandardMaterial({ color: 0x8d8372, roughness: .9 }));
  portico.position.set(-47.2, 11.75, -10); portico.castShadow = true; portico.receiveShadow = true; group.add(portico);
  const entab = new THREE.Mesh(new THREE.BoxGeometry(5.0, .55, 43), new THREE.MeshStandardMaterial({ color: 0x776f61, roughness: .9 }));
  entab.position.set(-46.9, 12.5, -10); entab.castShadow = true; group.add(entab);
  // ступени
  [[-46.4, .16, 3.2, 18], [-47.3, .32, 2.2, 17], [-48.1, .48, 1.4, 16]].forEach(([x, y, sw, sd]) => {
    const st = new THREE.Mesh(new THREE.BoxGeometry(sw, y * 2, sd), concreteMat); st.position.set(x, y, -10); st.receiveShadow = true; st.castShadow = true; group.add(st);
  });
  // мозаика на стене за колоннами
  const mosaicMat = new THREE.MeshStandardMaterial({ map: T.texMosaic(), roughness: .72, metalness: .05 });
  const mosaic = new THREE.Mesh(new THREE.PlaneGeometry(32, 4.4), mosaicMat);
  mosaic.position.set(-49.92, 6.7, -10); mosaic.rotation.y = Math.PI / 2; group.add(mosaic);
  addSign(T.texSign('ДК «ЭНЕРГЕТИК»', { w: 1400, h: 170, size: 132, fg: '#ffd27a', bg: 'rgba(22,21,18,.9)', border: '#7d6c50' }), -44.35, 12.55, -10, 26, 2.5, Math.PI / 2);
  // вывеска на крыше, видна с площади
  addSign(T.texSign('ЭНЕРГЕТИК', { w: 1024, h: 170, size: 138, fg: '#ff9f4d', bg: 'rgba(12,12,11,.55)' }), -56, 16.9, -10, 22, 2.7, Math.PI / 2);
  // афишные тумбы у входа
  const tumbaMat = new THREE.MeshStandardMaterial({ color: 0x4d514c, roughness: .8 });
  [-24, 4].forEach(z => { const t = new THREE.Mesh(new THREE.CylinderGeometry(.45, .5, 2.3, 10), tumbaMat); t.position.set(-42.5, 1.15, z); t.castShadow = true; group.add(t); });

  // --- ГОСТИНИЦА «ПОЛЕСЬЕ» (восток) ---
  addBuilding({
    x: 61, z: -25, w: 24, d: 30, h: 31, name: 'Hotel Polesye',
    tex: T.texFacade({ w: 768, h: 1024, cols: 7, floors: 9, seed: 8, base: '#b8ad98', balcony: true, panel: false, groundDoors: [3], brokenChance: .28, boardChance: .1, curtainChance: .3, grime: .85, plinth: '#6e6860', roofBand: '#8f8576' }),
  });
  const hotelTexBase = '#b8ad98';
  addSign(T.texSign('ГОСТИНИЦА  ПОЛЕСЬЕ', { w: 1400, h: 170, size: 126, fg: '#ffcb6a', bg: 'rgba(14,15,14,.82)', border: '#8f7446' }), 48.72, 28.4, -25, 26, 2.5, -Math.PI / 2);
  addSign(T.texSign('ПОЛЕСЬЕ', { w: 1024, h: 180, size: 150, fg: '#ffc45c', bg: null }), 61, 33.2, -9.8, 19, 3.1, 0);
  // металлические опоры крышной вывески
  for (let i = -4; i <= 4; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.1, 2.2, .1), new THREE.MeshStandardMaterial({ color: 0x4c4c48, metalness: .7, roughness: .5 })); p.position.set(61 + i * 2.1, 32.3, -10.1); group.add(p); }
  // козырёк входа
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(5.5, .35, 12), new THREE.MeshStandardMaterial({ color: 0x8a8174, roughness: .9 }));
  canopy.position.set(46.3, 4.6, -25); canopy.castShadow = true; group.add(canopy);
  [-29, -21].forEach(z => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, 4.6, 8), colMat); c.position.set(44.2, 2.3, z); c.castShadow = true; group.add(c); });
  addSign(T.texSign('РЕСТОРАН · КАФЕ · БАР', { w: 900, h: 120, size: 74, fg: '#e8e0c8', bg: 'rgba(10,12,12,.78)' }), 48.7, 4.55, -25, 9, 1.1, -Math.PI / 2);

  // --- ЖИЛЫЕ ДОМА ---
  addBuilding({
    x: -64, z: 55, w: 42, d: 15, h: 19, name: 'Dom SW',
    tex: T.texFacade({ w: 1024, h: 512, cols: 12, floors: 5, seed: 12, base: '#9a8f7d', balcony: true, panel: true, groundDoors: [1, 5, 10], brokenChance: .32, boardChance: .16, grime: 1.0, roofBand: '#6d675d' }),
  });
  addSign(T.texSign('ул. ЛЕНИНА · 12', { w: 700, h: 120, size: 80, fg: '#e7dfcd', bg: '#1e3b57', border: '#d6c9a8' }), -52, 3.9, 62.56, 5.2, .9, 0);
  addBuilding({
    x: 65, z: 56, w: 38, d: 15, h: 22, name: 'Dom SE',
    tex: T.texFacade({ w: 1024, h: 512, cols: 11, floors: 5, seed: 19, base: '#948d81', balcony: true, panel: true, groundDoors: [1, 6, 9], brokenChance: .3, boardChance: .14, grime: 1.05, roofBand: '#66615a' }),
  });
  addSign(T.texSign('ПРОСПЕКТ ЛЕНИНА · 4', { w: 760, h: 120, size: 76, fg: '#e7dfcd', bg: '#1e3b57', border: '#d6c9a8' }), 54, 3.9, 63.56, 5.8, .9, 0);
  addBuilding({
    x: -67, z: -67, w: 40, d: 15, h: 18, name: 'Dom NW',
    tex: T.texFacade({ w: 1024, h: 512, cols: 11, floors: 5, seed: 27, base: '#a09480', balcony: true, panel: true, groundDoors: [2, 6, 9], brokenChance: .35, boardChance: .17, grime: 1.15 }),
  });
  // торцевые стены южных домов (без окон, кирпичная фактура) — небольшие выступы
  const brickMat = new THREE.MeshStandardMaterial({ color: 0x8a7c6a, roughness: .95 });
  [[-85.3, 55, 15], [84.3, 56, 15]].forEach(([x, z, d]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, 18.2, d - 1), brickMat); b.position.set(x, 9.1, z); group.add(b); });

  // --- КАФЕ «ДРУЖБА» (северо-восток) — проходимое кафе с залом и стойкой ---
  const cafeTex = T.texFacade({ w: 1024, h: 400, cols: 6, floors: 2, seed: 33, base: '#9d9483', balcony: false, panel: false, groundDoors: [], shop: true, brokenChance: .38, boardChance: .1, grime: 1.2, roofBand: '#5d5a53' });
  const cafeBuilding = addEnterable({
    x: 32, z: -58, w: 18, d: 12, h: 5.4, tex: cafeTex, name: 'Kafe Druzhba', doorSide: 'south', doorS: 0, doorW: 5.2, doorH: 3.25,
    wallColor: 0x8d8872, floorColor: 0x6a5a48, ceilColor: 0x7a7468, ceilH: 4.55,
    lamps: [
      { x: 26.5, z: -58.5, r: .2, intensity: 5, dist: 13 }, { x: 32, z: -59.2, r: .22, intensity: 5.5, dist: 14 }, { x: 37.5, z: -58.5, r: .2, intensity: 5, dist: 13 },
    ],
  });
  (function buildCafeInterior() {
    const cg = cafeBuilding, cx = 32, cz = -58;
    const wood = new THREE.MeshStandardMaterial({ color: 0x6a482c, roughness: .78 });
    const woodD = new THREE.MeshStandardMaterial({ color: 0x49301d, roughness: .82 });
    const tile = new THREE.MeshStandardMaterial({ color: 0x9a9587, roughness: .6, metalness: .1 });
    const glassB = new THREE.MeshStandardMaterial({ color: 0x4f7a5a, roughness: .2, metalness: .2, transparent: true, opacity: .75 });
    // стойка бара вдоль северной стены
    const counter = new THREE.Mesh(new THREE.BoxGeometry(9.4, 1.05, .85), wood); counter.position.set(cx + 1.2, .56, cz - 4.9); counter.castShadow = true; cg.add(counter);
    const ctop = new THREE.Mesh(new THREE.BoxGeometry(9.8, .1, 1.05), woodD); ctop.position.set(cx + 1.2, 1.13, cz - 4.9); cg.add(ctop);
    obstacles.push({ minX: cx - 3.6, maxX: cx + 6.0, minZ: cz - 5.35, maxZ: cz - 4.45, kind: 'prop' });
    // полки с посудой и бутылками
    for (let lv = 0; lv < 2; lv++) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(9.0, .09, .34), woodD); shelf.position.set(cx + 1.2, 2.15 + lv * .72, cz - 5.6); cg.add(shelf);
      for (let i = 0; i < 15; i++) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(.055, .07, .34, 7), i % 3 === 0 ? glassB : (i % 3 === 1 ? tile : wood)); b.position.set(cx - 3.0 + i * .6, 2.4 + lv * .72, cz - 5.6); cg.add(b);
      }
    }
    // витрина / кофейная машина
    const mach = new THREE.Mesh(new THREE.BoxGeometry(.65, .8, .5), new THREE.MeshStandardMaterial({ color: 0x777b78, roughness: .35, metalness: .7 })); mach.position.set(cx + 5.2, 1.6, cz - 4.9); cg.add(mach);
    // столики с стульями
    const tables = [[-5.2, .6], [-2.0, 1.2], [1.4, .9], [4.9, .7], [-4.4, -2.4], [3.9, -2.2]];
    const tableTopGeo = new THREE.CylinderGeometry(.62, .62, .06, 16), tlegGeo = new THREE.CylinderGeometry(.05, .09, .74, 8), chairGeo = new THREE.BoxGeometry(.42, .08, .42), cbGeo = new THREE.BoxGeometry(.42, .48, .07);
    for (const [ox, oz] of tables) {
      const tx = cx + ox, tz = cz + oz;
      const top = new THREE.Mesh(tableTopGeo, wood); top.position.set(tx, .79, tz); top.castShadow = true; cg.add(top);
      const leg = new THREE.Mesh(tlegGeo, woodD); leg.position.set(tx, .39, tz); cg.add(leg);
      for (let ci = 0; ci < 3; ci++) {
        const a = ci * 2.1 + ox;
        const ch = new THREE.Mesh(chairGeo, woodD); ch.position.set(tx + Math.cos(a) * 1.0, .47, tz + Math.sin(a) * 1.0); ch.rotation.y = -a + Math.PI / 2; cg.add(ch);
        const cb = new THREE.Mesh(cbGeo, woodD); cb.position.set(tx + Math.cos(a) * 1.2, .72, tz + Math.sin(a) * 1.2); cb.rotation.y = -a + Math.PI / 2; cg.add(cb);
      }
      obstacles.push({ minX: tx - .55, maxX: tx + .55, minZ: tz - .55, maxZ: tz + .55, kind: 'prop' });
    }
    // люстры-лампы и вывеска внутри
    const barSign = new THREE.Mesh(new THREE.BoxGeometry(3.2, .6, .06), new THREE.MeshStandardMaterial({ color: 0x233c3f, roughness: .7 }));
    barSign.position.set(cx + 1.2, 3.3, cz - 5.75); cg.add(barSign);
  })();
  addSign(T.texSign('КАФЕ «ДРУЖБА»', { w: 1024, h: 150, size: 104, fg: '#7fe1e8', bg: 'rgba(8,20,22,.88)', border: '#397f86' }), 32, 4.75, -51.86, 14, 1.5, 0);

  // --- КИОСКИ ---
  addBuilding({
    x: -24, z: 39, w: 5.4, d: 4.2, h: 3.1, name: 'Kiosk Pressa',
    tex: T.texFacade({ w: 512, h: 320, cols: 2, floors: 2, seed: 41, base: '#8b8070', balcony: false, panel: false, shop: true, brokenChance: .45, boardChance: .25, grime: 1.2, roofBand: '#4e4c47' }), parapet: false,
  });
  addSign(T.texSign('ПРЕССА', { w: 512, h: 140, size: 100, fg: '#ffd27a', bg: '#5a3024', border: '#d8b27a' }), -24, 2.85, 41.14, 4.6, 1.0, 0);
  addBuilding({
    x: 18, z: -42, w: 4.6, d: 3.6, h: 2.9, name: 'Kiosk Kvas',
    tex: T.texFacade({ w: 512, h: 320, cols: 2, floors: 2, seed: 43, base: '#8f9288', balcony: false, panel: false, shop: true, brokenChance: .5, boardChance: .2, grime: 1.3, roofBand: '#55554f' }), parapet: false,
  });
  addSign(T.texSign('КВАС · ВОДА', { w: 512, h: 140, size: 92, fg: '#f0e6cb', bg: '#2d5a63', border: '#c8d9cf' }), 18, 2.65, -40.14, 4.0, .95, 0);

  // --- АВТОБУСНАЯ ОСТАНОВКА на улице ---
  const stopMat = new THREE.MeshStandardMaterial({ color: 0x6e7a7b, roughness: .6, metalness: .4 });
  const stopRoof = new THREE.Mesh(new THREE.BoxGeometry(4.8, .12, 1.9), stopMat); stopRoof.position.set(-10.2, 2.75, 50); stopRoof.castShadow = true; group.add(stopRoof);
  [[-12.4, 50], [-8.0, 50]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.1, 2.75, .1), stopMat); p.position.set(x, 1.37, z); group.add(p); });
  const stopBack = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.9, .08), new THREE.MeshStandardMaterial({ color: 0x79959a, roughness: .35, metalness: .3, transparent: true, opacity: .55 }));
  stopBack.position.set(-10.2, 1.35, 49.1); group.add(stopBack);
  addBoard(T.texSignBoard([{ t: 'АВТОБУС', size: 68, color: '#ffd27a' }, { t: '№ 7 · № 12 · АВТОПАРК', size: 34, color: '#f0e8d6' }, { t: 'ПРИПЯТЬ — ЧЕРНОБЫЛЬ', size: 30, color: '#c9c1b0' }], { bg: '#233c52', w: 640, h: 320 }), -10.2, 1.55, 49.02, 2.4, 1.2, 0);

  // ---------------------------------------------------------
  // КОЛЕСО ОБОЗРЕНИЯ (парк аттракционов, северо-восток)
  // ---------------------------------------------------------
  const ferris = new THREE.Group();
  ferris.position.set(52, 0, -78);
  const wheelMetal = new THREE.MeshStandardMaterial({ color: 0xc79a36, roughness: .78, metalness: .25 });
  const wheelDark = new THREE.MeshStandardMaterial({ color: 0x6f5d3a, roughness: .85, metalness: .25 });
  const hubY = 20.2, R = 15.2;
  const wheel = new THREE.Group(); wheel.position.set(0, hubY, 0);
  const rimGeo = new THREE.TorusGeometry(R, .26, 7, 72);
  [0.55, -0.55].forEach(zz => { const rim = new THREE.Mesh(rimGeo, wheelMetal); rim.position.z = zz; rim.castShadow = true; wheel.add(rim); });
  const rim2 = new THREE.Mesh(new THREE.TorusGeometry(R - 1.7, .12, 6, 64), wheelDark); rim2.position.z = 0; wheel.add(rim2);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, R - .3, 5), wheelMetal);
    sp.position.set(Math.cos(a) * (R - .2) / 2, Math.sin(a) * (R - .2) / 2, 0);
    sp.rotation.z = a - Math.PI / 2; sp.castShadow = true; wheel.add(sp);
    if (i % 2 === 0) {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(.09, .09, 1.12), wheelDark);
      tie.position.set(Math.cos(a) * (R - .2), Math.sin(a) * (R - .2), 0); tie.rotation.z = a; wheel.add(tie);
    }
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 1.5, 14), wheelDark); hub.rotation.x = Math.PI / 2; hub.castShadow = true; wheel.add(hub);
  // кабинки
  const cabCols = [0xd6a13b, 0xb8482e, 0x3f7c87, 0xd6a13b, 0xc86a34, 0x55806e];
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2 + .13;
    const cab = new THREE.Group();
    cab.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    const hang = new THREE.Mesh(new THREE.BoxGeometry(.08, .8, .08), wheelDark); hang.position.y = -.45; cab.add(hang);
    const cMat = new THREE.MeshStandardMaterial({ color: cabCols[i % cabCols.length], roughness: .8, metalness: .1 });
    const roofc = new THREE.Mesh(new THREE.BoxGeometry(1.45, .16, 1.5), cMat); roofc.position.y = -.92; cab.add(roofc);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, .95, 1.4), cMat); body.position.y = -1.5; body.castShadow = true; cab.add(body);
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.38, .48, 1.43), new THREE.MeshStandardMaterial({ color: 0x162024, roughness: .25, metalness: .4 })); win.position.y = -1.36; cab.add(win);
    const floorc = new THREE.Mesh(new THREE.BoxGeometry(1.4, .1, 1.45), wheelDark); floorc.position.y = -2.0; cab.add(floorc);
    wheel.add(cab);
  }
  ferris.add(wheel);
  // опоры буквой А
  const tube = (a, b, r, mat) => {
    const dir = b.clone().sub(a); const len = dir.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 7), mat);
    m.position.copy(a).addScaledVector(dir, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); m.castShadow = true; return m;
  };
  [-1, 1].forEach(s => {
    ferris.add(tube(V3(-8.5, 0, s * 1.2), V3(0, hubY, s * .58), .34, wheelMetal));
    ferris.add(tube(V3(8.5, 0, s * 1.2), V3(0, hubY, s * .58), .34, wheelMetal));
    ferris.add(tube(V3(-8.5, 0, s * 1.2), V3(2.5, 6.8, s * .95), .16, wheelDark));
    ferris.add(tube(V3(8.5, 0, s * 1.2), V3(-2.5, 6.8, s * .95), .16, wheelDark));
  });
  ferris.add(tube(V3(-8.5, .3, -1.2), V3(-8.5, .3, 1.2), .28, wheelDark));
  ferris.add(tube(V3(8.5, .3, -1.2), V3(8.5, .3, 1.2), .28, wheelDark));
  // бетонные основания
  [-8.5, 8.5].forEach(xx => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, .5, 4.2), concreteMat); b.position.set(xx, .25, 0); ferris.add(b); });
  group.add(ferris);
  addObstacle(52 - 9.8, 52 + 9.8, -78 - 2.4, -78 + 2.4, 'ferris', false, 0);
  navRects.push({ minX: 42, maxX: 62, minZ: -81, maxZ: -75 });

  // карусель и павильон аттракционов за колесом
  const carousel = new THREE.Group(); carousel.position.set(72, 0, -66);
  const carBase = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.7, .5, 16), concreteMat); carBase.position.y = .25; carousel.add(carBase);
  const carRoof = new THREE.Mesh(new THREE.ConeGeometry(5, 2.6, 16), new THREE.MeshStandardMaterial({ color: 0x8a4b36, roughness: .85 })); carRoof.position.y = 5.8; carRoof.castShadow = true; carousel.add(carRoof);
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 4.6, 6), wheelMetal); pole.position.set(Math.cos(a) * 3.4, 2.8, Math.sin(a) * 3.4); carousel.add(pole); const seat = new THREE.Mesh(new THREE.BoxGeometry(1.0, .5, .7), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xc8a852 : 0x537b80, roughness: .8 })); seat.position.set(Math.cos(a) * 3.4, 1.2, Math.sin(a) * 3.4); carousel.add(seat); }
  group.add(carousel);
  addObstacle(72 - 4.8, 72 + 4.8, -66 - 4.8, -66 + 4.8, 'carousel', false, 0);
  navRects.push({ minX: 66.8, maxX: 77.2, minZ: -71.2, maxZ: -60.8 });

  // ---------------------------------------------------------
  // ЧАЭС и дальний силуэт города (за пределами арены)
  // ---------------------------------------------------------
  const farGroup = new THREE.Group(); group.add(farGroup);
  const nppMat = new THREE.MeshStandardMaterial({ color: 0x666a66, roughness: .9 });
  const nppRed = new THREE.MeshStandardMaterial({ color: 0x9c3a2d, roughness: .85 });
  const nppWhite = new THREE.MeshStandardMaterial({ color: 0xb9b4a6, roughness: .85 });
  // саркофаг
  const sarc = new THREE.Mesh(new THREE.BoxGeometry(70, 26, 34), nppMat); sarc.position.set(-95, 13, -218); farGroup.add(sarc);
  const sarcRoof = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 70, 4, 1), nppMat); sarcRoof.rotation.z = Math.PI / 2; sarcRoof.rotation.y = Math.PI / 4; sarcRoof.position.set(-95, 27, -218); sarcRoof.scale.set(1, 1, 1.35); farGroup.add(sarcRoof);
  const vent = new THREE.Mesh(new THREE.BoxGeometry(14, 58, 14), nppMat); vent.position.set(-124, 29, -212); farGroup.add(vent);
  // труба ЧАЭС (красно-белая)
  const stack = new THREE.Group(); stack.position.set(-44, 0, -210);
  const segs = [[14, 16, nppRed], [15, 12, nppWhite], [15, 12, nppRed], [15, 12, nppWhite], [15, 12, nppRed], [14, 10, nppWhite], [11, 8, nppRed]];
  let sy = 0;
  segs.forEach(([rad, hh, mat]) => { const seg = new THREE.Mesh(new THREE.CylinderGeometry(rad * .82, rad, hh, 16, 1, true), mat); seg.position.y = sy + hh / 2; seg.material.side = THREE.DoubleSide; stack.add(seg); sy += hh; });
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(8.4, 8.4, 2.4, 16), nppWhite); tip.position.y = sy + 1.2; stack.add(tip); sy += 2.4;
  farGroup.add(stack);
  // красный маяк на трубе
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff3824, toneMapped: false });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.1, 8, 6), beaconMat); beacon.position.set(-44, sy + .5, -210); farGroup.add(beacon);
  // припять-2: дальние дома
  const farFacade = T.texFacade({ w: 512, h: 512, cols: 10, floors: 9, seed: 71, base: '#786f63', balcony: false, brokenChance: .2, boardChance: .05, grime: .8, roofBand: '#5a554d' });
  const farMat = new THREE.MeshStandardMaterial({ map: farFacade, roughness: 1 });
  const farGeo = new THREE.BoxGeometry(1, 1, 1);
  const farBlocks = new THREE.InstancedMesh(farGeo, farMat, 26);
  const farData = [
    [-122, -112, 26, 18, 34], [-92, -124, 20, 16, 26], [-64, -118, 28, 18, 38], [-32, -132, 22, 16, 30], [2, -122, 26, 18, 36], [34, -134, 24, 16, 28], [96, -116, 30, 18, 36], [122, -92, 22, 18, 28],
    [-126, -66, 20, 26, 30], [-128, -18, 22, 30, 24], [126, -40, 22, 28, 30], [128, 14, 22, 26, 26],
    [-112, 116, 28, 18, 28], [-70, 124, 24, 16, 36], [-22, 130, 26, 18, 30], [26, 126, 22, 16, 24], [78, 120, 28, 18, 34], [122, 96, 22, 24, 30],
    [-88, -152, 14, 14, 46], [-12, -160, 14, 14, 52], [46, -152, 16, 14, 42], [-9, -176, 10, 10, 62], [20, -182, 12, 12, 56],
  ];
  farData.forEach(([x, z, w, d, h], i) => { dummy.position.set(x, h / 2, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(w, h, d); dummy.updateMatrix(); farBlocks.setMatrixAt(i, dummy.matrix); });
  farBlocks.count = farData.length; farBlocks.instanceMatrix.needsUpdate = true; farGroup.add(farBlocks);

  // ---------------------------------------------------------
  // Транспорт (процедурные модели)
  // ---------------------------------------------------------
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x141514, roughness: .95 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x152126, roughness: .18, metalness: .55 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0x9a9c98, roughness: .35, metalness: .8 });
  const wheelGeo = new THREE.CylinderGeometry(.34, .34, .25, 12);
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x272a29, roughness: .7, metalness: .4 });

  function addWheels(g, xs, zs, r = .34) {
    xs.forEach(x => zs.forEach(z => {
      const w = new THREE.Mesh(wheelGeo, tireMat); w.scale.setScalar(r / .34); w.rotation.z = Math.PI / 2; w.position.set(x, r, z); w.castShadow = true; g.add(w);
      const hubcap = new THREE.Mesh(new THREE.CylinderGeometry(r * .5, r * .5, .27, 10), chromeMat); hubcap.rotation.z = Math.PI / 2; hubcap.position.set(x, r, z); g.add(hubcap);
    }));
  }
  function addBox(g, w, h, d, mat, x, y, z, ry = 0, rx = 0, rz = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
  }

  function createCar(opts) {
    const { x, z, rot = 0, color = 0x4d5a4a, kind = 'sedan' } = opts;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
    const paint = new THREE.MeshStandardMaterial({ color, roughness: .62, metalness: .28 });
    const occ = [];
    if (kind === 'sedan' || kind === 'police') {
      const body = addBox(g, 1.82, .52, 4.35, paint, 0, .68, 0); occ.push(body);
      addBox(g, 1.78, .2, 4.15, paint, 0, .42, 0);
      const cabin = addBox(g, 1.6, .52, 2.15, paint, 0, 1.16, -.18); occ.push(cabin);
      addBox(g, 1.48, .4, .04, glassMat, 0, 1.17, .92, 0, -.42, 0);
      addBox(g, 1.48, .4, .04, glassMat, 0, 1.17, -1.28, 0, .45, 0);
      addBox(g, .04, .38, 1.7, glassMat, .79, 1.18, -.18, 0, 0, -.12);
      addBox(g, .04, .38, 1.7, glassMat, -.79, 1.18, -.18, 0, 0, .12);
      addWheels(g, [-.88, .88], [-1.35, 1.38], .34);
      // бампера, фары
      addBox(g, 1.84, .14, .14, chromeMat, 0, .48, 2.16); addBox(g, 1.84, .14, .14, chromeMat, 0, .48, -2.16);
      [-.62, .62].forEach(hx => addBox(g, .3, .16, .05, new THREE.MeshStandardMaterial({ color: 0xe2dcc5, roughness: .3, metalness: .2 }), hx, .74, 2.18));
      addBox(g, .46, .12, .05, new THREE.MeshStandardMaterial({ color: 0x6b1b16, roughness: .4 }), -.6, .72, -2.18);
      addBox(g, .46, .12, .05, new THREE.MeshStandardMaterial({ color: 0x6b1b16, roughness: .4 }), .6, .72, -2.18);
      addBox(g, 1.2, .3, .04, darkMetal, 0, .66, 2.2);
      if (kind === 'police') {
        const stripe = new THREE.MeshStandardMaterial({ color: 0x24518c, roughness: .6 });
        addBox(g, 1.85, .26, 1.1, stripe, 0, .7, -.2);
        addBox(g, .8, .16, .32, new THREE.MeshStandardMaterial({ color: 0x203a66, roughness: .4 }), -.25, 1.5, -.1);
        addBox(g, .8, .16, .32, new THREE.MeshStandardMaterial({ color: 0x8f2f27, roughness: .4 }), .25, 1.5, -.1);
        addBox(g, 1.0, .06, .36, darkMetal, 0, 1.43, -.1);
        const side = T.texSign('МИЛИЦИЯ', { w: 512, h: 96, size: 78, fg: '#eef1f5', bg: null, glow: false });
        [.925, -.925].forEach((sx, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .34), new THREE.MeshBasicMaterial({ map: side, transparent: true, side: THREE.DoubleSide, toneMapped: false })); m.position.set(sx, .78, -.2); m.rotation.y = i ? -Math.PI / 2 : Math.PI / 2; g.add(m); });
      }
      addObstacle(x - (Math.abs(Math.sin(rot)) > .7 ? 2.25 : .95), x + (Math.abs(Math.sin(rot)) > .7 ? 2.25 : .95), z - (Math.abs(Math.sin(rot)) > .7 ? .95 : 2.25), z + (Math.abs(Math.sin(rot)) > .7 ? .95 : 2.25), 'vehicle', true, 1.1);
    } else if (kind === 'ambulance') {
      const white = new THREE.MeshStandardMaterial({ color: 0xd8d3c3, roughness: .6, metalness: .15 });
      const red = new THREE.MeshStandardMaterial({ color: 0xa82e26, roughness: .55 });
      const body = addBox(g, 2.05, 1.85, 3.7, white, 0, 1.4, -.55); occ.push(body);
      const cab = addBox(g, 2.0, 1.35, 1.35, white, 0, 1.15, 1.85); occ.push(cab);
      addBox(g, 1.9, .5, .05, glassMat, 0, 1.45, 2.53, 0, -.18, 0);
      addBox(g, .04, .52, 1.0, glassMat, 1.02, 1.42, 1.85); addBox(g, .04, .52, 1.0, glassMat, -1.02, 1.42, 1.85);
      addBox(g, 2.08, .2, 4.95, red, 0, .82, .3);
      addBox(g, 2.08, .22, 3.6, red, 0, 2.12, -.55);
      addBox(g, 2.1, .34, 1.2, white, 0, 2.42, -.55);
      // красный крест на боках
      const crossMat = new THREE.MeshBasicMaterial({ color: 0xb52d25, toneMapped: false });
      [1.036, -1.036].forEach(sx => { addBox(g, .02, .2, .72, crossMat, sx, 1.55, -.6); addBox(g, .02, .72, .2, crossMat, sx, 1.55, -.6); });
      addBox(g, .6, .18, .3, red, 0, 2.7, .3);
      addBox(g, .45, .16, .28, new THREE.MeshBasicMaterial({ color: 0x2a4f80, toneMapped: false }), .3, 2.7, .3);
      addWheels(g, [-.93, .93], [-1.45, 1.85], .38);
      addObstacle(x - (Math.abs(Math.sin(rot)) > .7 ? 2.55 : 1.1), x + (Math.abs(Math.sin(rot)) > .7 ? 2.55 : 1.1), z - (Math.abs(Math.sin(rot)) > .7 ? 1.1 : 2.55), z + (Math.abs(Math.sin(rot)) > .7 ? 1.1 : 2.55), 'vehicle', true, 1.1);
    }
    group.add(g);
    occ.forEach(m => occluders.push(m));
    return g;
  }

  function createBus(x, z, rot = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
    const sideTex = T.texBusSide(); const frontTex = T.texBusFront(false); const backTex = T.texBusFront(true);
    const mSide = new THREE.MeshStandardMaterial({ map: sideTex, roughness: .72, metalness: .15 });
    const mFront = new THREE.MeshStandardMaterial({ map: frontTex, roughness: .72, metalness: .15 });
    const mBack = new THREE.MeshStandardMaterial({ map: backTex, roughness: .72, metalness: .15 });
    const mTop = new THREE.MeshStandardMaterial({ color: 0xb7ad95, roughness: .8 });
    const mBot = new THREE.MeshStandardMaterial({ color: 0x2a2823, roughness: .9 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.55, 3.0, 11.5), [mSide, mSide, mTop, mBot, mFront, mBack]);
    body.position.y = 1.95; body.castShadow = true; body.receiveShadow = true; g.add(body);
    // крыша с люками
    addBox(g, 2.2, .16, 4.6, mTop, 0, 3.53, -1.2);
    addBox(g, 2.3, .26, .3, darkMetal, 0, .42, 5.7); addBox(g, 2.3, .26, .3, darkMetal, 0, .42, -5.7);
    addWheels(g, [-1.16, 1.16], [-3.7, 3.75], .48);
    // зеркала
    addBox(g, .12, .45, .25, darkMetal, 1.4, 2.35, 5.3); addBox(g, .12, .45, .25, darkMetal, -1.4, 2.35, 5.3);
    group.add(g);
    const alongX = Math.abs(Math.sin(rot)) > .7;
    const hw = alongX ? 5.85 : 1.42, hl = alongX ? 1.42 : 5.85;
    addObstacle(x - hw, x + hw, z - hl, z + hl, 'vehicle', true, 1.2);
    occluders.push(body);
    return g;
  }

  createCar({ x: 5.3, z: 42.6, rot: .06, color: 0x4f5b49, kind: 'sedan' });
  createCar({ x: -6.4, z: 48.2, rot: 1.5, color: 0x6b3f35, kind: 'sedan' });
  createCar({ x: -22, z: -14, rot: 1.57, color: 0xe3dfd2, kind: 'police' });
  createCar({ x: -33, z: -37, rot: .34, color: 0x3f4a57, kind: 'sedan' });
  createCar({ x: 44.5, z: 3.2, rot: 1.3, color: 0x5a4c3d, kind: 'sedan' });
  createCar({ x: 30.8, z: 36.6, rot: 1.52, color: 0xd8d3c3, kind: 'ambulance' });
  createBus(44.2, 33.6, 1.57);
  createBus(10.9, -36.2, .05);

  // ---------------------------------------------------------
  // Вертолётная площадка ВСУ (северо-восток, за гостиницей)
  // ---------------------------------------------------------
  const HELIPAD = { x: 62, z: -52 };
  {
    const padMat = new THREE.MeshStandardMaterial({ color: 0x565b58, roughness: .94 });
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(10.2, 10.4, .12, 44), padMat); pad.position.set(HELIPAD.x, .06, HELIPAD.z); pad.receiveShadow = true; group.add(pad);
    const padRing = new THREE.Mesh(new THREE.TorusGeometry(9.2, .17, 6, 60), new THREE.MeshStandardMaterial({ color: 0xd2b24a, roughness: .8, emissive: 0x5a4a12, emissiveIntensity: .35 }));
    padRing.rotation.x = -Math.PI / 2; padRing.position.set(HELIPAD.x, .14, HELIPAD.z); group.add(padRing);
    const hTex = T.texSign('H', { w: 512, h: 512, size: 400, fg: '#d9c16a', bg: null, glow: false });
    const hMat = new THREE.MeshBasicMaterial({ map: hTex, transparent: true, alphaTest: .03, depthWrite: false, toneMapped: false });
    const hMark = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 7.4), hMat); hMark.rotation.x = -Math.PI / 2; hMark.position.set(HELIPAD.x, .15, HELIPAD.z); group.add(hMark);
    const lightMat = new THREE.MeshBasicMaterial({ color: 0x7fe0ff, toneMapped: false });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const l = new THREE.Mesh(new THREE.SphereGeometry(.13, 6, 5), i % 2 ? lightMat : new THREE.MeshBasicMaterial({ color: 0xffb14a, toneMapped: false }));
      l.position.set(HELIPAD.x + Math.cos(a) * 9.8, .2, HELIPAD.z + Math.sin(a) * 9.8); group.add(l);
    }
    addPatch(HELIPAD.x, HELIPAD.z + 12, 8, 24, 0.027, asphaltMat);
    // ветроуказатель
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 5.2, 6), darkMetal); mast.position.set(HELIPAD.x - 11, 2.6, HELIPAD.z + 6); group.add(mast);
    const sock = new THREE.Mesh(new THREE.ConeGeometry(.28, 1.5, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0xe06a2a, roughness: .8, side: THREE.DoubleSide })); sock.rotation.z = Math.PI / 2; sock.position.set(HELIPAD.x - 10.2, 5.0, HELIPAD.z + 6); group.add(sock);
  }

  // ---------------------------------------------------------
  // Бетонные барьеры, лампы, лавочки, детская площадка
  // ---------------------------------------------------------
  const barrierGeo = new THREE.BoxGeometry(1.75, .82, .62);
  const barrierMat = new THREE.MeshStandardMaterial({ color: 0x8a8478, roughness: .96 });
  const barrierPos = [
    [-3.5, -17.5, .06, 1], [-.8, -17.9, -.04, 0], [4.6, -19.4, .12, 1], [14, -11, 1.57, 1], [17.6, -11.6, 1.57, 0],
    [-16, 12, .08, 1], [-12, 13, -.12, 0], [23, 14, 1.57, 1], [27, 10.5, 1.1, 0], [14, 46, .2, 1],
    [-10, -28, 1.55, 0], [34, 44, .1, 1], [-39, 16, .02, 0], [39, -14, 1.55, 1], [-8.5, 6.2, 1.5, 0], [16.5, -2.2, .1, 1], [-20, -6, .35, 0],
  ];
  const barriers = new THREE.InstancedMesh(barrierGeo, barrierMat, barrierPos.length);
  barriers.castShadow = true; barriers.receiveShadow = true;
  barrierPos.forEach(([bx, bz, br, tone], i) => {
    dummy.position.set(bx, .44, bz); dummy.rotation.set(0, br, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix(); barriers.setMatrixAt(i, dummy.matrix);
    barriers.setColorAt(i, new THREE.Color(tone ? 0x9a9488 : 0x7f7a70));
    const sx = Math.abs(Math.sin(br)) > .7 ? .45 : .95, sz = Math.abs(Math.sin(br)) > .7 ? .95 : .45;
    addObstacle(bx - sx, bx + sx, bz - sz, bz + sz, 'barrier', true, .9);
  });
  barriers.instanceMatrix.needsUpdate = true; barriers.instanceColor.needsUpdate = true; group.add(barriers);

  // фонарные столбы вдоль улицы
  const poles = [];
  for (let z = -80; z <= 80; z += 20) { if (Math.abs(z) > 12) { poles.push([-9.7, z, 1]); poles.push([9.7, z, -1]); } }
  poles.push([-34, -1, 1], [34, -1, -1], [-34, 32, 1], [34, 32, -1], [-20, -30, 1], [22, -26, -1], [-48, 18, 1], [52, 18, -1]);
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x4d5352, roughness: .7, metalness: .45 });
  const lampHeadMat = new THREE.MeshStandardMaterial({ color: 0xd8cfb2, emissive: 0xffc070, emissiveIntensity: .22, roughness: .4 });
  const poleMesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(.075, .13, 7.8, 7), lampMat, poles.length);
  const armMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.7, .08, .09), lampMat, poles.length);
  const headMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(.62, .13, .28), lampHeadMat, poles.length);
  poleMesh.castShadow = true;
  poles.forEach(([x, z, dir], i) => {
    dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1);
    dummy.position.set(x, 3.9, z); dummy.updateMatrix(); poleMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x + dir * .78, 7.68, z); dummy.updateMatrix(); armMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x + dir * 1.5, 7.58, z); dummy.updateMatrix(); headMesh.setMatrixAt(i, dummy.matrix);
  });
  poleMesh.instanceMatrix.needsUpdate = true; armMesh.instanceMatrix.needsUpdate = true; headMesh.instanceMatrix.needsUpdate = true;
  group.add(poleMesh, armMesh, headMesh);

  // лавочки на площади
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5a4530, roughness: .9 });
  [[-27, 9, 1.57], [27, 9, -1.57], [-24, -20, 0], [24, -20, 0], [-12, 24, 0], [12, 24, 0]].forEach(([bx, bz, br]) => {
    const b = new THREE.Group(); b.position.set(bx, 0, bz); b.rotation.y = br;
    addBox(b, 1.8, .09, .48, woodMat, 0, .48, 0); addBox(b, 1.8, .42, .08, woodMat, 0, .78, -.22);
    addBox(b, .1, .46, .44, darkMetal, -.75, .23, 0); addBox(b, .1, .46, .44, darkMetal, .75, .23, 0);
    group.add(b);
  });

  // детская площадка в сквере
  const play = new THREE.Group(); play.position.set(-38.5, 0, 27);
  const sandMat = new THREE.MeshStandardMaterial({ color: 0xa08e6c, roughness: 1 });
  addBox(play, 5.4, .14, 4.0, sandMat, -1.0, .07, 0.6);
  [[-3.78, .6, .14, 4.1, 0], [1.78, .6, .14, 4.1, 0], [-1, -1.5, 5.7, .14, 0], [-1, 2.7, 5.7, .14, 0]].forEach(([px, pz, pw, pd]) => addBox(play, pw, .24, pd, woodMat, px, .16, pz));
  // качели
  const swFrameMat = new THREE.MeshStandardMaterial({ color: 0x5c7a82, roughness: .6, metalness: .35 });
  addBox(play, 3.6, .09, .09, swFrameMat, 0, 2.6, -2.6); addBox(play, 3.6, .09, .09, swFrameMat, 0, 2.6, -4.6);
  [-1.7, 1.7].forEach(px => { addBox(play, .08, 2.9, .08, swFrameMat, px, 1.45, -2.6, 0, .28, 0); addBox(play, .08, 2.9, .08, swFrameMat, px, 1.45, -4.6, 0, -.28, 0); });
  [-.8, .8].forEach(px => {
    addBox(play, .04, 1.8, .04, darkMetal, px - .22, 1.7, -3.55, 0, .12, 0); addBox(play, .04, 1.8, .04, darkMetal, px + .22, 1.7, -3.55, 0, -.12, 0);
    addBox(play, .62, .07, .26, woodMat, px, .82, -3.55);
  });
  // горка
  addBox(play, 1.3, 1.7, 1.3, new THREE.MeshStandardMaterial({ color: 0x9a4b36, roughness: .8 }), 3.1, .85, 2.2);
  addBox(play, .95, .1, 3.8, new THREE.MeshStandardMaterial({ color: 0x7c8f8c, roughness: .55, metalness: .35 }), 3.1, .95, 4.5, 0, .52, 0);
  [-.45, .45].forEach(px => addBox(play, .07, .55, 3.8, swFrameMat, 3.1 + px, 1.16, 4.5, 0, .52, 0));
  group.add(play);

  // ---------------------------------------------------------
  // Точки захвата и их 3D-маркеры
  // ---------------------------------------------------------
  const teamSpawnPositions = {
    alpha: [[-16, 55], [15, 55], [-10, 50], [10, 50], [-19, 44], [19, 44], [-6, 45], [6, 45], [-14, 61], [14, 61], [-24, 56], [23, 49], [-2, 52], [11, 58]],
    bravo: [[-15, -54], [15, -54], [-9, -49], [9, -49], [-18, -43], [18, -43], [-5, -44], [5, -44], [-13, -60], [13, -60], [-22, -55], [22, -48], [-2, -51], [11, -57], [0, -46]],
  };
  const pointDefs = [
    { id: 'A', label: 'ДК «ЭНЕРГЕТИК»', x: -39, z: -7, r: 9.5 },
    { id: 'B', label: 'ПЛОЩАДЬ ЛЕНИНА', x: 0, z: 2, r: 10.5 },
    { id: 'C', label: 'АВТОПАРК', x: 36, z: 24, r: 9.5 },
  ];
  const captureMarkers = {};
  pointDefs.forEach(p => {
    const g = new THREE.Group(); g.position.set(p.x, 0, p.z);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xd3dad2, transparent: true, opacity: .6, depthWrite: false, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(p.r - .4, .085, 6, 90), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = .095; g.add(ring);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xd3dad2, transparent: true, opacity: .3, depthWrite: false, toneMapped: false });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(p.r - 1.1, .03, 5, 90), ring2Mat); ring2.rotation.x = -Math.PI / 2; ring2.position.y = .1; g.add(ring2);
    const discMat = new THREE.MeshBasicMaterial({ color: 0xd3dad2, transparent: true, opacity: .055, depthWrite: false, toneMapped: false });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(p.r - .5, 48), discMat); disc.rotation.x = -Math.PI / 2; disc.position.y = .075; g.add(disc);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xd3dad2, transparent: true, opacity: .08, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.42, 1.5, 30, 18, 1, true), beamMat); beam.position.y = 15.1; g.add(beam);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.055, .075, 6.4, 8), new THREE.MeshStandardMaterial({ color: 0x8b8d88, roughness: .5, metalness: .6 })); pole.position.set(0, 3.2, 0); pole.castShadow = true; g.add(pole);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), new THREE.MeshStandardMaterial({ color: 0xc9a857, roughness: .4, metalness: .7 })); knob.position.y = 6.46; g.add(knob);
    const flagMat = new THREE.MeshBasicMaterial({ map: T.texFlag(p.id), color: 0xd3dad2, transparent: true, alphaTest: .04, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.38), flagMat); flag.position.set(1.13, 5.62, 0); g.add(flag);
    // лёгкие бетонные «зубцы» вокруг флагштока
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x7d7a72, roughness: .95 });
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, .36, .55), baseMat); const a = i / 4 * Math.PI * 2 + .4; b.position.set(Math.cos(a) * 1.55, .18, Math.sin(a) * 1.55); b.rotation.y = -a + Math.PI / 2; b.castShadow = true; g.add(b); }
    group.add(g);
    captureMarkers[p.id] = { g, ring, ring2, disc, beam, flag, ringMat, ring2Mat, discMat, beamMat, flagMat };
  });

  // ---------------------------------------------------------
  // Растительность: деревья, кусты, трава
  // ---------------------------------------------------------
  function inHard(x, z, pad = 0) {
    for (const h of hardRects) if (x > h.x - h.w / 2 - pad && x < h.x + h.w / 2 + pad && z > h.z - h.d / 2 - pad && z < h.z + h.d / 2 + pad) return true;
    return false;
  }
  function inObstacle(x, z, pad = 0) {
    for (const o of obstacles) if (x > o.minX - pad && x < o.maxX + pad && z > o.minZ - pad && z < o.maxZ + pad) return true;
    return false;
  }
  const keepClear = [
    { x: -38.5, z: 27, r: 6.5 }, { x: 0, z: 58, r: 5.5 }, { x: -24, z: 39, r: 4.2 }, { x: 18, z: -42, r: 3.8 },
    { x: -10.2, z: 50, r: 4.2 }, { x: 32, z: -58, r: 0 }, { x: 52, z: -78, r: 17 }, { x: 72, z: -66, r: 6 },
    { x: 62, z: -52, r: 14 }, { x: 62, z: -38, r: 6 }, { x: 62, z: -24, r: 6 },
    // коридоры БТР: северная дорога (z=-46) и восточная улица (x=64)
    { x: -36, z: -46, r: 4.6 }, { x: -22, z: -46, r: 4.6 }, { x: -8, z: -46, r: 4.6 }, { x: 6, z: -46, r: 4.6 }, { x: 20, z: -46, r: 4.6 }, { x: 32, z: -46, r: 4.6 },
    { x: 64, z: -2, r: 4.8 }, { x: 64, z: 12, r: 4.8 }, { x: 64, z: 26, r: 4.8 }, { x: 64, z: 40, r: 4.8 },
    ...pointDefs.map(p => ({ x: p.x, z: p.z, r: p.r + 2.2 })),
    ...Object.values(teamSpawnPositions).flat().map(([x, z]) => ({ x, z, r: 2.2 })),
  ];
  function inKeepClear(x, z, extra = 0) { for (const c of keepClear) if (Math.hypot(x - c.x, z - c.z) < c.r + extra) return true; return false; }

  const treePos = [];
  let treeTries = 0;
  while (treePos.length < 66 && treeTries++ < 5000) {
    const x = rr(-89, 89), z = rr(-89, 89);
    if (inHard(x, z, 1.2) || inObstacle(x, z, 2.2) || inKeepClear(x, z, .5)) continue;
    if (Math.abs(x) < 20 && z > -30 && z < 52) continue; // не загораживаем центральную перспективу
    if (treePos.some(t => Math.hypot(t.x - x, t.z - z) < 4.6)) continue;
    treePos.push({ x, z, h: rr(4.8, 7.4), w: rr(.8, 1.25), birch: treePos.length % 4 === 3, autumn: rnd() < .3 });
  }
  // несколько выразительных деревьев вручную
  [[-30, 44, 6.4, 1], [27, 40, 6.8, 1], [-19, 22, 5.8, 0], [21, -24, 6.2, 0], [-31, -16, 5.6, 1], [29, -30, 5.9, 1], [-43, 24, 6.0, 0], [42, 14, 5.4, 1]].forEach(([x, z, h, b]) => {
    if (!inObstacle(x, z, 1.3) && !inKeepClear(x, z, 0) && !treePos.some(t => Math.hypot(t.x - x, t.z - z) < 3.5)) treePos.push({ x, z, h, w: rr(.9, 1.15), birch: !!b, autumn: rnd() < .45 });
  });
  const darkTrunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3f33, roughness: 1 });
  const birchMat = new THREE.MeshStandardMaterial({ color: 0xc9c4b5, roughness: .92 });
  const trunkGeo = new THREE.CylinderGeometry(.15, .27, 5.2, 6);
  const darkTrees = treePos.filter(t => !t.birch), birchTrees = treePos.filter(t => t.birch);
  const trunkDark = new THREE.InstancedMesh(trunkGeo, darkTrunkMat, darkTrees.length);
  const trunkBirch = new THREE.InstancedMesh(trunkGeo, birchMat, birchTrees.length);
  trunkDark.castShadow = trunkBirch.castShadow = true;
  const setTrunk = (mesh, idx, t) => { dummy.position.set(t.x, t.h / 2, t.z); dummy.rotation.set(0, rr(0, 6.28), rr(-.05, .05)); dummy.scale.set(t.w, t.h / 5.2, t.w); dummy.updateMatrix(); mesh.setMatrixAt(idx, dummy.matrix); };
  darkTrees.forEach((t, i) => setTrunk(trunkDark, i, t)); birchTrees.forEach((t, i) => setTrunk(trunkBirch, i, t));
  trunkDark.instanceMatrix.needsUpdate = true; trunkBirch.instanceMatrix.needsUpdate = true;
  group.add(trunkDark, trunkBirch);

  const canopyGeo = new THREE.IcosahedronGeometry(1, 1);
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .96, flatShading: true });
  const treeCanopy = new THREE.InstancedMesh(canopyGeo, canopyMat, treePos.length * 3);
  treeCanopy.castShadow = true;
  const leafCols = [0x4b592d, 0x57652f, 0x636c36, 0x6d6a35, 0x7a6431, 0x856a35, 0x485a31, 0x596736];
  let ci = 0;
  treePos.forEach(t => {
    const blobs = [[0, t.h + .9, 0, 2.45, 1.95], [t.w * 1.35, t.h + .25, t.w * .4, 1.72, 1.4], [-t.w * 1.1, t.h + 1.55, -t.w * .5, 1.8, 1.5]];
    blobs.forEach(([ox, oy, oz, sx, sy], bi) => {
      dummy.position.set(t.x + ox, oy, t.z + oz); dummy.rotation.set(rr(0, 3), rr(0, 6), rr(0, 3)); dummy.scale.set(sx, sy, sx * .94); dummy.updateMatrix();
      treeCanopy.setMatrixAt(ci, dummy.matrix);
      const baseCol = t.autumn && bi === 0 ? 0x8a6a34 : leafCols[(ci + Math.floor(t.x + t.z)) % leafCols.length];
      treeCanopy.setColorAt(ci, new THREE.Color(baseCol));
      ci++;
    });
  });
  treeCanopy.instanceMatrix.needsUpdate = true; treeCanopy.instanceColor.needsUpdate = true;
  group.add(treeCanopy);

  // кусты
  const bushGeo = new THREE.IcosahedronGeometry(1, 0);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true });
  const bushCount = 90;
  const bushes = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
  let bi = 0, btry = 0;
  while (bi < bushCount && btry++ < 3000) {
    const x = rr(-90, 90), z = rr(-90, 90);
    if (inHard(x, z, .4) || inObstacle(x, z, 1.1) || inKeepClear(x, z, -.4)) continue;
    if (Math.abs(x) < 15 && z > -25 && z < 46) continue;
    const s = rr(.55, 1.25);
    dummy.position.set(x, s * .52, z); dummy.rotation.set(rr(0, 1), rr(0, 6), rr(0, 1)); dummy.scale.set(s * rr(1.1, 1.6), s * .8, s * rr(1.0, 1.5)); dummy.updateMatrix();
    bushes.setMatrixAt(bi, dummy.matrix); bushes.setColorAt(bi, new THREE.Color(leafCols[(bi * 3) % leafCols.length])); bi++;
  }
  bushes.count = bi; bushes.instanceMatrix.needsUpdate = true; bushes.instanceColor.needsUpdate = true;
  group.add(bushes);

  // трава (перекрещенные плоскости)
  const tuftTex = T.texGrassTuft();
  const bladeMat = new THREE.MeshStandardMaterial({ map: tuftTex, alphaTest: .38, side: THREE.DoubleSide, roughness: 1, color: 0xffffff });
  const bladeGeo = new THREE.PlaneGeometry(1, 1, 1, 1); bladeGeo.translate(0, .5, 0);
  const grassCount = 2700;
  const grassA = new THREE.InstancedMesh(bladeGeo, bladeMat, grassCount);
  const grassB = new THREE.InstancedMesh(bladeGeo, bladeMat, grassCount);
  const grassCols = [0x8f9c5f, 0x7a884f, 0xa39a62, 0x6d7f45, 0xb0a06a, 0x839157];
  let gi = 0, gtry = 0;
  while (gi < grassCount && gtry++ < 20000) {
    const x = rr(-92, 92), z = rr(-92, 92);
    if (inHard(x, z, .2) || inObstacle(x, z, .3)) continue;
    const s = rr(.55, 1.05), sy = rr(.42, .95), ang = rr(0, 6.28);
    dummy.position.set(x, .025, z); dummy.rotation.set(0, ang, 0); dummy.scale.set(s, sy, 1); dummy.updateMatrix();
    grassA.setMatrixAt(gi, dummy.matrix);
    dummy.rotation.set(0, ang + Math.PI / 2, 0); dummy.updateMatrix(); grassB.setMatrixAt(gi, dummy.matrix);
    const c = new THREE.Color(grassCols[(gi * 7 + Math.floor(x * 3)) % grassCols.length]);
    grassA.setColorAt(gi, c); grassB.setColorAt(gi, c); gi++;
  }
  grassA.count = gi; grassB.count = gi; grassA.instanceMatrix.needsUpdate = true; grassB.instanceMatrix.needsUpdate = true; grassA.instanceColor.needsUpdate = true; grassB.instanceColor.needsUpdate = true;
  group.add(grassA, grassB);

  // пыль и пепел в воздухе
  const dustBase = [];
  const dustN = 650;
  const dustPos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) {
    const x = rr(-60, 60), y = rr(.4, 16), z = rr(-60, 60);
    dustBase.push([x, y, z, rr(0, 6.28), rr(.25, .9)]); dustPos[i * 3] = x; dustPos[i * 3 + 1] = y; dustPos[i * 3 + 2] = z;
  }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ map: T.texDust(), color: 0xffd9a8, size: .19, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const dust = new THREE.Points(dustGeo, dustMat); dust.frustumCulled = false; group.add(dust);

  const _col = new THREE.Color();
  function updateCapture(points, time) {
    points.forEach(p => {
      const m = captureMarkers[p.id]; if (!m) return;
      let hex = 0xd3dad2;
      if (p.contested) hex = 0xffb454;
      else if (p.owner === 'alpha') hex = 0x55b6ff;
      else if (p.owner === 'bravo') hex = 0xff5347;
      _col.setHex(hex);
      m.ringMat.color.copy(_col); m.ring2Mat.color.copy(_col); m.discMat.color.copy(_col); m.beamMat.color.copy(_col); m.flagMat.color.copy(_col);
      const pulse = 1 + Math.sin(time * 2.4 + p.x) * .012;
      m.ring.scale.set(pulse, pulse, 1);
      m.ringMat.opacity = p.contested ? .45 + .35 * Math.abs(Math.sin(time * 6)) : .62;
      m.beamMat.opacity = p.contested ? .1 + .05 * Math.sin(time * 6) : .075 + .025 * Math.sin(time * 1.7 + p.z);
      m.flag.rotation.y = Math.sin(time * 2.2 + p.x) * .16;
      // флаг поворачивается к ближайшему наблюдателю не нужен — он двусторонний
    });
  }

  return {
    group, obstacles, navRects, occluders, hardRects, bounds: BOUND, pointDefs,
    helipad: HELIPAD,
    enterables: { dk: dkBuilding, cafe: cafeBuilding },
    playerSpawn: { x: 0, z: 58, yaw: 0 },
    teamSpawns: {
      alpha: teamSpawnPositions.alpha,
      bravo: teamSpawnPositions.bravo,
    },
    update(dt, time, camera) {
      skyMat.uniforms.uTime.value = time;
      const attr = dustGeo.attributes.position;
      for (let i = 0; i < dustN; i++) {
        const b = dustBase[i];
        attr.array[i * 3] = b[0] + Math.sin(time * .22 * b[4] + b[3]) * 1.7 + time * .12 * b[4] % 8;
        attr.array[i * 3 + 1] = b[1] + Math.sin(time * .35 * b[4] + b[3] * 2.1) * .8;
        attr.array[i * 3 + 2] = b[2] + Math.cos(time * .18 * b[4] + b[3]) * 1.7;
      }
      attr.needsUpdate = true;
    },
    updateCapture,
    captureMarkers,
  };
}
