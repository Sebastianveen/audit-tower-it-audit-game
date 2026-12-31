"use strict";
/* Glass in front of the world: icons, text, cards, sheets, the whiteboard pictures, and small moving portraits. */
const UI = {};
{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const st = (d, x = "") =>
      `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`,
    fi = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,
    K = 'stroke="#24102d" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"';
  const IC = {
    back: st('<path d="M15 4 7 12l8 8"/>'),
    x: st('<path d="M5 5l14 14M19 5 5 19"/>'),
    next: st('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    son: st('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'),
    soff: st('<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>'),
    tower: st('<path d="M6 21V7l6-4 6 4v14zM10 21v-4h4v4M10 9h.01M14 9h.01M10 13h.01M14 13h.01"/>'),
    brief: st('<path d="M3 8h18v11H3zM8 8V5h8v3M3 13h18M12 12v2"/>'),
    exam: st('<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 2M9.500 2.500h5M12 2.500V6"/>'),
    me: st('<circle cx="12" cy="8" r="4"/><path d="M4 21c.5-5 4-7 8-7s7.500 2 8 7"/>'),
    book: st('<path d="M4 5c3-1.500 6-1 8 1 2-2 5-2.500 8-1v13c-3-1.500-6-1-8 1-2-2-5-2.500-8-1zM12 6v13"/>'),
    map: st(
      '<circle cx="12" cy="5" r="2.500"/><circle cx="5" cy="18" r="2.500"/><circle cx="19" cy="18" r="2.500"/><path d="M11 7.500 6.500 16M13 7.500l4.500 8.500"/>',
    ),
    chat: st('<path d="M4 5h16v11H11l-5 4v-4H4zM8 9.500h8M8 12.500h5"/>'),
    find: st('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21"/>'),
    lock: st('<path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3"/>'),
    sword: st('<path d="M4 4l10 10M20 4 10 14M6 13l5 5M18 13l-5 5M5 19l2-2M19 19l-2-2"/>'),
    cal: st('<path d="M4 6h16v14H4zM4 10.500h16M8 3v5M16 3v5"/>'),
    bolt: st('<path d="M13 3 5 14h6l-1 7 9-11h-6z"/>'),
    sort: st('<path d="M3 7h6v6H3zM15 4h6v6h-6zM15 14h6v6h-6zM9 10h3M12 7v10M12 7h3M12 17h3"/>'),
    rain: st('<path d="M5 4v5M12 4v9M19 4v4M5 13v.01M12 17v.01M19 12v.01M4 20h16"/>'),
    steps: st('<path d="M3 20h5v-5h5v-5h5V5h3"/>'),
    eye: st('<path d="M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3"/>'),
    pen: st('<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>'),
    folk: st(
      '<circle cx="9" cy="8" r="3.500"/><circle cx="17" cy="9.500" r="2.500"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M16 14.500c3 0 5 1.500 5 5"/>',
    ),
    target: st('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    gear: st(
      '<circle cx="12" cy="12" r="3"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',
    ),
    warn: st('<path d="M12 3 2.500 20h19zM12 10v4M12 17v.01"/>'),
    check: st('<path d="M4 12.500l5 5L20 6.500"/>'),
    cut: st('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 8 20 18M8.500 16 20 6"/>'),
    fire: fi(
      `<path d="M12 1.500c1 4.500 7.500 6.500 7.500 13a7.500 7.500 0 0 1-15 0c0-3.500 2-5 3-7 .8 1.500 1.500 2.500 2.500 3C11 7.500 9.500 5 12 1.500z" fill="#ff6a4d" ${K}/><path d="M12 11.500c.8 2.200 3.200 2.700 3.200 5.200a3.200 3.200 0 0 1-6.400 0c0-2.500 2.400-2.700 3.200-5.200z" fill="#ffdf6b"/>`,
    ),
    coin: fi(
      `<circle cx="12" cy="12" r="9.500" fill="#ffcf4a" ${K}/><circle cx="12" cy="12" r="5.800" fill="none" stroke="#d1901f" stroke-width="1.800"/><path d="M12 9v6" stroke="#d1901f" stroke-width="2" stroke-linecap="round"/>`,
    ),
    heart: fi(
      `<path d="M12 21C-1 12.500 3.500 2.500 9 3.500c2 .4 3 2.500 3 2.500s1-2.100 3-2.500c5.500-1 10 9-3 17.500z" fill="#ff4d6d" ${K}/><path d="M6.500 8.500c.2-1.500 1.200-2.300 2.300-2.300" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>`,
    ),
    star: fi(
      `<path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z" fill="#ffcf4a" ${K}/>`,
    ),
    star0: fi(
      `<path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z" fill="#24102d" fill-opacity=".45" stroke="#fff" stroke-opacity=".5" stroke-width="1.500"/>`,
    ),
    te: fi(
      `<path d="M14.500 14.500 21 21" stroke="#24102d" stroke-width="6" stroke-linecap="round"/><path d="M14.500 14.500 21 21" stroke="#c98a4f" stroke-width="3" stroke-linecap="round"/><circle cx="9.500" cy="9.500" r="7" fill="#bfeaff" ${K}/><path d="M6 8.500c.5-1.700 1.800-2.600 3.300-2.600" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    ),
    tf: fi(
      `<path d="M2 5.500h7l2 2.500h11v12H2z" fill="#ffcf4a" ${K}/><path d="M5 11h14v6H5z" fill="#fffaf0" stroke="#24102d" stroke-width="1.200"/><path d="M7 13h9M7 15h6" stroke="#b7a68c" stroke-width="1.300"/>`,
    ),
    ts: fi(
      `<path d="M12 2l9 3v6.500c0 5.500-4 8.700-9 10.500-5-1.800-9-5-9-10.500V5z" fill="#5fc9ff" ${K}/><path d="M12 5v14c-3.500-1.500-6.500-4-6.500-8V7z" fill="#fff" fill-opacity=".45"/>`,
    ),
    tc: fi(
      `<path d="M4 9h13v6.500a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#fffaf0" ${K}/><path d="M17 11h2a2.300 2.300 0 0 1 0 5h-2" fill="none" ${K}/><path d="M5.200 10.500h10.600v2H5.200z" fill="#8d5a3a"/><path d="M8 6.500c1-1.200 0-2 1-3.500M12.500 6.500c1-1.200 0-2 1-3.500" fill="none" stroke="#a08fb0" stroke-width="1.700" stroke-linecap="round"/>`,
    ),
    xp: fi(
      `<path d="M12 1.500l9 5.200v10.600l-9 5.200-9-5.200V6.700z" fill="#9166f5" ${K}/><path d="M12.800 6.500 8.500 13h3.200l-.6 4.500 4.500-6.700h-3.300z" fill="#fff"/>`,
    ),
    stamp: fi(
      `<path d="M9.500 12C6.500 9 7.500 3 12 3s5.500 6 2.500 9l1 3H8.500z" fill="#c98a4f" ${K}/><path d="M3.500 15h17v3.500h-17z" fill="#e0a868" ${K}/><path d="M3 19h18v2.500H3z" fill="#ff4d5e" ${K}/>`,
    ),
    trap: st('<path d="M12 3 2.500 20h19zM12 10v4M12 17v.01"/>'),
    down: st('<path d="M12 4v11M7 10.500l5 5 5-5M4 20h16"/>'),
    up: st('<path d="M12 16V5M7 9.500l5-5 5 5M4 20h16"/>'),
    phone: st('<path d="M7 2.500h10v19H7zM11 18.500h2"/>'),
    info: st('<circle cx="12" cy="12" r="9.500"/><path d="M12 11v5.500M12 7.500v.01"/>'),
    mus: st('<path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z"/>'),
  };
  /* **word** becomes a word you can tap if the glossary knows it */
  const inl = (s) =>
    esc(s).replace(/\*\*([^*]+)\*\*/g, (m, a) => {
      const k = a.toLowerCase().replace(/&#39;/g, "'").replace(/&amp;/g, "&");
      return G.W[k] ? `<button class="wd" data-a="word" data-v="${esc(k)}">${a}</button>` : `<b>${a}</b>`;
    });
  function txt(p) {
    if (Array.isArray(p)) return p.map(txt).join("");
    p = String(p);
    if (p.startsWith("|")) {
      const r = p
        .trim()
        .split("\n")
        .map((x) => x.replace(/^\||\|$/g, "").split("|"));
      return `<div class="sc"><table><tr>${r[0].map((c) => `<th>${inl(c)}</th>`).join("")}</tr>${r
        .slice(1)
        .map((x) => `<tr>${x.map((c) => `<td>${inl(c)}</td>`).join("")}</tr>`)
        .join("")}</table></div>`;
    }
    let h = "",
      l = "";
    const end = () => {
      if (l) {
        h += `</${l}>`;
        l = "";
      }
    };
    for (const x of p.split("\n")) {
      const a = /^- (.*)/.exec(x),
        b = /^\d+\.\s(.*)/.exec(x),
        k = a ? "ul" : b ? "ol" : "";
      if (k !== l) {
        end();
        if (k) {
          h += `<${k}>`;
          l = k;
        }
      }
      h += k ? `<li>${inl((a || b)[1])}</li>` : x.trim() ? `<p>${inl(x)}</p>` : "";
    }
    end();
    return h;
  }

  /* ---------- small moving pictures: <canvas data-pic="mon:d1c" | "face:sarah" | "who:adam" | "boss:d1" | "tool:e"> ---------- */
  const { monster, person, head, pet, LOOKS, SUITS, shadow, Z, at, alpha } = ART;
  function paint(cv, t) {
    const r = cv.clientWidth,
      h = cv.clientHeight;
    if (!r || !h) return;
    const d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(r * d) || cv.height !== Math.round(h * d)) {
      cv.width = Math.round(r * d);
      cv.height = Math.round(h * d);
    }
    const c = cv.getContext("2d");
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, r, h);
    const [k, v, m] = cv.dataset.pic.split(":"),
      s = Math.min(r, h);
    c.save();
    if (k === "mon" || k === "boss") {
      const q = k === "mon" ? G.RK[v] : null,
        b = k === "boss" ? WORLD.bossLook(v) : null,
        z = (s / (k === "boss" ? 150 : 134)) * (m === "small" ? 0.8 : 1);
      c.translate(r / 2, h - s * 0.115);
      c.scale(z, z);
      shadow(c, 0, 2, 40, 0.28);
      monster(c, q ? q.b : b.type, q ? q.c : b.hue, q ? q.a : b.acc, {
        t: t + v.length,
        m: m && m !== "small" ? m : "idle",
        seed: v.length,
      });
    } else if (k === "shade") {
      c.translate(r / 2, h - s * 0.115);
      const z = s / 134;
      c.scale(z, z);
      const q = G.RK[v];
      monster(c, q.b, q.c, q.a, { t: 1, seed: 2 });
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = "source-atop";
      c.fillStyle = "rgba(36,16,54,.9)";
      c.fillRect(0, 0, cv.width, cv.height);
    } else if (k === "face") {
      const q = LOOKS[v] || LOOKS.daniel,
        z = s / 62;
      c.translate(r / 2 - 1 * z, h * 0.53);
      c.scale(z, z);
      const me = v === "adam";
      if (!me || 1) {
        ART.F(c, "M-24 40C-24 24 -10 18 2 18C14 18 28 24 28 40Z", me ? SUITS[G.S.wear.suit] : q.suit, { dx: -5 });
      }
      head(c, q, { t, mood: m || "idle", talk: cv.dataset.talk === "1", hatK: me ? G.S.wear.hat || null : null });
    } else if (k === "who") {
      const q = LOOKS[v] || LOOKS.daniel,
        z = h / 124;
      c.translate(r / 2 - 2, h - 6 * z);
      c.scale(z, z);
      shadow(c, 0, 2, 20, 0.28);
      const me = v === "adam";
      if (me && G.S.wear.pet && m !== "solo") {
        at(c, 34, 0, 0, -1, () => pet(c, G.S.wear.pet, { t }), 1);
      }
      person(c, q, {
        t,
        mood: cv.dataset.mood || "idle",
        pose: cv.dataset.pose || "stand",
        hold: cv.dataset.hold || null,
        talk: cv.dataset.talk === "1",
        suit: me ? SUITS[cv.dataset.suit || G.S.wear.suit] : null,
        hatK: me ? (cv.dataset.hat ?? G.S.wear.hat) || null : null,
      });
    } else if (k === "pet") {
      const z = s / 88,
        up = v === "owl" || v === "drone" ? 30 : 0;
      c.translate(r / 2, h - (10 - up) * z);
      c.scale(z, z);
      if (v) pet(c, v, { t });
    } else if (k === "spot") {
      c.translate(r / 2, h / 2);
      c.scale(2.3, 2.3);
      ART.SPOT[+v][2](c);
    }
    c.restore();
  }
  let pics = [];
  const scan = () => {
    pics = $$("canvas[data-pic]");
  };
  let pt = 0,
    pl = 0;
  (function loop(ms) {
    requestAnimationFrame(loop);
    if (document.hidden || ms - pl < 40 || !pics.length) return;
    pt = ms / 1000;
    pl = ms;
    for (const c of pics)
      if (c.isConnected && !(c.dataset.still && c.dataset.done)) {
        const b = c.getBoundingClientRect();
        if (b.bottom < -40 || b.top > innerHeight + 40) continue;
        paint(c, pt);
        c.dataset.done = 1;
      }
  })(0);
  const paintAll = () => {
    scan();
    pics.forEach((c) => paint(c, pt || 1));
  };
  new MutationObserver(() => {
    scan();
    for (const c of pics)
      if (!c.dataset.done) {
        paint(c, pt || 1);
        c.dataset.done = 1;
      }
  }).observe($("#app"), { childList: true, subtree: true });

  /* ---------- the card ---------- */
  const P = $("#panel"),
    over = $("#over");
  let open = false;
  const sideways = () => WORLD.W >= 1060 || (WORLD.W >= 640 && WORLD.H < 560); /* wide windows and phones on their side */
  function measure() {
    const s = P.classList.contains("side") && open;
    const x = P.offsetLeft;
    $("#bhud").style.right = s ? WORLD.W - x + 18 + "px" : "";
    const ts = $("#toasts").style;
    ts.left = s ? x / 2 + "px" : "";
    ts.width = s ? x - 24 + "px" : "";
    if (!open) {
      WORLD.panel(null);
      return;
    }
    WORLD.panel(
      s
        ? { side: "r", size: WORLD.W - x - 2 }
        : { side: "b", size: P.offsetHeight - 20 + (P.classList.contains("dlg") && WORLD.W >= 760 ? 34 : 0) },
    );
  }
  new ResizeObserver(measure).observe(P);
  /* o: head html, body html, foot html, tone ok|no */
  function panel(o) {
    $$(".ttl", over).forEach((e) => e.classList.add("bye"));
    const sd = sideways() && (!o.dlg || WORLD.H < 560);
    if (open && (P.classList.contains("side") !== sd || P.classList.contains("dlg") !== (!!o.dlg && !sd))) {
      P.style.transition = "none";
      setTimeout(() => (P.style.transition = ""), 40);
    }
    P.classList.toggle("side", sd);
    P.classList.toggle("dlg", !!o.dlg && !sd);
    P.innerHTML = `${o.head || ""}<div class="pb${o.still ? " still" : ""}">${o.body || ""}</div>${o.foot ? `<div class="pf ${o.tone || ""}">${o.foot}</div>` : ""}`;
    if (!open) {
      open = true;
      P.offsetWidth;
      P.classList.add("on");
    }
    measure();
    const pb = $(".pb", P);
    pb.scrollTop = 0;
    if (o.still) {
      const k = $(".op.ok", pb);
      if (k) {
        const a = k.getBoundingClientRect(),
          b = pb.getBoundingClientRect();
        if (a.bottom > b.bottom - 8) pb.scrollTop = a.bottom - b.bottom + 14;
      }
    }
    (P.querySelector("[data-f]") || P.querySelector(".pf .b"))?.focus({ preventScroll: true });
  }
  /* the name that sits on the edge of a speech card */
  const lum = (c) => {
    const [r, g, b] = ART.rgb(c).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const tag = (name, role, c, k = 0.08) => {
    let col = ART.dk(c, k);
    while (lum(col) > 0.17 && k < 0.7) col = ART.dk(c, (k += 0.05));
    return `<div class="nt" style="--c:${col}">${esc(name)}${role ? `<small>${esc(role)}</small>` : ""}</div>`;
  };
  /* change the foot only, after an answer */
  function foot(h, tone = "") {
    let f = $(".pf", P);
    if (!f) {
      f = document.createElement("div");
      P.append(f);
    }
    f.className = "pf " + tone;
    f.innerHTML = h;
    measure();
    ($("[data-f]", f) || $(".b", f))?.focus({ preventScroll: true });
  }
  function shut() {
    if (!open) return;
    open = false;
    P.classList.remove("on");
    measure();
  }
  const headr = (t, pic, sub, x = "") =>
    `<div class="ph">${pic ? `<canvas data-pic="${pic}"></canvas>` : ""}<h2>${sub ? `<span class="who">${esc(sub)}</span>` : ""}${esc(t)}</h2>${x}</div>`;

  /* ---------- sheets and notes ---------- */
  function sheet(h, k = "") {
    SFX.open();
    const d = document.createElement("div");
    d.className = "sheet " + k;
    d.dataset.a = "shut";
    d.innerHTML = `<div role="dialog" aria-modal="true">${h}</div>`;
    over.append(d);
    scan();
    ($("[data-f]", d) || $(".b", d) || $("button", d))?.focus({ preventScroll: true });
    return d;
  }
  const unsheet = () => {
    const s = $$(".sheet", over);
    if (!s.length) return false;
    s.at(-1).remove();
    scan();
    return true;
  };
  const clear = () => {
    over.innerHTML = "";
    scan();
  };
  function toast(t, ic = "", pic = "") {
    const d = document.createElement("div");
    d.className = "toast";
    d.innerHTML = (pic ? `<canvas data-pic="${pic}"></canvas>` : ic ? IC[ic] : "") + `<span>${esc(t)}</span>`;
    $("#toasts").append(d);
    setTimeout(() => d.remove(), 2350);
  }
  /* story text appears letter by letter; a tap finishes it */
  function typed(el, html, done) {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      el.innerHTML = html;
      done?.();
      return () => {};
    }
    el.innerHTML = html;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
      n = [];
    while (w.nextNode()) n.push([w.currentNode, w.currentNode.data]);
    n.forEach((a) => (a[0].data = ""));
    let i = 0,
      j = 0,
      fin = false,
      k = 0;
    const end = () => {
      if (fin) return;
      fin = true;
      clearInterval(iv);
      n.forEach((a) => (a[0].data = a[1]));
      done?.();
    };
    const iv = setInterval(() => {
      if (!el.isConnected) {
        clearInterval(iv);
        return;
      }
      for (let q = 0; q < 2; q++) {
        if (i >= n.length) {
          end();
          return;
        }
        n[i][0].data = n[i][1].slice(0, ++j);
        if (j >= n[i][1].length) {
          i++;
          j = 0;
        }
      }
      if (++k % 3 === 0) SFX.type();
    }, 22);
    return end;
  }

  /* ---------- big moments ---------- */
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function versus(pic, name, say, c1, c2) {
    const d = document.createElement("div");
    d.className = "vs";
    d.style.cssText = `--v1:${c1};--v2:${c2}`;
    d.innerHTML = `<div class="h l"><canvas data-pic="who:adam:solo" data-hold="stamp" data-mood="focus"></canvas></div><div class="h r"><canvas data-pic="${pic}:mad"></canvas></div><div class="x">VS</div><div class="t"><h2>${esc(name)}</h2><p>${esc(say)}</p></div>`;
    over.append(d);
    scan();
    d.offsetWidth;
    d.classList.add("on");
    SFX.boss();
    let go;
    const p = new Promise((r) => (go = r));
    d.onclick = () => go();
    const k = (e) => {
      if (["Enter", " "].includes(e.key)) {
        e.preventDefault();
        e.stopPropagation();
        go();
      }
    };
    setTimeout(() => document.addEventListener("keydown", k, true), 300);
    setTimeout(() => go(), 2600);
    await p;
    document.removeEventListener("keydown", k, true);
    d.classList.add("off");
    wait(430).then(() => d.remove());
    await wait(260);
  }
  function title(k, h, p) {
    const d = document.createElement("div");
    d.className = "ttl";
    d.innerHTML = `<div><div class="k">${esc(k)}</div><h2>${esc(h)}</h2><p>${esc(p)}</p></div>`;
    over.append(d);
    setTimeout(() => d.remove(), 2500);
  }
  const zc = (d, a) => Z[d].wall[a];
  /* a Risk card. big = full text */
  const card = (id, gold) => {
    const r = G.RK[id],
      t = G.TX[id];
    return `<div class="mc${gold ? " gold" : ""}" style="--z1:${zc(t.d, 0)};--z2:${zc(t.d, 1)}"><div class="front"><canvas data-pic="mon:${id}"></canvas><section><h3>${esc(r.n)}</h3><p>${esc(r.beat)}</p></section></div><div class="back"></div></div>`;
  };

  /* ---------- the whiteboard: one simple picture per floor ---------- */
  const AR = `<svg viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 13Q13 10 27 12M19 5l8 7-8 7"/></svg>`;
  const MC = ["#2f6fd6", "#0f9f74", "#d97a16", "#8a4fd8", "#d6336c", "#0c93a6", "#6a7a18"];
  const hb = (s, k, m, x = "", hi) => {
    const [a, b] = String(s).split("|");
    return `<div class="hb${hi ? " hi" : ""} ${x}" style="--k:${k}${hi ? "" : `;--m:${m || MC[0]}`}">${esc(a)}${b ? `<small>${esc(b)}</small>` : ""}</div>`;
  };
  function picture(p) {
    let h = "",
      n = 0;
    const cap = (k) => `<p class="cap" style="--k:${k}">${esc(p.n)}</p>`;
    if (p.k === "flow") {
      h = `<div class="flow">${p.i.map((x, i) => (i ? `<div class="ar" style="--k:${i - 0.4}">${AR}</div>` : "") + hb(x, i, MC[0], "", p.hi === i)).join("")}</div>`;
      n = p.i.length;
    }
    if (p.k === "vs") {
      h = `<div class="two">${[p.a, p.b]
        .map(
          (q, j) =>
            `<div class="hb" style="--k:${j * 1.5};--m:${MC[j]}"><h4>${esc(q[0])}</h4>${q
              .slice(1)
              .map((x) => `<p>${esc(x)}</p>`)
              .join("")}</div>`,
        )
        .join("")}</div>`;
      n = 4;
    }
    if (p.k === "stack") {
      const N = p.i.length;
      h = `<div class="stk">${p.top ? `<div class="e">${esc(p.top)}</div>` : ""}${p.i.map((x, i) => hb(x, i, MC[i % 7], "").replace('style="', `style="--w:${Math.round((N > 5 ? [88] : [58 + (34 / (N - 1 || 1)) * i])[0])}%;`)).join("")}${p.bot ? `<div class="e">${esc(p.bot)}</div>` : ""}</div>`;
      n = N;
    }
    if (p.k === "sum") {
      h = `<div class="sumr">${p.i.map((x, i) => (i % 2 ? `<span class="o" style="--k:${i}">${esc(x)}</span>` : hb(x, i, MC[(i / 2) % 7], "", p.hi === i))).join("")}</div>`;
      n = p.i.length;
    }
    if (p.k === "rows") {
      h = `<div class="rws">${p.i.map((x, i) => `<div style="--k:${i}">${hb(x[0], 0, MC[i % 7])}${AR}<span>${esc(x[1])}</span></div>`).join("")}</div>`;
      n = p.i.length;
    }
    if (p.k === "bars") {
      const m = Math.max(...p.i.map((x) => x[1]));
      h = `<div class="brs">${p.i.map((x, i) => `<span>${esc(x[0])}</span><i style="--w:${(x[1] / m) * 78}%;--k:${i};--m:${x[1] >= m ? "#e0344c" : MC[0]}"><b>${x[1]}${p.u || ""}</b></i>`).join("")}</div>`;
      n = 5;
    }
    if (p.k === "loop") {
      const N = p.i.length,
        R = 38;
      let a = "";
      p.i.forEach((x, i) => {
        const q = -Math.PI / 2 + (i / N) * Math.PI * 2 + 0.34,
          w = q + (Math.PI * 2) / N - 0.68;
        const f = (v) => [(125 + Math.cos(v) * 92).toFixed(1), (100 + Math.sin(v) * 74).toFixed(1)],
          [x0, y0] = f(q),
          [x1, y1] = f(w),
          [mx, my] = [(125 + Math.cos((q + w) / 2) * 99).toFixed(1), (100 + Math.sin((q + w) / 2) * 80).toFixed(1)];
        a += `<path d="M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}" marker-end="url(#ah)"/>`;
      });
      h = `<div class="lup"><svg viewBox="0 0 250 200" fill="none" stroke="#2b2440" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1l7 4-7 4" fill="none" stroke="#2b2440" stroke-width="2"/></marker></defs>${a}</svg><div class="ctr">${esc(p.c)}</div>${p.i
        .map((x, i) => {
          const q = -Math.PI / 2 + (i / N) * Math.PI * 2;
          return hb(x, i, MC[i % 7]).replace(
            'style="',
            `style="--x:${(50 + Math.cos(q) * (N > 4 ? 33 : 35)).toFixed(1)}%;--y:${(50 + Math.sin(q) * 39).toFixed(1)}%;`,
          );
        })
        .join("")}</div>`;
      n = N;
    }
    if (p.k === "tree") {
      h = `${hb(p.r, 0, "#e0344c")}<div style="height:10px"></div><div class="rws">${p.i.map((x, i) => `<div style="--k:${i + 1}">${hb(x[0], 0, MC[i])}${AR}<span><b>${esc(x[1])}</b></span></div>`).join("")}</div>`;
      n = 4;
    }
    if (p.k === "four") {
      h = `<div class="two">${p.i.map((x, i) => hb(x, i, MC[i], "")).join("")}</div>`;
      n = 4;
    }
    if (p.k === "updown") {
      h = `<div class="two">${[
        [p.ul, p.up, "#e0344c", "&#8593;"],
        [p.dl, p.dn, "#0f9f74", "&#8595;"],
      ]
        .map(
          ([t, a, m, s], j) =>
            `<div class="hb" style="--k:${j * 2};--m:${m}"><h4>${s} ${esc(t)}</h4>${a.map((x) => `<p>${esc(x)}</p>`).join("")}</div>`,
        )
        .join("")}</div>`;
      n = 4;
    }
    if (p.k === "apart") {
      h = `<div class="rws">${p.i.map((x, i) => `<div style="--k:${i};grid-template-columns:minmax(0,1fr) 30px minmax(0,1fr)">${hb(x[0], 0, MC[0])}<svg viewBox="0 0 24 24" fill="none" stroke="#e0344c" stroke-width="4" stroke-linecap="round" aria-label="keep apart from"><path d="M5 5l14 14M19 5L5 19"/></svg>${hb(x[1], 0, MC[3])}</div>`).join("")}</div>`;
      n = 4;
    }
    if (p.k === "move") {
      h = `<svg class="big" viewBox="0 0 560 210" role="img" aria-label="${esc(p.go)} moves to the vendor. ${esc(p.stay)} stays with your company"><g fill="none" stroke-width="3" stroke-linejoin="round"><path d="M22 34Q120 26 216 32Q222 110 216 184Q120 190 24 184Q18 110 22 34Z" stroke="#2f6fd6" fill="#eaf1fd"/><path d="M344 34Q440 26 538 32Q544 110 538 184Q440 190 346 184Q340 110 344 34Z" stroke="#8a4fd8" fill="#f3ecfd"/><path d="M190 82Q280 58 366 80M352 68l15 12-16 11" stroke="#0f9f74" stroke-width="4" stroke-linecap="round"/><path d="M42 134Q119 120 198 134Q208 152 196 166Q119 178 44 166Q30 152 42 134Z" stroke="#e0344c" fill="#fde9ec"/></g><g fill="#2b2440" text-anchor="middle" font-size="27"><text x="119" y="66">${esc(p.from)}</text><text x="441" y="66">${esc(p.to)}</text><text x="278" y="46" fill="#0f7f5c">${esc(p.go)}</text><text x="119" y="158" fill="#c0213a">${esc(p.stay)}</text></g><text x="119" y="112" text-anchor="middle" font-size="27" fill="#6a5f80">stays here:</text></svg>`;
      n = 3;
    }
    if (p.k === "tri") {
      h = `<svg class="big" viewBox="0 0 420 260" role="img" aria-label="${esc(p.i.join(", "))} around ${esc(p.c)}" style="max-width:420px"><path d="M210 44Q276 128 352 208Q210 216 68 208Q140 128 210 44Z" fill="#fff6dd" stroke="#d97a16" stroke-width="4" stroke-linejoin="round"/><g font-size="27" text-anchor="middle" fill="#2b2440"><text x="210" y="30">${esc(p.i[0])}</text><text x="62" y="240">${esc(p.i[1])}</text><text x="356" y="240">${esc(p.i[2])}</text><text x="210" y="160" fill="#c0213a" font-size="31">${esc(p.c)}</text></g></svg>`;
      n = 2;
    }
    if (p.k === "berg") {
      h = `<svg class="big" viewBox="0 0 520 290" role="img" aria-label="${esc(p.top)} above the water. Below: ${esc(p.under.join(", "))}"><path d="M0 92H520V290H0Z" fill="#dff1fb"/><path d="M208 92L236 40L262 20L286 48L318 92Z" fill="#fff" stroke="#2f6fd6" stroke-width="3.500" stroke-linejoin="round"/><path d="M150 96L372 96L398 170L330 262L226 278L130 206Z" fill="#b9e0f5" stroke="#2f6fd6" stroke-width="3.500" stroke-linejoin="round"/><path d="M0 92Q22 84 44 92T88 92T132 92T176 92T220 92T264 92T308 92T352 92T396 92T440 92T484 92T528 92" fill="none" stroke="#2f6fd6" stroke-width="3"/><g text-anchor="middle" fill="#2b2440"><text x="400" y="56" font-size="25" fill="#c0213a">${esc(p.top)}</text><path d="M322 56Q304 58 292 66" stroke="#c0213a" stroke-width="2.500" fill="none"/>${p.under.map((x, i) => `<text x="${[264, 218, 318, 232, 286][i]}" y="${[130, 168, 168, 206, 244][i]}" font-size="24">${esc(x)}</text>`).join("")}</g></svg>`;
      n = 2;
    }
    if (p.k === "trend") {
      h = `<svg class="big" viewBox="0 0 520 250" role="img" aria-label="Use climbs towards the limit. Act before it gets there"><path d="M44 18V214H506" fill="none" stroke="#2b2440" stroke-width="3" stroke-linecap="round"/><path d="M46 62Q270 58 500 62" stroke="#e0344c" stroke-width="3" stroke-dasharray="10 8" fill="none"/><path d="M50 196Q170 186 250 152T420 62L452 34" fill="none" stroke="#2f6fd6" stroke-width="5" stroke-linecap="round"/><circle cx="268" cy="143" r="12" fill="#fff" stroke="#0f9f74" stroke-width="5"/><path d="M438 22l20 24M460 20l-24 26" stroke="#e0344c" stroke-width="5" stroke-linecap="round"/><g font-size="24" fill="#2b2440"><text x="58" y="50" fill="#c0213a">${esc(p.lim)}</text><text x="284" y="172" fill="#0b7a56">${esc(p.act)}</text><text x="452" y="92" fill="#c0213a">${esc(p.end)}</text><text x="446" y="240">Time</text><text x="54" y="182">Use</text></g></svg>`;
      n = 2;
    }
    if (p.k === "line") {
      const s = p.spans.map((x) => x.split("|"));
      h = `<svg class="big" viewBox="0 0 560 216" role="img" aria-label="${esc(p.spans.join(", "))}"><path d="M24 118Q280 112 536 118M526 108l12 10-12 10" fill="none" stroke="#2b2440" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M92 92Q180 78 262 92" stroke="#2f6fd6"/><path d="M290 92Q376 78 462 92" stroke="#d97a16"/></g><path d="M276 100l-14 22h16l-8 24 26-32h-16l10-14z" fill="#e0344c"/><circle cx="84" cy="117" r="9" fill="#2f6fd6"/><circle cx="470" cy="117" r="9" fill="#0f9f74"/><g text-anchor="middle" fill="#2b2440"><text x="172" y="36" font-size="36" fill="#2f6fd6">${esc(s[0][0])}</text><text x="172" y="68" font-size="27">${esc(s[0][1])}</text><text x="384" y="36" font-size="36" fill="#c0610a">${esc(s[1][0])}</text><text x="384" y="68" font-size="27">${esc(s[1][1])}</text><text x="92" y="158" font-size="27">${esc(p.pts[0])}</text><text x="280" y="192" font-size="29" fill="#c0213a">${esc(p.pts[1])}</text><text x="464" y="158" font-size="27">${esc(p.pts[2])}</text></g></svg>`;
      n = 2;
    }
    if (p.k === "blocks") {
      let k = 0;
      h = `<div class="blk">${p.rows.map((r, i) => `<div><span>${esc(r[0])}</span>${r[1].map((x, j) => hb(x, k++, j ? MC[2] : MC[0])).join("")}</div>`).join("")}</div>`;
      n = 5;
    }
    if (p.k === "share") {
      h = `<div class="shr"><span></span>${p.cols.map((x) => `<b>${esc(x)}</b>`).join("")}${p.rows.map((r, i) => `<span>${esc(r[0])}</span>` + r[1].map((v, j) => `<div class="hb" style="--k:${i};--m:${v ? "#e0344c" : "#0f9f74"}">${esc(v ? p.a : p.b)}</div>`).join("")).join("")}</div>`;
      n = 4;
    }
    return `<div class="wb">${h}${cap(n + 0.6)}</div>`;
  }

  EXPOSE(UI, {
    $,
    $$,
    esc,
    cap,
    IC,
    inl,
    txt,
    panel,
    tag,
    foot,
    shut,
    headr,
    sheet,
    unsheet,
    clear,
    toast,
    typed,
    versus,
    title,
    card,
    picture,
    paintAll,
    scan,
    wait,
    zc,
    measure,
    get open() {
      return open;
    },
  });
}
