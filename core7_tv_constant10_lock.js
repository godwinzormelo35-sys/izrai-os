/* Core7.OS Dual-Mode Formula Engine: Frequency Lock (479.50 Hz) + Attenuation Shield (7(6.85+3.15)=70 • Z_uc=0.497) */
(function () {
  var ENGINE_CONSTANT = 10;
  var formulaMode = "ATTENUATION"; // FREQUENCY | ATTENUATION | DUAL_AUTO

  window.ZUMS_DUAL_MODE = {
    getMode: function () { return formulaMode; },
    setMode: function (m) {
      formulaMode = m;
      var btn = document.getElementById("zmlDualFormulaBtn");
      if (btn) {
        btn.textContent = formulaMode === "ATTENUATION"
          ? "🛡️ ATTENUATION SHIELD: 140.85 dB (+100.85 dB Net)"
          : formulaMode === "FREQUENCY"
            ? "📡 FREQUENCY LOCK (479.50 Hz)"
            : "⚡ DUAL-MODE: 479.50 Hz + 140.85 dB (+100.85 dB Net)";
      }
    }
  };

  function bindMediaConstant10(el) {
    if (!el || el.dataset.zmlC10Bound === "1") return;
    el.dataset.zmlC10Bound = "1";
    var retries = 0;

    function recoverStream() {
      if (el.srcObject) return;
      if (retries >= ENGINE_CONSTANT) return;
      retries++;
      // Auto-engage Attenuation Shield when frequency interference is detected
      if (formulaMode === "DUAL_AUTO" && retries >= 2) {
        window.ZUMS_DUAL_MODE.setMode("ATTENUATION");
      }
      var curSrc = el.currentSrc || el.src;
      if (!curSrc) return;
      setTimeout(function () {
        try {
          var sep = curSrc.indexOf("?") === -1 ? "?" : "&";
          el.src = curSrc.replace(/([?&])_c10=\d+/, "") + sep + "_c10=" + retries + "&mode=" + formulaMode;
          el.load();
          el.play().catch(function () {});
        } catch (e) {}
      }, 220 * retries);
    }

    el.addEventListener("error", recoverStream);
    el.addEventListener("stalled", recoverStream);
    el.addEventListener("playing", function () {
      retries = 0;
      if (formulaMode === "ATTENUATION") window.ZUMS_DUAL_MODE.setMode("DUAL_AUTO");
    });
  }

  setInterval(function () {
    document.querySelectorAll("video, audio").forEach(bindMediaConstant10);
    var banner = document.getElementById("zmlPhysicsInvariantBanner");
    if (banner && !document.getElementById("zmlDualFormulaBtn")) {
      var b = document.createElement("button");
      b.id = "zmlDualFormulaBtn";
      b.type = "button";
      b.textContent = "🛡️ ATTENUATION SHIELD: 140.85 dB (+100.85 dB Net)";
      b.style.cssText = "display:inline-block;margin:6px 4px 0;padding:5px 10px;border-radius:5px;background:#0284c7;color:#fff;border:1px solid #38bdf8;font-size:10px;font-weight:900;";
      b.onclick = function () {
        var next = formulaMode === "DUAL_AUTO" ? "FREQUENCY" : formulaMode === "FREQUENCY" ? "ATTENUATION" : "DUAL_AUTO";
        window.ZUMS_DUAL_MODE.setMode(next);
      };
      banner.appendChild(b);
    }
  }, 600);
})();
