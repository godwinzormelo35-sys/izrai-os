(function () {
  var REF = Object.freeze({
    c_m_s: 299792458,
    G_m3_kg_s2: 6.67430e-11,
    h_J_Hz: 6.62607015e-34,
    kB_J_K: 1.380649e-23,
    g_n_m_s2: 9.80665,
    au_m: 149597870700
  });

  function verifyConstants() {
    var live = window.ZML_CODATA_2022;
    if (!live || typeof live !== "object") {
      return { ok: false, error: "Missing window.ZML_CODATA_2022" };
    }
    var keys = Object.keys(REF);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var actual = Number(live[k]);
      var expected = REF[k];
      if (!Number.isFinite(actual) || Math.abs(actual - expected) / expected > 1e-6) {
        return { ok: false, error: "Constant drift on " + k + ": got " + actual };
      }
    }
    return { ok: true, error: null };
  }

  function assertValidState(input) {
    var cCheck = verifyConstants();
    if (!cCheck.ok) return cCheck;
    if (!input || typeof input !== "object") {
      return { ok: false, error: "Missing physics state object" };
    }
    if (typeof input.pp !== "number" || !Number.isInteger(input.pp) || input.pp < 0 || input.pp > 100) {
      return { ok: false, error: "pp must be a whole number from 0 to 100" };
    }
    if (typeof input.sg !== "number" || !Number.isFinite(input.sg) || input.sg <= 0) {
      return { ok: false, error: "S.g must be a finite number greater than 0" };
    }
    return { ok: true, error: null };
  }

  function runGuarded(input, computeFn) {
    var status = assertValidState(input);
    if (!status.ok) {
      if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
        window.ZML_UNIFIED_BUS.publish({ physicsFault: status.error });
      }
      return { ok: false, halted: true, error: status.error, value: null };
    }
    return { ok: true, halted: false, error: null, value: computeFn(input, REF) };
  }

  function auditOnLoad() {
    var res = verifyConstants();
    if (!res.ok && window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
      window.ZML_UNIFIED_BUS.publish({ physicsFault: res.error });
    }
  }

  window.ZML_PHYSICS_GATE = Object.freeze({
    verifyConstants: verifyConstants,
    assertValidState: assertValidState,
    runGuarded: runGuarded
  });

  document.addEventListener("DOMContentLoaded", auditOnLoad);
  window.addEventListener("load", auditOnLoad);
})();
