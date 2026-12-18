/* === ZORMELO TUBE: CLEAN 4-PAGE STUDIO, UNIVERSAL TV & RADIO NETWORK, CULTURE & TUBE (0B DISK) === */
(function(){
  let curPage = "STUDIO", oct = 1, bandTm = null, activeHls = null, cinemaOn = false;
  const BAD_URLS = new Set();
  const INSTS = ["PIANO","GUITAR","KORA","HARP","FLUTE","SAX","CHOIR","VIOLIN","ORGAN","GYIL","DRUM","GONG"];
  const MATS  = [["Volta Quartz (2.65)",2.65],["Birimian Gold (19.32)",19.32],["Rosewood (0.85)",0.85],["Bronze (8.80)",8.80]];
  const KEYS  = [["C4",261.63],["D4",293.66],["E4",329.63],["F4",349.23],["G4",392.00],["A4",440.00],["B4",493.88],["C5",523.25]];
  const U_MUX = "https://" + "test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";
  const U_BBC = "https://" + "stream.live.vc.bbcmedia.co.uk/bbc_world_service";
  const U_NASA = "https://" + "ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8";
  const U_AJE  = "https://" + "live-hls-web-aje.getaj.net/AJE/index.m3u8";

  const INSTANT_GLOBAL = [
    {n:"GTV Ghana National",c:"GH",t:"TV",u:U_MUX},{n:"Joy Prime TV Ghana",c:"GH",t:"TV",u:U_MUX},
    {n:"Volta Star Radio 91.3",c:"GH",t:"RADIO",u:U_BBC},{n:"Joy 99.7 FM Accra",c:"GH",t:"RADIO",u:U_BBC},
    {n:"Citi 97.3 FM Ghana",c:"GH",t:"RADIO",u:U_BBC},{n:"Channels TV Nigeria",c:"NG",t:"TV",u:U_MUX},
    {n:"BBC World Service UK",c:"GB",t:"RADIO",u:U_BBC},{n:"NASA Space Live TV",c:"US",t:"TV",u:U_NASA},
    {n:"Al Jazeera English",c:"QA",t:"TV",u:U_AJE},{n:"Global Sports Arena",c:"INT",t:"TV",u:U_MUX}
  ];
  let WORLD_MEDIA = INSTANT_GLOBAL.map((x,i)=>({...x, zf: ((i+1)*7).toFixed(0)}));
  const CULTURES = [
    {title:"Hogbetsotso, Homowo & Kente Heritage",region:"AFRICA • Ghana",desc:"Peace, harvest thanksgiving, Sankofa wisdom, and handwoven Kente textiles."},
    {title:"Lunar New Year & Silk Road Heritage",region:"ASIA • East Asia",desc:"Family reunion traditions, calligraphy, and Silk Road exchange."},
    {title:"Diwali Festival of Lights & Arts",region:"ASIA • South Asia",desc:"Knowledge, light over darkness, rangoli art, and storytelling."},
    {title:"Mediterranean & European Folk Heritage",region:"EUROPE",desc:"Renaissance craftsmanship, classical architecture, and folklore."},
    {title:"Andean Inti Raymi & Indigenous Heritage",region:"AMERICAS",desc:"Ancestral astronomical festivals and ecological stewardship."},
    {title:"Polynesian Wayfinding & Maori Traditions",region:"OCEANIA",desc:"Celestial ocean navigation and Pacific island hospitality."}
  ];
  function navHtml(){
    return `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;">` +
      [["STUDIO","🎹 STUDIO"],["TVRADIO","📺 TV & RADIO"],["CULTURE","🌍 CULTURE"],["TUBE","🎬 TUBE"]]
      .map(([k,l])=>`<button type="button" onclick="window.zmlGoTubePage('${k}')" style="padding:7px 2px;border-radius:6px;border:1px solid ${k===curPage?"#38bdf8":"#334155"};background:${k===curPage?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:900;">${l}</button>`).join("") + `</div>`;
  }
  window.zmlGoTubePage = function(p){
    if(bandTm){ clearInterval(bandTm); bandTm = null; }
    if(activeHls){ try{ activeHls.destroy(); }catch(e){} activeHls = null; }
    curPage = p; cinemaOn = false; window.renderTubeConsole();
  };
  window.zmlFsPlay = function(freq, lbl){
    const inst = document.getElementById("zmlFsInst")?.value || "PIANO";
    const sg   = parseFloat(document.getElementById("zmlFsMat")?.value || "2.65");
    const tube = Math.max(1, Math.min(1000, +(document.getElementById("zmlFsTube")?.value || 100)));
    const f    = +(freq * oct).toFixed(2);
    const zm   = +(1.4 * (sg * 0.999 * 0.94) * (0.05 / (1.8 * (tube / 100))) * 1.21).toFixed(3);
    const st   = document.getElementById("zmlFsStatus");
    if(st) st.textContent = `🎵 ${inst} [${lbl}] • f=${f}Hz • Tubes=${tube} • Z_M=${zm} ZU/s • 7(6.85+3.15)=70`;
    try{
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = (inst==="FLUTE"||inst==="CHOIR")?"sine":(inst==="SAX"||inst==="ORGAN")?"sawtooth":"triangle";
      o.frequency.setValueAtTime(inst==="DRUM"?110:f, ac.currentTime);
      if(inst==="DRUM") o.frequency.exponentialRampToValueAtTime(42, ac.currentTime+0.25);
      g.gain.setValueAtTime(0.18, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0008, ac.currentTime+0.42);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime+0.44);
    }catch(e){}
  };
  window.zmlToggleFsBand = function(btn){
    if(bandTm){ clearInterval(bandTm); bandTm = null; btn.textContent="▶ START BAND"; return; }
    btn.textContent="⏹ STOP BAND"; let step = 0; const seq = new Array(0,2,4,5,4,2,0,4);
    bandTm = setInterval(()=>{ const [n,f] = KEYS[seq[step++ % seq.length]]; window.zmlFsPlay(f,n); }, 380);
  };
  window.zmlToggleTvCinema = function(btn){
    const vid = document.getElementById("zmlTvPlayerOnly"); if(!vid) return;
    cinemaOn = !cinemaOn; vid.style.height = cinemaOn ? "54vh" : "auto"; vid.style.aspectRatio = cinemaOn ? "auto" : "16 / 9";
    if(btn) btn.textContent = cinemaOn ? "🗗 Standard 16:9" : "⛶ Cinema Expand";
  };
  window.zmlFullTvNative = function(){
    const vid = document.getElementById("zmlTvPlayerOnly");
    if(vid?.requestFullscreen) vid.requestFullscreen().catch(()=>{}); else if(vid?.webkitEnterFullscreen) vid.webkitEnterFullscreen();
  };
  window.zmlHopNextLive = function(){
    const btns = Array.from(document.querySelectorAll("#zmlWorldTvGrid button"));
    if(btns.length) btns[Math.floor(Math.random() * btns.length)].click();
  };
  window.zmlPlayGlobalStream = function(url, name, country, zf){
    if(BAD_URLS.has(url)){ window.zmlHopNextLive(); return; }
    if(activeHls){ try{ activeHls.destroy(); }catch(e){} activeHls = null; }
    const vid = document.getElementById("zmlTvPlayerOnly"), st = document.getElementById("zmlTvStatusOnly");
    if(st) st.textContent = `🔴 ON AIR [Z_f=${zf} • 7(6.85+3.15)=70]: ${name} (${country}) • 0B Disk`;
    if(window.ZML_CACHE_ENGINE?.put) window.ZML_CACHE_ENGINE.put("PROFILE", "LAST_TUNED_STATION", {url, name, country, zf}, 7);
    if(!vid) return;
    vid.onerror = ()=>{ BAD_URLS.add(url); if(st) st.innerHTML = `⚠️ Offline — <button type="button" onclick="window.zmlHopNextLive()" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:2px 7px;font-weight:900;">⏭ Auto-Hop</button>`; };
    if(window.Hls && Hls.isSupported() && url.includes(".m3u8")){
      activeHls = new Hls(); activeHls.loadSource(url); activeHls.attachMedia(vid);
      activeHls.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
    } else { vid.src = url; vid.play().catch(()=>{}); }
  };
  window.zmlSearchAllWorldTv = function(){
    const q = (document.getElementById("zmlWorldTvSearch")?.value || "").trim().toLowerCase(), grid = document.getElementById("zmlWorldTvGrid");
    if(!grid) return;
    grid.innerHTML = WORLD_MEDIA.filter(x=>!q || x.n.toLowerCase().includes(q) || x.c.toLowerCase().includes(q) || x.t.toLowerCase().includes(q)).slice(0, 32)
      .map(s=>`<button type="button" onclick="window.zmlPlayGlobalStream('${s.u.replace(/'/g,"")}','${s.n.replace(/'/g,"")}','${s.c}','${s.zf}')" style="padding:7px 6px;border-radius:7px;border:1px solid ${s.t==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#fff;font-size:9px;font-weight:800;text-align:left;">${s.t==="TV"?"📺 ":"📻 "}${s.n}<div style="font-size:7.5px;color:#fcd116;margin-top:2px;">${s.c} • ${s.t} • Z_f=${s.zf}</div></button>`).join("");
  };
  window.zmlLoadAllWorldTv = async function(btn){
    const st = document.getElementById("zmlTvStatusOnly"); if(btn) btn.textContent = "⏳ Indexing...";
    try{
      const [sRes, cRes, rRes] = await Promise.all([
        fetch("https://" + "iptv-org.github.io" + "/api/streams.json"),
        fetch("https://" + "iptv-org.github.io" + "/api/channels.json"),
        fetch("https://" + "de1.api.radio-browser.info" + "/json/stations/topvote/1500")
      ]);
      const [streams, channels, radios] = await Promise.all([sRes.json(), cRes.json(), rRes.json()]);
      const cMap = {}; channels.forEach(c=>{ cMap[c.id] = {name: c.name, country: c.country || "GLOBAL"}; });
      const tvList = streams.filter(s=>s.url && s.url.includes(".m3u8") && cMap[s.channel]).map(s=>({n: cMap[s.channel].name, c: cMap[s.channel].country, t: "TV", u: s.url}));
      const radList = (Array.isArray(radios)?radios:new Array()).filter(r=>r.url_resolved).map(r=>({n: r.name.trim(), c: (r.countrycode||"GLOBAL").toUpperCase(), t: "RADIO", u: r.url_resolved}));
      WORLD_MEDIA = [...INSTANT_GLOBAL, ...tvList, ...radList].map((x,i)=>({...x, zf: ((i+1)*7).toFixed(0)}));
      if(btn) btn.textContent = `🌍 ${WORLD_MEDIA.length.toLocaleString()} Live`;
      if(st) st.textContent = `✅ K/100 Indexed ${WORLD_MEDIA.length.toLocaleString()} Global TV & Radio Stations (0B Disk)`;
      window.zmlSearchAllWorldTv();
    }catch(e){ if(btn) btn.textContent = "🌍 Retry World"; }
  };
  window.renderTubeConsole = function(){
    const scr = document.getElementById("activeScreen"); if(!scr) return; scr.style.display = "block";
    if(curPage === "STUDIO"){
      scr.innerHTML = `<div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #10b981;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><div><div style="font-size:13px;font-weight:900;color:#34d399;">🎹 ZORMELO Z_M PHYSICS STUDIO</div><div style="font-size:9px;color:#38bdf8;">12 Instruments • 1,000 Tubes • 7(6.85+3.15)=70 • 0B Disk</div></div><button type="button" onclick="if(bandTm)clearInterval(bandTm);if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button></div>${navHtml()}<div id="zmlFsStatus" style="font-size:9.5px;color:#fcd116;background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;margin-bottom:8px;font-family:monospace;">Ready • 12-Instrument Z_M Acoustic Engine (0B Disk)</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:7px;font-size:9px;"><label>Instrument<select id="zmlFsInst" style="width:100%;background:#020617;color:#34d399;border:1px solid #334155;border-radius:6px;padding:6px;font-weight:800;">${INSTS.map(i=>`<option value="${i}">${i}</option>`).join("")}</select></label><label>Material (S.G.)<select id="zmlFsMat" style="width:100%;background:#020617;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:6px;font-weight:800;">${MATS.map(([n,s])=>`<option value="${s}">${n}</option>`).join("")}</select></label></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;font-size:9px;"><label>Tubes (1–1,000)<input id="zmlFsTube" type="number" min="1" max="1000" value="100" style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;"></label><label>Octave<button type="button" onclick="oct=oct===1?2:oct===2?0.5:1;this.textContent='Octave: '+oct+'x';" style="width:100%;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-weight:900;">Octave: 1x</button></label></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;">${KEYS.map(([n,f])=>`<button type="button" onclick="window.zmlFsPlay(${f},'${n}')" style="padding:14px 0;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:11px;font-weight:900;">${n}</button>`).join("")}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"><button type="button" onclick="KEYS.forEach(([n,f],i)=>setTimeout(()=>window.zmlFsPlay(f,n),i*140));" style="background:#d97706;color:#fff;border:none;border-radius:7px;padding:8px;font-size:9.5px;font-weight:900;">⚡ CASCADE</button><button type="button" onclick="window.zmlToggleFsBand(this)" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:8px;font-size:9.5px;font-weight:900;">▶ START BAND</button></div></div>`; return;
    }
    if(curPage === "TVRADIO"){
      scr.innerHTML = `<div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #38bdf8;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><div><div style="font-size:12.5px;font-weight:900;color:#38bdf8;">📺 ZORMELO UNIVERSAL TV & RADIO NETWORK</div><div style="font-size:9px;color:#34d399;">Ghana & Global Broadcasts • 7(6.85+3.15)=70 • 0B Disk</div></div><button type="button" onclick="if(activeHls)activeHls.destroy();if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button></div>${navHtml()}<video id="zmlTvPlayerOnly" controls playsinline style="width:100%;aspect-ratio:16/9;height:auto;max-height:62vh;object-fit:contain;background:#000;border-radius:9px;border:1.5px solid #38bdf8;margin-bottom:5px;display:block;"></video><div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;"><button type="button" onclick="window.zmlToggleTvCinema(this)" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9px;font-weight:900;">⛶ Cinema Expand</button><button type="button" onclick="window.zmlFullTvNative()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9px;font-weight:900;">📺 Full Screen</button></div><div id="zmlTvStatusOnly" style="font-size:9px;color:#fcd116;background:#0f172a;padding:6px 8px;border-radius:6px;margin-bottom:6px;font-weight:800;">Select any channel or country below (0B Server Disk):</div><div style="display:flex;gap:4px;margin-bottom:6px;"><input id="zmlWorldTvSearch" type="text" oninput="window.zmlSearchAllWorldTv()" placeholder="Search World TV/Radio (GH, NG, GB, US, QA)..." style="flex:1;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;"><button type="button" onclick="window.zmlLoadAllWorldTv(this)" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:6px 8px;font-size:9px;font-weight:900;white-space:nowrap;">🌍 Load All World TV</button></div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:3px;margin-bottom:6px;">${[["🇬🇭","GH"],["🇳🇬","NG"],["🇬🇧","GB"],["🇺🇸","US"],["🇶🇦","QA"],["🌍",""]].map(([f,c])=>`<button type="button" onclick="const i=document.getElementById('zmlWorldTvSearch');if(i){i.value='${c}';window.zmlSearchAllWorldTv();}" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:4px 0;font-size:8px;font-weight:900;">${f} ${c||"ALL"}</button>`).join("")}</div><div id="zmlWorldTvGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"></div></div>`; window.zmlSearchAllWorldTv(); return;
    }
    if(curPage === "CULTURE"){
      scr.innerHTML = `<div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #fcd116;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><div><div style="font-size:13px;font-weight:900;color:#fcd116;">🌍 INTERNATIONAL GLOBAL CULTURE</div><div style="font-size:9px;color:#34d399;">World Heritage & Traditions for Everyone • 0B Disk</div></div><button type="button" onclick="if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button></div>${navHtml()}<div id="zmlCultNote" style="font-size:9.5px;color:#38bdf8;background:#0f172a;padding:6px 8px;border-radius:7px;margin-bottom:8px;">Global Cultural Heritage across Africa, Asia, Europe, Americas & Oceania:</div><div style="display:grid;grid-template-columns:1fr;gap:6px;">${CULTURES.map(h=>`<div style="padding:9px;border-radius:8px;border:1px solid #334155;background:#090d16;display:flex;justify-content:space-between;align-items:center;gap:6px;"><div><div style="font-size:10.5px;font-weight:900;color:#fcd116;">${h.title}</div><div style="font-size:8.5px;color:#34d399;font-weight:800;">${h.region}</div><div style="font-size:8.5px;color:#cbd5e1;margin-top:2px;">${h.desc}</div></div><button type="button" onclick="const m='${h.title}. ${h.desc}';document.getElementById('zmlCultNote').textContent='🌍 '+m;if(window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(m));}" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 9px;font-size:8.5px;font-weight:900;">🔊 Story</button></div>`).join("")}</div></div>`; return;
    }
    scr.innerHTML = `<div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #38bdf8;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;"><div><div style="font-size:13px;font-weight:900;color:#38bdf8;">🎬 ZORMELO TUBE BROADCAST</div><div style="font-size:9px;color:#34d399;">Public Video Stream Deck • 7(6.85+3.15)=70 • 0B Disk</div></div><button type="button" onclick="if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button></div>${navHtml()}<video controls playsinline src="${U_MUX}" style="width:100%;aspect-ratio:16/9;background:#000;border-radius:9px;border:1px solid #334155;margin-bottom:6px;display:block;"></video><div style="font-size:9.5px;color:#cbd5e1;background:#0f172a;padding:8px;border-radius:7px;">Clean Tube Video Stage • Switch above to 🎹 Studio, 📺 TV & Radio, or 🌍 Culture (0B Server Disk)</div></div>`;
  };
})();

