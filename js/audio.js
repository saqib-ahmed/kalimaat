// Kalimaat sounds: soft synthesized effects only. No speech, no music.
const Sound = (() => {
  let ctx = null, on = true;
  function ac() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } } if (ctx && ctx.state === 'suspended') ctx.resume(); return ctx; }
  function tone(f0, f1, dur, type = 'sine', vol = 0.18, delay = 0) {
    const c = ac(); if (!c || !on) return; const t = c.currentTime + delay; const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur = 0.4, f0 = 400, f1 = 3000, vol = 0.08) {
    const c = ac(); if (!c || !on) return; const t = c.currentTime; const b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = c.createBufferSource(); s.buffer = b; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = c.createGain(); g.gain.value = vol; s.connect(f).connect(g).connect(c.destination); s.start(t);
  }
  const N = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G6: 1568 };
  return {
    unlock: ac, set on(v) { on = v; }, get on() { return on; },
    tap: () => tone(620, 900, 0.08, 'sine', 0.1),
    pop: () => { tone(900, 300, 0.12, 'sine', 0.2); tone(1400, 700, 0.06, 'triangle', 0.08); },
    good: () => { tone(N.C6, 0, 0.18, 'triangle', 0.16); tone(N.E6, 0, 0.22, 'triangle', 0.16, 0.09); tone(N.G6, 0, 0.3, 'triangle', 0.14, 0.18); },
    soft: () => tone(330, 220, 0.22, 'sine', 0.14),
    flip: () => tone(500, 700, 0.05, 'square', 0.04),
    whoosh: () => noise(0.45, 300, 2600, 0.06),
    plant: () => [N.C5, N.D5, N.E5, N.G5, N.A5, N.C6].forEach((f, i) => tone(f, 0, 0.25, 'triangle', 0.12, i * 0.08)),
    win: () => { [N.C5, N.E5, N.G5, N.C6, N.E6, N.G6].forEach((f, i) => tone(f, 0, 0.35, 'triangle', 0.13, i * 0.1)); setTimeout(() => noise(0.6, 2000, 6000, 0.04), 600); },
    hop: () => tone(300, 600, 0.12, 'sine', 0.15),
    splash: () => noise(0.5, 1500, 300, 0.1)
  };
})();
