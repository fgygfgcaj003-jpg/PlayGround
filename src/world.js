import * as THREE from 'three'
import { MAP, BASES, CAP_DEFS } from './config.js'
import { riverCenter } from './terrain.js'
import { clamp, lerp, smoothstep, mulberry32, makeGroundTex, makeCloudTex, makeFacadeTex, makeNumberTex, canvasTex, TAU } from './utils.js'
import { _Rig as Rig, _box as box, _rbox as rbox, _cyl as cyl, _sph as sph, _flat as flat, buildPlane, buildHelicopter } from './models.js'

const ROAD_DEFS = [
  { w: 15, pts: [[40, 560], [30, 430], [10, 300], [-10, 140], [0, -60], [15, -250], [-25, -420], [-40, -560], [-90, -760], [160, -1180], [160, -1400]] },
  { w: 12, pts: [[0, -60], [-230, -20], [-470, 15], [-760, 40], [-930, 30]] },
  { w: 12, pts: [[0, -60], [230, -10], [500, 35], [780, 60], [1060, 80], [1480, 120]] },
  { w: 11, pts: [[-760, 40], [-540, 250], [-300, 390], [40, 480]] },
  { w: 11, pts: [[780, 60], [640, 280], [380, 420], [40, 480]] },
  { w: 11, pts: [[40, 480], [-60, 700], [-160, 1000], [-160, 1500]] },
  { w: 11, pts: [[-40, -500], [20, -720], [120, -960], [160, -1500]] },
]

function sampleRoad(def) {
  const curve = new THREE.CatmullRomCurve3(def.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.35)
  return curve.getPoints(Math.max(8, Math.round(curve.getLength() / 14)))
}

