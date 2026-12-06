// IZRAi Top Header Vault Pill & Slide-Up Checkout Sheet (K=10, v59)
window.ZAIVaultSheet = {
  open: false,
  toggle(force) {
    this.open = typeof force === "boolean" ? force : !this.open;
    const card = document.getElementById("iz-cedi-checkout-card");

    const oldBarPill = document.querySelector("#iz-rt-telemetry-bar #iz-top-vault-pill");
    if (oldBarPill) oldBarPill.remove();

    const backdrop = document.getElementById("iz-vault-backdrop");
    if (!card) return;
    if (this.open) {
      if (backdrop) backdrop.style.display = "block";
      card.style.cssText = "display:block !important;position:fixed !important;left:10px !important;right:10px !important;bottom:72px !important;max-width:660px !important;margin:0 auto !important;z-index:9999 !important;box-shadow:0 20px 50px rgba(0,0,0,0.85) !important;border:1px solid #10b981 !important;background:#0f172a !important;border-radius:14px !important;padding:12px !important;";
      const drawer = document.getElementById("iz-vault-drawer");
      if (drawer) drawer.style.display = "block";
    } else {
      if (backdrop) backdrop.style.display = "none";
      card.style.setProperty("display", "none", "important");
    }
  },
  syncPill() {
    const bar = document.getElementById("iz-rt-telemetry-bar");
    const card = document.getElementById("iz-cedi-checkout-card");

    const oldBarPill = document.querySelector("#iz-rt-telemetry-bar #iz-top-vault-pill");
    if (oldBarPill) oldBarPill.remove();

    if (!bar || !card) return;

    // 1. Move Vault card into floating sheet mode (hidden from bottom flow until tapped)
    if (!card.dataset.sheetInit) {
      card.dataset.sheetInit = "1";
      card.style.setProperty("display", "none", "important");
      const bd = document.createElement("div");
      bd.id = "iz-vault-backdrop";
      bd.style.cssText = "display:none;position:fixed;inset:0;background:rgba(2,6,23,0.75);z-index:9998;";
      bd.onclick = () => this.toggle(false);
      document.body.appendChild(bd);

      const closeBtn = document.createElement("button");
      closeBtn.textContent = "✕ Close";
      closeBtn.style.cssText = "width:100%;min-height:36px;margin-top:8px;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;font-size:11px;font-weight:800;";
      closeBtn.onclick = () => this.toggle(false);
      card.appendChild(closeBtn);
    }

    // 2. Add/update Top Vault Balance Pill inside the top bar
    let pill = document.getElementById("iz-top-vault-pill");
    if (!pill) {
      pill = document.createElement("button");
      pill.id = "iz-top-vault-pill";
      pill.style.cssText = "padding:3px 8px;background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:99px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;";
      pill.onclick = () => this.toggle();
      bar.appendChild(pill);
    }
    const sym = window.ZAICediVault ? ZAICediVault.sym() : "₵";
    const bal = window.ZAICediVault ? ZAICediVault.bal().toFixed(2) : "0.00";
    pill.textContent = `💰 ${sym}${bal} +`;
  }
};

window.addEventListener("DOMContentLoaded", () => {
  setInterval(() => ZAIVaultSheet.syncPill(), 700);
});
