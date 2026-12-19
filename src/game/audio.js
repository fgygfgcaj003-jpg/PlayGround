/** Lightweight procedural soundscape: traction hum, wheel rumble, horn and crossing bell. */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.bellTimer = 0;
    this.bellActive = false;
    this.bellLevel = 0;
    this.hornActive = false;
    this.engineOn = false;
  }

  ensure() {
    if (this.ready) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      this.ctx = new Ctx();
    } catch {
      return;
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.55;
    this.master.connect(ctx.destination);

    // Shared noise loop.
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.045 * white) / 1.045;
      data[i] = last * 3.2 + white * 0.25;
    }
    this.noiseBuffer = buffer;

    // Traction hum.
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineFilter = ctx.createBiquadFilter();
    this.engineFilter.type = 'lowpass';
    this.engineFilter.frequency.value = 320;
    this.engineFilter.Q.value = 0.9;
    this.engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.master);
    this.osc1 = ctx.createOscillator();
    this.osc1.type = 'sawtooth';
    this.osc1.frequency.value = 48;
    this.osc2 = ctx.createOscillator();
    this.osc2.type = 'triangle';
    this.osc2.frequency.value = 96;
    this.osc1.connect(this.engineFilter);
    this.osc2.connect(this.engineFilter);
    this.osc1.start();
    this.osc2.start();

    // Rolling rumble.
    this.rollSrc = ctx.createBufferSource();
    this.rollSrc.buffer = buffer;
    this.rollSrc.loop = true;
    this.rollFilter = ctx.createBiquadFilter();
    this.rollFilter.type = 'bandpass';
    this.rollFilter.frequency.value = 380;
    this.rollFilter.Q.value = 0.7;
    this.rollGain = ctx.createGain();
    this.rollGain.gain.value = 0;
    this.rollSrc.connect(this.rollFilter);
    this.rollFilter.connect(this.rollGain);
    this.rollGain.connect(this.master);
    this.rollSrc.start();

    // Wind bed.
    this.windSrc = ctx.createBufferSource();
    this.windSrc.buffer = buffer;
    this.windSrc.loop = true;
    this.windSrc.playbackRate.value = 0.6;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'lowpass';
    this.windFilter.frequency.value = 620;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0.02;
    this.windSrc.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.master);
    this.windSrc.start();

    this.ready = true;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) this.master.gain.setTargetAtTime(muted ? 0 : 0.55, this.ctx.currentTime, 0.05);
  }

  setEngine(enabled) {
    this.engineOn = enabled;
  }

  update(dt, { speed = 0, throttle = 0, powered = true, bell = false, bellLevel = 0 } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const sp = Math.abs(speed) / 27.8; // 0..1 around 100 km/h
    const now = ctx.currentTime;
    const humOn = this.engineOn && powered;
    const baseFreq = 44 + Math.min(sp, 1.6) * 62 + throttle * 18;
    this.osc1.frequency.setTargetAtTime(baseFreq, now, 0.12);
    this.osc2.frequency.setTargetAtTime(baseFreq * 2.02, now, 0.12);
    this.engineFilter.frequency.setTargetAtTime(260 + Math.min(sp, 1.6) * 260 + throttle * 520, now, 0.15);
    this.engineGain.gain.setTargetAtTime(humOn ? 0.022 + throttle * 0.07 + Math.min(sp, 1.5) * 0.03 : 0, now, 0.18);
    this.rollGain.gain.setTargetAtTime(Math.min(sp, 1.7) * 0.12, now, 0.2);
    this.rollFilter.frequency.setTargetAtTime(300 + sp * 260, now, 0.2);
    this.windGain.gain.setTargetAtTime(0.012 + Math.min(sp, 1.7) * 0.035, now, 0.3);

    this.bellActive = bell;
    this.bellLevel = bellLevel;
    if (bell) {
      this.bellTimer -= dt;
      if (this.bellTimer <= 0) {
        this.bellTimer = 0.52;
        this._bell(bellLevel);
      }
    } else {
      this.bellTimer = Math.min(this.bellTimer, 0.12);
    }
  }

  _bell(level = 1) {
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.004, 0.065 * level), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(720, t);
    o.frequency.exponentialRampToValueAtTime(520, t + 0.3);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 760;
    f.Q.value = 1.1;
    o.connect(f);
    f.connect(g);
    g.connect(this.master);
    o.start(t);
    o.stop(t + 0.36);
  }

  horn(on) {
    if (!this.ready) return;
    const ctx = this.ctx;
    if (on === this.hornActive) return;
    this.hornActive = on;
    if (on) {
      const t = ctx.currentTime;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.17, t + 0.05);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1600;
      f.connect(g);
      g.connect(this.master);
      const oscs = [];
      for (const [freq, type, vol] of [[311, 'sawtooth', 0.5], [370, 'sawtooth', 0.4], [622, 'triangle', 0.25]]) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        const og = ctx.createGain();
        og.gain.value = vol;
        o.connect(og);
        og.connect(f);
        o.start(t);
        oscs.push(o);
      }
      this.hornNodes = { g, oscs };
    } else if (this.hornNodes) {
      const { g, oscs } = this.hornNodes;
      const t = ctx.currentTime;
      g.gain.cancelScheduledValues(t);
      g.gain.setTargetAtTime(0.0001, t, 0.04);
      for (const o of oscs) o.stop(t + 0.25);
      this.hornNodes = null;
    }
  }

  impact(strength = 1) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    // Noise crunch.
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2200, t);
    f.frequency.exponentialRampToValueAtTime(260, t + 0.35);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5 * Math.min(1.2, strength), t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + 0.6);
    // Low thump.
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(84, t);
    o.frequency.exponentialRampToValueAtTime(34, t + 0.4);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.55 * Math.min(1.2, strength), t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(og);
    og.connect(this.master);
    o.start(t);
    o.stop(t + 0.55);
  }

  click(kind = 'soft') {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const freqs = kind === 'ok' ? [523, 784, 1046] : kind === 'warn' ? [440, 440] : [660];
    freqs.forEach((freq, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq;
      const g = ctx.createGain();
      const start = t + i * 0.08;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(kind === 'warn' ? 0.07 : 0.045, start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
      o.connect(g);
      g.connect(this.master);
      o.start(start);
      o.stop(start + 0.25);
    });
  }

  dispose() {
    try {
      this.horn(false);
      if (this.ctx) this.ctx.close();
    } catch { /* ignore */ }
    this.ready = false;
    this.ctx = null;
  }
}
