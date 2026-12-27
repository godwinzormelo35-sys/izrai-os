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
(function () {
  var RHO_0 = 1000;

  function evaluate(opts) {
    var o = opts || {};
    return window.ZML_PHYSICS_GATE.runGuarded(
      { pp: o.pp, sg: o.sg },
      function (valid) {
        var c2 = Number(o.c2 ?? 40.0);
        var mM = Number(o.mM ?? 0.02896);
        var vRatio = Number(o.vRatio ?? 1.0);
        var omega = Number(o.omega ?? 1.0);
        var vTim = Number(o.vTim ?? 10.0);
        var radius = Number(o.R ?? 100.0);

        if (
          !Number.isFinite(c2) || c2 < 0 ||
          !Number.isFinite(mM) || mM < 0 ||
          !Number.isFinite(vRatio) || vRatio <= 0 ||
          !Number.isFinite(radius) || radius <= 0 ||
          !Number.isFinite(omega) || !Number.isFinite(vTim)
        ) {
          return { halted: true, error: "Invalid non-finite or non-positive input parameter" };
        }

        if (valid.pp === 0) {
          return { halted: true, error: "pp = 0 produces division by zero inside the radical" };
        }

        var ppFraction = valid.pp / 100;
        var radical = (c2 * mM) / (RHO_0 * valid.sg * ppFraction * vRatio);
        var rate = -10.04 * omega * (vTim / radius) * Math.sqrt(radical);
        var tier = window.ZML_STREAM_REACH
          ? window.ZML_STREAM_REACH.pickMatchMode({
              latencyMs: o.latencyMs ?? 120,
              sg: valid.sg,
              pp: valid.pp
            })
          : null;

        return {
          halted: false,
          ppWhole: valid.pp,
          sg: valid.sg,
          radical: Number(radical.toFixed(6)),
          rate: Number(rate.toFixed(6)),
          broadcastTier: tier ? tier.tier : null
        };
      }
    );
  }

  window.ZML_BROADCAST_FORMULA = Object.freeze({ evaluate: evaluate });
})();
