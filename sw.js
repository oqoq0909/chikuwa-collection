const CACHE = "chikuwa-collection-v21";
const ASSETS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
const BGM_ASSETS = ["bgm/bgm_title.mp3", "bgm/bgm_gameplay.mp3", "bgm/bgm_relaxed.mp3", "bgm/bgm_title.mp3.b64", "bgm/bgm_gameplay.mp3.b64", "bgm/bgm_relaxed.mp3.b64"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) =>
    c.addAll(ASSETS).then(() => Promise.allSettled(BGM_ASSETS.map((u) => c.add(u))))
  ).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request)));
});
