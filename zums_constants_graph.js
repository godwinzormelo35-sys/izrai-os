(function () {
  "use strict";

  function getSI() {
    var z = window.zumsConstants;
    var N_A = z ? z.N_A : 6.02214076e23;
    var k_B = z ? z.k_B : 1.380649e-23;
    var R = z ? z.R : N_A * k_B;
    var c = z ? z.c : 299792458;
    var h = z ? z.h : 6.62607015e-34;
    return { N_A: N_A, k_B: k_B, R: R, c: c, h: h };
  }

  function samplePanels(sampleGrams) {
    var si = getSI();
    var grams = Math.max(0.1, Number(sampleGrams) || 10);
    var maxMol = Math.max(0.5, grams / 18.01528);

    var avogadroPts = [];
    var gasPts = [];
    var lightPts = [];
    var planckPts = [];
    var steps = 10;

    for (var i = 0; i <= steps; i++) {
      var frac = i / steps;
      var nMol = frac * maxMol;
      avogadroPts.push({ x: nMol, y: (nMol * si.N_A) / 1e23 });

      var T = 200 + frac * 400;
      gasPts.push({ x: T, y: si.R * T });

      var fTHz = 100 + frac * 600;
      var fHz = fTHz * 1e12;
      lightPts.push({ x: fTHz, y: (si.c / fHz) * 1e9 });
      planckPts.push({ x: fTHz, y: (si.h * fHz) / 1.602176634e-19 });
    }

    return {
      si: si,
      panels: [
        { title: "1. N_A: N = n * N_A (slope = N_A)", xLbl: "n (mol)", yLbl: "N (x10^23)", color: "#38bdf8", pts: avogadroPts },
        { title: "2. R: PV/n = R * T (slope = R)", xLbl: "T (K)", yLbl: "PV/n (J/mol)", color: "#34d399", pts: gasPts },
        { title: "3. c: lambda = c / f (lambda*f = c)", xLbl: "f (THz)", yLbl: "lambda (nm)", color: "#facc15", pts: lightPts },
        { title: "4. h: E = h * f (slope = h)", xLbl: "f (THz)", yLbl: "E (eV)", color: "#f472b6", pts: planckPts }
      ]
    };
  }

  function drawConstantsGraph(canvas, sampleGrams) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    var data = samplePanels(sampleGrams);
    var cellW = w / 2;
    var cellH = h / 2;

    data.panels.forEach(function (panel, idx) {
      var col = idx % 2;
      var row = Math.floor(idx / 2);
      var ox = col * cellW;
      var oy = row * cellH;
      var padL = 44, padR = 14, padT = 26, padB = 26;
      var pw = cellW - padL - padR;
      var ph = cellH - padT - padB;

      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1;
      ctx.strokeRect(ox + 4, oy + 4, cellW - 8, cellH - 8);

      var xs = panel.pts.map(function (p) { return p.x; });
      var ys = panel.pts.map(function (p) { return p.y; });
      var minX = Math.min.apply(null, xs);
      var maxX = Math.max.apply(null, xs);
      var minY = Math.min.apply(null, ys);
      var maxY = Math.max.apply(null, ys);
      var spanX = maxX - minX || 1;
      var spanY = maxY - minY || 1;

      ctx.strokeStyle = panel.color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      panel.pts.forEach(function (p, i) {
        var px = ox + padL + ((p.x - minX) / spanX) * pw;
        var py = oy + padT + ph - ((p.y - minY) / spanY) * ph;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = panel.color;
      ctx.font = "10.5px monospace";
      ctx.fillText(panel.title, ox + 10, oy + 17);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "9.5px monospace";
      ctx.fillText(maxY.toFixed(1), ox + 8, oy + padT + 6);
      ctx.fillText(minY.toFixed(1), ox + 8, oy + padT + ph);
      ctx.fillText(panel.xLbl + ": " + minX.toFixed(0) + "-" + maxX.toFixed(0), ox + padL, oy + cellH - 9);
    });

    return data;
  }

  function mount() {
    if (document.getElementById("zumsConstantsGraphCard")) return;
    var card = document.createElement("section");
    card.id = "zumsConstantsGraphCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto 28px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "How ZUMS Derives N_A, R, c, and h (Slope & Hyperbola Curves)";
    title.style.cssText = "font-weight:800;font-size:15px;margin-bottom:8px;";

    var canvas = document.createElement("canvas");
    canvas.id = "zumsConstantsGraphCanvas";
    canvas.width = 620;
    canvas.height = 320;
    canvas.style.cssText = "width:100%;height:auto;border-radius:10px;border:1px solid #1e293b;display:block;";

    var info = document.createElement("div");
    info.id = "zumsConstantsGraphInfo";
    info.style.cssText = "margin-top:8px;font:12px/1.5 monospace;color:#bae6fd;";

    var massInput = document.getElementById("inMass");
    function update() {
      var grams = massInput ? Math.max(0.1, Number(massInput.value) || 10) : 10;
      var d = drawConstantsGraph(canvas, grams);
      info.textContent =
        "Slopes: N_A=" + d.si.N_A.toExponential(3) + " /mol" +
        " | R=" + d.si.R.toFixed(4) + " J/(mol*K)" +
        " | c=" + d.si.c + " m/s" +
        " | h=" + d.si.h.toExponential(3) + " J*s";
    }

    if (massInput) massInput.addEventListener("input", update);
    card.appendChild(title);
    card.appendChild(canvas);
    card.appendChild(info);
    document.body.appendChild(card);
    update();
  }

  window.zumsConstantsGraph = {
    samplePanels: samplePanels,
    drawConstantsGraph: drawConstantsGraph
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
