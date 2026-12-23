(function () {
  if (!document.getElementById("core7-home-style")) {
    var st = document.createElement("style");
    st.id = "core7-home-style";
    st.textContent =
      '[data-core7-dup="1"] { display: none !important; visibility: hidden !important; }' +
      '[data-core7-home-card="1"] { display: flex !important; flex-direction: column !important; align-items: stretch !important; gap: 10px !important; width: 100% !important; max-width: 100% !important; }' +
      '[data-core7-home-btns="1"] { display: flex !important; flex-wrap: wrap !important; gap: 8px !important; width: 100% !important; max-width: 100% !important; }' +
      '[data-core7-home-btns="1"] > button:not([data-core7-dup="1"]), [data-core7-home-btns="1"] > a:not([data-core7-dup="1"]) { flex: 1 1 calc(50% - 8px) !important; min-width: 0 !important; min-height: 44px !important; max-width: 100% !important; text-align: center !important; }' +
      '[data-core7-mode-bar="1"] { display: flex !important; flex-wrap: nowrap !important; overflow-x: auto !important; gap: 6px !important; max-width: 100% !important; padding-bottom: 2px !important; -webkit-overflow-scrolling: touch !important; }' +
      '[data-core7-mode-bar="1"] > button, [data-core7-mode-bar="1"] > a { flex: 0 0 auto !important; min-height: 44px !important; padding: 0 12px !important; }';
    document.head.appendChild(st);
  }

  function norm(s) {
    return (s || "").replace(/[^\x20-\x7E]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function applyHomeLayout() {
    var stale = document.querySelectorAll("#core7IsoReport, #core7FitReport");
    for (var s = 0; s < stale.length; s++) stale[s].remove();

    var btns = document.querySelectorAll("button, a");
    var seenSignOut = 0;
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var label = norm(b.textContent);

      if (label === "sign out") {
        seenSignOut++;
        if (seenSignOut > 1) b.setAttribute("data-core7-dup", "1");
      }

      if (/^(sign in|sign out|vault|install)$/.test(label) && b.parentElement) {
        b.parentElement.setAttribute("data-core7-home-btns", "1");
        var cur = b.parentElement.parentElement;
        for (var d = 0; d < 3 && cur && cur !== document.body; d++) {
          var txt = cur.textContent || "";
          if (txt.indexOf("0B Disk") !== -1 && txt.length < 400) {
            cur.setAttribute("data-core7-home-card", "1");
            if (!cur.hasAttribute("role")) cur.setAttribute("role", "banner");
            break;
          }
          cur = cur.parentElement;
        }
      }

      if (/^(core7|admin|blind|deaf)$/.test(label) && b.parentElement) {
        var bar = b.parentElement;
        bar.setAttribute("data-core7-mode-bar", "1");
        if (!bar.hasAttribute("role")) {
          bar.setAttribute("role", "navigation");
          bar.setAttribute("aria-label", "Core7 modes");
        }
      }
    }

    var zums = document.querySelectorAll("section, div");
    for (var z = 0; z < zums.length; z++) {
      var el = zums[z];
      if ((el.textContent || "").indexOf("ZorMeLo Universal Mass Spectrometer") !== -1 && el.parentElement && el.parentElement !== document.body) {
        if (!el.parentElement.hasAttribute("role")) el.parentElement.setAttribute("role", "main");
        break;
      }
    }
  }

  function boot() {
    applyHomeLayout();
    var timer = null;
    var mo = new MutationObserver(function () {
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        applyHomeLayout();
      }, 250);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
