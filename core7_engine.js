(function () {
  var CODATA_2022 = Object.freeze({
    c: 299792458,
    h: 6.62607015e-34,
    e: 1.602176634e-19,
    k_B: 1.380649e-23,
    N_A: 6.02214076e23
  });

  function screenId() {
    var attr = document.documentElement.getAttribute("data-c7-screen");
    if (attr) return attr;
    var leaf = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/i, "");
    return leaf || "index";
  }

  function enforceInputs() {
    document.querySelectorAll('input[type="file"]').forEach(function (inp) {
      inp.setAttribute("accept", "*/*");
      inp.setAttribute("multiple", "multiple");
      inp.removeAttribute("capture");
    });
  }

  function status() {
    return {
      screen: screenId(),
      codata: CODATA_2022,
      i18n: Boolean(window.CORE7_I18N),
      zai: Boolean(window.ZAI_PRO),
      postPipe: Boolean(window.CORE7_POST),
      direct: Boolean(window.DIRECT_PRO),
      zums: Boolean(window.ZML_CACHE_ENGINE || window.ZORMELO_SEALED_FORMULA),
      gmt: new Date().toISOString().replace("T", " ").slice(0, 19) + " GMT"
    };
  }

  async function publish(opts) {
    var o = opts || {};
    var id = screenId();
    if (window.CORE7_POST && typeof window.CORE7_POST.buildPost === "function") {
      var rec = await window.CORE7_POST.buildPost({
        screen: id + ".html",
        text: o.text || "",
        files: o.files || []
      });
      return window.CORE7_POST.savePost(rec);
    }
    return {
      stored: false,
      record: {
        screen: id + ".html",
        text: String(o.text || "").trim(),
        createdAt: new Date().toISOString()
      }
    };
  }

  function boot() {
    var id = screenId();
    document.documentElement.setAttribute("data-c7-screen", id);
    window.C7_SCREEN_ID = id;
    window.C7_CODATA_2022 = CODATA_2022;
    enforceInputs();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.CORE7_ENGINE = Object.freeze({
    CODATA_2022: CODATA_2022,
    screenId: screenId,
    enforceInputs: enforceInputs,
    publish: publish,
    status: status
  });
})();
