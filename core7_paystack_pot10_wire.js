/* Core7.OS Paystack Public Key (Admin Pot 10) Auto-Wire (pk_... Public Key Only) */
(function () {
  var EMBEDDED_PK = "";
  var KEY_SLOTS = ["zml_paystack_pk", "paystack_public_key", "paystackPublicKey", "admin_pot_10_pk", "zml_admin_pot10_key", "ZML_PAYSTACK_PK"];

  function getSavedPublicKey() {
    for (var i = 0; i < KEY_SLOTS.length; i++) {
      var v = (localStorage.getItem(KEY_SLOTS[i]) || "").trim();
      if (/^pk_(live|test)_[A-Za-z0-9]+$/.test(v)) return v;
    }
    return EMBEDDED_PK;
  }

  function syncKey(k) {
    if (!/^pk_(live|test)_[A-Za-z0-9]+$/.test(k)) return;
    KEY_SLOTS.forEach(function (slot) { try { localStorage.setItem(slot, k); } catch (e) {} });
    window.ZML_PAYSTACK_PUBLIC_KEY = k;
    window.PAYSTACK_PUBLIC_KEY = k;
  }

  window.zmlSetAdminPot10PaystackKey = function () {
    var entered = window.prompt("Paste Paystack PUBLIC Key (pk_live_... or pk_test_...):", getSavedPublicKey() || "pk_live_");
    if (!entered) return;
    var clean = entered.trim();
    if (!/^pk_(live|test)_[A-Za-z0-9]+$/.test(clean)) { alert("Must start with pk_live_ or pk_test_"); return; }
    syncKey(clean);
    alert("✅ Admin Pot 10 Paystack Public Key Wired!");
  };

  setInterval(function () {
    var activePk = getSavedPublicKey();
    if (activePk) syncKey(activePk);
    if (!document.getElementById("zmlWirePot10Btn")) {
      var tierCard = Array.from(document.querySelectorAll("div")).find(function (d) {
        return (d.innerText || "").indexOf("Active License:") !== -1 && d.offsetHeight < 120;
      });
      if (tierCard) {
        var b = document.createElement("button");
        b.id = "zmlWirePot10Btn";
        b.type = "button";
        b.onclick = window.zmlSetAdminPot10PaystackKey;
        b.textContent = activePk ? "✅ Admin Pot 10 Wired (" + activePk.slice(0, 11) + "...)" : "🔑 Wire Paystack Public Key (Admin Pot 10)";
        b.style.cssText = "display:block;width:100%;margin:6px 0;padding:8px 10px;border-radius:8px;background:" + (activePk ? "#10b981" : "#eab308") + ";color:#020617;border:none;font-size:11px;font-weight:900;";
        tierCard.parentElement.insertBefore(b, tierCard.nextSibling);
      }
    }
  }, 500);
})();