export function createWorld(scene, terrain) {
  const { heightAt, slopeAt, heights, N, S, step, minH, maxH } = terrain
  const waterY = MAP.waterY
  const colliders = []
  const flags = [], radars = [], emitters = []
  const roads = ROAD_DEFS.map(d => ({ w: d.w, pts: sampleRoad(d) }))
  const rng = mulberry32(20261)

  // ---------------- Sky & atmosphere ----------------
  scene.fog = new THREE.FogExp2(0xb7c4c8, 0.000235)
  const sunDir = new THREE.Vector3(-0.48, 0.62, 0.44).normalize()
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x2f5d86) }, mid: { value: new THREE.Color(0x9db6c4) }, bottom: { value: new THREE.Color(0xe6d2b4) }, sunDir: { value: sunDir } },
    vertexShader: `varying vec3 vDir; void main(){ vDir=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vDir; uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir;
      void main(){ vec3 d=normalize(vDir); float h=clamp(d.y*1.15+0.02,0.0,1.0);
        vec3 col=mix(bottom,mid,smoothstep(0.0,0.22,h)); col=mix(col,top,smoothstep(0.16,0.72,h));
        float sd=max(dot(d,normalize(sunDir)),0.0); col+=vec3(1.0,0.72,0.42)*pow(sd,48.0)*0.55; col+=vec3(1.0,0.9,0.75)*pow(sd,420.0)*1.4;
        gl_FragColor=vec4(col,1.0); }`,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(6200, 32, 18), skyMat); sky.renderOrder = -10; scene.add(sky)

  // clouds
  const cloudMats = [1, 2, 3, 4].map(i => new THREE.SpriteMaterial({ map: makeCloudTex(40 + i * 13), transparent: true, opacity: 0.72, depthWrite: false, fog: false }))
  for (let i = 0; i < 26; i++) {
    const sp = new THREE.Sprite(cloudMats[i % 4]); const a = rng() * TAU, r = 700 + rng() * 3600
    sp.position.set(Math.cos(a) * r, 650 + rng() * 520, Math.sin(a) * r)
    const s = 520 + rng() * 760; sp.scale.set(s, s * 0.42, 1); sp.material = cloudMats[i % 4]; scene.add(sp)
  }

  // lights
  const hemi = new THREE.HemisphereLight(0xc4d9ee, 0x64563e, 1.05); scene.add(hemi)
  const sun = new THREE.DirectionalLight(0xffe3bd, 3.0)
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.near = 10; sun.shadow.camera.far = 520
  const sc = 115; sun.shadow.camera.left = -sc; sun.shadow.camera.right = sc; sun.shadow.camera.top = sc; sun.shadow.camera.bottom = -sc
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.12
  scene.add(sun); scene.add(sun.target)
  const fill = new THREE.DirectionalLight(0x8fb4df, 0.45); fill.position.set(260, 180, -320); scene.add(fill)

  // ---------------- Terrain mesh ----------------
  const size = S * 2
  const tGeo = new THREE.PlaneGeometry(size, size, N, N); tGeo.rotateX(-Math.PI / 2)
  const pos = tGeo.attributes.position, colors = new Float32Array(pos.count * 3)
  const cGrassA = new THREE.Color(0x5d6c3f), cGrassB = new THREE.Color(0x77804a), cDry = new THREE.Color(0x8b8052),
    cRock = new THREE.Color(0x66645f), cSnow = new THREE.Color(0xdfe4e8), cForest = new THREE.Color(0x435238), cSand = new THREE.Color(0x968767), cDark = new THREE.Color(0x4c573b)
  const tmpC = new THREE.Color()
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = heightAt(x, z)
    pos.setY(i, h)
    const slope = slopeAt(x, z)
    const n1 = Math.sin(x * 0.011 + Math.sin(z * 0.007) * 2.2) * 0.5 + 0.5
    const n2 = Math.sin(x * 0.0019 + 1.3) * Math.sin(z * 0.0023 - 0.4) * 0.5 + 0.5
    tmpC.copy(cGrassA).lerp(cGrassB, n1 * 0.65 + n2 * 0.35)
    tmpC.lerp(cDry, smoothstep(0.5, 0.95, n2 * 0.7 + n1 * 0.3) * 0.45)
    tmpC.lerp(cForest, smoothstep(0.52, 0.78, Math.sin(x * 0.008 + 1) * 0.5 + Math.sin(z * 0.0075 - 2) * 0.5 + 0.35) * 0.55 * (1 - smoothstep(0.16, 0.34, h)))
    const nearRiver = 1 - smoothstep(35, 110, Math.abs(x - riverCenter(z)))
    tmpC.lerp(cSand, nearRiver * 0.6)
    if (h < waterY + 1.4) tmpC.lerp(cDark, 0.55)
    tmpC.lerp(cRock, smoothstep(0.34, 0.72, slope) * 0.9)
    const rockLine = smoothstep(92, 150, h)
    tmpC.lerp(cRock, rockLine * 0.85)
    tmpC.lerp(cSnow, smoothstep(175, 232, h + Math.sin(x * 0.03) * 8 + Math.cos(z * 0.027) * 7))
    colors[i * 3] = tmpC.r; colors[i * 3 + 1] = tmpC.g; colors[i * 3 + 2] = tmpC.b
  }
  tGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3)); tGeo.computeVertexNormals()
  const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: makeGroundTex(), roughness: 0.97, metalness: 0.02 })
  const terrainMesh = new THREE.Mesh(tGeo, terrainMat); terrainMesh.receiveShadow = true; scene.add(terrainMesh)

  // Water (river)
  const water = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ color: 0x31505b, roughness: 0.22, metalness: 0.55, transparent: true, opacity: 0.9 }))
  water.rotation.x = -Math.PI / 2; water.position.y = waterY; scene.add(water)

  // ---------------- Roads ----------------
  const roadRig = new Rig()
  const roadMat = flat(0x3a3e40, { roughness: 0.94, metalness: 0.04 })
  const roadEdgeMat = flat(0x71654f, { roughness: 1 })
  for (const road of roads) {
    const pts = road.pts, w = road.w
    for (let pass = 0; pass < 2; pass++) {
      const ww = pass === 0 ? w + 7 : w
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz) || 1
        const nx = -dz / len, nz = dx / len, mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2
        const ya = heightAt(a.x, a.z) + (pass === 0 ? 0.1 : 0.17), yb = heightAt(b.x, b.z) + (pass === 0 ? 0.1 : 0.17)
        const g = new THREE.BufferGeometry()
        const v = new Float32Array([
          a.x + nx * ww / 2, ya, a.z + nz * ww / 2, a.x - nx * ww / 2, ya, a.z - nz * ww / 2, b.x + nx * ww / 2, yb, b.z + nz * ww / 2,
          a.x - nx * ww / 2, ya, a.z - nz * ww / 2, b.x - nx * ww / 2, yb, b.z - nz * ww / 2, b.x + nx * ww / 2, yb, b.z + nz * ww / 2,
        ])
        g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(12), 2)); g.computeVertexNormals()
        roadRig.add(g, pass === 0 ? roadEdgeMat : roadMat, 0, 0, 0)
      }
    }
  }
  const roadGroup = new THREE.Group(); scene.add(roadGroup); roadRig.build(roadGroup, false, true)

  const distToRoads = (x, z) => {
    let md = 1e9
    for (const r of roads) for (let i = 0; i < r.pts.length; i += 2) { const p = r.pts[i], dx = p.x - x, dz = p.z - z; const d = dx * dx + dz * dz; if (d < md) md = d }
    return Math.sqrt(md)
  }
  const nearPad = (x, z, mul = 1) => {
    const pads = [...CAP_DEFS.map(c => ({ x: c.x, z: c.z, r: c.r * 1.35 })), { x: BASES.ally.x, z: BASES.ally.z, r: 165 }, { x: BASES.enemy.x, z: BASES.enemy.z, r: 165 }, { x: BASES.airAlly.x, z: BASES.airAlly.z, r: 150 }, { x: BASES.airEnemy.x, z: BASES.airEnemy.z, r: 150 }]
    return pads.some(p => Math.hypot(x - p.x, z - p.z) < p.r * mul)
  }

  // ---------------- Forests (instanced) ----------------
  const dummy = new THREE.Object3D(), cInst = new THREE.Color()
  const conTrunk = new THREE.CylinderGeometry(0.22, 0.42, 4.5, 5); conTrunk.translate(0, 2.25, 0)
  const conFoliage = new THREE.ConeGeometry(2.5, 7.2, 7); conFoliage.translate(0, 7.0, 0)
  const conTop = new THREE.ConeGeometry(1.7, 4.6, 7); conTop.translate(0, 10.1, 0)
  // merge foliage cones
  const foliageGeo = conFoliage.toNonIndexed(); const topN = conTop.toNonIndexed(); const fArr = new Float32Array(foliageGeo.attributes.position.count * 3 + topN.attributes.position.count * 3)
  fArr.set(foliageGeo.attributes.position.array, 0); fArr.set(topN.attributes.position.array, foliageGeo.attributes.position.count * 3)
  const mergedFoliage = new THREE.BufferGeometry(); mergedFoliage.setAttribute('position', new THREE.BufferAttribute(fArr, 3)); mergedFoliage.computeVertexNormals()
  const trunkMat = flat(0x3d3024, { roughness: 1 }), leafMat = flat(0xffffff, { roughness: 0.92, metalness: 0 })
  const MAXC = 1250, conPos = []
  for (let i = 0; i < 5200 && conPos.length < MAXC; i++) {
    const x = (rng() - 0.5) * 4400, z = (rng() - 0.5) * 4400
    if (Math.hypot(x, z) < 260) continue
    const h = heightAt(x, z); if (h < waterY + 2.5 || h > 150 || slopeAt(x, z) > 0.62) continue
    if (nearPad(x, z, 1.15) || distToRoads(x, z) < 24) continue
    // clumpy distribution
    const clump = Math.sin(x * 0.004 + Math.sin(z * 0.003) * 2) * 0.5 + 0.5
    if (rng() > 0.28 + clump * 0.7) continue
    conPos.push([x, h, z, 0.75 + rng() * 1.15, rng() * TAU])
  }
  const conTrunks = new THREE.InstancedMesh(conTrunk, trunkMat, conPos.length), conLeaves = new THREE.InstancedMesh(mergedFoliage, leafMat, conPos.length)
  conPos.forEach(([x, y, z, s, ry], i) => {
    dummy.position.set(x, y - 0.15, z); dummy.rotation.set(0, ry, 0); dummy.scale.set(s, s * (0.85 + rng() * 0.35), s); dummy.updateMatrix()
    conTrunks.setMatrixAt(i, dummy.matrix); conLeaves.setMatrixAt(i, dummy.matrix)
    cInst.setHSL(0.26 + rng() * 0.07, 0.26 + rng() * 0.16, 0.2 + rng() * 0.1); conLeaves.setColorAt(i, cInst)
  })
  conTrunks.castShadow = true; conLeaves.castShadow = true; conLeaves.receiveShadow = true
  scene.add(conTrunks, conLeaves)

  // deciduous clusters
  const dTrunk = new THREE.CylinderGeometry(0.25, 0.48, 4.2, 5); dTrunk.translate(0, 2.1, 0)
  const dBlob = new THREE.IcosahedronGeometry(3.2, 1); dBlob.scale(1.15, 0.9, 1.1); dBlob.translate(0, 6.4, 0)
  const MAXD = 420, decPos = []
  for (let i = 0; i < 2600 && decPos.length < MAXD; i++) {
    const x = (rng() - 0.5) * 4100, z = (rng() - 0.5) * 4100
    const h = heightAt(x, z); if (h < waterY + 2.2 || h > 130 || slopeAt(x, z) > 0.45) continue
    if (nearPad(x, z, 1.2) || distToRoads(x, z) < 22) continue
    if (rng() > 0.45) continue
    decPos.push([x, h, z, 0.75 + rng() * 0.85, rng() * TAU])
  }
  const dTrunks = new THREE.InstancedMesh(dTrunk, flat(0x4b3b2a, { roughness: 1 }), decPos.length), dLeaves = new THREE.InstancedMesh(dBlob, leafMat, decPos.length)
  decPos.forEach(([x, y, z, s, ry], i) => {
    dummy.position.set(x, y - 0.1, z); dummy.rotation.set(0, ry, 0); dummy.scale.set(s, s * (0.85 + rng() * 0.3), s); dummy.updateMatrix()
    dTrunks.setMatrixAt(i, dummy.matrix); dLeaves.setMatrixAt(i, dummy.matrix)
    cInst.setHSL(0.19 + rng() * 0.09, 0.32 + rng() * 0.14, 0.24 + rng() * 0.09); dLeaves.setColorAt(i, cInst)
  })
  dTrunks.castShadow = true; dLeaves.castShadow = true; scene.add(dTrunks, dLeaves)

  // rocks
  const rockGeo = new THREE.DodecahedronGeometry(1.4, 0); rockGeo.scale(1.3, 0.8, 1.05)
  const rockCount = 170, rocks = new THREE.InstancedMesh(rockGeo, flat(0x77756f, { roughness: 0.96 }), rockCount)
  let ri = 0
  for (let i = 0; i < 1400 && ri < rockCount; i++) {
    const x = (rng() - 0.5) * 4300, z = (rng() - 0.5) * 4300, h = heightAt(x, z)
    if (h < waterY + 1 || nearPad(x, z, 1.15) || distToRoads(x, z) < 16) continue
    const s = 0.5 + rng() * 2.2
    dummy.position.set(x, h + s * 0.25, z); dummy.rotation.set(rng() * 0.5, rng() * TAU, rng() * 0.5); dummy.scale.set(s, s * (0.6 + rng() * 0.6), s); dummy.updateMatrix(); rocks.setMatrixAt(ri++, dummy.matrix)
  }
  rocks.count = ri; rocks.castShadow = true; rocks.receiveShadow = true; scene.add(rocks)

  // ---------------- Buildings & props (batched) ----------------
  const facadeMats = {
    panel: new THREE.MeshStandardMaterial({ map: makeFacadeTex('panel', 11), roughness: 0.86, metalness: 0.08 }),
    brick: new THREE.MeshStandardMaterial({ map: makeFacadeTex('brick', 12), roughness: 0.92, metalness: 0.02 }),
    industrial: new THREE.MeshStandardMaterial({ map: makeFacadeTex('industrial', 13), roughness: 0.8, metalness: 0.2 }),
    concrete: new THREE.MeshStandardMaterial({ map: makeFacadeTex('concrete', 14), roughness: 0.9, metalness: 0.04 }),
  }
  const roofMats = [flat(0x4b3f39, { roughness: .9 }), flat(0x39434a, { roughness: .8, metalness: .3 }), flat(0x59382e, { roughness: .9 }), flat(0x3d4a3c, { roughness: .85 })]
  const concrete = flat(0x8b8a82, { roughness: 0.95 }), concreteDark = flat(0x5f605c, { roughness: 0.95 }), rust = flat(0x7a4a34, { roughness: 0.9, metalness: .25 }),
    steel = flat(0x4c5458, { roughness: .55, metalness: .6 }), wood = flat(0x6d553b, { roughness: .95 }), sand = flat(0xa89975, { roughness: 1 }),
    olive = flat(0x4e5940, { roughness: .8, metalness: .15 }), red = flat(0x9a3a2b, { roughness: .7 }), blue = flat(0x2c4d73, { roughness: .7 }),
    yellow = flat(0xd9a13a, { roughness: .6, metalness: .2 }), dark = flat(0x1d2225, { roughness: .7, metalness: .3 }),
    white = flat(0xe5e1d6, { roughness: .8 }), glowW = new THREE.MeshBasicMaterial({ color: 0xffe6ac }), glass = flat(0x1e3b4a, { roughness: .12, metalness: .6 })
  const br = new Rig()
  function gableGeo(w, rh, d) {
    const shape = new THREE.Shape(); shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, rh); shape.closePath()
    const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2)
    return g
  }
  function addBuilding(x, z, w, h, d, ry, style = 'panel', roof = 0, opts = {}) {
    const y0 = heightAt(x, z) - 0.25
    const fm = facadeMats[style], rm = roofMats[roof]
    br.add(box(w, h, d), fm, x, y0 + h / 2, z, 0, ry, 0)
    // corner trims / floor bands
    br.add(box(w + 0.45, 0.42, d + 0.45), roofMats[1], x, y0 + h + 0.1, z, 0, ry, 0)
    if (opts.gable) {
      br.add(gableGeo(w + 0.9, opts.gable, d + 0.9), rm, x, y0 + h + 0.3, z, 0, ry, 0)
    } else {
      br.add(box(w * 0.35, 0.75, d * 0.3), steel, x + Math.cos(ry) * w * 0.18, y0 + h + 0.62, z - Math.sin(ry) * w * 0.18, 0, ry, 0)
    }
    // door on the camera-facing facade
    const fx = Math.sin(ry), fz = Math.cos(ry)
    br.add(box(2.3, 3.0, 0.25), dark, x + fx * (d / 2 + 0.05), y0 + 1.5, z + fz * (d / 2 + 0.05), 0, ry, 0)
    if (opts.damage) {
      br.add(box(w * 0.5, h * 0.5, d * 0.4), concreteDark, x + w * 0.2, y0 + h * 0.22, z + d * 0.15, 0.1, ry, 0.12)
    }
    if (opts.collide !== false) colliders.push({ x, z, hw: w / 2 + 0.4, hd: d / 2 + 0.4, ry, h })
  }
  function addContainer(x, z, ry, color = 0x8a4a34, len = 6.2, yOff = 0) {
    const y0 = heightAt(x, z)
    br.add(rbox(2.6, 2.6, len, 0.08), flat(color, { roughness: .78, metalness: .2 }), x, y0 + 1.3 + yOff, z, 0, ry, 0)
    for (let i = -2; i <= 2; i++) br.add(box(2.66, 2.3, 0.09), flat(color, { roughness: .8, metalness: .2 }), x + Math.sin(ry) * i * len * 0.18, y0 + 1.3 + yOff, z + Math.cos(ry) * i * len * 0.18, 0, ry, 0)
    colliders.push({ x, z, hw: 1.6, hd: len / 2 + 0.2, ry, h: 2.8 })
  }
  function addSandbags(x, z, ry, len = 9) {
    const y0 = heightAt(x, z)
    for (let i = 0; i < len; i++) for (let j = 0; j < 2; j++) {
      const lx = (i - len / 2) * 1.0 + (j ? 0.35 : 0), lz = j * 0.5
      br.add(rbox(0.95, 0.42, 0.55, 0.16), sand, x + lx * Math.cos(ry) + lz * Math.sin(ry), y0 + 0.22 + j * 0.36, z - lx * Math.sin(ry) + lz * Math.cos(ry), 0, ry + (i % 2 ? 0.05 : -0.04), 0)
    }
  }
  function addCrate(x, z, s = 1.2) { const y0 = heightAt(x, z); br.add(rbox(s, s, s, 0.06), wood, x, y0 + s / 2, z, 0, rng() * 1.2, 0); br.add(box(s * 1.04, 0.1, s * 1.04), dark, x, y0 + s * 0.78, z, 0, 0, 0) }
  function addBarrier(x, z, ry, w = 3) { const y0 = heightAt(x, z); br.add(rbox(w, 1.0, 0.55, 0.1), concrete, x, y0 + 0.5, z, 0, ry, 0); br.add(box(w * 0.8, 0.16, 0.6), yellow, x, y0 + 0.82, z, 0, ry, 0) }
  function addFuelTank(x, z, r = 3.2, h = 6.5, col = 0xb8b4a8) {
    const y0 = heightAt(x, z)
    br.add(cyl(r, r, h, 16), flat(col, { roughness: .6, metalness: .35 }), x, y0 + h / 2 + 0.4, z)
    br.add(cyl(r + 0.1, r + 0.1, 0.25, 16), rust, x, y0 + h * 0.38, z); br.add(cyl(r + 0.1, r + 0.1, 0.25, 16), rust, x, y0 + h * 0.78, z)
    br.add(sph(r, 14), flat(col, { roughness: .6, metalness: .35 }), x, y0 + h + 0.4, z, 0, 0, 0, 1, 0.35, 1)
    colliders.push({ x, z, hw: r * 0.85, hd: r * 0.85, ry: 0, h })
  }
  function addFlag(x, z, color = 0x3c78c8) {
    const y0 = heightAt(x, z)
    br.add(cyl(0.11, 0.16, 15, 8), steel, x, y0 + 7.5, z)
    br.add(sph(0.28, 8), yellow, x, y0 + 15.1, z)
    const geo = new THREE.PlaneGeometry(6.4, 3.8, 10, 4)
    geo.translate(3.2, 0, 0)
    const mat = new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: .75, metalness: 0 })
    const m = new THREE.Mesh(geo, mat); m.position.set(x + 0.12, y0 + 12.8, z); m.rotation.y = -0.55; m.castShadow = true; scene.add(m)
    flags.push({ mesh: m, base: geo.attributes.position.array.slice(), phase: rng() * 6 })
    return m
  }
  function addWatchtower(x, z, ry = 0) {
    const y0 = heightAt(x, z)
    for (const dx of [-1.6, 1.6]) for (const dz of [-1.6, 1.6]) br.add(box(0.28, 7.5, 0.28), wood, x + dx, y0 + 3.75, z + dz)
    br.add(box(4.6, 0.35, 4.6), wood, x, y0 + 7.7, z)
    for (const dx of [-2, 2]) br.add(box(0.25, 1.5, 4.6), wood, x + dx, y0 + 8.5, z)
    br.add(box(4.8, 0.3, 5.2), roofMats[0], x, y0 + 9.5, z, 0, 0, 0)
    br.add(rbox(0.4, 0.48, 1.8, 0.04), dark, x + 1.2, y0 + 8.9, z - 2.5, -0.1, 0, 0)
    colliders.push({ x, z, hw: 2.3, hd: 2.3, ry, h: 9 })
  }
  function addChimney(x, z, h = 32) {
    const y0 = heightAt(x, z)
    br.add(cyl(1.15, 2.0, h, 12), flat(0x8c7f72, { roughness: .92, metalness: .05 }), x, y0 + h / 2, z)
    for (let i = 1; i < 4; i++) br.add(cyl(2.06 - i * 0.25, 2.06 - i * 0.25, 0.35, 12), rust, x, y0 + h * 0.25 * i, z)
    br.add(cyl(1.25, 1.3, 0.7, 12), dark, x, y0 + h + 0.1, z)
    emitters.push({ type: 'chimney', x, y: y0 + h + 1, z, acc: rng(), size: 6.5 })
    colliders.push({ x, z, hw: 2.2, hd: 2.2, ry: 0, h })
  }
  function addRadarDish(x, z, ry = 0) {
    const y0 = heightAt(x, z); const g = new THREE.Group(); g.position.set(x, y0, z)
    const rr = new Rig()
    rr.add(cyl(0.4, 0.55, 1.6, 8), steel, 0, 0.8, 0); rr.add(cyl(0.3, 0.35, 7.5, 8), steel, 0, 4.6, 0)
    rr.build(g)
    const dish = new THREE.Group(); dish.position.set(0, 8.6, 0); g.add(dish)
    const dr = new Rig()
    dr.add(cyl(1.8, 2.5, 0.65, 16), flat(0xd6d4cb, { roughness: .5, metalness: .35 }), 0, 0, 0, Math.PI / 2 - 0.35)
    dr.add(cyl(0.08, 0.08, 2.2, 6), steel, 0, 0.4, -1.1, 0.6)
    dr.add(sph(0.26, 8), dark, 0, 0.95, -1.75)
    dr.build(dish); dish.rotation.y = ry; scene.add(g); radars.push({ group: dish, speed: 0.35 + rng() * 0.15 })
    colliders.push({ x, z, hw: 1.2, hd: 1.2, ry: 0, h: 4 })
  }
  function addHangar(x, z, ry, len = 34, wid = 26, h = 9.5) {
    const y0 = heightAt(x, z)
    br.add(rbox(wid, h, len, 0.15), concreteDark, x, y0 + h / 2, z, 0, ry, 0)
    // curved roof approximated by three slabs
    const roofMat = roofMats[1]
    for (let i = -1; i <= 1; i++) br.add(rbox(wid * (i === 0 ? 0.62 : 0.42), 0.35, len + 0.5, 0.1), roofMat, x + Math.cos(ry) * i * wid * 0.38, y0 + h + (i === 0 ? 1.3 : 0.45), z - Math.sin(ry) * i * wid * 0.38, 0, ry, i * 0.35)
    const fx = Math.sin(ry), fz = Math.cos(ry)
    br.add(box(wid * 0.72, h * 0.8, 0.3), dark, x + fx * (len / 2 + 0.05), y0 + h * 0.4, z + fz * (len / 2 + 0.05), 0, ry, 0)
    for (let i = -1; i <= 1; i++) br.add(box(0.35, h * 0.85, 0.4), yellow, x + fx * (len / 2 + 0.2) + Math.cos(ry) * i * wid * 0.32, y0 + h * 0.42, z + fz * (len / 2 + 0.2) - Math.sin(ry) * i * wid * 0.32, 0, ry, 0)
    colliders.push({ x, z, hw: wid / 2 + 0.5, hd: len / 2 + 0.5, ry, h })
  }
  function addTent(x, z, ry, col = 0x5a6447) {
    const y0 = heightAt(x, z)
    br.add(gableGeo(6.5, 2.4, 9), flat(col, { roughness: .95 }), x, y0 + 1.6, z, 0, ry + Math.PI / 2, 0, 1, 1, 1)
    br.add(box(6.7, 1.7, 9.2), flat(col, { roughness: .95 }), x, y0 + 0.95, z, 0, ry, 0)
    colliders.push({ x, z, hw: 3.4, hd: 4.7, ry, h: 4 })
  }
  function addRunway(x, zc, len = 700, wid = 62) {
    const segs = 28
    for (let i = 0; i < segs; i++) {
      const z0 = zc - len / 2 + (i / segs) * len, z1 = zc - len / 2 + ((i + 1) / segs) * len, zm = (z0 + z1) / 2
      const y = heightAt(x, zm) + 0.22
      br.add(box(wid, 0.22, (z1 - z0) + 0.8), flat(0x303336, { roughness: .9, metalness: .04 }), x, y, zm)
    }
    // centre dashes + threshold stripes
    for (let i = -7; i <= 7; i++) br.add(box(1.4, 0.05, 17), white, x, heightAt(x, zc + i * 42) + 0.36, zc + i * 42)
    for (let i = -3; i <= 3; i++) for (const e of [-1, 1]) br.add(box(2.2, 0.05, 26), white, x + i * 6.5, heightAt(x, zc + e * (len / 2 - 24)) + 0.36, zc + e * (len / 2 - 24))
    for (const e of [-1, 1]) for (let i = -2; i <= 2; i++) br.add(box(wid * 0.86, 0.05, 2.2), white, x, heightAt(x, zc + e * (len / 2 - 6)) + 0.37, zc + e * (len / 2 - 6) + i * 4.2)
  }

  // ---- Friendly airfield (south) ----
  addRunway(BASES.airAlly.x, BASES.airAlly.z, 720, 64)
  addHangar(BASES.airAlly.x + 105, BASES.airAlly.z - 150, 0.08, 38, 28, 10)
  addHangar(BASES.airAlly.x + 108, BASES.airAlly.z - 40, 0.08, 34, 26, 9.5)
  // control tower
  {
    const x = BASES.airAlly.x + 112, z = BASES.airAlly.z + 95, y0 = heightAt(x, z)
    br.add(box(7, 16, 7), facadeMats.concrete, x, y0 + 8, z, 0, 0.08, 0)
    br.add(box(10.5, 3.4, 10.5), glass, x, y0 + 18.2, z, 0, 0.08, 0)
    br.add(box(11.4, 0.6, 11.4), steel, x, y0 + 20.2, z, 0, 0.08, 0)
    br.add(cyl(0.15, 0.2, 6, 6), steel, x + 3, y0 + 23.2, z)
    br.add(sph(0.45, 8), red, x + 3, y0 + 26.2, z)
    colliders.push({ x, z, hw: 5, hd: 5, ry: 0.08, h: 16 })
  }
  addFuelTank(BASES.airAlly.x + 120, BASES.airAlly.z + 180, 4.2, 8, 0x99a08f)
  addFuelTank(BASES.airAlly.x + 135, BASES.airAlly.z + 180, 4.2, 8, 0x99a08f)
  addTent(BASES.airAlly.x + 75, BASES.airAlly.z + 255, 0, 0x556143); addTent(BASES.airAlly.x + 88, BASES.airAlly.z + 240, 0.15, 0x556143)
  addContainer(BASES.airAlly.x + 95, BASES.airAlly.z + 50, 0.1, 0x3c5a7a); addContainer(BASES.airAlly.x + 96, BASES.airAlly.z + 59, 0.1, 0x6d4a37)
  // parked aircraft
  {
    const p = buildPlane('ally'); p.position.set(BASES.airAlly.x + 44, heightAt(BASES.airAlly.x + 44, BASES.airAlly.z + 20) + 1.2, BASES.airAlly.z + 20); p.rotation.y = 0.08; scene.add(p)
    const heli = buildHelicopter('ally'); heli.position.set(BASES.airAlly.x - 48, heightAt(BASES.airAlly.x - 48, BASES.airAlly.z - 60) + 0.15, BASES.airAlly.z - 60); heli.rotation.y = 0.5; scene.add(heli)
  }

  // ---- Enemy airfield (north) ----
  addRunway(BASES.airEnemy.x, BASES.airEnemy.z, 720, 64)
  addHangar(BASES.airEnemy.x - 105, BASES.airEnemy.z + 150, -0.08, 38, 28, 10)
  addHangar(BASES.airEnemy.x - 108, BASES.airEnemy.z + 45, -0.08, 34, 26, 9.5)
  addRadarDish(BASES.airEnemy.x - 96, BASES.airEnemy.z - 95, 0.5)
  addTent(BASES.airEnemy.x - 78, BASES.airEnemy.z - 250, 0, 0x6f6249); addTent(BASES.airEnemy.x - 92, BASES.airEnemy.z - 238, 0.12, 0x6f6249)
  addFuelTank(BASES.airEnemy.x - 118, BASES.airEnemy.z - 180, 4.2, 8, 0x9a8f76)

  // ---- Ground staging bases ----
  function addStaging(cx, cz, ally) {
    const sign = ally ? 1 : -1
    // concrete pads, barriers, crates, tents, command post
    const y0 = heightAt(cx, cz)
    br.add(box(15, 0.35, 12), concreteDark, cx, y0 + 0.12, cz)
    for (let i = 0; i < 5; i++) addBarrier(cx - 38 + i * 13, cz + sign * 36, 0.05 * (i - 2), 9)
    // front barriers flank the road out of the base, keeping the spawn corridor clear
    for (let i = 0; i < 2; i++) {
      addBarrier(cx - 78 + i * 16, cz - sign * 40, 0.06 * (i + 1), 9)
      addBarrier(cx + 62 + i * 16, cz - sign * 40, -0.06 * (i + 1), 9)
    }
    addSandbags(cx - 55, cz + sign * 12, Math.PI / 2, 12); addSandbags(cx + 55, cz + sign * 12, Math.PI / 2, 12)
    addContainer(cx - 60, cz - sign * 26, 0.25, ally ? 0x405a78 : 0x7a3a2c); addContainer(cx - 64, cz - sign * 19, 0.25, 0x4d5c45)
    addContainer(cx + 62, cz - sign * 28, -0.2, 0x75503a); addCrate(cx + 48, cz - sign * 43, 1.3); addCrate(cx + 51, cz - sign * 44, 1.1); addCrate(cx + 48, cz - sign * 45, 0.9)
    addTent(cx - 76, cz - sign * 65, 0.1, ally ? 0x556143 : 0x76684d); addTent(cx - 64, cz - sign * 70, 0.05, ally ? 0x556143 : 0x76684d)
    addFuelTank(cx + 74, cz + sign * 56, 2.6, 5.5, ally ? 0x9da392 : 0xa4977e)
    // command post with antenna
    addBuilding(cx + 82, cz - sign * 76, 9, 4.2, 7, ally ? 0.15 : -0.15, 'concrete', 1, { gable: 1.8 })
    addRadarDish(cx - 90, cz + sign * 44, 0.3)
    addFlag(cx, cz + sign * 52, ally ? 0x3e78c9 : 0xb63b2c)
    // light masts
    for (const [dx, dz] of [[-28, -30], [28, -30], [-28, 30], [28, 30]]) {
      br.add(cyl(0.14, 0.2, 13, 6), steel, cx + dx, y0 + 6.5, cz + dz)
      br.add(box(1.8, 0.3, 0.7), dark, cx + dx, y0 + 13, cz + dz); br.add(box(1.5, 0.12, 0.5), glowW, cx + dx, y0 + 12.82, cz + dz)
    }
  }
  addStaging(BASES.ally.x, BASES.ally.z, true)
  addStaging(BASES.enemy.x, BASES.enemy.z, false)

  // ---- Capture sectors ----
  // A: Fort Bastion
  {
    const c = CAP_DEFS[0], x = c.x, z = c.z
    br.add(cyl(23, 25, 0.32, 28), concrete, x, heightAt(x, z) + 0.1, z)
    addBuilding(x - 86, z + 44, 13, 5.0, 10, 0.4, 'concrete', 1, { collide: true })
    addBuilding(x + 86, z + 44, 13, 5.0, 10, -0.4, 'concrete', 1, { collide: true })
    addBuilding(x + 74, z - 72, 9, 4.4, 8, 0.1, 'concrete', 0, { gable: 2.0 })
    addWatchtower(x - 70, z - 68, 0.5)
    addSandbags(x - 48, z - 22, 0.7, 14); addSandbags(x + 48, z - 22, -0.7, 14); addSandbags(x, z + 58, 0.0, 16)
    addContainer(x - 44, z + 52, 0.4, 0x4f5a45); addContainer(x + 52, z + 50, -0.25, 0x555f49)
    addFuelTank(x + 58, z + 66, 2.4, 5.2, 0x859083); addFuelTank(x + 66, z + 64, 2.4, 5.2, 0x859083)
    for (const [dx, dz] of [[-20, -12], [22, -8], [-8, 20], [26, 16]]) { addCrate(x + dx, z + dz, 1.2); addCrate(x + dx + 1.3, z + dz + 0.3, 0.95) }
    addFlag(x, z, 0xd8d5cc)
    // static AA emplacement sandbags
    addSandbags(x - 14, z - 38, 0.2, 8)
    emitters.push({ type: 'fire', x: x + 30, y: heightAt(x + 30, z + 68) + 0.5, z: z + 68, acc: 0.3, size: 4.5 })
  }
  // B: Crossroads town
  {
    const c = CAP_DEFS[1], x = c.x, z = c.z
    br.add(cyl(21, 23, 0.3, 24), flat(0x77756c, { roughness: .95 }), x, heightAt(x, z) + 0.09, z)
    addBuilding(x - 100, z - 42, 18, 8.5, 12, 0.2, 'brick', 2, { gable: 3.0 })
    addBuilding(x - 96, z + 52, 16, 11, 13, -0.15, 'panel', 3)
    addBuilding(x + 98, z - 55, 20, 9.5, 14, -0.2, 'brick', 0, { gable: 3.4 })
    addBuilding(x + 92, z + 48, 22, 12.5, 13, 0.18, 'panel', 1, { damage: true })
    addBuilding(x - 34, z - 96, 15, 7.2, 12, 0.05, 'brick', 2, { gable: 2.8, damage: true })
    addBuilding(x + 38, z - 94, 14, 6.8, 11, -0.08, 'concrete', 0)
    addBuilding(x - 60, z + 94, 13, 8, 12, 0.3, 'panel', 3)
    addBuilding(x + 64, z + 92, 16, 9, 12, -0.25, 'brick', 2, { gable: 2.7 })
    // market / bus shelter near square
    addContainer(x - 36, z + 30, 0.15, 0x7a3d2e, 7); addContainer(x + 42, z - 28, 1.2, 0x334e6b, 6)
    addCrate(x - 24, z + 16, 1.15); addCrate(x - 22.6, z + 16.6, 1.0); addCrate(x + 20, z - 18, 1.1)
    addSandbags(x - 10, z - 46, 0.1, 12); addSandbags(x + 40, z + 36, 1.2, 9)
    addFuelTank(x - 76, z + 30, 2.5, 5.6, 0xa79c85)
    addWatchtower(x + 55, z - 62, 0.2)
    addFlag(x, z, 0xd8d5cc)
    emitters.push({ type: 'fire', x: x - 48, y: heightAt(x - 48, z - 74) + 0.8, z: z - 74, acc: 0.2, size: 5.2 })
    // town rubble
    for (let i = 0; i < 10; i++) { const a = rng() * TAU, r = 35 + rng() * 45; br.add(box(1 + rng() * 2.2, 0.5 + rng() * 0.6, 1 + rng() * 2), concreteDark, x + Math.cos(a) * r, heightAt(x + Math.cos(a) * r, z + Math.sin(a) * r) + 0.4, z + Math.sin(a) * r, rng(), rng() * 3, rng()) }
  }
  // C: Vostok factory
  {
    const c = CAP_DEFS[2], x = c.x, z = c.z
    br.add(cyl(22, 24, 0.32, 26), concreteDark, x, heightAt(x, z) + 0.1, z)
    addBuilding(x + 64, z - 58, 46, 16, 27, 0.05, 'industrial', 1, { gable: 3.8 })
    addBuilding(x - 84, z - 44, 26, 9, 17, 0.12, 'industrial', 3, { gable: 2.4 })
    addBuilding(x - 80, z + 62, 16, 10.5, 13, -0.15, 'brick', 2)
    addBuilding(x + 78, z + 74, 18, 8.2, 13, 0.25, 'concrete', 0)
    addChimney(x + 42, z - 78, 34); addChimney(x + 86, z - 76, 39)
    addFuelTank(x - 30, z + 64, 3.5, 7.2, 0xb0aa99); addFuelTank(x - 42, z + 76, 3.5, 7.2, 0xb0aa99); addFuelTank(x - 54, z + 62, 2.6, 5.4, 0x8a9a8b)
    addContainer(x + 44, z + 48, 0.1, 0x8f4a32, 7); addContainer(x + 45, z + 58, 0.05, 0x4c5f73, 7); addContainer(x + 50, z + 56, 0.1, 0x8f4a32, 7, 2.7)
    for (let i = 0; i < 6; i++) addCrate(x - 18 + (i % 3) * 2.2, z - 22 + Math.floor(i / 3) * 2, 1.1)
    addSandbags(x - 20, z + 36, -0.2, 12); addSandbags(x + 28, z + 32, 0.3, 10)
    addFlag(x, z, 0xd8d5cc)
    // pipelines
    for (const dz of [-8, 0, 8]) br.add(cyl(0.5, 0.5, 36, 8), steel, x + 34, heightAt(x + 34, z + 4) + 3.2, z + 4 + dz, 0, 0, Math.PI / 2)
    emitters.push({ type: 'fire', x: x - 58, y: heightAt(x - 58, z - 18) + 0.6, z: z - 18, acc: 0.5, size: 4.2 })
  }

  const staticGroup = new THREE.Group(); scene.add(staticGroup); br.build(staticGroup, true, true)

  // ––– parked static vehicles in hangars / aprons (already added to scene above) –––

  // world update: flags, radars, smoke columns
  function update(dt, time, effects) {
    for (const f of flags) {
      const p = f.mesh.geometry.attributes.position, b = f.base
      for (let i = 0; i < p.count; i++) {
        const x = b[i * 3], y = b[i * 3 + 1], k = x / 6.4
        p.setZ(i, Math.sin(x * 1.15 - time * 5.2 + f.phase) * 0.42 * k + Math.sin(y * 1.4 + time * 3.1) * 0.12 * k)
        p.setY(i, y + Math.sin(x * 0.9 - time * 4.5 + f.phase) * 0.16 * k)
      }
      p.needsUpdate = true; f.mesh.geometry.computeVertexNormals()
    }
    for (const r of radars) r.group.rotation.y += r.speed * dt
    if (effects) {
      for (const e of emitters) {
        e.acc += dt
        if (e.type === 'chimney') {
          if (e.acc > 0.34) { e.acc = 0; effects.smokePuff({ x: e.x, y: e.y, z: e.z }, { x: 2.6 + Math.sin(time * 0.2) * 1.2, y: 6.2, z: 1.2 }, e.size, 8.5, 0.2, 0.5) }
        } else if (e.type === 'fire') {
          if (e.acc > 0.11) {
            e.acc = 0
            effects.add.spawn({ x: e.x + (Math.random() - .5) * 2.2, y: e.y, z: e.z + (Math.random() - .5) * 2.2, vx: (Math.random() - .5) * 1.6, vy: 4 + Math.random() * 4, vz: (Math.random() - .5) * 1.6, life: 0.5 + Math.random() * 0.5, size: e.size * 0.8, sizeEnd: 0.5, r: 1, g: 0.6, b: 0.2, r2: 0.7, g2: 0.12, b2: 0.03, a: 0.85, drag: 0.6 })
            if (Math.random() < 0.7) effects.smokePuff({ x: e.x, y: e.y + 1.5, z: e.z }, { x: 1.4, y: 5.5, z: 0.8 }, e.size * 1.25, 6.5, 0.11, 0.48)
          }
        }
      }
    }
  }

  // collision: circle vs building OBBs
  function collideCircle(x, z, r) {
    for (const c of colliders) {
      const dx = x - c.x, dz = z - c.z
      const cs = Math.cos(c.ry), sn = Math.sin(c.ry)
      // world -> local (inverse of Y rotation)
      const lx = dx * cs - dz * sn, lz = dx * sn + dz * cs
      const qx = clamp(lx, -c.hw, c.hw), qz = clamp(lz, -c.hd, c.hd)
      const ox = lx - qx, oz = lz - qz
      if (ox * ox + oz * oz < r * r) {
        // push out along smallest penetration (approx: return collision normal)
        const d = Math.hypot(ox, oz) || 0.001
        const nx = (ox / d) * cs + (oz / d) * sn, nz = -(ox / d) * sn + (oz / d) * cs
        return { nx, nz, h: c.h }
      }
    }
    return null
  }
  function setShadowFocus(pos) {
    sun.position.set(pos.x + sunDir.x * 260, pos.y + sunDir.y * 260, pos.z + sunDir.z * 260)
    sun.target.position.set(pos.x, pos.y, pos.z); sun.target.updateMatrixWorld()
  }
  function setCapFlag(i, color) { if (flags[2 + i]) flags[2 + i].mesh.material.color.setHex(color) }
  return { waterY, heightAt, roads, colliders, flags, radars, emitters, update, collideCircle, setShadowFocus, setCapFlag, sun, hemi, sky, water }
}
