// Fully procedural WebAudio soundscape: traction motors, rails, horn, crossing bell, rain.
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.clackDist = 0;
    this.bellTimer = 0;
    this.birdTimer = 4;
    this.dogTimer = 20;
    this.lastDoor = false;
    this.crossingWasActive = false;
    this.volume = 0.8;
  }

  init() {
    if (this.ctx) { this.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(ctx.destination);

      // shared noise buffer
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      // traction motor whine
      this.engineGain = ctx.createGain();
      this.engineGain.gain.value = 0.0001;
      this.engineFilter = ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 700;
      this.engineFilter.Q.value = 1.2;
      this.engineGain.connect(this.engineFilter);
      this.engineFilter.connect(this.master);

      this.motor1 = ctx.createOscillator();
      this.motor1.type = 'sawtooth';
      this.motor1.frequency.value = 55;
      this.motor1Gain = ctx.createGain();
      this.motor1Gain.gain.value = 0.35;
      this.motor1.connect(this.motor1Gain);
      this.motor1Gain.connect(this.engineGain);
      this.motor1.start();

      this.motor2 = ctx.createOscillator();
      this.motor2.type = 'sine';
      this.motor2.frequency.value = 110;
      this.motor2Gain = ctx.createGain();
      this.motor2Gain.gain.value = 0.3;
      this.motor2.connect(this.motor2Gain);
      this.motor2Gain.connect(this.engineGain);
      this.motor2.start();

      this.whine = ctx.createOscillator();
      this.whine.type = 'triangle';
      this.whine.frequency.value = 240;
      this.whineGain = ctx.createGain();
      this.whineGain.gain.value = 0.0;
      this.whine.connect(this.whineGain);
      this.whineGain.connect(this.master);
      this.whine.start();

      // rolling noise
      this.rollSource = ctx.createBufferSource();
      this.rollSource.buffer = buf;
      this.rollSource.loop = true;
      this.rollFilter = ctx.createBiquadFilter();
      this.rollFilter.type = 'bandpass';
      this.rollFilter.frequency.value = 420;
      this.rollFilter.Q.value = 0.6;
      this.rollGain = ctx.createGain();
      this.rollGain.gain.value = 0.0001;
      this.rollSource.connect(this.rollFilter);
      this.rollFilter.connect(this.rollGain);
      this.rollGain.connect(this.master);
      this.rollSource.start();

      // brake hiss
      this.brakeSource = ctx.createBufferSource();
      this.brakeSource.buffer = buf;
      this.brakeSource.loop = true;
      this.brakeFilter = ctx.createBiquadFilter();
      this.brakeFilter.type = 'highpass';
      this.brakeFilter.frequency.value = 1800;
      this.brakeGain = ctx.createGain();
      this.brakeGain.gain.value = 0.0001;
      this.brakeSource.connect(this.brakeFilter);
      this.brakeFilter.connect(this.brakeGain);
      this.brakeGain.connect(this.master);
      this.brakeSource.start();

      // rain
      this.rainSource = ctx.createBufferSource();
      this.rainSource.buffer = buf;
      this.rainSource.loop = true;
      this.rainFilter = ctx.createBiquadFilter();
      this.rainFilter.type = 'highpass';
      this.rainFilter.frequency.value = 900;
      this.rainGain = ctx.createGain();
      this.rainGain.gain.value = 0.0001;
      this.rainSource.connect(this.rainFilter);
      this.rainFilter.connect(this.rainGain);
      this.rainGain.connect(this.master);
      this.rainSource.start();

      // ambient wind
      this.windSource = ctx.createBufferSource();
      this.windSource.buffer = buf;
      this.windSource.loop = true;
      this.windFilter = ctx.createBiquadFilter();
      this.windFilter.type = 'lowpass';
      this.windFilter.frequency.value = 320;
      this.windGain = ctx.createGain();
      this.windGain.gain.value = 0.012;
      this.windSource.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.master);
      this.windSource.start();

      // horn bus
      this.hornGain = ctx.createGain();
      this.hornGain.gain.value = 0;
      this.hornFilter = ctx.createBiquadFilter();
      this.hornFilter.type = 'lowpass';
      this.hornFilter.frequency.value = 1800;
      this.hornGain.connect(this.hornFilter);
      this.hornFilter.connect(this.master);
      this.hornOscs = [];
      for (const [freq, type, gain] of [[311, 'sawtooth', 0.5], [370, 'sawtooth', 0.35], [466, 'triangle', 0.25]]) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = gain;
        o.connect(g); g.connect(this.hornGain); o.start();
        this.hornOscs.push(o);
      }
      this.hornOn = false;

      this.ready = true;
    } catch (e) {
      console.warn('Audio init failed', e);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.08);
  }

  toggleMute() { this.setMuted(!this.muted); return this.muted; }

  _noiseBurst({ duration = 0.12, freq = 1600, q = 1, gain = 0.08, type = 'bandpass', delay = 0 } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + duration + 0.05);
  }

  _tone({ freq = 880, freq2 = null, duration = 0.2, gain = 0.05, type = 'sine', delay = 0 }) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (freq2) o.frequency.exponentialRampToValueAtTime(freq2, t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + duration + 0.05);
  }

  clack() {
    if (!this.ready) return;
    this._noiseBurst({ duration: 0.07, freq: 1800, q: 1.4, gain: 0.09 });
    this._noiseBurst({ duration: 0.05, freq: 900, q: 0.8, gain: 0.05, delay: 0.16 });
  }

  horn(on) {
    if (!this.ready) return;
    this.hornOn = on;
    const t = this.ctx.currentTime;
    this.hornGain.gain.cancelScheduledValues(t);
    this.hornGain.gain.setTargetAtTime(on ? 0.16 : 0, t, on ? 0.02 : 0.09);
  }

  chime() {
    this._tone({ freq: 880, duration: 0.5, gain: 0.05 });
    this._tone({ freq: 660, duration: 0.7, gain: 0.045, delay: 0.18 });
  }

  bell() {
    this._tone({ freq: 1180, duration: 0.28, gain: 0.035, type: 'sine' });
    this._tone({ freq: 790, duration: 0.32, gain: 0.02, type: 'sine', delay: 0.03 });
  }

  door() {
    this._noiseBurst({ duration: 0.35, freq: 1200, q: 0.6, gain: 0.05, type: 'highpass' });
    this._tone({ freq: 300, freq2: 180, duration: 0.25, gain: 0.02, type: 'triangle' });
  }

  ui() {
    this._tone({ freq: 1400, duration: 0.06, gain: 0.025, type: 'square' });
  }

  announce() {
    this._tone({ freq: 660, duration: 0.25, gain: 0.035 });
    this._tone({ freq: 520, duration: 0.4, gain: 0.03, delay: 0.22 });
  }

  bird() {
    const base = 1800 + Math.random() * 1400;
    this._tone({ freq: base, freq2: base * 1.35, duration: 0.12, gain: 0.012, type: 'sine' });
    this._tone({ freq: base * 0.9, freq2: base * 0.6, duration: 0.1, gain: 0.009, type: 'sine', delay: 0.15 });
  }

  update(dt, s) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const speed = Math.abs(s.speed);
    const speedNorm = Math.min(1, speed / 28);
    const traction = s.throttle * (s.doorsOpen ? 0 : 1) * (s.pantographUp ? 1 : 0.2);
    // motor
    this.engineGain.gain.setTargetAtTime(0.02 + traction * 0.10 + speedNorm * 0.035, t, 0.15);
    this.motor1.frequency.setTargetAtTime(42 + speedNorm * 62 + traction * 8, t, 0.2);
    this.motor2.frequency.setTargetAtTime(84 + speedNorm * 124 + traction * 16, t, 0.2);
    this.engineFilter.frequency.setTargetAtTime(420 + speedNorm * 900 + traction * 500, t, 0.2);
    this.whineGain.gain.setTargetAtTime(0.006 + speedNorm * 0.02 + traction * 0.012, t, 0.15);
    this.whine.frequency.setTargetAtTime(210 + speedNorm * 780 + traction * 60, t, 0.2);
    // rolling
    this.rollGain.gain.setTargetAtTime(speed > 0.2 ? 0.015 + speedNorm * 0.085 : 0.0001, t, 0.2);
    this.rollFilter.frequency.setTargetAtTime(300 + speedNorm * 700, t, 0.2);
    // brakes
    this.brakeGain.gain.setTargetAtTime(s.brake > 0.02 ? 0.012 + s.brake * 0.055 : 0.0001, t, 0.1);
    // rain
    this.rainGain.gain.setTargetAtTime(s.rain ? 0.045 : 0.0001, t, 0.5);
    // clacks
    if (speed > 0.6) {
      this.clackDist += speed * dt;
      if (this.clackDist > 24.5) { this.clackDist = 0; this.clack(); }
    }
    // crossing bell
    if (s.crossingActive && s.crossingDist < 210) {
      this.bellTimer -= dt;
      if (this.bellTimer <= 0) { this.bellTimer = 0.46; this.bell(); }
    } else {
      this.bellTimer = 0;
    }
    // birds
    this.birdTimer -= dt;
    if (this.birdTimer <= 0) {
      this.birdTimer = 4 + Math.random() * 9;
      if (!s.rain) this.bird();
    }
    // doors
    if (s.doorsOpen !== this.lastDoor) {
      this.lastDoor = s.doorsOpen;
      this.door();
    }
  }
}
