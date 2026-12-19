/* Politik-Atlas – Service Worker: App offline nutzbar, Daten immer möglichst frisch */
const VERSION = "pa-v4";
const SHELL = ["./", "index.html", "app.js", "map.js", "data-laender.js", "data-wissen.js", "data-extra.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png"];
const FRESH = ["data-live.json", "data-korrekturen.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const fresh = FRESH.some(f => url.pathname.endsWith("/" + f)) || /\.(html|js)$|\/$/.test(url.pathname);
  if (fresh) {
    /* Netz zuerst, bei Funkloch aus dem Cache */
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })));
  }
});
