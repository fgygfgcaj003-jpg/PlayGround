// Lightweight synthetic WebAudio soundscape. No external assets.
export class AudioEngine {
  constructor() { this.ctx = null; this.master = null; this.engineNodes = null; this.muted = false; this.noiseBuf = null; this.last = {} }
  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return true }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false
      this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : 0.55; this.master.connect(this.ctx.destination)
      const len = this.ctx.sampleRate * 1.5, buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0)
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
      this.noiseBuf = buf
      return true
    } catch { return false }
  }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.55 }
  noise(dur, vol, type = 'lowpass', freq = 600, q = 0.8, when = 0) {
    if (!this.ctx || this.muted) return
    const t = this.ctx.currentTime + when, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + dur + 0.02)
  }
  tone(freq, freqEnd, dur, vol, type = 'sine', when = 0) {
    if (!this.ctx || this.muted) return
    const t = this.ctx.currentTime + when, o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur)
    const g = this.ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur)
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02)
  }
  throttle(key, gap) { const now = performance.now(); if (this.last[key] && now - this.last[key] < gap) return false; this.last[key] = now; return true }
  tankShot() { if (!this.throttle('tank', 60)) return; this.tone(120, 32, 0.55, 0.9, 'triangle'); this.noise(0.5, 0.85, 'lowpass', 900, 0.6); this.noise(0.12, 0.4, 'highpass', 1800, 0.5) }
  cannon() { if (!this.throttle('can', 35)) return; this.noise(0.06, 0.32, 'bandpass', 1100, 0.8); this.tone(190, 70, 0.055, 0.22, 'square') }
  explosion(vol = 1) { if (!this.throttle('exp', 55)) return; this.tone(95, 26, 0.8, 0.9 * vol, 'sine'); this.noise(0.9, 0.9 * vol, 'lowpass', 520, 0.5); this.noise(0.25, 0.35 * vol, 'bandpass', 1600, 0.5) }
  rocket() { if (!this.throttle('rocket', 70)) return; this.noise(0.85, 0.55, 'bandpass', 900, 0.7); this.tone(220, 80, 0.6, 0.25, 'sawtooth') }
  missile() { if (!this.throttle('missile', 120)) return; this.noise(1.1, 0.5, 'highpass', 1200, 0.5); this.tone(420, 160, 0.8, 0.22, 'sawtooth') }
  hit() { if (!this.throttle('hit', 45)) return; this.tone(1250, 900, 0.045, 0.22, 'square'); this.noise(0.04, 0.25, 'highpass', 2500, 0.7) }
  ping() { if (!this.throttle('ping', 120)) return; this.tone(1900, 1700, 0.08, 0.22, 'sine'); this.tone(2400, 2100, 0.07, 0.16, 'sine', 0.09) }
  ricochet() { if (!this.throttle('ric', 90)) return; this.tone(2400, 700, 0.32, 0.25, 'sine'); this.noise(0.1, 0.16, 'highpass', 3000, 0.6) }
  lock() { if (!this.throttle('lock', 600)) return; this.tone(1300, 1300, 0.06, 0.14, 'square'); this.tone(1600, 1600, 0.06, 0.14, 'square', 0.1) }
  alarm() { if (!this.throttle('alarm', 900)) return; this.tone(620, 460, 0.22, 0.2, 'sawtooth') }
  ui() { if (!this.throttle('ui', 40)) return; this.tone(520, 760, 0.06, 0.12, 'triangle') }
  startEngine(kind) {
    if (!this.ctx || this.engineNodes) return
    try {
      const ctx = this.ctx, g = ctx.createGain(); g.gain.value = 0; g.connect(this.master)
      const osc = ctx.createOscillator(); osc.type = kind === 'plane' ? 'sawtooth' : 'triangle'; osc.frequency.value = 55
      const osc2 = ctx.createOscillator(); osc2.type = 'sine'; osc2.frequency.value = 28
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260; f.Q.value = 2
      const g2 = ctx.createGain(); g2.gain.value = kind === 'heli' ? 0.7 : 0.35
      const n = ctx.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true
      const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = kind === 'heli' ? 140 : 320; nf.Q.value = 0.8
      const ng = ctx.createGain(); ng.gain.value = kind === 'heli' ? 0.4 : 0.2
      osc.connect(f); osc2.connect(g2); g2.connect(f); n.connect(nf); nf.connect(ng); ng.connect(f); f.connect(g)
      osc.start(); osc2.start(); n.start()
      this.engineNodes = { g, osc, osc2, f, ng, kind }
    } catch { this.engineNodes = null }
  }
  updateEngine(kind, load, speedN, boost = 0) {
    if (!this.ctx || !this.engineNodes) return
    const e = this.engineNodes, t = this.ctx.currentTime
    const base = { tank: 46, spaa: 62, heli: 28, plane: 72 }[kind] || 50
    const freq = base + speedN * (kind === 'plane' ? 80 : 70) + boost * 28
    e.osc.frequency.setTargetAtTime(freq, t, 0.12)
    e.osc2.frequency.setTargetAtTime(freq * 0.5, t, 0.12)
    e.f.frequency.setTargetAtTime(220 + load * 380 + boost * 320, t, 0.15)
    e.g.gain.setTargetAtTime(this.muted ? 0 : 0.055 + load * 0.055 + boost * 0.04, t, 0.15)
  }
  stopEngine() {
    if (!this.engineNodes) return
    try { const e = this.engineNodes; e.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08); setTimeout(() => { try { e.osc.stop(); e.osc2.stop(); e.ng.disconnect() } catch {} }, 250) } catch {}
    this.engineNodes = null
  }
}
