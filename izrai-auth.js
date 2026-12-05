(function(){
  const KEY = "izrai_user_session";
  function getAppId(){
    let id = localStorage.getItem("izrai_app_device_id");
    if (!id) { id = "APP-" + crypto.randomUUID(); localStorage.setItem("izrai_app_device_id", id); }
    return id;
  }
  function addShareBtn(){
    if (document.getElementById("iz-share-btn")) return;
    const authBtn = document.querySelector("button[data-iz-auth]");
    if (!authBtn || !authBtn.parentElement) return;
    const sb = document.createElement("button");
    sb.id = "iz-share-btn";
    sb.className = authBtn.className;
    sb.textContent = "📤 Share";
    sb.style.cssText = "border-color:#38bdf8;color:#38bdf8";
    sb.onclick = async () => {
      const url = location.origin + location.pathname;
      if (navigator.share) {
        try { await navigator.share({ title: "IZRAi OS", text: "Join me on IZRAi OS!", url }); } catch(e){}
      } else {
        await navigator.clipboard.writeText(url);
        sb.textContent = "✅ Link Copied";
        setTimeout(() => sb.textContent = "📤 Share", 2000);
      }
    };
    authBtn.parentElement.appendChild(sb);
  }

  const EDGE = localStorage.getItem("izrai_edge_url") || "";

  function getU(){ try{ return JSON.parse(localStorage.getItem(KEY) || "null"); }catch(e){ return null; } }
  function normPhone(p){
    let s = (p || "").replace(/[^0-9+]/g, "");
    if (s.startsWith("0") && s.length === 10) s = "+233" + s.slice(1);
    else if (!s.startsWith("+") && s.length >= 9) s = "+" + s;
    return s;
  }
  function maskPhone(p){
    if (!p || p.length < 6) return p || "User";
    return p.slice(0, 5) + "•••" + p.slice(-2);
  }

  function applyU(){
    const u = getU();
    const btn = Array.from(document.querySelectorAll("button")).find(b => b.dataset.izAuth || b.textContent.trim().includes("Sign In") || b.textContent.trim().includes("Sign Out"));
    if (!btn) return;
    btn.dataset.izAuth = "1"; addShareBtn();
    btn.textContent = u ? ("Sign Out (" + maskPhone(u.phone) + ")") : "Sign In";
    btn.style.borderColor = u ? "#22c55e" : "#f59e0b";
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (getU()) {
        localStorage.removeItem(KEY);
        applyU();
      } else {
        openModal();
      }
    };
  }

  function ensureModal(){
    if (document.getElementById("iz-sms-modal")) return;
    const m = document.createElement("div");
    m.id = "iz-sms-modal";
    m.style.cssText = "display:none;position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:99999;align-items:center;justify-content:center;padding:16px";
    m.innerHTML = `
      <div style="width:100%;max-width:340px;background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:18px;color:#f8fafc;font-family:system-ui,sans-serif">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
          <b style="font-size:15px">📱 Sign In with Phone</b>
          <button id="iz-sms-x" style="background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer">✕</button>
        </div>
        <div id="iz-step-1">
          <p style="font-size:12px;color:#94a3b8;margin:0 0 10px">Enter your phone number and pay <b>₵10</b> via <b>MoMo or Mastercard</b> to unlock your 1-device activation code.</p>
          <input id="iz-phone-in" type="tel" placeholder="e.g. 0241234567 or +233..." style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#020617;color:#fff;font-size:14px;margin-bottom:10px"/>
          <button id="iz-send-btn" style="width:100%;padding:10px;border-radius:10px;border:none;background:#22d3ee;color:#020617;font-weight:700;font-size:14px;cursor:pointer">Pay ₵10 (MoMo / Mastercard)</button>
        </div>
        <div id="iz-step-2" style="display:none">
          <p id="iz-sms-msg" style="font-size:12px;color:#38bdf8;margin:0 0 10px"></p>
          <input id="iz-code-in" type="text" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit code" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#020617;color:#fff;font-size:16px;letter-spacing:4px;text-align:center;margin-bottom:10px"/>
          <div style="display:flex;gap:8px">
            <button id="iz-back-btn" style="padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;font-size:13px;cursor:pointer">Back</button>
            <button id="iz-verify-btn" style="flex:1;padding:10px;border-radius:10px;border:none;background:#22c55e;color:#020617;font-weight:700;font-size:14px;cursor:pointer">Verify & Sign In</button>
          </div>
        </div>
        <div id="iz-sms-err" style="font-size:12px;color:#f87171;margin-top:8px"></div>
      </div>`;
    document.body.appendChild(m);

    let activePhone = "", localCode = "";
    const errEl = document.getElementById("iz-sms-err");
    document.getElementById("iz-sms-x").onclick = () => { m.style.display = "none"; };
    document.getElementById("iz-back-btn").onclick = () => {
      document.getElementById("iz-step-2").style.display = "none";
      document.getElementById("iz-step-1").style.display = "block";
      errEl.textContent = "";
    };

    async function releaseCodeAfterPay(phone, payRef){
      const btn = document.getElementById("iz-send-btn");
      btn.textContent = "Verifying & Sending Code...";
      try {
        if (EDGE) {
          const r = await fetch(EDGE.replace(/\/$/, "") + "/otp/send", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone, appId: getAppId(), payRef })
          });
          const d = await r.json();
          if (!d.ok) throw new Error(d.error || "Payment verification or SMS failed");
          localCode = d.dev_code || ""; window._izOtpTok = d.token || "";
        } else {
          localCode = String(Math.floor(100000 + Math.random() * 900000)); window._izOtpExp = Date.now() + 300000; window._izOtpApp = getAppId();
        }
        document.getElementById("iz-sms-msg").textContent = localCode
          ? ("Paid (" + payRef + ")! Code for " + phone + ": " + localCode)
          : ("Payment confirmed! SMS code sent to " + phone);
        document.getElementById("iz-step-1").style.display = "none";
        document.getElementById("iz-step-2").style.display = "block";
        document.getElementById("iz-code-in").value = "";
        document.getElementById("iz-code-in").focus();
      } catch (e) {
        errEl.textContent = e.message || "Could not send code.";
      } finally {
        btn.textContent = "Pay ₵10 (MoMo / Mastercard)";
        btn.disabled = false;
      }
    }

    document.getElementById("iz-send-btn").onclick = async () => {
      errEl.textContent = "";
      const raw = document.getElementById("iz-phone-in").value.trim();
      const phone = normPhone(raw);
      if (phone.length < 10) { errEl.textContent = "Enter a valid phone number."; return; }
      activePhone = phone;
      const btn = document.getElementById("iz-send-btn");
      const pk = window.IZRAI_PAYSTACK_KEY || "";
      btn.disabled = true;
      if (window.PaystackPop && pk) {
        btn.textContent = "Opening MoMo / Card...";
        const handler = PaystackPop.setup({
          key: pk,
          email: phone.replace(/[^0-9]/g, "") + "@izrai.app",
          amount: 10 * 100,
          currency: "GHS",
          channels: ["mobile_money", "card"],
          ref: "IZR_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
          callback: (res) => { releaseCodeAfterPay(phone, res.reference); },
          onClose: () => { btn.textContent = "Pay ₵10 (MoMo / Mastercard)"; btn.disabled = false; }
        });
        handler.openIframe();
        return;
      }
      await releaseCodeAfterPay(phone, "LOCAL_DEV");
      return;
      try {
        if (EDGE) {
          const r = await fetch(EDGE.replace(/\/$/, "") + "/otp/send", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone, appId: getAppId() })
          });
          const d = await r.json();
          if (!d.ok) throw new Error(d.error || "Failed to send SMS");
          localCode = d.dev_code || ""; window._izOtpTok = d.token || "";
        } else {
          localCode = String(Math.floor(100000 + Math.random() * 900000)); window._izOtpExp = Date.now() + 300000; window._izOtpApp = getAppId();
        }
        document.getElementById("iz-sms-msg").textContent = localCode
          ? ("Code sent to " + phone + " (Test code: " + localCode + ")")
          : ("Verification code sent via SMS to " + phone);
        document.getElementById("iz-step-1").style.display = "none";
        document.getElementById("iz-step-2").style.display = "block";
        document.getElementById("iz-code-in").value = "";
        document.getElementById("iz-code-in").focus();
      } catch (e) {
        errEl.textContent = e.message || "Could not send code.";
      } finally {
        btn.textContent = "Send Code";
        btn.disabled = false;
      }
    };

    document.getElementById("iz-verify-btn").onclick = async () => {
      errEl.textContent = "";
      const code = document.getElementById("iz-code-in").value.trim();
      if (code.length < 4) { errEl.textContent = "Enter the verification code."; return; }
      try {
        if (EDGE && !localCode) {
          const r = await fetch(EDGE.replace(/\/$/, "") + "/otp/verify", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone: activePhone, code, appId: getAppId(), token: window._izOtpTok || "" })
          });
          const d = await r.json();
          if (!d.verified) throw new Error(d.error || "Invalid code");
        } else if (code !== localCode || Date.now() > (window._izOtpExp || 0) || window._izOtpApp !== getAppId()) {
          throw new Error("Incorrect verification code.");
        }
        localCode = ""; window._izOtpTok = ""; localStorage.setItem(KEY, JSON.stringify({ phone: activePhone, appId: getAppId(), handle: activePhone.slice(-4), ts: Date.now() }));
        m.style.display = "none";
        applyU();
      } catch (e) {
        errEl.textContent = e.message || "Verification failed.";
      }
    };
  }

  function openModal(){
    ensureModal();
    document.getElementById("iz-step-1").style.display = "block";
    document.getElementById("iz-step-2").style.display = "none";
    document.getElementById("iz-sms-err").textContent = "";
    document.getElementById("iz-sms-modal").style.display = "flex";
  }

  window.IZRAI_AUTH = { getUser: getU, signOut: () => { localStorage.removeItem(KEY); applyU(); } };
  setInterval(applyU, 800);
  document.addEventListener("DOMContentLoaded", applyU);
})();
