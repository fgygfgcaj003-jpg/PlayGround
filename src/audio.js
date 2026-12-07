export class AudioManager {
  constructor() {
    this.ctx = null; this.ready = false;
    this.master = null; this.musicGain = null; this.sfx = null;
    this.vol = .8; this.musicVol = .35; this.radioOn = true;
    this.engine = null; this.rotor = null; this.ambience = null;
    this.lastFoot = 0; this.lastRadio = 0;
    this.phrases = [
      'Вижу противника, квадрат два-семь.', 'Цель захвачена. Держим позицию.',
      'Нужна поддержка у гавани.', 'Танк противника на восточном направлении.',
      'Вертушка заходит с юга.', 'Перезарядка, прикройте меня!',
      'Авианосец на связи, курс прежний.', 'Раненый боец, нужен медик.',
      'Противник на точке Чарли.', 'Огонь по готовности.', 'Отходим к побережью.'
    ];
    this.phraseIdx = 0;
  }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = this.vol; this.master.connect(this.ctx.destination);
      this.sfx = this.ctx.createGain(); this.sfx.gain.value = 1; this.sfx.connect(this.master);
      this.musicGain = this.ctx.createGain(); this.musicGain.gain.value = this.musicVol * .55; this.musicGain.connect(this.master);
      this.ready = true;
      this.makeNoise();
      this.startAmbience();
      this.startMusic();
      this.setVolumes(this.vol, this.musicVol);
    } catch (e) { console.warn('audio init failed', e); }
  }
  setVolumes(v, m) {
    this.vol = v; this.musicVol = m;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, .05);
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(m * .5, this.ctx.currentTime, .1);
  }
  makeNoise() {
    const len = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
  }
  noiseSource(loop = true) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = loop; return s;
  }
  startAmbience() {
    if (!this.ctx) return;
    // ocean wash
    const n = this.noiseSource(); const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    const g = this.ctx.createGain(); g.gain.value = .06;
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = .11; const lfoG = this.ctx.createGain(); lfoG.gain.value = .035;
    lfo.connect(lfoG); lfoG.connect(g.gain);
    n.connect(lp); lp.connect(g); g.connect(this.master); n.start(); lfo.start();
    // wind
    const n2 = this.noiseSource(); const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = .4;
    const g2 = this.ctx.createGain(); g2.gain.value = .018;
    n2.connect(bp); bp.connect(g2); g2.connect(this.master); n2.start();
    this.ambience = { ocean: g, wind: g2 };
  }
  startMusic() {
    if (!this.ctx) return;
    // low cinematic drone
    const o1 = this.ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = 55;
    const o2 = this.ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 82.5;
    const o3 = this.ctx.createOscillator(); o3.type = 'triangle'; o3.frequency.value = 110; o3.detune.value = 7;
    const g = this.ctx.createGain(); g.gain.value = .045;
    const filt = this.ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 420;
    o1.connect(filt); o2.connect(filt); o3.connect(filt); filt.connect(g); g.connect(this.musicGain);
    o1.start(); o2.start(); o3.start();
    const lfo = this.ctx.createOscillator(); lfo.frequency.value = .07; const lg = this.ctx.createGain(); lg.gain.value = .02;
    lfo.connect(lg); lg.connect(g.gain); lfo.start();
    this.musicNodes = { o1, o2, o3, g };
  }
  setMusicDuck(duck) {
    if (this.musicGain) this.musicGain.gain.setTargetAtTime(this.musicVol * .5 * duck, this.ctx.currentTime, .5);
  }
  // -------------------------------------------------- one-shots
  gun(pos, volume = 1, distant = false) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const n = this.noiseSource(false);
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = distant ? 500 : 1200; bp.Q.value = distant ? 1.5 : .7;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22 * volume, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + (distant ? .35 : .12));
    n.connect(bp); bp.connect(g); g.connect(this.sfx); n.start(t); n.stop(t + .4);
    if (!distant) {
      const o = this.ctx.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(50, t + .07);
      const og = this.ctx.createGain(); og.gain.setValueAtTime(.08 * volume, t); og.gain.exponentialRampToValueAtTime(.001, t + .08);
      o.connect(og); og.connect(this.sfx); o.start(t); o.stop(t + .09);
    }
  }
  boom(pos, volume = 1) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(24, t + .8);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(.5 * volume, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.2);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 1.2);
    const n = this.noiseSource(false); const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const ng = this.ctx.createGain(); ng.gain.setValueAtTime(.5 * volume, t); ng.gain.exponentialRampToValueAtTime(.001, t + 1.4);
    n.connect(lp); lp.connect(ng); ng.connect(this.sfx); n.start(t); n.stop(t + 1.5);
  }
  explosion(dist = 0) {
    const v = Math.max(.05, Math.min(1, 1 - dist / 500));
    this.boom(null, v);
  }
  footstep() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    if (t - this.lastFoot < .25) return; this.lastFoot = t;
    const n = this.noiseSource(false); const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260 + Math.random() * 140;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .09);
    n.connect(lp); lp.connect(g); g.connect(this.sfx); n.start(t); n.stop(t + .12);
  }
  click() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.type = 'square'; o.frequency.value = 780;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(.03, t); g.gain.exponentialRampToValueAtTime(.001, t + .04);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + .05);
  }
  reload() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = this.ctx.createOscillator(); o.type = 'square'; o.frequency.value = 220 + i * 90;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(.04, t + i * .16); g.gain.exponentialRampToValueAtTime(.001, t + i * .16 + .07);
      o.connect(g); g.connect(this.sfx); o.start(t + i * .16); o.stop(t + i * .16 + .08);
    }
  }
  hit(kill = false) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.type = 'sine'; o.frequency.value = kill ? 880 : 520;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + .12);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + .13);
  }
  alarm() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 620;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(.05, t + i * .18); g.gain.exponentialRampToValueAtTime(.001, t + i * .18 + .14);
      o.connect(g); g.connect(this.sfx); o.start(t + i * .18); o.stop(t + i * .18 + .15);
    }
  }
  // -------------------------------------------------- engine loops
  setEngine(kind, throttle, speedRatio) {
    if (!this.ready) return;
    if (!this.engine) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 40;
      const o2 = this.ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 20;
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 240;
      const g = this.ctx.createGain(); g.gain.value = 0;
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(this.sfx); o.start(); o2.start();
      this.engine = { o, o2, lp, g, kind: null };
    }
    if (!kind) { this.engine.g.gain.setTargetAtTime(0, this.ctx.currentTime, .15); this.engine.kind = null; return; }
    if (this.engine.kind !== kind) {
      this.engine.kind = kind;
      const base = kind === 'tank' ? 34 : kind === 'truck' ? 52 : kind === 'jet' ? 180 : kind === 'heli' ? 70 : 60;
      this.engine.o.frequency.setTargetAtTime(base, this.ctx.currentTime, .2);
      this.engine.o2.frequency.setTargetAtTime(base / 2, this.ctx.currentTime, .2);
    }
    const t = this.ctx.currentTime;
    const target = .045 + Math.abs(throttle) * .07 + speedRatio * .03;
    this.engine.g.gain.setTargetAtTime(target, t, .12);
    this.engine.o.frequency.setTargetAtTime((this.engine.kind === 'jet' ? 160 : 45) + speedRatio * (this.engine.kind === 'jet' ? 260 : 70), t, .2);
    this.engine.lp.frequency.setTargetAtTime(220 + speedRatio * 500, t, .2);
  }
  stopEngine() { if (this.engine) { this.engine.g.gain.setTargetAtTime(0, this.ctx.currentTime, .2); this.engine.kind = null; } }
  setRotor(on, speed = 1) {
    if (!this.ready) return;
    if (on && !this.rotor) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 11;
      const o2 = this.ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 22;
      const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300;
      const g = this.ctx.createGain(); g.gain.value = 0;
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(this.sfx); o.start(); o2.start();
      this.rotor = { o, o2, g };
    }
    if (!this.rotor) return;
    this.rotor.g.gain.setTargetAtTime(on ? .06 * speed : 0, this.ctx.currentTime, .2);
    this.rotor.o.frequency.setTargetAtTime(9 + speed * 5, this.ctx.currentTime, .3);
  }
  radio(force = false) {
    if (!this.ready || !this.radioOn) return;
    const t = this.ctx.currentTime;
    if (!force && t - this.lastRadio < 9) return;
    this.lastRadio = t;
    // radio squelch
    const n = this.noiseSource(false); const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 2;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(.03, t); g.gain.exponentialRampToValueAtTime(.001, t + .25);
    n.connect(bp); bp.connect(g); g.connect(this.sfx); n.start(t); n.stop(t + .3);
    if ('speechSynthesis' in window) {
      try {
        const u = new SpeechSynthesisUtterance(this.phrases[this.phraseIdx++ % this.phrases.length]);
        u.lang = 'ru-RU'; u.volume = Math.min(.4, this.vol * .45); u.rate = 1.15; u.pitch = .75;
        speechSynthesis.speak(u);
      } catch (e) { }
    }
  }
  radioText() { return this.phrases[this.phraseIdx % this.phrases.length]; }
}
