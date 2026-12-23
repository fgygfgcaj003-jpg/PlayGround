// ============================================================
// Звуковой движок: процедурный звук, синтез голоса, Web Speech API
// ============================================================

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfx = null;
    this.amb = null;
    this.noise = null;
    this.volume = 0.8;
    this.voiceEnabled = true;
    this.ready = false;
    this._lastSpeech = 0;
    this._geigerAcc = 0;
    this._creakTimer = 0;
    this._ambientNodes = [];
    this._voiceCache = [];
    this._radioFilter = null;
  }

  init() {
    if (this.ready) { this.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 5; comp.attack.value = 0.003; comp.release.value = 0.22;
      this.master.connect(comp); comp.connect(this.ctx.destination);
      this.sfx = this.ctx.createGain(); this.sfx.gain.value = 0.9; this.sfx.connect(this.master);
      this.amb = this.ctx.createGain(); this.amb.gain.value = 0.55; this.amb.connect(this.master);
      // буфер белого шума
      const len = Math.floor(this.ctx.sampleRate * 2);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;
      this.ready = true;
      this._startAmbient();
      this._loadVoices();
      if (window.speechSynthesis) {
        window.speechSynthesis.addEventListener?.('voiceschanged', () => this._loadVoices());
      }
    } catch (e) { console.warn('audio init', e); }
  }

  resume() { try { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); } catch {} }
  setVolume(v) { this.volume = v; if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }
  setVoiceEnabled(v) { this.voiceEnabled = v; if (!v && window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch {} }

  _loadVoices() {
    try { this._voiceCache = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch { this._voiceCache = []; }
  }

  _noiseSrc() { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = true; return s; }

  _startAmbient() {
    const c = this.ctx, t = c.currentTime;
    // низкий гул мёртвого города
    const droneGain = c.createGain(); droneGain.gain.value = 0.13; droneGain.connect(this.amb);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 170; lp.Q.value = 0.7; lp.connect(droneGain);
    [41.2, 61.7, 82.4, 123.1].forEach((f, i) => {
      const o = c.createOscillator(); o.type = i === 3 ? 'triangle' : 'sawtooth'; o.frequency.value = f;
      const g = c.createGain(); g.gain.value = i === 3 ? 0.045 : 0.1;
      const lfo = c.createOscillator(); lfo.frequency.value = 0.05 + i * 0.027; const lg = c.createGain(); lg.gain.value = i === 3 ? 0.18 : 0.25;
      lfo.connect(lg); lg.connect(o.frequency); lfo.start(t); o.connect(g); g.connect(lp); o.start(t);
      this._ambientNodes.push(o, lfo);
    });
    // ветер в панельных домах
    const wind = this._noiseSrc();
    const wf = c.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 420; wf.Q.value = 0.55;
    const wg = c.createGain(); wg.gain.value = 0.055;
    wind.connect(wf); wf.connect(wg); wg.connect(this.amb); wind.start(t);
    const wl = c.createOscillator(); wl.frequency.value = 0.09; const wlg = c.createGain(); wlg.gain.value = 0.028;
    wl.connect(wlg); wlg.connect(wg.gain); wl.start(t);
    const wl2 = c.createOscillator(); wl2.frequency.value = 0.06; const wlg2 = c.createGain(); wlg2.gain.value = 150;
    wl2.connect(wlg2); wlg2.connect(wf.frequency); wl2.start(t);
    this._ambientNodes.push(wind, wl, wl2);
    // тонкая «стеклянная» нотка тревоги
    const high = c.createOscillator(); high.type = 'sine'; high.frequency.value = 1244.5;
    const hg = c.createGain(); hg.gain.value = 0.007;
    const hl = c.createOscillator(); hl.frequency.value = 0.11; const hlg = c.createGain(); hlg.gain.value = 0.006;
    hl.connect(hlg); hlg.connect(hg.gain); hl.start(t); high.connect(hg); hg.connect(this.amb); high.start(t);
    this._ambientNodes.push(high, hl);
  }

  update(dt, radiation = 0.1, alive = true) {
    if (!this.ready || !alive) return;
    const c = this.ctx;
    // Гейгер: частота щелчков растёт с радиацией
    const rate = 0.6 + radiation * 22;
    this._geigerAcc += dt * rate;
    while (this._geigerAcc > 1) { this._geigerAcc -= 1; this.geigerClick(0.03 + Math.random() * 0.035); }
    // редкие звуки металла
    this._creakTimer -= dt;
    if (this._creakTimer <= 0) { this._creakTimer = 6 + Math.random() * 12; this.creak(); }
  }

  geigerClick(g = 0.05) {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime;
    const s = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 2200 + Math.random() * 1400;
    const env = c.createGain(); env.gain.setValueAtTime(g, t); env.gain.exponentialRampToValueAtTime(0.0001, t + 0.012 + Math.random() * 0.01);
    s.connect(f); f.connect(env); env.connect(this.sfx); s.start(t, Math.random()); s.stop(t + 0.03);
  }

  creak() {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sawtooth'; const base = 60 + Math.random() * 110;
    o.frequency.setValueAtTime(base, t); o.frequency.linearRampToValueAtTime(base * (0.72 + Math.random() * 0.5), t + 1.3);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 380 + Math.random() * 500; f.Q.value = 9;
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.018, t + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    o.connect(f); f.connect(g); g.connect(this.amb); o.start(t); o.stop(t + 1.7);
  }

  // ---------------- выстрелы ----------------
  shot(type = 'ak', distance = 0, own = false) {
    if (!this.ready) return;
    const c = this.ctx;
    const delay = own ? 0 : Math.min(0.22, distance / 343);
    const t = c.currentTime + delay;
    const att = own ? 1 : Math.max(0.08, Math.min(1, 13 / (distance + 7)));
    const dur = type === 'pm' ? 0.16 : 0.3;
    const n = this._noiseSrc();
    const f = c.createBiquadFilter(); f.type = 'lowpass';
    if (type === 'pm') { f.frequency.setValueAtTime(3400, t); f.frequency.exponentialRampToValueAtTime(520, t + 0.1); }
    else { f.frequency.setValueAtTime(5600, t); f.frequency.exponentialRampToValueAtTime(430, t + 0.17); }
    f.Q.value = 0.8;
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime((type === 'pm' ? 0.55 : 0.85) * att, t + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    // НЧ-удар
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(type === 'pm' ? 210 : 155, t); o.frequency.exponentialRampToValueAtTime(type === 'pm' ? 70 : 42, t + 0.12);
    const og = c.createGain(); og.gain.setValueAtTime(0.55 * att, t); og.gain.exponentialRampToValueAtTime(0.0001, t + (type === 'pm' ? 0.11 : 0.2));
    // щелчок-треск
    const n2 = this._noiseSrc(); const f2 = c.createBiquadFilter(); f2.type = 'highpass'; f2.frequency.value = 2400;
    const e2 = c.createGain(); e2.gain.setValueAtTime((type === 'pm' ? 0.22 : 0.38) * att, t); e2.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    n.connect(f); f.connect(env); env.connect(this.sfx);
    o.connect(og); og.connect(this.sfx);
    n2.connect(f2); f2.connect(e2); e2.connect(this.sfx);
    n.start(t, Math.random()); n.stop(t + dur + 0.02); n2.start(t, Math.random()); n2.stop(t + 0.05); o.start(t); o.stop(t + 0.22);
    // эхо между домами
    if (distance < 80) {
      const en = this._noiseSrc(); const ef = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 780;
      const eg = c.createGain(); const et = t + 0.13;
      eg.gain.setValueAtTime(0.0001, et); eg.gain.linearRampToValueAtTime(0.12 * att, et + 0.03); eg.gain.exponentialRampToValueAtTime(0.0001, et + 0.42);
      en.connect(ef); ef.connect(eg); eg.connect(this.sfx); en.start(et, Math.random()); en.stop(et + 0.45);
    }
  }

  dryFire() { this.click(0.5, 1700, 0.03); }

  click(gain = 0.3, freq = 1100, dur = 0.035) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const s = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 4;
    const e = c.createGain(); e.gain.setValueAtTime(gain, t); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(e); e.connect(this.sfx); s.start(t, Math.random()); s.stop(t + dur + 0.01);
  }

  reload(stage = 'mag') {
    if (!this.ready) return;
    if (stage === 'mag') { this.click(0.35, 800, 0.05); setTimeout(() => this.click(0.3, 1500, 0.04), 120); }
    else if (stage === 'in') { this.click(0.45, 650, 0.07); setTimeout(() => this.click(0.35, 1100, 0.04), 90); }
    else { this.click(0.5, 1900, 0.05); setTimeout(() => this.click(0.4, 950, 0.06), 110); }
  }

  rpgLaunch(distance = 0, isPlayer = false) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime + (isPlayer ? 0 : Math.min(0.22, distance / 343));
    const att = isPlayer ? 1 : Math.max(.1, Math.min(1, 24 / (distance + 8)));
    // хлопок выстрела из РПГ
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .8;
    f.frequency.setValueAtTime(1300, t); f.frequency.exponentialRampToValueAtTime(320, t + .28);
    const e = c.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(.5 * att, t + .008); e.gain.exponentialRampToValueAtTime(.0001, t + .38);
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + .42);
    // низкий выдох/реактивная струя
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(42, t + .32);
    const og = c.createGain(); og.gain.setValueAtTime(.26 * att, t); og.gain.exponentialRampToValueAtTime(.0001, t + .34);
    o.connect(og); og.connect(this.sfx); o.start(t); o.stop(t + .36);
    // свист уходящей ракеты
    const w = this._noiseSrc(); const wf = c.createBiquadFilter(); wf.type = 'bandpass'; wf.Q.value = 4;
    wf.frequency.setValueAtTime(2200, t + .02); wf.frequency.exponentialRampToValueAtTime(700, t + .6);
    const wg = c.createGain(); wg.gain.setValueAtTime(.0001, t + .02); wg.gain.linearRampToValueAtTime(.12 * att, t + .08); wg.gain.exponentialRampToValueAtTime(.0001, t + .62);
    w.connect(wf); wf.connect(wg); wg.connect(this.sfx); w.start(t + .02, Math.random()); w.stop(t + .65);
  }

  btrShot(distance = 20) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime + Math.min(.25, distance / 343);
    const att = Math.max(.08, Math.min(1, 42 / (distance + 10)));
    // тяжёлый удар КПВТ 14,5
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(140, t + .22);
    const e = c.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(.62 * att, t + .004); e.gain.exponentialRampToValueAtTime(.0001, t + .26);
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + .3);
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(38, t + .16);
    const og = c.createGain(); og.gain.setValueAtTime(.5 * att, t); og.gain.exponentialRampToValueAtTime(.0001, t + .18);
    o.connect(og); og.connect(this.sfx); o.start(t); o.stop(t + .2);
    const n2 = this._noiseSrc(); const f2 = c.createBiquadFilter(); f2.type = 'highpass'; f2.frequency.value = 1900;
    const e2 = c.createGain(); e2.gain.setValueAtTime(.18 * att, t); e2.gain.exponentialRampToValueAtTime(.0001, t + .035);
    n2.connect(f2); f2.connect(e2); e2.connect(this.sfx); n2.start(t, Math.random()); n2.stop(t + .05);
  }

  heliGun(distance = 20) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime + Math.min(.25, distance / 343);
    const att = Math.max(.06, Math.min(1, 34 / (distance + 14)));
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 760; f.Q.value = 1.1;
    const e = c.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(.36 * att, t + .003); e.gain.exponentialRampToValueAtTime(.0001, t + .12);
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + .15);
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(46, t + .09);
    const og = c.createGain(); og.gain.setValueAtTime(.22 * att, t); og.gain.exponentialRampToValueAtTime(.0001, t + .1);
    o.connect(og); og.connect(this.sfx); o.start(t); o.stop(t + .12);
  }

  bulletImpact(distance = 10, kind = 'concrete') {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime + Math.min(0.12, distance / 343);
    const att = Math.max(0.1, Math.min(1, 12 / (distance + 5)));
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = kind === 'metal' ? 'bandpass' : 'lowpass';
    f.frequency.value = kind === 'metal' ? 1900 + Math.random() * 900 : 1600 + Math.random() * 900; f.Q.value = kind === 'metal' ? 6 : 0.8;
    const e = c.createGain(); e.gain.setValueAtTime(0.3 * att, t); e.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'metal' ? 0.3 : 0.09));
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + 0.35);
  }

  whizz(distance = 8) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime + 0.02;
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 3;
    f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.16);
    const e = c.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(0.2, t + 0.035); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + 0.22);
  }

  explosion(distance = 20) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime + Math.min(0.3, distance / 343);
    const att = Math.max(0.12, Math.min(1, 28 / (distance + 8)));
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(1500, t); f.frequency.exponentialRampToValueAtTime(90, t + 1.1);
    const e = c.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(1.0 * att, t + 0.012); e.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(24, t + 0.55);
    const og = c.createGain(); og.gain.setValueAtTime(0.9 * att, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    n.connect(f); f.connect(e); e.connect(this.sfx); o.connect(og); og.connect(this.sfx); n.start(t, Math.random()); n.stop(t + 1.4); o.start(t); o.stop(t + 0.75);
  }

  footstep(volume = 0.25, hard = false) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = hard ? 900 + Math.random() * 300 : 430 + Math.random() * 160; f.Q.value = 1.2;
    const e = c.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(volume, t + 0.008); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(78, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.09);
    const og = c.createGain(); og.gain.setValueAtTime(volume * 0.7, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    n.connect(f); f.connect(e); e.connect(this.sfx); o.connect(og); og.connect(this.sfx); n.start(t, Math.random()); n.stop(t + 0.14); o.start(t); o.stop(t + 0.12);
  }

  // ---------------- попадания ----------------
  hitmarker(kind = 'hit') {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'triangle';
    const base = kind === 'kill' ? 620 : kind === 'head' ? 1180 : 880;
    o.frequency.setValueAtTime(base, t); o.frequency.exponentialRampToValueAtTime(base * (kind === 'kill' ? 0.62 : 1.25), t + 0.06);
    const g = c.createGain(); g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.1);
    if (kind === 'kill') { const o2 = c.createOscillator(); o2.type = 'sawtooth'; o2.frequency.setValueAtTime(220, t); o2.frequency.exponentialRampToValueAtTime(90, t + 0.16); const g2 = c.createGain(); g2.gain.setValueAtTime(0.13, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o2.connect(g2); g2.connect(this.sfx); o2.start(t); o2.stop(t + 0.2); }
  }

  fleshImpact() {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520;
    const e = c.createGain(); e.gain.setValueAtTime(0.25, t); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + 0.1);
  }

  armorRicochet() {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(2100 + Math.random() * 900, t); o.frequency.exponentialRampToValueAtTime(600, t + 0.11);
    const g = c.createGain(); g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + 0.15);
  }

  // ---------------- синтез голоса (стон/боль) ----------------
  grunt(kind = 'pain', intensity = 1) {
    if (!this.ready) return;
    const c = this.ctx, t = c.currentTime;
    let dur = kind === 'death' ? 1.35 : kind === 'heavy' ? 0.95 : kind === 'hit' ? 0.24 : 0.55;
    dur *= 0.9 + Math.random() * 0.2;
    const variants = {
      pain: [[760, 1220, 2600], [420, 860, 2500], [650, 1050, 2700], [350, 760, 2400]],
      hit: [[600, 1100, 2500], [720, 1250, 2700]],
      heavy: [[680, 1100, 2600], [400, 820, 2500]],
      death: [[520, 900, 2500], [380, 720, 2400]],
      breath: [[520, 900, 2400]]
    };
    const vowel = variants[kind] ? variants[kind][Math.floor(Math.random() * variants[kind].length)] : variants.pain[0];
    const f0 = kind === 'death' ? 105 : kind === 'heavy' ? 122 : kind === 'hit' ? 165 : 142 + Math.random() * 28;
    const vol = Math.min(0.5, (kind === 'hit' ? 0.24 : kind === 'heavy' ? 0.4 : 0.34) * intensity);
    const out = c.createGain();
    out.gain.setValueAtTime(0.0001, t);
    out.gain.linearRampToValueAtTime(vol, t + 0.035);
    out.gain.setValueAtTime(vol, t + Math.max(0.05, dur * 0.28));
    out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const dist = c.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * 2.4); }
    dist.curve = curve;
    const post = c.createGain(); post.gain.value = 0.8;
    // голосовые связки
    const osc = c.createOscillator(); osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(f0 * 1.12, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.94, t + dur * 0.28);
    osc.frequency.exponentialRampToValueAtTime(f0 * (kind === 'death' ? 0.52 : 0.68), t + dur);
    const lfo = c.createOscillator(); lfo.frequency.value = 5.5 + Math.random() * 2.5;
    const lfoG = c.createGain(); lfoG.gain.value = f0 * 0.035;
    lfo.connect(lfoG); lfoG.connect(osc.frequency);
    const glot = c.createGain(); glot.gain.value = 0.85;
    osc.connect(glot);
    // три форманта
    vowel.forEach((freq, i) => {
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(freq, t);
      if (kind === 'death' || kind === 'heavy') bp.frequency.exponentialRampToValueAtTime(freq * 0.8, t + dur);
      bp.Q.value = [5.5, 8, 10][i];
      const g = c.createGain(); g.gain.value = [1.0, 0.62, 0.25][i];
      glot.connect(bp); bp.connect(g); g.connect(dist);
    });
    // придыхание
    const br = this._noiseSrc(); const brf = c.createBiquadFilter(); brf.type = 'bandpass'; brf.frequency.value = 1500; brf.Q.value = 0.8;
    const brg = c.createGain(); brg.gain.setValueAtTime(0.0001, t); brg.gain.linearRampToValueAtTime(0.11, t + 0.04); brg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    br.connect(brf); brf.connect(brg); brg.connect(dist);
    dist.connect(post); post.connect(out); out.connect(this.sfx);
    osc.start(t); lfo.start(t); br.start(t, Math.random());
    osc.stop(t + dur + 0.03); lfo.stop(t + dur + 0.03); br.stop(t + dur + 0.03);
  }

  // ---------------- радио и речь ----------------
  radioNoise(dur = 0.2, vol = 0.08) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.9;
    const e = c.createGain(); e.gain.setValueAtTime(vol, t); e.gain.setValueAtTime(vol, t + Math.max(0.01, dur - 0.04)); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + dur + 0.02);
  }

  beep(freq = 880, dur = 0.08, vol = 0.13) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
    const g = c.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.sfx); o.start(t); o.stop(t + dur + 0.01);
  }

  medUse(kind = 'bandage') {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    this.radioNoise(0.22, 0.06);
    const n = this._noiseSrc(); const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1200;
    const e = c.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(0.11, t + 0.06); e.gain.exponentialRampToValueAtTime(0.0001, t + (kind === 'morphine' ? 0.35 : 0.25));
    n.connect(f); f.connect(e); e.connect(this.sfx); n.start(t, Math.random()); n.stop(t + 0.4);
    if (kind === 'morphine') { const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(520, t + 0.1); o.frequency.exponentialRampToValueAtTime(260, t + 0.7); const g = c.createGain(); g.gain.setValueAtTime(0.05, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8); o.connect(g); g.connect(this.sfx); o.start(t + 0.1); o.stop(t + 0.85); }
  }

  heartbeat(strength = 0.3) {
    if (!this.ready) return; const c = this.ctx, t = c.currentTime;
    [0, 0.16].forEach((off, i) => {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(62, t + off); o.frequency.exponentialRampToValueAtTime(36, t + off + 0.12);
      const g = c.createGain(); g.gain.setValueAtTime(0.0001, t + off); g.gain.linearRampToValueAtTime(strength * (i ? 0.6 : 1), t + off + 0.018); g.gain.exponentialRampToValueAtTime(0.0001, t + off + 0.17);
      o.connect(g); g.connect(this.sfx); o.start(t + off); o.stop(t + off + 0.2);
    });
  }

  respawn() { this.beep(520, 0.09, 0.1); setTimeout(() => this.beep(780, 0.12, 0.1), 110); setTimeout(() => this.beep(1040, 0.16, 0.09), 230); }

  /**
   * Озвучка персонажа и рации через Web Speech API (ru-RU).
   * Возвращает true, если браузер принял фразу.
   */
  speak(text, { pitch = 0.9, rate = 1.04, volume = 1, radio = false, force = false } = {}) {
    if (!this.voiceEnabled || !window.speechSynthesis) return false;
    try {
      const synth = window.speechSynthesis;
      const now = performance.now();
      if (!force && now - this._lastSpeech < 350) return false;
      this._lastSpeech = now;
      if (radio) this.radioNoise(0.12, 0.045);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ru-RU'; u.pitch = Math.max(0.1, Math.min(2, pitch)); u.rate = Math.max(0.5, Math.min(1.8, rate)); u.volume = Math.max(0, Math.min(1, volume));
      if (!this._voiceCache.length) this._loadVoices();
      let v = this._voiceCache.find(v => /^ru([-_]|$)/i.test(v.lang));
      if (!v) v = this._voiceCache.find(v => /russ/i.test(v.name));
      if (v) u.voice = v;
      if (radio) { try { u.onstart = () => this.radioNoise(0.08, 0.035); } catch {} }
      synth.speak(u);
      return true;
    } catch { return false; }
  }

  stopSpeech() { try { window.speechSynthesis?.cancel(); } catch {} }
}
