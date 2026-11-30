/* Web Audio API Sound Effects Synthesizer — Zero external files, WCAG SC 1.4.2 compliant */
(function (global) {
  'use strict';

  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, gainVal, startDelay) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + (startDelay || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  global.TH4Audio = {
    setMuted(isMuted) {
      muted = Boolean(isMuted);
    },
    isMuted() {
      return muted;
    },
    click() {
      playTone(540, 0.06, 'triangle', 0.09, 0);
    },
    keyPress() {
      playTone(680, 0.04, 'sine', 0.06, 0);
    },
    correct() {
      playTone(523.25, 0.12, 'triangle', 0.14, 0);
      playTone(659.25, 0.14, 'triangle', 0.14, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.16, 0.18);
    },
    wrong() {
      playTone(290, 0.14, 'sine', 0.12, 0);
      playTone(230, 0.18, 'sine', 0.11, 0.11);
    },
    unlock() {
      playTone(523.25, 0.11, 'triangle', 0.14, 0);
      playTone(659.25, 0.11, 'triangle', 0.14, 0.09);
      playTone(783.99, 0.12, 'triangle', 0.15, 0.18);
      playTone(1046.5, 0.28, 'triangle', 0.16, 0.28);
    },
    step() {
      playTone(360, 0.05, 'sine', 0.06, 0);
      playTone(440, 0.06, 'sine', 0.06, 0.07);
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.11, 0.22, 0.33, 0.48, 0.58];
      const durs  = [0.12, 0.12, 0.12, 0.18, 0.12, 0.42];
      notes.forEach((f, i) => playTone(f, durs[i], 'triangle', 0.15, times[i]));
    }
  };
})(window);
