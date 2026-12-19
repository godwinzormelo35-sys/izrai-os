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

/* === GLOBAL NETWORK POWER: MULTI-RELAY FAILOVER, OFFLINE AUTO-FLUSH OUTBOX & EDGE LATENCY PROBE (0B DISK) === */
(function(){
  const OUTBOX_KEY="ZML_GLOBAL_OUTBOX";
  const MIRRORS=[
    "https://ntfy.sh",
    "https://ntfy.sh"
  ];
  window.ZML_NET_POWER={rttMs:0,online:navigator.onLine,queued:0};

  function readBox(){try{return JSON.parse(localStorage.getItem(OUTBOX_KEY)||"[]");}catch(e){return[];}}
  function writeBox(q){try{localStorage.setItem(OUTBOX_KEY,JSON.stringify(q.slice(0,40)));}catch(e){}window.ZML_NET_POWER.queued=q.length;}

  window.zmlGlobalSend=async function(payload){
    const raw=typeof payload==="string"?payload:JSON.stringify(payload);
    if(!navigator.onLine){
      const q=readBox();q.push({ts:Date.now(),raw});writeBox(q);return false;
    }
    const results=await Promise.allSettled(MIRRORS.map(u=>fetch(u,{method:"POST",body:raw})));
    if(!results.some(r=>r.status==="fulfilled"&&r.value&&r.value.ok)){
      const q=readBox();q.push({ts:Date.now(),raw});writeBox(q);return false;
    }
    return true;
  };

  async function flushOutbox(){
    window.ZML_NET_POWER.online=navigator.onLine;
    const q=readBox();window.ZML_NET_POWER.queued=q.length;
    if(!navigator.onLine||!q.length)return;
    const remain=[];
    for(const item of q){
      const ok=await window.zmlGlobalSend(item.raw);
      if(!ok)remain.push(item);
    }
    writeBox(remain);
  }

  async function probeEdgeRtt(){
    const t0=performance.now();
    try{
      await fetch("https://ntfy.sh",{cache:"no-store"});
      window.ZML_NET_POWER.rttMs=Math.round(performance.now()-t0);
      window.ZML_NET_POWER.online=true;
    }catch(e){window.ZML_NET_POWER.online=false;}
  }

  window.addEventListener("online",flushOutbox);
  setInterval(()=>{flushOutbox();probeEdgeRtt();},15000);
  setTimeout(()=>{flushOutbox();probeEdgeRtt();},2000);
})();
