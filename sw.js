// Мини-service worker: кэширует только оболочку сайта (для установки на главный экран)
const C = "kino-shell-v1", FILES = ["./", "./index.html", "./manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
