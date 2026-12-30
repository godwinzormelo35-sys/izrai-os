const CACHE = "zml-stereo-launch-v2";
const ASSETS = [
  "./index.html",
  "./screens/studio.html",
  "./screens/scanner.html",
  "./core7_music_instruments_synth.js",
  "./core7_attenuation_projector.js"
];
self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", (ev) => {
  ev.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET") return;
  ev.respondWith(
    caches.match(ev.request).then((hit) => hit || fetch(ev.request).catch(() => hit))
  );
});
