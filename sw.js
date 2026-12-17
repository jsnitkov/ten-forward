// Lets Ten-Forward open without a connection. Always prefers the live copy, so a
// new version shows up on the next online launch. Recipes are never cached here.
const CACHE = "ten-forward";
const FILES = ["./", "manifest.webmanifest", "icon.png", "fonts/plus-jakarta-sans.woff2"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const ours = FILES.some(f => new URL(f, self.registration.scope).pathname === url.pathname);
  if (e.request.method !== "GET" || url.origin !== location.origin || !ours) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const live = fetch(e.request).then(async r => {
      if (r.ok) await cache.put(url.pathname, r.clone());
      return r;
    });
    live.catch(() => {});
    // On a weak signal, use the saved copy rather than leaving a blank screen.
    const saved = await cache.match(url.pathname);
    if (!saved) return live;
    const slow = new Promise(ok => setTimeout(ok, 4000, saved));
    return Promise.race([live.catch(() => saved), slow]);
  })());
});
