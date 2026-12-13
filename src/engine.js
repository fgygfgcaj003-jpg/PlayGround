import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  grassTexture, asphaltTexture, snowTexture, waterTexture, dirtTexture,
  glowSprite, smokeSprite, statusIconTexture, signTexture,
} from './textures.js';
import {
  buildModel, buildConstruction, makeCar, makeTruck, makeBus, makePerson,
  makeTree, disposeGroup, smokeSystems, nightMaterials,
} from './models.js';
import { GRID_W, GRID_H, TILE } from './sim.js';
import { BUILDINGS, VEHICLES, footprint } from './catalog.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

const ROOF_Y = {
  panel5: 15.6, panel9: 26.9, house: 7.0, dorm: 11.8, shop: 4.8, kiosk: 3.7,
  school: 8.0, clinic: 8.3, park: 2.0, boiler: 18.0, tpp: 17.2, water: 17.5,
  mine: 15.0, factory: 22.5, farm: 15.5, warehouse: 7.1,
  stroybase: 10.5, avtopark: 6.0, npp: 36.0, rail: 8.0, port: 18.0,
};

const CAR_COLORS = [0xb9b3a2, 0x8e2f24, 0x36506b, 0x57604d, 0xc7c0ae, 0x6b5e4c, 0x2f3336, 0x9a8355];
const COATS = [0x4d5256, 0x5c4a3e, 0x3b4a54, 0x6b5a45, 0x54404a];

function makeCloudTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  for (let i = 0; i < 26; i++) {
    const x = 40 + Math.random() * 176;
    const y = 40 + Math.random() * 48;
    const r = 14 + Math.random() * 34;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,.5)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class CityEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.sim = null;
    this.animSpeed = 1;
    this.selectedId = null;
    this.buildTool = null;
    this.hoverCell = null;
    this.agents = [];
    this.fleetAgents = [];
    this.workVehicles = [];
    this.trafficTimer = 0;
    this.timeOfDay = 16.1;
    this.autoOrbit = true;
    this.autoOrbitTime = 0;
    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.pointers = new Map();
    this.drag = null;
    this.pinch = null;
    this.cameraTarget = new THREE.Vector3(0, 0, 4);
    this.cameraState = { dist: 178, yaw: -0.62, pitch: 0.92 };
    this.keys = new Set();
    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.nightFactor = 0;
    this.weather = { temp: -5, snow: .5, precip: 'snow' };
    this.callbacks = {};
    this.roadDirty = false;
    this.roadRebuildAt = 0;

    this.initRenderer();
    this.initScene();
    this.initSky();
    this.initGround();
    this.initRoads();
    this.initGhost();
    this.initParticles();
    this.initForest();
    this.initDecor();
    this.initAgents();
    this.bindInput();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.renderer.setAnimationLoop(() => this.frame());
  }

  on(name, fn) { this.callbacks[name] = fn; return this; }
  emit(name, ...a) { try { this.callbacks[name]?.(...a); } catch (e) { console.error(e); } }

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 1.5 : 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setClearColor(0x9aa7a4);
  }

  initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xaab4ae, 190, 520);
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.5, 1200);
    this.camera.position.set(90, 130, 150);
    this.camera.lookAt(this.cameraTarget);

    this.hemi = new THREE.HemisphereLight(0xcfd8d1, 0x4c4a3e, .75);
    this.scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0xffffff, .25);
    this.scene.add(this.ambient);
    this.sun = new THREE.DirectionalLight(0xffe0b0, 2.4);
    this.sun.position.set(90, 130, 60);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(window.innerWidth < 900 ? 1024 : 2048, window.innerWidth < 900 ? 1024 : 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -140; sc.right = 140; sc.top = 140; sc.bottom = -140; sc.near = 1; sc.far = 420;
    this.sun.shadow.bias = -0.0009;
    this.sun.shadow.normalBias = .4;
    this.scene.add(this.sun);
    this.scene.add(this.sun.target);
    this.moon = new THREE.DirectionalLight(0x8fa9c9, .18);
    this.moon.position.set(-80, 100, -60);
    this.scene.add(this.moon);

    this.world = new THREE.Group();
    this.scene.add(this.world);
    this.buildingsGroup = new THREE.Group();
    this.world.add(this.buildingsGroup);
    this.decorGroup = new THREE.Group();
    this.world.add(this.decorGroup);
    this.agentGroup = new THREE.Group();
    this.world.add(this.agentGroup);
    this.statusGroup = new THREE.Group();
    this.world.add(this.statusGroup);
  }

  initSky() {
    const geo = new THREE.SphereGeometry(620, 32, 20);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x5d7f96) },
        bottomColor: { value: new THREE.Color(0xd9c7a6) },
        sunColor: { value: new THREE.Color(0xffdcae) },
        sunDir: { value: new THREE.Vector3(0.5, 0.4, 0.3) },
        sunStrength: { value: .7 },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor; uniform vec3 bottomColor; uniform vec3 sunColor;
        uniform vec3 sunDir; uniform float sunStrength;
        varying vec3 vDir;
        void main() {
          float h = smoothstep(-0.12, 0.72, vDir.y);
          vec3 col = mix(bottomColor, topColor, h);
          float d = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
          float glow = pow(d, 24.0) * sunStrength;
          col += sunColor * glow * 0.75;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    this.sky = new THREE.Mesh(geo, this.skyMat);
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);

    // stars
    const starGeo = new THREE.BufferGeometry();
    const N = 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(Math.random() * .9);
      const r = 540;
      pos[i * 3] = Math.sin(b) * Math.cos(a) * r;
      pos[i * 3 + 1] = Math.cos(b) * r * .9 + 30;
      pos[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({ color: 0xdfe7ec, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.stars = new THREE.Points(starGeo, this.starMat);
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);

    const glow = glowSprite();
    this.sunSpriteMat = new THREE.SpriteMaterial({ map: glow, color: 0xffdca0, transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.sunSprite = new THREE.Sprite(this.sunSpriteMat);
    this.sunSprite.scale.set(65, 65, 1);
    this.scene.add(this.sunSprite);
    this.moonMat = new THREE.SpriteMaterial({ map: glow, color: 0xcdd9e6, transparent: true, opacity: .6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    this.moonSprite = new THREE.Sprite(this.moonMat);
    this.moonSprite.scale.set(26, 26, 1);
    this.scene.add(this.moonSprite);

    // clouds
    this.clouds = [];
    const cloudTex = makeCloudTexture();
    for (let i = 0; i < 10; i++) {
      const m = new THREE.SpriteMaterial({ map: cloudTex, color: 0xf1eee6, transparent: true, opacity: .26, depthWrite: false, fog: false });
      const s = new THREE.Sprite(m);
      s.position.set((Math.random() - .5) * 540, 75 + Math.random() * 70, (Math.random() - .5) * 500);
      const sc = 70 + Math.random() * 110;
      s.scale.set(sc, sc * .46, 1);
      this.clouds.push(s);
      this.scene.add(s);
    }
  }

  initGround() {
    this.grassMat = new THREE.MeshStandardMaterial({ map: grassTexture(), color: 0xa9ac8e, roughness: 1, metalness: 0 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(860, 700), this.grassMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    this.world.add(ground);

    // Buildable terrain patch slightly darker
    const patchMat = new THREE.MeshStandardMaterial({ map: grassTexture().clone(), color: 0x939876, roughness: 1 });
    patchMat.map.repeat.set(26, 21);
    patchMat.map.needsUpdate = true;
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(GRID_W * TILE + 3, GRID_H * TILE + 3), patchMat);
    patch.rotation.x = -Math.PI / 2;
    patch.position.y = -0.025;
    patch.receiveShadow = true;
    this.world.add(patch);

    // snow overlay
    this.snowMat = new THREE.MeshStandardMaterial({
      map: snowTexture(), color: 0xffffff, transparent: true, opacity: 0, roughness: 1, depthWrite: false,
    });
    this.snowPlane = new THREE.Mesh(new THREE.PlaneGeometry(GRID_W * TILE + 30, GRID_H * TILE + 30), this.snowMat);
    this.snowPlane.rotation.x = -Math.PI / 2;
    this.snowPlane.position.y = .015;
    this.snowPlane.receiveShadow = true;
    this.world.add(this.snowPlane);

    // river / lake to the north
    const waterMat = new THREE.MeshStandardMaterial({ map: waterTexture(), color: 0x6f8f96, roughness: .2, metalness: .35, transparent: true, opacity: .85 });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(680, 95), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -0.015, -245);
    this.world.add(water);
    this.waterMat = waterMat;
    // banks
    const bankMat = new THREE.MeshStandardMaterial({ color: 0x6c6b55, roughness: 1 });
    for (const z of [-197, -292]) {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(680, 1.2, 6), bankMat);
      bank.position.set(0, -.15, z); bank.receiveShadow = true; this.world.add(bank);
    }

    // distant hills
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x59634d, roughness: 1, flatShading: true });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = 320 + Math.random() * 90;
      const h = 20 + Math.random() * 38;
      const hill = new THREE.Mesh(new THREE.SphereGeometry(50 + Math.random() * 55, 7, 5), hillMat);
      hill.position.set(Math.cos(a) * r, -8, Math.sin(a) * r);
      hill.scale.y = h / 60;
      hill.receiveShadow = true;
      this.world.add(hill);
    }

    // boundary stakes
    const stakeMat = new THREE.MeshStandardMaterial({ color: 0xc9c0a6, roughness: .8 });
    const mx = GRID_W * TILE / 2, mz = GRID_H * TILE / 2;
    for (let x = -mx; x <= mx; x += TILE * 4) {
      for (const z of [-mz - 2, mz + 2]) {
        const s = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.1, .18), stakeMat);
        s.position.set(x, .55, z); this.world.add(s);
      }
    }
  }

  initRoads() {
    this.roadGroup = new THREE.Group();
    this.world.add(this.roadGroup);
    this.roadMat = new THREE.MeshStandardMaterial({ map: asphaltTexture().clone(), color: 0x909089, roughness: .95, metalness: .02 });
    this.roadMat.map.repeat.set(2.6, 2.6);
    this.roadMat.map.needsUpdate = true;
    this.sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x9e9c8e, roughness: .95 });
    this.markMat = new THREE.MeshStandardMaterial({ color: 0xcfc9b4, roughness: .8 });
    this.curbMat = new THREE.MeshStandardMaterial({ color: 0x8b8b80, roughness: .95 });
    this.lampPoleMat = new THREE.MeshStandardMaterial({ color: 0x4c5352, roughness: .6, metalness: .5 });
    this.lampHeadMat = new THREE.MeshStandardMaterial({ color: 0xffe7b0, emissive: 0xffc477, emissiveIntensity: 1.2 });
    this.lampGlowMat = new THREE.SpriteMaterial({ map: glowSprite(), color: 0xffc27a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    nightMaterials.push({ mat: this.lampGlowMat, day: 0, night: 1, isSprite: true });
  }

  getRoadMaterialSnow() { return this.roadMat; }

  markRoadsDirty() { this.roadDirty = true; }

  rebuildRoads(roads) {
    const old = this.roadGroup;
    if (old) {
      for (const child of [...old.children]) {
        if (child.geometry) child.geometry.dispose();
      }
      this.world.remove(old);
    }
    const g = new THREE.Group();
    this.world.add(g);
    this.roadGroup = g;
    if (!roads || roads.size === 0) return;
    const has = (x, z) => roads.has(`${x},${z}`);
    const asphaltGeos = [];
    const markGeos = [];
    const curbGeos = [];
    const sidewalkGeos = [];

    for (const key of roads) {
      const [x, z] = key.split(',').map(Number);
      const cx = (x + .5 - GRID_W / 2) * TILE;
      const cz = (z + .5 - GRID_H / 2) * TILE;
      const pg = new THREE.PlaneGeometry(TILE, TILE);
      pg.rotateX(-Math.PI / 2); pg.translate(cx, .055, cz);
      asphaltGeos.push(pg);

      const n = has(x, z - 1), s = has(x, z + 1), w = has(x - 1, z), e = has(x + 1, z);
      const count = [n, s, w, e].filter(Boolean).length;

      // Разметка: прерывистая осевая на прямых участках
      if ((e || w) && !(n || s)) {
        for (let i = -1; i <= 1; i++) {
          const mg = new THREE.PlaneGeometry(1.55, .15); mg.rotateX(-Math.PI / 2);
          mg.translate(cx + i * 2.35, .075, cz); markGeos.push(mg);
        }
      } else if ((n || s) && !(e || w)) {
        for (let i = -1; i <= 1; i++) {
          const mg = new THREE.PlaneGeometry(.15, 1.55); mg.rotateX(-Math.PI / 2);
          mg.translate(cx, .075, cz + i * 2.35); markGeos.push(mg);
        }
      }

      // Бордюры по свободным краям
      if (!n) sidewalkGeos.push(this.curbGeo(cx, cz - TILE / 2 + .35, TILE, .7, 0));
      if (!s) sidewalkGeos.push(this.curbGeo(cx, cz + TILE / 2 - .35, TILE, .7, 0));
      if (!w) sidewalkGeos.push(this.curbGeo(cx - TILE / 2 + .35, cz, .7, TILE - 1.4, 0));
      if (!e) sidewalkGeos.push(this.curbGeo(cx + TILE / 2 - .35, cz, .7, TILE - 1.4, 0));
    }

    const addMerged = (geos, mat, y) => {
      if (!geos.length) return;
      const merged = mergeGeometries(geos, false);
      geos.forEach(x => x.dispose());
      if (!merged) return;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      g.add(mesh);
    };
    addMerged(asphaltGeos, this.roadMat);
    addMerged(markGeos, this.markMat);
    addMerged(sidewalkGeos, this.sidewalkMat);

    // street lamps along a deterministic subset
    let li = 0;
    for (const key of roads) {
      const [x, z] = key.split(',').map(Number);
      if ((x * 7 + z * 11) % 17 !== 0) continue;
      if (li++ > 46) break;
      const cx = (x + .5 - GRID_W / 2) * TILE;
      const cz = (z + .5 - GRID_H / 2) * TILE;
      const side = !has(x, z - 1) ? -1 : !has(x, z + 1) ? 1 : 0;
      const lamp = new THREE.Group();
      lamp.position.set(cx + (side === 0 ? TILE / 2 - .6 : 0), .05, cz + side * (TILE / 2 - .6));
      lamp.rotation.y = side === 0 ? 0 : -side * Math.PI / 2;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.075, .11, 4.8, 6), this.lampPoleMat);
      pole.position.y = 2.4; pole.castShadow = true; lamp.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.25, .08, .08), this.lampPoleMat);
      arm.position.set(-.55 * (side === 0 ? 1 : 0), 4.75, 0); lamp.add(arm);
      const head = new THREE.Mesh(new THREE.BoxGeometry(.55, .14, .28), this.lampHeadMat);
      head.position.set(side === 0 ? -.95 : 0, 4.78, 0); lamp.add(head);
      const glow = new THREE.Sprite(this.lampGlowMat);
      glow.position.copy(head.position); glow.position.y -= .1; glow.scale.set(3.2, 3.2, 1);
      lamp.add(glow);
      g.add(lamp);
    }
  }

  curbGeo(x, z, w, d) {
    const geo = new THREE.BoxGeometry(w, .13, d);
    geo.translate(x, .1, z);
    return geo;
  }

  initGhost() {
    this.ghost = new THREE.Group();
    this.ghost.visible = false;
    this.scene.add(this.ghost);
    this.ghostFillMat = new THREE.MeshBasicMaterial({ color: 0x8fbf6a, transparent: true, opacity: .24, depthWrite: false });
    this.ghostVolumeMat = new THREE.MeshBasicMaterial({ color: 0x8fbf6a, transparent: true, opacity: .06, depthWrite: false, side: THREE.DoubleSide });
    this.ghostLineMat = new THREE.LineBasicMaterial({ color: 0xa9d986, transparent: true, opacity: .9 });
    this.ghostFill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.ghostFillMat);
    this.ghostFill.rotation.x = -Math.PI / 2;
    this.ghostFill.position.y = .12;
    this.ghost.add(this.ghostFill);
    this.ghostVolume = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), this.ghostVolumeMat);
    this.ghost.add(this.ghostVolume);
    this.ghostBox = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
      this.ghostLineMat
    );
    this.ghost.add(this.ghostBox);

    // selection
    this.selection = new THREE.Group();
    this.selection.visible = false;
    this.selectionMat = new THREE.MeshBasicMaterial({ color: 0xd9a441, transparent: true, opacity: .65, depthWrite: false });
    this.selectionFill = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xd9a441, transparent: true, opacity: .08, depthWrite: false }));
    this.selectionFill.rotation.x = -Math.PI / 2;
    this.selection.add(this.selectionFill);
    this.selectionEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0xf0c46a, transparent: true, opacity: .95 }));
    this.selection.add(this.selectionEdges);
    this.scene.add(this.selection);
  }

  initParticles() {
    // snow
    const N = 1600;
    const pos = new Float32Array(N * 3);
    const seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - .5) * 330;
      pos[i * 3 + 1] = Math.random() * 80;
      pos[i * 3 + 2] = (Math.random() - .5) * 290;
      seeds[i] = Math.random() * 100;
    }
    this.weatherGeo = new THREE.BufferGeometry();
    this.weatherGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.weatherSeeds = seeds;
    this.weatherMat = new THREE.PointsMaterial({
      map: smokeSprite(), color: 0xeaf2f4, size: .45, transparent: true, opacity: 0,
      depthWrite: false, sizeAttenuation: true,
    });
    this.weatherPoints = new THREE.Points(this.weatherGeo, this.weatherMat);
    this.weatherPoints.frustumCulled = false;
    this.scene.add(this.weatherPoints);

    // smoke age uniforms
    this.smokeTime = 0;
  }

  initForest() {
    const pines = [];
    const birches = [];
    const inBuild = (x, z) => Math.abs(x) < GRID_W * TILE / 2 + 12 && Math.abs(z) < GRID_H * TILE / 2 + 12;
    const rand = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(1234567);
    for (let i = 0; i < 260; i++) {
      const a = rand() * Math.PI * 2;
      const r = 240 + rand() * 210;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r * .85;
      if (inBuild(x, z)) continue;
      if (z < -188 && z > -300) continue;
      (rand() > .4 ? pines : birches).push({ x, z, s: .8 + rand() * 1.5 });
    }
    // clumps near town edges
    for (let i = 0; i < 70; i++) {
      const edge = Math.floor(rand() * 4);
      let x, z;
      const ox = GRID_W * TILE / 2 + 14 + rand() * 26;
      const oz = GRID_H * TILE / 2 + 14 + rand() * 22;
      if (edge === 0) { x = (rand() - .5) * 300; z = -oz; }
      else if (edge === 1) { x = (rand() - .5) * 300; z = oz; }
      else if (edge === 2) { x = -ox; z = (rand() - .5) * 260; }
      else { x = ox; z = (rand() - .5) * 260; }
      if (inBuild(x, z)) continue;
      (rand() > .5 ? pines : birches).push({ x, z, s: .8 + rand() * 1.4 });
    }

    const trunkGeo = new THREE.CylinderGeometry(.18, .3, 3.0, 6);
    const pineGeo = new THREE.ConeGeometry(1.6, 4.2, 7);
    const pineGeo2 = new THREE.ConeGeometry(1.1, 3.0, 7);
    const pineGeo3 = new THREE.ConeGeometry(.65, 2.2, 7);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4a34, roughness: 1 });
    const pineMat = new THREE.MeshStandardMaterial({ color: 0x3d5639, roughness: 1 });
    const birchTrunk = new THREE.MeshStandardMaterial({ color: 0xcfcfc4, roughness: .95 });
    const birchLeaf = new THREE.MeshStandardMaterial({ color: 0x71864c, roughness: 1 });
    const leafGeo = new THREE.SphereGeometry(1.5, 7, 5);
    const dummy = new THREE.Object3D();

    const makeInst = (geo, mat, list, y, scaleY, offsetX = 0) => {
      const inst = new THREE.InstancedMesh(geo, mat, list.length);
      inst.castShadow = true; inst.receiveShadow = true;
      list.forEach((t, i) => {
        dummy.position.set(t.x + offsetX * t.s, y * t.s, t.z);
        dummy.scale.set(t.s, t.s * scaleY, t.s);
        dummy.rotation.y = Math.random() * Math.PI;
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      this.world.add(inst);
    };
    if (pines.length) {
      makeInst(trunkGeo, trunkMat, pines, 1.5, 1);
      makeInst(pineGeo, pineMat, pines, 4.6, 1);
      makeInst(pineGeo2, pineMat, pines, 6.4, 1);
      makeInst(pineGeo3, pineMat, pines, 7.9, 1);
    }
    if (birches.length) {
      makeInst(trunkGeo, birchTrunk, birches, 2.0, 1.35);
      makeInst(leafGeo, birchLeaf, birches, 5.4, 1);
    }
  }

  initDecor() {
    // bus shelter on main road
    const shelter = new THREE.Group();
    const wx = (2 + .5 - GRID_W / 2) * TILE;
    const wz = (12 + .5 - GRID_H / 2) * TILE + 3.4;
    shelter.position.set(wx, 0, wz);
    const frame = new THREE.MeshStandardMaterial({ color: 0x64706d, roughness: .5, metalness: .4 });
    for (const x of [-2.2, 2.2]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.8, 6), frame);
      p.position.set(x, 1.4, 0); p.castShadow = true; shelter.add(p);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(5.2, .12, 2.3), new THREE.MeshStandardMaterial({ color: 0x8d3a2b, roughness: .8 }));
    roof.position.y = 2.85; roof.castShadow = true; shelter.add(roof);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.8, .08), new THREE.MeshStandardMaterial({ color: 0x3e5a5e, roughness: .2, metalness: .5, transparent: true, opacity: .55 }));
    glass.position.set(0, 1.7, -.9); shelter.add(glass);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(3.6, .1, .5), new THREE.MeshStandardMaterial({ color: 0x7c5b3d, roughness: .9 }));
    seat.position.set(0, .55, -.2); shelter.add(seat);
    const signTex = signTexture('АВТОБУС', { bg: '#244457', fg: '#f5ead2', w: 384, h: 96 });
    const signM = new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xffffff, emissiveMap: signTex, emissiveIntensity: .1 });
    nightMaterials.push({ mat: signM, day: .1, night: .65 });
    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.8, .7), signM);
    signMesh.position.set(0, 2.35, -.94); shelter.add(signMesh);
    this.decorGroup.add(shelter);

    // outdoor notice board near administration
    const board = new THREE.Group();
    board.position.set(wx + 12, 0, wz + 2);
    for (const x of [-1.1, 1.1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(.1, 2.2, .1), new THREE.MeshStandardMaterial({ color: 0x6a5b43 }));
      p.position.set(x, 1.1, 0); board.add(p);
    }
    const bTex = signTexture('ПЛАН ЗАСТРОЙКИ', { bg: '#d8cfb6', fg: '#27343a', w: 512, h: 192, sub: '1999 · АДМИНИСТРАЦИЯ' });
    const bM = new THREE.MeshStandardMaterial({ map: bTex, roughness: .9 });
    const bMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.5, .94), bM);
    bMesh.position.set(0, 1.35, .06); board.add(bMesh);
    this.decorGroup.add(board);

    // benches along bus stop
    for (const [x, z] of [[3.2, 14.1], [5.1, 14.1]]) {
      const b = new THREE.Group();
      b.position.set((x + .5 - GRID_W / 2) * TILE, 0, (z + .5 - GRID_H / 2) * TILE);
      const wood = new THREE.MeshStandardMaterial({ color: 0x805f3c, roughness: .9 });
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, .13, .5), wood); seat.position.y = .45; b.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, .5, .1), wood); back.position.set(0, .72, -.2); b.add(back);
      for (const sx of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(.1, .45, .4), frame); leg.position.set(sx, .22, 0); b.add(leg);
      }
      b.traverse(o => { o.castShadow = true; });
      this.decorGroup.add(b);
    }

    // distant chimney silhouettes + radio tower
    const sil = new THREE.MeshStandardMaterial({ color: 0x6b6b63, roughness: .9 });
    for (const [x, z, h] of [[-220, -150, 44], [-190, -120, 30], [240, -170, 38], [210, 90, 26], [-250, 100, 34]]) {
      const ch = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.4, h, 8), sil);
      ch.position.set(x, h / 2, z); this.world.add(ch);
      const base = new THREE.Mesh(new THREE.BoxGeometry(16, 12, 12), new THREE.MeshStandardMaterial({ color: 0x575750, roughness: 1 }));
      base.position.set(x, 6, z + 12); this.world.add(base);
    }
    const tower = new THREE.Group();
    tower.position.set(-175, 0, -115);
    for (let i = 0; i < 3; i++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 48, 5), frame);
      const a = i / 3 * Math.PI * 2;
      leg.position.set(Math.cos(a) * 5, 24, Math.sin(a) * 5);
      leg.rotation.z = Math.cos(a) * .06; leg.rotation.x = Math.sin(a) * .06;
      tower.add(leg);
    }
    for (let i = 0; i < 5; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.4 - i * .7, .08, 4, 10), frame);
      ring.rotation.x = Math.PI / 2; ring.position.y = 8 + i * 9; tower.add(ring);
    }
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(.5, 6, 5), new THREE.MeshBasicMaterial({ color: 0xff3924 }));
    beacon.position.y = 50; tower.add(beacon);
    this.beacon = beacon;
    this.world.add(tower);

    // power pylons to the east
    const pylons = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const x = 170 + i * 38, z = -40 + (i % 2) * 16;
      const p = new THREE.Group(); p.position.set(x, 0, z);
      for (const sx of [-2.2, 2.2]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(.16, .28, 24, 5), frame);
        leg.position.set(sx, 12, 0); leg.rotation.z = -sx * .035; p.add(leg);
      }
      const cross = new THREE.Mesh(new THREE.BoxGeometry(11, .25, .25), frame); cross.position.y = 22; p.add(cross);
      const cross2 = new THREE.Mesh(new THREE.BoxGeometry(8, .2, .2), frame); cross2.position.y = 19; p.add(cross2);
      pylons.add(p);
    }
    this.world.add(pylons);

    // birds
    this.birds = [];
    const birdMat = new THREE.LineBasicMaterial({ color: 0x30383a, transparent: true, opacity: .8 });
    for (let i = 0; i < 5; i++) {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-1.4, 0, 0), new THREE.Vector3(0, .55, 0), new THREE.Vector3(1.4, 0, 0),
      ]);
      const bird = new THREE.Line(g, birdMat);
      bird.userData = { a: Math.random() * Math.PI * 2, r: 60 + Math.random() * 60, h: 45 + Math.random() * 25, sp: .08 + Math.random() * .05 };
      this.world.add(bird); this.birds.push(bird);
    }
  }

  initAgents() {
    this.pedMat = new THREE.MeshStandardMaterial({ color: 0x33393c, roughness: .9 });
    this.workVehicles = [];
  }

  // ---------- scene sync ----------
  setSim(sim) { this.sim = sim; }

  buildingRoot(id) {
    return this.buildingsGroup.children.find(c => c.userData.buildingId === id) || null;
  }

  addBuildingVisual(b, sim) {
    if (this.buildingRoot(b.id)) this.removeBuildingVisual(b.id);
    let group;
    if (b.status === 'construction') {
      group = buildConstruction(b.type, b.rot);
    } else {
      group = buildModel(b.type, { address: this.addressFor(b) });
    }
    group.userData.buildingId = b.id;
    group.userData.type = b.type;
    group.position.set(...this.buildingWorldPos(b));
    group.rotation.y = b.rot;
    this.buildingsGroup.add(group);
    return group;
  }

  addressFor(b) {
    const streets = ['ул. ЛЕНИНА', 'ул. МИРА', 'ул. ЗАВОДСКАЯ', 'ул. СЕВЕРНАЯ', 'ул. КОМСОМОЛЬСКАЯ'];
    const s = streets[(b.gx + b.gz) % streets.length];
    return `${s}, ${2 + ((b.gx * 3 + b.gz * 7) % 48)}`;
  }

  buildingWorldPos(b) {
    const cx = (b.gx + b.w / 2 - GRID_W / 2) * TILE;
    const cz = (b.gz + b.h / 2 - GRID_H / 2) * TILE;
    return [cx, 0, cz];
  }

  removeBuildingVisual(id) {
    const g = this.buildingRoot(id);
    if (!g) return;
    g.traverse(o => { if (o.userData?.smoke) smokeSystems.delete(o); });
    this.buildingsGroup.remove(g);
    disposeGroup(g);
    this.clearStatusFor(id);
  }

  replaceBuildingVisual(b) {
    this.removeBuildingVisual(b.id);
    this.addBuildingVisual(b, this.sim);
    if (this.selectedId === b.id) this.selectBuilding(b);
  }

  rebuildAll(sim) {
    this.setSim(sim);
    for (const c of [...this.buildingsGroup.children]) {
      c.traverse(o => { if (o.userData?.smoke) smokeSystems.delete(o); });
      this.buildingsGroup.remove(c); disposeGroup(c);
    }
    this.buildingsGroup.clear();
    for (const b of sim.buildings) this.addBuildingVisual(b, sim);
    this.rebuildRoads(sim.roads);
    this.syncAgents(true);
    this.updateStatuses(sim);
  }

  setSimSpeed(speed) { this.animSpeed = speed; }

  setWeather(weather) {
    this.weather = { ...weather };
    this.snowMat.opacity = clamp(weather.snow * .82, 0, .82);
    if (weather.precip === 'snow') {
      this.weatherMat.color.set(0xeaf2f4);
      this.weatherMat.size = .55;
      this.weatherMat.opacity = .85;
    } else if (weather.precip === 'rain') {
      this.weatherMat.color.set(0xa9c3ca);
      this.weatherMat.size = .3;
      this.weatherMat.opacity = .5;
    } else {
      this.weatherMat.opacity = 0;
    }
    this.roadMat.color.set(weather.snow > .5 ? 0x7f827d : 0x909089);
  }

  showGhost(gx, gz, w, h, rot, valid, height = 6) {
    const cx = (gx + w / 2 - GRID_W / 2) * TILE;
    const cz = (gz + h / 2 - GRID_H / 2) * TILE;
    this.ghost.visible = true;
    this.ghost.position.set(cx, 0, cz);
    this.ghost.rotation.y = rot;
    const sx = w * TILE - .45, sz = h * TILE - .45;
    this.ghostFill.scale.set(sx, sz, 1);
    this.ghostVolume.scale.set(sx, height, sz);
    this.ghostVolume.position.y = height / 2;
    this.ghostBox.scale.set(sx, height, sz);
    this.ghostBox.position.y = height / 2;
    const col = valid ? 0x9ad47a : 0xd05a42;
    this.ghostFillMat.color.setHex(col);
    this.ghostVolumeMat.color.setHex(col);
    this.ghostLineMat.color.setHex(valid ? 0xc3f0a3 : 0xf08c74);
  }

  hideGhost() { this.ghost.visible = false; }

  selectBuilding(b) {
    this.selectedId = b ? b.id : null;
    if (!b) { this.selection.visible = false; return; }
    this.selection.visible = true;
    const [cx, , cz] = this.buildingWorldPos(b);
    this.selection.position.set(cx, .08, cz);
    // b.w/b.h уже повёрнуты через footprint(), поэтому рамка выровнена по осям.
    this.selection.rotation.y = 0;
    const sx = b.w * TILE - .7, sz = b.h * TILE - .7;
    this.selectionFill.scale.set(sx, sz, 1);
    this.selectionEdges.scale.set(sx, 2.4, sz);
    this.selectionEdges.position.y = 1.2;
  }

  clearSelection() { this.selectedId = null; this.selection.visible = false; }

  updateStatuses(sim) {
    while (this.statusGroup.children.length) {
      const c = this.statusGroup.children.pop();
      c.material?.dispose?.();
    }
    for (const b of sim.buildings) {
      if (b.status !== 'active') continue;
      const probs = sim.buildingProblems(b);
      if (!probs.length) continue;
      const [cx, , cz] = this.buildingWorldPos(b);
      const y = (ROOF_Y[b.type] || 10) + 3.4;
      probs.slice(0, 3).forEach((p, i) => {
        const tex = statusIconTexture(p.kind);
        const m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false });
        const s = new THREE.Sprite(m);
        s.position.set(cx + (i - (probs.length - 1) / 2) * 2.3, y, cz);
        s.scale.set(2.0, 2.0, 1);
        s.userData.buildingId = b.id;
        this.statusGroup.add(s);
      });
    }
  }

  clearStatusFor(id) {
    for (let i = this.statusGroup.children.length - 1; i >= 0; i--) {
      const c = this.statusGroup.children[i];
      if (c.userData?.buildingId !== id) continue;
      this.statusGroup.remove(c);
      c.material?.dispose?.();
    }
  }

  focusOn(gx, gz) {
    this.cameraTarget.set((gx + .5 - GRID_W / 2) * TILE, 0, (gz + .5 - GRID_H / 2) * TILE);
    this.autoOrbit = false;
  }

  // ---------- input ----------
  bindInput() {
    const c = this.canvas;
    c.addEventListener('contextmenu', e => e.preventDefault());
    c.addEventListener('pointerdown', e => this.onPointerDown(e));
    c.addEventListener('pointermove', e => this.onPointerMove(e));
    c.addEventListener('pointerup', e => this.onPointerUp(e));
    c.addEventListener('pointercancel', e => this.onPointerUp(e));
    c.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse') {
        this.hoverCell = null;
        this.emit('hoverEnd');
      }
    });
    c.addEventListener('wheel', e => {
      e.preventDefault();
      const f = Math.exp(e.deltaY * .0011);
      this.cameraState.dist = clamp(this.cameraState.dist * f, 62, 360);
      this.autoOrbit = false;
    }, { passive: false });
    window.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      this.keys.add(e.code);
      if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (e.code === 'KeyR') this.emit('rotate');
      if (e.code === 'Escape') this.emit('escape');
      if (e.code === 'Space') this.emit('togglePause');
      if (e.code === 'KeyQ') this.cameraState.yaw += .18;
      if (e.code === 'KeyE') this.cameraState.yaw -= .18;
      if (e.code === 'Equal' || e.code === 'NumpadAdd') this.cameraState.dist = clamp(this.cameraState.dist * .9, 62, 360);
      if (e.code === 'Minus' || e.code === 'NumpadSubtract') this.cameraState.dist = clamp(this.cameraState.dist * 1.1, 62, 360);
    });
    window.addEventListener('keyup', e => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
  }

  screenToCell(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hit = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.groundPlane, hit)) return null;
    const gx = Math.floor(hit.x / TILE + GRID_W / 2);
    const gz = Math.floor(hit.z / TILE + GRID_H / 2);
    if (gx < 0 || gz < 0 || gx >= GRID_W || gz >= GRID_H) return null;
    return { gx, gz, world: hit };
  }

  pickBuilding(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.buildingsGroup.children, true);
    for (const h of hits) {
      let o = h.object;
      while (o && !o.userData?.buildingId) o = o.parent;
      if (o?.userData?.buildingId) return o.userData.buildingId;
    }
    return null;
  }

  onPointerDown(e) {
    this.autoOrbit = false;
    this.canvas.setPointerCapture?.(e.pointerId);
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 2) {
      const pts = [...this.pointers.values()];
      this.pinch = {
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
        angle: Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x),
        camDist: this.cameraState.dist,
        camYaw: this.cameraState.yaw,
      };
      this.drag = null;
      return;
    }
    this.pinch = null;
    const cell = this.screenToCell(e.clientX, e.clientY);
    const painting = this.buildTool?.kind === 'road' && (e.button === 0 || e.pointerType === 'touch');
    this.drag = {
      id: e.pointerId, startX: e.clientX, startY: e.clientY,
      lastX: e.clientX, lastY: e.clientY,
      moved: false, button: e.button, startedAt: performance.now(),
      mode: painting ? 'paint' : e.button === 2 ? 'rotate' : e.button === 1 ? 'pan' : 'pan',
      cell,
    };
    this.canvas.classList.add('dragging');
    if (painting && cell) {
      this.emit('paintStart', cell.gx, cell.gz);
      this.lastPaintCell = cell;
    }
  }

  onPointerMove(e) {
    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.pointers.size === 2 && this.pinch) {
      const pts = [...this.pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const angle = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
      if (dist > 4) {
        this.cameraState.dist = clamp(this.pinch.camDist * (this.pinch.dist / dist), 62, 360);
        this.cameraState.yaw = this.pinch.camYaw - (angle - this.pinch.angle) * 1.2;
      }
      return;
    }
    if (this.drag) {
      const dx = e.clientX - this.drag.lastX;
      const dy = e.clientY - this.drag.lastY;
      if (Math.abs(e.clientX - this.drag.startX) + Math.abs(e.clientY - this.drag.startY) > 6) this.drag.moved = true;
      if (this.drag.mode === 'rotate') {
        this.cameraState.yaw -= dx * .0052;
        this.cameraState.pitch = clamp(this.cameraState.pitch + dy * .0045, .42, 1.32);
      } else if (this.drag.mode === 'pan') {
        this.panCamera(dx, dy);
      } else if (this.drag.mode === 'paint') {
        const cell = this.screenToCell(e.clientX, e.clientY);
        if (cell && (!this.lastPaintCell || cell.gx !== this.lastPaintCell.gx || cell.gz !== this.lastPaintCell.gz)) {
          this.emit('paintRoad', cell.gx, cell.gz, this.lastPaintCell);
          this.lastPaintCell = cell;
        }
      }
      this.drag.lastX = e.clientX; this.drag.lastY = e.clientY;
      return;
    }
    if (e.pointerType === 'mouse') {
      const cell = this.screenToCell(e.clientX, e.clientY);
      if (cell) {
        this.hoverCell = cell;
        this.emit('hover', cell.gx, cell.gz, e.clientX, e.clientY);
      } else {
        this.hoverCell = null;
        this.emit('hoverEnd');
      }
    }
  }

  onPointerUp(e) {
    const wasPinch = this.pointers.size >= 2;
    this.pointers.delete(e.pointerId);
    this.canvas.classList.remove('dragging');
    if (this.pointers.size < 2) this.pinch = null;
    if (!this.drag || this.drag.id !== e.pointerId) { this.drag = null; return; }
    const drag = this.drag;
    this.drag = null;
    if (wasPinch || drag.moved) return;
    if (performance.now() - drag.startedAt > 700) return;
    if (e.button === 2) return;
    const cell = this.screenToCell(e.clientX, e.clientY);
    if (!cell) return;
    const bid = this.pickBuilding(e.clientX, e.clientY);
    this.emit('tap', cell.gx, cell.gz, bid, e.clientX, e.clientY);
  }

  panCamera(dx, dy) {
    const scale = this.cameraState.dist * .00175;
    const yaw = this.cameraState.yaw;
    const rightX = Math.cos(yaw), rightZ = -Math.sin(yaw);
    const fwdX = Math.sin(yaw), fwdZ = Math.cos(yaw);
    this.cameraTarget.x -= (rightX * dx - fwdX * dy) * scale;
    this.cameraTarget.z -= (rightZ * dx - fwdZ * dy) * scale;
    this.clampTarget();
  }

  clampTarget() {
    const mx = GRID_W * TILE / 2 + 35, mz = GRID_H * TILE / 2 + 35;
    this.cameraTarget.x = clamp(this.cameraTarget.x, -mx, mx);
    this.cameraTarget.z = clamp(this.cameraTarget.z, -mz, mz);
  }

  // ---------- agents ----------
  syncAgents(force = false) {
    if (!this.sim) return;
    const pop = this.sim.population | 0;
    const fleet = this.sim.fleet || {};
    const industry = this.sim.buildings.filter(b => b.status === 'active' && (b.type === 'factory' || b.type === 'mine' || b.type === 'warehouse' || b.type === 'farm')).length;
    const wantCars = Math.min(16, 1 + Math.floor(pop / 50));
    const wantPeds = Math.min(30, 4 + Math.floor(pop / 12));
    const wantTrucks = Math.min(8, industry ? 1 : 0);
    const wantBus = 0;
    const counts = {};
    for (const a of this.agents) counts[a.kind] = (counts[a.kind] || 0) + 1;
    const ensure = (kind, want, make) => {
      let have = counts[kind] || 0;
      while (have < want) {
        const a = this.spawnAgent(kind, make);
        if (!a) break;
        have++;
      }
      if (have > want) {
        let toRemove = have - want;
        for (let i = this.agents.length - 1; i >= 0 && toRemove > 0; i--) {
          if (this.agents[i].kind === kind) {
            this.agentGroup.remove(this.agents[i].mesh);
            disposeGroup(this.agents[i].mesh);
            this.agents.splice(i, 1); toRemove--;
          }
        }
      }
    };
    ensure('car', wantCars, () => makeCar(CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)]));
    ensure('truck', wantTrucks, () => makeTruck(0x65705f));
    ensure('bus', wantBus, () => makeBus(0x9d9169));
    ensure('ped', wantPeds, () => makePerson(Math.floor(Math.random() * 20)));
    this.syncWorksVehicles(force);
    this.syncFleetVehicles();
  }

  syncFleetVehicles() {
    if (!this.sim) return;
    const depot = this.sim.buildings.find(b => b.type === 'avtopark' && b.status === 'active' && b.hasRoad);
    const desired = new Map();
    if (depot) {
      for (const [id, count] of Object.entries(this.sim.fleet || {})) {
        const def = VEHICLES[id];
        if (def?.domain === 'road' && count > 0) desired.set(id, Math.floor(count));
      }
    }

    const have = new Map();
    for (const a of this.fleetAgents) have.set(a.fleetId, (have.get(a.fleetId) || 0) + 1);
    for (let i = this.fleetAgents.length - 1; i >= 0; i--) {
      const a = this.fleetAgents[i];
      const count = have.get(a.fleetId) || 0;
      if (count <= (desired.get(a.fleetId) || 0)) continue;
      have.set(a.fleetId, count - 1);
      this.removeAgent(a);
      this.fleetAgents.splice(i, 1);
    }

    if (!depot) return;
    for (const id of Object.keys(VEHICLES)) {
      const count = desired.get(id) || 0;
      let missing = count - (have.get(id) || 0);
      while (missing > 0) {
        const agent = this.spawnFleetVehicle(id, depot, (have.get(id) || 0) + (count - missing));
        if (!agent) break;
        this.fleetAgents.push(agent);
        this.agents.push(agent);
        have.set(id, (have.get(id) || 0) + 1);
        missing--;
      }
    }
    let slot = 0;
    for (const id of Object.keys(VEHICLES)) {
      for (const agent of this.fleetAgents.filter(a => a.fleetId === id)) {
        agent.slot = slot++;
        if (agent.state === 'parked') this.positionFleetVehicle(agent);
      }
    }
  }

  removeAgent(agent) {
    const index = this.agents.indexOf(agent);
    if (index >= 0) this.agents.splice(index, 1);
    this.agentGroup.remove(agent.mesh);
    disposeGroup(agent.mesh);
  }

  makeFleetVehicle(id) {
    const def = VEHICLES[id];
    const hash = [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
    const colors = [0x9b3028, 0x4e6270, 0x65705f, 0xb69b58, 0xddd4bd, 0x3e4543];
    const color = colors[hash % colors.length];
    if (['liaz', 'ikarus', 'paz', 'trolley'].includes(def?.model)) return makeBus(color);
    if (['taxi', 'lada', 'volga', 'moskvich', 'uaz'].includes(def?.model)) return makeCar(color, id === 'taxi');
    return makeTruck(color);
  }

  spawnFleetVehicle(id, depot, slot = 0) {
    const roads = [...this.sim.roads].map(key => key.split(',').map(Number));
    if (!roads.length) return null;
    const minX = Math.min(...roads.map(([x]) => x));
    const entrances = roads.filter(([x]) => x === minX).sort((a, b) => a[1] - b[1]);
    const targets = depot.adjRoads || [];
    let route = null;
    for (const [x, z] of entrances) {
      route = this.findRoadRouteBetween([[x, z]], targets);
      if (route) break;
    }
    if (!route?.length) return null;

    const mesh = this.makeFleetVehicle(id);
    const isBus = ['liaz', 'ikarus', 'paz', 'trolley'].includes(VEHICLES[id]?.model);
    const scale = isBus ? .58 : .7;
    mesh.scale.setScalar(scale);
    mesh.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.agentGroup.add(mesh);
    const [x, z] = route[0];
    const a = {
      kind: 'fleet', fleetId: id, depotId: depot.id, slot, mesh,
      tile: { x, z }, next: { x: route[1]?.[0] ?? x, z: route[1]?.[1] ?? z },
      prev: { x, z }, progress: 0, speed: isBus ? 4.2 : 5.0,
      offset: 0, route, routeIndex: 1, state: route.length > 1 ? 'approach' : 'parked',
    };
    if (a.state === 'parked') this.positionFleetVehicle(a);
    else this.positionOnRoad(a);
    return a;
  }

  positionFleetVehicle(agent) {
    const depot = this.sim?.getBuilding(agent.depotId);
    if (!depot) return;
    const [cx, , cz] = this.buildingWorldPos(depot);
    const cols = 3;
    const col = agent.slot % cols;
    const row = Math.floor(agent.slot / cols);
    const x = cx + (col - 1) * 4.7;
    const z = cz + (row - 1) * 4.7;
    agent.mesh.position.set(x, .08, z);
    // Машины в автобазе стоят носом к выезду, вдоль продольной оси модели.
    agent.mesh.rotation.y = Math.PI / 2;
  }

  positionOnRoad(agent) {
    const cx0 = (agent.tile.x + .5 - GRID_W / 2) * TILE;
    const cz0 = (agent.tile.z + .5 - GRID_H / 2) * TILE;
    const cx1 = (agent.next.x + .5 - GRID_W / 2) * TILE;
    const cz1 = (agent.next.z + .5 - GRID_H / 2) * TILE;
    const dx = cx1 - cx0, dz = cz1 - cz0;
    const len = Math.hypot(dx, dz) || 1;
    const t = clamp(agent.progress, 0, 1);
    agent.mesh.position.set(cx0 + dx * t, .08, cz0 + dz * t);
    // Procedural vehicle models point along local +X, not +Z.
    agent.mesh.rotation.y = Math.atan2(-dz, dx);
  }

  // Машины стройбазы едут по дорогам к действующим площадкам и обратно.
  syncWorksVehicles(force = false) {
    if (!this.sim) return;
    const base = this.sim.buildings.find(b => b.status === 'active' && (BUILDINGS[b.type].crews || 0) > 0 && b.hasRoad);
    const sites = this.sim.buildings.filter(b => b.status === 'construction' && b.hasRoad);
    const want = base && sites.length ? Math.min(4, sites.length) : 0;
    while (this.workVehicles.length > want) {
      const a = this.workVehicles.pop();
      const i = this.agents.indexOf(a);
      if (i >= 0) this.agents.splice(i, 1);
      this.agentGroup.remove(a.mesh);
      disposeGroup(a.mesh);
    }
    if (!base || !sites.length) return;
    const taken = new Set(this.workVehicles.map(a => a.siteId));
    for (const site of sites) {
      if (this.workVehicles.length >= want) break;
      if (taken.has(site.id)) continue;
      const route = this.findRoadRoute(base, site);
      if (!route) continue;
      const mesh = makeTruck(0xb57932);
      mesh.scale.setScalar(1.02);
      mesh.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.agentGroup.add(mesh);
      const a = {
        kind: 'works', mesh,
        tile: { x: route[0].x, z: route[0].z },
        next: { x: route[1].x, z: route[1].z },
        prev: { x: route[0].x, z: route[0].z },
        progress: Math.random() * .9,
        speed: 4.1 + Math.random() * .5,
        offset: 1.55,
        phase: Math.random() * 10,
        route, routeIndex: 1, routeDir: 1, siteId: site.id,
      };
      this.workVehicles.push(a);
      this.agents.push(a);
      taken.add(site.id);
    }
  }

  findRoadRouteBetween(starts, targets) {
    const targetKeys = new Set((targets || []).map(([x, z]) => `${x},${z}`));
    if (!starts?.length || !targetKeys.size) return null;
    const prev = new Map();
    const q = [];
    for (const [x, z] of starts) {
      const k = `${x},${z}`;
      if (this.sim.isRoad(x, z) && !prev.has(k)) { prev.set(k, null); q.push([x, z]); }
    }
    let found = null;
    for (let head = 0; head < q.length && !found; head++) {
      const [x, z] = q[head];
      const k = `${x},${z}`;
      if (targetKeys.has(k)) { found = [x, z]; break; }
      for (const [nx, nz] of [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]]) {
        const nk = `${nx},${nz}`;
        if (!this.sim.isRoad(nx, nz) || prev.has(nk)) continue;
        prev.set(nk, k);
        q.push([nx, nz]);
      }
    }
    if (!found) return null;
    const path = [];
    let cur = `${found[0]},${found[1]}`;
    while (cur) {
      const [x, z] = cur.split(',').map(Number);
      path.push([x, z]);
      cur = prev.get(cur);
    }
    return path.reverse();
  }

  findRoadRoute(base, site) {
    const route = this.findRoadRouteBetween(base.adjRoads || [], site.adjRoads || []);
    return route?.length >= 2 ? route.map(([x, z]) => ({ x, z })) : null;
  }

  spawnAgent(kind, maker) {
    const road = [...this.sim.roads];
    if (!road.length) return null;
    const startKey = road[Math.floor(Math.random() * road.length)];
    const [x, z] = startKey.split(',').map(Number);
    const nbrs = [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]].filter(([nx, nz]) => this.sim.isRoad(nx, nz));
    if (!nbrs.length) return null;
    const [nx, nz] = nbrs[Math.floor(Math.random() * nbrs.length)];
    const mesh = maker();
    const scale = kind === 'ped' ? .92 : 1;
    mesh.scale.setScalar(scale);
    mesh.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.agentGroup.add(mesh);
    const a = {
      kind, mesh,
      tile: { x, z }, next: { x: nx, z: nz }, prev: { x, z },
      progress: Math.random(),
      speed: kind === 'ped' ? 1.35 + Math.random() * .4 : kind === 'truck' ? 4.0 : kind === 'bus' ? 4.4 : 5.4 + Math.random() * 2,
      offset: kind === 'ped' ? 3.1 : 1.75 + Math.random() * .15,
      phase: Math.random() * 10,
    };
    this.agents.push(a);
    return a;
  }

  updateAgents(dt) {
    if (!this.sim || this.animSpeed <= 0) return;
    const dtA = dt * this.animSpeed;
    for (let i = this.agents.length - 1; i >= 0; i--) {
      const a = this.agents[i];
      if (a.kind === 'fleet' && a.state === 'parked') {
        this.positionFleetVehicle(a);
        continue;
      }
      if (!this.sim.isRoad(a.tile.x, a.tile.z) || !this.sim.isRoad(a.next.x, a.next.z)) {
        this.agentGroup.remove(a.mesh); disposeGroup(a.mesh);
        this.agents.splice(i, 1);
        if (a.kind === 'works') this.workVehicles = this.workVehicles.filter(w => w !== a);
        continue;
      }
      a.progress += (a.speed * dtA) / TILE;
      if (a.progress >= 1) {
        a.progress -= 1;
        a.prev = a.tile;
        a.tile = a.next;
        if (a.kind === 'fleet' && a.state === 'approach' && a.route?.length > 1) {
          const idx = a.routeIndex + 1;
          if (idx >= a.route.length) {
            a.state = 'parked';
            a.next = { ...a.tile };
            a.progress = 0;
            this.positionFleetVehicle(a);
            continue;
          }
          a.routeIndex = idx;
          a.next = { x: a.route[idx][0], z: a.route[idx][1] };
        } else if (a.kind === 'works' && a.route && a.route.length >= 2) {
          let idx = a.routeIndex + a.routeDir;
          if (idx >= a.route.length) { a.routeDir = -1; idx = a.route.length - 2; }
          if (idx < 0) { a.routeDir = 1; idx = 1; }
          a.routeIndex = idx;
          a.next = { x: a.route[idx].x, z: a.route[idx].z };
        } else {
          const opts = [[a.tile.x + 1, a.tile.z], [a.tile.x - 1, a.tile.z], [a.tile.x, a.tile.z + 1], [a.tile.x, a.tile.z - 1]]
            .filter(([x, z]) => this.sim.isRoad(x, z) && !(x === a.prev.x && z === a.prev.z));
          let chosen;
          if (!opts.length) chosen = a.prev;
          else {
            // keep straight-ish
            const dx = a.tile.x - a.prev.x, dz = a.tile.z - a.prev.z;
            const straight = opts.find(([x, z]) => x - a.tile.x === dx && z - a.tile.z === dz);
            chosen = straight && Math.random() < .62 ? straight : opts[Math.floor(Math.random() * opts.length)];
          }
          a.next = { x: chosen[0], z: chosen[1] };
          if (a.next.x === a.prev.x && a.next.z === a.prev.z && Math.random() < .5) {
            // dead end: turn around cleanly
            a.next = chosen;
          }
        }
      }
      if (a.kind === 'fleet' && a.state === 'approach') {
        this.positionOnRoad(a);
        continue;
      }
      const cx0 = (a.tile.x + .5 - GRID_W / 2) * TILE;
      const cz0 = (a.tile.z + .5 - GRID_H / 2) * TILE;
      const cx1 = (a.next.x + .5 - GRID_W / 2) * TILE;
      const cz1 = (a.next.z + .5 - GRID_H / 2) * TILE;
      const dx = cx1 - cx0, dz = cz1 - cz0;
      const len = Math.hypot(dx, dz) || 1;
      const px = -dz / len, pz = dx / len;
      const t = clamp(a.progress, 0, 1);
      let x = cx0 + dx * t + px * a.offset;
      let z = cz0 + dz * t + pz * a.offset;
      if (a.kind === 'ped') z += Math.sin(this.elapsed * 6 + a.phase) * .35;
      a.mesh.position.set(x, .08, z);
      a.mesh.rotation.y = Math.atan2(dx, dz);
      if (a.kind === 'ped') a.mesh.position.y = .08 + Math.abs(Math.sin(this.elapsed * 7 + a.phase)) * .06;
    }
  }

  // ---------- rendering ----------
  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const ratio = Math.min(window.devicePixelRatio || 1, w < 900 ? 1.5 : 2);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
  }

  updateCamera(dt) {
    if (this.autoOrbit) {
      this.autoOrbitTime += dt;
      this.cameraState.yaw += dt * .035;
      if (this.autoOrbitTime > 14) this.autoOrbit = false;
    }
    const k = this.cameraState;
    const dist = k.dist;
    const cx = this.cameraTarget.x + Math.sin(k.yaw) * Math.cos(k.pitch) * dist;
    const cz = this.cameraTarget.z + Math.cos(k.yaw) * Math.cos(k.pitch) * dist;
    const cy = this.cameraTarget.y + Math.sin(k.pitch) * dist;
    this.camera.position.lerp(new THREE.Vector3(cx, cy, cz), clamp(dt * 8, 0, 1));
    this.camera.lookAt(this.cameraTarget);

    // keyboard panning
    let mx = 0, mz = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) mz -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) mz += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) mx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) mx += 1;
    if (mx || mz) {
      const speed = dist * 1.15 * dt;
      const yaw = k.yaw;
      this.cameraTarget.x += (Math.cos(yaw) * mx + Math.sin(yaw) * mz) * speed;
      this.cameraTarget.z += (-Math.sin(yaw) * mx + Math.cos(yaw) * mz) * speed;
      this.clampTarget();
      this.autoOrbit = false;
    }
  }

  updateSky(dt) {
    this.timeOfDay = (this.timeOfDay + dt * (24 / 300) * (this.animSpeed > 0 ? Math.max(1, this.animSpeed * .55) : .35)) % 24;
    const hour = this.timeOfDay;
    const ang = (hour - 6) / 12 * Math.PI;
    const alt = Math.sin(ang);
    const day = clamp(alt * 2.2 + .22, 0, 1);
    const dusk = clamp(1 - Math.abs(alt) * 5, 0, 1) * (alt > -.35 ? 1 : 0);
    this.nightFactor = clamp(1 - day * 1.6, 0, 1);
    const az = (hour - 6) / 12 * Math.PI;
    const sunDir = new THREE.Vector3(Math.cos(az) * .72, Math.max(-.2, alt), Math.sin(az) * .45).normalize();

    // sky palette
    const dayTop = new THREE.Color(0x557d99), dayBot = new THREE.Color(0xd9cbae);
    const duskTop = new THREE.Color(0x394c6e), duskBot = new THREE.Color(0xd08b5e);
    const nightTop = new THREE.Color(0x070f18), nightBot = new THREE.Color(0x18262e);
    const top = new THREE.Color().copy(dayTop).lerp(duskTop, dusk * .85).lerp(nightTop, this.nightFactor);
    const bot = new THREE.Color().copy(dayBot).lerp(duskBot, dusk * .85).lerp(nightBot, this.nightFactor);
    this.skyMat.uniforms.topColor.value.copy(top);
    this.skyMat.uniforms.bottomColor.value.copy(bot);
    this.skyMat.uniforms.sunDir.value.copy(sunDir);
    this.skyMat.uniforms.sunStrength.value = clamp(alt * 2 + .15, 0, 1.4);
    const fogColor = new THREE.Color().copy(bot).lerp(top, .35);
    if (this.weather.precip === 'snow') fogColor.lerp(new THREE.Color(0xb9c3c4), .35);
    if (this.weather.precip === 'rain') fogColor.lerp(new THREE.Color(0x6d7c7f), .3);
    this.scene.fog.color.copy(fogColor);
    this.scene.fog.near = this.weather.precip === 'snow' ? 140 : 190;
    this.scene.fog.far = this.weather.precip === 'snow' ? 420 : 520;
    this.renderer.setClearColor(fogColor);

    this.sky.position.copy(this.camera.position);
    this.stars.position.copy(this.camera.position);
    this.starMat.opacity = this.nightFactor * .9;
    this.sun.position.copy(this.camera.position).addScaledVector(sunDir, 480);
    this.sunSprite.position.copy(this.camera.position).addScaledVector(sunDir, 470);
    this.sunSpriteMat.opacity = clamp(alt * 2.4 + .2, 0, 1) * (1 - this.nightFactor * .7);
    this.sunSpriteMat.color.setHex(alt < .2 ? 0xff9b52 : 0xffe1ad);
    const moonDir = sunDir.clone().multiplyScalar(-1);
    this.moonSprite.position.copy(this.camera.position).addScaledVector(moonDir, 450);
    this.moonMat.opacity = this.nightFactor * .75;

    // lights
    const sunI = clamp(alt * 3.2, 0, 2.9);
    this.sun.position.copy(this.cameraTarget).addScaledVector(sunDir, 210);
    this.sun.target.position.copy(this.cameraTarget);
    this.sun.intensity = sunI;
    this.sun.color.setHex(alt < .25 ? 0xffb37a : 0xfff0cf);
    this.sun.visible = sunI > .04;
    this.moon.intensity = this.nightFactor * .3;
    this.hemi.intensity = .18 + day * .62;
    this.hemi.color.setHex(day > .3 ? 0xd7e0d6 : 0x5e7590);
    this.hemi.groundColor.setHex(0x3f4338);
    this.ambient.intensity = .12 + day * .17;
    this.ambient.color.setHex(day > .3 ? 0xffffff : 0x6e84a0);

    // clouds tint / drift
    for (const c of this.clouds) {
      c.position.x += dt * (1.4 + (c.scale.x % 3));
      if (c.position.x > 320) c.position.x = -320;
      c.material.color.copy(new THREE.Color(0xffffff).lerp(new THREE.Color(0x73808e), this.nightFactor * .75).lerp(new THREE.Color(0xc9d0d2), .15));
      c.material.opacity = .16 + day * .18 - this.nightFactor * .06;
    }

    // window lights etc
    const f = clamp(1 - day * 1.45, 0, 1);
    for (const n of nightMaterials) {
      if (n.isSprite) n.mat.opacity = f * (n.night || 1);
      else n.mat.emissiveIntensity = lerp(n.day ?? 0, n.night ?? 1, f);
    }
    this.lampGlowMat.opacity = f * .9;
    this.lampHeadMat.emissiveIntensity = .25 + f * 2.0;
    if (this.beacon) this.beacon.visible = Math.sin(this.elapsed * 2.4) > .4;

    // weather particles
    const positions = this.weatherGeo.attributes.position.array;
    const precip = this.weather.precip;
    if (precip === 'snow' || precip === 'rain') {
      const snow = precip === 'snow';
      const fall = snow ? (1.6 + this.weather.temp * -.02) : 12;
      for (let i = 0; i < positions.length / 3; i++) {
        positions[i * 3 + 1] -= fall * dt;
        positions[i * 3] += (snow ? Math.sin(this.elapsed * .7 + this.weatherSeeds[i]) * .6 : .6) * dt;
        positions[i * 3 + 2] += (snow ? Math.cos(this.elapsed * .5 + this.weatherSeeds[i]) * .4 : 0) * dt;
        if (positions[i * 3 + 1] < 0) {
          positions[i * 3 + 1] = 72;
          positions[i * 3] = this.cameraTarget.x + (Math.random() - .5) * 280;
          positions[i * 3 + 2] = this.cameraTarget.z + (Math.random() - .5) * 240;
        }
      }
      this.weatherGeo.attributes.position.needsUpdate = true;
    }

    // birds
    for (const b of this.birds) {
      const u = b.userData;
      u.a += dt * u.sp;
      b.position.set(Math.cos(u.a) * u.r, u.h + Math.sin(u.a * 2) * 2, Math.sin(u.a) * u.r);
      b.rotation.y = -u.a + Math.PI / 2;
      b.rotation.z = Math.sin(this.elapsed * 4 + u.a) * .1;
    }

    // selection pulse
    if (this.selection.visible) {
      this.selectionEdges.material.opacity = .55 + Math.sin(this.elapsed * 3.4) * .3;
    }
  }

  updateSmoke(dt) {
    this.smokeTime += dt;
    for (const points of [...smokeSystems]) {
      if (!points.parent) { smokeSystems.delete(points); continue; }
      const data = points.userData.smoke;
      if (!data) continue;
      const arr = points.geometry.attributes.position.array;
      const seeds = data.seeds;
      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        s.y += dt * (1.3 + s.sp) * 1.4;
        if (s.y > 14) { s.y = 0; s.a = Math.random() * Math.PI * 2; s.r = Math.random() * .5; }
        const spread = (1.2 + s.y * .18) * data.scale;
        arr[i * 3] = Math.cos(s.a + this.smokeTime * .18) * s.r * spread + s.y * .1;
        arr[i * 3 + 1] = s.y;
        arr[i * 3 + 2] = Math.sin(s.a + this.smokeTime * .14) * s.r * spread;
      }
      points.geometry.attributes.position.needsUpdate = true;
    }
  }

  frame() {
    const dt = Math.min(this.clock.getDelta(), .08);
    this.elapsed += dt;
    this.updateCamera(dt);
    this.updateSky(dt);
    this.updateSmoke(dt);
    this.updateAgents(dt);
    if (this.roadDirty && this.elapsed - this.roadRebuildAt > .12) {
      this.roadDirty = false;
      this.roadRebuildAt = this.elapsed;
      if (this.sim) this.rebuildRoads(this.sim.roads);
    }
    // agents count refresh
    this.trafficTimer += dt;
    if (this.trafficTimer > 5) { this.trafficTimer = 0; this.syncAgents(); }
    this.renderer.render(this.scene, this.camera);
  }

  snapshotCamera() {
    return { target: this.cameraTarget.clone(), ...this.cameraState };
  }
}
