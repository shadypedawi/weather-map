const CACHE_NAME = 'wx-map-v12';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
 './icon.svg'
'./space-and-trends.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // APIێن زیندی هەردەم ژ ئینتەرنێتێ وەربگرە و ئۆفلاین کاش بکاربینە
  const isLiveApi =
    url.hostname.includes('open-meteo.com') ||
    url.hostname.includes('usgs.gov') ||
    url.hostname.includes('rainviewer.com') ||
    url.hostname.includes('opensky-network.org');

  if (isLiveApi) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // فایلێن ئەپێ (App Shell): Cache-first ل گەل نویکرنا پاشبنەما
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
