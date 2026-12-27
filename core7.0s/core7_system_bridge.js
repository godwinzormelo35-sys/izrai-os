(function () {
  var CHANNELS = [
    "telecast",
    "tvradio",
    "tube",
    "pulse",
    "zums",
    "vault",
    "streamtalk"
  ];

  function probeModules() {
    return {
      unifiedBus: Boolean(window.ZML_UNIFIED_BUS),
      physicsGate: Boolean(window.ZML_PHYSICS_GATE),
      broadcastFormula: Boolean(window.ZML_BROADCAST_FORMULA),
      streamReach: Boolean(window.ZML_STREAM_REACH),
      pulseTransport: Boolean(window.ZML_PULSE_TRANSPORT),
      codata2022: Boolean(window.ZML_CODATA_2022),
      cosmicScales: Boolean(window.ZML_COSMIC_SCALES),
      matterArchive: Array.isArray(window.MATTER_DATABASE)
    };
  }

  function extractSg(snap) {
    var m = String((snap && snap.atmos) || "").match(/S\.g\s*=\s*([0-9.]+)/);
    var parsed = m ? Number(m[1]) : 0.00116;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0.00116;
  }

  function evaluateAll(overrides) {
    var o = overrides || {};
    var snap = window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.getSnapshot === "function"
      ? window.ZML_UNIFIED_BUS.getSnapshot()
      : { ppWhole: 100, atmos: "S.g = 0.00116" };

    var ppWhole = Math.min(100, Math.max(0, Math.round(Number(o.pp ?? snap.ppWhole ?? 100))));
    var sg = Number(o.sg ?? extractSg(snap));
    var latencyMs = Math.max(0, Number(o.latencyMs ?? 120));

    var physics = window.ZML_PHYSICS_GATE
      ? window.ZML_PHYSICS_GATE.assertValidState({ pp: ppWhole, sg: sg })
      : { ok: false, error: "ZML_PHYSICS_GATE missing" };

    var tier = window.ZML_STREAM_REACH
      ? window.ZML_STREAM_REACH.pickMatchMode({ latencyMs: latencyMs, sg: sg, pp: ppWhole })
      : null;

    var formula = physics.ok && window.ZML_BROADCAST_FORMULA
      ? window.ZML_BROADCAST_FORMULA.evaluate({ pp: ppWhole, sg: sg, latencyMs: latencyMs })
      : null;

    return {
      ts: Date.now(),
      view: document.documentElement.getAttribute("data-core7-view") || "home",
      channels: CHANNELS.slice(),
      modules: probeModules(),
      physics: physics,
      tier: tier,
      formula: formula
    };
  }

  function syncNow(overrides) {
    var report = evaluateAll(overrides);
    if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
      window.ZML_UNIFIED_BUS.publish({
        bridgeView: report.view,
        bridgeTier: report.tier && report.tier.tier ? report.tier.tier.id : "unknown",
        physicsFault: report.physics.ok ? "OK" : report.physics.error
      });
    }
    if (window.ZML_PULSE_TRANSPORT && typeof window.ZML_PULSE_TRANSPORT.sendSignal === "function") {
      window.ZML_PULSE_TRANSPORT.sendSignal({
        type: "system_sync",
        view: report.view,
        physicsOk: report.physics.ok,
        tier: report.tier && report.tier.tier ? report.tier.tier.id : null,
        ts: report.ts
      });
    }
    return report;
  }

  new MutationObserver(function () {
    syncNow();
  }).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-core7-view"]
  });

  document.addEventListener("DOMContentLoaded", function () {
    syncNow();
  });

  window.ZML_SYSTEM_BRIDGE = Object.freeze({
    channels: Object.freeze(CHANNELS),
    probeModules: probeModules,
    evaluateAll: evaluateAll,
    syncNow: syncNow
  });
})();
