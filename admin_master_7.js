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
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-weight:900;color:#fcd116;">🛡️ ADMS MASTER CONTROL • INVENTOR: ENGINEER GODWIN ZORMELO 🇬🇭</span>
        <span style="color:#34d399;font-weight:800;">7(6.85+3.15)=70 • 0B DISK</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:4px;">
        <button type="button" onclick="window.zmlAdminOpenHub('admin')" style="background:#b45309;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">🔑 API-01..10</button>
        <button type="button" onclick="window.zmlAdminOpenHub('zums')" style="background:#0284c7;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">🔬 ZUMS</button>
        <button type="button" onclick="window.zmlAdminOpenHub('tube')" style="background:#7c3aed;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">📺 TV/STUDIO</button>
        <button type="button" onclick="window.zmlAdminOpenHub('monetize')" style="background:#065f46;color:#fff;border:none;border-radius:5px;padding:4px 2px;font-weight:900;font-size:8.5px;">💰 VAULT</button>
      </div>
      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:4px;">
        <button type="button" onclick="window.zmlAdminToggleLockdown(this)" style="background:#059669;color:#fff;border:none;border-radius:5px;padding:4px;font-weight:900;font-size:8.5px;">🔓 SYSTEM LIVE (ALL USERS)</button>
        <button type="button" onclick="window.zmlAdminPurgeVolatile()" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:4px;font-weight:900;font-size:8.5px;">⚡ Re-Align Cores 1–7</button>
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
