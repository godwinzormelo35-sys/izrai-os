(function () {
  "use strict";

  var startPerf = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
  var timerId = null;
  var lastTickPerf = startPerf;

  var state = {
    ticks: 0,
    uptimeSec: 0,
    tickDriftMs: 0,
    online: typeof navigator !== "undefined" ? Boolean(navigator.onLine) : true,
    freeWeek: false,
    adminContext: false,
    shellCacheEntries: 0,
    assetCacheEntries: 0,
    searchRuns: 0,
    lastSearchMs: 0,
    updatedAtIso: new Date().toISOString()
  };

  function nowMs() {
    return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
  }

  function recordSearch(durationMs) {
    state.searchRuns += 1;
    state.lastSearchMs = Number(Math.max(0, Number(durationMs || 0)).toFixed(2));
  }

  async function sampleOnce() {
    var t = nowMs();
    var expected = state.ticks === 0 ? t : lastTickPerf + 1000;
    state.tickDriftMs = Number(Math.max(0, t - expected).toFixed(1));
    lastTickPerf = t;
    state.ticks += 1;
    state.uptimeSec = Math.floor((t - startPerf) / 1000);
    state.online = typeof navigator !== "undefined" ? Boolean(navigator.onLine) : true;
    state.updatedAtIso = new Date().toISOString();

    if (window.zmlFreeTour) {
      state.adminContext = typeof window.zmlFreeTour.isAdminContext === "function"
        ? Boolean(window.zmlFreeTour.isAdminContext())
        : false;
      state.freeWeek = typeof window.zmlFreeTour.isFreeWeek === "function"
        ? Boolean(window.zmlFreeTour.isFreeWeek())
        : false;
    }

    if (window.zmlCacheBridge && typeof window.zmlCacheBridge.stats === "function" && state.ticks % 5 === 1) {
      try {
        var cs = await window.zmlCacheBridge.stats();
        state.shellCacheEntries = Number(cs.shellEntries || 0);
        state.assetCacheEntries = Number(cs.assetEntries || 0);
      } catch (_) {}
    }

    renderPanel();
    return Object.assign({}, state);
  }

  function startTimer() {
    if (timerId !== null) return;
    lastTickPerf = nowMs();
    timerId = setInterval(function () {
      if (typeof document !== "undefined" && document.hidden) return;
      sampleOnce();
    }, 1000);
  }

  function stopTimer() {
    if (timerId === null) return;
    clearInterval(timerId);
    timerId = null;
  }

  function formatUptime(sec) {
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return [h, m, s].map(function (n) { return String(n).padStart(2, "0"); }).join(":");
  }

  function renderPanel() {
    var body = document.getElementById("zmlMonitorBody");
    var pill = document.getElementById("zmlMonitorPill");
    if (pill) {
      pill.textContent = (state.online ? "● " : "○ ") + formatUptime(state.uptimeSec);
      pill.style.borderColor = state.online ? "#38bdf8" : "#f87171";
    }
    if (!body || body.style.display === "none") return;
    body.textContent =
      "Uptime        : " + formatUptime(state.uptimeSec) + " (" + state.ticks + " ticks)\n" +
      "Tick drift    : " + state.tickDriftMs + " ms\n" +
      "Network       : " + (state.online ? "online" : "offline") + "\n" +
      "Free week     : " + (state.adminContext ? "excluded (admin)" : state.freeWeek ? "active" : "ended") + "\n" +
      "SW caches     : shell=" + state.shellCacheEntries + " | assets=" + state.assetCacheEntries + "/60\n" +
      "RAM search    : " + state.searchRuns + " runs (last " + state.lastSearchMs + " ms)\n" +
      "Storage used  : 0 B (RAM only)";
  }

  function mount() {
    if (typeof document === "undefined" || !document.body || document.getElementById("zmlMonitorPill")) return;

    var pill = document.createElement("button");
    pill.id = "zmlMonitorPill";
    pill.type = "button";
    pill.setAttribute("aria-label", "Toggle Dynamic Real-Time Monitor");
    pill.style.cssText =
      "position:fixed;left:14px;bottom:calc(50px + env(safe-area-inset-bottom, 0px));z-index:9999;" +
      "min-height:32px;padding:0 10px;border-radius:999px;border:1px solid #38bdf8;" +
      "background:#0f172a;color:#e0f2fe;font:700 11.5px/1 monospace;" +
      "box-shadow:0 4px 14px rgba(2,6,23,0.45);cursor:pointer;";

    var panel = document.createElement("pre");
    panel.id = "zmlMonitorBody";
    panel.style.cssText =
      "display:none;position:fixed;left:14px;bottom:calc(144px + env(safe-area-inset-bottom, 0px));z-index:10000;" +
      "margin:0;padding:10px 12px;max-width:calc(100vw - 28px);border-radius:10px;" +
      "border:1px solid #38bdf8;background:rgba(2,6,23,0.95);color:#bae6fd;" +
      "font:11.5px/1.45 monospace;white-space:pre-wrap;box-shadow:0 8px 24px rgba(0,0,0,0.55);";

    pill.addEventListener("click", function () {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
      renderPanel();
    });

    document.body.appendChild(pill);
    document.body.appendChild(panel);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) sampleOnce();
    });

    sampleOnce();
    startTimer();
  }

  window.zmlDynamicMonitor = {
    getSnapshot: function () { return Object.assign({}, state); },
    sampleOnce: sampleOnce,
    recordSearch: recordSearch,
    startTimer: startTimer,
    stopTimer: stopTimer
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mount);
    } else {
      mount();
    }
  }
})();
