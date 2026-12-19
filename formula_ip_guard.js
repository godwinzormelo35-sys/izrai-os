/* === ZORMELO PROPRIETARY FORMULA INTEGRITY & IP PROTECTION SHIELD (v135 • 0B SERVER DISK) ===
   © 2026 Ing. Prof. Godwin ZorMeLo • Accra, Ghana • All Rights Reserved.
   Protected Identity: 7(6.85 + 3.15) = 70 | Unified Coupling Constant: Z_uc = 0.497 */
(function(){
  const SEAL_PAYLOAD = Object.freeze({
    formula: "7(6.85 + 3.15) = 70",
    multiplier: 7,
    alpha: 6.85,
    beta: 3.15,
    unifiedTotal: 70,
    z_uc: 0.497,
    inventor: "Ing. Prof. Godwin ZorMeLo",
    origin: "Accra, Ghana",
    launchTimestamp: "2026-12-19T16:15:00Z",
    architecture: "0B Server Disk Sovereign Edge OS"
  });

  try{
    Object.defineProperty(window, "ZML_CORE7_SEAL", {
      value: SEAL_PAYLOAD,
      writable: false,
      configurable: false,
      enumerable: true
    });
  }catch(e){}

  function computeSealHash(str){
    let h = 0x811c9dc5;
    for(let i = 0; i < str.length; i++){
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return "ZML-IP-" + (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
  }

  const EXPECTED_HASH = computeSealHash(JSON.stringify(SEAL_PAYLOAD));

  function verifyFormulaIntegrity(){
    const s = window.ZML_CORE7_SEAL;
    const valid = !!(
      s &&
      s.multiplier * (s.alpha + s.beta) === 70 &&
      s.z_uc === 0.497 &&
      computeSealHash(JSON.stringify(s)) === EXPECTED_HASH
    );
    if(!valid){
      try{
        const logs = JSON.parse(localStorage.getItem("ZML_ADMIN_FAULT_LOG") || "[]");
        logs.unshift({ ts: new Date().toISOString(), src: "formula_ip_guard.js", msg: "FORMULA TAMPER ATTEMPT BLOCKED" });
        localStorage.setItem("ZML_ADMIN_FAULT_LOG", JSON.stringify(logs.slice(0, 50)));
      }catch(e){}
    }
    return valid;
  }

  window.zmlVerifyFormulaSeal = function(){
    const ok = verifyFormulaIntegrity();
    return { status: ok ? "PROTECTED & IMMUTABLE" : "TAMPER DETECTED", sealHash: EXPECTED_HASH, owner: SEAL_PAYLOAD.inventor };
  };

  setInterval(()=>{
    verifyFormulaIntegrity();
    const scr = document.getElementById("zumsTourSelect")?.parentElement?.parentElement || document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlFormulaIpBadge")) return;
    const badge = document.createElement("div");
    badge.id = "zmlFormulaIpBadge";
    badge.style.cssText = "background:#090d16;border:1px solid #eab308;border-radius:8px;padding:6px 8px;margin:6px 8px;font-size:8.5px;color:#e2e8f0;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;box-sizing:border-box;max-width:100%;";
    badge.innerHTML = `<span>🛡️ <b>FORMULA IP SEAL ACTIVE:</b> 7(6.85 + 3.15) = 70 • Z_uc = 0.497 • © 2026 Ing. Prof. Godwin ZorMeLo</span><span style="color:#34d399;font-weight:900;">🔒 ${EXPECTED_HASH}</span>`;
    scr.appendChild(badge);
  }, 800);

  verifyFormulaIntegrity();
})();
