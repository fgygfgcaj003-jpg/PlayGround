import * as THREE from 'three';
import { GRID, HALF, TILE, START_VIEW, tileToWorld, worldToTile, inGrid, BRIDGE_H } from './config.js';
import { createEnvironment } from './env3d.js';
import { buildRoads, updateSignals } from './road3d.js';
import { createBuildingMesh, buildingVariant } from './buildings3d.js';
import { createVehicleMesh } from './vehicle3d.js';
import { createTrainCarMesh } from './train3d.js';
import { createPedestrianMesh } from './ped3d.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

export class World3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.5, 7000);
    this.env = createEnvironment(this.scene);

    this.cityGroup = new THREE.Group();
    this.cityGroup.name = 'city';
    this.scene.add(this.cityGroup);
    this.roadGroup = null;
    this.signals = [];
    this.buildingMeshes = new Map();
    this.vehicleMeshes = new Map();
    this.trainMeshes = new Map();
    this.pedMeshes = new Map();
    this.game = null;

    // hover footprint highlight pool
    this.hoverGroup = new THREE.Group();
    this.hoverGroup.name = 'hover';
    this.scene.add(this.hoverGroup);
    this.hoverPool = [];
    this.hoverMatOk = new THREE.MeshBasicMaterial({ color: 0x7cf2a4, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide });
    this.hoverMatBad = new THREE.MeshBasicMaterial({ color: 0xff6b6b, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
    this.hoverMatSel = new THREE.MeshBasicMaterial({ color: 0xffd66b, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
    this.hoverPlaneGeo = new THREE.PlaneGeometry(7.72, 7.72);
    this.hoverPlaneGeo.rotateX(-Math.PI / 2);
    this.hoverTime = 0;

    this.raycaster = new THREE.Raycaster();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this._ndc = new THREE.Vector2();
    this._hit = new THREE.Vector3();
    this._qYaw = new THREE.Quaternion();
    this._qPitch = new THREE.Quaternion();

    this.cur = { tx: 4, tz: 4, dist: 158, az: 0.52, el: 0.64 };
    this.desired = { ...this.cur };
    this.orbit = false;
    this.orbitSpeed = 0.032;
    this.ready = false;

    this.resize();
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  setGame(game) {
    this.game = game;
    this.clearCity();
    this.desired.tx = START_VIEW.tx; this.desired.tz = START_VIEW.tz;
    if (window.innerWidth < 800) this.desired.dist = 240;
    else this.desired.dist = 190;
    this.syncRoads(true);
    this.syncBuildings(true);
  }

  clearCity() {
    if (this.roadGroup) {
      this.cityGroup.remove(this.roadGroup);
      this.roadGroup.traverse(o => { if (o.isMesh) o.geometry.dispose(); });
      this.roadGroup = null;
    }
    this.signals = [];
    for (const m of this.buildingMeshes.values()) this.cityGroup.remove(m);
    this.buildingMeshes.clear();
    for (const m of this.vehicleMeshes.values()) this.cityGroup.remove(m);
    this.vehicleMeshes.clear();
    for (const m of this.trainMeshes.values()) this.cityGroup.remove(m);
    this.trainMeshes.clear();
    for (const m of this.pedMeshes.values()) this.cityGroup.remove(m);
    this.pedMeshes.clear();
  }

  syncRoads(force = false) {
    const game = this.game;
    if (!game) return;
    if (!force && !game.roadDirty) return;
    if (this.roadGroup) {
      this.cityGroup.remove(this.roadGroup);
      this.roadGroup.traverse(o => { if (o.isMesh) o.geometry.dispose(); });
      this.roadGroup = null;
    }
    const built = buildRoads(game, this.cityGroup);
    this.roadGroup = built.group;
    this.signals = built.signals;
    game.roadDirty = false;
  }

  syncBuildings(force = false) {
    const game = this.game;
    if (!game) return;
    if (force) {
      for (const m of this.buildingMeshes.values()) this.cityGroup.remove(m);
      this.buildingMeshes.clear();
    }
    const alive = new Set();
    for (const b of game.buildingOrder) {
      alive.add(b.id);
      if (this.buildingMeshes.has(b.id)) continue;
      const mesh = createBuildingMesh(b.type, buildingVariant(b.id + ':' + b.gx));
      mesh.position.set(b.cx, 0, b.cz);
      mesh.rotation.y = b.rotY;
      this.cityGroup.add(mesh);
      this.buildingMeshes.set(b.id, mesh);
    }
    for (const [id, mesh] of [...this.buildingMeshes]) {
      if (!alive.has(id)) { this.cityGroup.remove(mesh); this.buildingMeshes.delete(id); }
    }
  }

  syncVehicles(dt = 0) {
    const game = this.game;
    if (!game) return;
    const seen = new Set();
    for (const v of game.vehicles.values()) {
      seen.add(v.id);
      let mesh = this.vehicleMeshes.get(v.id);
      if (!mesh) {
        mesh = createVehicleMesh(v);
        this.cityGroup.add(mesh);
        this.vehicleMeshes.set(v.id, mesh);
      }
      mesh.position.set(v.x, v.y, v.z);
      if (v.pitch) {
        this._qYaw.setFromAxisAngle(Y_AXIS, -v.yaw);
        this._qPitch.setFromAxisAngle(Z_AXIS, v.pitch);
        mesh.quaternion.copy(this._qYaw).multiply(this._qPitch);
      } else {
        mesh.rotation.set(0, -v.yaw, 0);
      }
      // Spin the wheels with the actual vehicle speed (purely visual).
      const wheels = mesh.userData.wheels;
      if (wheels && dt > 0 && v.speed > 0.05) {
        const spin = (v.speed * dt) / (mesh.userData.wheelRadius || 0.33);
        for (const w of wheels) w.rotation.z -= spin;
      }
      // Hide parked vehicles in unbuilt/removed slots gracefully (sim keeps them synced).
      mesh.visible = true;
    }
    for (const [id, mesh] of [...this.vehicleMeshes]) {
      if (!seen.has(id)) { this.cityGroup.remove(mesh); this.vehicleMeshes.delete(id); }
    }
  }

  syncTrain() {
    const game = this.game;
    if (!game) return;
    const cars = game.train?.cars || [];
    const seen = new Set();
    for (const c of cars) {
      seen.add(c.key);
      let mesh = this.trainMeshes.get(c.key);
      if (!mesh || mesh.userData.kind !== c.kind) {
        if (mesh) this.cityGroup.remove(mesh);
        mesh = createTrainCarMesh(c.kind);
        this.cityGroup.add(mesh);
        this.trainMeshes.set(c.key, mesh);
      }
      mesh.position.set(c.x, c.y, c.z);
      mesh.rotation.set(0, -c.yaw, 0);
    }
    for (const [k, mesh] of [...this.trainMeshes]) {
      if (!seen.has(k)) { this.cityGroup.remove(mesh); this.trainMeshes.delete(k); }
    }
  }

  syncPedestrians() {
    const game = this.game;
    if (!game) return;
    const peds = game.pedestrians || [];
    const seen = new Set();
    for (const p of peds) {
      seen.add(p.id);
      let mesh = this.pedMeshes.get(p.id);
      if (!mesh) {
        mesh = createPedestrianMesh(p);
        this.cityGroup.add(mesh);
        this.pedMeshes.set(p.id, mesh);
      }
      const moving = !(p.pause > 0);
      const swing = Math.sin(p.phase) * (moving ? 0.52 : 0.06);
      const bob = moving ? Math.abs(Math.sin(p.phase)) * 0.045 : 0;
      mesh.position.set(p.x, 0.14 + bob, p.z);
      mesh.rotation.y = -p.yaw;
      const legs = mesh.userData.legs || [];
      if (legs[0]) legs[0].rotation.z = swing;
      if (legs[1]) legs[1].rotation.z = -swing;
      const arms = mesh.userData.arms || [];
      if (arms[0]) arms[0].rotation.z = -swing * 0.75;
      if (arms[1]) arms[1].rotation.z = swing * 0.75;
    }
    for (const [id, mesh] of [...this.pedMeshes]) {
      if (!seen.has(id)) { this.cityGroup.remove(mesh); this.pedMeshes.delete(id); }
    }
  }

  // ------------------------------------------------------------ camera controls
  rotateBy(dAz, dEl) {
    this.orbit = false;
    this.desired.az += dAz;
    this.desired.el = clamp(this.desired.el + dEl, 0.2, 1.36);
  }

  zoomBy(factor) {
    this.desired.dist = clamp(this.desired.dist * factor, 15, 900);
  }

  panPixels(dx, dy) {
    this.orbit = false;
    const h = this.canvas.clientHeight || window.innerHeight;
    const scale = (2 * this.desired.dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))) / Math.max(1, h) * 1.05;
    const az = this.desired.az;
    const rx = Math.cos(az), rz = -Math.sin(az);
    const fx = -Math.sin(az), fz = -Math.cos(az);
    // viewing angle stretches vertical ground distance
    const vStretch = 1 / Math.max(0.35, Math.sin(this.desired.el));
    const dTx = -rx * dx * scale + fx * dy * scale * vStretch;
    const dTz = -rz * dx * scale + fz * dy * scale * vStretch;
    const lim = HALF + 55;
    this.desired.tx = clamp(this.desired.tx + dTx, -lim, lim);
    this.desired.tz = clamp(this.desired.tz + dTz, -lim, lim);
  }

  panKeys(dt, keys) {
    const az = this.desired.az;
    const fx = -Math.sin(az), fz = -Math.cos(az);
    const rx = Math.cos(az), rz = -Math.sin(az);
    const speed = Math.max(24, this.desired.dist * 0.6) * dt;
    let x = 0, z = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) { x += fx; z += fz; }
    if (keys.has('KeyS') || keys.has('ArrowDown')) { x -= fx; z -= fz; }
    if (keys.has('KeyD') || keys.has('ArrowRight')) { x += rx; z += rz; }
    if (keys.has('KeyA') || keys.has('ArrowLeft')) { x -= rx; z -= rz; }
    if (x || z) {
      this.orbit = false;
      const lim = HALF + 55;
      this.desired.tx = clamp(this.desired.tx + x * speed, -lim, lim);
      this.desired.tz = clamp(this.desired.tz + z * speed, -lim, lim);
    }
  }

  rotateKeys(dt, dir) {
    this.rotateBy(dir * dt * 1.3, 0);
  }

  focusTile(gx, gz, dist = null) {
    const w = tileToWorld(gx, gz);
    this.orbit = false;
    this.desired.tx = w.x; this.desired.tz = w.z;
    if (dist) this.desired.dist = clamp(dist, 15, 900);
  }

  updateCamera(dt) {
    if (this.orbit) this.desired.az += this.orbitSpeed * dt;
    const k = 1 - Math.exp(-dt * 9);
    const c = this.cur, d = this.desired;
    c.tx += (d.tx - c.tx) * k; c.tz += (d.tz - c.tz) * k;
    c.dist += (d.dist - c.dist) * k; c.az += (d.az - c.az) * k; c.el += (d.el - c.el) * k;
    const ce = Math.cos(c.el);
    this.camera.position.set(c.tx + c.dist * ce * Math.sin(c.az), c.dist * Math.sin(c.el), c.tz + c.dist * ce * Math.cos(c.az));
    this.camera.lookAt(c.tx, 0.5, c.tz);
    this.camera.updateMatrixWorld();
    // Keep sun & shadow frustum around the view target.
    this.env.sun.position.set(c.tx + 125, 200, c.tz + 105);
    this.env.sun.target.position.set(c.tx, 0, c.tz);
    this.env.sun.target.updateMatrixWorld();
  }

  // ------------------------------------------------------------ picking & hover
  screenToTile(clientX, clientY, clampToGrid = true) {
    const rect = this.canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
    this._ndc.set(nx, ny);
    this.raycaster.setFromCamera(this._ndc, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.groundPlane, this._hit);
    if (!hit) return null;
    const t = worldToTile(hit.x, hit.z);
    if (!inGrid(t.gx, t.gz)) {
      if (!clampToGrid) return null;
      return { gx: clamp(t.gx, 0, GRID - 1), gz: clamp(t.gz, 0, GRID - 1), outside: true };
    }
    return { gx: t.gx, gz: t.gz, outside: false };
  }

  tileToScreen(gx, gz, y = 0.2) {
    const w = tileToWorld(gx, gz);
    const v = new THREE.Vector3(w.x, y, w.z).project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left + (v.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-v.y * 0.5 + 0.5) * rect.height,
      visible: v.z < 1 && v.x > -1 && v.x < 1 && v.y > -1 && v.y < 1,
    };
  }

  showHover(cells, mode = 'ok') {
    // mode: 'ok' | 'bad' | 'sel' | 'none'
    if (mode === 'none' || !cells || !cells.length) {
      for (const m of this.hoverPool) m.visible = false;
      return;
    }
    const mat = mode === 'bad' ? this.hoverMatBad : mode === 'sel' ? this.hoverMatSel : this.hoverMatOk;
    let i = 0;
    for (const cell of cells) {
      if (i >= this.hoverPool.length) {
        const m = new THREE.Mesh(this.hoverPlaneGeo, this.hoverMatOk);
        m.renderOrder = 4; this.hoverGroup.add(m); this.hoverPool.push(m);
      }
      const m = this.hoverPool[i++];
      const w = tileToWorld(cell.gx, cell.gz);
      let y = 0.2;
      const node = this.game?.nodes?.get(`t:${cell.gx},${cell.gz}`);
      if (node?.elev) y += node.elev;
      m.position.set(w.x, y, w.z);
      m.material = mat;
      m.visible = true;
    }
    for (; i < this.hoverPool.length; i++) this.hoverPool[i].visible = false;
  }

  // ------------------------------------------------------------ per-frame render
  update(dt) {
    this.hoverTime += dt;
    const game = this.game;
    if (game) {
      this.syncRoads(false);
      this.syncBuildings(false);
      this.syncVehicles(dt);
      this.syncTrain();
      this.syncPedestrians();
      updateSignals(this.signals, game);
    }
    // gentle hover pulse
    const pulse = 0.34 + 0.1 * Math.sin(this.hoverTime * 4.2);
    this.hoverMatOk.opacity = pulse + 0.06;
    this.hoverMatBad.opacity = pulse + 0.12;
    this.hoverMatSel.opacity = 0.42 + 0.1 * Math.sin(this.hoverTime * 3.2);
    this.updateCamera(dt);
    this.env.update(dt, this.camera);
    this.renderer.render(this.scene, this.camera);
    this.ready = true;
  }

  shortcutView() {
    // Cinematic low-angle view used behind the lobby.
    this.desired.tx = 52; this.desired.tz = 4;
    this.desired.dist = 122; this.desired.az = 0.42; this.desired.el = 0.36;
  }
}

export { BRIDGE_H };
