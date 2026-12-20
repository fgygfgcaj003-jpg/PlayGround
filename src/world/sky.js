import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/utils.js';
import { updateTrainEnv } from '../trains/parts.js';

const WEATHER = {
  clear: { cloud: 0.0, fog: 0.000055, rain: 0, snow: 0, wind: 0.2, light: 1.0, name: 'Ясно', icon: '☀', tempShift: 0 },
  cloudy: { cloud: 0.72, fog: 0.0001, rain: 0, snow: 0, wind: 0.4, light: 0.62, name: 'Облачно', icon: '☁', tempShift: -2 },
  rain: { cloud: 0.9, fog: 0.00024, rain: 0.6, snow: 0, wind: 0.6, light: 0.42, name: 'Дождь', icon: '🌧', tempShift: -2 },
  storm: { cloud: 1.0, fog: 0.00036, rain: 1.0, snow: 0, wind: 1.1, light: 0.3, name: 'Ливень', icon: '⛈', tempShift: -1 },
  fog: { cloud: 0.85, fog: 0.00075, rain: 0, snow: 0, wind: 0.1, light: 0.48, name: 'Туман', icon: '🌫', tempShift: -1 },
  snow: { cloud: 0.85, fog: 0.00028, rain: 0, snow: 0.6, wind: 0.5, light: 0.5, name: 'Снегопад', icon: '🌨', tempShift: -4 },
  blizzard: { cloud: 1.0, fog: 0.0005, rain: 0, snow: 1.0, wind: 1.5, light: 0.35, name: 'Метель', icon: '❄', tempShift: -6 },
};

const SEASONS = {
  winter: { sunrise: 9.0, sunset: 16.6, maxElev: 10, baseTemp: -14, precip: 'snow' },
  spring: { sunrise: 6.0, sunset: 20.0, maxElev: 38, baseTemp: 6, precip: 'rain' },
  summer: { sunrise: 4.2, sunset: 22.4, maxElev: 48, baseTemp: 19, precip: 'rain' },
  autumn: { sunrise: 6.8, sunset: 18.8, maxElev: 24, baseTemp: 4, precip: 'rain' },
};

