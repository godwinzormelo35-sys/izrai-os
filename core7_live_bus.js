(function(){
  const BUS_URL="https://ntfy.sh";
  const SEEN=new Set();
  window.ZML_LIVE_ADS=[
    {id:1,sponsor:"ZorMeLo CoRe7 Sovereign Cloud",offer:"Zero-Disk Edge Hosting, Music Studio & ZUMS • Built in Ghana",cta:"Open Studio",screen:"tube"},
    {id:2,sponsor:"Volta Solar & 4G Power Packs",offer:"12V LiFePO4 Continuous Router Backup • South Dayi / Accra",cta:"View in World",screen:"world"}
  ];

  window.zmlBroadcastCrossCore=function(kind,title,body,price){
    const author=localStorage.getItem("ZML_W_NAME")||"Godwin Zormelo";
    const hub=localStorage.getItem("ZML_W_HUB")||"South Dayi, Ghana";
    const pkt={id:Date.now(),kind,author,hub,title,body,price:price||"",ts:"Live Now"};
    if(kind==="AD"){
      window.ZML_LIVE_ADS.unshift({id:pkt.id,sponsor:title||author,offer:body,cta:"Explore",screen:"world"});
    }
    if(Array.isArray(window.worldPosts)){
      window.worldPosts.unshift({id:pkt.id,author:(kind==="AD"?"📢 SPONSORED: ":"")+author,avatar:"",hub,price:price||"",text:(title?title+" — ":"")+body,media:"",likes:1,liked:true,comments:[],ts:"Just now",isMine:true});
      if(typeof window.renderWorldScreen==="function" && document.getElementById("activeScreen")?.style.display==="block") window.renderWorldScreen();
    }
    fetch(BUS_URL,{method:"POST",body:JSON.stringify(pkt)}).catch(()=>{});
    fetch("https://ntfy.sh",{method:"POST",body:JSON.stringify({op:"POST",post:{id:pkt.id,author:(kind==="AD"?"📢 SPONSORED: ":"")+author,avatar:"",hub,price:price||"",text:(title?title+" — ":"")+body,media:"",likes:1,comments:[],ts:"Just now"}})}).catch(()=>{});
  };

  try{
    const es=new EventSource(BUS_URL+"/sse?since=12h");
    es.onmessage=function(ev){
      try{
        const env=JSON.parse(ev.data);if(!env.message||SEEN.has(env.id))return;SEEN.add(env.id);
        const p=JSON.parse(env.message);
        if(p.kind==="AD" && !window.ZML_LIVE_ADS.some(a=>a.id===p.id)){
          window.ZML_LIVE_ADS.unshift({id:p.id,sponsor:p.title||p.author,offer:p.body,cta:"Explore",screen:"world"});
        }
        const bar=document.getElementById("zmlLiveAdTicker");
        if(bar && window.ZML_LIVE_ADS[0]) bar.innerHTML=`📢 <b>${window.ZML_LIVE_ADS[0].sponsor}:</b> ${window.ZML_LIVE_ADS[0].offer}`;
      }catch(e){}
    };
  }catch(e){}

  setInterval(()=>{
    const grid=document.getElementById("launcherGrid");
    if(grid && !document.getElementById("zmlLiveAdTicker") && window.ZML_LIVE_ADS.length){
      const t=document.createElement("div");
      t.id="zmlLiveAdTicker";
      t.style.cssText="grid-column:1/-1;background:linear-gradient(90deg,#0f172a,#1e1b4b);border:1px solid #eab308;border-radius:9px;padding:7px 10px;font-size:9.5px;color:#fde047;cursor:pointer;";
      t.innerHTML=`📢 <b>${window.ZML_LIVE_ADS[0].sponsor}:</b> ${window.ZML_LIVE_ADS[0].offer}`;
      t.onclick=()=>window.openScreen&&window.openScreen(window.ZML_LIVE_ADS[0].screen||"world");
      grid.insertBefore(t,grid.firstChild);
    }
  },800);
})();
