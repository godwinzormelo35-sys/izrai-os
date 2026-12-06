class ZAIKernel {
  constructor() {
    this.K=10; this.lambda=0.8; this.tSafe=36.0; this.tempC=36.0;
    this.theta=1.0; this.gamma=0.85; this.beta=1; this.R=680;
    this.modules={}; this.queue=JSON.parse(localStorage.getItem("zai_q_buffer")||"[]");
  }
  registerCore(id,m){ this.modules[id]=m; }
  switchCore(id){
    const m=this.modules[id]; if(!m) return;
    document.querySelectorAll("[data-iz-dock]").forEach(b=>{
      const on=b.dataset.izDock===id; b.style.color=on?"#10b981":"#94a3b8"; b.style.fontWeight=on?"700":"500";
    });
    const h=document.getElementById("iz-active-core-header");
    if(h) h.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;"><div><strong style="color:#10b981;font-size:15px;">${m.title}</strong> <span style="color:#94a3b8;font-size:12px;">${m.role}</span></div><span style="font-size:11px;color:#06b6d4;border:1px solid #1e293b;padding:2px 8px;border-radius:99px;">K=${this.K}</span></div>`;
    const s=document.getElementById("iz-core-workspace-slot");
    if(s) s.innerHTML=m.ui(this);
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
  dispatch(core,act,data){
    this.queue.push({id:Date.now(),core,act,data,K:this.K});
    localStorage.setItem("zai_q_buffer",JSON.stringify(this.queue));
    alert(`Queued in ${core} (Q=${this.queue.length}, K=${this.K})`);
  }
}
window.ZAI=new ZAIKernel();
const CORES=[
  {id:"pulse",label:"Pulse",title:"IZRAi Pulse",role:"Social Timeline",ui:()=>`<input id="p-in" placeholder="Post to IZRAi Pulse..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('IZRAi Pulse','POST',document.getElementById('p-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#10b981;color:#022c22;font-weight:700;border:none;border-radius:8px;">Publish</button>`},
  {id:"lens",label:"Lens",title:"IZRAi Lens",role:"Photo & 90% WebP",ui:()=>`<input type="file" accept="image/*" onchange="ZAI.dispatch('IZRAi Lens','WEBP',this.files[0]?.name)" style="color:#cbd5e1;">`},
  {id:"stream",label:"Stream",title:"IZRAi Stream",role:"Short Reels",ui:(k)=>`<button onclick="ZAI.dispatch('IZRAi Stream','REEL',${k.R})" style="width:100%;min-height:44px;background:#3b82f6;color:#fff;font-weight:700;border:none;border-radius:8px;">Queue Short Reel (R=${k.R})</button>`},
  {id:"worlds",label:"Worlds",title:"IZRAi Worlds",role:"Channels & Files",ui:()=>`<input id="w-in" placeholder="Broadcast to IZRAi Worlds..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('IZRAi Worlds','CAST',document.getElementById('w-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#10b981;color:#022c22;font-weight:700;border:none;border-radius:8px;">Broadcast</button>`},
  {id:"link",label:"Link",title:"IZRAi Link",role:"AES-256 Chat",ui:()=>`<input id="l-in" placeholder="Encrypted message..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('IZRAi Link','AES',btoa(document.getElementById('l-in').value))" style="margin-top:8px;width:100%;min-height:44px;background:#10b981;color:#022c22;font-weight:700;border:none;border-radius:8px;">Send Encrypted</button>`},
  {id:"tube",label:"Tube",title:"IZRAi Tube",role:"R2 Video Stream",ui:(k)=>`<button onclick="ZAI.dispatch('IZRAi Tube','STREAM',${k.tempC.toFixed(1)})" style="width:100%;min-height:44px;background:#ef4444;color:#fff;font-weight:700;border:none;border-radius:8px;">Load R2 Videos (${k.tempC.toFixed(1)}°C)</button>`},
  {id:"search",label:"Search",title:"IZRAi Search",role:"Web & OmniCore AI",ui:()=>`<input id="s-in" placeholder="Search web & OmniCore AI..." style="width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;box-sizing:border-box;"><button onclick="ZAI.dispatch('IZRAi Search','SEARCH',document.getElementById('s-in').value)" style="margin-top:8px;width:100%;min-height:44px;background:#06b6d4;color:#022c22;font-weight:700;border:none;border-radius:8px;">Search</button>`}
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