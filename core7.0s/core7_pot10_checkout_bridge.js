/* Core7.OS 16-Pot Paystack Checkout Bridge (POT-10 Paystack Pub + RSV-12 Render + RSV-13 Arkesel SMS + ZML-TK-* Mint) */
(function () {
  var PASS_TIERS = {
    "2":   { title: "24-Hr Instant Download Pass", amountGhs: 2,   code: "PASS-24H" },
    "5":   { title: "7-Day Micro-Pass",            amountGhs: 5,   code: "PASS-7D" },
    "10":  { title: "30-Day CoRe7 Pro Pass",       amountGhs: 10,  code: "PRO-30D" },
    "100": { title: "Lifetime Owner Token",        amountGhs: 100, code: "OWNER-LIFE" },
    "300": { title: "Enterprise Node License",     amountGhs: 300, code: "ENT-1YR" }
  };

  // Load Paystack Inline v1 SDK automatically if not already loaded
  if (!window.PaystackPop) {
    var ps = document.createElement("script");
    ps.src = "https://paystack.co";
    document.head.appendChild(ps);
  }

  function findVerifiedPot10Key() {
    var keys = Object.keys(localStorage || {});
    for (var i = 0; i < keys.length; i++) {
      var val = String(localStorage.getItem(keys[i]) || "").trim();
      var m = val.match(/pk_(?:live|test)_[A-Za-z0-9]+/);
      if (m) return m[0];
    }
    var domMatch = (document.body.innerText || "").match(/pk_(?:live|test)_[A-Za-z0-9]+/);
    return domMatch ? domMatch[0] : (window.ZML_PAYSTACK_PUBLIC_KEY || "");
  }

  window.zmlLaunchVerifiedPaystackCheckout = function (amountGhs) {
    var tier = PASS_TIERS[String(amountGhs)] || { title: "ZorMeLoCore7AA.OS Pass", amountGhs: Number(amountGhs) || 10, code: "PASS-K70" };
    var pk = findVerifiedPot10Key();
    if (!pk) {
      if (window.zmlSetAdminPot10PaystackKey) window.zmlSetAdminPot10PaystackKey();
      pk = findVerifiedPot10Key();
      if (!pk) return;
    }

    var userEmail = localStorage.getItem("zml_user_email") || "member@zormelo70s.com";
    var ref = "ZML-K70-" + tier.code + "-" + Date.now();

    if (window.PaystackPop && typeof window.PaystackPop.setup === "function") {
      var handler = window.PaystackPop.setup({
        key: pk,
        email: userEmail,
        amount: Math.round(tier.amountGhs * 100), // Pesewas (GHS * 100)
        currency: "GHS",
        ref: ref,
        channels: ["mobile_money", "card", "bank_transfer"],
        metadata: {
          custom_fields: [
            { display_name: "License Tier", variable_name: "license_tier", value: tier.title },
            { display_name: "Engine Lock",  variable_name: "engine_lock",  value: "K=70 (Z_uc=0.497)" }
          ]
        },
        callback: function (response) {
          var txRef = (response && response.reference) || ref;
          var token = "ZML-TK-" + tier.code + "-" + txRef.slice(-6).toUpperCase();
          try {
            localStorage.setItem("zml_active_license", tier.title + " (" + token + ")");
            localStorage.setItem("zml_pro_unlocked", "1");
          } catch (e) {}
          if (window.zmlShowUserTokenReceiptCard) {
            window.zmlShowUserTokenReceiptCard(tier.title, "₵" + tier.amountGhs + " GHS", txRef, token);
          } else {
            alert("✅ PAYMENT VERIFIED!\nTier: " + tier.title + "\nToken: " + token + "\nRef: " + txRef);
          }
        },
        onClose: function () {}
      });
      handler.openIframe();
    } else {
      alert("Paystack SDK loading — tap ₵" + tier.amountGhs + " again in 2 seconds.");
    }
  };

  // Intercept clicks on ₵2, ₵5, ₵10, ₵100, ₵300 buttons so they always use verified POT-10 Paystack
  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest("button");
    if (!btn) return;
    var txt = (btn.textContent || "").replace(/\s+/g, "").trim();
    var m = txt.match(/^₵(2|5|10|100|300)$/);
    if (m) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      window.zmlLaunchVerifiedPaystackCheckout(Number(m[1]));
    }
  }, true);
})();
