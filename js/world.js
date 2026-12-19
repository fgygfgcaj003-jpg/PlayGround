// World core: sky, terrain, track, catenary, roads, crossing, signals, weather.
import * as THREE from 'three';
import { MeshBuilder, createMaterials, glowTexture, makeSprite, cloudTexture, smokeTexture, signTexture, makeSignMesh, clamp, damp, lerp } from './assets.js';
import { ribbonGeometry, verticalRibbon, addLocalBox, localToWorld, mulberry32 } from './geo.js';
import { Route, LINE_LENGTH, RAIL_TOP, TRACK_B_LAT, ROAD_LAT, CROSSING_S, STATIONS, SIGNALS } from './route.js';
import { LivingWorld } from './living.js';
import { buildScenery } from './scenery.js';
import { buildCountry } from './country.js';

export class World {
  constructor(scene, route, M, opts = {}) {
    this.scene = scene;
    this.route = route;
    this.M = M;
    this.opts = opts;
    this.sb = new MeshBuilder();
    this.lampPositions = [];
    this.smokeEmitters = [];
    this.extraUpdaters = [];
    this.signs = [];
    this.signals = [];
    this.signalMap = {};
    this.software = !!opts.software;
    this.rainOn = false;
    this.time = 0;

    this.sunDir = new THREE.Vector3(-0.56, 0.29, -0.78).normalize();
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();

    this.buildLights();
    this.buildSky();
    this.buildGround();
    this.buildHills();
    this.buildTrack();
    this.buildCatenary();
    this.buildRoad();
    this.buildCrossing();
    this.buildSignals();
    this.buildPowerLines();
    this.buildClouds();
    buildScenery(this);
    buildCountry(this);
    this.sb.build(scene, { castShadow: true, receiveShadow: true, name: 'static-world' });
    this.buildLampSprites();
    this.buildSmoke();
    this.buildRain();
    this.living = new LivingWorld(scene, route, M, { software: this.software });
    this.crossing = {
      active: false,
      booms: [],
      lights: [],
      playerDist: 9999,
    };
    this._buildCrossingDynamics();
    this.setAllSignalStates();
  }

  // ------------------------------------------------------------------ lights
  buildLights() {
    this.hemi = new THREE.HemisphereLight(0x9db6d4, 0x6f5c44, 0.85);
    this.scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0x8794a8, 0.22);
    this.scene.add(this.ambient);

    this.sun = new THREE.DirectionalLight(0xffcf9a, 2.55);
    this.sun.castShadow = true;
    const size = this.software ? 1024 : 2048;
    this.sun.shadow.mapSize.set(size, size);
    this.sun.shadow.camera.left = -95;
    this.sun.shadow.camera.right = 95;
    this.sun.shadow.camera.top = 95;
    this.sun.shadow.camera.bottom = -95;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 480;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.035;
    this.sun.shadow.camera.updateProjectionMatrix();
    this.sunTarget = new THREE.Object3D();
    this.scene.add(this.sunTarget);
    this.sun.target = this.sunTarget;
    this.scene.add(this.sun);

