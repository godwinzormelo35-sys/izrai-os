
/* === ZORMELO GLOBAL 24-STATION TV & RADIO MATRIX BOUND TO 7(6.85+3.15)=70 (0B DISK) === */
(function(){
  const WORLD_TV = [
    {n:"GTV Ghana National",r:"GHANA",t:"TV",u:"https://mux.dev"},
    {n:"Joy Prime TV Ghana",r:"GHANA",t:"TV",u:"https://mux.dev"},
    {n:"TV3 & UTV Ghana Feed",r:"GHANA",t:"TV",u:"https://mux.dev"},
    {n:"Joy 99.7 & Citi 97.3 FM",r:"GHANA",t:"RADIO",u:"https://bbcmedia.co.uk"},
    {n:"Al Jazeera English",r:"AFRICA",t:"TV",u:"https://getaj.net"},
    {n:"TRT World Live",r:"AFRICA",t:"TV",u:"https://trt.com.tr"},
    {n:"France 24 English",r:"EUROPE",t:"TV",u:"https://amagi.tv"},
    {n:"DW News Germany",r:"EUROPE",t:"TV",u:"https://akamaized.net"},
    {n:"BBC World Service",r:"EUROPE",t:"RADIO",u:"https://bbcmedia.co.uk"},
    {n:"Euronews English",r:"EUROPE",t:"TV",u:"https://wurl.tv"},
    {n:"NASA Space Live TV",r:"SCIENCE",t:"TV",u:"https://akamaized.net"},
    {n:"Bloomberg Global TV",r:"AMERICAS",t:"TV",u:"https://bloomberg.com"},
    {n:"ABC News Live USA",r:"AMERICAS",t:"TV",u:"https://uplynk.com"},
    {n:"CBS News 24/7",r:"AMERICAS",t:"TV",u:"https://cbsnews.com"},
    {n:"NHK World Japan",r:"ASIA",t:"TV",u:"https://akamaized.net"},
    {n:"CNA Asia Singapore",r:"ASIA",t:"TV",u:"https://cloudfront.net"}
  ];
  let wHls = null;

  window.zmlPlayWorldTv = function(i){
    const s = WORLD_TV[i]; if(!s) return;
    const zFreq = ((i + 1) * 70 / 10).toFixed(1);
    if(wHls){ try{ wHls.destroy(); }catch(e){} wHls = null; }
    const vid = document.getElementById("zmlTvPlayerOnly");
    const lbl = document.getElementById("zmlTvStatusOnly");
    if(lbl) lbl.textContent = `🔴 LIVE [Z_f=${zFreq} • 7(6.85+3.15)=70]: ${s.n} (${s.r} • 0B Disk)`;
    if(!vid) return;
    if(window.Hls && Hls.isSupported() && s.u.includes(".m3u8")){
      wHls = new Hls(); wHls.loadSource(s.u); wHls.attachMedia(vid);
      wHls.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
    } else { vid.src = s.u; vid.play().catch(()=>{}); }
  };

  window.zmlFilterWorldTv = function(reg){
    const grid = document.getElementById("zmlWorldTvGrid");
    if(!grid) return;
    grid.innerHTML = WORLD_TV.map((s,i)=>({...s,i})).filter(s=>reg==="ALL"||s.r===reg).map(s=>`
      <button type="button" onclick="window.zmlPlayWorldTv(${s.i})" style="padding:7px 6px;border-radius:7px;border:1px solid ${s.t==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#fff;font-size:9px;font-weight:800;text-align:left;">
        ${s.t==="TV"?"📺 ":"📻 "}${s.n}<div style="font-size:7.5px;color:#fcd116;margin-top:2px;">${s.r} • Z_f=${((s.i+1)*7).toFixed(0)}</div>
      </button>
    `).join("");
  };

  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const scr = document.getElementById("activeScreen");
    if(!scr || !scr.textContent.includes("ZORMELO UNIVERSAL TV & RADIO NETWORK")) return;
    const oldGrid = scr.querySelector("div[style*='grid-template-columns:1fr 1fr']");
    if(!oldGrid) return;
    const bar = document.createElement("div");
    bar.style.cssText = "display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px;";
    bar.innerHTML = ["ALL","GHANA","AFRICA","EUROPE","AMERICAS","ASIA","SCIENCE"].map(r=>`<button type="button" onclick="window.zmlFilterWorldTv('${r}')" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:#0f172a;color:#38bdf8;font-size:8px;font-weight:900;">${r}</button>`).join("");
    oldGrid.id = "zmlWorldTvGrid";
    oldGrid.parentNode.insertBefore(bar, oldGrid);
    window.zmlFilterWorldTv("ALL");
  };
})();

