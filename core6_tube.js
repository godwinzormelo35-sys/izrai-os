// CORE 6: IZRAi Tube — Dedicated Full-Screen Video Theater & Studio (v42)
window.ZAITubeCore={
vidFile:null, studioOpen:false,
toggleStudio(){this.studioOpen=!this.studioOpen;window.ZAI.switchCore("tube");},
pickVid(i){const f=i.files?.[0];if(!f)return;this.vidFile=f;const b=document.getElementById("tb-vlbl");if(b)b.textContent=`🎥 Ready: ${f.name} (${(f.size/1048576).toFixed(1)} MB)`;},
publishVid(){
  if(!this.vidFile)return alert("Select a video file to upload to IZRAi Tube.");
  const title=(document.getElementById("tb-title")?.value||this.vidFile.name).trim();
  const cat=document.getElementById("tb-cat")?.value||"🎓 Education & Tech";
  const chaps=(document.getElementById("tb-chaps")?.value||"").trim();
  const desc=(document.getElementById("iz-write-tube")?.value||"").trim();
  const id=Date.now();window.ZAI.saveVideoBlob(id,this.vidFile);
  const it=window.ZAI.getItems("tube");
  it.unshift({id,act:"TUBE_VIDEO",title,cat,chaps,text:desc||title,hasVideo:true,views:1,tips:0,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})});
  window.ZAI.saveItems("tube",it);window.ZAI.queue.push({id,core:"tube",act:"TUBE_VIDEO",text:title,hasVideo:true,K:window.ZAI.K});
  localStorage.setItem("zai_q_buffer",JSON.stringify(window.ZAI.queue));this.vidFile=null;this.studioOpen=false;window.ZAI.switchCore("tube");
},
toggleAudioSaver(id){
  const v=document.getElementById("vid-"+id),b=document.getElementById("aud-btn-"+id);
  if(!v)return;
  const isAudio=v.dataset.audioMode==="1";
  v.dataset.audioMode=isAudio?"0":"1";
  v.style.height=isAudio?"auto":"48px";
  v.style.objectFit=isAudio?"contain":"none";
  if(b){b.textContent=isAudio?"🎧 Audio Saver":"🎬 Video Mode";b.style.background=isAudio?"#1e293b":"#065f46";}
},
async togglePiP(id){
  const v=document.getElementById("vid-"+id);
  if(!v)return;
  try{
    if(document.pictureInPictureElement) await document.exitPictureInPicture();
    else if(v.requestPictureInPicture) await v.requestPictureInPicture();
  }catch{alert("Tap play on the video first to float Picture-in-Picture.");}
},
seekChap(id,sec){const v=document.getElementById("vid-"+id);if(v){v.currentTime=sec;v.play();}},
parseChaps(id,raw){
  if(!raw)return "";
  return `<div style="display:flex;gap:5px;overflow-x:auto;margin-bottom:8px;">`+raw.split(",").map(p=>{
    const m=p.trim().match(/^(\d+):(\d+)\s+(.+)$/);if(!m)return "";
    const sec=(parseInt(m[1],10)*60)+parseInt(m[2],10);
    return `<button onclick="ZAITubeCore.seekChap(${id},${sec})" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:99px;padding:4px 9px;font-size:10px;font-weight:700;white-space:nowrap;">⏱ ${m[1]}:${m[2]} ${m[3]}</button>`;
  }).join("")+`</div>`;
},
tipCreator(id){
  const s=window.ZAICediVault?ZAICediVault.sym():"$";
  const amt=parseFloat(prompt(`Tip Creator via Sovereign Vault (${s}):`,"5.00")||"0");
  if(!amt||amt<=0)return;
  if(window.ZAICediVault && !ZAICediVault.chargeVault(amt,"TUBE_CREATOR_TIP"))return;
  window.ZAI.saveItems("tube",window.ZAI.getItems("tube").map(x=>x.id!==id?x:{...x,tips:Number(((x.tips||0)+amt).toFixed(2))}));
  window.ZAI.switchCore("tube");
},
renderComposer(){
  const btnTxt=this.studioOpen?"✕ Close Upload Studio":"🎬 + Upload Video to IZRAi Tube";
  const box=this.studioOpen?`<div style="margin-top:8px;padding:10px;background:#0a0f1c;border:1px solid #334155;border-radius:10px;">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
      <input id="tb-title" placeholder="Video Title..." style="padding:9px;background:#111827;color:#fff;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
      <select id="tb-cat" style="padding:9px;background:#111827;color:#ef4444;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:700;">
        <option>🎓 Education & Tech</option><option>🎵 Music & Culture</option><option>⚽ Sports & Live</option><option>📰 News & Ghana</option>
      </select>
    </div>
    <input id="tb-chaps" placeholder="Chapters (e.g. 0:00 Intro, 1:30 Lesson, 3:00 Summary)" style="width:100%;padding:8px;margin-bottom:6px;background:#111827;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-size:11px;">
    <input type="file" id="iz-vid-tube" accept="video/*" style="display:none;" onchange="ZAITubeCore.pickVid(this)">
    <button id="tb-vlbl" onclick="document.getElementById('iz-vid-tube').click()" style="width:100%;min-height:44px;background:#1e293b;color:#f87171;border:1px solid #ef4444;border-radius:8px;font-weight:800;font-size:12px;">🎥 Select Video (${window.ZAIDevBridge?.get('izrai_r2_url') ? '☁️ R2 Edge CDN' : 'K=10 Local Vault'})</button>
    <textarea id="iz-write-tube" rows="2" placeholder="Video description & creator notes..." style="margin-top:6px;width:100%;padding:9px;background:#111827;color:#fff;border:1px solid #334155;border-radius:8px;font-size:13px;"></textarea>
    <button onclick="ZAITubeCore.publishVid()" style="margin-top:8px;width:100%;min-height:44px;background:#ef4444;color:#fff;border:none;border-radius:8px;font-weight:800;font-size:13px;">📺 Publish Video</button>
  </div>`:"";
  return `<button onclick="ZAITubeCore.toggleStudio()" style="width:100%;min-height:42px;background:#ef4444;color:#fff;border:none;border-radius:8px;font-weight:800;font-size:13px;">${btnTxt}</button>${box}`;
},
renderFeed(){
  const it=window.ZAI.getItems("tube");
  if(!it.length)return `<div style="text-align:center;padding:32px 12px;color:#94a3b8;font-size:13px;">📺 <b>IZRAi Tube Theater Ready</b><br><span style="font-size:11px;color:#64748b;">Tap <b>+ Upload Video</b> above to publish your first full-screen video.</span></div>`;
  const s=window.ZAICediVault?ZAICediVault.sym():"$",dl=s+(window.ZAICediVault?ZAICediVault.rates().dl.toFixed(2):"1.00"),ad=s+(window.ZAICediVault?ZAICediVault.rates().boost.toFixed(2):"5.00");
  return `<div style="margin-top:10px;display:flex;flex-direction:column;gap:14px;">`+it.map(x=>`<div style="background:#0a0f1c;border:1px solid ${x.boosted?'#f59e0b':'#1e293b'};border-radius:12px;padding:10px;">
    <video id="vid-${x.id}" controls playsinline preload="metadata" style="width:100%;max-height:56vh;border-radius:8px;background:#000;margin-bottom:8px;"></video>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
      <button id="aud-btn-${x.id}" onclick="ZAITubeCore.toggleAudioSaver(${x.id})" style="min-height:36px;background:#1e293b;color:#34d399;border:1px solid #334155;border-radius:6px;font-size:11px;font-weight:700;">🎧 Audio Saver</button>
      <button onclick="ZAITubeCore.togglePiP(${x.id})" style="min-height:36px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;font-size:11px;font-weight:700;">🖼️ Mini PiP</button>
    </div>
    ${this.parseChaps(x.id,x.chaps)}
    <div style="font-size:15px;font-weight:800;color:#f8fafc;">${x.title||x.text} ${x.boosted?"• 📢 SPONSORED":""}</div>
    <div style="font-size:11px;color:#94a3b8;margin:4px 0 8px 0;">${x.cat||"📺 Tube"} • 👁 ${x.views||1} views • 💰 Tips: ${s}${Number(x.tips||0).toFixed(2)}</div>
    <div style="font-size:12px;color:#cbd5e1;margin-bottom:8px;">${x.text}</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">
      <button onclick="ZAITubeCore.tipCreator(${x.id})" style="background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:6px;padding:6px 10px;min-height:36px;font-size:11px;font-weight:800;">💰 Tip</button>
      <button onclick="ZAI.boostItem('tube',${x.id})" style="background:#f59e0b;color:#111827;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:800;">📢 ${ad}</button>
      <button onclick="ZAI.downloadItem('tube',${x.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button>
      <button onclick="ZAI.deleteItem('tube',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button>
    </div>
  </div>`).join("")+`</div>`;
}};

// Enforce 100% exclusive full-screen focus when Tube is active (hides Vault & other widgets)
if(window.ZAI){
  const pc=window.ZAI.renderComposer.bind(window.ZAI), pf=window.ZAI.renderFeed.bind(window.ZAI), ps=window.ZAI.switchCore.bind(window.ZAI);
  window.ZAI.renderComposer=id=>id==="tube"?ZAITubeCore.renderComposer():pc(id);
  window.ZAI.renderFeed=id=>id==="tube"?ZAITubeCore.renderFeed():pf(id);
  window.ZAI.switchCore=async function(id){
    await ps(id);
    const isTube=(id==="tube");
    const vault=document.getElementById("iz-cedi-checkout-card");
    if(vault) vault.style.display=isTube?"none":"block";
    const wrap=document.getElementById("iz-active-core-wrapper");
    if(wrap) wrap.style.minHeight=isTube?"calc(100vh - 135px)":"auto";
  };
  if(window.ZAI.activeCore==="tube") window.ZAI.switchCore("tube");
}