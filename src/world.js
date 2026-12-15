import * as THREE from 'three'
import { ROWS, COLS, CELL } from './constants.js'
import { cellToWorld, inBounds, isRiverCell, key } from './grid.js'
import { grassTexture, outerGrassTexture, rng } from './textures.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export class World {
  constructor(canvas) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
    this.renderer.setSize(window.innerWidth, window.innerHeight, false)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.08
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#bcd9ea')
    this.scene.fog = new THREE.Fog('#c9dfe8', 190, 560)

    this.camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.5, 1400)

    this.cam = { tx: 10, ty: 0, tz: -2, yaw: 0.42, pitch: 0.78, dist: 120 }
    this.camGoal = { ...this.cam }
    this.lobby = true
    this.lobbyT = 0

    this.setupLights()
    this.setupSky()
    this.setupTerrain()
    this.setupRiver()
    this.setupDecor()
    this.setupClouds()
    this.setupMountains()

    this._onResize = () => this.resize()
    window.addEventListener('resize', this._onResize)
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
    this.renderer.setSize(w, h, false)
  }

  /* ----------------------------- lighting ----------------------------- */

  setupLights() {
    const hemi = new THREE.HemisphereLight(0xcfe9ff, 0x768253, 1.05)
    this.scene.add(hemi)
    const amb = new THREE.AmbientLight(0xffffff, 0.16)
    this.scene.add(amb)
    const sun = new THREE.DirectionalLight(0xfff1d8, 2.55)
    sun.position.set(78, 118, 56)
    sun.target.position.set(0, 0, 0)
    sun.castShadow = true
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.camera.left = -118
    sun.shadow.camera.right = 118
    sun.shadow.camera.top = 118
    sun.shadow.camera.bottom = -118
    sun.shadow.camera.near = 20
    sun.shadow.camera.far = 330
    sun.shadow.bias = -0.0005
    sun.shadow.normalBias = 0.035
    this.scene.add(sun)
    this.scene.add(sun.target)
    this.sun = sun
  }

  setupSky() {
    const skyGeo = new THREE.SphereGeometry(760, 32, 20)
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        topColor: { value: new THREE.Color('#3f83c9') },
        midColor: { value: new THREE.Color('#8fc1e6') },
        horizonColor: { value: new THREE.Color('#e8f1f0') },
        bottomColor: { value: new THREE.Color('#d9e4d6') },
        sunDir: { value: new THREE.Vector3(0.48, 0.68, 0.36).normalize() },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 topColor; uniform vec3 midColor; uniform vec3 horizonColor; uniform vec3 bottomColor; uniform vec3 sunDir;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
          col = mix(col, topColor, smoothstep(0.2, 0.78, h));
          col = mix(col, bottomColor, smoothstep(0.0, -0.25, h));
          float sd = max(dot(d, sunDir), 0.0);
          col += vec3(1.0, 0.86, 0.62) * pow(sd, 220.0) * 1.1;
          col += vec3(1.0, 0.82, 0.58) * pow(sd, 14.0) * 0.16;
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
    this.sky = new THREE.Mesh(skyGeo, skyMat)
    this.sky.frustumCulled = false
    this.scene.add(this.sky)
  }

  /* ----------------------------- terrain ----------------------------- */

  setupTerrain() {
    // outer rolling plain
    const outer = new THREE.Mesh(
      new THREE.PlaneGeometry(1400, 1400),
      new THREE.MeshStandardMaterial({ map: outerGrassTexture(), roughness: 1, metalness: 0 })
    )
    outer.rotation.x = -Math.PI / 2
    outer.position.y = -0.46
    outer.receiveShadow = true
    this.scene.add(outer)

    // buildable tile plateau made from instanced boxes, with the river channel cut out
    const cells = []
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!isRiverCell(r, c)) cells.push([r, c])
    const geo = new THREE.BoxGeometry(CELL, 0.5, CELL)
    const mat = new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 0.98, metalness: 0, color: 0xffffff })
    const mesh = new THREE.InstancedMesh(geo, mat, cells.length)
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3()
    cells.forEach(([r, c], i) => {
      const p = cellToWorld(r, c)
      v.set(p.x, -0.25, p.z); m.compose(v, q, s); mesh.setMatrixAt(i, m)
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.receiveShadow = true
    mesh.castShadow = false
    this.scene.add(mesh)

    // a slim retaining border around the buildable plateau
    const borderMat = new THREE.MeshStandardMaterial({ color: 0x8a8c82, roughness: 0.95 })
    const edge = COLS * CELL / 2
    const borders = [
      [COLS * CELL + 1.6, 0.66, 0.8, 0, -0.17, -edge - 0.4],
      [COLS * CELL + 1.6, 0.66, 0.8, 0, -0.17, edge + 0.4],
      [0.8, 0.66, ROWS * CELL + 1.6, -edge - 0.4, -0.17, 0],
      [0.8, 0.66, ROWS * CELL + 1.6, edge + 0.4, -0.17, 0],
    ]
    for (const [w, h, d, x, y, z] of borders) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), borderMat)
      b.position.set(x, y, z); b.receiveShadow = true; this.scene.add(b)
    }
  }

  setupRiver() {
    const cells = []
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (isRiverCell(r, c)) cells.push([r, c])
    // river bed
    const bedGeo = new THREE.BoxGeometry(CELL + 0.04, 0.1, CELL + 0.04)
    const bedMat = new THREE.MeshStandardMaterial({ color: 0x415b5d, roughness: 1 })
    const bed = new THREE.InstancedMesh(bedGeo, bedMat, cells.length)
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3()
    cells.forEach(([r, c], i) => {
      const p = cellToWorld(r, c); v.set(p.x, -0.72, p.z); m.compose(v, q, s); bed.setMatrixAt(i, m)
    })
    bed.receiveShadow = true
    this.scene.add(bed)

    // animated water surface (one large plane-ish set of overlapping cells with world-space waves)
    this.waterMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uDeep: { value: new THREE.Color('#2d6f95') },
        uShallow: { value: new THREE.Color('#63b7d4') },
      },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow;
        varying vec3 vWorld;
        void main() {
          vec2 p = vWorld.xz;
          float w1 = sin(p.x * 0.58 + uTime * 1.15 + sin(p.y * 0.31 + uTime * 0.55) * 1.3);
          float w2 = sin(p.y * 0.82 - uTime * 0.85 + p.x * 0.27);
          float w3 = sin((p.x + p.y) * 1.65 + uTime * 2.0);
          float w = w1 * 0.45 + w2 * 0.4 + w3 * 0.15;
          vec3 col = mix(uDeep, uShallow, smoothstep(-0.75, 0.8, w));
          float glint = smoothstep(0.86, 0.985, w3 * 0.5 + 0.5 + w * 0.12);
          col += vec3(0.75, 0.86, 0.9) * glint * 0.32;
          float foam = smoothstep(0.2, 0.0, abs(fract((p.x + p.y) * 0.10 + uTime * 0.02) - 0.5)) * 0.035;
          col += foam;
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
    const waterGeo = new THREE.PlaneGeometry(CELL + 0.06, CELL + 0.06)
    const water = new THREE.InstancedMesh(waterGeo, this.waterMat, cells.length)
    water.instanceMatrix.setUsage(THREE.StaticDrawUsage)
    cells.forEach(([r, c], i) => {
      const p = cellToWorld(r, c)
      const qq = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0))
      v.set(p.x, -0.44, p.z); m.compose(v, qq, s); water.setMatrixAt(i, m)
    })
    water.instanceMatrix.needsUpdate = true
    water.frustumCulled = false
    this.scene.add(water)
    this.water = water

    // rocks and reeds along the banks
    const r = rng(912)
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x9b9a90, roughness: 0.95, flatShading: true })
    const rockGeo = new THREE.DodecahedronGeometry(0.28, 0)
    const rocks = []
    const reedMat = new THREE.MeshStandardMaterial({ color: 0x6c8f47, roughness: 0.9 })
    const reedGeo = new THREE.ConeGeometry(0.1, 1.1, 5)
    const reeds = []
    for (const [rr, cc] of cells) {
      const p = cellToWorld(rr, cc)
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (isRiverCell(rr + dx, cc + dz)) continue
        const ex = p.x + dx * 2.42, ez = p.z + dz * 2.42
        for (let k = 0; k < 2; k++) {
          const along = (r() - 0.5) * 4.2
          const px = dx !== 0 ? ex + (r() - 0.5) * 0.3 : p.x + along
          const pz = dz !== 0 ? ez + (r() - 0.5) * 0.3 : p.z + along
          if (r() > 0.45) rocks.push({ x: px, z: pz, s: 0.45 + r() * 0.8, rot: r() * 6 })
          else for (let j = 0; j < 3; j++) reeds.push({ x: px + (r() - 0.5) * 0.5, z: pz + (r() - 0.5) * 0.5, s: 0.7 + r() * 0.6, rot: r() * 6 })
        }
      }
    }
    this.addInstances(rockGeo, rockMat, rocks, -0.12, true)
    this.addInstances(reedGeo, reedMat, reeds, -0.05, false)
  }

  /* ----------------------------- vegetation ----------------------------- */

  addInstances(geo, mat, list, baseY = 0, castShadow = true, yOffset = 0) {
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length))
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3()
    list.forEach((it, i) => {
      q.setFromEuler(new THREE.Euler(it.rx || 0, it.rot || 0, it.rz || 0))
      s.set(it.sx ?? it.s ?? 1, it.sy ?? it.s ?? 1, it.sz ?? it.s ?? 1)
      v.set(it.x, (it.y ?? baseY) + yOffset, it.z)
      m.compose(v, q, s); mesh.setMatrixAt(i, m)
      if (it.color) mesh.setColorAt(i, it.color)
    })
    if (list.length === 0) { mesh.count = 0 }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.castShadow = castShadow
    mesh.receiveShadow = false
    mesh.frustumCulled = false
    this.scene.add(mesh)
    return mesh
  }

  setupDecor() {
    const r = rng(2026)
    const pines = ['#3b6a48', '#42744d', '#4c7d52', '#356043']
    const leaves = ['#5f954b', '#73a653', '#86b45c', '#558a44', '#6a9e4f']
    const pine = new THREE.Color(), leaf = new THREE.Color()
    this.decor = { trunk: [], pine: [], leaf: [], pineBase: [], leafBase: [] }
    // tree entries: {cellKey or null, parts:[{kind, localScale, localY, color, rot, x,z, y}]}
    const trees = []
    // wild trees inside the buildable area (hidden under buildings/roads later)
    for (let rr = 1; rr < ROWS - 1; rr++) for (let cc = 1; cc < COLS - 1; cc++) {
      if (isRiverCell(rr, cc)) continue
      if (r() > 0.135) continue
      const p = cellToWorld(rr, cc)
      const k = key(rr, cc)
      const n = 1 + Math.floor(r() * 3)
      for (let i = 0; i < n; i++) {
        const type = r() > 0.42 ? 'pine' : 'leaf'
        trees.push({
          cellKey: k, type,
          x: p.x + (r() - 0.5) * 4.1, z: p.z + (r() - 0.5) * 4.1, y: 0.0,
          scale: 0.85 + r() * 0.8, rot: r() * 6.28,
          color: new THREE.Color(type === 'pine' ? pines[Math.floor(r() * pines.length)] : leaves[Math.floor(r() * leaves.length)]),
        })
      }
    }
    // forest outside the plateau
    for (let i = 0; i < 260; i++) {
      const ang = r() * Math.PI * 2
      const radius = 108 + Math.pow(r(), 0.7) * 110
      const x = Math.cos(ang) * radius, z = Math.sin(ang) * radius
      if (Math.abs(x) < 104 && Math.abs(z) < 104) continue
      const type = r() > 0.5 ? 'pine' : 'leaf'
      trees.push({
        cellKey: null, type, x, z, y: -0.42,
        scale: 1.1 + r() * 1.15, rot: r() * 6.28,
        color: new THREE.Color(type === 'pine' ? pines[Math.floor(r() * pines.length)] : leaves[Math.floor(r() * leaves.length)]),
      })
    }
    const trunkList = [], pineList = [], leafList = []
    for (const t of trees) {
      const trunk = { x: t.x, z: t.z, y: t.y + 0.9 * t.scale, sx: 0.7 * t.scale, sy: 1.0 * t.scale, sz: 0.7 * t.scale, rot: t.rot, cellKey: t.cellKey }
      trunkList.push(trunk)
      if (t.type === 'pine') {
        const c1 = { x: t.x, z: t.z, y: t.y + 2.1 * t.scale, s: 1.15 * t.scale, rot: t.rot, color: t.color, cellKey: t.cellKey }
        const c2 = { x: t.x, z: t.z, y: t.y + 3.25 * t.scale, s: 0.8 * t.scale, rot: t.rot + 0.4, color: t.color.clone().multiplyScalar(1.08), cellKey: t.cellKey }
        pineList.push(c1, c2)
      } else {
        const c = { x: t.x, z: t.z, y: t.y + 2.35 * t.scale, sx: 1.35 * t.scale, sy: 1.25 * t.scale, sz: 1.35 * t.scale, rot: t.rot, color: t.color, cellKey: t.cellKey }
        leafList.push(c)
      }
    }
    const mkMesh = (geo, mat, list, yOffset = 0) => {
      const mesh = this.addInstances(geo, mat, list, 0, true, yOffset)
      list.forEach((it, i) => { it._mesh = mesh; it._idx = i; it._base = new THREE.Matrix4(); mesh.getMatrixAt(i, it._base) })
      return mesh
    }
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6d5038, roughness: 1 })
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true })
    this.decor.trunkMesh = mkMesh(new THREE.CylinderGeometry(0.13, 0.22, 1.8, 6), trunkMat, trunkList)
    this.decor.pineMesh = mkMesh(new THREE.ConeGeometry(1.1, 2.5, 7), leafMat, pineList, 0.0)
    this.decor.leafMesh = mkMesh(new THREE.IcosahedronGeometry(1.25, 1), leafMat, leafList)
    this.decor.instances = [...trunkList, ...pineList, ...leafList]
    this.decor.occupied = new Set()
    this.decor.zero = new THREE.Matrix4().makeScale(0, 0, 0)

    // small bushes / stones inside the map add life without blocking cells
    const bushList = [], stoneList = []
    for (let i = 0; i < 90; i++) {
      const rr = Math.floor(r() * ROWS), cc = Math.floor(r() * COLS)
      if (isRiverCell(rr, cc)) continue
      const p = cellToWorld(rr, cc)
      if (r() > 0.55) bushList.push({ x: p.x + (r() - 0.5) * 4.2, z: p.z + (r() - 0.5) * 4.2, s: 0.35 + r() * 0.4, rot: r() * 6, color: new THREE.Color(leaves[Math.floor(r() * leaves.length)]) })
      else stoneList.push({ x: p.x + (r() - 0.5) * 4.2, z: p.z + (r() - 0.5) * 4.2, s: 0.25 + r() * 0.35, rot: r() * 6 })
    }
    this.bushMesh = this.addInstances(new THREE.IcosahedronGeometry(0.7, 0), leafMat, bushList, 0.25, false)
    this.addInstances(new THREE.DodecahedronGeometry(0.5, 0), new THREE.MeshStandardMaterial({ color: 0xb0aea2, roughness: 1, flatShading: true }), stoneList, 0.15, false)
  }

  /** Hide wild trees and bushes occupying built cells. */
  updateOccupied(occupiedKeys) {
    if (!this.decor) return
    const occ = occupiedKeys
    for (const it of this.decor.instances) {
      if (it.cellKey == null) continue
      const isOcc = occ.has(it.cellKey)
      const wasOcc = this.decor.occupied.has(it.cellKey)
      if (isOcc === wasOcc) continue
      if (isOcc) this.decor[it._mesh === this.decor.trunkMesh ? 'trunkMesh' : it._mesh === this.decor.pineMesh ? 'pineMesh' : 'leafMesh'].setMatrixAt(it._idx, this.decor.zero)
      else it._mesh.setMatrixAt(it._idx, it._base)
    }
    for (const mesh of [this.decor.trunkMesh, this.decor.pineMesh, this.decor.leafMesh]) mesh.instanceMatrix.needsUpdate = true
    this.decor.occupied = new Set(occupiedKeys)
  }

  /* ----------------------------- sky props ----------------------------- */

  setupClouds() {
    this.clouds = new THREE.Group()
    const r = rng(77)
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true, opacity: 0.9, fog: false, emissive: 0xbfd6e8, emissiveIntensity: 0.25 })
    const geo = new THREE.SphereGeometry(1, 10, 8)
    for (let i = 0; i < 12; i++) {
      const cloud = new THREE.Group()
      const n = 3 + Math.floor(r() * 4)
      for (let j = 0; j < n; j++) {
        const s = 0.55 + r() * 0.65
        const m = new THREE.Mesh(geo, mat)
        m.position.set((j - n / 2) * 1.05 + r() * 0.3, (r() - 0.5) * 0.25, (r() - 0.5) * 0.7)
        m.scale.set(1.35 * s, 0.6 * s, 1.0 * s)
        cloud.add(m)
      }
      const ang = r() * Math.PI * 2, rad = 170 + r() * 270
      cloud.position.set(Math.cos(ang) * rad, 64 + r() * 44, Math.sin(ang) * rad)
      cloud.scale.setScalar(9 + r() * 8)
      cloud.userData.speed = 0.7 + r() * 1.1
      this.clouds.add(cloud)
    }
    this.scene.add(this.clouds)
  }

  setupMountains() {
    const r = rng(51)
    const mats = ['#66827e', '#728c86', '#5e7b78', '#7e958d'].map((c, i) => new THREE.MeshStandardMaterial({ color: c, roughness: 1, flatShading: true }))
    for (let i = 0; i < 34; i++) {
      const ang = (i / 34) * Math.PI * 2 + r() * 0.12
      const rad = 410 + r() * 150
      const h = 46 + r() * 88
      const radBase = 58 + r() * 62
      const geo = new THREE.ConeGeometry(radBase, h, 6 + Math.floor(r() * 3), 2)
      const mount = new THREE.Mesh(geo, mats[Math.floor(r() * mats.length)])
      mount.position.set(Math.cos(ang) * rad, h / 2 - 8, Math.sin(ang) * rad)
      mount.rotation.y = r() * 6
      this.scene.add(mount)
      if (h > 92) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(radBase * 0.32, h * 0.28, 6, 1), new THREE.MeshStandardMaterial({ color: 0xf2f5f4, roughness: 1, flatShading: true }))
        cap.position.set(mount.position.x, h - 8 - h * 0.14 + 0.5, mount.position.z)
        cap.rotation.y = mount.rotation.y
        this.scene.add(cap)
      }
    }
  }

  /* ----------------------------- camera ----------------------------- */

  setGameCamera(instant = false) {
    this.lobby = false
    this.camGoal.tx = 8; this.camGoal.ty = 0; this.camGoal.tz = -1
    this.camGoal.yaw = 0.42; this.camGoal.pitch = 0.79; this.camGoal.dist = 112
    if (instant) { this.cam = { ...this.camGoal } }
  }

  setLobbyCamera() {
    this.lobby = true
  }

  focusCell(r, c, dist = null) {
    const p = cellToWorld(r, c)
    this.camGoal.tx = clamp(p.x, -85, 85)
    this.camGoal.tz = clamp(p.z, -85, 85)
    if (dist) this.camGoal.dist = clamp(dist, 22, 190)
  }

  panWorld(dx, dz) {
    this.camGoal.tx = clamp(this.camGoal.tx + dx, -100, 100)
    this.camGoal.tz = clamp(this.camGoal.tz + dz, -100, 100)
  }

  zoomBy(delta) {
    this.camGoal.dist = clamp(this.camGoal.dist * Math.exp(delta), 22, 185)
  }

  rotateBy(dx, dy) {
    this.camGoal.yaw -= dx
    this.camGoal.pitch = clamp(this.camGoal.pitch + dy, 0.5, 1.28)
  }

  updateCamera(dt, elapsed) {
    if (this.lobby) {
      this.lobbyT += dt
      this.camGoal.tx = 10; this.camGoal.ty = 0; this.camGoal.tz = -2
      this.camGoal.yaw = 0.62 + Math.sin(this.lobbyT * 0.07) * 0.36
      this.camGoal.pitch = 0.62 + Math.sin(this.lobbyT * 0.11) * 0.03
      this.camGoal.dist = 122
    }
    const k = 1 - Math.exp(-dt * (this.lobby ? 1.2 : 9))
    for (const key2 of ['tx', 'ty', 'tz', 'yaw', 'pitch', 'dist']) this.cam[key2] += (this.camGoal[key2] - this.cam[key2]) * k
    const { tx, ty, tz, yaw, pitch, dist } = this.cam
    this.camera.position.set(
      tx + dist * Math.cos(pitch) * Math.sin(yaw),
      ty + dist * Math.sin(pitch),
      tz + dist * Math.cos(pitch) * Math.cos(yaw)
    )
    this.camera.lookAt(tx, ty + 1.0, tz)
    this.sky.position.copy(this.camera.position)
  }

  render(dt, elapsed) {
    this.updateCamera(dt, elapsed)
    if (this.waterMat) this.waterMat.uniforms.uTime.value = elapsed
    if (this.clouds) {
      for (const c of this.clouds.children) {
        c.position.x += c.userData.speed * dt
        if (c.position.x > 430) c.position.x = -430
      }
    }
    this.renderer.render(this.scene, this.camera)
  }
}
