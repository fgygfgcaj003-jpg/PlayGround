import * as THREE from 'three';
import { clamp, lerp } from './world/math.js';

export const TIME_PRESETS = {
  morning: {
    label: 'Полярное утро', short: 'Утро',
    sunDir: new THREE.Vector3(-0.58, 0.24, 0.62).normalize(),
    moonDir: new THREE.Vector3(0.4, 0.5, -0.4).normalize(),
    top: '#345f8e', horizon: '#eecba7', bottom: '#9aa6ab',
    sun: '#ffd6a1', sunIntensity: 3.3, sunVisible: 1,
    hemiSky: '#b6d0ea', hemiGround: '#5b5b4e', hemiIntensity: 1.15, ambient: '#8ea4bd', ambientIntensity: 0.28,
    cloudLight: '#f6d7b6', cloudShadow: '#8b8d99', cloudCover: 0.42,
    stars: 0, moon: 0, exposure: 1.12,
    fog: '#c8c1b4', fogDensity: 0.00027
  },
  day: {
    label: 'Северный день', short: 'День',
    sunDir: new THREE.Vector3(0.3, 0.72, 0.46).normalize(),
    moonDir: new THREE.Vector3(-0.4, 0.5, 0.3).normalize(),
    top: '#3f7ebf', horizon: '#cddfe9', bottom: '#9aa9ae',
    sun: '#fff1d8', sunIntensity: 3.5, sunVisible: 1,
    hemiSky: '#c4dcf2', hemiGround: '#6d6b5b', hemiIntensity: 1.3, ambient: '#a7bdd4', ambientIntensity: 0.3,
    cloudLight: '#ffffff', cloudShadow: '#99a4b1', cloudCover: 0.4,
    stars: 0, moon: 0, exposure: 1.02,
    fog: '#c5d3da', fogDensity: 0.00022
  },
  sunset: {
    label: 'Закат над Волховом', short: 'Закат',
    sunDir: new THREE.Vector3(0.76, 0.11, -0.48).normalize(),
    moonDir: new THREE.Vector3(-0.4, 0.5, 0.3).normalize(),
    top: '#2f4f7d', horizon: '#ffb57e', bottom: '#877a75',
    sun: '#ffad6b', sunIntensity: 3.0, sunVisible: 1,
    hemiSky: '#93a8cb', hemiGround: '#5d4a40', hemiIntensity: 0.95, ambient: '#8d8fa8', ambientIntensity: 0.26,
    cloudLight: '#ffc391', cloudShadow: '#6c6680', cloudCover: 0.55,
    stars: 0.1, moon: 0, exposure: 1.16,
    fog: '#d4b39c', fogDensity: 0.00028
  },
  night: {
    label: 'Полярная ночь', short: 'Ночь',
    sunDir: new THREE.Vector3(0.7, -0.35, -0.5).normalize(),
    moonDir: new THREE.Vector3(0.32, 0.55, -0.38).normalize(),
    top: '#06101e', horizon: '#223a56', bottom: '#0d1620',
    sun: '#9fb6df', sunIntensity: 0.75, sunVisible: 0,
    hemiSky: '#3f5984', hemiGround: '#1f262a', hemiIntensity: 0.48, ambient: '#354c73', ambientIntensity: 0.16,
    cloudLight: '#5f779c', cloudShadow: '#1a263a', cloudCover: 0.3,
    stars: 1, moon: 1, exposure: 1.25,
    fog: '#17273a', fogDensity: 0.00033
  }
};

export const WEATHER_PRESETS = {
  clear: { label: 'Ясно', cloudAdd: -0.12, sunMul: 1.08, fogMul: 0.8, precip: 0, snowOnlyNorth: false },
  cloudy: { label: 'Переменная облачность', cloudAdd: 0.2, sunMul: 0.82, fogMul: 1.08, precip: 0, snowOnlyNorth: false },
  snow: { label: 'Лёгкий снег', cloudAdd: 0.18, sunMul: 0.78, fogMul: 1.25, precip: 0.55, snowOnlyNorth: true },
  overcast: { label: 'Пасмурно', cloudAdd: 0.42, sunMul: 0.5, fogMul: 1.35, precip: 0, snowOnlyNorth: false },
  fog: { label: 'Туман', cloudAdd: 0.2, sunMul: 0.55, fogMul: 3.6, precip: 0, snowOnlyNorth: false }
};

