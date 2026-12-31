/* Keeps a copy of the game on the device, so that it also starts without internet.
   With internet, the newest files always win. */
const NAME = "audit-tower-";
const CACHE = NAME + "1";
const FILES = [
  "./",
  "index.html",
  "style.css",
  "manifest.webmanifest",
  "js/arcade.js",
  "js/art-core.js",
  "js/art-mon.js",
  "js/art-room.js",
  "js/data.js",
  "js/game.js",
  "js/keep.js",
  "js/main.js",
  "js/pages.js",
  "js/sound.js",
  "js/store.js",
  "js/ui.js",
  "js/world.js",
  "data/cases.js",
  "data/floors-basics.js",
  "data/floors-domain1.js",
  "data/floors-domain2.js",
  "data/floors-domain3.js",
  "data/floors-domain4.js",
  "data/floors-domain5.js",
  "data/games.js",
  "data/guide.js",
  "data/more.js",
  "data/plain.js",
  "data/risks.js",
  "data/words.js",
  "fonts/nunito.woff2",
  "fonts/patrick-hand.woff2",
  "fonts/tower-display.woff2",
  "img/icon-192.png",
  "img/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "no-cache" }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((all) => Promise.all(all.filter((k) => k.startsWith(NAME) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(answer(r));
});

async function answer(r) {
  const c = await caches.open(CACHE);
  const net = fetch(r.url, { cache: "no-cache" }).then((x) => {
    if (x.ok) c.put(r.url.split(/[?#]/)[0], x.clone());
    return x;
  });
  /* a slow line: after four seconds the stored copy is good enough */
  const slow = new Promise((done) => setTimeout(done, 4000));
  const first = await Promise.race([net.catch(() => null), slow]);
  if (first?.ok) return first;
  const kept = await c.match(r, { ignoreSearch: true });
  return (
    kept ||
    net.catch(
      () => new Response("This page is not stored on your device yet. Connect to the internet and open it once more.", { status: 503 }),
    )
  );
}