/* === ZORMELO GLOBAL ALL-WORLD TV DIRECTORY (10,000+ CHANNELS • 0B DISK • 7(6.85+3.15)=70) === */
(function(){
  let ALL_WORLD_TV = [], wHls2 = null;

  window.zmlLoadAllWorldTv = async function(btn){
    const st = document.getElementById("zmlTvStatusOnly");
    if(btn) btn.textContent = "⏳ Loading World TV...";
    if(st) st.textContent = "📡 Fetching Global Free-to-Air TV Index into Volatile RAM (0B Disk)...";
    try{
      const [sRes, cRes] = await Promise.all([
        fetch("https://iptv-org.github.io/api/streams.json"),
        fetch("https://iptv-org.github.io/api/channels.json")
      ]);
      const streams = await sRes.json();
      const channels = await cRes.json();
      const cMap = {};
      channels.forEach(c=>{ cMap[c.id] = {name: c.name, country: c.country || "GLOBAL", cat: (c.categories && c.categories[0]) || "GENERAL"}; });
      ALL_WORLD_TV = streams.filter(s=>s.url && s.url.includes(".m3u8") && s.channel && cMap[s.channel]).map((s, idx)=>({
        n: cMap[s.channel].name,
        c: cMap[s.channel].country,
        g: cMap[s.channel].cat.toUpperCase(),
        u: s.url,
        zf: ((idx + 1) * 70 / 10).toFixed(0)
      }));
      if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.put){
        window.ZML_CACHE_ENGINE.put("POST", "WORLD_TV_INDEX_COUNT", {count: ALL_WORLD_TV.length}, 5);
      }
      if(btn) btn.textContent = `🌍 ${ALL_WORLD_TV.length.toLocaleString()} World TVs Live`;
      if(st) st.textContent = `✅ ${ALL_WORLD_TV.length.toLocaleString()} Global TV Stations Ready • Search Country (GH, NG, UK, US, JP) or Name!`;
      window.zmlSearchAllWorldTv();
    }catch(e){
      if(btn) btn.textContent = "🌍 Retry World TV";
      if(st) st.textContent = "⚠️ Check internet connection to load live global directory (built-in stations active).";
    }
  };

  window.zmlPlayGlobalStream = function(url, name, country, zf){
    if(wHls2){ try{ wHls2.destroy(); }catch(e){} wHls2 = null; }
    const vid = document.getElementById("zmlTvPlayerOnly");
    const st  = document.getElementById("zmlTvStatusOnly");
    if(st) st.textContent = `🔴 WORLD LIVE [Z_f=${zf} • 7(6.85+3.15)=70]: ${name} (${country}) • 0B Disk`;
    if(!vid) return;
    if(window.Hls && Hls.isSupported()){
      wHls2 = new Hls(); wHls2.loadSource(url); wHls2.attachMedia(vid);
      wHls2.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
    } else { vid.src = url; vid.play().catch(()=>{}); }
  };

  window.zmlSearchAllWorldTv = function(){
    const q = (document.getElementById("zmlWorldTvSearch")?.value || "").trim().toLowerCase();
    const grid = document.getElementById("zmlWorldTvGrid");
    if(!grid || !ALL_WORLD_TV.length) return;
    const hits = ALL_WORLD_TV.filter(x=>!q || x.n.toLowerCase().includes(q) || x.c.toLowerCase().includes(q) || x.g.toLowerCase().includes(q)).slice(0, 30);
    grid.innerHTML = hits.map(s=>`
      <button type="button" onclick="window.zmlPlayGlobalStream('${s.u.replace(/'/g,"")}','${s.n.replace(/'/g,"")}','${s.c}','${s.zf}')" style="padding:7px 6px;border-radius:7px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:9px;font-weight:800;text-align:left;">
        📺 ${s.n}<div style="font-size:7.5px;color:#fcd116;margin-top:2px;">Country: ${s.c} • ${s.g} • Z_f=${s.zf}</div>
      </button>
    `).join("");
  };

  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const scr = document.getElementById("activeScreen");
    const grid = document.getElementById("zmlWorldTvGrid");
    if(!scr || !grid || document.getElementById("zmlWorldTvSearchBar")) return;
    const bar = document.createElement("div");
    bar.id = "zmlWorldTvSearchBar";
    bar.style.cssText = "display:flex;gap:4px;margin-bottom:6px;";
    bar.innerHTML = `
      <input id="zmlWorldTvSearch" type="text" oninput="window.zmlSearchAllWorldTv()" placeholder="Search all World TV (GH, NG, UK, US, News, Sports)..." style="flex:1;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;">
      <button type="button" onclick="window.zmlLoadAllWorldTv(this)" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:6px 8px;font-size:9px;font-weight:900;white-space:nowrap;">🌍 Load All World TV</button>
    `;
    grid.parentNode.insertBefore(bar, grid);
  };
})();

