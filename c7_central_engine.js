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
    "c7_suite_core.js",
    "c7_doc_export.js",
    "c7_media_tools.js",
    "c7_global_translator.js"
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
      zai: window.zai || null,
      modules: ORDERED.slice()
    };
  }

  function loadNext(idx) {
    if (idx >= ORDERED.length) {
      refreshRegistry();
      return;
    }
    var name = ORDERED[idx];
    if (alreadyIncluded(name)) {
      loadNext(idx + 1);
      return;
    }
    var sc = document.createElement("script");
    sc.src = prefix + name;
    sc.async = false;
    sc.onload = function () { loadNext(idx + 1); };
    sc.onerror = function () { loadNext(idx + 1); };
    (document.body || document.head || document.documentElement).appendChild(sc);
  }

  refreshRegistry();
  loadNext(0);
})();