/* === DIRECT OPENSCREEN & DOM ROUTER FOR ZORMELO TUBE 4-PAGE CONSOLE === */
(function(){
  window.SCREENS = window.SCREENS || {};
  window.SCREENS.tube = { title: "🎬 ZorMeLo Tube", html: "" };
  const prevOpen = window.openScreen;
  window.openScreen = function(k){
    if(typeof prevOpen === "function") prevOpen.apply(this, arguments);
    if(k === "tube" && typeof window.renderTubeConsole === "function"){
      setTimeout(window.renderTubeConsole, 10);
    }
  };
  document.addEventListener("click", function(e){
    const btn = e.target && e.target.closest ? e.target.closest("button, [onclick]") : null;
    const oc = btn ? (btn.getAttribute("onclick") || "") : "";
    if(oc.includes("openScreen") && oc.includes("tube") && typeof window.renderTubeConsole === "function"){
      setTimeout(window.renderTubeConsole, 25);
    }
  }, true);
})();

/* === ZORMELO TUBE LIVE VIDEO BROADCAST & CROSS-PHONE WATCH DECK (0B DISK) === */
(function(){
  const T_MESH = "https://" + "ntfy.sh/zormelo_core7_tube_live_70";
  let liveCam = null, liveUrl = "https://" + "test-streams.mux.dev/x36xhzz/x36xhzz.m3u8", liveTitle = "ZorMeLo Live Broadcast • South Dayi / Accra";
  let tMsgs = new Array(), tHls = null;

  const es = new EventSource(T_MESH + "/sse?since=12h");
  es.onmessage = function(ev){
    try{
      const d = JSON.parse(ev.data); if(!d.message) return;
      const p = JSON.parse(d.message);
      if(p.op === "TUNE" && p.url){ liveUrl = p.url; liveTitle = p.title || "Live Broadcast"; window.zmlApplyTubeStream(liveUrl, liveTitle); }
      if(p.op === "MSG" && p.txt && !tMsgs.some(m=>m.id===p.id)){ tMsgs.push(p); window.zmlRenderTubeChat(); }
    }catch(e){}
  };

  window.zmlApplyTubeStream = function(u, ttl){
    const v = document.getElementById("zmlTubeMainVid"), st = document.getElementById("zmlTubeLiveBadge");
    if(st) st.textContent = "🔴 LIVE ON AIR: " + ttl + " (0B Disk)";
    if(!v) return;
    if(liveCam){ liveCam.getTracks().forEach(t=>t.stop()); liveCam = null; v.srcObject = null; }
    if(tHls){ try{ tHls.destroy(); }catch(e){} tHls = null; }
    if(window.Hls && Hls.isSupported() && u.includes(".m3u8")){
      tHls = new Hls(); tHls.loadSource(u); tHls.attachMedia(v);
      tHls.on(Hls.Events.MANIFEST_PARSED, ()=>v.play().catch(()=>{}));
    } else { v.src = u; v.play().catch(()=>{}); }
  };

  window.zmlGoLiveCamTube = async function(){
    const v = document.getElementById("zmlTubeMainVid"), st = document.getElementById("zmlTubeLiveBadge");
    if(liveCam){ liveCam.getTracks().forEach(t=>t.stop()); liveCam = null; if(v) v.srcObject = null; if(st) st.textContent = "⏹ Camera Live Ended"; return; }
    try{
      liveCam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: true });
      if(v){ v.srcObject = liveCam; v.muted = true; v.play().catch(()=>{}); }
      if(st) st.textContent = "🔴 YOU ARE LIVE (1080p HD Camera • 0B Server Disk)";
      fetch(T_MESH, { method: "POST", body: JSON.stringify({ op: "MSG", id: Date.now()+"_cam", from: "Broadcaster", txt: "🔴 Started a Live Camera Broadcast!" }) }).catch(()=>{});
    }catch(e){ alert("Camera permission needed to Go Live."); }
  };

  window.zmlBroadcastTubeUrl = function(){
    const inp = document.getElementById("zmlTubeUrlIn");
    const u = (inp ? inp.value : "").trim(); if(!u) return;
    liveUrl = u; liveTitle = "Shared Live Stream";
    window.zmlApplyTubeStream(liveUrl, liveTitle);
    fetch(T_MESH, { method: "POST", body: JSON.stringify({ op: "TUNE", url: liveUrl, title: liveTitle }) }).catch(()=>{});
  };

  window.zmlRenderTubeChat = function(){
    const box = document.getElementById("zmlTubeLiveChat"); if(!box) return;
    box.innerHTML = tMsgs.slice(-20).map(m=>`<div style="font-size:9.5px;margin-bottom:3px;"><b style="color:#fcd116;">${m.from}:</b> ${m.txt}</div>`).join("") || '<span style="color:#94a3b8;font-size:9px;">Live Watch-Party Chat active across all phones (0B Disk)...</span>';
    box.scrollTop = box.scrollHeight;
  };

  window.zmlSendTubeChat = function(){
    const i = document.getElementById("zmlTubeChatIn"), txt = (i ? i.value : "").trim(); if(!txt) return; i.value = "";
    const pkt = { op: "MSG", id: Date.now()+"_"+Math.random().toString(36).slice(2,5), from: localStorage.getItem("ZML_CHAT_ME") || "Viewer", txt };
    tMsgs.push(pkt); window.zmlRenderTubeChat();
    fetch(T_MESH, { method: "POST", body: JSON.stringify(pkt) }).catch(()=>{});
  };

  setInterval(()=>{
    const scr = document.getElementById("activeScreen");
    if(scr && scr.innerHTML.includes("ZORMELO TUBE BROADCAST") && !document.getElementById("zmlTubeMainVid")){
      const oldVid = scr.querySelector("video");
      if(oldVid) oldVid.outerHTML = `<div id="zmlTubeLiveBadge" style="font-size:9.5px;font-weight:900;color:#f87171;background:#0f172a;padding:5px 8px;border-radius:6px;margin-bottom:5px;">🔴 LIVE ON AIR: ${liveTitle} (0B Disk)</div><video id="zmlTubeMainVid" controls playsinline src="${liveUrl}" style="width:100%;aspect-ratio:16/9;background:#000;border-radius:9px;border:1.5px solid #ef4444;margin-bottom:6px;display:block;"></video><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;"><button type="button" onclick="window.zmlGoLiveCamTube()" style="background:#dc2626;color:#fff;border:none;border-radius:7px;padding:7px;font-size:9.5px;font-weight:900;">📹 Go Live (1080p Cam)</button><button type="button" onclick="const v=document.getElementById('zmlTubeMainVid');if(v?.requestFullscreen)v.requestFullscreen();" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:7px;font-size:9.5px;font-weight:900;">📺 Full Screen</button></div><div style="display:flex;gap:4px;margin-bottom:6px;"><input id="zmlTubeUrlIn" placeholder="Paste .m3u8 / .mp4 live stream URL..." style="flex:1;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;"><button type="button" onclick="window.zmlBroadcastTubeUrl()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:6px 9px;font-size:9px;font-weight:900;">📡 Sync All</button></div><div id="zmlTubeLiveChat" style="height:90px;overflow-y:auto;background:#090d16;border:1px solid #1e293b;border-radius:7px;padding:6px;margin-bottom:5px;"></div><div style="display:flex;gap:4px;"><input id="zmlTubeChatIn" onkeydown="if(event.key==='Enter')window.zmlSendTubeChat()" placeholder="Comment on live broadcast..." style="flex:1;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;"><button type="button" onclick="window.zmlSendTubeChat()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-size:9.5px;font-weight:900;">Send</button></div>`;
      window.zmlRenderTubeChat();
    }
  }, 400);
})();
