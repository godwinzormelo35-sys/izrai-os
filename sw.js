const CACHE_NAME = 'izrai-k10-v94';
const ASSETS = ['./', './index.html', './admin.html', './manifest.json',
  './icon-192.png',
  './icon-512.png', './auto_updater.js',
  './auth_session.js', './cedi_vault.js', './core1_pulse.js', './core2_lens.js', './core3_stream.js', './core4_worlds.js', './core5_link.js', './core6_tube.js', './core7_search.js', './dev_key_bridge.js', './device_compat.js', './dprk_threat_shield.js', './media_studio.js', './pwa_installer.js', './realtime_telemetry.js', './resilience_shield.js', './screen_cleaner.js', './supabase_bridge.js', './system_audit.js', './turbo_boost.js', './vault_sheet.js', './voice_sync.js', './zai_kernel.js', './zk_privacy_vault.js'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match('./index.html')))
    );
  }
});
