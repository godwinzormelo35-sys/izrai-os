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
    "c7_access_news.js",
    "c7_ai_gateway.js",
    "c7_sci_calc.js",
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
      get accessNews() { return window.c7AccessNews || null; },
      get aiGateway() { return window.c7AiGateway || null; },
      get sciCalc() { return window.c7SciCalc || null; },
      synthesize10: function (query, toLang, vars) {
        var q = String(query || "").trim();
        var ec = window.c7EngineConst;
        var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
        var k = (ec && typeof ec.massFromSg === "function")
          ? Math.max(0.5, Math.min(2.0, Number(ec.massFromSg(1.0) / rho) || 1.0))
          : 1.0;
        var K = Math.max(1, Math.min(10, Math.round(10 * k)));
        var gate = window.SEARCH_GATE || { Z_UC: 0.497, SPLIT: 0.275, K: K };
        var z = window.zai || null;
        var domains = (z && Array.isArray(z.domains)) ? z.domains : [];
        var lang = toLang || "ee";
        var translated = (z && typeof z.translate === "function")
          ? z.translate(q, "en", lang)
          : q;
        var utc = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
        var mathOut = "";
        if (q && window.c7SciCalc && typeof window.c7SciCalc.solveVoice === "function") {
          try {
            var mv = window.c7SciCalc.solveVoice(q, vars || null);
            if (mv && typeof mv.value === "number") mathOut = mv.expr + " = " + mv.value;
          } catch (_) {}
        }
        var allPoints = [
          { n: 1, slot: "D1", key: "Core Definition", value: q || "(empty)" },
          { n: 2, slot: "D2", key: "Mechanism", value: "k=" + k.toFixed(2) + ", K=" + K },
          { n: 3, slot: "D3", key: "Deployment", value: domains.length + " ZAi domain(s)" },
          { n: 4, slot: "D4", key: "Operational Method", value: "Z_UC=" + gate.Z_UC + ", SPLIT=" + gate.SPLIT },
          { n: 5, slot: "D5", key: "Signal Flow", value: lang + " -> " + (translated || q || "(none)") },
          { n: 6, slot: "D6", key: "Use Cases", value: mathOut || (window.zmlSearch ? "zmlSearch ready" : "zmlSearch missing") },
          { n: 7, slot: "D7", key: "Attribution", value: typeof window.u10Execute === "function" ? "u10Execute ready" : "u10Execute missing" },
          { n: 8, slot: "D8", key: "Chronology", value: utc },
          { n: 9, slot: "D9", key: "Systemic Impact", value: "pass=1 (no recursion), cache=" + (window.c7GlobalCache ? "ready" : "missing") },
          { n: 10, slot: "D10", key: "Executive Synthesis", value: (q || "(empty)") + " [" + K + "/10]" }
        ].slice(0, K).map(function (pt) { return Object.freeze(pt); });
        return Object.freeze({
          query: q,
          pass: 1,
          k: k,
          kConstant: K,
          translated: translated,
          points: Object.freeze(allPoints)
        });
      },
      compose: function (query, toLang, vars) {
        return window.c7Central.synthesize10(query, toLang, vars);
      },
      search: Object.assign(window.zmlSearch || {}, { runCanonical: window.zmlRunU10CanonicalSearch || null, execute: window.u10Execute || null }),
      modules: ORDERED.slice()
    };
    if (window.zai && !Object.isFrozen(window.zai)) window.zai.synthesize10 = window.c7Central.synthesize10;
    if (window.zmlSearch) window.zmlSearch.synthesize10 = window.c7Central.synthesize10;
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
