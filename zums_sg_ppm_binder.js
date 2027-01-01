(function () {
  "use strict";

  var REF_DB = [
    { symbol: "H2O", label: "Water (C1 ref)", sg: 0.997, exactMassDa: 18.010565 },
    { symbol: "C", label: "Carbon (graphite)", sg: 2.26, exactMassDa: 12.000000 },
    { symbol: "SiO2", label: "alpha-Quartz", sg: 2.65, exactMassDa: 59.966756 },
    { symbol: "Al", label: "Aluminum", sg: 2.70, exactMassDa: 26.981538 },
    { symbol: "Fe", label: "Iron", sg: 7.874, exactMassDa: 55.934936 },
    { symbol: "Cu", label: "Copper", sg: 8.96, exactMassDa: 62.929597 },
    { symbol: "Ag", label: "Silver", sg: 10.49, exactMassDa: 106.905092 },
    { symbol: "Au", label: "Gold", sg: 19.32, exactMassDa: 196.966569 },
    { symbol: "FeS2", label: "Pyrite", sg: 5.01, exactMassDa: 119.934218 },
    { symbol: "CuFeS2", label: "Chalcopyrite", sg: 4.19, exactMassDa: 182.845340 },
    { symbol: "Al(OH)3", label: "Bauxite (Gibbsite)", sg: 2.42, exactMassDa: 78.005479 }
  ];

  function getSI() {
    var z = window.zumsConstants;
    var N_A = z ? z.N_A : 6.02214076e23;
    var k_B = z ? z.k_B : 1.380649e-23;
    return {
      N_A: N_A,
      k_B: k_B,
      R: z ? z.R : N_A * k_B,
      c: z ? z.c : 299792458,
      h: z ? z.h : 6.62607015e-34
    };
  }

  function wholePp(val) {
    var n = Math.round(Number(val) || 0);
    return Object.is(n, -0) ? 0 : n;
  }

  function makeMarkerKey(sg, ppm, ppt) {
    var pp = wholePp(ppm);
    var fine = Number(ppt) || 0;
    return "SG:" + Number(sg).toFixed(3) +
      "|PP:" + (pp >= 0 ? "+" : "") + String(pp) +
      "|PPT:" + (fine >= 0 ? "+" : "") + String(fine);
  }

  function computePurityPct(sgVal, refSg, symbol, ppInt) {
    if (symbol === "Au" && sgVal >= 10.49 && sgVal <= 19.32) {
      var rhoAu = 19.32, rhoAg = 10.49;
      var wAu = (rhoAu / sgVal) * ((sgVal - rhoAg) / (rhoAu - rhoAg));
      return Math.min(100, Math.max(0, wAu * 100));
    }
    var sgMatch = Math.max(0, 1 - Math.abs(sgVal - refSg) / refSg);
    var ppPenalty = Math.min(1, Math.abs(ppInt) / 10000);
    return Math.min(100, Math.max(0, sgMatch * (1 - 0.25 * ppPenalty) * 100));
  }

  function traceBySgAndPpm(obsSg, obsMassDa, ppTol) {
    var maxPp = Number(ppTol) > 0 ? Number(ppTol) : 50;
    var si = getSI();
    var sgVal = Math.max(1e-6, Number(obsSg) || 1);
    var mVal = Math.max(1e-6, Number(obsMassDa) || 18.010565);

    return REF_DB.map(function (entry) {
      var relErr = (mVal - entry.exactMassDa) / entry.exactMassDa;
      var ppm = wholePp(relErr * 1e6);
      var ppt = relErr * 1e12;
      var purityPct = computePurityPct(sgVal, entry.sg, entry.symbol, ppm);
      var sgRelErr = Math.abs(sgVal - entry.sg) / entry.sg;
      var rhoKgM3 = entry.sg * 1000;
      var molarMassKg = entry.exactMassDa * 1e-3;
      var numberDensity = (rhoKgM3 * si.N_A) / molarMassKg;
      var restEnergyPerMol = molarMassKg * si.c * si.c;
      var status = (sgRelErr <= 0.05 && Math.abs(ppm) <= maxPp) ? "MATCHED" : "UNMATCHED / CANDIDATE";
      var score = sgRelErr * 100 + Math.abs(ppm) / 500;
      return {
        symbol: entry.symbol,
        label: entry.label,
        refSg: entry.sg,
        exactMassDa: entry.exactMassDa,
        ppm: ppm,
        ppt: ppt,
        markerKey: makeMarkerKey(sgVal, ppm, ppt),
        purityPct: purityPct,
        status: status,
        numberDensityM3: numberDensity,
        restEnergyJPerMol: restEnergyPerMol,
        score: score
      };
    }).sort(function (a, b) {
      return a.score - b.score;
    });
  }

  function mount() {
    if (document.getElementById("zumsSgPpmBinderCard")) return;
    var card = document.createElement("section");
    card.id = "zumsSgPpmBinderCard";
    card.style.cssText =
      "max-width:760px;margin:18px auto 32px;padding:16px;border-radius:14px;" +
      "background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "ZUMS Primary Binder: SG + Whole PP + Purity + SI Constants";
    title.style.cssText = "font-weight:800;font-size:15px;margin-bottom:10px;color:#38bdf8;";

    var controls = document.createElement("div");
    controls.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;";

    var sgIn = document.createElement("input");
    sgIn.id = "zumsBinderSgInput";
    sgIn.type = "number";
    sgIn.step = "0.001";
    sgIn.value = "2.650";

    var mzIn = document.createElement("input");
    mzIn.id = "zumsBinderMassInput";
    mzIn.type = "number";
    mzIn.step = "0.0001";
    mzIn.value = "59.9668";

    controls.appendChild(sgIn);
    controls.appendChild(mzIn);
    var tolSel = document.createElement("select");
    tolSel.id = "zumsBinderTolSelect";
    [["50", "Benchtop (±50 PP)"], ["10", "HRMS (±10 PP)"]].forEach(function (pair) {
      var opt = document.createElement("option");
      opt.value = pair[0];
      opt.textContent = pair[1];
      tolSel.appendChild(opt);
    });
    controls.appendChild(tolSel);

    var out = document.createElement("pre");
    out.id = "zumsSgPpmBinderOut";
    out.style.cssText =
      "margin:0;padding:12px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#e2e8f0;white-space:pre-wrap;word-break:break-word;";

    function update() {
      var ranked = traceBySgAndPpm(sgIn.value, mzIn.value, tolSel.value).slice(0, 4);
      out.textContent = ranked.map(function (r, idx) {
        return (
          (idx + 1) + ". [" + r.status + "] " + r.symbol + " (" + r.label + ") | " + r.markerKey +
          " | Purity=" + r.purityPct.toFixed(2) + "%" +
          " | n=" + r.numberDensityM3.toExponential(3) + " m^-3"
        );
      }).join("\n");
    }

    sgIn.addEventListener("input", update);
    mzIn.addEventListener("input", update);
    tolSel.addEventListener("change", update);
    card.appendChild(title);
    card.appendChild(controls);
    card.appendChild(out);
    document.body.appendChild(card);
    update();
  }

  window.zumsSgPpmBinder = {
    REF_DB: REF_DB,
    wholePp: wholePp,
    makeMarkerKey: makeMarkerKey,
    computePurityPct: computePurityPct,
    traceBySgAndPpm: traceBySgAndPpm
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
