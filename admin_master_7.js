window.zmlVerifyPinHash = function(s){ if(!s) return false; let h=2166136261; for(let i=0;i<s.trim().length;i++){ h^=s.trim().charCodeAt(i); h=Math.imul(h,16777619); } return ((h>>>0).toString(16)) === "c291be94"; };
/* === ZORMELO CORE 7.OS UNIFIED SOVEREIGN ADMIN MASTER CONTROL (ALL AREAS • 0B DISK) === */
(function(){
  window.ZML_ADMIN_LOCKDOWN = false;

  window.zmlAdminToggleLockdown = function(btn){
    window.ZML_ADMIN_LOCKDOWN = !window.ZML_ADMIN_LOCKDOWN;
    if(btn){
      btn.textContent = window.ZML_ADMIN_LOCKDOWN ? "🔒 PUBLIC LOCKED (ADMIN ONLY)" : "🔓 SYSTEM LIVE (ALL USERS)";
      btn.style.background = window.ZML_ADMIN_LOCKDOWN ? "#dc2626" : "#059669";
    }
    if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.put){
      window.ZML_CACHE_ENGINE.put("PROFILE", "ADMIN_LOCKDOWN_STATE", {locked: window.ZML_ADMIN_LOCKDOWN, by: "Engineer Godwin Zormelo"}, 7);
    }
  };

  window.zmlAdminPurgeVolatile = function(){
    if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.realign){
      window.ZML_CACHE_ENGINE.realign(true);
    }
    alert("✅ Admin Re-Align Complete: Volatile Stages 1–6 Purged • Stage 7 Sovereign Lock & 7(6.85+3.15)=70 Intact (0B Server Disk)!");
  };

  window.zmlAdminOpenHub = function(hub){
    if(typeof isAdmin !== "undefined" && !isAdmin){
      alert("🔒 Sovereign Admin Clearance Required (Inventor: Engineer Godwin Zormelo).");
      return;
    }
    if(typeof openScreen === "function") openScreen(hub);
  };

  setInterval(()=>{
    const adminActive = (typeof isAdmin !== "undefined" && isAdmin) || localStorage.getItem("ZML_ADMIN_SESSION") === "1";
    let bar = document.getElementById("zmlGlobalAdminRibbon");
    if(!adminActive){ if(bar) bar.remove(); return; }
    if(bar) return;

    bar = document.createElement("div");
    bar.id = "zmlGlobalAdminRibbon";
    bar.style.cssText = "position:sticky;top:0;z-index:9999;background:linear-gradient(90deg,#020617,#0f172a,#020617);border-bottom:1.5px solid #fcd116;padding:6px 8px;color:#f8fafc;font-family:sans-serif;font-size:9px;";
    bar.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-weight:900;color:#fcd116;">🛡️ ADMS MASTER CONTROL • INVENTOR: ENGINEER GODWIN ZORMELO 🇬🇭</span>
        <span style="color:#34d399;font-weight:800;">7(6.85+3.15)=70 • 0B DISK</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;margin-bottom:4px;">
        <button type="button" onclick="window.zmlAdminOpenHub('admin')" style="min-width:0;box-sizing:border-box;background:#b45309;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">🔑 API-01..10</button>
        <button type="button" onclick="window.zmlAdminOpenHub('zums')" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">🔬 ZUMS</button>
        <button type="button" onclick="window.zmlAdminOpenHub('tube')" style="min-width:0;box-sizing:border-box;background:#7c3aed;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">📺 TV/STUDIO</button>
        <button type="button" onclick="window.zmlAdminOpenHub('monetize')" style="min-width:0;box-sizing:border-box;background:#065f46;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">💰 VAULT</button>
      </div>
      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:4px;">
        <button type="button" onclick="window.zmlAdminToggleLockdown(this)" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:5px;padding:4px;font-weight:900;font-size:8.5px;">🔓 SYSTEM LIVE (ALL USERS)</button>
        <button type="button" onclick="window.zmlAdminPurgeVolatile()" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:4px;font-weight:900;font-size:8.5px;">⚡ Re-Align Cores 1–7</button>
      </div>
    `;
    document.body.insertBefore(bar, document.body.firstChild);
  }, 800);
})();

/* === ZORMELO IMMUTABLE READ-ONLY FORMULA MEMORY (ROM LOCK • 0B SERVER DISK) === */
(function(){
  const ROM_DATA = Object.freeze({
    inventor: "Engineer Godwin Zormelo",
    sovereignty: "Republic of Ghana • Launch Center: Accra",
    storagePolicy: "0B Server Disk",
    coreInvariant: Object.freeze({ expr: "7(6.85 + 3.15) = 70", CORES: 7, W: 6.85, C: 3.15, K: 10, ENGINE_7K: 70, Z_uc: 0.497 }),
    zumsFormula: "Z_M = k(S.G. * PP * R)(D / (L * f)) * G^n",
    k100UnifiedField: Object.freeze({
      ratioChain: "K/100 = V1/V2 = Omega1/Q2 = (C2 * M_out)/(C2 * V) = (C2 * M_m)/(PP_whole * S.g) = 0.10",
      timeCalculus: "dV2/dt = Omega1 * K + Omega(t + omega_x(t))",
      cubicTerminalVelocity: "c = cbrt((3 * V1 * PP_whole * S.g) / (400 * pi * C2 * M_m * t^3))"
    })
  });

  // Lock on window as non-writable, non-configurable Read-Only Memory
  try{
    Object.defineProperty(window, "ZORMELO_READONLY_FORMULAS", {
      value: ROM_DATA, writable: false, configurable: false, enumerable: true
    });
    if(window.ZORMELO_SEALED_FORMULA) Object.freeze(window.ZORMELO_SEALED_FORMULA);
    if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.put){
      window.ZML_CACHE_ENGINE.put("PROFILE", "FORMULA_ROM_SEAL_STAGE7", ROM_DATA, 7);
    }
  }catch(e){}

  window.zmlInspectFormulaRom = function(){
    const r = window.ZORMELO_READONLY_FORMULAS;
    alert(`🔒 READ-ONLY FORMULA MEMORY (ROM LOCKED • 0B DISK)\n\n• Inventor: ${r.inventor}\n• Origin: ${r.sovereignty}\n• Core Invariant: ${r.coreInvariant.expr} (Z_uc=${r.coreInvariant.Z_uc})\n• ZUMS Equation: ${r.zumsFormula}\n• K/100 Chain: ${r.k100UnifiedField.ratioChain}\n• Calculus: ${r.k100UnifiedField.timeCalculus}\n• Cubic Velocity: ${r.k100UnifiedField.cubicTerminalVelocity}\n\nStatus: IMMUTABLE (writable: false, configurable: false)`);
  };

  setInterval(()=>{
    const bar = document.getElementById("zmlGlobalAdminRibbon");
    if(!bar || document.getElementById("zmlRomInspectBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button"; btn.id = "zmlRomInspectBtn";
    btn.textContent = "🔒 Formula ROM (Read-Only)";
    btn.style.cssText = "width:100%;margin-top:4px;background:#0f172a;color:#fcd116;border:1px solid #fcd116;border-radius:5px;padding:4px;font-weight:900;font-size:8.5px;";
    btn.onclick = window.zmlInspectFormulaRom;
    bar.appendChild(btn);
  }, 850);
})();

/* === SILENT USER SCREENS + PERMANENT ADMIN-ONLY FAULT TELEMETRY LEDGER (0B DISK) === */
(function(){
  const KEY="ZML_ADMIN_FAULT_LOG";
  function getFaults(){try{return JSON.parse(localStorage.getItem(KEY)||"[]");}catch(e){return[];}}
  function saveFault(item){
    const list=getFaults();
    list.unshift(item);
    try{localStorage.setItem(KEY,JSON.stringify(list.slice(0,50)));}catch(e){}
    renderAdminFaults();
  }

  window.addEventListener("error",function(ev){
    const src=(ev.filename||"runtime").split("/").pop().split("?")[0];
    saveFault({ts:new Date().toISOString(),loc:`${src}:L${ev.lineno||0}:C${ev.colno||0}`,msg:ev.message||"Runtime fault"});
    ev.preventDefault();
  },true);

  window.addEventListener("unhandledrejection",function(ev){
    const reason=(ev.reason&&ev.reason.message)||String(ev.reason||"Async rejection");
    saveFault({ts:new Date().toISOString(),loc:"Promise/Async",msg:reason});
    ev.preventDefault();
  },true);

  setInterval(()=>{
    document.querySelectorAll("div,span,p").forEach(el=>{
      if(el.id!=="zmlAdminFaultBox" && !el.closest("#zmlAdminFaultBox") && /Uncaught|TypeError|ReferenceError|Line \d+/i.test(el.textContent||"")){
        el.style.display="none";
      }
    });
    if(sessionStorage.getItem("ZML_INVENTOR_AUTH")==="1") renderAdminFaults();
  },400);

  function renderAdminFaults(){
    if(sessionStorage.getItem("ZML_INVENTOR_AUTH")!=="1") return;
    const scr=document.getElementById("activeScreen");
    if(!scr || !scr.innerHTML.includes("ZML70GH") && !scr.innerHTML.includes("SOVEREIGN") && !scr.innerHTML.includes("ADMIN")) return;
    let box=document.getElementById("zmlAdminFaultBox");
    if(!box){
      box=document.createElement("div");
      box.id="zmlAdminFaultBox";
      box.style.cssText="background:#090d16;border:1.5px solid #ef4444;border-radius:10px;padding:9px;margin-top:8px;color:#f8fafc;font-family:sans-serif;";
      scr.appendChild(box);
    }
    const list=getFaults();
    box.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span style="font-size:10px;font-weight:900;color:#f87171;">🛡️ ADMIN-ONLY FAULT TELEMETRY LEDGER (${list.length})</span>
        <button type="button" onclick="localStorage.removeItem('${KEY}');document.getElementById('zmlAdminFaultBox').innerHTML='<div style=color:#34d399;font-size:9.5px;>✅ Admin Fault Log Cleared</div>';" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:2px 7px;font-size:8.5px;font-weight:900;">Clear Log</button>
      </div>
      ${list.length?list.map(f=>`<div style="background:#020617;border-left:3px solid #ef4444;padding:5px 7px;margin-bottom:4px;border-radius:5px;font-size:8.5px;"><div style="color:#fca5a5;font-weight:900;">${f.loc} • <span style="color:#94a3b8;font-weight:400;">${f.ts}</span></div><div style="color:#f8fafc;margin-top:2px;">${f.msg}</div></div>`).join(""):`<div style="color:#34d399;font-size:9.5px;">✅ Zero runtime faults recorded (0B Server Disk)</div>`}`;
  }
})();

