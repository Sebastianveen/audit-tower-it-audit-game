"use strict";
/* Keeping the player's progress safe: a copy in a file, the Home Screen button, and play without internet.
   Progress lives in this browser only. Nothing is sent to anybody. */
const KEEP = {};
{
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const web = location.protocol === "https:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const SAFE = { "<": "‹", ">": "›", '"': "”", "`": "’" };
  let ask = null;

  /* opened from the Home Screen or as an installed app */
  KEEP.installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    ask = e;
    KEEP.onChange?.();
  });
  addEventListener("appinstalled", () => {
    ask = null;
    KEEP.onChange?.();
  });
  /* "ask": the browser can show its own install window. "ios": the player has to do it by hand. "": not possible here */
  KEEP.canInstall = () => (KEEP.installed() || !web ? "" : ask ? "ask" : ios ? "ios" : "");
  KEEP.install = async () => {
    if (!ask) return false;
    const e = ask;
    ask = null;
    e.prompt();
    const { outcome } = await e.userChoice;
    KEEP.onChange?.();
    return outcome === "accepted";
  };

  /* give the player a file: the share window on phones, a download everywhere else */
  KEEP.give = async (name, content, type = "text/plain") => {
    const file = new File([content], name, { type });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file] });
        return "shared";
      } catch (e) {
        if (e.name === "AbortError") return "";
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return "saved";
  };
  /* let the player pick a file, and read it. Files over 5 MB are certainly something else */
  KEEP.take = () =>
    new Promise((done) => {
      const i = document.createElement("input");
      i.type = "file";
      i.accept = ".txt,.json,text/plain,application/json";
      i.onchange = async () => {
        const f = i.files[0];
        done(!f ? null : f.size > 5e6 ? "" : await f.text());
        i.remove();
      };
      i.oncancel = () => {
        done(null);
        i.remove();
      };
      i.hidden = true;
      document.body.append(i);
      i.click();
    });

  /* A save file may come from anywhere. Keep plain values only, and swap the characters that could turn into page code.
     free: the names of fields that hold the player's own text. The game always escapes those when it shows them */
  KEEP.clean = (v, free = [], key = "", depth = 0) => {
    if (depth > 9) return null;
    if (typeof v === "string") return free.includes(key) ? v.slice(0, 20000) : v.replace(/[<>"`]/g, (c) => SAFE[c]).slice(0, 20000);
    if (typeof v === "number") return Number.isFinite(v) ? v : 0;
    if (typeof v === "boolean" || v === null) return v;
    if (Array.isArray(v)) return v.slice(0, 20000).map((x) => KEEP.clean(x, free, key, depth + 1));
    if (typeof v !== "object") return null;
    const out = {};
    for (const [k, x] of Object.entries(v)) {
      if (k === "__proto__" || k === "constructor" || k === "prototype" || /[<>"`]/.test(k) || k.length > 300) continue;
      out[k] = KEEP.clean(x, free, k, depth + 1);
    }
    return out;
  };

  /* Chrome and Edge do not ask the player here. Other browsers would, so there we leave it */
  KEEP.stay = () => {
    if (navigator.userAgentData) navigator.storage?.persist?.().catch(() => {});
  };
  /* play without internet */
  if (web && "serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  /* on a project page of GitHub the address says where the code is */
  KEEP.source = () => {
    const user = /^([\w-]+)\.github\.io$/.exec(location.hostname)?.[1];
    const repo = location.pathname.split("/")[1];
    return user && repo ? `https://github.com/${user}/${repo}` : "";
  };
}
