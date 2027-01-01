(function () {
  "use strict";

  var G = 6.67430e-11;
  var C = 299792458;

  function schwarzschildRadius(massKg) {
    var m = Math.max(0, Number(massKg) || 0);
    return (2 * G * m) / (C * C);
  }

  function flammZ(rOverRs) {
    var u = Number(rOverRs);
    if (!(u >= 1)) return 0;
    return 2 * Math.sqrt(u - 1);
  }

  function drawWell(canvas, massScale) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    var cx = w / 2;
    var topY = 34;
    var maxU = 12;
    var depthScale = 22 * Math.max(0.4, Math.min(2.2, massScale));
    var maxZ = flammZ(maxU);

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (var ring = 1; ring <= 5; ring++) {
      var uRing = 1 + ((maxU - 1) * ring) / 5;
      var rx = (uRing / maxU) * (w * 0.44);
      var ry = topY + (maxZ - flammZ(uRing)) * depthScale;
      ctx.beginPath();
      ctx.ellipse(cx, ry, rx, Math.max(4, rx * 0.14), 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (var s = -5; s <= 5; s++) {
      ctx.strokeStyle = s === 0 ? "#facc15" : "#38bdf8";
      ctx.lineWidth = s === 0 ? 2 : 1.25;
      ctx.beginPath();
      var steps = 60;
      for (var i = 0; i <= steps; i++) {
        var t = -1 + (2 * i) / steps;
        var x = cx + t * (w * 0.44);
        var radial = Math.sqrt(t * t + Math.pow(s / 6.5, 2)) * maxU;
        var u = Math.max(1, Math.min(maxU, radial));
        var y = topY + (maxZ - flammZ(u)) * depthScale;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(cx, topY + maxZ * depthScale, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  function mount() {
    if (document.getElementById("zumsSpacetimeCard")) return;
    var card = document.createElement("section");
    card.id = "zumsSpacetimeCard";
    card.style.cssText =
      "max-width:680px;margin:14px auto;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";

    var title = document.createElement("div");
    title.textContent = "Spacetime Curvature (Flamm Paraboloid Embedding)";
    title.style.cssText = "font-weight:800;font-size:15px;margin-bottom:8px;";

    var canvas = document.createElement("canvas");
    canvas.id = "zumsSpacetimeCanvas";
    canvas.width = 600;
    canvas.height = 220;
    canvas.style.cssText = "width:100%;height:auto;border-radius:10px;border:1px solid #1e293b;display:block;";

    var readout = document.createElement("div");
    readout.id = "zumsSpacetimeInfo";
    readout.style.cssText = "margin-top:8px;font:12px/1.5 monospace;color:#93c5fd;";

    var massInput = document.getElementById("inMass");
    function update() {
      var grams = massInput ? Number(massInput.value) || 10 : 10;
      var kg = grams / 1000;
      var rs = schwarzschildRadius(kg);
      var scale = Math.log10(Math.max(1, grams) + 9);
      drawWell(canvas, scale);
      readout.textContent =
        "Sample m = " + grams.toFixed(3) + " g (" + kg.toExponential(2) + " kg)" +
        " | r_s = 2GM/c^2 = " + rs.toExponential(3) + " m" +
        " | Earth ref r_s = " + schwarzschildRadius(5.9722e24).toExponential(3) + " m";
    }

    if (massInput) massInput.addEventListener("input", update);
    card.appendChild(title);
    card.appendChild(canvas);
    card.appendChild(readout);
    document.body.appendChild(card);
    update();
  }

  window.zumsSpacetime = { schwarzschildRadius: schwarzschildRadius, flammZ: flammZ, drawWell: drawWell };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
