// ZAI-DEV-VAULT-8 Unified Runtime Wiring Bridge (K=10, v47)
window.ZAIDevBridge = {
  get(slotKey) {
    return (localStorage.getItem(slotKey) || "").trim();
  },
  applyAll() {
    // 1. Wire Slot 03 (Paystack Public Key) into Cedi Vault input if present
    const pk = this.get("izrai_paystack_pk");
    if (pk) {
      ["iz-vk-paystack", "iz-v-paystack"].forEach(id => {
        const el = document.getElementById(id);
        if (el && !el.value) el.value = pk;
      });
    }
    // 2. Wire Slots 01 & 02 (Groq & Gemini) into legacy Vault inputs if present
    const gq = this.get("izrai_groq_key"), gm = this.get("izrai_gemini_key");
    if (gq) ["iz-vk-groq", "iz-v-groq"].forEach(id => { const el = document.getElementById(id); if (el && !el.value) el.value = gq; });
    if (gm) ["iz-vk-gemini", "iz-v-gemini"].forEach(id => { const el = document.getElementById(id); if (el && !el.value) el.value = gm; });

    // 3. Emit Star-Hub wiring status
    if (window.ZAI && window.ZAI.emit) {
      window.ZAI.emit("DEV_VAULT_SYNCED", {
        r2: !!this.get("izrai_r2_url"),
        sms: !!this.get("izrai_sms_key"),
        sb: !!(this.get("izrai_sb_url") && this.get("izrai_sb_key")),
        api: !!this.get("izrai_fastapi_url")
      });
    }
  },
  resolveMediaUrl(itemId, fallbackName) {
    const r2 = this.get("izrai_r2_url").replace(/\/$/, "");
    return r2 ? `${r2}/${itemId}_${encodeURIComponent(fallbackName || "media.mp4")}` : null;
  }
};

window.addEventListener("DOMContentLoaded", () => {
  ZAIDevBridge.applyAll();
  setTimeout(() => ZAIDevBridge.applyAll(), 800);
});
