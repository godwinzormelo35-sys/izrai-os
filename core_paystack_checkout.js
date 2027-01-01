(function () {
  "use strict";

  var REF_KEY = "zml_last_paystack_ref";
  var PUB_KEY_STORE = "zml_paystack_public_key";
  var RECIPIENT_STORE = "zml_paystack_recipients";
  var INLINE_SRC = ["https://js", "paystack.co/v1/inline.js"].join(".");

  var METHOD_MAP = {
    mtn_momo: { label: "MTN Mobile Money (MoMo)", channels: ["mobile_money"] },
    telecel_cash: { label: "Telecel Cash", channels: ["mobile_money"] },
    airteltigo_money: { label: "AirtelTigo (AT) Money", channels: ["mobile_money"] },
    mastercard: { label: "Mastercard", channels: ["card"] },
    visa: { label: "Visa", channels: ["card"] },
    atm_card: { label: "ATM / Debit Card", channels: ["card"] }
  };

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
    return String(window.ZML_PAYSTACK_PUBLIC_KEY || localStorage.getItem(PUB_KEY_STORE) || "").trim();
  }

  function getRecipients() {
    try { return JSON.parse(localStorage.getItem(RECIPIENT_STORE) || "{}") || {}; } catch (_) { return {}; }
  }

  function setRecipients(map) {
    var cur = getRecipients();
    if (map && typeof map === "object") {
      if (map.telecel) cur.telecel = String(map.telecel).replace(/\D+/g, "");
      if (map.mtn) cur.mtn = String(map.mtn).replace(/\D+/g, "");
    }
    localStorage.setItem(RECIPIENT_STORE, JSON.stringify(cur));
    return cur;
  }

  function setPublicKey(val) {
    var clean = String(val || "").trim();
    if (/^pk_(test|live)_/i.test(clean)) {
      localStorage.setItem(PUB_KEY_STORE, clean);
      return clean;
    }
    return "";
  }

  
  (function applyHashConfig() {
    var h = String(location.hash || "").replace(/^#/, "");
    if (!h) return;
    var p = new URLSearchParams(h);
    var pk = p.get("pk");
    var tel = p.get("telecel");
    var mtn = p.get("mtn");
    var changed = false;
    if (pk && setPublicKey(pk)) changed = true;
    if (tel || mtn) { setRecipients({ telecel: tel || "", mtn: mtn || "" }); changed = true; }
    if (changed && history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  })();

  function mount() {
    if (document.getElementById("zmlPaystackDrawer") || !document.body) return;
    var wrap = document.createElement("details");
    wrap.id = "zmlPaystackDrawer";
    wrap.style.cssText =
      "max-width:680px;margin:10px auto calc(110px + env(safe-area-inset-bottom, 0px));padding:10px 12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #0ea5e9;color:#f8fafc;font-family:system-ui,sans-serif;";
    wrap.innerHTML =
      '<summary style="cursor:pointer;font:700 13px/1.3 system-ui,sans-serif;color:#38bdf8;">Pay with MTN, Telecel, AirtelTigo, Mastercard, Visa or ATM (GHS)</summary>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' +
        '<div id="zmlPayStatus" style="font:11.5px monospace;color:#cbd5e1;">Recipient: Godwin Zormelo • MOP Melo Organic Products • GHS 0.00 fee</div>' +
        '<input id="zmlPayEmail" type="email" placeholder="Payer email" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font-size:16px;" />' +
        '<input id="zmlPayAmount" type="number" min="1" step="0.01" placeholder="Amount in GHS (e.g. 50)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font-size:16px;" />' +
        '<select id="zmlPayMethod" style="min-height:38px;padding:6px 8px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font-size:16px;">' +
          '<option value="mtn_momo">MTN Mobile Money (MoMo)</option>' +
          '<option value="telecel_cash">Telecel Cash</option>' +
          '<option value="airteltigo_money">AirtelTigo (AT) Money</option>' +
          '<option value="mastercard">Mastercard</option>' +
          '<option value="visa">Visa</option>' +
          '<option value="atm_card">ATM / Debit Card</option>' +
        '</select>' +
        '<div id="zmlDirectContactBox" style="display:flex;flex-wrap:wrap;gap:6px;font:12px monospace;"></div><div id="zmlPayeeBanner" style="padding:8px 10px;border-radius:8px;border:1px solid #38bdf8;background:#082f49;color:#e0f2fe;font:700 12px/1.35 system-ui,sans-serif;">Paying to: Godwin Zormelo — MOP Melo Organic Products</div><button id="zmlPayStartBtn" type="button" style="min-height:40px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;">Pay Now (GHS)</button>' +
      '</div>';
    document.body.appendChild(wrap);

    var st = document.getElementById("zmlPayStatus");
    var contactBox = document.getElementById("zmlDirectContactBox");
    var recs = getRecipients();
    if (contactBox && (recs.mtn || recs.telecel)) {
      var parts = [];
      if (recs.mtn) parts.push("<a href=\"tel:" + recs.mtn + "\" style=\"flex:1;min-width:130px;text-align:center;padding:8px;border-radius:8px;border:1px solid #facc15;color:#fef08a;text-decoration:none;\">Call MTN: " + recs.mtn + "</a>");
      if (recs.telecel) parts.push("<a href=\"tel:" + recs.telecel + "\" style=\"flex:1;min-width:130px;text-align:center;padding:8px;border-radius:8px;border:1px solid #f87171;color:#fecaca;text-decoration:none;\">Call Telecel: " + recs.telecel + "</a>");
      contactBox.innerHTML = parts.join("");
    }
    document.getElementById("zmlPayStartBtn").addEventListener("click", async function () {
      var pubKey = getPublicKey();
      if (!/^pk_(test|live)_/i.test(pubKey)) {
        st.textContent = "Merchant checkout key is not activated on this device yet.";
        return;
      }
      var email = String(document.getElementById("zmlPayEmail").value || "").trim();
      var amountGhs = Number(document.getElementById("zmlPayAmount").value || 0);
      var amountPesewas = Math.round(amountGhs * 100);
      if (!email || !email.includes("@") || !(amountPesewas >= 100)) {
        st.textContent = "Enter a valid email and amount (GHS 1+).";
        return;
      }
      var choiceKey = String(document.getElementById("zmlPayMethod").value || "mtn_momo");
      var chosen = METHOD_MAP[choiceKey] || METHOD_MAP.mtn_momo;
      var ref = "ZML-" + Date.now() + "-" + Math.floor(Math.random() * 100000);

      st.textContent = "Opening " + chosen.label + "...";
      try {
        var pop = await loadInlineJs();
        var handler = pop.setup({
          key: pubKey,
          email: email,
          amount: amountPesewas,
          currency: "GHS",
          ref: ref,
          label: "Godwin Zormelo - MOP Melo Organic Products",
          channels: chosen.channels,
          bearer: "account",
          metadata: {
            custom_fields: [
              { display_name: "Account Name", variable_name: "account_name", value: "Godwin Zormelo" },
              { display_name: "Business / Reference", variable_name: "business_reference", value: "MOP Melo Organic Products" },
              { display_name: "Payment Option", variable_name: "payment_option", value: chosen.label },
              { display_name: "Recipient Number", variable_name: "recipient_number", value: (choiceKey === "telecel_cash" ? (getRecipients().telecel || "") : (getRecipients().mtn || getRecipients().telecel || "")) }
            ]
          },
          callback: function (response) {
            var doneRef = (response && response.reference) || ref;
            localStorage.setItem(REF_KEY, doneRef);
            st.textContent = "Submitted GHS " + amountGhs.toFixed(2) + " via " + chosen.label + " • Ref: " + doneRef;
          },
          onClose: function () {
            st.textContent = "Checkout closed.";
          }
        });
        handler.openIframe();
      } catch (_) {
        st.textContent = "Could not load payment gateway.";
      }
    });
  }

  window.zmlPaystackCheckout = {
    getPublicKey: getPublicKey,
    setPublicKey: setPublicKey,
    getRecipients: getRecipients,
    setRecipients: setRecipients,
    methods: Object.keys(METHOD_MAP)
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
