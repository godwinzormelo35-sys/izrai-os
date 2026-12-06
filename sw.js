const CACHE_NAME = 'izrai-k10-v59';
const ASSETS = [
  './',
  './index.html',
  './admin.html',
  './manifest.json',
  './zai_kernel.js',
  './supabase_bridge.js',
  './dev_key_bridge.js',
  './realtime_telemetry.js',
  './pwa_installer.js',
  './device_compat.js',
  './system_audit.js',
  './zk_privacy_vault.js',
  './search_bridge.js',
  './privacy_guard.js',
  './user_isolation.js',
  './voice_sync.js',
  './turbo_boost.js',
  './cedi_vault.js',
  './vault_sheet.js',
  './resilience_shield.js',
  './dprk_threat_shield.js',
  './auto_updater.js',
  './core1_pulse.js',
  './core2_lens.js',
  './core3_stream.js',
  './core4_worlds.js',
  './core5_link.js',
  './core6_tube.js',
  './core7_search.js',
  './screen_cleaner.js',
  './media_studio.js'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS).catch(() => {})));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-First with instant offline cache fallback so updates apply automatically
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