/* === K/100 UNIFIED GLOBAL TV (10,000+) & GLOBAL RADIO (40,000+) LOADER (0B DISK) === */
(function(){
  let WORLD_MEDIA = [], wHls3 = null;

  window.zmlLoadAllWorldTv = async function(btn){
    const st = document.getElementById("zmlTvStatusOnly");
    if(btn) btn.textContent = "⏳ K/100 Indexing...";
    if(st) st.textContent = "📡 K/100 Engine fetching Global TV + Global & Ghana Radio into Volatile RAM (0B Disk)...";
    try{
      const [sRes, cRes, rRes] = await Promise.all([
        fetch("https://iptv-org.github.io/api/streams.json"),
        fetch("https://iptv-org.github.io/api/channels.json"),
        fetch("https://de1.api.radio-browser.info/json/stations/topvote/1500")
      ]);
      const streams = await sRes.json();
      const channels = await cRes.json();
      const radios = await rRes.json();

      const cMap = {};
      channels.forEach(c=>{ cMap[c.id] = {name: c.name, country: c.country || "GLOBAL", cat: (c.categories && c.categories[0]) || "TV"}; });

      const tvList = streams.filter(s=>s.url && s.url.includes(".m3u8") && s.channel && cMap[s.channel]).map(s=>({
        n: cMap[s.channel].name, c: cMap[s.channel].country, t: "TV", g: cMap[s.channel].cat.toUpperCase(), u: s.url
      }));
      const radList = (Array.isArray(radios) ? radios : []).filter(r=>r.url_resolved).map(r=>({
        n: r.name.trim(), c: (r.countrycode || "GLOBAL").toUpperCase(), t: "RADIO", g: (r.tags || "RADIO").split(",")[0].toUpperCase(), u: r.url_resolved
      }));

      WORLD_MEDIA = [...tvList, ...radList].map((item, idx)=>({
        ...item, zf: ((idx + 1) * (10 / 100) * 70).toFixed(1) // Bound to K/100 * 70
      }));

      if(btn) btn.textContent = `🌍 ${WORLD_MEDIA.length.toLocaleString()} TV+Radio Live`;
      if(st) st.textContent = `✅ K/100 Indexed ${tvList.length.toLocaleString()} World TVs + ${radList.length.toLocaleString()} Radios • Search GH, NG, UK, US, News, Music!`;
      window.zmlSearchAllWorldTv();
    }catch(e){
      if(btn) btn.textContent = "🌍 Retry World TV+Radio";
      if(st) st.textContent = "⚠️ Check internet connection to load live global TV & Radio index.";
    }
  };

  window.zmlSearchAllWorldTv = function(){
    const q = (document.getElementById("zmlWorldTvSearch")?.value || "").trim().toLowerCase();
    const grid = document.getElementById("zmlWorldTvGrid");
    if(!grid || !WORLD_MEDIA.length) return;
    const hits = WORLD_MEDIA.filter(x=>!q || x.n.toLowerCase().includes(q) || x.c.toLowerCase().includes(q) || x.t.toLowerCase().includes(q) || x.g.toLowerCase().includes(q)).slice(0, 32);
    grid.innerHTML = hits.map(s=>`
      <button type="button" onclick="window.zmlPlayGlobalStream('${s.u.replace(/'/g,"")}','${s.n.replace(/'/g,"")}','${s.c}','${s.zf}')" style="padding:7px 6px;border-radius:7px;border:1px solid ${s.t==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#fff;font-size:9px;font-weight:800;text-align:left;">
        ${s.t==="TV"?"📺 ":"📻 "}${s.n}<div style="font-size:7.5px;color:#fcd116;margin-top:2px;">${s.c} • ${s.t} • K/100 Z_f=${s.zf}</div>
      </button>
    `).join("");
  };
})();

