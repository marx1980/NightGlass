// Keeps a copy of NightGlass on the phone, so it opens without a connection.
// Online, the newest page always wins; the copy steps in when the network is missing or slower than WAIT.
// Raise the number when a file in FILES (other than the page itself) or in one of the folders below changes.
const CACHE = "nightglass-1", PAGE = "./", WAIT = 3000;
const FILES = [
  "manifest.webmanifest", "icons/icon-192.png", "icons/favicon.svg", "fonts/fonts.css",
  "fonts/barlow-400-latin.woff2", "fonts/barlow-400-latin-ext.woff2", "fonts/barlow-400-vietnamese.woff2",
  "fonts/barlow-500-latin.woff2", "fonts/barlow-500-latin-ext.woff2", "fonts/barlow-500-vietnamese.woff2",
  "fonts/barlow-600-latin.woff2", "fonts/barlow-600-latin-ext.woff2", "fonts/barlow-600-vietnamese.woff2",
  "fonts/instrument-latin.woff2", "fonts/instrument-latin-ext.woff2", "fonts/instrument-italic-latin.woff2", "fonts/instrument-italic-latin-ext.woff2",
];
const url = (path) => new URL(path, self.registration.scope).href;

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE, ...FILES].map((f) => new Request(url(f), { cache: "no-cache" })))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("nightglass-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// fetch the page in full and store it; a connection that dies halfway must not leave a broken copy
async function freshPage() {
  const r = await fetch(url(PAGE), { cache: "no-cache" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const page = new Response(await r.blob(), { headers: { "content-type": "text/html; charset=utf-8" } });
  await (await caches.open(CACHE)).put(url(PAGE), page.clone());
  return page;
}
async function openPage(fresh) {
  const kept = await caches.match(url(PAGE));
  if (!kept) return fresh;
  return Promise.race([fresh.catch(() => kept), new Promise((done) => setTimeout(done, WAIT, kept))]);
}
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET" || u.origin !== self.location.origin) return; // photos come straight from Wikipedia
  const path = u.origin + u.pathname;
  if (q.mode === "navigate") {
    if (path !== url(PAGE) && path !== url("index.html")) return;
    const fresh = freshPage();
    e.waitUntil(fresh.catch(() => {})); // a slow download still finishes and is there next time
    e.respondWith(openPage(fresh));
  } else if (FILES.some((f) => url(f) === path)) {
    e.respondWith(caches.match(path).then((kept) => kept || fetch(q)));
  } else if (path.startsWith(url("figures/")) || path.startsWith(url("moon/")) || path.startsWith(url("planets/")) || path.startsWith(url("photos/")) || path.startsWith(url("ages/"))) { // never change, so the first copy stays
    e.respondWith(caches.match(path).then((kept) => kept || fetch(q).then((r) => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(path, copy))); }
      return r;
    })));
  }
});