const skyVertex = `
  varying vec3 vDir;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const skyFragment = `
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uBottom;
  uniform vec3 uSunDir;
  uniform vec3 uMoonDir;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLight;
  uniform vec3 uCloudShadow;
  uniform float uCloudCover;
  uniform float uTime;
  uniform float uStars;
  uniform float uMoon;
  uniform float uSunVisible;
  varying vec3 vDir;
  #include <common>
  #include <tonemapping_pars_fragment>
  #include <colorspace_pars_fragment>

  float skyHash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float skyNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = skyHash(i);
    float b = skyHash(i + vec2(1.0, 0.0));
    float c = skyHash(i + vec2(0.0, 1.0));
    float d = skyHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float skyFbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 5; i++) {
      v += a * skyNoise(p);
      p = p * 2.03 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    vec3 col = mix(uHorizon, uTop, pow(clamp(h, 0.0, 1.0), 0.52));
    if (h < 0.0) col = mix(uHorizon, uBottom, clamp(-h * 3.0, 0.0, 1.0));

    // Warm scattering around the sun, even through thin cloud.
    float sd = max(dot(dir, uSunDir), 0.0);
    float sunAmount = clamp(uSunDir.y * 7.0 + 0.35, 0.0, 1.0) * uSunVisible;
    col += uSunColor * (pow(sd, 8.0) * 0.18 + pow(sd, 90.0) * 0.38) * sunAmount;
    col += uSunColor * pow(sd, 4200.0) * 28.0 * uSunVisible;
    col += uSunColor * pow(sd, 900.0) * 2.2 * uSunVisible;

    // Stars and moon for the polar night.
    if (uStars > 0.01 && h > 0.02) {
      vec3 grid = dir * 240.0;
      vec3 cell = floor(grid);
      float star = step(0.9972, fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453));
      float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + cell.x * 3.0 + cell.z * 7.0);
      col += vec3(0.72, 0.83, 1.0) * star * uStars * twinkle * smoothstep(0.02, 0.2, h) * (1.0 - uCloudCover * 0.8) * 0.9;
    }
    float md = max(dot(dir, uMoonDir), 0.0);
    if (uMoon > 0.01) {
      col += vec3(0.72, 0.82, 0.97) * (smoothstep(0.99955, 0.99978, md) * 2.8 + pow(md, 160.0) * 0.22) * uMoon;
    }

    // Layered procedural clouds projected onto the sky dome.
    if (h > 0.012) {
      vec2 p = dir.xz / (h + 0.13);
      vec2 wind = vec2(uTime * 0.0035, uTime * 0.0018);
      vec2 warp = vec2(skyFbm(p * 0.55 + 4.1), skyFbm(p * 0.55 - 7.3));
      float f = skyFbm(p * 0.82 + warp * 0.7 + wind);
      f = f * 1.12 - 0.08;
      float cover = smoothstep(1.0 - uCloudCover, 1.0 - uCloudCover + 0.27, f);
      cover *= smoothstep(0.012, 0.13, h);
      // Darker undersides, bright sun-facing rims.
      float light = smoothstep(0.2, 0.85, skyFbm(p * 1.22 + wind * 1.3 + 11.0));
      vec3 cloud = mix(uCloudShadow, uCloudLight, clamp(light * 0.75 + sd * 0.35, 0.0, 1.0));
      cloud += uSunColor * pow(sd, 5.0) * 0.28 * sunAmount;
      col = mix(col, cloud, clamp(cover, 0.0, 0.95));
    }

    // Dusty horizon band.
    col = mix(col, uHorizon, exp(-abs(h) * 14.0) * 0.28);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export class Atmosphere {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.timePreset = 'morning';
    this.weatherPreset = 'snow';
    this.time = 0;
    this._target = null;
    this._current = null;

    this.colors = {
      top: new THREE.Color(),
      horizon: new THREE.Color(),
      bottom: new THREE.Color(),
      sun: new THREE.Color(),
      hemiSky: new THREE.Color(),
      hemiGround: new THREE.Color(),
      ambient: new THREE.Color(),
      cloudLight: new THREE.Color(),
      cloudShadow: new THREE.Color(),
      fog: new THREE.Color()
    };

    this.uniforms = {
      uTop: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uBottom: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color() },
      uCloudLight: { value: new THREE.Color() },
      uCloudShadow: { value: new THREE.Color() },
      uCloudCover: { value: 0.5 },
      uTime: { value: 0 },
      uStars: { value: 0 },
      uMoon: { value: 0 },
      uSunVisible: { value: 1 }
    };
    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(6500, 40, 20),
      new THREE.ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader: skyVertex,
        fragmentShader: skyFragment,
        side: THREE.BackSide,
        depthWrite: false,
        depthTest: true,
        fog: false
      })
    );
    this.sky.renderOrder = -100;
    this.sky.frustumCulled = false;
    scene.add(this.sky);

    this.fog = new THREE.FogExp2('#c8c1b4', 0.0002);
    scene.fog = this.fog;

    this.sun = new THREE.DirectionalLight('#ffd6a1', 3.0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.left = -105;
    this.sun.shadow.camera.right = 105;
    this.sun.shadow.camera.top = 105;
    this.sun.shadow.camera.bottom = -105;
    this.sun.shadow.camera.near = 20;
    this.sun.shadow.camera.far = 520;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.45;
    scene.add(this.sun);
    scene.add(this.sun.target);

    this.hemi = new THREE.HemisphereLight('#b6d0ea', '#5b5b4e', 1.1);
    scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight('#8ea4bd', 0.25);
    scene.add(this.ambient);

    this.sunDir = new THREE.Vector3(-0.58, 0.24, 0.62).normalize();
    this.moonDir = new THREE.Vector3(0.4, 0.5, -0.4).normalize();
    this.fogDensity = 0.00019;
    this.exposure = 1.12;

    // Snow / precipitation particles around the camera.
    const count = 1800;
    this.snowCount = count;
    this.snowBox = { x: 70, y: 45, z: 70 };
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * this.snowBox.x;
      positions[i * 3 + 1] = Math.random() * this.snowBox.y;
      positions[i * 3 + 2] = (Math.random() - 0.5) * this.snowBox.z;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({
      color: '#f4f7fb', size: 0.115, transparent: true, opacity: 0.72, depthWrite: false, sizeAttenuation: true, fog: false
    }));
    this.snow.frustumCulled = false;
    this.snow.renderOrder = 50;
    this.snow.visible = false;
    scene.add(this.snow);

    this._apply();
    this._writeUniforms();
  }

  _targetState() {
    const time = TIME_PRESETS[this.timePreset];
    const weather = WEATHER_PRESETS[this.weatherPreset];
    return {
      top: new THREE.Color(time.top),
      horizon: new THREE.Color(time.horizon),
      bottom: new THREE.Color(time.bottom),
      sun: new THREE.Color(time.sun),
      hemiSky: new THREE.Color(time.hemiSky),
      hemiGround: new THREE.Color(time.hemiGround),
      ambient: new THREE.Color(time.ambient),
      cloudLight: new THREE.Color(time.cloudLight),
      cloudShadow: new THREE.Color(time.cloudShadow),
      fog: new THREE.Color(time.fog),
      sunDir: time.sunDir.clone(),
      moonDir: time.moonDir.clone(),
      sunIntensity: time.sunIntensity * weather.sunMul,
      sunVisible: time.sunVisible,
      hemiIntensity: time.hemiIntensity * (0.78 + 0.22 * Math.min(1, weather.sunMul + 0.2)),
      ambientIntensity: time.ambientIntensity * (0.8 + 0.2 * Math.min(1, weather.sunMul + 0.25)),
      cloudCover: clamp(time.cloudCover + weather.cloudAdd, 0.02, 0.98),
      stars: time.stars,
      moon: time.moon,
      exposure: time.exposure,
      fogDensity: time.fogDensity * weather.fogMul,
      precip: weather.precip,
      snowOnlyNorth: weather.snowOnlyNorth
    };
  }

  setTime(preset) {
    if (!TIME_PRESETS[preset]) return;
    this.timePreset = preset;
    this._apply();
  }

  setWeather(preset) {
    if (!WEATHER_PRESETS[preset]) return;
    this.weatherPreset = preset;
    this._apply();
  }

  _apply() {
    const s = this._targetState();
    this._current = s;
    this.sunDir.copy(s.sunDir);
    this.moonDir.copy(s.moonDir);
    this.sun.intensity = s.sunIntensity;
    this.sun.color.copy(s.sun);
    this.hemi.intensity = s.hemiIntensity;
    this.hemi.color.copy(s.hemiSky);
    this.hemi.groundColor.copy(s.hemiGround);
    this.ambient.intensity = s.ambientIntensity;
    this.ambient.color.copy(s.ambient);
    this.fog.color.copy(s.fog);
    this.fog.density = s.fogDensity;
    this.fogDensity = s.fogDensity;
    this.exposure = s.exposure;
    this.renderer.toneMappingExposure = s.exposure;
    this._writeUniforms();
  }

  _writeUniforms() {
    const s = this._current;
    const u = this.uniforms;
    u.uTop.value.copy(s.top);
    u.uHorizon.value.copy(s.horizon);
    u.uBottom.value.copy(s.bottom);
    u.uSunDir.value.copy(s.sunDir);
    u.uMoonDir.value.copy(s.moonDir);
    u.uSunColor.value.copy(s.sun);
    u.uCloudLight.value.copy(s.cloudLight);
    u.uCloudShadow.value.copy(s.cloudShadow);
    u.uCloudCover.value = s.cloudCover;
    u.uStars.value = s.stars;
    u.uMoon.value = s.moon;
    u.uSunVisible.value = s.sunVisible;
    this.snow.material.opacity = 0.3 + 0.5 * s.precip;
  }

  update(dt, camera, km = 0) {
    const s = this._current;
    this.time += dt;
    this.uniforms.uTime.value = this.time;
    // The sky dome follows the camera so the horizon never shifts.
    this.sky.position.copy(camera.position);

    const lightDir = s.sunVisible > 0.5 ? s.sunDir : s.moonDir;
    this.sun.position.copy(lightDir).multiplyScalar(280);
    this.sun.target.position.set(0, 2, 0);
    this.sun.target.updateMatrixWorld();
    this.sun.shadow.camera.updateProjectionMatrix();

    const snowVisible = s.precip > 0.01 && (!s.snowOnlyNorth || km < 380);
    this.snow.visible = snowVisible;
    if (snowVisible) {
      const pos = this.snow.geometry.attributes.position;
      const arr = pos.array;
      const drift = 2.2 + 1.6 * Math.sin(this.time * 0.17);
      for (let i = 0; i < this.snowCount; i++) {
        const j = i * 3;
        arr[j] += (drift + Math.sin(this.time * 0.9 + i * 0.17) * 0.55) * dt;
        arr[j + 1] -= (1.7 + (i % 9) * 0.11) * dt * (0.6 + s.precip);
        arr[j + 2] += Math.cos(this.time * 0.7 + i * 0.11) * 0.4 * dt;
        if (arr[j + 1] < -16) {
          arr[j] = (Math.random() - 0.5) * this.snowBox.x;
          arr[j + 1] = this.snowBox.y;
          arr[j + 2] = (Math.random() - 0.5) * this.snowBox.z;
        }
        if (arr[j] > this.snowBox.x / 2) arr[j] -= this.snowBox.x;
        if (arr[j] < -this.snowBox.x / 2) arr[j] += this.snowBox.x;
        if (arr[j + 2] > this.snowBox.z / 2) arr[j + 2] -= this.snowBox.z;
        if (arr[j + 2] < -this.snowBox.z / 2) arr[j + 2] += this.snowBox.z;
      }
      pos.needsUpdate = true;
      this.snow.position.set(camera.position.x, camera.position.y - 8, camera.position.z);
    }
  }

  fogUniforms() {
    const s = this._current;
    const lightColor = s.sun.clone().multiplyScalar(s.sunIntensity / 3.2);
    return {
      sunDir: lightColor && (s.sunVisible > 0.5 ? s.sunDir : s.moonDir),
      sunColor: lightColor,
      skyColor: s.horizon.clone().lerp(s.top, 0.35),
      fogColor: s.fog,
      fogDensity: s.fogDensity
    };
  }
}
