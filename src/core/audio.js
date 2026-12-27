// BLOCKVERSE — synthesized sound effects via WebAudio (no audio assets).
// A tiny generative ambient loop provides background music.

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    // Background music is OFF by default. Only subtle transient SFX
    // (pickup, place, clear, win, lose, click) are active in gameplay.
    this.musicOn = false;
    this.musicTimer = null;
    this.master = null;
  }

  _ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.5;
        this.master.connect(this.ctx.destination);
      } catch (_) {
        this.ctx = null;
        this.master = null;
        return false;
      }
    }
    if (this.ctx.state === 'suspended') {
      try { this.ctx.resume(); } catch (_) { /* browsers may refuse */ }
    }
    return true;
  }

  setEnabled(on) { this.enabled = on; }
  setMusic(on) {
    this.musicOn = on;
    if (on) this.startMusic(); else this.stopMusic();
  }

  _tone(freq, dur, type = 'sine', vol = 0.3, when = 0, slideTo = null) {
    try {
      if (!this.enabled || !this._ensure()) return;
      const t = this.ctx.currentTime + when;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain).connect(this.master);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    } catch (_) {
      /* Sound must never block navigation. */
    }
  }

  click() { this._tone(660, 0.08, 'triangle', 0.15); }
  pick() { this._tone(440, 0.06, 'sine', 0.12); }
  place() {
    this._tone(220, 0.12, 'triangle', 0.25);
    this._tone(330, 0.1, 'sine', 0.18, 0.03);
  }
  invalid() { this._tone(140, 0.15, 'sawtooth', 0.12, 0, 90); }
  clear(combo = 0) {
    const base = 523 * Math.pow(1.059, Math.min(combo, 6));
    this._tone(base, 0.18, 'triangle', 0.25);
    this._tone(base * 1.25, 0.18, 'triangle', 0.22, 0.05);
    this._tone(base * 1.5, 0.25, 'sine', 0.22, 0.1);
  }
  frozen() { this._tone(880, 0.1, 'square', 0.08, 0, 1320); }
  win() {
    [523, 659, 784, 1047].forEach((f, i) => this._tone(f, 0.3, 'triangle', 0.22, i * 0.12));
  }
  lose() {
    [392, 330, 262].forEach((f, i) => this._tone(f, 0.3, 'sine', 0.2, i * 0.15));
  }
  star(i) { this._tone(784 + i * 262, 0.25, 'triangle', 0.22); }
  coin() { this._tone(988, 0.08, 'square', 0.1); this._tone(1319, 0.15, 'square', 0.1, 0.07); }

  startMusic() {
    if (this.musicTimer || !this.musicOn) return;
    if (!this._ensure()) return;
    // Gentle pentatonic pluck pattern.
    const scale = [262, 294, 330, 392, 440, 523, 587, 659];
    let step = 0;
    const play = () => {
      try {
        if (!this.musicOn || !this.enabled) return;
        const note = scale[Math.floor(Math.random() * scale.length)];
        this._tone(note, 0.5, 'sine', 0.05);
        if (step % 4 === 0) this._tone(note / 2, 0.8, 'sine', 0.04);
        step++;
      } catch (_) { /* never crash the music loop */ }
    };
    play();
    this.musicTimer = setInterval(play, 420);
  }

  stopMusic() {
    if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
  }
}

export const audio = new AudioEngine();
