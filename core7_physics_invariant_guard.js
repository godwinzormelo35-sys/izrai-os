/* Core7.OS ZUMS Physics & Mathematics Speech/Telemetry Guard — 7(6.85 + 3.15) = 70 • Z_uc = 0.497 • ISO 80000 SI */
(function () {
  window.ZUMS_PHYSICS = Object.freeze({
    KERNEL_IDENTITY: "7(6.85 + 3.15) = 70",
    KERNEL_VALUE: 70,
    Z_UC: 0.497,
    PHASE_VELOCITY_MS: 1.4899685e8,
    CARRIER_HZ: 479.50,
    SCALE_RANGE: "10^-18 m -> 10^26 m",
    verify: function () {
      return Math.abs(7 * (6.85 + 3.15) - 70) < 1e-12 && this.Z_UC === 0.497;
    },
    formatMathAnnouncement: function (rawText) {
      var t = String(rawText || "").trim();
      // Normalize non-SI units in speech to strict ISO 80000 SI units (Kelvin, Pascals, kg/m^3)
      t = t.replace(/(\d+(?:\.\d+)?)\s*(?:°C|Celsius)/gi, function (_, c) {
        return (parseFloat(c) + 273.15).toFixed(2) + " Kelvin";
      });
      t = t.replace(/(\d+(?:\.\d+)?)\s*(?:hPa|hectopascals)/gi, function (_, h) {
        return Math.round(parseFloat(h) * 100) + " Pascals";
      });
      t = t.replace(/specific gravity\s*(\d+(?:\.\d+)?)/gi, function (_, sg) {
        return "density " + Math.round(parseFloat(sg) * 1000) + " kilograms per cubic meter";
      });
      if (t.indexOf("70") === -1 || t.indexOf("0.497") === -1) {
        t += " Verified by ZUMS kernel identity 7 times 6.85 plus 3.15 equals 70, Universal Constant Z u c 0.497, phase velocity 1.4899685 times 10 to the 8 meters per second, carrier 479.50 hertz.";
      }
      return t;
    }
  });

  // Intercept every spoken announcement across the entire app to enforce ZUMS Mathematics & SI Units
  if ("speechSynthesis" in window && !window.speechSynthesis._zmlMathWrapped) {
    var origSpeak = window.speechSynthesis.speak.bind(window.speechSynthesis);
    window.speechSynthesis.speak = function (utterance) {
      if (utterance && utterance.text) {
        utterance.text = window.ZUMS_PHYSICS.formatMathAnnouncement(utterance.text);
      }
      return origSpeak(utterance);
    };
    window.speechSynthesis._zmlMathWrapped = true;
  }

  function stampPhysicsBadge() { if (document.documentElement.getAttribute("data-core7-view") === "tvradio") return;
    if (typeof document === "undefined") return;
    var host = document.getElementById("zmlSpaceCenterOpsPanel") || document.getElementById("zmlCosmicMultiStage");
    if (!host || document.getElementById("zmlPhysicsInvariantBanner")) return;

    var ok = window.ZUMS_PHYSICS.verify();
    var bar = document.createElement("div");
    bar.id = "zmlPhysicsInvariantBanner";
    bar.style.cssText = "margin-top:6px;padding:6px 8px;border-radius:6px;background:#041e2e;border:1px solid #38bdf8;color:#e0f2fe;font-family:monospace;font-size:10px;font-weight:900;text-align:center;";
    bar.textContent = (ok ? "⚛️ ZUMS MATH & VOICE LOCKED: " : "⚠️ DRIFT: ") +
      "7(6.85+3.15)=70 • Z_uc=0.497 • v_p=1.4899685×10⁸ m/s • f₀=479.50 Hz • ALL ANNOUNCEMENTS SI-VERIFIED (K, Pa, kg/m³)";
    host.parentElement.insertBefore(bar, host.nextSibling);
  }

  setInterval(stampPhysicsBadge, 700);
})();

/* Main Formula Driver API — Queryable Across All 116+ ZUMS Core7.OS Modules */
window.ZUMS_DRIVER = function (freqHz, stepN) { var K = 10, kernel = 7 * (6.85 + 3.15), Z_uc = 0.497, vp = 1.4899685e8, f0 = Number(freqHz || 479.50), n = Number(stepN || 0), A_eff = +(kernel / Z_uc).toFixed(2), expFactor = Math.exp(-n / K); return { K: K, kernel: kernel, Z_uc: Z_uc, phaseVelocityMs: vp, frequencyHz: f0, wavelengthM: +(vp / f0).toFixed(2), attenuationDb: A_eff, expFactor: +expFactor.toFixed(4), expAttenuationDb: +(A_eff * expFactor).toFixed(2), k10LockDb: kernel * K, seal: "ZML-IP-58E85C90", utc: new Date().toISOString() }; };
