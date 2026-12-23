// Lar appen virke uten nett. Nettet brukes først, så nye versjoner kommer av seg selv.
const CACHE = 'hvor-lenge-til-v0.5';
const FILES = ['./', 'manifest.webmanifest', 'lang.js', 'places.txt', 'assets/baloo-2.woff2', 'assets/baloo-2-ext.woff2', 'assets/icon-180.png', 'assets/icon-192.png', 'assets/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('hvor-lenge-til-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Stedslisten og stemmene er store og endres sjelden. De lagres første gang de brukes
    if (e.request.url.endsWith('/places.txt') || e.request.url.includes('/voice/')) {
      const saved = await cache.match(e.request);
      if (saved) return saved;
    }
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 4000);
    try {
      const res = await fetch(e.request.url, { signal: stop.signal });
      if (res.ok) await cache.put(e.request, res.clone());
      return res;
    } catch {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      return hit || (e.request.mode === 'navigate' && await cache.match('./')) || Response.error();
    } finally { clearTimeout(timer); }
  })());
});
