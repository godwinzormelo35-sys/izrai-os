(function () {
  function lockGlobals() {
    ["ZML_CODATA_2022", "missionCastTV", "stationVisitorHall"].forEach(function (name) {
      if (window[name] && typeof window[name] === "object") {
        try {
          Object.freeze(window[name]);
        } catch (_) {}
        try {
          Object.defineProperty(window, name, {
            value: window[name],
            writable: false,
            configurable: false
          });
        } catch (_) {}
      }
    });
  }

  function ensurePolling() {
    var view = document.documentElement.getAttribute("data-core7-view") || "";
    if (/space|mission/i.test(view) && window.stationVisitorHall && typeof window.stationVisitorHall.poll === "function") {
      window.stationVisitorHall.poll();
    }
  }

  lockGlobals();
  document.addEventListener("DOMContentLoaded", lockGlobals);
  window.addEventListener("load", lockGlobals);
  setInterval(ensurePolling, 60000);
})();
