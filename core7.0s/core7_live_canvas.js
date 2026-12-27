/* Core7.OS Real-Time Live Interactive Telecast & Studio Annotation Canvas (60 FPS • 0B Disk) */
(function () {
  var drawing = false, color = "#38bdf8", pulse = 0;

  function mountLiveCanvas() {
    var host = document.getElementById("zmlMissionVisWrap") || document.getElementById("zmlCosmicMultiStage");
    if (!host || document.getElementById("zmlRealtimeLiveCanvas")) return;

    var box = document.createElement("div");
    box.style.cssText = "margin-top:6px;border:1px solid #10b981;border-radius:8px;background:#020617;overflow:hidden;font-family:sans-serif;";
    box.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:space-between;align-items:center;padding:5px 7px;background:#031c16;">' +
        '<span style="font-size:10px;font-weight:900;color:#34d399;">🎨 REAL-TIME LIVE CANVAS • TELECAST BOARD</span>' +
        '<div style="display:flex;gap:3px;">' +
          '<button type="button" onclick="window.zmlSetCanvasPen(\'#38bdf8\')" style="padding:3px 6px;border-radius:4px;background:#0284c7;color:#fff;border:none;font-size:9px;font-weight:900;">Cyan</button>' +
          '<button type="button" onclick="window.zmlSetCanvasPen(\'#facc15\')" style="padding:3px 6px;border-radius:4px;background:#eab308;color:#020617;border:none;font-size:9px;font-weight:900;">Gold</button>' +
          '<button type="button" onclick="window.zmlSetCanvasPen(\'#34d399\')" style="padding:3px 6px;border-radius:4px;background:#10b981;color:#020617;border:none;font-size:9px;font-weight:900;">Green</button>' +
          '<button type="button" onclick="window.zmlStampLiveCanvas()" style="padding:3px 6px;border-radius:4px;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;font-size:9px;font-weight:800;">⚡ Stamp</button>' +
          '<button type="button" onclick="window.zmlClearLiveCanvas()" style="padding:3px 6px;border-radius:4px;background:#0f172a;color:#f87171;border:1px solid #ef4444;font-size:9px;font-weight:800;">Clear</button>' +
          '<button type="button" onclick="window.zmlSaveLiveCanvas()" style="padding:3px 6px;border-radius:4px;background:#10b981;color:#020617;border:none;font-size:9px;font-weight:900;">💾 PNG</button>' +
        '</div>' +
      '</div>' +
      '<canvas id="zmlRealtimeLiveCanvas" width="720" height="220" style="width:100%;height:160px;display:block;touch-action:none;background:radial-gradient(circle at center,#041e2e 0%,#020617 100%);"></canvas>';
    host.parentElement.insertBefore(box, host.nextSibling);

    var c = document.getElementById("zmlRealtimeLiveCanvas");
    var ctx = c.getContext("2d");

    function drawBaseGrid() {
      ctx.strokeStyle = "rgba(56,189,248,0.12)";
      ctx.lineWidth = 1;
      for (var x = 0; x < c.width; x += 36) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, c.height); ctx.stroke(); }
      for (var y = 0; y < c.height; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 11px monospace";
      ctx.fillText("LIVE STUDIO BOARD • DRAW / ANNOTATE IN REAL TIME (SOUTH DAYI / ACCRA)", 12, 18);
    }
    drawBaseGrid();

    function getPos(e) {
      var r = c.getBoundingClientRect();
      var pt = e.touches ? e.touches[0] : e;
      return { x: (pt.clientX - r.left) * (c.width / r.width), y: (pt.clientY - r.top) * (c.height / r.height) };
    }

    function start(e) { drawing = true; var p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
    function move(e) {
      if (!drawing) return;
      e.preventDefault();
      var p = getPos(e);
      ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.lineTo(p.x, p.y); ctx.stroke();
    }
    function stop() { drawing = false; }

    c.addEventListener("pointerdown", start);
    c.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);

    window.zmlSetCanvasPen = function (col) { color = col; };
    window.zmlClearLiveCanvas = function () { ctx.clearRect(0, 0, c.width, c.height); drawBaseGrid(); };
    window.zmlStampLiveCanvas = function () {
      pulse++;
      var y = 44 + (pulse % 5) * 32;
      ctx.fillStyle = "#facc15"; ctx.font = "bold 12px monospace";
      ctx.fillText("● LIVE STAMP #" + pulse + ": 7(6.85+3.15)=70 • Z_uc=0.497 • UTC " + new Date().toISOString().slice(11, 19) + "Z", 14, y);
    };
    window.zmlSaveLiveCanvas = function () {
      var a = document.createElement("a");
      a.href = c.toDataURL("image/png");
      a.download = "ZorMeLo_Live_Canvas_" + Date.now() + ".png";
      a.click();
    };
  }

  setInterval(mountLiveCanvas, 650);
})();
