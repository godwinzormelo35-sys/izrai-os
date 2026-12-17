(function () {
  "use strict";
  const K = 10;

  window.zmlCalcSgGold = function () {
    const wAir = parseFloat((document.getElementById("zumsWair") || {}).value || "0");
    const wWat = parseFloat((document.getElementById("zumsWwat") || {}).value || "0");
    const out = document.getElementById("zumsSgResult");
    if (!out) return;
    if (wAir <= 0 || wAir <= wWat) {
      out.textContent = "Enter valid Weight in Air > Weight in Water (grams).";
      return;
    }
    const sg = wAir / (wAir - wWat);
    const karat = Math.min(24, Math.max(0, ((sg - 10.5) / (19.32 - 10.5)) * 24));
    const estUsd = (wAir * (karat / 24) * 85.5).toFixed(2);
    const estGhs = (parseFloat(estUsd) * 15.2).toFixed(2);
    out.innerHTML = `<b style="color:#fbbf24;">S.G. = ${sg.toFixed(2)} g/cm³</b> • Est. Purity: <b>${karat.toFixed(1)}K</b><br>Est. Value: <b style="color:#34d399;">$${estUsd} USD (GHS ${estGhs})</b> • K=${K}`;
  };

  window.zmlStartUniverseTour = function (tier) {
    const log = document.getElementById("zumsTourDisplay");
    const script = tier === "VIP"
      ? "VIP Infinite Tour Active: From Lake Volta and South Dayi across Earth's magnetosphere to the Orion Nebula and Andromeda Galaxy, governed by Constant K = 10 and 7(6.85 + 3.15) = 70."
      : "Free Discovery Tour: Welcome to Accra and the Volta Basin, Ghana — exploring Earth sciences, clean energy, and universal discovery at 0B Server Disk.";
    if (log) log.textContent = "🎙️ " + script;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(script);
      u.lang = "en-GH";
      window.speechSynthesis.speak(u);
    }
    if (tier === "VIP" && typeof window.zmlSearchCheckout === "function") {
      window.zmlSearchCheckout("VIP");
    }
  };

  window.renderZumsStandalone = function () {
    const scr = document.getElementById("activeScreen");
    if (!scr) return;
    scr.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div>
          <b style="font-size:15px;color:#fbbf24;">⚡ ZUMS • Universal Multi-Synthesis</b>
          <div style="font-size:9.5px;color:#38bdf8;">Tours, Financial Valuation &amp; Real-Time Discovery • K=${K} • 0B Disk</div>
        </div>
        <button type="button" onclick="if(window.goHome)window.goHome();else location.reload();" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:800;">◀ Back</button>
      </div>

      <!-- 1. Infinite Universe & Ghana Heritage Tours -->
      <div style="background:#090d16;border:1.5px solid #38bdf8;border-radius:11px;padding:10px;margin-bottom:8px;">
        <div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin-bottom:4px;">🌍 INFINITE UNIVERSE &amp; VOLTA HERITAGE TOURS</div>
        <div id="zumsTourDisplay" style="font-size:11px;color:#e2e8f0;background:#020617;border:1px solid #1e293b;border-radius:7px;padding:7px;margin-bottom:6px;">Select a guided voice-narrated tour below (Ghana &amp; Deep Cosmos).</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <button type="button" onclick="window.zmlStartUniverseTour('FREE')" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:8px;font-size:10.5px;font-weight:900;">🎧 Free Voice Tour ($0)</button>
          <button type="button" onclick="window.zmlStartUniverseTour('VIP')" style="background:#eab308;color:#0f172a;border:none;border-radius:8px;padding:8px;font-size:10.5px;font-weight:900;">👑 VIP Universe Tour ($5 / GHS 50)</button>
        </div>
      </div>

      <!-- 2. Financial & Specific Gravity (S.G.) Mineral Assay Desk -->
      <div style="background:#090d16;border:1.5px solid #eab308;border-radius:11px;padding:10px;margin-bottom:8px;">
        <div style="font-size:11.5px;font-weight:900;color:#fbbf24;margin-bottom:4px;">💰 FINANCIAL &amp; SPECIFIC GRAVITY (S.G.) MINERAL ASSAY</div>
        <div style="display:grid;grid-template-columns:1fr 1fr auto;gap:5px;margin-bottom:6px;">
          <input id="zumsWair" type="number" step="0.01" placeholder="Air Wt (g)" style="background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11px;">
          <input id="zumsWwat" type="number" step="0.01" placeholder="Water Wt (g)" style="background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11px;">
          <button type="button" onclick="window.zmlCalcSgGold()" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:6px 10px;font-size:10.5px;font-weight:800;">Assay S.G.</button>
        </div>
        <div id="zumsSgResult" style="font-size:11px;color:#94a3b8;margin-bottom:6px;">Non-destructive hydrostatic density &amp; GHS/USD valuation (Accra Standard).</div>
        <button type="button" onclick="if(window.zmlSearchCheckout)window.zmlSearchCheckout('MINING')" style="width:100%;background:#1e1b4b;color:#fbbf24;border:1px solid #eab308;border-radius:8px;padding:8px;font-size:10.5px;font-weight:900;">💎 Unlock Commercial Mining Suite ($1,000 / GHS 15,000)</button>
      </div>

      <!-- 3. Direct Bridge to K=10 Structured Synthesis -->
      <button type="button" onclick="if(window.openScreen)window.openScreen('search')" style="width:100%;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;border-radius:9px;padding:9px;font-size:11px;font-weight:800;">🔍 Open 10-Point Structured Synthesis &amp; STEM Stream →</button>
    `;
  };

  // Mount standalone ZUMS card on Home Screen & intercept openScreen('zums')
  const origOpen = window.openScreen;
  if (typeof origOpen === "function") {
    window.openScreen = function (k) {
      if (k === "zums") {
        const home = document.getElementById("homeScreen");
        const act = document.getElementById("activeScreen");
        if (home) home.style.display = "none";
        if (act) { act.style.display = "block"; window.renderZumsStandalone(); }
        return;
      }
      return origOpen.apply(this, arguments);
    };
  }

  setInterval(function () {
    const home = document.getElementById("homeScreen");
    if (!home || home.style.display === "none" || document.getElementById("zmlStandaloneZumsTile")) return;
    const tile = document.createElement("div");
    tile.id = "zmlStandaloneZumsTile";
    tile.onclick = function () { if (window.openScreen) window.openScreen("zums"); };
    tile.style.cssText = "grid-column:1/-1;background:linear-gradient(135deg,#090d16,#1e1b4b);border:1.5px solid #eab308;border-radius:12px;padding:11px 12px;margin:6px 0;cursor:pointer;display:flex;justify-content:space-between;align-items:center;";
    tile.innerHTML = `<div><div style="font-size:13px;font-weight:900;color:#fbbf24;">⚡ ZUMS • Tours, Mineral Assay &amp; Discovery</div><div style="font-size:10px;color:#38bdf8;">Infinite Universe Tours ($0/$5) • S.G. Gold Valuation ($1,000) • K=10</div></div><span style="background:#eab308;color:#0f172a;border-radius:7px;padding:5px 9px;font-size:10.5px;font-weight:900;">Launch</span>`;
    home.prepend(tile);
  }, 500);
})();
