"use strict";
/* Drawing kit: colours, cel shading, and the people of Duskmere Tower.
   Units: a person is about 100 units tall, feet at y=0, y goes up as a negative number. */
/* adds members to a shared object and keeps getters alive */
const EXPOSE = (t, o) => Object.defineProperties(t, Object.getOwnPropertyDescriptors(o));
const ART = {};
{
  const TAU = Math.PI * 2,
    INK = "#24102d",
    { sin, cos, abs, max, min, PI, random, floor } = Math;
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
    lerp = (a, b, k) => a + (b - a) * k;
  const rgbC = new Map();
  const rgb = (h) => {
    let v = rgbC.get(h);
    if (!v) {
      v =
        h[0] === "#"
          ? [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
          : h
              .match(/[\d.]+/g)
              .slice(0, 3)
              .map(Number);
      rgbC.set(h, v);
    }
    return v;
  };
  const mixC = new Map();
  const mix = (a, b, k) => {
    const q = a + b + k;
    let v = mixC.get(q);
    if (!v) {
      const x = rgb(a),
        y = rgb(b);
      v =
        "#" +
        x
          .map((n, i) =>
            Math.round(lerp(n, y[i], k))
              .toString(16)
              .padStart(2, "0"),
          )
          .join("");
      mixC.set(q, v);
    }
    return v;
  };
  const dk = (h, k = 0.34) => mix(h, "#2b0f45", k),
    lt = (h, k = 0.35) => mix(h, "#fff3d2", k);
  const alpha = (h, a) => {
    const v = rgb(h);
    return `rgba(${v[0]},${v[1]},${v[2]},${a})`;
  };

  /* paths are written as SVG strings and kept, so a frame only draws */
  const pc = new Map(),
    cc = new Map();
  const path = (s) => {
    let p = pc.get(s);
    if (!p) {
      p = new Path2D(s);
      pc.set(s, p);
    }
    return p;
  };
  const cres = (s, x, y) => {
    const k = x + "," + y + s;
    let q = cc.get(k);
    if (!q) {
      q = new Path2D();
      q.rect(-600, -600, 1200, 1200);
      q.addPath(path(s), new DOMMatrix([1, 0, 0, 1, x, y]));
      cc.set(k, q);
    }
    return q;
  };
  /* fill a shape with a shadow on its lower right and light on its upper left, then ink the edge */
  function F(c, s, col, o) {
    const { sh = 0.36, hi = 0.34, dx = -7, dy = -6, lw = 3, ink = INK } = o || {},
      p = path(s);
    c.fillStyle = col;
    c.fill(p);
    if (sh || hi) {
      c.save();
      c.clip(p);
      if (sh) {
        c.fillStyle = dk(col, sh);
        c.fill(cres(s, dx, dy), "evenodd");
      }
      if (hi) {
        c.fillStyle = lt(col, hi);
        c.fill(cres(s, -dx * 0.42, -dy * 0.5), "evenodd");
      }
      c.restore();
    }
    if (lw) {
      c.lineWidth = lw;
      c.strokeStyle = ink;
      c.lineJoin = "round";
      c.lineCap = "round";
      c.stroke(p);
    }
  }
  /* flat fill, no ink */
  const G = (c, s, col) => {
    c.fillStyle = col;
    c.fill(path(s));
  };
  const L = (c, s, col = INK, w = 3) => {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke(path(s));
  };
  /* a thick inked line: arms, legs, cables, worms */
  const T = (c, s, col, w, ink = 3) => {
    L(c, s, INK, w + ink * 2);
    L(c, s, col, w);
  };
  const at = (c, x, y, r, sx, fn, sy) => {
    c.save();
    c.translate(x, y);
    if (r) c.rotate(r);
    if (sx !== 1 || sy) c.scale(sx, sy ?? sx);
    fn();
    c.restore();
  };
  const circ = (r) => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`;
  const ell = (a, b) => `M${-a} 0A${a} ${b} 0 1 0 ${a} 0A${a} ${b} 0 1 0 ${-a} 0Z`;
  const rr = (x, y, w, h, r) =>
    `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  const hash = (n) => {
    let x = sin(n * 127.1 + 31.7) * 43758.5453;
    return x - floor(x);
  };
  /* a soft glow, kept as a small picture and stretched */
  const gl = new Map();
  function glow(c, x, y, r, col, a = 1) {
    let g = gl.get(col);
    if (!g) {
      g = document.createElement("canvas");
      g.width = g.height = 128;
      const k = g.getContext("2d"),
        h = k.createRadialGradient(64, 64, 0, 64, 64, 64);
      h.addColorStop(0, alpha(col, 1));
      h.addColorStop(0.35, alpha(col, 0.42));
      h.addColorStop(0.7, alpha(col, 0.1));
      h.addColorStop(1, alpha(col, 0));
      k.fillStyle = h;
      k.fillRect(0, 0, 128, 128);
      gl.set(col, g);
    }
    const o = c.globalAlpha;
    c.globalAlpha = o * a;
    c.drawImage(g, x - r, y - r, r * 2, r * 2);
    c.globalAlpha = o;
  }
  const shadow = (c, x, y, w, a = 0.32) => {
    c.fillStyle = `rgba(20,5,35,${a})`;
    c.beginPath();
    c.ellipse(x, y, w, w * 0.17, 0, 0, TAU);
    c.fill();
  };
  /* two bones: returns elbow and hand */
  function ik(x, y, tx, ty, a, b, bend) {
    const dx = tx - x,
      dy = ty - y,
      d = clamp(Math.hypot(dx, dy), 0.5, a + b - 0.01),
      A = Math.atan2(dy, dx),
      k = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)) * bend;
    return [x + cos(A + k) * a, y + sin(A + k) * a, x + cos(A) * d, y + sin(A) * d];
  }
  const blink = (t, s = 0) => {
    const k = (t + s * 1.7) % (3.2 + (s % 2));
    return k < 0.13 ? abs(k - 0.065) / 0.065 : 1;
  };

  /* ---------- people ---------- */
  const HAIR = {
    adam: {
      f: "M-20 3C-27 -15 -17 -29 2 -28C21 -29 27 -13 21 -1C19 -6 17 -11 11 -13C4 -8 -7 -8 -13 -11C-15 -5 -15 0 -16 5Q-19 7 -20 3Z",
      x: "M-2 -27C-1 -34 6 -36 10 -34C6 -33 6 -30 8 -27Z",
    },
    bob: {
      b: "M-22 -4C-24 -28 22 -30 23 -4C24 8 22 16 17 18H-17C-23 16 -23 6 -22 -4Z",
      f: "M-21 6C-26 -16 -16 -28 2 -28C22 -28 26 -12 21 3C19 -4 18 -9 14 -13C6 -9 -4 -10 -10 -15C-15 -9 -16 0 -16 8Q-20 10 -21 6Z",
    },
    buzz: { f: "M-20 -1C-22 -16 -14 -25 1 -25C17 -25 23 -14 20 -3C17 -12 12 -15 1 -15C-10 -15 -16 -11 -18 -1Z" },
    bun: {
      b: "M-8 -27A11 10 0 1 0 -8 -27.1ZM-21 -2C-20 10 -16 14 -14 14L-14 -10Z",
      f: "M-20 4C-26 -16 -14 -28 2 -28C20 -28 26 -13 21 0C18 -7 14 -13 4 -16C-4 -14 -13 -9 -16 5Q-19 8 -20 4Z",
    },
    long: {
      b: "M-23 -2C-26 -30 24 -30 24 -4C25 10 24 24 20 30H-19C-25 22 -24 8 -23 -2Z",
      f: "M-20 6C-25 -16 -15 -28 2 -28C22 -28 25 -13 21 2L19 -8H-13L-16 7Q-19 9 -20 6Z",
    },
    curl: {
      b: "M-24 -4C-30 -14 -22 -24 -16 -25C-12 -34 4 -36 8 -30C18 -34 28 -24 25 -15C32 -8 28 6 22 10C22 18 14 20 12 16H-14C-20 22 -28 14 -25 6C-30 2 -28 -2 -24 -4Z",
      f: "M-19 0C-25 -8 -18 -18 -13 -18C-10 -27 2 -28 7 -23C15 -26 24 -17 20 -6C17 -12 12 -12 8 -14C3 -9 -5 -11 -8 -13C-12 -9 -14 -4 -15 2Q-18 3 -19 0Z",
    },
    pony: {
      b: "M-17 -14C-34 -20 -38 2 -30 14C-28 4 -22 2 -18 0Z",
      f: "M-20 4C-26 -16 -15 -28 2 -28C21 -28 26 -12 21 0C18 -8 13 -12 7 -13C0 -14 -9 -12 -13 -8C-15 -3 -15 1 -16 5Q-19 7 -20 4Z",
    },
    messy: {
      f: "M-20 4C-28 -8 -22 -20 -16 -22L-18 -28L-9 -26C-6 -32 2 -30 4 -28L10 -33L13 -26C22 -25 26 -12 21 0C19 -6 17 -9 12 -11L8 -7L3 -12L-3 -7L-8 -12L-13 -6C-14 -2 -15 2 -16 5Q-19 7 -20 4Z",
    },
    side: {
      f: "M-20 3C-25 -15 -14 -27 3 -27C22 -28 25 -12 21 -2C19 -9 15 -13 8 -14C-2 -16 -10 -14 -15 -10C-15 -4 -15 0 -16 4Q-19 6 -20 3Z",
    },
    bald: { f: "M-20 3C-22 -3 -21 -7 -19 -9C-17 -4 -16 0 -16 4Q-19 6 -20 3Z" },
  };
  const LOOKS = {
    adam: {
      skin: "#f3b98d",
      hair: "#3a1a48",
      h: "adam",
      suit: "#ff6a4d",
      shirt: "#fffaf0",
      tie: "#3a1a48",
      glass: "#24102d",
      name: "Adam",
    },
    sarah: {
      skin: "#f6c9a4",
      hair: "#c9a26a",
      h: "bob",
      suit: "#1f9c9c",
      shirt: "#fffaf0",
      name: "Sarah Mitchell",
      role: "Head of Internal Audit",
    },
    daniel: {
      skin: "#8a5636",
      hair: "#1f1420",
      h: "buzz",
      suit: "#34498f",
      shirt: "#ffffff",
      tie: "#ffcf4a",
      beard: "#1f1420",
      name: "Daniel Okafor",
      role: "Audit manager",
    },
    claire: {
      skin: "#f7cdb0",
      hair: "#b3412b",
      h: "bun",
      suit: "#7b3b86",
      shirt: "#ffe6f0",
      name: "Claire Bennett",
      role: "Chief information officer",
    },
    helen: {
      skin: "#f2c79f",
      hair: "#22182c",
      h: "long",
      suit: "#2d2942",
      shirt: "#ffffff",
      name: "Helen Park",
      role: "Audit committee chair",
    },
    marcus: {
      skin: "#e2a878",
      hair: "#1d1a26",
      h: "side",
      suit: "#2b2f45",
      shirt: "#565d80",
      beard: "#1d1a26",
      glass: "#e8ecf8",
      name: "Marcus Lee",
      role: "Chief information security officer",
    },
    tom: {
      skin: "#f3bf95",
      hair: "#7a4a2a",
      h: "messy",
      suit: "#5f8f4a",
      shirt: "#e9f3d8",
      name: "Tom Becker",
      role: "Database administrator",
    },
    emily: { skin: "#f8cfae", hair: "#f0c552", h: "pony", suit: "#f0a93a", shirt: "#ffffff", name: "Emily", role: "Finance" },
    lucas: {
      skin: "#f1c39c",
      hair: "#8c5b33",
      h: "side",
      suit: "#c79a62",
      shirt: "#ffffff",
      tie: "#7a2b2b",
      stache: "#8c5b33",
      name: "Lucas Moreau",
      role: "Head of Credit Operations",
    },
    ana: { skin: "#c98a5e", hair: "#3a2116", h: "curl", suit: "#e5693f", shirt: "#fff0df", name: "Ana Costa", role: "Vendor manager" },
    omar: {
      skin: "#c68f63",
      hair: "#1c1620",
      h: "buzz",
      suit: "#4b8fd0",
      shirt: "#ffffff",
      beard: "#1c1620",
      name: "Omar",
      role: "Network engineer",
    },
    elena: {
      skin: "#f4c6a0",
      hair: "#5b2d55",
      h: "bob",
      suit: "#d34a78",
      shirt: "#ffffff",
      glass: "#24102d",
      name: "Elena",
      role: "Security analyst",
    },
    g1: { skin: "#eebd93", hair: "#8f8aa0", h: "bald", suit: "#6d6690", shirt: "#e9e6f5", stache: "#8f8aa0", name: "Manager", role: "" },
    g2: { skin: "#a86f48", hair: "#20141c", h: "bun", suit: "#3f8f86", shirt: "#fff3e0", glass: "#24102d", name: "Manager", role: "" },
    g3: { skin: "#f6cba6", hair: "#d98a3d", h: "messy", suit: "#3d4458", shirt: "#8fe0c0", name: "Developer", role: "" },
  };
  const SUITS = {
    coral: "#ff6a4d",
    navy: "#33498f",
    teal: "#1f9c9c",
    plum: "#7b3b86",
    char: "#4a4660",
    gold: "#f0b429",
    rose: "#f0709c",
    mint: "#4fc79a",
  };

  function hat(c, k, t) {
    if (k === "cap") {
      F(c, "M-19 -12C-19 -30 20 -32 20 -12Z", "#3f7fd6", { dx: -4, dy: -4 });
      F(c, "M8 -14C20 -18 34 -13 35 -8C26 -10 16 -10 8 -10Z", "#2f62ad", { sh: 0, hi: 0 });
    }
    if (k === "hard") {
      F(c, "M-21 -11C-22 -34 22 -34 22 -11Z", "#ffc233", { dx: -5, dy: -4 });
      F(c, "M-24 -12H30Q31 -7 26 -7H-22Q-26 -8 -24 -12Z", "#ffd35e", { sh: 0.2 });
      G(c, "M-3 -30H5V-12H-3Z", "#ffdf85");
    }
    if (k === "fedora") {
      F(c, "M-15 -14C-18 -34 -4 -35 0 -31C6 -36 20 -33 16 -14Z", "#6b4a35", { dx: -4, dy: -4 });
      G(c, "M-15.500 -19H16.500V-14H-15.500Z", "#ff6a4d");
      F(c, "M-28 -12C-12 -20 14 -20 31 -12C24 -6 -20 -6 -28 -12Z", "#7d5840", { sh: 0.3 });
    }
    if (k === "crown") F(c, "M-18 -12L-21 -32L-9 -23L1 -37L11 -23L23 -32L20 -12Z", "#ffcf4a", { dx: -4, dy: -4 });
    if (k === "party") {
      F(c, "M-13 -15L3 -48L18 -15Z", "#ff6fb0", { dx: -5, dy: -3 });
      L(c, "M-8 -26L10 -20M-2 -36L9 -31", "#ffe07a", 4);
      at(c, 3, -49, t * 2, 1, () => F(c, "M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z", "#ffe07a", { sh: 0, hi: 0, lw: 2 }));
    }
    if (k === "phones") {
      L(c, "M-19 -4C-24 -36 26 -36 21 -4", INK, 9);
      L(c, "M-19 -4C-24 -36 26 -36 21 -4", "#ff6a4d", 4);
      F(c, rr(-26, -10, 11, 17, 5), "#ff6a4d", { dx: -3, dy: -2 });
    }
    if (k === "grad") {
      F(c, "M-16 -13C-16 -22 18 -22 18 -13V-8H-16Z", "#2d2942", { sh: 0.2 });
      F(c, "M-29 -23L2 -34L33 -23L2 -12Z", "#3f3a5e", { dx: -3, dy: -3 });
      L(c, `M2 -23C14 -22 25 -20 27 -12`, "#ffcf4a", 2.6);
      at(c, 27, -10, sin(t * 2) * 0.2, 1, () => G(c, "M-3 0H3L4 9H-4Z", "#ffcf4a"));
    }
    if (k === "det") {
      F(c, "M-19 -10C-22 -34 22 -36 21 -10C8 -15 -8 -15 -19 -10Z", "#a5743f", { dx: -4, dy: -4 });
      L(c, "M-14 -26L14 -14M-4 -31L18 -20M14 -27L-12 -14", "#7d5328", 2);
      F(c, "M-20 -12C-32 -10 -33 -3 -30 0C-24 -4 -20 -6 -15 -7Z", "#8f6233", { sh: 0, hi: 0 });
      F(c, "M20 -12C32 -10 34 -4 32 -1C26 -5 20 -7 14 -8Z", "#8f6233", { sh: 0, hi: 0 });
    }
  }
  /* head at 0,0, looking right */
  function head(c, k, o) {
    const { t = 0, mood = "idle", lx = 0, ly = 0, talk = 0, hatK } = o,
      H = HAIR[k.h] || HAIR.adam,
      b = blink(t, k.name.length);
    if (H.b) F(c, H.b, k.hair, { hi: 0.12, dx: -5, dy: -5 });
    F(c, "M-22 1A5 6 0 1 0 -14 1Z", k.skin, { sh: 0, hi: 0, lw: 2.6 });
    F(c, "M-17 -8C-17 -22 19 -23 20 -6C21 8 14 20 4 20C-8 20 -17 8 -17 -8Z", k.skin, { sh: 0.17, hi: 0.25, dx: -5, dy: -4 });
    G(c, `M${-6 + lx} 7a4.500 3 0 1 0 -9 0a4.500 3 0 1 0 9 0Z`, alpha("#ff5a4d", 0.28));
    G(c, `M${21 + lx} 7a4 3 0 1 0 -7 0a4 3 0 1 0 7 0Z`, alpha("#ff5a4d", 0.28));
    if (k.beard)
      G(c, "M-16.500 2C-16 14 -6 20 4 20C14 20 19 10 19.500 0C16 6 12 6 10 5C6 3 2 4 -2 6C-8 8 -13 7 -16.500 2Z", alpha(k.beard, 0.86));
    const e1 = -4 + lx,
      e2 = 10 + lx,
      ey = -2 + ly;
    if (mood === "hurt") {
      L(c, `M${e1 - 4} ${ey - 4}l7 4l-7 4M${e2 + 4} ${ey - 4}l-7 4l7 4`, INK, 2.8);
    } else if (mood === "happy") {
      L(c, `M${e1 - 4} ${ey + 1}q4 -6 8 0M${e2 - 4} ${ey + 1}q4 -6 8 0`, INK, 2.8);
    } else {
      const h = max(0.6, 4.6 * b) * (mood === "wow" ? 1.3 : 1);
      c.fillStyle = INK;
      for (const x of [e1, e2]) {
        c.beginPath();
        c.ellipse(x, ey, 3.1, h, 0, 0, TAU);
        c.fill();
        if (b > 0.6) {
          c.fillStyle = "#fff";
          c.beginPath();
          c.arc(x - 1, ey - 1.8, 1.1, 0, TAU);
          c.fill();
          c.fillStyle = INK;
        }
      }
    }
    const by = ey - 9,
      br = mood === "focus" ? 2.5 : mood === "hurt" || mood === "worry" ? -2.5 : 0;
    L(c, `M${e1 - 5} ${by - br}L${e1 + 4} ${by + br}M${e2 - 4} ${by + br}L${e2 + 5} ${by - br}`, dk(k.hair, 0.2), 2.6);
    L(c, `M${6 + lx} 3q3.500 2 0.500 4`, dk(k.skin, 0.4), 2);
    if (k.stache)
      F(
        c,
        `M${-3 + lx} 11C${1 + lx} 6 ${5 + lx} 8 ${5 + lx} 9C${6 + lx} 7 ${11 + lx} 6 ${14 + lx} 11C${10 + lx} 13 ${7 + lx} 12 ${5.5 + lx} 11C${3 + lx} 13 0 13 ${-3 + lx} 11Z`,
        k.stache,
        { sh: 0, hi: 0, lw: 1.6 },
      );
    else if (talk) {
      const m = abs(sin(t * 13)) * 4.5 + 1;
      c.fillStyle = "#6b1f2d";
      c.beginPath();
      c.ellipse(5 + lx, 12.5, 4.6, m, 0, 0, TAU);
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 2;
      c.stroke();
    } else if (mood === "happy" || mood === "wow") {
      const s = `M${-2 + lx} 10H${12 + lx}C${12 + lx} 18 ${-2 + lx} 18 ${-2 + lx} 10Z`;
      G(c, s, "#6b1f2d");
      L(c, s, INK, 2.2);
      G(c, `M${-0.5 + lx} 10.500H${10.5 + lx}V12.500H${-0.5 + lx}Z`, "#fff");
    } else
      L(
        c,
        mood === "hurt" || mood === "worry"
          ? `M${0 + lx} 13q5 -4 10 0`
          : mood === "focus"
            ? `M${1 + lx} 12h9`
            : `M${0 + lx} 11q5 4.500 10 0`,
        INK,
        2.5,
      );
    if (k.glass) {
      c.strokeStyle = k.glass;
      c.lineWidth = 2.4;
      c.fillStyle = "rgba(210,240,255,.22)";
      for (const x of [e1, e2]) {
        c.beginPath();
        c.arc(x, ey + 0.5, 7.2, 0, TAU);
        c.fill();
        c.stroke();
      }
      L(c, `M${e1 - 7} ${ey - 1}L-16 ${ey - 3}`, k.glass, 2);
    }
    F(c, H.f, k.hair, { sh: 0.3, hi: 0.16, dx: -4, dy: -4 });
    if (H.x) F(c, H.x, k.hair, { sh: 0, hi: 0, lw: 2.4 });
    if (hatK) hat(c, hatK, t);
    if (k.h === "long" && !hatK) L(c, "M-10 26A14 7 0 0 0 14 26", "#fff", 2.4);
  }
  const STAMP = (c, ink = "#ff4d5e") => {
    F(c, "M-7 -30C-15 -36 -13 -54 0 -54C13 -54 15 -36 7 -30L10 -14H-10Z", "#a8683a", { dx: -4, dy: -3 });
    F(c, rr(-22, -15, 44, 11, 3), "#c98a4f", { dx: -4, dy: -3 });
    F(c, rr(-24, -5, 48, 7, 2), ink, { sh: 0.2, hi: 0 });
  };
  const TORCH = (c) => {
    F(c, rr(-4, -4, 18, 8, 3), "#4a4660", { sh: 0.2, dx: -2, dy: -2 });
    F(c, "M13 -5L23 -9V9L13 5Z", "#ffcf4a", { sh: 0.2, dx: -2, dy: -2 });
  };
  const FOLDER = (c) => {
    F(c, "M-14 -11H-4L0 -8H15V12H-14Z", "#ffcf4a", { dx: -4, dy: -3 });
    G(c, "M-10 -5H11V8H-10Z", "#fffaf0");
    L(c, "M-7 -1H8M-7 3H4", "#c9b79a", 1.8);
  };
  /* k: look. o: t, ph (step phase), walk 0..1, mood, hold, pose, lean, squash, suit, hat */
  function person(c, k, o) {
    const {
        t = 0,
        ph = 0,
        walk = 0,
        mood = "idle",
        hold,
        pose = "stand",
        lean = 0,
        suit,
        hatK,
        talk = 0,
        lx = 0,
        ly = 0,
        arm = 0,
        sit = 0,
      } = o,
      S = suit || k.suit,
      P = o.pants || dk(S, 0.42);
    const br = sin(t * 2.3) * (1 - walk),
      bob = -abs(sin(ph)) * 3 * walk + br * 0.6,
      hy = -31 + bob,
      ch = lean * 7;
    const foot = (s) => {
      const a = ph + s,
        x = sin(a) * 13 * walk,
        l = max(0, cos(a)) * 8 * walk;
      return [x + (walk < 0.05 ? (s ? 6 : -5) : 1), -2 - l];
    };
    const leg = (s, col) => {
      const [fx, fy] = foot(s),
        hx = s ? 4 : -4,
        [kx, ky, ax, ay] = ik(hx, hy, fx, fy - 3, 15, 15, -1);
      T(c, `M${hx} ${hy}L${kx.toFixed(1)} ${ky.toFixed(1)}L${ax.toFixed(1)} ${ay.toFixed(1)}`, col, 8.5, 2.6);
      at(c, ax, ay + 3, walk * sin(ph + s) * -0.35, 1, () =>
        F(c, "M-6 -4C-6 -8 3 -8 5 -5C11 -5 13 -1 12 2H-6Z", "#3a1a48", { sh: 0, hi: 0.2, lw: 2.6 }),
      );
    };
    const sw = sin(ph) * walk;
    let h1,
      h2,
      b1 = 1,
      b2 = 1,
      al = 13.5; /* back hand, front hand, arm length */
    if (pose === "cheer") {
      const u = sin(t * 9) * 3;
      al = 16;
      h1 = [-33, -76 + u];
      h2 = [35, -78 - u];
      b1 = 1;
      b2 = -1;
    } else if (pose === "read") {
      h1 = [15, -46];
      h2 = [19, -42];
    } else if (pose === "up") {
      al = 26;
      h1 = [-14, -103];
      h2 = [20, -103];
      b1 = 1;
      b2 = -1;
    } else if (pose === "slam") {
      h1 = [24, -38];
      h2 = [30, -34];
    } else if (pose === "point") {
      h1 = [-13, -32];
      h2 = [31, -62 + sin(t * 3) * 1.5];
    } else if (pose === "think") {
      h1 = [-10, -38];
      h2 = [13, -60];
    } else if (pose === "throw") {
      h1 = [-14, -36];
      h2 = [27, -74];
    } else if (pose === "wind") {
      h1 = [-12, -36];
      h2 = [-16, -84];
      b2 = -1;
    } else if (pose === "hurt") {
      h1 = [-28, -64];
      h2 = [27, -66];
      b1 = 1;
      b2 = -1;
    } else if (pose === "sad") {
      h1 = [-9, -26];
      h2 = [11, -25];
    } else if (pose === "hips") {
      h1 = [-13, -34];
      h2 = [13, -34];
      b1 = -1.4;
      b2 = 1.4;
    } else {
      h1 = [-12 - sw * 13, -28.5 + br * 0.6 + abs(sw) * 3];
      h2 = [12.5 + sw * 13, -28.5 + br * 0.6 + abs(sw) * 3];
      if (hold === "torch") h2 = [21, -46 + br + sw * 2];
    }
    const shy = -53 + bob,
      arm1 = (sx, h, b, col) => {
        const [ex, ey, ax, ay] = ik(sx + ch, shy, h[0] + ch, h[1] + bob * 0.5, al, al, b);
        T(c, `M${sx + ch} ${shy}L${ex.toFixed(1)} ${ey.toFixed(1)}L${ax.toFixed(1)} ${ay.toFixed(1)}`, col, 7.5, 2.6);
        return [ax, ay];
      };
    c.save();
    if (o.sq) {
      c.scale(1 + o.sq * 0.5, 1 - o.sq);
    }
    const hb = arm1(-9, h1, b1, dk(S, 0.28));
    at(c, hb[0], hb[1], 0, 1, () => F(c, circ(4.8), dk(k.skin, 0.15), { sh: 0, hi: 0, lw: 2.5 }));
    leg(0, dk(P, 0.2));
    leg(PI, P);
    at(c, ch * 0.5, bob, 0, 1, () => {
      F(c, "M-13 -54C-8 -60 9 -60 13 -54C15 -46 14 -36 16 -26C8 -22 -8 -22 -16 -26C-14 -36 -15 -46 -13 -54Z", S, { dx: -6, dy: -3 });
      G(c, "M-4 -58.500H7L4 -39Z", k.shirt || "#fff");
      if (k.tie) F(c, "M0 -56H4L5 -44L2 -39L-1 -44Z", k.tie, { sh: 0, hi: 0, lw: 1.6 });
      L(c, "M-5 -58L3 -37L8 -58", dk(S, 0.4), 2.4);
      L(c, "M3 -37V-25", dk(S, 0.4), 2);
      if (k.name === "Adam") F(c, rr(-12, -44, 7, 9, 1.5), "#fffaf0", { sh: 0, hi: 0, lw: 1.6 });
    });
    const hu = pose === "up" ? arm1(9, h2, b2, S) : null;
    at(c, ch + 1.5, -77 + bob * 1.1 + br * 0.5, lean * 0.14 + sw * 0.03 + (o.tilt || 0), 1, () =>
      head(c, k, { t, mood, lx, ly, talk, hatK }),
    );
    if (hold === "folder") at(c, (h1[0] + h2[0]) / 2 + ch + 2, -43 + bob, -0.1, 1, () => FOLDER(c));
    if (hold === "stamp" && pose === "up") at(c, 3 + ch, -106 + bob, 0, 1.15, () => STAMP(c));
    if (hold === "stamp" && pose === "slam") at(c, 34 + ch, -12, 0.1, 1.15, () => STAMP(c));
    const hf = pose === "up" ? hu : arm1(9, h2, b2, S);
    if (hold === "torch") at(c, hf[0], hf[1], -0.06 + sw * 0.05, 1, () => TORCH(c));
    at(c, hf[0], hf[1], 0, 1, () => F(c, circ(4.9), k.skin, { sh: 0, hi: 0, lw: 2.5 }));
    if (hold === "stamp" && !["up", "slam"].includes(pose)) at(c, hf[0] + 1, hf[1] + 14, 0, 0.55, () => STAMP(c));
    c.restore();
  }

  /* ---------- pets ---------- */
  function pet(c, k, o) {
    const { t = 0, ph = 0, walk = 0 } = o,
      w = sin(ph * 1.5) * walk;
    if (k === "cat") {
      L(c, `M-14 -14C-30 -18 -26 -${34 + sin(t * 2) * 4} -22 -36`, INK, 8);
      L(c, `M-14 -14C-30 -18 -26 -${34 + sin(t * 2) * 4} -22 -36`, "#ff9a4d", 4);
      for (const x of [-10, -4, 6, 12]) T(c, `M${x} -8L${x + w * 4 * (x % 4 ? 1 : -1)} -2`, "#ff9a4d", 4, 2);
      F(c, "M-17 -8C-18 -24 14 -24 16 -10C14 -5 -14 -5 -17 -8Z", "#ff9a4d", { dx: -4, dy: -4 });
      at(c, 15, -24 + sin(t * 2.3) * 0.6, 0, 1, () => {
        F(c, "M-12 0L-11 -17L-4 -11H4L11 -17L12 0C10 10 -10 10 -12 0Z", "#ff9a4d", { dx: -4, dy: -3 });
        c.fillStyle = INK;
        const b = blink(t, 4);
        for (const x of [-3, 6]) {
          c.beginPath();
          c.ellipse(x, -1, 1.9, max(0.4, 2.8 * b), 0, 0, TAU);
          c.fill();
        }
        L(c, "M0 4L2 5L4 4M-7 4L-14 3M9 4L16 3", INK, 1.5);
      });
    }
    if (k === "owl") {
      const f = walk > 0.1 || sin(t) > 0.93 ? abs(sin(t * 16)) : 0;
      at(c, 0, -62 + sin(t * 2) * 3, 0, 1, () => {
        F(c, `M-12 0C-26 ${-6 - f * 20} -28 ${6 - f * 14} -20 12Z`, "#8a6a4a", { sh: 0.2 });
        F(c, `M12 0C26 ${-6 - f * 20} 28 ${6 - f * 14} 20 12Z`, "#8a6a4a", { sh: 0.2 });
        F(c, "M-15 2C-17 -10 -15 -18 -12 -24L-6 -18H6L12 -24C15 -18 17 -10 15 2C14 16 -14 16 -15 2Z", "#a98458", { dx: -4, dy: -4 });
        for (const x of [-6, 6]) {
          c.fillStyle = "#fff";
          c.beginPath();
          c.arc(x, -8, 6, 0, TAU);
          c.fill();
          c.strokeStyle = INK;
          c.lineWidth = 2;
          c.stroke();
          c.fillStyle = INK;
          c.beginPath();
          c.arc(x + 1, -8, 2.6 * blink(t, 2) + 0.3, 0, TAU);
          c.fill();
        }
        F(c, "M-3 -4H3L0 2Z", "#ffb02e", { sh: 0, hi: 0, lw: 1.6 });
      });
    }
    if (k === "corgi") {
      for (const x of [-13, -7, 7, 13]) T(c, `M${x} -8L${x + w * 5 * (x % 2 ? 1 : -1)} -2`, "#fff0dc", 5, 2);
      F(c, "M-20 -8C-22 -24 16 -24 18 -12C16 -5 -18 -5 -20 -8Z", "#e8964a", { dx: -5, dy: -4 });
      G(c, "M-6 -7C4 -12 14 -10 15 -7Z", "#fff0dc");
      L(c, `M-19 -16L-25 ${-20 + sin(t * 14) * 4}`, INK, 8);
      L(c, `M-19 -16L-25 ${-20 + sin(t * 14) * 4}`, "#e8964a", 4);
      at(c, 18, -24, 0, 1, () => {
        F(c, "M-13 -2L-14 -22L-5 -13H5L14 -22L13 -2C14 10 -12 12 -13 -2Z", "#e8964a", { dx: -4, dy: -3 });
        G(c, "M-2 -12H3L8 4C6 10 -4 10 -6 4Z", "#fff0dc");
        c.fillStyle = INK;
        for (const x of [-5, 7]) {
          c.beginPath();
          c.ellipse(x, -3, 2, 2.7 * blink(t, 1) + 0.3, 0, 0, TAU);
          c.fill();
        }
        c.beginPath();
        c.ellipse(2, 3, 2.8, 2, 0, 0, TAU);
        c.fill();
        if (sin(t * 0.7) > 0) G(c, "M0 7H5V11Q2.500 14 0 11Z", "#ff6f8f");
      });
    }
    if (k === "drone") {
      at(c, 0, -74 + sin(t * 2.4) * 4, sin(t * 1.7) * 0.06, 1, () => {
        for (const s of [-1, 1]) {
          L(c, `M0 0L${s * 20} -7`, INK, 5);
          c.fillStyle = "rgba(200,235,255,.55)";
          c.beginPath();
          c.ellipse(s * 20, -11, 12 * abs(cos(t * 30)) + 3, 2.6, 0, 0, TAU);
          c.fill();
          L(c, `M${s * 20} -11V-6`, INK, 3);
        }
        F(c, rr(-13, -7, 26, 16, 7), "#eef1fb", { dx: -4, dy: -3 });
        F(c, rr(-9, -3, 18, 9, 4), "#24102d", { sh: 0, hi: 0, lw: 0 });
        c.fillStyle = "#5ff2d6";
        const b = blink(t, 3);
        for (const x of [-4, 4]) {
          c.beginPath();
          c.ellipse(x, 1.5, 1.8, 2.6 * b + 0.3, 0, 0, TAU);
          c.fill();
        }
      });
      glow(c, 0, -58 + sin(t * 2.4) * 4, 22, "#5ff2d6", 0.25);
    }
    if (k === "blob") {
      const s = sin(t * 3) * 0.06;
      at(
        c,
        0,
        0,
        0,
        1 + s,
        () => {
          F(c, "M-17 0C-20 -14 -13 -28 0 -28C13 -28 20 -14 17 0Z", "#a98bff", { dx: -5, dy: -4 });
          c.fillStyle = INK;
          for (const x of [-3, 7]) {
            c.beginPath();
            c.ellipse(x, -13, 2.2, 3.4 * blink(t, 5) + 0.3, 0, 0, TAU);
            c.fill();
          }
          L(c, "M0 -6q2 2.500 5 0", INK, 1.9);
        },
        1 - s,
      );
    }
  }
  Object.assign(ART, {
    TAU,
    INK,
    clamp,
    lerp,
    mix,
    dk,
    lt,
    alpha,
    rgb,
    path,
    F,
    G,
    L,
    T,
    at,
    circ,
    ell,
    rr,
    hash,
    glow,
    shadow,
    ik,
    blink,
    person,
    head,
    hat,
    pet,
    LOOKS,
    SUITS,
    STAMP,
    TORCH,
    FOLDER,
  });
}
