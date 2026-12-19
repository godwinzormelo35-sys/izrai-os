(function(){
  const TV_CHS=[
    {name:"Al Jazeera English HD",cat:"Global News",url:"https://getaj.net"},
    {name:"France 24 English Live",cat:"Global News",url:"https://france24.com"},
    {name:"DW News International",cat:"Global News",url:"https://akamaized.net"},
    {name:"NASA TV Public HD",cat:"Science & Space",url:"https://akamaized.net"},
    {name:"ZorMeLo Demo HD Feed",cat:"Test Broadcast",url:"https://mux.dev"}
  ];
  const RADIOS=[
    {name:"BBC World Service (Accra / Global)",freq:"World News",url:"https://bbcmedia.co.uk"},
    {name:"RFI Afrique / English",freq:"Africa & Global",url:"https://infomaniak.ch"},
    {name:"VOA Africa Live",freq:"Africa News",url:"https://akamaistream.net"},
    {name:"SomaFM Groove Salad (Chill)",freq:"24/7 Ambient",url:"https://somafm.com"},
    {name:"SomaFM DefCon / Electronic",freq:"24/7 Beats",url:"https://somafm.com"}
  ];
  let mode="TV",curTv=0,curRad=0,hls=null,camStream=null;

  window.zmlPlayTv=function(idx){
    curTv=idx;const ch=TV_CHS[idx];window.renderTvRadio();
    const v=document.getElementById("zmlTvPlayer"),st=document.getElementById("zmlTvSt");
    if(st)st.textContent="🔴 LIVE TV: "+ch.name+" ("+ch.cat+") • 0B Server Disk";
    if(!v)return;
    if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null;v.srcObject=null;}
    if(hls){try{hls.destroy();}catch(e){}hls=null;}
    if(window.Hls&&Hls.isSupported()&&ch.url.includes(".m3u8")){
      hls=new Hls();hls.loadSource(ch.url);hls.attachMedia(v);
      hls.on(Hls.Events.MANIFEST_PARSED,()=>v.play().catch(()=>{}));
    }else{v.src=ch.url;v.play().catch(()=>{});}
  };

  window.zmlTuneCustomTv=function(){
    const u=(document.getElementById("zmlCustomTvUrl")?.value||"").trim();if(!u)return;
    const v=document.getElementById("zmlTvPlayer"),st=document.getElementById("zmlTvSt");
    if(st)st.textContent="🔴 LIVE CUSTOM STREAM • 0B Server Disk";
    if(hls){try{hls.destroy();}catch(e){}hls=null;}
    if(window.Hls&&Hls.isSupported()&&u.includes(".m3u8")){
      hls=new Hls();hls.loadSource(u);hls.attachMedia(v);
      hls.on(Hls.Events.MANIFEST_PARSED,()=>v.play().catch(()=>{}));
    }else{v.src=u;v.play().catch(()=>{});}
  };

  window.zmlGoLiveTvCam=async function(){
    const v=document.getElementById("zmlTvPlayer"),st=document.getElementById("zmlTvSt");
    if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null;if(v)v.srcObject=null;if(st)st.textContent="⏹ Camera Broadcast Stopped";return;}
    try{
      camStream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
      if(v){v.srcObject=camStream;v.muted=true;v.play().catch(()=>{});}
      if(st)st.textContent="🔴 ON AIR: Live Camera TV Station (South Dayi / Accra)";
    }catch(e){alert("Allow Camera permission to broadcast live.");}
  };

  window.zmlPlayRadio=function(idx){
    curRad=idx;const r=RADIOS[idx];window.renderTvRadio();
    const a=document.getElementById("zmlRadPlayer"),st=document.getElementById("zmlRadSt");
    if(st)st.textContent="📻 ON AIR: "+r.name+" ("+r.freq+") • 0B Server Disk";
    if(a){a.src=r.url;a.play().catch(()=>{});}
  };

  window.zmlTuneCustomRad=function(){
    const u=(document.getElementById("zmlCustomRadUrl")?.value||"").trim();if(!u)return;
    const a=document.getElementById("zmlRadPlayer"),st=document.getElementById("zmlRadSt");
    if(st)st.textContent="📻 ON AIR: Custom Radio Stream";
    if(a){a.src=u;a.play().catch(()=>{});}
  };

  window.renderTvRadio=function(){
    const scr=document.getElementById("activeScreen");if(!scr)return;scr.style.display="block";
    scr.innerHTML=`<div style="min-height:92vh;background:#050912;color:#f8fafc;font-family:sans-serif;padding:10px;border-radius:12px;border:1.5px solid #38bdf8;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div><div style="font-size:14px;font-weight:900;color:#38bdf8;">📺 ZORMELO TV &amp; RADIO STATION</div><div style="font-size:8.5px;color:#34d399;">Independent Broadcast Hub • South Dayi / Accra • 0B Disk</div></div>
        <button type="button" onclick="if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null;}if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Home</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
        <button type="button" onclick="mode='TV';window.renderTvRadio();" style="background:${mode==='TV'?'#0284c7':'#1e293b'};color:#fff;border:none;border-radius:7px;padding:9px;font-size:11px;font-weight:900;">📺 LIVE TV CHANNELS</button>
        <button type="button" onclick="mode='RADIO';window.renderTvRadio();" style="background:${mode==='RADIO'?'#059669':'#1e293b'};color:#fff;border:none;border-radius:7px;padding:9px;font-size:11px;font-weight:900;">📻 LIVE FM RADIO</button>
      </div>
      ${mode==="TV"?`
        <div id="zmlTvSt" style="background:#0f172a;border-left:3px solid #ef4444;padding:6px 8px;font-size:9.5px;color:#fca5a5;margin-bottom:6px;">Select a Live TV channel below or tap Go Live Camera</div>
        <video id="zmlTvPlayer" controls playsinline style="width:100%;aspect-ratio:16/9;background:#000;border-radius:9px;border:1px solid #334155;margin-bottom:7px;display:block;"></video>
        <div style="display:flex;gap:5px;margin-bottom:8px;">
          <button type="button" onclick="window.zmlGoLiveTvCam()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px 10px;font-size:9.5px;font-weight:900;">📹 Go Live TV</button>
          <input id="zmlCustomTvUrl" placeholder="Paste .m3u8 / .mp4 TV URL..." style="flex:1;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;">
          <button type="button" onclick="window.zmlTuneCustomTv()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-size:9.5px;font-weight:900;">Tune</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${TV_CHS.map((c,i)=>`<button type="button" onclick="window.zmlPlayTv(${i})" style="display:flex;justify-content:space-between;align-items:center;background:${i===curTv?'#0f172a':'#090d16'};color:#fff;border:1px solid ${i===curTv?'#38bdf8':'#1e293b'};border-radius:8px;padding:9px 10px;text-align:left;"><div><div style="font-size:11px;font-weight:800;">${c.name}</div><div style="font-size:9px;color:#94a3b8;">${c.cat}</div></div><span style="background:#dc2626;color:#fff;font-size:8.5px;font-weight:900;padding:2px 6px;border-radius:4px;">LIVE</span></button>`).join("")}
        </div>
      `:`
        <div id="zmlRadSt" style="background:#0f172a;border-left:3px solid #34d399;padding:6px 8px;font-size:9.5px;color:#6ee7b7;margin-bottom:6px;">Select a Live Radio station below to tune in</div>
        <audio id="zmlRadPlayer" controls style="width:100%;margin-bottom:7px;"></audio>
        <div style="display:flex;gap:5px;margin-bottom:8px;">
          <input id="zmlCustomRadUrl" placeholder="Paste FM / MP3 / AAC radio stream URL..." style="flex:1;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;">
          <button type="button" onclick="window.zmlTuneCustomRad()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:6px 10px;font-size:9.5px;font-weight:900;">Tune FM</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${RADIOS.map((r,i)=>`<button type="button" onclick="window.zmlPlayRadio(${i})" style="display:flex;justify-content:space-between;align-items:center;background:${i===curRad?'#0f172a':'#090d16'};color:#fff;border:1px solid ${i===curRad?'#34d399':'#1e293b'};border-radius:8px;padding:9px 10px;text-align:left;"><div><div style="font-size:11px;font-weight:800;">${r.name}</div><div style="font-size:9px;color:#94a3b8;">${r.freq}</div></div><span style="background:#059669;color:#fff;font-size:8.5px;font-weight:900;padding:2px 6px;border-radius:4px;">ON AIR</span></button>`).join("")}
        </div>
      `}
    </div>`;
  };

  window.SCREENS=window.SCREENS||{};window.SCREENS.tvradio={title:"ZorMeLo TV & Radio Station",html:""};
  const prevOpen=window.openScreen;
  window.openScreen=function(k){if(typeof prevOpen==="function")prevOpen.apply(this,arguments);if(k==="tvradio")setTimeout(window.renderTvRadio,10);};
})();
