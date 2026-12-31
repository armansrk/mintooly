/* ToolkitSmith service worker — offline-ready app shell with runtime caching */
const VERSION = 'toolkitsmith-v11';
const CORE = [
  './',
  './offline',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/styles.css?v=23e4ddf4',
  './assets/theme-v2.css?v=bd958012',
  './assets/js/tools-data.js?v=54cc1091',
  './assets/js/core.js?v=342d771b',
  './assets/js/config.js?v=76902b37',
  './assets/js/app.js?v=103687b2',
  './assets/js/consent.js?v=4684d3ca',
  './assets/js/contact.js?v=a9f0d0c1',
  './about/',
  './contact/',
  './privacy/',
  './terms/'
];

const cacheable = (response) => response && response.status === 200 && response.type === 'basic';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // ads and analytics go straight to the network

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (cacheable(response)) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match('./offline'))
    );
    return;
  }

  if (request.headers.has('range')) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (cacheable(response)) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => cached || Response.error());

      return cached || network;
    })
  );
});
