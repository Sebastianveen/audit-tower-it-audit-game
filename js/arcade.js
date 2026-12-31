"use strict";
/* Quick games: the sorting belt, word rain and the step bridge. */
const ARCADE = {};
{
  const { $, esc, cap, IC } = UI,
    { shuf } = G,
    { F: FL, L, at, rr, INK, shadow, circ, glow, mix, dk, lt } = ART;
  const floor = Math.floor,
    PW = 30;
  const BINC = ["#ff7a5c", "#2fb8a0", "#7a6cf0", "#e0a32a"];
  const S = () => G.S;
  /* words on a box, broken into lines */
  function wrap(c, s, w) {
    const o = [];
    let l = "";
    for (const x of s.split(" ")) {
      if (c.measureText(l + x).width > w && l) {
        o.push(l.trim());
        l = "";
      }
      l += x + " ";
    }
    o.push(l.trim());
    return o;
  }
  /* ---------- the sorting belt ---------- */
  async function belt(k) {
    const g = G.SORT[k],
      items = shuf(g.items).slice(0, 12);
    GAME.backTo = "belts";
    let box = null,
      fly = [],
      roll = 0,
      speed = 1,
      stopd = false;
    const n = g.bins.length,
      cx = (i) => 330 + (i - (n - 1) / 2) * (n > 3 ? 92 : 112);
    const run = await GAME.arena("d3", {
      sd: 63,
      al: 0.45,
      n: 2,
      on: [1, 1],
      tall: 278,
      wide: 430,
      hero: { x: 150, hold: null, pose: "hips" },
      fx: 330,
      nopet: 1,
      back(c, t) {
        /* chutes */ for (let i = 0; i < n; i++)
          at(c, cx(i), -222, 0, 1, () => {
            FL(c, "M-40 0H40L30 34H-30Z", BINC[i], { dx: -6 });
            FL(c, rr(-26, 30, 52, 16, 3), dk(BINC[i], 0.25), { sh: 0.2 });
            c.font = `400 ${g.bins[i].length > 13 ? 10.5 : 14}px "Tower Display",Nunito,sans-serif`;
            c.textAlign = "center";
            c.fillStyle = "#fff";
            const w = wrap(c, g.bins[i], 62);
            w.forEach((x, j) => c.fillText(x, 0, (w.length > 1 ? 13 : 20) + j * 11));
          });
        /* belt */ FL(c, rr(196, -26, 420, 18, 9), "#4a4660", { dy: -3, sh: 0.3 });
        c.save();
        c.beginPath();
        c.roundRect(198, -24, 416, 14, 7);
        c.clip();
        for (let i = -1; i < 30; i++) {
          c.fillStyle = "#6b6688";
          c.fillRect(196 + ((((i * 18 - roll * 18) % 540) + 540) % 540) - 20, -24, 8, 14);
        }
        c.restore();
        for (let i = 0; i < 8; i++)
          at(c, 220 + i * 54, -17, -roll * 2, 1, () => FL(c, circ(6), "#a3acc4", { lw: 2.4, sh: 0.2, dx: -2, dy: -2 }));
        for (const x of [214, 420, 596]) L(c, `M${x} -10V0`, INK, 7);
        for (const b of [box, ...fly])
          if (b)
            at(c, b.x, b.y, b.r || 0, b.s || 1, () => {
              FL(c, rr(-62, -64, 124, 64, 5), b.bad ? "#ff9aa6" : b.good ? "#8fe8c0" : "#e0a868", { dx: -7 });
              c.fillStyle = "rgba(255,255,255,.35)";
              c.fillRect(-62, -40, 124, 5);
              c.fillStyle = "#2a1433";
              c.font = "800 11.500px Nunito,sans-serif";
              c.textAlign = "center";
              const w = wrap(c, b.t, 112);
              w.slice(0, 4).forEach((x, j) => c.fillText(x, 0, -34 - (Math.min(4, w.length) - 1) * 6.5 + j * 13 + 4));
            });
      },
      step(dt) {
        if (!stopd) {
          roll += dt * 1.5 * speed;
          if (box && !box.done) {
            box.x -= dt * box.v;
            if (box.x < 236) {
              box.done = 1;
              GAME.answer("act", "late");
            }
          }
        }
      },
    });
    if (!run) return;
    const F = (GAME.F = {
      name: g.name,
      hp: items.length,
      max: items.length,
      hearts: 3,
      hMax: 3,
      combo: 0,
      best: 0,
      right: 0,
      n: 0,
      of: items.length,
      coins: 0,
      miss: [],
      log: [],
      fixed: 1,
    });
    GAME.hud("fight");
    GAME.fightBar({ full: 1 });
    UI.title("Sorting belt", g.name, g.sub);
    await WORLD.wait(1500);
    if (run !== GAME.run) return;
    for (let i = 0; i < items.length; i++) {
      const [t, b, why] = items[i];
      F.n = i;
      GAME.fightBar();
      speed = 1 + i * 0.07;
      box = { t, x: 600, y: -26, v: (600 - 236) / (11 - i * 0.42) };
      stopd = false;
      SFX.belt();
      const btns = (still) =>
        UI.panel({
          dlg: 1,
          still,
          body: `<p class="stem" style="text-align:center;font-size:23px;margin:8px 0 14px">${esc(t)}</p><div class="r2" style="--n:${WORLD.W >= 620 ? n : g.bins.some((x) => x.length > 11) ? 1 : n > 3 ? 2 : n}">${g.bins.map((x, j) => `<button class="b" style="background:linear-gradient(${dk(BINC[j], 0.12)},${dk(BINC[j], 0.3)});box-shadow:inset 0 2px 0 #fff5,0 5px 0 ${dk(BINC[j], 0.52)}" data-a="act" data-v="p${j}">${esc(x)}</button>`).join("")}</div>`,
        });
      btns();
      const [a, v] = await GAME.act();
      if (run !== GAME.run) return;
      const p = v === "late" ? -1 : +v.slice(1),
        ok = p === b;
      stopd = true;
      const q = box;
      box = null;
      q.done = 1;
      fly.push(q);
      const x0 = q.x,
        y0 = q.y;
      if (ok) {
        F.right++;
        F.combo++;
        F.best = Math.max(F.best, F.combo);
        F.coins++;
        G.coin(1);
        S().xp += 6;
        q.good = 1;
        F.hp--;
        SFX.swing();
        WORLD.tw(
          420,
          (k) => {
            q.x = x0 + (cx(b) - x0) * k;
            q.y = y0 + (-196 - y0) * k - 40 * Math.sin(k * Math.PI);
            q.s = 1 - 0.62 * k;
            q.r = k * 0.5;
          },
          WORLD.E.io,
        ).then(() => {
          fly = fly.filter((z) => z !== q);
          SFX.coin(F.combo);
          WORLD.burst(cx(b), -190, 8, { k: "star", c: "#ffcf4a", v: 130, s: 4 });
        });
        if (F.combo % 5 === 0) SFX.combo(F.combo);
      } else {
        F.hearts--;
        F.combo = 0;
        F.hp--;
        q.bad = 1;
        SFX.bad();
        WORLD.shake(0.55);
        F.miss.push([{ q: t, o: [g.bins[b]], a: 0, x: [why] }, null]);
        WORLD.S.hero.pose = "hurt";
        WORLD.S.hero.mood = "hurt";
        setTimeout(() => {
          if (WORLD.S?.hero) {
            WORLD.S.hero.pose = "hips";
            WORLD.S.hero.mood = "idle";
          }
        }, 700);
        WORLD.tw(500, (k) => {
          q.y = y0 - 60 * Math.sin(k * Math.PI) + k * 30;
          q.r = k * 2.2;
          q.x = x0 - 50 * k;
          q.s = 1 - 0.3 * k;
        }).then(() => {
          fly = fly.filter((z) => z !== q);
        });
      }
      GAME.fightBar({ hit: !ok });
      UI.panel({
        dlg: 1,
        still: 1,
        tone: ok ? "ok" : "no",
        body: `<p class="stem" style="text-align:center;font-size:23px;margin:8px 0">${esc(t)}</p>`,
        foot: `<h3>${ok ? IC.check + esc(g.bins[b]) : IC.x + (v === "late" ? "Too late. It is: " : "It is: ") + esc(g.bins[b])}</h3><p class="why">${esc(why)}</p>${GAME.btn("ok", "Next box")}`,
      });
      if (ok) {
        const w = WORLD.wait(1900).then(() => {
          if (run === GAME.run && F.n === i && !$(".sheet")) GAME.answer("act", "ok");
        });
      }
      await GAME.act();
      if (run !== GAME.run) return;
      if (!F.hearts) break;
    }
    await finish(k, F, run, `${F.right} of ${items.length} sorted`, () => belt(k));
  }
  async function finish(k, F, run, sub, again) {
    UI.shut();
    const s = S(),
      rec = F.right > (s.best[k] || 0);
    s.best[k] = Math.max(s.best[k] || 0, F.right);
    G.quest("m");
    s.xp += 15;
    G.coin(rec ? 15 : 5);
    G.save();
    const v = await GAME.loot(
      {
        title: rec ? "New best" : F.hearts === 0 ? "Belt jam" : "Good shift",
        sub,
        pic: "who:adam",
        gains: [
          ["coin", "+" + (F.coins + (rec ? 15 : 5))],
          ["star", "Best " + s.best[k]],
          ...(F.best > 2 ? [["fire", F.best + " in a row"]] : []),
        ],
        miss: F.miss,
        btns: [
          ["again", "Play again", ""],
          ["out", "Done", "g"],
        ],
      },
      run,
    );
    if (run !== GAME.run) return;
    v === "again" ? again() : GAME.exitArena();
  }

  /* ---------- word rain: on the roof, in the dark. Tap the word before it lands ---------- */
  async function rain() {
    const fl = G.T.filter((t) => G.lit(t.id, 0) || G.lit(t.id, 2)),
      src = fl.length ? fl : G.T.slice(0, 2),
      all = src.flatMap((t) => t.terms.map((x, i) => [...x, t.id + ":w" + i]));
    GAME.backTo = "brief";
    const run = await GAME.arena("x", {
      sd: 1,
      n: 3,
      on: [1, 1, 1],
      hero: { x: 540, hold: null, pose: "up" },
      fx: 548,
      wide: 390,
      tall: 252,
      over(c, t, v) {
        const x0 = -v.ox / v.z,
          x1 = (WORLD.W - v.ox) / v.z,
          y0 = -v.oy / v.z;
        /* night and rain */ c.fillStyle = "rgba(22,12,60,.42)";
        c.fillRect(x0, y0, x1 - x0, -y0 + 60);
        for (let i = 0; i < 5; i++)
          glow(
            c,
            x0 + ((((x1 - x0) * (((ART.hash(i) + t * 0.012 * (i % 2 ? 1 : -1)) % 1) + 1)) % 1) * (x1 - x0)) / (x1 - x0),
            y0 + 20 + i * 9,
            120,
            "#4a4488",
            0.5,
          );
        c.strokeStyle = "rgba(190,220,255,.5)";
        c.lineWidth = 1.5;
        c.beginPath();
        for (let i = 0; i < 70; i++) {
          const x = x0 + ((((ART.hash(i * 3) * (x1 - x0 + 80) - t * 60) % (x1 - x0 + 80)) + x1 - x0 + 80) % (x1 - x0 + 80)),
            k = (t * (1.3 + ART.hash(i) * 0.7) + ART.hash(i * 7)) % 1,
            y = y0 + k * (-y0 + 4);
          c.moveTo(x, y);
          c.lineTo(x - 4, y + 15);
        }
        c.stroke();
        for (let i = 0; i < 12; i++) {
          const k = (t * 1.7 + ART.hash(i * 5)) % 1,
            x = x0 + ART.hash(i + floor(t * 1.7 + ART.hash(i * 5))) * (x1 - x0);
          c.globalAlpha = (1 - k) * 0.6;
          c.beginPath();
          c.ellipse(x, 1, k * 11, k * 2.6, 0, 0, 7);
          c.stroke();
        }
        c.globalAlpha = 1;
      },
    });
    if (!run) return;
    const F = (GAME.F = {
      name: "Time",
      hp: 60,
      max: 60,
      hearts: 3,
      hMax: 3,
      combo: 0,
      best: 0,
      right: 0,
      n: 0,
      of: 0,
      coins: 0,
      miss: [],
      log: [],
      fixed: 1,
      count: () => F.right + " caught",
    });
    GAME.hud("fight");
    GAME.fightBar({ full: 1 });
    UI.title("Word rain", "60 seconds", "Tap the word that fits, before it lands");
    await WORLD.wait(1700);
    if (run !== GAME.run) return;
    const box = document.createElement("div");
    box.className = "rain";
    $("#over").append(box);
    let end = performance.now() + 6e4,
      pool = shuf(all);
    while (F.hearts > 0 && run === GAME.run) {
      const left = (end - performance.now()) / 1e3;
      if (left <= 0) break;
      if (!pool.length) pool = shuf(all);
      const [w, d, key] = pool.pop(),
        near = shuf([...new Set(all.map((x) => x[0]))].filter((x) => x !== w)).slice(0, 3),
        ws = shuf([w, ...near]);
      UI.panel({
        dlg: 1,
        still: F.n > 0,
        body: `<div class="kd">${IC.rain}Which word is this?</div><p class="stem" style="min-height:3.900em;margin:0 0 8px;font-size:20px">${esc(cap(d))}</p>`,
      });
      box.style.bottom = $("#panel").offsetHeight - 8 + (WORLD.W >= 760 ? 20 : 0) + "px";
      box.innerHTML = ws.map((x, i) => `<button class="drop" data-a="act" data-v="d${i}">${esc(x)}</button>`).join("");
      const H = box.clientHeight,
        W = Math.min(box.clientWidth, 960),
        px = (box.clientWidth - W) / 2,
        cols = W > 700 ? 4 : 2,
        dr = UI.$$(".drop", box),
        dur = Math.max(4.2, 8.6 - F.right * 0.17),
        t0 = performance.now(),
        lane = ws.map((_, i) => {
          const lw = W / cols;
          return px + (i % cols) * lw + 6 + Math.random() * Math.max(0, lw - dr[i].offsetWidth - 12);
        }),
        off = ws.map((_, i) => -((i / cols) | 0) * 104 - Math.random() * (cols > 2 ? 110 : 44) - 64);
      let alive = true;
      (function f() {
        if (!alive || !box.isConnected) return;
        const s = (performance.now() - t0) / 1e3 / dur;
        dr.forEach(
          (e, i) => (e.style.transform = `translate(${lane[i]}px,${off[i] + s * (H + 150)}px) rotate(${Math.sin(s * 7 + i) * 2}deg)`),
        );
        F.hp = Math.max(0, (end - performance.now()) / 1e3);
        if (s >= 1 || F.hp <= 0) {
          alive = false;
          GAME.answer("act", F.hp <= 0 ? "end" : "late");
          return;
        }
        requestAnimationFrame(f);
      })();
      const iv = setInterval(() => GAME.fightBar(), 500);
      const [a, v, el] = await GAME.act();
      alive = false;
      clearInterval(iv);
      if (run !== GAME.run) return;
      if (v === "end") break;
      const ok = v[0] === "d" && ws[+v.slice(1)] === w,
        h = WORLD.S.hero;
      F.n++;
      if (ok) {
        F.right++;
        F.combo++;
        F.best = Math.max(F.best, F.combo);
        F.coins++;
        G.coin(1);
        S().xp += 4;
        el?.classList.add("ok");
        SFX.good();
        if (F.combo % 5 === 0) SFX.combo(F.combo);
        h.pose = "cheer";
        h.mood = "happy";
        WORLD.tw(260, (k) => (h.y = -26 * Math.sin(k * Math.PI)), WORLD.E.lin).then(() => {
          h.y = 0;
          h.pose = "up";
        });
        WORLD.burst(h.x, -104, 9, { k: "star", c: WORLD.CONF, v: 170, s: 5 });
        GAME.fightBar();
        await UI.wait(260);
      } else {
        F.hearts--;
        F.combo = 0;
        el?.classList.add("no");
        dr[ws.indexOf(w)].classList.add("ok");
        SFX.bad();
        WORLD.shake(0.5);
        h.pose = "hurt";
        h.mood = "hurt";
        G.sched(key, false);
        F.miss.push([{ q: cap(d), o: [w], a: 0, x: [""] }, null]);
        GAME.fightBar({ hit: 1 });
        await UI.wait(1500);
        if (run !== GAME.run) return;
        h.pose = "up";
        h.mood = "idle";
        end += 1500;
      }
      G.save();
      if (run !== GAME.run) return;
    }
    box.remove();
    if (run === GAME.run) await finish("light", F, run, `${F.right} words caught`, rain);
  }

  /* ---------- the step bridge: every right step is a plank, and Adam has to walk over it ---------- */
  async function bridge() {
    GAME.backTo = "brief";
    const Q = shuf([
        ...G.T.flatMap((t) => t.order),
        ...Object.values(G.MP.story).map((s) => [
          "Put this part of the exam in order",
          s.map((x) => x[0]),
          s.map((x) => x[1]).join(". ") + ".",
        ]),
      ]).slice(0, 5),
      pits = [];
    let X = 170;
    for (const o of Q) {
      pits.push({ x: X, w: o[1].length * PW, p: [] });
      X += o[1].length * PW + 230;
    }
    const run = await GAME.arena("d3", {
      sd: 64,
      al: 0.45,
      n: Math.ceil((X + 120) / 360),
      on: Array(12).fill(1),
      hero: { x: pits[0].x - 32, hold: null, pose: "think" },
      fx: pits[0].x + pits[0].w / 2,
      wide: 360,
      tall: 214,
      nopet: 1,
      back(c, t, v) {
        for (const q of pits) {
          if (q.x > (WORLD.W - v.ox) / v.z + 60 || q.x + q.w < -v.ox / v.z - 60) continue;
          /* the hole */ const g = c.createLinearGradient(0, -2, 0, 40);
          g.addColorStop(0, "#2a1238");
          g.addColorStop(1, "#0d0418");
          c.fillStyle = g;
          c.fillRect(q.x, -3, q.w, 38);
          c.fillStyle = "#ffb62e";
          for (const e of [q.x - 14, q.x + q.w])
            for (let i = 0; i < 2; i++) {
              c.save();
              c.beginPath();
              c.rect(e, -3, 14, 7);
              c.clip();
              c.beginPath();
              c.moveTo(e + i * 8, -3);
              c.lineTo(e + 4 + i * 8, -3);
              c.lineTo(e - 3 + i * 8, 4);
              c.lineTo(e - 7 + i * 8, 4);
              c.fill();
              c.restore();
            }
          /* ropes and posts */ for (const e of [q.x - 5, q.x + q.w + 5])
            (L(c, `M${e} 0V-40`, INK, 9), L(c, `M${e} 0V-40`, "#a8683a", 4.5));
          const n = q.p.length;
          L(c, `M${q.x - 5} -37Q${q.x + q.w / 2} ${-20 + Math.sin(t * 1.6) * 2} ${q.x + q.w + 5} -37`, "#e9d2a4", 2.6);
          q.p.forEach((k, i) => {
            const x = q.x + i * PW + PW / 2,
              sw = k.ok ? 0 : Math.sin(t * 2 + i) * 1.2;
            at(c, x, k.y + sw, k.r || 0, 1, () => {
              L(
                c,
                `M-10 -1V${-22 + Math.abs(i - (q.w / PW - 1) / 2) * -3.5}M10 -1V${-22 + Math.abs(i - (q.w / PW - 1) / 2) * -3.5}`,
                "#e9d2a4",
                1.5,
              );
              FL(c, rr(-14, -3, 28, 10, 3), k.ok ? "#46d39a" : k.no ? "#ff8d9b" : "#d99b5c", { dx: -3, dy: -2, lw: 2.6 });
              c.fillStyle = "#2a1433";
              c.font = '400 8px "Tower Display",sans-serif';
              c.textAlign = "center";
              c.fillText(k.n, 0, 5);
            });
          });
        }
      },
    });
    if (!run) return;
    const F = (GAME.F = {
      name: "Step bridge",
      hp: 5,
      max: 5,
      hearts: 3,
      hMax: 3,
      combo: 0,
      best: 0,
      right: 0,
      n: 0,
      of: 5,
      coins: 0,
      miss: [],
      log: [],
      fixed: 1,
    });
    GAME.hud("fight");
    GAME.fightBar({ full: 1 });
    UI.title("Step bridge", "Five bridges", "Put the steps in order, and walk across");
    await WORLD.wait(1700);
    if (run !== GAME.run) return;
    const h = WORLD.S.hero;
    for (let i = 0; i < 5 && F.hearts > 0; i++) {
      F.n = i;
      GAME.fightBar();
      const o = Q[i],
        r = await one(o, pits[i], run);
      if (run !== GAME.run) return;
      F.hp--;
      if (r) {
        F.right++;
        F.combo++;
        F.best = Math.max(F.best, F.combo);
        F.coins += 3;
        G.coin(3);
      } else {
        F.hearts--;
        F.combo = 0;
        F.miss.push([{ q: o[0], o: [o[1].join(", then ")], a: 0, x: [o[2]] }, null]);
      }
      G.save();
      GAME.fightBar({ hit: !r });
      UI.shut();
      if (!F.hearts) break;
      /* over the bridge, to the next one */ h.pose = "stand";
      h.mood = r ? "happy" : "worry";
      const nx = pits[i + 1],
        goal = nx ? nx.x - 32 : pits[i].x + pits[i].w + 90;
      WORLD.tw(
        1300,
        (k) => WORLD.S && (WORLD.S.fx = pits[i].x + pits[i].w / 2 + ((nx ? nx.x + nx.w / 2 : goal) - pits[i].x - pits[i].w / 2) * k),
        WORLD.E.io,
      );
      await WORLD.walkTo(goal);
      if (run !== GAME.run) return;
      h.dir = 1;
      h.pose = "think";
      h.mood = "idle";
    }
    await finish("orders", F, run, `${F.right} of 5 bridges held`, bridge);
  }
  /* one try only */
  async function one(o, pit, run) {
    const N = o[1].length;
    let m;
    do m = shuf(o[1].map((_, i) => i));
    while (m.every((x, i) => x === i));
    let p = [],
      res = null;
    const plank = (n, d = 0) => {
      const k = { y: -70, n };
      WORLD.tw(320, (q) => (k.y = -70 * (1 - q)), WORLD.E.bounce, d);
      return k;
    };
    for (;;) {
      UI.panel({
        still: p.length > 0,
        tone: res == null ? "" : res ? "ok" : "no",
        head: UI.headr(o[0]),
        body: `<div class="seq">${m
          .map((i) => {
            const n = p.indexOf(i);
            return `<button class="op ${res != null ? (p[i] === i ? "ok" : "no") : n >= 0 ? "s" : ""}" data-a="act" data-v="p${i}"${res != null ? " disabled" : ""}><i>${n >= 0 ? (res === false ? i + 1 : n + 1) : ""}</i><span><b>${esc(o[1][i])}</b></span></button>`;
          })
          .join("")}</div>`,
        foot:
          res == null
            ? ""
            : `<h3>${res ? IC.check + "It holds" : IC.x + "It fell"}</h3><p class="why">${res ? "" : "The numbers now show the right order. "}${esc(o[2])}</p>${GAME.btn("ok", res ? "Walk across" : "Take the rebuilt one")}`,
      });
      const [a, v] = await GAME.act();
      if (run !== GAME.run) return;
      if (v === "ok") return res;
      const i = +v.slice(1);
      if (p.includes(i)) {
        p.splice(p.indexOf(i), 1);
        const k = pit.p.pop();
        pit.p.forEach((q, j) => (q.n = j + 1));
        SFX.tap();
      } else {
        p.push(i);
        pit.p.push(plank(p.length));
        SFX.light();
      }
      if (p.length === N) {
        res = p.every((x, j) => x === j);
        const h = WORLD.S.hero;
        if (res) {
          SFX.combo(3);
          h.pose = "cheer";
          h.mood = "happy";
          pit.p.forEach((k, j) =>
            setTimeout(() => {
              k.ok = 1;
              WORLD.burst(pit.x + j * PW + PW / 2, -4, 4, { k: "star", c: "#ffcf4a", v: 110, s: 4 });
            }, j * 90),
          );
        } else {
          SFX.boom();
          WORLD.shake(0.8);
          h.pose = "hurt";
          h.mood = "hurt";
          const old = pit.p;
          old.forEach((k, j) => {
            k.no = p[j] !== j;
            WORLD.tw(
              620,
              (q) => {
                k.y = q * q * 150;
                k.r = (j % 2 ? 1 : -1) * q * 2.4;
              },
              WORLD.E.lin,
              j * 50,
            );
          });
          setTimeout(() => {
            if (run !== GAME.run) return;
            pit.p = m.map((_, j) => {
              const k = plank(j + 1, j * 70);
              k.ok = 0;
              return k;
            });
          }, 1050);
        }
        setTimeout(() => {
          if (run === GAME.run && WORLD.S?.hero === h && !WORLD.walking) {
            h.pose = res ? "cheer" : "stand";
          }
        }, 1300);
      }
    }
  }
  EXPOSE(ARCADE, { belt, rain, bridge, BINC });
}
