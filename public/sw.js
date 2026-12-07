const CACHE_NAME = 'convertix-shell-v2';
const CACHE_PREFIX = 'convertix-shell-';
const appRoot = new URL('./', self.location.href);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.add(appRoot.href)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((cacheName) => cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME)
            .map((cacheName) => caches.delete(cacheName)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') {
    return;
  }

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== appRoot.origin || !requestUrl.pathname.startsWith(appRoot.pathname)) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      try {
        const response = await fetch(request);
        const cacheControl = response.headers.get('Cache-Control')?.toLowerCase() ?? '';

        if (
          response.status === 200 &&
          response.type === 'basic' &&
          !cacheControl.includes('no-store')
        ) {
          try {
            await cache.put(request, response.clone());
          } catch (error) {
            console.error('Unable to cache a Convertix response.', error);
          }
        }

        return response;
      } catch (error) {
        const cachedResponse = await cache.match(request);
        if (cachedResponse) {
          return cachedResponse;
        }

        if (request.mode === 'navigate') {
          const appShell = await cache.match(appRoot.href);
          if (appShell) {
            return appShell;
          }
        }

        throw error;
      }
    })(),
  );
});
