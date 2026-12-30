(function () {
  if (window._c7CentralEngineLoaded) return;
  window._c7CentralEngineLoaded = true;

  var RHO_REF_G_PER_L = 1000.0;
  var V_REF_L = 1.0;

  if (!window.c7EngineConst) {
    window.c7EngineConst = {
      rhoRefGPerL: RHO_REF_G_PER_L,
      volumeL: V_REF_L,
      massFromSg: function (sg) {
        return (Number(sg) || 1.0) * (RHO_REF_G_PER_L / V_REF_L) * V_REF_L;
      }
    };
  }

  var me = document.getElementById("c7CentralEngineTag");
  var srcAttr = me ? (me.getAttribute("src") || "") : "";
  var prefix = srcAttr.replace(/c7_central_engine\.js.*$/, "");

  var ORDERED = [
    "c7_camera_engine_const.js",
    "cache_engine_7.js",
    "c7_suite_core.js?v=cleanhome1",
    "c7_doc_export.js?v=softwords1",
    "c7_media_tools.js?v=softwords1",
    "c7_global_translator.js?v=softwords1",
    "zai_only.js",
    "search_only.js",
    "core7_search_u10_engine.js"
  ];

  function alreadyIncluded(name) {
    var tags = document.getElementsByTagName("script");
    for (var i = 0; i < tags.length; i++) {
      var s = tags[i].getAttribute("src") || "";
      if (s.indexOf(name) !== -1) return true;
    }
    return false;
  }

  function refreshRegistry() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || RHO_REF_G_PER_L;
    var k = (ec && typeof ec.massFromSg === "function") ? (ec.massFromSg(1.0) / rho) : 1.0;
    window.c7Central = {
      k: Math.max(0.5, Math.min(2.0, Number(k) || 1.0)),
      engineConst: ec,
      cache: window.c7GlobalCache || null,
      bus: window.c7SuiteBus || null,
      docs: window.c7DocExport || null,
      media: window.c7MediaTools || null,
      get zai() { return window.zai || null; },
      search: Object.assign(window.zmlSearch || {}, { runCanonical: window.zmlRunU10CanonicalSearch || null, execute: window.u10Execute || null }),
      modules: ORDERED.slice()
    };
  }

  function loadAllParallelOrdered() {
    var host = document.body || document.head || document.documentElement;
    var missing = [];
    for (var i = 0; i < ORDERED.length; i++) {
      if (!alreadyIncluded(ORDERED[i])) missing.push(ORDERED[i]);
    }
    if (!missing.length) {
      refreshRegistry();
      return;
    }
    var pending = missing.length;
    function doneOne() {
      pending -= 1;
      if (pending <= 0) refreshRegistry();
    }
    for (var j = 0; j < missing.length; j++) {
      var sc = document.createElement("script");
      sc.src = prefix + missing[j];
      sc.async = false;
      sc.onload = doneOne;
      sc.onerror = doneOne;
      host.appendChild(sc);
    }
  }

  refreshRegistry();
  loadAllParallelOrdered();
})();
