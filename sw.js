const SHELL_CACHE = "zml-core7-shell-v7";
const ASSET_CACHE = "zml-core7-assets-v7";
const MAX_ASSETS = 60;
const MAX_ASSET_BYTES = 2 * 1024 * 1024;
const NAV_TIMEOUT_MS = 3500;
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/zml_app_icon.jpg",
  "./cache_engine_7.js"
];
const DATA_PATH_RE = /^\/(?:api|auth|admin|payments|rest\/v1|init|verify)(?:\/|$)/i;
const inFlight = new Map();

async function trimCache(name, maxItems) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  if (keys.length <= maxItems) return;
  const excess = keys.length - maxItems;
  await Promise.all(keys.slice(0, excess).map((req) => cache.delete(req)));
}

function isCacheableAsset(res) {
  if (!res || !res.ok || res.status === 206) return false;
  const len = Number(res.headers.get("content-length") || 0);
  return !len || len <= MAX_ASSET_BYTES;
}

function fetchWithTimeout(request, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(request, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
}

function dedupFetch(request) {
  const key = request.url;
  if (inFlight.has(key)) return inFlight.get(key).then((r) => r.clone());
  const p = fetch(request).finally(() => inFlight.delete(key));
  inFlight.set(key, p);
  return p.then((r) => r.clone());
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL_CACHE, ASSET_CACHE]);
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => {
        if (self.registration.navigationPreload) {
          return self.registration.navigationPreload.enable().catch(() => {});
        }
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const msg = event.data || {};
  if (msg.type === "ZML_CACHE_FLUSH_ASSETS") {
    event.waitUntil(caches.delete(ASSET_CACHE));
  }
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (event.request.headers.has("range")) return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  if (DATA_PATH_RE.test(reqUrl.pathname)) return;

  const isHtml =
    event.request.mode === "navigate" ||
    reqUrl.pathname.endsWith("/") ||
    reqUrl.pathname.endsWith(".html");

  if (isHtml) {
    event.respondWith(
      Promise.resolve(event.preloadResponse)
        .then((pre) => pre || fetchWithTimeout(event.request, NAV_TIMEOUT_MS))
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((hit) => hit || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.open(ASSET_CACHE).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkFetch = dedupFetch(event.request)
        .then((res) => {
          if (isCacheableAsset(res)) {
            cache.put(event.request, res.clone()).then(() => trimCache(ASSET_CACHE, MAX_ASSETS)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
