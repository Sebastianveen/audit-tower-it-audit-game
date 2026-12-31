"use strict";
/* Loads the texts of the game. Every file in data/ calls DATA("name", content).
   The files come in through script tags, so the game also works when you open index.html straight from a folder. */
const DATA = (name, content) => {
  DATA.got[name] = content;
};
DATA.got = {};
DATA.load = (name) =>
  DATA.got[name] !== undefined
    ? Promise.resolve(DATA.got[name])
    : new Promise((done, failed) => {
        const s = document.createElement("script");
        s.src = "data/" + name + ".js";
        s.onload = () => (DATA.got[name] !== undefined ? done(DATA.got[name]) : failed(new Error(name)));
        s.onerror = () => {
          s.remove();
          failed(new Error(name));
        };
        document.head.append(s);
      });
