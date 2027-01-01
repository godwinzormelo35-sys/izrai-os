(function () {
  "use strict";

  var REF_KEY = "zml_last_paystack_ref";
  var PUB_KEY_STORE = "zml_paystack_public_key";
  var INLINE_SRC = "https://js.paystack.co/v1/inline.js";

  function loadInlineJs() {
    return new Promise(function (resolve, reject) {
      if (window.PaystackPop && typeof window.PaystackPop.setup === "function") {
        resolve(window.PaystackPop);
        return;
      }
      var existing = document.getElementById("zmlPaystackInlineJs");
      if (existing) {
        existing.addEventListener("load", function () { resolve(window.PaystackPop); });
        existing.addEventListener("error", function () { reject(new Error("inline-load-failed")); });
        return;
      }
      var s = document.createElement("script");
      s.id = "zmlPaystackInlineJs";
      s.src = INLINE_SRC;
      s.async = true;
      s.onload = function () { resolve(window.PaystackPop); };
      s.onerror = function () { reject(new Error("inline-load-failed")); };
      document.head.appendChild(s);
    });
  }

  function getPublicKey() {
    return String(localStorage.getItem(PUB_KEY_STORE) || "").trim();
  }

  function savePublicKey(val) {
    var clean = String(val || "").trim();
    if (/^pk_(test|live)_/i.test(clean)) {
      localStorage.setItem(PUB_KEY_STORE, clean);
      return clean;
    }
    return "";
  }

  function mount() {
    if (document.getElementById("zmlPaystackDrawer") || !document.body) return;
    var wrap = document.createElement("details");
    wrap.id = "zmlPaystackDrawer";
    wrap.style.cssText =
      "max-width:680px;margin:10px auto 110px;padding:10px 12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #0ea5e9;color:#f8fafc;font-family:system-ui,sans-serif;";
    wrap.innerHTML =
      '<summary style="cursor:pointer;font:700 13px/1.3 system-ui,sans-serif;color:#38bdf8;">Pay with MoMo, Mastercard or Visa (Public Key • GHS 0.00 App Fee)</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' +
        '<div id="zmlPayStatus" style="font:11.5px monospace;color:#cbd5e1;">Public-key mode (no secret key) • Assigned fee: GHS 0.00</div>' +
        '<input id="zmlPayPubKey" type="text" placeholder="Paystack Public Key (pk_test_... or pk_live_...)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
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
    var pkIn = document.getElementById("zmlPayPubKey");
    pkIn.value = getPublicKey();

    document.getElementById("zmlPayStartBtn").addEventListener("click", async function () {
      var pubKey = savePublicKey(pkIn.value) || getPublicKey();
      if (!pubKey) {
        st.textContent = "Enter a valid Paystack public key starting with pk_test_ or pk_live_.";
        return;
      }
      var email = String(document.getElementById("zmlPayEmail").value || "").trim();
      var amountGhs = Number(document.getElementById("zmlPayAmount").value || 0);
      var amountPesewas = Math.round(amountGhs * 100);
      if (!email || !email.includes("@") || !(amountPesewas >= 100)) {
        st.textContent = "Enter a valid email and amount (GHS 1+).";
        return;
      }
      var mode = String(document.getElementById("zmlPayMethod").value || "both");
      var channels = mode === "momo" ? ["mobile_money"] : mode === "card" ? ["card"] : ["mobile_money", "card"];
      var ref = "ZML-" + Date.now() + "-" + Math.floor(Math.random() * 100000);

      st.textContent = "Opening Paystack checkout...";
      try {
        var pop = await loadInlineJs();
        var handler = pop.setup({
          key: pubKey,
          email: email,
          amount: amountPesewas,
          currency: "GHS",
          ref: ref,
          channels: channels,
          bearer: "account",
          callback: function (response) {
            var doneRef = (response && response.reference) || ref;
            localStorage.setItem(REF_KEY, doneRef);
            st.textContent = "Submitted GHS " + amountGhs.toFixed(2) + " (Assigned fee: GHS 0.00) • Ref: " + doneRef;
          },
          onClose: function () {
            st.textContent = "Checkout closed.";
          }
        });
        handler.openIframe();
      } catch (_) {
        st.textContent = "Could not load Paystack InlineJS.";
      }
    });
  }

  window.zmlPaystackCheckout = { getPublicKey: getPublicKey, savePublicKey: savePublicKey };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
