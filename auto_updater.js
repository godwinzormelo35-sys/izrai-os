// IZRAi 7-in-1 OS — Continuous & 5-Month (150-Day) Auto-Update Engine
window.ZAIAutoUpdater = {
  FIVE_MONTHS_MS: 150 * 24 * 60 * 60 * 1000, // 5 months in milliseconds
  async checkAndSync() {
    const now = Date.now();
    const lastSync = parseInt(localStorage.getItem("izrai_last_build_sync") || "0", 10);
    const cycleDue = !lastSync || (now - lastSync) >= this.FIVE_MONTHS_MS;

    try {
      // 1. Trigger Service Worker background update check
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) await reg.update();
      }

      // 2. Every 5 months (or on major version shift), purge stale code caches safely
      if (cycleDue && "caches" in window) {
        const keys = await caches.keys();
        for (const k of keys) {
          if (!k.includes("v20")) await caches.delete(k);
        }
        localStorage.setItem("izrai_last_build_sync", String(now));
        this.notify("⚡ IZRAi OS 5-Month Core Refresh Complete (K=10)");
      } else if (!lastSync) {
        localStorage.setItem("izrai_last_build_sync", String(now));
      }
    } catch (e) {
      console.warn("[ZAI-AutoUpdate] Offline, deferred until β >= 0.5");
    }
  },
  notify(msg) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;top:64px;left:50%;transform:translateX(-50%);background:#022c22;color:#10b981;border:1px solid #10b981;padding:8px 14px;border-radius:99px;font-size:12px;font-weight:700;z-index:10000;box-shadow:0 4px 12px rgba(0,0,0,0.4);";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 4500);
  }
};

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => ZAIAutoUpdater.checkAndSync(), 2500);
  // Re-check every 12 hours while app stays open
  setInterval(() => ZAIAutoUpdater.checkAndSync(), 12 * 60 * 60 * 1000);
});

if("caches" in window){caches.keys().then(ks=>ks.forEach(k=>{if(k!=="izrai-k10-v95")caches.delete(k);}));}
