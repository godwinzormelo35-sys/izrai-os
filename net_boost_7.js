/* === ZORMELO CORE 7.OS PERMANENT NETWORK RESILIENCE & MULTI-MIRROR ENGINE (0B DISK) === */
(function(){
  const RAM_NET = new Map();
  const MIRRORS = ["de1.api.radio-browser.info", "at1.api.radio-browser.info", "nl1.api.radio-browser.info"];
  const origFetch = window.fetch.bind(window);

  window.fetch = async function(input, init){
    const url = typeof input === "string" ? input : (input && input.url) || "";
    const method = ((init && init.method) || "GET").toUpperCase();

    // 1. 0ms Volatile RAM Cache for GET JSON directories (5 min TTL, 0B Server Disk)
    if(method === "GET" && RAM_NET.has(url)){
      const hit = RAM_NET.get(url);
      if(Date.now() - hit.t < 300000) return new Response(hit.body, {status: 200, headers: {"Content-Type": "application/json"}});
      RAM_NET.delete(url);
    }

    // 2. Multi-mirror + 3x Auto-Retry with 12s timeout
    let lastErr;
    for(let attempt = 0; attempt < 3; attempt++){
      let target = url;
      if(url.includes("radio-browser.info") && attempt > 0){
        target = url.replace(/de1\.api\.radio-browser\.info/, MIRRORS[attempt % MIRRORS.length]);
      }
      const ctrl = new AbortController();
      const timer = setTimeout(()=>ctrl.abort(), 12000);
      try{
        const res = await origFetch(target, {...init, signal: (init && init.signal) || ctrl.signal});
        clearTimeout(timer);
        if(res.ok || (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429)){
          if(method === "GET" && res.ok && (url.includes(".json") || url.includes("open-meteo"))){
            const clone = res.clone();
            clone.text().then(txt=>{ if(txt.length < 4500000) RAM_NET.set(url, {t: Date.now(), body: txt}); }).catch(()=>{});
          }
          return res;
        }
        lastErr = new Error("HTTP " + res.status);
      }catch(e){
        clearTimeout(timer);
        lastErr = e;
      }
      await new Promise(r=>setTimeout(r, 350 * (attempt + 1)));
    }
    throw lastErr;
  };
})();
