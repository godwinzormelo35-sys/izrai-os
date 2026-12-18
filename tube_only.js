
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
    if(!scr || !scr.textContent.includes("INDEPENDENT TV & RADIO")) return;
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
