const CACHE_NAME = 'workout-pwa-v13';
const CORE_ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './favicon.svg', './apple-touch-icon.png', './icon-192.png', './icon-512.png', './fonts/be-vietnam-pro-latin-400-normal.woff2', './fonts/be-vietnam-pro-latin-500-normal.woff2', './fonts/be-vietnam-pro-latin-600-normal.woff2', './fonts/be-vietnam-pro-latin-700-normal.woff2', './fonts/be-vietnam-pro-vietnamese-400-normal.woff2', './fonts/be-vietnam-pro-vietnamese-500-normal.woff2', './fonts/be-vietnam-pro-vietnamese-600-normal.woff2', './fonts/be-vietnam-pro-vietnamese-700-normal.woff2'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_ASSETS.map(async asset => {
      try {
        const response = await fetch(asset, { cache: 'reload' });
        if (response.ok) await cache.put(asset, response);
      } catch (error) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => (key.startsWith('workout-pwa-') || key.startsWith('training-plan-')) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', response.clone()).catch(() => {});
          return response;
        }
        throw new Error('Navigation request failed');
      } catch (error) {
        return (await caches.match(request, { cacheName: CACHE_NAME })) || (await caches.match('./index.html', { cacheName: CACHE_NAME })) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request, { cacheName: CACHE_NAME });
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});