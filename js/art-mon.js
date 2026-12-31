"use strict";
/* The Risks. Each body is a small drawing about 90 units tall, feet at y=0, facing left.
   o: t time, m mood (idle, mad, hurt, ko, glee, sleep), look -1..1 */
{
  const { TAU, INK, F, G, L, T, at, circ, ell, rr, hash, glow, blink, clamp, lerp, mix, dk, lt, alpha, path } = ART,
    { sin, cos, abs, max, min, PI, floor } = Math;
  const HUE = {
    coral: "#ff6f52",
    red: "#ee4156",
    orange: "#ff9838",
    butter: "#ffcb45",
    lime: "#a9dc4a",
    mint: "#49d6a4",
    teal: "#22b8bd",
    sky: "#54baff",
    blue: "#4d78f7",
    violet: "#9166f5",
    pink: "#ff7fc4",
    plum: "#8d4796",
    grey: "#a3acc4",
    white: "#f1f3fd",
    navy: "#3c4c9e",
    brown: "#b07a50",
  };
  const f1 = (n) => n.toFixed(1);
  /* eyes look left, towards Adam */
  function eye(c, x, y, r, o, i = 0) {
    const m = o.m,
      t = o.t;
    if (m === "ko") {
      L(c, `M${x - r * 0.7} ${y - r * 0.7}l${r * 1.4} ${r * 1.4}M${x + r * 0.7} ${y - r * 0.7}l${-r * 1.4} ${r * 1.4}`, INK, 3.2);
      return;
    }
    if (m === "hurt") {
      const s = i % 2 ? -1 : 1;
      L(c, `M${x - r * 0.7 * s} ${y - r * 0.65}l${r * 1.35 * s} ${r * 0.65}l${-r * 1.35 * s} ${r * 0.65}`, INK, 3.4);
      return;
    }
    if (m === "sleep") {
      L(c, `M${x - r * 0.8} ${y}q${r * 0.8} ${r * 0.9} ${r * 1.6} 0`, INK, 3);
      return;
    }
    const b = blink(t, (o.seed || 0) + 1);
    c.save();
    c.beginPath();
    c.ellipse(x, y, r, max(0.8, r * b), 0, 0, TAU);
    c.fillStyle = o.white || "#fffdf6";
    c.fill();
    c.clip();
    const px = x - r * 0.32 + (o.lx || 0) * r * 0.3,
      py = y + r * 0.1 + (o.ly || 0) * r * 0.3;
    c.fillStyle = o.iris || INK;
    c.beginPath();
    c.arc(px, py, r * 0.56, 0, TAU);
    c.fill();
    if (o.iris) {
      c.fillStyle = INK;
      c.beginPath();
      c.arc(px, py, r * 0.3, 0, TAU);
      c.fill();
    }
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(px - r * 0.2, py - r * 0.24, r * 0.2, 0, TAU);
    c.fill();
    if (o.lid) {
      c.fillStyle = o.lid;
      c.fillRect(x - r, y - r, r * 2, r * (o.lidk || 0.8));
      c.fillStyle = INK;
      c.fillRect(x - r, y - r + r * (o.lidk || 0.8) - 1.2, r * 2, 2.4);
    }
    c.restore();
    c.beginPath();
    c.ellipse(x, y, r, max(0.8, r * b), 0, 0, TAU);
    c.strokeStyle = INK;
    c.lineWidth = 2.8;
    c.stroke();
  }
  function mouth(c, x, y, w, k, o) {
    const t = o.t,
      m = o.m;
    if (m === "ko") {
      L(c, `M${x - w * 0.4} ${y + 4}q${w * 0.2} -5 ${w * 0.4} 0t${w * 0.4} 0`, INK, 3);
      return;
    }
    if (m === "hurt") {
      c.fillStyle = "#5a1430";
      c.beginPath();
      c.ellipse(x, y + 3, w * 0.28, w * 0.2, 0, 0, TAU);
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.stroke();
      return;
    }
    if (m === "sleep") {
      L(c, `M${x - 3} ${y + 2}q3 3 6 0`, INK, 2.6);
      return;
    }
    const op = m === "mad" || m === "glee" ? 1.25 + abs(sin(t * 9)) * 0.25 : 1;
    if (k === "grin") {
      const h = w * 0.42 * op,
        s = `M${f1(x - w / 2)} ${f1(y - 2)}Q${f1(x)} ${f1(y + 3)} ${f1(x + w / 2)} ${f1(y - 3)}Q${f1(x + w * 0.42)} ${f1(y + h)} ${f1(x - w * 0.04)} ${f1(y + h)}Q${f1(x - w * 0.44)} ${f1(y + h * 0.9)} ${f1(x - w / 2)} ${f1(y - 2)}Z`;
      const p = new Path2D(s);
      c.fillStyle = "#5a1430";
      c.fill(p);
      c.save();
      c.clip(p);
      c.fillStyle = "#ff6f8f";
      c.beginPath();
      c.ellipse(x, y + h, w * 0.26, h * 0.42, 0, 0, TAU);
      c.fill();
      c.fillStyle = "#fffdf6";
      const n = 5;
      for (let i = 0; i < n; i++) {
        const a = x - w / 2 + (w / n) * i;
        c.beginPath();
        c.moveTo(a, y - 6);
        c.lineTo(a + w / n, y - 6);
        c.lineTo(a + (w / n) * 0.5, y + h * 0.38);
        c.fill();
      }
      c.restore();
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.lineJoin = "round";
      c.stroke(p);
      return;
    }
    if (k === "fang") {
      L(c, `M${x - w / 2} ${y}Q${x} ${y + w * 0.32 * op} ${x + w / 2} ${y - 1}`, INK, 3);
      for (const s of [-0.26, 0.2])
        F(c, `M${f1(x + w * s)} ${f1(y + w * 0.1)}l${f1(w * 0.16)} 0l${f1(-w * 0.08)} ${f1(w * 0.22)}Z`, "#fffdf6", {
          sh: 0,
          hi: 0,
          lw: 2.2,
        });
      return;
    }
    if (k === "open") {
      const h = w * 0.36 * op;
      c.fillStyle = "#5a1430";
      c.beginPath();
      c.ellipse(x, y + h * 0.4, w * 0.34, h, 0, 0, TAU);
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.stroke();
      c.fillStyle = "#ff6f8f";
      c.beginPath();
      c.ellipse(x, y + h * 0.95, w * 0.2, h * 0.35, 0, 0, TAU);
      c.fill();
      return;
    }
    if (k === "zig") {
      let s = `M${x - w / 2} ${y}`;
      for (let i = 1; i <= 6; i++) s += `L${f1(x - w / 2 + (w / 6) * i)} ${f1(y + (i % 2 ? 5 : 0) * op)}`;
      L(c, s, INK, 3);
      return;
    }
    if (k === "smirk") {
      L(c, `M${x - w / 2} ${y + 1}Q${x} ${y + w * 0.28 * op} ${x + w / 2} ${y - w * 0.16}`, INK, 3.2);
      return;
    }
    if (k === "o") {
      c.fillStyle = "#5a1430";
      c.beginPath();
      c.ellipse(x, y + 2, w * 0.17 * op, w * 0.22 * op, 0, 0, TAU);
      c.fill();
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.stroke();
      return;
    }
    L(c, `M${x - w / 2} ${y}h${w}`, INK, 3);
  }
  function brows(c, x, y, g, r, o) {
    if (o.m === "mad" || o.m === "glee" || o.brow) {
      const k = o.m === "mad" ? 5 : 3.5;
      L(c, `M${x - g - r} ${y - r - 4}l${r * 1.7} ${k}M${x + g + r} ${y - r - 4}l${-r * 1.7} ${k}`, INK, 4);
    }
  }
  function face(c, x, y, o, p = {}) {
    const { r = 9, g = 11, n = 2, mo = "grin", w = 26, my = 18 } = p,
      q = { ...o, lid: o.m === "mad" ? null : p.lid, lidk: p.lidk, iris: p.iris, white: p.white };
    if (n === 1) eye(c, x, y, r, q);
    else if (n === 3) {
      eye(c, x - g * 1.45, y + 2, r, q);
      eye(c, x, y - 5, r * 1.12, q, 1);
      eye(c, x + g * 1.45, y + 2, r * 0.95, q, 1);
    } else {
      eye(c, x - g, y, r * 1.06, q);
      eye(c, x + g, y, r * 0.94, q, 1);
    }
    if (!p.nobrow) brows(c, x, y, n === 1 ? 0 : n === 3 ? g * 0.7 : g, r, o);
    if (mo) mouth(c, x, y + my, w, mo, o);
  }
  const leg = (c, x, col, o, s = 0) => {
    const w = o.run ? sin(o.t * 12 + s) * 5 : 0;
    T(c, `M${x} -10L${f1(x + w * 0.5)} -3L${f1(x + w - 3)} -2`, col, 5, 2.5);
  };
  const arm = (c, x, y, dir, col, o, s = 0) => {
    const w = sin(o.t * 2.6 + s) * 4,
      u = o.m === "mad" || o.m === "glee" ? -16 : 0;
    T(c, `M${x} ${y}Q${f1(x + dir * 14)} ${f1(y + 6 + u * 0.4)} ${f1(x + dir * 19)} ${f1(y + 12 + w + u * 1.6)}`, col, 6, 2.5);
  };

  const B = {
    blob(c, h, o, a) {
      const w = sin(o.t * 2.6) * 1.5,
        s = "M-42 0C-52 -30 -36 -80 0 -80C36 -80 52 -30 42 0C36 5 30 -3 24 0C16 5 8 -3 0 0C-8 5 -16 -3 -24 0C-30 5 -36 5 -42 0Z";
      if (a === "half") {
        c.save();
        c.beginPath();
        c.rect(-70, -110, 72, 130);
        c.clip();
        F(c, s, h);
        c.restore();
        c.save();
        c.beginPath();
        c.rect(2, -110, 80, 130);
        c.clip();
        c.setLineDash([7, 8]);
        c.lineDashOffset = -o.t * 14;
        L(c, s, INK, 3.2);
        c.setLineDash([]);
        c.globalAlpha = 0.2;
        G(c, s, h);
        c.restore();
        for (let i = 0; i < 5; i++) {
          const k = (o.t * 0.5 + i * 0.2) % 1;
          c.globalAlpha = 1 - k;
          G(c, rr(4 + k * 34, -70 + i * 14 + sin(i * 9) * 5, 6, 6, 1), h);
          c.globalAlpha = 1;
        }
        face(c, -14, -46, o, { mo: "o", w: 22, g: 9, r: 8 });
        return { x: -6, y: -80, w: 26 };
      }
      F(c, s, h);
      if (a === "morph") {
        c.save();
        c.clip(path(s));
        c.fillStyle = mix(h, "#ff7fc4", 0.85);
        c.beginPath();
        c.ellipse(26 + w * 3, -30, 30, 44, 0.3, 0, TAU);
        c.fill();
        c.fillStyle = "#ffcb45";
        c.beginPath();
        c.ellipse(-34, -4 - w * 3, 24, 20, 0, 0, TAU);
        c.fill();
        c.restore();
        L(c, s, INK, 3);
      }
      if (a === "drip") {
        for (const [x, k] of [
          [-26, 0],
          [8, 0.4],
          [30, 0.7],
        ]) {
          const q = (o.t * 0.6 + k) % 1;
          c.globalAlpha = 1 - q * 0.6;
          F(c, `M${x} ${f1(-4 + q * 8)}a5 5 0 1 0 0.100 0Z`, h, { sh: 0.2, dx: -2, dy: -2, lw: 2.4 });
          c.globalAlpha = 1;
        }
        F(c, "M-56 3C-60 -6 -44 -6 -42 -1C-20 -6 30 -5 44 -1C52 -6 62 0 56 4C40 9 -44 9 -56 3Z", h, { sh: 0.25, dy: -3 });
      }
      if (a === "belly") {
        G(c, "M-26 -10C-28 -34 28 -34 26 -10C20 0 -20 0 -26 -10Z", lt(h, 0.5));
        L(c, "M-4 -14q4 4 8 0", INK, 2.4);
      }
      G(c, "M-30 -52C-28 -64 -20 -70 -14 -70C-18 -62 -22 -56 -23 -48C-24 -44 -30 -46 -30 -52Z", lt(h, 0.6));
      face(
        c,
        -5,
        -48,
        o,
        a === "sleepy" ? { lid: dk(h, 0.12), lidk: 0.95, mo: "smirk", w: 20, my: 16 } : a === "belly" ? { mo: "grin", w: 30, my: 14 } : {},
      );
      return { x: 0, y: -79, w: 34 };
    },
    ghost(c, h, o) {
      c.translate(0, -8 + sin(o.t * 2.2) * 4);
      const w = sin(o.t * 3.2) * 3;
      const s = `M-32 -4C-40 -40 -34 -92 0 -92C34 -92 40 -40 34 -2Q${f1(28 + w)} 6 ${f1(22 + w)} -8Q${f1(17 + w)} -14 ${f1(11 + w)} -2Q${f1(6 + w)} 8 ${f1(w)} -6Q${f1(-5 + w)} -14 ${f1(-11 + w)} -2Q${f1(-17 + w)} 8 ${f1(-22 + w)} -8Q-27 -14 -32 -4Z`;
      c.globalAlpha *= 0.96;
      F(c, s, mix(h, "#ffffff", 0.35), { sh: 0.34 });
      for (const d of [-1, 1])
        F(
          c,
          d < 0 ? `M-33 -46C-50 -50 -56 -34 -47 -28C-40 -26 -36 -32 -32 -34Z` : `M34 -46C50 -50 54 -34 46 -29C40 -26 36 -32 33 -34Z`,
          mix(h, "#ffffff", 0.35),
          { sh: 0.2, dx: -3, dy: -3 },
        );
      G(c, "M-24 -66C-22 -76 -15 -82 -9 -83C-13 -75 -16 -69 -17 -62C-18 -58 -24 -60 -24 -66Z", "#ffffff");
      face(c, -4, -60, o, { mo: "open", w: 24, my: 17 });
      return { x: 0, y: -91, w: 30 };
    },
    chest(c, h, o, a) {
      const k = (a === "spring" ? 1 : 0.55) + sin(o.t * 3) * 0.05 + (o.m === "mad" ? 0.2 : 0);
      if (a === "case") {
        F(c, rr(-40, -52, 80, 50, 9), h, { dx: -8 });
        G(c, "M-26 -52H-19V-2H-26ZM19 -52H26V-2H19Z", dk(h, 0.25));
        L(c, "M-12 -53C-12 -66 12 -66 12 -53", INK, 9);
        L(c, "M-12 -53C-12 -66 12 -66 12 -53", "#8d5a3a", 4);
        F(c, rr(16, -46, 20, 15, 3), "#ffcb45", { lw: 2.2, dx: -2, dy: -2 });
        F(c, rr(-36, -20, 15, 11, 2), "#ff7fc4", { lw: 2.2, sh: 0, hi: 0 });
        for (const x of [-28, 28]) F(c, ell(6, 4), "#4a4660", { sh: 0, hi: 0 });
        at(c, -27, 0, 0, 1, () => F(c, circ(5), "#4a4660", { sh: 0, hi: 0 }));
        at(c, 27, 0, 0, 1, () => F(c, circ(5), "#4a4660", { sh: 0, hi: 0 }));
        face(c, -4, -34, o, { mo: "grin", w: 30, my: 14 });
        const q = (o.t * 0.7) % 1;
        c.globalAlpha = 1 - q;
        G(c, `M${f1(42 + q * 18)} ${f1(-30 - q * 20)}l9 3l-3 9l-9 -3Z`, "#fff");
        c.globalAlpha = 1;
        return { x: 0, y: -62, w: 30 };
      }
      if (a === "spring")
        at(c, 36, -36, 1.75 + sin(o.t * 3) * 0.04, 1, () => {
          F(c, "M-74 0C-76 -26 2 -26 0 0Z", h, { dx: -6 });
          L(c, "M-52 -19V0M-22 -19V0", dk(h, 0.4), 4);
        });
      G(c, "M-34 -40H34V-34H-34Z", "#3a1030");
      if (a === "spring") {
        const y = -74 - abs(sin(o.t * 3)) * 8;
        let s = "M0 -36";
        for (let i = 0; i < 7; i++) s += `L${i % 2 ? -11 : 11} ${f1(-38 + ((y + 44) / 7) * (i + 1))}`;
        L(c, s, INK, 8);
        L(c, s, "#e8ecf8", 3.4);
        at(c, 0, y - 8, sin(o.t * 4) * 0.12, 1, () => {
          F(c, "M-24 4L-32 -14L-20 -10L-16 -30L-4 -18L6 -34L13 -17L28 -22L22 -4L26 6Z", "#ffcb45", { sh: 0.2, dx: -4 });
          F(c, circ(20), "#fff3e0", { dx: -5 });
          face(c, -3, -3, o, { r: 6.5, g: 8, mo: "grin", w: 22, my: 10 });
          at(c, -4, 3, 0, 1, () => F(c, circ(4), "#ee4156", { sh: 0, lw: 2.2, dx: -1, dy: -1 }));
        });
      }
      if (a !== "spring")
        at(c, 34, -38, k * 0.9, 1, () => {
          F(c, "M-74 0C-76 -30 2 -30 0 0Z", h, { dx: -6 });
          L(c, "M-52 -22V0M-22 -22V0", dk(h, 0.4), 4);
        });
      if (a !== "spring") {
        G(c, "M-34 -38L-28 -46L-22 -38L-14 -46L-8 -38L0 -46L6 -38Z", "#fffdf6");
      }
      F(c, rr(-37, -38, 74, 37, 5), h, { dx: -8 });
      L(c, "M-24 -36V-3M22 -36V-3", dk(h, 0.4), 5);
      F(c, rr(-8, -40, 16, 15, 3), "#ffcb45", { lw: 2.6, dx: -3, dy: -3 });
      c.fillStyle = INK;
      c.beginPath();
      c.arc(0, -33, 2.6, 0, TAU);
      c.fill();
      if (a !== "spring") face(c, -2, -20, o, { r: 6, mo: null });
      return { x: 0, y: a === "spring" ? -112 : -66, w: 26 };
    },
    paper(c, h, o, a) {
      const s = "M-33 -10L-30 -94L15 -94L34 -75L33 -10Z",
        b = mix(h, "#ffffff", a === "stripes" ? 0.12 : 0.72),
        w = sin(o.t * 2.4) * 2;
      leg(c, -15, INK, o);
      leg(c, 15, INK, o, PI);
      arm(c, -31, -44, -1, b, o);
      arm(c, 33, -44, 1, b, o, 2);
      at(c, 0, 0, sin(o.t * 1.7) * 0.025, 1, () => {
        F(c, s, b, { dx: -6 });
        c.save();
        c.clip(path(s));
        if (a === "stripes") {
          c.fillStyle = INK;
          for (const [y, d] of [
            [-80, 1],
            [-62, -1],
            [-30, 1],
            [-16, -1],
          ]) {
            c.beginPath();
            if (d > 0) {
              c.moveTo(-36, y - 5);
              c.lineTo(-14, y);
              c.lineTo(-36, y + 5);
            } else {
              c.moveTo(38, y - 5);
              c.lineTo(14, y);
              c.lineTo(38, y + 5);
            }
            c.fill();
          }
        } else if (a === "grid") {
          c.strokeStyle = mix(h, "#1d6b52", 0.45);
          c.lineWidth = 1.5;
          for (let y = -86; y < -10; y += 9) {
            c.beginPath();
            c.moveTo(-34, y);
            c.lineTo(36, y);
            c.stroke();
          }
          for (let x = -22; x < 34; x += 13) {
            c.beginPath();
            c.moveTo(x, -94);
            c.lineTo(x, -8);
            c.stroke();
          }
          c.fillStyle = h;
          c.fillRect(-34, -95, 72, 10);
          c.fillStyle = alpha("#ee4156", 0.75);
          c.fillRect(4, -23, 13, 9);
        } else L(c, "M-22 -82H8M-22 -22H22M-22 -15H12", mix(h, INK, 0.35), 2.6);
        c.restore();
        L(c, s, INK, 3);
        F(c, "M15 -94V-75H34Z", dk(b, 0.22), { sh: 0, hi: 0 });
        if (a === "date") {
          F(c, rr(6, -34, 24, 22, 3), "#fffdf6", { sh: 0, hi: 0, lw: 2.4 });
          G(c, "M7 -33H29V-27H7Z", "#ee4156");
          L(c, "M12 -19L24 -19", INK, 2.4);
        }
        if (a === "seal") {
          F(c, "M14 -22L8 -4L17 -9L24 -3L24 -22Z", "#ee4156", { sh: 0.2 });
          at(c, 18, -24, o.t * 0.3, 1, () =>
            F(c, "M0 -13L4 -9L10 -10L10 -4L13 0L10 4L10 10L4 9L0 13L-4 9L-10 10L-10 4L-13 0L-10 -4L-10 -10L-4 -9Z", "#ffcb45", {
              lw: 2.4,
              dx: -3,
              dy: -3,
            }),
          );
          L(c, "M13 -24L23 -24", INK, 2);
        }
        if (a === "star")
          at(c, 24, -90, o.t * 0.8, 1 + sin(o.t * 5) * 0.12, () =>
            F(c, "M0 -15L4 -5L15 -4L7 4L9 14L0 9L-9 14L-7 4L-15 -4L-4 -5Z", "#ffcb45", { lw: 2.6, dx: -3, dy: -3 }),
          );
        if (a === "stripes") {
          F(c, "M-29 -92L-31 -108L-15 -95Z", b, { sh: 0.2 });
          F(c, "M2 -95L16 -108L16 -92Z", b, { sh: 0.2 });
          L(c, "M-22 -42L-38 -46M-22 -38L-38 -37M22 -42L38 -46M22 -38L38 -37", INK, 2);
        }
        face(c, -3, -60, o, { mo: a === "stripes" ? "fang" : a === "star" ? "grin" : "smirk", w: 26, my: 17 });
      });
      return { x: -4, y: -93, w: 30 };
    },
    eye(c, h, o) {
      c.translate(0, sin(o.t * 2) * 4);
      for (let i = 0; i < 3; i++) {
        const x = -10 + i * 10;
        T(c, `M${x} -24Q${f1(x + sin(o.t * 3 + i) * 8)} -12 ${f1(x + sin(o.t * 3 + i + 1) * 6)} ${-3 - (i % 2) * 4}`, h, 4, 2.4);
      }
      for (const s of [-1, 1]) {
        const f = sin(o.t * 7) * 0.35;
        at(c, s * 30, -58, s * (f - 0.2), 1, () =>
          F(
            c,
            s < 0
              ? "M4 6C-8 -22 -34 -26 -42 -12C-34 -12 -32 -4 -30 2C-24 -4 -16 0 -14 6C-8 2 0 4 4 10Z"
              : "M-4 6C8 -22 34 -26 42 -12C34 -12 32 -4 30 2C24 -4 16 0 14 6C8 2 0 4 -4 10Z",
            dk(h, 0.2),
            { sh: 0.25 },
          ),
        );
      }
      at(c, 0, -54, 0, 1, () => F(c, circ(34), h));
      eye(c, -3, -54, 25, { ...o, iris: "#ffcb45" });
      if (o.m === "mad") L(c, "M-26 -84L14 -74", INK, 6);
      else L(c, "M-24 -78L-30 -88M-10 -84L-13 -95M6 -84L8 -95M19 -77L25 -86", INK, 3);
      return { x: 0, y: -88, w: 28 };
    },
    worm(c, h, o, a) {
      c.translate(0, -13);
      const w = o.t * 2.6,
        s = `M48 -8C${f1(46 + sin(w) * 3)} -58 16 -56 14 -16C13 2 -10 2 -14 -18C-17 -34 -18 -44 -20 -56`;
      T(c, s, h, 25, 3);
      c.save();
      c.setLineDash([2.5, 13]);
      L(c, s, dk(h, 0.3), 21);
      c.restore();
      L(c, "M43 -14C40 -46 22 -46 19 -20", lt(h, 0.45), 4);
      at(c, -20 + sin(w) * 2, -64, sin(w) * 0.05, 1, () => {
        F(c, "M-27 6C-32 -20 -18 -30 0 -30C20 -30 28 -16 24 4C20 20 -22 22 -27 6Z", h);
        if (a === "code") {
          for (let i = 0; i < 4; i++) {
            c.fillStyle = "#fff";
            c.font = "800 9px monospace";
            c.fillText("10"[i % 2], 8 + i * 0, -12 + i * 9);
          }
        }
        L(c, "M-6 -30C-8 -40 -16 -42 -18 -44M8 -29C10 -38 16 -40 20 -41", INK, 3);
        c.fillStyle = lt(h, 0.4);
        for (const [x, y] of [
          [-18, -45],
          [20, -42],
        ]) {
          c.beginPath();
          c.arc(x, y, 4, 0, TAU);
          c.fill();
          c.lineWidth = 2.4;
          c.strokeStyle = INK;
          c.stroke();
        }
        face(c, -6, -6, o, { r: 8, g: 10, mo: "fang", w: 24, my: 13 });
      });
      return { x: -20, y: -93, w: 28 };
    },
    cloud(c, h, o, a) {
      const y = sin(o.t * 1.8) * 4 - 12;
      c.translate(0, y);
      const n = a === "storm";
      for (let i = 0; i < (n ? 3 : 2); i++) {
        const x = -18 + i * 20,
          k = (o.t * 1.3 + i * 0.37) % 1;
        if (n) {
          c.globalAlpha = k < 0.5 ? 1 : 0.25;
          F(c, `M${x} -26L${x - 9} -8H${x - 1}L${x - 8} 10L${x + 9} -13H${x + 1}L${x + 7} -26Z`, "#ffe45c", { sh: 0, hi: 0, lw: 2.6 });
          c.globalAlpha = 1;
        } else {
          c.globalAlpha = 1 - k;
          L(c, `M${x} ${f1(-24 + k * 28)}l-3 8`, lt(h, 0.5), 3.5);
          c.globalAlpha = 1;
        }
      }
      F(c, "M-40 -26C-64 -26 -64 -58 -40 -58C-42 -86 -8 -96 4 -76C20 -94 52 -80 44 -56C64 -54 62 -26 42 -26Z", h, { dx: -8 });
      G(c, "M-46 -46C-46 -54 -38 -55 -34 -54C-34 -66 -26 -76 -16 -78C-22 -70 -25 -62 -25 -52C-26 -44 -46 -38 -46 -46Z", lt(h, 0.55));
      if (a === "zip") {
        L(c, "M22 -76L30 -28", INK, 6);
        c.save();
        c.setLineDash([2.5, 3.5]);
        L(c, "M22 -76L30 -28", "#ffcb45", 6);
        c.restore();
        F(c, rr(26, -34, 9, 14, 3), "#ffcb45", { lw: 2.4, dx: -2, dy: -2 });
        F(c, "M24 -66C40 -70 44 -46 31 -42Z", "#fff6dc", { sh: 0, hi: 0, lw: 2.4 });
        L(c, "M30 -60H37M31 -54H38", INK, 1.8);
      }
      face(c, -8, -54, o, { mo: n ? "grin" : "smirk", w: 28, my: 16, g: 12 });
      return { x: 0, y: -86, w: 34 };
    },
    robot(c, h, o, a) {
      const j = a === "gap" ? sin(o.t * 20) * (sin(o.t * 2) > 0.6 ? 1.5 : 0) : 0;
      c.translate(j, 0);
      F(c, rr(-30, -13, 60, 14, 7), "#4a4660", { sh: 0.2 });
      for (let i = -20; i <= 20; i += 13) at(c, i, -6, o.t * (o.run ? 6 : 1), 1, () => F(c, circ(4.5), "#a3acc4", { sh: 0, hi: 0, lw: 2 }));
      T(c, `M-28 -36Q-44 -36 -46 ${f1(-22 + sin(o.t * 2.4) * 4)}`, "#a3acc4", 6);
      at(c, -46, -20 + sin(o.t * 2.4) * 4, 0.2, 1, () => {
        if (a === "wrench") {
          F(c, "M-4 4L-3 -22C-10 -25 -10 -36 -5 -39L-3 -31H4L6 -39C11 -36 11 -25 4 -22L5 4Z", "#dfe4f3", { lw: 2.6, dx: -3 });
        } else F(c, "M-6 -4C-12 2 -8 11 -3 11L-2 4H3L4 11C10 10 12 2 6 -4Z", h, { sh: 0.2, lw: 2.6 });
      });
      F(c, rr(-28, -48, 56, 37, 9), h, { dx: -7 });
      G(c, rr(-16, -39, 28, 18, 3), dk(h, 0.5));
      for (let i = 0; i < 3; i++) {
        c.fillStyle = sin(o.t * 5 + i * 2) > 0 ? ["#5ff2d6", "#ffcb45", "#ff6f8f"][i] : dk(h, 0.3);
        c.beginPath();
        c.arc(-9 + i * 9, -30, 3, 0, TAU);
        c.fill();
      }
      T(c, `M28 -36Q44 -38 45 ${f1(-52 - sin(o.t * 3) * 4)}`, "#a3acc4", 6);
      at(c, 45, -54 - sin(o.t * 3) * 4, 0, 1, () => F(c, circ(6), h, { lw: 2.6, sh: 0.2, dx: -2, dy: -2 }));
      L(c, "M0 -94V-104", INK, 4);
      at(c, 0, -108, 0, 1, () => F(c, circ(5), sin(o.t * 4) > 0 ? "#ff6f52" : "#ffcb45", { lw: 2.6, sh: 0 }));
      at(c, 0, 0, sin(o.t * 1.9) * 0.03, 1, () => {
        F(c, rr(-36, -94, 72, 44, 12), h, { dx: -8 });
        F(c, rr(-29, -87, 58, 30, 8), "#2a1838", { sh: 0, hi: 0, lw: 2.6 });
        const g = a === "gear" ? "#ffb14a" : "#7dfce2";
        c.fillStyle = g;
        const m = o.m;
        if (m === "ko" || m === "hurt") {
          L(c, m === "ko" ? "M-20 -80l8 8m0 -8l-8 8M8 -80l8 8m0 -8l-8 8" : "M-20 -80l8 5l-8 5M16 -80l-8 5l8 5", g, 3);
        } else {
          const b = blink(o.t, o.seed);
          for (const x of [-15, 11]) {
            c.beginPath();
            c.ellipse(x, -76, 5.5, max(0.8, (m === "mad" ? 4 : 6) * b), 0, 0, TAU);
            c.fill();
          }
          if (m === "mad") L(c, "M-24 -87L-10 -81M20 -87L6 -81", "#2a1838", 5);
        }
        L(c, m === "mad" ? "M-13 -63l4 -3l4 3l4 -3l4 3l4 -3l4 3" : m === "hurt" ? "M-8 -62q6 -5 12 0" : "M-9 -65q7 5 14 0", g, 2.8);
      });
      if (a === "gap") {
        for (let i = 0; i < 7; i++) {
          const x = 18 + (i % 3) * 7,
            y = -90 + floor(i / 3) * 8;
          c.clearRect;
          G(c, `M${x} ${y}h7v8h-7Z`, i % 2 ? "#2a1838" : dk(h, 0.45));
          const k = (o.t * 0.6 + i * 0.14) % 1;
          c.globalAlpha = 1 - k;
          G(c, `M${f1(x + 10 + k * 30)} ${f1(y - k * 18)}h5v5h-5Z`, h);
          c.globalAlpha = 1;
        }
      }
      if (a === "gear")
        at(c, 30, -90, o.t, 1, () =>
          F(
            c,
            "M-4 -15H4L5 -10L10 -12L14 -6L10 -3V3L14 6L10 12L5 10L4 15H-4L-5 10L-10 12L-14 6L-10 3V-3L-14 -6L-10 -12L-5 -10Z",
            "#d18a4a",
            { lw: 2.6, dx: -3, dy: -3 },
          ),
        );
      if (a === "star")
        at(c, 26, -96, 0, 1 + sin(o.t * 6) * 0.2, () => F(c, "M0 -15L3 -3L15 0L3 3L0 15L-3 3L-15 0L-3 -3Z", "#fff6dc", { lw: 2.2, sh: 0 }));
      return { x: 0, y: -94, w: 40 };
    },
    bat(c, h, o) {
      c.translate(0, -22 + sin(o.t * 2.6) * 5);
      const f = sin(o.t * 9) * 0.38;
      for (const s of [-1, 1])
        at(
          c,
          s * 18,
          -34,
          s * f,
          s,
          () =>
            F(c, "M0 8C-2 -20 14 -34 40 -38C38 -28 44 -22 50 -18C42 -16 40 -8 40 0C32 -6 26 -2 24 6C16 0 6 4 0 14Z", dk(h, 0.12), {
              dx: -5,
            }),
          1,
        );
      F(c, "M-24 -24C-30 -56 -14 -62 0 -62C14 -62 30 -56 24 -24C20 -4 10 2 0 2C-10 2 -20 -4 -24 -24Z", h);
      G(c, "M-13 -8C-16 -24 16 -24 13 -8C8 -1 -8 -1 -13 -8Z", lt(h, 0.45));
      F(c, "M-22 -52L-27 -82L-5 -61Z", h, { dx: -4 });
      F(c, "M22 -52L27 -82L5 -61Z", h, { dx: -4 });
      G(c, "M-20 -60L-22 -72L-12 -62Z", "#ff9fd0");
      G(c, "M20 -60L22 -72L12 -62Z", "#ff9fd0");
      L(c, "M-7 2V9M7 2V9", INK, 4);
      face(c, -3, -43, o, { mo: "fang", w: 22, my: 14, r: 8, g: 10 });
      return { x: 0, y: -64, w: 30, neck: -18 };
    },
    clock(c, h, o, a) {
      const j = o.m === "mad" ? sin(o.t * 40) * 2 : 0;
      leg(c, -14, h, o);
      leg(c, 15, h, o, PI);
      arm(c, -34, -46, -1, h, o);
      arm(c, 34, -46, 1, h, o, 2);
      at(c, j, -48, sin(o.t * 1.9) * 0.05, 1, () => {
        for (const s of [-1, 1])
          at(c, s * 20, -38, s * 0.5 + j * 0.05, 1, () => {
            F(c, "M-14 4C-14 -14 14 -14 14 4Z", lt(h, 0.25), { dx: -4 });
            L(c, "M0 -9V-14", INK, 4);
          });
        L(c, `M0 -40L${f1(j * 3)} -52`, INK, 5);
        F(c, circ(37), h, { dx: -8 });
        F(c, circ(29), "#fffaf0", { sh: 0.14, hi: 0, lw: 2.6 });
        c.strokeStyle = INK;
        c.lineWidth = 2.4;
        for (let i = 0; i < 12; i++) {
          const q = (i / 12) * TAU;
          c.beginPath();
          c.moveTo(cos(q) * 25, sin(q) * 25);
          c.lineTo(cos(q) * (i % 3 ? 22.5 : 20), sin(q) * (i % 3 ? 22.5 : 20));
          c.stroke();
        }
        face(c, -2, -6, o, { r: 7.5, g: 10, mo: "smirk", w: 20, my: 15 });
        const u = o.t * 1.5;
        L(c, `M0 3L${f1(cos(u) * 17)} ${f1(3 + sin(u) * 17)}`, "#ee4156", 3);
        L(c, `M0 3L${f1(cos(u / 7) * 11)} ${f1(3 + sin(u / 7) * 11)}`, INK, 4);
      });
      return { x: 0, y: -88, w: 38 };
    },
    golem(c, h, o, a) {
      const w = sin(o.t * 1.8) * 1.5;
      F(c, "M-32 0L-34 -20L-8 -22L-8 0Z", dk(h, 0.1), { dx: -4 });
      F(c, "M8 0L8 -22L34 -20L32 0Z", dk(h, 0.1), { dx: -4 });
      for (const s of [-1, 1])
        at(c, s * 44, -42 + w * s, s * sin(o.t * 2) * 0.07, 1, () => {
          F(c, "M-12 -18L4 -21L14 -9L12 16L-4 22L-14 12Z", h, { dx: -5 });
          F(c, "M-13 14L8 12L13 26L-2 34L-14 27Z", dk(h, 0.08), { dx: -4 });
        });
      F(c, "M-38 -18L-43 -52L-22 -70L20 -71L43 -52L37 -17L12 -10L-14 -11Z", h, { dx: -9, dy: -7 });
      L(c, "M-26 -56L-18 -44L-22 -34M22 -30L30 -40", dk(h, 0.45), 3);
      at(c, 0, -68 + w, 0, 1, () => {
        F(c, "M-26 6L-29 -18L-14 -33L14 -34L28 -20L25 6L0 13Z", h, { dx: -6 });
        if (a === "moss") {
          F(c, "M-28 -20L-14 -36L14 -37L29 -21C22 -12 17 -23 10 -17C4 -11 -2 -23 -10 -16C-17 -11 -21 -20 -28 -20Z", "#6fae4f", {
            dx: -4,
            dy: -3,
          });
          L(c, "M4 -37C4 -46 10 -48 12 -52", INK, 6);
          L(c, "M4 -37C4 -46 10 -48 12 -52", "#6fae4f", 2.6);
        }
        face(c, -4, -10, o, { r: 7.5, g: 10, mo: a === "crown" ? "smirk" : "zig", w: 24, my: 12 });
      });
      if (a === "scarf") {
        F(c, "M-30 -64C-10 -54 14 -54 30 -64L29 -52C12 -44 -12 -44 -29 -52Z", "#ee4156", { sh: 0.2 });
        F(c, "M12 -52L25 -56L30 -26L16 -24Z", "#ee4156", { dx: -4 });
        L(c, "M16 -46L26 -48M18 -36L28 -38", "#fff", 3);
        for (let i = 0; i < 5; i++) {
          const k = (o.t * 0.4 + i * 0.2) % 1;
          c.globalAlpha = 1 - k;
          G(c, `M${f1(-40 + i * 20 + sin(o.t + i) * 5)} ${f1(-100 + k * 100)}a2.500 2.500 0 1 0 0.100 0Z`, "#fff");
          c.globalAlpha = 1;
        }
      }
      if (a === "moss") {
        F(c, "M22 -70L43 -52L40 -36C34 -30 34 -46 28 -46C22 -46 24 -58 18 -62Z", "#6fae4f", { sh: 0.2, lw: 2.6 });
      }
      return { x: 0, y: -101 + w, w: 34 };
    },
    twin(c, h, o, a) {
      const w = sin(o.t * 2.2) * 0.07;
      if (a === "cherry") {
        L(c, "M-22 -48C-18 -80 0 -94 12 -100M24 -40C24 -72 20 -90 12 -100", INK, 8);
        L(c, "M-22 -48C-18 -80 0 -94 12 -100M24 -40C24 -72 20 -90 12 -100", "#6fae4f", 3.5);
        F(c, "M12 -100C28 -112 44 -104 46 -92C32 -86 18 -90 12 -100Z", "#7cc45a", { dx: -4, dy: -3 });
        at(c, -22, -28, w, 1, () => {
          F(c, "M-27 0C-28 -30 -4 -28 0 -22C4 -28 28 -30 27 0C26 20 12 28 0 28C-12 28 -26 20 -27 0Z", h);
          G(c, "M-19 -4C-19 -14 -13 -18 -8 -18C-12 -12 -13 -8 -13 -2C-14 2 -19 2 -19 -4Z", lt(h, 0.7));
          face(c, -3, -3, o, { r: 7, g: 8.5, mo: "grin", w: 22, my: 11 });
        });
        at(c, 25, -20, -w, 0.78, () => {
          F(c, "M-27 0C-28 -30 -4 -28 0 -22C4 -28 28 -30 27 0C26 20 12 28 0 28C-12 28 -26 20 -27 0Z", h);
          face(c, -3, -3, o, { r: 7.5, g: 9, mo: "o", w: 22, my: 12 });
        });
        return { x: -22, y: -56, w: 26 };
      }
      F(c, "M-40 0C-48 -34 -30 -46 0 -46C30 -46 48 -34 40 0C26 5 -26 5 -40 0Z", h);
      G(c, "M-22 -4C-24 -24 24 -24 22 -4C12 1 -12 1 -22 -4Z", lt(h, 0.4));
      arm(c, -38, -26, -1, h, o);
      arm(c, 38, -26, 1, h, o, 1);
      const n =
          a === "three"
            ? [
                [-32, -60, 0.9, -1],
                [2, -76, 1, 0],
                [33, -58, 0.86, 1],
              ]
            : [
                [-22, -64, 1, -1],
                [24, -62, 0.94, 1],
              ],
        cols =
          a === "three"
            ? ["#ff9838", h, "#9166f5"]
            : [h, a === "wifi" ? mix(h, "#9166f5", 0.75) : a === "hats" ? mix(h, "#8d4796", 0.55) : h];
      n.forEach(([x, y], i) => T(c, `M${x * 0.5} -36Q${x * 0.8} -46 ${x} ${y + 16}`, cols[i], 14));
      n.forEach(([x, y, k, d], i) =>
        at(c, x, y + sin(o.t * 2.4 + i * 2) * 2, w * (d || 0.4), k, () => {
          F(c, "M-23 4C-27 -20 -14 -26 0 -26C14 -26 27 -20 23 4C18 20 -18 20 -23 4Z", cols[i], { dx: -6 });
          face(c, -3, -5, o, { r: 7.5, g: 9, mo: ["grin", "zig", "smirk"][i], w: 22, my: 13 });
          if (a === "hats") {
            F(c, "M-22 -18C-20 -36 18 -38 20 -20L24 -15H-26Z", "#fffdf6", { dx: -4, dy: -3 });
            F(c, "M-26 -16C-14 -11 10 -11 22 -16L28 -11C12 -5 -16 -5 -31 -10Z", INK, { sh: 0, hi: 0 });
            G(c, "M-4 -31L0 -27L5 -31L2 -25L6 -21L0 -23L-5 -21L-2 -26Z", "#ffcb45");
          }
        }),
      );
      if (a === "wifi") {
        for (let i = 0; i < 3; i++) {
          c.globalAlpha = sin(o.t * 4 - i) > -0.2 ? 1 : 0.25;
          c.strokeStyle = "#fff";
          c.lineWidth = 4;
          c.lineCap = "round";
          c.beginPath();
          c.arc(1, -94, 7 + i * 8, -PI * 0.78, -PI * 0.22);
          c.stroke();
        }
        c.globalAlpha = 1;
      }
      return { x: -22, y: -90, w: 26 };
    },
    puffer(c, h, o, a) {
      const k = 1 + sin(o.t * 1.8) * 0.06 + (o.m === "mad" ? 0.12 : 0);
      c.translate(0, -10 + sin(o.t * 2) * 3);
      at(c, 0, -42, sin(o.t * 1.5) * 0.04, k, () => {
        for (let i = 0; i < 12; i++) at(c, 0, 0, (i / 12) * TAU, 1, () => F(c, "M32 -7L47 0L32 7Z", lt(h, 0.3), { sh: 0, hi: 0, lw: 2.6 }));
        for (const s of [-1, 1])
          at(c, s * 36, 4, s * sin(o.t * 8) * 0.4, 1, () =>
            F(c, s < 0 ? "M4 -9C-14 -18 -24 -6 -18 9C-10 8 -2 9 4 9Z" : "M-4 -9C14 -18 24 -6 18 9C10 8 2 9 -4 9Z", lt(h, 0.15), {
              sh: 0.2,
              lw: 2.6,
            }),
          );
        F(c, circ(37), h, { dx: -9, dy: -8 });
        c.save();
        c.clip(path(circ(36)));
        c.fillStyle = lt(h, 0.6);
        c.beginPath();
        c.ellipse(-2, 34, 30, 18, 0, 0, TAU);
        c.fill();
        c.restore();
        G(c, "M-26 -10C-25 -22 -18 -28 -12 -29C-16 -22 -18 -17 -18 -9C-20 -4 -26 -4 -26 -10Z", lt(h, 0.65));
        face(c, -5, -6, o, { r: 9, g: 12, mo: a === "medal" ? "smirk" : "o", w: 26, my: 18 });
        if (a === "medal") {
          F(c, "M6 20L16 38L28 14L20 8Z", "#4d78f7", { sh: 0.2, lw: 2.4 });
          at(c, 18, 38, 0, 1, () => F(c, circ(9), "#ffcb45", { lw: 2.6, dx: -3, dy: -3 }));
          L(c, "M15 38h6M18 35v6", INK, 2);
        }
      });
      return { x: 0, y: -84, w: 36 };
    },
    mask(c, h, o, a) {
      const w = sin(o.t * 2) * 2;
      if (a !== "wrench" && a !== "blank") {
      }
      F(
        c,
        `M-38 0C-40 -44 -26 -70 0 -72C26 -70 40 -44 40 0Q${f1(30 + w)} 6 ${f1(24 + w)} -3Q${f1(14 + w)} 6 ${f1(4 + w)} -2Q${f1(-6 + w)} 6 ${f1(-16 + w)} -3Q-28 6 -38 0Z`,
        h,
        { dx: -8 },
      );
      L(c, "M-10 -40C-12 -24 -10 -12 -12 -4M14 -40C18 -24 16 -12 18 -4", dk(h, 0.4), 3);
      if (a === "many") {
        for (let i = 0; i < 4; i++) {
          const s = i % 2 ? 1 : -1,
            y = -44 + floor(i / 2) * 22;
          T(c, `M${s * 30} ${y}Q${s * 50} ${f1(y - 14 + sin(o.t * 2 + i) * 6)} ${s * 58} ${f1(y + sin(o.t * 3 + i) * 8)}`, dk(h, 0.1), 6);
        }
      }
      F(c, "M-31 -66C-36 -108 36 -108 32 -66C24 -58 -22 -58 -31 -66Z", dk(h, 0.15), { dx: -6 });
      if (a === "wrench") {
        F(c, "M-24 -72C-26 -96 24 -98 25 -72C22 -60 -20 -60 -24 -72Z", "#f3b98d", { sh: 0.2 });
        F(c, "M-26 -84C-20 -102 22 -102 27 -84V-79H-26Z", h, { sh: 0.2 });
        F(c, "M-26 -70H26C24 -56 -22 -56 -26 -70Z", h, { sh: 0.2 });
        L(c, `M27 -80Q40 ${f1(-84 + w * 2)} 46 ${f1(-74 + w * 3)}`, INK, 8);
        L(c, `M27 -80Q40 ${f1(-84 + w * 2)} 46 ${f1(-74 + w * 3)}`, h, 3.5);
        face(c, -3, -75, o, { r: 6.5, g: 10, mo: null, nobrow: o.m !== "mad" });
        arm(c, -34, -36, -1, h, o);
        at(c, -54, -22 + sin(o.t * 2.6) * 4, -0.5, 1, () =>
          F(c, "M-4 4L-3 -22C-10 -25 -10 -36 -5 -39L-3 -31H4L6 -39C11 -36 11 -25 4 -22L5 4Z", "#dfe4f3", { lw: 2.6, dx: -3 }),
        );
      } else {
        const m = "M-23 -92C-23 -103 23 -103 23 -92C26 -70 12 -53 0 -53C-12 -53 -26 -70 -23 -92Z";
        F(c, m, "#fffaf0", { sh: 0.18, hi: 0 });
        if (a !== "blank" && a !== "many") {
          c.save();
          c.clip(path(m));
          c.fillStyle = a === "crown" ? "#ffcb45" : "#2a1838";
          c.fillRect(0, -110, 40, 70);
          c.restore();
          L(c, m, INK, 3);
        }
        if (a === "blank") {
          if (o.m === "hurt" || o.m === "ko") face(c, -1, -80, o, { r: 6, g: 9, mo: null });
          else {
            c.fillStyle = "#2a1838";
            for (const x of [-10, 9]) {
              c.beginPath();
              c.ellipse(x, -80, 5.5, 7.5 * blink(o.t, 2) + 0.5, 0, 0, TAU);
              c.fill();
              c.fillStyle = "#fff";
              c.beginPath();
              c.arc(x - 1.5, -81, 1.6, 0, TAU);
              c.fill();
              c.fillStyle = "#2a1838";
            }
          }
          L(c, "M-5 -64H6", INK, 3);
        } else if (a === "many") {
          const g = "#ff4d6d";
          c.fillStyle = g;
          glow(c, -9, -80, 16, g, 0.7);
          glow(c, 10, -80, 16, g, 0.7);
          if (o.m === "hurt" || o.m === "ko") L(c, "M-15 -84l9 4l-9 4M15 -84l-9 4l9 4", g, 3.5);
          else
            for (const x of [-9, 10])
              F(c, x < 0 ? "M-17 -84L-2 -78C-6 -73 -15 -74 -17 -84Z" : "M18 -84L3 -78C7 -73 16 -74 18 -84Z", g, { sh: 0, hi: 0, lw: 2.4 });
          L(c, "M-10 -64Q0 -58 11 -66", INK, 3);
        } else {
          eye(c, -10, -81, 6, o);
          eye(c, 10, -81, 6, { ...o, white: "#ffe9a8" }, 1);
          L(c, "M-16 -67Q-8 -60 -1 -64", INK, 3);
          L(c, "M2 -62Q10 -68 17 -62", "#fffaf0", 3);
        }
      }
      return { x: 0, y: -101, w: 36 };
    },
    cable(c, h, o, a) {
      c.translate(0, -6);
      const w = o.t * 2.2,
        y = -62 + sin(w) * 3;
      const s =
        a === "ring"
          ? `M44 -4C10 10 -24 6 -26 -22C-28 -50 24 -54 26 -26C28 -2 -18 -4 -22 -34C-24 -48 -16 -56 -10 ${f1(y)}`
          : `M46 -4C6 10 -8 -14 18 -24C46 -36 32 -62 6 -56C-4 -54 -6 -56 -10 ${f1(y)}`;
      T(c, s, h, 12);
      L(c, s, lt(h, 0.4), 3);
      at(c, -14, y - 10, sin(w) * 0.06 - 0.05, 1, () => {
        F(c, rr(-52, -14, 16, 6, 2), "#e8ecf8", { sh: 0.2, lw: 2.6, dx: -2, dy: -2 });
        F(c, rr(-52, 4, 16, 6, 2), "#e8ecf8", { sh: 0.2, lw: 2.6, dx: -2, dy: -2 });
        F(c, "M-37 -20H-8C10 -22 22 -14 22 -2C22 12 10 18 -8 17H-37C-41 17 -41 -20 -37 -20Z", h, { dx: -6 });
        face(c, -12, -6, o, { r: 7.5, g: 9.5, mo: a === "phone" ? "o" : "grin", w: 22, my: 13 });
        if (a === "phone") {
          F(c, "M20 -38C34 -38 40 -26 36 -8L26 -8C28 -20 26 -26 20 -27C14 -26 12 -20 14 -14L4 -14C2 -28 8 -38 20 -38Z", "#3a1a48", {
            sh: 0,
            hi: 0.2,
            lw: 2.6,
          });
        }
        if (a === "spark" || a === "plug") {
          for (let i = 0; i < 4; i++) {
            const k = (o.t * 2.2 + i * 0.25) % 1,
              q = i * 1.7 + floor(o.t * 2.2 + i * 0.25);
            c.globalAlpha = 1 - k;
            F(c, `M${f1(-54 - k * 16)} ${f1(-4 + sin(q) * 18)}l-7 5h5l-6 8l12 -8h-5l5 -5Z`, "#ffe45c", { sh: 0, hi: 0, lw: 1.8 });
            c.globalAlpha = 1;
          }
        }
      });
      return { x: -18, y: y - 31, w: 28 };
    },
    bug(c, h, o) {
      c.translate(0, -18 + sin(o.t * 3) * 5);
      const f = sin(o.t * 38);
      for (const s of [-1, 1]) {
        c.globalAlpha = 0.75;
        at(c, 10, -50, s * 0.3 + f * 0.12, 1, () =>
          F(c, s < 0 ? "M0 0C-26 -34 -6 -54 6 -40C14 -30 8 -12 0 0Z" : "M0 0C4 -38 32 -50 38 -34C42 -20 18 -6 0 0Z", "#dff4ff", {
            sh: 0,
            hi: 0,
            lw: 2.6,
          }),
        );
        c.globalAlpha = 1;
      }
      for (let i = 0; i < 3; i++) L(c, `M${-6 + i * 12} -12q-4 8 -9 ${11 + f}`, INK, 3.5);
      const s = "M-20 -28C-20 -52 44 -52 48 -26C46 -4 -18 -4 -20 -28Z";
      F(c, s, h);
      c.save();
      c.clip(path(s));
      G(c, "M8 -60H18V0H8ZM27 -60H36V0H27Z", INK);
      c.restore();
      L(c, s, INK, 3);
      G(c, "M48 -28L58 -25L48 -21Z", INK);
      at(c, -22, -36, sin(o.t * 3) * 0.05, 1, () => {
        L(c, "M-6 -22C-8 -34 -16 -36 -20 -35M6 -23C8 -34 14 -38 19 -37", INK, 3);
        F(c, circ(24), h, { dx: -6 });
        face(c, -4, -4, o, { r: 8, g: 9.5, mo: "grin", w: 23, my: 13 });
      });
      return { x: -22, y: -60, w: 28 };
    },
    totem(c, h, o, a) {
      const cols = [mix(h, "#9166f5", 0.45), mix(h, "#ffcb45", 0.45), h];
      for (let i = 0; i < 3; i++) {
        const y = -i * 31,
          w = sin(o.t * 2.2 + i * 0.8) * 2.5;
        at(c, w, y, w * 0.012, 1, () => {
          F(c, rr(-29 + i * 2, -32, 58 - i * 4, 32, 8), cols[i], { dx: -6 });
          for (const s of [-1, 1])
            if (i === 1)
              F(c, s < 0 ? "M-27 -24L-50 -31L-45 -18L-52 -9L-27 -9Z" : "M27 -24L50 -31L45 -18L52 -9L27 -9Z", cols[i], { sh: 0.2 });
          face(c, -3, -20, o, { r: 6.5, g: 10, mo: ["zig", "smirk", "grin"][i], w: 20, my: 11, nobrow: i < 2 });
          if (a === "hats") {
            at(c, 0, i < 2 ? -29 : -31, 0, i < 2 ? 0.46 : 0.8, () => {});
          }
        });
      }
      if (a === "hats")
        at(c, sin(o.t * 2.2 + 1.6) * 2.5, -93, 0, 0.8, () => {
          F(c, "M-15 0C-18 -20 -4 -21 0 -17C6 -22 20 -19 16 0Z", "#6b4a35", { dx: -4, dy: -3 });
          F(c, "M-28 1C-12 -7 14 -7 31 1C24 7 -20 7 -28 1Z", "#7d5840", { sh: 0.3 });
          at(c, -3, -18, 0, 1, () => {
            F(c, "M-15 2C-16 -16 16 -16 15 2Z", "#ffc233", { dx: -4, dy: -3 });
            F(c, "M-19 1H21V6H-19Z", "#ffd35e", { sh: 0.2 });
          });
          at(c, 2, -32, 0.1, 1, () => F(c, "M-9 2L-11 -12L-4 -6L1 -15L6 -6L13 -12L11 2Z", "#ff7fc4", { dx: -3, dy: -3 }));
        });
      return { x: 0, y: -95, w: 34 };
    },
    melon(c, h, o) {
      at(c, 0, -42, sin(o.t * 1.8) * 0.05, 1, () => {
        for (const s of [-14, 14]) T(c, `M${s} 34L${s - 3} 40`, INK, 2);
        const s = "M-42 0C-42 -30 -24 -42 0 -42C24 -42 42 -30 42 0C42 28 24 41 0 41C-24 41 -42 28 -42 0Z";
        F(c, s, "#3fa65b", { dx: -9, dy: -8 });
        c.save();
        c.clip(path(s));
        c.strokeStyle = "#1f7a43";
        c.lineWidth = 7;
        c.lineCap = "round";
        for (const x of [-34, -14, 8, 30]) {
          c.beginPath();
          c.moveTo(x * 0.3, -44);
          for (let i = 0; i <= 8; i++) c.lineTo(x * sin(((i + 0.6) / 9.2) * PI) * 1.15 + (i % 2 ? 3 : -3), -44 + i * 11);
          c.stroke();
        }
        c.restore();
        L(c, s, INK, 3);
        L(c, "M0 -41C-2 -52 6 -54 10 -58", INK, 8);
        L(c, "M0 -41C-2 -52 6 -54 10 -58", "#7cc45a", 3.5);
        const q = o.m === "mad" || o.m === "glee" ? 1.15 : 1,
          m = `M${-32 * q} 6C-14 14 14 14 ${32 * q} 4C${28 * q} 34 ${-26 * q} 36 ${-32 * q} 6Z`;
        F(c, m, "#ff5c6c", { sh: 0.2, hi: 0, dx: -4 });
        L(c, `M${-32 * q} 6C-14 14 14 14 ${32 * q} 4`, "#f2ffe6", 3);
        c.fillStyle = INK;
        for (const [x, y] of [
          [-15, 17],
          [-4, 24],
          [8, 18],
          [17, 15],
          [-2, 14],
        ]) {
          c.beginPath();
          c.ellipse(x, y, 1.9, 3.2, 0.2, 0, TAU);
          c.fill();
        }
        face(c, -4, -12, o, { r: 9.5, g: 13, mo: null });
      });
      return { x: 0, y: -84, w: 34 };
    },
    berg(c, h, o) {
      c.translate(0, sin(o.t * 1.6) * 2);
      F(c, "M-22 -42L-14 -74L2 -92L14 -68L26 -44Z", "#ffffff", { dx: -7, sh: 0.14 });
      G(c, "M2 -92L14 -68L26 -44L8 -46Z", mix(h, "#ffffff", 0.55));
      c.fillStyle = alpha(h, 0.35);
      c.fillRect(-62, -44, 124, 46);
      F(c, "M-46 -42L46 -44L38 -16L18 0L-10 3L-36 -14Z", mix(h, "#ffffff", 0.3), { dx: -8 });
      L(c, "M-20 -40L-10 -18L-12 0M22 -42L14 -20L20 -4M-10 -18L14 -20", mix(h, "#ffffff", 0.75), 2.6);
      L(c, `M-64 -43q8 ${f1(-5 + sin(o.t * 3) * 2)} 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0`, "#eafaff", 3.5);
      face(c, -4, -60, o, { r: 6, g: 8, mo: "smirk", w: 15, my: 10 });
      L(c, "M-24 -24q4 -5 8 0M2 -26q4 -5 8 0", INK, 2.6);
      L(c, "M-14 -13q8 5 16 -1", INK, 2.6);
      return { x: 2, y: -90, w: 20 };
    },
    flame(c, h, o, a) {
      const w = sin(o.t * 7) * 3,
        v = cos(o.t * 5) * 3,
        s = `M${f1(w)} -98C${f1(10 + w)} -78 40 -64 37 -32C35 -8 18 1 0 1C-18 1 -36 -8 -37 -34C-37 -52 -23 -56 ${f1(-21 + v)} -76C-12 -70 -5 -80 ${f1(w)} -98Z`;
      const p = new Path2D(s);
      glow(c, 0, -46, 70, h, 0.35);
      c.fillStyle = h;
      c.fill(p);
      c.save();
      c.clip(p);
      c.fillStyle = "#ffcb45";
      c.beginPath();
      c.ellipse(0, -14, 27, 36 + v, 0, 0, TAU);
      c.fill();
      c.fillStyle = "#fff2b8";
      c.beginPath();
      c.ellipse(0, -2, 17, 22, 0, 0, TAU);
      c.fill();
      c.restore();
      c.lineWidth = 3;
      c.strokeStyle = INK;
      c.lineJoin = "round";
      c.stroke(p);
      face(c, -4, -38, o, { r: 8.5, g: 11, mo: "grin", w: 25, my: 15 });
      return { x: 0, y: -66, w: 36 };
    },
    finger(c, h, o) {
      const s = "M-23 0V-66C-23 -100 23 -100 23 -66V0Z",
        k = o.m === "mad" ? 0.12 : 0;
      at(c, 0, 0, sin(o.t * 2) * 0.05 - k, 1, () => {
        F(c, s, "#f3b98d", { dx: -7, sh: 0.24 });
        F(c, "M-13 -72C-13 -92 11 -92 11 -72C9 -65 -11 -65 -13 -72Z", "#ffe3d2", { sh: 0.12, lw: 2.6 });
        L(c, "M-10 -14q10 4 20 0M-10 -9q10 4 20 0", "#c98660", 2.6);
        face(c, -3, -46, o, { r: 8, g: 10, mo: "open", w: 22, my: 15 });
        F(c, "M-27 2C-29 -10 29 -10 27 2C20 8 -20 8 -27 2Z", h, { sh: 0.2 });
      });
      arm(c, -22, -30, -1, "#f3b98d", o);
      arm(c, 22, -30, 1, "#f3b98d", o, 2);
      return { x: 0, y: -91, w: 30 };
    },
    scribble(c, h, o) {
      const q = o.t * 1.2;
      let s = "";
      for (let i = 0; i <= 46; i++) {
        const a = i * 0.98 + q * 0.15,
          r = 20 + hash(i) * 22;
        s += (i ? "L" : "M") + f1(cos(a) * r * 1.08) + " " + f1(-44 + sin(a) * r);
      }
      c.lineJoin = "round";
      L(c, s, INK, 8);
      L(c, s, h, 3.6);
      leg(c, -12, h, o);
      leg(c, 13, h, o, PI);
      c.fillStyle = alpha("#ffffff", 0.0);
      face(c, -4, -50, o, { r: 11, g: 13, mo: "zig", w: 26, my: 22 });
      return { x: 0, y: -86, w: 30 };
    },
    rack(c, h, o, a) {
      const g = a === "ghost";
      if (g) c.translate(0, -6 + sin(o.t * 2) * 4);
      const s = g
        ? "M-29 -4V-90Q-29 -97 -22 -97H22Q29 -97 29 -90V-4Q24 6 18 -4Q12 -12 6 -3Q0 6 -6 -3Q-12 -12 -18 -4Q-24 6 -29 -4Z"
        : rr(-29, -97, 58, 95, 7);
      if (g) c.globalAlpha *= 0.93;
      F(c, s, mix(h, "#2a1838", 0.3), { dx: -7 });
      for (const y of [-88, -72, -26])
        if (!(g && y > -30)) {
          F(c, rr(-22, y, 44, 12, 3), "#2a1838", { sh: 0, hi: 0, lw: 2 });
          for (let i = 0; i < 4; i++) {
            c.fillStyle =
              sin(o.t * (6 + i) + y + i) > -0.2 ? (a === "gauge" ? "#ff5c6c" : ["#5ff2d6", "#ffcb45", "#5ff2d6", "#ff7fc4"][i]) : "#4a3a5c";
            c.fillRect(-16 + i * 6, y + 4.5, 3.5, 3.5);
          }
          L(c, `M10 ${y + 6}H18`, "#6a5a80", 2.4);
        }
      face(c, -4, -48, o, { r: 8, g: 11, mo: a === "gauge" ? "zig" : "open", w: 24, my: 14 });
      if (a === "gauge") {
        at(c, 24, -96, 0, 1, () => {
          F(c, "M-18 6C-18 -20 18 -20 18 6Z", "#fffaf0", { lw: 2.6, sh: 0 });
          L(c, "M8 -8A15 15 0 0 1 14 3", "#ee4156", 4);
          L(c, `M0 4L${f1(cos(-0.35 + sin(o.t * 18) * 0.06) * 13)} ${f1(4 + sin(-0.35 + sin(o.t * 18) * 0.06) * 13)}`, INK, 3);
        });
        for (let i = 0; i < 3; i++) {
          const k = (o.t * 0.8 + i * 0.33) % 1;
          c.globalAlpha = 1 - k;
          F(c, `M${f1(-34 - k * 8 + i * 3)} ${f1(-84 + i * 10 - k * 10)}c-5 6 -5 10 0 10s5 -4 0 -10Z`, "#8fd8ff", { sh: 0, hi: 0, lw: 2 });
          c.globalAlpha = 1;
        }
      } else {
        L(c, "M29 -40C48 -40 44 -14 56 -12", INK, 6);
        L(c, "M29 -40C48 -40 44 -14 56 -12", "#ffcb45", 2.6);
      }
      return { x: 0, y: -97, w: 36 };
    },
    mole(c, h, o, a) {
      const u = sin(o.t * 2.2) * 2;
      at(c, 0, -34 + u, 0, 1, () => {
        F(c, "M-29 36C-36 -10 -26 -44 0 -45C26 -44 36 -10 29 36Z", h);
        G(c, "M-18 34C-20 4 18 4 16 34Z", lt(h, 0.45));
        for (const x of [-22, 22]) at(c, x, -36, 0, 1, () => F(c, circ(7), h, { sh: 0.2, dx: -2, dy: -2 }));
        face(c, -4, -18, o, { r: 7.5, g: 11, mo: null });
        at(c, -5, -3, 0, 1, () => {
          F(c, ell(15, 10), lt(h, 0.5), { sh: 0.1, lw: 2.6 });
          F(c, "M-7 -7C-7 -11 6 -11 6 -7C4 -2 -4 -2 -7 -7Z", "#ff7f8f", { sh: 0, hi: 0, lw: 2.4 });
          F(c, "M-5 7H4V15H-5Z", "#fffdf6", { sh: 0, hi: 0, lw: 2.2 });
          L(c, "M-.500 7V15", INK, 1.6);
        });
        if (a === "hard")
          at(
            c,
            0,
            -32,
            0,
            1.15,
            () => ART.head && F(c, "M-22 0C-23 -23 23 -23 22 0H28Q29 5 24 5H-24Q-29 5 -28 0Z", "#ffc233", { dx: -5, dy: -4 }),
          );
        if (a === "hard") F(c, "M-7 -60H7V-50H-7Z", "#fff6dc", { sh: 0, lw: 2.4 });
      });
      for (const s of [-1, 1])
        at(c, s * 25, -16 + u * 0.6, s * 0.2, 1, () => {
          F(c, "M-9 4C-12 -8 12 -8 9 4C6 11 -6 11 -9 4Z", lt(h, 0.25), { lw: 2.6, sh: 0.2 });
          L(c, "M-4 8V12M0 9V13M4 8V12", INK, 2.2);
        });
      F(c, "M-60 2C-56 -18 -36 -10 -30 -15C-18 -4 -6 -12 6 -8C18 -14 28 -6 36 -13C48 -14 60 -8 62 2Z", "#6b4636", { sh: 0.25, dy: -3 });
      at(c, 46, -14, 0.15, 1, () => F(c, ell(7, 4), "#8b5e48", { sh: 0, lw: 2.4 }));
      if (a === "hard") {
        L(c, "M-58 -3H-40M44 -2H64", INK, 8);
        L(c, "M-58 -3H-40", "#ff6f52", 4);
        L(c, "M44 -2H64", "#54baff", 4);
      }
      return { x: 0, y: -82 + u, w: 34 };
    },
    tape(c, h, o) {
      leg(c, -18, h, o);
      leg(c, 18, h, o, PI);
      arm(c, -42, -40, -1, h, o);
      arm(c, 42, -40, 1, h, o, 2);
      at(c, 0, -44, sin(o.t * 2) * 0.05, 1, () => {
        F(c, rr(-44, -32, 88, 58, 7), h, { dx: -8 });
        F(c, rr(-35, -25, 70, 34, 4), "#fffaf0", { sh: 0.12, hi: 0, lw: 2.6 });
        G(c, "M-35 -25H35V-18H-35Z", "#ff9838");
        F(c, "M-22 25L-17 12H17L22 25Z", dk(h, 0.2), { sh: 0.2, lw: 2.6 });
        const m = o.m,
          k = o.t * (m === "mad" ? 9 : 2);
        for (const x of [-17, 17]) {
          at(c, x, -5, 0, 1, () => {
            F(c, circ(12), "#2a1838", { sh: 0, hi: 0, lw: 2.6 });
          });
          if (m === "hurt" || m === "ko")
            L(
              c,
              m === "ko" ? `M${x - 5} -10l10 10m0 -10l-10 10` : x < 0 ? `M${x - 5} -10l9 5l-9 5` : `M${x + 5} -10l-9 5l9 5`,
              "#fffaf0",
              3,
            );
          else {
            at(c, x, -5, k, 1, () => {
              for (let i = 0; i < 6; i++) at(c, 0, 0, (i / 6) * TAU, 1, () => G(c, "M-1.500 6H1.500V10H-1.500Z", "#fffaf0"));
            });
            c.fillStyle = "#fffaf0";
            c.beginPath();
            c.arc(x, -5, 6, 0, TAU);
            c.fill();
            c.fillStyle = INK;
            c.beginPath();
            c.arc(x - 2, -4, 3.2, 0, TAU);
            c.fill();
          }
        }
        brows(c, 0, -6, 17, 9, o);
        L(c, m === "mad" ? "M-7 20l4 -4l4 4l4 -4l4 4" : "M-6 17q6 5 12 0", "#fffaf0", 2.8);
      });
      L(c, `M22 -22C34 -10 48 -22 54 ${f1(-6 + sin(o.t * 2) * 2)}C58 4 66 0 64 -8`, INK, 4.5);
      return { x: 0, y: -76, w: 40 };
    },
    book(c, h, o, a) {
      at(c, 0, 0, sin(o.t * 1.7) * 0.035, 1, () => {
        F(c, "M-34 -4L-34 -88Q-34 -94 -28 -94H32V-6H-28Q-34 -6 -34 -4Z", h, { dx: -7 });
        F(c, "M-32 -5Q-32 -10 -26 -10H36V0H-26Q-32 0 -32 -5Z", "#fffaf0", { sh: 0.2, dy: -3 });
        L(c, "M-26 -5H34", "#c9b79a", 1.8);
        G(c, "M-24 -94H-19V-10H-24Z", dk(h, 0.3));
        L(c, "M-8 -84H22M-4 -77H18", "#ffcb45", 3);
        face(c, 4, -54, o, { r: 8.5, g: 11, mo: "open", w: 24, my: 16, lid: dk(h, 0.1), lidk: 0.6 });
        if (a === "dust") {
          c.strokeStyle = "rgba(255,255,255,.75)";
          c.lineWidth = 1.8;
          for (let i = 1; i < 4; i++) {
            c.beginPath();
            c.moveTo(32, -94 + i * 9);
            c.quadraticCurveTo(26 - i, -86 + i, 32 - i * 9, -94);
            c.stroke();
          }
          L(c, "M32 -94L14 -74M32 -94L31 -66M32 -94L6 -92", "rgba(255,255,255,.75)", 1.8);
          for (let i = 0; i < 5; i++) {
            const k = (o.t * 0.3 + i * 0.2) % 1;
            c.globalAlpha = (1 - k) * 0.7;
            G(c, `M${f1(-40 + i * 20 + sin(o.t + i * 2) * 8)} ${f1(-20 - k * 80)}a3 3 0 1 0 0.100 0Z`, "#e9dfcf");
            c.globalAlpha = 1;
          }
        }
        F(c, "M10 -2L8 14L14 9L20 14L18 -2Z", "#ee4156", { sh: 0.2, lw: 2.4 });
      });
      return { x: 0, y: -94, w: 34 };
    },
    usb(c, h, o) {
      leg(c, -11, h, o);
      leg(c, 12, h, o, PI);
      arm(c, -23, -34, -1, h, o);
      arm(c, 23, -34, 1, h, o, 2);
      at(c, 0, 0, sin(o.t * 2.2) * 0.06, 1, () => {
        F(c, rr(-16, -104, 32, 32, 3), "#dfe4f3", { dx: -5 });
        c.fillStyle = INK;
        c.fillRect(-9, -96, 6, 7);
        c.fillRect(4, -96, 6, 7);
        F(c, rr(-24, -76, 48, 68, 10), h, { dx: -7 });
        F(c, rr(-15, -27, 31, 14, 2), "#fffaf0", { sh: 0, hi: 0, lw: 2.2 });
        c.fillStyle = INK;
        c.font = "800 7.500px Nunito,sans-serif";
        c.textAlign = "center";
        c.fillText("Salaries", 0.5, -17.5);
        face(c, -3, -54, o, { r: 8.5, g: 10, mo: "smirk", w: 22, my: 16 });
      });
      return { x: 0, y: -104, w: 26 };
    },
    drum(c, h, o) {
      for (let i = 0; i < 3; i++) {
        const y = -4 - i * 27,
          w = sin(o.t * 2.2 + i) * 1.5;
        at(c, w, y, 0, 1, () => {
          F(c, "M-36 -22V-4C-36 10 36 10 36 -4V-22Z", i === 1 ? lt(h, 0.22) : h, { dx: -8 });
          F(c, "M-36 -22C-36 -34 36 -34 36 -22C36 -10 -36 -10 -36 -22Z", lt(h, 0.35), { sh: 0.12, hi: 0 });
        });
      }
      face(c, -6, -44, o, { r: 8.5, g: 12, mo: "grin", w: 30, my: 17 });
      arm(c, -35, -34, -1, h, o);
      arm(c, 36, -34, 1, h, o, 2);
      for (let i = 0; i < 2; i++)
        at(c, i ? 55 : -55, -20 + sin(o.t * 2.6 + i * 2) * 4, 0.5 - i, 1, () => {
          F(c, rr(-4, -22, 7, 24, 2), "#ffcb45", { lw: 2.4, sh: 0.2, dx: -2 });
          G(c, "M-4 2L-.500 9L3 2Z", INK);
        });
      return { x: 0, y: -88, w: 40 };
    },
    onion(c, h, o) {
      L(c, "M-4 -76C-8 -92 -18 -94 -20 -102M2 -78C2 -92 6 -98 4 -108M8 -76C14 -88 22 -88 26 -96", INK, 8);
      L(c, "M-4 -76C-8 -92 -18 -94 -20 -102M2 -78C2 -92 6 -98 4 -108M8 -76C14 -88 22 -88 26 -96", "#7cc45a", 3.5);
      const s = "M2 -82C10 -70 44 -62 42 -30C40 -6 20 0 0 0C-20 0 -40 -6 -42 -30C-44 -62 -8 -70 2 -82Z";
      F(c, s, h, { dx: -9 });
      L(c, "M0 -78C-24 -60 -28 -30 -18 -3M3 -78C26 -58 30 -30 20 -3", lt(h, 0.4), 3);
      L(c, "M1 -78C-10 -58 -10 -20 -5 -1M2 -78C12 -56 12 -20 8 -1", lt(h, 0.25), 2.4);
      face(c, -4, -40, o, { r: 8.5, g: 12, mo: "zig", w: 25, my: 17 });
      for (const x of [-22, 16]) {
        const k = (o.t * 0.9 + (x > 0 ? 0.5 : 0)) % 1;
        c.globalAlpha = 1 - k;
        F(c, `M${x} ${f1(-34 + k * 26)}c-4 5 -4 9 0 9s4 -4 0 -9Z`, "#8fd8ff", { sh: 0, hi: 0, lw: 2 });
        c.globalAlpha = 1;
      }
      return { x: 0, y: -78, w: 28 };
    },
    lock(c, h, o) {
      const j = sin(o.t * 2) * 2;
      L(c, `M-19 -46V-66C-19 -94 21 -94 21 ${f1(-68 + j)}`, INK, 16);
      L(c, `M-19 -46V-66C-19 -94 21 -94 21 ${f1(-68 + j)}`, "#dfe4f3", 9.5);
      L(c, `M-21 -50V-66C-20 -84 -6 -88 2 -87`, "#ffffff", 2.6);
      F(c, rr(-37, -54, 74, 53, 12), h, { dx: -8 });
      face(c, -3, -34, o, { r: 8.5, g: 13, mo: null });
      const m = o.m;
      if (m === "hurt" || m === "ko") mouth(c, -2, -16, 22, "o", o);
      else {
        c.fillStyle = "#5a1430";
        c.beginPath();
        c.arc(-2, -18, m === "mad" ? 6.5 : 5.5, 0, TAU);
        c.fill();
        G(c, "M-5.500 -15H1.500L4 -4H-8Z", "#5a1430");
      }
      arm(c, -36, -28, -1, h, o);
      arm(c, 37, -28, 1, h, o, 2);
      return { x: 0, y: -92, w: 30 };
    },
    stack(c, h, o) {
      const n = 9;
      for (let i = 0; i < n; i++) {
        const w = sin(o.t * 2 + i * 0.6) * 1.6 + (hash(i + 3) - 0.5) * 12;
        at(c, w, -i * 9, (hash(i) - 0.5) * 0.1, 1, () =>
          F(c, rr(-35, -10, 70, 9, 2), i % 4 === 2 ? h : i % 4 === 0 ? "#ffe9b8" : "#fffaf0", { sh: 0.18, hi: 0, dy: -3, lw: 2.4 }),
        );
      }
      face(c, -3, -52, o, { r: 9, g: 12, mo: "grin", w: 28, my: 18 });
      const k = (o.t * 0.5) % 1;
      c.globalAlpha = 1 - k;
      at(c, 34 + k * 22, -80 - sin(k * PI) * 14, k * 3, 1, () => F(c, rr(-9, -6, 18, 12, 1.5), "#fffaf0", { sh: 0, hi: 0, lw: 2 }));
      c.globalAlpha = 1;
      return { x: 0, y: -83, w: 34 };
    },
    wedge(c, h, o) {
      at(c, 0, 0, sin(o.t * 2) * 0.02, 1, () => {
        F(c, "M-56 0C-60 -4 -56 -8 -52 -10L36 -68C42 -72 48 -68 48 -62V-6Q48 0 42 0Z", h, { dx: -8 });
        for (const x of [-22, -6, 10, 26]) L(c, `M${x} -4l5 -6`, dk(h, 0.35), 3);
        face(c, 14, -34, o, { r: 8.5, g: 12, mo: "grin", w: 26, my: 15 });
      });
      arm(c, 48, -34, 1, h, o, 1);
      return { x: 30, y: -66, w: 24 };
    },
    octo(c, h, o) {
      for (let i = 0; i < 6; i++) {
        const s = i < 3 ? -1 : 1,
          k = i % 3,
          x = s * (10 + k * 11),
          q = sin(o.t * 2.4 + i * 1.1) * 7;
        T(
          c,
          `M${x * 0.7} -30Q${f1(x * 1.6)} ${f1(-14 + q * 0.4)} ${f1(x * 1.5 + q)} -4Q${f1(x * 1.8 + q)} 4 ${f1(x * 2 + q)} ${f1(-6 - k * 3)}`,
          k % 2 ? dk(h, 0.1) : h,
          9,
          2.6,
        );
      }
      F(c, "M-34 -34C-44 -60 -34 -98 0 -98C34 -98 44 -60 34 -34C26 -22 -26 -22 -34 -34Z", h, { dx: -8 });
      G(c, "M-25 -66C-24 -80 -16 -88 -9 -89C-14 -80 -17 -74 -17 -64C-18 -58 -25 -58 -25 -66Z", lt(h, 0.6));
      face(c, -5, -58, o, { r: 9.5, g: 12.5, mo: "open", w: 26, my: 18 });
      F(c, "M-14 -99C-10 -112 14 -114 17 -98L22 -96C10 -90 -8 -90 -18 -95Z", "#fffdf6", { dx: -4, dy: -3 });
      G(c, "M-13.500 -100L16.500 -101L17 -97L-14 -96Z", "#3c4c9e");
      return { x: 0, y: -100, w: 32 };
    },
    bucket(c, h, o) {
      L(c, `M-32 -62C-28 ${f1(-104 + sin(o.t * 2) * 3)} 32 ${f1(-104 + sin(o.t * 2) * 3)} 34 -62`, INK, 8);
      L(c, `M-32 -62C-28 ${f1(-104 + sin(o.t * 2) * 3)} 32 ${f1(-104 + sin(o.t * 2) * 3)} 34 -62`, "#dfe4f3", 3.5);
      for (const [x, y, k] of [
        [-26, -22, 0],
        [26, -14, 0.35],
        [6, -8, 0.6],
      ]) {
        const q = (o.t * 1.1 + k) % 1;
        L(c, `M${x} ${y}q${x < 0 ? -10 : 10} 3 ${x < 0 ? -13 : 13} ${f1(16 + q * 4)}`, "#54baff", 5);
        c.globalAlpha = 1 - q;
        G(c, `M${x + (x < 0 ? -13 : 13)} ${f1(-4 + q * 8)}a3 3 0 1 0 .100 0Z`, "#8fd8ff");
        c.globalAlpha = 1;
      }
      F(c, "M-36 -64L-27 -4C-26 2 26 2 27 -4L37 -64Z", h, { dx: -8 });
      F(c, "M-37 -64C-37 -76 38 -76 38 -64C38 -53 -37 -53 -37 -64Z", lt(h, 0.3), { sh: 0.2 });
      G(c, "M-30 -63C-30 -70 31 -70 31 -63C31 -57 -30 -57 -30 -63Z", "#2f7fd0");
      c.fillStyle = "#24102d";
      for (const [x, y] of [
        [-25, -22],
        [25, -14],
        [6, -8],
      ]) {
        c.beginPath();
        c.arc(x, y, 3, 0, TAU);
        c.fill();
      }
      face(c, -4, -37, o, { r: 8.5, g: 12, mo: "open", w: 24, my: 16 });
      return { x: 0, y: -74, w: 34 };
    },
    fish(c, h, o, a) {
      c.translate(0, -10 + sin(o.t * 2.2) * 4);
      at(c, 42, -42, sin(o.t * 6) * 0.3, 1, () =>
        F(c, "M-6 0C4 -10 14 -26 24 -24C20 -10 20 10 24 24C14 26 4 10 -6 0Z", dk(h, 0.1), { sh: 0.2 }),
      );
      F(c, "M4 -72C10 -92 28 -90 32 -84C24 -78 24 -68 22 -60Z", dk(h, 0.1), { sh: 0.2 });
      F(c, "M-46 -38C-44 -76 10 -84 42 -46C46 -42 46 -38 42 -34C14 0 -40 -4 -46 -38Z", lt(h, 0.12), { dx: -8 });
      L(c, `M-8 -72C-14 -96 -34 -100 ${f1(-46 + sin(o.t * 3) * 2)} ${f1(-90 + sin(o.t * 2) * 2)}`, INK, 4);
      const bx = -47 + sin(o.t * 3) * 2,
        by = -86 + sin(o.t * 2) * 2;
      glow(c, bx, by, 30, "#ffe45c", 0.6 + sin(o.t * 5) * 0.15);
      at(c, bx, by, 0, 1, () => F(c, rr(-9, -6, 18, 13, 2), "#fffaf0", { sh: 0, hi: 0, lw: 2.4 }));
      L(c, `M${f1(bx - 9)} ${f1(by - 6)}l9 7l9 -7`, INK, 2.2);
      eye(c, -20, -50, 10.5, o);
      eye(c, 2, -53, 9, o, 1);
      brows(c, -9, -51, 11, 9, o);
      const m = o.m;
      if (m === "hurt" || m === "ko") mouth(c, -20, -28, 26, "o", o);
      else {
        F(c, "M-46 -36C-34 -28 -10 -27 6 -34C2 -14 -32 -10 -44 -28Z", "#5a1430", { sh: 0, hi: 0 });
        for (let i = 0; i < 6; i++) G(c, `M${-42 + i * 8} ${-33 + min(i, 3) * 1.3}h7l-3.500 8Z`, "#fffdf6");
      }
      if (a === "tie") {
        F(c, "M14 -14L22 -14L25 10L18 17L11 10Z", "#ee4156", { sh: 0.2, lw: 2.6 });
        F(c, "M11 -20H25L22 -12H14Z", "#ee4156", { sh: 0, hi: 0, lw: 2.6 });
      }
      return { x: 10, y: -76, w: 26, hat: 1 };
    },
    key(c, h, o) {
      at(c, 0, -4, sin(o.t * 2) * 0.05, 1, () => {
        F(c, "M-7 -46H8V-8H22V2H8V-2H8V4H-7Z", h, { dx: -4 });
        F(c, "M8 -26H18V-17H8Z", h, { sh: 0, hi: 0 });
        F(c, "M0 -112C22 -112 38 -98 38 -78C38 -64 30 -56 24 -52V-44H-24V-52C-30 -56 -38 -64 -38 -78C-38 -98 -22 -112 0 -112Z", h, {
          dx: -8,
        });
        const m = o.m;
        if (m === "hurt" || m === "ko") face(c, -1, -78, o, { r: 9, g: 14, mo: null });
        else {
          const b = blink(o.t, 3);
          for (const x of [-15, 14]) {
            c.fillStyle = INK;
            c.beginPath();
            c.ellipse(x, -78, 10.5, 11 * b + 0.6, 0, 0, TAU);
            c.fill();
            if (b > 0.5) {
              glow(c, x - 2, -77, 11, "#ffe45c", 0.9);
              c.fillStyle = "#fff2b8";
              c.beginPath();
              c.arc(x - 2, -77, 3, 0, TAU);
              c.fill();
            }
          }
          brows(c, 0, -79, 14, 10, o);
        }
        G(c, "M-4 -66L0 -72L4 -66Z", INK);
        L(c, "M-15 -57H15M-9 -60V-53M-3 -61V-53M3 -61V-53M9 -60V-53", INK, 2.8);
      });
      return { x: 0, y: -114, w: 32 };
    },
    spider(c, h, o, a) {
      const b = sin(o.t * 2.4) * 3;
      c.translate(0, b);
      for (let i = 0; i < 8; i++) {
        const s = i < 4 ? -1 : 1,
          k = i % 4,
          q = sin(o.t * 4 + i * 1.3) * 2;
        T(
          c,
          `M${s * 14} -40Q${s * (30 + k * 7)} ${f1(-78 + k * 12)} ${s * (36 + k * 8)} ${f1(-44 + k * 10)}L${f1(s * (40 + k * 7) + q)} ${f1(-b - (k ? 0 : 2))}`,
          dk(h, 0.12),
          4.5,
          2.4,
        );
      }
      at(c, 14, -54, 0, 1, () => F(c, ell(30, 26), h, { dx: -7 }));
      at(c, 16, -60, 0, 1, () => {
        G(c, "M-4 -12L8 -12L2 0L9 12H-5L1 0Z", "#ffcb45");
      });
      at(c, -12, -40, 0, 1, () => {
        F(c, circ(22), lt(h, 0.1), { dx: -5 });
        face(c, -3, -4, o, { r: 8, g: 9.5, mo: "fang", w: 22, my: 13 });
        for (const x of [-13, -2, 8]) {
          c.fillStyle = INK;
          c.beginPath();
          c.arc(x, -16, 2.2, 0, TAU);
          c.fill();
        }
      });
      if (a === "doors") {
        for (let i = 0; i < 3; i++) at(c, 36 + i * 2, -86 - i * 2 + i * 14, 0.2 * i - 0.2, 0.9, () => {});
      }
      return { x: -12, y: -61, w: 26 };
    },
    crate(c, h, o) {
      const cols = [h, "#ff9838", "#9166f5"];
      for (let i = 0; i < 3; i++) {
        const y = -i * 31,
          w = sin(o.t * 2.4 + i * 0.9) * 1.5;
        at(c, w + (i === 1 ? 5 : i === 2 ? -4 : 0), y, w * 0.01, 1, () => {
          F(c, rr(-39, -31, 78, 30, 3), cols[i], { dx: -7 });
          for (let x = -30; x <= 30; x += 10) L(c, `M${x} -26V-6`, dk(cols[i], 0.28), 2.6);
          F(c, rr(-29, -23, 52, 14, 4), "#2a1838", { sh: 0, hi: 0, lw: 2.4 });
          const m = o.m;
          if (m === "hurt" || m === "ko") L(c, "M-18 -20l6 4l-6 4M12 -20l-6 4l6 4", "#fff2b8", 2.8);
          else {
            const b = blink(o.t, i * 2.3 + 1);
            c.fillStyle = "#fff2b8";
            for (const x of [-14, 8]) {
              c.beginPath();
              c.ellipse(x, -16, 4.6, (m === "mad" ? 3 : 4.6) * b + 0.4, 0, 0, TAU);
              c.fill();
              c.fillStyle = INK;
              c.beginPath();
              c.arc(x - 1.5, -15.5, 1.9 * b, 0, TAU);
              c.fill();
              c.fillStyle = "#fff2b8";
            }
          }
        });
      }
      return { x: -4, y: -94, w: 36 };
    },
    cat(c, h, o, a) {
      L(c, `M24 -14C54 -10 56 -44 ${f1(42 + sin(o.t * 2) * 4)} -58`, INK, 20);
      L(c, `M24 -14C54 -10 56 -44 ${f1(42 + sin(o.t * 2) * 4)} -58`, h, 14);
      L(c, `M${f1(46 + sin(o.t * 2) * 3)} -48L${f1(42 + sin(o.t * 2) * 4)} -58`, "#fffaf0", 12);
      F(c, "M-26 0C-30 -30 -20 -50 0 -50C20 -50 32 -28 28 0Z", h);
      G(c, "M-12 -2C-16 -26 12 -26 10 -2Z", "#fffaf0");
      at(c, -2, -62, sin(o.t * 2) * 0.05, 1, () => {
        F(c, "M-29 -6L-30 -40L-12 -26H12L29 -40L28 -6C26 12 10 20 -3 24C-14 20 -28 12 -29 -6Z", h, { dx: -6 });
        G(c, "M-25 -28L-25 -34L-17 -27Z", "#ffb3c4");
        G(c, "M24 -28L24 -34L17 -27Z", "#ffb3c4");
        G(c, "M-27 0C-14 2 -8 6 -3 14C3 6 12 2 26 0C24 12 9 18 -3 22C-14 18 -26 12 -27 0Z", "#fffaf0");
        face(c, -4, -6, o, { r: 7.5, g: 11, mo: null, lid: h, lidk: 0.7 });
        F(c, "M-8 7H2L-3 13Z", INK, { sh: 0, hi: 0, lw: 0 });
        L(c, "M-3 13Q-9 18 -13 13M-3 13Q4 18 8 13", INK, 2.6);
      });
      if (a === "coffee")
        for (const s of [-1, 1]) {
          T(c, `M${s * 20} -36Q${s * 34} -30 ${s * 32} -42`, h, 7, 2.6);
          at(c, s * 33, -52 + sin(o.t * 2.6 + s) * 1.5, 0, 1, () => {
            F(c, "M-8 -12L-6 10H6L8 -12Z", "#fffaf0", { lw: 2.6, dx: -3 });
            G(c, "M-7.500 -5L-6.500 4H6.500L7.500 -5Z", "#8d5a3a");
            F(c, "M-10 -16H10V-11H-10Z", "#8d5a3a", { lw: 2.6, sh: 0, hi: 0 });
            for (let i = 0; i < 2; i++) {
              const k = (o.t * 0.7 + i * 0.5 + s * 0.2) % 1;
              c.globalAlpha = (1 - k) * 0.7;
              L(c, `M${-3 + i * 6} ${f1(-19 - k * 12)}q3 -4 0 -7`, "#fff", 2.4);
              c.globalAlpha = 1;
            }
          });
        }
      return { x: -2, y: -88, w: 26 };
    },
    virus(c, h, o, a) {
      at(c, 0, -46 + sin(o.t * 2.2) * 4, 0, 1, () => {
        at(c, 0, 0, o.t * 0.35, 1, () => {
          for (let i = 0; i < 11; i++)
            at(c, 0, 0, (i / 11) * TAU, 1, () => {
              const col = a === "morph" ? ["#a9dc4a", "#ff7fc4", "#54baff", "#ffcb45"][(i + floor(o.t * 1.5)) % 4] : h;
              L(c, "M28 0H41", INK, 8);
              L(c, "M28 0H41", col, 3.5);
              at(c, 44, 0, 0, 1, () => F(c, circ(6), col, { lw: 2.6, sh: 0.2, dx: -2, dy: -2 }));
            });
        });
        const s =
          a === "morph"
            ? `M-33 0C${f1(-34 + sin(o.t * 3) * 5)} -30 -14 -33 0 -33C22 -33 ${f1(34 + cos(o.t * 2.5) * 5)} -22 33 0C32 24 ${f1(14 + sin(o.t * 2) * 5)} 33 0 33C-20 33 -33 24 -33 0Z`
            : circ(33);
        F(c, s, h, { dx: -8 });
        for (const [x, y, r] of [
          [18, -16, 4],
          [20, 14, 3],
          [-20, 18, 3.5],
        ]) {
          c.fillStyle = dk(h, 0.22);
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
        }
        face(c, -4, -6, o, { r: 9, g: 12, mo: "grin", w: 28, my: 16 });
        if (!a)
          at(c, 20, 22, 0.15, 1, () => {
            L(c, "M-6 -2V-8C-6 -15 6 -15 6 -8V-2", INK, 7);
            L(c, "M-6 -2V-8C-6 -15 6 -15 6 -8V-2", "#dfe4f3", 3);
            F(c, rr(-10, -3, 20, 15, 3), "#ffcb45", { lw: 2.6, dx: -3, dy: -3 });
            L(c, "M0 3V7", INK, 3);
          });
      });
      return { x: 0, y: -84, w: 34 };
    },
    stamp(c, h, o) {
      const k = o.m === "mad" ? abs(sin(o.t * 7)) * 8 : abs(sin(o.t * 2)) * 2;
      c.translate(0, -k);
      F(c, rr(-46, -8, 92, 9, 3), h, { sh: 0.2, hi: 0 });
      F(c, rr(-42, -44, 84, 37, 8), "#c98a4f", { dx: -8 });
      F(c, "M-15 -42L-10 -64H10L16 -42Z", "#a8683a", { dx: -5 });
      F(c, "M-20 -62C-30 -84 -20 -104 0 -104C20 -104 30 -84 20 -62C12 -56 -12 -56 -20 -62Z", "#a8683a", { dx: -7 });
      G(c, "M-14 -80C-14 -90 -8 -96 -2 -97C-6 -90 -8 -84 -8 -76C-9 -72 -14 -74 -14 -80Z", "#e0a878");
      face(c, -3, -31, o, { r: 8.5, g: 15, mo: "grin", w: 34, my: 11 });
      if (o.m !== "ko")
        for (let i = 0; i < 2; i++) {
          const q = (o.t * 0.5 + i * 0.5) % 1;
          c.globalAlpha = 1 - q;
          at(c, i ? 60 : -62, -30 - q * 40, i ? 0.3 : -0.3, 1, () => {
            L(c, "M-7 0L-2 6L9 -7", INK, 8);
            L(c, "M-7 0L-2 6L9 -7", "#49d6a4", 4.5);
          });
          c.globalAlpha = 1;
        }
      return { x: 0, y: -103, w: 34 };
    },
    plant(c, h, o) {
      F(c, "M-30 -34H30L24 0H-24Z", "#d9693f", { dx: -6 });
      F(c, "M-34 -42H34V-31H-34Z", "#ee7d4f", { sh: 0.2 });
      const hd = [
        [-34, -74, 0.72, -0.25, 1],
        [4, -98, 0.95, 0.05, 2],
        [40, -70, 0.68, 0.3, 3],
      ];
      hd.forEach(([x, y, k, r, i]) => {
        const w = sin(o.t * 1.9 + i * 1.7) * 5;
        T(c, `M${x * 0.25} -40C${f1(x * 0.4)} -56 ${f1(x * 0.7 + w)} ${y + 22} ${f1(x + w)} ${y + 8}`, "#4fae5a", 7);
        F(c, `M${f1(x * 0.55 + w * 0.5)} ${(y - 30) * 0.6}c14 -10 24 -4 26 4c-10 5 -20 4 -26 -4Z`, "#6fc765", { sh: 0.2, lw: 2.4 });
      });
      hd.forEach(([x, y, k, r, i]) => {
        const w = sin(o.t * 1.9 + i * 1.7) * 5,
          g = 0.16 + abs(sin(o.t * 3 + i)) * 0.16 + (o.m === "mad" ? 0.16 : 0);
        at(c, x + w, y, r, k, () => {
          at(c, 12, 4, g, 1, () => {
            F(c, "M0 0C-16 22 -52 20 -58 4C-40 2 -20 0 0 0Z", h, { dx: -4 });
            for (let j = 0; j < 5; j++) G(c, `M${-50 + j * 10} 2l4 -9l4 8Z`, "#fffdf6");
          });
          at(c, 12, 4, -g * 0.8, 1, () => {
            for (let j = 0; j < 5; j++) G(c, `M${-50 + j * 10} -3l4 9l4 -9Z`, "#fffdf6");
            F(c, "M4 2C6 -34 -44 -40 -60 -6C-40 -2 -18 2 4 2Z", h, { dx: -5 });
            eye(c, -22, -20, 7, o, i);
            if (o.m === "mad") L(c, "M-31 -31L-14 -26", INK, 4);
            c.fillStyle = lt(h, 0.6);
            for (const [a, b] of [
              [-6, -14],
              [-38, -10],
              [-9, -22],
            ]) {
              c.beginPath();
              c.arc(a, b, 2.4, 0, TAU);
              c.fill();
            }
          });
        });
      });
      return { x: 4, y: -124, w: 30 };
    },
  };
  /* things some of them wear */
  function wear(c, a, A, o) {
    if (!A) return;
    const { x, y, w } = A;
    if (a === "glasses") {
    }
    if (a === "bow")
      at(c, x + (A.neck != null ? -2 : 14), A.neck != null ? -14 : y + 6, 0.1, 1, () => {
        F(c, "M0 0C-8 -12 -20 -12 -18 0C-20 12 -8 12 0 0Z", "#ee4156", { sh: 0.2, lw: 2.6 });
        F(c, "M0 0C8 -12 20 -12 18 0C20 12 8 12 0 0Z", "#ee4156", { sh: 0.2, lw: 2.6 });
        at(c, 0, 0, 0, 1, () => F(c, circ(4.5), "#ff7f8f", { sh: 0, lw: 2.4 }));
      });
    if (a === "hat")
      at(c, x, y + 6, -0.06, 1.15, () => {
        F(c, "M-15 -4C-19 -26 -5 -26 0 -20C6 -27 20 -24 16 -4Z", "#8d5a3a", { dx: -4, dy: -3 });
        G(c, "M-15.500 -10H16.500V-4H-15.500Z", "#ffcb45");
        F(c, "M-36 -10C-32 2 -12 -4 0 -4C14 -4 32 2 37 -11C40 6 18 7 0 7C-18 7 -39 7 -36 -10Z", "#a36a44", { sh: 0.3 });
      });
    if (a === "badge")
      at(c, 15, -20, sin(o.t * 2.2) * 0.08, 1, () => {
        L(c, "M-4 -18L0 -10L4 -18", INK, 2.4);
        F(c, rr(-9, -10, 18, 23, 3), "#fffaf0", { lw: 2.6, sh: 0.1 });
        G(c, "M-8 -9H8V-4H-8Z", "#54baff");
        c.fillStyle = "#f3b98d";
        c.beginPath();
        c.arc(0, 1, 4, 0, TAU);
        c.fill();
        L(c, "M-5 9H5", INK, 2);
      });
    if (a === "tie" && !A.hat) {
      F(c, "M-3 -34L5 -34L9 -10L1 -2L-7 -10Z", "#ee4156", { sh: 0.2, lw: 2.6 });
      F(c, "M-7 -40H9L5 -32H-3Z", "#ee4156", { sh: 0, hi: 0, lw: 2.6 });
    }
    if (a === "cart") {
      at(c, -30, 4, 0, 1, () => {
        L(c, "M26 -24H18L8 -4H-16L-22 -20H14", INK, 7);
        L(c, "M26 -24H18L8 -4H-16L-22 -20H14", "#dfe4f3", 3);
        for (const q of [-12, 5]) at(c, q, 2, 0, 1, () => F(c, circ(4), "#4a4660", { sh: 0, hi: 0, lw: 2.4 }));
        F(c, rr(-15, -31, 12, 11, 2), "#c98a4f", { lw: 2.4, sh: 0.2, dx: -2, dy: -2 });
        F(c, rr(-2, -28, 11, 8, 2), "#ff7fc4", { lw: 2.4, sh: 0.2, dx: -2, dy: -2 });
      });
    }
    if (a === "crown")
      at(c, x, y + 4, sin(o.t * 2) * 0.05, 1.15, () => {
        F(c, "M-18 0L-22 -23L-10 -13L0 -29L10 -13L22 -23L18 0Z", "#ffcb45", { dx: -5, dy: -4 });
        for (const [q, z, k] of [
          [-11, -5, "#ee4156"],
          [0, -6, "#54baff"],
          [11, -5, "#49d6a4"],
        ])
          at(c, q, z, 0, 1, () => F(c, circ(3), k, { lw: 1.8, sh: 0 }));
      });
    if (a === "cap")
      at(c, x + 2, y + 8, -0.05, 1, () => {
        F(c, "M-16 -4C-16 -13 18 -13 18 -4V1H-16Z", "#2d2942", { sh: 0.2 });
        F(c, "M-31 -14L2 -26L35 -14L2 -2Z", "#3f3a5e", { dx: -3, dy: -3 });
        L(c, "M2 -14C-12 -13 -22 -10 -25 -2", "#ffcb45", 2.6);
        G(c, "M-28 -3H-22L-21 7H-29Z", "#ffcb45");
      });
  }
  /* boss extras behind the body */
  function regal(c, h, o) {
    F(
      c,
      `M-24 -72C-54 -40 -58 -14 ${f1(-62 + sin(o.t * 2) * 3)} 2C-30 10 34 10 ${f1(64 + sin(o.t * 2 + 1) * 3)} 2C58 -14 54 -40 24 -72Z`,
      "#c92f55",
      { dx: -10 },
    );
    F(c, `M-60 -2C-30 8 34 8 62 -2L64 6C34 15 -32 15 -64 6Z`, "#fffaf0", { sh: 0.15, lw: 2.6 });
  }
  function monster(c, type, hue, acc, o) {
    const h = HUE[hue] || hue,
      q = { t: 0, m: "idle", seed: 0, ...o };
    c.save();
    const br = sin(q.t * 2.4) * 0.018,
      sq = q.sq || 0;
    c.scale(1 + br + sq * 0.6, 1 - br - sq);
    let A;
    if (type === "golem" && acc === "crown") regal(c, h, q);
    c.save();
    A = (B[type] || B.blob)(c, h, q, acc);
    if (["glasses"].includes(acc)) {
      c.strokeStyle = "#fffaf0";
      c.lineWidth = 3.6;
      for (const x of [-16, 6]) {
        c.beginPath();
        c.arc(x, -48, 12.5, 0, TAU);
        c.stroke();
        c.strokeStyle = INK;
        c.lineWidth = 1.8;
        c.beginPath();
        c.arc(x, -48, 14.5, 0, TAU);
        c.stroke();
        c.strokeStyle = "#fffaf0";
        c.lineWidth = 3.6;
      }
    }
    wear(c, acc, A, q);
    c.restore();
    if (q.flash) {
      c.globalCompositeOperation = "source-atop";
    }
    c.restore();
    return A;
  }
  ART.monster = monster;
  ART.HUE = HUE;
  ART.BODIES = Object.keys(B);
}
