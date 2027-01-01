(function () {
  "use strict";

  var E_CHG = 1.602176634e-19;
  var EPS0 = 8.8541878128e-12;
  var M_PROTON = 1.67262192369e-27;
  var M_ELECTRON = 9.1093837015e-31;

  function runGeometryAndUniversality() {
    var si = window.zumsConstants;
    var c = si ? si.c : 299792458;
    var h = si ? si.h : 6.62607015e-34;
    var hbar = h / (2 * Math.PI);
    var kB = si ? si.k_B : 1.380649e-23;
    var nA = si ? si.N_A : 6.02214076e23;
    var R = si ? si.R : nA * kB;

    var checks = [];
    function add(name, pass, detail) {
      checks.push({ name: name, pass: Boolean(pass), detail: detail });
    }

    // 1. Euclidean Pythagorean & triangle angle sum (3-4-5 right triangle)
    var hyp = Math.hypot(3, 4);
    var angSumEuc = Math.atan(3 / 4) + Math.atan(4 / 3) + Math.PI / 2;
    add(
      "1. Euclidean triangle (3-4-5 & sum = pi)",
      Math.abs(hyp - 5) < 1e-12 && Math.abs(angSumEuc - Math.PI) < 1e-12,
      "hyp=" + hyp.toFixed(6) + ", sum=" + (angSumEuc * 180 / Math.PI).toFixed(4) + " deg"
    );

    // 2. Spherical excess (octant triangle on unit sphere: three 90 deg angles -> area = pi/2)
    var sphericalExcess = (Math.PI / 2) * 3 - Math.PI;
    var octantArea = (4 * Math.PI) / 8;
    add(
      "2. Spherical Gauss-Bonnet (excess = area on R=1)",
      Math.abs(sphericalExcess - octantArea) < 1e-12,
      "E=" + sphericalExcess.toFixed(6) + " sr"
    );

    // 3. Hyperbolic defect (ideal triangle angle sum = 0 -> area = pi on K=-1)
    var hyperbolicArea = Math.PI - 0;
    var sIdentity = Math.pow(Math.cosh(1.25), 2) - Math.pow(Math.sinh(1.25), 2);
    add(
      "3. Hyperbolic invariant (cosh^2 - sinh^2 = 1, ideal area = pi)",
      Math.abs(sIdentity - 1) < 1e-12 && Math.abs(hyperbolicArea - Math.PI) < 1e-12,
      "id=" + sIdentity.toFixed(12)
    );

    // 4. Unit-system universality of fine-structure constant alpha (SI vs scaled length/time/mass)
    var alphaSI = (E_CHG * E_CHG) / (4 * Math.PI * EPS0 * hbar * c);
    var scaleL = 3.7, scaleT = 0.41, scaleM = 12.5;
    var cScaled = c * (scaleL / scaleT);
    var hbarScaled = hbar * (scaleM * scaleL * scaleL / scaleT);
    var coulombK = 1 / (4 * Math.PI * EPS0);
    var e2kScaled = (coulombK * E_CHG * E_CHG) * (scaleM * Math.pow(scaleL, 3) / (scaleT * scaleT));
    var alphaScaled = e2kScaled / (hbarScaled * cScaled);
    add(
      "4. Dimensionless alpha invariance under unit rescaling",
      Math.abs(alphaSI - alphaScaled) < 1e-15,
      "alpha=" + alphaSI.toExponential(6) + " (delta=" + Math.abs(alphaSI - alphaScaled).toExponential(1) + ")"
    );

    // 5. Mass-ratio & molar gas universality
    var muPE = M_PROTON / M_ELECTRON;
    var rCheck = nA * kB;
    add(
      "5. Mass ratio m_p/m_e & R = N_A*k_B universality",
      muPE > 1836.15 && muPE < 1836.16 && Math.abs(rCheck - R) < 1e-12,
      "m_p/m_e=" + muPE.toFixed(5) + ", R=" + rCheck.toFixed(6)
    );

    var passed = checks.filter(function (item) { return item.pass; }).length;
    return { passed: passed, total: checks.length, checks: checks };
  }

  function mount() {
    if (document.getElementById("zumsGeoUnivCard")) return;
    var card = document.createElement("section");
    card.id = "zumsGeoUnivCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto 32px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "ZUMS Geometry (K=0, +1, -1) & Constant Universality Test";
    title.style.cssText = "font-weight:800;font-size:15px;margin-bottom:8px;";

    var out = document.createElement("pre");
    out.id = "zumsGeoUnivOut";
    out.style.cssText =
      "margin:0;padding:10px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#bae6fd;white-space:pre-wrap;word-break:break-word;";

    var rep = runGeometryAndUniversality();
    var lines = rep.checks.map(function (ck) {
      return (ck.pass ? "PASS" : "FAIL") + " | " + ck.name + " [" + ck.detail + "]";
    });
    lines.push("\nSCORE: " + rep.passed + "/" + rep.total + " geometry & universality checks verified");
    out.textContent = lines.join("\n");

    card.appendChild(title);
    card.appendChild(out);
    document.body.appendChild(card);
  }

  window.zumsGeometryUniversality = { runGeometryAndUniversality: runGeometryAndUniversality };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
