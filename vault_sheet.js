// IZRAi Independent Sovereign Vault Modal (Zero Core Clutter, K=10, v69)
window.ZAIVaultSheet = {
  open: false,
  toggle(force) {
    this.open = typeof force === "boolean" ? force : !this.open;
    const modal = document.getElementById("iz-independent-vault-modal");
    if (modal) modal.style.display = this.open ? "flex" : "none";
    if (this.open) this.renderBody();
  },
  triggerCheckout() {
    const amt = parseFloat(document.getElementById("iz-ind-amt")?.value || "0");
    if (!amt || amt <= 0) return alert("Enter a valid amount to top up.");
    if (window.ZAICediVault && typeof ZAICediVault.paystackTopUp === "function") {
      ZAICediVault.paystackTopUp(amt);
      return;
    }
    const pk = (localStorage.getItem("izrai_paystack_pk") || "").trim();
    if (!pk) return alert("Set your Paystack Public Key in Admin Slot 03 first.");
    const isGHS = !window.ZAICediVault || ZAICediVault.sym() === "₵";
    if (window.PaystackPop) {
      PaystackPop.setup({
        key: pk,
        email: "vault@izrai.gh",
        amount: Math.round(amt * 100),
        currency: isGHS ? "GHS" : "USD",
        channels: isGHS ? ["mobile_money", "card"] : ["card"],
        callback: () => {
          const key = isGHS ? "izrai_vault_ghs" : "izrai_vault_usd";
          const cur = Number(localStorage.getItem(key) || 0) + amt;
          localStorage.setItem(key, cur.toFixed(2));
          this.renderBody();
          this.syncHeaderPill();
          alert("✅ Vault Credited!");
        }
      }).openIframe();
    } else {
      alert("Paystack SDK loading — check network connection.");
    }
  },
  switchCurrency() {
    if (window.ZAICediVault && typeof ZAICediVault.toggleCurrency === "function") {
      ZAICediVault.toggleCurrency();
    } else {
      localStorage.setItem("izrai_currency", localStorage.getItem("izrai_currency") === "USD" ? "GHS" : "USD");
    }
    this.renderBody();
    this.syncHeaderPill();
  },
  renderBody() {
    const box = document.getElementById("iz-ind-vault-card");
    if (!box) return;
    const isGHS = !window.ZAICediVault || ZAICediVault.sym() === "₵";
    const sym = isGHS ? "₵" : "$";
    const bal = window.ZAICediVault ? ZAICediVault.bal().toFixed(2) : Number(localStorage.getItem(isGHS ? "izrai_vault_ghs" : "izrai_vault_usd") || 0).toFixed(2);
    const chips = isGHS ? [20, 50, 100] :;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div>
          <div style="font-size:14px;font-weight:900;color:#f8fafc;">🌐 IZRAi Independent Vault</div>
          <div style="font-size:11px;color:#94a3b8;">MTN MoMo (0543795485) • Telecel • AT • Visa • MC</div>
        </div>
        <button onclick="ZAIVaultSheet.switchCurrency()" style="padding:6px 10px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-size:11px;font-weight:800;">Switch ${isGHS ? "USD ($)" : "GHS (₵)"}</button>
      </div>
      <div style="padding:12px;background:#090d16;border:1px solid #10b981;border-radius:10px;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span style="font-size:11px;color:#94a3b8;">Available Balance</span>
        <span style="font-size:22px;font-weight:900;color:#10b981;">${sym}${bal}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px;">
        ${chips.map(c => `<button onclick="document.getElementById('iz-ind-amt').value=${c}" style="min-height:36px;background:#0f172a;color:#34d399;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:800;">+ ${sym}${c}</button>`).join("")}
      </div>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <input id="iz-ind-amt" type="number" placeholder="Amount (${sym})" style="flex:1;padding:10px;background:#090d16;color:#fff;border:1px solid #334155;border-radius:8px;font-size:13px;">
        <button onclick="ZAIVaultSheet.triggerCheckout()" style="padding:0 16px;min-height:40px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-size:12px;font-weight:900;">💳 Top Up</button>
      </div>
      <div style="font-size:10px;color:#64748b;margin-bottom:10px;">HD Download: ${isGHS ? "₵15.00" : "$1.00"} • 24h Boost: ${isGHS ? "₵75.00" : "$5.00"} (Free for Founder)</div>
      <button onclick="ZAIVaultSheet.toggle(false)" style="width:100%;min-height:38px;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;font-size:12px;font-weight:800;">✕ Close Vault</button>`;
  },
  syncHeaderPill() {
    const legacy = document.getElementById("iz-cedi-checkout-card");
    if (legacy) legacy.remove();

    if (!document.getElementById("iz-independent-vault-modal")) {
      const wrap = document.createElement("div");
      wrap.id = "iz-independent-vault-modal";
      wrap.style.cssText = "display:none;position:fixed;inset:0;background:rgba(2,6,23,0.82);z-index:10000;align-items:center;justify-content:center;padding:14px;";
      wrap.onclick = (e) => { if (e.target === wrap) this.toggle(false); };
      wrap.innerHTML = `<div id="iz-ind-vault-card" style="width:100%;max-width:440px;background:#0f172a;border:1px solid #10b981;border-radius:16px;padding:14px;box-shadow:0 24px 60px rgba(0,0,0,0.9);"></div>`;
      document.body.appendChild(wrap);
    }

    const settingsBtn = Array.from(document.querySelectorAll("button")).find(b => (b.textContent || "").includes("Settings"));
    if (settingsBtn && settingsBtn.parentElement) {
      let pill = document.getElementById("iz-top-vault-pill");
      if (!pill) {
        pill = document.createElement("button");
        pill.id = "iz-top-vault-pill";
        pill.style.cssText = "padding:6px 12px;background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:99px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;";
        pill.onclick = () => this.toggle();
        settingsBtn.parentElement.insertBefore(pill, settingsBtn);
      }
      const isGHS = !window.ZAICediVault || ZAICediVault.sym() === "₵";
      const sym = isGHS ? "₵" : "$";
      const bal = window.ZAICediVault ? ZAICediVault.bal() : Number(localStorage.getItem(isGHS ? "izrai_vault_ghs" : "izrai_vault_usd") || 0);
      const isPaidOrFounder = bal > 0 || localStorage.getItem("izrai_owner_mode") === "1";
      pill.textContent = isPaidOrFounder ? "💰 Vault" : `💰 ${sym}${bal.toFixed(2)} +`;
    }
  }
};

window.addEventListener("DOMContentLoaded", () => setInterval(() => ZAIVaultSheet.syncHeaderPill(), 300));
