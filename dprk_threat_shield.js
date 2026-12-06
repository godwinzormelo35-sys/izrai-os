// ZAI-UNIFIED-001 (K=10) Anti-Phishing, Clone-Lock & Supply-Chain Threat Shield (v63)
window.ZAIThreatShield = {
  allowedHosts: ["godwinzormelo35-sys.github.io", "localhost", "127.0.0.1"],
  threatRx: /(zoom[-_.]?update|teams[-_.]?(fix|update)|meet[-_.]?codec|facestealer|airdrop[-_.]?claim|wallet[-_.]?connect[-_.]?verify|\.(?:exe|scr|bat|vbs|cmd|dmg|pkg|msi)(?:\?|$))/i,
  blockedCount: Number(localStorage.getItem("zai_threats_blocked") || 0),

  recordBlock(reason) {
    this.blockedCount++;
    localStorage.setItem("zai_threats_blocked", String(this.blockedCount));
    if (window.ZAI && window.ZAI.emit) window.ZAI.emit("THREAT_BLOCKED", { reason, count: this.blockedCount });
  },

  verifyOrigin() {
    const host = (window.location.hostname || "").toLowerCase();
    if (host && !this.allowedHosts.includes(host)) {
      this.recordBlock("UNAUTHORIZED_CLONE_DOMAIN:" + host);
      document.body.innerHTML = `<div style="min-height:100vh;background:#090d16;color:#f87171;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:24px;text-align:center;font-family:system-ui;">
        <h2 style="margin:0 0 10px 0;">🚨 SECURITY LOCK: UNAUTHORIZED DOMAIN</h2>
        <p style="color:#cbd5e1;font-size:13px;max-width:420px;">This is not the official <b>IZRAi 7-in-1 OS</b> domain. Keys and Vault access have been locked to prevent credential theft.</p>
      </div>`;
      return false;
    }
    return true;
  },

  scanText(txt) {
    if (!txt) return { safe: true };
    if (this.threatRx.test(txt)) {
      this.recordBlock("PHISHING_OR_MALWARE_PAYLOAD");
      return { safe: false, warning: "🚨 BLOCKED: Suspicious fake meeting update, executable payload, or phishing link detected!" };
    }
    return { safe: true };
  },

  guardDOM() {
    // Block unauthorized dynamic external scripts not from trusted CDNs
    const trustedCDNs = ["godwinzormelo35-sys.github.io", "js.paystack.co", "cdn.jsdelivr.net"];
    const obs = new MutationObserver(muts => {
      muts.forEach(m => m.addedNodes.forEach(n => {
        if (n.tagName === "SCRIPT" && n.src) {
          try {
            const u = new URL(n.src);
            if (!trustedCDNs.includes(u.hostname)) {
              n.remove();
              this.recordBlock("UNTRUSTED_SCRIPT_INJECTION:" + u.hostname);
            }
          } catch {}
        }
      }));
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  },

  init() {
    if (!this.verifyOrigin()) return;
    this.guardDOM();
    // Hook into ZAI.saveItems to scan any incoming/outgoing message or post before saving
    if (window.ZAI && window.ZAI.saveItems) {
      const origSave = window.ZAI.saveItems.bind(window.ZAI);
      window.ZAI.saveItems = (core, items) => {
        const cleaned = (items || []).map(it => {
          const check = this.scanText((it.text || "") + " " + (it.title || ""));
          if (!check.safe) return { ...it, text: check.warning, blocked: true };
          return it;
        });
        return origSave(core, cleaned);
      };
    }
  }
};

window.addEventListener("DOMContentLoaded", () => ZAIThreatShield.init());
