const CACHE_NAME = 'izrai-k10-v18';
const ASSETS = [
  './',
  './index.html',
  './admin.html',
  './admin-manifest.json',
  './legal.html',
  './manifest.json',
  './zai_kernel.js',
  './search_bridge.js',
  './privacy_guard.js',
  './user_isolation.js',
  './voice_sync.js',
  './turbo_boost.js',
  './cedi_vault.js',
  './resilience_shield.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
