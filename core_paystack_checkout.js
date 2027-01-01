(function () {
  "use strict";

  function apiBase() {
    var raw = String(localStorage.getItem("zml_core_api_base") || localStorage.getItem("zml_pulse_wss_url") || "").trim();
    return raw.replace(/^wss:\/\//i, "https://").replace(/^ws:\/\//i, "http://").replace(/\/+$/, "");
  }

  function mount() {
    if (document.getElementById("zmlPaystackDrawer") || !document.body) return;
    var wrap = document.createElement("details");
    wrap.id = "zmlPaystackDrawer";
    wrap.style.cssText =
      "max-width:680px;margin:10px auto;padding:10px 12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #0ea5e9;color:#f8fafc;font-family:system-ui,sans-serif;";
    wrap.innerHTML =
      '<summary style="cursor:pointer;font:700 13px/1.3 system-ui,sans-serif;color:#38bdf8;">Pay with MoMo, Mastercard or Visa (Paystack GHS)</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' +
        '<div id="zmlPayStatus" style="font:11.5px monospace;color:#cbd5e1;">Ready (GHS)</div>' +
        '<input id="zmlPayEmail" type="email" placeholder="Payer email" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<input id="zmlPayAmount" type="number" min="1" step="0.01" placeholder="Amount in GHS (e.g. 50)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<select id="zmlPayMethod" style="min-height:38px;padding:6px 8px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;">' +
          '<option value="both">MoMo + Mastercard / Visa</option>' +
          '<option value="momo">Mobile Money (MoMo) only</option>' +
          '<option value="card">Mastercard / Visa only</option>' +
        '</select>' +
        '<button id="zmlPayStartBtn" type="button" style="min-height:40px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;">Open Paystack Checkout</button>' +
      '</div>';
    document.body.appendChild(wrap);

    var st = document.getElementById("zmlPayStatus");
    document.getElementById("zmlPayStartBtn").addEventListener("click", async function () {
      var base = apiBase();
      if (!base) { st.textContent = "Server API URL not configured."; return; }
      var email = String(document.getElementById("zmlPayEmail").value || "").trim();
      var amountGhs = Number(document.getElementById("zmlPayAmount").value || 0);
      var method = String(document.getElementById("zmlPayMethod").value || "both");
      try {
        var res = await fetch(base + "/payments/paystack/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email, amountGhs: amountGhs, method: method, callbackUrl: location.href })
        });
        var data = await res.json();
        if (!data || !data.ok || !data.authorization_url) {
          st.textContent = "Failed: " + ((data && data.error) || res.status);
          return;
        }
        localStorage.setItem("zml_last_paystack_ref", String(data.reference || ""));
        location.href = data.authorization_url;
      } catch (_) {
        st.textContent = "Network error starting Paystack.";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
