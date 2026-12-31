"use strict";
/* Saved progress, the question picker and the rules of the game.
   Progress is one object, S. It lives in localStorage under KEY, in the browser of the player and nowhere else. */
const G = {};
{
  const KEY = "audittower.v1",
    FILE = "audit-tower-progress";
  const day = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  const shuf = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const DOM = {
    f: ["Ground floors: the basics", 0],
    d1: ["Domain 1: Auditing process", 18],
    d2: ["Domain 2: Governance of IT", 18],
    d3: ["Domain 3: Building systems", 12],
    d4: ["Domain 4: Operations and resilience", 26],
    d5: ["Domain 5: Protecting information", 26],
  };
  const DK = ["f", "d1", "d2", "d3", "d4", "d5"],
    GAP = [1, 3, 7, 16, 35];
  /* lit keys: 0 rooms read, 1 lock opened, 2 Risk beaten (star 1), 3 deep rooms read, 4 exam-level Risk beaten (star 2). own = every question right (star 3) */
  const blank = () => ({
    v: 1,
    fr: {},
    xp: 0,
    lit: {},
    q: {},
    srs: {},
    days: {},
    boss: {},
    mocks: [],
    best: {},
    map: {},
    own: {},
    lab: {},
    sh: {},
    exam: "",
    cs: {},
    qae: {},
    nt: {},
    rd: {},
    pl: {},
    hrs: 4,
    goal: 4,
    sound: true,
    run: null,
    t: 0,
    bk: 0,
    rz: 0,
    music: false,
    coins: 0,
    tl: { e: 3, f: 3, s: 2, c: 2 },
    have: {},
    wear: { suit: "coral", hat: "", pet: "" },
    cal: { s: [0, 0], u: [0, 0] },
    bs: {},
    at: {},
    dq: {},
    seen: {},
    xc: {},
    sp: {},
    pace: [0, 0],
  });
  let S = blank();
  try {
    S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}"));
  } catch (e) {}
  let full = false;
  const local = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
      full = false;
    } catch (e) {
      full = true;
    }
  };
  function save() {
    S.t = Date.now();
    local();
  }
  /* true if this browser refuses to keep anything, as some private windows do */
  G.lost = () => full;
  /* Puts two saves together, so loading a copy never wipes what is already here. */
  function merge(a, b) {
    /* someone who started over does not get the old progress back */ if ((a.rz || 0) > (b.t || 0)) return a;
    if ((b.rz || 0) > (a.t || 0)) return b;
    /* the save with more XP leads (coins, clothes, settings); if they are equal, the newer one */ const n =
        a.xp !== b.xp ? (a.xp > b.xp ? a : b) : a.t >= b.t ? a : b,
      o = n === a ? b : a;
    const m = Object.assign(blank(), n);
    m.xp = Math.max(a.xp, b.xp);
    m.rz = Math.max(a.rz || 0, b.rz || 0);
    m.t = Math.max(a.t || 0, b.t || 0);
    for (const k of ["lit", "boss", "best", "days", "have", "seen", "xc", "sp"]) {
      m[k] = { ...o[k] };
      for (const i in n[k]) m[k][i] = Math.max(+m[k][i] || 0, +n[k][i] || 0);
    }
    for (const k of ["q", "srs", "cs", "qae", "nt", "rd", "pl", "map", "own", "lab", "sh", "bs"]) {
      m[k] = { ...o[k] };
      for (const i in n[k]) {
        const p = m[k][i],
          c = n[k][i];
        if (!p || c.t >= p.t) m[k][i] = c;
      }
    }
    m.fr = { ...o.fr, ...n.fr };
    m.dq = { ...o.dq, ...n.dq };
    m.at = { ...o.at, ...n.at };
    const mk = {};
    [...a.mocks, ...b.mocks].forEach((x) => (mk[x.t] = x));
    m.mocks = Object.values(mk)
      .sort((x, y) => x.t - y.t)
      .slice(-30);
    return m;
  }
  const pack = (o) => {
    const c = { ...o, pk: 1, q: {}, srs: {} };
    for (const i in o.q) {
      const x = o.q[i];
      c.q[i] = [x.n, x.r, x.l, (x.t / 1e3) | 0];
    }
    for (const i in o.srs) {
      const x = o.srs[i];
      c.srs[i] = [x.b, x.d, (x.t / 1e3) | 0];
    }
    return c;
  };
  const unpack = (o) => {
    if (!o.pk) return o;
    const c = { ...o, q: {}, srs: {} };
    delete c.pk;
    for (const i in o.q) {
      const [n, r, l, t] = o.q[i];
      c.q[i] = { n, r, l, t: t * 1e3 };
    }
    for (const i in o.srs) {
      const [b, d, t] = o.srs[i];
      c.srs[i] = { b, d, t: t * 1e3 };
    }
    return c;
  };
  /* a copy of the progress as text, for a file that the player keeps */
  G.copy = () => {
    S.bk = Date.now();
    save();
    return JSON.stringify({ what: FILE, made: new Date().toISOString(), save: pack(S) });
  };
  /* read such a file. It adds to what is here: the better result of each floor wins */
  G.paste = (text) => {
    const o = JSON.parse(text);
    if (o?.what !== FILE || !o.save || typeof o.save !== "object" || Array.isArray(o.save)) throw new Error("other file");
    const raw = KEEP.clean(o.save, ["a", "b", "x"]),
      b = blank(),
      c = {};
    for (const k in b)
      if (k in raw && (b[k] === null || (typeof raw[k] === typeof b[k] && Array.isArray(raw[k]) === Array.isArray(b[k])))) c[k] = raw[k];
    if (raw.pk) c.pk = 1;
    const inn = welcome(Object.assign(blank(), unpack(c)));
    inn.mocks = inn.mocks.filter((m) => m && m.t > 0 && m.n > 0).map((m) => ({ t: +m.t, p: +m.p || 0, n: +m.n }));
    if (
      inn.run &&
      !(Array.isArray(inn.run.ids) && Array.isArray(inn.run.ord) && Array.isArray(inn.run.ans) && inn.run.ids.every((i) => G.QX[i]))
    )
      inn.run = null;
    inn.rz = 0;
    S.rz = 0;
    S = G.S = merge(S, inn);
    save();
    return S;
  };
  /* days since the last copy, or null */
  G.copied = () => (S.bk ? day() - day(new Date(S.bk)) : null);
  /* the first coins, once */
  function welcome(o = S) {
    if (!o.seen) o.seen = {};
    if (!o.seen.v2) {
      o.seen = { ...o.seen, v2: 1 };
      o.coins = (o.coins || 0) + 60 + Math.floor(o.xp / 4);
    }
    o.wear = { suit: "coral", hat: "", pet: "", ...o.wear };
    return o;
  }
  if (S.xp || S.seen.v2) welcome();

  /* ---------- content ---------- */
  Object.assign(G, {
    PL: { w: {}, c: {} },
    T: [],
    TX: {},
    QX: {},
    W: {},
    W1: {},
    SORT: {},
    LB: [],
    DY: [],
    EC: [],
    MP: { links: {}, story: {} },
    RK: {},
    BOSS: {},
    GD: {},
    CB: [],
  });
  /* the files in data/, and roughly how much of the whole each one is. The bar on the start screen follows them */
  const FILES = {
    "floors-basics": 7,
    "floors-domain1": 13,
    "floors-domain2": 13,
    "floors-domain3": 12,
    "floors-domain4": 18,
    "floors-domain5": 20,
    words: 1,
    games: 1,
    more: 4,
    risks: 3,
    guide: 2,
    cases: 2,
    plain: 20,
  };
  async function loadAll(tick) {
    let n = 0,
      all = 0;
    for (const k in FILES) all += FILES[k];
    const get = (k) =>
      DATA.load(k).then((v) => {
        n += FILES[k];
        tick?.(n / all);
        return v;
      });
    const [f0, f1, f2, f3, f4, f5, W, SORT, X, R, GD, CB, PL] = await Promise.all(Object.keys(FILES).map(get)),
      T = [...f0, ...f1, ...f2, ...f3, ...f4, ...f5];
    Object.assign(G, { PL, T, W, SORT, LB: X.labs, DY: X.days, EC: X.eco, MP: X, GD, CB, BOSS: R.bosses });
    R.floors.forEach((r) => (G.RK[r.id] = r));
    T.forEach((t, n) => {
      G.TX[t.id] = t;
      t.no = n + 1;
      t.qs.forEach((q, i) => {
        q.id = t.id + "-" + i;
        q.d = t.d;
        q.tid = t.id;
        G.QX[q.id] = q;
      });
      t.terms.forEach((x, i) => {
        W[x[0].toLowerCase()] = x[1];
        G.W1[t.id + ":w" + i] = [t, i];
      });
    });
    CB.forEach((c) =>
      c.qs.forEach((q, i) => {
        q.id = c.id + "-" + i;
        q.a = 0;
        q.cid = c.id;
        q.e = q.h = 1;
        q.s = c.s;
        G.QX[q.id] = q;
      }),
    );
  }

  /* ---------- where you are ---------- */
  const lit = (id, r) => (r === 1 ? (S.lit[id + r] || 0) >= 60 : !!S.lit[id + r]);
  const stars = (id) => (lit(id, 2) ? 1 : 0) + (lit(id, 2) && lit(id, 4) ? 1 : 0) + (lit(id, 2) && lit(id, 4) && S.own[id] ? 1 : 0);
  const stage = (id) => (!lit(id, 2) ? 1 : !lit(id, 4) ? 2 : !S.own[id] ? 3 : 0);
  const LV = ["", "Beginner", "Exam level", "Mastery"],
    MINS = [0, 10, 18, 15];
  const zone = (k) => G.T.filter((t) => t.d === k);
  /* the recommended road: every floor at beginner then exam level, the boss, then the next part. Mastery comes back later, with a gap */
  function step() {
    for (const k of DK) {
      for (const t of zone(k)) {
        const s = stage(t.id);
        if (s && s < 3) return { k: "floor", t, st: s };
      }
      if (!(S.boss[k] >= 70)) return { k: "boss", d: k };
    }
    for (const t of G.T) if (stage(t.id) === 3) return { k: "floor", t, st: 3 };
    return null;
  }
  const owned = () => G.T.filter((t) => S.own[t.id]).length,
    totalStars = () => G.T.reduce((a, t) => a + stars(t.id), 0);
  /* the oldest floor that waits for mastery: beaten at exam level at least a day ago */
  const mastery = () => G.T.find((t) => stage(t.id) === 3) || null;
  const LEVEL = (x) => {
      let n = 1;
      while (x >= 60 * n * (n + 1)) n++;
      return n;
    },
    LX = (n) => 60 * n * (n - 1);
  const RANK = [
    [0, "Trainee"],
    [7, "Junior auditor"],
    [25, "Auditor"],
    [60, "Senior auditor"],
    [110, "Audit manager"],
    [160, "Head of audit"],
    [210, "Chief audit executive"],
  ];
  const rank = () => RANK.filter((r) => totalStars() >= r[0]).pop()[1];
  function streak() {
    let d = day(),
      n = 0;
    if (!S.days[d]) d--;
    while (S.days[d]) {
      n++;
      d--;
    }
    return n;
  }

  /* ---------- memory: what comes back, and when ---------- */
  const note = (k) => {
    const n = k.startsWith("n:") && S.nt[k.slice(2)];
    return n && !n.x ? n : null;
  };
  const due = () => {
    const d = day();
    return Object.keys(S.srs)
      .filter((k) => S.srs[k].d <= d && ((G.QX[k] && !G.QX[k].z) || G.W1[k] || note(k)))
      .sort((a, b) => (S.bs[b] && !S.bs[b].x ? 1 : 0) - (S.bs[a] && !S.bs[a].x ? 1 : 0) || S.srs[a].d - S.srs[b].d);
  };
  const floorOf = (k) => G.QX[k]?.tid || G.W1[k]?.[0].id || null;
  /* floors whose Risk has crept back in */
  let dc = null,
    dk2 = "";
  const dueFloors = () => {
    const k = day() + "|" + S.t;
    if (dc && dk2 === k) return dc;
    dk2 = k;
    dc = {};
    due().forEach((x) => {
      const f = floorOf(x);
      if (f && lit(f, 2)) dc[f] = (dc[f] || 0) + 1;
    });
    return dc;
  };
  function sched(k, ok) {
    const o = S.srs[k];
    if (ok && o && o.d > day()) return;
    const s = o || { b: 0 },
      b = ok ? Math.min(s.b + 1, GAP.length) : 0;
    S.srs[k] = { b, d: day() + (ok ? GAP[b - 1] : 1), t: Date.now() };
  }
  /* sure: true / false / null. A wrong answer you were sure about is a blind spot */
  function record(q, ok, sure = null, quiet = false) {
    const r = S.q[q.id] || { n: 0, r: 0 };
    S.q[q.id] = { n: r.n + 1, r: r.r + (ok ? 1 : 0), l: ok && sure !== false ? 1 : 0, t: Date.now() };
    if (sure === false && ok) sched(q.id, false);
    else if (!ok || S.srs[q.id] || !quiet) sched(q.id, ok);
    if (sure != null) {
      const c = S.cal[sure ? "s" : "u"];
      c[1]++;
      if (ok) c[0]++;
      if (sure && !ok) S.bs[q.id] = { t: Date.now() };
      if (sure && ok && S.bs[q.id] && !S.bs[q.id].x) S.bs[q.id] = { x: 1, t: Date.now() };
    }
  }
  const blind = () => Object.keys(S.bs).filter((k) => !S.bs[k].x && G.QX[k] && !G.QX[k].z);
  const weak = () => Object.keys(S.q).filter((i) => G.QX[i] && !G.QX[i].z && !S.q[i].l);
  const acc = (k) => {
    let a = 0,
      b = 0;
    for (const i in S.q)
      if (G.QX[i] && G.QX[i].d === k) {
        b++;
        a += S.q[i].l;
      }
    return [a, b];
  };

  /* ---------- picking questions ---------- */
  /* unseen first, then missed last time, then the oldest */
  const fresh = (qs) =>
    shuf(qs).sort((a, b) => {
      const f = (q) => (!S.q[q.id] ? 0 : !S.q[q.id].l ? 1 : 2 + S.q[q.id].t / 1e15);
      return f(a) - f(b);
    });
  /* q.z: an old question that gave its answer away. It sleeps until it is rewritten */
  const bank = (t) => t.qs.filter((q) => !q.r && !q.z),
    left = (t) => bank(t).filter((q) => !S.q[q.id] || !S.q[q.id].l);
  /* q.h exam level, q.r kept back for bosses and mocks, q.e older question that holds up at exam level */
  const examQs = (k, n, keepNew = 1) => {
    const all = Object.values(G.QX).filter((q) => q.d === k && q.e && !q.cid),
      kept = fresh(all.filter((q) => q.r)),
      rest = fresh(all.filter((q) => !q.r)),
      un = (q) => !S.q[q.id];
    if (keepNew < 1) {
      const a = kept.filter(un).slice(0, Math.ceil(n * keepNew)),
        b = fresh([...rest, ...kept.filter((q) => !a.includes(q))]);
      return shuf([...a, ...b.slice(0, n - a.length)]);
    }
    return [...kept.filter(un), ...rest.filter(un), ...fresh([...kept, ...rest].filter((q) => !un(q)))].slice(0, n);
  };
  /* one easy question about the idea just read. part b = main lesson, d = detail */
  function checkQ(t, part, i, used) {
    const inn = t.qs.filter(
      (q) =>
        !q.r &&
        !q.z &&
        !used.has(q.id) &&
        (part === "b" ? G.GD[q.id]?.[0] === "b" + i || (G.GD[q.id]?.[1] === i && !q.h) : G.GD[q.id]?.[0] === "d" + i),
    );
    if (!inn.length) return null;
    const sc = (q) =>
      (part === "b" ? (q.e ? 2 : 0) + (q.h ? 3 : 0) + (q.s ? 1 : 0) : q.e ? 0 : 2) +
      (S.q[q.id] ? (S.q[q.id].l ? 4 : -0.5) : 0) +
      (G.GD[q.id][0] === part + i ? 0 : 1.5);
    return shuf(inn).sort((a, b) => sc(a) - sc(b))[0];
  }
  /* word questions: meaning to word */
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  function wordQ(t, i, pool) {
    const [w, d] = t.terms[i],
      o = shuf((pool || t.terms).filter((x) => x[0] !== w))
        .slice(0, 3)
        .map((x) => x[0]);
    return { q: cap(d), o: [w, ...o], a: 0, x: [w + ": " + d], word: t.id + ":w" + i, d: t.d, tid: t.id };
  }
  /* the same word the other way round: word to meaning */
  function wordR(t, i) {
    const [w, d] = t.terms[i],
      o = shuf(t.terms.filter((x) => x[0] !== w)).slice(0, 3);
    return {
      q: `What does "${w}" mean?`,
      o: [cap(d), ...o.map((x) => cap(x[1]))],
      a: 0,
      x: [w + ": " + d, ...o.map((x) => "That is " + x[0] + ".")],
      word: t.id + ":w" + i,
      rev: 1,
      d: t.d,
      tid: t.id,
    };
  }
  /* one name per question, also for word questions */
  const qk = (q) => (q.word ? q.word + (q.rev ? "~" : "") : q.id);
  /* questions from floors that are already lit: the shaky ones first */
  const older = (t, st) =>
    G.T.slice(0, G.T.indexOf(t))
      .filter((o) => stars(o.id) > 0)
      .reverse()
      .slice(0, 8)
      .flatMap((o) =>
        fresh(bank(o).filter((q) => (st === 1 ? !q.h : q.e)))
          .slice(0, 3)
          .map((q) => ({ ...q, kd: "From floor " + o.no })),
      );
  /* S.fr remembers what you got right in a fight you have not won yet. It stays out when you try again */
  const won1 = (k, q) => {
    const a = S.fr[k] || (S.fr[k] = []),
      n = qk(q);
    if (!a.includes(n)) a.push(n);
  };
  function battleQs(t, st, used = new Set()) {
    const ok = new Set(S.fr[t.id + "|" + st] || []),
      b = bank(t).filter((q) => !used.has(q.id) && !ok.has(q.id));
    let out;
    if (st === 1) {
      const w = fresh(b.filter((q) => !q.e)),
        e = fresh(b.filter((q) => q.e && !q.h)),
        h = fresh(b.filter((q) => q.h));
      out = [...w.slice(0, 6), ...e.slice(0, 4), ...h.slice(0, 2), ...w.slice(6), ...e.slice(4), ...h.slice(2)];
    } else {
      const h = fresh(b.filter((q) => q.h)),
        e = fresh(b.filter((q) => q.e && !q.h)),
        w = fresh(b.filter((q) => !q.e));
      out = [...shuf([...h.slice(0, 9), ...e.slice(0, 6)]), ...h.slice(9), ...e.slice(6), ...w];
    }
    const ws = shuf(t.terms.map((_, i) => i)),
      words = ws.map((i) => wordQ(t, i)).filter((q) => !ok.has(qk(q)));
    if (st === 1 && words.length > 3) out.splice(2, 0, words.shift());
    if (out.length < 16) out = [...out, ...words];
    /* a small floor, or another try: words the other way round, then questions from floors below */
    if (out.length < 16 && t.terms.length > 3)
      out = [
        ...out,
        ...ws
          .map((i) => wordR(t, i))
          .filter((q) => !ok.has(qk(q)))
          .slice(0, 16 - out.length),
      ];
    if (out.length < 16)
      out = [
        ...out,
        ...older(t, st)
          .filter((q) => !ok.has(q.id))
          .slice(0, 16 - out.length),
      ];
    if (out.length < 10) out = [...out, ...shuf(bank(t).filter((q) => !out.some((x) => x.id === q.id))), ...ws.map((i) => wordQ(t, i))];
    if (ok.size) out = [...shuf(out.slice(0, 16)), ...out.slice(16)];
    return out.slice(0, 24);
  }
  /* the lesson card a question comes from */
  function source(q) {
    const g = G.GD[q.id],
      t = G.TX[q.tid];
    if (!t) return null;
    if (!g) return q.word ? ["The words of this floor", [t.terms.map(([a, b]) => "- **" + a + "**: " + b).join("\n")]] : null;
    const s = g[0][0] === "b" ? t.body[+g[0].slice(1)] : t.deep[+g[0].slice(1)];
    return s || null;
  }

  /* ---------- today ---------- */
  const dq = () => {
    const d = day();
    return S.dq[d] || (S.dq[d] = { r: 0, s: 0, m: 0, g: 0 });
  };
  const target = () => ({ r: Math.min(20, Math.max(due().length + dq().r, dq().r)), s: Math.max(1, S.hrs * 2), m: 1 });
  function quest(k, n = 1) {
    const q = dq();
    q[k] += n;
    for (const d in S.dq) if (+d < day() - 40) delete S.dq[d];
    S.days[day()] = (S.days[day()] || 0) + 1;
  }
  const quests = () => {
    const q = dq(),
      t = target();
    return [
      {
        k: "r",
        n: "Chase out Risks that came back",
        sub: "What you are about to forget",
        v: Math.min(q.r, t.r),
        of: t.r,
        ok: !due().length || q.r >= t.r,
      },
      { k: "s", n: "Clear floor levels", sub: "New rooms and fights", v: Math.min(q.s, t.s), of: t.s, ok: q.s >= t.s },
      { k: "m", n: "Do one mission or arcade run", sub: "Real audit work, or a quick game", v: Math.min(q.m, 1), of: 1, ok: q.m >= 1 },
    ];
  };

  /* ---------- purse ---------- */
  const coin = (n) => {
    S.coins = Math.max(0, (S.coins || 0) + n);
  };
  const TOOLS = {
    e: ["Evidence", "Removes one wrong answer and says why", 20],
    f: ["Case file", "Opens the lesson card behind the question", 15],
    s: ["Shield", "Blocks the next hit", 25],
    c: ["Coffee", "Gives one heart back", 25],
  };
  const SHOP = {
    suit: [
      ["coral", "Coral", 0],
      ["navy", "Navy", 80],
      ["teal", "Teal", 80],
      ["plum", "Plum", 80],
      ["char", "Charcoal", 120],
      ["rose", "Rose", 120],
      ["mint", "Mint", 120],
      ["gold", "Gold", 600],
    ],
    hat: [
      ["", "No hat", 0],
      ["cap", "Blue cap", 60],
      ["phones", "Headphones", 90],
      ["hard", "Hard hat", 120],
      ["party", "Party hat", 120],
      ["fedora", "Fedora", 180],
      ["det", "Detective hat", 260],
      ["grad", "Graduation cap", 400],
      ["crown", "Crown", 800],
    ],
    pet: [
      ["", "Nobody", 0],
      ["blob", "Little blob", 150],
      ["cat", "Cat", 250],
      ["corgi", "Corgi", 300],
      ["owl", "Owl", 350],
      ["drone", "Drone", 500],
    ],
  };

  /* what "ready to book" means here: a practice standard, not a prediction */
  function goals() {
    const full = S.mocks.filter((m) => m.n === 150 && m.p >= 75).length,
      dm = DK.slice(1).filter((k) => {
        const [a, b] = acc(k);
        return b >= 60 && a / b >= 0.75;
      }).length;
    return [
      ["Beat every Risk at exam level", G.T.filter((t) => stars(t.id) >= 2).length, G.T.length],
      ["Beat all five domain bosses", DK.slice(1).filter((k) => S.boss[k] >= 70).length, 5],
      ["Get 75% right in each domain, over 60 or more questions", dm, 5],
      ["Reach mastery on every floor", owned(), G.T.length],
      ["Finish every investigation", G.LB.filter((l) => S.lab[l.id]).length, G.LB.length],
      ["Solve every case battle", G.CB.filter((c) => S.xc[c.id] >= 75).length, G.CB.length],
      ["Score 75% in two full mock exams", Math.min(2, full), 2],
    ];
  }
  /* one number for each domain: how much of the exam-level material you last got right, held back until enough is covered */
  function ready_(k) {
    const qs = Object.values(G.QX).filter((q) => q.d === k && q.e && !q.cid && !q.r),
      ok = qs.filter((q) => S.q[q.id]?.l).length;
    return qs.length ? ok / qs.length : 0;
  }
  const readiness = () => DK.slice(1).reduce((a, k) => a + (ready_(k) * DOM[k][1]) / 100, 0);

  EXPOSE(G, {
    qk,
    won1,
    day,
    shuf,
    cap,
    DOM,
    DK,
    LV,
    MINS,
    blank,
    save,
    welcome,
    loadAll,
    lit,
    stars,
    stage,
    zone,
    step,
    mastery,
    owned,
    totalStars,
    LEVEL,
    LX,
    rank,
    streak,
    due,
    dueFloors,
    floorOf,
    note,
    sched,
    record,
    blind,
    weak,
    acc,
    fresh,
    bank,
    left,
    examQs,
    checkQ,
    wordQ,
    battleQs,
    source,
    dq,
    quest,
    quests,
    coin,
    TOOLS,
    SHOP,
    goals,
    ready_,
    readiness,
  });
  G.S = S;
  G.reset = () => {
    const keep = { sound: S.sound, music: S.music, hrs: S.hrs, exam: S.exam };
    S = G.S = Object.assign(blank(), keep);
    S.seen.v2 = 1;
    S.coins = 60;
    S.rz = Date.now();
    save();
  };
  /* tests load their own save through here */
  G.use = (o) => {
    S = G.S = Object.assign(blank(), unpack(o));
    welcome();
    local();
  };
}
