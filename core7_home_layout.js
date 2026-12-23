(function () {
  if (!document.getElementById("core7-dedup-style")) {
    var st = document.createElement("style");
    st.id = "core7-dedup-style";
    st.textContent =
      '[data-core7-dup="1"] { display: none !important; visibility: hidden !important; }' +
      '[data-core7-home-card="1"] { display: flex !important; flex-direction: column !important; align-items: stretch !important; gap: 10px !important; width: 100% !important; max-width: 100% !important; }' +
      '[data-core7-home-btns="1"] { display: flex !important; flex-wrap: wrap !important; gap: 6px !important; width: 100% !important; max-width: 100% !important; }' +
      '[data-core7-home-btns="1"] > button:not([data-core7-dup="1"]), [data-core7-home-btns="1"] > a:not([data-core7-dup="1"]) { flex: 1 1 calc(50% - 6px) !important; min-width: 0 !important; max-width: 100% !important; text-align: center !important; }';
    document.head.appendChild(st);
  }

  function norm(s) {
    return (s || "").replace(/[^\x20-\x7E]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function fixHome() {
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
            break;
          }
          cur = cur.parentElement;
        }
      }
    }
  }

  function boot() {
    fixHome();
    var timer = null;
    var mo = new MutationObserver(function () {
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        fixHome();
      }, 200);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
