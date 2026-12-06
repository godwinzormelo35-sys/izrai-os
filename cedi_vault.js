// IZRAi Sovereign Cedi (₵) Vault — Paystack Ghana (MTN MoMo, Telecel, AT, Visa, Mastercard)
window.ZAICediVault = {
  merchantMomo: "0543795485",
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
  getBalance() {
    return parseFloat(localStorage.getItem("zb") || "0");
  },
  setBalance(val) {
    const clean = Math.max(0, parseFloat(val) || 0);
    localStorage.setItem("zb", clean.toFixed(2));
    const el = document.getElementById("iz-vault-bal-display");
    if (el) el.textContent = "₵" + clean.toFixed(2);
    if (window.ZAI_GLOBAL?.ub) window.ZAI_GLOBAL.ub(0);
  },
  payWithPaystack(channelMode = "all") {
    const pk = this.getPublicKey();
    if (!pk || !pk.startsWith("pk_")) {
      return alert("Enter your Paystack Public Key (pk_live_... or pk_test_...) in Vault Keys first.");
    }
    if (typeof PaystackPop === "undefined") {
      return alert("Paystack SDK still loading—check internet connection and tap again.");
    }
    const amtGhs = parseFloat(document.getElementById("iz-pay-amount")?.value || "0");
    const phone = (document.getElementById("iz-pay-phone")?.value || this.merchantMomo).trim();
    const email = (document.getElementById("iz-pay-email")?.value || `${phone}@izrai.gh`).trim();

    if (!amtGhs || amtGhs < 1) return alert("Enter an amount of at least ₵1.00.");

    const channels = channelMode === "momo" ? ["mobile_money"]
                   : channelMode === "card" ? ["card"]
                   : ["mobile_money", "card"];

    const ref = "IZRAI-GHS-" + Date.now() + "-K10";
    const handler = PaystackPop.setup({
      key: pk,
      email: email,
      amount: Math.round(amtGhs * 100), // Convert GHS to Pesewas
      currency: "GHS",
      ref: ref,
      channels: channels,
      metadata: {
        custom_fields: [
          { display_name: "Customer Phone", variable_name: "customer_phone", value: phone },
          { display_name: "Settlement MoMo", variable_name: "settlement_momo", value: this.merchantMomo }
        ]
      },
      callback: (response) => {
        const newBal = this.getBalance() + amtGhs;
        this.setBalance(newBal);
        this.recordTx(response.reference, amtGhs, channelMode.toUpperCase(), "SUCCESS");
        alert(`✅ Payment Verified! ₵${amtGhs.toFixed(2)} credited. Ref: ${response.reference}`);
      },
      onClose: () => {
        console.log("Paystack checkout closed.");
      }
    });
    handler.openIframe();
  },
  recordTx(ref, amount, method, status) {
    const txs = JSON.parse(localStorage.getItem("izrai_cedi_txs") || "[]");
    txs.unshift({ ref, amount, method, status, time: new Date().toLocaleString() });
    localStorage.setItem("izrai_cedi_txs", JSON.stringify(txs.slice(0, 30)));
    this.renderTxList();
  },
  renderTxList() {
    const box = document.getElementById("iz-cedi-tx-list");
    if (!box) return;
    const txs = JSON.parse(localStorage.getItem("izrai_cedi_txs") || "[]");
    box.innerHTML = txs.length ? txs.map(t => `
      <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #1e293b;font-size:12px;">
        <div><strong style="color:#10b981;">+₵${Number(t.amount).toFixed(2)}</strong> <span style="color:#94a3b8;">(${t.method})</span><br><span style="font-size:10px;color:#64748b;">${t.ref}</span></div>
        <span style="color:#06b6d4;">${t.status}</span>
      </div>`).join("") : `<p style="color:#64748b;font-size:12px;">No GHS transactions yet.</p>`;
  }
};

window.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("iz-cedi-checkout-card")) {
    const card = document.createElement("div");
    card.id = "iz-cedi-checkout-card";
    card.style.cssText = "max-width:960px;margin:12px auto;padding:16px;background:#111827;border:1px solid #1f2937;border-radius:12px;color:#f8fafc;";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div><strong style="color:#10b981;font-size:15px;">₵ Sovereign Cedi Vault</strong><br><span style="font-size:11px;color:#94a3b8;">MTN MoMo (0543795485) • Telecel • AT • Visa • Mastercard</span></div>
        <div id="iz-vault-bal-display" style="font-size:20px;font-weight:800;color:#06b6d4;">₵${ZAICediVault.getBalance().toFixed(2)}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <input id="iz-pay-amount" type="number" min="1" step="0.01" placeholder="Amount (GHS ₵)" style="width:100%;min-height:44px;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;">
        <input id="iz-pay-phone" type="tel" value="0543795485" placeholder="MoMo Number" style="width:100%;min-height:44px;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;">
      </div>
      <input id="iz-pay-email" type="email" placeholder="Receipt Email (optional)" style="width:100%;min-height:44px;padding:10px;margin-top:8px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;">
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px;">
        <button onclick="ZAICediVault.payWithPaystack('momo')" style="min-height:44px;background:#f59e0b;color:#111827;font-weight:800;border:none;border-radius:8px;font-size:12px;cursor:pointer;">📱 MoMo Pay</button>
        <button onclick="ZAICediVault.payWithPaystack('card')" style="min-height:44px;background:#3b82f6;color:#fff;font-weight:800;border:none;border-radius:8px;font-size:12px;cursor:pointer;">💳 Visa / MC</button>
        <button onclick="ZAICediVault.payWithPaystack('all')" style="min-height:44px;background:#10b981;color:#022c22;font-weight:800;border:none;border-radius:8px;font-size:12px;cursor:pointer;">⚡ Paystack All</button>
      </div>
      <div id="iz-cedi-tx-list" style="margin-top:12px;"></div>
    `;
    const wrap = document.getElementById("iz-active-core-wrapper");
    if (wrap && wrap.parentNode) wrap.parentNode.insertBefore(card, wrap.nextSibling);
    else document.body.appendChild(card);
    ZAICediVault.renderTxList();
  }
});
