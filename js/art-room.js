"use strict";
/* The rooms. One room piece is 360 wide, floor at y=0, ceiling at y=-236, slab down to y=30.
   chunk() draws what never moves (kept as a picture). live() draws lamps, fans, lights and screens every frame. */
{
  const { TAU, INK, F, G, L, at, circ, ell, rr, hash, glow, mix, dk, lt, alpha, path, clamp, lerp } = ART,
    { sin, cos, abs, max, min, PI, floor } = Math;
  const CW = 360,
    CH = 236,
    SL = 30;
  const Z = {
    f: {
      name: "Ground floors",
      sub: "The basics",
      wall: ["#f9bd94", "#ea8f72"],
      low: "#b64f5c",
      low2: "#9d3f52",
      trim: "#ffe6b0",
      floor: ["#94465f", "#6f2f4c"],
      lamp: "#ffdf9a",
      acc: "#ff6a4d",
      deep: "#5a2140",
      pat: "panel",
    },
    d1: {
      name: "Domain 1",
      sub: "Auditing process",
      wall: ["#f4d58a", "#e2aa56"],
      low: "#a5633f",
      low2: "#8a4e33",
      trim: "#fff2cc",
      floor: ["#8f553d", "#66372d"],
      lamp: "#ffeab0",
      acc: "#1f9c9c",
      deep: "#4d2a2a",
      pat: "stripe",
    },
    d2: {
      name: "Domain 2",
      sub: "Governance of IT",
      wall: ["#a93a58", "#7c2347"],
      low: "#6b3230",
      low2: "#542423",
      trim: "#f0be63",
      floor: ["#5c2438", "#3f162b"],
      lamp: "#ffd27a",
      acc: "#f0be63",
      deep: "#2f0f24",
      pat: "damask",
    },
    d3: {
      name: "Domain 3",
      sub: "Building systems",
      wall: ["#6fabf0", "#4579cb"],
      low: "#9aa3ba",
      low2: "#7f889f",
      trim: "#ffb62e",
      floor: ["#7d869d", "#585f78"],
      lamp: "#fff2bf",
      acc: "#ffb62e",
      deep: "#2c3150",
      pat: "grid",
    },
    d4: {
      name: "Domain 4",
      sub: "Operations and resilience",
      wall: ["#25808f", "#13536a"],
      low: "#0f4356",
      low2: "#0b3445",
      trim: "#5ff2d6",
      floor: ["#1a5268", "#0d3243"],
      lamp: "#a8fff0",
      acc: "#5ff2d6",
      deep: "#08202e",
      pat: "plate",
    },
    d5: {
      name: "Domain 5",
      sub: "Protecting information",
      wall: ["#6b45bd", "#422790"],
      low: "#301a70",
      low2: "#26135c",
      trim: "#ff86e3",
      floor: ["#35207a", "#1f1150"],
      lamp: "#ecc6ff",
      acc: "#ff86e3",
      deep: "#150a38",
      pat: "rivet",
    },
    x: {
      name: "The roof",
      sub: "The real exam",
      wall: ["#2f2a6b", "#1c1850"],
      low: "#1c1850",
      low2: "#151240",
      trim: "#ffe07a",
      floor: ["#3a3478", "#26215c"],
      lamp: "#ffe07a",
      acc: "#ffe07a",
      deep: "#0e0b2b",
      pat: "none",
    },
  };
  /* sky colour by height: dusk at the street, night on the way up, sunrise at the roof */
  const SKY = [
    [0, "#ffab76"],
    [0.05, "#f9797a"],
    [0.13, "#a9468c"],
    [0.26, "#5a2f86"],
    [0.46, "#2b2466"],
    [0.7, "#141643"],
    [0.88, "#1b1c58"],
    [0.95, "#5b3f8f"],
    [0.985, "#f28a8a"],
    [1, "#ffc98a"],
  ];
  const skyAt = (a) => {
    a = clamp(a);
    for (let i = 1; i < SKY.length; i++)
      if (a <= SKY[i][0]) {
        const [p, c] = SKY[i - 1],
          [q, d] = SKY[i];
        return mix(c, d, Math.round(((a - p) / (q - p)) * 40) / 40);
      }
    return SKY.at(-1)[1];
  };
  const R = (c, x, y, w, h, r, col) => {
    c.fillStyle = col;
    if (r) {
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    } else c.fillRect(x, y, w, h);
  };
  const LG = (c, x, y, x2, y2, ...s) => {
    const g = c.createLinearGradient(x, y, x2, y2);
    s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k));
    return g;
  };
  /* the city seen through a window */
  function view(c, x, y, w, h, alt, sd) {
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    c.fillStyle = LG(c, 0, y, 0, y + h, skyAt(alt + 0.08), skyAt(max(0, alt - 0.03)), mix(skyAt(max(0, alt - 0.05)), "#ffb58a", 0.35));
    c.fillRect(x, y, w, h);
    if (alt > 0.22)
      for (let i = 0; i < 16; i++) {
        c.fillStyle = `rgba(255,250,225,${0.35 + hash(sd + i) * 0.6})`;
        const r = hash(sd + i * 3) * 1.3 + 0.4;
        c.fillRect(x + hash(sd + i * 7) * w, y + hash(sd + i * 11) * h * 0.6, r, r);
      }
    const lvl = clamp(1.05 - alt * 1.3, 0.12, 1);
    for (let l = 0; l < 2; l++) {
      let bx = x - 10;
      const col = l ? mix(skyAt(alt), "#1c0f38", 0.72) : mix(skyAt(alt), "#3a1e58", 0.5);
      let i = 0;
      while (bx < x + w) {
        const bw = 13 + hash(sd + l * 50 + i) * 20,
          bh = h * lvl * (0.28 + hash(sd + l * 31 + i * 5) * (l ? 0.32 : 0.55));
        R(c, bx, y + h - bh, bw, bh, 0, col);
        for (let wy = y + h - bh + 5; wy < y + h - 3; wy += 7)
          for (let wx = bx + 3; wx < bx + bw - 4; wx += 5.5)
            if (hash(wx * 3.1 + wy * 7.7 + sd) > 0.58) {
              c.fillStyle = hash(wx + wy) > 0.5 ? "rgba(255,224,130,.85)" : "rgba(255,186,120,.7)";
              c.fillRect(wx, wy, 2.5, 3);
            }
        bx += bw + hash(sd + i) * 4;
        i++;
      }
    }
    c.restore();
  }
  const P = {
    win(c, x, y, w, h, z, alt, sd, o = {}) {
      R(c, x - 7, y - 7, w + 14, h + 14, o.arch ? w / 2 + 7 : 5, dk(z.trim, 0.12));
      if (o.arch) {
        c.save();
        c.beginPath();
        c.roundRect(x, y, w, h, [w / 2, w / 2, 2, 2]);
        c.clip();
        view(c, x, y, w, h, alt, sd);
        c.restore();
        c.strokeStyle = dk(z.trim, 0.12);
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(x + w / 2, y);
        c.lineTo(x + w / 2, y + h);
        c.moveTo(x, y + w / 2);
        c.lineTo(x + w, y + w / 2);
        c.stroke();
      } else {
        view(c, x, y, w, h, alt, sd);
        c.fillStyle = dk(z.trim, 0.12);
        c.fillRect(x + w / 2 - 2, y, 4, h);
        if (!o.wide) c.fillRect(x, y + h * 0.42, w, 4);
        else for (let i = 1; i < 4; i++) c.fillRect(x + (w / 4) * i - 1.5, y, 3, h);
      }
      c.fillStyle = "rgba(255,255,255,.16)";
      c.beginPath();
      c.moveTo(x + w * 0.12, y + h);
      c.lineTo(x + w * 0.42, y + (o.arch ? w * 0.1 : 0));
      c.lineTo(x + w * 0.6, y + (o.arch ? w * 0.1 : 0));
      c.lineTo(x + w * 0.3, y + h);
      c.fill();
      R(c, x - 11, y + h + 6, w + 22, 7, 2, z.trim);
      R(c, x - 9, y + h + 13, w + 18, 4, 1, "rgba(40,10,50,.18)");
      if (o.blind)
        for (let i = 0; i < 7; i++) {
          R(c, x - 3, y - 3 + i * 7, w + 6, 4, 1, "#fff6dc");
          R(c, x - 3, y + 1 + i * 7, w + 6, 1.5, 0, "rgba(90,40,30,.25)");
        }
      if (o.curt) {
        const q = o.curt;
        for (const s of [0, 1]) {
          c.save();
          c.translate(s ? x + w + 13 : x - 13, 0);
          c.scale(s ? -1 : 1, 1);
          c.fillStyle = q;
          c.beginPath();
          c.moveTo(0, y - 12);
          c.lineTo(w * 0.44, y - 12);
          c.quadraticCurveTo(w * 0.36, y + h * 0.55, 8, y + h * 0.68);
          c.quadraticCurveTo(16, y + h * 0.85, 14, y + h + 28);
          c.lineTo(-4, y + h + 28);
          c.fill();
          c.strokeStyle = dk(q, 0.35);
          c.lineWidth = 2;
          for (let i = 1; i < 4; i++) {
            c.beginPath();
            c.moveTo(w * 0.11 * i, y - 12);
            c.quadraticCurveTo(w * 0.09 * i, y + h * 0.4, 6 + i, y + h * 0.66);
            c.stroke();
          }
          R(c, -2, y + h * 0.62, 18, 5, 2, z.trim);
          c.restore();
        }
        R(c, x - 20, y - 17, w + 40, 7, 3.5, z.trim);
      }
    },
    plant(c, x, s = 1, k = 0) {
      c.save();
      c.translate(x, 0);
      c.scale(s, s);
      R(c, -13, -24, 26, 24, 3, "#e8e2f2");
      R(c, -15, -28, 30, 7, 3, "#fffaf5");
      R(c, 4, -24, 9, 24, 2, "rgba(60,20,80,.16)");
      const g = ["#3f9e63", "#2f8456", "#56b870"];
      for (let i = 0; i < 9; i++) {
        const a = -PI / 2 + (i - 4) * 0.3,
          l = 40 + hash(i + k) * 26;
        c.save();
        c.translate(0, -26);
        c.rotate(a + PI / 2);
        c.fillStyle = g[i % 3];
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(-11, -l * 0.6, 0, -l);
        c.quadraticCurveTo(11, -l * 0.6, 0, 0);
        c.fill();
        c.strokeStyle = "rgba(255,255,255,.22)";
        c.lineWidth = 1.3;
        c.beginPath();
        c.moveTo(0, -4);
        c.lineTo(0, -l * 0.86);
        c.stroke();
        c.restore();
      }
      c.restore();
    },
    sofa(c, x, col = "#d9574f") {
      R(c, x - 46, -50, 92, 34, 10, dk(col, 0.12));
      R(c, x - 52, -38, 16, 32, 7, col);
      R(c, x + 36, -38, 16, 32, 7, col);
      R(c, x - 38, -27, 37, 18, 6, lt(col, 0.14));
      R(c, x + 1, -27, 37, 18, 6, lt(col, 0.14));
      R(c, x - 46, -12, 92, 8, 3, dk(col, 0.3));
      R(c, x - 42, -5, 6, 5, 1, INK);
      R(c, x + 36, -5, 6, 5, 1, INK);
      R(c, x - 30, -44, 20, 18, 4, "#ffcf6a");
    },
    frame(c, x, y, w, h, z, k) {
      R(c, x, y, w, h, 3, dk("#e0a840", 0.05));
      R(c, x + 3, y + 3, w - 6, h - 6, 2, "#ffe6a0");
      R(c, x + 5, y + 5, w - 10, h - 10, 1, "#3b2148");
      const X = x + w / 2,
        Y = y + h * 0.56;
      c.save();
      c.beginPath();
      c.rect(x + 5, y + 5, w - 10, h - 10);
      c.clip();
      if (k % 3 === 0) {
        c.fillStyle = "#6b3a68";
        c.beginPath();
        c.ellipse(X, y + h + 4, w * 0.36, h * 0.36, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#f0bd96";
        c.beginPath();
        c.ellipse(X, Y - h * 0.1, w * 0.15, h * 0.17, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#e9e2f2";
        c.beginPath();
        c.ellipse(X, Y - h * 0.23, w * 0.17, h * 0.09, 0, 0, TAU);
        c.fill();
      } else if (k % 3 === 1) {
        R(c, x + 5, Y, w - 10, h, 0, "#4a8f7c");
        c.fillStyle = "#7fb7d9";
        c.beginPath();
        c.moveTo(x + 5, Y + 4);
        c.lineTo(X - 3, y + h * 0.3);
        c.lineTo(X + w * 0.18, Y);
        c.lineTo(x + w - 5, y + h * 0.38);
        c.lineTo(x + w - 5, Y + 4);
        c.fill();
        c.fillStyle = "#ffd98a";
        c.beginPath();
        c.arc(X + w * 0.2, y + h * 0.26, w * 0.08, 0, TAU);
        c.fill();
      } else {
        c.strokeStyle = "#ffb04a";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(x + 10, y + h - 12);
        c.lineTo(X - 4, Y - 2);
        c.lineTo(X + 4, Y + 4);
        c.lineTo(x + w - 9, y + 12);
        c.stroke();
      }
      c.restore();
    },
    board(c, x, y, w, h, k) {
      R(c, x - 3, y - 3, w + 6, h + 6, 3, "#8a5a3a");
      R(c, x, y, w, h, 2, "#d79c62");
      const cs = ["#fff6dc", "#ffd0dc", "#cfeaff", "#fff0a0", "#d6f5d8"];
      const pts = [];
      for (let i = 0; i < 7; i++) {
        const X = x + 8 + hash(k + i) * (w - 30),
          Y = y + 6 + hash(k + i * 5) * (h - 26);
        c.save();
        c.translate(X + 8, Y + 8);
        c.rotate((hash(k + i * 9) - 0.5) * 0.3);
        R(c, -9, -9, 18, 17, 1, cs[i % 5]);
        R(c, -6, -4, 12, 1.8, 0, "rgba(60,20,60,.35)");
        R(c, -6, 0, 8, 1.8, 0, "rgba(60,20,60,.35)");
        c.restore();
        pts.push([X + 8, Y + 1]);
      }
      c.strokeStyle = "#ee4156";
      c.lineWidth = 1.3;
      c.beginPath();
      pts.slice(0, 5).forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
      c.stroke();
      pts.forEach(([a, b]) => {
        c.fillStyle = "#ee4156";
        c.beginPath();
        c.arc(a, b, 2.2, 0, TAU);
        c.fill();
      });
    },
    cabs(c, x, n = 3, col = "#6f8f98") {
      for (let i = 0; i < n; i++) {
        const X = x + i * 31;
        R(c, X, -92, 29, 92, 2, col);
        R(c, X + 22, -92, 7, 92, 0, "rgba(30,10,50,.14)");
        for (let j = 0; j < 4; j++) {
          R(c, X + 3, -88 + j * 22, 23, 19, 1.5, lt(col, 0.16));
          R(c, X + 10, -81 + j * 22, 9, 3, 1.5, dk(col, 0.45));
          R(c, X + 9, -86 + j * 22, 11, 3.5, 0.5, "#fff6dc");
        }
      }
      R(c, x + 4, -104, 22, 12, 1, "#c98a4f");
      R(c, x + 6, -109, 18, 6, 1, "#e0a868");
    },
    shelf(c, x, w, h, col = "#8a5638", k = 1) {
      R(c, x, -h, w, h, 2, col);
      R(c, x + 4, -h + 4, w - 8, h - 4, 1, dk(col, 0.45));
      const rows = floor((h - 6) / 31);
      const cs = ["#ee6a5a", "#4db5b0", "#ffcf5a", "#7a86d8", "#fff0d0", "#b56bbd"];
      for (let r = 0; r < rows; r++) {
        const y = -h + 4 + (r + 1) * 31;
        let X = x + 6;
        let i = 0;
        while (X < x + w - 12) {
          const q = hash(k + r * 17 + i * 3),
            bw = 5 + q * 6,
            bh = 17 + hash(k + r + i * 7) * 9;
          if (q < 0.1) {
            X += 8;
            i++;
            continue;
          }
          if (q > 0.92) {
            R(c, X, y - 13, 13, 13, 2, "#e8b45a");
            R(c, X + 4, y - 19, 5, 7, 2, "#e8b45a");
            X += 16;
            i++;
            continue;
          }
          R(c, X, y - bh, bw, bh, 0.8, cs[floor(hash(k + i * 13 + r * 5) * 6)]);
          R(c, X, y - bh + 4, bw, 2.5, 0, "rgba(255,255,255,.45)");
          X += bw + 1;
          i++;
        }
        R(c, x + 3, y, w - 6, 4, 0, lt(col, 0.12));
      }
    },
    desk(c, x, col = "#a9683f") {
      R(c, x - 44, -42, 88, 6, 2, lt(col, 0.2));
      R(c, x - 40, -36, 80, 5, 0, dk(col, 0.2));
      R(c, x - 39, -36, 24, 36, 1, col);
      R(c, x - 36, -32, 18, 12, 1, lt(col, 0.12));
      R(c, x - 36, -17, 18, 14, 1, lt(col, 0.12));
      R(c, x + 34, -36, 5, 36, 0, dk(col, 0.15));
      R(c, x + 4, -68, 30, 21, 2, "#2d2340");
      R(c, x + 6, -66, 26, 17, 1, "#8fe0e8");
      R(c, x + 16, -48, 6, 6, 0, "#2d2340");
      R(c, x - 30, -46, 20, 4, 1, "#fff6dc");
      R(c, x - 28, -50, 18, 4, 1, "#ffd0b0");
    },
    archive(c, x, k = 0) {
      for (const [a, b] of [
        [0, 0],
        [30, 0],
        [15, 1],
      ]) {
        R(c, x + a, -24 - b * 24, 28, 23, 1.5, "#c98f57");
        R(c, x + a - 1, -26 - b * 24, 30, 7, 1.5, "#dca86e");
        R(c, x + a + 9, -14 - b * 24, 10, 5, 2, "#8a5a34");
      }
    },
    coffee(c, x) {
      R(c, x, -46, 56, 46, 2, "#8a5638");
      R(c, x + 3, -42, 50, 38, 1, "#a26a44");
      R(c, x + 12, -82, 32, 36, 4, "#3a3150");
      R(c, x + 16, -77, 24, 10, 2, "#5ff2d6");
      R(c, x + 22, -62, 12, 13, 2, "#fffaf0");
      R(c, x + 18, -50, 20, 4, 1, "#1f1730");
    },
    chair(c, x, col = "#8f2b46") {
      R(c, x - 17, -78, 34, 50, 8, dk(col, 0.15));
      R(c, x - 13, -73, 26, 40, 6, col);
      for (const [a, b] of [
        [-6, -62],
        [6, -62],
        [0, -52],
        [-6, -42],
        [6, -42],
      ]) {
        c.fillStyle = "#f0be63";
        c.beginPath();
        c.arc(x + a, b, 1.6, 0, TAU);
        c.fill();
      }
      R(c, x - 20, -32, 40, 9, 4, lt(col, 0.1));
      R(c, x - 22, -46, 6, 20, 3, dk(col, 0.3));
      R(c, x + 16, -46, 6, 20, 3, dk(col, 0.3));
      R(c, x - 2, -24, 4, 18, 0, "#2a1433");
      R(c, x - 15, -8, 30, 5, 2, "#2a1433");
    },
    column(c, x) {
      R(c, x - 13, -CH + 14, 26, CH - 14, 0, LG(c, x - 13, 0, x + 13, 0, "#f3dfc6", "#fff4e2", "#d8b79a"));
      for (const q of [-6, 0, 6]) R(c, x + q - 1, -CH + 30, 2, CH - 52, 1, "rgba(120,60,50,.16)");
      R(c, x - 19, -CH + 10, 38, 12, 3, "#ffe9c8");
      R(c, x - 19, -14, 38, 14, 2, "#ffe9c8");
    },
    globe(c, x) {
      L(c, `M${x} -42V-4M${x - 14} -2H${x + 14}`, "#e0a840", 4);
      c.strokeStyle = "#e0a840";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(x, -58, 22, -1.2, 2.2);
      c.stroke();
      c.fillStyle = "#4a9fc0";
      c.beginPath();
      c.arc(x, -58, 17, 0, TAU);
      c.fill();
      c.fillStyle = "#7cc48a";
      c.beginPath();
      c.ellipse(x - 5, -63, 7, 5, 0.4, 0, TAU);
      c.ellipse(x + 7, -52, 5, 7, 0.2, 0, TAU);
      c.fill();
    },
    table(c, x, w) {
      R(c, x, -40, w, 8, 3, "#a5623c");
      R(c, x + 4, -32, w - 8, 4, 0, "#5c2e22");
      for (const q of [14, w - 22]) R(c, x + q, -30, 8, 30, 1, "#7a4430");
      for (let i = 0; i < 3; i++) {
        R(c, x + 14 + (i * (w - 40)) / 2, -44, 14, 4, 1, "#fff6dc");
      }
      R(c, x + w / 2 - 4, -56, 8, 16, 3, "#cfeaff");
    },
    scaff(c, x, w) {
      c.strokeStyle = "#ffb62e";
      c.lineWidth = 5;
      c.beginPath();
      for (const q of [0, w]) (c.moveTo(x + q, 0), c.lineTo(x + q, -CH + 20));
      c.moveTo(x, -4);
      c.lineTo(x + w, -84);
      c.moveTo(x + w, -96);
      c.lineTo(x, -176);
      c.stroke();
      c.strokeStyle = "#d98f1a";
      c.lineWidth = 3;
      for (const y of [-88, -178]) {
        c.beginPath();
        c.moveTo(x - 6, y - 22);
        c.lineTo(x + w + 6, y - 22);
        c.stroke();
      }
      for (const y of [-86, -176]) {
        R(c, x - 10, y, w + 20, 8, 1, "#b98554");
        R(c, x - 10, y + 6, w + 20, 3, 0, "#8a5a38");
      }
    },
    ladder(c, x, h = 150) {
      c.save();
      c.translate(x, 0);
      c.rotate(0.1);
      c.strokeStyle = "#e8963a";
      c.lineWidth = 4.5;
      c.beginPath();
      c.moveTo(-10, 0);
      c.lineTo(-10, -h);
      c.moveTo(12, 0);
      c.lineTo(12, -h);
      for (let y = -12; y > -h; y -= 17) {
        c.moveTo(-10, y);
        c.lineTo(12, y);
      }
      c.stroke();
      c.restore();
    },
    blue(c, x, y, w, h, k) {
      R(c, x, y, w, h, 2, "#2f5fb5");
      c.strokeStyle = "rgba(255,255,255,.2)";
      c.lineWidth = 0.8;
      for (let i = 8; i < w; i += 8) {
        c.beginPath();
        c.moveTo(x + i, y);
        c.lineTo(x + i, y + h);
        c.stroke();
      }
      for (let i = 8; i < h; i += 8) {
        c.beginPath();
        c.moveTo(x, y + i);
        c.lineTo(x + w, y + i);
        c.stroke();
      }
      c.strokeStyle = "#eaf4ff";
      c.lineWidth = 2;
      c.strokeRect(x + 10, y + 10, w * 0.34, h * 0.36);
      c.strokeRect(x + w * 0.56, y + 10, w * 0.3, h * 0.26);
      c.strokeRect(x + w * 0.32, y + h * 0.6, w * 0.4, h * 0.28);
      c.beginPath();
      c.moveTo(x + 10 + w * 0.34, y + h * 0.24);
      c.lineTo(x + w * 0.56, y + h * 0.22);
      c.moveTo(x + w * 0.5, y + h * 0.36);
      c.lineTo(x + w * 0.5, y + h * 0.6);
      c.stroke();
      for (const [a, b] of [
        [3, 3],
        [w - 3, 3],
        [3, h - 3],
        [w - 3, h - 3],
      ]) {
        c.fillStyle = "#ffcf5a";
        c.beginPath();
        c.arc(x + a, y + b, 2.2, 0, TAU);
        c.fill();
      }
    },
    crates(c, x) {
      for (const [a, b, s] of [
        [0, 0, 34],
        [36, 0, 30],
        [8, 34, 26],
      ]) {
        R(c, x + a, -s - b, s, s, 1.5, "#c98f57");
        c.strokeStyle = "#8f5f38";
        c.lineWidth = 2.5;
        c.strokeRect(x + a + 3, -s - b + 3, s - 6, s - 6);
        c.beginPath();
        c.moveTo(x + a + 4, -b - 4);
        c.lineTo(x + a + s - 4, -s - b + 4);
        c.stroke();
      }
    },
    cone(c, x) {
      c.fillStyle = "#ff7a3a";
      c.beginPath();
      c.moveTo(x - 10, -4);
      c.lineTo(x - 2, -32);
      c.lineTo(x + 3, -32);
      c.lineTo(x + 11, -4);
      c.fill();
      c.fillStyle = "#fff6ea";
      c.beginPath();
      c.moveTo(x - 7, -14);
      c.lineTo(x - 4.5, -22);
      c.lineTo(x + 5.5, -22);
      c.lineTo(x + 8, -14);
      c.fill();
      R(c, x - 15, -5, 31, 5, 2, "#e8602a");
    },
    kanban(c, x, y, w, h, k) {
      R(c, x - 3, y - 3, w + 6, h + 6, 4, "#7d8aa5");
      R(c, x, y, w, h, 2, "#f6f9ff");
      R(c, x + w / 3 - 0.7, y + 5, 1.5, h - 10, 0, "#c3cde2");
      R(c, x + (w * 2) / 3 - 0.7, y + 5, 1.5, h - 10, 0, "#c3cde2");
      const cs = ["#ffd84d", "#ff9ab0", "#8fdcff", "#a8eaa0"];
      for (let i = 0; i < 8; i++) {
        const col = floor(hash(k + i) * 3),
          X = x + 5 + (col * w) / 3 + hash(k + i * 3) * (w / 3 - 22),
          Y = y + 10 + ((i % 3) * (h - 18)) / 3;
        R(c, X, Y, 14, 13, 1, cs[i % 4]);
      }
    },
    pipes(c, y, z, w = CW, x = 0) {
      const q = mix(z.low, "#ffffff", 0.22);
      R(c, x, y, w, 11, 0, LG(c, 0, y, 0, y + 11, lt(q, 0.4), q, dk(q, 0.35)));
      R(c, x, y + 15, w, 7, 0, LG(c, 0, y + 15, 0, y + 22, "#ff9a5a", "#d9693a"));
      for (let i = 30; i < w; i += 90) {
        R(c, x + i, y - 3, 8, 28, 1, dk(q, 0.45));
        c.fillStyle = "#ee4156";
      }
    },
    rack(c, x, k) {
      R(c, x, -158, 46, 158, 3, "#0a2433");
      R(c, x + 3, -154, 40, 150, 2, "#123a4d");
      for (let i = 0; i < 12; i++) {
        R(c, x + 6, -150 + i * 12, 34, 9, 1, i % 4 === 3 ? "#0a2433" : "#1b5168");
        R(c, x + 27, -147 + i * 12, 10, 3, 1, "#0a2433");
      }
      R(c, x + 42, -158, 4, 158, 0, "rgba(0,0,0,.25)");
    },
    gauge(c, x, y, k) {
      R(c, x, y, 66, 50, 4, "#0d3546");
      R(c, x + 3, y + 3, 60, 44, 3, "#e6fff9");
      for (let i = 0; i < 2; i++) {
        c.strokeStyle = "#123a4d";
        c.lineWidth = 2.5;
        c.beginPath();
        c.arc(x + 18 + i * 30, y + 22, 11, PI, 0);
        c.stroke();
        c.strokeStyle = "#ee4156";
        c.beginPath();
        c.arc(x + 18 + i * 30, y + 22, 11, -0.6, 0);
        c.stroke();
      }
      for (let i = 0; i < 5; i++) R(c, x + 8 + i * 11, y + 32, 8, 8, 1, ["#ffcf5a", "#5ff2d6", "#5ff2d6", "#ff7a6a", "#5ff2d6"][i]);
    },
    batt(c, x) {
      R(c, x, -66, 60, 66, 4, "#ffb62e");
      R(c, x + 50, -66, 10, 66, 2, "rgba(90,40,0,.2)");
      R(c, x + 7, -58, 38, 22, 2, "#2a2340");
      c.fillStyle = "#5ff2d6";
      for (let i = 0; i < 4; i++) c.fillRect(x + 11 + i * 8, -54, 6, 14);
      G(c, `M${x + 30} -31L${x + 18} -15H${x + 26}L${x + 22} -4L${x + 36} -21H${x + 28}L${x + 32} -31Z`, "#2a2340");
      R(c, x + 8, -74, 8, 9, 1, "#d98f1a");
      R(c, x + 40, -74, 8, 9, 1, "#d98f1a");
    },
    vault(c, x, y, r) {
      c.fillStyle = "#2a1763";
      c.beginPath();
      c.arc(x, y, r + 12, 0, TAU);
      c.fill();
      c.fillStyle = LG(c, x - r, y - r, x + r, y + r, "#c9bdf2", "#8a78cf", "#5b47a5");
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.fill();
      c.strokeStyle = "#4a378f";
      c.lineWidth = 4;
      c.beginPath();
      c.arc(x, y, r * 0.72, 0, TAU);
      c.stroke();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU;
        c.fillStyle = "#efe8ff";
        c.beginPath();
        c.arc(x + cos(a) * r * 0.86, y + sin(a) * r * 0.86, 3.6, 0, TAU);
        c.fill();
      }
    },
    boxes(c, x, y, n, m) {
      for (let i = 0; i < n; i++)
        for (let j = 0; j < m; j++) {
          R(c, x + i * 20, y + j * 17, 18, 15, 1.5, (i * 3 + j * 5) % 7 === 0 ? "#7d68cc" : "#523aa3");
          R(c, x + i * 20 + 7, y + j * 17 + 4, 5, 3, 1, "#f0be63");
        }
    },
    screens(c, x, y) {
      R(c, x - 5, y - 5, 124, 76, 5, "#170b3d");
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) R(c, x + i * 39, y + j * 34, 36, 31, 2, "#2d1c74");
    },
    cage(c, x, w) {
      c.strokeStyle = "rgba(200,185,255,.4)";
      c.lineWidth = 2.5;
      for (let i = 0; i <= w; i += 11) {
        c.beginPath();
        c.moveTo(x + i, 0);
        c.lineTo(x + i, -150);
        c.stroke();
      }
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(x - 3, -150);
      c.lineTo(x + w + 3, -150);
      c.moveTo(x - 3, -75);
      c.lineTo(x + w + 3, -75);
      c.stroke();
    },
    sign(c, x, y, t, z, w) {
      c.font = "400 17px 'Tower Display',Nunito,sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      R(c, x - w / 2, y - 13, w, 26, 5, dk(z.low, 0.25));
      R(c, x - w / 2 + 2.5, y - 10.5, w - 5, 21, 3.5, z.trim);
      c.fillStyle = dk(z.low, 0.4);
      c.fillText(t, x, y + 1);
      c.textBaseline = "alphabetic";
    },
  };
  /* which furniture stands where. The middle of a room stays free for the thing you inspect. */
  const SET = {
    f: [
      (c, z, s, a) => {
        P.win(c, 122, -190, 116, 142, z, a, s, { arch: 1 });
        P.plant(c, 48, 1.05, s);
        P.sofa(c, 300);
      },
      (c, z, s, a) => {
        P.frame(c, 42, -178, 58, 70, z, s);
        P.win(c, 246, -186, 78, 118, z, a, s + 3, { arch: 1 });
        P.plant(c, 330, 0.9, s);
        R(c, 30, -62, 62, 62, 3, "#b9505a");
        R(c, 26, -68, 70, 9, 3, "#ffe6b0");
        R(c, 40, -90, 16, 22, 3, "#8fe0e8");
        R(c, 64, -84, 20, 16, 2, "#fff6dc");
      },
      (c, z, s, a) => {
        P.win(c, 34, -186, 78, 118, z, a, s + 5, { arch: 1 });
        P.frame(c, 268, -184, 50, 60, z, s + 1);
        P.frame(c, 232, -150, 30, 36, z, s + 2);
        P.sofa(c, 72, "#e08a3a");
        P.plant(c, 318, 1, s + 2);
      },
    ],
    d1: [
      (c, z, s, a) => {
        P.win(c, 122, -184, 116, 96, z, a, s, { blind: 1 });
        P.cabs(c, 18, 3);
        P.shelf(c, 268, 76, 150, "#8a5638", s);
      },
      (c, z, s, a) => {
        P.board(c, 30, -184, 96, 70, s);
        P.desk(c, 72);
        P.win(c, 244, -184, 84, 92, z, a, s + 3, { blind: 1 });
        P.archive(c, 268);
      },
      (c, z, s, a) => {
        P.shelf(c, 16, 96, 168, "#8a5638", s + 4);
        P.board(c, 238, -186, 98, 66, s + 2);
        P.coffee(c, 276);
      },
    ],
    d2: [
      (c, z, s, a) => {
        P.win(c, 128, -192, 104, 134, z, a, s, { curt: "#c23a52" });
        P.frame(c, 30, -188, 54, 68, z, 0);
        P.chair(c, 58);
        P.globe(c, 312);
      },
      (c, z, s, a) => {
        P.shelf(c, 16, 88, 170, "#6b3230", s);
        P.frame(c, 252, -190, 62, 76, z, s + 1);
        P.table(c, 238, 104);
      },
      (c, z, s, a) => {
        P.column(c, 30);
        P.win(c, 240, -192, 88, 134, z, a, s + 5, { curt: "#8f2b5a" });
        P.frame(c, 64, -182, 44, 54, z, 3);
        P.chair(c, 86, "#6b3a8f");
      },
    ],
    d3: [
      (c, z, s, a) => {
        P.win(c, 124, -180, 112, 110, z, a, s, { wide: 1 });
        P.scaff(c, 20, 74);
        P.crates(c, 274);
      },
      (c, z, s, a) => {
        P.blue(c, 26, -186, 98, 74, s);
        P.cone(c, 48);
        P.cone(c, 78);
        P.kanban(c, 238, -186, 96, 74, s);
        P.ladder(c, 304, 126);
      },
      (c, z, s, a) => {
        P.kanban(c, 24, -184, 92, 72, s + 4);
        P.crates(c, 26);
        P.win(c, 246, -182, 84, 96, z, a, s + 3, {});
        P.cone(c, 262);
        P.batt(c, 280);
      },
    ],
    d4: [
      (c, z, s, a) => {
        P.pipes(c, -228, z);
        for (let i = 0; i < 2; i++) P.rack(c, 18 + i * 50, s + i);
        P.win(c, 140, -178, 80, 54, z, a, s, {});
        for (let i = 0; i < 2; i++) P.rack(c, 250 + i * 50, s + i + 3);
      },
      (c, z, s, a) => {
        P.pipes(c, -228, z);
        P.gauge(c, 30, -172, s);
        P.batt(c, 34);
        for (let i = 0; i < 2; i++) P.rack(c, 248 + i * 50, s + i);
      },
      (c, z, s, a) => {
        P.pipes(c, -228, z);
        for (let i = 0; i < 2; i++) P.rack(c, 18 + i * 50, s + i);
        P.gauge(c, 256, -176, s + 1);
        R(c, 252, -96, 84, 96, 4, "#0a2433");
        R(c, 256, -92, 76, 88, 3, "#1b5168");
      },
    ],
    d5: [
      (c, z, s, a) => {
        P.vault(c, 180, -108, 62);
        P.boxes(c, 18, -150, 4, 8);
        P.boxes(c, 264, -150, 4, 8);
      },
      (c, z, s, a) => {
        P.screens(c, 20, -176);
        P.desk(c, 78, "#5b47a5");
        P.win(c, 252, -178, 76, 70, z, a, s, {});
        P.cage(c, 250, 88);
      },
      (c, z, s, a) => {
        P.win(c, 34, -180, 82, 74, z, a, s + 4, {});
        R(c, 34, -86, 64, 86, 4, "#26135c");
        R(c, 38, -82, 56, 78, 3, "#5b47a5");
        P.screens(c, 226, -178);
        P.boxes(c, 238, -78, 5, 4);
      },
    ],
    x: [() => {}, () => {}, () => {}],
  };
  const kind = (i, sd) => (i + floor(hash(sd * 3.3) * 3)) % 3;
  function chunk(c, zk, i, sd, alt, o = {}) {
    const z = Z[zk],
      k = kind(i, sd);
    c.fillStyle = LG(c, 0, -CH, 0, -54, z.wall[0], z.wall[1]);
    c.fillRect(0, -CH, CW + 0.5, CH);
    c.save();
    c.globalAlpha = 0.5;
    const w2 = mix(z.wall[0], "#ffffff", 0.25),
      w3 = mix(z.wall[1], z.deep, 0.25);
    if (z.pat === "panel")
      for (let x = 0; x < CW; x += 60) {
        R(c, x, -CH, 2, CH, 0, w3);
        R(c, x + 2, -CH, 1.5, CH, 0, w2);
      }
    if (z.pat === "stripe") for (let x = 0; x < CW; x += 24) R(c, x, -CH, 12, CH, 0, alpha("#ffffff", 0.1));
    if (z.pat === "damask")
      for (let y = -220; y < -60; y += 30)
        for (let x = (y / 30) % 2 ? 0 : 18; x < CW; x += 36) {
          c.fillStyle = alpha("#ffcf8a", 0.13);
          c.beginPath();
          c.moveTo(x, y - 10);
          c.quadraticCurveTo(x + 9, y, x, y + 10);
          c.quadraticCurveTo(x - 9, y, x, y - 10);
          c.fill();
        }
    if (z.pat === "grid") {
      c.strokeStyle = alpha("#ffffff", 0.22);
      c.lineWidth = 1;
      for (let x = 0; x < CW; x += 18) {
        c.beginPath();
        c.moveTo(x, -CH);
        c.lineTo(x, -40);
        c.stroke();
      }
      for (let y = -CH; y < -40; y += 18) {
        c.beginPath();
        c.moveTo(0, y);
        c.lineTo(CW, y);
        c.stroke();
      }
    }
    if (z.pat === "plate")
      for (let x = 0; x < CW; x += 90) {
        R(c, x, -CH, 2, CH, 0, alpha("#041722", 0.5));
        R(c, x + 2, -CH, 1.5, CH, 0, alpha("#aaf5ff", 0.25));
      }
    if (z.pat === "rivet")
      for (let x = 0; x < CW; x += 72) {
        R(c, x, -CH, 2, CH, 0, alpha("#150a38", 0.55));
        R(c, x + 2, -CH, 1.5, CH, 0, alpha("#e8d4ff", 0.25));
        for (let y = -222; y < -40; y += 30) {
          c.fillStyle = alpha("#e8d4ff", 0.3);
          c.beginPath();
          c.arc(x + 9, y, 1.7, 0, TAU);
          c.arc(x + 65, y, 1.7, 0, TAU);
          c.fill();
        }
      }
    c.restore();
    /* lower wall */
    R(c, 0, -46, CW + 0.5, 46, 0, z.low);
    R(c, 0, -50, CW + 0.5, 6, 0, z.trim);
    R(c, 0, -44, CW + 0.5, 3, 0, "rgba(30,5,45,.2)");
    for (let x = 6; x < CW; x += 60) R(c, x, -38, 48, 26, 2, z.low2);
    if (zk === "d3")
      for (let x = -20; x < CW; x += 24) {
        c.fillStyle = "#2c2540";
        c.beginPath();
        c.moveTo(x, -44);
        c.lineTo(x + 12, -44);
        c.lineTo(x + 6, -50);
        c.lineTo(x - 6, -50);
        c.fill();
      }
    SET[zk][k](c, z, sd + i * 13, alt);
    /* ceiling and floor */
    R(c, 0, -CH, CW + 0.5, 11, 0, dk(z.wall[1], 0.35));
    R(c, 0, -CH + 11, CW + 0.5, 4, 0, z.trim);
    R(c, 0, -CH + 15, CW + 0.5, 8, 0, "rgba(30,5,45,.16)");
    R(c, 0, -9, CW + 0.5, 9, 0, z.low2);
    c.fillStyle = LG(c, 0, 0, 0, 13, z.floor[0], z.floor[1]);
    c.fillRect(0, 0, CW + 0.5, 13);
    R(c, 0, 0, CW + 0.5, 2, 0, alpha("#fff3d2", 0.45));
    slab(c, 0, CW, z);
  }
  /* the concrete between two floors */
  function slab(c, x, w, z) {
    R(c, x, 12, w + 0.5, SL - 12, 0, "#3b1d4d");
    R(c, x, 12, w + 0.5, 3, 0, "#5c3472");
    R(c, x, SL - 4, w + 0.5, 4, 0, "#26102f");
    for (let q = 20; q < w; q += 60) {
      c.fillStyle = "#54305f";
      c.beginPath();
      c.arc(x + q, 21, 2.2, 0, TAU);
      c.fill();
    }
  }
  function lampAt(zk, i, sd) {
    return CW / 2;
  }
  /* moving parts. on: 0 dark .. 1 lit */
  function live(c, zk, i, sd, t, on) {
    const z = Z[zk],
      k = kind(i, sd);
    if (zk === "x") return;
    const sw = sin(t * 1.3 + i * 2 + sd) * 0.035;
    at(c, CW / 2, -CH + 14, sw, 1, () => {
      L(c, "M0 0V22", "#2a1433", 2.5);
      if (zk === "d3") {
        G(c, "M-4 20H4V28H-4Z", "#4a4660");
        c.fillStyle = on > 0.5 ? "#fff6cf" : "#8f89a8";
        c.beginPath();
        c.arc(0, 34, 8, 0, TAU);
        c.fill();
      } else if (zk === "d4" || zk === "d5") {
        R(c, -34, 20, 68, 7, 3, "#1b1236");
        R(c, -31, 25, 62, 5, 2.5, on > 0.5 ? mix(z.lamp, "#ffffff", 0.5) : "#4a4070");
      } else {
        G(c, "M-19 38C-19 18 19 18 19 38Z", dk(z.acc, 0.1));
        G(c, "M-13 34C-13 24 -4 22 -2 22C-8 26 -9 30 -9 35Z", lt(z.acc, 0.35));
        c.fillStyle = on > 0.5 ? "#fff6cf" : "#8f89a8";
        c.beginPath();
        c.ellipse(0, 38, 11, 5, 0, 0, TAU);
        c.fill();
      }
    });
    if (zk === "d4") {
      const rk = k === 1 ? [248, 298] : k === 0 ? [18, 68, 250, 300] : [18, 68];
      for (const x of rk)
        for (let r = 0; r < 12; r++) {
          if (r % 4 === 3) continue;
          for (let q = 0; q < 4; q++) {
            const h = hash(x + r * 7 + q * 3);
            c.fillStyle = sin(t * (2 + h * 7) + h * 20) > -0.1 ? ["#5ff2d6", "#5ff2d6", "#ffcf5a", "#ff7a8a"][floor(h * 4)] : "#0c2c3c";
            c.fillRect(x + 9 + q * 4.5, -147 + r * 12, 2.6, 2.6);
          }
        }
      if (k === 2)
        at(c, 294, -48, 0, 1, () => {
          c.fillStyle = "#0a2433";
          c.beginPath();
          c.arc(0, 0, 33, 0, TAU);
          c.fill();
          for (let q = 0; q < 5; q++)
            at(c, 0, 0, t * (on > 0.5 ? 5 : 1.2) + (q / 5) * TAU, 1, () => G(c, "M0 0C8 -8 10 -24 2 -30C-6 -26 -6 -10 0 0Z", "#4a9fb5"));
          c.strokeStyle = "#5ff2d6";
          c.lineWidth = 3;
          c.beginPath();
          c.arc(0, 0, 33, 0, TAU);
          c.stroke();
          c.fillStyle = "#e6fff9";
          c.beginPath();
          c.arc(0, 0, 5, 0, TAU);
          c.fill();
        });
      const g = k === 1 ? [30, -172] : k === 2 ? [256, -176] : null;
      if (g)
        for (let q = 0; q < 2; q++) {
          const a = -PI + 0.5 + abs(sin(t * 0.7 + q * 2 + i)) * 2;
          L(c, `M${g[0] + 18 + q * 30} ${g[1] + 22}l${(cos(a) * 9).toFixed(1)} ${(sin(a) * 9).toFixed(1)}`, "#24102d", 2.4);
        }
    }
    if (zk === "d5") {
      const s = k === 1 ? [20, -176] : k === 2 ? [226, -178] : null;
      if (s)
        for (let a = 0; a < 3; a++)
          for (let b = 0; b < 2; b++) {
            const x = s[0] + a * 39,
              y = s[1] + b * 34,
              q = a + b * 3;
            c.save();
            c.beginPath();
            c.rect(x + 2, y + 2, 32, 27);
            c.clip();
            if (q % 3 === 0) {
              c.strokeStyle = "#5ff2d6";
              c.lineWidth = 1.8;
              c.beginPath();
              for (let p = 0; p < 34; p += 3) c.lineTo(x + 2 + p, y + 15 + sin(p * 0.4 + t * 4 + q) * 6 * hash(q + floor(t * 3)));
              c.stroke();
            } else if (q % 3 === 1) {
              for (let p = 0; p < 5; p++) {
                c.fillStyle = "#ff86e3";
                const h = 5 + abs(sin(t * 1.7 + p + q)) * 17;
                c.fillRect(x + 5 + p * 6, y + 28 - h, 4, h);
              }
            } else {
              c.fillStyle = "#ffcf5a";
              for (let p = 0; p < 4; p++) c.fillRect(x + 5, y + 5 + ((p * 7 + t * 6) % 26), 10 + hash(p + q) * 14, 2.5);
            }
            c.restore();
          }
      if (k === 0) {
        at(c, 180, -108, sin(t * 0.5) * 0.6, 1, () => {
          for (let q = 0; q < 3; q++)
            at(c, 0, 0, (q / 3) * TAU, 1, () => {
              L(c, "M0 0V-34", "#2a1763", 7);
              L(c, "M0 0V-34", "#efe8ff", 3.5);
              c.fillStyle = "#f0be63";
              c.beginPath();
              c.arc(0, -36, 6, 0, TAU);
              c.fill();
            });
          c.fillStyle = "#2a1763";
          c.beginPath();
          c.arc(0, 0, 10, 0, TAU);
          c.fill();
        });
      }
      const a = sin(t * 0.8 + i) * 0.5;
      at(c, k === 0 ? 16 : 344, -206, 0, 1, () => {
        R(c, -4, -8, 8, 10, 1, "#1b1236");
        at(c, 0, 4, a + (k === 0 ? 0.4 : PI - 0.4), 1, () => {
          c.fillStyle = LG(c, 10, 0, 90, 0, "rgba(255,90,140,.32)", "rgba(255,90,140,0)");
          c.beginPath();
          c.moveTo(12, -3);
          c.lineTo(96, -30);
          c.lineTo(96, 30);
          c.lineTo(12, 3);
          c.fill();
          R(c, -8, -6, 22, 12, 3, "#e8e0ff");
          R(c, 12, -4, 4, 8, 1, "#1b1236");
          c.fillStyle = sin(t * 6) > 0 ? "#ff4d6d" : "#5a1a3a";
          c.beginPath();
          c.arc(-3, 0, 2, 0, TAU);
          c.fill();
        });
      });
    }
    if (zk === "f" && k === 2) {
      at(c, 180, -164, 0, 1, () => {
        c.fillStyle = "#fffaf0";
        c.beginPath();
        c.arc(0, 0, 20, 0, TAU);
        c.fill();
        c.strokeStyle = "#9d3f52";
        c.lineWidth = 4;
        c.stroke();
        const d = new Date();
        L(c, `M0 0L${(sin((d.getHours() / 12) * TAU) * 9).toFixed(1)} ${(-cos((d.getHours() / 12) * TAU) * 9).toFixed(1)}`, "#24102d", 3);
        L(
          c,
          `M0 0L${(sin((d.getMinutes() / 60) * TAU) * 14).toFixed(1)} ${(-cos((d.getMinutes() / 60) * TAU) * 14).toFixed(1)}`,
          "#24102d",
          2,
        );
      });
    }
    if (zk === "d2") {
      for (const s of [-1, 1])
        at(c, CW / 2 + s * 96, -196, 0, 1, () => {
          const f = 1 + sin(t * 9 + s * 3) * 0.12;
          R(c, -2, 0, 4, 16, 1, "#e0a840");
          if (on > 0.4) {
            glow(c, 0, -6, 18 * f, "#ffcf6a", 0.7);
            G(c, `M-4 0C-6 -7 0 -8 0 ${(-15 * f).toFixed(1)}C2 -8 6 -7 4 0Z`, "#fff2b8");
          }
        });
    }
  }
  /* extra light on top once a lamp is on */
  function cone(c, zk, on, t, i) {
    if (on <= 0.02) return;
    const z = Z[zk],
      a = on * (zk === "d4" || zk === "d5" ? 0.26 : 0.3);
    const g = c.createLinearGradient(0, -CH + 50, 0, 0);
    g.addColorStop(0, alpha(z.lamp, a));
    g.addColorStop(1, alpha(z.lamp, 0));
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(CW / 2 - 14, -CH + 50);
    c.lineTo(CW / 2 + 14, -CH + 50);
    c.lineTo(CW / 2 + 118, 2);
    c.lineTo(CW / 2 - 118, 2);
    c.fill();
    glow(c, CW / 2, -CH + 54, 58, z.lamp, on * 0.75);
  }

  /* ---------- things you walk up to and inspect ---------- */
  const OBJ = {
    file(c, z) {
      F(c, rr(-27, -92, 54, 92, 4), "#5f9aa6", { dx: -7 });
      for (let i = 0; i < 3; i++) {
        F(c, rr(-22, -86 + i * 29, 44, 25, 2.5), "#7fb8c2", { sh: 0.12, lw: 2.4 });
        F(c, rr(-8, -77 + i * 29, 16, 5, 2.5), "#dfe4f3", { sh: 0, hi: 0, lw: 2 });
        G(c, rr(-9, -83 + i * 29, 18, 4.5, 1), "#fffaf0");
      }
      F(c, "M-24 -92L-16 -106H10L6 -92Z", "#ffcf5a", { sh: 0.2, lw: 2.4 });
      F(c, "M-12 -92L-6 -100H20L16 -92Z", "#ff8f6a", { sh: 0.2, lw: 2.4 });
    },
    board(c, z) {
      L(c, "M-26 -40L-32 0M26 -40L32 0", INK, 8);
      L(c, "M-26 -40L-32 0M26 -40L32 0", "#c98a4f", 3.5);
      F(c, rr(-44, -112, 88, 70, 4), "#c98a4f", { dx: -5 });
      F(c, rr(-38, -106, 76, 58, 2), "#fffdf8", { sh: 0.08, hi: 0, lw: 2.4 });
      L(c, "M-28 -92H-6M-28 -82H-12", "#54baff", 3.5);
      L(c, "M4 -66L12 -78L20 -72L30 -92", "#ee4156", 3.5);
      L(c, "M-28 -60H-2", "#49d6a4", 3.5);
    },
    term(c, z) {
      F(c, rr(-34, -44, 68, 44, 4), "#8d5a3a", { dx: -7 });
      F(c, rr(-26, -36, 24, 30, 2), "#a36a44", { sh: 0.15, lw: 2.4 });
      F(c, rr(6, -36, 20, 30, 2), "#a36a44", { sh: 0.15, lw: 2.4 });
      F(c, rr(-29, -96, 58, 42, 5), "#eef1fb", { dx: -5 });
      F(c, rr(-24, -91, 48, 30, 2), "#22314f", { sh: 0, hi: 0, lw: 2.4 });
      L(c, "M-18 -83H-2M-18 -76H8M-18 -69H-6", "#5ff2d6", 2.8);
      G(c, "M-7 -54H7V-46H-7Z", INK);
      F(c, rr(-19, -49, 38, 6, 2), "#dfe4f3", { sh: 0, lw: 2.2 });
    },
    book(c, z) {
      F(c, rr(-32, -104, 64, 104, 4), "#8d5a3a", { dx: -7 });
      for (let i = 0; i < 3; i++) {
        F(c, rr(-26, -98 + i * 33, 52, 28, 1.5), "#4a2a30", { sh: 0, hi: 0, lw: 2.2 });
        const cs = ["#ee6a5a", "#ffcf5a", "#4db5b0", "#b48af0", "#fff0d0"];
        for (let j = 0; j < 6; j++)
          F(c, rr(-23 + j * 7.8, -93 + i * 33 + ((j * i) % 3) * 2, 6.5, 22 - ((j * i) % 3) * 2, 1), cs[(i * 2 + j) % 5], {
            sh: 0,
            hi: 0,
            lw: 1.6,
          });
      }
    },
    safe(c, z) {
      F(c, rr(-38, -76, 76, 70, 7), "#7d68cc", { dx: -8 });
      G(c, rr(-30, -6, 12, 6, 1), INK);
      G(c, rr(18, -6, 12, 6, 1), INK);
      F(c, rr(-29, -68, 58, 54, 4), "#a08eea", { sh: 0.12, lw: 2.6 });
      at(c, -4, -41, 0.4, 1, () => {
        F(c, circ(15), "#efe8ff", { lw: 2.6, dx: -3, dy: -3 });
        L(c, "M0 -10V10M-10 0H10", INK, 3);
      });
      F(c, rr(17, -50, 6, 18, 2), "#ffcf5a", { sh: 0, lw: 2.2 });
    },
    rack(c, z) {
      F(c, rr(-26, -112, 52, 112, 5), "#23586e", { dx: -6 });
      for (let i = 0; i < 6; i++) {
        F(c, rr(-20, -106 + i * 17, 40, 13, 2), "#0c2c3c", { sh: 0, hi: 0, lw: 2 });
        for (let j = 0; j < 3; j++) {
          c.fillStyle = ["#5ff2d6", "#ffcf5a", "#ff7a8a"][(i + j) % 3];
          c.beginPath();
          c.arc(-13 + j * 7, -99.5 + i * 17, 2.2, 0, TAU);
          c.fill();
        }
        L(c, `M9 ${-99.5 + i * 17}H15`, "#5a8a9c", 2.6);
      }
    },
    post(c, z) {
      L(c, "M-34 -14V0M34 -14V0", INK, 7);
      F(c, rr(-42, -104, 84, 92, 5), "#d79c62", { dx: -6 });
      const s = [
        [-34, -96, "#fffaf0", -0.05],
        [4, -98, "#ffd0dc", 0.06],
        [-30, -56, "#cfeaff", 0.05],
        [6, -58, "#fff0a0", -0.06],
      ];
      s.forEach(([x, y, k, r]) =>
        at(c, x + 14, y + 17, r, 1, () => {
          F(c, rr(-14, -16, 28, 32, 1.5), k, { sh: 0.1, hi: 0, lw: 2.2 });
          L(c, "M-8 -5H8M-8 1H5M-8 7H7", "rgba(60,20,60,.45)", 2.2);
          at(c, 0, -14, 0, 1, () => F(c, circ(3), "#ee4156", { sh: 0, lw: 1.8 }));
        }),
      );
    },
    plan(c, z) {
      L(c, "M-34 -36L-26 0M34 -36L26 0", INK, 8);
      L(c, "M-34 -36L-26 0M34 -36L26 0", "#c98a4f", 3.5);
      F(c, "M-46 -38L-36 -72H40L46 -38Z", "#3f74c4", { dx: -5 });
      c.save();
      c.clip(path("M-42 -41L-33.500 -69H37.500L42 -41Z"));
      L(c, "M-26 -62H-6V-48H-26ZM8 -62H26V-52H8ZM-6 -56H8", "#eaf4ff", 2.4);
      c.restore();
      F(c, "M-40 -72C-46 -72 -46 -82 -40 -82H30C36 -82 36 -72 30 -72Z", "#eaf4ff", { sh: 0.2, lw: 2.6 });
      F(c, rr(-48, -41, 96, 7, 2), "#c98a4f", { sh: 0.2, lw: 2.6 });
    },
    crane(c, z) {
      F(c, rr(-34, -56, 68, 56, 3), "#c98f57", { dx: -7 });
      L(c, "M-28 -50L28 -6M28 -50L-28 -6", "#8f5f38", 5);
      F(c, rr(-34, -56, 68, 10, 2), "#dca86e", { sh: 0, lw: 2.6 });
      F(c, rr(-34, -10, 68, 10, 2), "#dca86e", { sh: 0, lw: 2.6 });
      L(c, "M-24 -56L0 -92L24 -56M0 -92V-128", INK, 6);
      L(c, "M-24 -56L0 -92L24 -56M0 -92V-128", "#ffcf5a", 2.6);
    },
    safe2(c, z) {
      F(c, rr(-42, -108, 84, 108, 8), "#5b47a5", { dx: -8 });
      F(c, rr(-34, -100, 68, 92, 5), "#8a78cf", { sh: 0.14, lw: 2.6 });
      F(c, rr(-18, -92, 36, 24, 3), "#170b3d", { sh: 0, hi: 0, lw: 2.4 });
      L(c, "M-11 -80l5 5l10 -10", "#5ff2d6", 3.5);
      for (let i = 0; i < 9; i++) F(c, rr(-17 + (i % 3) * 12, -60 + floor(i / 3) * 12, 9, 9, 2), "#efe8ff", { sh: 0, hi: 0, lw: 1.8 });
    },
    desk(c, z) {
      F(c, rr(-46, -46, 92, 9, 3), "#c98a4f", { sh: 0.2 });
      F(c, rr(-40, -37, 26, 37, 2), "#a36a44", { sh: 0.2 });
      F(c, rr(14, -37, 26, 37, 2), "#a36a44", { sh: 0.2 });
      at(c, -22, -56, -0.08, 1, () => F(c, rr(-16, -3, 32, 12, 1.5), "#fffaf0", { sh: 0.12, lw: 2.4 }));
      at(c, -20, -62, 0.08, 1, () => F(c, rr(-15, -3, 30, 10, 1.5), "#ffd0dc", { sh: 0.12, lw: 2.4 }));
      L(c, "M20 -46V-62L32 -74", INK, 6);
      L(c, "M20 -46V-62L32 -74", "#1f9c9c", 3);
      F(c, "M22 -80L40 -68L44 -84L32 -90Z", "#1f9c9c", { sh: 0.2, lw: 2.6 });
    },
    screen(c, z) {
      L(c, "M0 -46V-6M-20 -3H20", INK, 8);
      L(c, "M0 -46V-6M-20 -3H20", "#a3acc4", 3.5);
      F(c, rr(-46, -112, 92, 64, 6), "#3a3160", { dx: -5 });
      F(c, rr(-39, -105, 78, 50, 3), "#1b1446", { sh: 0, hi: 0, lw: 2.4 });
      for (let i = 0; i < 5; i++)
        G(
          c,
          rr(-30 + i * 13, -62 - [14, 24, 18, 32, 38][i], 9, [14, 24, 18, 32, 38][i], 1.5),
          ["#5ff2d6", "#ffcf5a", "#ff86e3", "#5ff2d6", "#ffcf5a"][i],
        );
    },
    door(c, z, t, o = 0) {
      F(c, rr(-40, -150, 80, 150, 4), "#4a2f63", { dx: -6 });
      if (o > 0.02) {
        F(c, rr(-31, -141, 62, 141, 2), "#ffe9ad", { sh: 0.1, dx: -6 });
        glow(c, 0, -70, 96, "#ffe9b0", 0.6 * o);
      }
      for (const d of [-1, 1])
        at(
          c,
          31 * d,
          0,
          0,
          -d * (1 - o * 0.8),
          () => {
            F(c, rr(0, -141, 31, 141, 2), dk(z.acc, 0.3), { sh: 0.2, dx: -4 });
            F(c, rr(7, -130, 17, 40, 2), dk(z.acc, 0.5), { sh: 0, hi: 0, lw: 2 });
            F(c, rr(7, -80, 17, 62, 2), dk(z.acc, 0.42), { sh: 0, hi: 0, lw: 2 });
            F(c, "M24 -72a3.500 3.500 0 1 0 .1 0Z", "#ffcf4a", { sh: 0, hi: 0, lw: 2 });
          },
          1,
        );
    },
    lift(c, z, t, op = 0) {
      F(c, rr(-44, -156, 88, 156, 5), "#c9bdd8", { dx: -6 });
      c.save();
      c.beginPath();
      c.rect(-34, -138, 68, 138);
      c.clip();
      G(c, "M-34 -138H34V0H-34Z", "#fff0c4");
      R(c, -34, -40, 68, 40, 0, "#f0c58a");
      for (const s of [-1, 1]) {
        const x = s < 0 ? -34 - op * 32 : op * 32;
        R(c, x, -138, 34, 138, 0, "#9a8bb5");
        R(c, x + (s < 0 ? 30 : 0), -138, 4, 138, 0, "#7d6d9c");
        R(c, x + (s < 0 ? 6 : 8), -132, 4, 126, 0, "#b3a6cc");
      }
      c.restore();
      c.strokeStyle = INK;
      c.lineWidth = 3;
      c.strokeRect(-34, -138, 68, 138);
      F(c, rr(-16, -153, 32, 11, 3), "#24102d", { sh: 0, hi: 0, lw: 0 });
      c.fillStyle = "#ffcf5a";
      c.beginPath();
      c.moveTo(0, -151);
      c.lineTo(6, -144);
      c.lineTo(-6, -144);
      c.fill();
    },
  };
  const OSET = {
    f: ["desk", "post", "term", "book", "board", "file"],
    d1: ["file", "board", "desk", "book", "term", "post"],
    d2: ["book", "desk", "board", "safe", "screen", "post"],
    d3: ["plan", "crane", "board", "term", "post", "screen"],
    d4: ["rack", "screen", "term", "file", "board", "safe2"],
    d5: ["safe", "safe2", "screen", "rack", "term", "board"],
    x: ["desk"],
  };
  /* small security mistakes to spot in the background */
  const SPOT = [
    [
      "Password on a sticky note",
      "Anyone who walks past can log in. Passwords live in heads or in a password manager.",
      (c) => {
        F(c, rr(-13, -12, 26, 24, 1.5), "#ffe45c", { sh: 0.15, lw: 2.2 });
        c.fillStyle = INK;
        c.font = "800 7px Nunito,sans-serif";
        c.textAlign = "center";
        c.fillText("Pass:", 0, -3);
        c.fillText("1234!", 0, 6);
      },
    ],
    [
      "Unlocked screen, nobody there",
      "Lock the screen when you leave. Otherwise the next person works under your name.",
      (c) => {
        F(c, rr(-17, -14, 34, 23, 2), "#eef1fb", { lw: 2.4, sh: 0.15 });
        F(c, rr(-14, -11, 28, 17, 1), "#54baff", { sh: 0, hi: 0, lw: 1.8 });
        L(c, "M-9 -5H2M-9 0H7", "#fff", 2.2);
        F(c, "M-20 9H20L17 14H-17Z", "#dfe4f3", { sh: 0, lw: 2.2 });
      },
    ],
    [
      "A USB stick on the floor",
      "Never plug in a stick you found. It may be there on purpose.",
      (c) => {
        at(c, 0, 8, 0.5, 1, () => {
          F(c, rr(-13, -5, 18, 10, 2), "#ee4156", { lw: 2.2, sh: 0.2, dx: -2, dy: -2 });
          F(c, rr(5, -3.5, 8, 7, 1), "#dfe4f3", { sh: 0, lw: 2 });
        });
      },
    ],
    [
      "Secret papers in the open bin",
      "People do search rubbish. Shred it first.",
      (c) => {
        F(c, "M-8 -20L4 -24L8 -8L-6 -6Z", "#fffaf0", { sh: 0.1, lw: 2.2 });
        L(c, "M-4 -16L4 -18M-3 -12L5 -14", "#ee4156", 2);
        F(c, "M-13 -8H13L10 14H-10Z", "#8fa0b8", { lw: 2.4, dx: -4 });
        L(c, "M-5 -4L-4 10M3 -4L3 10", "#6a7a92", 2);
      },
    ],
    [
      "A badge left behind",
      "With a lost badge a stranger looks like staff. Report it at once.",
      (c) => {
        L(c, "M-6 -14C-12 -24 12 -24 6 -14", INK, 5);
        L(c, "M-6 -14C-12 -24 12 -24 6 -14", "#54baff", 2.2);
        F(c, rr(-10, -14, 20, 26, 3), "#fffaf0", { lw: 2.4, sh: 0.12 });
        G(c, "M-9 -13H9V-8H-9Z", "#1f9c9c");
        c.fillStyle = "#f3b98d";
        c.beginPath();
        c.arc(0, -1, 4, 0, TAU);
        c.fill();
        L(c, "M-5 7H5", INK, 2);
      },
    ],
    [
      "Coffee next to the power strip",
      "Water and power do not mix. Keep drinks away from equipment.",
      (c) => {
        F(c, rr(-18, 6, 30, 7, 2), "#fffaf0", { lw: 2.2, sh: 0.15 });
        for (const x of [-11, -3, 5]) G(c, `M${x} 8h3v3h-3Z`, INK);
        F(c, "M6 -14H20L18 6H8Z", "#fffaf0", { lw: 2.4, dx: -3 });
        G(c, "M7.500 -8H18.500L18 -1H8Z", "#8d5a3a");
      },
    ],
    [
      "A blocked fire extinguisher",
      "In a fire, seconds count. Nothing may stand in front of it.",
      (c) => {
        F(c, rr(-8, -18, 13, 30, 5), "#ee4156", { lw: 2.4, dx: -3 });
        L(c, "M-2 -18V-24L8 -22", INK, 3);
        F(c, rr(-4, -2, 22, 16, 1.5), "#c98f57", { lw: 2.4, dx: -3 });
      },
    ],
    [
      "Keys left in the lock",
      "A lock with its key in it is only decoration.",
      (c) => {
        F(c, rr(-12, -10, 18, 18, 3), "#a3acc4", { lw: 2.4, dx: -3 });
        F(c, rr(2, -3, 14, 5, 1.5), "#ffcf5a", { sh: 0, lw: 2 });
        c.strokeStyle = INK;
        c.lineWidth = 5;
        c.beginPath();
        c.arc(18, 0, 5, 0, TAU);
        c.stroke();
        c.strokeStyle = "#ffcf5a";
        c.lineWidth = 2.2;
        c.stroke();
      },
    ],
    [
      "Customer names on the whiteboard",
      "A clean desk and a clean board keep visitors from reading along.",
      (c) => {
        F(c, rr(-20, -14, 40, 27, 2), "#fffdf8", { lw: 2.4, sh: 0.1 });
        c.fillStyle = "#ee4156";
        c.font = "800 6.500px Nunito,sans-serif";
        c.textAlign = "left";
        c.fillText("J. Lee 4,200", -16, -4);
        c.fillText("M. Ali 9,100", -16, 5);
      },
    ],
    [
      "The door is propped open",
      "A secure door that stands open is not a control.",
      (c) => {
        F(c, "M-14 12H12L12 -2Z", "#ff9838", { lw: 2.4, sh: 0.2 });
        L(c, "M-18 -16L-6 -16M-12 -22L-12 -10", "#ee4156", 3);
      },
    ],
    [
      "Overloaded power strip",
      "Too many plugs on one strip can start a fire.",
      (c) => {
        F(c, rr(-20, 2, 40, 9, 3), "#fffaf0", { lw: 2.4, sh: 0.15 });
        for (let i = 0; i < 4; i++) {
          L(c, `M${-13 + i * 9} 2V${-8 - (i % 2) * 6}`, INK, 5);
          F(c, rr(-17 + i * 9, -6, 8, 9, 2), ["#ee4156", "#54baff", "#ffcf5a", "#49d6a4"][i], { sh: 0, lw: 1.8 });
        }
      },
    ],
    [
      "Backup tape on the window sill",
      "Backups belong off site, not next to the servers in the sun.",
      (c) => {
        F(c, rr(-17, -10, 34, 21, 3), "#8d4796", { lw: 2.4, dx: -4 });
        F(c, rr(-12, -6, 24, 11, 2), "#fffaf0", { sh: 0, lw: 1.8 });
        for (const x of [-5, 5]) {
          c.fillStyle = INK;
          c.beginPath();
          c.arc(x, -0.5, 3, 0, TAU);
          c.fill();
        }
      },
    ],
  ];
  Object.assign(ART, { CW, CH, SL, Z, skyAt, chunk, live, cone, slab, OBJ, OSET, SPOT, view, R2: R, LG });
}