export class SkySystem {
  constructor(scene, renderer, quality = 'medium', season = 'summer', weather = 'cloudy', hour = 14) {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = quality;
    this.season = season;
    this.weatherKey = weather;
    this.weather = { ...WEATHER[weather] };
    this.hour = hour;
    this.isNight = false;
    this.wetness = 0;
    this.snowing = 0;

    // sky dome
    this.uniforms = {
      topColor: { value: new THREE.Color(0x2c5a8a) },
      horizonColor: { value: new THREE.Color(0xa9c2d8) },
      sunColor: { value: new THREE.Color(0xfff1d0) },
      sunDir: { value: new THREE.Vector3(0.3, 0.7, 0.2) },
      starAlpha: { value: 0 },
      cloudiness: { value: 0.5 },
      skyTime: { value: 0 },
    };
    const skyGeo = new THREE.SphereGeometry(1, 32, 18);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = position;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vDir;
        uniform vec3 topColor, horizonColor, sunColor, sunDir;
        uniform float starAlpha, cloudiness, skyTime;
        float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash2(i), hash2(i + vec2(1.0,0.0)), f.x),
                     mix(hash2(i + vec2(0.0,1.0)), hash2(i + vec2(1.0,1.0)), f.x), f.y);
        }
        float fbm(vec2 p){
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(11.3, 7.1); a *= 0.5; }
          return v;
        }
        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -1.0, 1.0);
          vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.62));
          if (h < 0.0) col = mix(horizonColor, horizonColor * 0.55, clamp(-h * 3.0, 0.0, 1.0));
          // soft horizon haze
          col = mix(col, horizonColor * 1.04, exp(-abs(h) * 18.0) * 0.22);
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += sunColor * pow(sd, 900.0) * 3.0;
          col += sunColor * pow(sd, 18.0) * 0.28;
          col += sunColor * pow(sd, 5.0) * 0.08;
          // drifting procedural cloud deck
          if (h > 0.005) {
            vec2 uv = d.xz / (h + 0.16) * 0.5 + vec2(skyTime * 0.0035, skyTime * 0.0016);
            float n = fbm(uv * 1.35);
            float n2 = fbm(uv * 3.1 + 4.7);
            float cover = smoothstep(0.46, 0.78, n * 0.75 + n2 * 0.25);
            float fade = smoothstep(0.0, 0.22, h);
            float lit = 0.62 + 0.38 * smoothstep(0.35, 0.95, n2);
            vec3 cloudCol = mix(vec3(0.52, 0.56, 0.62), vec3(0.96, 0.97, 1.0), lit);
            cloudCol = mix(cloudCol, sunColor * 1.05, pow(sd, 3.0) * 0.5);
            col = mix(col, cloudCol, cover * fade * cloudiness * 0.82);
          }
          // stars
          vec3 q = floor(d * 220.0);
          float st = hash(q);
          float star = smoothstep(0.9975, 1.0, st) * smoothstep(0.02, 0.25, h);
          col += vec3(0.9, 0.95, 1.0) * star * starAlpha;
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.scale.setScalar(12000);
    this.sky.frustumCulled = false;
    this.sky.renderOrder = -10;
    scene.add(this.sky);

    // lights
    this.hemi = new THREE.HemisphereLight(0xa9c2d8, 0x33382c, 0.9);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff1d0, 2.4);
    this.sun.position.set(100, 200, 50);
    scene.add(this.sun);
    scene.add(this.sun.target);

    // rain / snow particles
    const count = quality === 'low' ? 700 : quality === 'medium' ? 1200 : 1800;
    this.precipCount = count;
    this.precipPos = new Float32Array(count * 3);
    this.precipVel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      this.precipPos[i * 3] = (Math.random() - 0.5) * 70;
      this.precipPos[i * 3 + 1] = Math.random() * 36;
      this.precipPos[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(this.precipPos, 3));
    this.precipMat = new THREE.PointsMaterial({ color: 0xdfe8f0, size: 0.12, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true, fog: false });
    this.precip = new THREE.Points(pg, this.precipMat);
    this.precip.frustumCulled = false;
    this.precip.visible = false;
    scene.add(this.precip);

    // moon disc
    const moonMat = new THREE.SpriteMaterial({ color: 0xdfe8ff, transparent: true, opacity: 0, fog: false, depthWrite: false });
    this.moon = new THREE.Sprite(moonMat);
    this.moon.scale.setScalar(260);
    scene.add(this.moon);

    this.seasonCfg = SEASONS[season] || SEASONS.summer;
    scene.fog = new THREE.FogExp2(0xa9c2d8, 0.0001);
    this.update(0, new THREE.Vector3());
  }

  setWeather(key) {
    if (!WEATHER[key]) return;
    this.weatherKey = key;
    this.weather.target = { ...WEATHER[key] };
    if (!this.weather.cloud) Object.assign(this.weather, { cloud: WEATHER[key].cloud, fog: WEATHER[key].fog, rain: WEATHER[key].rain, snow: WEATHER[key].snow, wind: WEATHER[key].wind, light: WEATHER[key].light, tempShift: WEATHER[key].tempShift });
    this.weather = { ...WEATHER[key], ...{ target: WEATHER[key] } };
  }

  setSeason(season) {
    this.season = season;
    this.seasonCfg = SEASONS[season] || SEASONS.summer;
    if (season === 'winter' && ['clear', 'cloudy'].includes(this.weatherKey)) {
      this.weatherKey = 'snow';
      this.weather = { ...WEATHER.snow };
    }
  }

  getWeatherInfo() {
    const w = WEATHER[this.weatherKey];
    const temp = Math.round(this.seasonCfg.baseTemp + w.tempShift + (this.isNight ? -3 : 2));
    return { name: w.name, icon: w.icon, temp: `${temp > 0 ? '+' : temp < 0 ? '−' : ''}${Math.abs(temp)}°`, tempVal: temp };
  }

  update(dt, cameraPos) {
    const cfg = this.seasonCfg;
    const w = this.weather;
    // smooth weather values
    if (w.target) {
      for (const k of ['cloud', 'fog', 'rain', 'snow', 'wind', 'light', 'tempShift']) {
        w[k] = lerp(w[k], w.target[k], clamp(dt * 0.5, 0, 1));
      }
      if (w.target.snow > 0.01) w.rain = lerp(w.rain, 0, clamp(dt * 0.5, 0, 1));
      if (w.target.rain > 0.01) w.snow = lerp(w.snow, 0, clamp(dt * 0.5, 0, 1));
    }

    const h = ((this.hour % 24) + 24) % 24;
    const dayLen = cfg.sunset - cfg.sunrise;
    const t = (h - cfg.sunrise) / dayLen;
    const elevAngle = Math.sin(Math.PI * clamp(t, -0.3, 1.3)) * cfg.maxElev * Math.PI / 180 * (t > -0.3 && t < 1.3 ? 1 : -0.5);
    const dayFactor = clamp(Math.sin(Math.PI * clamp(t, 0, 1)), 0, 1); // 0 at sunrise/sunset
    const isDay = t > 0 && t < 1;
    const elev = isDay ? Math.sin(Math.PI * t) * cfg.maxElev : -6;
    const azim = lerp(-115, 115, clamp(t, 0, 1)) * Math.PI / 180;
    const eRad = Math.max(elev, -4) * Math.PI / 180;
    const sunDir = new THREE.Vector3(Math.sin(azim) * Math.cos(eRad), Math.sin(eRad), Math.cos(azim) * Math.cos(eRad) * -0.55 + 0.25).normalize();
    this.uniforms.sunDir.value.copy(sunDir);

    const twilight = smoothstep(-0.12, 0.1, t) * (1 - smoothstep(0.9, 1.12, t));
    this.isNight = !isDay || elev < 0.5;
    const dayStrength = isDay ? smoothstep(0, 14, elev) : 0;
    this.sunStrength = dayStrength;

    // colors
    const cloud = clamp(w.cloud, 0, 1);
    const nightTop = new THREE.Color(0x050a16), nightHor = new THREE.Color(0x121c2e);
    const duskTop = new THREE.Color(0x2c3d66), duskHor = new THREE.Color(0xe08a54);
    const dayTop = new THREE.Color(0x2f6fb8), dayHor = new THREE.Color(0xb9d2e6);
    const overcastTop = new THREE.Color(0x5d6b78), overcastHor = new THREE.Color(0x9aa6b0);
    const top = new THREE.Color(), hor = new THREE.Color();
    top.copy(dayTop).lerp(duskTop, 1 - twilight).lerp(nightTop, this.isNight ? 0.94 : 0.0);
    hor.copy(dayHor).lerp(duskHor, (1 - twilight) * (isDay ? 1 : 0.3)).lerp(nightHor, this.isNight ? 0.92 : 0);

    if (isDay) {
      top.lerp(overcastTop, cloud * 0.85);
      hor.lerp(overcastHor, cloud * 0.8);
    } else {
      top.lerp(new THREE.Color(0x0a1018), cloud * 0.7);
      hor.lerp(new THREE.Color(0x1a222c), cloud * 0.6);
    }
    // fog weather brighten/dim
    this.uniforms.topColor.value.copy(top);
    this.uniforms.horizonColor.value.copy(hor);
    this.uniforms.sunColor.value.setHex(0xfff0d4).lerp(new THREE.Color(0xff9a55), clamp((1 - twilight) * (isDay ? 1 : 0), 0, 1) * 0.85);
    this.uniforms.starAlpha.value = this.isNight ? (1 - cloud * 0.6) * 0.9 : 0;
    this.uniforms.cloudiness.value = cloud;
    this.uniforms.skyTime.value += dt;

    // keep the train paint / window shaders in sync with the atmosphere
    updateTrainEnv({
      sunDir,
      sunColor: this.uniforms.sunColor.value,
      skyTop: top,
      skyHor: hor,
      night: this.isNight ? clamp((1 - twilight) * 0.9 + 0.1, 0, 1) : 0,
      wet: this.wetness,
    });

    this.scene.fog.color.copy(hor);
    const baseFog = w.fog + (this.quality === 'low' ? 0.00003 : 0);
    this.scene.fog.density = baseFog;

    // sun light
    const lightMul = (0.25 + 0.75 * dayStrength) * lerp(1, w.light, 0.8);
    this.sun.position.copy(cameraPos).addScaledVector(sunDir, 400);
    this.sun.target.position.copy(cameraPos);
    this.sun.target.updateMatrixWorld();
    this.sun.intensity = (isDay ? 3.5 : 0.05) * dayStrength * w.light + (isDay ? 0.45 : 0.0) * dayStrength;
    this.sun.color.setHex(0xfff1d8).lerp(new THREE.Color(0xffa36a), clamp(1 - twilight, 0, 1) * 0.8);
    this.hemi.intensity = lerp(0.12, 1.05, dayStrength) * lerp(1, 0.8, cloud) + 0.08;
    this.hemi.color.copy(hor).lerp(new THREE.Color(0xbcd0e2), 0.35);
    this.hemi.groundColor.setHex(0x2a2f2a).multiplyScalar(isDay ? 0.8 : 0.35);

    // sky follows camera
    this.sky.position.copy(cameraPos);
    this.sky.scale.setScalar(12000);

    // moon
    this.moon.position.copy(cameraPos).add(new THREE.Vector3(-sunDir.x * 0.6 + 0.2, Math.abs(sunDir.y) * 0.5 + 0.5, -sunDir.z * 0.6) .multiplyScalar(7000));
    this.moon.material.opacity = this.isNight ? (1 - cloud * 0.7) * 0.9 : 0;

    // precipitation
    const amount = Math.max(w.rain, w.snow);
    this.precip.visible = amount > 0.02;
    this.wetness = lerp(this.wetness, w.rain > 0.05 ? Math.min(1, w.rain + 0.25) : 0, clamp(dt * 0.4, 0, 1));
    this.snowing = w.snow;
    if (this.precip.visible) {
      const isSnow = w.snow > w.rain;
      this.precipMat.opacity = Math.min(1, amount * 1.2);
      this.precipMat.size = isSnow ? 0.17 : 0.09;
      this.precipMat.color.setHex(isSnow ? 0xf2f6ff : 0xaebfd0);
      const n = Math.floor(this.precipCount * clamp(amount + 0.1, 0, 1));
      this.precip.geometry.setDrawRange(0, n);
      const wind = w.wind;
      const fall = isSnow ? 3.2 : 26;
      const cx = cameraPos.x, cy = cameraPos.y, cz = cameraPos.z;
      for (let i = 0; i < n; i++) {
        let x = this.precipPos[i * 3], y = this.precipPos[i * 3 + 1], z = this.precipPos[i * 3 + 2];
        y -= (fall * (isSnow ? 0.7 + (i % 5) * 0.12 : 1)) * dt;
        x += (isSnow ? Math.sin(this.hour * 4 + i) * 1.2 + wind * 3 : wind * 2) * dt;
        z += (isSnow ? Math.cos(this.hour * 3 + i) * 1.0 : -1.5) * dt;
        if (y < 0) { y += 36; x = (Math.random() - 0.5) * 70; z = (Math.random() - 0.5) * 70; }
        if (x > 35) x -= 70; else if (x < -35) x += 70;
        if (z > 35) z -= 70; else if (z < -35) z += 70;
        this.precipPos[i * 3] = x; this.precipPos[i * 3 + 1] = y; this.precipPos[i * 3 + 2] = z;
      }
      // keep the particle volume around the camera (recentre occasionally)
      this.precip.position.set(cx, cy - 14, cz);
      this.precip.geometry.attributes.position.needsUpdate = true;
    }
  }

  nightFactor() { return this.sunStrength; }
}
