"use strict";
/* Clicks, keys, the opening scene, and switching the lights on. */
{
  const { $, $$, esc, IC } = UI,
    S = () => G.S;
  const A = {
    ...PAGES.acts,
    act(v, el) {
      GAME.answer("act", v, el);
    },
    tab(v) {
      SFX.tap();
      if (v === "tower") {
        if (GAME.where === "tower") GAME.center(WORLD.TWR.cur, 1);
        else PAGES.open("tower");
        return;
      }
      UI.clear();
      PAGES.open(v);
    },
    floor(v) {
      UI.clear();
      GAME.floorSheet(v);
    },
    bossv(v) {
      UI.clear();
      GAME.bossSheet(v);
    },
    enter(v) {
      const [id, st] = v.split("|");
      const f = async () => {
        if (GAME.where === "page") {
          PAGES.open("tower");
          await UI.wait(60);
        }
        if (+st !== 3 && GAME.where === "tower") {
          const r = GAME.rowOf({ k: "floor", t: G.TX[id] });
          WORLD.TWR.cur = r;
          GAME.center(r);
        }
        GAME.enter(id, st);
      };
      f();
    },
    boss(v) {
      if (GAME.where === "page") WORLD.ST.fix = null;
      GAME.boss(v);
    },
    go(v) {
      GAME.go(v);
    },
    review(v) {
      UI.clear();
      WORLD.ST.fix = null;
      GAME.review(v || null);
    },
    back() {
      SFX.tap();
      GAME.back();
    },
    flee() {
      GAME.flee();
    },
    log() {
      GAME.log();
    },
    shut(v, el, e) {
      if (e.target === el || el.tagName === "BUTTON") {
        SFX.tap();
        UI.unsheet();
      }
    },
    gotit(v, el) {
      el.closest(".found").remove();
    },
    sound() {
      S().sound = !S().sound;
      G.save();
      SFX.good();
      GAME.hud(GAME.where === "level" ? "level" : GAME.where === "fight" ? "fight" : GAME.where);
    },
    today() {
      const q = G.quests(),
        h = S().hrs,
        done = q.every((x) => x.ok);
      UI.sheet(
        `<h2>Today</h2><p class="mut">Three small quests keep you on the road to the exam. Finish them for a chest.</p>${q.map((x) => `<div class="bar"><span>${x.n}<br><span class="mut sm">${x.sub}</span></span><span class="mut">${x.ok ? "Done" : x.v + " of " + x.of}</span><i style="--w:${x.ok ? 100 : (x.v / Math.max(1, x.of)) * 100}%"></i></div>`).join("")}<p class="mut" style="margin-top:14px">Based on ${h} hour${h > 1 ? "s" : ""} a day. Study in blocks of 50 minutes with 10-minute breaks, and take one day off a week. You can change the hours under Adam.</p>${done && !G.dq().g ? `<button class="b" data-a="chest" data-f>Open the chest</button>` : G.dq().g ? `<p><b>You opened today's chest.</b></p>` : ""}${S().xp > 400 && (G.copied() ?? 99) > 13 ? `<p class="mut" style="margin-top:14px">${G.copied() == null ? "You have no copy of your progress yet." : `Your last copy is ${G.copied()} days old.`} <button class="lk" data-a="copy">Save a copy now</button></p>` : ""}<button class="b g" data-a="shut">Close</button>`,
      );
    },
    async chest() {
      const q = G.dq();
      if (q.g || !G.quests().every((x) => x.ok)) return;
      q.g = 1;
      UI.clear();
      const n = 40 + Math.min(60, G.streak() * 5),
        k = ["e", "f", "s", "c"][(Math.random() * 4) | 0];
      G.coin(n);
      S().tl[k] += 2;
      G.save();
      const run = GAME.run;
      await GAME.loot(
        {
          title: "Today's chest",
          sub: `Three quests done. ${G.streak()} day${G.streak() === 1 ? "" : "s"} in a row.`,
          pic: "who:adam",
          gains: [
            ["coin", "+" + n],
            ["t" + k, "+2 " + G.TOOLS[k][0]],
          ],
          btns: [["ok", "Thank you", ""]],
        },
        run,
      );
      GAME.hud("tower");
      GAME.call();
    },
    intro() {
      intro(true);
    },
    story(v) {
      GAME.answer("act", v);
    },
  };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-a]");
    if (!el || el.disabled) return;
    const f = A[el.dataset.a];
    if (!f) return;
    if (el.dataset.a === "act" && el.classList.contains("b")) SFX.tap();
    f(el.dataset.v || "", el, e);
  });
  /* the world itself: tap to walk, tap an odd thing to spot it */
  $("#world").addEventListener("pointerdown", (e) => {
    if (GAME.where !== "level" || UI.open || !GAME.LV || GAME.LV.busy || WORLD.mode !== "level") return;
    const [x, y] = WORLD.toWorld(e.offsetX, e.offsetY),
      s = WORLD.S,
      q = s.spot;
    if (q && !q.got && Math.abs(x - q.x) < 34 && Math.abs(y - q.y) < 34) {
      GAME.spot();
      return;
    }
    const st = GAME.LV.sts.find((s) => (s.next || s.done) && Math.abs(x - s.x) < 62 && y > -170 && y < 20);
    if (st) {
      GAME.go(st.i);
      return;
    }
    if (y > -240 && y < 60) WORLD.walkTo(Math.max(50, Math.min(s.n * 360 - 150, x)));
  });
  document.addEventListener("keydown", (e) => {
    const k = e.key,
      inp = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (k === "Escape") {
      if ($(".found")) {
        $(".found").remove();
        return;
      }
      if (UI.unsheet()) return;
      if (GAME.where === "page" && PAGES.hist.length && !$(".exam")) PAGES.goBack();
      else if (GAME.where === "level") GAME.back();
      return;
    }
    if (inp) {
      if (k === "Enter" && e.target.id === "ty") {
        e.preventDefault();
        GAME.answer("act", "type");
      }
      return;
    }
    if ($(".exam") && !$(".sheet")) {
      const n = "1234".indexOf(k);
      if (n >= 0) {
        $$(".exam .op")[n]?.click();
        return;
      }
      if (k === "ArrowRight") $('.exam [data-a=mgo][data-v="1"]')?.click();
      if (k === "ArrowLeft") $('.exam [data-a=mgo][data-v="-1"]:not(:disabled)')?.click();
      return;
    }
    if (UI.open && !$(".sheet") && !$(".loot")) {
      const n = /^[1-6]$/.test(k) ? +k - 1 : "abcd".indexOf(k.toLowerCase());
      if (n >= 0 && k.length === 1) {
        const o = $$("#panel .op,#panel .pb .r2 .b")[n];
        if (o && !o.disabled) {
          o.click();
          e.preventDefault();
        }
        return;
      }
      if (k === "x" || k === "X") {
        $('#panel [data-v="cut"]:not(:disabled)')?.click();
        return;
      }
      if (k === "k" || k === "K") {
        $('#panel [data-v="keep"]:not(:disabled)')?.click();
        return;
      }
      if (k === "g" || k === "G") {
        $('#panel [data-v="guess"]:not(:disabled)')?.click();
        return;
      }
    }
    if (GAME.where === "level" && !UI.open && !$(".sheet")) {
      if (k === "ArrowRight" || k === "ArrowLeft") {
        WORLD.keyDir = k === "ArrowRight" ? 1 : -1;
        WORLD.stop();
        e.preventDefault();
      }
      if ((k === "Enter" || k === " " || k === "ArrowUp") && !e.target.closest("button")) {
        const h = WORLD.S?.hero,
          s = GAME.LV?.sts.find((s) => s.next && Math.abs(s.x - h.x) < 110) || GAME.LV?.sts[GAME.LV.i];
        if (s) {
          e.preventDefault();
          GAME.go(s.i);
        }
      }
    }
  });
  document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") WORLD.keyDir = 0;
  });
  document.addEventListener("input", (e) => {
    const v = e.target.value,
      id = e.target.id;
    if (id === "ca") {
      const k = e.target.dataset.v;
      S().cs[k] = { ...S().cs[k], x: v.slice(0, 3000), t: Date.now() };
      G.save();
    }
    if (id === "na" || id === "nb") PAGES.setDraft(id, v);
    if (id === "lw") {
      const l = PAGES.here?.v;
      if (l) PAGES.setDraft("lw" + l, v);
    }
    if (id === "find") {
      const s = v.trim().toLowerCase(),
        W = G.W,
        h =
          s.length < 2
            ? []
            : Object.keys(W)
                .filter((k) => k.includes(s))
                .concat(Object.keys(W).filter((k) => !k.includes(s) && W[k].toLowerCase().includes(s)))
                .slice(0, 8);
      $("#hits").innerHTML =
        h.map((k) => `<div class="keep"><b>${esc(UI.cap(k))}</b>${esc(W[k])}</div>`).join("") +
          (s.length < 3
            ? ""
            : G.T.filter((t) => (t.title + JSON.stringify([t.body, t.deep || "", t.terms])).toLowerCase().includes(s))
                .slice(0, 8)
                .map(
                  (t) =>
                    `<button class="li" data-a="notes" data-v="${t.id}"><span class="ico" style="--c:#8a5ab0">${IC.book}</span><span><b>${esc(t.title)}</b><span class="mut sm">Floor ${t.no}, full notes</span></span><span class="e">Read</span></button>`,
                )
                .join("")) || (s.length > 1 ? "<p>No match. Try a shorter word.</p>" : "");
    }
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "exam") {
      S().exam = e.target.value;
      G.save();
      PAGES.redo();
    }
    if (e.target.id === "hrs") {
      S().hrs = +e.target.value;
      G.save();
    }
  });
  /* the browser's own back button does what Back does here */
  let armed = 0;
  const arm = () => {
    if (!armed)
      try {
        history.pushState({ tower: 1 }, "");
        armed = 1;
      } catch (e) {}
  };
  addEventListener("popstate", () => {
    armed = 0;
    if (UI.unsheet()) {
    } else if ($(".exam")) A.pause();
    else if (GAME.where === "page") PAGES.goBack();
    else if (GAME.where === "level" || GAME.where === "fight") GAME.back();
    else return;
    arm();
  });
  document.addEventListener("click", arm, { once: false });
  addEventListener("pagehide", () => G.save());
  WORLD.onSize = () => {
    if (!G.T.length) return;
    WORLD.buildRows();
    if (GAME.where === "tower") {
      GAME.build();
      GAME.setCur();
      GAME.center(WORLD.TWR.cur);
    } else {
      GAME.build();
      if (WORLD.TWR.cur) WORLD.TWR.cur = WORLD.TWR.rows[WORLD.TWR.cur.i];
    }
    PAGES.resize();
    UI.measure();
  };

  /* ---------- the opening ---------- */
  async function intro(again) {
    GAME.next();
    const run = GAME.run,
      over = $("#over"),
      tw = $("#tower");
    if (GAME.where === "page") PAGES.open("tower");
    const r1 = GAME.run;
    $("#cta").className = "off";
    $("#dock").className = "off";
    const T = WORLD.TWR;
    const line = (i) =>
      [
        ["The lights went out", "Last night, every floor of Duskmere Tower went dark. Something has moved in.", "Go on"],
        ["76 floors, 76 Risks", "One on each floor. A Risk is whatever can go wrong, and each one has its own trick.", "Go on"],
        [
          "You are Adam, the new auditor",
          "Walk the rooms and learn what beats each Risk. Then beat it with exam questions. The lights come back on, one floor at a time.",
          "Start climbing",
        ],
      ][i];
    tw.scrollTop = T.h;
    for (let i = 0; i < 3; i++) {
      const l = line(i);
      if (i === 2) {
        GAME.build();
        GAME.setCur();
      }
      const [h, p, b] = l,
        d = document.createElement("div");
      d.className = "story";
      d.innerHTML = `<div><h2>${esc(h)}</h2><p>${esc(p)}</p><button class="b" data-a="act" data-v="ok" data-f>${esc(b)}</button></div>`;
      over.append(d);
      $(".b", d).focus({ preventScroll: true });
      const y0 = T.h - WORLD.H,
        from = tw.scrollTop,
        to = i === 0 ? y0 - 60 : i === 1 ? Math.max(0, y0 - T.fh * 7) : T.cur.y + T.cur.h / 2 - WORLD.H * 0.4;
      WORLD.tw(i === 1 ? 2600 : 1500, (k) => (tw.scrollTop = from + (to - from) * k), WORLD.E.io);
      await GAME.act();
      d.remove();
      if (r1 !== GAME.run) return;
      SFX.flip();
    }
    S().seen.v3 = 1;
    G.save();
    GAME.showTower();
  }

  /* ---------- while things load: Adam walks through the night, and he is not alone ---------- */
  {
    const cv = $("#bc"),
      c = cv.getContext("2d"),
      { person, monster, shadow, glow, at, hash, LOOKS } = ART,
      RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
    let t = 0,
      last = 0;
    const draw = () => {
      const W = cv.clientWidth,
        H = cv.clientHeight,
        d = Math.min(2, devicePixelRatio || 1);
      if (!W || !H) return;
      if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) {
        cv.width = Math.round(W * d);
        cv.height = Math.round(H * d);
      }
      c.setTransform(d, 0, 0, d, 0, 0);
      c.clearRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) {
        c.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(t * (0.5 + hash(i)) + i));
        c.fillStyle = "#fff6dc";
        const r = 1 + hash(i * 9) * 1.5;
        c.fillRect(hash(i * 5) * W, hash(i * 3) * H * 0.5, r, r);
      }
      c.globalAlpha = 1;
      glow(c, W * 0.82, H * 0.13, 110, "#fff0c8", 0.5);
      c.fillStyle = "#fff3d6";
      c.beginPath();
      c.arc(W * 0.82, H * 0.13, 27, 0, 7);
      c.fill();
      const g = H * 0.84,
        s = Math.min(1.7, Math.max(1, H / 560), W / 250);
      for (let l = 0; l < 3; l++) {
        c.fillStyle = ["#8d4a8c", "#5d2f70", "#371a52"][l];
        const bw = [54, 74, 104][l],
          off = t * [8, 18, 34][l];
        for (let i = -1; i * bw < W + bw * 2; i++) {
          const k = i + Math.floor(off / bw),
            h = [250, 190, 130][l] * (0.45 + hash(k * 3.1 + l * 7) * 0.8),
            x = i * bw - (off % bw);
          c.fillRect(x, g - h, bw * 0.88, h);
          if (l)
            for (let a = 0; a < 3; a++)
              for (let b = 0; b < h / 24 - 1; b++)
                if (hash(k * 7 + a * 3 + b * 5 + l) > 0.66) {
                  c.fillStyle = "rgba(255,214,130,.7)";
                  c.fillRect(x + 10 + a * bw * 0.24, g - h + 13 + b * 23, 6, 9);
                  c.fillStyle = ["#8d4a8c", "#5d2f70", "#371a52"][l];
                }
        }
      }
      c.fillStyle = "#24102d";
      c.fillRect(0, g, W, H);
      c.fillStyle = "#5c3472";
      c.fillRect(0, g, W, 5);
      c.save();
      c.translate(W * 0.5 + 44 * s, g + 3);
      c.scale(s, s);
      const q = c.createLinearGradient(28, 0, 230, 0);
      q.addColorStop(0, "rgba(255,240,184,.75)");
      q.addColorStop(1, "rgba(255,240,184,0)");
      c.fillStyle = q;
      c.beginPath();
      c.moveTo(28, -50);
      c.lineTo(240, -120);
      c.lineTo(240, 14);
      c.lineTo(28, -40);
      c.fill();
      [
        ["blob", "violet", ""],
        ["ghost", "pink", ""],
        ["bat", "navy", ""],
      ].forEach(([k, h, a], i) => {
        const x = -66 - i * 62,
          y = -Math.abs(Math.sin(t * 4.2 - i * 0.9)) * 9;
        shadow(c, x, 2, 24, 0.35);
        at(c, x, y, 0, 0.56 - 0.05 * i, () => monster(c, k, h, a, { t: t + i, m: "glee", seed: i + 2 }));
      });
      shadow(c, 0, 2, 20, 0.4);
      person(c, LOOKS.adam, {
        t,
        ph: t * 8.5,
        walk: RM ? 0 : 1,
        hold: "torch",
        lean: 0.3,
        mood: "worry",
        suit: ART.SUITS[S().wear.suit],
        hatK: S().wear.hat || null,
      });
      c.restore();
    };
    const loop = (ms) => {
      if (!cv.isConnected) return;
      requestAnimationFrame(loop);
      if (ms - last < 30) return;
      t += Math.min(0.05, (ms - last) / 1000);
      last = ms;
      try {
        draw();
      } catch (e) {
        cv.remove();
      }
    };
    requestAnimationFrame(loop);
  }

  /* ---------- lights on ---------- */
  (async () => {
    try {
      await G.loadAll((k) => {
        $("#lb").style.width = k * 100 + "%";
      });
    } catch (e) {
      $("#ld").textContent =
        "The tower did not load. Reload the page. If that does not help, one file in the data folder is missing or damaged.";
      return;
    }
    try {
      await Promise.race([
        Promise.all([
          document.fonts.load('400 20px "Tower Display"'),
          document.fonts.load("800 16px Nunito"),
          document.fonts.load('400 18px "Patrick Hand"'),
        ]),
        new Promise((r) => setTimeout(r, 2500)),
      ]);
    } catch (e) {}
    G.welcome();
    WORLD.start();
    WORLD.buildRows();
    GAME.showTower();
    $("#boot").classList.add("off");
    setTimeout(() => $("#boot")?.remove(), 600);
    KEEP.stay();
    if (!S().seen.v3) intro();
  })();
}
