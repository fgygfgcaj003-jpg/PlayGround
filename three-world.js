import * as THREE from 'three';

export class FlightWorld {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x8298a0);
    this.scene.fog = new THREE.Fog(0x8298a0, 180, 900);

    this.camera = new THREE.PerspectiveCamera(52, 1, 0.1, 1400);
    this.camera.position.set(0, 24, 82);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.clock = new THREE.Clock();

    this._lights();
    this._sky();
    this._terrain();
    this.player = this._aircraft(0x9fae8a, 0xd9b47c);
    this.scene.add(this.player);
    this.player.position.set(0, 18, 42);

    this.enemies = [];
    for (let i = 0; i < 7; i++) {
      const enemy = this._aircraft(i % 2 ? 0x596765 : 0x69777a, 0x352d25, true);
      enemy.position.set((i - 3) * 28, 22 + (i % 3) * 9, -55 - (i % 4) * 38);
      enemy.rotation.z = (i % 2 ? 0.08 : -0.08);
      this.enemies.push(enemy);
      this.scene.add(enemy);
    }

    this.wingmen = [];
    for (let i = -1; i <= 1; i += 2) {
      const wing = this._aircraft(0xa9b08c, 0xd9b47c);
      wing.scale.setScalar(0.72);
      wing.position.set(i * 16, 14, 25);
      this.wingmen.push(wing);
      this.scene.add(wing);
    }

    this.clouds = [];
    for (let i = 0; i < 35; i++) {
      const cloud = this._cloud();
      cloud.position.set((Math.random() - 0.5) * 780, 52 + Math.random() * 55, -Math.random() * 900);
      cloud.scale.setScalar(1 + Math.random() * 2.5);
      this.clouds.push(cloud);
      this.scene.add(cloud);
    }

    this.cockpit = this._cockpit();
    this.scene.add(this.cockpit);
    this.resize();
  }

  _lights() {
    const hemi = new THREE.HemisphereLight(0xdde9df, 0x27343a, 2.4);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffd5a0, 3.2);
    sun.position.set(-160, 220, 100);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -240;
    sun.shadow.camera.right = 240;
    sun.shadow.camera.top = 240;
    sun.shadow.camera.bottom = -240;
    this.scene.add(sun);
  }

  _sky() {
    const skyGeo = new THREE.SphereGeometry(1000, 32, 16);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {},
      vertexShader: 'varying vec3 vP; void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: 'varying vec3 vP; void main(){float h=clamp(normalize(vP).y*.5+.5,0.0,1.0);vec3 low=vec3(.74,.62,.48);vec3 high=vec3(.18,.34,.43);gl_FragColor=vec4(mix(low,high,smoothstep(.18,.78,h)),1.0);}'
    });
    this.scene.add(new THREE.Mesh(skyGeo, skyMat));
  }

  _terrain() {
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(1400, 1400, 80, 80),
      new THREE.MeshStandardMaterial({ color: 0x31494a, roughness: 0.38, metalness: 0.12 })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = -8;
    this.water = water;
    this.scene.add(water);

    const coast = new THREE.Mesh(
      new THREE.PlaneGeometry(330, 1400),
      new THREE.MeshStandardMaterial({ color: 0x59685a, roughness: 1 })
    );
    coast.rotation.x = -Math.PI / 2;
    coast.position.set(-560, -7.5, -150);
    this.scene.add(coast);

    const grid = new THREE.GridHelper(1400, 70, 0x8d9a83, 0x52635f);
    grid.position.y = -7.3;
    grid.material.transparent = true;
    grid.material.opacity = 0.18;
    this.scene.add(grid);
  }

  _aircraft(fuselageColor, accentColor, enemy = false) {
    const group = new THREE.Group();
    const fuselageMat = new THREE.MeshStandardMaterial({ color: fuselageColor, roughness: 0.62, metalness: 0.12 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.5, metalness: 0.18 });

    const fuselage = new THREE.Mesh(new THREE.CapsuleGeometry(2.2, 11, 5, 12), fuselageMat);
    fuselage.rotation.x = Math.PI / 2;
    fuselage.castShadow = true;
    group.add(fuselage);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(20, 0.55, 4.2), fuselageMat);
    wing.position.z = -1;
    wing.castShadow = true;
    group.add(wing);

    const tailWing = new THREE.Mesh(new THREE.BoxGeometry(8, 0.35, 2), fuselageMat);
    tailWing.position.set(0, 0.5, 6.2);
    group.add(tailWing);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.38, 4.2, 2.7), accentMat);
    tail.position.set(0, 2.2, 5.8);
    tail.rotation.x = -0.12;
    group.add(tail);

    const prop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 7.2, 0.38), accentMat);
    prop.position.set(0, 0, -7.2);
    prop.name = 'propeller';
    group.add(prop);

    const canopy = new THREE.Mesh(new THREE.SphereGeometry(2.1, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), accentMat);
    canopy.scale.set(0.85, 0.75, 1.35);
    canopy.position.set(0, 2, -2.4);
    group.add(canopy);

    if (enemy) {
      const crossMat = new THREE.MeshStandardMaterial({ color: 0xb75a49 });
      for (const x of [-5.5, 5.5]) {
        const mark = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 1.6), crossMat);
        mark.position.set(x, 0.34, -1);
        group.add(mark);
      }
    }

    group.rotation.y = 0;
    return group;
  }

  _cloud() {
    const cloud = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0xf1ecd9, roughness: 1, transparent: true, opacity: 0.82 });
    for (let i = 0; i < 5; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(6 + Math.random() * 5, 12, 8), mat);
      puff.position.set(i * 5 - 10, Math.random() * 3, Math.random() * 5);
      puff.scale.y = 0.45;
      cloud.add(puff);
    }
    return cloud;
  }

  _cockpit() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x18201f, roughness: 0.86 });
    const left = new THREE.Mesh(new THREE.BoxGeometry(1.2, 10, 14), mat);
    left.position.set(-16, -10, 46);
    left.rotation.z = -0.18;
    const right = left.clone();
    right.position.x = 16;
    right.rotation.z = 0.18;
    group.add(left, right);
    group.visible = false;
    return group;
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
  }

  setGame(game, screen) {
    if (!this.player) return;
    const x = game ? game.planeX * 22 : 0;
    const y = game ? 18 - game.planeY * 18 : 18;
    this.player.position.set(x, y, game ? 42 : 54);
    this.player.rotation.z = game ? -(game.bank || 0) : 0;
    this.player.rotation.x = game ? -(game.pitch || 0) : 0;

    this.wingmen.forEach((wing, i) => {
      wing.position.x = x + (i === 0 ? -16 : 16);
      wing.position.y = y - 2 + (i % 2) * 3;
      wing.position.z = 28;
      wing.rotation.z = -(game ? game.bank || 0 : 0) * 0.7;
    });

    this.enemies.forEach((enemy, i) => {
      enemy.position.x = 30 * Math.sin(this.elapsed * (0.22 + i * 0.01) + i);
      enemy.position.z = -55 - i * 22;
      enemy.position.y = 25 + Math.sin(this.elapsed * 0.4 + i) * 8;
      enemy.rotation.z = Math.sin(this.elapsed * 0.5 + i) * 0.14;
    });
  }

  render(game, screen) {
    this.elapsed = this.clock.elapsedTime;
    this.setGame(game, screen);

    this.enemies.forEach(enemy => {
      const prop = enemy.getObjectByName('propeller');
      if (prop) prop.rotation.z += 0.8;
    });
    this.player.getObjectByName('propeller')?.rotation.z;

    const prop = this.player.getObjectByName('propeller');
    if (prop) prop.rotation.z += game && screen === 'game' ? 0.8 : 0.28;

    this.clouds.forEach((cloud, i) => {
      cloud.position.z += 0.08 + (i % 4) * 0.015;
      if (cloud.position.z > 180) cloud.position.z = -900;
    });

    if (this.water?.geometry.attributes.position) {
      const positions = this.water.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        positions.setZ(i, Math.sin(x * 0.035 + this.elapsed * 1.3) * 0.38);
      }
      positions.needsUpdate = true;
      this.water.geometry.computeVertexNormals();
    }

    this.camera.position.x += (this.player.position.x * 0.22 - this.camera.position.x) * 0.035;
    this.camera.position.y += (this.player.position.y * 0.32 + 10 - this.camera.position.y) * 0.035;
    this.camera.lookAt(this.player.position.x * 0.15, this.player.position.y * 0.35, -70);

    this.renderer.render(this.scene, this.camera);
  }
}
