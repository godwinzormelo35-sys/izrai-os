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
explore(topic){
  const box=document.getElementById("iz-write-search");
  if(box){box.value=`ZAi UNIVERSAL (${topic}): Provide practical knowledge, tools, and Ghana + global insights.`;this.runSearch();}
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
  const q=(document.getElementById("iz-write-search")?.value||"").trim();
  const mode=document.getElementById("sr-mode")?.value||"hybrid";
  if(!q)return alert("Select a ZAi Universal domain or write a search query.");
  const id=Date.now(),it=window.ZAI.getItems("search");
  const localHits=mode!=="ai"?this.searchLocal(q):[];
  let aiText="";
  if(mode!=="local"&&window.ZAISearchAI)aiText=await window.ZAISearchAI.ask(q);
  const summary=(localHits.length?`📂 Vault Matches (${localHits.length}):
• ${localHits.slice(0,5).join("
• ")}

`:"")+(aiText?`🤖 ZAi Universal AI:
${aiText}`:(mode==="local"&&!localHits.length?"No matching local items found.":""));
  it.unshift({id,act:"SEARCH_RES",query:q,mode,text:summary||"Queued in Q(t) offline ring-buffer.",time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("search",it);
  window.ZAI.queue.push({id,core:"search",act:"SEARCH_RES",text:q,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));
  window.ZAI.switchCore("search");
},
copyText(id){
  const item=window.ZAI.getItems("search").find(x=>x.id===id);
  if(item&&navigator.clipboard){navigator.clipboard.writeText(item.text);alert("📋 Copied to clipboard!");}
},
renderComposer(){
  const grid=this.domains.map(d=>`<button onclick="ZAISearchCore.explore('${d}')" style="background:#0f172a;color:#38bdf8;border:1px solid #1e293b;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${d}</button>`).join("");
  return `<div style="margin-bottom:8px;padding:8px;background:#0a0f1c;border:1px solid #1e293b;border-radius:10px;">
    <div style="font-size:11px;font-weight:800;color:#f59e0b;margin-bottom:6px;text-align:center;">🌐 ZAi UNIVERSAL - FINAL • Covers Everything (Tap Any Domain)</div>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;max-height:150px;overflow-y:auto;padding-right:2px;">${grid}</div>
  </div>
  <select id="sr-mode" style="width:100%;padding:8px;margin-bottom:6px;background:#0a0f1c;color:#06b6d4;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
    <option value="hybrid">⚡ Hybrid (Local 7-Core Vault + OmniCore AI)</option>
    <option value="ai">🧠 OmniCore AI Only (Groq / Gemini)</option>
    <option value="local">📂 Local 7-Core Index Only (0 Data)</option>
  </select>
  <textarea id="iz-write-search" rows="2" placeholder="Ask anything across All Sciences, Business, Law, Health, Agriculture, Tech..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">
    <button onclick="ZAIVoiceSync.dictate('search')" style="min-height:44px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎙️ Voice Search</button>
    <button onclick="ZAISearchCore.runSearch()" style="min-height:44px;background:#06b6d4;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:12px;">🔍 Explore Universal</button>
  </div>`;
},
renderFeed(){
  const it=window.ZAI.getItems("search");if(!it.length)return `<p style="color:#64748b;font-size:12px;margin-top:10px;">Tap any ZAi Universal domain above or type a question!</p>`;
  const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00";
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid #164e63;border-radius:10px;padding:12px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#22d3ee;font-weight:700;margin-bottom:6px;"><span>🌐 ${x.query||"Universal Query"}</span><span>${x.time} • K=${window.ZAI.K}</span></div><div style="font-size:13px;color:#e2e8f0;white-space:pre-wrap;margin-bottom:8px;">${x.text}</div><div style="display:flex;justify-content:flex-end;gap:6px;"><button onclick="ZAISearchCore.copyText(${x.id})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:700;">📋 Copy</button><button onclick="ZAI.downloadItem('search',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('search',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button></div></div>`).join("")+`</div>`;
}};
if(window.ZAI){const pc=window.ZAI.renderComposer.bind(window.ZAI),pf=window.ZAI.renderFeed.bind(window.ZAI);window.ZAI.renderComposer=id=>id==="search"?ZAISearchCore.renderComposer():pc(id);window.ZAI.renderFeed=id=>id==="search"?ZAISearchCore.renderFeed():pf(id);if(window.ZAI.activeCore==="search")window.ZAI.switchCore("search");}