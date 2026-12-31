// Лёгкие уютные звуки интерфейса через Web Audio API (без внешних файлов)
// Реплики покупателей строго без звука!

class SoundManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone(freq, duration = 0.08, type = 'sine', volume = 0.12, delay = 0) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this._tone(640, 0.06, 'sine', 0.09);
  }

  equip() {
    this._tone(520, 0.07, 'triangle', 0.1, 0);
    this._tone(740, 0.09, 'triangle', 0.1, 0.045);
  }

  cash() {
    this._tone(880, 0.09, 'triangle', 0.12, 0);
    this._tone(1174, 0.12, 'triangle', 0.12, 0.07);
    this._tone(1568, 0.22, 'sine', 0.11, 0.14);
  }

  eat() {
    this._tone(420, 0.06, 'triangle', 0.1, 0);
    this._tone(540, 0.07, 'triangle', 0.1, 0.07);
    this._tone(680, 0.11, 'sine', 0.11, 0.15);
  }

  place() {
    this._tone(360, 0.08, 'sine', 0.11, 0);
    this._tone(480, 0.09, 'sine', 0.09, 0.05);
  }

  error() {
    this._tone(280, 0.12, 'sawtooth', 0.06, 0);
    this._tone(220, 0.14, 'sawtooth', 0.06, 0.09);
  }
}

export const sfx = new SoundManager();
