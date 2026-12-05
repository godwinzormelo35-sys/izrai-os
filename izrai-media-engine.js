(function(){let p=null,st=null,mr=null,ch=[],fc="environment";
const g=()=>{try{return JSON.parse(localStorage.getItem("izrai_zai_store_004")||"[]")}catch{return[]}};
const s=v=>localStorage.setItem("izrai_zai_store_004",JSON.stringify(v));

function wb(file,cb){
  if(file.type&&file.type.startsWith("video/")){
    const r=new FileReader();r.onload=e=>cb(e.target.result,"video","Video Ready");r.readAsDataURL(file);return;
  }
  const r=new FileReader();
  r.onload=e=>{const im=new Image();im.onload=()=>{
    const sc=im.width>960?960/im.width:1,c=document.createElement("canvas");
    c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);
    c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    const w=c.toDataURL("image/webp",0.88);
    cb(w,"image","90% WebP Ready");
  };im.src=e.target.result;};r.readAsDataURL(file);
}

function pv(u,tp,lb){
  let b=document.getElementById("iz-pv");
  if(!b){b=document.createElement("div");b.id="iz-pv";b.style.cssText="margin:8px 0;padding:8px;border-radius:10px;background:#0f172a;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:space-between;gap:8px";const t=document.getElementById("sp-txt")||document.querySelector("textarea");if(t&&t.parentNode)t.parentNode.insertBefore(b,t.nextSibling)}
  b.style.display="flex";
  b.innerHTML=`<div style="display:flex;align-items:center;gap:8px">${tp==="video"?`<video src="${u}" style="width:54px;height:54px;border-radius:8px;object-fit:cover" muted playsinline></video>`:`<img src="${u}" style="width:54px;height:54px;border-radius:8px;object-fit:cover">`}<div style="font-size:11px;color:#38bdf8"><b>ZAI-STORE-004</b><br>${lb}</div></div><button type="button" id="iz-x" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:4px 8px">✕</button>`;
  document.getElementById("iz-x").onclick=()=>{p=null;b.style.display="none"};
}

function off(){if(st)st.getTracks().forEach(t=>t.stop());st=null;const v=document.getElementById("iz-v");if(v)v.srcObject=null}

async function startStream(aud){
  off();
  const dk=document.getElementById("iz-dk"),v=document.getElementById("iz-v"),ti=document.getElementById("iz-t");
  dk.style.display="block";
  try{
    st=await navigator.mediaDevices.getUserMedia({video:{facingMode:fc},audio:aud});
    v.srcObject=st;await v.play();
    ti.textContent=aud?"🔴 StreamForge Live Feed Active":"📷 AuraLens Live Viewfinder Active";
  }catch(err){
    ti.textContent="⚠️ Tap Native Camera below if browser blocks live preview";
  }
}

function showStudio(mode){
  const dk=document.getElementById("iz-dk"),c=document.getElementById("iz-c"),ti=document.getElementById("iz-t");
  if(!dk)return;
  if(mode==="none"){off();dk.style.display="none";return;}
  dk.style.display="block";
  if(mode==="cam"){
    ti.textContent="📷 AuraLens Camera Studio";
    c.innerHTML=`<button type="button" id="b-st" style="background:#38bdf8;color:#020617;font-weight:700;border:none;border-radius:8px;padding:8px 10px">▶ Start Camera</button><button type="button" id="b-sn" style="background:#f59e0b;color:#020617;font-weight:700;border:none;border-radius:8px;padding:8px 10px">📸 Snap</button><button type="button" id="b-fl" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:8px;padding:8px 10px">🔄 Flip</button><button type="button" id="b-nc" style="background:#1e293b;color:#fbbf24;border:1px solid #f59e0b;border-radius:8px;padding:8px 10px">📱 Device Cam</button>`;
    document.getElementById("b-st").onclick=()=>startStream(false);
    document.getElementById("b-fl").onclick=()=>{fc=fc==="environment"?"user":"environment";startStream(false)};
    document.getElementById("b-sn").onclick=()=>{const v=document.getElementById("iz-v");if(!v||!v.videoWidth)return alert("Tap Start Camera first");const cv=document.createElement("canvas");cv.width=v.videoWidth;cv.height=v.videoHeight;cv.getContext("2d").drawImage(v,0,0);const w=cv.toDataURL("image/webp",0.88);p={url:w,type:"image"};pv(w,"image","AuraLens Photo (90% WebP)");off();dk.style.display="none"};
    document.getElementById("b-nc").onclick=()=>{const i=document.createElement("input");i.type="file";i.accept="image/*";i.capture="environment";i.onchange=()=>{if(i.files[0])wb(i.files[0],(u,tp,lb)=>{p={url:u,type:tp};pv(u,tp,lb);dk.style.display="none"})};i.click()};
    startStream(false);
  }else{
    ti.textContent="🎥 StreamForge Live Broadcast";
    c.innerHTML=`<button type="button" id="s-go" style="background:#ef4444;color:#fff;font-weight:700;border:none;border-radius:8px;padding:8px 10px">● Go Live / Rec</button><button type="button" id="s-en" style="background:#f59e0b;color:#020617;font-weight:700;border:none;border-radius:8px;padding:8px 10px;display:none">⏹ Attach Video</button><button type="button" id="s-nv" style="background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:8px 10px">📹 Record Cam</button>`;
    document.getElementById("s-nv").onclick=()=>{const i=document.createElement("input");i.type="file";i.accept="video/*";i.capture="environment";i.onchange=()=>{if(i.files[0])wb(i.files[0],(u,tp,lb)=>{p={url:u,type:tp};pv(u,tp,lb);dk.style.display="none"})};i.click()};
    document.getElementById("s-go").onclick=()=>{if(!st)return startStream(true);ch=[];const mime=MediaRecorder.isTypeSupported("video/webm")?"video/webm":"";mr=mime?new MediaRecorder(st,{mimeType:mime}):new MediaRecorder(st);mr.ondataavailable=e=>{if(e.data.size>0)ch.push(e.data)};mr.onstop=()=>{const rd=new FileReader();rd.onload=ev=>{p={url:ev.target.result,type:"video"};pv(ev.target.result,"video","StreamForge Live Clip");off();dk.style.display="none"};rd.readAsDataURL(new Blob(ch,{type:mime||"video/mp4"}))};mr.start();ti.textContent="🔴 LIVE ON AIR — Recording...";document.getElementById("s-go").style.display="none";document.getElementById("s-en").style.display="inline-block"};
    document.getElementById("s-en").onclick=()=>{if(mr&&mr.state!=="inactive")mr.stop()};
    startStream(true);
  }
}

function hydrate(){
  const it=g(),fd=document.getElementById("feed");if(!fd)return;
  Array.from(fd.children).forEach(cd=>{
    if(cd.querySelector(".iz-m"))return;
    const txt=cd.textContent||"";
    const match=it.find(x=>x.media&&x.text&&txt.includes(x.text));
    if(match){
      const el=document.createElement("div");el.className="iz-m";el.style.marginTop="8px";
      el.innerHTML=match.media.type==="video"?`<video src="${match.media.url}" controls playsinline preload="metadata" style="width:100%;max-height:280px;border-radius:10px;background:#000"></video>`:`<img src="${match.media.url}" style="width:100%;max-height:300px;border-radius:10px;object-fit:cover;border:1px solid rgba(245,158,11,0.3)">`;
      cd.appendChild(el);
    }
  });
}

window.addEventListener("DOMContentLoaded",()=>{
  const fd=document.getElementById("feed");
  if(fd&&fd.parentNode){
    const dk=document.createElement("div");dk.id="iz-dk";
    dk.style.cssText="margin:10px 0;padding:12px;border-radius:14px;background:#0f172a;border:1px solid #38bdf8;display:none";
    dk.innerHTML=`<div id="iz-t" style="font-size:13px;font-weight:700;color:#fbbf24;margin-bottom:8px"></div><video id="iz-v" autoplay playsinline muted style="width:100%;height:220px;border-radius:10px;background:#000;object-fit:cover"></video><div id="iz-c" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"></div>`;
    fd.parentNode.insertBefore(dk,fd);
  }
  const pb=Array.from(document.querySelectorAll("button")).find(b=>b.textContent.includes("Photo")||b.textContent.includes("WebP"));
  if(pb){
    const ip=document.createElement("input");ip.type="file";ip.accept="image/*,video/*";ip.hidden=true;document.body.appendChild(ip);
    pb.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();ip.click()},true);
    ip.onchange=()=>{if(ip.files[0])wb(ip.files[0],(u,tp,lb)=>{p={url:u,type:tp};pv(u,tp,lb)})};
  }
  document.querySelectorAll("button").forEach(b=>{
    const t=b.textContent;
    if(t.includes("AuraLens"))b.addEventListener("click",()=>showStudio("cam"));
    else if(t.includes("StreamForge"))b.addEventListener("click",()=>showStudio("live"));
    else if(t.includes("All Unified")||t.includes("PulseWire")||t.includes("WorldsGate"))b.addEventListener("click",()=>showStudio("none"));
  });
  const po=Array.from(document.querySelectorAll("button")).find(b=>b.textContent.includes("Post Now")||b.id==="sp-btn");
  if(po)po.addEventListener("click",()=>{
    if(!p)return;const cp=p;p=null;
    const x=document.getElementById("iz-pv");if(x)x.style.display="none";
    setTimeout(()=>{const it=g();if(it[0]&&!it[0].media){it[0].media=cp;s(it);hydrate()}},80);
  });
  setInterval(hydrate,500);
});
})();