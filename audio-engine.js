/* =========================================================================
   HYBRID WEB AUDIO SFX & ADAPTIVE MUSIC ENGINE
   Combines zero-latency procedural Web Audio SFX with smooth MP3 crossfades
   ========================================================================= */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;

    this.romanticAudio = document.getElementById('audio-romantic');
    this.musicAudio = document.getElementById('audio-music');
    this.fireworksAudio = document.getElementById('audio-fireworks');
    this.swipeAudio = document.getElementById('audio-swipe');

    this.tracks = [
      document.getElementById('track-0'),
      document.getElementById('track-1'),
      document.getElementById('track-2')
    ];

    this.activeBgm = null;
    this.bgmFadeTimer = null;
    this.pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    this.sparkleStep = 0;

    // Web Audio Analysers for the 3 song players (with safe fallback)
    this.trackAnalysers = [null, null, null];
    this.trackSourcesBound = [false, false, false];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
      compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.2, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime);

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.compressor = compressor;
      this.noiseBuffer = this._createNoiseBuffer(2.0);
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    this.ensureContext();
    if (this.unlocked) return;
    this.unlocked = true;

    // Prime short SFX elements cleanly on initial user gesture
    [this.swipeAudio, this.fireworksAudio].forEach((el) => {
      if (!el) return;
      el.volume = 0;
      const p = el.play();
      if (p && p.then) {
        p.then(() => {
          el.pause();
          el.currentTime = 0;
          el.volume = 0.5;
        }).catch(() => {});
      }
    });
  }

  setMuted(isMuted) {
    this.muted = Boolean(isMuted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime, 0.04);
    }
    [this.romanticAudio, this.musicAudio, this.fireworksAudio, this.swipeAudio, ...this.tracks].forEach((el) => {
      if (el) el.muted = this.muted;
    });
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  _createNoiseBuffer(seconds) {
    const ctx = this.ctx;
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
    }
    return buffer;
  }

  // ==================== BGM CROSSFADER ====================
  playBgm(mode) {
    if (this.muted) return;
    const target = mode === 'romantic' ? this.romanticAudio : mode === 'music' ? this.musicAudio : null;
    const targetVol = mode === 'romantic' ? 0.36 : 0.38;

    [this.romanticAudio, this.musicAudio].forEach((el) => {
      if (!el || el === target) return;
      this._fadeAudio(el, 0, 550, () => {
        el.pause();
      });
    });

    if (!target) {
      this.activeBgm = null;
      return;
    }

    this.activeBgm = target;
    target.muted = this.muted;
    if (target.paused) {
      target.volume = 0;
      target.play().then(() => {
        this._fadeAudio(target, targetVol, 900);
      }).catch(() => {});
    } else {
      this._fadeAudio(target, targetVol, 600);
    }
  }

  duckBgm(ms = 1400) {
    if (!this.activeBgm || this.activeBgm.paused) return;
    const el = this.activeBgm;
    const orig = el === this.romanticAudio ? 0.36 : 0.38;
    this._fadeAudio(el, 0.12, 220);
    clearTimeout(this.bgmFadeTimer);
    this.bgmFadeTimer = setTimeout(() => {
      if (this.activeBgm === el && !el.paused) {
        this._fadeAudio(el, orig, 800);
      }
    }, ms);
  }

  _fadeAudio(audioEl, toVol, durationMs, onDone) {
    if (!audioEl) return;
    const fromVol = audioEl.volume;
    const steps = 16;
    const stepMs = Math.max(16, durationMs / steps);
    let step = 0;
    clearInterval(audioEl._fadeInt);
    audioEl._fadeInt = setInterval(() => {
      step++;
      const t = step / steps;
      audioEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * t));
      if (step >= steps) {
        clearInterval(audioEl._fadeInt);
        if (onDone) onDone();
      }
    }, stepMs);
  }

  // ==================== PROCEDURAL SFX SUITE ====================
  tap() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.045);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  sparkle(customIdx) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const idx = typeof customIdx === 'number' ? customIdx % this.pentatonic.length : (this.sparkleStep++ % this.pentatonic.length);
    const freq = this.pentatonic[idx];
    const now = ctx.currentTime;

    [1, 2].forEach((mult, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * mult, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(i === 0 ? 0.11 : 0.035, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 0.55 : 0.32));
      osc.connect(gain);
      gain.connect(this.compressor);
      osc.start(now);
      osc.stop(now + 0.58);
    });
  }

  chimeReveal() {
    if (this.muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      setTimeout(() => {
        const ctx = this.ensureContext();
        if (!ctx || this.muted) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
        osc.connect(gain);
        gain.connect(this.compressor);
        osc.start(now);
        osc.stop(now + 0.78);
      }, i * 85);
    });
  }

  candleLight(index = 0) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Crisp match strike crackle
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.Q.setValueAtTime(1.6, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.compressor);
      noise.start(now);
      noise.stop(now + 0.16);
    }

    // 2. Warm ascending ignition chime
    const freqs = [587.33, 698.46, 880.0];
    const f = freqs[index % freqs.length];
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f * 0.85, now + 0.03);
    osc.frequency.exponentialRampToValueAtTime(f, now + 0.1);
    g.gain.setValueAtTime(0.001, now + 0.03);
    g.gain.linearRampToValueAtTime(0.11, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now + 0.03);
    osc.stop(now + 0.48);
  }

  blowWind() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.65);
    filter.Q.setValueAtTime(0.9, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.36, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    noise.start(now);
    noise.stop(now + 0.75);

    // Soft wish-granted shimmer
    setTimeout(() => this.sparkle(5), 320);
  }

  cakeSlice() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Blade glide shimmer
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2800, now);
      filter.frequency.exponentialRampToValueAtTime(650, now + 0.24);
      filter.Q.setValueAtTime(2.4, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.28, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      noise.connect(filter);
      filter.connect(g);
      g.connect(this.compressor);
      noise.start(now);
      noise.stop(now + 0.28);
    }

    // Soft plush sponge thud
    const osc = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
    g2.gain.setValueAtTime(0.001, now + 0.06);
    g2.gain.linearRampToValueAtTime(0.22, now + 0.08);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(g2);
    g2.connect(this.compressor);
    osc.start(now + 0.06);
    osc.stop(now + 0.3);
  }

  fireworkBoom() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Deep celebratory thump
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.34);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.45);

    // Crackle burst
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1100, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.24, now + 0.02);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.compressor);
      noise.start(now);
      noise.stop(now + 0.48);
    }
  }

  celebrationBurst() {
    if (this.muted) return;
    this.duckBgm(3200);
    this.fireworkBoom();
    setTimeout(() => this.fireworkBoom(), 260);
    setTimeout(() => this.chimeReveal(), 180);

    // Layer short burst of fireworks.mp3 cleanly without infinite harsh loop
    if (this.fireworksAudio) {
      try {
        this.fireworksAudio.loop = false;
        this.fireworksAudio.currentTime = 0;
        this.fireworksAudio.volume = 0.34;
        this.fireworksAudio.play().catch(() => {});
        clearTimeout(this._fwStopTimer);
        this._fwStopTimer = setTimeout(() => {
          this._fadeAudio(this.fireworksAudio, 0, 900, () => {
            this.fireworksAudio.pause();
            this.fireworksAudio.currentTime = 0;
          });
        }, 4200);
      } catch (e) {}
    }
  }

  waxCrack() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Crisp wax fracture click
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1650, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.055);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.085);

    // Tactile parchment paper unfold rustle + swipe layer
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now + 0.06);
      filter.frequency.linearRampToValueAtTime(2200, now + 0.35);
      filter.Q.setValueAtTime(1.2, now + 0.06);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now + 0.05);
      nGain.gain.linearRampToValueAtTime(0.22, now + 0.14);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.compressor);
      noise.start(now + 0.05);
      noise.stop(now + 0.55);
    }

    if (this.swipeAudio) {
      try {
        this.swipeAudio.currentTime = 0;
        this.swipeAudio.volume = 0.42;
        this.swipeAudio.play().catch(() => {});
      } catch (e) {}
    }

    setTimeout(() => this.chimeReveal(), 240);
  }

  hugWarmth() {
    if (this.muted) return;
    const chord = [261.63, 329.63, 392.0, 493.88, 587.33];
    chord.forEach((f, i) => {
      setTimeout(() => {
        const ctx = this.ensureContext();
        if (!ctx || this.muted) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.085, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
        osc.connect(g);
        g.connect(this.compressor);
        osc.start(now);
        osc.stop(now + 1.0);
      }, i * 55);
    });
  }

  photoWhoosh() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1450, now + 0.14);
    filter.Q.setValueAtTime(1.5, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    noise.connect(filter);
    filter.connect(g);
    g.connect(this.compressor);
    noise.start(now);
    noise.stop(now + 0.21);
  }

  shutterClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    [0, 0.032].forEach((offset, i) => {
      const now = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(i === 0 ? 1900 : 1400, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.018);
      g.gain.setValueAtTime(0.07, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
      osc.connect(g);
      g.connect(this.compressor);
      osc.start(now);
      osc.stop(now + 0.025);
    });
  }

  vinylDrop() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.09);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  // Optional Web Audio Analyser attachment for live EQ bars
  bindTrackAnalyser(index) {
    if (this.trackSourcesBound[index]) return this.trackAnalysers[index];
    const audioEl = this.tracks[index];
    const ctx = this.ensureContext();
    if (!audioEl || !ctx) return null;

    try {
      const src = ctx.createMediaElementSource(audioEl);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      src.connect(analyser);
      analyser.connect(ctx.destination);
      this.trackAnalysers[index] = analyser;
      this.trackSourcesBound[index] = true;
      return analyser;
    } catch (e) {
      // Safe fallback when served over restricted origin/file://
      this.trackSourcesBound[index] = true;
      this.trackAnalysers[index] = null;
      return null;
    }
  }
}

window.SFX = new SoundEngine();
