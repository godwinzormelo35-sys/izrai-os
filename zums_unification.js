(function () {
  "use strict";

  var G = 6.67430e-11;
  var C = 299792458;
  var H = 6.62607015e-34;
  var HBAR = H / (2 * Math.PI);
  var E_CHG = 1.602176634e-19;
  var EPS0 = 8.8541878128e-12;
  var M_P = 1.67262192369e-27;

  function computeUnification() {
    var mPlanck = Math.sqrt((HBAR * C) / G);
    var lPlanck = Math.sqrt((HBAR * G) / (C * C * C));
    var tPlanck = lPlanck / C;
    var ePlanck = mPlanck * C * C;
    var alphaEM = (E_CHG * E_CHG) / (4 * Math.PI * EPS0 * HBAR * C);
    var alphaG = (G * M_P * M_P) / (HBAR * C);
    var rsPlanck = (2 * G * mPlanck) / (C * C);

    var checks = [
      {
        name: "1. Horizon-Planck match (r_s(m_P) = 2 * l_P)",
        pass: Math.abs(rsPlanck / lPlanck - 2) < 1e-12,
        detail: "ratio=" + (rsPlanck / lPlanck).toFixed(12)
      },
      {
        name: "2. Compton-Planck match (hbar/(m_P*c) = l_P)",
        pass: Math.abs((HBAR / (mPlanck * C)) / lPlanck - 1) < 1e-12,
        detail: "ratio=" + ((HBAR / (mPlanck * C)) / lPlanck).toFixed(12)
      },
      {
        name: "3. Coupling hierarchy (alpha_G << alpha_EM)",
        pass: alphaG > 0 && alphaEM > 0 && alphaG < alphaEM * 1e-35,
        detail: "alpha_EM/alpha_G=" + (alphaEM / alphaG).toExponential(3)
      },
      {
        name: "4. Planck energy identity (E_P * t_P = hbar)",
        pass: Math.abs((ePlanck * tPlanck) / HBAR - 1) < 1e-12,
        detail: "ratio=" + ((ePlanck * tPlanck) / HBAR).toFixed(12)
      }
    ];

    var passed = checks.filter(function (c) { return c.pass; }).length;
    return {
      mPlanck: mPlanck,
      lPlanck: lPlanck,
      tPlanck: tPlanck,
      ePlanck: ePlanck,
      alphaEM: alphaEM,
      alphaG: alphaG,
      passed: passed,
      total: checks.length,
      checks: checks
    };
  }

  function mount() {
    if (document.getElementById("zumsUnificationCard")) return;
    var card = document.createElement("section");
    card.id = "zumsUnificationCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto 32px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "ZUMS Gravity & Planck-Scale Coupling Test";
    title.style.cssText = "font-weight:800;font-size:15px;margin-bottom:8px;";

    var out = document.createElement("pre");
    out.id = "zumsUnificationOut";
    out.style.cssText =
      "margin:0;padding:10px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#fde68a;white-space:pre-wrap;word-break:break-word;";

    var r = computeUnification();
    var lines = [
      "m_P = " + r.mPlanck.toExponential(4) + " kg | l_P = " + r.lPlanck.toExponential(4) + " m | t_P = " + r.tPlanck.toExponential(4) + " s",
      "alpha_EM = " + r.alphaEM.toExponential(5) + " (1/" + (1 / r.alphaEM).toFixed(3) + ") | alpha_G(p) = " + r.alphaG.toExponential(4),
      ""
    ];
    r.checks.forEach(function (c) {
      lines.push((c.pass ? "PASS" : "FAIL") + " | " + c.name + " [" + c.detail + "]");
    });
    lines.push("\nSCORE: " + r.passed + "/" + r.total + " Planck identities verified");
    out.textContent = lines.join("\n");

    card.appendChild(title);
    card.appendChild(out);
    document.body.appendChild(card);
  }

  window.zumsUnification = { computeUnification: computeUnification };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
