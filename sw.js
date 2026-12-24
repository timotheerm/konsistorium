// Henter altid den nyeste udgave, når der er internet. Uden internet bruges den gemte.
const LAGER = 'eksamenstraener';
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const side = await (await fetch('index.html', { cache: 'no-cache' })).text();
    const filer = [...side.matchAll(/(?:src|href)="((?:js|css|data)\/[^"]+)"/g)].map((x) => x[1]);
    await (await caches.open(LAGER)).addAll(['./', 'index.html', 'manifest.webmanifest', 'ikon-180.png', 'ikon-512.png', ...filer]);
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const lager = await caches.open(LAGER);
    try {
      const svar = await fetch(e.request, { cache: 'no-cache' });
      if (svar.ok) lager.put(e.request, svar.clone());
      return svar;
    } catch (f) { return (await lager.match(e.request, { ignoreSearch: true })) || Response.error(); }
  })());
});
