(function () {
  "use strict";

  function redshiftFactor(rOverRs) {
    var u = Number(rOverRs);
    if (!(u > 1)) return 0;
    return Math.sqrt(1 - 1 / u);
  }

  function sampleCoupledCurve(mode, grams, tensionN, lengthM) {
    var st = window.zumsSpacetime;
    var str = window.zumsString;
    var mu = Math.max(1e-6, (Math.max(0.1, Number(grams) || 10) / 1000) / Math.max(1e-6, Number(lengthM) || 1));
    var fEmit = str && typeof str.harmonicFreq === "function"
      ? str.harmonicFreq(mode, lengthM, tensionN, mu)
      : (mode / (2 * lengthM)) * Math.sqrt(tensionN / mu);

    var pts = [];
    var steps = 44;
    for (var i = 0; i <= steps; i++) {
      var u = 1.05 + (i / steps) * (12 - 1.05);
      var z = st && typeof st.flammZ === "function" ? st.flammZ(u) : 2 * Math.sqrt(u - 1);
      var gFac = redshiftFactor(u);
      pts.push({
        u: u,
        z: z,
        fObs: fEmit * gFac,
        gFac: gFac
      });
    }
    return { fEmit: fEmit, pts: pts };
  }

  function drawCoupledGraph(canvas, mode, grams) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    var data = sampleCoupledCurve(mode, grams, 40, 1.0);
    var pts = data.pts;
    var padL = 52, padR = 52, padT = 26, padB = 30;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var maxZ = pts[pts.length - 1].z || 1;
    var maxF = Math.max(1e-3, data.fEmit);

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (var g = 0; g <= 3; g++) {
      var gy = padT + (plotH * g) / 3;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    pts.forEach(function (p, idx) {
      var x = padL + ((p.u - 1.05) / (12 - 1.05)) * plotW;
      var y = padT + plotH - (p.z / maxZ) * plotH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    pts.forEach(function (p, idx) {
      var x = padL + ((p.u - 1.05) / (12 - 1.05)) * plotW;
      var y = padT + plotH - (p.fObs / maxF) * plotH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = "#38bdf8";
    ctx.font = "11px monospace";
    ctx.fillText("Flamm z(u)", padL, 16);
    ctx.fillStyle = "#facc15";
    ctx.fillText("Redshifted f_obs(u) [Hz]", padL + 95, 16);
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("u = r / r_s (1.05 to 12.0)", padL + plotW * 0.3, h - 8);
    ctx.fillText(maxZ.toFixed(1), 8, padT + 4);
    ctx.fillText("0.0", 8, padT + plotH + 4);
    ctx.fillText(maxF.toFixed(0) + "Hz", w - padR + 4, padT + 4);
    ctx.fillText("0Hz", w - padR + 4, padT + plotH + 4);
    return data;
  }

  function mount() {
    if (document.getElementById("zumsCoupledCard")) return;
    var card = document.createElement("section");
    card.id = "zumsCoupledCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto 28px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;";

    var title = document.createElement("div");
    title.textContent = "Coupled Graph: Gravity Curvature vs String Frequency";
    title.style.cssText = "font-weight:800;font-size:15px;";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Mode n+1";
    btn.style.cssText = "min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid #facc15;background:#854d0e;color:#fef9c3;font-weight:700;cursor:pointer;";

    head.appendChild(title);
    head.appendChild(btn);

    var canvas = document.createElement("canvas");
    canvas.id = "zumsCoupledCanvas";
    canvas.width = 600;
    canvas.height = 220;
    canvas.style.cssText = "width:100%;height:auto;border-radius:10px;border:1px solid #1e293b;display:block;";

    var info = document.createElement("div");
    info.id = "zumsCoupledInfo";
    info.style.cssText = "margin-top:8px;font:12px/1.5 monospace;color:#fde68a;";

    var mode = 3;
    var massInput = document.getElementById("inMass");
    function update() {
      var grams = massInput ? Math.max(0.1, Number(massInput.value) || 10) : 10;
      var out = drawCoupledGraph(canvas, mode, grams);
      var near = out.pts[0];
      var far = out.pts[out.pts.length - 1];
      info.textContent =
        "Mode n=" + mode +
        " | f_emit=" + out.fEmit.toFixed(2) + " Hz" +
        " | f_obs(u=1.05)=" + near.fObs.toFixed(2) + " Hz" +
        " | f_obs(u=12)=" + far.fObs.toFixed(2) + " Hz";
    }

    btn.addEventListener("click", function () {
      mode = mode >= 6 ? 1 : mode + 1;
      update();
    });
    if (massInput) massInput.addEventListener("input", update);

    card.appendChild(head);
    card.appendChild(canvas);
    card.appendChild(info);
    document.body.appendChild(card);
    update();
  }

  window.zumsGravityStringGraph = {
    redshiftFactor: redshiftFactor,
    sampleCoupledCurve: sampleCoupledCurve,
    drawCoupledGraph: drawCoupledGraph
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
