const CACHE_NAME = 'habit-tracker-cache-v3';
const urlsToCache = [
  '/',
  '/dashboard',
  '/login',
  '/signup',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // 1. Only cache GET requests
  if (event.request.method !== 'GET') return;

  // 2. Ignore non-http requests (like chrome-extension://)
  if (!event.request.url.startsWith('http')) return;

  event.respondWith(
    // Network-First Strategy
    fetch(event.request)
      .then(response => {
        // 3. Only cache valid, successful, first-party responses
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }

        // 4. Clone the response and save it to the cache
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseToCache);
        });

        return response;
      })
      .catch(() => {
        // 5. If Network fails (Offline), try serving from the cache
        return caches.match(event.request, { ignoreSearch: true }).then(cachedResponse => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // 6. If it's a page request and it completely fails, serve the root app shell
          if (event.request.mode === 'navigate') {
            return caches.match('/', { ignoreSearch: true });
          }
        });
      })
  );
});