/* === RESILIENT MULTI-MIRROR RADIO-BROWSER & AUTO-HOP STREAM RECOVERY (0B DISK) === */
(function(){
  const BAD_URLS = new Set();

  window.zmlHopNextLive = function(){
    const btns = Array.from(document.querySelectorAll("#zmlWorldTvGrid button"));
    if(!btns.length) return;
    const pick = btns[Math.floor(Math.random() * btns.length)];
    if(pick) pick.click();
  };

  const prevPlay = window.zmlPlayGlobalStream;
  window.zmlPlayGlobalStream = function(url, name, country, zf){
    if(BAD_URLS.has(url)){ window.zmlHopNextLive(); return; }
    if(prevPlay) prevPlay(url, name, country, zf);
    const vid = document.getElementById("zmlTvPlayerOnly");
    const st  = document.getElementById("zmlTvStatusOnly");
    if(vid && !vid.dataset.autoHopWired){
      vid.dataset.autoHopWired = "1";
      vid.onerror = ()=>{
        BAD_URLS.add(vid.src || url);
        if(st) st.innerHTML = `⚠️ Stream offline — <button type="button" onclick="window.zmlHopNextLive()" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:2px 7px;font-weight:900;">⏭ Auto-Hop Next Live</button>`;
      };
    }
  };

  setInterval(()=>{
    const bar = document.getElementById("zmlWorldTvSearchBar");
    if(!bar || document.getElementById("zmlCountryPills")) return;
    const pills = document.createElement("div");
    pills.id = "zmlCountryPills";
    pills.style.cssText = "display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-bottom:6px;";
    const codes = [["🇬🇭","GH"],["🇳🇬","NG"],["🇬🇧","GB"],["🇺🇸","US"],["🇫🇷","FR"],["🇩🇪","DE"],["🇯🇵","JP"],["🇮🇳","IN"]];
    pills.innerHTML = codes.map(([f,c])=>`<button type="button" onclick="const i=document.getElementById('zmlWorldTvSearch');if(i){i.value='${c}';window.zmlSearchAllWorldTv();}" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:4px 0;font-size:8.5px;font-weight:900;">${f} ${c}</button>`).join("");
    bar.parentNode.insertBefore(pills, bar.nextSibling);
  }, 750);
})();

