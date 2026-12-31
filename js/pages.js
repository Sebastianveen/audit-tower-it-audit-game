"use strict";
/* Missions, Exam and Adam, and everything you open from them. */
const PAGES = {};
{
  const { $, $$, esc, cap, IC, inl, txt } = UI,
    { shuf, DOM, DK } = G,
    pageE = $("#page"),
    tower = $("#tower");
  const S = () => G.S,
    D5 = DK.slice(1);
  let hist = [],
    here = null;
  const COL = {
    f: ["#f28a66", "#b64f5c"],
    d1: ["#e2aa56", "#a5633f"],
    d2: ["#b8405f", "#6b2340"],
    d3: ["#5b9be6", "#3560b0"],
    d4: ["#25909c", "#0f4a5e"],
    d5: ["#7a55cf", "#3f2590"],
  };
  const cs = (d) => `--c1:${COL[d][0]};--c2:${COL[d][1]}`;
  const bar = (l, r, w, c = "") =>
    `<div class="bar"><span>${l}</span><span class="mut">${r}</span><i style="--w:${Math.max(0, Math.min(100, w))}%${c ? `;--c:${c}` : ""}"></i></div>`;
  const big = (a, v, pic, t, s, c1, c2, x = "") =>
    `<button class="big" data-a="${a}" data-v="${v || ""}" style="--c1:${c1};--c2:${c2}"><canvas data-pic="${pic}" ${x}></canvas><span><h3>${t}</h3><p>${s}</p></span></button>`;
  const li = (a, v, ic, t, s, e, c = "#8a5ab0") =>
    `<button class="li" data-a="${a}" data-v="${esc(v || "")}"><span class="ico" style="--c:${c}">${IC[ic] || ic}</span><span><b>${t}</b>${s ? `<span class="mut sm">${s}</span>` : ""}</span><span class="e">${e ?? ""}</span></button>`;
  const tile = (a, v, ic, t, s, e, c1, c2) =>
    `<button class="tile" data-a="${a}" data-v="${v}" style="--c1:${c1};--c2:${c2}">${IC[ic]}<b>${t}</b><span>${s}</span><span class="bst">${e}</span></button>`;
  const back = (l = "Back") => `<button class="back" data-a="pback">${IC.back}${l}</button>`;
  const clock = (s) => {
    s = Math.max(0, s | 0);
    const h = (s / 3600) | 0,
      m = ((s % 3600) / 60) | 0,
      x = s % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0");
  };
  const row = (n) => [0, 1, 2].map((i) => (i < n ? IC.star : IC.star0)).join("");

  /* the scene behind the top of a page */
  function stage(k) {
    const H = Math.round(Math.min(WORLD.H * 0.36, k === "exam" ? 300 : 285));
    pageE.style.setProperty("--top", H + "px");
    WORLD.ST.fix = { x: 0, y: 46, w: WORLD.W, h: H - 30 };
    const wide = { h: 205, w: Math.min(430, WORLD.W * 1.05), fy: 78 };
    if (k === "brief")
      WORLD.scene({
        zk: "d1",
        sd: 3,
        al: 0.16,
        n: 3,
        on: [1, 1, 1],
        sts: [],
        npc: [
          { who: "sarah", x: 470, dir: 1, pose: "point" },
          { who: "daniel", x: 648, dir: -1, pose: "read", hold: "folder" },
        ],
        hero: { x: 560, hold: null, mood: "happy" },
        cam: { x: 560, ...wide },
        fg: 0,
      });
    if (k === "exam") {
      const o = WORLD.bossLook("x");
      WORLD.scene({
        zk: "x",
        sd: 1,
        n: 2,
        on: [1, 1],
        sts: [],
        mon: { type: o.type, hue: o.hue, acc: o.acc, x: 420, s: 1.18, s0: 1.18, seed: 5 },
        hero: { x: 300, mood: "focus", hold: "stamp" },
        cam: { x: 352, h: 215, w: wide.w, fy: 84 },
        fg: 0,
      });
    }
    if (k === "me" || k === "shop")
      WORLD.scene({
        zk: "f",
        sd: 5,
        al: 0.04,
        n: 5,
        on: [1, 1, 1, 1, 1],
        sts: [],
        hero: { x: 912, mood: "happy" },
        cam: { x: 904, ...wide },
      });
    WORLD.mode = "page";
    WORLD.cover(false);
  }
  /* open a page. top pages have a scene, the rest are plain */
  function open(k, v = "", o = {}) {
    if (k === "tower") {
      hist = [];
      here = null;
      WORLD.ST.fix = null;
      pageE.hidden = true;
      GAME.showTower();
      return;
    }
    if (GAME.where !== "page" && !o.back) {
      hist = [];
      here = null;
    }
    if (here && !o.back) hist.push([here.k, here.v, pageE.scrollTop]);
    const top = ["brief", "exam", "me", "shop"].includes(k);
    if (top && k !== "shop" && !o.back) hist = [];
    GAME.next();
    GAME.where = "page";
    GAME.F = null;
    GAME.fightBar();
    UI.shut();
    if (!o.keep) UI.clear();
    $("#cta").className = "off";
    here = { k, v };
    tower.hidden = true;
    pageE.hidden = false;
    if (top) stage(k);
    else {
      pageE.style.setProperty("--top", "66px");
      WORLD.cover(true);
    }
    pageE.classList.toggle("split", k === "shop");
    pageE.innerHTML = `<div class="doc${top ? "" : " full"}">${top && k !== "shop" ? "" : back()}${VIEW[k](v)}</div>`;
    solid();
    UI.scan();
    GAME.hud("page");
    GAME.docks(
      { exam: "exam", result: "exam", me: "me", dex: "me", shop: "me" }[k] ||
        (["notes", "map", "mapdone"].includes(k) ? "" : k === "about" ? "me" : "brief"),
    );
    $("#dock").className = "";
    pageE.scrollTop = o.y || 0;
    INIT[k]?.(v);
  }
  const redo = (v) => {
    const y = pageE.scrollTop,
      h = here;
    here = null;
    open(h.k, v ?? h.v, { back: 1, y, keep: 1 });
  };
  /* the top bar gets a floor of its own once text slides under it */
  const solid = () => {
    $("#hud").classList.remove("scrim");
    $("#hud").classList.toggle("solid", !pageE.hidden && pageE.scrollTop > (parseFloat(getComputedStyle(pageE).paddingTop) || 0) - 64);
  };
  pageE.addEventListener("scroll", solid, { passive: true });
  /* where Back leads when nothing was open before */
  const UP = {
    belts: "brief",
    battles: "brief",
    labs: "brief",
    lab: "labs",
    days: "brief",
    files: "brief",
    file: "files",
    maps: "brief",
    dmap: "maps",
    topics: "brief",
    desk: "brief",
    find: "brief",
    dex: "me",
    shop: "me",
    about: "me",
    result: "exam",
  };
  function goBack() {
    const h = hist.pop() || (here && UP[here.k] ? [UP[here.k], "", 0] : null);
    if (!h) {
      open("tower");
      return;
    }
    here = null;
    open(h[0], h[1], { back: 1, y: h[2] });
  }

  const INIT = {};
  const CASES = () => G.T.filter((t) => t.case);
  const VIEW = {
    /* ---------- missions ---------- */
    brief() {
      const b = S().best,
        bl = G.blind().length,
        wk = G.weak().length;
      return `<h1>Missions</h1><p class="mut">Real audit work, and quick games between floors.</p>
${big("p", "battles", "boss:d5", "Case battles", `One story, four linked questions. ${G.CB.filter((c) => S().xc[c.id] >= 75).length} of ${G.CB.length} closed`, "#a8437f", "#5c1f5e")}
${big("p", "labs", "who:sarah", "Investigations", `Records with something wrong in them. ${G.LB.filter((l) => S().lab[l.id]).length} of ${G.LB.length} done`, "#25909c", "#0f4a5e", 'data-hold="folder" data-pose="read"')}
${big("p", "days", "who:daniel", "Story shifts", `You decide, and you live with the result. ${G.DY.filter((l) => S().sh[l.id]).length} of ${G.DY.length} done`, "#3f6fd0", "#243f8f", 'data-pose="point"')}
<h2>Arcade</h2><div class="grid g3">${tile("rain", "", "rain", "Word rain", "Catch the right word", b.light ? "Best " + b.light : "New", "#e2607a", "#7a2f86")}${tile("p", "belts", "sort", "Sorting belt", "Which is which? 15 sets", Object.keys(G.SORT).filter((k) => b[k]).length + " of 15 played", "#2fae83", "#12694f")}${tile("bridge", "", "steps", "Step bridge", "Five processes in order", b.orders ? `Best ${b.orders} of 5` : "New", "#cc8c1e", "#9a5216")}</div>
<h2>Training</h2>${li("train", "blind", "eye", "Blind spots", "Questions you were sure about, and got wrong", bl || "None", "#d6455c")}${li("train", "weak", "target", "Weak spots", "Everything you missed or guessed last time", wk || "None", "#e08a2a")}${li("train", "quick", "bolt", "Quick ten", "From the floors you have walked", "Start", "#2fae83")}<p style="font-weight:800;margin:20px 0 9px">Ten exam-level questions from one domain</p><div class="five">${D5.map((k) => `<button data-a="train" data-v="${k}" style="${cs(k)}">Domain<b>${k[1]}</b></button>`).join("")}</div>
<h2>Look things up</h2>${li("p", "find", "find", "Search", "Every word and every floor in one place", "Open")}${li("p", "files", "pen", "Case files", "Read a short case and write what you would report", CASES().filter((t) => S().cs[t.id]?.d).length + " of " + CASES().length)}${li("p", "maps", "map", "Domain maps", "See how everything connects", "Open")}${li("p", "topics", "book", "The 60 exam topics", "The whole exam in our own words, and how strong you are in each part", "Open")}${li("p", "desk", "cal", "Study desk", "Mistake notebook and scores from other question banks", "Open")}${li("tutor", "", "chat", "Ask an AI", "Writes your question for you, ready to paste into any AI assistant", "Write")}`;
    },
    belts() {
      const b = S().best;
      return `<h1>Sorting belt</h1><p class="mut">Boxes come down the belt. Send each one to the right place before it reaches Adam. These are pairs of ideas that are easy to mix up.</p><div class="grid">${Object.entries(
        G.SORT,
      )
        .map(([k, g], i) => {
          const c = [
              ["#2fae83", "#12694f"],
              ["#4a7fe0", "#2a469c"],
              ["#8a5fe0", "#4a2a9c"],
              ["#e2694a", "#9c3320"],
              ["#1f9fb0", "#0f5568"],
            ][i % 5],
            n = Math.min(12, g.items.length);
          return tile("belt", k, b[k] === n ? "star" : "sort", esc(g.name), esc(g.sub), b[k] ? `Best ${b[k]} of ${n}` : "New", ...c);
        })
        .join("")}</div>`;
    },
    find() {
      return `<h1>Search</h1><label class="fd">Any word or topic<input id="find" type="search" placeholder="Try: residual risk" autocomplete="off"></label><div id="hits"><p class="mut">Type two letters or more. You get the meaning, and the floors that explain it.</p></div>`;
    },
    shop(v) {
      v = v || "suit";
      const s = S();
      return `<div class="tabs" role="tablist">${[
        ["suit", "Jackets"],
        ["hat", "Hats"],
        ["pet", "Company"],
        ["tool", "Tools"],
      ]
        .map(([k, n]) => `<button role="tab" aria-selected="${k === v}" data-a="shoptab" data-v="${k}">${n}</button>`)
        .join("")}</div>${
        v === "tool"
          ? Object.entries(G.TOOLS)
              .map(
                ([k, [n, d, p]]) =>
                  `<div class="li"><span class="ico" style="background:var(--card2)">${IC["t" + k]}</span><span><b>${n}: ${s.tl[k] || 0}</b><span class="mut sm">${d}</span></span><button class="b s y" style="width:auto" data-a="buy" data-v="${k}" aria-label="Buy one ${n} for ${p} coins">${IC.coin}${p}</button></div>`,
              )
              .join("")
          : `<div class="shop">${G.SHOP[v]
              .map(([id, nm, p]) => {
                const on = (s.wear[v] || (v === "suit" ? "coral" : "")) === id,
                  has = !p || s.have[v + id];
                return `<button class="it${on ? " on" : ""}" data-a="wear" data-v="${v}|${id}">${id || v !== "pet" ? `<canvas data-pic="${v === "pet" ? "pet:" + id : "who:adam:solo"}" ${v === "suit" ? `data-suit="${id}"` : v === "hat" ? `data-hat="${id}"` : ""}></canvas>` : `<i class="none">${IC.x}</i>`}${nm}<span>${on ? "Wearing" : has ? "Yours" : IC.coin + p}</span></button>`;
              })
              .join("")}</div>`
      }<p class="mut sm" style="margin-top:18px">You earn coins on every floor, in every fight, and from Today's chest. Nothing here costs real money.</p>`;
    },
    battles() {
      return `<h1>Case battles</h1><p class="mut">The hardest training in the tower. One company, one story, four questions that belong together. Three right answers close the case.</p>${G.CB.map((c) => li("casex", c.id, "folk", esc(c.t), DOM[c.d][0], S().xc[c.id] != null ? (S().xc[c.id] >= 75 ? "Closed " : "Open ") + S().xc[c.id] + "%" : "New", COL[c.d][0])).join("")}`;
    },
    labs() {
      return `<h1>Investigations</h1><p class="mut">You get the records, as in a real audit. Stamp what is wrong, decide what to do, and write the finding.</p>${D5.map(
        (k) =>
          `<h2>${DOM[k][0]}</h2>${G.LB.filter((l) => l.d === k)
            .map((l) =>
              li(
                "p",
                "lab:" + l.id,
                "find",
                esc(l.t),
                esc(G.EC.find((e) => e.c === l.e)?.n || ""),
                S().lab[l.id] ? S().lab[l.id].p + "%" : "New",
                COL[k][0],
              ),
            )
            .join("")}`,
      ).join("")}`;
    },
    lab(id) {
      return `<div id="lab"></div>`;
    },
    days() {
      return `<h1>Story shifts</h1><p class="mut">Eight decisions and no perfect information. You see what each choice leads to.</p>${G.DY.map((d) => big("day", d.id, "who:" + { d1: "daniel", d2: "helen", d3: "lucas", d4: "omar", d5: "marcus" }[d.d], esc(d.t), `${DOM[d.d][0]}. ${S().sh[d.id] ? "Best " + S().sh[d.id].p + "%" : "New"}`, ...COL[d.d])).join("")}`;
    },
    files() {
      return `<h1>Case files</h1><p class="mut">Read what happened at Duskmere Finance, write what you would say as the auditor, then compare.</p>${CASES()
        .map((t) => li("p", "file:" + t.id, "pen", esc(t.case.title), esc(t.title), S().cs[t.id]?.d ? "Solved" : "Open", COL[t.d][0]))
        .join("")}`;
    },
    file(id) {
      const t = G.TX[id],
        c = t.case,
        me = S().cs[id] || {};
      return `<h1>${esc(c.title)}</h1><div style="margin-top:12px">${txt(c.text)}</div><h2>Your task</h2><ol>${c.tasks.map((x) => `<li>${inl(x)}</li>`).join("")}</ol><label class="fd">What would you say?<textarea id="ca" data-v="${id}" rows="6" placeholder="Short notes are fine. Try before you look.">${esc(me.x || "")}</textarea></label><button class="b" data-a="mark" data-v="${id}">Let an AI check my answer</button><div id="cm" class="ans" aria-live="polite"></div><details style="margin-top:10px"><summary>Show the model answer</summary><ol>${c.answer.map((x) => `<li>${inl(x)}</li>`).join("")}</ol></details><div style="padding-top:20px"><button class="b y" data-a="solved" data-v="${id}">${me.d ? "Done" : "Mark as solved, +15 coins"}</button></div>`;
    },
    /* ---------- exam ---------- */
    exam() {
      const r = S().run,
        rd = Math.round(G.readiness() * 100),
        c = S().cal,
        pc = (a) => (a[1] ? Math.round((a[0] / a[1]) * 100) : null),
        s = pc(c.s),
        u = pc(c.u),
        av = S().pace[1] ? Math.round(S().pace[0] / S().pace[1]) : 0;
      return `<h1>The roof</h1><p class="mut">Mock exams. No tools, no hearts, no answers until the end.</p>
${r ? `<div class="big" style="--c1:#cc8c1e;--c2:#9a5216;grid-template-columns:minmax(0,1fr)"><span><h3>You have a paused exam</h3><p>${r.ans.filter((a) => a != null).length} of ${r.ids.length} answered, ${clock(r.left)} left.</p></span><button class="b" data-a="resume">Carry on</button></div>` : ""}
${big("mock", "30", "boss:x", "Short mock", "30 questions in 48 minutes, in the real mix of domains", "#7a55cf", "#3f2590")}${big("mock", "150", "boss:x", "Full mock", "150 questions in 4 hours, like the real day. You can pause it", "#e2553b", "#8f2440")}
${li("mock", "check", "cal", "Weekly check", "Up to 40 timed questions from floors you have done. Past mistakes come first", "Start", "#2fae83")}
<h2>How ready are you?</h2><div class="stat"><div><b>${rd}%</b>of the exam-level material answered right</div><div><b>${s == null ? "–" : s + "%"}</b>right when you say "I'm sure"</div><div><b>${u == null ? "–" : u + "%"}</b>right when you say "Not sure"</div><div><b>${av ? av + " s" : "–"}</b>per exam-level question. The exam allows 96</div></div>${s != null && c.s[1] >= 20 ? `<p>${s >= 85 ? "When you are sure, you can trust yourself. That is worth a lot in the exam." : s >= 70 ? "You are sure a little too often. Read the last option before you decide." : "You are often sure and wrong. Slow down on the key word: FIRST, BEST, MOST."}</p>` : ""}
${D5.map((k) => bar(`${DOM[k][0]}<br><span class="mut sm">${DOM[k][1]}% of the exam</span>`, Math.round(G.ready_(k) * 100) + "%", G.ready_(k) * 100, `linear-gradient(${COL[k][0]},${COL[k][1]})`)).join("")}
<h2>When should I book?</h2><p class="mut">When all of these are done, you have covered the whole outline and shown it twice under exam time.</p>${G.goals()
        .map(([l, a, b]) => bar(l, a >= b ? "Done" : a + " of " + b, (a / b) * 100))
        .join("")}
<h2>Your results</h2>${
        S().mocks.length
          ? S()
              .mocks.slice()
              .reverse()
              .map(
                (m) =>
                  `<div class="li"><span class="ico" style="--c:${m.p >= 75 ? "#2fae83" : "#e08a2a"}">${IC.exam}</span><span><b>${m.p}% right</b><span class="mut sm">${m.n} questions, ${new Date(m.t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}</span></span><span class="e">${m.p >= 75 ? "On target" : "Aim for 75%"}</span></div>`,
              )
              .join("")
          : `<p>No mock exams yet. Try a short one after you finish Domain 1, just to feel the pace.</p>`
      }
<p class="mut sm" style="margin-top:22px">The real exam needs 450 on a scale from 200 to 800, which is not a percentage. So the tower shows your percentage and a 75% practice target, not a predicted score. All questions were written for this game. None is from the real exam. CISA is a trademark of ISACA, which has no part in this game and has not checked it.</p>`;
    },
    /* ---------- Adam ---------- */
    me() {
      const s = S(),
        l = G.LEVEL(s.xp),
        a = G.LX(l),
        b = G.LX(l + 1),
        ld = s.exam ? G.day(new Date(s.exam + "T00:00")) - G.day() : null,
        rem = G.T.reduce((q, t) => q + Math.max(0, 2 - G.stars(t.id)), 0) + DK.filter((k) => !(s.boss[k] >= 70)).length,
        need = ld > 21 ? Math.ceil(rem / (ld - 21)) : 0;
      return `<h1>${G.rank()}</h1>${bar("Level " + l, `${s.xp - a} of ${b - a} XP to level ${l + 1}`, ((s.xp - a) / (b - a)) * 100, "linear-gradient(#ffe07d,#e0a32a)")}
<div class="stat"><div><b>${G.totalStars()}</b>of ${G.T.length * 3} stars</div><div><b>${Object.keys(s.q).length}</b>questions tried</div><div><b>${G.streak()}</b>days in a row</div><div><b>${ld != null && ld >= 0 ? ld : "–"}</b>days to the exam</div></div>
${need ? `<p>To finish three weeks before your exam, clear about <b>${need} floor level${need > 1 ? "s" : ""} a day</b>.</p>` : ""}
${big("p", "shop", "who:adam:solo", "Shop", `Jackets, hats, company for the night shift, and tools for fights. You have ${s.coins} coins`, "#cc8c1e", "#a04a18", 'data-pose="cheer" data-mood="happy"')}
<h2>Risk cards</h2><p class="mut">Beat a Risk to win its card. Every card holds the one thing to remember.</p><div class="dex">${
        G.T.filter((t) => G.stars(t.id))
          .slice(-6)
          .reverse()
          .map(mini)
          .join("") || ""
      }</div><button class="b g" style="margin-top:12px" data-a="p" data-v="dex">All ${G.T.length} cards, ${G.T.filter((t) => G.stars(t.id)).length} won</button>
<h2>Settings</h2><label class="fd">My exam date<input id="exam" type="date" value="${esc(s.exam)}"></label><label class="fd">Hours I study a day<select id="hrs">${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${s.hrs == n ? "selected" : ""}>${n} hour${n > 1 ? "s" : ""}, about ${n * 2} floor levels</option>`).join("")}</select></label>
<button class="li" data-a="sound2"><span class="ico" style="--c:#8a5ab0">${s.sound ? IC.son : IC.soff}</span><span><b>Sound effects</b></span><span class="e">${s.sound ? "On" : "Off"}</span></button><button class="li" data-a="music"><span class="ico" style="--c:#8a5ab0">${IC.mus}</span><span><b>Music</b><span class="mut sm">A soft loop while you play</span></span><span class="e">${s.music ? "On" : "Off"}</span></button><button class="li" data-a="intro"><span class="ico" style="--c:#8a5ab0">${IC.tower}</span><span><b>See the opening again</b></span><span class="e">Play</span></button><button class="li" data-a="ask"><span class="ico" style="--c:#d6455c">${IC.x}</span><span><b>Start over</b><span class="mut sm">Clears all your progress</span></span><span class="e">Reset</span></button>
<h2>Keep your progress</h2><p class="mut">${G.lost() ? "<b>This browser does not keep anything, perhaps because this is a private window.</b> Save a copy before you close it." : "The game saves by itself, in this browser on this device. Nobody else can see it."} If you clear the browser or change your phone, you need a copy.</p>${li("copy", "", "down", "Save a copy to a file", G.copied() == null ? "You have no copy yet" : G.copied() < 1 ? "Last copy: today" : `Last copy: ${G.copied()} day${G.copied() > 1 ? "s" : ""} ago`, "Save", "#2fae83")}${li("paste", "", "up", "Load a copy", "Also brings your progress to another phone or laptop", "Choose", "#3f6fd0")}${KEEP.canInstall() ? li("home", "", "phone", "Put the game on your Home Screen", "It opens like an app, and plays without internet", "Show me", "#cc8c1e") : ""}
<h2>About</h2>${li("p", "about", "info", "About this game", "Free and open source. No account, no ads, no tracking", "Read")}`;
    },
    about() {
      const src = KEEP.source();
      return `<h1>About Audit Tower</h1><p>A free game for people who want to learn how computer systems are audited. It follows the five domains of the CISA exam, from zero to exam level.</p>
<h2>Your data</h2><p>There is no account, no advertising and no tracking. Your progress and your notes stay in this browser. The game sends them to nobody, and it loads nothing from other websites.</p>
<h2>Not from ISACA</h2><p>CISA, ISACA, COBIT and ITAF are trademarks of ISACA. ISACA did not make, check, sponsor or approve this game. The names are only used to say which exam the game helps you to prepare for. The official rules, dates and materials are on isaca.org.</p><p>All questions, stories, pictures and sounds were made for this game. None of the questions comes from the real exam.</p>
<h2>What it can and cannot do</h2><p>This is practice, not professional advice. The game was made using AI, so expect issues: some things can be wrong or unclear. A good score here does not promise that you pass the exam. Check important facts in the official sources.</p><p>All companies and people in the stories are invented. Other product and company names belong to their owners. They are only named to explain something.</p>
<h2>Open source</h2><p>You may use, change and share this game under the MIT licence. The fonts are Lilita One (here in a smaller version called Tower Display), Nunito and Patrick Hand, under the SIL Open Font License.</p>${src ? `<a class="b g" href="${src}" target="_blank" rel="noopener">See the code on GitHub</a>` : ""}<button class="b" style="margin-top:12px" data-a="pback">Back</button>`;
    },
    dex() {
      return `<h1>Risk cards</h1><p class="mut">One card for each floor. Say what beats it before you open the card.</p>${DK.map((k) => `<h2>${DOM[k][0]}</h2><div class="dex">${G.zone(k).map(mini).join("")}</div>`).join("")}`;
    },
    /* ---------- maps, notes, topics, desk ---------- */
    maps() {
      return `<h1>How it all connects</h1><p class="mut">The five domains are one story. Pick a part and follow it.</p>${DK.map((k) => li("p", "dmap:" + k, "map", DOM[k][0], G.MP.story[k].map((x) => x[0]).join(", "), "Open", COL[k][0])).join("")}<h2>The whole exam in five lines</h2><div class="ch" style="pointer-events:none">${[
        ["Audit", "You plan by risk, test, and report what is true."],
        ["Govern", "Leaders set direction, rules and risk limits."],
        ["Build", "New systems are justified, controlled and tested."],
        ["Run", "Systems are kept working, and come back after trouble."],
        ["Protect", "Only the right people can see or change the data."],
      ]
        .map((x) => `<button tabindex="-1"><span><b>${x[0]}</b>${x[1]}</span></button>`)
        .join("")}</div><p>Everything you audit in Domain 1 is found in Domains 2 to 5. That is why the exam mixes them.</p>`;
    },
    dmap(d) {
      return `<h1>${DOM[d][0]}</h1><p class="mut">Follow the chain from top to bottom. Tap a step to open its floor.</p><div class="ch">${G.MP.story[d].map(([n, w, f]) => `<button data-a="floor" data-v="${f}"><span><b>${esc(n)}</b>${esc(w)}</span></button>`).join("")}</div><h2>Where it touches other domains</h2>${G.zone(
        d,
      )
        .flatMap((t) =>
          links(t.id)
            .filter(([f]) => G.TX[f].d !== d)
            .map(([f, w]) =>
              li("floor", f, "map", esc(t.title), esc(w), G.TX[f].d === "f" ? "Basics" : "Domain " + G.TX[f].d[1], COL[G.TX[f].d][0]),
            ),
        )
        .join("")}<h2>Memory maps</h2>${G.zone(d)
        .map((t) => li("map", t.id, "pen", esc(t.title), "", S().map[t.id] ? S().map[t.id].p + "%" : "New", COL[d][0]))
        .join("")}`;
    },
    map(id) {
      const t = G.TX[id],
        B = branches(t);
      return `<h1>Memory map</h1><p class="mut">Say out loud what belongs on each branch. Then tap the bubbles to check, and be honest about what you knew.</p><div class="mm"><div class="c">${esc(t.title)}</div>${B.map((b, i) => `<div class="br" data-i="${i}" style="--k:${["#ff5d3f", "#12a07a", "#d9901f", "#6a5ce0", "#cf4590", "#2b8fc0", "#7a8a1f"][i % 7]}"><div class="n">${esc(b.h)}</div><div class="lfs">${b.b.map((x) => `<button class="lf${b.lg ? " lg" : ""}" data-a="leaf" data-v="${esc(x)}" data-t="${esc(x)}">${b.lg ? "Main idea" : esc(mask(x))}</button>`).join("")}</div><div class="r2"><button class="op" data-a="know" data-y="0" aria-pressed="false">Not yet</button><button class="op" data-a="know" data-y="1" aria-pressed="false">I knew it</button></div></div>`).join("")}</div><button class="b" id="ms" data-a="mapsave" data-v="${id}" disabled>Rate every branch first</button><h2>This floor connects to</h2>${links(
        id,
      )
        .map(([f, w]) => li("floor", f, "map", esc(G.TX[f].title), esc(w), "Floor " + G.TX[f].no, COL[G.TX[f].d][0]))
        .join("")}`;
    },
    notes(id) {
      const t = G.TX[id],
        r = G.RK[id],
        L = "ABCD";
      return `<h1>${esc(t.title)}</h1><p class="mut">${esc(t.why)}</p>${UI.picture(r.pic)}${t.body.map(([h], i) => `<h2>${esc(h)}</h2>${GAME.lesson(t, "b" + i)}`).join("")}<h2>Words</h2>${t.terms
        .map(([a, b]) => {
          const p = G.PL.w[a.toLowerCase()];
          return `<p><b>${esc(a)}</b>: ${esc(p ? p[0] : b)}${p ? ` <span class="mut">In exam words: ${esc(b)}</span>` : ""}</p>`;
        })
        .join(
          "",
        )}<h2>Exam traps</h2>${[r.trick, ...(t.traps || [])].map((x) => `<div class="trap">${IC.trap}<span>${inl(x)}</span></div>`).join("")}${(t.deep || []).map(([h], i) => `<h2>${esc(h)}</h2>${GAME.lesson(t, "d" + i)}`).join("")}${t.tests ? `<h2>How an auditor checks this</h2><ul>${t.tests.map((x) => `<li>${inl(x)}</li>`).join("")}</ul>` : ""}${(t.walk || []).map((w) => `<h2>Worked question</h2><div class="scn">${esc(w.s || "")}<p style="margin:8px 0 0"><b>${esc(w.q)}</b></p></div>${w.o.map((o, i) => `<p>${L[i]}. ${esc(o)}</p>`).join("")}<details><summary>Show how to solve it</summary><ol>${w.steps.map((x) => `<li>${inl(x)}</li>`).join("")}</ol><p><b>Answer: ${L[w.a]}.</b> ${esc(w.rule || "")}</p></details>`).join("")}${t.case ? `<h2>Case: ${esc(t.case.title)}</h2>${txt(t.case.text)}<button class="b g" data-a="p" data-v="file:${id}">Open this case file</button>` : ""}<div class="col" style="padding-top:24px"><button class="b" data-a="floor" data-v="${id}">Go to this floor</button><button class="b g" data-a="tutor" data-v="${id}">Ask an AI about this</button></div>`;
    },
    topics() {
      const l = G.EC.map(topL),
        n = (x) => l.filter((y) => y === x).length;
      return `<h1>The 60 exam topics</h1><p class="mut">The list follows the public outline of the CISA exam, in our own words. A topic is strong when its floors are beaten at exam level and you get at least 80% right.</p><div class="stat"><div><b>${n("Strong")}</b>strong</div><div><b>${n("Learning")}</b>learning</div><div><b>${n("Weak")}</b>weak</div></div>${D5.map(
        (k) =>
          `<h2>${DOM[k][0]}</h2>${G.EC.map((e, i) => [e, i])
            .filter(([e]) => "d" + e.c[0] === k)
            .map(([e, i]) =>
              li(
                "topic",
                e.c,
                `<span style="font:400 18px var(--f)">${i + 1}</span>`,
                esc(e.n),
                "",
                l[i],
                { Strong: "#2fae83", Weak: "#d6455c", Learning: "#e0a32a", New: "#a08fb0" }[l[i]],
              ),
            )
            .join("")}`,
      ).join(
        "",
      )}<h2>New technology</h2><p class="mut">AI has no topic of its own, but you should be able to judge its risks.</p>${["d1h", "d5m", "d5t"].map((f) => li("floor", f, "bolt", esc(G.TX[f].title), "", "Floor " + G.TX[f].no, COL[G.TX[f].d][0])).join("")}`;
    },
    desk() {
      const sc = D5.map((k) => [k, qae(k)]),
        w = sc.filter((x) => x[1] != null).sort((a, b) => a[1] - b[1])[0];
      return `<h1>Study desk</h1><p class="mut">Your own notes, and scores from other question banks.</p><h2>Mistake notebook</h2><p class="mut">Write the idea in your own words, not the question itself. It comes back with the returning Risks.</p><label class="fd">What did you get wrong?<input id="na" maxlength="140" placeholder="RTO and RPO mixed up" value="${esc(draft("na"))}"></label><label class="fd">What is right, in your words?<textarea id="nb" rows="3" maxlength="600" placeholder="RPO is how much data I can lose. RTO is how fast I must recover.">${esc(draft("nb"))}</textarea></label><button class="b" data-a="addn">Save note</button>${alive(
        S().nt,
      )
        .map(
          ([i, e]) =>
            `<div class="li"><span class="ico" style="--c:#ff8f6a">${IC.pen}</span><span><b>${esc(e.a)}</b><span class="mut sm">${esc(e.b)}</span></span><button class="lk" data-a="deln" data-v="${i}">Remove</button></div>`,
        )
        .join("")}
