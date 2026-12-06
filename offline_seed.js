// ZAI-UNIFIED-001 (K=10) 100% Offline Readiness & Local Vault Seeder (v83)
window.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("izrai_offline_seeded_v83")) {
    const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const seeds = {
      pulse: [{ id: 101, act: "POST", author: "IZRAi OS", text: "Welcome to IZRAi 7-in-1 OS (K=10) — 100% Offline-Capable & Zero-Knowledge Ready across Ghana & Worldwide.", likes: 1, comments: [], time: t }],
      worlds: [{ id: 401, act: "WORLD_CAST", title: "North Tongu & Ghana Tech Channel", text: "Broadcasts, audio notes, and sharded K=10 updates work even with zero mobile data.", views: 1, time: t }],
      link: [{ id: 501, act: "AES_MSG", text: "🔐 End-to-End AES-256-GCM Encrypted Vault Ready (Offline & Online).", cipher: "ZAI-AES256-OFFLINE-READY", time: t }]
    };
    Object.entries(seeds).forEach(([core, arr]) => {
      const k = "zai_items_" + core;
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(arr));
    });
    localStorage.setItem("izrai_offline_seeded_v83", "1");
  }
});
