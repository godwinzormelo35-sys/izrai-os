window.ZAILinkCore={
async sendChat(){
  const to=(document.getElementById("lk-to")?.value||"@peer_gh").trim();
  const txt=(document.getElementById("iz-write-link")?.value||"").trim();
  const ttl=parseInt(document.getElementById("lk-ttl")?.value||"0",10);
  if(!txt)return alert("Write a private message first.");
  const cipher=window.ZAIPrivacy?await ZAIPrivacy.encryptMessage(txt):btoa(unescape(encodeURIComponent(txt)));
  const id=Date.now(),exp=ttl>0?id+(ttl*1000):0,it=window.ZAI.getItems("link");
  it.unshift({id,act:"LINK_AES256",to,text:txt,cipher,exp,ttl,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("link",it);
  window.ZAI.queue.push({id,core:"link",act:"LINK_AES256",text:cipher,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));
  window.ZAI.switchCore("link");
},
quickPay(){
  const to=(document.getElementById("lk-to")?.value||"0543795485").trim();
  const amt=prompt(`Send Sovereign Vault funds to ${to} (${window.ZAICediVault?ZAICediVault.sym():"$"}):`,"5.00");
  const val=parseFloat(amt||"0"); if(!val||val<=0)return;
  if(window.ZAICediVault && !ZAICediVault.chargeVault(val,`SEND_${to}`))return;
  const s=window.ZAICediVault?ZAICediVault.sym():"$";
  const id=Date.now(),it=window.ZAI.getItems("link");
  it.unshift({id,act:"LINK_PAY",to,text:`💸 Sent ${s}${val.toFixed(2)} to ${to} via Sovereign Vault`,cipher:"VAULT_TX",exp:0,ttl:0,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("link",it);window.ZAI.switchCore("link");
},
renderComposer(){
  return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
    <input id="lk-to" value="@peer_gh" placeholder="Recipient @handle or MoMo..." style="padding:8px;background:#0a0f1c;color:#10b981;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
    <select id="lk-ttl" style="padding:8px;background:#0a0f1c;color:#f59e0b;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
      <option value="0">🔒 Keep Encrypted</option>
      <option value="30">⏱️ Vanish in 30s</option>
      <option value="300">⏱️ Vanish in 5m</option>
    </select>
  </div>
  <textarea id="iz-write-link" rows="2" placeholder="Write end-to-end AES-256 encrypted message..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
  <input type="file" id="iz-pic-link" accept="image/*" style="display:none;" onchange="ZAI.handlePic('link',this)">
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:5px;margin-top:8px;">
    <button onclick="document.getElementById('iz-pic-link').click()" style="min-height:44px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:11px;">📷 Photo</button>
    <button onclick="ZAIVoiceSync.dictate('link')" style="min-height:44px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:11px;">🎙️ Voice</button>
    <button onclick="ZAILinkCore.quickPay()" style="min-height:44px;background:#f59e0b;color:#111827;border:none;border-radius:8px;font-weight:800;font-size:11px;">💸 Send</button>
    <button onclick="ZAILinkCore.sendChat()" style="min-height:44px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:11px;">🔐 Send</button>
  </div>`;
},
renderFeed(){
  const now=Date.now();
  const valid=window.ZAI.getItems("link").filter(x=>!x.exp||x.exp>now);
  if(valid.length!==window.ZAI.getItems("link").length) window.ZAI.saveItems("link",valid);
  if(!valid.length)return `<p style="color:#64748b;font-size:12px;margin-top:10px;">No active encrypted chats in IZRAi Link.</p>`;
  const dl=window.ZAICediVault?ZAICediVault.sym()+ZAICediVault.rates().dl.toFixed(2):"$1.00";
  return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">`+valid.map(x=>`<div style="background:#022c22;border:1px solid #065f46;border-radius:10px;padding:10px;"><div style="display:flex;justify-content:space-between;font-size:11px;color:#34d399;margin-bottom:4px;"><span>🔐 To: <b>${x.to||"@peer"}</b> ${x.ttl?`• ⏱️ ${x.ttl}s`:""}</span><span>${x.time} • AES-256</span></div>${x.img?`<img src="${x.img}" style="max-width:100%;max-height:200px;border-radius:6px;margin-bottom:6px;">`:""}<div style="font-size:13px;color:#f8fafc;margin-bottom:6px;">${x.text}</div><div style="font-size:9px;color:#6ee7b7;font-family:monospace;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-bottom:6px;">Cipher: ${x.cipher||"AES256"}</div><div style="display:flex;justify-content:flex-end;gap:6px;"><button onclick="ZAI.downloadItem('link',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:5px 8px;min-height:34px;font-size:11px;font-weight:700;">⬇ ${dl}</button><button onclick="ZAI.deleteItem('link',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:5px 8px;min-height:34px;font-size:11px;font-weight:700;">🗑</button></div></div>`).join("")+`</div>`;
}};
if(window.ZAI){const pc=window.ZAI.renderComposer.bind(window.ZAI),pf=window.ZAI.renderFeed.bind(window.ZAI);window.ZAI.renderComposer=id=>id==="link"?ZAILinkCore.renderComposer():pc(id);window.ZAI.renderFeed=id=>id==="link"?ZAILinkCore.renderFeed():pf(id);if(window.ZAI.activeCore==="link")window.ZAI.switchCore("link");}