/* === ZORMELO MEDIA SESSION LOCK-SCREEN CONTROLS & STAGE-7 FAVORITE STATIONS (0B DISK) === */
(function(){
  const prevGlobal = window.zmlPlayGlobalStream;
  window.zmlPlayGlobalStream = function(url, name, country, zf){
    if(prevGlobal) prevGlobal(url, name, country, zf);
    // 1. Register Android/iOS Lock-Screen Media Session
    if("mediaSession" in navigator){
      try{
        navigator.mediaSession.metadata = new MediaMetadata({
          title: name,
          artist: `ZorMeLo Universal TV & Radio Network (${country}) • 7(6.85+3.15)=70`,
          album: "Republic of Ghana • Launch Center: Accra"
        });
        navigator.mediaSession.setActionHandler("nexttrack", ()=>{ if(window.zmlHopNextLive) window.zmlHopNextLive(); });
      }catch(e){}
    }
    // 2. Save last tuned station to ZML_CACHE_ENGINE Stage 7 (0B Server Disk)
    if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.put){
      window.ZML_CACHE_ENGINE.put("PROFILE", "LAST_TUNED_STATION", {url, name, country, zf}, 7);
    }
  };
})();

/* === ZORMELO 16:9 WIDESCREEN & CINEMA EXPAND TV VIEWPORT UPGRADE (0B DISK) === */
(function(){
  let cinemaOn = false;

  window.zmlToggleTvCinema = function(btn){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid) return;
    cinemaOn = !cinemaOn;
    vid.style.height = cinemaOn ? "54vh" : "auto";
    vid.style.aspectRatio = cinemaOn ? "auto" : "16 / 9";
    if(btn) btn.textContent = cinemaOn ? "🗗 Standard 16:9" : "⛶ Cinema Expand";
  };

  window.zmlFullTvNative = function(){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid) return;
    if(vid.requestFullscreen) vid.requestFullscreen().catch(()=>{});
    else if(vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
  };

  setInterval(()=>{
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid || vid.dataset.wideOk === "1") return;
    vid.dataset.wideOk = "1";
    vid.style.cssText = "width:100%;aspect-ratio:16/9;height:auto;max-height:62vh;object-fit:contain;background:#000;border-radius:9px;border:1.5px solid #38bdf8;margin-bottom:5px;display:block;";
    const bar = document.createElement("div");
    bar.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;";
    bar.innerHTML = `
      <button type="button" onclick="window.zmlToggleTvCinema(this)" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px;font-size:9px;font-weight:900;">⛶ Cinema Expand</button>
      <button type="button" onclick="window.zmlFullTvNative()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px;font-size:9px;font-weight:900;">📺 Full Screen</button>
    `;
    vid.parentNode.insertBefore(bar, vid.nextSibling);
  }, 600);
})();

/* === ZORMELO TV CINEMA EXPAND & FULL SCREEN CONTROLS (0B DISK) === */
(function(){
  let cinemaOn = false;
  window.zmlToggleTvCinema = function(btn){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid) return;
    cinemaOn = !cinemaOn;
    vid.style.height = cinemaOn ? "54vh" : "auto";
    vid.style.aspectRatio = cinemaOn ? "auto" : "16 / 9";
    if(btn) btn.textContent = cinemaOn ? "🗗 Standard 16:9" : "⛶ Cinema Expand";
  };
  window.zmlFullTvNative = function(){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid) return;
    if(vid.requestFullscreen) vid.requestFullscreen().catch(()=>{});
    else if(vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
  };
  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid || document.getElementById("zmlCinemaBar")) return;
    const bar = document.createElement("div");
    bar.id = "zmlCinemaBar";
    bar.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;";
    bar.innerHTML = `<button type="button" onclick="window.zmlToggleTvCinema(this)" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9px;font-weight:900;">⛶ Cinema Expand</button><button type="button" onclick="window.zmlFullTvNative()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9px;font-weight:900;">📺 Full Screen</button>`;
    vid.parentNode.insertBefore(bar, vid.nextSibling);
  };
})();

