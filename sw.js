/* sw.js — Clean PWA Service Worker (wx-map-v34) */
const CACHE_NAME = 'wx-map-v34';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './space-and-trends.js',
  './assets/earth-night.jpg',
  './assets/earth-day.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of CORE_ASSETS) {
        try {
          await cache.add(url);
        } catch (_) {
          // ئەگەر فایلەک نەبوو، installـێ هەمیێ نەڕاوەستینە
        }
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('wx-map-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isCodeOrHtml =
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.json');

  // بۆ APIـێن زیندی (USGS / EONET): هەردەم نێتورک، و ئەگەر نەبوو کاش
  if (!isSameOrigin && (url.hostname.includes('earthquake.usgs.gov') || url.hostname.includes('eonet.gsfc.nasa.gov'))) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req))
    );
    return;
  }

  // بۆ HTML و JS و JSON: Network-First تا هەردەم کۆدێ نوی بهێت
  if (isSameOrigin && isCodeOrHtml) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // بۆ وێنە و میدیایێن دی: Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
