// Small procedural audio engine — no external assets.
export class Sfx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.engineNodes = null;
    this.engineKind = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);
    const len = this.ctx.sampleRate * 1.2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.55;
  }

  noiseBurst(dur, type, freq, gain, q = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.playbackRate.value = 1;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  tone(freq, dur, gain, type = 'sine', slideTo = null) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  fire(kind, vol = 1) {
    if (!this.ctx || this.muted) return;
    if (kind === 'tank') {
      this.noiseBurst(0.55, 'lowpass', 900, 0.55 * vol);
      this.tone(72, 0.5, 0.4 * vol, 'sine', 32);
    } else if (kind === 'spaa' || kind === 'aa') {
      this.noiseBurst(0.12, 'bandpass', 1100, 0.24 * vol, 0.8);
      this.tone(150, 0.07, 0.1 * vol, 'square', 70);
    } else if (kind === 'gun' || kind === 'jet') {
      this.noiseBurst(0.09, 'bandpass', 1600, 0.2 * vol, 0.7);
      this.tone(190, 0.06, 0.06 * vol, 'square', 90);
    } else if (kind === 'rocket') {
      this.noiseBurst(0.7, 'bandpass', 700, 0.4 * vol, 0.5);
      this.tone(220, 0.5, 0.12 * vol, 'sawtooth', 80);
    }
  }

  explosion(size = 1, vol = 1) {
    if (!this.ctx || this.muted) return;
    const d = 0.7 + size * 0.35;
    this.noiseBurst(d, 'lowpass', 1200 / Math.max(0.6, size), 0.7 * vol);
    this.tone(55 / Math.max(0.7, size), d, 0.5 * vol, 'sine', 22);
  }

  hit() {
    if (!this.ctx || this.muted) return;
    this.noiseBurst(0.07, 'highpass', 2600, 0.16);
    this.tone(1200, 0.05, 0.05, 'square', 700);
  }

  ping() {
    if (!this.ctx || this.muted) return;
    this.tone(880, 0.18, 0.07, 'sine', 1320);
  }

  engine(kind) {
    if (!this.ctx) return;
    if (this.engineKind === kind) return;
    this.stopEngine();
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = kind === 'jet' ? 900 : 480;
    filter.Q.value = 2;
    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.value = kind === 'jet' ? 110 : 52;
    const o2 = ctx.createOscillator();
    o2.type = 'square';
    o2.frequency.value = kind === 'jet' ? 112 : 53.5;
    const g2 = ctx.createGain();
    g2.gain.value = 0.5;
    o1.connect(filter);
    o2.connect(g2).connect(filter);
    filter.connect(gain).connect(this.master);
    o1.start(t); o2.start(t);
    gain.gain.exponentialRampToValueAtTime(kind === 'jet' ? 0.05 : 0.075, t + 0.8);
    this.engineNodes = { o1, o2, gain, filter };
    this.engineKind = kind;
  }

  updateEngine(ratio, throttle, boost = false) {
    if (!this.engineNodes || !this.ctx) return;
    const { o1, o2, filter, gain } = this.engineNodes;
    const t = this.ctx.currentTime;
    const base = this.engineKind === 'jet' ? 100 : 46;
    const f = base + ratio * base * 1.9 + (boost ? 20 : 0);
    o1.frequency.setTargetAtTime(f, t, 0.15);
    o2.frequency.setTargetAtTime(f * 1.012, t, 0.15);
    filter.frequency.setTargetAtTime(380 + ratio * 900 + throttle * 300, t, 0.15);
    gain.gain.setTargetAtTime((this.engineKind === 'jet' ? 0.04 : 0.06) + throttle * 0.03, t, 0.2);
  }

  stopEngine() {
    if (!this.engineNodes || !this.ctx) return;
    const { o1, o2, gain } = this.engineNodes;
    const t = this.ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setTargetAtTime(0.0001, t, 0.1);
    try { o1.stop(t + 0.4); o2.stop(t + 0.4); } catch { /* noop */ }
    this.engineNodes = null;
    this.engineKind = null;
  }
}
