(function(){
  const PKEY = "izrai_privacy";
  const defaults = {
    defaultEncrypted: true,
    stealthIdentity: true,
    stripExif: true,
    blockTelemetry: true
  };

  function getPrefs(){
    try{ return Object.assign({}, defaults, JSON.parse(localStorage.getItem(PKEY) || "{}")); }
    catch(e){ return Object.assign({}, defaults); }
  }
  function savePrefs(p){
    localStorage.setItem(PKEY, JSON.stringify(p));
    applyPrivacy(p);
  }

  function applyPrivacy(p){
    // 1. Sync default post privacy dropdown (#sp-priv) to user preference
    const privSel = document.getElementById("sp-priv");
    if(privSel){
      privSel.value = p.defaultEncrypted ? "private" : "public";
    }
    // 2. Enforce Stealth Identity masking on public profile pill if enabled
    const u = JSON.parse(localStorage.getItem("izrai_user") || "null");
    const btn = Array.from(document.querySelectorAll("button")).find(b => b.dataset.izAuth);
    if(btn && u){
      btn.textContent = p.stealthIdentity ? ("@" + u.handle) : (u.name || ("@" + u.handle));
    }
  }

  window.openPrivacySettings = function(){
    let m = document.getElementById("iz-priv-modal");
    if(!m){
      m = document.createElement("div");
      m.id = "iz-priv-modal";
      m.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,.92);z-index:999999;display:flex;align-items:center;justify-content:center;padding:16px";
      document.body.appendChild(m);
    }
    const p = getPrefs();
    const u = JSON.parse(localStorage.getItem("izrai_user") || "null");
    const rowS = "display:flex;justify-content:space-between;align-items:center;padding:10px;background:#020617;border:1px solid #1e293b;border-radius:10px;margin-bottom:8px;gap:10px";

    m.style.display = "flex";
    m.innerHTML = `<div style="width:100%;max-width:380px;background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:16px;max-height:90vh;overflow-y:auto;color:#f8fafc">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="color:#38bdf8;font-size:15px">🛡️ Privacy & Information Control</b>
        <button type="button" id="pv-x" style="background:none;border:none;color:#94a3b8;font-size:20px">X</button>
      </div>
      <div style="font-size:11px;color:#94a3b8;margin-bottom:10px">
        Zero-Knowledge Architecture: Your PIN, encryption keys, and private posts never leave your device unencrypted.
      </div>

      <label style="${rowS}">
        <div><b style="font-size:12px;color:#e2e8f0">🔐 Encrypt Posts & Chats by Default</b><div style="font-size:10px;color:#94a3b8">Locks new posts with AES-256-GCM on-device</div></div>
        <input id="pv-enc" type="checkbox" ${p.defaultEncrypted ? "checked" : ""} style="width:18px;height:18px">
      </label>

      <label style="${rowS}">
        <div><b style="font-size:12px;color:#e2e8f0">🕶️ Stealth Identity Masking</b><div style="font-size:10px;color:#94a3b8">Hide real name & phone; show only @handle & zkId</div></div>
        
      </label>

      <label style="${rowS}">
        <div><b style="font-size:12px;color:#e2e8f0">📷 Strip Photo GPS & EXIF Data</b><div style="font-size:10px;color:#94a3b8">Removes camera location tags on upload</div></div>
        <input id="pv-exf" type="checkbox" ${p.stripExif ? "checked" : ""} style="width:18px;height:18px">
      </label>

      <label style="${rowS}">
        <div><b style="font-size:12px;color:#e2e8f0">🚫 Zero-Telemetry & Referrer Block</b><div style="font-size:10px;color:#94a3b8">Blocks external tracking & URL referrer leaks</div></div>
        <input id="pv-tel" type="checkbox" ${p.blockTelemetry ? "checked" : ""} style="width:18px;height:18px">
      </label>

      <div style="background:#020617;border:1px solid #334155;border-radius:10px;padding:10px;margin:10px 0;font-size:11px">
        <div style="color:#fbbf24;font-weight:700;margin-bottom:4px">📋 Stored Information Summary</div>
        <div style="color:#cbd5e1">Handle: <b>${u ? ("@" + u.handle) : "Guest (No Account Stored)"}</b></div>
        <div style="color:#cbd5e1">3-Step MFA: <b>${u && u.mfa3 ? "Active (PIN + 2FA + Device)" : "Not Configured"}</b></div>
        <div style="color:#cbd5e1">Encryption: <b>AES-256-GCM + PBKDF2 (120k)</b></div>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" id="pv-save" style="flex:1;padding:10px;border-radius:10px;border:none;background:#38bdf8;color:#020617;font-weight:700;font-size:12px">✓ Save Settings</button>
        <button type="button" id="pv-exp" style="padding:10px;border-radius:10px;border:1px solid #38bdf8;background:transparent;color:#38bdf8;font-weight:700;font-size:12px">⬇ Export My Data</button>
        <button type="button" id="pv-wipe" style="width:100%;padding:9px;border-radius:10px;border:none;background:#ef4444;color:#fff;font-weight:700;font-size:12px;margin-top:4px">🗑️ Erase All My Data ("Forget Me")</button>
      </div>
    </div>`;

    document.getElementById("pv-x").onclick = () => { m.style.display = "none"; };
    document.getElementById("pv-save").onclick = () => {
      savePrefs({
        defaultEncrypted: document.getElementById("pv-enc").checked,
        stealthIdentity: document.getElementById("pv-stl").checked,
        stripExif: document.getElementById("pv-exf").checked,
        blockTelemetry: document.getElementById("pv-tel").checked
      });
      m.style.display = "none";
      alert("🛡️ Privacy & Information Settings Saved.");
    };
    document.getElementById("pv-exp").onclick = () => {
      const dump = {
        exportedAt: new Date().toISOString(),
        privacy: getPrefs(),
        user: JSON.parse(localStorage.getItem("izrai_user") || "null"),
        postsAndDb: JSON.parse(localStorage.getItem("izrai_db") || "null")
      };
      const a = document.createElement("a");
      a.href = "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dump, null, 2));
      a.download = "IZRAi_My_Private_Data.json";
      a.click();
    };
    document.getElementById("pv-wipe").onclick = async () => {
      if(!confirm("⚠️ Permanently delete your local identity, encryption keys, posts, and cached data?")) return;
      localStorage.clear();
      sessionStorage.clear();
      if("caches" in window){
        const ks = await caches.keys();
        await Promise.all(ks.map(k => caches.delete(k)));
      }
      location.reload();
    };
  };

  window.addEventListener("DOMContentLoaded", () => {
    applyPrivacy(getPrefs());
    // Add compact 🛡️ Privacy button to top header right beside Sign In
    setTimeout(() => {
      const hdr = document.querySelector("header");
      if(hdr && !document.getElementById("iz-priv-btn")){
        const b = document.createElement("button");
        b.id = "iz-priv-btn";
        b.type = "button";
        b.textContent = "🛡️ Privacy";
        b.style.cssText = "padding:5px 9px;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;font-size:11px;font-weight:700;cursor:pointer";
        b.onclick = window.openPrivacySettings;
        (hdr.querySelectorAll(".row")[1]||hdr).appendChild(b);b.style.width="auto";b.style.borderRadius="999px";b.style.padding="6px 12px";
      }
    }, 250);
  });
})();