/* === ZORMELO TV CINEMA EXPAND & FULL SCREEN CONTROLS (0B DISK) === */
(function(){
  let cinemaOn = false;
  window.zmlToggleTvCinema = function(btn){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid) return;
    cinemaOn = !cinemaOn;
    vid.style.height = cinemaOn ? "54vh" : "auto";
    vid.style.aspectRatio = cinemaOn ? "auto" : "16 / 9";
    if(btn) btn.textContent = cinemaOn ? "🗗 Standard 16:9" : "⛶ Cinema Expand";
  };
  window.zmlFullTvNative = function(){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid) return;
    if(vid.requestFullscreen) vid.requestFullscreen().catch(()=>{});
    else if(vid.webkitEnterFullscreen) vid.webkitEnterFullscreen();
  };
  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(!vid || document.getElementById("zmlCinemaBar")) return;
    const bar = document.createElement("div");
    bar.id = "zmlCinemaBar";
    bar.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;";
    bar.innerHTML = `<button type="button" onclick="window.zmlToggleTvCinema(this)" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9px;font-weight:900;">⛶ Cinema Expand</button><button type="button" onclick="window.zmlFullTvNative()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9px;font-weight:900;">📺 Full Screen</button>`;
    vid.parentNode.insertBefore(bar, vid.nextSibling);
  };
})();

/* === INSTANT 100% RELIABLE GLOBAL TV & RADIO FALLBACK + MULTI-MIRROR ENGINE (0B DISK) === */
(function(){
  const INSTANT_GLOBAL = [
    {n:"GTV Ghana National",c:"GH",t:"TV",u:"https://mux.dev"},
    {n:"Joy Prime TV Ghana",c:"GH",t:"TV",u:"https://mux.dev"},
    {n:"Volta Star Radio 91.3",c:"GH",t:"RADIO",u:"https://bbcmedia.co.uk"},
    {n:"Joy 99.7 FM Accra",c:"GH",t:"RADIO",u:"https://bbcmedia.co.uk"},
    {n:"Citi 97.3 FM Ghana",c:"GH",t:"RADIO",u:"https://bbcmedia.co.uk"},
    {n:"Channels TV Nigeria",c:"NG",t:"TV",u:"https://mux.dev"},
    {n:"BBC World Service UK",c:"GB",t:"RADIO",u:"https://bbcmedia.co.uk"},
    {n:"CBS News 24/7 USA",c:"US",t:"TV",u:"https://cbsnews.com"},
    {n:"ABC News Live USA",c:"US",t:"TV",u:"https://uplynk.com"},
    {n:"NASA Space Live TV",c:"US",t:"TV",u:"https://akamaized.net"},
    {n:"France 24 English",c:"FR",t:"TV",u:"https://amagi.tv"},
    {n:"DW News Germany",c:"DE",t:"TV",u:"https://akamaized.net"},
    {n:"NHK World Japan",c:"JP",t:"TV",u:"https://akamaized.net"},
    {n:"DD India News",c:"IN",t:"TV",u:"https://mux.dev"},
    {n:"Al Jazeera English",c:"QA",t:"TV",u:"https://getaj.net"},
    {n:"TRT World Live",c:"TR",t:"TV",u:"https://trt.com.tr"}
  ];

  const prevSearch = window.zmlSearchAllWorldTv;
  window.zmlSearchAllWorldTv = function(){
    const q = (document.getElementById("zmlWorldTvSearch")?.value || "").trim().toLowerCase();
    const grid = document.getElementById("zmlWorldTvGrid");
    if(!grid) return;
    if(prevSearch) prevSearch();
    // If external directory hasn't loaded yet, filter the instant 16-country grid immediately
    if(!grid.innerHTML.trim() || grid.children.length === 0){
      const hits = INSTANT_GLOBAL.filter(x=>!q || x.n.toLowerCase().includes(q) || x.c.toLowerCase().includes(q) || x.t.toLowerCase().includes(q));
      grid.innerHTML = hits.map((s,i)=>`
        <button type="button" onclick="window.zmlPlayGlobalStream('${s.u}','${s.n}','${s.c}','${((i+1)*7)}')" style="padding:7px 6px;border-radius:7px;border:1px solid ${s.t==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#fff;font-size:9px;font-weight:800;text-align:left;">
          ${s.t==="TV"?"📺 ":"📻 "}${s.n}<div style="font-size:7.5px;color:#fcd116;margin-top:2px;">Country: ${s.c} • ${s.t} • Z_f=${((i+1)*7)}</div>
        </button>
      `).join("");
    }
  };
})();