<h2>Scores from another question bank</h2><p class="mut">Optional. Use it if you also practise with another question bank.${w ? ` Your weakest there is ${DOM[w[0]][0]}, at ${w[1]}%.` : ""}</p><label class="fd">Domain<select id="qd">${D5.map((k) => `<option value="${k}">${DOM[k][0]}</option>`).join("")}</select></label><div class="r2"><label class="fd">Questions done<input id="qn" type="number" inputmode="numeric" min="1"></label><label class="fd">Correct<input id="qr" type="number" inputmode="numeric" min="0"></label></div><button class="b y" data-a="addq">Save score</button>${alive(
        S().qae,
      )
        .slice(0, 12)
        .map(
          ([i, e]) =>
            `<div class="li"><span class="ico" style="--c:${COL[e.d][0]}">${IC.exam}</span><span><b>${Math.round((e.r / e.n) * 100)}%</b><span class="mut sm">${DOM[e.d][0]}, ${e.r} of ${e.n}</span></span><button class="lk" data-a="delq" data-v="${i}">Remove</button></div>`,
        )
        .join("")}`;
    },
  };
  const mini = (t) => {
    const n = G.stars(t.id),
      z = ART.Z[t.d],
      r = G.RK[t.id];
    return `<button class="mcs${n === 3 ? " gold" : ""}${n ? "" : " un"}" style="--z1:${z.wall[0]};--z2:${z.wall[1]}" data-a="card" data-v="${t.id}" aria-label="${n ? esc(r.n) : "Not won yet"}"><canvas data-pic="${n ? "mon" : "shade"}:${t.id}" data-still="1"></canvas><span>${n ? esc(r.n) : "Floor " + t.no}</span></button>`;
  };
  const links = (id) => [
    ...(G.MP.links[id] || []),
    ...Object.entries(G.MP.links).flatMap(([f, a]) =>
      a.filter((x) => x[0] === id && !(G.MP.links[id] || []).some((y) => y[0] === f)).map((x) => [f, x[1]]),
    ),
  ];
  const mask = (x) => x[0].toUpperCase() + " " + "· ".repeat(Math.min(8, Math.max(2, x.length - 1))).trim();
  const nrm = (x) =>
      x
        .toLowerCase()
        .replace(/\(.*?\)/g, "")
        .replace(/[^a-z0-9]/g, ""),
    ini = (w) =>
      w
        .split(/[\s-]+/)
        .filter((x) => !/^(of|and|the|to|a)$/i.test(x))
        .map((x) => x[0])
        .join("")
        .toLowerCase();
  function branches(t) {
    return t.body.map(([h, ps]) => {
      const s = JSON.stringify(ps),
        lo = s.toLowerCase(),
        b = [...new Set([...s.matchAll(/\*\*([^*]{2,40})\*\*/g)].map((m) => m[1]))],
        l = b.map((x) => x.toLowerCase());
      t.terms.forEach(([w]) => {
        if (lo.includes(w.toLowerCase()) && !l.includes(w.toLowerCase())) b.push(w);
      });
      const seen = new Set([nrm(h), ini(h.replace(/\(.*?\)/g, ""))]),
        u = b.filter((x) => {
          const k = [nrm(x), ini(x.replace(/\(.*?\)/g, "").trim())],
            q = /\(([^)]+)\)/.exec(x);
          if (seen.has(k[0]) || (q && seen.has(nrm(q[1])))) return 0;
          seen.add(k[0]);
          if (k[1].length > 2) seen.add(k[1]);
          return 1;
        });
      if (u.length) b.splice(0, b.length, ...u);
      if (!b.length) {
        const p = String(Array.isArray(ps) ? ps.flat().join("\n") : ps)
          .split("\n")
          .filter((x) => x.trim() && x[0] !== "|")
          .slice(0, 3)
          .map((x) => x.replace(/^(- |\d+\.\s)/, "").split(/(?<=[.:?!])\s/)[0]);
        return { h, b: p, lg: 1 };
      }
      return { h, b: b.slice(0, 10) };
    });
  }
  const alive = (o) =>
    Object.entries(o)
      .filter((e) => !e[1].x)
      .sort((a, b) => b[1].t - a[1].t);
  const qae = (k) => {
    const l = alive(S().qae)
        .map((e) => e[1])
        .filter((e) => e.d === k)
        .slice(0, 3),
      n = l.reduce((a, e) => a + e.n, 0);
    return n ? Math.round((l.reduce((a, e) => a + e.r, 0) / n) * 100) : null;
  };
  /* unsent text in small forms survives a reload */
  const draft = (k) => {
      try {
        return localStorage.getItem("audittower.d." + k) || "";
      } catch (e) {
        return "";
      }
    },
    setDraft = (k, v) => {
      try {
        v ? localStorage.setItem("audittower.d." + k, v) : localStorage.removeItem("audittower.d." + k);
      } catch (e) {}
    };

  /* some floors teach several topics, so these words pick the questions that belong to each one */
  const TK2 = {
    "1B1": /scope|project|schedul|budget|resourc|plan|supervis|deadline|team/,
    "1B2": /sampl|substantive|complian|confidence|tolerable|population|test/,
    "1B3": /evidence|interview|observ|inquir|reperform|document|confirm|statement|walkthrough/,
    "1B4": /analytic|caat|software|continuous|data|script|snapshot|hook|scarf|facility|\bai\b/,
    "1B5": /report|finding|communicat|follow|meeting|opinion|recommend|management/,
    "1B6": /quality|peer|improve|external assess|supervis|review/,
    "2A1": /law|legal|regulat|privacy|standard|framework|certif|complian/,
    "2A3": /polic|procedure|guideline|standard|exception|baseline/,
    "2A4": /architect|blueprint|redundan|togaf|zachman|target|current state/,
    "2A5": /risk|loss|appetite|toleran/,
    "2A6": /privacy|personal|consent|customer|purpose|processor|controller|retention|breach/,
    "2A7": /classif|owner|custodian|steward|lake|label|quality|retention|data/,
    "2B1": /staff|employee|hir|leav|train|licen|capacity|budget|resource|skill|vacation|person/,
    "2B2": /vendor|supplier|provider|contract|outsourc|audit clause|third|escrow|subcontract/,
    "2B3": /kpi|kri|measure|indicator|scorecard|maturity|benchmark|performance|report|expectancy|chargeback/,
    "2B4": /quality|iso|kaizen|defect|improve|tqm|assurance/,
    "3A1": /project|scope|sponsor|critical|pert|gantt|schedule|steering|stage|risk/,
    "3A3": /agile|scrum|sprint|waterfall|prototyp|devops|devsecops|method|component|api|microserv|rapid|v-model|function point|object/,
    "3A4": /control|input|check|total|valid|diagram|approval|log/,
    "3B1": /test|defect|accept|regress|accredit|certif/,
    "3B2": /release|config|version|baseline|library|rollback|deploy|code|production/,
    "3B3": /conver|migrat|changeover|cutover|parallel|phased|pilot|deploy|hardware|infrastruct|supplier|proof|total/,
    "3B4": /post-?(implementation|project)|review|benefit|lesson|clos/,
    "4A1": /./,
    "4A2": /asset|inventor|licen|dispos|owner|life|support|software|maint/,
    "4A3": /job|schedul|batch|automat|script|robot|operator|overnight|night/,
    "4A4": /interface|transfer|receiv|sent|sending|file|between|reconcil|feed/,
    "4A5":
      /shadow|spreadsheet|end-user|end user|unapproved|department|macro|low-code|cloud tool|own tool|cloud service|own small|formula|cloud storage/,
    "4A6": /availab|capacit|utilis|uptime|downtime|load|redundan|perform|fail/,
    "4A7": /incident|problem|help desk|service desk|ticket|escalat|cause|known error|workaround/,
    "4A9": /\blogs?\b|logging|logged|record|retain|tamper|time/,
    "4A10": /service level|sla|ola|agreement|target|provider|penalt|underpin|service/,
    "4A11": /database|\bdba\b|normalis|table|\bsql\b|query|transaction|referential|dictionary|lock|\bkey\b|record/,
    "4B1": /impact|\brto\b|\brpo\b|critical|tolerable|recovery (time|point)|priorit|downtime|\bbia\b/,
    "4B2": /resilien|failover|cluster|redundan|load|raid|rout|mirror|single point|line|alternat|satellite|mobile/,
    "4B3": /backup|restor|tape|offsite|vault|journal|mirror|increment|differential|raid|copy|copies/,
    "4B4": /continuity|bcp|team|people|call tree|spokes|communicat|manual|pandemic|plan|test/,
    "4B5": /disaster|\bdr\b|site|recover|test|declare/,
    "5A1": /framework|standard|polic|iso|nist|program|board|senior|complian|information|integrity|confidential/,
    "5A2": /door|badge|fire|smoke|sprinkler|power|ups|water|room|guard|lock|humid|temperature|visitor|gas|camera|physical/,
    "5A4": /firewall|network|vpn|wireless|wi-fi|intrusion|segment|endpoint|proxy|subnet|traffic|boot|usb|device/,
    "5A5": /dlp|loss prevention|leak|leav|sent|email|upload|usb|classif|copy/,
    "5A6": /encrypt|cipher|symmetric|hash|\bkeys?\b|crypt|tls/,
    "5A7": /certificate|authority|pki|sign|public key|revoc|registration|root/,
    "5A8": /cloud|virtual|hypervisor|container|saas|iaas|paas|provider|serverless|tenant/,
    "5A9": /mobile|phone|wireless|wi-fi|iot|sensor|bluetooth|device|byod|nfc|camera|tablet|laptop/,
    "5B1": /aware|train|staff|phish|behaviou?r|learn|employee/,
    "5B2": /attack|malware|virus|worm|phish|inject|spoof|denial|trojan|ransom|social|password|hidden|bomb/,
    "5B3": /penetration|scan|test|vulnerab|red team|tester/,
    "5B4": /monitor|siem|alert|\blogs?\b|detect|false (positive|negative)|anomal|signature|honeypot|xdr/,
    "5B5": /incident|contain|respon|eradicat|lesson|breach|recover|patch|ransom/,
    "5B6": /evidence|forensic|custody|hash|court|write blocker|image|memory|disk|slack|investigat/,
  };
  const tq = {};
  function topQ(e) {
    if (tq[e.c]) return tq[e.c];
    const x = TK2[e.c],
      q = e.f.flatMap((f) => G.TX[f].qs.filter((q) => !q.z)),
      hit = q.filter((q) => !x || x.test(((q.s || "") + " " + q.q + " " + q.o[q.a]).toLowerCase()));
    return (tq[e.c] = hit.filter((q) => !q.r).length >= 8 ? hit : q);
  }
  const topS = (e) => {
    const q = topQ(e).filter((q) => !q.r),
      d = q.filter((x) => S().q[x.id]),
      ok = d.filter((x) => S().q[x.id].l).length;
    return { n: q.length, d: d.length, ok, lit: e.f.filter((f) => G.stars(f) > 1).length / e.f.length };
  };
  const topL = (e) => {
    const x = topS(e);
    return !x.d ? "New" : x.d >= 8 && x.ok / x.d >= 0.8 && x.lit === 1 ? "Strong" : x.d >= 5 && x.ok / x.d < 0.6 ? "Weak" : "Learning";
  };

  /* ---------- investigations ---------- */
  let CL = null;
  const FN = ["Condition: what is wrong", "Criteria: what should be", "Cause: why it happened", "Effect: why it matters", "Recommendation"];
  INIT.lab = (id) => {
    const l = G.LB.find((x) => x.id === id);
    CL = { l, s: new Set(), done: 0, p: null, o: shuf([0, 1, 2, 3]) };
    labDraw();
  };
  function labDraw() {
    const { l, s, done, p, m } = CL,
      need = l.r.filter((r) => r.x).length;
    $("#lab").innerHTML =
      `<h1>${esc(l.t)}</h1><div class="scn" style="margin-top:12px">${esc(l.b)}</div>${done ? `<h2>${CL.pc}% right</h2><p>There were ${need}. ${CL.pc === 100 ? "You found them all, and nothing else." : "Green rows you judged well. Red rows you did not."}</p>` : `<p class="mut">Tap a row to stamp it.</p>`}
