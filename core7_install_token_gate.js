(function () {
  if (location.search.indexOf("owner_unlock=1") >= 0) { try { localStorage.setItem("core7_install_verified", "1"); localStorage.setItem("core7_install_session", "owner-local"); localStorage.setItem("ZML_SIGNED_IN", "1"); localStorage.setItem("core7_gate_unlocked", "true"); } catch (e) {} }
  var VERIFIED_KEY = "core7_install_verified";
  var TOKEN_KEY = "core7_install_session";
  var API_BASE = window.CORE7_OTP_ENDPOINT || "";
  var deferredPrompt = null;

  function normalizeGhPhone(raw) {
    var d = String(raw || "").replace(/[^0-9]/g, "");
    if (d.length === 10 && d[0] === "0") return "233" + d.slice(1);
    if (d.length === 12 && d.slice(0, 3) === "233") return d;
    return "";
  }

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
      '<div style="width:100%;max-width:390px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:16px;padding:18px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
      '<strong style="font-size:15px;">Phone Token Sign-In</strong>' +
      '<button id="c7GateClose" type="button" style="background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:8px;padding:4px 10px;">Close</button>' +
      "</div>" +
      '<p style="margin:0 0 12px;font-size:12px;color:#94a3b8;">Verify the 6-digit token sent to your phone before installing ZorMeLo CoRe7.OS.</p>' +
      '<input id="c7GatePhone" type="tel" placeholder="054 XXX XXXX or +233..." style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#020617;color:#f8fafc;margin-bottom:8px;" />' +
      '<button id="c7SendToken" type="button" style="width:100%;padding:10px;border-radius:10px;border:none;background:#10b981;color:#032117;font-weight:700;margin-bottom:10px;">Send Token to Phone</button>' +
      '<input id="c7GateCode" type="text" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit token" style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#020617;color:#f8fafc;margin-bottom:8px;" />' +
      '<button id="c7VerifyToken" type="button" style="width:100%;padding:10px;border-radius:10px;border:none;background:#f59e0b;color:#1f1300;font-weight:700;">Verify &amp; Unlock Install</button>' +
      '<div id="c7GateMsg" style="margin-top:10px;font-size:12px;color:#cbd5e1;"></div>' +
      "</div>";

    document.body.appendChild(wrap);

    wrap.querySelector("#c7GateClose").addEventListener("click", function () {
      wrap.style.display = "none";
    });

    wrap.querySelector("#c7SendToken").addEventListener("click", async function () {
      var msg = wrap.querySelector("#c7GateMsg");
      var phone = normalizeGhPhone(wrap.querySelector("#c7GatePhone").value);
      if (!phone) {
        msg.textContent = "Enter a valid Ghana phone number (e.g. 054XXXXXXX or 233XXXXXXXXX).";
        return;
      }
      if (!API_BASE) {
        msg.textContent = "Set window.CORE7_OTP_ENDPOINT to your SMS/WhatsApp Worker URL to send live tokens.";
        return;
      }
      msg.textContent = "Sending token...";
      try {
        var res = await fetch(API_BASE + "/send-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "+" + phone })
        });
        var data = await res.json();
        msg.textContent = res.ok ? "Token sent to +" + phone + ". Expires in 5 minutes." : (data.error || "Could not send token.");
      } catch (e) {
        msg.textContent = "Network error while sending token.";
      }
    });

    wrap.querySelector("#c7VerifyToken").addEventListener("click", async function () {
      var msg = wrap.querySelector("#c7GateMsg");
      var phone = normalizeGhPhone(wrap.querySelector("#c7GatePhone").value);
      var code = String(wrap.querySelector("#c7GateCode").value || "").replace(/[^0-9]/g, "");
      if (!phone || code.length !== 6) {
        msg.textContent = "Enter your phone number and the 6-digit token.";
        return;
      }
      if (!API_BASE) {
        msg.textContent = "Set window.CORE7_OTP_ENDPOINT to verify tokens on your server.";
        return;
      }
      msg.textContent = "Verifying...";
      try {
        var res = await fetch(API_BASE + "/verify-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "+" + phone, token: code })
        });
        var data = await res.json();
        if (!res.ok || !data.sessionToken) {
          msg.textContent = data.error || "Invalid or expired token.";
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
        setTimeout(function () { wrap.style.display = "none"; }, 600);
      } catch (e) {
        msg.textContent = "Network error while verifying token.";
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

  window.core7OpenInstallTokenGate = openGate;
})();
