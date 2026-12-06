// CORE 7: IZRAi Search — OmniSearch (Groq + Gemini + Offline 9-Step K=10 Engine) (v43)
window.ZAISearchCore={
keyDrawer:false,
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
  let groq = localStorage.getItem("izrai_groq_key") || "";
  let gemini = localStorage.getItem("izrai_gemini_key") || "";
  const scanStore = (st) => {
    for (let i = 0; i < st.length; i++) {
      const k = st.key(i), raw = st.getItem(k) || "";
      const gMatch = raw.match(/gsk_[A-Za-z0-9_-]{20,}/);
      const mMatch = raw.match(/AIza[A-Za-z0-9_-]{20,}/);
      if (gMatch && !groq) groq = gMatch[0];
      if (mMatch && !gemini) gemini = mMatch[0];
    }
  };
  scanStore(localStorage);
  scanStore(sessionStorage);
  ["iz-vk-groq", "iz-v-groq"].forEach(id => { const v = document.getElementById(id)?.value?.trim(); if (v && !groq) groq = v; });
  ["iz-vk-gemini", "iz-v-gemini"].forEach(id => { const v = document.getElementById(id)?.value?.trim(); if (v && !gemini) gemini = v; });
  if (groq) localStorage.setItem("izrai_groq_key", groq);
  if (gemini) localStorage.setItem("izrai_gemini_key", gemini);
  return { groq: groq.trim(), gemini: gemini.trim() };
},
toggleKeyDrawer(){this.keyDrawer=!this.keyDrawer;window.ZAI.switchCore("search");},
saveKeys(){
  const g=(document.getElementById("omni-groq-in")?.value||"").trim();
  const m=(document.getElementById("omni-gem-in")?.value||"").trim();
  if(g) localStorage.setItem("izrai_groq_key",g); else localStorage.removeItem("izrai_groq_key");
  if(m) localStorage.setItem("izrai_gemini_key",m); else localStorage.removeItem("izrai_gemini_key");
  this.keyDrawer=false;
  alert("✅ OmniSearch AI Keys Saved!");
  window.ZAI.switchCore("search");
},
buildPrompt(topic){
  const K=window.ZAI.K;
  return `Analyze "${topic}" strictly using this exact 9-step ZAi UNIVERSAL (K=${K}) structure:
` +
    `1. CONSTANT (K=${K}): How stability, efficiency, and scaling govern ${topic}.
` +
    `2. DEFINE: Clear, exact definition of ${topic}.
` +
    `3. EXPLAIN: How ${topic} works in simple, practical terms.
` +
    `4. METHOD: Step-by-step operational method or process.
` +
    `5. DIAGRAM: Clean text/ASCII block diagram showing inputs -> K=${K} core -> outputs.
` +
    `6. YEAR OF INVENTION: Historical origin year and key milestones.
` +
    `7. APPLICATIONS: Real-world uses in Ghana (e.g., North Tongu / West Africa) and globally.
` +
    `8. IMPACTS: Economic, social, and technological impacts.
` +
    `9. SUMMARY: Concise 2-sentence takeaway.`;
},
offlineSynthesis(topic){
  const K=window.ZAI.K;
  return `1. CONSTANT (K=${K}): Governed by ZAI-UNIFIED-001 stability constant K=${K} (θ=${window.ZAI.theta.toFixed(2)}, β=${window.ZAI.beta}).
` +
    `2. DEFINE: ${topic} is a core human and technical domain integrated into the ZAi UNIVERSAL - FINAL knowledge system.
` +
    `3. EXPLAIN: Connects structured local data, field practices, and adaptive intelligence so anyone can apply ${topic} offline or online.
` +
    `4. METHOD: [Step 1: Sense Input] -> [Step 2: Apply K=${K} Filter] -> [Step 3: Execute Action] -> [Step 4: Store in Vault].
` +
    `5. DIAGRAM:
   [Input Data] ──► [ZAI Core (K=${K})] ──► [Practical Output]
                         │
                 [Offline Q(t) Vault]
` +
    `6. YEAR OF INVENTION: Rooted in foundational human civilization and modernized in the 20th–21st Century Digital Era (2026 ZAi OS).
` +
    `7. APPLICATIONS: Community development, education, trade, and mobile-first operations in Ghana and worldwide.
` +
    `8. IMPACTS: Lowers information barriers, accelerates productivity, and preserves resilient offline access.
` +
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
      const d=await r.json();
      const txt=d?.choices?.[0]?.message?.content;
      if(txt) return {src:"⚡ Groq Llama-3.3-70B",text:txt};
    }catch{}
  }
  if(gemini){
    try{
      const r=await fetch(`https://googleapis.com{encodeURIComponent(gemini)}`,{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})
      });
      const d=await r.json();
      const txt=d?.candidates?.[0]?.content?.parts?.[0]?.text;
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
  const term=q.toLowerCase(),hits=[];
  ["pulse","lens","stream","worlds","link","tube"].forEach(c=>{
    window.ZAI.getItems(c).forEach(it=>{
      const hay=((it.title||"")+" "+(it.text||"")).toLowerCase();
      if(hay.includes(term))hits.push(`[${c.toUpperCase()}] ${it.title||it.text}`);
    });
  });
  return hits;
},
async runSearch(){
  const topic=(document.getElementById("iz-write-search")?.value||"").trim();
  const mode=document.getElementById("sr-mode")?.value||"hybrid";
  if(!topic)return alert("Tap a ZAi Universal domain or write a topic.");
  const id=Date.now(),it=window.ZAI.getItems("search");
  const localHits=mode!=="ai"?this.searchLocal(topic):[];
  let body="", engineTag="📂 Offline K=10 Synthesizer";
  if(mode!=="local"){
    const ai=await this.queryOmniAI(this.buildPrompt(topic));
    if(ai){body=ai.text;engineTag=ai.src;}
    else{body=this.offlineSynthesis(topic);}
  }else{
    body=this.offlineSynthesis(topic);
  }
  const fullOut=(localHits.length?`📂 Local 7-Core Vault Matches (${localHits.length}):
• ${localHits.slice(0,5).join("
• ")}

`:"")+body;
  it.unshift({id,act:"SEARCH_9STEP",query:topic,engine:engineTag,text:fullOut,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("search",it);
  window.ZAI.queue.push({id,core:"search",act:"SEARCH_9STEP",text:topic,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));
  window.ZAI.switchCore("search");
},
copyText(id){
  const item=window.ZAI.getItems("search").find(x=>x.id===id);
  if(item&&navigator.clipboard){navigator.clipboard.writeText(item.text);alert("📋 9-Step ZAi Universal Report Copied!");}
},
renderComposer(){
  const {groq,gemini}=this.getKeys();
  const status=groq?"🟢 Groq Connected":gemini?"🟢 Gemini Connected":"🟡 Offline 9-Step Mode";
  const drawer=this.keyDrawer?`<div style="margin-top:6px;padding:8px;background:#111827;border:1px solid #334155;border-radius:8px;display:grid;gap:6px;">
    <input id="omni-groq-in" type="password" value="${groq}" placeholder="Groq API Key (gsk_...)" style="padding:8px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:6px;font-size:12px;">
    <input id="omni-gem-in" type="password" value="${gemini}" placeholder="Gemini API Key (AIza...)" style="padding:8px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:6px;font-size:12px;">
    <button onclick="ZAISearchCore.saveKeys()" style="min-height:38px;background:#10b981;color:#022c22;border:none;border-radius:6px;font-weight:800;font-size:12px;">💾 Save OmniSearch Keys</button>
  </div>`:"";
  const grid=this.domains.map(d=>`<button onclick="ZAISearchCore.explore('${d}')" style="background:#0f172a;color:#38bdf8;border:1px solid #1e293b;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${d}</button>`).join("");
  return `<div style="margin-bottom:8px;padding:8px;background:#0a0f1c;border:1px solid #1e293b;border-radius:10px;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <span style="font-size:11px;font-weight:800;color:#22d3ee;">${status}</span>
      <button onclick="ZAISearchCore.toggleKeyDrawer()" style="padding:4px 10px;background:#1e293b;color:#f59e0b;border:1px solid #334155;border-radius:6px;font-size:11px;font-weight:700;">🔑 Connect AI Key</button>
    </div>${drawer}
    <div style="font-size:11px;font-weight:800;color:#f59e0b;margin:4px 0;text-align:center;">🌐 ZAi UNIVERSAL (K=${window.ZAI.K}) • 9-Step Engine</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;max-height:140px;overflow-y:auto;">${grid}</div>
  </div>
  <select id="sr-mode" style="width:100%;padding:8px;margin-bottom:6px;background:#0a0f1c;color:#06b6d4;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
    <option value="hybrid">⚡ Hybrid (9-Step OmniSearch AI + Local Vault)</option>
    <option value="ai">🧠 9-Step OmniSearch AI Only (Groq / Gemini)</option>
    <option value="local">📂 9-Step Offline Synthesizer + Local Index</option>
  </select>
  <textarea id="iz-write-search" rows="2" placeholder="Enter any topic or tap a domain above..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">
    <button onclick="ZAIVoiceSync.dictate('search')" style="min-height:44px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎙️ Voice Topic</button>
    <button onclick="ZAISearchCore.runSearch()" style="min-height:44px;background:#06b6d4;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:12px;">🔍 Run 9-Step Analysis</button>
  </div>`;
},
renderFeed(){
  const it=window.ZAI.getItems("search");if(!it.length)return `<p style="color:#64748b;font-size:12px;margin-top:10px;">Tap any domain above to generate a 9-step K=${window.ZAI.K} report!</p>`;
  const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00";
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid #164e63;border-radius:10px;padding:12px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#22d3ee;font-weight:700;margin-bottom:6px;"><span>🌐 ${x.query||"Topic"}</span><span>${x.engine||"K=10"} • ${x.time}</span></div><div style="font-size:12px;line-height:1.5;color:#e2e8f0;white-space:pre-wrap;font-family:system-ui,monospace;margin-bottom:8px;">${x.text}</div><div style="display:flex;justify-content:flex-end;gap:6px;"><button onclick="ZAISearchCore.copyText(${x.id})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:700;">📋 Copy</button><button onclick="ZAI.downloadItem('search',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('search',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button></div></div>`).join("")+`</div>`;
}};
if(window.ZAI){
  const pc=window.ZAI.renderComposer.bind(window.ZAI),pf=window.ZAI.renderFeed.bind(window.ZAI),ps=window.ZAI.switchCore.bind(window.ZAI);
  window.ZAI.renderComposer=id=>id==="search"?ZAISearchCore.renderComposer():pc(id);
  window.ZAI.renderFeed=id=>id==="search"?ZAISearchCore.renderFeed():pf(id);
  window.ZAI.switchCore=async function(id){
    await ps(id);
    const full=(id==="tube"||id==="search");
    const vault=document.getElementById("iz-cedi-checkout-card");
    if(vault) vault.style.display=full?"none":"block";
    const wrap=document.getElementById("iz-active-core-wrapper");
    if(wrap) wrap.style.minHeight=full?"calc(100vh - 135px)":"auto";
  };
  if(window.ZAI.activeCore==="search")window.ZAI.switchCore("search");
}
