const Z_UC = 0.497;
let ringBufferBytes = 0;
const MAX_BUFFER_BYTES = 16 * 1024 * 1024;
const bus = ('BroadcastChannel' in self) ? new BroadcastChannel('zormelo_core7_bus') : null;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

if (bus) {
  bus.onmessage = (e) => {
    if (e.data && e.data.type === 'ATOMIC_WIPE') {
      ringBufferBytes = 0;
    }
  };
}

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).then(async (res) => {
      const buf = await res.clone().arrayBuffer();
      ringBufferBytes += buf.byteLength;
      const pct = (ringBufferBytes / MAX_BUFFER_BYTES) * 100;
      if (pct >= 49.7) {
        ringBufferBytes = 0;
        if (bus) bus.postMessage({ type: 'SW_WIPED', bytes: buf.byteLength });
      } else if (bus) {
        bus.postMessage({ type: 'SW_PACKET', bytes: buf.byteLength, pct });
      }
      return res;
    }).catch(() => {
      if (bus) bus.postMessage({ type: 'SW_OFFLINE', floor: 220 });
      return new Response(JSON.stringify({ offline: true, floor: 220 }), {
        headers: { 'Content-Type': 'application/json' }
      });
    })
  );
});
