window.ZAISearchCore={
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
buildPrompt(topic){
  return `Analyze "${topic}" strictly using this exact 9-step ZAi UNIVERSAL (K=${window.ZAI.K}) structure:
` +
    `1. CONSTANT (K=${window.ZAI.K}): How stability, efficiency, and scaling govern ${topic}.
` +
    `2. DEFINE: Clear, exact definition of ${topic}.
` +
    `3. EXPLAIN: How ${topic} works in simple, practical terms.
` +
    `4. METHOD: Step-by-step operational method or process.
` +
    `5. DIAGRAM: Clean text/ASCII block diagram showing inputs -> K=${window.ZAI.K} core -> outputs.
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
  let body="";
  if(mode!=="local"&&window.ZAISearchAI){
    const rawAi=await window.ZAISearchAI.ask(this.buildPrompt(topic));
    body=rawAi && !rawAi.startsWith("Offline / No API key") ? rawAi : this.offlineSynthesis(topic);
  } else {
    body=this.offlineSynthesis(topic);
  }
  const fullOut=(localHits.length?`📂 Local 7-Core Vault Matches (${localHits.length}):
• ${localHits.slice(0,5).join("
• ")}

`:"")+body;
  it.unshift({id,act:"SEARCH_9STEP",query:topic,mode,text:fullOut,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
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
  const grid=this.domains.map(d=>`<button onclick="ZAISearchCore.explore('${d}')" style="background:#0f172a;color:#38bdf8;border:1px solid #1e293b;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${d}</button>`).join("");
  return `<div style="margin-bottom:8px;padding:8px;background:#0a0f1c;border:1px solid #1e293b;border-radius:10px;">
    <div style="font-size:11px;font-weight:800;color:#f59e0b;margin-bottom:4px;text-align:center;">🌐 ZAi UNIVERSAL (K=${window.ZAI.K}) • 9-Step Engine</div>
    <div style="font-size:10px;color:#94a3b8;text-align:center;margin-bottom:6px;">Constant • Define • Explain • Method • Diagram • Year • Applications • Impacts • Summary</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;max-height:145px;overflow-y:auto;">${grid}</div>
  </div>
  <select id="sr-mode" style="width:100%;padding:8px;margin-bottom:6px;background:#0a0f1c;color:#06b6d4;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
    <option value="hybrid">⚡ Hybrid (9-Step OmniCore AI + Local Vault)</option>
    <option value="ai">🧠 9-Step OmniCore AI Only (Groq / Gemini)</option>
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
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid #164e63;border-radius:10px;padding:12px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#22d3ee;font-weight:700;margin-bottom:6px;"><span>🌐 ${x.query||"Topic"} (9-Step K=${window.ZAI.K})</span><span>${x.time}</span></div><div style="font-size:12px;line-height:1.5;color:#e2e8f0;white-space:pre-wrap;font-family:system-ui,monospace;margin-bottom:8px;">${x.text}</div><div style="display:flex;justify-content:flex-end;gap:6px;"><button onclick="ZAISearchCore.copyText(${x.id})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:700;">📋 Copy</button><button onclick="ZAI.downloadItem('search',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('search',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button></div></div>`).join("")+`</div>`;
}};
if(window.ZAI){const pc=window.ZAI.renderComposer.bind(window.ZAI),pf=window.ZAI.renderFeed.bind(window.ZAI);window.ZAI.renderComposer=id=>id==="search"?ZAISearchCore.renderComposer():pc(id);window.ZAI.renderFeed=id=>id==="search"?ZAISearchCore.renderFeed():pf(id);if(window.ZAI.activeCore==="search")window.ZAI.switchCore("search");}