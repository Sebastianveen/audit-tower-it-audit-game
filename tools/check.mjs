/* Checks the texts of Audit Tower: node tools/check.mjs */
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const got = {};
const box = vm.createContext({ DATA: (n, v) => (got[n] = v) });
for (const f of readdirSync(root + "data")) vm.runInContext(readFileSync(root + "data/" + f, "utf8"), box, { filename: f });

const wrong = [];
const say = (where, what) => wrong.push(where + ": " + what);
const floors = ["basics", "domain1", "domain2", "domain3", "domain4", "domain5"].flatMap((n) => got["floors-" + n]);
const ids = new Set(floors.map((t) => t.id));
let questions = 0;

const checkQuestion = (q, where) => {
  questions++;
  if (!q.q) say(where, "no question text");
  if (!Array.isArray(q.o) || q.o.length !== 4) return say(where, "a question needs 4 answers");
  if (new Set(q.o.map((x) => x.trim().toLowerCase())).size !== 4) say(where, "two answers are the same");
  if (!Array.isArray(q.x) || q.x.length !== 4 || q.x.some((x) => !x)) say(where, "each answer needs a reason");
  if ((q.a ?? 0) !== 0) say(where, "the right answer has to be number 0");
};

for (const t of floors) {
  if (!t.title || !t.why || !t.body?.length || !t.terms?.length) say(t.id, "title, why, body or terms are missing");
  t.qs.forEach((q, i) => checkQuestion(q, t.id + " question " + i));
  if (!got.risks.floors.some((r) => r.id === t.id)) say(t.id, "no Risk lives on this floor");
}
for (const c of got.cases) c.qs.forEach((q, i) => checkQuestion(q, "case " + c.id + " question " + i));
for (const e of got.more.eco) for (const f of e.f) if (!ids.has(f)) say("topic " + e.c, "unknown floor " + f);
for (const [f, list] of Object.entries(got.more.links)) for (const [g] of list) if (!ids.has(f) || !ids.has(g)) say("link " + f, "unknown floor " + g);

const all = JSON.stringify(got);
for (const m of all.matchAll(/\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b/g)) {
  const [a, b, c, d] = m.slice(1).map(Number);
  const fine = [0, 10, 127, 169, 255].includes(a) || (a === 192 && b === 168) || (a === 172 && b > 15 && b < 32) || [a, b, c].join(".").match(/^(192\.0\.2|198\.51\.100|203\.0\.113)$/) || Math.max(a, b, c, d) > 255;
  if (!fine) say("address " + m[0], "please use 192.0.2.x, 198.51.100.x or 203.0.113.x");
}

console.log(`${floors.length} floors, ${questions} questions`);
if (wrong.length) {
  console.log(wrong.join("\n"));
  process.exit(1);
}
console.log("Everything looks fine.");
