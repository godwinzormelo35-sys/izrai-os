(function () {
  var healCount = 0;
  var lastHealUtc = null;
  var savedBridge = null;

  function nowUtc() {
    return new Date().toISOString().slice(11, 19) + " UTC";
  }

  function snapshotBridge() {
    if (window.ZML_SYSTEM_BRIDGE && typeof window.ZML_SYSTEM_BRIDGE.syncNow === "function") {
      savedBridge = window.ZML_SYSTEM_BRIDGE;
    }
  }

  function runHealCycle() {
    var actions = [];

    // 1. Restore ZML_SYSTEM_BRIDGE reference if overwritten or cleared
    if (
      (!window.ZML_SYSTEM_BRIDGE || typeof window.ZML_SYSTEM_BRIDGE.syncNow !== "function") &&
      savedBridge
    ) {
      try {
        window.ZML_SYSTEM_BRIDGE = savedBridge;
        actions.push("restored ZML_SYSTEM_BRIDGE");
      } catch (_) {}
    } else {
      snapshotBridge();
    }

    // 2. Verify physics constants via ZML_PHYSICS_GATE
    var physOk = true;
    if (window.ZML_PHYSICS_GATE && typeof window.ZML_PHYSICS_GATE.verifyConstants === "function") {
      var res = window.ZML_PHYSICS_GATE.verifyConstants();
      if (!res.ok) {
        physOk = false;
        actions.push("physics fault: " + res.error);
      }
    }

    // 3. Flush any queued offline Pulse signals when tab is visible
    if (
      document.visibilityState !== "hidden" &&
      window.ZML_PULSE_TRANSPORT &&
      typeof window.ZML_PULSE_TRANSPORT.flushOutbox === "function"
    ) {
      try {
        var flushed = window.ZML_PULSE_TRANSPORT.flushOutbox();
        if (flushed > 0) actions.push("flushed " + flushed + " queued signal(s)");
      } catch (_) {}
    }

    // 4. Re-sync bridge state when actions ran and physics checks pass
    if (actions.length > 0) {
      healCount += 1;
      lastHealUtc = nowUtc();
      if (physOk && window.ZML_SYSTEM_BRIDGE && typeof window.ZML_SYSTEM_BRIDGE.syncNow === "function") {
        try {
          window.ZML_SYSTEM_BRIDGE.syncNow();
        } catch (_) {}
      }
      if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
        try {
          window.ZML_UNIFIED_BUS.publish({
            healStatus: "healed #" + healCount + " (" + actions.join("; ") + ")"
          });
        } catch (_) {}
      }
    }

    return {
      ok: physOk,
      healCount: healCount,
      lastHealUtc: lastHealUtc,
      actions: actions
    };
  }

  snapshotBridge();
  document.addEventListener("DOMContentLoaded", runHealCycle);
  window.addEventListener("online", runHealCycle);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") runHealCycle();
  });
  setInterval(runHealCycle, 20000);

  window.ZML_BRIDGE_HEAL_GUARD = Object.freeze({
    runHealCycle: runHealCycle,
    getStats: function () {
      return { healCount: healCount, lastHealUtc: lastHealUtc };
    }
  });
})();
