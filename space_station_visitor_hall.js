(function () {
  var USGS_URL = "https://usgs.gov";
  var NOAA_KP_URL = "https://noaa.gov";
  var LEO_PERIOD_S = 5554.7;
  var V_ORB_MS = 7668.1;
  var G_408_MS2 = 8.66;

  var state = {
    ppWhole: 100,
    calOffset: 0,
    autoVoice: false,
    telecastActive: true,
    waveHistory: [],
    kpLatest: null,
    latestQuake: "Waiting for USGS feed...",
    tick: 0,
    pollTimer: null,
    animTimer: null,
    commentTimer: null,
    commentIndex: 0
  };

  for (var i = 0; i < 48; i++) {
    state.waveHistory.push(Math.sin(i * 0.25) * 0.5);
  }

  function buildCommentaryLines() {
    var kpText = state.kpLatest !== null ? "NOAA planetary K-index is " + state.kpLatest.toFixed(2) + "." : "NOAA K-index poll pending.";
    var phase = ((Date.now() / 1000) % LEO_PERIOD_S) / LEO_PERIOD_S;
    var deg = (phase * 360).toFixed(1);
    return [
      "Orbit telemetry: phase " + deg + " degrees, circular speed " + V_ORB_MS + " m/s, gravity " + G_408_MS2 + " m/s² at 408 km.",
      "Space weather: " + kpText + " Calibration offset is " + state.calOffset.toFixed(2) + ".",
      "Spectroscopy lab: whole-number purity pp = " + state.ppWhole + " (fraction " + (state.ppWhole / 100).toFixed(2) + ").",
      "Live discovery feed: " + state.latestQuake
    ];
  }

  function speakLine(text) {
    if (!state.autoVoice || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.rate = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function pushCommentary() {
    var lines = buildCommentaryLines();
    var line = lines[state.commentIndex % lines.length];
    state.commentIndex += 1;
    var log = document.getElementById("hallAutoCommentary");
    if (log) {
      var stamp = new Date().toISOString().slice(11, 19) + " UTC";
      log.textContent = "[" + stamp + "] " + line;
    }
    speakLine(line);
  }

  async function pollDiscoveries() {
    try {
      var r1 = await fetch(USGS_URL);
      if (r1.ok) {
        var d1 = await r1.json();
        var f = d1 && d1.features && d1.features[0];
        if (f && f.properties) {
          var mag = Number(f.properties.mag || 0);
          var energyJ = Math.pow(10, 4.8 + 1.5 * mag);
          state.latestQuake =
            "M" + mag.toFixed(1) + " " + (f.properties.place || "event") +
            " (Es ≈ " + energyJ.toExponential(2) + " J)";
        }
      }
    } catch (_) {}

    try {
      var r2 = await fetch(NOAA_KP_URL);
      if (r2.ok) {
        var d2 = await r2.json();
        if (Array.isArray(d2) && d2.length) {
          var last = d2[d2.length - 1];
          var kpVal = Number(last.kp_index ?? last.kp ?? 0);
          if (!Number.isNaN(kpVal)) state.kpLatest = kpVal;
        }
      }
    } catch (_) {}

    var qEl = document.getElementById("hallLiveDiscovery");
    if (qEl) qEl.textContent = state.latestQuake;
    var kEl = document.getElementById("hallKpReadout");
    if (kEl) kEl.textContent = state.kpLatest !== null ? state.kpLatest.toFixed(2) : "—";
  }

  function drawCanvas() {
    var cv = document.getElementById("hallSimCanvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    var w = cv.width;
    var h = cv.height;

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(56,189,248,0.14)";
    ctx.lineWidth = 1;
    for (var gx = 0; gx <= w; gx += 32) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (var gy = 0; gy <= h; gy += 30) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Left: orbital ring + moving station marker (UTC-synced 5554.7 s period)
    var cx = 74;
    var cy = h / 2;
    var rx = 50;
    var ry = 36;
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#0ea5e9";
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();

    var theta = (((Date.now() / 1000) % LEO_PERIOD_S) / LEO_PERIOD_S) * Math.PI * 2;
    var sx = cx + Math.cos(theta) * rx;
    var sy = cy + Math.sin(theta) * ry;
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 9px monospace";
    ctx.fillText("LEO 408 km", 42, h - 8);

    // Right: simulated carrier wave + purity/calibration scaling
    state.tick += 0.22;
    var amp = (state.ppWhole / 100) * 0.85;
    var sample = Math.sin(state.tick) * amp + state.calOffset * 0.1;
    state.waveHistory.push(sample);
    if (state.waveHistory.length > 48) state.waveHistory.shift();

    var x0 = 144;
    var plotW = w - x0 - 12;
    var midY = h / 2;
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i < state.waveHistory.length; i++) {
      var px = x0 + (i / (state.waveHistory.length - 1)) * plotW;
      var py = midY - Math.max(-1, Math.min(1, state.waveHistory[i])) * (h * 0.34);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#86efac";
    ctx.fillText("SIM WAVE • pp=" + state.ppWhole + " cal=" + state.calOffset.toFixed(2), x0, 14);
  }

  function startLoops() {
    if (!state.animTimer) state.animTimer = setInterval(drawCanvas, 120);
    if (!state.pollTimer) {
      pollDiscoveries();
      state.pollTimer = setInterval(pollDiscoveries, 60000);
    }
    if (!state.commentTimer) {
      pushCommentary();
      state.commentTimer = setInterval(pushCommentary, 9000);
    }
  }

  function stopLoops() {
    if (state.animTimer) { clearInterval(state.animTimer); state.animTimer = null; }
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
    if (state.commentTimer) { clearInterval(state.commentTimer); state.commentTimer = null; }
  }

  function renderHall() {
    var view = document.documentElement.getAttribute("data-core7-view") || "";
    var existing = document.getElementById("stationTourHall");
    if (!/space|mission/i.test(view)) {
      stopLoops();
      if (existing) existing.style.display = "none";
      return;
    }

    if (!existing) {
      existing = document.createElement("section");
      existing.id = "stationTourHall";
      existing.style.cssText =
        "width:100%;max-width:100%;margin:12px 0;padding:12px;border-radius:12px;" +
        "border:1px solid rgba(56,189,248,0.5);background:#071224;color:#e2e8f0;" +
        "font:500 12px/1.4 system-ui,sans-serif;box-sizing:border-box;";
      existing.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">' +
          '<strong style="color:#38bdf8;font-size:14px;">SPACE STATION VISITOR &amp; TELEMETRY HALL</strong>' +
          '<span style="font-size:10px;padding:2px 7px;border-radius:999px;background:#082f49;color:#7dd3fc;">AUTO</span>' +
        "</div>" +
        '<canvas id="hallSimCanvas" width="340" height="124" style="width:100%;height:auto;border-radius:8px;border:1px solid #1e293b;display:block;margin-bottom:8px;"></canvas>' +
        '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:8px;font-size:11px;">' +
          '<div style="background:#020617;padding:6px;border-radius:7px;border:1px solid #1e293b;"><div style="color:#7dd3fc;font-size:10px;">RADIO LINK</div><div>299,792,458 m/s</div></div>' +
          '<div style="background:#020617;padding:6px;border-radius:7px;border:1px solid #1e293b;"><div style="color:#7dd3fc;font-size:10px;">NOAA Kp (LIVE)</div><div id="hallKpReadout">—</div></div>' +
          '<div style="background:#020617;padding:6px;border-radius:7px;border:1px solid #1e293b;"><div style="color:#7dd3fc;font-size:10px;">ORBIT SPEED</div><div>7,668.1 m/s</div></div>' +
        "</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
          '<button type="button" id="hallCalZero" style="padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#e0f2fe;font-size:11px;font-weight:700;">Calibrate Zero</button>' +
          '<button type="button" id="hallCalStep" style="padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#e0f2fe;font-size:11px;font-weight:700;">Offset +0.5</button>' +
          '<button type="button" id="hallTvCastBtn" style="padding:6px 8px;border-radius:6px;border:1px solid #4ade80;background:#0f172a;color:#bbf7d0;font-size:11px;font-weight:700;">TV Telecast On/Off</button>' +
          '<button type="button" id="hallVoiceBtn" style="padding:6px 8px;border-radius:6px;border:1px solid #facc15;background:#0f172a;color:#fef08a;font-size:11px;font-weight:700;">Enable Auto Voice</button>' +
        "</div>" +
        '<label for="hallPpSlider" style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">' +
          '<span>Sample Purity (whole number pp: 0–100)</span>' +
          '<span id="hallPpLabel">pp = 100</span>' +
        "</label>" +
        '<input id="hallPpSlider" type="range" min="0" max="100" step="1" value="100" style="width:100%;margin-bottom:8px;" />' +
        '<div style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e293b;margin-bottom:6px;font-size:11px;">' +
          '<strong style="color:#7dd3fc;">LIVE DISCOVERY (USGS): </strong>' +
          '<span id="hallLiveDiscovery">Connecting...</span>' +
        "</div>" +
        '<div id="hallAutoCommentary" style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e3a5f;font:600 11px/1.35 monospace;color:#86efac;">Initializing auto-commentary...</div>';

      var anchor = document.getElementById("mcCastPanel");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(existing, anchor.nextSibling);
      else document.body.insertBefore(existing, document.body.firstChild);

      document.getElementById("hallCalZero").addEventListener("click", function () {
        state.calOffset = 0;
        pushCommentary();
      });
      document.getElementById("hallCalStep").addEventListener("click", function () {
        state.calOffset = Number(((state.calOffset + 0.5) % 2.5).toFixed(2));
        pushCommentary();
      });
      document.getElementById("hallTvCastBtn").addEventListener("click", function () {
        state.telecastActive = !state.telecastActive;
        if (window.missionCastTV) {
          if (state.telecastActive) window.missionCastTV.load();
          else window.missionCastTV.stop(true);
        }
      });
      document.getElementById("hallVoiceBtn").addEventListener("click", function (e) {
        state.autoVoice = !state.autoVoice;
        e.currentTarget.textContent = state.autoVoice ? "Auto Voice: ON" : "Enable Auto Voice";
        if (state.autoVoice) pushCommentary();
      });
      document.getElementById("hallPpSlider").addEventListener("input", function (e) {
        state.ppWhole = Math.min(100, Math.max(0, Math.round(Number(e.target.value))));
        var lbl = document.getElementById("hallPpLabel");
        if (lbl) lbl.textContent = "pp = " + state.ppWhole;
      });
    }

    existing.style.display = "block";
    startLoops();
  }

  window.stationVisitorHall = { render: renderHall, state: state };
  new MutationObserver(renderHall).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-core7-view"]
  });
  document.addEventListener("DOMContentLoaded", renderHall);
})();