/* === DIRECT MANUAL CONTROL FOR ZML_CACHE_ENGINE (STAGES 1-7) IN ADMIN ROOM (0B DISK) === */
(function(){
  const STAGES=[
    {id:1,lbl:"Stage 1 • Instant RAM"},{id:2,lbl:"Stage 2 • 24h Session"},
    {id:3,lbl:"Stage 3 • 7d Mesh"},{id:4,lbl:"Stage 4 • 30d Hub"},
    {id:5,lbl:"Stage 5 • 90d Vault (2.25c)"},{id:6,lbl:"Stage 6 • 180d Manifest (2.70c)"},
    {id:7,lbl:"Stage 7 • 365d Sovereign (3.15c)"}
  ];
  window.zmlAdminSetStage=function(id){
    const eng=window.ZML_CACHE_ENGINE;
    if(eng&&typeof eng.setStage==="function") eng.setStage(id);
    else if(eng&&eng.state){ eng.state.activeStage=id; eng.state.autoSwitch=false; }
    localStorage.setItem("ZML_ADMIN_FORCED_STAGE",String(id));
    renderAdminStageCtrl();
  };
  window.zmlAdminToggleAutoCache=function(){
    const eng=window.ZML_CACHE_ENGINE;
    if(eng&&typeof eng.toggleAuto==="function") eng.toggleAuto();
    else if(eng&&eng.state) eng.state.autoSwitch=!eng.state.autoSwitch;
    renderAdminStageCtrl();
  };
  window.zmlAdminClearCache=function(){
    const eng=window.ZML_CACHE_ENGINE;
    if(eng&&typeof eng.clear==="function") eng.clear();
    if(eng&&eng.state) eng.state.items=[];
    renderAdminStageCtrl();
  };
  function renderAdminStageCtrl(){
    if(sessionStorage.getItem("ZML_INVENTOR_AUTH")!=="1") return;
    const scr=document.getElementById("activeScreen");
    if(!scr || (!scr.innerHTML.includes("ZML70GH") && !scr.innerHTML.includes("SOVEREIGN") && !scr.innerHTML.includes("ADMIN"))) return;
    let box=document.getElementById("zmlAdminStageBox");
    if(!box){
      box=document.createElement("div");box.id="zmlAdminStageBox";
      box.style.cssText="background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin-top:8px;color:#f8fafc;font-family:sans-serif;";
      scr.appendChild(box);
    }
    const eng=window.ZML_CACHE_ENGINE||{};
    const st=eng.state||{activeStage:Number(localStorage.getItem("ZML_ADMIN_FORCED_STAGE")||7),autoSwitch:true,items:[]};
    box.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;margin-bottom:5px;">
        <span style="font-size:10px;font-weight:900;color:#38bdf8;">⚙️ CACHE ENGINE STAGES (1–7) MANUAL CONTROL</span>
        <button type="button" onclick="window.zmlAdminToggleAutoCache()" style="min-width:0;box-sizing:border-box;background:${st.autoSwitch?'#059669':'#eab308'};color:${st.autoSwitch?'#fff':'#050912'};border:none;border-radius:5px;padding:3px 7px;font-size:8.5px;font-weight:900;">AUTO: ${st.autoSwitch?'ON':'OFF (MANUAL)'}</button>
      </div>
      <div style="font-size:8.5px;color:#34d399;margin-bottom:6px;">Active: Stage ${st.activeStage}/7 • Cached Items: ${(st.items||[]).length} • 7(6.85+3.15)=70 • 0B Disk</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:6px;">
        ${STAGES.map(s=>`<button type="button" onclick="window.zmlAdminSetStage(${s.id})" style="min-width:0;box-sizing:border-box;background:${st.activeStage===s.id?'#0284c7':'#1e293b'};color:#fff;border:1px solid ${st.activeStage===s.id?'#eab308':'#334155'};border-radius:6px;padding:6px;font-size:8.5px;font-weight:900;text-align:left;">${st.activeStage===s.id?'●':'○'} ${s.lbl}</button>`).join("")}
      </div>
      <button type="button" onclick="window.zmlAdminClearCache()" style="min-width:0;box-sizing:border-box;width:100%;background:#dc2626;color:#fff;border:none;border-radius:6px;padding:7px;font-size:9.5px;font-weight:900;">🧹 Clear Cached Stage Items (0B Server Disk)</button>`;
  }
  setInterval(()=>{ if(sessionStorage.getItem("ZML_INVENTOR_AUTH")==="1") renderAdminStageCtrl(); },500);
})();

/* === SOVEREIGN ADMIN PASSKEY (ZML70GH) UNIVERSAL ACCESS ACROSS ALL AREAS (0B DISK) === */
(function(){
  const HUBS=[
    ["ZUMS","zums"],["Music Studio","tube"],["World","world"],["TV/Radio","tvradio"],
    ["Culture","culture"],["Search","search"],["Softwords","softwords"],["Lens","lens"],
    ["Pulse","pulse"],["Direct","direct"],["StreamTalk","talk"],["Vault","vault"]
  ];
  window.zmlIsAdmin=function(){ return sessionStorage.getItem("ZML_INVENTOR_AUTH")==="1"; };
  setInterval(()=>{
    if(!window.zmlIsAdmin()) return;
    localStorage.setItem("ZML_PRO_UNLOCKED","1");
    localStorage.setItem("ZML_VIP_ACTIVE","1");
    const scr=document.getElementById("activeScreen");
    if(!scr || (!scr.innerHTML.includes("ZML70GH") && !scr.innerHTML.includes("SOVEREIGN") && !scr.innerHTML.includes("ADMIN"))) return;
    let bar=document.getElementById("zmlAdminAllAreasBox");
    if(!bar){
      bar=document.createElement("div");bar.id="zmlAdminAllAreasBox";
      bar.style.cssText="background:#090d16;border:1.5px solid #34d399;border-radius:10px;padding:9px;margin-top:8px;color:#f8fafc;font-family:sans-serif;";
      scr.appendChild(bar);
    }
    bar.innerHTML=`<div style="font-size:10px;font-weight:900;color:#34d399;margin-bottom:5px;">🛡️ INVENTOR PASSKEY ACTIVE • FULL ACCESS TO ALL 15 AREAS</div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">
        ${HUBS.map(h=>`<button type="button" onclick="if(window.openScreen)openScreen('${h[1]}');" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:6px 2px;font-size:8.5px;font-weight:900;">${h[0]}</button>`).join("")}
      </div>`;
  },500);
})();
