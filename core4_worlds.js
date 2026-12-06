window.ZAIWorldsCore={
fileObj:null,
pickFile(i){const f=i.files?.[0];if(!f)return;this.fileObj=f;const b=document.getElementById("w-flbl");if(b)b.textContent=`📎 Attached: ${f.name} (${(f.size/1024).toFixed(1)} KB)`;},
broadcast(){
  const ch=(document.getElementById("w-chan")?.value||"🌐 IZRAi Official Channel").trim();
  const txt=(document.getElementById("iz-write-worlds")?.value||"").trim();
  if(!txt&&!this.fileObj)return alert("Write a broadcast message or attach a file.");
  const id=Date.now(),it=window.ZAI.getItems("worlds");
  let fInfo=null;
  if(this.fileObj){
    window.ZAI.saveVideoBlob(id,this.fileObj);
    fInfo={name:this.fileObj.name,size:(this.fileObj.size/1024).toFixed(1)+" KB",chunks:Math.max(1,Math.ceil(this.fileObj.size/(window.ZAI.K*10240)))};
  }
  it.unshift({id,act:"WORLDS_CAST",channel:ch,text:txt||(fInfo?`📁 ${fInfo.name}`:""),file:fInfo,hasVideo:!!fInfo,views:1,subs:10,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("worlds",it);window.ZAI.queue.push({id,core:"worlds",act:"WORLDS_CAST",text:txt||fInfo?.name,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));this.fileObj=null;window.ZAI.switchCore("worlds");
},
react(id){window.ZAI.saveItems("worlds",window.ZAI.getItems("worlds").map(x=>x.id!==id?x:{...x,views:(x.views||1)+1}));window.ZAI.switchCore("worlds");},
renderComposer(){
  return `<input id="w-chan" value="🌐 IZRAi Global Broadcast" placeholder="Channel Name..." style="width:100%;padding:9px;background:#0a0f1c;color:#10b981;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;margin-bottom:6px;">
  <textarea id="iz-write-worlds" rows="2" placeholder="Broadcast announcement or file notes to subscribers..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
  <input type="file" id="iz-file-worlds" style="display:none;" onchange="ZAIWorldsCore.pickFile(this)">
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px;">
    <button id="w-flbl" onclick="document.getElementById('iz-file-worlds').click()" style="min-height:44px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:11px;">📎 Any File</button>
    <button onclick="ZAIVoiceSync.dictate('worlds')" style="min-height:44px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:11px;">🎙️ Voice</button>
    <button onclick="ZAIWorldsCore.broadcast()" style="min-height:44px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:12px;">📡 Broadcast</button>
  </div>`;
},
renderFeed(){
  const it=window.ZAI.getItems("worlds");if(!it.length)return `<p style="color:#64748b;font-size:12px;margin-top:10px;">No broadcasts in IZRAi Worlds yet.</p>`;
  const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00",ad=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().boost.toFixed(2):"$5.00";
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid ${x.boosted?'#f59e0b':'#1e293b'};border-radius:10px;padding:12px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#10b981;font-weight:700;margin-bottom:6px;"><span>${x.channel||"🌐 Channel"}</span><span style="color:#94a3b8;">👁 ${x.views||1} • K=${window.ZAI.K}</span></div>${x.file?`<div style="background:#111827;border:1px solid #334155;border-radius:8px;padding:8px;margin-bottom:8px;font-size:12px;color:#38bdf8;">📦 <strong>${x.file.name}</strong> (${x.file.size} • ${x.file.chunks} K-shards)</div>`:""}<div style="font-size:13px;color:#f8fafc;margin-bottom:8px;">${x.text} ${x.boosted?"• 📢 SPONSORED":""}</div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;"><span style="font-size:10px;color:#64748b;">${x.time}</span><div style="display:flex;gap:6px;"><button onclick="ZAIWorldsCore.react(${x.id})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:700;">👁 +1</button><button onclick="ZAI.boostItem('worlds',${x.id})" style="background:#f59e0b;color:#111827;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:800;">📢 ${ad}</button><button onclick="ZAI.downloadItem('worlds',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('worlds',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button></div></div></div>`).join("")+`</div>`;
}};
if(window.ZAI){const pc=window.ZAI.renderComposer.bind(window.ZAI),pf=window.ZAI.renderFeed.bind(window.ZAI);window.ZAI.renderComposer=id=>id==="worlds"?ZAIWorldsCore.renderComposer():pc(id);window.ZAI.renderFeed=id=>id==="worlds"?ZAIWorldsCore.renderFeed():pf(id);if(window.ZAI.activeCore==="worlds")window.ZAI.switchCore("worlds");}