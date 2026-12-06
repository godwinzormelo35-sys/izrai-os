// ZAI-SHIELD-001 Anti-Tamper & Self-Healing Resilience Blocker (Loop-Safe)
(function() {
  const MIRROR_KEYS = ["izrai_owner_mode", "izrai_single_phone_id", "izrai_founder_hash"];

  function syncResilientState() {
    MIRROR_KEYS.forEach(k => {
      const lsVal = localStorage.getItem(k);
      const ckMatch = document.cookie.match(new RegExp("(?:^|; )" + k + "=([^;]*)"));
      const ckVal = ckMatch ? decodeURIComponent(ckMatch[1]) : null;
      if (lsVal && !ckVal) {
        document.cookie = `${k}=${encodeURIComponent(lsVal)}; path=/; max-age=31536000; SameSite=Strict`;
      } else if (!lsVal && ckVal) {
        localStorage.setItem(k, ckVal);
      }
    });
    if (localStorage.getItem("izrai_owner_mode") === "true") {
      document.cookie = "izrai_founder=1; path=/; max-age=31536000; SameSite=Strict";
    }
  }
  syncResilientState();
  setInterval(syncResilientState, 3000);

  window.addEventListener("DOMContentLoaded", () => {
    ["isIZRAiFounder", "ZAIDeviceGate", "ZAICediVault", "ZAI"].forEach(fn => {
      if (window[fn]) {
        try { Object.defineProperty(window, fn, { value: window[fn], writable: false, configurable: false }); } catch {}
      }
    });

    // Safe Self-Healing Observer (Re-mounts UI without reload loops)
    let healTimer = null;
    const healer = new MutationObserver(() => {
      clearTimeout(healTimer);
      healTimer = setTimeout(() => {
        if (!document.getElementById("iz-cedi-checkout-card") && window.ZAICediVault) {
          window.ZAICediVault.renderCard();
        }
        if (!document.getElementById("iz-active-core-wrapper") && window.ZAI) {
          const w = document.createElement("div");
          w.id = "iz-active-core-wrapper";
          w.style.cssText = "max-width:960px;margin:10px auto;padding:12px;background:#111827;border:1px solid #1f2937;border-radius:12px;";
          w.innerHTML = `<div id="iz-active-core-header"></div><div id="iz-core-workspace-slot" style="margin-top:8px;"></div>`;
          document.body.insertBefore(w, document.body.children[1] || document.body.firstChild);
          window.ZAI.switchCore(window.ZAI.activeCore || "pulse");
        }
      }, 600);
    });
    healer.observe(document.body, { childList: true });
  });
})();
