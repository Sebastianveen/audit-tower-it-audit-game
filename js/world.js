"use strict";
/* The living picture behind everything: the tower you scroll, the floor you walk, the fights. One canvas, one loop. */
const WORLD = {};
{
  const {
      TAU,
      INK,
      F,
      G: Gp,
      L,
      T,
      at,
      circ,
      rr,
      hash,
      glow,
      shadow,
      mix,
      dk,
      lt,
      alpha,
      clamp,
      lerp,
      person,
      pet,
      monster,
      LOOKS,
      SUITS,
      Z,
      CW,
      CH,
      SL,
      skyAt,
      chunk,
      live,
      cone,
      OBJ,
      OSET,
      SPOT,
      R2: R,
      LG,
      HUE,
    } = ART,
    { sin, cos, abs, max, min, PI, floor, random } = Math;
  const cv = document.getElementById("world"),
    c = cv.getContext("2d", { alpha: false }),
    RM = matchMedia("(prefers-reduced-motion:reduce)");
  let W = 1,
    H = 1,
    D = 1,
    DM = 2,
    t = 0,
    last = 0,
    mode = "off",
    slow = 1,
    shk = 0,
    flash = 0,
    flashC = "#fff",
    iris = null;
  const TW = [];
  const E = {
    out: (k) => 1 - (1 - k) ** 3,
    in: (k) => k * k * k,
    io: (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2),
    lin: (k) => k,
    back: (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
    bounce: (k) => {
      const a = 7.5625,
        b = 2.75;
      return k < 1 / b
        ? a * k * k
        : k < 2 / b
          ? a * (k -= 1.5 / b) * k + 0.75
          : k < 2.5 / b
            ? a * (k -= 2.25 / b) * k + 0.9375
            : a * (k -= 2.625 / b) * k + 0.984375;
    },
    el: (k) => (k === 0 || k === 1 ? k : 2 ** (-10 * k) * sin(((k * 10 - 0.75) * TAU) / 3) + 1),
  };
  /* run fn(0..1) over some time; ends as a promise */
  const tw = (ms, fn, e = E.out, delay = 0) =>
    new Promise((r) => {
      TW.push({ s: t + delay / 1000, d: max(0.001, ms / 1000), fn, e, r });
    });
  const wait = (ms) => tw(ms, () => {});
  function tweens() {
    for (let i = TW.length - 1; i >= 0; i--) {
      const q = TW[i];
      if (t < q.s) continue;
      const k = min(1, (t - q.s) / q.d);
      /* one broken effect must never freeze the picture */ try {
        q.fn(q.e(k), k);
      } catch (e) {
        console.error(e);
        q.d = 0;
      }
      if (k >= 1 || !q.d) {
        const j = TW.indexOf(q);
        if (j >= 0) TW.splice(j, 1);
        q.r();
      }
    }
  }

  /* ---------- bits that fly ---------- */
  let PT = [];
  const puff = (o) => {
    if (PT.length < 420) PT.push({ x: 0, y: 0, vx: 0, vy: 0, g: 0, l: 0.8, a: 0, r: 0, vr: 0, s: 4, k: "dot", c: "#fff", dr: 1, ...o });
  };
  const CONF = ["#ffcf4a", "#ff6a4d", "#5ff2d6", "#ff86e3", "#54baff", "#fff6dc"];
  const burst = (x, y, n, o) => {
    if (RM.matches) n = (n / 3) | 0;
    for (let i = 0; i < n; i++) {
      const a = o.a != null ? o.a + (random() - 0.5) * (o.sp ?? TAU) : random() * TAU,
        v = (o.v || 160) * (0.35 + random() * 0.85);
      puff({
        x,
        y,
        vx: cos(a) * v,
        vy: sin(a) * v,
        g: o.g ?? 380,
        l: (o.l || 0.7) * (0.6 + random() * 0.7),
        s: (o.s || 4) * (0.6 + random() * 0.8),
        vr: (random() - 0.5) * 14,
        r: random() * TAU,
        k: o.k || "dot",
        c: Array.isArray(o.c) ? o.c[(random() * o.c.length) | 0] : o.c || "#fff",
        dr: o.dr ?? 0.985,
      });
    }
  };
  const text = (x, y, s, o = {}) =>
    puff({ x, y, k: "text", c: s, col: o.col || "#fff", s: o.s || 30, vy: o.vy ?? -70, g: o.g ?? 60, l: o.l || 1.1, pop: 1, dr: 1 });
  function parts(dt) {
    for (let i = PT.length - 1; i >= 0; i--) {
      const p = PT[i];
      p.a += dt;
      if (p.a >= p.l) {
        PT.splice(i, 1);
        continue;
      }
      p.vy += p.g * dt;
      p.vx *= p.dr;
      p.vy *= p.dr;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += p.vr * dt;
      if (p.floor != null && p.y > p.floor) {
        p.y = p.floor;
        p.vy *= -0.35;
        p.vx *= 0.6;
      }
    }
  }
  function drawParts(c) {
    for (const p of PT) {
      const k = p.a / p.l,
        a = k > 0.7 ? (1 - k) / 0.3 : 1;
      c.globalAlpha = a;
      if (p.k === "dot") {
        c.fillStyle = p.c;
        c.beginPath();
        c.arc(p.x, p.y, p.s * (1 - k * 0.6), 0, TAU);
        c.fill();
      } else if (p.k === "glow") glow(c, p.x, p.y, p.s * (1 - k * 0.5), p.c, 1);
      else if (p.k === "ring") {
        c.strokeStyle = p.c;
        c.lineWidth = max(0.5, p.w || 8 * (1 - k));
        c.beginPath();
        c.arc(p.x, p.y, p.s * E.out(k), 0, TAU);
        c.stroke();
      } else if (p.k === "text") {
        const z = k < 0.14 ? E.back(k / 0.14) : 1;
        c.save();
        c.translate(p.x, p.y);
        c.scale(z, z);
        c.font = `400 ${p.s}px "Tower Display",Nunito,sans-serif`;
        c.textAlign = "center";
        c.lineJoin = "round";
        c.lineWidth = p.s * 0.26;
        c.strokeStyle = INK;
        c.strokeText(p.c, 0, 0);
        c.fillStyle = p.col;
        c.fillText(p.c, 0, 0);
        c.restore();
      } else {
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.r);
        if (p.k === "conf") {
          c.fillStyle = p.c;
          c.fillRect(-p.s, -p.s * 0.5 * cos(p.a * 9), p.s * 2, p.s * cos(p.a * 9));
        }
        if (p.k === "star") {
          c.scale(p.s / 8, p.s / 8);
          F(c, "M0 -9L2.600 -2.600L9 -2.300L3.800 2L5.600 8.600L0 5L-5.600 8.600L-3.800 2L-9 -2.300L-2.600 -2.600Z", p.c, {
            sh: 0,
            hi: 0,
            lw: 2,
          });
        }
        if (p.k === "paper") {
          c.fillStyle = p.c;
          c.fillRect(-p.s, -p.s * 0.7, p.s * 2, p.s * 1.4);
          c.strokeStyle = INK;
          c.lineWidth = 1;
          c.strokeRect(-p.s, -p.s * 0.7, p.s * 2, p.s * 1.4);
        }
        if (p.k === "heart") {
          c.scale(p.s / 8, p.s / 8);
          F(c, "M0 7C-12 -2 -8 -10 -3 -8C-1 -7.500 0 -5 0 -5C0 -5 1 -7.500 3 -8C8 -10 12 -2 0 7Z", "#ff4d6d", { sh: 0, lw: 2 });
        }
        if (p.k === "coin") coin(c, p.s, p.a * 8);
        if (p.k === "z") {
          c.rotate(-p.r);
          c.font = `400 ${p.s}px "Tower Display",sans-serif`;
          c.fillStyle = p.c;
          c.fillText("z", 0, 0);
        }
        c.restore();
      }
    }
    c.globalAlpha = 1;
  }
  function coin(c, r, q) {
    const k = abs(cos(q));
    c.save();
    c.scale(max(0.12, k), 1);
    F(c, circ(r), "#ffcf4a", { lw: r * 0.32, dx: -r * 0.3, dy: -r * 0.3 });
    c.strokeStyle = "#d9972a";
    c.lineWidth = r * 0.18;
    c.beginPath();
    c.arc(0, 0, r * 0.58, 0, TAU);
    c.stroke();
    c.restore();
  }

  /* ---------- the stage: the part of the window that is not covered by a card ---------- */
  const ST = { x: 0, y: 0, w: 1, h: 1, set: 0 };
  let panel = null; /* {side:"b"|"r", size} */
  function stageTo(dt, snap) {
    const top = ST.top ?? 58;
    let q = { x: 0, y: top, w: W, h: H - top - (ST.bot ?? 96) };
    if (panel)
      q =
        panel.side === "r"
          ? { x: 0, y: top, w: W - panel.size, h: H - top - 18 }
          : { x: 0, y: top, w: W, h: max(120, H - top - panel.size) };
    if (ST.fix) q = ST.fix;
    const k = snap || !ST.set ? 1 : 1 - Math.exp(-dt * 9);
    for (const i of ["x", "y", "w", "h"]) ST[i] = lerp(ST[i], q[i], k);
    ST.set = 1;
  }

  /* ---------- a floor, or any other room ---------- */
  let S = null; /* the scene */
  const cam = { x: 0, z: 1, fy: 103, tx: 0, tz: 1, tfy: 103, lock: 0 };
  const CC = new Map();
  function chunkPic(zk, i, sd, al) {
    const cs = D > 1 && W > 700 ? 3 : 2.4,
      k = zk + "|" + i + "|" + sd + "|" + cs;
    let q = CC.get(k);
    if (q) {
      CC.delete(k);
      CC.set(k, q);
      return q;
    }
    q = document.createElement("canvas");
    q.width = Math.ceil(CW * cs);
    q.height = Math.ceil((CH + SL) * cs);
    const g = q.getContext("2d");
    g.scale(cs, cs);
    g.translate(0, CH);
    chunk(g, zk, i, sd, al);
    CC.set(k, q);
    if (CC.size > 26) CC.delete(CC.keys().next().value);
    return q;
  }
  /* o: zone, seed, alt, n rooms, on[], stations[], npc, mon */
  function scene(o) {
    S = {
      zk: "f",
      sd: 1,
      al: 0.05,
      n: 1,
      on: [],
      sts: [],
      coins: [],
      marks: [],
      hero: null,
      npc: null,
      mon: null,
      extra: null,
      fg: 1,
      ...o,
    };
    while (S.on.length < S.n) S.on.push(0);
    S.hero = {
      x: 90,
      dir: 1,
      ph: 0,
      wk: 0,
      pose: "stand",
      mood: "idle",
      hold: null,
      lean: 0,
      sq: 0,
      y: 0,
      a: 1,
      tilt: 0,
      ...(o.hero || {}),
    };
    S.pet = { x: S.hero.x - 46, ph: 0, wk: 0, dir: 1 };
    if (S.mon) S.mon = { x: 0, y: 0, s: 1.05, m: "idle", sq: 0, dx: 0, dy: 0, a: 1, r: 0, fl: 0, marks: [], ...S.mon };
    cam.lock = 0;
    S.fight = 0;
    camAim();
    cam.x = cam.tx;
    cam.z = cam.tz;
    cam.fy = cam.tfy;
    PT = [];
  }
  function camAim() {
    if (!S) return;
    const f = S.fight,
      h = S.hero;
    if (S.cam) {
      const q = S.cam;
      cam.tz = clamp(min(ST.h / (q.h || 230), ST.w / (q.w || 330)), 0.5, 2.6);
      cam.tfy = q.fy ?? 90;
      cam.tx = q.x;
      return;
    }
    if (f) {
      cam.tz = clamp(min(ST.h / (S.tall || 198), ST.w / (S.wide || 318)), 0.5, 2.4);
      cam.tfy = S.tall > 230 ? 96 : 72;
      cam.tx = S.fx ?? h.x + 70;
    } else {
      cam.tz = clamp(min(ST.h / 268, ST.w / (W > 700 ? 390 : 300)), 0.5, 2.5);
      cam.tfy = 103;
      const hw = ST.w / 2 / cam.tz;
      let x = h.x + (S.pan || 34) * h.dir;
      x = S.n * CW < hw * 2 ? (S.n * CW) / 2 : clamp(x, hw - 24, S.n * CW - hw + 24);
      cam.tx = x;
    }
  }
  /* the floors above and below, as real rooms */
  let RL = null,
    RLn = 0;
  const around = (k) => {
    const none = { k: "none", d: S.zk, i: 900 + k, al: S.al };
    if (S.nr == null) return none;
    if (!RL || RLn !== TWR.rows) {
      RL = TWR.rows.filter((r) => r.k !== "sign");
      RLn = TWR.rows;
    }
    const r = RL[RL.findIndex((r) => r.i === S.nr) + k];
    return r && (r.k === "floor" || r.k === "boss") ? r : none;
  };
  const won = (r) => (r.k === "floor" ? G.stars(r.t.id) > 0 : r.k === "boss" ? G.S.boss[r.d] >= 70 : false);
  function other(r, y, x0, x1, k) {
    const z = Z[r.d],
      sd = r.k === "none" ? 90 + (r.i & 1) : seedOf(r),
      st = won(r),
      a = max(0, floor(x0 / CW)),
      b = min(S.n - 1, floor(x1 / CW));
    c.save();
    c.translate(0, y);
    for (let i = a; i <= b; i++) {
      c.drawImage(chunkPic(r.d, i, sd, r.al), i * CW, -CH, CW + 0.6, CH + SL);
      if (i > 0) {
        R(c, i * CW - 9, -CH + 11, 18, CH - 11, 0, dk(z.low, 0.12));
        R(c, i * CW - 13, -CH + 11, 26, 9, 2, z.trim);
      }
    }
    if (st) {
      for (let i = a; i <= b; i++) {
        c.save();
        c.translate(i * CW, 0);
        live(c, r.d, i, sd, t, 1);
        cone(c, r.d, 0.7, t, i);
        c.restore();
      }
      for (let i = 0; i < S.n; i += 2) {
        const x = i * CW + 120 + hash(r.i * 3 + i) * 160 + sin(t * 0.35 + i + r.i) * 40;
        if (x < x0 - 60 || x > x1 + 60) continue;
        shadow(c, x, 2, 18, 0.25);
        const w = NPCS[(r.i * 3 + i) % NPCS.length],
          mv = cos(t * 0.35 + i + r.i);
        at(
          c,
          x,
          0,
          0,
          mv > 0 ? 1 : -1,
          () => person(c, LOOKS[w], { t: t + i, ph: t * 5, walk: abs(mv) > 0.35 ? 0.55 : 0, hold: i % 4 ? null : "folder", mood: "happy" }),
          1,
        );
      }
    } else {
      c.fillStyle = "rgba(16,6,38,.56)";
      c.fillRect(x0, -CH, x1 - x0, CH + 10);
      if (r.k === "none") {
        c.restore();
        return;
      }
      const m = r.k === "floor" ? G.RK[r.t.id] : null,
        o = m ? { type: m.b, hue: m.c, acc: m.a } : bossLook(r.d),
        h = S.hero;
      S.lk = S.lk || {};
      const q = S.lk[k] ?? h.x + 150;
      S.lk[k] = q + (clamp(h.x + (k % 2 ? 84 : -70), 90, S.n * CW - 90) - q) * 0.018;
      const p = shade(r.i, o.type, o.hue, o.acc, 1.1),
        dx = abs(q - h.x) > 120 ? abs(sin(t * 7)) * 5 : 0;
      c.globalAlpha = 0.94;
      c.drawImage(p, S.lk[k] - 85, -150 - dx, 170, 170);
      c.globalAlpha = 1;
    }
    c.restore();
  }
  const V = () => ({ z: cam.z, ox: ST.x + ST.w / 2 - cam.x * cam.z, oy: ST.y + ST.h / 2 + cam.fy * cam.z });
  const toWorld = (px, py) => {
      const v = V();
      return [(px - v.ox) / v.z, (py - v.oy) / v.z];
    },
    toScreen = (x, y) => {
      const v = V();
      return [v.ox + x * v.z, v.oy + y * v.z];
    };
  const LMc = document.createElement("canvas"),
    lm = LMc.getContext("2d");
  function drawScene(v, clipTo) {
    const z = Z[S.zk],
      x0 = (0 - v.ox) / v.z,
      x1 = (W - v.ox) / v.z,
      i0 = max(0, floor(x0 / CW)),
      i1 = min(S.n - 1, floor(x1 / CW));
    c.save();
    c.translate(v.ox, v.oy);
    c.scale(v.z, v.z);
    /* the building around this floor */
    c.fillStyle = S.zk === "x" ? LG(c, 0, -420, 0, 60, skyAt(0.93), skyAt(0.97), skyAt(1)) : z.deep;
    c.fillRect(x0 - 2, (0 - v.oy) / v.z - 2, x1 - x0 + 4, H / v.z + 4);
    if (S.zk === "x") roofBack(x0, x1);
    else {
      for (let y = -CH - SL; y > (0 - v.oy) / v.z - CH; y -= CH + SL) {
        neigh(y - CH, x0, x1, z, 1);
        ART.slab(c, floor(x0 / 60) * 60, x1 - x0 + 80, z);
        c.save();
        c.translate(0, y);
        ART.slab(c, floor(x0 / 60) * 60, x1 - x0 + 80, z);
        c.restore();
      }
      c.save();
      c.translate(0, -CH - SL);
      ART.slab(c, floor(x0 / 60) * 60, x1 - x0 + 80, z);
      c.restore();
      for (let y = SL; y < (H - v.oy) / v.z; y += CH + SL) {
        neigh(y, x0, x1, z, 2);
        c.save();
        c.translate(0, y + CH);
        ART.slab(c, floor(x0 / 60) * 60, x1 - x0 + 80, z);
        c.restore();
      }
      S.nb = [];
      for (const d of [1, -1])
        for (let k = 1; k < 4; k++) {
          const y = -d * k * (CH + SL);
          if (d > 0 ? y + SL < (0 - v.oy) / v.z : y - CH > (H - v.oy) / v.z) break;
          const r = around(d * k);
          other(r, y, max(x0, 0), min(x1, S.n * CW), d * k + 4);
          S.nb.push([y, won(r) ? 1 : 0]);
        }
      for (let i = i0; i <= i1; i++) c.drawImage(chunkPic(S.zk, i, S.sd, S.al), i * CW, -CH, CW + 0.6, CH + SL);
      const yt = (0 - v.oy) / v.z - 2,
        yh = H / v.z + 4;
      if (x0 < 0) {
        R(c, x0 - 2, yt, -x0 + 2, yh, 0, "#2a1238");
        R(c, -14, yt, 14, yh, 0, "#4a2460");
        R(c, -4, yt, 4, yh, 0, "#6b3a86");
      }
      if (x1 > S.n * CW) {
        const q = S.n * CW;
        R(c, q, yt, x1 - q + 2, yh, 0, "#2a1238");
        R(c, q, yt, 14, yh, 0, "#4a2460");
        R(c, q, yt, 4, yh, 0, "#3a1a4e");
      }
    }
    for (let i = i0; i <= i1; i++) {
      c.save();
      c.translate(i * CW, 0);
      live(c, S.zk, i, S.sd, t, S.on[i]);
      c.restore();
      if (i > 0 && S.zk !== "x") {
        const x = i * CW;
        R(c, x - 9, -CH + 11, 18, CH - 11, 0, dk(z.low, 0.12));
        R(c, x - 9, -CH + 11, 5, CH - 11, 0, lt(z.low, 0.16));
        R(c, x - 13, -CH + 11, 26, 9, 2, z.trim);
        R(c, x - 12, -13, 24, 13, 2, dk(z.low, 0.3));
      }
    }
    S.back?.(c, t, v);
    for (const s of S.sts) {
      if (s.x < x0 - 90 || s.x > x1 + 90) continue;
      c.save();
      c.translate(s.x, 0);
      if (s.obj && OBJ[s.obj]) {
        shadow(c, 0, 2, 44, 0.3);
        const p = s.pop ? E.el(clamp((t - s.pop) * 1.6)) : 1;
        c.scale(1 + (1 - p) * 0.2, p);
        OBJ[s.obj](c, z, t, s.open || 0);
      }
      c.restore();
    }
    if (S.spot && !S.spot.got) {
      const q = S.spot;
      at(c, q.x, q.y, 0, q.s || 1, () => SPOT[q.k][2](c));
    }
    const h = S.hero,
      n = S.npc,
      m = S.mon;
    (n ? (Array.isArray(n) ? n : [n]) : []).forEach((n) => {
      shadow(c, n.x, 2, 19);
      at(
        c,
        n.x,
        0,
        0,
        n.dir || -1,
        () =>
          person(c, LOOKS[n.who] || LOOKS.daniel, {
            t: t + n.x,
            mood: n.mood || "idle",
            pose: n.pose || "stand",
            talk: n.talk,
            hold: n.hold,
          }),
        1,
      );
    });
    if (S.mini) for (const q of S.mini) drawMon(q);
    if (m) drawMon(m);
    if (h && h.a > 0) {
      c.globalAlpha = h.a;
      if (G.S.wear.pet && !S.nopet) {
        const p = S.pet;
        shadow(c, p.x, 2, 14, 0.25);
        at(c, p.x, 0, 0, p.dir, () => pet(c, G.S.wear.pet, { t, ph: p.ph, walk: p.wk }), 1);
      }
      if (h.hot) {
        glow(c, h.x + 8, h.y - 46, 78 + sin(t * 9) * 6, "#ff8a3a", 0.5);
        if (!RM.matches && random() < 0.5)
          puff({
            x: h.x + (random() - 0.5) * 40,
            y: h.y - 8 - random() * 70,
            vx: (random() - 0.5) * 12,
            vy: -60 - random() * 50,
            g: -30,
            k: "glow",
            c: random() < 0.5 ? "#ff8a3a" : "#ffcf4a",
            s: 9 + random() * 7,
            l: 0.45,
          });
      }
      shadow(c, h.x, 2, 20 * (1 - min(0.6, -h.y / 160)), 0.34);
      at(
        c,
        h.x,
        h.y,
        h.tilt,
        h.dir,
        () =>
          person(c, LOOKS.adam, {
            t,
            ph: h.ph,
            walk: h.wk,
            pose: h.pose,
            mood: h.mood,
            hold: h.hold,
            lean: h.lean,
            sq: h.sq,
            suit: SUITS[G.S.wear.suit] || SUITS.coral,
            hatK: G.S.wear.hat || null,
            talk: h.talk,
          }),
        1,
      );
      if (h.shield > 0) {
        c.globalAlpha = h.shield;
        c.strokeStyle = "#8fe6ff";
        c.lineWidth = 4;
        c.fillStyle = "rgba(120,220,255,.2)";
        c.beginPath();
        c.ellipse(h.x + 4, h.y - 54, 44 + sin(t * 5) * 1.5, 62 + cos(t * 4) * 1.5, 0, 0, TAU);
        c.fill();
        c.stroke();
        c.globalAlpha = 1;
      }
      c.globalAlpha = 1;
    }
    if (S.wire) device(S.wire);
    S.front?.(c, t, v);
    c.restore();
    lights(v, i0, i1, z);
    c.save();
    c.translate(v.ox, v.oy);
    c.scale(v.z, v.z);
    for (let i = i0; i <= i1; i++) {
      c.save();
      c.translate(i * CW, 0);
      cone(c, S.zk, S.on[i] * (S.dim || 1), t, i);
      c.restore();
    }
    if (h?.hold === "torch" && !S.fight) {
      const hx = h.x + 30 * h.dir,
        hy = -46;
      c.globalAlpha = 0.24;
      c.fillStyle = "#fff0b8";
      const g = c.createLinearGradient(hx, 0, hx + 190 * h.dir, 0);
      g.addColorStop(0, "rgba(255,240,184,1)");
      g.addColorStop(1, "rgba(255,240,184,0)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(hx, hy - 5);
      c.lineTo(hx + 190 * h.dir, hy - 62);
      c.lineTo(hx + 190 * h.dir, hy + 56);
      c.lineTo(hx, hy + 6);
      c.fill();
      c.globalAlpha = 1;
    }
    for (const k of S.coins)
      if (!k.got && k.x > x0 - 20 && k.x < x1 + 20) {
        glow(c, k.x, k.y, 18, "#ffcf4a", 0.35);
        at(c, k.x, k.y + sin(t * 3 + k.x) * 3, 0, 1, () => coin(c, 8, t * 3 + k.x * 0.02));
      }
    dust(x0, x1);
    for (const s of S.sts) marker(s);
    S.over?.(c, t, v);
    drawParts(c);
    if (S.say) bubble(S.say);
    c.restore();
    if (S.fogv > 0.01) {
      const h0 = ST.h;
      for (let i = 0; i < 9; i++) {
        const sp = (i % 2 ? 1 : -1) * (14 + i * 5),
          w = ST.w + h0,
          x = ST.x + ((((hash(i * 3) * w + t * sp) % w) + w) % w) - h0 * 0.5,
          y = ST.y + h0 * (0.25 + 0.72 * hash(i * 7)) + sin(t * 0.7 + i) * 9;
        glow(c, x, y, h0 * (0.42 + 0.24 * hash(i)), i % 3 ? "#e9ecff" : "#c9cdf2", 0.62 * S.fogv);
      }
    }
  }
  function neigh(y, x0, x1, z, k) {
    c.fillStyle = mix(z.deep, "#0f0620", 0.25);
    c.fillRect(x0 - 2, y, x1 - x0 + 4, CH);
    const a = floor(x0 / 90) - 1,
      b = floor(x1 / 90) + 1;
    for (let i = a; i <= b; i++) {
      const h = hash(i * 3.3 + k * 17);
      if (h > 0.45) {
        R(c, i * 90 + 14, y + 50 + hash(i) * 20, 44, 56, 3, mix(z.deep, z.wall[1], 0.16 + 0.1 * h));
      }
      if (h < 0.6) R(c, i * 90 + 20, y + CH - 30 - h * 50, 40 + h * 30, 30 + h * 50, 3, mix(z.deep, "#0a0418", 0.45));
    }
  }
  function drawMon(m) {
    if (m.a <= 0) return;
    const fly = ["ghost", "bat", "eye", "cloud", "bug", "fish", "puffer", "virus"].includes(m.type);
    shadow(c, m.x + m.dx, 2, 40 * m.s * (1 - clamp(-m.dy / 200)), (fly ? 0.2 : 0.32) * m.a);
    c.save();
    c.globalAlpha = m.a;
    c.translate(m.x + m.dx, m.y + m.dy);
    c.rotate(m.r);
    c.scale(m.s * (m.flip || 1), m.s);
    if (m.aura) {
      glow(c, 0, -46, 96 + sin(t * 3) * 6, m.aura, 0.5);
      for (let i = 0; i < 5; i++) {
        const k = (t * 0.7 + i * 0.2) % 1;
        c.globalAlpha = m.a * (1 - k) * 0.8;
        at(c, (i - 2) * 20 + sin(t * 3 + i) * 5, -k * 96, 0, 1, () => Gp(c, "M0 -16C7 -6 9 0 0 8C-9 0 -7 -6 0 -16Z", m.aura));
      }
      c.globalAlpha = m.a;
    }
    if (m.fl > 0) {
      const q = TMP(m);
      monster(q.g, m.type, m.hue, m.acc, { t, m: m.m, sq: m.sq, seed: m.seed || 1 });
      q.g.globalCompositeOperation = "source-atop";
      q.g.fillStyle = `rgba(255,255,255,${m.fl})`;
      q.g.fillRect(-150, -190, 300, 240);
      q.g.globalCompositeOperation = "source-over";
      c.drawImage(q.cv, -150, -190, 300, 240);
      q.g.restore();
    } else monster(c, m.type, m.hue, m.acc, { t, m: m.m, sq: m.sq, seed: m.seed || 1 });
    for (const k of m.marks) {
      c.save();
      c.globalAlpha = m.a * clamp(1 - (t - k.t) / 2.6);
      c.translate(k.x, k.y);
      c.rotate(k.r);
      const z = 1 + max(0, 0.35 - (t - k.t)) * 2.2;
      c.scale(z, z);
      c.font = '400 17px "Tower Display",Nunito,sans-serif';
      c.textAlign = "center";
      const w = c.measureText(k.s).width + 16;
      c.strokeStyle = "#ff2f4e";
      c.lineWidth = 3;
      c.fillStyle = "rgba(255,255,255,.82)";
      c.beginPath();
      c.roundRect(-w / 2, -14, w, 26, 5);
      c.fill();
      c.stroke();
      c.fillStyle = "#e0203f";
      c.fillText(k.s, 0, 6);
      c.restore();
    }
    m.marks = m.marks.filter((k) => t - k.t < 2.6);
    c.restore();
    if (m.m === "sleep" && random() < 0.02)
      puff({ x: m.x - 14 * m.s, y: -70 * m.s, vx: -8, vy: -26, l: 1.7, k: "z", c: "#fff", s: 15 * m.s + 3 });
  }
  let tmp = null;
  function TMP() {
    if (!tmp) {
      tmp = document.createElement("canvas");
      tmp.width = 600;
      tmp.height = 480;
    }
    const g = tmp.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, 600, 480);
    g.save();
    g.scale(2, 2);
    g.translate(150, 190);
    return { cv: tmp, g };
  }
  /* light map: dark rooms are multiplied down, lamps and the torch add light back */
  function lights(v, i0, i1, z) {
    const q = 0.25,
      w = max(1, Math.ceil(W * q)),
      h = max(1, Math.ceil(H * q));
    if (LMc.width !== w || LMc.height !== h) {
      LMc.width = w;
      LMc.height = h;
    }
    lm.setTransform(1, 0, 0, 1, 0, 0);
    lm.globalCompositeOperation = "source-over";
    const dkc = S.dark || "#5546a0";
    lm.fillStyle = S.zk === "x" ? "#ffffff" : "#6a5aa0";
    lm.fillRect(0, 0, w, h);
    lm.setTransform(q * v.z, 0, 0, q * v.z, v.ox * q, v.oy * q);
    if (S.zk !== "x")
      for (let i = i0; i <= i1; i++) {
        const o = clamp(S.on[i]) * (S.dim || 1);
        lm.fillStyle = mix(dkc, "#ffffff", Math.round(o * 30) / 30);
        lm.fillRect(i * CW - 1, -CH, CW + 2, CH + SL);
      }
    if (S.nb)
      for (const [y, o] of S.nb) {
        lm.fillStyle = o ? "#c9bfe6" : "#4b3d86";
        lm.fillRect(i0 * CW - 400, y - CH, (i1 - i0 + 4) * CW + 400, CH + SL);
      }
    lm.globalCompositeOperation = "lighter";
    const h0 = S.hero;
    if (h0 && h0.a > 0) {
      glow(lm, h0.x, -54, S.fight ? 150 : 112, "#fff0cf", S.fight ? 0.75 : 0.8);
      if (h0.hold === "torch" && !S.fight) {
        const hx = h0.x + 24 * h0.dir,
          g = lm.createLinearGradient(hx, 0, hx + 230 * h0.dir, 0);
        g.addColorStop(0, "rgba(255,240,205,.95)");
        g.addColorStop(1, "rgba(255,240,205,0)");
        lm.fillStyle = g;
        lm.beginPath();
        lm.moveTo(hx, -52);
        lm.lineTo(hx + 230 * h0.dir, -128);
        lm.lineTo(hx + 230 * h0.dir, 22);
        lm.lineTo(hx, -40);
        lm.fill();
      }
    }
    (S.npc ? (Array.isArray(S.npc) ? S.npc : [S.npc]) : []).forEach((n) => glow(lm, n.x, -54, 105, "#ffeccc", 0.75));
    for (const s of S.sts) if (s.next || s.done) glow(lm, s.x, -60, s.next ? 125 : 90, "#ffe8b8", s.next ? 0.62 + sin(t * 3) * 0.1 : 0.4);
    if (S.mon && S.mon.a > 0)
      glow(
        lm,
        S.mon.x + S.mon.dx,
        -56 * S.mon.s,
        (S.fight ? 165 : 120) * S.mon.s,
        S.fight ? "#ffffff" : mix(HUE[S.mon.hue] || "#ffffff", "#ffffff", 0.4),
        S.mon.a * (S.fight ? 0.8 : 0.6),
      );
    if (S.mini) for (const m of S.mini) glow(lm, m.x, -50 * m.s, 110 * m.s, "#ffffff", 0.7 * m.a);
    if (S.spot && !S.spot.got) glow(lm, S.spot.x, S.spot.y, 40, "#ffffff", 0.25 + 0.2 * max(0, sin(t * 2)));
    S.lit?.(lm, t);
    c.save();
    c.globalCompositeOperation = "multiply";
    c.imageSmoothingQuality = "high";
    c.drawImage(LMc, 0, 0, W, H);
    c.restore();
  }
  function dust(x0, x1) {
    if (RM.matches) return;
    c.fillStyle = "#fff3d0";
    const n = 16;
    for (let i = 0; i < n; i++) {
      const k = (t * 0.02 * (1 + hash(i)) + hash(i * 3)) % 1,
        x = x0 + ((((hash(i * 7) * (x1 - x0) + t * 6 * (hash(i) - 0.5)) % (x1 - x0)) + (x1 - x0)) % (x1 - x0)),
        y = -20 - hash(i * 11) * 190 + sin(t * 0.6 + i) * 8;
      c.globalAlpha = 0.32 * sin(k * PI);
      c.beginPath();
      c.arc(x, y, 1.3 + hash(i * 5), 0, TAU);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  /* the alarm box: four wires, one of them is the good one */
  const WIRE = ["#ff4d5e", "#25b79c", "#7a6cf0", "#ffb62e"];
  function device(w) {
    const m = S.mon;
    if (!m) return;
    const age = t - w.t,
      k = min(1, age / 0.42),
      out = w.out ? clamp(1 - (t - w.out) / 0.35) : 1;
    if (out <= 0) {
      S.wire = null;
      return;
    }
    const x = w.x,
      y = -90 * (1 - E.bounce(k));
    if (k > 0.5) shadow(c, x, 2, 24, 0.3);
    c.save();
    c.translate(x, y);
    c.scale(out, out);
    for (let i = 0; i < 4; i++) {
      const a = -16.5 + i * 11,
        q = w.cut[i],
        b = (i - 1.5) * 16;
      if (q == null) {
        if (w.sel === i) L(c, `M${a} -34C${a} -58 ${b} -52 ${b} -76`, "#fff", 11);
        L(c, `M${a} -34C${a} -58 ${b} -52 ${b} -76`, INK, 6.5);
        L(c, `M${a} -34C${a} -58 ${b} -52 ${b} -76`, w.ok ? lt(WIRE[i], 0.25) : WIRE[i], 3.4);
        if (w.ok) {
          const g = (t * 2) % 1;
          glow(c, lerp(a, b, g), -34 - 42 * g, 13, "#fff6cf", 1);
        }
      } else {
        const r = min(1, (t - q) * 4),
          d = sin((t - q) * 9) * 4 * Math.exp(-(t - q) * 2);
        for (const [col, lw] of [
          [INK, 6.5],
          [WIRE[i], 3.4],
        ]) {
          L(c, `M${a} -34Q${a + d} -44 ${a - 5 * r + d} -${50 - 6 * r}`, col, lw);
          L(c, `M${b} -76Q${b + d} -66 ${b + 5 * r + d} -${60 + 3 * r}`, col, lw);
        }
        if (t - q < 0.35) {
          glow(c, a - 3, -52, 22, "#fff2a8", 1 - (t - q) / 0.35);
        }
      }
    }
    /* scissors at the wire you picked */ if (w.sel != null && w.cut[w.sel] == null && !w.ok) {
      const i = w.sel,
        x = (-16.5 + i * 11 + (i - 1.5) * 16) / 2,
        o = 0.3 + 0.24 * abs(sin(t * 6));
      at(c, x + 14, -55, 0, 1, () => {
        for (const k of [-1, 1]) {
          c.save();
          c.rotate(k * o);
          L(c, "M-13 0H5", INK, 5.5);
          L(c, "M-13 0H5", "#f1ecff", 2.6);
          c.restore();
        }
        for (const k of [-1, 1]) {
          c.beginPath();
          c.arc(cos(o) * 9, k * sin(o) * 9 + k * 2, 4.2, 0, TAU);
          c.lineWidth = 5;
          c.strokeStyle = INK;
          c.stroke();
          c.lineWidth = 2.4;
          c.strokeStyle = "#ff6a4d";
          c.stroke();
        }
      });
    }
    F(c, rr(-31, -88, 62, 14, 5), "#5d5680", { dx: -4, lw: 3 });
    F(c, rr(-28, -36, 56, 36, 7), "#4a4468", { dx: -6, dy: -3 });
    F(c, rr(-18, -28, 24, 19, 4), w.ok ? "#2fd09a" : "#1d1830", { sh: 0, hi: 0, lw: 2.4 });
    c.fillStyle = w.ok ? "#0f3d2d" : "#ff5d6e";
    c.font = '400 14px "Tower Display",sans-serif';
    c.textAlign = "center";
    c.fillText(w.ok ? "OK" : 4 - Object.keys(w.cut).length, -6, -13.5);
    const on = w.ok || sin(t * (6 + Object.keys(w.cut).length * 4)) > 0;
    glow(c, 16, -18, 14, w.ok ? "#5ff2b0" : "#ff4d5e", on ? 0.9 : 0.1);
    c.fillStyle = w.ok ? "#5ff2b0" : on ? "#ff6f7d" : "#7a2436";
    c.beginPath();
    c.arc(16, -18, 4.6, 0, TAU);
    c.fill();
    c.restore();
  }
  /* a speech bubble next to the Risk */
  function bubble(q) {
    const k = (t - q.t) / q.d,
      m = S.mon;
    if (k >= 1 || !m || m.a <= 0) {
      S.say = null;
      return;
    }
    const z = k < 0.09 ? E.back(k / 0.09) : k > 0.9 ? (1 - k) / 0.1 : 1;
    c.save();
    c.font = "800 11.500px Nunito,sans-serif";
    if (!q.l) {
      q.l = [];
      let l = "";
      for (const w of q.s.split(" ")) {
        if (c.measureText(l + w).width > 112 && l) {
          q.l.push(l.trim());
          l = "";
        }
        l += w + " ";
      }
      q.l.push(l.trim());
    }
    const w = max(...q.l.map((x) => c.measureText(x).width)) + 20,
      h = q.l.length * 14 + 13,
      x = m.x + m.dx - 34 * m.s,
      y = max(-60 * m.s, -96);
    c.translate(x, y);
    c.scale(z, z);
    F(
      c,
      `M${-w} ${-h}H-4Q6 ${-h} 6 ${-h + 10}V-10Q6 0 -4 0H-8L6 12L-22 0H${-w}Q${-w - 10} 0 ${-w - 10} -10V${-h + 10}Q${-w - 10} ${-h} ${-w} ${-h}Z`,
      "#fffefd",
      { sh: 0, hi: 0, lw: 3 },
    );
    c.fillStyle = "#2a1433";
    c.textAlign = "center";
    q.l.forEach((s, i) => c.fillText(s, -w / 2 - 2, -h + 17 + i * 14));
    c.restore();
  }
  function marker(s) {
    if ((!s.mark && !s.next) || S.fight || S.busy) return;
    const top = s.top || -128,
      b = sin(t * 3.2 + s.x) * 4;
    if (s.next) {
      c.save();
      c.globalAlpha = 0.5 + 0.3 * sin(t * 4);
      c.strokeStyle = "#ffcf4a";
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(s.x, 3, 50 + sin(t * 4) * 4, 9, 0, 0, TAU);
      c.stroke();
      c.restore();
      at(c, s.x, top - 22 + b, 0, 1, () => {
        F(c, "M-17 -34H17Q22 -34 22 -29V-7Q22 -2 17 -2H7L0 8L-7 -2H-17Q-22 -2 -22 -7V-29Q-22 -34 -17 -34Z", "#ffcf4a", { dx: -4, dy: -3 });
        if (s.k === "fight") {
          L(c, "M-9 -26L9 -10M9 -26L-9 -10", INK, 5);
        } else if (s.k === "talk") {
          for (const x of [-8, 0, 8]) {
            c.fillStyle = INK;
            c.beginPath();
            c.arc(x, -18, 2.8, 0, TAU);
            c.fill();
          }
        } else {
          L(c, "M0 -28V-17", INK, 5.5);
          c.fillStyle = INK;
          c.beginPath();
          c.arc(0, -9, 3, 0, TAU);
          c.fill();
        }
      });
    } else if (s.done)
      at(c, s.x, top - 8, 0, 1, () => {
        F(c, circ(11), "#35c98f", { dx: -3, dy: -2, lw: 2.6 });
        L(c, "M-5 0L-1 4L5 -4", "#fff", 3.4);
      });
  }
  function roofBack(x0, x1) {
    const g = ART;
    /* sunrise and far city */ glow(c, CW * 0.72, -60, 330, "#ffdf9a", 0.9);
    c.fillStyle = "#fff2c8";
    c.beginPath();
    c.arc(CW * 0.72, -52, 44, 0, TAU);
    c.fill();
    for (let l = 0; l < 2; l++) {
      c.fillStyle = l ? "#8a4a86" : "#c7718f";
      for (let i = floor(x0 / 40) - 1; i * 40 < x1 + 40; i++) {
        const h = 34 + hash(i * 3 + l * 40) * (l ? 52 : 86);
        c.fillRect(i * 40 + l * 13, -h + 6, 30, h + 10);
      }
    }
    R(c, x0 - 4, 0, x1 - x0 + 8, 260, 0, "#2a1238");
    R(c, x0 - 4, 0, x1 - x0 + 8, 14, 0, "#5c3472");
    R(c, x0 - 4, 0, x1 - x0 + 8, 3, 0, "#8a5aa2");
    for (let i = floor(x0 / 46); i * 46 < x1; i++) {
      c.fillStyle = "#4a2460";
      c.fillRect(i * 46, 20, 40, 18);
      c.fillRect(i * 46 - 22, 42, 40, 18);
    }
    at(c, 64, 0, 0, 1, () => {
      L(c, "M-24 0V-34M24 0V-34", INK, 6);
      F(c, "M-32 -34V-84H32V-34Z", "#a9694a", { dx: -7 });
      F(c, "M-38 -84L0 -110L38 -84Z", "#7d4a38", { sh: 0.2 });
      L(c, "M-32 -66H32M-32 -50H32", "#7d4a38", 3);
    });
    at(c, CW * 2 - 54, 0, 0, 1, () => {
      F(c, rr(-34, -40, 68, 40, 4), "#8f86b0", { dx: -6 });
      at(c, 0, -20, t * 3, 1, () => {
        for (let i = 0; i < 4; i++) at(c, 0, 0, (i / 4) * TAU, 1, () => Gp(c, "M0 0C6 -4 8 -12 2 -15C-4 -12 -4 -4 0 0Z", "#3a3160"));
      });
    });
  }

  /* ---------- the hero ---------- */
  let keyDir = 0,
    goal = null;
  function heroStep(dt) {
    const h = S?.hero;
    if (!h || mode !== "level") return;
    let v = 0;
    if (!S.busy) {
      if (goal) {
        const d = goal.x - h.x;
        if (abs(d) < 5) {
          h.x = goal.x;
          const r = goal.r;
          goal = null;
          r && r();
        } else v = Math.sign(d);
      } else if (keyDir && !panel && !S.fight) v = keyDir;
    }
    if (v) {
      const sp = (goal ? 330 : 260) * dt;
      if (goal && abs(goal.x - h.x) <= sp) h.x = goal.x;
      else h.x = clamp(h.x + v * sp, 46, S.n * CW - 50 - (S.mon && S.mon.a > 0 ? 120 : 0));
      h.dir = v;
      const p = h.ph;
      h.ph += dt * 13;
      h.wk = min(1, h.wk + dt * 8);
      h.lean = lerp(h.lean, 0.55, dt * 8);
      if (floor(p / PI) !== floor(h.ph / PI)) {
        SFX.step();
        if (!RM.matches) puff({ x: h.x - 8 * v, y: -2, vx: -v * 20, vy: -14, g: 20, l: 0.35, s: 3.5, c: "rgba(255,240,220,.7)" });
      }
    } else {
      h.wk = max(0, h.wk - dt * 9);
      if (!S.fight && !S.hold) h.lean = lerp(h.lean, 0, dt * 10);
    }
    const p = S.pet,
      px = h.x - 48 * h.dir,
      d = px - p.x;
    if (abs(d) > 4) {
      p.x += clamp(d, -300 * dt, 300 * dt);
      p.dir = Math.sign(d);
      p.ph += dt * 13;
      p.wk = min(1, p.wk + dt * 8);
    } else {
      p.wk = max(0, p.wk - dt * 8);
      p.dir = h.dir;
    }
    for (const k of S.coins)
      if (!k.got && abs(k.x - h.x) < 18) {
        k.got = 1;
        S.onCoin?.();
        SFX.coin((S.coinN = (S.coinN || 0) + 1));
        burst(k.x, k.y, 5, { k: "dot", c: "#ffe9a0", v: 90, l: 0.4, s: 2.6 });
        text(k.x, k.y - 8, "+1", { s: 15, col: "#ffcf4a", l: 0.7 });
      }
  }
  const walkTo = (x) =>
    new Promise((r) => {
      if (!S || (RM.matches && abs(S.hero.x - x) < 2)) {
        r();
        return;
      }
      if (goal?.r) goal.r();
      goal = { x, r };
    });
  const stop = () => {
    if (goal) {
      const r = goal.r;
      goal = null;
      r && r();
    }
  };

  /* ---------- fighting ---------- */
  const WORDS = ["EVIDENCE", "TESTED", "VERIFIED", "CONTROLLED", "CONFIRMED", "REVIEWED"];
  const FX = {
    fog(v) {
      const s = S;
      if (!s || (s.fog || 0) === v) return;
      const a = s.fogv || 0;
      s.fog = v;
      tw(v ? 700 : 420, (k) => {
        s.fogv = lerp(a, v, k);
      });
    },
    async enter() {
      const m = S.mon,
        h = S.hero;
      S.fight = 1;
      S.busy = 1;
      h.hold = "stamp";
      h.pose = "stand";
      h.dir = 1;
      h.mood = "focus";
      S.fx = (h.x + m.x) / 2 + 4;
      m.m = "mad";
      SFX.roar();
      shk = 0.7;
      await tw(
        520,
        (k) => {
          m.s = m.s0 * (1 + 0.16 * sin(k * PI));
          m.sq = sin(k * TAU) * 0.08;
        },
        E.lin,
      );
      m.m = "idle";
    },
    /* a light hit: a rolled-up paper */
    async light() {
      const m = S.mon,
        h = S.hero;
      h.pose = "wind";
      h.mood = "focus";
      await tw(130, () => {});
      h.pose = "throw";
      SFX.swing();
      const p = { x: h.x + 26, y: -72 };
      S.over = (c) =>
        at(c, p.x, p.y, t * 18, 1, () => {
          F(c, rr(-9, -7, 18, 14, 2), "#fffaf0", { sh: 0.12, lw: 2.4 });
          L(c, "M-5 -2H5M-5 2H3", "#a3acc4", 1.8);
        });
      const x1 = m.x - 22 * m.s,
        y1 = -58 * m.s;
      await tw(
        230,
        (k) => {
          p.x = lerp(h.x + 26, x1, k);
          p.y = lerp(-72, y1, k) - sin(k * PI) * 30;
        },
        E.lin,
      );
      S.over = null;
      SFX.light();
      hitMon(0.35);
      burst(x1, y1, 8, { k: "paper", c: "#fffaf0", v: 150, s: 4 });
      h.pose = "stand";
      await wait(260);
      h.mood = "idle";
    },
    /* a sure hit: jump, stamp, slam */
    async slam(big) {
      const m = S.mon,
        h = S.hero,
        x0 = h.x,
        x1 = m.x - 58 * m.s;
      h.pose = "up";
      h.mood = "focus";
      await tw(120, (k) => {
        h.sq = 0.14 * k;
      });
      SFX.swing();
      await tw(
        280,
        (k) => {
          h.sq = 0.14 * (1 - k);
          h.x = lerp(x0, x1, k);
          h.y = -96 * sin(min(1, k * 1.05) * PI * 0.62);
          h.lean = lerp(0, -0.4, k);
        },
        E.out,
      );
      const y = h.y;
      await tw(
        110,
        (k) => {
          h.y = lerp(y, 0, k);
          h.lean = lerp(-0.4, 1.5, k);
          if (k > 0.5) h.pose = "slam";
        },
        E.in,
      );
      h.pose = "slam";
      SFX.slam();
      shk = big ? 1.3 : 0.9;
      flash = big ? 0.5 : 0.28;
      flashC = "#fff6dc";
      hitMon(1);
      const ix = m.x - 18 * m.s,
        iy = -44 * m.s;
      m.marks.push({
        x: (random() - 0.5) * 20,
        y: -46 + (random() - 0.5) * 22,
        r: (random() - 0.5) * 0.5,
        s: WORDS[(random() * WORDS.length) | 0],
        t,
      });
      puff({ x: ix, y: iy, k: "ring", c: "#fff6dc", s: 86, l: 0.4, w: 9 });
      burst(ix, iy, big ? 26 : 16, { k: "star", c: ["#ffcf4a", "#ff6a4d", "#fff6dc"], v: big ? 330 : 250, s: 6, l: 0.65, g: 300 });
      if (big) burst(ix, iy, 14, { k: "glow", c: "#ff8a3a", v: 200, s: 16, l: 0.5, g: -60 });
      if (!RM.matches) {
        slow = 0.25;
        setTimeout(() => (slow = 1), 95);
      }
      await tw(170, (k) => {
        h.sq = 0.16 * (1 - k);
      });
      await tw(
        250,
        (k) => {
          h.x = lerp(x1, x0, k);
          h.y = -34 * sin(k * PI);
          h.lean = lerp(1.5, 0, k);
          if (k > 0.35) h.pose = "stand";
        },
        E.io,
      );
      h.y = 0;
      h.sq = 0;
      h.mood = "idle";
    },
    /* the Risk hits back */
    async hurt(hard) {
      const m = S.mon,
        h = S.hero,
        x0 = m.x;
      m.m = "glee";
      await tw(150, (k) => {
        m.dx = 16 * k;
        m.sq = 0.1 * k;
      });
      SFX.swing();
      await tw(
        150,
        (k) => {
          m.dx = lerp(16, -(m.x - h.x) + 58, k);
          m.dy = -26 * sin(k * PI);
          m.sq = -0.08;
        },
        E.in,
      );
      SFX.hurt();
      shk = hard ? 1.1 : 0.7;
      flash = 0.42;
      flashC = "#ff3b5c";
      h.pose = "hurt";
      h.mood = "hurt";
      burst(h.x + 12, -58, 12, { c: ["#ff4d6d", "#ffb0bd", "#fff"], v: 210, s: 4 });
      puff({ x: h.x, y: -104, k: "heart", vy: -60, g: 200, s: 12, l: 0.9, vr: 1 });
      if (hard) puff({ x: h.x + 12, y: -96, k: "heart", vx: 40, vy: -70, g: 210, s: 9, l: 0.9, vr: 3 });
      const hx = h.x;
      tw(320, (k) => {
        h.x = hx - 26 * sin(k * PI);
        h.lean = -1.5 * (1 - k);
      });
      await tw(
        300,
        (k) => {
          m.dx = lerp(-(m.x - h.x) + 58, 0, k);
          m.sq = 0;
          m.dy = -12 * sin(k * PI);
        },
        E.io,
      );
      m.dx = 0;
      m.dy = 0;
      m.m = "idle";
      await wait(150);
      h.pose = "stand";
      h.x = hx;
      h.mood = "worry";
      tw(1200, () => {}).then(() => {
        if (h.mood === "worry") h.mood = "idle";
      });
    },
    async block() {
      const m = S.mon,
        h = S.hero;
      m.m = "glee";
      SFX.swing();
      await tw(
        170,
        (k) => {
          m.dx = -(m.x - h.x - 92) * k;
          m.dy = -20 * sin(k * PI);
        },
        E.in,
      );
      SFX.block();
      shk = 0.5;
      puff({ x: h.x + 40, y: -56, k: "ring", c: "#8fe6ff", s: 70, l: 0.4, w: 8 });
      burst(h.x + 42, -56, 12, { k: "star", c: ["#8fe6ff", "#fff"], v: 200, s: 5 });
      m.m = "hurt";
      tw(420, (k) => {
        h.shield = 1 - k;
      });
      await tw(320, (k) => {
        m.dx = lerp(-(m.x - h.x - 92), 0, k);
        m.dy = -40 * sin(k * PI);
        m.r = 0.3 * sin(k * PI);
      });
      m.r = 0;
      m.m = "idle";
    },
    shield(on) {
      const h = S.hero;
      tw(260, (k) => {
        h.shield = on ? k * 0.9 : (1 - k) * 0.9;
      });
      if (on) SFX.block();
    },
    heal() {
      const h = S.hero;
      SFX.good();
      for (let i = 0; i < 8; i++)
        puff({ x: h.x + (random() - 0.5) * 40, y: -20 - random() * 50, vy: -60, g: -20, k: "heart", s: 7, l: 0.9 });
    },
    /* the wire goes: right wire kept, wrong one explodes */
    aim(i) {
      const w = S.wire;
      if (w) w.sel = i < 0 ? null : i;
    },
    wires() {
      const h = S.hero,
        m = S.mon;
      S.wire = { t, cut: {}, x: (h.x + m.x - 34 * m.s) / 2 + 6 };
      SFX.spawn();
    },
    snip(i = 0) {
      const w = S.wire;
      shk = 0.18;
      if (w) {
        w.cut[i] = t;
        burst(w.x - 16 + i * 11, -50, 8, { k: "star", c: ["#ffe45c", WIRE[i]], v: 150, s: 4 });
      }
    },
    unwire(ok) {
      const w = S.wire;
      if (!w) return;
      if (ok) {
        w.ok = 1;
        const s = S;
        setTimeout(() => {
          if (s.wire === w) w.out = t;
        }, 900);
      } else w.out = t;
    },
    async boom() {
      FX.unwire(0);
      SFX.boom();
      shk = 1.2;
      flash = 0.6;
      flashC = "#ffb14a";
      burst((S.hero.x + S.mon.x) / 2, -50, 30, { k: "glow", c: ["#ff8a3a", "#ffcf4a", "#ff4d6d"], v: 260, s: 26, l: 0.6, g: -40 });
      await FX.hurt(0);
    },
    async ko() {
      const m = S.mon,
        h = S.hero;
      m.m = "ko";
      S.busy = 1;
      if (!RM.matches) slow = 0.35;
      setTimeout(() => (slow = 1), 520);
      SFX.boom();
      shk = 1.5;
      flash = 0.9;
      flashC = "#ffffff";
      for (let i = 0; i < 3; i++)
        puff({ x: m.x, y: -50 * m.s, k: "ring", c: ["#fff6dc", "#ffcf4a", "#ff6a4d"][i], s: 90 + i * 60, l: 0.5 + i * 0.15, w: 10 });
      burst(m.x, -50 * m.s, 34, { k: "star", c: CONF, v: 380, s: 7, l: 1.1 });
      h.pose = "cheer";
      h.mood = "happy";
      h.hold = null;
      await tw(420, (k) => {
        m.r = k * 0.5;
        m.dy = -30 * sin(k * PI);
        m.dx = 20 * k;
      });
      await tw(
        420,
        (k) => {
          m.s = m.s0 * (1 - k);
          m.r = 0.5 + k * 7;
          m.dy = -52 * k;
          m.a = 1 - k * 0.3;
        },
        E.in,
      );
      m.a = 0;
      SFX.flip();
      burst(m.x + 20, -60, 18, { k: "glow", c: HUE[m.hue] || "#fff", v: 140, s: 18, l: 0.6, g: -40 });
    },
    async lights() {
      for (let i = 0; i < S.n; i++) {
        const q = S.on[i];
        SFX.light_on();
        tw(
          420,
          (k, r) => {
            S.on[i] = r < 0.7 && ((r * 13) | 0) % 3 === 1 ? q : lerp(q, 1, k);
          },
          E.lin,
          i * 0,
        );
        await wait(90);
      }
      if (!RM.matches)
        for (let i = 0; i < 46; i++)
          puff({
            x: S.hero.x - 150 + random() * 330,
            y: -CH - random() * 60,
            vx: (random() - 0.5) * 50,
            vy: 60 + random() * 70,
            g: 26,
            l: 2.6,
            k: "conf",
            s: 4.5,
            c: CONF[(random() * 6) | 0],
            vr: (random() - 0.5) * 10,
            dr: 1,
          });
    },
    async lose() {
      const h = S.hero,
        m = S.mon;
      h.pose = "sad";
      h.mood = "worry";
      h.hold = null;
      m.m = "glee";
      SFX.lose();
      await tw(700, (k) => {
        m.s = m.s0 * (1 + 0.18 * k);
      });
    },
    say(s, d = 2.6) {
      if (S && S.mon) S.say = { s, t, d };
    },
    async grow(p) {
      const m = S.mon,
        s = S,
        a = s.dark || "#5546a0",
        b = ["", "#8a2f52", "#3f6496"][p];
      if (b)
        tw(700, (k) => {
          s.dark = mix(a, b, k);
        });
      SFX.roar();
      shk = 1;
      flash = 0.4;
      flashC = HUE[m.hue] || "#ff4d6d";
      m.m = "mad";
      await tw(
        620,
        (k, r) => {
          m.s = m.s0 * (1 + 0.1 * sin(r * PI * 3) * (1 - r));
          m.fl = abs(sin(r * PI * 4)) * 0.7 * (1 - r);
        },
        E.lin,
      );
      m.fl = 0;
      m.m = "idle";
    },
  };
  function hitMon(k) {
    const m = S.mon;
    m.m = "hurt";
    tw(
      320,
      (e, r) => {
        m.fl = r < 0.35 ? 0.9 : 0;
        m.dx = 22 * k * sin(r * PI);
        m.r = 0.16 * k * sin(r * PI);
        m.sq = 0.22 * k * (1 - r) * cos(r * 9);
      },
      E.lin,
    ).then(() => {
      m.dx = 0;
      m.r = 0;
      m.sq = 0;
      m.fl = 0;
      if (m.m === "hurt") m.m = "idle";
    });
  }

  /* ---------- the tower ---------- */
  const TWR = { rows: [], h: 0, w: 0, x: 0, fh: 132, s: 0.5, sh: 54, sc: null, lift: 0, car: null, hero: 1 };
  function buildRows() {
    const fh = TWR.fh,
      rows = [];
    rows.push({ k: "street", h: 190 });
    for (const d of G.DK) {
      rows.push({ k: "sign", d, h: d === "f" ? 64 : 86 });
      for (const x of G.zone(d)) rows.push({ k: "floor", t: x, d, h: fh });
      rows.push({ k: "boss", d, h: Math.round(fh * 1.45) });
    }
    rows.push({ k: "roof", h: 420 });
    let y = 0;
    for (let i = rows.length - 1; i >= 0; i--) {
      rows[i].y = y;
      y += rows[i].h;
    }
    TWR.rows = rows;
    TWR.h = y;
    rows.forEach((r, i) => {
      r.i = i;
      if (r.k !== "roof") r.al = clamp(1 - (r.y + r.h) / y);
    });
  }
  function towerSize() {
    TWR.fh = W < 520 ? 120 : 136;
    TWR.w = min(W - (W < 520 ? 12 : 40), 760);
    TWR.x = Math.round((W - TWR.w) / 2);
    TWR.sh = W < 520 ? 46 : 58;
    TWR.s = TWR.fh / (CH + SL);
    if (G.T.length) buildRows();
    SC.clear();
  }
  const SC = new Map();
  /* one floor as a picture: the same rooms you walk through, seen from far away */
  function strip(r) {
    const s = TWR.s,
      w = TWR.w - TWR.sh - 14,
      k = r.i + "|" + w + "|" + D;
    let q = SC.get(k);
    if (q) {
      SC.delete(k);
      SC.set(k, q);
      return q;
    }
    q = document.createElement("canvas");
    q.width = Math.ceil(w * D);
    q.height = Math.ceil(r.h * D);
    const g = q.getContext("2d"),
      sc = r.k === "boss" ? r.h / (CH + SL) : s;
    g.scale(D * sc, D * sc);
    g.translate(0, CH);
    const sd = seedOf(r);
    for (let i = 0; i * CW * sc < w; i++) {
      g.save();
      g.translate(i * CW, 0);
      chunk(g, r.d, i, sd, r.al);
      g.restore();
    }
    SC.set(k, q);
    if (SC.size > 18) SC.delete(SC.keys().next().value);
    return q;
  }
  const seedOf = (r) => (r.k === "boss" ? 70 + G.DK.indexOf(r.d) : r.t.no);
  const silh = new Map();
  function shade(id, b, hue, acc, s) {
    const k = id + s.toFixed(2) + D;
    let q = silh.get(k);
    if (q) return q;
    q = document.createElement("canvas");
    q.width = q.height = Math.ceil(170 * s * D);
    const g = q.getContext("2d");
    g.scale(s * D, s * D);
    g.translate(85, 150);
    monster(g, b, hue, acc, { t: 1, m: "idle", seed: 3 });
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "rgba(23,9,46,.86)";
    g.fillRect(-90, -160, 190, 180);
    if (silh.size > 60) silh.clear();
    silh.set(k, q);
    return q;
  }
  const NPCS = ["sarah", "daniel", "emily", "tom", "ana", "omar", "claire", "lucas", "marcus", "elena", "helen"];
  function sky(sc) {
    const a = (y) => 1 - (y + sc) / TWR.h,
      g = c.createLinearGradient(0, 0, 0, H);
    for (let i = 0; i <= 5; i++) g.addColorStop(i / 5, skyAt(a((H * i) / 5)));
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    const top = 1 - sc / TWR.h,
      bot = 1 - (sc + H) / TWR.h,
      mid = (top + bot) / 2;
    for (let i = 0; i < 110; i++) {
      const y = (hash(i * 3.7) * H * 3 - sc * 0.12) % (H * 1.2),
        yy = y < 0 ? y + H * 1.2 : y,
        al = clamp((a(yy) - 0.24) * 3) * clamp((1.01 - a(yy)) * 22);
      if (al <= 0) continue;
      c.globalAlpha = al * (0.45 + 0.55 * abs(sin(t * (0.5 + hash(i)) + i)));
      c.fillStyle = "#fff6dc";
      const r = hash(i * 9) * 1.5 + 0.5;
      c.fillRect(hash(i * 5.1) * W, yy, r, r);
    }
    c.globalAlpha = 1;
    const my = H * 0.24 + (TWR.h * (1 - 0.62) - sc - H * 0.4) * 0.16;
    if (my > -90 && my < H + 90) {
      const mx = W > 900 ? W * 0.88 : W * 0.82;
      glow(c, mx, my, 130, "#fff0c8", 0.4);
      c.fillStyle = "#fff3d6";
      c.beginPath();
      c.arc(mx, my, 34, 0, TAU);
      c.fill();
      c.fillStyle = "#ecd9b8";
      for (const [x, y, r] of [
        [-10, -6, 7],
        [9, 8, 9],
        [6, -14, 4],
      ]) {
        c.beginPath();
        c.arc(mx + x, my + y, r, 0, TAU);
        c.fill();
      }
    }
    if (top > 0.96) {
      const sy = H * 0.62 - sc * 0.5;
      glow(c, W * 0.24, sy, W * 0.42 + 80, "#ffd89a", 0.85);
      c.fillStyle = "#fff2cc";
      c.beginPath();
      c.arc(W * 0.24, sy, 40, 0, TAU);
      c.fill();
    }
    for (let i = 0; i < 18; i++) {
      const ca = 0.1 + hash(i * 7.3) * 0.8,
        y = (TWR.h * (1 - ca) - sc - H / 2) * 0.55 + H / 2;
      if (y < -80 || y > H + 80) continue;
      const s = 0.7 + hash(i) * 1.1,
        x = ((hash(i * 3) * W * 1.6 + t * (5 + hash(i * 2) * 9)) % (W + 360)) - 180;
      c.globalAlpha = 0.16 + 0.14 * hash(i * 11);
      c.fillStyle = mix(skyAt(ca), "#ffffff", 0.6);
      c.beginPath();
      c.ellipse(x, y, 70 * s, 17 * s, 0, 0, TAU);
      c.ellipse(x - 32 * s, y + 5 * s, 42 * s, 13 * s, 0, 0, TAU);
      c.ellipse(x + 24 * s, y - 12 * s, 36 * s, 17 * s, 0, 0, TAU);
      c.fill();
    }
    c.globalAlpha = 1;
    /* a plane now and then */ const pk = (t * 0.03) % 1;
    if (pk < 0.5 && mid > 0.3) {
      const x = W * 1.2 - pk * 2 * W * 1.4,
        y = H * 0.2 + sin(pk * 9) * 10;
      c.fillStyle = "#dfe4f3";
      c.fillRect(x, y, 3, 2);
      c.globalAlpha = sin(t * 8) > 0 ? 1 : 0.1;
      glow(c, x, y, 9, "#ff4d6d", 1);
      c.globalAlpha = 1;
    }
    for (let l = 0; l < 3; l++) {
      const pr = [0.3, 0.5, 0.74][l],
        base = H - (TWR.h - H - sc) * -pr;
      const y0 = H + (TWR.h - H - sc) * pr - [-0, -0, -0][l];
      const Y = y0 - [30, 20, 6][l];
      if (Y - 330 > H) continue;
      c.fillStyle = mix(skyAt([0.09, 0.1, 0.12][l]), "#1b0c34", [0.4, 0.62, 0.8][l]);
      const bw = [46, 62, 84][l];
      for (let i = -1; i * bw < W + bw; i++) {
        const h = [120, 96, 70][l] + hash(i * 3.1 + l * 19) * [190, 150, 110][l],
          x = i * bw + hash(i + l) * 12;
        c.fillRect(x, Y - h, bw * 0.86, h + 400);
        if (hash(i * 7 + l) > 0.7) c.fillRect(x + bw * 0.4, Y - h - 22, 3, 24);
      }
      c.fillStyle = "rgba(255,214,130,.62)";
      for (let i = -1; i * bw < W + bw; i++) {
        const h = [120, 96, 70][l] + hash(i * 3.1 + l * 19) * [190, 150, 110][l],
          x = i * bw + hash(i + l) * 12;
        for (let a = 0; a < 6; a++)
          for (let b = 0; b < h / 16; b++)
            if (hash(i * 13 + a * 3.3 + b * 7.1 + l) > 0.72) c.fillRect(x + 6 + a * bw * 0.13, Y - h + 9 + b * 15, 3, 4.5);
      }
    }
  }
  function drawTower(sc) {
    sky(sc);
    const { x, w, sh, s } = TWR,
      ix = x + sh,
      iw = w - sh - 14,
      cur = TWR.cur,
      dl = G.dueFloors();
    c.fillStyle = "rgba(15,4,30,.3)";
    c.fillRect(x + w, TWR.rows.at(-1).h - sc + 2, 18, TWR.h);
    for (const r of TWR.rows) {
      const y = r.y - sc;
      if (y > H + 10 || y + r.h < -140) continue;
      if (r.k === "street") {
        street(y, r.h);
        continue;
      }
      if (r.k === "roof") {
        roof(y, r.h);
        continue;
      }
      c.fillStyle = "#2b1239";
      c.fillRect(x, y, w, r.h + 1);
      /* the lift shaft */ c.fillStyle = "#190a26";
      c.fillRect(x + 6, y, sh - 10, r.h + 1);
      c.fillStyle = "#3b1d4d";
      c.fillRect(x + 13, y, 2.5, r.h + 1);
      c.fillRect(x + sh - 13, y, 2.5, r.h + 1);
      c.fillStyle = "#5c3472";
      c.fillRect(x, y, 6, r.h + 1);
      c.fillStyle = "#7a4b94";
      c.fillRect(x, y, 2, r.h + 1);
      c.fillStyle = "#43215a";
      c.fillRect(x + w - 14, y, 14, r.h + 1);
      c.fillStyle = "#5c3472";
      c.fillRect(x + w - 14, y, 3, r.h + 1);
      if (r.k === "sign") {
        signRow(r, x, y, w, sh);
        continue;
      }
      const q = strip(r),
        sc2 = r.k === "boss" ? r.h / (CH + SL) : s,
        st = r.k === "floor" ? G.stars(r.t.id) : G.S.boss[r.d] >= 70 ? 3 : 0,
        isCur = cur && r.i === cur.i,
        back = r.k === "floor" && dl[r.t.id];
      let on = st ? 1 : 0;
      if (r.flick != null) on = r.flick;
      else if (back) on = sin(t * 7 + r.i) > 0.72 || sin(t * 1.7 + r.i * 3) > 0.93 ? 0.15 : 0.92;
      c.save();
      c.beginPath();
      c.rect(ix, y, iw, r.h);
      c.clip();
      c.drawImage(q, ix, y, iw, r.h);
      c.translate(ix, y + CH * sc2);
      c.scale(sc2, sc2);
      const N = iw / sc2;
      if (on > 0.05 || isCur)
        for (let i = 0; i * CW < N; i++) {
          c.save();
          c.translate(i * CW, 0);
          live(c, r.d, i, seedOf(r), t, on);
          c.restore();
        }
      if (on < 1) {
        c.fillStyle = `rgba(24,9,52,${(isCur ? 0.56 : 0.7) * (1 - on)})`;
        c.fillRect(0, -CH, N, CH + 12);
      }
      if (on > 0.05)
        for (let i = 0; i * CW < N; i++) {
          c.save();
          c.translate(i * CW, 0);
          cone(c, r.d, on * 0.85, t, i);
          c.restore();
        }
      const mx = N - (r.k === "boss" ? 118 : 78);
      if (r.k === "boss") {
        const b = G.BOSS[r.d],
          o = bossLook(r.d);
        if (st) {
          at(c, mx, 0, 0, 0.62, () => {
            shadow(c, 0, 2, 40);
            monster(c, o.type, o.hue, o.acc, { t, m: "sleep", seed: r.i });
          });
        } else {
          glow(c, mx, -70, 150, HUE[o.hue], 0.4);
          shadow(c, mx, 2, 60);
          at(c, mx, 0, 0, 1.45, () => monster(c, o.type, o.hue, o.acc, { t: t + r.i, m: "idle", seed: r.i }));
        }
        if (st) for (let i = 0; i < 2; i++) staff(r, i, N);
      } else {
        const m = G.RK[r.t.id],
          seen = st || isCur || G.S.seen["m" + r.t.id];
        if (!st) {
          if (seen) {
            glow(c, mx, -54, 112, HUE[m.c], 0.5);
            shadow(c, mx, 2, 40);
            at(c, mx, 0, 0, 1.12, () => monster(c, m.b, m.c, m.a, { t: t + r.i, m: "idle", seed: r.i }));
          } else {
            const k = shade(r.i, m.b, m.c, m.a, sc2 * 1.12);
            glow(c, mx, -54, 92, "#7a4bd0", 0.34);
            c.drawImage(k, mx - 85 * 1.12, -150 * 1.12, 170 * 1.12, 170 * 1.12);
          }
        } else if (back) {
          glow(c, mx, -46, 90, HUE[m.c], 0.55);
          shadow(c, mx, 2, 32);
          const hop = abs(sin(t * 5 + r.i)) * 7;
          at(c, mx + sin(t * 1.6 + r.i) * 16, -hop, 0, 0.86, () => monster(c, m.b, m.c, m.a, { t: t + r.i, m: "glee", seed: r.i }));
        } else {
          at(c, mx + 18, 0, 0, 0.42, () => {
            shadow(c, 0, 3, 38, 0.24);
            monster(c, m.b, m.c, m.a, { t: t + r.i, m: "sleep", seed: r.i });
          });
          if (hash(floor(t * 1.2) + r.i) > 0.5) {
            const k = (t * 1.2) % 1;
            c.globalAlpha = 1 - k;
            c.fillStyle = "#fff";
            c.font = '400 17px "Tower Display",sans-serif';
            c.fillText("z", mx + 2 - k * 8, -52 - k * 22);
            c.globalAlpha = 1;
          }
        }
        if (st && !back) for (let i = 0; i < st; i++) staff(r, i, N);
        if (st === 3) {
          const g = ART;
          for (let i = 0; i < N; i += 46) {
            c.strokeStyle = "rgba(120,60,30,.5)";
            c.lineWidth = 1.5;
            c.beginPath();
            c.moveTo(i, -CH + 16);
            c.quadraticCurveTo(i + 23, -CH + 34, i + 46, -CH + 16);
            c.stroke();
            for (let j = 0; j < 3; j++) {
              c.fillStyle = CONF[((i / 46 + j) % 5) | 0];
              c.beginPath();
              const px = i + 8 + j * 15,
                py = -CH + 21 + (j === 1 ? 4 : 0);
              c.moveTo(px - 5, py);
              c.lineTo(px + 5, py);
              c.lineTo(px, py + 11);
              c.fill();
            }
          }
        }
      }
      if (isCur && TWR.hero && !TWR.car) {
        const hx = 66;
        glow(c, hx + 20, -50, 120, "#ffe9b8", 0.35);
        if (G.S.wear.pet) {
          shadow(c, hx + 46, 2, 13, 0.25);
          at(c, hx + 46, 0, 0, -1, () => pet(c, G.S.wear.pet, { t }), 1);
        }
        shadow(c, hx, 2, 20);
        at(c, hx, 0, 0, 1.05, () =>
          person(c, LOOKS.adam, {
            t,
            hold: st ? null : "torch",
            mood: TWR.mood || "idle",
            pose: TWR.pose || "stand",
            suit: SUITS[G.S.wear.suit] || SUITS.coral,
            hatK: G.S.wear.hat || null,
          }),
        );
      }
      c.restore();
      if (isCur) {
        c.strokeStyle = "#ffcf4a";
        c.lineWidth = 3;
        c.globalAlpha = 0.65 + 0.35 * sin(t * 3.5);
        c.strokeRect(ix + 1.5, y + 1.5, iw - 3, r.h - 3);
        c.globalAlpha = 1;
      }
    }
    /* the lift */ {
      const ly = (TWR.car ? TWR.car.y : TWR.lift) - sc,
        cw = sh - 14;
      if (ly > -200 && ly < H + 200) {
        c.strokeStyle = "#8f7aa8";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x + sh / 2, max(-10, TWR.rows.at(-1).h - sc));
        c.lineTo(x + sh / 2, ly - TWR.fh * 0.62);
        c.stroke();
        const h = TWR.fh * 0.62;
        at(c, x + 7, ly - h, 0, 1, () => {
          R(c, 0, 0, cw, h, 5, "#d9cdec");
          R(c, 3, 5, cw - 6, h - 9, 3, TWR.car ? "#ffe9ad" : "#8d7ab0");
          if (TWR.car) {
            c.save();
            c.beginPath();
            c.rect(3, 5, cw - 6, h - 9);
            c.clip();
            at(c, cw / 2, h - 5, 0, (h - 14) / 104, () =>
              person(c, LOOKS.adam, { t, mood: "happy", suit: SUITS[G.S.wear.suit] || SUITS.coral, hatK: G.S.wear.hat || null }),
            );
            c.restore();
          }
          R(c, 0, h - 5, cw, 5, 2, "#a896c6");
          R(c, cw / 2 - 1, 5, 2, h - 10, 0, "rgba(60,30,90,.35)");
        });
      }
    }
  }
  function staff(r, i, N) {
    const who = NPCS[(r.i * 3 + i * 4) % NPCS.length],
      x = N * (0.26 + i * 0.17) + hash(r.i + i) * 30;
    if (x > N - 190) return;
    shadow(c, x, 2, 18, 0.25);
    at(
      c,
      x,
      0,
      0,
      hash(r.i * 2 + i) > 0.5 ? 1 : -1,
      () =>
        person(c, LOOKS[who], {
          t: t + i * 3 + r.i,
          pose: ["stand", "read", "think", "point"][(r.i + i) % 4],
          hold: (r.i + i) % 4 === 1 ? "folder" : null,
          mood: i === 1 ? "happy" : "idle",
        }),
      1,
    );
  }
  const BL = {
    f: ["mask", "white", "blank"],
    d1: ["stamp", "red", ""],
    d2: ["golem", "butter", "crown"],
    d3: ["plant", "mint", ""],
    d4: ["cloud", "navy", "storm"],
    d5: ["mask", "plum", "many"],
    x: ["clock", "violet", "cap"],
  };
  const bossLook = (d) => ({ type: BL[d][0], hue: BL[d][1], acc: BL[d][2] });
  function signRow(r, x, y, w, sh) {
    const z = Z[r.d];
    R(c, x - 10, y, w + 20, r.h, 6, "#3b1d4d");
    R(c, x - 10, y, w + 20, 5, 3, "#7a4b94");
    R(c, x - 10, y + r.h - 6, w + 20, 6, 3, "#1c0b29");
    for (let i = 0; i < w; i += 34) {
      c.fillStyle = "#54305f";
      c.beginPath();
      c.arc(x + i + 8, y + r.h - 13, 2.2, 0, TAU);
      c.fill();
    }
    const n = floor((w - 20) / 22);
    for (let i = 0; i < n; i++) {
      const on = (floor(t * 3) + i) % 4 !== 0;
      c.fillStyle = on ? z.trim : dk(z.trim, 0.6);
      c.beginPath();
      c.arc(x + 14 + i * 22, y + 11, 2.8, 0, TAU);
      c.fill();
    }
    glow(c, x + w / 2, y + r.h / 2, w * 0.42, z.trim, 0.16);
  }
  function street(y, h) {
    const g = y + h - 58;
    c.fillStyle = skyAt(0);
    const { x, w } = TWR;
    /* entrance */ R(c, x - 4, y, w + 8, h - 58, 0, "#3b1d4d");
    R(c, x - 4, y, w + 8, 5, 0, "#7a4b94");
    for (const s of [0, 1]) {
      const px = x + w * (s ? 0.78 : 0.05),
        pw = w * 0.17;
      R(c, px, y + 22, pw, h - 96, 4, "#ffd98f");
      R(c, px + pw / 2 - 2, y + 22, 4, h - 96, 0, "#3b1d4d");
      glow(c, px + pw / 2, y + 60, pw, "#ffdf9a", 0.35);
    }
    const dw = min(170, w * 0.36),
      dx = x + w / 2 - dw / 2;
    R(c, dx - 10, y + 30, dw + 20, h - 88, 6, "#5c3472");
    R(c, dx, y + 38, dw, h - 96, 3, "#ffe9ad");
    glow(c, dx + dw / 2, y + h - 90, dw, "#ffe2a0", 0.5);
    for (let i = 1; i < 4; i++) R(c, dx + (dw / 4) * i - 2, y + 38, 4, h - 96, 0, "#5c3472");
    F(c, `M${dx - 24} ${y + 34}L${dx - 8} ${y + 12}H${dx + dw + 8}L${dx + dw + 24} ${y + 34}Z`, "#ff6a4d", { dx: -4, dy: -3, lw: 2.5 });
    for (let i = 0; i < 6; i++) {
      c.fillStyle = "#fffaf0";
      const a = dx - 24 + ((dw + 48) / 6) * i;
      if (i % 2) c.fillRect(a, y + 30, (dw + 48) / 6, 6);
    }
    /* pavement and road */ R(c, 0, g, W, 14, 0, "#8a6f96");
    R(c, 0, g, W, 3, 0, "#b79ac2");
    R(c, 0, g + 14, W, 60, 0, "#2b1c3d");
    for (let i = -1; i < W / 70 + 1; i++) R(c, i * 70 + 20, g + 34, 34, 4, 2, "#ffcf4a");
    for (let i = 0; i < 5; i++) {
      const lx = [0.06, 0.94, -0.1, 1.1, 0.5][i] * W;
      if (i > 3) continue;
      L(c, `M${lx} ${g}V${g - 92}`, "#1f0f30", 5);
      L(c, `M${lx} ${g - 90}q0 -10 ${i % 2 ? -14 : 14} -10`, "#1f0f30", 5);
      glow(c, lx + (i % 2 ? -16 : 16), g - 96, 46, "#ffe2a0", 0.8);
      c.fillStyle = "#fff6cf";
      c.beginPath();
      c.arc(lx + (i % 2 ? -16 : 16), g - 97, 5, 0, TAU);
      c.fill();
    }
    for (let i = 0; i < 3; i++) {
      const v = [46, -62, 80][i],
        col = ["#54baff", "#ffcf4a", "#ff6a4d"][i],
        X = ((((t * v + i * 430) % (W + 260)) + W + 260) % (W + 260)) - 130,
        Y = g + [44, 60, 46][i];
      c.save();
      c.translate(X, Y);
      c.scale(v > 0 ? 1 : -1, 1);
      glow(c, 62, -8, 34, "#fff0b0", 0.6);
      F(c, "M-40 0V-12Q-40 -16 -34 -17L-22 -19L-12 -30H14L26 -18L38 -15Q42 -13 42 -8V0Z", col, { dx: -5, lw: 2.6 });
      Gp(c, "M-9 -27H0V-19H-16ZM4 -27H12L20 -19H4Z", "#d8f2ff");
      for (const q of [-24, 24]) {
        at(c, q, 0, t * v * 0.1, 1, () => F(c, circ(7), "#2a2038", { lw: 2.6, sh: 0 }));
      }
      c.restore();
    }
  }
  function roof(y, h) {
    const { x, w } = TWR,
      b = y + h;
    R(c, x - 12, b - 26, w + 24, 28, 4, "#4a2460");
    R(c, x - 12, b - 26, w + 24, 5, 3, "#8a5aa2");
    for (let i = 0; i < w; i += 30) R(c, x + i, b - 34, 16, 10, 2, "#4a2460");
    at(c, x + w * 0.16, b - 32, 0, min(1, w / 620) * 1.05, () => {
      L(c, "M-24 0V-34M24 0V-34", INK, 6);
      F(c, "M-32 -34V-84H32V-34Z", "#a9694a", { dx: -7 });
      F(c, "M-38 -84L0 -110L38 -84Z", "#7d4a38", { sh: 0.2 });
      L(c, "M-32 -66H32M-32 -50H32", "#7d4a38", 3);
    });
    at(c, x + w * 0.5, b - 34, 0, min(1, w / 560), () => {
      for (const q of [-110, -40, 40, 110]) L(c, `M${q} 0V-64M${q} -10l24 -44`, "#2a1238", 5);
      c.font = '400 74px "Tower Display",Nunito,sans-serif';
      c.textAlign = "center";
      const fl = sin(t * 13) > -0.97 ? 1 : 0.4;
      [
        ["A", -88],
        ["U", -37],
        ["D", 16],
        ["I", 55],
        ["T", 91],
      ].forEach(([q, px]) => {
        glow(c, px, -96, 70, "#ff6a4d", 0.5 * fl);
        c.lineWidth = 13;
        c.strokeStyle = "#3b1048";
        c.lineJoin = "round";
        c.strokeText(q, px, -70);
        c.fillStyle = mix("#7a2f4a", "#ffe9c0", fl);
        c.fillText(q, px, -70);
        c.lineWidth = 2.5;
        c.strokeStyle = "#ff8f6a";
        c.strokeText(q, px, -70);
      });
    });
    const o = bossLook("x");
    at(c, x + w * 0.87, b - 30, 0, min(1.25, w / 430), () => {
      shadow(c, 0, 2, 42);
      monster(c, o.type, o.hue, o.acc, { t, seed: 9 });
    });
    L(c, `M${x + w * 0.3} ${b - 30}V${b - 210}`, INK, 4);
    c.globalAlpha = sin(t * 4) > 0 ? 1 : 0.25;
    glow(c, x + w * 0.3, b - 212, 20, "#ff4d6d", 1);
    c.globalAlpha = 1;
  }

  /* ---------- moving between tower and floor ---------- */
  let zoom = null;
  const rowRect = (r) => ({ x: TWR.x + TWR.sh, y: r.y - TWR.scroll(), w: TWR.w - TWR.sh - 14, h: r.h });
  async function zoomIn(r) {
    const q = rowRect(r);
    const me = (zoom = { r, k: 0, dir: 1 });
    mode = "zoom";
    stageTo(0, 1);
    camAim();
    cam.x = cam.tx;
    cam.z = cam.tz;
    cam.fy = cam.tfy;
    SFX.lift();
    await tw(
      RM.matches ? 80 : 850,
      (k) => {
        me.k = k;
      },
      E.io,
    );
    if (zoom === me) {
      zoom = null;
      if (mode === "zoom") mode = "level";
    }
  }
  async function zoomOut(r) {
    mode = "zoom";
    const me = (zoom = { r, k: 1 });
    SFX.door();
    await tw(
      RM.matches ? 80 : 800,
      (k) => {
        me.k = 1 - k;
      },
      E.io,
    );
    if (zoom === me) {
      zoom = null;
      if (mode === "zoom") mode = "tower";
    }
  }
  function drawZoom() {
    const r = zoom.r,
      k = zoom.k,
      q = rowRect(r),
      v = V(),
      sc = (r.k === "boss" ? r.h : TWR.fh) / (CH + SL),
      a = { z: sc, ox: q.x, oy: q.y + CH * sc };
    drawTower(TWR.scroll());
    c.fillStyle = `rgba(20,6,38,${k * 0.7})`;
    c.fillRect(0, 0, W, H);
    const x = lerp(q.x, 0, k),
      y = lerp(q.y, 0, k),
      w = lerp(q.w, W, k),
      h = lerp(q.h, H, k);
    c.save();
    c.beginPath();
    c.roundRect(x, y, w, h, 10 * (1 - k) * 4 * k);
    c.clip();
    const z = a.z * Math.pow(v.z / a.z, k);
    const X = v.ox * 1,
      kk = (z - a.z) / (v.z - a.z || 1e-6);
    drawScene({ z, ox: lerp(a.ox, v.ox, kk), oy: lerp(a.oy, v.oy, kk) });
    c.restore();
    c.strokeStyle = "#ffcf4a";
    c.lineWidth = 4 * (1 - k);
    if (k < 0.98) {
      c.beginPath();
      c.roundRect(x, y, w, h, 6);
      c.stroke();
    }
  }
  /* round curtain, like the end of an old cartoon */
  async function curtain(fn, px = W / 2, py = H / 2) {
    const me = { x: px, y: py, r: iris ? iris.r : 1 },
      r0 = me.r;
    iris = me;
    await tw(
      RM.matches ? 60 : 330,
      (k) => {
        me.r = r0 * (1 - k);
      },
      E.in,
    );
    await fn();
    me.x = W / 2;
    me.y = H / 2;
    await wait(40);
    await tw(
      RM.matches ? 60 : 420,
      (k) => {
        me.r = k;
      },
      E.out,
    );
    if (iris === me) iris = null;
  }
  /* the lift climbs one or more floors with Adam inside */
  async function ride(from, to) {
    const y0 = from.y + from.h - 14,
      y1 = to.y + to.h - 14;
    TWR.car = { y: y0 };
    TWR.cur = to;
    SFX.lift();
    const me = TWR.car;
    await tw(
      clamp(abs(y1 - y0) * 2.2, 700, 1700),
      (k) => {
        me.y = lerp(y0, y1, k);
        if (TWR.car === me) TWR.follow?.(me.y);
      },
      E.io,
    );
    if (TWR.car === me) TWR.car = null;
    TWR.lift = y1;
    SFX.ding();
  }
  async function lightRow(r) {
    SFX.light_on();
    await tw(
      900,
      (k, q) => {
        r.flick = q < 0.62 && ((q * 17) | 0) % 3 === 1 ? 0.1 : min(1, q * 1.7);
      },
      E.lin,
    );
    r.flick = null;
  }

  /* ---------- the loop ---------- */
  function resize() {
    const r = cv.parentElement.getBoundingClientRect(),
      w = Math.round(r.width) || innerWidth,
      h = Math.round(r.height) || innerHeight,
      d = min(DM, devicePixelRatio || 1);
    if (w === W && h === H && d === D) return;
    W = w;
    H = h;
    D = d;
    cv.width = W * D;
    cv.height = H * D;
    CC.clear();
    silh.clear();
    towerSize();
    stageTo(0, 1);
    if (S) {
      camAim();
      cam.x = cam.tx;
      cam.z = cam.tz;
    }
    WORLD.onSize?.();
  }
  function tick(dt) {
    t += dt * slow;
    tweens();
    const d = dt * slow;
    if (mode === "level" || mode === "zoom" || mode === "page") {
      stageTo(dt);
      heroStep(d);
      camAim();
      const k = 1 - Math.exp(-dt * (S?.fight ? 6 : 7.5));
      cam.x = lerp(cam.x, cam.tx, k);
      cam.z = lerp(cam.z, cam.tz, k);
      cam.fy = lerp(cam.fy, cam.tfy, k);
      S?.step?.(d, t);
    }
    parts(d);
    shk = max(0, shk - dt * 3.2);
    flash = max(0, flash - dt * 2.6);
  }
  function draw() {
    c.setTransform(D, 0, 0, D, 0, 0);
    if (shk > 0 && !RM.matches) {
      const q = shk * shk * 11;
      c.translate((random() - 0.5) * q, (random() - 0.5) * q);
      c.rotate((random() - 0.5) * shk * shk * 0.014);
    }
    if (mode === "tower") drawTower(TWR.scroll());
    else if (mode === "zoom" && zoom) drawZoom();
    else if (S) drawScene(V());
    if (mode === "tower" && PT.length) {
      drawParts(c);
    }
    c.setTransform(D, 0, 0, D, 0, 0);
    if (flash > 0) {
      c.fillStyle = flashC;
      c.globalAlpha = min(0.85, flash) * (RM.matches ? 0.3 : 1);
      c.fillRect(0, 0, W, H);
      c.globalAlpha = 1;
    }
    if (iris) {
      const R0 = Math.hypot(W, H) * 0.62;
      c.fillStyle = "#160822";
      c.beginPath();
      c.rect(0, 0, W, H);
      c.arc(iris.x, iris.y, max(0, iris.r * R0), 0, TAU, true);
      c.fill();
      if (iris.r > 0 && iris.r < 1) {
        c.strokeStyle = "#ff6a4d";
        c.lineWidth = 5;
        c.beginPath();
        c.arc(iris.x, iris.y, iris.r * R0, 0, TAU);
        c.stroke();
      }
    }
  }
  let man = false,
    cover = false,
    lag = 0;
  function frame(ms) {
    requestAnimationFrame(frame);
    const raw = ms - last,
      dt = min(0.05, raw / 1000);
    last = ms; /* a slow phone gets a slightly softer picture instead of a jerky one */
    if (!document.hidden && !cover && !man && mode !== "off" && raw < 200) {
      lag = raw > 27 ? lag + raw : max(0, lag - raw * 0.6);
      if (lag > 2600 && D > 1.05) {
        lag = 0;
        DM = max(1, D * 0.78);
        resize();
      }
    }
    if (man || document.hidden || mode === "off") return;
    if (cover) {
      t += dt;
      tweens();
      return;
    }
    tick(dt);
    draw();
  }
  function start() {
    resize();
    new ResizeObserver(resize).observe(cv.parentElement);
    last = performance.now();
    requestAnimationFrame(frame);
  }
  EXPOSE(WORLD, {
    start,
    tw,
    wait,
    E,
    scene,
    walkTo,
    stop,
    FX,
    burst,
    text,
    puff,
    CONF,
    zoomIn,
    zoomOut,
    curtain,
    ride,
    lightRow,
    TWR,
    ST,
    cam,
    rowRect,
    bossLook,
    WIRE,
    toWorld,
    toScreen,
    buildRows,
    towerSize,
    coin,
    resize,
    get S() {
      return S;
    },
    get mode() {
      return mode;
    },
    set mode(v) {
      mode = v;
    },
    get t() {
      return t;
    },
    get W() {
      return W;
    },
    get H() {
      return H;
    },
    set keyDir(v) {
      keyDir = v;
    },
    get walking() {
      return !!goal;
    },
    panel(p) {
      panel = p;
    },
    shake(v) {
      shk = max(shk, v);
    },
    flash(v, col = "#fff") {
      flash = v;
      flashC = col;
    },
    cover(v) {
      cover = v;
    },
    /* tests drive the clock by hand */ hand(v) {
      man = v;
    },
    step(dt, n = 1) {
      for (let i = 0; i < n; i++) tick(dt);
      draw();
    },
    c,
  });
}
