/* ToolkitSmith service worker — offline-ready app shell and tool pages */
const VERSION = 'toolkitsmith-v13';
const CORE = [
  './',
  './offline',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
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
  './assets/js/engines-image-pack.js',
  './assets/js/engines-webgen.js',
  './assets/js/engines-network.js',
  './assets/js/engines-chart.js',
  './assets/js/engines-biz.js',
  './assets/js/engines-cooking.js',
  './assets/js/engines-elec.js',
  './assets/js/engines-finance.js',
  './assets/js/engines-health.js',
  './assets/js/engines-home.js',
  './assets/js/engines-travel.js',
  './assets/js/data-biz.js',
  './assets/js/data-cooking.js',
  './assets/js/data-elec.js',
  './assets/js/data-finance.js',
  './assets/js/data-health.js',
  './assets/js/data-home.js',
  './assets/js/data-travel.js',
  './assets/chart.css',
  './assets/js/config.js',
  './assets/js/app.js',
  './assets/js/consent.js',
  './assets/js/contact.js',
  './assets/js/home-motion.js',
  './assets/vendor/gsap.min.js',
  './assets/vendor/ScrollTrigger.min.js',
  './assets/vendor/lenis.min.js',
  './assets/vendor/qrcode.js',
  './about/',
  './contact/',
  './privacy/',
  './terms/'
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
  if (url.origin !== self.location.origin) return; // ads and analytics go straight to the network

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match('./offline'))
    );
    return;
  }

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
        .catch(() => cached || Response.error());

      return cached || network;
    })
  );
});
