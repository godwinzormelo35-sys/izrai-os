(function () {
  var KEY = "c7_vis_mode_v1";
  var MODES = ["auto", "dark", "light", "high"];

  function readMode() {
    try {
      var m = localStorage.getItem(KEY);
      return MODES.indexOf(m) !== -1 ? m : "auto";
    } catch (_) {
      return "auto";
    }
  }

  function applyMode(mode) {
    var next = MODES.indexOf(mode) !== -1 ? mode : "auto";
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.setAttribute("data-c7-vis", next);
    }
    try { localStorage.setItem(KEY, next); } catch (_) {}
    if (typeof window !== "undefined" && typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") {
      window.dispatchEvent(new CustomEvent("core7:visibility", {
        detail: { mode: next, hidden: !!(typeof document !== "undefined" && document.hidden) }
      }));
    }
    return next;
  }

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", function () {
      applyMode(readMode());
    });
  }

  window.CORE7_VISIBILITY = {
    modes: MODES.slice(),
    get: readMode,
    set: applyMode,
    cycle: function () {
      var cur = readMode();
      return applyMode(MODES[(MODES.indexOf(cur) + 1) % MODES.length]);
    },
    isHidden: function () {
      return !!(typeof document !== "undefined" && document.hidden);
    }
  };

  applyMode(readMode());
})();
