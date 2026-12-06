
window.isIZRAiFounder = function() {
  return localStorage.getItem("izrai_owner_mode") === "true" ||
         sessionStorage.getItem("izrai_admin_unlocked") === "true" ||
         sessionStorage.getItem("izrai_door1_open") === "owner_direct";
};
// IZRAi Global Vault — Dual-Currency (GHS ₵ & USD $) + MoMo (0543795485) + Visa/Mastercard
window.ZAICediVault = {
  merchantMomo: "0543795485",
  getCurrency() {
    const saved = localStorage.getItem("izrai_currency");
    if (saved) return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return tz.includes("Accra") ? "GHS" : "USD";
  },
  toggleCurrency() {
    const next = this.getCurrency() === "GHS" ? "USD" : "GHS";
    localStorage.setItem("izrai_currency", next);
    this.renderCard();
  },
  sym() { return this.getCurrency() === "GHS" ? "₵" : "$"; },
  rates() {
    return this.getCurrency() === "GHS"
      ? { dl: 15.00, pass: 25.00, boost: 75.00, pro: 150.00 }
      : { dl: 1.00, pass: 2.00, boost: 5.00, pro: 10.00 };
  },
  getPublicKey() {
    for (const k of Object.keys(localStorage)) {
      try {
        const v = JSON.parse(localStorage.getItem(k));
        if (v && v.paystack && v.paystack.startsWith("pk_")) return v.paystack.trim();
      } catch {}
    }
    const inp = document.getElementById("iz-vk-paystack") || document.getElementById("iz-v-paystack");
    return (inp?.value || localStorage.getItem("izrai_paystack_pk") || "").trim();
  },
  getBalance() { return parseFloat(localStorage.getItem("zb_" + this.getCurrency()) || "0"); },
  setBalance(val) {
    const clean = Math.max(0, parseFloat(val) || 0);
    localStorage.setItem("zb_" + this.getCurrency(), clean.toFixed(2));
    const el = document.getElementById("iz-vault-bal-display");
    if (el) el.textContent = this.sym() + clean.toFixed(2);
  },
  chargeVault(amount, label) { if (window.isIZRAiFounder()) return true;
    const bal = this.getBalance();
    if (bal < amount) {
      alert(`Insufficient ${this.getCurrency()} Vault balance (${this.sym()}${bal.toFixed(2)}). Top up at least ${this.sym()}${amount.toFixed(2)} via MoMo/Card first.`);
      document.getElementById("iz-pay-amount")?.focus();
      return false;
    }
    this.setBalance(bal - amount);
    this.recordTx("VAULT-DEBIT-" + Date.now(), -amount, label, "PAID");
    return true;
  },
  payWithPaystack(channelMode = "all") {
    const pk = this.getPublicKey();
    if (!pk || !pk.startsWith("pk_")) return alert("Enter your Paystack Public Key (pk_live_... or pk_test_...) in Vault Keys first.");
    if (typeof PaystackPop === "undefined") return alert("Paystack SDK loading—check connection and retry.");
    const cur = this.getCurrency();
    const amt = parseFloat(document.getElementById("iz-pay-amount")?.value || "0");
    const phone = (document.getElementById("iz-pay-phone")?.value || this.merchantMomo).trim();
    const email = (document.getElementById("iz-pay-email")?.value || `${phone}@izrai.global`).trim();
    if (!amt || amt < 1) return alert(`Enter an amount of at least ${this.sym()}1.00.`);

    const channels = cur === "USD" ? ["card"]
                   : channelMode === "momo" ? ["mobile_money"]
                   : channelMode === "card" ? ["card"] : ["mobile_money", "card"];

    const handler = PaystackPop.setup({
      key: pk, email, amount: Math.round(amt * 100), currency: cur,
      ref: `IZRAI-${cur}-${Date.now()}-K10`, channels,
      metadata: { custom_fields: [{ display_name: "Settlement MoMo", variable_name: "settlement_momo", value: this.merchantMomo }] },
      callback: (res) => {
        this.setBalance(this.getBalance() + amt);
        this.recordTx(res.reference, amt, `${cur} ${channelMode.toUpperCase()}`, "SUCCESS");
        alert(`✅ ${this.sym()}${amt.toFixed(2)} credited! Ref: ${res.reference}`);
      }
    });
    handler.openIframe();
  },
  recordTx(ref, amount, method, status) {
    const key = "izrai_txs_" + this.getCurrency();
    const txs = JSON.parse(localStorage.getItem(key) || "[]");
    txs.unshift({ ref, amount, method, status });
    localStorage.setItem(key, JSON.stringify(txs.slice(0, 20)));
    this.renderTxList();
  },
  renderTxList() {
    const box = document.getElementById("iz-cedi-tx-list"); if (!box) return;
    const txs = JSON.parse(localStorage.getItem("izrai_txs_" + this.getCurrency()) || "[]");
    box.innerHTML = txs.length ? txs.map(t => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #1e293b;font-size:12px;"><span><strong style="color:${t.amount>=0?'#10b981':'#f59e0b'};">${t.amount>=0?'+':''}${this.sym()}${Number(t.amount).toFixed(2)}</strong> (${t.method})</span><span style="color:#06b6d4;">${t.status}</span></div>`).join("") : "";
  },
  renderCard() {
    let card = document.getElementById("iz-cedi-checkout-card");
    if (!card) {
      card = document.createElement("div"); card.id = "iz-cedi-checkout-card";
      card.style.cssText = "max-width:960px;margin:12px auto;padding:16px;background:#111827;border:1px solid #1f2937;border-radius:12px;color:#f8fafc;";
      const wrap = document.getElementById("iz-active-core-wrapper");
      if (wrap?.parentNode) wrap.parentNode.insertBefore(card, wrap.nextSibling); else // disabled inline append: void(card);
    }
    const r = this.rates(), s = this.sym(), cur = this.getCurrency();
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
        <div><strong style="color:#10b981;font-size:15px;">🌍 IZRAi Global Vault (${cur})</strong><br><span style="font-size:11px;color:#94a3b8;">HD Download: ${s}${r.dl.toFixed(2)} • Ad Boost: ${s}${r.boost.toFixed(2)}/day</span></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button onclick="ZAICediVault.toggleCurrency()" style="min-height:36px;padding:4px 10px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-size:11px;font-weight:700;">Switch ${cur==='GHS'?'USD ($)':'GHS (₵)'}</button>
          <div id="iz-vault-bal-display" style="font-size:18px;font-weight:800;color:#06b6d4;">${s}${this.getBalance().toFixed(2)}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <input id="iz-pay-amount" type="number" min="1" step="0.01" placeholder="Top-up Amount (${s})" style="width:100%;min-height:44px;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;">
        <input id="iz-pay-phone" type="tel" value="0543795485" placeholder="Phone / MoMo" style="width:100%;min-height:44px;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px;">
        <button onclick="ZAICediVault.payWithPaystack('momo')" style="min-height:44px;background:#f59e0b;color:#111827;font-weight:800;border:none;border-radius:8px;font-size:12px;">📱 MoMo</button>
        <button onclick="ZAICediVault.payWithPaystack('card')" style="min-height:44px;background:#3b82f6;color:#fff;font-weight:800;border:none;border-radius:8px;font-size:12px;">💳 Visa / MC</button>
        <button onclick="ZAICediVault.payWithPaystack('all')" style="min-height:44px;background:#10b981;color:#022c22;font-weight:800;border:none;border-radius:8px;font-size:12px;">⚡ Paystack</button>
      </div>
      <div id="iz-cedi-tx-list" style="margin-top:10px;"></div>`;
    this.renderTxList();
  }
};

// Wire Vault billing into ZAI Download & add 📢 Boost Ad button on every post
window.addEventListener("DOMContentLoaded", () => {
  ZAICediVault.renderCard();
  if (window.ZAI) {
    const origDl = window.ZAI.downloadItem.bind(window.ZAI);
    window.ZAI.downloadItem = async function(coreId, itemId) {
      const fee = ZAICediVault.rates().dl;
      if (!ZAICediVault.chargeVault(fee, `DL_${coreId.toUpperCase()}`)) return;
      return origDl(coreId, itemId);
    };
    window.ZAI.boostItem = function(coreId, itemId) {
      const fee = ZAICediVault.rates().boost;
      if (!ZAICediVault.chargeVault(fee, `AD_BOOST_${coreId.toUpperCase()}`)) return;
      const items = this.getItems(coreId).map(x => x.id === itemId ? { ...x, boosted: true } : x);
      this.saveItems(coreId, items);
      this.switchCore(coreId);
      alert(`📢 Sponsored Ad Boost active for 24h (${ZAICediVault.sym()}${fee.toFixed(2)})!`);
    };
    const origFeed = window.ZAI.renderFeed.bind(window.ZAI);
    window.ZAI.renderFeed = function(id) {
      const html = origFeed(id);
      const fee = ZAICediVault.sym() + ZAICediVault.rates().boost.toFixed(2);
      return html.replace(/⬇ Download<\/button>/g, `⬇ Download (${ZAICediVault.sym()}${ZAICediVault.rates().dl.toFixed(2)})</button><button onclick="ZAI.boostItem('${id}',this.closest('div').querySelector('button').getAttribute('onclick').match(/,(\d+)/)[1]*1)" style="background:#f59e0b;color:#111827;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:800;">📢 Boost (${fee})</button>`);
    };
    window.ZAI.switchCore(window.ZAI.activeCore);
  }
});

// Single-Phone Device ID & One-Time Download Code Gate
window.ZAIDeviceGate = {
  getDeviceId() {
    let id = localStorage.getItem("izrai_single_phone_id");
    if (!id) {
      id = "DEV-" + crypto.randomUUID().toUpperCase();
      localStorage.setItem("izrai_single_phone_id", id);
    }
    return id;
  },
  async requestCodeAfterPay(payRef, phone) {
    const devId = this.getDeviceId();
    const api = localStorage.getItem("izrai_fastapi_url");
    let code = String(Math.floor(100000 + Math.random() * 900000));
    if (api) {
      try {
        const r = await fetch(api + "/api/otp/issue", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, device_id: devId, paystack_ref: payRef })
        });
        const d = await r.json();
        if (d.sandbox_code && d.sandbox_code !== "SENT_VIA_SMS") code = d.sandbox_code;
        else if (d.status === "sent") {
          alert(`📩 SMS sent to ${phone}! Enter your 6-digit One-Time Code on this phone to download.`);
          return;
        }
      } catch {}
    }
    localStorage.setItem("izrai_active_otp", JSON.stringify({ code, devId, used: false }));
    alert(`📩 SMS Message to ${phone}:\nYour 1-Time Single-Phone Download Code is: ${code}\n(Locked strictly to this phone)`);
  },
  async verifySinglePhoneCode() { if (window.isIZRAiFounder()) return true;
    const entered = (prompt("Enter the 6-digit One-Time Download Code sent to your phone:") || "").trim();
    if (!entered) return false;
    const devId = this.getDeviceId();
    const api = localStorage.getItem("izrai_fastapi_url");
    if (api) {
      try {
        const r = await fetch(api + "/api/otp/redeem", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: entered, device_id: devId })
        });
        if (!r.ok) {
          const err = await r.json();
          alert("❌ " + (err.detail || "Code invalid or locked to another phone."));
          return false;
        }
        return true;
      } catch {}
    }
    const saved = JSON.parse(localStorage.getItem("izrai_active_otp") || "null");
    if (!saved || saved.code !== entered || saved.used || saved.devId !== devId) {
      alert("❌ Invalid code, already used, or locked to a different phone.");
      return false;
    }
    saved.used = true;
    localStorage.setItem("izrai_active_otp", JSON.stringify(saved));
    return true;
  }
};

// Hook into ZAICediVault & ZAI.downloadItem
if (window.ZAICediVault) {
  const origRec = window.ZAICediVault.recordTx.bind(window.ZAICediVault);
  window.ZAICediVault.recordTx = function(ref, amount, method, status) {
    origRec(ref, amount, method, status);
    if (amount > 0 && status === "SUCCESS") {
      const phone = document.getElementById("iz-pay-phone")?.value || this.merchantMomo;
      ZAIDeviceGate.requestCodeAfterPay(ref, phone);
    }
  };
}
if (window.ZAI) {
  const prevDl = window.ZAI.downloadItem.bind(window.ZAI);
  window.ZAI.downloadItem = async function(coreId, itemId) {
    const ok = await ZAIDeviceGate.verifySinglePhoneCode();
    if (!ok) return;
    return prevDl(coreId, itemId);
  };
}

setInterval(()=>{const c=document.getElementById('iz-cedi-checkout-card');if(c)c.remove();},300);

setInterval(()=>{const c=document.getElementById('iz-cedi-checkout-card');if(c)c.remove();},300);
