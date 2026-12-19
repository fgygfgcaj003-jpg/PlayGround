// Fully procedural WebAudio soundscape: traction drive, rail joints, brakes, horn, weather, passing trains.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.volume = 0.8;
    this.running = false;
    this.hornNodes = null;
    this.speech = typeof speechSynthesis !== 'undefined';
    this.lastJoint = 0;
    this.distance = 0;
    this.engineGain = 0;
    this.wiperT = 0;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(ctx.destination);

    // shared noise buffer
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    // --- traction inverter / motor hum ---
    this.motorGain = ctx.createGain(); this.motorGain.gain.value = 0;
    this.motorFilter = ctx.createBiquadFilter(); this.motorFilter.type = 'lowpass'; this.motorFilter.frequency.value = 600;
    this.motorGain.connect(this.motorFilter).connect(this.master);
    this.osc1 = ctx.createOscillator(); this.osc1.type = 'sawtooth'; this.osc1.frequency.value = 55;
    this.osc1G = ctx.createGain(); this.osc1G.gain.value = 0.5;
    this.osc1.connect(this.osc1G).connect(this.motorGain);
    this.osc2 = ctx.createOscillator(); this.osc2.type = 'triangle'; this.osc2.frequency.value = 82;
    this.osc2G = ctx.createGain(); this.osc2G.gain.value = 0.4;
    this.osc2.connect(this.osc2G).connect(this.motorGain);
    this.osc1.start(); this.osc2.start();
    // inverter whine
    this.whine = ctx.createOscillator(); this.whine.type = 'sine'; this.whine.frequency.value = 140;
    this.whineG = ctx.createGain(); this.whineG.gain.value = 0;
    this.whine.connect(this.whineG).connect(this.master);
    this.whine.start();
    // rolling rumble
    this.rumble = this._noiseLoop('lowpass', 150, 0.0);
    this.rumbleGain = this.rumble.gain;
    this.rumbleGain.gain.value = 0;
    // rail squeal on curves
    this.squeal = this._noiseLoop('bandpass', 2400, 0);
    // wind / rain
    this.ambient = this._noiseLoop('bandpass', 900, 0);
    // brake hiss
    this.hiss = this._noiseLoop('highpass', 2600, 0);
    // passing train whoosh
    this.pass = this._noiseLoop('bandpass', 500, 0);
    this.passFilter = this.pass.filter;

    // compartment lowpass for rail clacks & outside sounds when in cab
    this.cabinBus = ctx.createGain(); this.cabinBus.gain.value = 1;
    this.cabinFilter = ctx.createBiquadFilter(); this.cabinFilter.type = 'lowpass'; this.cabinFilter.frequency.value = 16000;
    this.cabinBus.connect(this.cabinFilter).connect(this.master);
    this.ready = true;
  }

  _noiseLoop(type, freq, gain) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const filter = ctx.createBiquadFilter(); filter.type = type; filter.frequency.value = freq; filter.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(filter).connect(g).connect(this.master);
    src.start();
    return { src, filter, gain: g };
  }

  resume() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }
  setPaused(p) { if (this.master) this.master.gain.value = p ? this.volume * 0.25 : this.volume; }

  setCabin(inCab) {
    if (!this.ready) return;
    this.cabinFilter.frequency.value = inCab ? 3600 : 16000;
    this.cabinBus.gain.value = inCab ? 0.85 : 1;
  }

  _burst(freq, q, dur, gain, pan = 0, type = 'bandpass') {
    if (!this.ready || !this.running) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    src.connect(f).connect(g);
    if (p) { p.pan.value = pan; g.connect(p).connect(this.cabinBus); } else g.connect(this.cabinBus);
    src.start(t, Math.random());
    src.stop(t + dur + 0.05);
  }

  clack(strength = 1) {
    if (!this.ready || !this.running) return;
    const pan = (Math.random() - 0.5) * 0.5;
    this._burst(1500, 1.2, 0.07, 0.35 * strength, pan);
    this._burst(220, 1.0, 0.11, 0.5 * strength, pan, 'lowpass');
    setTimeout(() => this._burst(1300, 1.2, 0.07, 0.28 * strength, -pan), 95);
    setTimeout(() => this._burst(200, 1.0, 0.1, 0.4 * strength, -pan, 'lowpass'), 95);
  }

  relay() { this._burst(3800, 3, 0.03, 0.12, 0, 'bandpass'); }

  chime() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t + i * 0.22);
      g.gain.linearRampToValueAtTime(0.18, t + i * 0.22 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, t + i * 0.22 + 1.0);
      o.connect(g).connect(this.master);
      o.start(t + i * 0.22); o.stop(t + i * 0.22 + 1.1);
    });
  }

  startHorn(kind = 'ep1m') {
    if (!this.ready || this.hornNodes) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const freqs = kind === 'vl80' ? [233, 311, 370] : kind === 'es5k' ? [262, 330, 392] : kind === 'ed9m' ? [415, 523] : [330, 415, 494];
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.42, t + 0.06);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = 0.7;
    const oscs = [];
    freqs.forEach((fr, i) => {
      const o = ctx.createOscillator(); o.type = i === 0 ? 'sawtooth' : 'square'; o.frequency.setValueAtTime(fr, t);
      o.frequency.linearRampToValueAtTime(fr * 0.995, t + 0.5);
      const og = ctx.createGain(); og.gain.value = 0.28 / (i + 1);
      o.connect(og).connect(f);
      o.start(t); oscs.push(o);
    });
    f.connect(g).connect(this.cabinBus);
    const low = ctx.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = 140;
    const lg = ctx.createGain(); lg.gain.value = 0.35; g.connect(low).connect(lg).connect(this.master);
    this.hornNodes = { g, oscs };
  }

  stopHorn() {
    if (!this.hornNodes) return;
    const { g, oscs } = this.hornNodes;
    const t = this.ctx.currentTime;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.linearRampToValueAtTime(0, t + 0.18);
    oscs.forEach(o => o.stop(t + 0.25));
    this.hornNodes = null;
  }

  playHorn(kind, duration = 0.6) {
    if (duration <= 2) {
      this.startHorn(kind);
      setTimeout(() => this.stopHorn(), duration * 1000);
    } else this.startHorn(kind);
  }

  farHorn(kind, gain = 0.16) {
    if (!this.ready || !this.running) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const freqs = kind === 'vl80' ? [233, 311] : kind === 'es5k' ? [262, 330] : [330, 415];
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.1); g.gain.setValueAtTime(gain, t + 0.7); g.gain.linearRampToValueAtTime(0, t + 1.2);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    freqs.forEach(fr => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr;
      o.connect(f); o.start(t); o.stop(t + 1.3);
    });
    f.connect(g).connect(this.master);
  }

  speak(text) {
    if (!this.speech) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ru-RU'; u.rate = 0.95; u.pitch = 0.9;
      const voices = speechSynthesis.getVoices();
      const ru = voices.find(v => v.lang && v.lang.startsWith('ru'));
      if (ru) u.voice = ru;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) { /* speech optional */ }
  }

  update(dt, s) {
    if (!this.ready) return;
    this.running = s.running;
    const speed = Math.abs(s.speed); // m/s
    this.distance += speed * dt;
    const joint = Math.floor(this.distance / 25);
    if (joint !== this.lastJoint) {
      if (speed > 1.5) {
        const intensity = Math.min(1, 0.25 + speed / 35) * (s.bridge ? 1.6 : 1) * (s.tunnel ? 1.4 : 1);
        this.clack(intensity);
      }
      this.lastJoint = joint;
    }
    const t = this.ctx.currentTime;
    // engine
    const th = s.throttle || 0;
    const targetMotor = s.running ? 0.025 + th * 0.16 + Math.min(0.08, speed * 0.004) : 0;
    this.motorGain.gain.setTargetAtTime(targetMotor, t, 0.15);
    const base = 45 + Math.min(60, speed * 1.6) + th * 55;
    this.osc1.frequency.setTargetAtTime(base, t, 0.2);
    this.osc2.frequency.setTargetAtTime(base * 1.5, t, 0.2);
    this.motorFilter.frequency.setTargetAtTime(300 + speed * 22 + th * 700, t, 0.2);
    const whineTarget = s.running ? Math.min(0.06, speed * 0.0012 + th * 0.03) : 0;
    this.whineG.gain.setTargetAtTime(whineTarget, t, 0.2);
    this.whine.frequency.setTargetAtTime(120 + speed * 9 + th * 240, t, 0.2);
    // rolling rumble
    this.rumbleGain.gain.setTargetAtTime(Math.min(0.35, speed * 0.012), t, 0.25);
    this.rumble.gain.gain.value = Math.min(0.35, speed * 0.012);
    this.rumble.filter.frequency.setTargetAtTime(90 + speed * 5, t, 0.2);
    // curve squeal
    const sq = Math.min(0.08, Math.abs(s.curvature || 0) * speed * speed * 0.9);
    this.squeal.gain.gain.setTargetAtTime(sq, t, 0.2);
    // brake hiss
    const hissTarget = s.running ? (s.brake || 0) * 0.12 * Math.min(1, speed * 0.2 + 0.3) : 0;
    this.hiss.gain.gain.setTargetAtTime(hissTarget, t, 0.12);
    // ambient weather
    const amb = (s.rain || 0) * 0.2 + (s.snow || 0) * 0.07 + (s.wind || 0) * 0.04;
    this.ambient.gain.gain.setTargetAtTime(amb, t, 0.4);
    this.ambient.filter.frequency.setTargetAtTime(800 + (s.wind || 0) * 900, t, 0.3);
    // passing train
    let passGain = 0, passFreq = 500;
    if (s.nearestTrainDist !== null && s.nearestTrainDist < 140) {
      const k = 1 - s.nearestTrainDist / 140;
      passGain = k * k * 0.55 * Math.min(1, 0.4 + Math.abs(s.nearestRel) / 25);
      passFreq = 260 + k * 900;
    }
    this.pass.gain.gain.setTargetAtTime(passGain, t, 0.12);
    this.passFilter.frequency.setTargetAtTime(passFreq, t, 0.15);
    // wipers
    if (s.wipers) {
      this.wiperT += dt;
      if (this.wiperT > 1.35) { this.wiperT = 0; this._burst(320, 1.5, 0.09, 0.06, 0, 'lowpass'); }
    }
    // compressor occasionally
    if (s.running) {
      this.compT = (this.compT || 0) + dt;
      if (this.compT > 17) { this.compT = 0; this._compressor(); }
    }
  }

  _compressor() {
    if (!this.ready || !this.running) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 180; f.Q.value = 1.5;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.07, t + 0.3); g.gain.setValueAtTime(0.07, t + 2.2); g.gain.linearRampToValueAtTime(0, t + 2.8);
    src.connect(f).connect(g).connect(this.master);
    src.start(t); src.stop(t + 3);
  }

  radio() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => this._burst(1400 + Math.random() * 600, 2.5, 0.09, 0.08, (Math.random() - 0.5) * 0.4), i * 130);
    }
  }

  dispose() {
    if (this.ctx) { try { this.ctx.close(); } catch (e) {} }
    this.ctx = null; this.ready = false;
  }
}
