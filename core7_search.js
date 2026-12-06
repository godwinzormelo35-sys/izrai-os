
if(!document.getElementById("iz-search-unbounded-css")){
  const st=document.createElement("style");
  st.id="iz-search-unbounded-css";
  st.textContent="#iz-active-core-wrapper,#iz-core-workspace-slot{max-height:none !important;height:auto !important;overflow:visible !important;}";
  document.head.appendChild(st);
}
if(localStorage.getItem("zai_items_search")?.includes("(K=10)"))localStorage.removeItem("zai_items_search");
window.ZAISearchCore={keyDrawer:false,hubOpen:true,autoRead:false,speakingId:null,loading:false,
domains:["ALL COUNTRIES","ALL SCIENCES","ALL LANGUAGES","BUSINESS","ARMY","SECURITY","TRADE","TECHNOLOGY","POLITICS","GEOGRAPHY","HISTORY","WEATHER","CULTURE","NEWS","LAW","MEDIA","DESIGN","MUSIC","SCHOOL","MONEY","FAMILY","RELIGION","FOREST","CHILDREN","ART","SPACE","OCEAN","HOME","SPORTS","FOOD","HEALTH","RENEWABLES","ENERGY","TRANSPORT","AGRICULTURE","ALL LIFE","ALL KNOWLEDGE","ALL JOBS & PLATFORMS"],
getKeys(){let g=localStorage.getItem("izrai_groq_key")||"",m=localStorage.getItem("izrai_gemini_key")||"";for(let i=0;i<localStorage.length;i++){const r=localStorage.getItem(localStorage.key(i))||"",gm=r.match(/gsk_[A-Za-z0-9_-]{20,}/),mm=r.match(/AIza[A-Za-z0-9_-]{20,}/);if(gm&&!g)g=gm[0];if(mm&&!m)m=mm[0];}return{groq:g.trim(),gemini:m.trim()};},
toggleKeyDrawer(){this.keyDrawer=!this.keyDrawer;this.mount();},toggleHub(){this.hubOpen=!this.hubOpen;this.mount();},
toggleAutoRead(){this.autoRead=!this.autoRead;if(!this.autoRead&&window.speechSynthesis){speechSynthesis.cancel();this.speakingId=null;}this.mount();},
saveKeys(){const g=(document.getElementById("omni-groq-in")?.value||"").trim(),m=(document.getElementById("omni-gem-in")?.value||"").trim();if(g)localStorage.setItem("izrai_groq_key",g);else localStorage.removeItem("izrai_groq_key");if(m)localStorage.setItem("izrai_gemini_key",m);else localStorage.removeItem("izrai_gemini_key");this.keyDrawer=false;alert("Keys Saved!");this.mount();},
speakReport(id){if(!("speechSynthesis"in window))return alert("Voice Reader unsupported.");if(this.speakingId===id&&speechSynthesis.speaking){speechSynthesis.cancel();this.speakingId=null;return this.mount();}const it=ZAI.getItems("search").find(x=>x.id===id);if(!it)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(it.text.replace(/[#*`─►│•]/g," "));u.onend=()=>{this.speakingId=null;if(ZAI.activeCore==="search")this.mount();};this.speakingId=id;speechSynthesis.speak(u);this.mount();},
async fetchLiveNews(q){
  const news=[];
  const isGhana=/ghana|accra|tongu|volta|kumasi|cedi|momo/i.test(q);
  const feeds=isGhana
    ? ["https://myjoyonline.com","https://citinewsroom.com","http://bbci.co.uk"]
    : ["http://bbci.co.uk","https://myjoyonline.com","https://aljazeera.com"];
  for(const rss of feeds){
    try{
      const r=await fetch("https://rss2json.com"+encodeURIComponent(rss));
      const d=await r.json();
      const term=q.replace(/^(news|latest|breaking|today|in|about)\s+/gi,"").trim().toLowerCase();
      (d?.items||[]).forEach(it=>{
        const blob=((it.title||"")+" "+(it.description||"")).toLowerCase();
        if(!term||term==="news"||term==="ghana"||term==="world"||blob.includes(term)){
          news.push({
            title:"📰 "+(it.title||"Headline"),
            snippet:(it.description||"").replace(/<[^>]+>/g,"").slice(0,260)+" ("+(it.pubDate||"Live")+")",
            url:it.link||"",
            src:d?.feed?.title||"Live News"
          });
        }
      });
    }catch{}
    if(news.length>=5)break;
  }
  try{
    const wr=await fetch("https://wikinews.org"+encodeURIComponent(q)+"&srlimit=3&utf8=&format=json&origin=*");
    const wd=await wr.json();
    (wd?.query?.search||[]).forEach(h=>news.push({
      title:"🗞️ "+h.title,
      snippet:h.snippet.replace(/<[^>]+>/g,""),
      url:"https://wikinews.org"+encodeURIComponent(h.title.replace(/ /g,"_")),
      src:"Wikinews"
    }));
  }catch{}
  return news.slice(0,6);
},
async fetchWeb(q){
  const out=[];
  const topic=q.replace(/^(what is|who is|define|explain)\s+/i,"").trim();
  try{
    const r0=await fetch("https://wikipedia.orgapi/rest_v1/page/summary/"+encodeURIComponent(topic.charAt(0).toUpperCase()+topic.slice(1)));
    if(r0.ok){const d0=await r0.json();if(d0.extract)out.push({title:d0.title||topic,snippet:d0.extract,url:d0.content_urls?.desktop?.page||"",src:"Wikipedia Summary"});}
  }catch{}
  try{
    const r=await fetch("https://wikipedia.orgw/api.php?action=query&list=search&srsearch="+encodeURIComponent(q)+"&srlimit=6&utf8=&format=json&origin=*");
    const d=await r.json();
    (d?.query?.search||[]).slice(0,6).forEach(h=>out.push({title:h.title,snippet:h.snippet.replace(/<[^>]+>/g,""),url:"https://wikipedia.orgwiki/"+encodeURIComponent(h.title.replace(/ /g,"_")),src:"Wikipedia"}));
  }catch{}
  return out;
},
async queryAI(q,ctx){const{groq,gemini}=this.getKeys(),K=ZAI.K||10,p=`ZAi UNIVERSAL - FINAL (K=${K}) Research "${q}" using web context:\n${ctx}\nGive: 1. DIRECT ANSWER & CONSTANT (K=${K}) 2. EXPLAIN & METHOD 3. ORIGIN YEAR 4. GHANA & GLOBAL IMPACT 5. SUMMARY`;if(groq){try{const r=await fetch("https://groq.com",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+groq},body:JSON.stringify({model:"llama-3.3-70b-versatile",messages:[{role:"user",content:p}],temperature:0.3})});const d=await r.json(),t=d?.choices?.[0]?.message?.content;if(t)return{src:"⚡ Groq + Web",text:t};}catch{}}if(gemini){try{const r=await fetch("https://googleapis.com"+encodeURIComponent(gemini),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:p}]}]})});const d=await r.json(),t=d?.candidates?.[0]?.content?.parts?.[0]?.text;if(t)return{src:"✨ Gemini + Web",text:t};}catch{}}return null;},
async runSearch(preset){const inp=document.getElementById("iz-omni-q"),q=(preset||inp?.value||"").trim();if(!q)return alert("Enter a query or tap a domain.");this.loading=true;this.hubOpen=false;this.mount();const [webHits,newsHits]=await Promise.all([this.fetchWeb(q),this.fetchLiveNews(q)]);const web=[...newsHits,...webHits],ctx=web.map(w=>`• ${w.title}: ${w.snippet}`).join("\n"),ai=await this.queryAI(q,ctx);let txt="",eng="🌐 Live Web";if(ai){txt=ai.text;eng=ai.src;}else if(web.length){txt=web.map((w,i)=>`${i+1}. ${w.title} (${w.src}):\n${w.snippet}`).join("\n\n");eng="🌐 Live Web + Wiki";}else{txt=`ZAi UNIVERSAL Summary — "${q}":\n• Definition: ${q} refers to the core principles, systems, and verified knowledge within this subject.\n• Practical Applications: Used across education, technology, agriculture, and community development in Ghana and globally.\n• Live Web Tip: Tap 🔑 to connect a Groq or Gemini AI key, or check your VPN/4G link for live web articles.`;eng="🌐 ZAi Universal";}const id=Date.now(),it=ZAI.getItems("search");it.unshift({id,act:"ZAI_SEARCH",query:q,engine:eng,text:txt,links:web.slice(0,4),time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});ZAI.saveItems("search",it);this.loading=false;this.mount();if(this.autoRead)setTimeout(()=>this.speakReport(id),150);},
copyText(id){const it=ZAI.getItems("search").find(x=>x.id===id);if(it&&navigator.clipboard){navigator.clipboard.writeText(it.text);alert("Copied!");}},
mount(){const slot=document.getElementById("iz-core-workspace-slot")||document.getElementById("iz-active-core-wrapper");if(!slot||ZAI.activeCore!=="search")return;const{groq,gemini}=this.getKeys(),badge=groq?"🟢 Groq+Web":gemini?"🟢 Gemini+Web":"🌐 Live Web";
const drw=this.keyDrawer?`<div style="margin:6px 0;padding:8px;background:#0a0f1c;border:1px solid #1e293b;border-radius:10px;display:grid;gap:5px;"><input id="omni-groq-in" type="password" value="${groq}" placeholder="Groq Key (gsk_...)" style="padding:8px;background:#111827;color:#fff;border:1px solid #334155;border-radius:6px;font-size:12px;"><input id="omni-gem-in" type="password" value="${gemini}" placeholder="Gemini Key (AIza...)" style="padding:8px;background:#111827;color:#fff;border:1px solid #334155;border-radius:6px;font-size:12px;"><button onclick="ZAISearchCore.saveKeys()" style="min-height:36px;background:#10b981;color:#022c22;border:none;border-radius:6px;font-weight:800;">💾 Save</button></div>`:"";
const grid=this.domains.map(d=>`<button onclick="ZAISearchCore.runSearch('${d}')" style="padding:5px 4px;background:linear-gradient(180deg,#1e3a5f,#0f172a);color:#e0f2fe;border:1px solid #38bdf8;border-radius:6px;font-size:9px;font-weight:800;">${d}</button>`).join("");
const hub=this.hubOpen?`<div style="margin-top:8px;padding:10px 6px;background:radial-gradient(circle,#172554,#090d16 80%);border:1.5px solid #f59e0b;border-radius:14px;text-align:center;"><div style="font-size:12px;font-weight:900;color:#fff;">ZAi UNIVERSAL - FINAL - Covers Everything</div><div style="font-size:10px;color:#fbbf24;margin-bottom:8px;">For Everything, For Everyone, For Everywhere</div><div style="width:110px;height:110px;margin:0 auto 8px;border-radius:50%;background:radial-gradient(#eff6ff,#bfdbfe 55%,#1d4ed8);border:3px solid #f59e0b;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#0f172a;font-weight:900;font-size:10px;"><div>ZAi</div><div>ZAi UNIVERSAL<br>- FINAL -</div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">${grid}</div></div>`:"";
const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"₵15.00",items=ZAI.getItems("search");
const feed=this.loading?`<div style="text-align:center;padding:24px;color:#22d3ee;font-weight:800;">🔎 Searching live web & AI...</div>`:items.map(x=>`<div style="background:#0a0f1c;border:1px solid #164e63;border-radius:12px;padding:10px;margin-top:8px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#22d3ee;font-weight:800;margin-bottom:6px;"><span>🔎 ${x.query}</span><span>${x.engine}</span></div><div style="font-size:13px;line-height:1.65;color:#e2e8f0;white-space:pre-wrap;word-break:break-word;max-height:none;overflow:visible;margin-bottom:10px;">${x.text}</div>${x.links?.length?`<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">`+x.links.filter(l=>l.url).map(l=>`<a href="${l.url}" target="_blank" style="font-size:10px;color:#38bdf8;background:#0f172a;border:1px solid #1e293b;padding:3px 7px;border-radius:5px;text-decoration:none;">🔗 ${l.title}</a>`).join("")+`</div>`:""}<div style="display:flex;justify-content:flex-end;gap:5px;"><button onclick="ZAISearchCore.speakReport(${x.id})" style="background:#1e293b;color:#a78bfa;border:1px solid #334155;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:800;">${this.speakingId===x.id?'⏹ Stop':'🔊 Listen'}</button><button onclick="ZAISearchCore.copyText(${x.id})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px 9px;font-size:11px;">📋</button><button onclick="ZAI.downloadItem('search',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:11px;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('search',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:11px;">🗑</button></div></div>`).join("");
slot.innerHTML=`<div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-size:10px;font-weight:800;color:#fbbf24;background:#1e1b4b;border:1px solid #f59e0b;padding:3px 8px;border-radius:99px;">🌐 ZAi UNIVERSAL • ${badge}</span><div style="display:flex;gap:4px;"><button onclick="ZAISearchCore.runSearch('Ghana & World Breaking News')" style="padding:3px 8px;background:#7f1d1d;color:#fca5a5;border:1px solid #ef4444;border-radius:99px;font-size:10px;font-weight:800;">📰 News</button><button onclick="ZAISearchCore.toggleHub()" style="padding:3px 8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:99px;font-size:10px;font-weight:800;">${this.hubOpen?'▲ Hub':'🌐 37'}</button><button onclick="ZAISearchCore.toggleAutoRead()" style="padding:3px 8px;background:${this.autoRead?'#065f46':'#1e293b'};color:#34d399;border:1px solid #334155;border-radius:99px;font-size:10px;font-weight:800;">${this.autoRead?'🔊 ON':'🔇 OFF'}</button><button onclick="ZAISearchCore.toggleKeyDrawer()" style="padding:3px 8px;background:#1e293b;color:#f59e0b;border:1px solid #334155;border-radius:99px;font-size:10px;">🔑</button></div></div>${drw}<div style="display:flex;align-items:center;gap:5px;background:#0a0f1c;border:1.5px solid #f59e0b;border-radius:99px;padding:3px 5px 3px 12px;"><input id="iz-omni-q" enterkeyhint="search" placeholder="Search Everything, Everywhere..." onkeydown="if(event.key==='Enter')ZAISearchCore.runSearch()" style="flex:1;background:transparent;border:none;outline:none;color:#fff;font-size:13px;min-width:0;"><button onclick="ZAISearchCore.runSearch()" style="padding:7px 13px;border-radius:99px;background:#f59e0b;color:#0f172a;border:none;font-size:12px;font-weight:900;">🔍 Go</button></div>${hub}${feed}</div>`;}};
setInterval(()=>{if(window.ZAI&&ZAI.activeCore==="search"&&!document.getElementById("iz-omni-q")&&!ZAISearchCore.loading)ZAISearchCore.mount();},200);