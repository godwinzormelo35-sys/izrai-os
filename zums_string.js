(function () {
  "use strict";

  function harmonicFreq(n, lengthM, tensionN, muKgPerM) {
    var mode = Math.max(1, Math.round(Number(n) || 1));
    var L = Math.max(1e-6, Number(lengthM) || 1);
    var T = Math.max(0, Number(tensionN) || 0);
    var mu = Math.max(1e-9, Number(muKgPerM) || 1e-3);
    return (mode / (2 * L)) * Math.sqrt(T / mu);
  }

  function openWaveY(xNorm, n, phase) {
    return Math.sin(n * Math.PI * xNorm) * Math.cos(phase || 0);
  }

  function closedLoopR(theta, n, amp, phase) {
    return 1 + amp * Math.cos(n * theta) * Math.cos(phase || 0);
  }

  function drawStringTest(canvas, mode, phase) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    var n = Math.max(1, Math.min(8, Math.round(Number(mode) || 3)));
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    var leftW = w * 0.62;
    var padX = 24;
    var midY = h * 0.52;
    var ampY = h * 0.3;

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, midY);
    ctx.lineTo(leftW - 12, midY);
    ctx.stroke();

    var colors = ["#38bdf8", "#34d399", "#facc15"];
    colors.forEach(function (col, idx) {
      var k = Math.max(1, n - (2 - idx));
      ctx.strokeStyle = col;
      ctx.lineWidth = idx === 2 ? 2.4 : 1.3;
      ctx.beginPath();
      for (var i = 0; i <= 80; i++) {
        var u = i / 80;
        var x = padX + u * (leftW - padX - 12);
        var y = midY - openWaveY(u, k, phase) * ampY * (idx === 2 ? 1 : 0.65);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    for (var node = 0; node <= n; node++) {
      var nx = padX + (node / n) * (leftW - padX - 12);
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.arc(nx, midY, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    var cx = leftW + (w - leftW) * 0.5;
    var cy = h * 0.52;
    var baseR = Math.min(w - leftW, h) * 0.3;

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var j = 0; j <= 96; j++) {
      var th = (j / 96) * Math.PI * 2;
      var r = baseR * closedLoopR(th, n, 0.22, phase);
      var px = cx + r * Math.cos(th);
      var py = cy + r * Math.sin(th);
      if (j === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "11px monospace";
    ctx.fillText("Open String (n=" + n + ", " + (n + 1) + " nodes)", padX, 18);
    ctx.fillText("Closed Loop (n=" + n + ")", cx - 54, 18);
  }

  function mount() {
    if (document.getElementById("zumsStringCard")) return;
    var card = document.createElement("section");
    card.id = "zumsStringCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;";

    var title = document.createElement("div");
    title.textContent = "String Test (Open Standing Wave & Closed Loop Modes)";
    title.style.cssText = "font-weight:800;font-size:15px;";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Next Mode (n+1)";
    btn.style.cssText = "min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;cursor:pointer;";

    head.appendChild(title);
    head.appendChild(btn);

    var canvas = document.createElement("canvas");
    canvas.id = "zumsStringCanvas";
    canvas.width = 600;
    canvas.height = 210;
    canvas.style.cssText = "width:100%;height:auto;border-radius:10px;border:1px solid #1e293b;display:block;";

    var info = document.createElement("div");
    info.id = "zumsStringInfo";
    info.style.cssText = "margin-top:8px;font:12px/1.5 monospace;color:#a7f3d0;";

    var mode = 3;
    var massInput = document.getElementById("inMass");
    function update() {
      var grams = massInput ? Math.max(0.1, Number(massInput.value) || 10) : 10;
      var mu = (grams / 1000) / 1.0;
      var T = 40;
      var f = harmonicFreq(mode, 1.0, T, mu);
      drawStringTest(canvas, mode, 0);
      info.textContent =
        "Mode n = " + mode +
        " | L = 1.00 m | T = " + T + " N | mu = " + mu.toFixed(4) + " kg/m" +
        " | f_" + mode + " = " + f.toFixed(2) + " Hz" +
        " | antinodes = " + mode + " | nodes = " + (mode + 1);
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

  window.zumsString = {
    harmonicFreq: harmonicFreq,
    openWaveY: openWaveY,
    closedLoopR: closedLoopR,
    drawStringTest: drawStringTest
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
