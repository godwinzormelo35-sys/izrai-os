(function () {
  "use strict";

  function getSI() {
    var z = window.zumsConstants;
    return {
      N_A: z ? z.N_A : 6.02214076e23,
      c: z ? z.c : 299792458
    };
  }

  function computeMatterProperties(opts) {
    var si = getSI();
    var sg = Math.max(1e-6, Number(opts.sg) || 2.65);
    var rho = sg * 1000;
    var molarMassG = Math.max(1e-6, Number(opts.molarMassG) || 59.9668);
    var molarMassKg = molarMassG * 1e-3;
    var zPerCell = Math.max(1, Number(opts.zPerCell) || 4);
    var sampleKg = Math.max(1e-6, (Number(opts.sampleGrams) || 10) / 1000);
    var echoNs = Math.max(0, Number(opts.echoNs) || 10);

    var molarVolM3 = molarMassKg / rho;
    var meanSpacingM = Math.cbrt(molarVolM3 / si.N_A);
    var cellEdgeM = Math.cbrt((zPerCell * molarMassKg) / (rho * si.N_A));
    var sphereRadiusM = Math.cbrt((3 * sampleKg) / (4 * Math.PI * rho));
    var distanceM = (si.c * (echoNs * 1e-9)) / 2;

    return {
      rhoKgM3: rho,
      molarMassGPerMol: molarMassG,
      molarVolCm3PerMol: molarVolM3 * 1e6,
      meanSpacingNm: meanSpacingM * 1e9,
      cellEdgeNm: cellEdgeM * 1e9,
      sphereRadiusMm: sphereRadiusM * 1e3,
      distanceM: distanceM
    };
  }

  var HAZARD_DB = {
    "H2O": { level: "LOW", note: "Non-hazardous reference liquid under standard conditions." },
    "C": { level: "LOW", note: "Low toxicity bulk solid; avoid fine graphite dust inhalation." },
    "SiO2": { level: "MODERATE", note: "Respirable crystalline silica dust hazard if crushed or ground." },
    "Al": { level: "LOW-MOD", note: "Inert bulk metal; fine powder is flammable and water-reactive." },
    "Fe": { level: "LOW", note: "Low bulk hazard; fine iron dust poses inhalation and spark risks." },
    "Cu": { level: "LOW-MOD", note: "Low bulk hazard; fumes and soluble copper salts irritate airways/waterways." },
    "Ag": { level: "LOW-MOD", note: "Low bulk hazard; soluble silver compounds are aquatic hazards." },
    "Au": { level: "LOW", note: "Chemically inert metal; hazards arise mainly from processing reagents." },
    "FeS2": { level: "MODERATE", note: "Sulfide ore: oxidizes into sulfuric acid runoff and SO2 fumes if heated." },
    "CuFeS2": { level: "MODERATE", note: "Copper-iron sulfide: acid-drainage potential and SO2 release on roasting." },
    "Al(OH)3": { level: "LOW", note: "Low acute toxicity; nuisance dust control advised during grinding." }
  };

  function assessPurityAndHazard(sg, molarMassG, tolPp) {
    var binder = window.zumsSgPpmBinder;
    if (!binder || typeof binder.traceBySgAndPpm !== "function") {
      return {
        status: "UNMATCHED / CANDIDATE",
        symbol: "UNKNOWN",
        purityPct: null,
        hazardLevel: "UNKNOWN — PRECAUTION",
        hazardNote: "Binder offline; treat as unverified until XRF/ICP-MS and radiation check."
      };
    }
    var top = binder.traceBySgAndPpm(sg, molarMassG, tolPp || 50)[0];
    if (!top || top.status !== "MATCHED") {
      return {
        status: "UNMATCHED / CANDIDATE",
        symbol: top ? top.symbol : "UNKNOWN",
        purityPct: top ? top.purityPct : null,
        hazardLevel: "UNVERIFIED CANDIDATE (PRECAUTION)",
        hazardNote: "SG + PP cannot prove safety; avoid skin/dust exposure pending lab assay & dose-rate check."
      };
    }
    var hz = HAZARD_DB[top.symbol] || { level: "UNKNOWN", note: "Consult SDS before handling." };
    return {
      status: "MATCHED",
      symbol: top.symbol,
      purityPct: top.purityPct,
      hazardLevel: hz.level,
      hazardNote: hz.note
    };
  }

  var CELL_SPECS = {
    "Au": { system: "Cubic (FCC)", Z: 4, bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 },
    "Ag": { system: "Cubic (FCC)", Z: 4, bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 },
    "Cu": { system: "Cubic (FCC)", Z: 4, bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 },
    "Al": { system: "Cubic (FCC)", Z: 4, bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 },
    "Fe": { system: "Cubic (BCC)", Z: 2, bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 },
    "FeS2": { system: "Cubic (Pa-3)", Z: 4, bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 },
    "SiO2": { system: "Trigonal (P3_221)", Z: 3, bOverA: 1, cOverA: 1.0999, alpha: 90, beta: 90, gamma: 120 },
    "CuFeS2": { system: "Tetragonal (I-42d)", Z: 4, bOverA: 1, cOverA: 1.9707, alpha: 90, beta: 90, gamma: 90 },
    "Al(OH)3": { system: "Monoclinic (P2_1/n)", Z: 8, bOverA: 0.5844, cOverA: 1.1197, alpha: 90, beta: 94.54, gamma: 90 }
  };

  function solveLatticeParams(symbol, sg, molarMassG, fallbackZ) {
    var si = getSI();
    var spec = CELL_SPECS[symbol] || { system: "Equivalent Cubic", Z: Math.max(1, Number(fallbackZ) || 4), bOverA: 1, cOverA: 1, alpha: 90, beta: 90, gamma: 90 };
    var deg = Math.PI / 180;
    var ca = Math.cos(spec.alpha * deg);
    var cb = Math.cos(spec.beta * deg);
    var cg = Math.cos(spec.gamma * deg);
    var metricFactor = Math.sqrt(Math.max(1e-12, 1 - ca * ca - cb * cb - cg * cg + 2 * ca * cb * cg));
    var rho = Math.max(1e-6, Number(sg) || 2.65) * 1000;
    var vCellM3 = (spec.Z * Math.max(1e-6, Number(molarMassG) || 59.9668) * 1e-3) / (rho * si.N_A);
    var aM = Math.cbrt(vCellM3 / (spec.bOverA * spec.cOverA * metricFactor));
    return {
      system: spec.system,
      Z: spec.Z,
      metricFactor: metricFactor,
      aNm: aM * 1e9,
      bNm: aM * spec.bOverA * 1e9,
      cNm: aM * spec.cOverA * 1e9,
      angles: [spec.alpha, spec.beta, spec.gamma]
    };
  }

  function styleBlueCandidates() {
    var pre = document.getElementById("zumsSgPpmBinderOut");
    if (!pre) return;
    var raw = String(pre.textContent || "");
    if (!raw) return;
    var lines = raw.split("\n");
    var html = lines.map(function (line) {
      var esc = line
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      if (line.indexOf("[UNMATCHED / CANDIDATE]") !== -1) {
        return (
          '<span style="display:block;margin:3px 0;padding:4px 8px;border-radius:6px;' +
          'background:#0c4a6e;border:1px solid #38bdf8;color:#bae6fd;font-weight:700;">' +
          esc +
          "</span>"
        );
      }
      return '<span style="display:block;margin:3px 0;">' + esc + "</span>";
    }).join("");
    pre.innerHTML = html;
  }

  function mount() {
    if (document.getElementById("zumsMatterGeomCard")) return;
    var card = document.createElement("section");
    card.id = "zumsMatterGeomCard";
    card.style.cssText =
      "max-width:760px;margin:16px auto 28px;padding:16px;border-radius:14px;" +
      "background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "ZUMS Candidate Matter: Molar Mass, Packing Geometry & Distance";
    title.style.cssText = "font-weight:800;font-size:15px;color:#38bdf8;margin-bottom:10px;";

    var badge = document.createElement("span");
    badge.textContent = "BLUE = Unmatched Candidate Matter";
    badge.style.cssText =
      "display:inline-block;margin-bottom:10px;padding:4px 10px;border-radius:999px;" +
      "background:#0c4a6e;border:1px solid #38bdf8;color:#bae6fd;font:700 11.5px/1.2 system-ui,sans-serif;";

    var controls = document.createElement("div");
    controls.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;";

    var zSel = document.createElement("select");
    zSel.id = "zumsPackingSelect";
    [
      ["1", "Simple Cubic (Z=1)"],
      ["2", "BCC (Z=2)"],
      ["4", "FCC (Z=4)"]
    ].forEach(function (pair) {
      var opt = document.createElement("option");
      opt.value = pair[0];
      opt.textContent = pair[1];
      if (pair[0] === "4") opt.selected = true;
      zSel.appendChild(opt);
    });

    var echoIn = document.createElement("input");
    echoIn.id = "zumsEchoNsInput";
    echoIn.type = "number";
    echoIn.step = "0.5";
    echoIn.value = "10";
    echoIn.placeholder = "Round-trip echo (ns)";

    controls.appendChild(zSel);
    controls.appendChild(echoIn);

    var out = document.createElement("pre");
    out.id = "zumsMatterGeomOut";
    out.style.cssText =
      "margin:0;padding:12px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#bae6fd;white-space:pre-wrap;word-break:break-word;";

    function update() {
      var sgEl = document.getElementById("zumsBinderSgInput");
      var mzEl = document.getElementById("zumsBinderMassInput");
      var massEl = document.getElementById("inMass");
      var tolEl = document.getElementById("zumsBinderTolSelect");
      var curSg = sgEl ? sgEl.value : 2.65;
      var curMz = mzEl ? mzEl.value : 59.9668;
      var screen = assessPurityAndHazard(curSg, curMz, tolEl ? tolEl.value : 50);
      var lat = solveLatticeParams(screen.symbol, curSg, curMz, zSel.value);
      var r = computeMatterProperties({
        sg: sgEl ? sgEl.value : 2.65,
        molarMassG: mzEl ? mzEl.value : 59.9668,
        zPerCell: zSel.value,
        sampleGrams: massEl ? massEl.value : 10,
        echoNs: echoIn.value
      });
      out.textContent = [
        "Density rho      : " + r.rhoKgM3.toFixed(1) + " kg/m^3",
        "Molar mass M     : " + r.molarMassGPerMol.toFixed(4) + " g/mol | V_m = " + r.molarVolCm3PerMol.toFixed(3) + " cm^3/mol",
        "Mean spacing d   : " + r.meanSpacingNm.toFixed(4) + " nm | Cell edge a (Z=" + zSel.value + ") = " + r.cellEdgeNm.toFixed(4) + " nm",
        "Sample sphere r  : " + r.sphereRadiusMm.toFixed(3) + " mm | Optical range D = " + r.distanceM.toFixed(3) + " m",
        "Match & Purity   : [" + screen.status + "] " + screen.symbol + " | Purity = " + (screen.purityPct === null ? "--" : screen.purityPct.toFixed(2) + "%"),
        "Hazard screen    : " + screen.hazardLevel + " — " + screen.hazardNote,
        "Crystal cell     : " + lat.system + " (Z=" + lat.Z + ", f=" + lat.metricFactor.toFixed(4) + ") | a=" + lat.aNm.toFixed(4) + " b=" + lat.bNm.toFixed(4) + " c=" + lat.cNm.toFixed(4) + " nm"
      ].join("\n");
      styleBlueCandidates();
    }

    zSel.addEventListener("change", update);
    echoIn.addEventListener("input", update);
    ["zumsBinderSgInput", "zumsBinderMassInput", "zumsBinderTolSelect", "inMass"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", function () { setTimeout(update, 0); });
        el.addEventListener("change", function () { setTimeout(update, 0); });
      }
    });

    card.appendChild(title);
    card.appendChild(badge);
    card.appendChild(controls);
    card.appendChild(out);
    document.body.appendChild(card);
    update();
  }

  window.zumsMatterGeometry = { computeMatterProperties: computeMatterProperties, assessPurityAndHazard: assessPurityAndHazard, HAZARD_DB: HAZARD_DB, CELL_SPECS: CELL_SPECS, solveLatticeParams: solveLatticeParams };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
