(function () {
  "use strict";

  var REF_KEY = "zml_last_paystack_ref";
  var DIRECT_KEY = "zml_paystack_direct_url";

  function normalizeHttp(raw) {
    var v = String(raw || "").trim().replace(/\/+$/, "");
    if (!v) return "";
    if (!/^https?:\/\//i.test(v)) v = "https://" + v;
    return v;
  }

  function directBase() {
    return normalizeHttp(localStorage.getItem(DIRECT_KEY) || "http://" + ["127", "0", "0", "1"].join(".") + ":8790");
  }

  function saveDirectBase(raw) {
    var clean = normalizeHttp(raw);
    if (clean) localStorage.setItem(DIRECT_KEY, clean);
    return clean;
  }

  async function verifyReference(ref, statusEl) {
    var base = directBase();
    if (!base || !ref) return;
    statusEl.textContent = "Verifying " + ref + "...";
    try {
      var res = await fetch(base + "/verify/" + encodeURIComponent(ref));
      var data = await res.json();
      if (data && data.ok) {
        statusEl.textContent =
          "Paid GHS " + Number(data.amountGhs || 0).toFixed(2) +
          " (Assigned fee: GHS 0.00) via " + (data.channel || "paystack");
      } else {
        statusEl.textContent = "Status: " + ((data && (data.status || data.error)) || res.status);
      }
    } catch (_) {
      statusEl.textContent = "Could not verify payment right now.";
    }
  }

  function mount() {
    if (document.getElementById("zmlPaystackDrawer") || !document.body) return;
    var wrap = document.createElement("details");
    wrap.id = "zmlPaystackDrawer";
    wrap.style.cssText =
      "max-width:680px;margin:10px auto 110px;padding:10px 12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #0ea5e9;color:#f8fafc;font-family:system-ui,sans-serif;";
    wrap.innerHTML =
      '<summary style="cursor:pointer;font:700 13px/1.3 system-ui,sans-serif;color:#38bdf8;">Pay with MoMo, Mastercard or Visa (Direct Paystack • GHS 0.00 App Fee)</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' +
        '<div id="zmlPayStatus" style="font:11.5px monospace;color:#cbd5e1;">Independent Paystack mode • GHS 0.00 app fee</div>' +
        '<input id="zmlPayServerUrl" type="url" placeholder="Direct Paystack endpoint (https://example.com)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<input id="zmlPayEmail" type="email" placeholder="Payer email" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<input id="zmlPayAmount" type="number" min="1" step="0.01" placeholder="Amount in GHS (e.g. 50)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<select id="zmlPayMethod" style="min-height:38px;padding:6px 8px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;">' +
          '<option value="both">MoMo + Mastercard / Visa</option>' +
          '<option value="momo">Mobile Money (MoMo) only</option>' +
          '<option value="card">Mastercard / Visa only</option>' +
        '</select>' +
        '<button id="zmlPayStartBtn" type="button" style="min-height:40px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;">Pay Direct via Paystack</button>' +
      '</div>';
    document.body.appendChild(wrap);

    var st = document.getElementById("zmlPayStatus");
    var urlIn = document.getElementById("zmlPayServerUrl");
    urlIn.value = directBase();

    var params = new URLSearchParams(location.search || "");
    var returnedRef = params.get("reference") || params.get("trxref") || "";
    if (returnedRef) {
      wrap.open = true;
      localStorage.setItem(REF_KEY, returnedRef);
      verifyReference(returnedRef, st);
    }

    document.getElementById("zmlPayStartBtn").addEventListener("click", async function () {
      var entered = String(urlIn.value || "").trim();
      var base = entered ? saveDirectBase(entered) : directBase();
      if (!base) {
        st.textContent = "Enter your standalone Paystack endpoint URL above.";
        return;
      }
      var email = String(document.getElementById("zmlPayEmail").value || "").trim();
      var amountGhs = Number(document.getElementById("zmlPayAmount").value || 0);
      var method = String(document.getElementById("zmlPayMethod").value || "both");
      if (!email || !email.includes("@") || !(amountGhs >= 1)) {
        st.textContent = "Enter a valid email and amount (GHS 1+).";
        return;
      }
      st.textContent = "Connecting directly to Paystack...";
      try {
        var res = await fetch(base + "/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            amountGhs: amountGhs,
            method: method,
            callbackUrl: location.origin + location.pathname
          })
        });
        var data = await res.json();
        if (!data || !data.ok || !data.authorization_url) {
          st.textContent = "Failed: " + ((data && data.error) || res.status);
          return;
        }
        localStorage.setItem(REF_KEY, String(data.reference || ""));
        location.href = data.authorization_url;
      } catch (_) {
        st.textContent = "Network error reaching Paystack endpoint.";
      }
    });
  }

  window.zmlPaystackCheckout = { verifyReference: verifyReference, directBase: directBase, saveDirectBase: saveDirectBase };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