    this.fill = new THREE.DirectionalLight(0x8fa8c8, 0.38);
    this.fill.position.set(180, 90, 260);
    this.scene.add(this.fill);
  }

  // ------------------------------------------------------------------ sky
  buildSky() {
    const geo = new THREE.SphereGeometry(4200, 32, 18);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x476b98) },
        horizonColor: { value: new THREE.Color(0xeeb383) },
        groundColor: { value: new THREE.Color(0xcbb79c) },
        sunColor: { value: new THREE.Color(0xffd7a0) },
        sunDir: { value: this.sunDir.clone() },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 horizonColor;
        uniform vec3 groundColor;
        uniform vec3 sunColor;
        uniform vec3 sunDir;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -1.0, 1.0);
          vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55));
          col = mix(col, groundColor, clamp(-h * 4.0, 0.0, 1.0));
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += sunColor * pow(sd, 260.0) * 1.7;
          col += sunColor * pow(sd, 9.0) * 0.22;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      toneMapped: false,
    });
    this.sky = new THREE.Mesh(geo, mat);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);

    const sunTex = glowTexture('#ffe0a8');
    this.sunSprite = makeSprite(sunTex, 0xffd9a0, 460, 0.95);
    this.sunSprite.material.fog = false;
    this.scene.add(this.sunSprite);
  }

  // ------------------------------------------------------------------ ground
  buildGround() {
    const geo = new THREE.PlaneGeometry(6200, 6200, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(geo, this.M.ground);
    ground.receiveShadow = true;
    ground.position.y = 0;
    this.scene.add(ground);
    this.ground = ground;
  }

  buildHills() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x5b6a50, roughness: 1, metalness: 0, flatShading: true });
    const matFar = new THREE.MeshStandardMaterial({ color: 0x71806a, roughness: 1, metalness: 0, flatShading: true });
    const rnd = mulberry32(99);
    const group = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + rnd() * 0.2;
      const r = 1500 + rnd() * 900;
      const h = 90 + rnd() * 130;
      const geo = new THREE.ConeGeometry(280 + rnd() * 300, h, 7, 1);
      const m = new THREE.Mesh(geo, r > 2100 ? matFar : mat);
      m.position.set(Math.cos(a) * r, h * 0.32 - 20, -1600 + Math.sin(a) * r);
      m.rotation.y = rnd() * Math.PI;
      m.scale.z = 0.6 + rnd() * 0.5;
      group.add(m);
    }
    this.scene.add(group);
    this.hills = group;
  }

  // ------------------------------------------------------------------ track
  buildTrack() {
    const sb = this.sb;
    const M = this.M;
    const L = this.route.length;
    // dirt shoulder
    sb.add(ribbonGeometry(this.route, 0, L, -2.2, 16.5, 0.02, 3, 2, 0.04), M.dirt);
    // ballast
    sb.add(ribbonGeometry(this.route, 0, L, -2.2, 10.8, 0.28, 2, 1.6, 0.07), M.ballast);
    sb.add(verticalRibbon(this.route, 0, L, -7.6, 0.02, 0.28, -1, 2, 0.07), M.ballast);
    sb.add(verticalRibbon(this.route, 0, L, 3.2, 0.02, 0.28, 1, 2, 0.07), M.ballast);
    // rails for both main tracks
    for (const lat of [0, TRACK_B_LAT]) {
      for (const off of [-0.7175, 0.7175]) {
        sb.add(ribbonGeometry(this.route, 0, L, lat + off, 0.18, 0.55, 2, 1, 0.2), M.metalDark);
        sb.add(ribbonGeometry(this.route, 0, L, lat + off, 0.115, 0.62, 2, 1, 0.2), M.metal);
      }
    }
    // depot siding
    const sidLat = -15.5;
    sb.add(ribbonGeometry(this.route, 20, 225, sidLat, 3.6, 0.24, 2, 1, 0.1), M.ballast);
    sb.add(verticalRibbon(this.route, 20, 225, sidLat - 1.8, 0.02, 0.24, -1, 2, 0.1), M.ballast);
    sb.add(verticalRibbon(this.route, 20, 225, sidLat + 1.8, 0.02, 0.24, 1, 2, 0.1), M.ballast);
    for (const off of [-0.7175, 0.7175]) {
      sb.add(ribbonGeometry(this.route, 20, 225, sidLat + off, 0.16, 0.52, 2, 1, 0.2), M.metalDark);
      sb.add(ribbonGeometry(this.route, 20, 225, sidLat + off, 0.11, 0.58, 2, 1, 0.2), M.metal);
    }
    // sleepers (instanced)
    const sleeperGeo = new THREE.BoxGeometry(2.55, 0.15, 0.24);
    const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x4b3f33, roughness: 0.95 });
    const mainCount = Math.ceil(L / 0.72) + 1;
    const sideCount = Math.ceil(205 / 0.72) + 1;
    const total = mainCount * 2 + sideCount;
    const sleepers = new THREE.InstancedMesh(sleeperGeo, sleeperMat, total);
    sleepers.receiveShadow = true;
    sleepers.castShadow = false;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const one = new THREE.Vector3(1, 1, 1);
    let idx = 0;
    for (let i = 0; i < mainCount; i++) {
      const s = i * 0.72;
      for (const lat of [0, TRACK_B_LAT]) {
        const p = this.route.pointAt(s, lat, 0.44);
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.route.yawAt(s));
        m.compose(p, q, one);
        sleepers.setMatrixAt(idx++, m);
      }
    }
    for (let i = 0; i < sideCount; i++) {
      const s = 20 + i * 0.72;
      const p = this.route.pointAt(s, sidLat, 0.41);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.route.yawAt(s));
      m.compose(p, q, one);
      sleepers.setMatrixAt(idx++, m);
    }
    sleepers.count = idx;
    this.scene.add(sleepers);
    this.sleepers = sleepers;

    // buffer stop at the end
    const bs = this.route.pointAt(3155, 0, 0);
    const byaw = this.route.yawAt(3155);
    addLocalBox(sb, bs, byaw, 0, 0.9, 0, 3.0, 0.3, 0.35, M.red, 0, 0, 0);
    addLocalBox(sb, bs, byaw, 0, 1.5, 0, 2.4, 0.6, 0.3, M.white, 0, 0, 0);
    addLocalBox(sb, bs, byaw, -1.2, 0.55, 0, 0.35, 1.1, 0.35, M.metalDark);
    addLocalBox(sb, bs, byaw, 1.2, 0.55, 0, 0.35, 1.1, 0.35, M.metalDark);
  }

  // ------------------------------------------------------------------ catenary
  buildCatenary() {
    const M = this.M;
    const sb = this.sb;
    const pg = new MeshBuilder();
    // portal frame (local x = lateral)
    for (const x of [-11.0, 10.5]) {
      pg.box(0.26, 9.0, 0.26, M.metal, x, 4.5, 0);
      pg.box(0.7, 0.5, 0.7, M.metal, x, 0.25, 0);
    }
    pg.box(21.7, 0.22, 0.3, M.metal, -0.25, 8.75, 0);
    pg.box(21.4, 0.16, 0.24, M.metal, -0.25, 8.0, 0);
    for (let i = 0; i < 11; i++) {
      const x = -10.2 + i * 2.02;
      pg.box(0.1, 0.75, 0.18, M.metal, x, 8.38, 0);
      pg.box(2.3, 0.09, 0.14, M.metal, x + 0.5, 8.38, 0, 0, 0, i % 2 ? 0.7 : -0.7);
    }
    for (const x of [-4.4, 0]) {
      pg.cyl(0.1, 0.12, 0.35, 8, M.metal, x, 7.75, 0);
      pg.box(0.08, 0.6, 0.08, M.metal, x, 7.45, 0);
      pg.box(1.1, 0.07, 0.1, M.metal, x + 0.4, 7.18, 0);
    }
    pg.box(0.1, 0.9, 0.1, M.metal, 10.5, 9.2, 0);
    pg.box(0.1, 0.9, 0.1, M.metal, -11.0, 9.2, 0);
    const tmp = new THREE.Group();
    pg.build(tmp, { castShadow: false, receiveShadow: false });
    const portalGeo = tmp.children[0].geometry;
    const step = 48;
    const count = Math.floor((this.route.length - 40) / step) + 1;
    const portals = new THREE.InstancedMesh(portalGeo, M.metal, count);
    portals.castShadow = !this.software;
    portals.receiveShadow = true;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < count; i++) {
      const s = 24 + i * step;
      const p = this.route.pointAt(s, 0, 0);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.route.yawAt(s));
      m.compose(p, q, one);
      portals.setMatrixAt(i, m);
    }
    this.scene.add(portals);
    this.portals = portals;

    // wires
    const pts = [];
    const addLine = (a, b) => { pts.push(a.x, a.y, a.z, b.x, b.y, b.z); };
    const tracks = [0, TRACK_B_LAT];
    for (let i = 0; i < count - 1; i++) {
      const s0 = 24 + i * step;
      const s1 = s0 + step;
      for (let t = 0; t < tracks.length; t++) {
        const lat = tracks[t];
        const stagger = (i % 2 ? 0.16 : -0.16);
        const segs = 8;
        let prevC = null;
        let prevM = null;
        for (let j = 0; j <= segs; j++) {
          const f = j / segs;
          const s = s0 + (s1 - s0) * f;
          const c = this.route.pointAt(s, lat + stagger * Math.sin(f * Math.PI), 7.15);
          const mm = this.route.pointAt(s, lat, 7.9 - 0.34 * Math.sin(f * Math.PI));
          if (prevC) { addLine(prevC, c); addLine(prevM, mm); }
          if (j === 2 || j === 4 || j === 6) {
            addLine(c, mm);
          }
          prevC = c; prevM = mm;
        }
      }
      // feeder wires on pole tops
      const f0 = this.route.pointAt(s0, 10.5, 9.55);
      const f1 = this.route.pointAt(s1, 10.5, 9.55);
      addLine(f0, f1);
      const g0 = this.route.pointAt(s0, -11.0, 9.55);
      const g1 = this.route.pointAt(s1, -11.0, 9.55);
      addLine(g0, g1);
    }
    const wireGeo = new THREE.BufferGeometry();
    wireGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const wires = new THREE.LineSegments(wireGeo, M.wire);
    this.scene.add(wires);
    this.wires = wires;

    // kilometre posts
    for (let s = 200; s < this.route.length; s += 200) {
      const p = this.route.pointAt(s, 3.0, 0);
      const yaw = this.route.yawAt(s);
      addLocalBox(sb, p, yaw, 0, 0.6, 0, 0.16, 1.2, 0.16, M.white);
      addLocalBox(sb, p, yaw, 0, 1.05, 0, 0.17, 0.18, 0.17, M.black);
    }
  }

  // ------------------------------------------------------------------ road
  buildRoad() {
    const sb = this.sb;
    const M = this.M;
    const L = this.route.length;
    sb.add(ribbonGeometry(this.route, 0, L, ROAD_LAT, 9.6, 0.025, 4, 2, 0.04), M.dirt);
    sb.add(ribbonGeometry(this.route, 0, L, ROAD_LAT, 7.4, 0.06, 4, 1, 0.035), M.asphalt);
    for (const off of [-3.55, 3.55]) {
      sb.add(ribbonGeometry(this.route, 0, L, ROAD_LAT + off, 0.13, 0.075, 4, 1, 0.06), M.platformLine);
    }
    // dashed centre line
    for (let s = 8; s < L; s += 8) {
      const p = this.route.pointAt(s, ROAD_LAT, 0.08);
      const yaw = this.route.yawAt(s);
      sb.box(0.13, 0.01, 3.4, M.platformLine, p.x, 0.08, p.z, 0, yaw, 0);
    }
    // town sidewalk
    sb.add(ribbonGeometry(this.route, 1230, 1580, 23.4, 1.8, 0.1, 3, 1, 0.1), M.concrete);
    sb.add(verticalRibbon(this.route, 1230, 1580, 22.5, 0.06, 0.1, -1, 3, 0.1), M.concreteDark);
    // village sidewalk
    sb.add(ribbonGeometry(this.route, 2330, 2980, 23.5, 1.6, 0.09, 4, 1, 0.1), M.concretePlain);
  }

  // ------------------------------------------------------------------ crossing
  buildCrossing() {
    const sb = this.sb;
    const M = this.M;
    const p = this.route.pointAt(CROSSING_S, 0, 0);
    const n = this.route.normalAt(CROSSING_S);
    const yawRoad = Math.atan2(n.x, n.z);
    const base = { x: p.x, z: p.z };
    // asphalt across the track
    sb.box(7.4, 0.035, 250, M.asphalt, p.x, 0.075, p.z, 0, yawRoad, 0);
    for (const lx of [-3.55, 3.55]) {
      addLocalBox(sb, base, yawRoad, lx, 0.085, 0, 0.14, 0.01, 250, M.platformLine);
    }
    for (let lz = -118; lz < 118; lz += 8) {
      addLocalBox(sb, base, yawRoad, 0, 0.09, lz, 0.13, 0.01, 3.4, M.platformLine);
    }
    // rubber deck over rails
    sb.box(7.4, 0.07, 9.5, M.metalDark, p.x, 0.5, p.z, 0, yawRoad, 0);
    sb.box(7.4, 0.05, 2.6, M.rubber, p.x, 0.58, p.z, 0, yawRoad, 0);
    // crossbucks
    for (const lat of [-10.5, 10.5]) {
      const cp = this.route.pointAt(CROSSING_S, lat, 0);
      const cy = yawRoad;
      addLocalBox(sb, cp, cy, 0, 1.8, 0, 0.16, 3.6, 0.16, M.metal);
      addLocalBox(sb, cp, cy, 0, 3.15, 0.12, 1.7, 0.24, 0.06, M.white, 0, 0, 0.75);
      addLocalBox(sb, cp, cy, 0, 3.15, 0.13, 1.7, 0.24, 0.06, M.white, 0, 0, -0.75);
      addLocalBox(sb, cp, cy, 0, 3.75, 0, 0.7, 0.7, 0.05, M.red);
      addLocalBox(sb, cp, cy, 0, 3.75, 0.03, 0.2, 0.5, 0.06, M.white);
    }
    // warning signs facing the road
    const signTex = signTexture('ПЕРЕЕЗД', { w: 512, h: 160, bg: '#f2ecdc', fg: '#1c1c1c', border: '#b52c22', font: 'bold 66px "Arial Narrow", Arial, sans-serif', sub: 'ОСТОРОЖНО · ПОЕЗД' });
    for (const lat of [-11.5, 11.5]) {
      const sp = this.route.pointAt(CROSSING_S, lat, 0);
      const mesh = makeSignMesh(signTex, 2.6, 0.82, { emissive: 0.15 });
      mesh.position.set(sp.x, 1.6, sp.z);
      const nn = this.route.normalAt(CROSSING_S);
      mesh.rotation.y = Math.atan2(-nn.x, -nn.z) + (lat > 0 ? 0 : Math.PI);
      this.scene.add(mesh);
      this.signs.push(mesh);
    }
    this.crossingStatic = { base, yawRoad };
  }

  _buildCrossingDynamics() {
    const M = this.M;
    const p = this.route.pointAt(CROSSING_S, 0, 0);
    const n = this.route.normalAt(CROSSING_S);
    const t = this.route.tangentAt(CROSSING_S);
    const yawRoad = Math.atan2(n.x, n.z);
    const makePost = (lat, tangentOffset, dirSign) => {
      const g = new THREE.Group();
      const pos = this.route.pointAt(CROSSING_S, lat, 0);
      g.position.set(pos.x + t.x * tangentOffset, 0, pos.z + t.z * tangentOffset);
      g.rotation.y = yawRoad;
      const b = new MeshBuilder();
      b.box(0.26, 3.4, 0.26, M.metalDark, 0, 1.7, 0);
      b.box(0.62, 0.22, 0.62, M.concretePlain, 0, 0.11, 0);
      b.box(0.4, 0.55, 0.24, M.metalDark, 0, 2.45, 0);
      b.box(0.2, 0.2, 0.1, M.taillight, 0, 2.7, 0.2);
      b.box(0.2, 0.2, 0.1, M.taillight, 0, 2.3, 0.2);
      b.build(g, { castShadow: true });
      // boom
      const boom = new THREE.Group();
      boom.position.y = 3.15;
      const bb = new MeshBuilder();
      for (let i = 0; i < 7; i++) {
        const mat = i % 2 ? M.white : M.red;
        bb.box(0.98, 0.13, 0.13, mat, dirSign * (0.5 + i * 1.0), 0, 0);
      }
      bb.box(0.3, 0.18, 0.18, M.red, dirSign * 7.35, 0, 0);
      bb.build(boom, { castShadow: true });
      g.add(boom);
      // lights + glow
      const lights = [];
      const glow = glowTexture('#ff2a1e');
      for (const y of [2.7, 2.3]) {
        const sp = makeSprite(glow, 0xff2a1e, 1.5, 0);
        sp.position.set(0, y, 0.25);
        g.add(sp);
        lights.push(sp);
      }
      this.scene.add(g);
      this.crossing.booms.push({ group: boom, dirSign, target: 0 });
      this.crossing.lights.push(...lights);
      return g;
    };
    makePost(10.2, 4.3, -1);
    makePost(-10.2, -4.3, 1);
    // crossing bell boxes
    const bell = new THREE.Group();
    const bp = this.route.pointAt(CROSSING_S, 10.2, 0);
    bell.position.set(bp.x + t.x * 4.3, 0, bp.z + t.z * 4.3);
    bell.rotation.y = yawRoad;
    const bb = new MeshBuilder();
    bb.box(0.3, 0.4, 0.3, M.black, 0, 3.3, 0);
    bb.build(bell, { castShadow: true });
    this.scene.add(bell);
    this.crossingBell = bell;
  }

  // ------------------------------------------------------------------ signals
  buildSignals() {
    for (const def of SIGNALS) {
      const g = new THREE.Group();
      const p = this.route.pointAt(def.s, 3.4, 0);
      g.position.copy(p);
      g.rotation.y = this.route.yawAt(def.s);
      const b = new MeshBuilder();
      const M = this.M;
      b.box(0.5, 0.3, 0.5, M.concretePlain, 0, 0.15, 0);
      b.cyl(0.1, 0.12, 4.0, 8, M.metalDark, 0, 2.0, 0);
      b.box(0.5, 1.25, 0.32, M.black, 0, 4.25, 0);
      b.box(0.58, 1.35, 0.12, M.metalDark, 0, 4.25, -0.1);
      // ladder
      b.box(0.04, 3.0, 0.04, M.metal, -0.28, 2.2, -0.22);
      b.box(0.04, 3.0, 0.04, M.metal, 0.28, 2.2, -0.22);
      for (let y = 0.9; y < 3.8; y += 0.35) {
        b.box(0.56, 0.035, 0.035, M.metal, 0, y, -0.22);
      }
      b.box(0.22, 0.5, 0.06, M.plate, 0, 5.05, 0.02);
      b.build(g, { castShadow: true });
      const lensDefs = [
        { key: 'red', y: 4.58, color: 0xff2a1e },
        { key: 'yellow', y: 4.25, color: 0xffc21e },
        { key: 'green', y: 3.92, color: 0x2bff6a },
      ];
      const lenses = {};
      const sprites = {};
      for (const ld of lensDefs) {
        const mat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.105, 18), mat);
        lens.position.set(0, ld.y, 0.17);
        g.add(lens);
        const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.16, 12, 1, true), M.metalDark);
        hood.rotation.x = Math.PI / 2;
        hood.position.set(0, ld.y, 0.23);
        g.add(hood);
        const glow = glowTexture(ld.key === 'red' ? '#ff3a26' : ld.key === 'yellow' ? '#ffc21e' : '#3aff7a');
        const sp = makeSprite(glow, ld.color, 1.25, 0);
        sp.position.set(0, ld.y, 0.3);
        g.add(sp);
        lenses[ld.key] = mat;
        sprites[ld.key] = sp;
      }
      this.scene.add(g);
      const sig = { ...def, group: g, lenses, sprites, state: 'green' };
      this.signals.push(sig);
      this.signalMap[def.id] = sig;
    }
    this.signals.sort((a, b) => a.s - b.s);
  }

  setSignalState(id, state) {
    const sig = this.signalMap[id];
    if (!sig) return;
    sig.state = state;
    const colors = { red: 0xff2a1e, yellow: 0xffc21e, green: 0x2bff6a };
    for (const key of ['red', 'yellow', 'green']) {
      const active = key === state;
      sig.lenses[key].color.setHex(active ? colors[key] : 0x151515);
      sig.sprites[key].material.opacity = active ? 0.85 : 0;
      sig.sprites[key].visible = active;
    }
  }

  setAllSignalStates() {
    for (const sig of this.signals) {
      if (sig.kind === 'block') this.setSignalState(sig.id, 'green');
      else this.setSignalState(sig.id, 'red');
    }
  }

  nextSignal(s) {
    for (const sig of this.signals) if (sig.s >= s - 4) return sig;
    return null;
  }

  // ------------------------------------------------------------------ power lines
  buildPowerLines() {
    const sb = this.sb;
    const M = this.M;
    const pts = [];
    let prev = null;
    let prevS = 0;
    for (let s = 180; s < this.route.length; s += 54) {
      const p = this.route.pointAt(s, 33.5, 0);
      const yaw = this.route.yawAt(s);
      addLocalBox(sb, p, yaw, 0, 3.6, 0, 0.18, 7.2, 0.18, M.woodDark);
      addLocalBox(sb, p, yaw, 0, 6.8, 0, 2.2, 0.12, 0.14, M.woodDark);
      for (const lx of [-0.85, 0.85]) {
        addLocalBox(sb, p, yaw, lx, 6.95, 0, 0.1, 0.16, 0.1, M.insulator);
      }
      const top = this.route.pointAt(s, 33.5, 7.05);
      if (prev) {
        for (const lx of [-0.85, 0.85]) {
          const a = localToWorld(prev, this.route.yawAt(prevS), lx, 0);
          const b = localToWorld(top, yaw, lx, 0);
          const mid = new THREE.Vector3((a.x + b.x) / 2, 6.65, (a.z + b.z) / 2);
          pts.push(a.x, 6.95, a.z, mid.x, mid.y, mid.z, mid.x, mid.y, mid.z, b.x, 6.95, b.z);
        }
      }
      prev = top; prevS = s;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const lines = new THREE.LineSegments(g, M.wire);
    this.scene.add(lines);
  }

  // ------------------------------------------------------------------ atmosphere
  buildClouds() {
    const rnd = mulberry32(2024);
    const tex = cloudTexture(3);
    this.clouds = [];
    for (let i = 0; i < 16; i++) {
      const s = 100 + rnd() * (this.route.length - 200);
      const lat = -700 + rnd() * 1400;
      const p = this.route.pointAt(s, lat, 230 + rnd() * 220);
      const mat = new THREE.SpriteMaterial({
        map: tex, color: 0xfff1dd, transparent: true, opacity: 0.32 + rnd() * 0.2,
        depthWrite: false, fog: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.copy(p);
      const sc = 260 + rnd() * 420;
      sp.scale.set(sc, sc * 0.45, 1);
      sp.renderOrder = -5;
      this.scene.add(sp);
      this.clouds.push({ sprite: sp, baseX: p.x, drift: 1 + rnd() * 2 });
    }
  }

  buildSmoke() {
    if (!this.smokeEmitters.length) return;
    const N = 90;
    const pos = new Float32Array(N * 3);
    this.smokeData = [];
    const rnd = mulberry32(777);
    for (let i = 0; i < N; i++) {
      const e = this.smokeEmitters[i % this.smokeEmitters.length];
      this.smokeData.push({
        x: e.x + (rnd() - 0.5) * 2, y: e.y + rnd() * 20, z: e.z + (rnd() - 0.5) * 2,
        life: rnd() * 20, speed: 1.2 + rnd() * 1.8, drift: 1.2 + rnd() * 2.2,
        emitter: e,
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: smokeTexture(), color: 0xcfcabe, size: 13, transparent: true,
      opacity: 0.36, depthWrite: false, sizeAttenuation: true,
    });
    this.smoke = new THREE.Points(geo, mat);
    this.smoke.frustumCulled = false;
    this.scene.add(this.smoke);
  }

  buildRain() {
    const N = 1200;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 6);
    this.rainData = [];
    const rnd = mulberry32(313);
    for (let i = 0; i < N; i++) {
      this.rainData.push({
        x: (rnd() - 0.5) * 70, y: rnd() * 26, z: (rnd() - 0.5) * 70,
        v: 18 + rnd() * 14, len: 0.5 + rnd() * 0.8,
      });
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xb8cfdd, transparent: true, opacity: 0.32 });
    this.rain = new THREE.LineSegments(geo, mat);
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.scene.add(this.rain);
    this.rainGroup = new THREE.Group();
  }

  setRain(on) {
    this.rainOn = on;
    if (this.rain) this.rain.visible = on;
    if (on) {
      this.sun.intensity = 1.7;
      this.hemi.intensity = 0.7;
      this.ambient.intensity = 0.3;
    } else {
      this.sun.intensity = 2.55;
      this.hemi.intensity = 0.85;
      this.ambient.intensity = 0.22;
    }
  }

  buildLampSprites() {
    if (!this.lampPositions.length) return;
    const tex = glowTexture('#ffd28a');
    const mat = new THREE.SpriteMaterial({
      map: tex, color: 0xffcf8a, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.lampSprites = [];
    for (const p of this.lampPositions) {
      const sp = new THREE.Sprite(mat);
      sp.position.set(p.x, p.y, p.z);
      sp.scale.set(3.2, 3.2, 1);
      this.scene.add(sp);
      this.lampSprites.push(sp);
    }
  }

  // ------------------------------------------------------------------ update
  update(dt, time, camera, player) {
    this.time = time;
    this.sky.position.copy(camera.position);
    this.sunSprite.position.copy(camera.position).addScaledVector(this.sunDir, 3400);
    const pp = this.route.pointAt(player.frontS, 0, 0);
    this.sun.position.copy(pp).addScaledVector(this.sunDir, 230);
    this.sunTarget.position.copy(pp);
    this.sunTarget.updateMatrixWorld();
    // clouds drift
    for (const c of this.clouds) {
      c.sprite.position.x += c.drift * dt;
      if (c.sprite.position.x > c.baseX + 180) c.sprite.position.x = c.baseX - 180;
    }
    // smoke
    if (this.smoke) {
      const arr = this.smoke.geometry.attributes.position.array;
      for (let i = 0; i < this.smokeData.length; i++) {
        const p = this.smokeData[i];
        p.life += dt;
        p.y += p.speed * dt;
        p.x += p.drift * dt;
        if (p.life > 26) {
          p.life = 0;
          p.x = p.emitter.x + (Math.random() - 0.5) * 2;
          p.y = p.emitter.y;
          p.z = p.emitter.z + (Math.random() - 0.5) * 2;
        }
        arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z;
      }
      this.smoke.geometry.attributes.position.needsUpdate = true;
    }
    // rain
    if (this.rainOn && this.rain) {
      const arr = this.rain.geometry.attributes.position.array;
      const cx = camera.position.x, cz = camera.position.z;
      for (let i = 0; i < this.rainData.length; i++) {
        const r = this.rainData[i];
        r.y -= r.v * dt;
        if (r.y < 0) { r.y = 24; r.x = (Math.random() - 0.5) * 70; r.z = (Math.random() - 0.5) * 70; }
        arr[i * 6] = cx + r.x; arr[i * 6 + 1] = r.y; arr[i * 6 + 2] = cz + r.z;
        arr[i * 6 + 3] = cx + r.x; arr[i * 6 + 4] = r.y + r.len; arr[i * 6 + 5] = cz + r.z;
      }
      this.rain.geometry.attributes.position.needsUpdate = true;
    }
    // crossing
    const playerDist = Math.abs(player.frontS - CROSSING_S);
    const aiDist = Math.abs(this.living.aiS - CROSSING_S);
    const near = playerDist < 300 || aiDist < 330;
    if (!this.crossing.active && near) this.crossing.active = true;
    else if (this.crossing.active && !near && playerDist > 360 && aiDist > 380) this.crossing.active = false;
    this.crossing.playerDist = playerDist;
    const target = this.crossing.active ? 1 : 0;
    const blink = this.crossing.active && (Math.sin(time * 8.5) > 0);
    for (const b of this.crossing.booms) {
      const goal = b.dirSign < 0 ? -1.38 * target : 1.38 * target;
      b.group.rotation.z = damp(b.group.rotation.z, goal, 5, dt);
    }
    for (const l of this.crossing.lights) {
      l.material.opacity = blink ? 0.95 : 0.02;
      l.visible = true;
    }
    // living world
    this.living.crossingClosed = this.crossing.active;
    this.living.update(dt, time, player);
    // extra animations
    for (const fn of this.extraUpdaters) fn(dt, time);
    // signal glow flicker
    for (const sig of this.signals) {
      for (const key of ['red', 'yellow', 'green']) {
        const sp = sig.sprites[key];
        if (sp.visible) sp.material.opacity = 0.72 + Math.sin(time * 5 + sig.s) * 0.12;
      }
    }
  }
}
