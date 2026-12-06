// CORE 7: IZRAi OmniSearch — Modern Pill Search, Swipeable 37-Domain Ribbon & 9-Step K=10 Cards (v61)
window.ZAISearchCore={
keyDrawer:false, allDomainsOpen:false, mode:"hybrid", autoRead:false, speakingId:null,
toggleAutoRead(){
  this.autoRead = !this.autoRead;
  if (!this.autoRead && window.speechSynthesis) { window.speechSynthesis.cancel(); this.speakingId = null; }
  window.ZAI.switchCore("search");
  if(this.autoRead) setTimeout(()=>this.speakReport(id),150);
},
speakReport(id){
  if (!("speechSynthesis" in window)) return alert("Voice Reader is not supported on this browser.");
  if (this.speakingId === id && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    this.speakingId = null;
    window.ZAI.switchCore("search");
    return;
  }
  const item = window.ZAI.getItems("search").find(x => x.id === id);
  if (!item) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(item.text.replace(/[#*`─►│]/g, " "));
  utter.rate = 1.0;
  utter.onend = () => { this.speakingId = null; if (window.ZAI.activeCore === "search") window.ZAI.switchCore("search"); };
  this.speakingId = id;
  window.speechSynthesis.speak(utter);
  window.ZAI.switchCore("search");
  if(this.autoRead) setTimeout(()=>this.speakReport(id),150);
},
domains:[
  "🌍 All Countries","🔬 All Sciences","🗣️ All Languages","💼 Business","🎖️ Army",
  "🛡️ Security","🤝 Trade","💻 Technology","🏛️ Politics","🗺️ Geography",
  "📜 History","🌦️ Weather","🎭 Culture","📰 News","⚖️ Law",
  "📡 Media","🎨 Design","🎵 Music","💰 Money","🎓 School",
  "👨‍👩‍👧‍👦 Family","🕊️ Religion","🌲 Forest","🧒 Children","🖼️ Art",
  "🚀 Space","🌊 Ocean","🏠 Home","⚽ Sports","🏥 Health",
  "🍲 Food","⚡ Energy & Renewables","🌾 Agriculture","🚚 Transport","🧬 All Life",
  "📚 All Knowledge","💻 All Jobs & Platforms"
],
getKeys(){
  let groq=localStorage.getItem("izrai_groq_key")||"", gemini=localStorage.getItem("izrai_gemini_key")||"";
  for(let i=0;i<localStorage.length;i++){
    const raw=localStorage.getItem(localStorage.key(i))||"";
    const gM=raw.match(/gsk_[A-Za-z0-9_-]{20,}/), mM=raw.match(/AIza[A-Za-z0-9_-]{20,}/);
    if(gM&&!groq)groq=gM[0]; if(mM&&!gemini)gemini=mM[0];
  }
  return {groq:groq.trim(),gemini:gemini.trim()};
},
toggleKeyDrawer(){this.keyDrawer=!this.keyDrawer;window.ZAI.switchCore("search");},
toggleAllDomains(){this.allDomainsOpen=!this.allDomainsOpen;window.ZAI.switchCore("search");},
setMode(m){this.mode=m;window.ZAI.switchCore("search");},
saveKeys(){
  const g=(document.getElementById("omni-groq-in")?.value||"").trim(), m=(document.getElementById("omni-gem-in")?.value||"").trim();
  if(g)localStorage.setItem("izrai_groq_key",g); else localStorage.removeItem("izrai_groq_key");
  if(m)localStorage.setItem("izrai_gemini_key",m); else localStorage.removeItem("izrai_gemini_key");
  this.keyDrawer=false; alert("✅ OmniSearch AI Keys Saved!"); window.ZAI.switchCore("search");
  if(this.autoRead) setTimeout(()=>this.speakReport(id),150);
},
buildPrompt(topic){
  const K=window.ZAI.K;
  return `Analyze "${topic}" strictly using this exact 9-step ZAi UNIVERSAL (K=${K}) structure:
`+
    `1. CONSTANT (K=${K}): How stability, efficiency, and scaling govern ${topic}.
`+
    `2. DEFINE: Clear, exact definition of ${topic}.
`+
    `3. EXPLAIN: How ${topic} works in simple, practical terms.
`+
    `4. METHOD: Step-by-step operational method or process.
`+
    `5. DIAGRAM: Clean ASCII block diagram showing inputs -> K=${K} core -> outputs.
`+
    `6. YEAR OF INVENTION: Historical origin year and key milestones.
`+
    `7. APPLICATIONS: Real-world uses in Ghana (e.g., North Tongu / West Africa) and globally.
`+
    `8. IMPACTS: Economic, social, and technological impacts.
`+
    `9. SUMMARY: Concise 2-sentence takeaway.`;
},
offlineSynthesis(topic){
  const K=window.ZAI.K;
  return `1. CONSTANT (K=${K}): Governed by ZAI-UNIFIED-001 stability constant K=${K} (θ=${window.ZAI.theta.toFixed(2)}, β=${window.ZAI.beta}).
`+
    `2. DEFINE: ${topic} is a core domain integrated into the ZAi UNIVERSAL - FINAL knowledge engine.
`+
    `3. EXPLAIN: Connects structured local intelligence, field practices, and adaptive algorithms so anyone can apply ${topic} offline or online.
`+
    `4. METHOD: [Step 1: Sense Input] -> [Step 2: Apply K=${K} Filter] -> [Step 3: Execute Action] -> [Step 4: Save to Vault].
`+
    `5. DIAGRAM:
   [Input Query] ──► [ZAI Core (K=${K})] ──► [9-Step Report]
                         │
                 [Offline Q(t) Vault]
`+
    `6. YEAR OF INVENTION: Rooted in foundational human knowledge and modernized in the 2026 ZAi Universal Era.
`+
    `7. APPLICATIONS: Education, community development, trade, and mobile-first workflows in Ghana and worldwide.
`+
    `8. IMPACTS: Lowers information barriers, accelerates learning, and guarantees resilient offline access.
`+
    `9. SUMMARY: ${topic} operates under K=${K} rules to deliver structured, actionable intelligence anywhere.`;
},
async queryOmniAI(prompt){
  const {groq,gemini}=this.getKeys();
  if(groq){
    try{
      const r=await fetch("https://groq.com",{
        method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+groq},
        body:JSON.stringify({model:"llama-3.3-70b-versatile",messages:[{role:"user",content:prompt}],temperature:0.4})
      });
      const d=await r.json(), txt=d?.choices?.[0]?.message?.content;
      if(txt) return {src:"⚡ Groq Llama-3.3-70B",text:txt};
    }catch{}
  }
  if(gemini){
    try{
      const r=await fetch(`https://googleapis.com{encodeURIComponent(gemini)}`,{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})
      });
      const d=await r.json(), txt=d?.candidates?.[0]?.content?.parts?.[0]?.text;
      if(txt) return {src:"✨ Gemini 2.0 Flash",text:txt};
    }catch{}
  }
  return null;
},
explore(topic){
  const box=document.getElementById("iz-write-search");
  if(box){box.value=topic;this.runSearch();}
},
searchLocal(q){
  const term=q.toLowerCase(), hits=[];
  ["pulse","lens","stream","worlds","link","tube"].forEach(c=>{
    window.ZAI.getItems(c).forEach(it=>{
      if(((it.title||"")+" "+(it.text||"")).toLowerCase().includes(term)) hits.push(`[${c.toUpperCase()}] ${it.title||it.text}`);
    });
  });
  return hits;
},
async runSearch(){
  const topic=(document.getElementById("iz-write-search")?.value||"").trim();
  if(!topic)return alert("Type a question or tap a ZAi Universal domain chip.");
  const id=Date.now(), it=window.ZAI.getItems("search");
  const localHits=this.mode!=="ai"?this.searchLocal(topic):[];
  let body="", engineTag="📂 Offline K=10 Engine";
  if(this.mode!=="local"){
    const ai=await this.queryOmniAI(this.buildPrompt(topic));
    if(ai){body=ai.text;engineTag=ai.src;} else body=this.offlineSynthesis(topic);
  } else body=this.offlineSynthesis(topic);
  const fullOut=(localHits.length?`📂 Local Vault Matches (${localHits.length}):
• ${localHits.slice(0,4).join("
• ")}

`:"")+body;
  it.unshift({id,act:"SEARCH_9STEP",query:topic,engine:engineTag,text:fullOut,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("search",it);
  window.ZAI.queue.push({id,core:"search",act:"SEARCH_9STEP",text:topic,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));
  window.ZAI.switchCore("search");
  if(this.autoRead) setTimeout(()=>this.speakReport(id),150);
},
copyText(id){
  const item=window.ZAI.getItems("search").find(x=>x.id===id);
  if(item&&navigator.clipboard){navigator.clipboard.writeText(item.text);alert("📋 9-Step Report Copied!");}
},
formatSteps(raw){
  return raw.replace(/^([1-9]\.\s+[A-Z0-9\s\(\)=]+:)/gm,'<span style="display:inline-block;margin-top:6px;padding:2px 7px;background:#083344;color:#22d3ee;border-radius:6px;font-weight:800;font-size:11px;">$1</span>');
},
renderComposer(){
  const {groq,gemini}=this.getKeys();
  const badge=groq?"🟢 Groq AI":gemini?"🟢 Gemini AI":"🟡 Offline K=10";
  const drawer=this.keyDrawer?`<div style="margin:8px 0;padding:10px;background:#0a0f1c;border:1px solid #1e293b;border-radius:12px;display:grid;gap:6px;">
    <input id="omni-groq-in" type="password" value="${groq}" placeholder="Groq API Key (gsk_...)" style="padding:9px;background:#111827;color:#fff;border:1px solid #334155;border-radius:8px;font-size:12px;">
    <input id="omni-gem-in" type="password" value="${gemini}" placeholder="Gemini API Key (AIza...)" style="padding:9px;background:#111827;color:#fff;border:1px solid #334155;border-radius:8px;font-size:12px;">
    <button onclick="ZAISearchCore.saveKeys()" style="min-height:38px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:12px;">💾 Save AI Keys</button>
  </div>`:"";

  const seg=(m,lbl)=>`<button onclick="ZAISearchCore.setMode('${m}')" style="flex:1;min-height:32px;border:none;border-radius:8px;font-size:11px;font-weight:800;background:${this.mode===m?'#06b6d4':'transparent'};color:${this.mode===m?'#022c22':'#94a3b8'};">${lbl}</button>`;

  const chips=this.domains.map(d=>`<button onclick="ZAISearchCore.explore('${d}')" style="flex:0 0 auto;padding:6px 11px;background:#0f172a;color:#38bdf8;border:1px solid #1e293b;border-radius:99px;font-size:11px;font-weight:700;white-space:nowrap;">${d}</button>`).join("");
  const domainContainer=this.allDomainsOpen
    ?`<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;max-height:170px;overflow-y:auto;margin-top:6px;">${chips}</div>`
    :`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-top:6px;scrollbar-width:none;">${chips}</div>`;

  return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <span style="font-size:11px;font-weight:800;color:#22d3ee;background:#083344;padding:4px 10px;border-radius:99px;">✨ OmniSearch • ${badge}</span>
      <div style="display:flex;gap:5px;">
        <button onclick="ZAISearchCore.toggleAutoRead()" style="padding:4px 10px;background:${this.autoRead?'#065f46':'#1e293b'};color:${this.autoRead?'#34d399':'#94a3b8'};border:1px solid ${this.autoRead?'#10b981':'#334155'};border-radius:99px;font-size:11px;font-weight:800;">${this.autoRead?'🔊 Reader: ON':'🔇 Reader: OFF'}</button>
        <button onclick="ZAISearchCore.toggleKeyDrawer()" style="padding:4px 10px;background:#1e293b;color:#f59e0b;border:1px solid #334155;border-radius:99px;font-size:11px;font-weight:700;">🔑 Keys</button>
      </div>
    </div>${drawer}
    <div style="display:flex;align-items:center;gap:6px;background:#0a0f1c;border:1.5px solid #06b6d4;border-radius:99px;padding:4px 6px 4px 14px;box-shadow:0 4px 20px rgba(6,182,212,0.12);">
      <input id="iz-write-search" placeholder="Ask anything across 37 domains..." onkeydown="if(event.key==='Enter')ZAISearchCore.runSearch()" style="flex:1;background:transparent;border:none;outline:none;color:#f8fafc;font-size:13px;min-width:0;">
      <button onclick="ZAIVoiceSync.dictate('search')" title="Voice Search" style="width:36px;height:36px;border-radius:50%;background:#1e293b;color:#a78bfa;border:none;font-size:14px;">🎙️</button>
      <button onclick="ZAISearchCore.runSearch()" style="padding:8px 14px;border-radius:99px;background:#06b6d4;color:#022c22;border:none;font-size:12px;font-weight:800;">🔍 Go</button>
    </div>
    <div style="display:flex;gap:4px;background:#0a0f1c;padding:4px;border-radius:10px;border:1px solid #1e293b;margin-top:8px;">
      ${seg("hybrid","⚡ Auto Hybrid")}${seg("ai","🧠 AI 9-Step")}${seg("local","📂 Offline K=10")}
    </div>
    <div style="margin-top:8px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:10px;font-weight:800;color:#94a3b8;">🌐 ZAi UNIVERSAL (37 DOMAINS)</span>
        <button onclick="ZAISearchCore.toggleAllDomains()" style="background:none;border:none;color:#38bdf8;font-size:11px;font-weight:700;">${this.allDomainsOpen?"▲ Collapse":"▼ View All 37"}</button>
      </div>
      ${domainContainer}
    </div>`;
},
renderFeed(){
  const it=window.ZAI.getItems("search");
  if(!it.length)return `<div style="text-align:center;padding:28px 12px;color:#94a3b8;font-size:12px;">✨ <b>OmniSearch Ready (K=${window.ZAI.K})</b><br><span style="font-size:11px;color:#64748b;">Ask any question above or tap a domain pill to generate a 9-step report.</span></div>`;
  const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00";
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid #164e63;border-radius:12px;padding:12px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #1e293b;">
      <span style="font-size:12px;font-weight:800;color:#f8fafc;">🔎 ${x.query||"Topic"}</span>
      <span style="font-size:10px;color:#22d3ee;background:#083344;padding:2px 8px;border-radius:99px;">${x.engine||"K=10"} • ${x.time}</span>
    </div>
    <div style="font-size:12px;line-height:1.55;color:#e2e8f0;white-space:pre-wrap;margin-bottom:10px;">${this.formatSteps(x.text)}</div>
    <div style="display:flex;justify-content:flex-end;gap:6px;">
      <button onclick="ZAISearchCore.speakReport(${x.id})" style="background:${this.speakingId===x.id?'#065f46':'#1e293b'};color:${this.speakingId===x.id?'#34d399':'#a78bfa'};border:1px solid ${this.speakingId===x.id?'#10b981':'#334155'};border-radius:8px;padding:6px 10px;min-height:34px;font-size:11px;font-weight:800;">${this.speakingId===x.id?'⏹ Stop':'🔊 Listen'}</button><button onclick="ZAISearchCore.copyText(${x.id})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:6px 10px;min-height:34px;font-size:11px;font-weight:700;">📋 Copy</button>
      <button onclick="ZAI.downloadItem('search',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:8px;padding:6px 10px;min-height:34px;font-size:11px;font-weight:700;">⬇ ${dl}</button>
      <button onclick="ZAI.deleteItem('search',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 10px;min-height:34px;font-size:11px;font-weight:700;">🗑</button>
    </div>
  </div>`).join("")+`</div>`;
}};
function bindOmniSearch(){
  if(!window.ZAI)return;
  const pc=window.ZAI.renderComposer.bind(window.ZAI), pf=window.ZAI.renderFeed.bind(window.ZAI), ps=window.ZAI.switchCore.bind(window.ZAI);
  window.ZAI.renderComposer=id=>id==="search"?ZAISearchCore.renderComposer():pc(id);
  window.ZAI.renderFeed=id=>id==="search"?ZAISearchCore.renderFeed():pf(id);
  window.ZAI.switchCore=async function(id){
    await ps(id);
    const full=(id==="tube"||id==="search");
    const vault=document.getElementById("iz-cedi-checkout-card");
    if(vault && !vault.dataset.sheetInit) vault.style.display=full?"none":"block";
    const wrap=document.getElementById("iz-active-core-wrapper");
    if(wrap) wrap.style.minHeight=full?"calc(100vh - 135px)":"auto";
    if(id==="search"){
      const eb=document.getElementById("iz-ergo-bar"); if(eb) eb.remove();
      document.querySelectorAll("#iz-core-workspace-slot button").forEach(b=>{if((b.textContent||"").includes("Voice Input"))b.style.display="none";});
    }
  };
  if(window.ZAI.activeCore==="search")window.ZAI.switchCore("search");
}
bindOmniSearch();
window.addEventListener("DOMContentLoaded",bindOmniSearch);


const _omniBoot = setInterval(() => {
  if (window.ZAI && window.ZAI.switchCore && !window.ZAI._omniHooked) {
    window.ZAI._omniHooked = true;
    clearInterval(_omniBoot);
    const pc = window.ZAI.renderComposer.bind(window.ZAI);
    const pf = window.ZAI.renderFeed.bind(window.ZAI);
    const ps = window.ZAI.switchCore.bind(window.ZAI);
    window.ZAI.renderComposer = id => id === "search" ? ZAISearchCore.renderComposer() : pc(id);
    window.ZAI.renderFeed = id => id === "search" ? ZAISearchCore.renderFeed() : pf(id);
    window.ZAI.switchCore = async function(id) {
      await ps(id);
      const full = (id === "tube" || id === "search");
      const wrap = document.getElementById("iz-active-core-wrapper");
      if (wrap) wrap.style.minHeight = full ? "calc(100vh - 135px)" : "auto";
      if (id === "search") {
        const eb = document.getElementById("iz-ergo-bar"); if (eb) eb.remove();
        document.querySelectorAll("#iz-core-workspace-slot button").forEach(b => {
          if ((b.textContent || "").includes("Voice Input")) b.style.display = "none";
        });
      }
    };
    if (window.ZAI.activeCore === "search") window.ZAI.switchCore("search");
  }
}, 150);
