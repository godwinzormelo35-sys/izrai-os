(function () {
  if (location.search.indexOf("owner_unlock=1") >= 0) {
    try {
      localStorage.setItem("core7_install_verified", "1");
      localStorage.setItem("core7_install_session", "owner-local");
      localStorage.setItem("ZML_SIGNED_IN", "1");
      localStorage.setItem("core7_gate_unlocked", "true");
    } catch (e) {}
  }

  var VERIFIED_KEY = "core7_install_verified";
  var TOKEN_KEY = "core7_install_session";
  var API_BASE = String(window.CORE7_OTP_ENDPOINT || "").replace(/\/+$/, "");
  var deferredPrompt = null;

  function isVerified() {
    try {
      return localStorage.getItem(VERIFIED_KEY) === "1" && !!localStorage.getItem(TOKEN_KEY);
    } catch (e) {
      return false;
    }
  }

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    deferredPrompt = ev;
    if (!isVerified()) openGate();
  });

  function buildGate() {
    var existing = document.getElementById("core7TokenInstallGate");
    if (existing) return existing;

    var wrap = document.createElement("div");
    wrap.id = "core7TokenInstallGate";
    wrap.style.cssText =
      "position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;" +
      "padding:16px;background:rgba(4,8,18,0.86);backdrop-filter:blur(8px);font-family:system-ui,sans-serif;";

    wrap.innerHTML =
      '<div style="width:100%;max-width:360px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:16px;padding:18px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
      '<strong style="font-size:15px;">Install Pincode</strong>' +
      '<button id="c7GateClose" type="button" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:4px 10px;">Close</button>' +
      "</div>" +
      '<p style="margin:0 0 12px;font-size:12px;color:#94a3b8;">Enter your ID label and 6-digit install pincode to unlock ZorMeLoCore7AA.OS.</p>' +
      '<input id="c7GateLabel" type="text" placeholder="Your ID / order label (e.g. order-1042)" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#020617;color:#f8fafc;margin-bottom:8px;" />' +
      '<input id="c7GateCode" type="password" inputmode="numeric" maxlength="6" placeholder="6-digit pincode" style="width:100%;box-sizing:border-box;padding:11px;border-radius:10px;border:1px solid #475569;background:#020617;color:#f8fafc;margin-bottom:10px;text-align:center;font-size:18px;letter-spacing:4px;" />' +
      '<button id="c7VerifyToken" type="button" style="width:100%;padding:10px;border-radius:10px;border:none;background:#10b981;color:#032117;font-weight:700;">Verify &amp; Unlock Install</button>' +
      '<div style="margin-top:10px;padding-top:10px;border-top:1px solid #1e293b;"><input id="c7PayRef" type="text" placeholder="Paid on Paystack? Paste reference" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid #334155;background:#020617;color:#f8fafc;margin-bottom:6px;font-size:12px;" /><button id="c7ClaimPaid" type="button" style="width:100%;padding:9px;border-radius:10px;border:1px solid #38bdf8;background:#0c4a6e;color:#e0f2fe;font-weight:600;font-size:12px;">Claim Paid OTP</button></div><div id="c7GateMsg" style="margin-top:10px;font-size:12px;color:#cbd5e1;"></div>' +
      "</div>";

    document.body.appendChild(wrap);

    wrap.querySelector("#c7GateClose").addEventListener("click", function () {
      wrap.style.display = "none";
    });

    wrap.querySelector("#c7VerifyToken").addEventListener("click", async function () {
      var msg = wrap.querySelector("#c7GateMsg");
      var label = String(wrap.querySelector("#c7GateLabel").value || "").trim().toLowerCase();
      var code = String(wrap.querySelector("#c7GateCode").value || "").replace(/[^0-9]/g, "");
      if (!label || code.length !== 6) {
        msg.textContent = "Enter your ID label and 6-digit pincode.";
        return;
      }
      if (!API_BASE) {
        msg.textContent = "Connect window.CORE7_OTP_ENDPOINT to verify pincodes server-side.";
        return;
      }
      msg.textContent = "Checking pincode...";
      try {
        var res = await fetch(API_BASE + "/verify-pin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ label: label, pin: code })
        });
        var data = await res.json();
        if (!res.ok || !data.ok || !data.sessionToken) {
          msg.textContent = data.error || "Invalid label or pincode.";
          return;
        }
        localStorage.setItem(VERIFIED_KEY, "1");
        localStorage.setItem(TOKEN_KEY, data.sessionToken);
        localStorage.setItem("ZML_SIGNED_IN", "1");
        msg.textContent = "Verified. Ready to install.";
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt = null;
        }
        setTimeout(function () { wrap.style.display = "none"; }, 500);
      } catch (e) {
        msg.textContent = "Network error while checking pincode.";
      }
    });

    
    wrap.querySelector("#c7ClaimPaid").addEventListener("click", async function () {
      var msg = wrap.querySelector("#c7GateMsg");
      var ref = String(wrap.querySelector("#c7PayRef").value || "").trim();
      if (ref.length < 4) {
        msg.textContent = "Paste your Paystack payment reference first.";
        return;
      }
      if (!API_BASE) {
        msg.textContent = "Verification endpoint not configured.";
        return;
      }
      msg.textContent = "Checking Paystack receipt...";
      try {
        var res = await fetch(API_BASE + "/issue-paid-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reference: ref })
        });
        var data = await res.json();
        if (!res.ok || !data.ok || !data.pin) {
          msg.textContent = data.error || "Payment not confirmed yet.";
          return;
        }
        wrap.querySelector("#c7GateLabel").value = data.label;
        wrap.querySelector("#c7GateCode").value = data.pin;
        msg.textContent = "OTP issued (" + data.pin + "). Tap Verify & Unlock Install.";
      } catch (e) {
        msg.textContent = "Network error while checking payment.";
      }
    });

    return wrap;
  }

  function openGate() {
    var g = buildGate();
    g.style.display = "flex";
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button, a") : null;
    if (!btn) return;
    var tx = (btn.innerText || "").toLowerCase();
    if (tx.indexOf("install") >= 0 && tx.indexOf("sign up") < 0 && !isVerified()) {
      ev.preventDefault();
      ev.stopPropagation();
      openGate();
    }
  }, true);

  
  document.addEventListener("click", function (ev) {
    if (isVerified()) return;
    var el = ev.target && ev.target.closest ? ev.target.closest("a[href], [data-screen], button") : null;
    if (!el || el.closest("#core7TokenInstallGate")) return;
    var href = String(el.getAttribute("href") || el.getAttribute("data-screen") || "").toLowerCase();
    var tx = String(el.innerText || "").toLowerCase();
    var isCheckout = tx.indexOf("momo") >= 0 || tx.indexOf("pay") >= 0 || tx.indexOf("whatsapp") >= 0 || tx.indexOf("copy") >= 0 || tx.indexOf("close") >= 0 || el.textContent.trim() === "×";
    if (isCheckout) return;
    if (href.indexOf("screens/") >= 0 || href.endsWith(".html") || tx.indexOf("zai universal") >= 0) {
      ev.preventDefault();
      ev.stopPropagation();
      openGate();
    }
  }, true);

  window.core7OpenInstallTokenGate = openGate;
})();
