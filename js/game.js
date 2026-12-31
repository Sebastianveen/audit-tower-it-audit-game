"use strict";
/* The game itself: the tower screen, walking a floor, and every kind of fight. */
const GAME = {};
{
  const { $, $$, esc, cap, IC, inl, txt } = UI,
    { shuf } = G,
    FX = WORLD.FX,
    hudE = $("#hud"),
    bh = $("#bhud"),
    cta = $("#cta"),
    dock = $("#dock"),
    tower = $("#tower"),
    shaft = $("#shaft"),
    pageE = $("#page");
  let RUN = 0,
    ACT = null,
    LV = null,
    F = null,
    where = "tower";
  const act = () =>
    new Promise((r) => {
      ACT = r;
    });
  /* a click or a key inside a card answers whoever is waiting */
  let HOLD = 0;
  const hold = (ms) => (HOLD = performance.now() + ms); /* a double click must not skip the result */
  const answer = (a, v, el) => {
    if (!ACT || performance.now() < HOLD) return false;
    const f = ACT;
    ACT = null;
    f([a, v, el]);
    return true;
  };
  const S = () => G.S;
  const pick1 = (a) => a[(Math.random() * a.length) | 0];

  /* ---------- top bar ---------- */
  const sndB = () =>
    `<button class="pill ic" data-a="sound" aria-label="${S().sound ? "Turn sound off" : "Turn sound on"}">${S().sound ? IC.son : IC.soff}</button>`;
  function hud(k = where) {
    hudE.classList.remove("gone");
    const s = S(),
      l = G.LEVEL(s.xp),
      p = ((s.xp - G.LX(l)) / (G.LX(l + 1) - G.LX(l))) * 100;
    if (k === "tower" || k === "page")
      hudE.innerHTML = `<button class="pill lvl" data-a="tab" data-v="me" title="Your level"><span class="ring" style="--p:${p}%"><b>${l}</b></span><span class="rk">${G.rank()}</span></button><span class="gap"></span><span class="pill" title="Days in a row">${IC.fire}${G.streak()}</span><button class="pill" data-a="p" data-v="shop" title="Coins" aria-label="${s.coins} coins. Open the shop">${IC.coin}<span id="cn">${s.coins}</span></button>${sndB()}`;
    if (k === "level")
      hudE.innerHTML = `<button class="pill ic" data-a="back" aria-label="Back">${IC.back}</button><div class="track" role="img" aria-label="Room ${LV.i + 1} of ${LV.sts.length}">${LV.sts.map((q, i) => `<i class="${i < LV.i ? "d" : i === LV.i ? "n" : ""}"></i>`).join("")}${IC.sword}</div>${sndB()}`;
    if (k === "fight")
      hudE.innerHTML = `<button class="pill ic" data-a="back" aria-label="Leave the fight">${IC.back}</button><button class="pill" data-a="log" title="Look back at this fight" aria-label="Look back at this fight">${IC.book}<span id="qn"></span></button><span class="gap"></span>${sndB()}`;
  }
  function fightBar(o = {}) {
    if (!F) {
      bh.hidden = true;
      return;
    }
    bh.hidden = false;
    const hp = F.vh ?? F.hp,
      he = F.vr ?? F.hearts,
      w = Math.max(0, (hp / F.max) * 100);
    if (!$(".foe", bh) || o.full)
      bh.innerHTML = `<div class="me"><div class="hearts" aria-label="Hearts"></div><div id="cb"></div></div><div class="foe"><b>${esc(F.name)}</b>${F.horde ? "" : `<div class="hp" role="img" aria-label="Strength of the Risk"><i class="g"></i><i class="h"></i></div>`}</div>`;
    const h = $(".hearts", bh);
    if (F.horde) h.innerHTML = "";
    else {
      if (h.children.length !== F.hMax) h.innerHTML = Array(F.hMax).fill(IC.heart).join("");
      [...h.children].forEach((q, i) => {
        const off = i >= he;
        if (off && !q.classList.contains("off") && o.hit) q.classList.add("hit");
        q.classList.toggle("off", off);
      });
      h.setAttribute("aria-label", he + " hearts left");
    }
    $$(".hp i", bh).forEach((i) => i.style.setProperty("--w", w + "%"));
    $("#cb").innerHTML = F.combo > 1 ? `<div class="combo">${F.combo} in a row</div>` : "";
    const n = $("#qn");
    if (o.dmg && !F.horde) {
      const e = document.createElement("b");
      e.className = "dmg" + (o.big ? " xl" : "");
      e.textContent = "\u2212" + o.dmg;
      e.setAttribute("aria-hidden", "true");
      $(".foe", bh).append(e);
      setTimeout(() => e.remove(), 1150);
    }
    if (n)
      n.textContent = F.count
        ? F.count()
        : F.horde
          ? `${Math.min(F.n + 1, F.of)} / ${F.of}`
          : F.fixed
            ? `${Math.min(F.n + 1, F.of)} / ${F.of}`
            : "Look back";
  }

  /* ---------- the tower screen ---------- */
  const TW = WORLD.TWR;
  TW.scroll = () => tower.scrollTop;
  const rowOf = (q) => {
    if (!q) return TW.rows.at(-1);
    return TW.rows.find((r) => (q.k === "boss" ? r.k === "boss" && r.d === q.d : r.k === "floor" && r.t === q.t));
  };
  const star = (n) => [0, 1, 2].map((i) => (i < n ? IC.star : IC.star0)).join("");
  function build() {
    shaft.style.height = TW.h + "px";
    shaft.style.setProperty("--sh", TW.sh + "px");
    const due = G.dueFloors();
    shaft.innerHTML = TW.rows
      .map((r) => {
        const pos = `top:${r.y}px;height:${r.h}px;left:${TW.x}px;width:${TW.w}px`;
        if (r.k === "sign") {
          const z = ART.Z[r.d],
            f = G.zone(r.d),
            n = f.filter((t) => G.stars(t.id) > 0).length;
          return `<div class="sg" style="${pos};--c:${z.trim}"><div><h2>${z.name}</h2><p>${z.sub}</p></div><div class="q">${n} of ${f.length}${G.DOM[r.d][1] ? `<p>${G.DOM[r.d][1]}% of the exam</p>` : ""}</div></div>`;
        }
        if (r.k === "floor") {
          const n = G.stars(r.t.id),
            b = due[r.t.id];
          return `<button class="fl" style="${pos}" data-a="floor" data-v="${r.t.id}" aria-label="Floor ${r.t.no}: ${esc(r.t.title)}. ${n} of 3 stars"><span class="no">${r.t.no}</span><span class="nm">${esc(r.t.title)}</span><span class="ss">${star(n)}</span>${b ? `<span class="bk">It's back</span>` : ""}</button>`;
        }
        if (r.k === "boss") {
          const b = G.BOSS[r.d],
            w = S().boss[r.d] || 0;
          return `<button class="fl bs${w >= 70 ? " won" : ""}" style="${pos}" data-a="bossv" data-v="${r.d}"><span class="nm">${esc(b[0])}<small>${w >= 70 ? `Beaten, best ${w}%` : "Boss of " + (r.d === "f" ? "the ground floors" : ART.Z[r.d].name)}</small></span></button>`;
        }
        if (r.k === "roof")
          return `<button class="fl" style="${pos}" data-a="tab" data-v="exam" aria-label="The roof: mock exams"></button>`;
        return "";
      })
      .join("");
  }
  function setCur() {
    TW.cur = rowOf(G.step());
    TW.lift = TW.cur.y + TW.cur.h - 14;
  }
  const center = (r, sm) => tower.scrollTo({ top: r.y + r.h / 2 - WORLD.H * 0.46, behavior: sm ? "smooth" : "auto" });
  function showTower(o = {}) {
    where = "tower";
    LV = null;
    F = null;
    fightBar();
    hudE.classList.remove("solid");
    hudE.classList.add("scrim");
    WORLD.mode = "tower";
    WORLD.cover(false);
    UI.shut();
    pageE.hidden = true;
    tower.hidden = false;
    tower.style.pointerEvents = "";
    tower.classList.remove("away");
    build();
    if (!o.keep) setCur();
    if (!o.stay) center(TW.cur);
    TW.mood = TW.pose = "";
    hud("tower");
    docks("tower");
    cta.className = "";
    call();
    SFX.music(TW.cur.d || "x");
  }
  /* the one big button always knows the next step */
  function call() {
    const q = G.step(),
      d = G.due().length,
      td = G.quests(),
      ok = td.filter((x) => x.ok).length;
    let b;
    if (!q)
      b = `<button class="b" data-a="tab" data-v="exam"><span>To the roof<small>Every Risk is beaten. Time for mock exams</small></span></button>`;
    else if (q.k === "boss") {
      const x = G.BOSS[q.d];
      b = `<button class="b" data-a="bossv" data-v="${q.d}"><canvas data-pic="boss:${q.d}"></canvas><span>Fight ${esc(x[0])}<small>${q.d === "f" ? "Boss of the ground floors" : "Boss of " + ART.Z[q.d].name}, 25 min</small></span></button>`;
    } else {
      const r = G.RK[q.t.id],
        mid = S().at[q.t.id + "|" + q.st];
      b = `<button class="b" data-a="enter" data-v="${q.t.id}|${q.st}"><canvas data-pic="mon:${q.t.id}"></canvas><span>${mid ? "Continue floor" : "Enter floor"} ${q.t.no}<small>${esc(r.n)}, ${G.LV[q.st].toLowerCase()}, ${G.MINS[q.st]} min</small></span></button>`;
    }
    const chest = ok === 3 && !G.dq().g;
    cta.innerHTML = `<div class="chips">${chest ? `<button class="pill hot" data-a="chest">${IC.star}Open today's chest</button>` : `<button class="pill" data-a="today">${IC.target}Today ${ok} of 3</button>`}${d ? `<button class="pill hot" data-a="review">${IC.warn}Review ${d}</button>` : ""}</div>${b}`;
  }
  const TB = [
    ["tower", "Tower"],
    ["brief", "Missions"],
    ["exam", "Exam"],
    ["me", "Adam"],
  ];
  function docks(v) {
    dock.className = "";
    dock.innerHTML = TB.map(
      ([k, n]) => `<button data-a="tab" data-v="${k}"${v === k ? ' aria-current="page"' : ""}>${IC[k]}${n}</button>`,
    ).join("");
  }
  /* what one floor offers */
  function floorSheet(id) {
    const t = G.TX[id],
      r = G.RK[id],
      n = G.stage(id),
      z = ART.Z[t.d],
      b = G.dueFloors()[id],
      own = G.bank(t).length - G.left(t).length;
    SFX.pick();
    const row = (st, sub, done) =>
      `<button class="li" data-a="enter" data-v="${id}|${st}"><span class="ico" style="--c:${["", "#2fae83", "#e2553b", "#d99a1f"][st]}">${[, IC.book, IC.sword, IC.target][st]}</span><span><b>${G.LV[st]}</b><span class="mut sm">${sub}</span></span><span class="e">${done ? IC.star : n === st ? "Next" : ""}</span></button>`;
    UI.sheet(`<div class="sh" style="--z1:${z.wall[1]};--z2:${z.deep}"><canvas data-pic="mon:${id}"></canvas><div><p>Floor ${t.no}</p><h2>${esc(r.n)}</h2><p>${esc(r.do)}</p></div></div><p style="font-weight:800;font-size:18px;margin-bottom:4px">${esc(t.title)}</p>
${b ? `<button class="b" data-a="review" data-v="${id}">Chase it out: ${b} question${b > 1 ? "s" : ""}</button>` : ""}
${row(1, "Walk the rooms, learn the ideas, first fight", G.lit(id, 2))}${row(2, "The full detail and a tougher fight", G.lit(id, 4))}${row(3, `Every question on this floor right. ${own} of ${G.bank(t).length} so far`, S().own[id])}
<div class="r2" style="--n:2;margin-top:14px"><button class="b g s" data-a="notes" data-v="${id}">Floor notes</button><button class="b g s" data-a="map" data-v="${id}">Memory map</button></div><button class="b y" data-f data-a="enter" data-v="${id}|${n || 2}">${n === 1 ? "Enter the floor" : n === 2 ? "Go in at exam level" : n === 3 ? "Hunt for mastery" : "Fight it again"}</button><button class="b g" data-a="shut">Close</button>`);
  }
  function bossSheet(d) {
    const b = G.BOSS[d],
      z = ART.Z[d],
      l = WORLD.bossLook(d),
      f = G.zone(d),
      n = f.filter((t) => G.stars(t.id) > 1).length;
    SFX.pick();
    UI.sheet(
      `<div class="sh" style="--z1:${ART.dk(ART.HUE[l.hue], 0.2)};--z2:${z.deep}"><canvas data-pic="boss:${d}"></canvas><div><p>${d === "f" ? "Boss of the ground floors" : "Boss of " + z.name}</p><h2>${esc(b[0])}</h2><p>"${esc(b[3])}"</p></div></div><p>Exam-level questions from the whole ${d === "f" ? "basics part" : "domain"}, many you have never seen. It fights in three rounds: normal, against the clock, and in the fog.</p><p class="mut">${n < f.length ? `You have beaten ${n} of ${f.length} Risks here at exam level. You can try now, but it will be hard.` : "You have beaten every Risk here at exam level. You are ready."}</p>${S().boss[d] ? `<p>Best result: <b>${S().boss[d]}%</b></p>` : ""}<button class="b" data-f data-a="boss" data-v="${d}">Start the fight</button><button class="b g" data-a="shut">Not yet</button>`,
    );
  }

  /* ---------- walking a floor ---------- */
  /* who is in the opening scene, first speaker first */
  const cast = (t, st) => {
    const b = G.RK[t.id].talk,
      a = [...new Set(b.map((x) => x[0]).filter((x) => x && x !== "adam"))];
    if (!a.length) a.push("daniel");
    return st === 1 ? a : [a[0] === "sarah" ? "daniel" : "sarah"];
  };
  const key = () => LV.t.id + "|" + LV.st;
  function plan(t, st) {
    const set = ART.OSET[t.d],
      r = G.RK[t.id],
      a = [],
      ppl = cast(t, st),
      who = ppl[0],
      nm = who[0] === "g" && who[1] < 4 ? cap(r.talk.find((x) => x[0] === who)[2]).toLowerCase() : cap(who);
    if (st === 1) {
      a.push({ k: "talk", ppl, l: nm === cap(who) ? "Talk to " + nm : "Talk to the " + nm });
      t.body.forEach((s, i) => a.push({ k: "idea", part: "b", n: i, obj: set[(i + t.no) % 6], l: s[0] }));
      a.push({ k: "pic", obj: "board", l: "The picture to remember" });
      a.push({ k: "lock", obj: "door", l: "Open the lock" });
    } else {
      a.push({ k: "talk2", ppl, l: "Talk to " + nm });
      (t.deep || []).forEach((s, i) => a.push({ k: "idea", part: "d", n: i, obj: set[(i + t.no + 2) % 6], l: s[0] }));
      if (t.walk?.length) a.push({ k: "walk", obj: "screen", l: "Solve one with Daniel" });
      if (t.tests?.length) a.push({ k: "tests", obj: "post", l: "How an auditor checks this" });
      a.push({ k: t.order.length ? "order" : "lock", obj: "door", l: "Open the lock" });
    }
    a.push({ k: "fight", l: "Face " + r.n });
    a.forEach((s, i) => {
      s.i = i;
      s.x = i * 360 + (s.k === "fight" ? 256 : s.k.startsWith("talk") ? 206 : 184);
    });
    return a;
  }
  async function enter(id, st) {
    st = +st;
    UI.clear();
    if (st === 3) return hunt(id);
    const t = G.TX[id],
      r = G.RK[id],
      run = ++RUN,
      sts = plan(t, st),
      n = sts.length;
    let i = Math.min(S().at[id + "|" + st] || 0, n - 1);
    if (st === 1 && !i && G.lit(id, 0)) i = n - 3; /* rooms were read in the first version */
    S().seen["m" + id] = 1;
    LV = { t, st, sts, i, used: new Set(), run };
    const row = rowOf({ k: "floor", t });
    sts.forEach((s, j) => {
      s.done = j < i;
      s.next = j === i;
    });
    const spot = (() => {
      if (S().sp[id + st]) return null;
      const h = ART.hash(t.no * 7 + st),
        c = 1 + Math.floor(h * Math.max(1, n - 2));
      return {
        k: (t.no * 5 + st * 3) % ART.SPOT.length,
        x: c * 360 + (h > 0.5 ? 62 : 300),
        y: -[62, 150, 12, 62][Math.floor(h * 97) % 4] - 10,
      };
    })();
    if (spot && ART.SPOT[spot.k][0].includes("floor")) spot.y = -14;
    const lift = { k: "lift", obj: "lift", x: 46, open: 0 },
      coins = [];
    for (let j = i; j < n - 1; j++) for (let q = 0; q < 3; q++) coins.push({ x: j * 360 + 318 + q * 30, y: -64 - [0, 16, 0][q] });
    where = "level";
    hudE.classList.remove("solid", "scrim");
    cta.className = "off";
    dock.className = "off";
    tower.style.pointerEvents = "none";
    tower.classList.add("away");
    UI.shut();
    WORLD.scene({
      zk: t.d,
      sd: t.no,
      al: row.al,
      n,
      on: sts.map((_, j) => (j < i ? 1 : 0)),
      sts: [...sts, lift],
      coins,
      spot,
      nr: row.i,
      npc: sts[0].ppl.map((who, j) => ({ who, x: sts[0].x + 8 + j * 66, dir: -1 })),
      mon: {
        type: r.b,
        hue: r.c,
        acc: r.a,
        x: sts[n - 1].x + 16,
        s: st === 2 ? 1.24 : 1.08,
        s0: st === 2 ? 1.24 : 1.08,
        aura: st === 2 ? ART.HUE[r.c] : null,
        seed: t.no,
      },
      hero: { x: i ? sts[i - 1].x - 68 : 84, hold: "torch" },
      onCoin() {
        G.coin(1);
      },
    });
    center(row);
    SFX.music(t.d);
    hud("level");
    await WORLD.zoomIn(row);
    if (run !== RUN) return;
    tower.hidden = true;
    if (!i) UI.title(`Floor ${t.no}, ${G.LV[st].toLowerCase()}`, r.n, t.title);
    SFX.door();
    WORLD.tw(500, (k) => (lift.open = k)).then(() => WORLD.tw(500, (k) => (lift.open = 1 - k), undefined, 700));
    G.save();
    prompt(i ? 300 : 1500);
  }
  /* the button that walks Adam to the next thing */
  function prompt(delay = 0) {
    const run = RUN;
    setTimeout(() => {
      if (run !== RUN || !LV || UI.open) return;
      const s = LV.sts[LV.i];
      cta.className = "lvlgo";
      const kind = {
        talk: "Listen",
        talk2: "Listen",
        idea: "Read",
        pic: "Look",
        lock: "Unlock",
        order: "Unlock",
        walk: "Practise",
        tests: "Read",
        fight: "Fight",
      }[s.k];
      cta.innerHTML = `<button class="b${s.k === "fight" ? "" : " y"}" data-a="go" data-v="${s.i}">${s.k === "fight" ? IC.sword : IC.next}<span>${esc(s.l)}<small>${s.k === "fight" ? "Ready when you are" : `${kind}, room ${s.i + 1} of ${LV.sts.length}`}</small></span></button>`;
    }, delay);
  }
  async function go(i) {
    i = +i;
    if (!LV || LV.busy) return;
    const s = LV.sts[i],
      run = RUN;
    if (!s || !(s.next || s.done)) return;
    LV.busy = 1;
    LV.open = s;
    cta.className = "off";
    $(".ttl")?.remove();
    const near = { fight: 132, talk: 66, talk2: 66 }[s.k] ?? 70;
    WORLD.S.pan = s.ppl ? 34 + (s.ppl.length - 1) * 32 : 0;
    await WORLD.walkTo(s.x - near);
    if (run !== RUN) return;
    const h = WORLD.S.hero;
    h.dir = 1;
    WORLD.S.busy = 1;
    SFX.open();
    const ok = await ROOM[s.k](s, run);
    if (run !== RUN) return;
    UI.shut();
    h.pose = "stand";
    h.mood = "idle";
    h.hold = "torch";
    WORLD.S.busy = 0;
    LV.busy = 0;
    LV.open = null;
    WORLD.S.pan = 0;
    h.talk = 0;
    if (ok && s.next) done(s);
    else prompt();
  }
  /* a room is finished: its lamp comes on */
  function done(s) {
    s.next = false;
    s.done = true;
    s.pop = WORLD.t;
    LV.i++;
    LV.sts[LV.i].next = true;
    S().at[key()] = LV.i;
    if (LV.i === LV.sts.length - 1) S().lit[LV.t.id + (LV.st === 1 ? 0 : 3)] = 100;
    if (s.k === "lock" && LV.st === 1) S().lit[LV.t.id + 1] = 100;
    S().xp += 5;
    G.save();
    const W = WORLD.S;
    SFX.light_on();
    SFX.star(LV.i);
    WORLD.tw(
      620,
      (k, q) => {
        W.on[s.i] = q < 0.6 && ((q * 15) | 0) % 3 === 1 ? 0.2 : Math.min(1, q * 1.7);
      },
      WORLD.E.lin,
    );
    WORLD.burst(s.x, -90, 14, { k: "star", c: ["#ffcf4a", "#fff6dc", "#ff8f6a"], v: 210, s: 5 });
    W.hero.mood = "happy";
    setTimeout(() => {
      if (WORLD.S === W && !W.fight) W.hero.mood = "idle";
    }, 1200);
    hud("level");
    prompt(420);
  }

  const btn = (a, l, c = "", f = 1) => `<button class="b ${c}" data-a="act" data-v="${a}"${f ? " data-f" : ""}>${l}</button>`;
  /* a scene with people: one line at a time. beats: [who, line, label], who 0 tells the story, "why" says why it matters */
  async function talkTo(B, run, last) {
    const W = WORLD.S,
      h = W.hero,
      P = [W.npc || []].flat();
    h.hold = null;
    for (let i = 0; i < B.length; i++) {
      const [w, l, lab] = B[i],
        me = w === "adam",
        k = ART.LOOKS[w],
        N = k && !me ? P.find((n) => n.who === w) : null;
      P.forEach((n, j) => {
        n.talk = n === N ? 1 : 0;
        n.pose = n === N ? ["point", "stand", "point"][i % 3] : "stand";
        n.mood = n === N && /!/.test(l) ? "wow" : "idle";
      });
      h.talk = me ? 1 : 0;
      h.pose = me ? "point" : "stand";
      h.mood = me ? "idle" : "focus";
      const col = me ? ART.SUITS[S().wear.suit] : k ? k.suit : "#d18f1f";
      UI.panel({
        dlg: 1,
        head: w ? UI.tag(me ? "You" : w === "why" ? "Why this matters" : lab || k.name, me || w === "why" || lab ? "" : k.role, col) : "",
        body: `<div class="line${w ? "" : " nar"}" data-a="act" data-v="ok" id="tk"></div>`,
        foot: `<div class="nx"><span class="dots" aria-label="${i + 1} of ${B.length}">${B.map((_, j) => `<i${j <= i ? ' class="on"' : ""}></i>`).join("")}</span>${btn("ok", i < B.length - 1 ? "Next" : last)}</div>`,
      });
      let fin = false;
      const end = UI.typed($("#tk"), txt(l), () => {
        fin = true;
        if (N) N.talk = 0;
        h.talk = 0;
      });
      for (;;) {
        await act();
        if (run !== RUN) return;
        if (fin) break;
        end();
      }
      SFX.tap();
    }
    P.forEach((n) => {
      n.talk = 0;
      n.pose = "stand";
      n.mood = "idle";
    });
    h.talk = 0;
    return true;
  }
  /* what happens in each kind of room. Returns true when finished */
  const ROOM = {
    async talk(s, run) {
      return talkTo([...G.RK[LV.t.id].talk, ["why", LV.t.why]], run, "Let's go");
    },
    async talk2(s, run) {
      const w = s.ppl[0],
        r = G.RK[LV.t.id];
      return talkTo(
        [
          [w, r.n + " came back, and it has grown."],
          [w, "The easy answers will not hurt it any more. This time we look behind the walls."],
          [0, "You get the full detail, one question on each part, and then a fight with exam-style questions."],
        ],
        run,
        "I'm ready",
      );
    },
    async idea(s, run) {
      const t = LV.t,
        sec = (s.part === "b" ? t.body : t.deep)[s.n],
        h = WORLD.S.hero,
        first = s.next;
      h.hold = "folder";
      h.pose = "read";
      h.mood = "focus";
      const q = first
        ? G.checkQ(t, s.part, s.n, LV.used) ||
          G.wordQ(
            t,
            s.n % t.terms.length,
            G.zone(t.d).flatMap((x) => x.terms),
          )
        : null;
      for (;;) {
        UI.panel({ head: UI.headr(sec[0]), body: lesson(t, s.part + s.n), foot: btn("ok", first ? "Got it" : "Close") });
        const [a, v] = await act();
        if (run !== RUN) return;
        if (!first) return true;
        const r = await quick(q, run, "Quick check");
        if (run !== RUN) return;
        if (r === "again") continue;
        if (q.id) LV.used.add(q.id);
        return true;
      }
    },
    async pic(s, run) {
      const h = WORLD.S.hero,
        r = G.RK[LV.t.id];
      h.pose = "think";
      UI.panel({
        head: UI.headr("The picture to remember"),
        body: UI.picture(r.pic),
        foot: btn("ok", s.next ? "I can see it with my eyes closed" : "Close"),
      });
      await act();
      return run === RUN;
    },
    async lock(s, run) {
      return match(LV.t, run);
    },
    async order(s, run) {
      return order(pick1(LV.t.order), run);
    },
    async walk(s, run) {
      return solve(LV.t.walk[0], run);
    },
    async tests(s, run) {
      WORLD.S.hero.pose = "read";
      WORLD.S.hero.hold = "folder";
      const w = LV.t.tests;
      UI.panel({
        head: UI.headr("How an auditor checks this"),
        body: `<ul>${w.map((x) => `<li>${inl(x)}</li>`).join("")}</ul>`,
        foot: btn("ok", "Got it"),
      });
      await act();
      return run === RUN;
    },
    async fight(s, run) {
      return duel(run);
    },
  };
  const LET = "ABCD";
  /* the answers in a new order each time, and the right one never where it was last time */
  const SLOT = new Map(),
    jumble = (q) => {
      const k = G.qk(q) || q.q,
        old = SLOT.get(k);
      let r,
        n = 0;
      do r = shuf(q.o.map((_, i) => i));
      while (old != null && q.o.length > 2 && r.indexOf(q.a) === old && ++n < 30);
      SLOT.set(k, r.indexOf(q.a));
      return r;
    };
  const opts = (q, ord, o = {}) =>
    `<div class="ops${o.w === 0 ? "" : " w"}">${ord
      .map((i, n) => {
        const c = o.cls?.(i) || "",
          r = o.why?.(i);
        return `<button class="op ${c}" data-a="act" data-v="p${i}"${o.off?.(i) ? " disabled" : ""}><i${o.tint ? ` style="background:${WORLD.WIRE[n]};color:#fff"` : ""}>${c === "ok" ? "&#10003;" : c === "no" ? "&#10007;" : LET[n]}</i><span>${o.tag?.(i) ? `<small class="tg">${o.tag(i)}</small>` : ""}<b>${esc(cap(q.o[i]))}</b>${r ? `<em>${esc(r)}</em>` : ""}</span></button>`;
      })
      .join("")}</div>`;
  const stemH = (q) =>
    `${q.s ? (q.cid && F?.fixed ? `<details class="scn fold"><summary>Read the story again</summary>${esc(q.s)}</details>` : `<div class="scn">${esc(q.s)}</div>`) : ""}<p class="stem">${inl(q.q)}</p>`;
  const YES = ["Correct", "Exactly", "Nicely done", "Yes", "That's it"],
    NO = ["Not quite", "Not this one", "Close, but no", "Look again"];
  const right = (q) => esc((q.x[q.a] || "").replace(/^Correct[.:]\s*/, ""));
  /* reasons that say nothing are better left out */
  const hint = (x) =>
    /^(unrelated|irrelevant|no|not related|not relevant|never|wrong|false|not true|trivial|absurd|a distractor|no such rule|not likely|not at all)\.?$/i.test(
      (x || "").trim(),
    )
      ? ""
      : x || "";
  const simpler = (q) =>
    q.id && G.QX[q.id] ? `<button class="lk" data-a="simple" data-v="${q.id}">Still unclear? Ask an AI</button>` : "";
  /* a lesson card: plain words, an example, then the exam wording */
  const lesson = (t, k) => {
    const s = (k[0] === "b" ? t.body : t.deep)[+k.slice(1)],
      p = G.PL.c[t.id + "|" + k];
    return p
      ? `<div class="pl1">${txt([p[0]])}</div><div class="eg"><b>Example</b>${txt([p[1]])}</div><div class="ex1"><b>In exam words</b>${txt(s[1])}</div><button class="lk" data-a="again1" data-v="c|${t.id}|${k}">Ask an AI to explain it another way</button>`
      : txt(s[1]) + `<button class="lk" data-a="again1" data-v="c|${t.id}|${k}">Ask an AI to explain it in simpler words</button>`;
  };
  /* one question in a room: one tap, then the reason */
  async function quick(q, run, label) {
    const ord = jumble(q);
    UI.panel({
      body: `<div class="kd">${IC.bolt}${label}</div>${q.word ? `<p class="mut" style="margin:0 0 4px">Which word is this?</p>` : ""}${stemH(q)}${opts(q, ord)}`,
      foot: `<button class="b g s" data-a="act" data-v="again">Read it once more</button>`,
    });
    for (;;) {
      const [a, v] = await act();
      if (run !== RUN) return;
      if (v === "again") {
        SFX.tap();
        return "again";
      }
      if (v[0] !== "p") continue;
      const p = +v.slice(1),
        ok = p === q.a;
      if (q.id) G.record(q, ok, null, true);
      if (q.word) G.sched(q.word, ok);
      S().xp += ok ? 5 : 1;
      G.save();
      ok ? SFX.good() : SFX.bad();
      const h = WORLD.S?.hero;
      if (h) h.mood = ok ? "happy" : "worry";
      UI.panel({
        still: 1,
        tone: ok ? "ok" : "no",
        body: `<div class="kd">${IC.bolt}${label}</div>${stemH(q)}${opts(q, ord, { cls: (i) => (i === q.a ? "ok" : i === p ? "no" : ""), why: (i) => (i === q.a || q.word ? "" : hint(q.x[i])), tag: (i) => (i === p ? "Your answer" : i === q.a ? "Right answer" : ""), off: () => 1 })}`,
        foot: `<h3>${ok ? IC.check + pick1(YES) : IC.x + pick1(NO)}</h3><p class="why">${right(q)} ${simpler(q)}</p>${btn("ok", "Continue")}`,
      });
      hold(350);
      await act();
      return ok;
    }
  }
  const unlock = () => {
    SFX.door();
    const s = LV?.open;
    if (s?.obj === "door") WORLD.tw(520, (k) => (s.open = Math.min(1.08, k)), WORLD.E.back);
  };
  /* the lock: match words to meanings */
  async function match(t, run) {
    const h = WORLD.S?.hero;
    if (h) h.pose = "think";
    const ps = shuf(t.terms).slice(0, Math.min(4, t.terms.length)),
      L = shuf(ps.map((_, i) => i));
    let R;
    do R = shuf(L);
    while (ps.length > 2 && R.filter((r, i) => r === L[i]).length > 1);
    const ok = [];
    let sel = null,
      miss = 0;
    const draw = (bad) =>
      UI.panel({
        still: bad !== 0,
        head: UI.headr("Match the words to open the lock"),
        body: `<div class="mg">${L.map((l, i) => {
          const r = R[i];
          return `<button class="op${ok.includes(l) ? " ok" : sel === l ? " s" : ""}" data-a="act" data-v="l${l}"${ok.includes(l) ? " disabled" : ""}>${esc(ps[l][0])}</button><button class="op${ok.includes(r) ? " ok" : bad === r + 1 ? " no" : ""}" data-a="act" data-v="r${r}"${ok.includes(r) ? " disabled" : ""}>${esc(ps[r][1])}</button>`;
        }).join("")}</div>`,
        foot: ok.length === ps.length ? btn("ok", miss ? "The lock is open" : "Open, without a mistake") : "",
      });
    draw(0);
    for (;;) {
      const [a, v] = await act();
      if (run !== RUN) return;
      if (v === "ok") break;
      const k = v[0],
        i = +v.slice(1);
      if (k === "l") {
        sel = i;
        SFX.pick();
        draw(-1);
      }
      if (k === "r") {
        if (sel == null) {
          UI.toast("Pick a word on the left first");
          draw(-1);
          continue;
        }
        if (i === sel) {
          ok.push(i);
          sel = null;
          SFX.good();
          if (ok.length === ps.length) {
            unlock();
            S().xp += miss ? 5 : 10;
          }
          draw(-1);
        } else {
          miss++;
          SFX.bad();
          draw(i + 1);
        }
      }
    }
    return true;
  }
  /* the lock at exam level: put the steps in order */
  async function order(o, run) {
    const h = WORLD.S?.hero;
    if (h) h.pose = "think";
    let m;
    do m = shuf(o[1].map((_, i) => i));
    while (m.every((x, i) => x === i));
    let p = [],
      tries = 0,
      res = null;
    for (;;) {
      const full = p.length === m.length;
      UI.panel({
        still: tries + p.length > 0,
        tone: res == null ? "" : res ? "ok" : "no",
        head: UI.headr(o[0]),
        body: `<p class="mut">Tap them from first to last. Tap again to take one back.</p><div class="seq">${m
          .map((i) => {
            const n = p.indexOf(i);
            return `<button class="op ${res != null ? (p[i] === i ? "ok" : "no") : n >= 0 ? "s" : ""}" data-a="act" data-v="p${i}"${res != null ? " disabled" : ""}><i>${n >= 0 ? (res === false ? i + 1 : n + 1) : ""}</i><span><b>${esc(o[1][i])}</b></span></button>`;
          })
          .join("")}</div>`,
        foot:
          res == null
            ? ""
            : `<h3>${res ? IC.check + "The lock is open" : IC.x + "Not yet"}</h3><p class="why">${res ? "" : "The numbers now show the right order. "}${esc(o[2])}</p>${btn("ok", res ? "Continue" : "Try again")}`,
      });
      const [a, v] = await act();
      if (run !== RUN) return;
      if (v === "ok") {
        if (res) return true;
        p = [];
        res = null;
        tries++;
        continue;
      }
      const i = +v.slice(1);
      p.includes(i) ? p.splice(p.indexOf(i), 1) : p.push(i);
      SFX.pick();
      if (p.length === m.length) {
        res = p.every((x, j) => x === j);
        res ? (SFX.good(), unlock()) : SFX.bad();
        S().xp += res ? 10 : 0;
      }
    }
  }
  /* a worked question, solved step by step */
  async function solve(w, run) {
    const q = { q: w.q, s: w.s, o: w.o, a: w.a },
      ord = w.o.map((_, i) => i);
    if (WORLD.S?.hero) WORLD.S.hero.pose = "think";
    UI.panel({ body: `<div class="kd">${IC.pen}Take your time. No hearts at stake</div>${stemH(q)}${opts(q, ord)}` });
    const [a, v] = await act();
    if (run !== RUN) return;
    const p = +v.slice(1),
      ok = p === q.a;
    ok ? SFX.good() : SFX.bad();
    let n = 1;
    /* the whole question stays in view while the steps come: pinned if there is room for it, otherwise folded to one line that opens with a tap */
    let open = null;
    for (;;) {
      const all = n >= w.steps.length;
      UI.panel({
        still: n > 1,
        head: UI.headr(ok ? "Right. This is how Daniel gets there" : "This is how Daniel gets there", "face:daniel"),
        body: `<details class="scn wq" open><summary>The question</summary>${w.s ? `<p>${esc(w.s)}</p>` : ""}<b>${esc(w.q)}</b><ol class="abcd">${w.o.map((x, k) => `<li${all && k === w.a ? ' class="ok"' : ""}>${esc(x)}${k === p ? ` <em>${ok ? "your answer" : "you chose this"}</em>` : ""}</li>`).join("")}</ol></details><ol class="steps">${w.steps
          .slice(0, n)
          .map((x, k) => `<li${k === n - 1 && n > 1 ? ' class="new"' : ""}>${inl(x)}</li>`)
          .join(
            "",
          )}</ol>${all ? `${open === true ? "" : `<div class="keep"><b>Answer ${LET[w.a]}</b>${esc(w.o[w.a])}</div>`}${w.rule ? `<div class="why2"><b>Rule to keep</b>${esc(w.rule)}</div>` : ""}` : ""}`,
        foot: btn(all ? "ok" : "more", all ? "Got it" : "Next step"),
      });
      const pb = $("#panel .pb"),
        wq = $(".wq", pb),
        li = $(".steps li:last-child", pb),
        fit = pb.clientHeight - wq.offsetHeight >= 150;
      if (open == null) open = fit || n === 1;
      wq.open = open;
      const pin = !open || fit;
      wq.classList.toggle("pin", pin);
      $("summary", wq).addEventListener("click", () => {
        open = !wq.open;
        wq.classList.toggle("pin", !open || fit);
      });
      if (n === 1 && !fit) open = null;
      if (n > 1) {
        const y = li.offsetTop - pb.offsetTop - (pin ? wq.offsetHeight + 10 : 0) - 12;
        pb.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
      const [b, x] = await act();
      if (run !== RUN) return;
      if (x === "ok") break;
      n++;
      SFX.tap();
    }
    S().xp += 10;
    return true;
  }

  /* ---------- one turn of a fight ---------- */
  /* o: wire (cut what is wrong, keep what is right), clock (seconds), fog (think first), kd label. Gives {ok,sure,pick} */
  async function turn(q, run, o = {}) {
    const ord = jumble(q),
      gone = new Set();
    let pick = null,
      fog = o.fog,
      left = o.clock || 0,
      iv = 0,
      boom = false;
    const tl = S().tl;
    /* the countdown sits on the question itself */ const tk = () => {
      const k = $("#panel .pace");
      if (!k) return;
      $("i", k).textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      k.style.setProperty("--p", left / o.clock);
      k.classList.toggle("lo", left <= 15);
    };
    const pace = o.clock
      ? `<div class="pace"><div>${IC.exam}<span><b>Exam pace</b>The real exam gives you ${o.clock} seconds per question</span><i role="timer" aria-label="Time left"></i></div><s><u></u></s></div>`
      : "";
    const kd = o.wire
      ? `<div class="wireb">${IC.cut}<p><b>Wire box</b>Tap an answer. Cut it if it is wrong, keep it if it is right.</p></div>`
      : fog
        ? `<div class="kd ice">${IC.eye}Fog. Answer in your head first</div>`
        : q.kd
          ? `<div class="kd">${q.kd}</div>`
          : "";
    const tools = () =>
      F?.fixed || F?.mock
        ? ""
        : `<div class="tools" role="group" aria-label="Tools">${[
            ["e", o.wire || q.o.length < 3],
            ["f", !G.source(q)],
            ["s", F?.horde || F?.shield],
            ["c", F?.horde || (F && F.hearts >= F.hMax)],
          ]
            .map(([k, no]) =>
              F?.horde && (k === "s" || k === "c")
                ? ""
                : `<button class="tl${k === "s" && F?.shield ? " on" : ""}" data-a="act" data-v="t${k}" title="${G.TOOLS[k][1]}"${no || !tl[k] ? " disabled" : ""}>${IC["t" + k]}<span>${G.TOOLS[k][0]}</span><b>${tl[k] || 0}</b></button>`,
            )
            .join("")}</div>`;
    const draw = (still) => {
      UI.panel({
        still,
        body: `${pace}${kd}${q.word && !q.rev ? `<p class="mut" style="margin:0 0 4px">Which word is this?</p>` : ""}${stemH(q)}${fog ? `<div class="fogb"><p style="margin:0">What would you answer? Say it in your head, then clear the fog.</p>${btn("show", "I have my answer", "y")}</div>` : opts(q, ord, { tint: o.wire, cls: (i) => (gone.has(i) ? (o.wire ? "cut" : "gone") : pick === i ? "s" : ""), why: (i) => (gone.has(i) ? hint(q.x[i]) : ""), off: (i) => gone.has(i) }) + tools()}`,
        foot: fog
          ? ""
          : o.wire
            ? `<div class="r2"><button class="b" data-a="act" data-v="cut"${pick == null ? " disabled" : ""}>${IC.cut}<span>Cut it<small>It is wrong</small></span></button><button class="b keep1" data-a="act" data-v="keep"${pick == null ? " disabled" : ""}>${IC.check}<span>Keep it<small>It is right</small></span></button></div>`
            : `<div class="r2"><button class="b g" data-a="act" data-v="guess"${pick == null ? " disabled" : ""}>Not sure</button><button class="b" data-a="act" data-v="sure"${pick == null ? " disabled" : ""}>I'm sure</button></div>`,
      });
      if (o.clock) tk();
    };
    if (o.wire) FX.wires();
    draw();
    FX.fog(fog ? 1 : 0);
    const t0 = Date.now(),
      hot = (v) => $("#app").classList.toggle("hot", v);
    if (left) {
      iv = setInterval(() => {
        if (document.hidden || $(".sheet")) return;
        left--;
        tk();
        hot(left <= 15);
        if (left <= 10 && left > 0) SFX.tick();
        if (left <= 0) {
          clearInterval(iv);
          answer("act", "time");
        }
      }, 1000);
    }
    const end = (r) => {
      clearInterval(iv);
      hot(false);
      const s = Math.min(300, (Date.now() - t0) / 1e3);
      if (q.id && q.e) {
        S().pace[0] += s;
        S().pace[1]++;
      }
      return { ...r, ord, gone };
    };
    for (;;) {
      const [a, v] = await act();
      if (run !== RUN) {
        clearInterval(iv);
        hot(false);
        return;
      }
      if (v === "time") return end({ ok: false, sure: false, pick: null, late: 1 });
      if (v === "show") {
        fog = false;
        FX.fog(0);
        SFX.swing();
        draw();
        continue;
      }
      if (v[0] === "p" && v !== "page") {
        const i = +v.slice(1);
        if (gone.has(i)) continue;
        pick = i;
        SFX.pick();
        if (o.wire) FX.aim(ord.indexOf(i));
        const sc = $("#panel .pb").scrollTop;
        draw(1);
        $("#panel .pb").scrollTop = sc;
        if (!o.wire) $("#panel .pf .b:last-child")?.focus({ preventScroll: true });
        continue;
      }
      if (v === "cut" && o.wire && pick != null) {
        const i = pick;
        pick = null;
        FX.aim(-1);
        if (i === q.a) return end({ ok: false, sure: null, pick: null, boom: "cut" });
        gone.add(i);
        SFX.snip();
        FX.snip(ord.indexOf(i));
        if (q.o.length - gone.size === 1) {
          FX.unwire(1);
          return end({ ok: true, sure: true, pick: q.a, wire: "cut" });
        }
        const sc = $("#panel .pb").scrollTop;
        draw(1);
        $("#panel .pb").scrollTop = sc;
        continue;
      }
      if (v === "keep" && o.wire && pick != null) {
        FX.aim(-1);
        if (pick !== q.a) return end({ ok: false, sure: null, pick, boom: "keep" });
        for (const i of ord)
          if (i !== q.a && !gone.has(i)) {
            gone.add(i);
            SFX.snip();
            FX.snip(ord.indexOf(i));
            await UI.wait(120);
            if (run !== RUN) return;
          }
        FX.unwire(1);
        return end({ ok: true, sure: true, pick: q.a, wire: "keep" });
      }
      if ((v === "sure" || v === "guess") && pick != null) return end({ ok: pick === q.a, sure: v === "sure", pick });
      if (v[0] === "t") {
        const k = v[1];
        if (!tl[k]) continue;
        if (k === "e") {
          const w = ord.filter((i) => i !== q.a && !gone.has(i));
          if (w.length < 2) continue;
          tl.e--;
          const i = pick1(w);
          gone.add(i);
          if (pick === i) pick = null;
          SFX.snip();
          draw(1);
        }
        if (k === "f") {
          const s = G.source(q);
          if (!s) continue;
          tl.f--;
          UI.sheet(`<h2>${esc(s[0])}</h2>${txt(s[1])}<button class="b" data-a="shut" data-f>Back to the question</button>`);
          draw(1);
        }
        if (k === "s" && F && !F.shield) {
          tl.s--;
          F.shield = 1;
          FX.shield(1);
          draw(1);
        }
        if (k === "c" && F && F.hearts < F.hMax) {
          tl.c--;
          F.hearts++;
          if (F.vr != null) F.vr++;
          FX.heal();
          fightBar();
          draw(1);
        }
        G.save();
      }
    }
  }
  /* show the reason, while the world plays the hit */
  function verdict(q, r, run, o = {}) {
    const t = S().cal,
      w = o.wire;
    const h = r.ok
      ? r.wire
        ? r.wire === "keep"
          ? "You kept the right one"
          : "All three wrong ones cut"
        : r.sure
          ? pick1(["Stamped", "Full force", "Right, and you knew it"])
          : "Right. It comes back tomorrow, so you will be sure"
      : r.late
        ? "Out of time"
        : r.boom
          ? r.boom === "cut"
            ? "You cut the right answer"
            : "You kept a wrong answer"
          : r.sure
            ? "Blind spot: sure, but wrong"
            : pick1(NO);
    UI.panel({
      still: 1,
      tone: r.ok ? "ok" : "no",
      body: `${stemH(q)}${opts(q, r.ord, { cls: (i) => (i === q.a ? "ok" : i === r.pick ? "no" : r.gone.has(i) ? "gone" : ""), why: (i) => (i === q.a || (q.word && !q.rev) ? "" : hint(q.x[i])), tag: (i) => (i === r.pick ? "Your answer" : i === q.a ? (r.boom === "cut" ? "Right answer, and you cut it" : "Right answer") : ""), off: () => 1 })}`,
      foot: `<h3>${r.ok ? IC.check : r.sure && !r.late && !r.boom ? IC.eye : IC.x}${h}</h3><p class="why">${right(q)} ${simpler(q)}</p>${btn("ok", "Continue")}`,
    });
    hold(350);
  }
  const award = (ok, sure) => {
    const s = S();
    if (ok) {
      s.xp += sure ? 10 : 6;
      G.coin(sure ? 2 : 1);
      F.right++;
      F.combo++;
      F.best = Math.max(F.best, F.combo);
      F.coins += sure ? 2 : 1;
      if (F.combo % 3 === 0) {
        const k = pick1(["e", "e", "f", "s", "c"]);
        s.tl[k] = (s.tl[k] || 0) + 1;
        SFX.combo(F.combo);
        UI.toast(`${F.combo} in a row: +1 ${G.TOOLS[k][0]}`, "t" + k);
      }
    } else F.combo = 0;
  };
  /* the fight with one Risk. cfg: name, qs, hp, hearts, mode(i) -> turn options, fixed */
  async function battle(cfg, run) {
    F = {
      name: cfg.name,
      hp: cfg.hp,
      max: cfg.hp,
      hearts: cfg.hearts,
      hMax: cfg.hearts,
      combo: 0,
      best: 0,
      right: 0,
      n: 0,
      of: cfg.qs.length,
      coins: 0,
      miss: [],
      log: [],
      shield: 0,
      fixed: cfg.fixed,
    };
    where = "fight";
    hud("fight");
    fightBar({ full: 1 });
    cta.className = "off";
    if (!S().seen.fight && !cfg.fixed) {
      S().seen.fight = 1;
      await tip(run);
      if (run !== RUN) return;
    }
    let fx = Promise.resolve(),
      ph = 0,
      late = 0;
    const L = cfg.qs.slice();
    F.vh = F.hp;
    F.vr = F.hearts;
    for (let i = 0; ; i++) {
      if (i >= L.length) {
        if (cfg.fixed) break;
        /* out of questions: what you missed or guessed comes round again */ const again = [
          ...new Set(F.log.filter(([q, r]) => !r.ok || !r.sure).map((x) => x[0])),
        ];
        L.push(...shuf(again.length ? again : cfg.qs));
      }
      F.n = i;
      fightBar();
      const p = cfg.phase?.(F) || 0;
      if (p > ph) {
        ph = p;
        await fx;
        if (run !== RUN) return;
        await FX.grow(p);
        UI.toast(p === 1 ? "Round two: against the clock" : "Round three: fog", p === 1 ? "exam" : "eye");
        if (run !== RUN) return;
      }
      const q = L[i],
        o = cfg.mode?.(i, F, q) || {},
        r = await turn(q, run, o);
      if (run !== RUN || !r) return;
      if (q.id) G.record(q, r.ok, r.late ? false : r.sure);
      if (q.word) G.sched(q.word, r.ok && r.sure);
      award(r.ok, r.sure);
      F.log.push([q, r]);
      if (!r.ok) F.miss.push([q, r]);
      if (r.ok && cfg.key) G.won1(cfg.key, q);
      G.save();
      WORLD.S.hero.hot = F.combo >= 3 ? 1 : 0;
      const big = F.combo >= 3,
        d = cfg.fixed ? 1 : r.ok ? (r.sure ? 2 : 1) : 0,
        sh = !r.ok && F.shield;
      if (r.ok) F.hp = Math.max(0, F.hp - d);
      else if (sh) F.shield = 0;
      else F.hearts--;
      const vh = F.hp,
        vr = F.hearts;
      verdict(q, r, run, o);
      const prev = fx;
      late++;
      fx = (async () => {
        await prev;
        late--;
        if (run !== RUN || !F) return;
        const f = F;
        if (late > 0) {
          /* the player is faster than the show */ F.vh = vh;
          F.vr = vr;
          fightBar({ hit: !r.ok, dmg: d, big });
          return;
        }
        if (r.ok) {
          setTimeout(
            () => {
              if (F === f) {
                F.vh = vh;
                fightBar({ dmg: d, big });
              }
            },
            r.sure ? 500 : 360,
          );
          await (r.sure ? FX.slam(big) : FX.light());
        } else if (sh) await FX.block();
        else {
          setTimeout(() => {
            if (F === f) {
              F.vr = vr;
              fightBar({ hit: 1 });
            }
          }, 300);
          if (cfg.say) FX.say(cfg.say);
          await (r.boom ? FX.boom() : FX.hurt(r.sure));
        }
      })();
      await act();
      if (run !== RUN) return;
      if ((!cfg.fixed && F.hp <= 0) || F.hearts <= 0) break;
    }
    await fx;
    if (run !== RUN) return;
    const win = cfg.fixed ? F.right >= cfg.need : F.hp <= 0;
    UI.shut();
    if (win) await FX.ko();
    else await FX.lose();
    if (run !== RUN) return;
    const f = F;
    return { win, right: f.right, of: f.log.length, miss: f.miss, best: f.best, coins: f.coins, hearts: f.hearts };
  }
  async function tip(run) {
    UI.panel({
      head: UI.headr("How a fight works", "face:daniel", "Daniel"),
      body: `<div class="keep"><b>1. Pick the best answer</b>Then say how sure you are.</div><div class="keep"><b>2. "I'm sure" hits twice as hard</b>If you are sure and wrong, that is a blind spot. The game remembers it and brings it back first.</div><div class="keep"><b>3. "Not sure" is honest</b>It hits softly, and the question returns tomorrow. Nobody loses anything by being honest.</div><div class="keep"><b>4. Tools help when you are stuck</b>Three right answers in a row win you a new one.</div>`,
      foot: btn("ok", "Give me the stamp"),
    });
    await act();
  }

  /* the Risk at the end of a floor */
  async function duel(run) {
    const { t, st } = LV,
      r = G.RK[t.id],
      h = WORLD.S.hero,
      m = WORLD.S.mon;
    UI.panel({
      head: UI.headr(st === 2 ? r.n + ", grown" : r.n, "mon:" + t.id, "The Risk of this floor"),
      body: `<p style="font-size:18px;font-weight:800">"${esc(r.q)}"</p><div class="keep"><b>What it does</b>${esc(r.do)}</div><div class="keep"><b>What beats it</b>${esc(r.beat)}</div>${[
        r.trick,
        ...t.traps,
      ]
        .slice(0, 3)
        .map((x) => `<div class="trap">${IC.trap}<span>${inl(x)}</span></div>`)
        .join("")}`,
      foot: `<div class="r2"><button class="b g" data-a="act" data-v="no">Not yet</button>${btn("ok", "Fight")}</div>`,
    });
    const [a, v] = await act();
    if (run !== RUN || v === "no") return false;
    UI.shut();
    const z = ART.Z[t.d];
    await UI.versus("mon:" + t.id, r.n, `"${r.q}"`, z.wall[1], z.deep);
    if (run !== RUN) return;
    WORLD.S.fight = 1;
    await FX.enter();
    if (run !== RUN) return;
    const qs = G.battleQs(t, st, LV.used),
      res = await battle(
        {
          key: key(),
          name: r.n,
          say: r.q,
          qs,
          hp: st === 1 ? 12 : 16,
          hearts: 4,
          mode: (i, F, q) =>
            st === 1
              ? { wire: i % 4 === 3 && q.id && q.o.length === 4 && q.x.every(Boolean) }
              : { wire: i % 4 === 2 && q.id && q.o.length === 4 && q.x.every(Boolean), clock: i % 5 === 4 && i % 4 !== 2 ? 96 : 0 },
        },
        run,
      );
    if (run !== RUN || !res) return;
    if (!res.win) return lost(res, () => enter(t.id, st), "mon:" + t.id, r.n);
    await FX.lights();
    if (run !== RUN) return;
    await won(res, run);
    return false;
  }
  /* beaten: stars, coins, the card */
  async function won(res, run) {
    const rk = G.rank(),
      { t, st } = LV,
      s = S(),
      id = t.id,
      k = st === 1 ? 2 : 4,
      first = !G.lit(id, k),
      p = Math.max(1, Math.round((res.right / Math.max(1, res.of)) * 100));
    s.lit[id + k] = Math.max(s.lit[id + k] || 0, p);
    if (st === 1) {
      s.lit[id + 0] = s.lit[id + 0] || 100;
      s.lit[id + 1] = Math.max(s.lit[id + 1] || 0, 100);
      t.terms.forEach((_, i) => {
        const w = id + ":w" + i;
        if (!s.srs[w]) s.srs[w] = { b: 0, d: G.day() + 1, t: Date.now() };
      });
    } else s.lit[id + 3] = 100;
    delete s.at[key()];
    delete s.fr[key()];
    const xp = first ? [0, 40, 70][st] : 10,
      co = first ? [0, 30, 45][st] : 5,
      l0 = G.LEVEL(s.xp);
    s.xp += xp;
    G.coin(co);
    G.quest("s");
    G.save();
    const n = G.stars(id),
      nx = G.step(),
      same = nx?.k === "floor" && nx.t === t;
    const v = await loot(
      {
        title: st === 1 ? `${G.RK[id].n} beaten` : `${G.RK[id].n} beaten at exam level`,
        sub: st === 1 ? "The lights are on. What is left of it is small enough to live with." : "Now you own the hard version too.",
        card: id,
        stars: n,
        isNew: first,
        gains: [
          ["xp", `+${xp + res.right * 8} XP`],
          ["coin", `+${co + res.coins}`],
          ...(res.hearts === 4 ? [["heart", "No hit taken"]] : []),
          ...(res.best > 2 ? [["fire", `${res.best} in a row`]] : []),
        ],
        miss: res.miss,
        rank: G.rank() !== rk && G.rank(),
        btns: [
          ["next", same ? "Next: the exam level" : nx?.k === "boss" ? "Next: " + G.BOSS[nx.d][0] : "To the next floor", ""],
          ["out", "Back to the tower", "g"],
        ],
        lv: l0,
      },
      run,
    );
    if (run !== RUN) return;
    if (v === "next" && same) {
      enter2(t.id, nx.st);
      return;
    }
    home({ lit: st === 1 && first, ride: v === "next" });
  }
  /* go straight in again, through the round curtain */
  async function enter2(id, st) {
    RUN++;
    UI.clear();
    await WORLD.curtain(async () => {
      where = "tower";
      F = null;
      fightBar();
      WORLD.mode = "tower";
      tower.hidden = false;
      build();
      setCur();
      center(TW.cur);
    });
    enter(id, st);
  }
  /* back out of a floor: the camera pulls back, the lift goes up */
  async function home(o = {}) {
    const run = ++RUN,
      t = LV?.t,
      row = t ? rowOf({ k: "floor", t }) : TW.cur;
    F = null;
    fightBar();
    UI.shut();
    UI.clear();
    cta.className = "off";
    hudE.classList.add("gone");
    ACT = null;
    tower.hidden = false;
    tower.classList.add("away");
    build();
    TW.cur = row;
    center(row);
    if (o.lit) row.flick = 0.05;
    TW.hero = 1;
    if (WORLD.S && t) await WORLD.zoomOut(row);
    if (run !== RUN) return;
    WORLD.mode = "tower";
    tower.classList.remove("away");
    if (o.lit) await WORLD.lightRow(row);
    if (run !== RUN) return;
    const nx = rowOf(G.step());
    if (nx !== row && (o.ride || o.lit)) {
      TW.follow = (y) => (tower.scrollTop = y - WORLD.H * 0.52);
      await WORLD.ride(row, nx);
      TW.follow = null;
      if (run !== RUN) return;
    }
    showTower({ stay: nx === row || o.ride || o.lit });
  }
  async function lost(res, again, pic, name) {
    const run = RUN;
    UI.panel({
      head: UI.headr(name + " got away", "", ""),
      body: `<p>You answered ${res.right} of ${res.of} right. Read these once more. Next time, the ones you got right stay out and other questions take their place.</p>${res.miss.map(([q, r]) => missed(q, r)).join("")}`,
      foot: `<div class="r2"><button class="b g" data-a="act" data-v="out">Leave</button>${btn("again", "Try again")}</div>`,
    });
    G.quest("m", 0);
    G.save();
    const [a, v] = await act();
    if (run !== RUN) return;
    if (v === "again") {
      const c = again;
      RUN++;
      UI.shut();
      F = null;
      fightBar();
      if (LV) {
        const { t, st } = LV;
        S().at[t.id + "|" + st] = LV.sts.length - 1;
        await WORLD.curtain(async () => {
          WORLD.mode = "tower";
          tower.hidden = false;
        });
      }
      c();
    } else {
      if (LV) {
        S().at[key()] = LV.sts.length - 1;
        home();
      } else exitArena();
    }
  }
  const missed = (q, r) =>
    `<details><summary>${esc(q.q)}</summary>${q.s ? `<p class="scn" style="margin-top:8px">${esc(q.s)}</p>` : ""}<p style="margin-top:8px"><b>Best answer:</b> ${esc(cap(q.o[q.a]))}<br>${right(q)}</p>${r?.pick != null && r.pick !== q.a ? `<p><b>You chose:</b> ${esc(cap(q.o[r.pick]))}<br>${esc(hint(q.x[r.pick]))}</p>` : ""}</details>`;
  /* the reward screen */
  async function loot(o, run) {
    const lv = G.LEVEL(S().xp),
      up = o.lv && lv > o.lv;
    if (up) {
      const k = pick1(["e", "f", "s", "c"]);
      S().tl[k]++;
      o.gains.push(["xp", `Level ${lv}`], ["t" + k, "+1 " + G.TOOLS[k][0]]);
      G.save();
    }
    const d = document.createElement("div");
    d.className = "loot";
    d.innerHTML = `<div><div class="rays"></div><h2>${esc(o.title)}</h2><p>${esc(o.sub)}</p>${o.rank ? `<div class="newr">New rank: ${esc(o.rank)}</div>` : ""}${o.stars != null ? `<div class="stars">${[0, 1, 2].map((i) => (i < o.stars ? IC.star : IC.star0).replace('class="i"', `class="i${o.isNew && i === o.stars - 1 ? " new" : ""}"`)).join("")}</div>` : ""}${o.card ? `<div class="cardw">${UI.card(o.card, o.gold)}</div>` : o.pic ? `<canvas data-pic="${o.pic}" style="width:220px;height:210px"></canvas>` : ""}<div class="gain">${o.gains.map(([i, t], k) => `<span style="--k:${k}">${IC[i]}${esc(t)}</span>`).join("")}</div>${o.miss?.length ? `<details><summary>Look at the ${o.miss.length} you missed</summary>${o.miss.map(([q, r]) => missed(q, r)).join("")}</details>` : ""}<div class="col">${o.btns.map(([v, l, c], i) => `<button class="b ${c}" data-a="act" data-v="${v}"${i ? "" : " data-f"}>${esc(l)}</button>`).join("")}</div></div>`;
    $("#over").append(d);
    UI.scan();
    SFX.win();
    if (o.card) setTimeout(() => SFX.flip(), 240);
    if (o.isNew)
      setTimeout(() => {
        SFX.star(o.stars - 1);
        WORLD.shake(0.5);
      }, 640);
    if (up) setTimeout(() => SFX.level(), 1100);
    o.gains.forEach((g, i) => g[0] === "coin" && setTimeout(() => SFX.coin(2), 900 + i * 120));
    $("[data-f]", d).focus({ preventScroll: true });
    const [a, v] = await act();
    d.remove();
    return run === RUN ? v : null;
  }

  /* ---------- rooms that are not a floor: bosses, hordes, cases ---------- */
  async function arena(zk, o, then) {
    const run = ++RUN;
    UI.clear();
    UI.shut();
    LV = null;
    F = null;
    where = "fight";
    hudE.classList.remove("solid", "scrim");
    cta.className = "off";
    dock.className = "off";
    tower.style.pointerEvents = "none";
    await WORLD.curtain(async () => {
      WORLD.ST.fix = null;
      pageE.hidden = true;
      tower.hidden = true;
      WORLD.scene({ zk, sd: o.sd || 80, al: o.al ?? 0.5, n: 2, on: [0.8, 0.8], sts: [], hero: { x: 268, hold: "stamp" }, ...o });
      WORLD.S.fight = 1;
      WORLD.S.fx = o.fx || 346;
      WORLD.mode = "level";
      WORLD.cover(false);
      fightBar();
      hudE.innerHTML = `<button class="pill ic" data-a="back" aria-label="Leave">${IC.back}</button>`;
    });
    SFX.music(zk);
    return run === RUN ? run : 0;
  }
  let backTo = "tower";
  async function exitArena() {
    const run = ++RUN;
    ACT = null;
    F = null;
    UI.shut();
    UI.clear();
    cta.className = "off";
    await WORLD.curtain(async () => {
      fightBar();
      const b = backTo;
      backTo = "tower";
      if (b !== "tower" && PAGES.open) PAGES.open(b);
      else showTower();
    });
  }
  async function boss(d) {
    const b = G.BOSS[d],
      l = WORLD.bossLook(d),
      z = ART.Z[d],
      n = d === "f" ? 20 : 30;
    backTo = "tower";
    const tall = 250;
    const run = await arena(d, {
      sd: 70 + G.DK.indexOf(d),
      dark: "#2b1f5e",
      on: [0.35, 0.35],
      tall,
      wide: 360,
      hero: { x: 236, hold: "stamp" },
      fx: 338,
      mon: {
        type: l.type,
        hue: l.hue,
        acc: l.acc,
        x: 426,
        s: 1.72,
        s0: 1.72,
        aura: ART.HUE[l.hue] === "#f1f3fd" ? "#9166f5" : ART.HUE[l.hue],
        seed: G.DK.indexOf(d) + 3,
      },
    });
    if (!run) return;
    await UI.versus("boss:" + d, b[0], `"${b[3]}"`, ART.dk(ART.HUE[l.hue], 0.25), z.deep);
    if (run !== RUN) return;
    await FX.enter();
    if (run !== RUN) return;
    const qs = d === "f" ? shuf(G.fresh(G.zone("f").flatMap((t) => t.qs.filter((q) => q.e))).slice(0, n)) : G.examQs(d, n, 0.6),
      hp = d === "f" ? 18 : 26,
      hearts = d === "f" ? 4 : 5;
    const res = await battle(
      {
        name: b[0],
        say: b[3],
        qs,
        hp,
        hearts,
        phase: (F) => (F.hp <= hp / 3 ? 2 : F.hp <= (hp * 2) / 3 ? 1 : 0),
        mode: (i, F) => {
          const p = F.hp <= hp / 3 ? 2 : F.hp <= (hp * 2) / 3 ? 1 : 0;
          return { clock: p ? 96 : 0, fog: p === 2 };
        },
      },
      run,
    );
    if (run !== RUN || !res) return;
    if (!res.win) return lost(res, () => boss(d), "", b[0]);
    await FX.lights();
    const s = S(),
      p = Math.max(70, Math.round((res.right / res.of) * 100)),
      first = !(s.boss[d] >= 70),
      l0 = G.LEVEL(s.xp);
    s.boss[d] = Math.max(s.boss[d] || 0, p);
    s.xp += first ? 250 : 60;
    G.coin(first ? 200 : 40);
    G.quest("s");
    G.save();
    const i = G.DK.indexOf(d),
      nz = G.DK[i + 1];
    const v = await loot(
      {
        title: b[0] + " is down",
        sub: nz
          ? `${d === "f" ? "The basics are" : ART.Z[d].name + " is"} yours. ${ART.Z[nz].name} is waiting: ${ART.Z[nz].sub}.`
          : "All five domains are yours. The roof is open.",
        pic: "boss:" + d + ":ko",
        gains: [
          ["star", `${p}% right`],
          ["xp", `+${first ? 250 : 60} XP`],
          ["coin", `+${first ? 200 : 40}`],
        ],
        miss: res.miss,
        lv: l0,
        btns: [["out", "Back to the tower", ""]],
      },
      run,
    );
    if (run !== RUN) return;
    exitArena();
  }

  /* a queue of small Risks, one question each. items: {q} | {word} | {note} */
  async function horde(o) {
    const items = o.items;
    if (!items.length) {
      UI.toast(o.empty || "Nothing here yet");
      return;
    }
    backTo = o.back || "tower";
    const zk = o.zone || "f",
      face = (it) => {
        const id = it.q?.tid || (it.word && G.W1[it.word][0].id);
        const r = G.RK[id];
        return r
          ? { type: r.b, hue: r.c, acc: r.a }
          : it.q?.cid
            ? { type: "mask", hue: "plum", acc: "many" }
            : { type: "scribble", hue: "pink", acc: "" };
      };
    const run = await arena(zk, { sd: o.sd || 84, al: 0.4, n: 3, on: [1, 1, 1], hero: { x: 236, hold: "stamp" }, fx: 330, wide: 340 });
    if (!run) return;
    const W = WORLD.S,
      X = 404;
    F = {
      horde: 1,
      name: o.title,
      hp: 1,
      max: 1,
      hearts: 1,
      hMax: 1,
      combo: 0,
      best: 0,
      right: 0,
      n: 0,
      of: items.length,
      coins: 0,
      miss: [],
      log: [],
    };
    where = "fight";
    hud("fight");
    fightBar({ full: 1 });
    UI.title(o.kick || "Night watch", o.title, o.sub || "");
    const place = (i) => {
      const q = items[i];
      W.mon = q
        ? { x: X, y: 0, s: 0.98, s0: 0.98, m: "idle", sq: 0, dx: 120, dy: 0, a: 1, r: 0, fl: 0, marks: [], seed: i, ...face(q) }
        : null;
      W.mini = [1, 2, 3]
        .map((k) =>
          items[i + k]
            ? {
                x: X + 18 + k * 62,
                y: 0,
                s: 0.62 - 0.07 * k,
                m: "idle",
                sq: 0,
                dx: 0,
                dy: 0,
                a: 1,
                r: 0,
                fl: 0,
                marks: [],
                seed: i + k,
                ...face(items[i + k]),
              }
            : null,
        )
        .filter(Boolean);
      if (W.mon) {
        SFX.spawn();
        const m = W.mon;
        WORLD.tw(380, (k) => {
          m.dx = 120 * (1 - k);
          m.dy = -34 * Math.sin(k * Math.PI);
        });
      }
    };
    place(0);
    await WORLD.wait(1100);
    if (run !== RUN) return;
    for (let i = 0; i < items.length; i++) {
      F.n = i;
      fightBar();
      const it = items[i];
      let r,
        q = it.q;
      if (it.word) {
        const [t, k] = G.W1[it.word];
        if (S().srs[it.word]?.b > 1) {
          r = await recall(t.terms[k], run);
          if (run !== RUN || !r) return;
          G.sched(it.word, r.ok);
          q = { q: cap(t.terms[k][1]), o: [t.terms[k][0]], a: 0, x: [""] };
          award(r.ok, true);
        } else {
          q = G.wordQ(t, k);
          r = await turn(q, run);
          if (run !== RUN || !r) return;
          G.sched(it.word, r.ok && r.sure);
          award(r.ok, r.sure);
          verdict(q, r, run);
        }
      } else if (it.note) {
        r = await flip(it.note, run);
        if (run !== RUN || !r) return;
        G.sched("n:" + it.id, r.ok);
        award(r.ok, true);
      } else {
        r = await turn(q, run, o.mode?.(i, q) || {});
        if (run !== RUN || !r) return;
        G.record(q, r.ok, r.sure);
        award(r.ok, r.sure);
        verdict(q, r, run);
      }
      if (o.quest !== 0 && o.quest !== "m") G.quest(o.quest || "r");
      G.save();
      F.log.push([q || { q: it.note.a, o: [it.note.b], a: 0, x: [""] }, r]);
      if (!r.ok && q) F.miss.push([q, r]);
      fightBar();
      const m = W.mon,
        fx = (async () => {
          if (r.ok) {
            await (r.sure !== false ? FX.slam(F.combo >= 3) : FX.light());
            WORLD.burst(m.x, -46, 12, { k: "star", c: WORLD.CONF, v: 220, s: 5 });
            SFX.coin(F.combo);
            WORLD.puff({ x: m.x, y: -60, vy: -190, g: 420, k: "coin", s: 9, l: 0.9 });
            await WORLD.tw(
              240,
              (k) => {
                m.s = m.s0 * (1 - k);
                m.r = k * 5;
                m.dy = -46 * k;
              },
              WORLD.E.in,
            );
            m.a = 0;
          } else {
            m.m = "glee";
            SFX.bad();
            WORLD.S.hero.mood = "worry";
            await WORLD.tw(
              240,
              (k) => {
                m.dy = -22 * Math.abs(Math.sin(k * Math.PI * 2));
              },
              WORLD.E.lin,
            );
            m.flip = -1;
            await WORLD.tw(
              420,
              (k) => {
                m.dx = 260 * k;
                m.dy = -10 * Math.abs(Math.sin(k * 18));
              },
              WORLD.E.in,
            );
            m.a = 0;
            WORLD.S.hero.mood = "idle";
          }
        })();
      if (!r.shown) await act();
      if (run !== RUN) return;
      await fx;
      if (run !== RUN) return;
      place(i + 1);
    }
    UI.shut();
    const res = { right: F.right, of: items.length, miss: F.miss, best: F.best, coins: F.coins };
    WORLD.S.hero.pose = "cheer";
    WORLD.S.hero.hold = null;
    WORLD.S.hero.mood = "happy";
    S().xp += 20;
    if (o.quest === "m") G.quest("m");
    G.save();
    const v = await o.end(res, run);
    if (run !== RUN) return;
    if (typeof v === "function") {
      F = null;
      fightBar();
      v();
    } else exitArena();
  }
  /* type the word from memory */
  const nrm = (x) =>
    x
      .toLowerCase()
      .replace(/\(.*?\)/g, "")
      .replace(/[^a-z0-9]/g, "");
  function lev(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  const ini = (w) =>
    w
      .split(/[\s-]+/)
      .filter((x) => !/^(of|and|the|to|a)$/i.test(x))
      .map((x) => x[0])
      .join("")
      .toLowerCase();
  const same = (a, w) => {
    const x = nrm(a),
      y = nrm(w),
      q = /\(([^)]+)\)/.exec(w);
    return (
      !!x &&
      (x === y ||
        lev(x, y) <= (y.length > 11 ? 2 : y.length > 5 ? 1 : 0) ||
        (w.split(/\s+/).length > 2 && x === ini(w)) ||
        (!!q && x === nrm(q[1])))
    );
  };
  async function recall([w, d], run) {
    UI.panel({
      body: `<div class="kd">${IC.pen}Type the word from memory</div><p class="stem">${esc(cap(d))}</p><label class="fd" style="margin:0">Your answer<input id="ty" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Starts with ${esc(w[0].toUpperCase())}"></label>`,
      foot: `<div class="r2"><button class="b g" data-a="act" data-v="dunno">I don't know</button><button class="b" data-a="act" data-v="type">Check</button></div>`,
    });
    $("#ty").focus();
    let a = "",
      ok = false;
    for (;;) {
      const [n, v] = await act();
      if (run !== RUN) return;
      if (v === "type") {
        a = $("#ty").value.trim();
        if (!a) {
          UI.toast("Type a word first");
          continue;
        }
        ok = same(a, w);
        break;
      }
      if (v === "dunno") break;
    }
    ok ? SFX.good() : SFX.bad();
    UI.panel({
      still: 1,
      tone: ok ? "ok" : "no",
      body: `<p class="stem">${esc(cap(d))}</p>`,
      foot: `<h3>${ok ? IC.check + pick1(YES) : IC.x + pick1(NO)}</h3><p class="why"><b>${esc(w)}</b>${!ok && a ? `. You wrote: ${esc(a)}` : ""}</p>${!ok && a ? `<button class="lk" data-a="act" data-v="same">My answer means the same</button>` : ""}${btn("ok", "Continue")}`,
    });
    const [n, v] = await act();
    if (run !== RUN) return;
    return { ok: ok || v === "same", sure: true, shown: 1 };
  }
  async function flip(n, run) {
    UI.panel({
      body: `<div class="kd">${IC.pen}From your mistake notebook</div><p class="stem">${esc(n.a)}</p><p>Say what you learned, then check.</p>`,
      foot: btn("ok", "Show my note"),
    });
    await act();
    if (run !== RUN) return;
    UI.panel({
      still: 1,
      body: `<p class="stem">${esc(n.a)}</p><div class="keep">${esc(n.b)}</div>`,
      foot: `<div class="r2"><button class="b g" data-a="act" data-v="no">Not yet</button>${btn("yes", "I knew it")}</div>`,
    });
    const [a, v] = await act();
    if (run !== RUN) return;
    return { ok: v === "yes", sure: true, shown: 1 };
  }
  const asItem = (k) => {
    const n = G.note(k);
    return n ? { note: n, id: k.slice(2) } : G.QX[k] ? { q: G.QX[k] } : { word: k };
  };
  /* the Risks that crept back in */
  function review(id) {
    let d = G.due();
    if (id) d = d.filter((k) => G.floorOf(k) === id);
    const L = d.slice(0, 20),
      n = d.length,
      zk = id ? G.TX[id].d : G.TX[G.floorOf(L[0]) || "f0"]?.d || "f";
    horde({
      title: id ? G.RK[id].n + " is back" : "Night watch",
      kick: "What you are about to forget",
      sub: `${L.length} small Risk${L.length > 1 ? "s" : ""} crept back in`,
      zone: zk,
      items: shuf(L).map(asItem),
      empty: "Nothing came back today",
      quest: "r",
      end: async (r, run) => {
        const m = G.due().length,
          v = await loot(
            {
              title: "Chased out",
              sub: `${r.right} of ${r.of} right.${m ? ` ${m} more are waiting.` : " The tower is quiet again."}`,
              pic: "who:adam",
              gains: [["coin", "+" + r.coins], ...(r.best > 2 ? [["fire", r.best + " in a row"]] : [])],
              miss: r.miss,
              btns: m
                ? [
                    ["more", "Next " + Math.min(20, m), ""],
                    ["out", "Stop here", "g"],
                  ]
                : [["out", "Back to the tower", ""]],
            },
            run,
          );
        return v === "more" ? () => review() : null;
      },
    });
  }
  /* mastery: every question on the floor, until each one is right */
  function hunt(id) {
    const t = G.TX[id],
      l = G.left(t),
      L = l.length ? l : G.bank(t),
      W = shuf(G.fresh(L)).slice(0, 12),
      r = G.RK[id];
    horde({
      title: r.n,
      kick: "Mastery",
      sub: l.length ? `${l.length} question${l.length > 1 ? "s" : ""} left on this floor` : "You own this floor. Keep it fresh",
      zone: t.d,
      sd: t.no,
      items: W.map((q) => ({ q })),
      quest: 0,
      mode: (i, q) => ({ wire: i % 5 === 4 && q.o.length === 4 && q.x.every(Boolean) }),
      end: async (res, run) => {
        const m = G.left(t).length,
          s = S(),
          l0 = G.LEVEL(s.xp);
        let own = false;
        const rk = G.rank();
        if (!m && !s.own[id] && G.lit(id, 2) && G.lit(id, 4)) {
          s.own[id] = { t: Date.now() };
          own = true;
          s.xp += 100;
          G.coin(60);
        } else if (!m && !s.own[id]) {
          s.own[id] = { t: Date.now() };
        }
        if (!m || l.length > m) G.quest("s");
        G.save();
        const v = await loot(
          own
            ? {
                title: "Mastered",
                sub: `Every question on floor ${t.no} is right. The card turns gold.`,
                rank: G.rank() !== rk && G.rank(),
                card: id,
                gold: 1,
                stars: 3,
                isNew: 1,
                gains: [
                  ["xp", "+100 XP"],
                  ["coin", "+" + (60 + res.coins)],
                ],
                miss: res.miss,
                lv: l0,
                btns: [["out", "Back to the tower", ""]],
              }
            : {
                title: m ? `${m} to go` : "Still yours",
                sub: `${res.right} of ${res.of} right.${m ? " The ones you missed or guessed come round again." : ""}`,
                pic: "mon:" + id,
                gains: [["coin", "+" + res.coins], ...(res.best > 2 ? [["fire", res.best + " in a row"]] : [])],
                miss: res.miss,
                lv: l0,
                btns: m
                  ? [
                      ["more", "Next wave", ""],
                      ["out", "Stop here", "g"],
                    ]
                  : [["out", "Back to the tower", ""]],
              },
          run,
        );
        return v === "more" ? () => hunt(id) : null;
      },
    });
  }
  /* ten questions from somewhere */
  function drill(title, qs, back, o = {}) {
    const L = qs.slice(0, o.n || 10);
    horde({
      title,
      kick: o.kick || "Training",
      sub: `${L.length} questions`,
      zone: o.zone || L[0]?.d || "d1",
      items: L.map((q) => ({ q })),
      back,
      empty: o.empty,
      quest: "m",
      end: async (r, run) => {
        const v = await loot(
          {
            title: r.right / r.of >= 0.8 ? "Strong round" : "Good practice",
            sub: `${r.right} of ${r.of} right.`,
            pic: "who:adam",
            gains: [["coin", "+" + r.coins], ...(r.best > 2 ? [["fire", r.best + " in a row"]] : [])],
            miss: r.miss,
            btns: [...(o.more ? [["more", "Ten more", ""]] : []), ["out", "Done", o.more ? "g" : ""]],
          },
          run,
        );
        return v === "more" ? o.more : null;
      },
    });
  }
  /* one story, four linked questions */
  async function caseFight(id) {
    const c = G.CB.find((x) => x.id === id);
    backTo = "battles";
    const run = await arena(c.d, {
      sd: 60 + G.CB.indexOf(c),
      dark: "#3a2d78",
      on: [0.6, 0.6],
      tall: 220,
      mon: {
        type: "mask",
        hue: ["orange", "teal", "violet", "red"][G.CB.indexOf(c) % 4],
        acc: ["", "many"][G.CB.indexOf(c) % 2],
        x: 414,
        s: 1.25,
        s0: 1.25,
        seed: 4,
      },
      hero: { x: 262, hold: "folder", pose: "read" },
      fx: 340,
    });
    if (!run) return;
    hudE.innerHTML = `<button class="pill ic" data-a="back" aria-label="Leave">${IC.back}</button>`;
    UI.panel({
      head: UI.headr(c.t, "", "Case battle"),
      body: `<p style="font-size:18px">${esc(c.s)}</p><p class="mut">Four linked questions. Get three right to close the case.</p>`,
      foot: btn("ok", "I have read it"),
    });
    await act();
    if (run !== RUN) return;
    UI.shut();
    await FX.enter();
    if (run !== RUN) return;
    const res = await battle({ name: "The case", qs: c.qs, hp: 4, hearts: 3, fixed: 1, need: 3 }, run);
    if (run !== RUN || !res) return;
    const p = Math.round((res.right / 4) * 100),
      s = S(),
      first = !(s.xc[id] >= 75);
    s.xc[id] = Math.max(s.xc[id] || 0, p);
    G.quest("m");
    if (res.win) {
      s.xp += first ? 60 : 15;
      G.coin(first ? 40 : 5);
    }
    G.save();
    if (!res.win) return lost(res, () => caseFight(id), "", "The case");
    const v = await loot(
      {
        title: "Case closed",
        sub: `${res.right} of 4 right.`,
        pic: "who:adam",
        gains: [
          ["xp", `+${first ? 60 : 15} XP`],
          ["coin", `+${(first ? 40 : 5) + res.coins}`],
        ],
        miss: res.miss,
        btns: [["out", "Back to the cases", ""]],
      },
      run,
    );
    if (run === RUN) exitArena();
  }

  /* ---------- leaving ---------- */
  function back() {
    if ($(".loot") || WORLD.mode === "zoom") return;
    /* the camera is already moving */ if (where === "fight") {
      UI.sheet(
        `<h2>Leave this fight?</h2><p>It starts again next time. The answers you gave are kept.</p><button class="b" data-a="shut" data-f>Keep fighting</button><button class="b g" data-a="flee">Leave</button>`,
      );
      return;
    }
    if (where === "level") {
      if (LV?.open) {
        const s = LV.open;
        RUN++;
        LV.run = RUN;
        ACT = null;
        UI.shut();
        LV.busy = 0;
        LV.open = null;
        WORLD.stop();
        const W = WORLD.S;
        W.busy = 0;
        W.pan = 0;
        Object.assign(W.hero, { pose: "stand", hold: "torch", mood: "idle", talk: 0 });
        [W.npc || []].flat().forEach((n) => {
          n.pose = "stand";
          n.talk = 0;
        });
        prompt();
      } else home();
    }
  }
  function flee() {
    UI.clear();
    if (LV) {
      S().at[key()] = LV.sts.length - 1;
      G.save();
      home();
    } else exitArena();
  }
  function log() {
    if (!F) return;
    UI.sheet(
      `<h2>This fight so far</h2>${
        F.log.length
          ? F.log
              .slice()
              .reverse()
              .map(([q, r]) => missed(q, r))
              .join("")
          : "<p>No answers yet.</p>"
      }<button class="b" data-a="shut" data-f>Close</button>`,
    );
  }
  /* something wrong in the background */
  function spot() {
    const q = WORLD.S?.spot;
    if (!q || q.got || !LV) return;
    q.got = 1;
    S().sp[LV.t.id + LV.st] = 1;
    G.coin(10);
    S().xp += 10;
    G.save();
    const [a, b] = ART.SPOT[q.k];
    SFX.combo(5);
    WORLD.burst(q.x, q.y, 18, { k: "star", c: WORLD.CONF, v: 220, s: 5 });
    const d = document.createElement("div");
    d.className = "found";
    d.innerHTML = `<canvas data-pic="spot:${q.k}"></canvas><h3 class="f" style="font-size:23px">Well spotted</h3><b>${esc(a)}</b><p style="margin:0">${esc(b)}</p><div class="kd hot" style="margin:4px 0 0">${IC.coin}+10</div><button class="b s" data-a="gotit">Got it</button>`;
    $("#over").append(d);
    UI.scan();
    $(".b", d).focus({ preventScroll: true });
  }
  EXPOSE(GAME, {
    lesson,
    act,
    answer,
    hud,
    build,
    showTower,
    setCur,
    center,
    call,
    docks,
    floorSheet,
    bossSheet,
    enter,
    go,
    back,
    flee,
    log,
    spot,
    boss,
    review,
    hunt,
    drill,
    horde,
    caseFight,
    arena,
    exitArena,
    loot,
    missed,
    star,
    quick,
    btn,
    match,
    order,
    rowOf,
    opts,
    stemH,
    right,
    ROOM,
    battle,
    /* where the player is, so that a new version of the page can come back to it */
    place() {
      return where === "page" && PAGES.here ? { p: PAGES.here.k, v: PAGES.here.v } : LV ? { f: LV.t.id, st: LV.st } : {};
    },
    next() {
      RUN++;
      ACT = null;
    },
    get run() {
      return RUN;
    },
    get where() {
      return where;
    },
    set where(v) {
      where = v;
    },
    get LV() {
      return LV;
    },
    get F() {
      return F;
    },
    set F(v) {
      F = v;
    },
    set backTo(v) {
      backTo = v;
    },
    fightBar,
  });
}
