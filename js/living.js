// Living world: road traffic, passengers, birds, a passing freight train and depot stock.
import * as THREE from 'three';
import { MeshBuilder, PALETTE, clamp, damp, glowTexture, makeSprite, lerp } from './assets.js';
import { buildCarModel, createTrainMaterials } from './train.js';
import { RAIL_TOP, TRACK_B_LAT, ROAD_LAT, CROSSING_S, STATIONS } from './route.js';

function std(color, roughness = 0.8, metalness = 0.05, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

export class LivingWorld {
  constructor(scene, route, M, opts = {}) {
    this.scene = scene;
    this.route = route;
    this.M = M;
    this.cars = [];
    this.crossingCars = [];
    this.people = [];
    this.stationPeople = new Map();
    this.aiS = 2500;
    this.aiSpeed = 11.5;
    this.aiVehicles = [];
    this.birds = null;
    this.time = 0;
    this.boardingStation = null;
    this.lastPlayerS = 0;
    this.carMats = this._carMaterials();
    this.peopleMeshes = null;
    this._buildTraffic();
    this._buildCrossingTraffic();
    this._buildPeople();
    this._buildWorkers();
    this._buildAITrain();
    this._buildParkedStock();
    this._buildBirds();
    this._buildDog();
  }

  _carMaterials() {
    return {
      bodies: [
        std(0xd9d3c3, 0.6, 0.25), std(0x8f9594, 0.55, 0.3), std(0x7e2b23, 0.6, 0.25),
        std(0x3d5870, 0.55, 0.3), std(0xb9a55f, 0.65, 0.2), std(0x59634c, 0.7, 0.15),
        std(0x2f3a33, 0.6, 0.25), std(0xc9c4b2, 0.65, 0.2),
      ],
      glass: std(0x1b2b35, 0.12, 0.6),
      dark: std(0x1c1d1e, 0.8, 0.2),
      chrome: std(0xb9bcb8, 0.3, 0.8),
      tyre: std(0x121212, 0.95, 0),
      headlight: new THREE.MeshBasicMaterial({ color: 0xffe9b0 }),
      taillight: new THREE.MeshBasicMaterial({ color: 0xff3424 }),
      bus: std(0xc79a32, 0.65, 0.15),
      busRed: std(0xa63a2a, 0.7, 0.1),
      white: std(0xdfdacb, 0.7, 0.1),
      tarp: std(0x5d6b52, 0.95, 0),
      wood: std(0x8a6c46, 0.95, 0),
      rust: std(0x7a4b2c, 0.95, 0.1),
    };
  }

  _wheel(b, x, z, r = 0.3, w = 0.2) {
    b.cyl(r, r, w, 12, this.carMats.tyre, x, r, z, 0, 0, Math.PI / 2);
    b.cyl(r * 0.5, r * 0.5, w + 0.02, 10, this.carMats.chrome, x, r, z, 0, 0, Math.PI / 2);
  }

  _buildVehicle(type, bodyMat) {
    const g = new THREE.Group();
    const b = new MeshBuilder();
    const cm = this.carMats;
    let frontZ = 0;
    if (type === 'lada' || type === 'volga' || type === 'moskvich') {
      const L = type === 'volga' ? 4.7 : type === 'moskvich' ? 4.0 : 4.15;
      const W = type === 'volga' ? 1.8 : 1.58;
      b.box(W, 0.56, L, bodyMat, 0, 0.68, 0);
      b.box(W * 0.96, 0.22, L * 0.98, bodyMat, 0, 0.98, 0);
      b.box(W * 0.9, 0.52, L * 0.48, bodyMat, 0, 1.22, -0.12);
      b.box(W * 0.86, 0.34, L * 0.42, cm.glass, 0, 1.28, -0.12);
      b.box(W * 0.9, 0.06, L * 0.5, bodyMat, 0, 1.49, -0.12);
      b.box(W * 0.92, 0.1, 0.22, cm.chrome, 0, 0.62, -L / 2 + 0.08);
      b.box(W * 0.92, 0.1, 0.22, cm.chrome, 0, 0.62, L / 2 - 0.08);
      b.box(W * 0.5, 0.12, 0.04, cm.dark, 0, 0.82, -L / 2 - 0.01);
      b.box(0.24, 0.12, 0.05, cm.headlight, -W * 0.32, 0.82, -L / 2 - 0.02);
      b.box(0.24, 0.12, 0.05, cm.headlight, W * 0.32, 0.82, -L / 2 - 0.02);
      b.box(0.2, 0.1, 0.05, cm.taillight, -W * 0.32, 0.82, L / 2 + 0.02);
      b.box(0.2, 0.1, 0.05, cm.taillight, W * 0.32, 0.82, L / 2 + 0.02);
      b.box(0.34, 0.12, 0.03, cm.white, 0, 0.62, -L / 2 - 0.02);
      this._wheel(b, -W / 2 + 0.02, -L * 0.3, 0.31, 0.18);
      this._wheel(b, W / 2 - 0.02, -L * 0.3, 0.31, 0.18);
      this._wheel(b, -W / 2 + 0.02, L * 0.3, 0.31, 0.18);
      this._wheel(b, W / 2 - 0.02, L * 0.3, 0.31, 0.18);
      frontZ = -L / 2;
    } else if (type === 'uaz' || type === 'marshrutka') {
      const L = type === 'marshrutka' ? 5.2 : 4.4;
      const W = type === 'marshrutka' ? 2.0 : 1.9;
      const H = type === 'marshrutka' ? 1.7 : 1.5;
      b.box(W, H, L, bodyMat, 0, 0.95, 0);
      b.box(W * 0.94, 0.5, L * 0.9, bodyMat, 0, 1.8, 0.05);
      b.box(W * 0.86, 0.46, L * 0.78, cm.glass, 0, 1.84, 0.05);
      b.box(W * 0.8, 0.5, 0.05, cm.glass, 0, 1.75, -L / 2 - 0.01);
      b.box(W * 0.92, 0.12, L, cm.dark, 0, 0.48, 0);
      b.box(W * 0.9, 0.1, 0.2, cm.chrome, 0, 0.6, -L / 2 + 0.04);
      b.box(W * 0.9, 0.1, 0.2, cm.chrome, 0, 0.6, L / 2 - 0.04);
      b.box(0.2, 0.14, 0.05, cm.headlight, -W * 0.32, 0.78, -L / 2 - 0.03);
      b.box(0.2, 0.14, 0.05, cm.headlight, W * 0.32, 0.78, -L / 2 - 0.03);
      if (type === 'marshrutka') {
        b.box(W + 0.02, 0.18, 1.2, cm.busRed, 0, 1.15, 0);
      }
      this._wheel(b, -W / 2 + 0.02, -L * 0.32, 0.34, 0.2);
      this._wheel(b, W / 2 - 0.02, -L * 0.32, 0.34, 0.2);
      this._wheel(b, -W / 2 + 0.02, L * 0.32, 0.34, 0.2);
      this._wheel(b, W / 2 - 0.02, L * 0.32, 0.34, 0.2);
      frontZ = -L / 2;
    } else if (type === 'truck') {
      const L = 6.8, W = 2.3;
      b.box(W, 1.9, 2.0, bodyMat, 0, 1.55, -L / 2 + 1.0);
      b.box(W * 0.9, 0.62, 0.06, cm.glass, 0, 1.95, -L / 2 + 0.02);
      b.box(W * 0.98, 0.18, L, cm.dark, 0, 0.62, 0);
      b.box(W, 0.3, 4.4, cm.wood, 0, 0.85, 0.9);
      b.box(W, 0.8, 0.12, cm.wood, 0, 1.25, L / 2 - 0.8);
      b.box(0.12, 0.8, 4.4, cm.wood, -W / 2 + 0.06, 1.25, 0.9);
      b.box(0.12, 0.8, 4.4, cm.wood, W / 2 - 0.06, 1.25, 0.9);
      b.box(W * 0.9, 0.7, 3.8, cm.tarp, 0, 1.7, 0.9);
      b.box(0.22, 0.14, 0.06, cm.headlight, -W * 0.34, 0.9, -L / 2 - 0.02);
      b.box(0.22, 0.14, 0.06, cm.headlight, W * 0.34, 0.9, -L / 2 - 0.02);
      b.box(0.18, 0.1, 0.06, cm.taillight, -W * 0.34, 0.9, L / 2 + 0.02);
      b.box(0.18, 0.1, 0.06, cm.taillight, W * 0.34, 0.9, L / 2 + 0.02);
      this._wheel(b, -W / 2 + 0.04, -L * 0.34, 0.42, 0.24);
      this._wheel(b, W / 2 - 0.04, -L * 0.34, 0.42, 0.24);
      this._wheel(b, -W / 2 + 0.04, L * 0.18, 0.42, 0.24);
      this._wheel(b, W / 2 - 0.04, L * 0.18, 0.42, 0.24);
      this._wheel(b, -W / 2 + 0.04, L * 0.38, 0.42, 0.24);
      this._wheel(b, W / 2 - 0.04, L * 0.38, 0.42, 0.24);
      frontZ = -L / 2;
    } else if (type === 'bus') {
      const L = 10.5, W = 2.5;
      b.box(W, 2.5, L, bodyMat, 0, 1.65, 0);
      b.box(W + 0.02, 0.5, L * 0.98, cm.busRed, 0, 0.7, 0);
      b.box(W + 0.01, 0.75, L * 0.9, cm.glass, 0, 2.35, 0);
      b.box(W * 0.9, 0.9, 0.06, cm.glass, 0, 2.1, -L / 2 - 0.01);
      for (const z of [-2.8, 2.2]) {
        b.box(W + 0.03, 1.5, 1.0, cm.dark, 0, 1.65, z);
        b.box(W + 0.04, 0.7, 0.8, cm.glass, 0, 2.35, z);
      }
      b.box(0.28, 0.18, 0.06, cm.headlight, -W * 0.32, 1.0, -L / 2 - 0.02);
      b.box(0.28, 0.18, 0.06, cm.headlight, W * 0.32, 1.0, -L / 2 - 0.02);
      b.box(0.22, 0.14, 0.06, cm.taillight, -W * 0.32, 1.0, L / 2 + 0.02);
      b.box(0.22, 0.14, 0.06, cm.taillight, W * 0.32, 1.0, L / 2 + 0.02);
      b.box(0.6, 0.16, 0.05, cm.white, 0, 0.55, -L / 2 - 0.03);
      for (const z of [-3.2, 2.6]) {
        this._wheel(b, -W / 2 + 0.02, z, 0.46, 0.26);
        this._wheel(b, W / 2 - 0.02, z, 0.46, 0.26);
      }
      frontZ = -L / 2;
    }
    b.build(g, { castShadow: true, receiveShadow: true });
    if (frontZ !== 0) {
      const tex = glowTexture('#ffe6b0');
      const sp = makeSprite(tex, 0xffe0a0, 1.0, 0.55);
      sp.position.set(0, 0.95, frontZ - 0.1);
      g.add(sp);
    }
    return g;
  }

  _buildTraffic() {
    const rnd = mulberry32(1234);
    const types = ['lada', 'lada', 'volga', 'moskvich', 'uaz', 'truck', 'marshrutka', 'bus', 'lada', 'truck', 'volga', 'uaz', 'lada', 'moskvich', 'marshrutka', 'truck'];
    for (let i = 0; i < 16; i++) {
      const type = types[i % types.length];
      const bodyMat = this.carMats.bodies[(i * 3 + 1) % this.carMats.bodies.length];
      const group = this._buildVehicle(type, type === 'bus' ? this.carMats.bus : bodyMat);
      const dir = i % 2 === 0 ? 1 : -1;
      const car = {
        group, type, dir,
        s: 40 + (i / 16) * (this.route.length - 80) + rnd() * 30,
        lane: dir * 1.85,
        speed: (type === 'bus' ? 8 : type === 'truck' ? 9 : 11 + rnd() * 5),
        baseSpeed: (type === 'bus' ? 8 : type === 'truck' ? 9 : 11 + rnd() * 5),
      };
      this.scene.add(group);
      this.cars.push(car);
    }
  }

  _buildCrossingTraffic() {
    const rnd = mulberry32(987);
    const types = ['lada', 'uaz', 'truck', 'volga', 'marshrutka', 'moskvich', 'lada'];
    for (let i = 0; i < 7; i++) {
      const type = types[i];
      const bodyMat = this.carMats.bodies[(i * 2 + 2) % this.carMats.bodies.length];
      const group = this._buildVehicle(type, bodyMat);
      const dir = i % 2 === 0 ? 1 : -1;
      const car = {
        group, type, dir,
        d: -105 + (i / 7) * 210 + rnd() * 12,
        lane: dir * 1.8,
        speed: 8 + rnd() * 4,
      };
      this.scene.add(group);
      this.crossingCars.push(car);
    }
  }

  _buildPeople() {
    const N = 40;
    const bodyGeo = new THREE.CapsuleGeometry(0.185, 0.5, 4, 8);
    const headGeo = new THREE.SphereGeometry(0.145, 10, 8);
    const legGeo = new THREE.BoxGeometry(0.115, 0.72, 0.14);
    legGeo.translate(0, -0.36, 0);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xc9a483, roughness: 0.9 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0x2f3238, roughness: 0.95 });
    this.peopleBody = new THREE.InstancedMesh(bodyGeo, bodyMat, N);
    this.peopleHead = new THREE.InstancedMesh(headGeo, headMat, N);
    this.peopleLegs = new THREE.InstancedMesh(legGeo, legMat, N * 2);
    for (const m of [this.peopleBody, this.peopleHead, this.peopleLegs]) {
      m.castShadow = true;
      m.receiveShadow = true;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.scene.add(m);
    }
    this.peopleBody.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3);
    this.peopleBody.count = 0;
    this.peopleHead.count = 0;
    this.peopleLegs.count = 0;
    this.peopleBody.instanceColor.setUsage(THREE.DynamicDrawUsage);

    const colors = [0x6b5a4a, 0x4a5560, 0x6f4a42, 0x3f5040, 0x8a7a5a, 0x5c4f63, 0x8d5a44, 0x4d5d68];
    const rnd = mulberry32(4321);
    let idx = 0;
    for (const st of STATIONS) {
      const count = st.kind === 'town' ? 6 : 4;
      for (let i = 0; i < count; i++) {
        const p = {
          s: st.s - 40 + rnd() * 80,
          homeS: st.s - 35 + rnd() * 70,
          lat: 6.3 + rnd() * 2.5,
          homeLat: 6.3 + rnd() * 2.5,
          range: 12 + rnd() * 20,
          dir: rnd() > 0.5 ? 1 : -1,
          speed: 0.7 + rnd() * 0.7,
          phase: rnd() * 10,
          scale: 0.92 + rnd() * 0.15,
          stationId: st.id,
          state: 'walk',
          timer: 0,
          yaw: 0,
          color: colors[(rnd() * colors.length) | 0],
        };
        this.people.push(p);
        if (!this.stationPeople.has(st.id)) this.stationPeople.set(st.id, []);
        this.stationPeople.get(st.id).push(p);
        idx++;
      }
    }
    // villagers
    for (let i = 0; i < 8; i++) {
      const s = 2350 + rnd() * 600;
      const p = {
        s, homeS: s, lat: 30 + rnd() * 50, homeLat: 30 + rnd() * 50,
        range: 20 + rnd() * 30, dir: rnd() > 0.5 ? 1 : -1,
        speed: 0.6 + rnd() * 0.6, phase: rnd() * 10, scale: 0.9 + rnd() * 0.2,
        stationId: null, state: 'walk', timer: 0, yaw: 0,
        color: colors[(rnd() * colors.length) | 0],
      };
      this.people.push(p);
      idx++;
    }
    for (let i = 0; i < N; i++) {
      const p = this.people[i];
      if (!p) continue;
      const c = new THREE.Color(p.color);
      this.peopleBody.setColorAt(i, c);
    }
    this.peopleBody.instanceColor.needsUpdate = true;
    this.peopleBody.count = this.people.length;
    this.peopleHead.count = this.people.length;
    this.peopleLegs.count = this.people.length * 2;
    this._personMatrix = new THREE.Matrix4();
    this._tmpMat = new THREE.Matrix4();
    this._tmpMat2 = new THREE.Matrix4();
    this._tmpQuat = new THREE.Quaternion();
    this._tmpVec = new THREE.Vector3();
    this._tmpScale = new THREE.Vector3();
    this._updatePeopleMeshes(0, true);
  }

  _buildWorkers() {
    this.workers = [];
    const mkWorker = (s, lat, yawOffset = 0) => {
      const g = new THREE.Group();
      const b = new MeshBuilder();
      const orange = std(0xd06a22, 0.9, 0);
      const dark = std(0x2c2f33, 0.9, 0);
      const skin = std(0xc9a483, 0.9, 0);
      b.box(0.38, 0.62, 0.24, orange, 0, 1.15, 0);
      b.box(0.44, 0.5, 0.26, orange, 0, 1.05, 0);
      b.sphere(0.15, skin, 0, 1.62, 0, 10, 8);
      b.box(0.2, 0.12, 0.22, std(0xd8b54a, 0.9, 0), 0, 1.73, 0);
      b.box(0.13, 0.72, 0.14, dark, -0.11, 0.36, 0);
      b.box(0.13, 0.72, 0.14, dark, 0.11, 0.36, 0);
      b.build(g, { castShadow: true });
      const p = this.route.pointAt(s, lat, 0.05);
      g.position.copy(p);
      g.rotation.y = this.route.yawAt(s) + yawOffset;
      this.scene.add(g);
      this.workers.push({ group: g, s, lat });
      return g;
    };
    mkWorker(1758, 3.9, Math.PI);
    const w2 = mkWorker(1746, 4.6, Math.PI);
    // flag on a pole
    const flagGroup = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1, 6), std(0x8a8a86, 0.6, 0.4));
    pole.position.y = 0.6;
    flagGroup.add(pole);
    const flagMat = new THREE.MeshStandardMaterial({ color: 0xd8a23a, roughness: 0.9, side: THREE.DoubleSide });
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.38), flagMat);
    flag.position.set(0.3, 1.0, 0);
    flagGroup.add(flag);
    flagGroup.position.set(0.4, 0.4, 0);
    w2.add(flagGroup);
    this.flag = flag;
  }

  _buildAITrain() {
    const mats = {
      body: std(0x3b4f42, 0.7, 0.15),
      body2: std(0x5c4a36, 0.85, 0.1),
      red: std(0x8f2b22, 0.7, 0.1),
      roof: std(0x6a6e6a, 0.8, 0.2),
      dark: std(0x2a2c2c, 0.85, 0.2),
      steel: std(0x8d9090, 0.45, 0.7),
      glass: std(0x1d2a33, 0.16, 0.6),
      tank: std(0x9a9c98, 0.5, 0.45),
      rust: std(0x7d4b2f, 0.95, 0.1),
      wood: std(0x8a6b46, 0.95, 0),
      container: std(0x6f4a38, 0.8, 0.1),
      headlight: new THREE.MeshBasicMaterial({ color: 0xfff0c0 }),
    };
    const loco = new THREE.Group();
    const b = new MeshBuilder();
    b.box(3.1, 2.9, 18.2, mats.body, 0, 2.6, 0);
    b.box(3.14, 0.4, 18.2, mats.red, 0, 1.45, 0);
    b.box(3.0, 0.2, 18.2, mats.dark, 0, 1.1, 0);
    b.box(2.9, 0.35, 18.0, mats.roof, 0, 4.1, 0);
    for (const z of [-8.9, 8.9]) {
      b.box(2.8, 0.9, 0.08, mats.glass, 0, 3.5, z);
      b.box(0.7, 0.8, 0.08, mats.glass, -0.9, 3.45, z + Math.sign(z) * 0.05);
      b.box(0.7, 0.8, 0.08, mats.glass, 0.9, 3.45, z + Math.sign(z) * 0.05);
      b.box(0.26, 0.16, 0.06, mats.headlight, -0.9, 1.7, z + Math.sign(z) * 0.06);
      b.box(0.26, 0.16, 0.06, mats.headlight, 0.9, 1.7, z + Math.sign(z) * 0.06);
    }
    for (const z of [-6.4, 6.4]) {
      b.box(2.5, 0.5, 3.2, mats.dark, 0, 0.75, z);
      for (const sx of [-1, 1]) {
        for (const dz of [-1.05, 1.05]) {
          b.cyl(0.5, 0.5, 0.18, 12, mats.dark, sx * 1.1, 0.5, z + dz, 0, 0, Math.PI / 2);
        }
      }
    }
    // pantographs
    for (const z of [-4.5, 4.5]) {
      b.box(1.4, 0.1, 0.4, mats.dark, 0, 4.3, z);
      b.box(0.07, 1.5, 0.07, mats.steel, -0.5, 5.0, z + 0.3, -0.45, 0, 0);
      b.box(0.07, 1.5, 0.07, mats.steel, 0.5, 5.0, z + 0.3, -0.45, 0, 0);
      b.box(0.06, 1.5, 0.06, mats.steel, -0.5, 5.55, z - 0.15, 0.5, 0, 0);
      b.box(0.06, 1.5, 0.06, mats.steel, 0.5, 5.55, z - 0.15, 0.5, 0, 0);
      b.box(1.7, 0.05, 0.1, mats.steel, 0, 6.15, z - 0.35);
    }
    b.build(loco, { castShadow: true, receiveShadow: true });
    const glow = makeSprite(glowTexture('#ffe6b0'), 0xffe0a0, 1.5, 0.7);
    glow.position.set(0, 1.9, -9.15);
    loco.add(glow);
    this.scene.add(loco);
    this.aiVehicles.push({ group: loco, offset: 9, len: 18.2 });

    const wagonTypes = ['box', 'tank', 'box', 'flat', 'tank', 'box', 'flat', 'tank'];
    let cursor = 19.2;
    for (let i = 0; i < wagonTypes.length; i++) {
      const type = wagonTypes[i];
      const g = new THREE.Group();
      const wb = new MeshBuilder();
      const len = 14.2;
      wb.box(2.9, 0.25, len, mats.dark, 0, 1.0, 0);
      for (const z of [-4.8, 4.8]) {
        wb.box(2.5, 0.5, 2.8, mats.dark, 0, 0.72, z);
        for (const sx of [-1, 1]) {
          for (const dz of [-0.9, 0.9]) {
            wb.cyl(0.46, 0.46, 0.16, 10, mats.dark, sx * 1.05, 0.46, z + dz, 0, 0, Math.PI / 2);
          }
        }
      }
      if (type === 'box') {
        const col = i % 2 ? mats.body2 : mats.container;
        wb.box(2.9, 2.9, len, col, 0, 2.6, 0);
        wb.box(3.0, 0.2, len, mats.roof, 0, 4.1, 0);
        for (const side of [-1, 1]) {
          wb.box(0.06, 2.4, 2.6, mats.wood, side * 1.47, 2.5, 0);
          wb.box(0.07, 0.15, 2.8, mats.steel, side * 1.48, 3.4, 0);
        }
        wb.box(0.1, 0.2, 1.2, mats.steel, 1.47, 1.6, -5.4);
      } else if (type === 'tank') {
        wb.cyl(1.35, 1.35, 12.4, 18, mats.tank, 0, 2.6, 0, Math.PI / 2, 0, 0);
        wb.box(0.8, 0.4, 0.8, mats.steel, 0, 3.95, 0);
        wb.box(2.8, 0.2, 2.0, mats.dark, 0, 1.35, 0);
      } else {
        wb.box(2.8, 0.25, len, mats.wood, 0, 1.2, 0);
        wb.box(2.2, 2.1, 5.6, mats.container, -0.2, 2.35, -1.6);
        wb.box(2.0, 1.7, 4.2, mats.rust, 0.2, 2.15, 4.2);
      }
      wb.build(g, { castShadow: true, receiveShadow: true });
      this.scene.add(g);
      this.aiVehicles.push({ group: g, offset: cursor + len / 2, len });
      cursor += len + 0.5;
    }
  }

  _buildParkedStock() {
    const M = createTrainMaterials();
    this.parked = new THREE.Group();
    const addStaticWheels = (group) => {
      const wb = new MeshBuilder();
      for (const bz of [-6.5, 6.5]) {
        for (const sz of [-1.05, 1.05]) {
          for (const sx of [-1.05, 1.05]) {
            wb.cyl(0.5, 0.5, 0.2, 16, M.bogie, sx, 0.5, bz + sz, 0, 0, Math.PI / 2);
          }
        }
      }
      wb.build(group, { castShadow: true, receiveShadow: true });
    };
    for (let i = 0; i < 2; i++) {
      const car = buildCarModel(M, { lead: i === 0, number: '4120' });
      addStaticWheels(car.group);
      const s = 70 + i * 20.3;
      const p = this.route.pointAt(s, -15.5, RAIL_TOP);
      car.group.position.copy(p);
      car.group.rotation.y = this.route.yawAt(s);
      this.parked.add(car.group);
    }
    this.scene.add(this.parked);
  }

  _buildBirds() {
    const N = 14;
    const geo = new THREE.BufferGeometry();
    const verts = new Float32Array([
      0, 0, 0, -0.5, 0.1, -0.25, 0, 0, 0.12,
      0, 0, 0, 0.5, 0.1, -0.25, 0, 0, 0.12,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshBasicMaterial({ color: 0x2a2a28, side: THREE.DoubleSide });
    this.birds = new THREE.InstancedMesh(geo, mat, N);
    this.birds.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.scene.add(this.birds);
    this.birdData = [];
    const rnd = mulberry32(55);
    for (let i = 0; i < N; i++) {
      this.birdData.push({
        s: 300 + rnd() * 2600, lat: -60 + rnd() * 120, y: 28 + rnd() * 25,
        r: 25 + rnd() * 45, phase: rnd() * Math.PI * 2, speed: 0.15 + rnd() * 0.15,
      });
    }
  }

  _buildDog() {
    const g = new THREE.Group();
    const b = new MeshBuilder();
    const fur = std(0x6b5236, 0.95, 0);
    b.box(0.24, 0.24, 0.62, fur, 0, 0.42, 0);
    b.box(0.22, 0.22, 0.22, fur, 0, 0.56, -0.38);
    b.box(0.12, 0.12, 0.16, fur, 0, 0.52, -0.53);
    b.box(0.05, 0.05, 0.05, std(0x2a2420, 0.9, 0), -0.06, 0.62, -0.48);
    b.box(0.05, 0.05, 0.05, std(0x2a2420, 0.9, 0), 0.06, 0.62, -0.48);
    b.box(0.05, 0.3, 0.05, fur, -0.09, 0.2, -0.2);
    b.box(0.05, 0.3, 0.05, fur, 0.09, 0.2, -0.2);
    b.box(0.05, 0.3, 0.05, fur, -0.09, 0.2, 0.2);
    b.box(0.05, 0.3, 0.05, fur, 0.09, 0.2, 0.2);
    b.box(0.04, 0.04, 0.3, fur, 0, 0.5, 0.42, 0.6, 0, 0);
    b.build(g, { castShadow: true });
    const p = this.route.pointAt(1450, 10.5, 0.05);
    g.position.copy(p);
    g.rotation.y = this.route.yawAt(1450);
    this.scene.add(g);
    this.dog = g;
    this.dogBase = { s: 1450, lat: 10.5 };
  }

  _updatePeopleMeshes(dt, initial = false) {
    const bodyMat = this.peopleBody;
    const headMat = this.peopleHead;
    const legMat = this.peopleLegs;
    const person = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    for (let i = 0; i < this.people.length; i++) {
      const p = this.people[i];
      if (!p) continue;
      const pos = this.route.pointAt(p.s, p.lat, 0.05);
      const yaw = p.yaw;
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      const s = p.scale * (p.state === 'gone' ? 0.001 : p.state === 'boarding' ? p.boardScale ?? 1 : 1);
      sc.set(s, s, s);
      person.compose(pos, q, sc);
      // body
      v.set(0, 1.16, 0);
      this._tmpMat.makeTranslation(v.x, v.y, v.z);
      this._tmpMat2.multiplyMatrices(person, this._tmpMat);
      bodyMat.setMatrixAt(i, this._tmpMat2);
      // head
      v.set(0, 1.68, 0);
      this._tmpMat.makeTranslation(v.x, v.y, v.z);
      this._tmpMat2.multiplyMatrices(person, this._tmpMat);
      headMat.setMatrixAt(i, this._tmpMat2);
      // legs
      const swing = p.state === 'walk' ? Math.sin(this.time * 5 + p.phase) * 0.5 : 0;
      for (let l = 0; l < 2; l++) {
        const side = l === 0 ? -1 : 1;
        v.set(side * 0.1, 0.72, 0);
        this._tmpMat.makeTranslation(v.x, v.y, v.z);
        this._tmpMat2.multiplyMatrices(person, this._tmpMat);
        const legRot = new THREE.Matrix4().makeRotationX(swing * side);
        this._tmpMat2.multiply(legRot);
        legMat.setMatrixAt(i * 2 + l, this._tmpMat2);
      }
    }
    bodyMat.instanceMatrix.needsUpdate = true;
    headMat.instanceMatrix.needsUpdate = true;
    legMat.instanceMatrix.needsUpdate = true;
  }

  update(dt, time, player) {
    this.time = time;
    const route = this.route;
    // road traffic
    for (const car of this.cars) {
      // simple spacing
      let slow = 1;
      for (const other of this.cars) {
        if (other === car || other.dir !== car.dir) continue;
        let gap = (other.s - car.s) * car.dir;
        if (gap > 0 && gap < 16) slow = Math.min(slow, 0.35 + gap / 24);
      }
      car.s += car.speed * slow * car.dir * dt;
      if (car.s > route.length - 12) car.s = 12;
      if (car.s < 12) car.s = route.length - 12;
      const p = route.pointAt(car.s, ROAD_LAT + car.lane, 0.06);
      car.group.position.copy(p);
      car.group.rotation.y = route.yawAt(car.s) + (car.dir < 0 ? Math.PI : 0);
    }
    // crossing traffic
    const closed = this.crossingClosed;
    for (const car of this.crossingCars) {
      let blocked = false;
      if (closed) {
        if (car.dir > 0 && car.d < -8 && car.d > -26) blocked = true;
        if (car.dir < 0 && car.d > 8 && car.d < 26) blocked = true;
      }
      if (!blocked) {
        car.d += car.speed * car.dir * dt;
      }
      if (car.d > 112) car.d = -112;
      if (car.d < -112) car.d = 112;
      const p = route.pointAt(CROSSING_S, car.d, 0.06);
      const t = route.tangentAt(CROSSING_S);
      p.addScaledVector(t, car.lane);
      car.group.position.copy(p);
      const n = route.normalAt(CROSSING_S);
      car.group.rotation.y = Math.atan2(-n.x, -n.z) + (car.dir < 0 ? Math.PI : 0);
    }
    // AI freight train
    this.aiS -= this.aiSpeed * dt;
    if (this.aiS < -260) this.aiS = 3450;
    for (const v of this.aiVehicles) {
      const s = this.aiS + v.offset;
      const p = route.pointAt(s, TRACK_B_LAT, RAIL_TOP);
      v.group.position.copy(p);
      v.group.rotation.y = route.yawAt(s) + Math.PI;
    }
    // people
    this._updatePeople(dt, player);
    // birds
    if (this.birds) {
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const pos = new THREE.Vector3();
      const sc = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < this.birdData.length; i++) {
        const b = this.birdData[i];
        const a = b.phase + time * b.speed;
        const cx = route.pointAt(b.s, b.lat, 0).x;
        const cz = route.pointAt(b.s, b.lat, 0).z;
        pos.set(cx + Math.cos(a) * b.r, b.y + Math.sin(a * 2.3) * 3, cz + Math.sin(a) * b.r);
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -a + Math.PI / 2);
        m.compose(pos, q, sc);
        this.birds.setMatrixAt(i, m);
      }
      this.birds.instanceMatrix.needsUpdate = true;
    }
    // dog
    if (this.dog) {
      const t = time * 0.18;
      const s = this.dogBase.s + Math.sin(t) * 14;
      const lat = this.dogBase.lat + Math.cos(t * 0.8) * 2.5;
      const p = route.pointAt(s, lat, 0.05);
      this.dog.position.copy(p);
      this.dog.rotation.y = route.yawAt(s) + Math.cos(t) * 0.6 + Math.PI / 2;
    }
    // flag
    if (this.flag) this.flag.rotation.y = Math.sin(time * 3.2) * 0.35;
  }

  _updatePeople(dt, player) {
    const route = this.route;
    // find station where train is stopped with open doors
    let boarding = null;
    if (player && Math.abs(player.speed) < 0.25 && player.doorsOpen) {
      for (const st of STATIONS) {
        if (Math.abs(player.frontS - st.s) < 55) { boarding = st; break; }
      }
    }
    if (this.boardingStation && this.boardingStation !== boarding) {
      // train left: respawn those who boarded
      for (const st of STATIONS) {
        const list = this.stationPeople.get(st.id) || [];
        for (const p of list) if (p.state === 'gone') { p.state = 'walk'; p.boardScale = 1; p.s = p.homeS; p.lat = p.homeLat; p.timer = 0; }
      }
    }
    this.boardingStation = boarding;
    for (let i = 0; i < this.people.length; i++) {
      const p = this.people[i];
      if (!p) continue;
      if (p.state === 'boarding') {
        const targetS = p.targetS;
        const targetLat = 5.6;
        const ds = targetS - p.s;
        const dl = targetLat - p.lat;
        const dist = Math.hypot(ds, dl);
        if (dist > 0.8) {
          const sp = 1.6;
          p.s += (ds / dist) * sp * dt;
          p.lat += (dl / dist) * sp * dt;
          p.yaw = route.yawAt(p.s) + (ds < 0 ? Math.PI : 0);
          p.boardScale = 1;
        } else {
          p.boardScale = Math.max(0, (p.boardScale ?? 1) - dt * 1.4);
          if (p.boardScale <= 0.02) { p.state = 'gone'; p.timer = 18 + Math.random() * 14; }
        }
        continue;
      }
      if (p.state === 'gone') {
        p.timer -= dt;
        if (p.timer <= 0 && boarding !== (p.stationId ? STATIONS.find((s) => s.id === p.stationId) : null)) {
          p.state = 'walk'; p.boardScale = 1; p.s = p.homeS; p.lat = p.homeLat;
        }
        continue;
      }
      // walking
      p.s += p.speed * p.dir * dt;
      if (p.s > p.homeS + p.range) { p.s = p.homeS + p.range; p.dir = -1; }
      if (p.s < p.homeS - p.range) { p.s = p.homeS - p.range; p.dir = 1; }
      p.lat = p.homeLat + Math.sin(this.time * 0.35 + p.phase) * 0.6;
      const yaw = route.yawAt(p.s) + (p.dir < 0 ? Math.PI : 0);
      p.yaw = yaw;
      // start boarding if train is here
      if (boarding && p.stationId === boarding.id && p.state === 'walk') {
        if (Math.random() < dt * 0.5) {
          p.state = 'boarding';
          p.targetS = boarding.s - 12 + Math.random() * 22;
          p.boardScale = 1;
        }
      }
    }
    this._updatePeopleMeshes(dt);
  }

  get aiNear() {
    return this.aiS;
  }
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
