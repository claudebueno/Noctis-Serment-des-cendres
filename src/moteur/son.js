// Audio synthétisé (aucun fichier externe)
export const Sound = {
  on: false, ctx: null, master: null, noiseBuf: null, timer: null, step: 0, nextTime: 0, mood: 'calm',

  enable(on) {
    this.on = on;
    if (on) {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.connect(this.ctx.destination);
          this.noiseBuf = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
          const d = this.noiseBuf.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        this.ctx.resume();
        this.master.gain.value = 0.5;
        this.nextTime = this.ctx.currentTime + 0.1;
        if (!this.timer) this.timer = setInterval(() => this.schedule(), 60);
      } catch { this.on = false; }
    } else if (this.ctx) {
      this.master.gain.value = 0;
      clearInterval(this.timer);
      this.timer = null;
    }
    return this.on;
  },

  tone(freq, dur, { type = 'square', vol = 0.15, slide = 0, at = 0, attack = 0.005 } = {}) {
    if (!this.on || !this.ctx) return;
    const t = at || this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  },

  noise(dur, { vol = 0.2, freq = 1200, q = 1, slide = 0 } = {}) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime;
    const s = this.ctx.createBufferSource();
    const f = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    s.buffer = this.noiseBuf;
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq, t);
    if (slide) f.frequency.exponentialRampToValueAtTime(Math.max(60, freq + slide), t + dur);
    f.Q.value = q;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t);
    s.stop(t + dur);
  },

  play(name, { freq = 440, vol = 0.14 } = {}) {
    switch (name) {
      case 'cloche': this.bell(freq, vol); break;
      case 'glas': this.bell(130, 0.32); break;
      case 'parade': this.tone(1250, 0.12, { type: 'square', vol: 0.08, slide: -500 }); this.noise(0.08, { freq: 3500, vol: 0.2 }); break;
      case 'crochet': this.noise(0.1, { freq: 2600, vol: 0.2, q: 3 }); this.tone(700, 0.1, { type: 'triangle', vol: 0.1 }); break;
      case 'rafale': this.noise(1.6, { freq: 350, slide: 500, vol: 0.16, q: 0.8 }); break;
      case 'jump': this.tone(220, 0.14, { slide: 180, vol: 0.07 }); break;
      case 'jump2': this.tone(330, 0.16, { slide: 260, vol: 0.07 }); break;
      case 'whip': this.noise(0.16, { freq: 700, slide: 3200, vol: 0.25, q: 2 }); break;
      case 'dagger': this.tone(900, 0.09, { type: 'sawtooth', slide: -400, vol: 0.06 }); break;
      case 'dash': this.noise(0.2, { freq: 400, slide: 900, vol: 0.18 }); break;
      case 'hit': this.noise(0.1, { freq: 1800, vol: 0.3 }); this.tone(160, 0.1, { slide: -80 }); break;
      case 'hurt': this.tone(300, 0.3, { type: 'sawtooth', slide: -220, vol: 0.2 }); break;
      case 'kill': this.noise(0.3, { freq: 600, slide: -450, vol: 0.28 }); break;
      case 'pickup': [660, 880, 1320].forEach((f, i) => this.tone(f, 0.14, { type: 'triangle', at: this.ctx && this.ctx.currentTime + i * 0.06 })); break;
      case 'relic': [440, 554, 659, 880, 1109].forEach((f, i) => this.tone(f, 0.4, { type: 'triangle', at: this.ctx && this.ctx.currentTime + i * 0.1 })); break;
      case 'brazier': this.noise(0.8, { freq: 300, slide: 700, vol: 0.2 }); this.tone(220, 0.7, { type: 'triangle', slide: 220 }); break;
      case 'gate': this.noise(1.2, { freq: 160, vol: 0.4 }); break;
      case 'slam': this.noise(0.45, { freq: 130, vol: 0.55 }); this.tone(70, 0.4, { type: 'sine', slide: -30, vol: 0.35 }); break;
      case 'warn': this.tone(520, 0.12, { type: 'sawtooth', vol: 0.07 }); break;
      case 'fire': this.noise(0.3, { freq: 900, slide: -500, vol: 0.15 }); break;
    }
  },

  bell(freq, vol) {
    this.tone(freq, 1.5, { type: 'sine', vol });
    this.tone(freq * 2.76, 0.7, { type: 'sine', vol: vol * 0.45 });
    this.tone(freq * 0.5, 1.8, { type: 'triangle', vol: vol * 0.5 });
  },

  // Boucle originale en ré mineur : basse, arpèges, nappe d'orgue
  schedule() {
    if (!this.on || !this.ctx) return;
    const boss = this.mood === 'boss';
    const len = boss ? 0.15 : 0.24;
    if (this.nextTime < this.ctx.currentTime) this.nextTime = this.ctx.currentTime + 0.05;
    const chords = [[146.8, 174.6, 220], [116.5, 146.8, 174.6], [98, 116.5, 146.8], [110, 138.6, 164.8]];
    const arp = [0, 1, 2, 1, 0, 2, 1, 2];
    while (this.nextTime < this.ctx.currentTime + 0.2) {
      const i = this.step % 8;
      const chord = chords[Math.floor(this.step / 8) % 4];
      const at = this.nextTime;
      if (i === 0) {
        chord.forEach((f) => this.tone(f, len * 8, { type: 'triangle', vol: 0.035, at, attack: 0.4 }));
        this.tone(chord[0] / 2, len * 7, { type: 'sine', vol: 0.12, at, attack: 0.05 });
      }
      if (boss && i % 2 === 0) this.tone(chord[0] / 2, len * 1.4, { type: 'sawtooth', vol: 0.045, at });
      this.tone(chord[arp[i]] * (this.step % 32 >= 16 ? 4 : 2), len * 0.9, { type: boss ? 'square' : 'triangle', vol: boss ? 0.022 : 0.03, at });
      this.nextTime += len;
      this.step++;
    }
  },
};
