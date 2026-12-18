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
