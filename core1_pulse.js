// CORE 1: IZRAi Pulse — Social Timeline, Live Polls, Likes & Threaded Comments (K=10)
window.ZAIPulseCore = {
  togglePollBox(){ const b=document.getElementById("pulse-poll-creator"); if(b) b.style.display=b.style.display==="none"?"grid":"none"; },
  publishPost(){
    const txt=(document.getElementById("iz-write-pulse")?.value||"").trim();
    const aud=document.getElementById("pulse-audience")?.value||"🔒 Private Vault";
    const optA=(document.getElementById("pulse-poll-a")?.value||"").trim();
    const optB=(document.getElementById("pulse-poll-b")?.value||"").trim();
    if(!txt && (!optA || !optB)) return alert("Write a post or enter two poll options.");
    const id=Date.now(), items=window.ZAI.getItems("pulse");
    items.unshift({id,act:"PULSE_POST",text:txt||"📊 Community Poll",audience:aud,likes:0,liked:false,comments:[],poll:(optA&&optB)?{a:optA,b:optB,votesA:0,votesB:0,voted:null}:null,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
    window.ZAI.saveItems("pulse",items);
    window.ZAI.queue.push({id,core:"pulse",act:"PULSE_POST",text:txt||"Poll",K:window.ZAI.K});
    localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));
    window.ZAI.switchCore("pulse");
  },
  toggleLike(itemId){
    window.ZAI.saveItems("pulse",window.ZAI.getItems("pulse").map(it=>it.id!==itemId?it:{...it,liked:!it.liked,likes:Math.max(0,(it.likes||0)+(!it.liked?1:-1))}));
    window.ZAI.switchCore("pulse");
  },
  votePoll(itemId,ch){
    window.ZAI.saveItems("pulse",window.ZAI.getItems("pulse").map(it=>{
      if(it.id!==itemId||!it.poll||it.poll.voted) return it;
      const p={...it.poll,voted:ch}; if(ch==="A") p.votesA++; else p.votesB++; return {...it,poll:p};
    }));
    window.ZAI.switchCore("pulse");
  },
  addComment(itemId){
    const val=(document.getElementById("pulse-cmt-in-"+itemId)?.value||"").trim(); if(!val) return;
    window.ZAI.saveItems("pulse",window.ZAI.getItems("pulse").map(it=>it.id!==itemId?it:{...it,comments:[...(it.comments||[]),{cid:Date.now(),text:val}]}));
    window.ZAI.switchCore("pulse");
  },
  delComment(itemId,cid){
    window.ZAI.saveItems("pulse",window.ZAI.getItems("pulse").map(it=>it.id!==itemId?it:{...it,comments:(it.comments||[]).filter(c=>c.cid!==cid)}));
    window.ZAI.switchCore("pulse");
  },
  renderComposer(){
    return `<div style="display:flex;justify-content:space-between;margin-bottom:6px;gap:6px;"><select id="pulse-audience" style="background:#0a0f1c;color:#10b981;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;"><option>🔒 Private Vault</option><option>👥 Friends Only</option><option>🌍 Public Pulse</option></select><button onclick="ZAIPulseCore.togglePollBox()" style="background:#1e293b;color:#f59e0b;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:700;">📊 + Poll</button></div>
    <textarea id="iz-write-pulse" rows="2" placeholder="What's happening on IZRAi Pulse?" style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
    <div id="pulse-poll-creator" style="display:none;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;"><input id="pulse-poll-a" placeholder="Option A..." style="padding:8px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:12px;"><input id="pulse-poll-b" placeholder="Option B..." style="padding:8px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:12px;"></div>
    <input type="file" id="iz-pic-pulse" accept="image/*" style="display:none;" onchange="ZAI.handlePic('pulse',this)"><input type="file" id="iz-vid-pulse" accept="video/*" style="display:none;" onchange="ZAI.handleVid('pulse',this)">
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px;"><button onclick="document.getElementById('iz-pic-pulse').click()" style="min-height:44px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">📷 Photo</button><button onclick="document.getElementById('iz-vid-pulse').click()" style="min-height:44px;background:#1e293b;color:#f43f5e;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎬 Video</button><button onclick="ZAIPulseCore.publishPost()" style="min-height:44px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:12px;">✍️ Post Pulse</button></div>
    <button onclick="ZAIVoiceSync.dictate('pulse')" style="margin-top:6px;width:100%;min-height:38px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎙️ Voice Dictate Post</button>`;
  },
  renderFeed(){
    const items=window.ZAI.getItems("pulse"); if(!items.length) return `<p style="color:#64748b;font-size:12px;margin-top:10px;">No posts in IZRAi Pulse yet.</p>`;
    const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00", ad=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().boost.toFixed(2):"$5.00";
    return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:10px;">`+items.map(it=>{
      const tv=it.poll?(it.poll.votesA+it.poll.votesB):0, pA=tv?Math.round((it.poll.votesA/tv)*100):0, pB=tv?100-pA:0;
      const poll=it.poll?`<div style="margin:8px 0;padding:8px;background:#111827;border-radius:8px;display:grid;gap:6px;"><button onclick="ZAIPulseCore.votePoll(${it.id},'A')" style="text-align:left;padding:8px;background:#1e293b;color:#fff;border:1px solid ${it.poll.voted==='A'?'#10b981':'#334155'};border-radius:6px;font-size:12px;">${it.poll.a} — <b>${pA}% (${it.poll.votesA})</b></button><button onclick="ZAIPulseCore.votePoll(${it.id},'B')" style="text-align:left;padding:8px;background:#1e293b;color:#fff;border:1px solid ${it.poll.voted==='B'?'#10b981':'#334155'};border-radius:6px;font-size:12px;">${it.poll.b} — <b>${pB}% (${it.poll.votesB})</b></button></div>`:"";
      const cmts=(it.comments||[]).map(c=>`<div style="display:flex;justify-content:space-between;background:#111827;padding:6px 8px;border-radius:6px;margin-top:4px;font-size:12px;"><span>💬 ${c.text}</span><button onclick="ZAIPulseCore.delComment(${it.id},${c.cid})" style="background:none;border:none;color:#ef4444;font-weight:700;">✕</button></div>`).join("");
      return `<div style="background:#0a0f1c;border:1px solid ${it.boosted?'#f59e0b':'#1e293b'};border-radius:10px;padding:12px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;margin-bottom:6px;"><span>${it.audience||"🔒 Private"} ${it.boosted?"• 📢 BOOSTED":""}</span><span>${it.time} • K=${window.ZAI.K}</span></div>${it.img?`<img src="${it.img}" style="max-width:100%;max-height:220px;border-radius:8px;margin-bottom:8px;">`:""}${it.hasVideo?`<video id="vid-${it.id}" controls playsinline preload="metadata" style="width:100%;max-height:240px;border-radius:8px;background:#000;margin-bottom:8px;"></video>`:""}<div style="font-size:14px;color:#f8fafc;margin-bottom:8px;">${it.text}</div>${poll}<div style="display:flex;flex-wrap:wrap;gap:6px;"><button onclick="ZAIPulseCore.toggleLike(${it.id})" style="background:${it.liked?'#065f46':'#1e293b'};color:#10b981;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:12px;font-weight:700;">👍 ${it.likes||0}</button><button onclick="ZAI.boostItem('pulse',${it.id})" style="background:#f59e0b;color:#111827;border:none;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:800;">📢 ${ad}</button><button onclick="ZAI.downloadItem('pulse',${it.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('pulse',${it.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:700;">🗑</button></div><div style="margin-top:8px;">${cmts}<div style="display:flex;gap:6px;margin-top:6px;"><input id="pulse-cmt-in-${it.id}" placeholder="Write a comment..." style="flex:1;padding:6px 8px;background:#111827;color:#fff;border:1px solid #334155;border-radius:6px;font-size:12px;"><button onclick="ZAIPulseCore.addComment(${it.id})" style="background:#10b981;color:#022c22;border:none;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:700;">Reply</button></div></div></div>`;
    }).join("")+`</div>`;
  }
};
if(window.ZAI){
  const pc=window.ZAI.renderComposer.bind(window.ZAI), pf=window.ZAI.renderFeed.bind(window.ZAI);
  window.ZAI.renderComposer=id=>id==="pulse"?ZAIPulseCore.renderComposer():pc(id);
  window.ZAI.renderFeed=id=>id==="pulse"?ZAIPulseCore.renderFeed():pf(id);
  if(window.ZAI.activeCore==="pulse") window.ZAI.switchCore("pulse");
}