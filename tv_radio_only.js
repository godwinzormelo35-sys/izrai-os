(function(){
  const CHS=[
    {c:"GH",t:"TV",zf:7,name:"GTV Ghana National",url:"https://mux.dev"},
    {c:"GH",t:"TV",zf:14,name:"Joy Prime TV Ghana",url:"https://apple.com"},
    {c:"GH",t:"RADIO",zf:21,name:"Volta Star Radio 91.3",url:"https://bbcmedia.co.uk"},
    {c:"GH",t:"RADIO",zf:28,name:"Joy 99.7 FM Accra",url:"https://infomaniak.ch"},
    {c:"GH",t:"RADIO",zf:35,name:"Citi 97.3 FM Ghana",url:"https://somafm.com"},
    {c:"NG",t:"TV",zf:42,name:"Channels TV / France24 Live",url:"https://france24.com"},
    {c:"GB",t:"RADIO",zf:49,name:"BBC World Service UK",url:"https://bbcmedia.co.uk"},
    {c:"US",t:"TV",zf:56,name:"NASA Space Live TV",url:"https://akamaized.net"},
    {c:"QA",t:"TV",zf:63,name:"Al Jazeera English HD",url:"https://getaj.net"},
    {c:"INT",t:"TV",zf:70,name:"DW International Live TV",url:"https://akamaized.net"}
  ];
  let flt="ALL",q="",cur=-1,hls=null;

  window.zmlPlayStation=function(i){
    cur=i;const s=CHS[i];window.renderTvRadio();
    const v=document.getElementById("zmlTvVid"),st=document.getElementById("zmlTvBanner");
    if(st)st.textContent=`🔴 ON AIR: ${s.name} (${s.c} • ${s.t} • Z_f=${s.zf}) • 0B Server Disk`;
    if(!v)return;
    if(hls){try{hls.destroy();}catch(e){}hls=null;}
    if(window.Hls&&Hls.isSupported()&&s.url.includes(".m3u8")){
      hls=new Hls();hls.loadSource(s.url);hls.attachMedia(v);
      hls.on(Hls.Events.MANIFEST_PARSED,()=>v.play().catch(()=>{}));
    }else{v.src=s.url;v.play().catch(()=>{});}
  };

  window.zmlTuneCustomStream=function(){
    const u=(document.getElementById("zmlCustomStreamIn")?.value||"").trim();if(!u)return;
    const v=document.getElementById("zmlTvVid"),st=document.getElementById("zmlTvBanner");
    if(st)st.textContent=`🔴 LIVE CUSTOM STREAM • 0B Server Disk`;
    if(!v)return;
    if(hls){try{hls.destroy();}catch(e){}hls=null;}
    if(window.Hls&&Hls.isSupported()&&u.includes(".m3u8")){
      hls=new Hls();hls.loadSource(u);hls.attachMedia(v);
      hls.on(Hls.Events.MANIFEST_PARSED,()=>v.play().catch(()=>{}));
    }else{v.src=u;v.play().catch(()=>{});}
  };

  window.renderTvRadio=function(){
    const scr=document.getElementById("activeScreen");if(!scr)return;scr.style.display="block";
    const list=CHS.map((x,i)=>Object.assign({},x,{i})).filter(x=>(flt==="ALL"||x.c===flt)&&(!q||x.name.toLowerCase().includes(q.toLowerCase())));
    scr.innerHTML=`<div style="min-height:92vh;background:#050912;color:#f8fafc;font-family:sans-serif;padding:10px;border-radius:12px;border:1.5px solid #38bdf8;">
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:7px;">
        <div><div style="font-size:13px;font-weight:900;color:#38bdf8;">📺 ZORMELO UNIVERSAL TV &amp; RADIO NETWORK</div><div style="font-size:8.5px;color:#34d399;">Full HLS &amp; FM Live Streams • 7(6.85+3.15)=70 • 0B Disk</div></div>
        <button type="button" onclick="if(hls){try{hls.destroy();}catch(e){}hls=null;}if(window.goHome)goHome();" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button>
      </div>
      <div id="zmlTvBanner" style="font-size:9.5px;color:#eab308;margin-bottom:5px;">Select any TV/Radio station below or paste a live .m3u8 / .mp3 URL:</div>
      <video id="zmlTvVid" controls playsinline style="object-fit:cover;width:100%;aspect-ratio:16/9;background:#000;border-radius:9px;border:1px solid #334155;margin-bottom:7px;display:block;"></video>
      <div style="display:grid;grid-template-columns:1fr auto;gap:5px;margin-bottom:6px;">
        <input id="zmlCustomStreamIn" placeholder="Paste live .m3u8 / .mp3 stream URL..." style="background:#0f172a;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:10px;">
        <button type="button" onclick="window.zmlTuneCustomStream()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:7px;padding:7px 11px;font-size:9.5px;font-weight:900;">▶ Tune</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr auto;gap:5px;margin-bottom:7px;">
        <input value="${q}" oninput="q=this.value;window.renderTvRadio();" placeholder="Filter stations (GH, NG, GB, US, QA)..." style="background:#0f172a;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:10px;">
        <button type="button" onclick="flt='ALL';q='';window.renderTvRadio();" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:7px;padding:7px 10px;font-size:9.5px;font-weight:800;">🌐 Load All</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin-bottom:8px;">
        ${["GH","NG","GB","US","QA","ALL"].map(c=>`<button type="button" onclick="flt='${c}';window.renderTvRadio();" style="min-width:0;box-sizing:border-box;background:${flt===c?'#0284c7':'#1e293b'};color:#fff;border:1px solid #334155;border-radius:6px;padding:6px 0;font-size:9.5px;font-weight:900;">${c}</button>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        ${list.map(s=>`<button type="button" onclick="window.zmlPlayStation(${s.i})" style="min-width:0;box-sizing:border-box;background:${s.t==='RADIO'?'#064e3b':'#0f172a'};color:#fff;border:1px solid ${cur===s.i?'#eab308':'#1e293b'};border-radius:8px;padding:9px;text-align:left;"><div style="font-size:11px;font-weight:900;">${s.t==='RADIO'?'📻':'📺'} ${s.name}</div><div style="font-size:8.5px;color:#34d399;margin-top:2px;">${s.c} • ${s.t} • Z_f=${s.zf}</div></button>`).join("")}
      </div>
    </div>`;
  };
  window.SCREENS=window.SCREENS||{};window.SCREENS.tvradio={title:"ZorMeLo Universal TV & Radio Network",html:""};
  const prevOpen=window.openScreen;
  window.openScreen=function(k){if(typeof prevOpen==="function")prevOpen.apply(this,arguments);if(k==="tvradio")setTimeout(window.renderTvRadio,10);};
})();
