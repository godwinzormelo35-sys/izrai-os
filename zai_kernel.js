class ZAIKernel {
  constructor() {
    this.K=10; this.lambda=0.8; this.tSafe=36.0; this.tempC=36.0;
    this.theta=1.0; this.gamma=0.85; this.beta=1; this.R=680;
    this.activeCore="pulse"; this.modules={};
    this.queue=JSON.parse(localStorage.getItem("zai_q_buffer")||"[]");
  }
  registerCore(id,m){ this.modules[id]=m; }
  getItems(coreId){ return JSON.parse(localStorage.getItem("zai_items_"+coreId)||"[]"); }
  saveItems(coreId,arr){ localStorage.setItem("zai_items_"+coreId,JSON.stringify(arr)); }
  switchCore(id){
    const m=this.modules[id]; if(!m) return;
    this.activeCore=id;
    document.querySelectorAll("[data-iz-dock]").forEach(b=>{
      const on=b.dataset.izDock===id; b.style.color=on?"#10b981":"#94a3b8"; b.style.fontWeight=on?"700":"500";
    });
    const h=document.getElementById("iz-active-core-header");
    if(h) h.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;"><div><strong style="color:#10b981;font-size:15px;">${m.title}</strong> <span style="color:#94a3b8;font-size:12px;">${m.role}</span></div><span style="font-size:11px;color:#06b6d4;border:1px solid #1e293b;padding:2px 8px;border-radius:99px;">K=${this.K}</span></div>`;
    const s=document.getElementById("iz-core-workspace-slot");
    if(s) s.innerHTML=m.ui(this)+this.renderFeed(id);
  }
  renderFeed(coreId){
    const items=this.getItems(coreId);
    if(!items.length) return `<p style="color:#64748b;font-size:12px;margin-top:10px;">No items in ${this.modules[coreId].title} yet.</p>`;
    return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">`+items.map(it=>`
      <div style="background:#0a0f1c;border:1px solid #1e293b;border-radius:8px;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div style="overflow-wrap:anywhere;word-break:break-word;font-size:13px;color:#e2e8f0;">
          ${it.img?`<img src="${it.img}" style="max-width:100%;max-height:140px;border-radius:6px;display:block;margin-bottom:6px;">`:""}
          <div>${it.text}</div>
          <span style="font-size:10px;color:#64748b;">${it.time} • K=${this.K}</span>
        </div>
        <button onclick="ZAI.deleteItem('${coreId}',${it.id})" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 10px;min-height:36px;font-size:12px;font-weight:700;cursor:pointer;flex-shrink:0;">Delete</button>
      </div>`).join("")+`</div>`;
  }
  dispatch(coreId,act,text,img=""){
    if(!text&&!img) return;
    const id=Date.now();
    const items=this.getItems(coreId);
    items.unshift({id,act,text,img,time:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})});
    this.saveItems(coreId,items);
    this.queue.push({id,core:coreId,act,text,K:this.K});
    localStorage.setItem("zai_q_buffer",JSON.stringify(this.queue));
    this.switchCore(coreId);
  }
  deleteItem(coreId,itemId){
    this.saveItems(coreId,this.getItems(coreId).filter(x=>x.id!==itemId));
    this.queue=this.queue.filter(q=>q.id!==itemId);
    localStorage.setItem("zai_q_buffer",JSON.stringify(this.queue));
    this.switchCore(coreId);
  }
  uploadPic(coreId,input){
    const f=input.files?.[0]; if(!f) return;
    const r=new FileReader();
    r.onload=e=>this.dispatch(coreId,"PHOTO",f.name,e.target.result);
    r.readAsDataURL(f);
  }
  async updateState(){
    const t0=performance.now(); await new Promise(r=>setTimeout(r,40));
    const jit=Math.max(0,(performance.now()-t0)-40);
    this.tempC=(this.tempC*0.85)+((this.tSafe+Math.min(12,jit*0.3))*0.15);
    this.theta=Math.exp(-(this.K/100)*Math.max(0,this.tempC-this.tSafe));
    const p0=performance.now();
    try{ await fetch("index.html",{method:"HEAD",cache:"no-store"}); this.gamma=Math.exp(-this.lambda*((performance.now()-p0)/1000)); }catch{ this.gamma=0; }
    const gEff=this.gamma*this.theta, ov=localStorage.getItem("izrai_beta_override");
    this.beta=(ov!==null&&ov!=="")?parseFloat(ov):(gEff>=0.6?1:gEff>=0.25?0.5:0);
    this.R=Math.round(this.theta*(this.beta*(800*this.gamma)+(1-this.beta)*220)+(1-this.theta)*120);
    localStorage.setItem("zai_live_telemetry",JSON.stringify({K:this.K,gamma:this.gamma.toFixed(3),theta:this.theta.toFixed(2),tempC:this.tempC.toFixed(1),beta:this.beta,R:this.R,queueLen:this.queue.length}));
    const hud=Array.from(document.querySelectorAll("div,span")).find(e=>e.textContent.includes("ZAI-001"));
    if(hud) hud.textContent=`ZAI-001 γ:${this.gamma.toFixed(3)} θ:${this.theta.toFixed(2)} ${this.tempC.toFixed(1)}°C R:${this.R} K:${this.K}`;
  }
}
window.ZAI=new ZAIKernel();
const CORES=[
  {id:"pulse",label:"Pulse",title:"IZRAi Pulse",role:"Social Timeline",ui:()=>`<input id="p-in" placeholder="Post to IZRAi Pulse..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('pulse','POST',document.getElementById('p-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#10b981;color:#022c22;font-weight:700;border:none;border-radius:8px;">Publish Post</button>`},
  {id:"lens",label:"Lens",title:"IZRAi Lens",role:"Photo & 90% WebP",ui:()=>`<input type="file" accept="image/*" onchange="ZAI.uploadPic('lens',this)" style="color:#cbd5e1;width:100%;">`},
  {id:"stream",label:"Stream",title:"IZRAi Stream",role:"Short Reels",ui:(k)=>`<input id="st-in" placeholder="Short reel caption..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('stream','REEL',document.getElementById('st-in').value||'Short Reel (R=${k.R})')" style="margin-top:8px;width:100%;min-height:44px;background:#3b82f6;color:#fff;font-weight:700;border:none;border-radius:8px;">Post Short Reel</button>`},
  {id:"worlds",label:"Worlds",title:"IZRAi Worlds",role:"Channels & Files",ui:()=>`<input id="w-in" placeholder="Broadcast to IZRAi Worlds..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('worlds','CAST',document.getElementById('w-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#10b981;color:#022c22;font-weight:700;border:none;border-radius:8px;">Broadcast</button>`},
  {id:"link",label:"Link",title:"IZRAi Link",role:"AES-256 Chat",ui:()=>`<input id="l-in" placeholder="Encrypted message..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('link','AES',document.getElementById('l-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#10b981;color:#022c22;font-weight:700;border:none;border-radius:8px;">Send Encrypted</button>`},
  {id:"tube",label:"Tube",title:"IZRAi Tube",role:"R2 Video Stream",ui:(k)=>`<input id="tb-in" placeholder="Video title..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('tube','VIDEO',document.getElementById('tb-in').value||'R2 Stream (${k.tempC.toFixed(1)}°C)')" style="margin-top:8px;width:100%;min-height:44px;background:#ef4444;color:#fff;font-weight:700;border:none;border-radius:8px;">Publish Video</button>`},
  {id:"search",label:"Search",title:"IZRAi Search",role:"Web & OmniCore AI",ui:()=>`<input id="s-in" placeholder="Search web & OmniCore AI..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('search','QUERY',document.getElementById('s-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#06b6d4;color:#022c22;font-weight:700;border:none;border-radius:8px;">Search</button>`}
];
CORES.forEach(c=>ZAI.registerCore(c.id,c));
window.addEventListener("DOMContentLoaded",()=>{
  if(!document.getElementById("iz-active-core-wrapper")){
    const w=document.createElement("div"); w.id="iz-active-core-wrapper";
    w.style.cssText="max-width:960px;margin:10px auto;padding:12px;background:#111827;border:1px solid #1f2937;border-radius:12px;";
    w.innerHTML=`<div id="iz-active-core-header"></div><div id="iz-core-workspace-slot" style="margin-top:8px;"></div>`;
    document.body.insertBefore(w,document.body.children[1]||document.body.firstChild);
  }
  if(!document.getElementById("iz-7core-dock")){
    const d=document.createElement("nav"); d.id="iz-7core-dock";
    d.style.cssText="position:fixed;bottom:0;left:0;right:0;height:60px;background:#0f172a;border-top:1px solid #1e293b;display:grid;grid-template-columns:repeat(7,1fr);z-index:9999;";
    CORES.forEach(c=>{const b=document.createElement("button");b.dataset.izDock=c.id;b.textContent=c.label;b.style.cssText="background:none;border:none;color:#94a3b8;font-size:12px;min-height:44px;";b.onclick=()=>ZAI.switchCore(c.id);d.appendChild(b);});
    document.body.style.paddingBottom="76px"; document.body.appendChild(d);
  }
  ZAI.switchCore("pulse"); ZAI.updateState();
});
setInterval(()=>ZAI.updateState(),5000);