${l.r
  .map((r, i) => {
    const on = s.has(i),
      g = done ? (on === !!r.x ? " good" : " bad") : on ? " s" : "";
    return `<button class="rw${g}" data-a="lrow" data-v="${i}" aria-pressed="${on}"${done ? " disabled" : ""}>${done && r.x ? `<span class="stp">EXCEPTION</span>` : ""}<b>${esc(r.c[0].length < 3 ? l.h[0] + " " + r.c[0] : r.c[0])}</b><span class="gr">${r.c
      .slice(1)
      .map((c, j) => (c === "-" || c === "->" ? "" : `<span><i>${esc(l.h[j + 1])}:</i> ${esc(c)}</span>`))
      .join("")}</span>${done ? `<em>${r.x ? "Problem. " : "Fine. "}${esc(r.w)}</em>` : ""}</button>`;
  })
  .join("")}
${done ? `<div id="lq" style="scroll-margin-top:74px"><h2>What next?</h2><p class="stem">${esc(l.q.q)}</p><div class="ops">${CL.o.map((i, n) => `<button class="op ${p == null ? "" : i === 0 ? "ok" : i === p ? "no" : ""}" data-a="lans" data-v="${i}"${p == null ? "" : " disabled"}><i>${"ABCD"[n]}</i><span><b>${esc(l.q.o[i])}</b>${p == null ? "" : `<em>${esc(l.q.x[i])}</em>`}</span></button>`).join("")}</div></div>` : `<button class="b" style="margin-top:14px" data-a="lcheck">${IC.stamp}Check my work</button>`}
${p != null && done ? `<div id="lf" style="scroll-margin-top:74px"><h2>Write the finding</h2><p class="mut">Real auditors write five parts: condition, criteria, cause, effect and recommendation. Try before you look.</p><label class="fd">Your finding<textarea id="lw" rows="6" placeholder="What is wrong, what should be, why, so what, and what to do">${esc(CL.w ?? draft("lw" + l.id))}</textarea></label>${m ? `${l.f.map((x, i) => `<div class="keep"><b>${FN[i]}</b>${esc(x)}</div>`).join("")}${CL.w ? `<button class="b g" data-a="lmark">Let an AI check mine</button><div id="cm" class="ans" aria-live="polite"></div>` : ""}<button class="b" style="margin-top:14px" data-a="pback">Next investigation</button>` : `<button class="b" data-a="lmodel">Show the model finding</button>`}</div>` : ""}`;
  }
  function labCheck() {
    const { l, s } = CL;
    if (!s.size) {
      UI.toast("Tap a row first");
      return;
    }
    CL.done = 1;
    const ok = l.r.filter((r, i) => s.has(i) === !!r.x).length;
    CL.pc = Math.round((ok / l.r.length) * 100);
    const o = S().lab[l.id],
      first = !o;
    S().lab[l.id] = { p: Math.max(o?.p || 0, CL.pc), t: Date.now() };
    S().xp += Math.round(CL.pc / 2);
    G.coin(first ? 25 : 5);
    G.quest("m");
    G.save();
    if (CL.pc === 100) {
      SFX.win();
      UI.toast(`Perfect. +${first ? 25 : 5} coins`, "coin");
    } else {
      SFX.bad();
      UI.toast(`+${first ? 25 : 5} coins`, "coin");
    }
    labDraw();
    GAME.hud("page");
    pageE.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- story shifts: choices with consequences ---------- */
  async function day(id) {
    const d = G.DY.find((x) => x.id === id),
      who = {
        d1: ["daniel", "emily", "claire"],
        d2: ["helen", "claire", "lucas"],
        d3: ["lucas", "ana", "tom"],
        d4: ["omar", "tom", "claire"],
        d5: ["marcus", "elena", "omar"],
      }[d.d];
    GAME.backTo = "days";
    const run = await GAME.arena(d.d, {
      sd: 50 + d.d.charCodeAt(1),
      on: [1, 1],
      npc: { who: who[0], x: 404, dir: -1 },
      hero: { x: 276, hold: null },
      fx: 340,
    });
    if (!run) return;
    const n = d.s.length,
      F = (GAME.F = {
        name: "Trust",
        hp: 0,
        max: n * 2,
        hearts: 1,
        hMax: 1,
        horde: 0,
        combo: 0,
        best: 0,
        right: 0,
        n: 0,
        of: n,
        coins: 0,
        miss: [],
        log: [],
        fixed: 1,
      });
    GAME.hud("fight");
    const hud = () => {
      $("#bhud").hidden = false;
      $("#bhud").innerHTML =
        `<div></div><div class="foe"><b>Trust and evidence</b><div class="hp"><i class="h" style="--w:${(F.hp / F.max) * 100}%;background:linear-gradient(#7ff0c2,#16a878)"></i></div></div>`;
      const q = $("#qn");
      if (q) q.textContent = `${Math.min(F.n + 1, n)} / ${n}`;
    };
    hud();
    UI.panel({
      head: UI.headr(d.t, "face:" + who[0], "Story shift"),
      body: `<p style="font-size:18px">${esc(d.b)}</p>`,
      foot: GAME.btn("ok", "Start the day"),
    });
    await GAME.act();
    if (run !== GAME.run) return;
    const lg = [];
    for (let i = 0; i < n; i++) {
      F.n = i;
      hud();
      const s = d.s[i],
        or = shuf([0, 1, 2]),
        N = WORLD.S.npc;
      N.who = who[i % 3];
      N.pose = ["stand", "point", "think"][i % 3];
      N.talk = 1;
      WORLD.tw(260, (k) => (N.x = 404 + 80 * (1 - k)));
      const show = (p, still) =>
        UI.panel({
          still,
          head: UI.headr("What do you do?", "face:" + N.who, ART.LOOKS[N.who].name),
          body: `<div class="scn" style="font-size:18px">${esc(s.t)}</div><div class="ops">${or.map((k, j) => `<button class="op ${p == null ? "" : s.o[k][0] === 2 ? "ok" : k === p ? "no" : ""}" data-a="act" data-v="p${k}"${p == null ? "" : " disabled"}><i>${"ABC"[j]}</i><span><b>${esc(s.o[k][1])}</b>${p == null || (k !== p && s.o[k][0] !== 2) ? "" : `<em>${k === p ? "What happened: " : "The stronger choice: "}${esc(s.o[k][2])}</em>`}</span></button>`).join("")}</div>`,
          tone: p == null ? "" : s.o[p][0] === 2 ? "ok" : "no",
          foot:
            p == null
              ? ""
              : `<h3>${[IC.x + "That hurt", IC.warn + "It works, but there was a stronger choice", IC.check + "Strong choice"][s.o[p][0]]}</h3>${GAME.btn("ok", i < n - 1 ? "What happens next?" : "See how it ended")}`,
        });
      show(null);
      const [a, v] = await GAME.act();
      if (run !== GAME.run) return;
      const p = +v.slice(1),
        g = s.o[p][0];
      lg.push(p);
      F.hp += g;
      N.talk = 0;
      N.mood = ["worry", "idle", "happy"][g];
      const h = WORLD.S.hero;
      h.mood = g === 2 ? "happy" : g ? "idle" : "worry";
      g === 2 ? SFX.good() : g ? SFX.tap() : SFX.bad();
      if (g === 2) WORLD.burst(h.x, -96, 8, { k: "star", c: "#ffcf4a", v: 130, s: 4 });
      hud();
      show(p, 1);
      await GAME.act();
      if (run !== GAME.run) return;
      N.mood = "idle";
      h.mood = "idle";
    }
    UI.shut();
    const pc = Math.round((F.hp / F.max) * 100),
      o = S().sh[id];
    S().sh[id] = { p: Math.max(o?.p || 0, pc), t: Date.now() };
    S().xp += pc >> 1;
    G.coin(o ? 5 : 30);
    G.quest("m");
    G.save();
    const bad = d.s
      .map((s, i) => [s, s.o[lg[i]]])
      .filter((x) => x[1][0] < 2)
      .map(([s, c]) => [{ q: s.t, o: [s.o[0][1], c[1]], a: 0, x: [s.o[0][2], c[2]] }, { pick: 1 }]);
    const v = await GAME.loot(
      {
        title: pc >= 80 ? "A strong day" : pc >= 55 ? "A solid day" : "A hard day",
        sub:
          pc >= 80 ? "Daniel would leave you in charge again." : pc >= 55 ? "With a few lessons in it." : "That is what practice is for.",
        pic: "who:" + who[0],
        gains: [
          ["star", pc + "% trust"],
          ["coin", "+" + (o ? 5 : 30)],
        ],
        miss: bad,
        btns: [
          ["out", "Done", ""],
          ["again", "Live this day again", "g"],
        ],
      },
      run,
    );
    if (run !== GAME.run) return;
    v === "again" ? day(id) : GAME.exitArena();
  }

  /* ---------- questions for an AI ----------
   There is no AI in this game. It writes the whole question as text, and the player pastes it into any AI assistant. */
  const TUTOR =
    "You are a warm, patient IS auditor who helps a complete beginner prepare for the CISA exam. Use very simple English, short sentences and one everyday example. Use international examples. Answer in under 170 words. Use plain paragraphs or lines starting with '- '. No headings, no tables. Answer from the independent auditor's point of view. If you are not sure, say so.";
  function ask(prompt, box) {
    const el = $(box);
    if (!el) return;
    el.innerHTML = `<p>Copy this text and paste it into any AI assistant you use. It already knows the topic.</p><label class="fd">The text<textarea id="cp" rows="6" readonly>${esc(TUTOR + "\n\n" + prompt)}</textarea></label><button class="b" data-a="cptext">Copy the text</button><p class="mut sm">An AI can be wrong, so check important facts. What you paste there is handled by that service, under its own rules.</p>`;
    el.scrollIntoView({ block: "nearest" });
  }
  function tutor(id) {
    const t = G.TX[id];
    UI.sheet(
      `${UI.headr("Ask an AI", "face:adam", t ? "About: " + t.title : "Anything about IT audit, in your own words").replace('class="ph"', 'class="ph" style="padding:0"')}<label class="fd">Your question<textarea id="tq" rows="3" placeholder="${t ? "I don't understand " + esc(t.terms[0][0].toLowerCase()) : "What is the difference between RTO and RPO?"}"></textarea></label><button class="b" data-a="send" data-v="${t ? id : ""}">Write it for me</button><div id="ta" class="ans" aria-live="polite"></div><button class="b g" data-a="shut">Close</button>`,
    );
    $("#tq").focus();
  }
  function simple(id) {
    const q = G.QX[id];
    if (!q) return;
    UI.sheet(
      `<h2>Ask an AI to explain it</h2><div id="ta" class="ans" aria-live="polite"></div><button class="b g" data-a="shut">Close</button>`,
    );
    ask(
      `${q.s ? "Scenario: " + q.s + "\n" : ""}Question: ${q.q}\nOptions: ${q.o.join(" / ")}\nBest answer: ${q.o[q.a]}\nReason given: ${q.x[q.a]}\nExplain why the best answer is best, and why the most tempting other option is weaker. Finish with one line to remember.`,
      "#ta",
    );
  }

  /* ---------- mock exam ---------- */
  let TK = 0;
  const EX = () => $(".exam");
  function mock(n) {
    let ids;
    if (n === "check") {
      const dn = new Set(G.T.filter((t) => G.lit(t.id, 2) || G.lit(t.id, 0)).map((t) => t.id)),
        all = Object.values(G.QX).filter((q) => dn.has(q.tid) && q.e && !q.r),
        ms = shuf(all.filter((q) => S().q[q.id] && !S().q[q.id].l)).slice(0, 15);
      ids = shuf([...ms, ...G.fresh(all.filter((q) => !ms.includes(q)))].slice(0, 40)).map((q) => q.id);
      if (ids.length < 15) {
        UI.toast("Beat a few more floors first");
        return;
      }
    } else {
      const mix = +n === 150 ? { d1: 27, d2: 27, d3: 18, d4: 39, d5: 39 } : { d1: 5, d2: 5, d3: 4, d4: 8, d5: 8 };
      ids = shuf(Object.entries(mix).flatMap(([k, c]) => G.examQs(k, c))).map((q) => q.id);
    }
    S().run = {
      ids,
      ord: ids.map(() => shuf([0, 1, 2, 3])),
      ans: ids.map(() => null),
      flag: [],
      i: 0,
      left: n === "check" ? ids.length * 96 : +n === 150 ? 14400 : 2880,
      ...(n === "check" ? { ck: 1 } : {}),
    };
    G.save();
    resume();
  }
  function resume() {
    UI.clear();
    WORLD.cover(true);
    clearInterval(TK);
    const d = document.createElement("div");
    d.className = "exam";
    $("#over").append(d);
    examDraw();
    SFX.stop();
    TK = setInterval(() => {
      const m = S().run;
      if (!m || !EX()) return clearInterval(TK);
      if (document.hidden) return;
      m.left--;
      const e = $("#clk");
      if (e) e.textContent = clock(m.left);
      if (m.left % 10 === 0) G.save();
      if (m.left <= 0) endMock();
    }, 1000);
  }
  function examDraw() {
    const m = S().run,
      q = G.QX[m.ids[m.i]],
      e = EX();
    e.innerHTML = `<div class="et"><button class="pill ic" style="background:var(--card2);color:var(--ink);border-color:var(--line)" data-a="pause" aria-label="Pause the exam">${IC.x}</button><b style="flex:1">Question ${m.i + 1} of ${m.ids.length}</b><span class="f" style="font-size:21px;font-variant-numeric:tabular-nums" id="clk">${clock(m.left)}</span></div><div class="eb">${q.s ? `<div class="scn">${esc(q.s)}</div>` : ""}<p class="stem">${esc(q.q)}</p><div class="ops">${m.ord[
      m.i
    ]
      .filter((i) => q.o[i] != null)
      .map(
        (i, n) =>
          `<button class="op${m.ans[m.i] === i ? " s" : ""}" data-a="mans" data-v="${i}"><i>${"ABCD"[n]}</i><span><b>${esc(cap(q.o[i]))}</b></span></button>`,
      )
      .join(
        "",
      )}</div><button class="lk" style="margin-top:12px" data-a="flag">${m.flag.includes(m.i) ? "Remove the flag" : "Flag to check later"}</button></div><div class="ef r2" style="--n:3"><button class="b g" data-a="mgo" data-v="-1" ${m.i ? "" : "disabled"}>Back</button><button class="b g" data-a="mall">All</button>${m.i < m.ids.length - 1 ? `<button class="b" data-a="mgo" data-v="1">Next</button>` : `<button class="b" data-a="mall">Finish</button>`}</div>`;
  }
  function endMock() {
    clearInterval(TK);
    const m = S().run;
    if (!m) return;
    let r = 0;
    const by = {},
      ms = [];
    m.ids.forEach((id, i) => {
      const q = G.QX[id],
        ok = m.ans[i] === q.a;
      by[q.d] = by[q.d] || [0, 0];
      by[q.d][1]++;
      if (ok) {
        r++;
        by[q.d][0]++;
      } else ms.push([q, { pick: m.ans[i] }]);
      G.record(q, ok, null, true);
    });
    const p = Math.round((r / m.ids.length) * 100),
      used = (m.ck ? m.ids.length * 96 : m.ids.length === 150 ? 14400 : 2880) - m.left;
    S().mocks.push({ t: Date.now(), p, n: m.ids.length });
    S().xp += r * 5;
    G.coin(m.ids.length > 100 ? 100 : 25);
    G.quest("m");
    S().run = null;
    G.save();
    UI.clear();
    here = null;
    hist = [["exam", "", 0]];
    VIEW.result = () =>
      `<div class="big" style="--c1:${p >= 75 ? "#2fae83" : "#e2694a"};--c2:${p >= 75 ? "#0f5f48" : "#8f2440"};margin-top:0"><canvas data-pic="boss:x:${p >= 75 ? "ko" : "glee"}"></canvas><span><h2 style="font-size:40px">${p}% right</h2><p>${r} of ${m.ids.length}, in ${Math.round(used / 60)} minutes. ${p >= 75 ? "You reached the 75% practice target." : "The practice target is 75%. Start with your weakest domain below."}</p></span></div>${Object.entries(
        by,
      )
        .sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
        .map(([k, [a, b]]) => bar(DOM[k][0], a + " of " + b, (a / b) * 100, `linear-gradient(${COL[k][0]},${COL[k][1]})`))
        .join("")}<h2>Learn from the ${ms.length} you missed</h2>${ms.map(([q, x]) => GAME.missed(q, x)).join("")}`;
    open("result", "", { back: 1 });
    if (p >= 75) SFX.win();
    else SFX.lose();
  }

  /* ---------- buttons on these pages ---------- */
  const acts = {
    p(v) {
      const [k, x] = v.split(":");
      UI.clear();
      SFX.tap();
      open(k, x || "");
    },
    pback() {
      SFX.tap();
      goBack();
    },
    notes(v) {
      UI.clear();
      open("notes", v);
    },
    map(v) {
      UI.clear();
      open("map", v);
    },
    belt(v) {
      ARCADE.belt(v);
    },
    rain() {
      ARCADE.rain();
    },
    bridge() {
      ARCADE.bridge();
    },
    day(v) {
      day(v);
    },
    casex(v) {
      GAME.caseFight(v);
    },
    train(k) {
      const any = () => {
        const s = G.T.filter((t) => G.lit(t.id, 0) || G.lit(t.id, 2));
        return (s.length ? s : G.T.slice(0, 2)).flatMap((t) => t.qs.filter((q) => !q.r && !q.z));
      };
      if (k === "blind")
        GAME.drill("Blind spots", shuf(G.blind().map((i) => G.QX[i])), "brief", {
          kick: "Sure, but wrong",
          empty: "No blind spots. Keep saying how sure you are",
        });
      else if (k === "weak") GAME.drill("Weak spots", shuf(G.weak().map((i) => G.QX[i])), "brief", { empty: "Nothing missed yet" });
      else if (k === "quick") GAME.drill("Quick ten", G.fresh(any()), "brief", { more: () => acts.train("quick") });
      else
        GAME.drill(DOM[k][0], G.fresh(Object.values(G.QX).filter((q) => q.d === k && q.e && !q.r && !q.cid)), "brief", {
          zone: k,
          more: () => acts.train(k),
        });
    },
    topic(c) {
      const e = G.EC.find((x) => x.c === c),
        x = topS(e),
        l = G.LB.filter((l) => l.e === c);
      UI.sheet(
        `<p class="mut" style="margin:0">Topic ${G.EC.indexOf(e) + 1} of 60</p><h2>${esc(e.n)}</h2><p>${x.d ? `${x.ok} right of ${x.d} tried. ${x.n} questions in all.` : `${x.n} questions waiting.`}</p>${e.f.map((f, i) => li("floor", f, "tower", esc(G.TX[f].title), i ? "Goes further" : "Start here", "Floor " + G.TX[f].no, COL[G.TX[f].d][0])).join("")}${l.map((l) => li("p", "lab:" + l.id, "find", esc(l.t), "Investigation", S().lab[l.id] ? S().lab[l.id].p + "%" : "New")).join("")}<button class="b" data-a="drillt" data-v="${c}" data-f>Train this topic</button><button class="b g" data-a="shut">Close</button>`,
      );
    },
    drillt(c) {
      const e = G.EC.find((x) => x.c === c);
      GAME.drill(e.n, G.fresh(topQ(e).filter((q) => !q.r)), "topics", { zone: "d" + c[0], more: () => acts.drillt(c) });
    },
    card(id) {
      const n = G.stars(id),
        t = G.TX[id],
        r = G.RK[id];
      if (!n) {
        UI.toast(`Beat the Risk on floor ${t.no} to win this card`, "lock");
        return;
      }
      SFX.flip();
      UI.sheet(
        `<div style="display:grid;justify-items:center;gap:14px"><div class="cardw">${UI.card(id, n === 3)}</div><div class="e" style="display:flex">${row(n)}</div></div><div class="keep" style="margin-top:12px"><b>What it does</b>${esc(r.do)}</div><div class="trap">${IC.trap}<span>${esc(r.trick)}</span></div>${UI.picture(r.pic)}<button class="b" data-a="floor" data-v="${id}">Go to its floor</button><button class="b g" data-a="shut" data-f>Close</button>`,
      );
    },
    shoptab(v) {
      SFX.tap();
      here.v = v;
      redo(v);
    },
    wear(v) {
      const [k, id] = v.split("|"),
        it = G.SHOP[k].find((x) => x[0] === id),
        s = S(),
        has = !it[2] || s.have[k + id];
      if (!has) {
        if (s.coins < it[2]) {
          SFX.bad();
          UI.toast(`You need ${it[2] - s.coins} more coins`, "coin");
          return;
        }
        G.coin(-it[2]);
        s.have[k + id] = 1;
        SFX.level();
        UI.toast("New: " + it[1], "star");
      } else SFX.pick();
      s.wear[k] = id;
      G.save();
      redo();
      const h = WORLD.S?.hero;
      if (h) {
        h.pose = "cheer";
        h.mood = "happy";
        setTimeout(() => {
          if (WORLD.S?.hero === h) h.pose = "stand";
        }, 900);
        WORLD.burst(h.x, -70, 14, { k: "star", c: WORLD.CONF, v: 190, s: 5 });
      }
    },
    buy(k) {
      const p = G.TOOLS[k][2],
        s = S();
      if (s.coins < p) {
        SFX.bad();
        UI.toast(`You need ${p - s.coins} more coins`, "coin");
        return;
      }
      G.coin(-p);
      s.tl[k] = (s.tl[k] || 0) + 1;
      SFX.coin(3);
      G.save();
      UI.toast("+1 " + G.TOOLS[k][0], "t" + k);
      redo();
    },
    lrow(v, el) {
      if (CL.done) return;
      CL.s.has(+v) ? CL.s.delete(+v) : CL.s.add(+v);
      const on = CL.s.has(+v);
      el.classList.toggle("s", on);
      el.setAttribute("aria-pressed", on);
      on ? SFX.slam() : SFX.tap();
    },
    lcheck() {
      labCheck();
    },
    lans(v) {
      if (CL.p != null) return;
      CL.p = +v;
      +v === 0 ? SFX.good() : SFX.bad();
      labDraw();
      $("#lq").scrollIntoView({ block: "start" });
    },
    lmodel() {
      CL.w = $("#lw").value;
      CL.m = 1;
      setDraft("lw" + CL.l.id, "");
      labDraw();
      $("#lf").scrollIntoView({ block: "start" });
    },
    lmark() {
      const l = CL.l;
      ask(
        `Mark this practice audit finding.\nRecords: ${l.b} ${l.h.join(" | ")}\n${l.r.map((r) => r.c.join(" | ") + (r.x ? " (exception: " + r.w + ")" : "")).join("\n")}\nModel finding: ${l.f.join(" ")}\nLearner's finding: ${(CL.w || "").slice(0, 3000)}\nCheck condition, criteria, cause, effect and recommendation. Say what is right, what is missing, and one thing to improve. Be honest and kind.`,
        "#cm",
      );
    },
    mark(v) {
      const c = G.TX[v].case,
        x = $("#ca").value.trim();
      if (!x) {
        UI.toast("Write a few words first");
        return;
      }
      ask(
        `Mark this practice audit case.\nCase: ${c.text.join(" ")}\nTasks: ${c.tasks.join(" ")}\nModel answer: ${c.answer.join(" ")}\nLearner's answer: ${x.slice(0, 3000)}\nSay what is right, what is missing, and one thing to improve. Be honest and kind.`,
        "#cm",
      );
    },
    solved(v) {
      const o = S().cs[v] || {};
      if (!o.d) {
        S().cs[v] = { ...o, d: 1, t: Date.now() };
        S().xp += 25;
        G.coin(15);
        G.quest("m");
        G.save();
        SFX.win();
      }
      goBack();
    },
    tutor(v) {
      tutor(v);
    },
    send(v) {
      const q = $("#tq").value.trim(),
        t = G.TX[v];
      if (!q) return;
      ask(
        (t ? `The learner is studying: ${t.title}.\nKey ideas: ${t.recap.join("; ")}\n` : "") + "Learner's question: " + q.slice(0, 1500),
        "#ta",
      );
    },
    simple(v) {
      simple(v);
    },
    leaf(v, el) {
      if (el.classList.contains("on")) {
        const k = v.toLowerCase();
        if (G.W[k]) acts.word(k);
        return;
      }
      el.classList.add("on");
      el.textContent = el.dataset.t;
      SFX.tap();
    },
    know(v, el) {
      const b = el.closest(".br"),
        y = el.dataset.y;
      $$(".lf", b).forEach((x) => {
        x.classList.add("on");
        x.textContent = x.dataset.t;
      });
      b.dataset.k = y;
      $$("[data-a=know]", b).forEach((x) => x.setAttribute("aria-pressed", x.dataset.y === y));
      const l = $$(".br"),
        n = l.filter((x) => x.dataset.k != null).length,
        m = $("#ms");
      m.disabled = n < l.length;
      m.textContent = n < l.length ? `${l.length - n} branch${l.length - n > 1 ? "es" : ""} left to rate` : "Save my map";
      SFX.pick();
    },
    mapsave(id) {
      const t = G.TX[id],
        B = branches(t),
        bad = $$(".br")
          .filter((x) => x.dataset.k === "0")
          .map((x) => B[+x.dataset.i]),
        p = Math.round((1 - bad.length / B.length) * 100),
        first = !S().map[id];
      S().map[id] = { p, t: Date.now() };
      bad.forEach((b) =>
        t.terms.forEach(([w], i) => {
          if (b.b.some((x) => x.toLowerCase() === w.toLowerCase())) G.sched(id + ":w" + i, false);
        }),
      );
      S().xp += first ? 25 : 10;
      G.coin(first ? 15 : 3);
      G.quest("m");
      G.save();
      p >= 60 ? SFX.win() : SFX.good();
      VIEW.mapdone = () =>
        `<h1>${p === 100 ? "The whole map from memory" : p >= 60 ? "A good map" : "Now you know the gaps"}</h1><p>You knew ${B.length - bad.length} of ${B.length} branches. +${first ? 15 : 3} coins.</p>${
          bad.length
            ? `<h2>Look at these once more</h2>${bad
                .map((b) => {
                  const s = t.body.find((x) => x[0] === b.h);
                  return `<details><summary>${esc(b.h)}</summary><div style="padding-top:10px">${txt(s[1])}</div></details>`;
                })
                .join("")}<p class="mut" style="margin-top:14px">Their words come back tomorrow.</p>`
            : ""
        }<div style="padding-top:20px"><button class="b" data-a="pback">Done</button></div>`;
      here = null;
      open("mapdone", "", { back: 1 });
    },
    word(k) {
      const p = G.PL.w[k];
      UI.sheet(
        `<h2>${esc(cap(k))}</h2>${p ? `<p style="font-size:18px">${esc(p[0])}</p><div class="eg"><b>Example</b>${esc(p[1])}</div><div class="ex1"><b>In exam words</b>${esc(G.W[k])}</div>` : `<p style="font-size:18px">${esc(G.W[k])}</p>`}<button class="lk" data-a="again1" data-v="w|${esc(k)}">Ask an AI to explain it another way</button><button class="b" data-a="shut" data-f>Got it</button>`,
      );
    },
    /* a word or a lesson card, once more and in other words */
    again1(v) {
      const [a, b, c] = v.split("|"),
        t = a === "c" && G.TX[b],
        s = t && (c[0] === "b" ? t.body : t.deep)[+c.slice(1)],
        p = a === "w" ? G.PL.w[b] : G.PL.c[b + "|" + c];
      UI.unsheet();
      UI.sheet(
        `<h2>${esc(a === "w" ? cap(b) : s[0])}</h2><div id="ta" class="ans" aria-live="polite"></div><button class="b g" data-a="shut">Close</button>`,
      );
      ask(
        `Explain ${a === "w" ? `the term "${b}"` : `this lesson: "${s[0]}"`} to someone who has never worked in IT or audit.\nExam wording: ${a === "w" ? G.W[b] : s[1].join("\n")}\n${p ? "They already read this and did not fully understand it: " + p.join(" ") : ""}\nUse other words and a new example from daily life. Explain every technical word you use. Finish with one line to remember.`,
        "#ta",
      );
    },
    addn() {
      const a = $("#na").value.trim(),
        b = $("#nb").value.trim();
      if (!a || !b) {
        UI.toast("Fill in both boxes");
        return;
      }
      const t = Date.now();
      S().nt[t] = { a, b, t };
      S().srs["n:" + t] = { b: 0, d: G.day() + 1, t };
      setDraft("na", "");
      setDraft("nb", "");
      G.save();
      SFX.good();
      UI.toast("Note saved", "check");
      redo();
    },
    deln(i) {
      S().nt[i] = { ...S().nt[i], x: 1, t: Date.now() };
      G.save();
      redo();
    },
    addq() {
      const n = +$("#qn").value,
        c = +$("#qr").value,
        d = $("#qd").value;
      if (!Number.isInteger(n) || !Number.isInteger(c) || n < 1 || c < 0 || c > n || $("#qr").value === "") {
        UI.toast("Check the two numbers");
        return;
      }
      const t = Date.now();
      S().qae[t] = { d, n, r: c, t };
      G.save();
      SFX.good();
      UI.toast("Score saved", "check");
      redo();
    },
    delq(i) {
      S().qae[i] = { ...S().qae[i], x: 1, t: Date.now() };
      G.save();
      redo();
    },
    mock(v, el) {
      if (S().run && !el.dataset.y) {
        UI.sheet(
          `<h2>Replace your paused exam?</h2><p>Its answers will be lost.</p><button class="b" data-a="resume" data-f>Carry on with the paused one</button><button class="b g" data-a="mock" data-y="1" data-v="${v}">Start a new one</button>`,
        );
        return;
      }
      UI.clear();
      mock(v);
    },
    resume() {
      resume();
    },
    mans(v) {
      S().run.ans[S().run.i] = +v;
      G.save();
      SFX.pick();
      const y = $(".eb").scrollTop;
      examDraw();
      $(".eb").scrollTop = y;
    },
    mgo(v) {
      S().run.i += +v;
      G.save();
      examDraw();
    },
    mjump(v) {
      UI.unsheet();
      S().run.i = +v;
      examDraw();
    },
    flag() {
      const f = S().run.flag,
        i = S().run.i;
      f.includes(i) ? f.splice(f.indexOf(i), 1) : f.push(i);
      G.save();
      examDraw();
    },
    mall() {
      const m = S().run,
        b = m.ans.filter((a) => a == null).length;
      UI.sheet(
        `<h2>All questions</h2><p>${b ? `${b} still blank.` : "All answered."} Shaded is answered, a red edge is flagged.</p><div class="nv">${m.ids.map((_, i) => `<button class="${m.ans[i] != null ? "a" : ""}${m.flag.includes(i) ? " g" : ""}" data-a="mjump" data-v="${i}">${i + 1}</button>`).join("")}</div><button class="b" data-a="shut" data-f>Keep going</button><button class="b g" data-a="mend">Finish and see my result</button>`,
      );
    },
    mend() {
      endMock();
    },
    pause() {
      clearInterval(TK);
      G.save();
      UI.clear();
      here = null;
      open("exam", "", { back: 1 });
    },
    cptext() {
      const t = $("#cp"),
        ok = () => {
          SFX.good();
          UI.toast("Copied. Now paste it into your AI assistant", "check");
        },
        old = () => {
          t.focus();
          t.select();
          try {
            document.execCommand("copy") ? ok() : 0;
          } catch (e) {}
        };
      navigator.clipboard?.writeText ? navigator.clipboard.writeText(t.value).then(ok, old) : old();
    },
    async copy() {
      const r = await KEEP.give("audit-tower-progress-" + new Date().toLocaleDateString("en-CA") + ".txt", G.copy());
      if (r) {
        SFX.good();
        UI.toast(r === "shared" ? "Copy made" : "Copy saved to your downloads", "check");
      }
      if (here?.k === "me") redo();
    },
    async paste() {
      const t = await KEEP.take();
      if (t === null) return;
      try {
        const o = G.totalStars(),
          s = G.paste(t);
        SFX.win();
        UI.sheet(
          `<h2>Your progress is here</h2><p>You have <b>${G.totalStars()} stars</b>${G.totalStars() > o ? ` (${G.totalStars() - o} more than before)` : ""} and <b>${s.xp} XP</b> now.</p><button class="b" data-a="tab" data-v="tower" data-f>Go to the tower</button><button class="b g" data-a="shut">Stay here</button>`,
        );
      } catch (e) {
        SFX.bad();
        UI.sheet(
          `<h2>This file does not fit</h2><p>Choose a file that you saved in Audit Tower. Its name starts with <b>audit-tower-progress</b>.</p><button class="b" data-a="shut" data-f>OK</button>`,
        );
      }
      if (here?.k === "me") redo();
    },
    async home() {
      if (KEEP.canInstall() === "ask") {
        await KEEP.install();
        if (here?.k === "me") redo();
        return;
      }
      UI.sheet(
        `<h2>Put it on your Home Screen</h2><ol><li>Open this page in Safari.</li><li>Tap the <b>Share</b> button, the square with the arrow.</li><li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol><p>On an iPhone the Home Screen version keeps its own progress. So first save a copy here, and load it there.</p><button class="b" data-a="shut" data-f>Got it</button>`,
      );
    },
    ask() {
      UI.sheet(
        `<h2>Clear all progress?</h2><p>Every star, card, coin and score will be removed. This cannot be undone. If you are not sure, save a copy first.</p><button class="b" data-a="shut" data-f>Keep my progress</button><button class="b g" data-a="wipe">Clear everything</button>`,
      );
    },
    wipe() {
      G.reset();
      UI.clear();
      open("tower");
    },
    music() {
      S().music = !S().music;
      G.save();
      S().music ? SFX.music("f") : SFX.stop();
      redo();
    },
    sound2() {
      S().sound = !S().sound;
      G.save();
      SFX.good();
      redo();
    },
  };
  KEEP.onChange = () => {
    if (here?.k === "me" && !UI.open) redo();
  };
  EXPOSE(PAGES, {
    open,
    goBack,
    acts,
    setDraft,
    ask,
    tutor,
    redo,
    resize() {
      if (here && ["brief", "exam", "me", "shop"].includes(here.k) && !pageE.hidden && GAME.where === "page") stage(here.k);
    },
    get here() {
      return here;
    },
    get hist() {
      return hist;
    },
    stopExam() {
      clearInterval(TK);
    },
  });
}
