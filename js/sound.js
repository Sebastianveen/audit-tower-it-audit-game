"use strict";
/* All sounds are made here, no files. sfx.name() plays one. Music is a soft loop that is off until asked for. */
const SFX = {};
{
  let AC = null,
    out = null,
    noise = null,
    mus = null;
  function on() {
    if (!AC) {
      try {
        AC = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return null;
      }
      out = AC.createDynamicsCompressor();
      out.threshold.value = -14;
      out.ratio.value = 5;
      const v = AC.createGain();
      v.gain.value = 1;
      out.connect(v).connect(AC.destination);
      const b = AC.createBuffer(1, AC.sampleRate * 0.6, AC.sampleRate),
        d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noise = b;
    }
    if (AC.state === "suspended") AC.resume().catch(() => {});
    return AC;
  }
  const ok = () => G.S.sound && on();
  /* one note: frequency, start, length, shape, loudness, slide-to */
  function n(f, at = 0, len = 0.15, type = "triangle", vol = 0.16, to = 0) {
    if (!AC) return;
    const t = AC.currentTime + at,
      o = AC.createOscillator(),
      g = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + len + 0.03);
  }
  function hiss(at = 0, len = 0.12, vol = 0.2, f = 1200, q = 0.8, to = 0, kind = "bandpass") {
    if (!AC) return;
    const t = AC.currentTime + at,
      s = AC.createBufferSource(),
      b = AC.createBiquadFilter(),
      g = AC.createGain();
    s.buffer = noise;
    s.loop = true;
    b.type = kind;
    b.frequency.setValueAtTime(f, t);
    if (to) b.frequency.exponentialRampToValueAtTime(to, t + len);
    b.Q.value = q;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(b).connect(g).connect(out);
    s.start(t, Math.random() * 0.3);
    s.stop(t + len + 0.02);
  }
  const D = {
    tap() {
      n(520, 0, 0.05, "sine", 0.09, 640);
    },
    pick() {
      n(440, 0, 0.06, "triangle", 0.1, 560);
    },
    step() {
      hiss(0, 0.045, 0.05, 420, 1.2);
    },
    open() {
      hiss(0, 0.16, 0.08, 900, 0.6, 2600);
      n(392, 0.02, 0.12, "triangle", 0.07, 523);
    },
    good() {
      n(659, 0, 0.11);
      n(880, 0.08, 0.2);
    },
    bad() {
      n(233, 0, 0.17, "sawtooth", 0.07, 165);
      n(175, 0.1, 0.22, "triangle", 0.12, 130);
    },
    light() {
      n(740, 0, 0.12, "square", 0.05, 500);
      hiss(0.03, 0.09, 0.13, 2400, 1);
    },
    swing() {
      hiss(0, 0.2, 0.16, 500, 0.7, 2400);
    },
    slam() {
      n(150, 0, 0.26, "sine", 0.5, 48);
      hiss(0, 0.16, 0.4, 700, 0.5, 180);
      n(98, 0.02, 0.3, "triangle", 0.24, 55);
      hiss(0.05, 0.12, 0.12, 3200, 0.6);
    },
    hurt() {
      n(330, 0, 0.1, "square", 0.09, 170);
      hiss(0, 0.14, 0.24, 500, 0.6, 160);
      n(120, 0.03, 0.2, "sine", 0.3, 60);
    },
    block() {
      n(1200, 0, 0.18, "triangle", 0.13, 900);
      n(1800, 0.02, 0.26, "sine", 0.08);
      hiss(0, 0.05, 0.16, 4200, 2);
    },
    coin(i = 0) {
      const k = 1 + i * 0.03;
      n(1865 * k, 0, 0.05, "triangle", 0.09);
      n(1480 * k, 0.045, 0.05, "triangle", 0.09);
      n(2217 * k, 0.09, 0.2, "triangle", 0.08);
      hiss(0, 0.05, 0.03, 6500, 3);
    },
    combo(k = 3) {
      const b = [523, 587, 659, 698, 784, 880][Math.min(5, k - 3)] || 523;
      n(b, 0, 0.08);
      n(b * 1.25, 0.07, 0.08);
      n(b * 1.5, 0.14, 0.2);
    },
    light_on() {
      hiss(0, 0.03, 0.12, 3000, 3);
      n(100, 0.01, 0.4, "sawtooth", 0.022);
      n(1568, 0.05, 0.3, "sine", 0.05);
    },
    ding() {
      n(1047, 0, 0.5, "sine", 0.13);
      n(1568, 0.02, 0.6, "sine", 0.07);
    },
    lift() {
      n(90, 0, 0.9, "sawtooth", 0.03, 150);
      n(180, 0, 0.9, "triangle", 0.04, 300);
    },
    door() {
      hiss(0, 0.35, 0.1, 300, 0.6, 900);
      n(70, 0, 0.3, "sine", 0.2, 55);
    },
    star(i = 0) {
      const b = [784, 988, 1319][i % 3];
      n(b, 0, 0.12);
      n(b * 1.5, 0.07, 0.4, "sine", 0.12);
      hiss(0, 0.25, 0.04, 6000, 0.6);
    },
    win() {
      [523, 659, 784, 1047].forEach((f, i) => n(f, i * 0.1, 0.22, "triangle", 0.17));
      [523, 659, 784, 1047, 1319].forEach((f) => n(f, 0.45, 0.9, "triangle", 0.07));
      hiss(0.45, 0.5, 0.05, 7000, 0.4);
    },
    lose() {
      [392, 349, 311, 262].forEach((f, i) => n(f, i * 0.16, 0.26, "triangle", 0.13));
      n(131, 0.64, 0.6, "sine", 0.2, 98);
    },
    roar() {
      n(110, 0, 0.7, "sawtooth", 0.14, 62);
      n(83, 0.04, 0.7, "square", 0.08, 48);
      hiss(0, 0.6, 0.16, 300, 0.5, 120);
    },
    boss() {
      n(73, 0, 1.3, "sawtooth", 0.13);
      n(110, 0, 1.3, "sawtooth", 0.09);
      n(78, 0.5, 1, "square", 0.07);
      hiss(0.1, 1, 0.1, 200, 0.6, 90);
      [0, 0.32, 0.64].forEach((t) => n(55, t, 0.3, "sine", 0.5, 38));
    },
    snip() {
      hiss(0, 0.04, 0.3, 5200, 2);
      n(2400, 0, 0.04, "square", 0.06, 900);
    },
    boom() {
      n(90, 0, 0.6, "sine", 0.55, 28);
      hiss(0, 0.5, 0.45, 900, 0.4, 90);
    },
    flip() {
      hiss(0, 0.14, 0.1, 1500, 0.8, 3800);
      n(587, 0.06, 0.12, "sine", 0.08, 784);
    },
    tick() {
      n(1100, 0, 0.03, "square", 0.04);
    },
    type() {
      n(700 + Math.random() * 250, 0, 0.028, "square", 0.018);
    },
    level() {
      [659, 784, 988, 1319].forEach((f, i) => n(f, i * 0.075, 0.3, "square", 0.05));
      n(1976, 0.3, 0.7, "sine", 0.07);
    },
    belt() {
      n(196, 0, 0.05, "square", 0.03);
    },
    spawn() {
      n(180, 0, 0.22, "sawtooth", 0.06, 420);
      hiss(0, 0.2, 0.08, 700, 0.6, 2200);
    },
  };
  for (const k in D)
    SFX[k] = (...a) => {
      if (!ok()) return;
      try {
        D[k](...a);
      } catch (e) {}
    };
  /* music: slow chords and a few plucked notes, in a scale that cannot clash */
  const KEYS = { f: [261.6, 1], d1: [293.7, 1], d2: [220, 0], d3: [329.6, 1], d4: [246.9, 0], d5: [207.7, 0], x: [293.7, 1] };
  function bar() {
    if (!mus || !AC) return;
    const [root, maj] = KEYS[mus.z] || KEYS.f,
      pen = maj ? [0, 2, 4, 7, 9] : [0, 3, 5, 7, 10],
      prog = maj ? [0, 9, 5, 7] : [0, 8, 3, 10],
      c = prog[mus.b % 4],
      r = (root / 2) * Math.pow(2, c / 12),
      third = maj ? (c === 9 ? 3 : 4) : c === 8 || c === 3 || c === 10 ? 4 : 3,
      T = AC.currentTime,
      v = mus.v;
    const pad = (f, l) => {
      const o = AC.createOscillator(),
        g = AC.createGain(),
        q = AC.createBiquadFilter();
      o.type = "triangle";
      o.frequency.value = f;
      q.type = "lowpass";
      q.frequency.value = 900;
      g.gain.setValueAtTime(0.0001, T);
      g.gain.linearRampToValueAtTime(l, T + 1.2);
      g.gain.linearRampToValueAtTime(0.0001, T + 4.3);
      o.connect(q).connect(g).connect(v);
      o.start(T);
      o.stop(T + 4.4);
    };
    pad(r, 0.05);
    pad(r * Math.pow(2, third / 12), 0.032);
    pad(r * Math.pow(2, 7 / 12), 0.032);
    pad(r / 2, 0.045);
    for (let i = 0; i < 8; i++)
      if (Math.random() < 0.52) {
        const d = pen[(Math.random() * 5) | 0] + (Math.random() < 0.35 ? 12 : 0),
          t = T + i * 0.5 + (i % 2 ? 0.03 : 0),
          o = AC.createOscillator(),
          g = AC.createGain();
        o.type = "sine";
        o.frequency.value = root * Math.pow(2, d / 12);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.055, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
        o.connect(g).connect(v);
        o.start(t);
        o.stop(t + 1.2);
      }
    mus.b++;
    mus.t = setTimeout(bar, 4000);
  }
  SFX.music = (z = "f") => {
    if (!G.S.music) {
      SFX.stop();
      return;
    }
    if (!on()) return;
    if (mus) {
      mus.z = z;
      return;
    }
    const v = AC.createGain();
    v.gain.value = 0.55;
    v.connect(out);
    mus = { z, b: 0, v, t: 0 };
    bar();
  };
  SFX.stop = () => {
    if (!mus) return;
    clearTimeout(mus.t);
    const v = mus.v;
    mus = null;
    try {
      v.gain.linearRampToValueAtTime(0.0001, AC.currentTime + 0.6);
      setTimeout(() => v.disconnect(), 900);
    } catch (e) {}
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      SFX.stop();
      AC?.suspend?.();
    }
  });
}
