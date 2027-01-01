(function () {
  "use strict";

  var N_A = 6.02214076e23;
  var K_B = 1.380649e-23;
  var R = N_A * K_B;
  var C = 299792458;
  var H = 6.62607015e-34;

  function computeConstants(sampleGrams, freqHz) {
    var grams = Math.max(0, Number(sampleGrams) || 10);
    var f = Math.max(0, Number(freqHz) || 0);
    return {
      N_A: N_A,
      k_B: K_B,
      R: R,
      c: C,
      h: H,
      molarPlanck: N_A * H,
      sampleRestEnergyJ: (grams / 1000) * C * C,
      modePhotonEnergyJ: H * f
    };
  }

  function mount() {
    if (document.getElementById("zumsConstantsCard")) return;
    var card = document.createElement("section");
    card.id = "zumsConstantsCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto 28px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "ZUMS Fundamental SI Constants (Exact 2019 SI)";
    title.style.cssText = "font-weight:800;font-size:15px;margin-bottom:8px;";

    var out = document.createElement("pre");
    out.id = "zumsConstantsOut";
    out.style.cssText =
      "margin:0;padding:10px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#bae6fd;white-space:pre-wrap;word-break:break-word;";

    var massInput = document.getElementById("inMass");
    function update() {
      var grams = massInput ? Math.max(0.1, Number(massInput.value) || 10) : 10;
      var mu = (grams / 1000) / 1.0;
      var f3 = window.zumsString && typeof window.zumsString.harmonicFreq === "function"
        ? window.zumsString.harmonicFreq(3, 1.0, 40, mu)
        : 0;
      var d = computeConstants(grams, f3);
      out.textContent =
        "Avogadro (N_A)   : " + d.N_A.toExponential(8) + " mol^-1\n" +
        "Gas const (R)    : " + d.R.toFixed(14) + " J/(mol*K)  [N_A * k_B]\n" +
        "Speed of light c : " + d.c + " m/s\n" +
        "Planck (h)       : " + d.h.toExponential(8) + " J*s\n" +
        "Molar Planck N_Ah: " + d.molarPlanck.toExponential(8) + " J*s/mol\n" +
        "E = m*c^2        : " + d.sampleRestEnergyJ.toExponential(4) + " J (" + grams.toFixed(3) + " g)\n" +
        "E = h*f_3        : " + d.modePhotonEnergyJ.toExponential(4) + " J (" + f3.toFixed(2) + " Hz)";
    }

    if (massInput) massInput.addEventListener("input", update);
    card.appendChild(title);
    card.appendChild(out);
    document.body.appendChild(card);
    update();
  }

  window.zumsConstants = {
    N_A: N_A,
    k_B: K_B,
    R: R,
    c: C,
    h: H,
    computeConstants: computeConstants
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
