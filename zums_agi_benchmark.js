(function () {
  "use strict";

  function runAgiSuite() {
    var st = window.zumsSpacetime;
    var str = window.zumsString;
    var cp = window.zumsGravityStringGraph;
    var si = window.zumsConstants;
    var results = [];

    function record(name, pass, detail) {
      results.push({ name: name, pass: Boolean(pass), detail: detail });
    }

    var rGas = si ? si.N_A * si.k_B : 0;
    record(
      "1. SI identity (R = N_A * k_B)",
      si && Math.abs(rGas - si.R) < 1e-12,
      "delta=" + (si ? Math.abs(rGas - si.R).toExponential(2) : "missing")
    );

    var z5 = st ? st.flammZ(5) : 0;
    var uRecovered = 1 + (z5 * z5) / 4;
    record(
      "2. Inverse Flamm recovery (u from z)",
      st && Math.abs(uRecovered - 5) < 1e-9,
      "u_rec=" + uRecovered.toFixed(6)
    );

    var f1 = str ? str.harmonicFreq(1, 1.0, 40, 0.01) : 0;
    var f4 = str ? str.harmonicFreq(4, 1.0, 40, 0.01) : 0;
    record(
      "3. Linear harmonic scaling (f_4 = 4*f_1)",
      str && f1 > 0 && Math.abs(f4 / f1 - 4) < 1e-9,
      "ratio=" + (f1 ? (f4 / f1).toFixed(6) : "0")
    );

    var g1 = cp ? cp.redshiftFactor(1.01) : 0;
    var g2 = cp ? cp.redshiftFactor(100) : 0;
    record(
      "4. Redshift monotonicity (0 < g(1.01) < g(100) < 1)",
      cp && g1 > 0 && g1 < g2 && g2 < 1,
      g1.toFixed(3) + " -> " + g2.toFixed(4)
    );

    var badRs = st ? st.schwarzschildRadius(-50) : -1;
    var badZ = st ? st.flammZ(0.5) : -1;
    var badRed = cp ? cp.redshiftFactor(0.5) : -1;
    record(
      "5. Domain boundary guards (sub-horizon / negative mass)",
      badRs === 0 && badZ === 0 && badRed === 0,
      "rs=" + badRs + ", z=" + badZ + ", g=" + badRed
    );

    var passed = results.filter(function (r) { return r.pass; }).length;
    return { passed: passed, total: results.length, results: results };
  }

  function mount() {
    if (document.getElementById("zumsAgiCard")) return;
    var card = document.createElement("section");
    card.id = "zumsAgiCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto 32px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;";

    var title = document.createElement("div");
    title.textContent = "ZUMS AGI Physics & Reasoning Self-Test (5 Invariants)";
    title.style.cssText = "font-weight:800;font-size:15px;";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Re-run Test";
    btn.style.cssText = "min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid #34d399;background:#065f46;color:#ecfdf5;font-weight:700;cursor:pointer;";

    head.appendChild(title);
    head.appendChild(btn);

    var out = document.createElement("pre");
    out.id = "zumsAgiOut";
    out.style.cssText =
      "margin:0;padding:10px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#a7f3d0;white-space:pre-wrap;word-break:break-word;";

    function render() {
      var rep = runAgiSuite();
      var lines = rep.results.map(function (r) {
        return (r.pass ? "PASS" : "FAIL") + " | " + r.name + " [" + r.detail + "]";
      });
      lines.push("\nSCORE: " + rep.passed + "/" + rep.total + " invariants verified");
      out.textContent = lines.join("\n");
    }

    btn.addEventListener("click", render);
    card.appendChild(head);
    card.appendChild(out);
    document.body.appendChild(card);
    render();
  }

  window.zumsAgiBenchmark = { runAgiSuite: runAgiSuite };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
