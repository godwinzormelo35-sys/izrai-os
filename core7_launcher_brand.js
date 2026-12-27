/* c7-bury-three-bars-v2 */
(function () {
  var BURIED_IDS = ["c7Top3Bar", "c7HomepageAccessCard", "c7AuthTopBar", "c7CoreScreensGrid"];

  function injectCss() {
    var st = document.getElementById("c7BuryBarsCss") || document.createElement("style");
    st.id = "c7BuryBarsCss";
    st.textContent =
      "#c7Top3Bar,#c7HomepageAccessCard,#c7AuthTopBar,#c7CoreScreensGrid,.c7-t3-row,.c7-buried-permanently{" +
      "display:none !important;visibility:hidden !important;" +
      "height:0 !important;max-height:0 !important;min-height:0 !important;" +
      "margin:0 !important;padding:0 !important;border:0 !important;" +
      "overflow:hidden !important;pointer-events:none !important;}";
    (document.head || document.documentElement).appendChild(st);
  }

  function bury() {
    injectCss();
    BURIED_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });
    document.querySelectorAll(".c7-t3-row").forEach(function (el) {
      el.remove();
    });
  }

  bury();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bury);
  }
  window.addEventListener("load", bury);
  if (typeof MutationObserver === "function") {
    new MutationObserver(bury).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
