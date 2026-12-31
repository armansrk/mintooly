/* ToolkitSmith service worker — offline-first for the whole toolbox */
const VERSION = 'toolkitsmith-v9';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/og-image.png',
  './assets/img/privacy-art.svg',
  './assets/styles.css',
  './assets/theme-v2.css',
  './assets/js/tools-data.js',
  './assets/js/core.js',
  './assets/js/engines-text.js',
  './assets/js/engines-dev.js',
  './assets/js/engines-calc.js',
  './assets/js/engines-file.js',
  './assets/js/engines-webgen.js',
  './assets/js/config.js',
  './assets/js/app.js',
  './assets/js/consent.js',
  './assets/js/home-motion.js',
  './assets/vendor/gsap.min.js',
  './assets/vendor/ScrollTrigger.min.js',
  './assets/vendor/lenis.min.js',
  './assets/vendor/qrcode.js',
  './about/index.html',
  './contact/index.html',
  './privacy/index.html',
  './terms/index.html'
];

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
  if (url.origin !== self.location.origin) return; // let ads and third-party requests go to the network

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()));

      return cached || network;
    })
  );
});
