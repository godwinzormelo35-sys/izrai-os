(function () {
  "use strict";

  var CHANNELS = [
    { id: "cvAim1Sim", label: "AIM 1 · EARTH", color: "#38bdf8", freq: 2.2, sub: "Seismic / Crustal / Mineral Sweep" },
    { id: "cvAim2Sim", label: "AIM 2 · ATMOSPHERE", color: "#34d399", freq: 3.1, sub: "Troposphere / Aerosol / Ionosphere" },
    { id: "cvAim3Sim", label: "AIM 3 · SPACE", color: "#facc15", freq: 1.6, sub: "Solar Wind / Kp / Deep-Space Line" }
  ];

  function injectTableFit() {
    if (document.getElementById("zumcAimFitCss")) return;
    var st = document.createElement("style");
    st.id = "zumcAimFitCss";
    st.textContent =
      "table { width: 100% !important; table-layout: fixed !important; border-collapse: collapse; }\n" +
      "th, td { white-space: normal !important; word-break: break-word !important; overflow-wrap: anywhere !important; font-size: 11px !important; padding: 6px 4px !important; }\n" +
      "#cvAim1Sim, #cvAim2Sim, #cvAim3Sim { display: block !important; width: 100% !important; min-height: 150px !important; background: #020617 !important; border-radius: 8px; }";
    document.head.appendChild(st);
  }

  function drawFrame(cv, cfg, t) {
    var w = cv.width || 600;
    var h = cv.height || 170;
    if (cv.width < 300) cv.width = 600;
    if (cv.height < 120) cv.height = 170;
    w = cv.width;
    h = cv.height;
    var ctx = cv.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (var g = 1; g < 4; g++) {
      var gy = (h * g) / 4;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = cfg.color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (var x = 0; x <= w; x += 6) {
      var u = x / w;
      var env = 0.65 + 0.35 * Math.sin(u * Math.PI);
      var y = h * 0.52 + Math.sin(u * Math.PI * 2 * cfg.freq + t) * (h * 0.24) * env
        + Math.cos(u * Math.PI * 5 - t * 1.4) * (h * 0.08);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = cfg.color;
    ctx.font = "bold 12px monospace";
    ctx.fillText(cfg.label + " · LIVE", 10, 18);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "11px monospace";
    ctx.fillText(cfg.sub + " · " + new Date().toISOString().slice(11, 19) + "Z", 10, h - 10);
  }

  function start() {
    injectTableFit();
    var t = 0;
    function tick() {
      t += 0.14;
      CHANNELS.forEach(function (cfg) {
        var cv = document.getElementById(cfg.id);
        if (cv) drawFrame(cv, cfg, t);
      });
    }
    tick();
    setInterval(tick, 220);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
