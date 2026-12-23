const SHELL_CACHE = "core7-shell-v1";
const DATA_CACHE = "core7-data-v1";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./core7-runtime-scheduler.js",
  "./core7_mission_visualizer.js",
  "./public/telemetry-client.js",
  "./public/latest.json",
  "./public/feed.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => Promise.allSettled(PRECACHE_URLS.map((u) => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== DATA_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isTelemetryJson =
    url.pathname.endsWith("/latest.json") || url.pathname.endsWith("/feed.json");

  if (isTelemetryJson) {
    // Stale-while-revalidate: instant offline/cached response + background refresh
    event.respondWith(
      caches.open(DATA_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const network = fetch(req)
          .then((res) => {
            if (res.ok) cache.put(req, res.clone());
            return res;
          })
          .catch(() => null);
        return cached || (await network) || Response.error();
      })
    );
    return;
  }

  // Cache-first for app shell and lazily imported core7_*.js modules
  event.respondWith(
    caches.open(SHELL_CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    })
  );
});

self.addEventListener("sync", (event) => {
  if (event.tag !== "core7-outbox-sync") return;
  event.waitUntil(
    self.clients.matchAll().then((clients) => {
      for (const client of clients) {
        client.postMessage({ type: "core7:flush-outbox" });
      }
    })
  );
});
