const CACHE = 'sahabat-city-v4';
const CORE = [
  '/', '/icon.svg', '/manifest.json',
  '/models/sahabat-male.glb', '/models/sahabat-female.glb',
  '/images/sahabat-menu-final.jpg', '/images/sahabat-game-scene.png',
  '/images/sahabat-boy.png', '/images/sahabat-girl.png', '/images/pak-rahman.png',
  '/images/sahabat-city-map.png',
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    try {
      const html = await (await fetch('/')).text();
      const assets = [...html.matchAll(/(?:src|href)="([^"]*_next\/static[^"]*)"/g)].map(match => match[1]);
      await Promise.all(assets.map(url => cache.add(url).catch(() => {})));
    } catch {}
  })());
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('sahabat-city-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || event.request.url.includes('/api/')) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match(event.request).then(cached => cached || (event.request.mode === 'navigate' ? caches.match('/') : new Response('Offline', {status:503})))));
});
