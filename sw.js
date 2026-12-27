// cache-bust: 1798415723
// cache-bust: 1798413327
// cache-bust: 1798411019
// cache-bust: 1798407123
/* Core7 cache flush: 20261225T194435Z */
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () {
      return self.registration.unregister();
    }).then(function () {
      return self.clients.matchAll({ type: "window" });
    }).then(function (clients) {
      clients.forEach(function (c) { c.navigate(c.url); });
    })
  );
});
// cache-bump-1798409991
