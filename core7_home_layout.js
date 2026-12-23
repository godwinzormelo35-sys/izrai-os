(function () {
  if (!document.getElementById("core7-dedup-style")) {
    var st = document.createElement("style");
    st.id = "core7-dedup-style";
    st.textContent = '[data-core7-dup="1"] { display: none !important; visibility: hidden !important; }';
    document.head.appendChild(st);
  }

  function norm(s) {
    return (s || "").replace(/[^\x20-\x7E]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function dedupSignOut() {
    var btns = document.querySelectorAll("button, a");
    var seen = 0;
    for (var i = 0; i < btns.length; i++) {
      if (norm(btns[i].textContent) === "sign out") {
        seen++;
        if (seen > 1) {
          btns[i].setAttribute("data-core7-dup", "1");
        }
      }
    }
  }

  function boot() {
    dedupSignOut();
    var timer = null;
    var mo = new MutationObserver(function () {
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        dedupSignOut();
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
