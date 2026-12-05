(function(){
  const KEY = "izrai_user", LOCK_KEY = "izrai_auth_lock", DEV_KEY = "izrai_dev_fp";
  const esc = s => String(s||"").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const sha = async t => {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
  };

  // Standard RFC 6238 TOTP (6-digit code every 30s, compatible with Google/Microsoft Authenticator)
  function genSecret(){
    const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    const rnd = crypto.getRandomValues(new Uint8Array(16));
    return [...rnd].map(x => alpha[x % 32]).join("");
  }
  function b32ToBytes(b32){
    const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    let bits = "", out = [];
    for(const ch of b32.toUpperCase().replace(/[^A-Z2-7]/g, "")){
      bits += alpha.indexOf(ch).toString(2).padStart(5, "0");
    }
    for(let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2));
    return new Uint8Array(out);
  }
  async function totpCode(secret, stepOffset = 0){
    const keyData = b32ToBytes(secret);
    const counter = Math.floor(Date.now() / 30000) + stepOffset;
    const buf = new ArrayBuffer(8);
    new DataView(buf).setBigUint64(0, BigInt(counter));
    const ck = await crypto.subtle.importKey("raw", keyData, {name:"HMAC", hash:"SHA-1"}, false, ["sign"]);
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", ck, buf));
    const off = sig[sig.length - 1] & 0x0f;
    const bin = ((sig[off] & 0x7f) << 24) | ((sig[off+1] & 0xff) << 16) | ((sig[off+2] & 0xff) << 8) | (sig[off+3] & 0xff);
    return String(bin % 1000000).padStart(6, "0");
  }
  async function verifyTOTP(secret, code){
    const c = String(code||"").trim();
    if(!/^\d{6}$/.test(c)) return false;
    for(const off of [-1, 0, 1]){
      if((await totpCode(secret, off)) === c) return true;
    }
    return false;
  }
  async function getDeviceFP(){
    let fp = localStorage.getItem(DEV_KEY);
    if(!fp){
      fp = await sha(navigator.userAgent + "|" + screen.width + "x" + screen.height + "|" + crypto.randomUUID());
      localStorage.setItem(DEV_KEY, fp);
    }
    return fp;
  }

  function getU(){ try{ return JSON.parse(localStorage.getItem(KEY) || "null"); }catch(e){ return null; } }
  function applyU(){
    const u = getU();
    const btn = Array.from(document.querySelectorAll("button")).find(b => b.dataset.izAuth || b.textContent.trim().includes("Sign In"));
    if(!btn) return;
    btn.dataset.izAuth = "1";
    btn.textContent = u ? ("@" + u.handle) : "Sign In";
    btn.style.borderColor = u ? "#22c55e" : "#f59e0b";
  }

  window.openAuth = openAuth;
function openAuth(){
    let m = document.getElementById("iz-auth-modal");
    if(!m){
      m = document.createElement("div");
      m.id = "iz-auth-modal";
      m.style.cssText = "position:fixed;inset:0;background:rgba(2,6,23,.9);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px";
      document.body.appendChild(m);
    }
    const u = getU();
    const isSetup = !(u && u.pinHash && u.totpSecret);
    const setupSecret = isSetup ? genSecret() : u.totpSecret;
    const setupRecovery = isSetup ? [...crypto.getRandomValues(new Uint8Array(4))].map(x=>x.toString(16).padStart(2,"0")).join("").toUpperCase() : "";
    const iS = "width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #38bdf8;background:#020617;color:#ffffff;font-size:13px;margin-bottom:8px";

    m.style.display = "flex";
    m.innerHTML = `<div style="width:100%;max-width:370px;background:#0f172a;border:1px solid #f59e0b;border-radius:16px;padding:16px;max-height:90vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="color:#fbbf24;font-size:14px">🛡️ 3-Step Sovereign Verification</b>
        <button type="button" id="au-x" style="background:none;border:none;color:#94a3b8;font-size:20px">X</button>
      </div>

      <div style="font-size:11px;color:#38bdf8;font-weight:700;margin-bottom:4px">STEP 1: IDENTITY & ACCOUNT PIN</div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
        <img id="au-av-prev" src="${esc(u&&u.avatar?u.avatar:"icon.png")}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:1.5px solid #38bdf8">
        <label style="flex:1;padding:8px 10px;border-radius:10px;border:1px dashed #38bdf8;color:#38bdf8;font-size:12px;text-align:center;cursor:pointer">
          📷 Upload Profile Picture
          <input id="au-av-file" type="file" accept="image/*" style="display:none">
        </label>
      </div>
      <input id="au-nm" type="text" maxlength="40" value="${esc(u?u.name:"")}" placeholder="Full Name or Alias" style="${iS}">
      <input id="au-hd" type="text" maxlength="32" value="${esc(u?u.handle:"")}" placeholder="Username handle (without @)" style="${iS}">
      <input id="au-pn" type="password" inputmode="numeric" maxlength="8" placeholder="${isSetup ? "Create 4-8 Digit PIN" : "Enter Account PIN"}" style="${iS}">

      <div style="font-size:11px;color:#38bdf8;font-weight:700;margin:4px 0">STEP 2: 6-DIGIT AUTHENTICATOR (2FA)</div>
      ${isSetup ? `<div style="background:#020617;border:1px dashed #22c55e;border-radius:8px;padding:8px;margin-bottom:8px;font-size:11px;color:#cbd5e1">
        Add this Setup Key to Google/Microsoft Authenticator:<br>
        <b style="color:#4ade80;letter-spacing:1px;font-size:12px">${setupSecret}</b>
      </div>` : ""}
      <input id="au-2fa" type="text" inputmode="numeric" maxlength="6" placeholder="Enter 6-Digit Authenticator Code" style="${iS}">

      <div style="font-size:11px;color:#38bdf8;font-weight:700;margin:4px 0">STEP 3: DEVICE TRUST & RECOVERY KEY</div>
      ${isSetup ? `<div style="background:#020617;border:1px dashed #f59e0b;border-radius:8px;padding:8px;margin-bottom:8px;font-size:11px;color:#cbd5e1">
        Save this Emergency Recovery Key safely:<br>
        <b style="color:#fbbf24;letter-spacing:1px;font-size:12px">${setupRecovery}</b>
      </div>` : ""}
      <input id="au-rec" type="text" maxlength="16" placeholder="${isSetup ? "Type Recovery Key above to confirm" : "Enter Recovery Key (or leave blank on trusted device)"}" style="${iS}">

      <div id="au-err" style="color:#f87171;font-size:12px;margin-bottom:8px"></div>
      <div style="display:flex;gap:8px">
        <button type="button" id="au-sv" style="flex:1;padding:11px;border-radius:10px;border:none;background:#f59e0b;color:#020617;font-weight:700">✓ Verify All 3 Steps</button>
        ${u ? `<button type="button" id="au-out" style="padding:11px 12px;border-radius:10px;border:none;background:#ef4444;color:#fff;font-weight:700">Sign Out</button>` : ""}
      </div>
    </div>`;

    let pendingAvatar = (u && u.avatar) ? u.avatar : "";
    const avInp = document.getElementById("au-av-file");
    if(avInp) avInp.onchange = () => {
      const f = avInp.files && avInp.files[0];
      if(!f) return;
      const rd = new FileReader();
      rd.onload = ev => {
        const im = new Image();
        im.onload = () => {
          const c = document.createElement("canvas");
          c.width = 160; c.height = 160;
          const sz = Math.min(im.width, im.height);
          const sx = (im.width - sz) / 2, sy = (im.height - sz) / 2;
          c.getContext("2d").drawImage(im, sx, sy, sz, sz, 0, 0, 160, 160);
          pendingAvatar = c.toDataURL("image/webp", 0.85);
          document.getElementById("au-av-prev").src = pendingAvatar;
        };
        im.src = ev.target.result;
      };
      rd.readAsDataURL(f);
    };
    document.getElementById("au-x").onclick = () => { m.style.display = "none"; };
    document.getElementById("au-sv").onclick = async () => {
      const err = document.getElementById("au-err");
      const lk = JSON.parse(localStorage.getItem(LOCK_KEY) || '{"fails":0,"until":0}');
      if(Date.now() < lk.until){
        err.textContent = `⏳ Locked out. Try again in ${Math.ceil((lk.until - Date.now())/1000)}s.`;
        return;
      }
      const fail = msg => {
        lk.fails = (lk.fails || 0) + 1;
        if(lk.fails >= 5){ lk.until = Date.now() + 30000; lk.fails = 0; }
        localStorage.setItem(LOCK_KEY, JSON.stringify(lk));
        err.textContent = msg;
      };

      // Step 1 check
      const nm = document.getElementById("au-nm").value.trim().slice(0, 40);
      const hd = document.getElementById("au-hd").value.trim().replace(/^@+/, "").replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 32);
      const pn = document.getElementById("au-pn").value.trim();
      if(!nm || !hd || !/^\d{4,8}$/.test(pn)){ err.textContent = "Step 1: Enter valid Name, Handle & 4-8 digit PIN."; return; }
      const pHash = await sha(pn);
      if(!isSetup && u.pinHash !== pHash) return fail("❌ Step 1 Failed: Wrong Account PIN.");

      // Step 2 check (6-digit TOTP)
      const otp = document.getElementById("au-2fa").value.trim();
      if(!(await verifyTOTP(setupSecret, otp))) return fail("❌ Step 2 Failed: Invalid 6-digit Authenticator code.");

      // Step 3 check (Device Fingerprint OR Recovery Key)
      const rec = document.getElementById("au-rec").value.trim().toUpperCase();
      const devFP = await getDeviceFP();
      let recHash = isSetup ? await sha(setupRecovery) : u.recHash;
      if(isSetup){
        if(rec !== setupRecovery) return fail("❌ Step 3 Failed: Type the Recovery Key shown above to confirm.");
      } else {
        const trustedDev = u.devFP === devFP;
        const validRec = rec && (await sha(rec)) === u.recHash;
        if(!trustedDev && !validRec) return fail("❌ Step 3 Failed: New device detected — enter your Recovery Key.");
      }

      localStorage.removeItem(LOCK_KEY);
      localStorage.setItem(KEY, JSON.stringify({
        name: nm, handle: hd, badge: u?.badge || "",
        pinHash: pHash, totpSecret: setupSecret, recHash, devFP,
        mfa3: true, at: Date.now()
      }));
      applyU();
      window.dispatchEvent(new Event("izrai-avatar-updated"));
      m.style.display = "none";
    };

    const out = document.getElementById("au-out");
    if(out) out.onclick = async () => {
      const err = document.getElementById("au-err");
      const pn = document.getElementById("au-pn").value.trim();
      const otp = document.getElementById("au-2fa").value.trim();
      if(u && u.pinHash && (!pn || (await sha(pn)) !== u.pinHash)){ err.textContent = "Step 1: Enter PIN to Sign Out."; return; }
      if(u && u.totpSecret && !(await verifyTOTP(u.totpSecret, otp))){ err.textContent = "Step 2: Enter 6-digit code to Sign Out."; return; }
      localStorage.removeItem(KEY);
      applyU();
      window.dispatchEvent(new Event("izrai-avatar-updated"));
      m.style.display = "none";
    };
  }

  window.addEventListener("DOMContentLoaded", () => {
    ["keydown","keypress","input"].forEach(ev => document.addEventListener(ev, e => {
      if(e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) e.stopPropagation();
    }, true));
    setTimeout(() => {
      const btn = document.getElementById("user-pill") || Array.from(document.querySelectorAll("button")).find(b => b.textContent.trim().includes("Sign In"));
      if(btn){
        btn.dataset.izAuth = "1";
        btn.addEventListener("click", e => { e.preventDefault(); e.stopImmediatePropagation(); openAuth(); }, true);
      }

      applyU();
    }, 200);
  });
})();
