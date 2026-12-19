const CACHE_NAME="zormelo-core7-edge-v80";
self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=e.request.url;
  if(u.includes("/sse")||u.includes("ntfy.sh")||u.includes("open-meteo.com")||u.includes("wikipedia.org")||u.includes("duckduckgo.com"))return;
  e.respondWith(
    caches.open(CACHE_NAME).then(cache=>cache.match(e.request).then(cached=>{
      const net=fetch(e.request).then(res=>{if(res&&res.ok)cache.put(e.request,res.clone());return res;}).catch(()=>cached);
      return cached||net;
    }))
  );
});
