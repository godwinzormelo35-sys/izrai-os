window.ZAIStreamCore={
pending:null,
pick(i){const f=i.files?.[0];if(!f)return;this.pending=f;const b=document.getElementById("st-lbl");if(b)b.textContent=`🎬 Ready: ${f.name} (${(f.size/1048576).toFixed(1)} MB)`;},
post(){
  if(!this.pending)return alert("Select or record a short video reel first.");
  const cap=(document.getElementById("iz-write-stream")?.value||"").trim()||this.pending.name;
  const snd=(document.getElementById("st-snd")?.value||"").trim()||"🎵 Original Audio — IZRAi Creator";
  const id=Date.now();window.ZAI.saveVideoBlob(id,this.pending);
  const it=window.ZAI.getItems("stream");
  it.unshift({id,act:"STREAM_REEL",text:cap,sound:snd,hasVideo:true,fires:0,fired:false,q:window.ZAI.beta===1?"HD":"Data-Saver",time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("stream",it);window.ZAI.queue.push({id,core:"stream",act:"STREAM_REEL",text:cap,hasVideo:true,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));this.pending=null;window.ZAI.switchCore("stream");
},
fire(id){window.ZAI.saveItems("stream",window.ZAI.getItems("stream").map(x=>x.id!==id?x:{...x,fired:!x.fired,fires:Math.max(0,(x.fires||0)+(!x.fired?1:-1))}));window.ZAI.switchCore("stream");},
renderComposer(){
  const m=window.ZAI.beta===1&&window.ZAI.theta>=0.8?"🟢 HD Reel Mode":"🟡 K=10 Data-Saver Mode";
  return `<div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:11px;color:#38bdf8;"><span>${m}</span><span>θ=${window.ZAI.theta.toFixed(2)} • R=${window.ZAI.R}</span></div>
  <input type="file" id="iz-vid-stream" accept="video/*" style="display:none;" onchange="ZAIStreamCore.pick(this)">
  <button id="st-lbl" onclick="document.getElementById('iz-vid-stream').click()" style="width:100%;min-height:46px;background:#1e293b;color:#f43f5e;border:1px solid #f43f5e;border-radius:8px;font-weight:800;font-size:13px;">🎬 Select / Record Short Reel</button>
  <input id="st-snd" placeholder="🎵 Sound / Track tag..." style="margin-top:8px;width:100%;padding:9px;background:#0a0f1c;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-size:12px;">
  <textarea id="iz-write-stream" rows="2" placeholder="Write reel caption & #hashtags..." style="margin-top:6px;width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">
    <button onclick="ZAIVoiceSync.dictate('stream')" style="min-height:44px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎙️ Voice</button>
    <button onclick="ZAIStreamCore.post()" style="min-height:44px;background:#f43f5e;color:#fff;border:none;border-radius:8px;font-weight:800;font-size:12px;">🚀 Post Reel</button>
  </div>`;
},
renderFeed(){
  const it=window.ZAI.getItems("stream");if(!it.length)return `<p style="color:#64748b;font-size:12px;margin-top:10px;">No short reels in IZRAi Stream yet.</p>`;
  const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00",ad=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().boost.toFixed(2):"$5.00";
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:12px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid ${x.boosted?'#f59e0b':'#1e293b'};border-radius:12px;padding:10px;"><video id="vid-${x.id}" controls loop playsinline preload="metadata" style="width:100%;max-height:360px;border-radius:10px;background:#000;margin-bottom:8px;"></video><div style="font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:4px;">${x.text} ${x.boosted?"• 📢 BOOSTED":""}</div><div style="font-size:11px;color:#a78bfa;margin-bottom:8px;">${x.sound||"🎵 Original"} • [${x.q||"HD"}]</div><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;"><span style="font-size:10px;color:#64748b;">${x.time} • K=${window.ZAI.K}</span><div style="display:flex;gap:6px;"><button onclick="ZAIStreamCore.fire(${x.id})" style="background:${x.fired?'#7c2d12':'#1e293b'};color:#fb923c;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:12px;font-weight:700;">🔥 ${x.fires||0}</button><button onclick="ZAI.boostItem('stream',${x.id})" style="background:#f59e0b;color:#111827;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:800;">📢 ${ad}</button><button onclick="ZAI.downloadItem('stream',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('stream',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button></div></div></div>`).join("")+`</div>`;
}};
if(window.ZAI){const pc=window.ZAI.renderComposer.bind(window.ZAI),pf=window.ZAI.renderFeed.bind(window.ZAI);window.ZAI.renderComposer=id=>id==="stream"?ZAIStreamCore.renderComposer():pc(id);window.ZAI.renderFeed=id=>id==="stream"?ZAIStreamCore.renderFeed():pf(id);if(window.ZAI.activeCore==="stream")window.ZAI.switchCore("stream");}