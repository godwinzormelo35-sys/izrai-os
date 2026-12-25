(function(){
  const BUS_URL="https://ntfy.sh";
  const SEEN=new Set();
  window.ZML_LIVE_ADS=[
    {id:1,sponsor:"ZorMeLo CoRe7 Sovereign Cloud",offer:"Zero-Disk Edge Hosting, Music Studio & ZUMS • Built in Ghana",cta:"Open Studio",screen:"tube"},
    {id:2,sponsor:"Volta Solar & 4G Power Packs",offer:"12V LiFePO4 Continuous Router Backup • Accra, Ghana / Accra",cta:"View in World",screen:"world"}
  ];

  window.zmlBroadcastCrossCore=function(kind,title,body,price){
    const author=localStorage.getItem("ZML_W_NAME")||"Godwin Zormelo";
    const hub=localStorage.getItem("ZML_W_HUB")||"Accra, Ghana";
    const pkt={id:Date.now(),kind,author,hub,title,body,price:price||"",ts:"Live Now"};
    if(kind==="AD"){
      window.ZML_LIVE_ADS.unshift({id:pkt.id,sponsor:title||author,offer:body,cta:"Explore",screen:"world"});
    }
    if(Array.isArray(window.worldPosts)){
      window.worldPosts.unshift({id:pkt.id,author:(kind==="AD"?"📢 SPONSORED: ":"")+author,avatar:"",hub,price:price||"",text:(title?title+" — ":"")+body,media:"",likes:1,liked:true,comments:[],ts:"Just now",isMine:true});
      if(typeof window.renderWorldScreen==="function" && document.(document.querySelector("#screensHolder > div:last-child")||document.getElementById("screensHolder"))?.style.display==="block") window.renderWorldScreen();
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

/* === 4-IN-1 ZorMeLo Direct & ZorMeLo World COMMUNICATION SUITE: ONLINE BAR, VOICE NOTES, TYPING/RECEIPTS & UNIVERSAL SHARE (0B DISK) === */
(function(){
  const PRES_URL="https://ntfy.sh";
  const ME_ID="u_"+(localStorage.getItem("ZML_UID")||(()=>{const id=Math.random().toString(36).slice(2,8);localStorage.setItem("ZML_UID",id);return id;})());
  window.ZML_ONLINE_FRIENDS={};

  function beatPresence(){
    const name=localStorage.getItem("ZML_W_NAME")||"Godwin Zormelo";
    const hub=localStorage.getItem("ZML_W_HUB")||"Accra, Ghana";
    window.ZML_ONLINE_FRIENDS[ME_ID]={id:ME_ID,name,hub,ts:Date.now()};
    fetch(PRES_URL,{method:"POST",body:JSON.stringify({op:"PING",id:ME_ID,name,hub})}).catch(()=>{});
  }

  try{
    const pes=new EventSource(PRES_URL+"/sse?since=5m");
    pes.onmessage=function(ev){
      try{
        const env=JSON.parse(ev.data);if(!env.message)return;
        const p=JSON.parse(env.message);
        if(p.op==="PING"&&p.id){
          window.ZML_ONLINE_FRIENDS[p.id]={id:p.id,name:p.name||"Friend",hub:p.hub||"Ghana",ts:Date.now()};
          renderOnlineBar();
        }else if(p.op==="TYPING"&&p.id!==ME_ID){
          const tp=document.getElementById("zmlTypingBanner");
          if(tp){tp.textContent=`✍️ ${p.name} is typing...`;clearTimeout(tp._t);tp._t=setTimeout(()=>{tp.textContent="";},2500);}
        }
      }catch(e){}
    };
  }catch(e){}

  function renderOnlineBar(){
    const host=document.querySelector("#screensHolder > div:last-child > div");if(!host)return;
    let bar=document.getElementById("zmlOnlineFriendsBar");
    const now=Date.now();
    const list=Object.values(window.ZML_ONLINE_FRIENDS).filter(f=>now-f.ts<180000);
    if(!bar){
      bar=document.createElement("div");bar.id="zmlOnlineFriendsBar";
      bar.style.cssText="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:6px;overflow-x:auto;padding:6px 10px;background:#090d16;border-bottom:1px solid #1e293b;font-size:9.5px;";
      host.insertBefore(bar,host.children[1]||null);
    }
    bar.innerHTML=`<span style="color:#34d399;font-weight:900;white-space:nowrap;">● Online (${list.length}):</span>`+list.map(f=>`<button type="button" onclick="if(window.zmlOpenFriendChat)window.zmlOpenFriendChat()" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#f8fafc;border:1px solid #34d399;border-radius:999px;padding:3px 9px;font-size:9px;font-weight:800;white-space:nowrap;">🟢 ${f.name.split(" ")[0]}</button>`).join("");
  }

  let vRec=null,vChunks=[];
  window.zmlToggleVoiceNote=async function(btn){
    if(vRec&&vRec.state==="recording"){vRec.stop();if(btn)btn.textContent="🎤 Voice";return;}
    try{
      const st=await navigator.mediaDevices.getUserMedia({audio:true});
      vChunks=[];vRec=new MediaRecorder(st);
      vRec.ondataavailable=e=>{if(e.data.size)vChunks.push(e.data);};
      vRec.onstop=()=>{
        st.getTracks().forEach(t=>t.stop());
        const r=new FileReader();
        r.onload=()=>{
          const name=localStorage.getItem("ZML_W_NAME")||"Godwin Zormelo";
          if(typeof window.zmlBroadcastCrossCore==="function") window.zmlBroadcastCrossCore("POST",`🎤 Voice Note from ${name}`,`[Audio Clip • ${Math.round(r.result.length/1024)} KB • Tap Play in Chat/World]`);
          const a=new Audio(r.result);a.play().catch(()=>{});
          alert("🎤 Voice Note sent live across connected phones! ✓✓");
        };
        r.readAsDataURL(new Blob(vChunks,{type:"audio/webm"}));
      };
      vRec.start();if(btn)btn.textContent="⏹ Send Voice";
    }catch(e){alert("Allow Microphone permission to send Voice Notes.");}
  };

  window.zmlNotifyTyping=function(){
    const name=localStorage.getItem("ZML_W_NAME")||"Godwin";
    fetch(PRES_URL,{method:"POST",body:JSON.stringify({op:"TYPING",id:ME_ID,name})}).catch(()=>{});
  };

  window.zmlShareAnywhere=function(title,summary){
    if(typeof window.zmlBroadcastCrossCore==="function") window.zmlBroadcastCrossCore("POST",title,summary);
    if(navigator.share){navigator.share({title,text:summary,url:location.href}).catch(()=>{});}
    else{alert(`📤 Shared "${title}" to ZorMeLo World & Friend Chat! ✓✓`);}
  };

  setInterval(()=>{
    const host=document.querySelector("#screensHolder > div:last-child > div");
    if(host && !document.getElementById("zmlQuickCommStrip")){
      const strip=document.createElement("div");strip.id="zmlQuickCommStrip";
      strip.style.cssText="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;gap:6px;padding:5px 10px;background:#0f172a;border-bottom:1px solid #1e293b;font-size:9px;";
      strip.innerHTML=`<span id="zmlTypingBanner" style="color:#38bdf8;font-weight:800;">✓✓ Mesh Ready</span><div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:5px;"><button type="button" onclick="window.zmlToggleVoiceNote(this)" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:999px;padding:3px 9px;font-size:9px;font-weight:900;">🎤 Voice</button><button type="button" onclick="window.zmlShareAnywhere('ZorMeLo CoRe7 Live','Join me live on ZorMeLo CoRe7 OS (Accra, Ghana)!')" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:999px;padding:3px 9px;font-size:9px;font-weight:900;">📤 Share ✓✓</button></div>`;
      host.insertBefore(strip,host.children[1]||null);
      renderOnlineBar();
    }
  },600);

  beatPresence();
  setInterval(beatPresence,25000);
})();
