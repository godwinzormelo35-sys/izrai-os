(function () {
  var listeners = [];
  var radioVoice = false;
  var lastSpoken = "";
  var snapshot = {
    updatedUtc: new Date().toISOString().slice(11, 19) + " UTC",
    earth: "Waiting for Earth scan",
    atmos: "Waiting for Accra scan",
    space: "Waiting for Space scan",
    ppWhole: 100,
    cosmic: "LEO Station (408 km)",
    specimen: "None selected"
  };

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(snapshot);
      } catch (_) {}
    });
  }

  function publish(patch) {
    if (!patch || typeof patch !== "object") return;
    Object.keys(patch).forEach(function (k) {
      snapshot[k] = patch[k];
    });
    snapshot.updatedUtc = new Date().toISOString().slice(11, 19) + " UTC";
    notify();
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return;
    listeners.push(fn);
    fn(snapshot);
  }

  function formatTvLine(snap) {
    return (
      "[TV " + snap.updatedUtc + "] " +
      "EARTH: " + snap.earth + " | " +
      "ATMOS: " + snap.atmos + " | " +
      "SPACE: " + snap.space + " | " +
      "SCALE: " + snap.cosmic + " | " +
      "SPECIMEN: " + snap.specimen + " | " +
      "pp=" + snap.ppWhole
    );
  }

  function formatRadioScript(snap) {
    return (
      "Radio update at " + snap.updatedUtc + ". " +
      "Earth: " + snap.earth + ". " +
      "Accra atmosphere: " + snap.atmos + ". " +
      "Space: " + snap.space + ". " +
      "Scale: " + snap.cosmic + ". " +
      "Specimen: " + snap.specimen + ", purity p p " + snap.ppWhole + "."
    );
  }

  function speakRadio(script) {
    if (!radioVoice || script === lastSpoken || !("speechSynthesis" in window)) return;
    lastSpoken = script;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(script);
      u.rate = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function pullDomIntoBus() {
    var eEl = document.getElementById("hallEarthScan");
    var aEl = document.getElementById("hallAtmosScan");
    var sEl = document.getElementById("hallSpaceScan");
    var cEl = document.getElementById("hallCosmicReadout");
    var ppEl = document.getElementById("hallPpSlider");
    publish({
      earth: eEl ? eEl.textContent : snapshot.earth,
      atmos: aEl ? aEl.textContent : snapshot.atmos,
      space: sEl ? sEl.textContent : snapshot.space,
      cosmic: cEl && cEl.textContent ? cEl.textContent : snapshot.cosmic,
      ppWhole: ppEl ? Math.min(100, Math.max(0, Math.round(Number(ppEl.value)))) : snapshot.ppWhole
    });
  }

  function mountUnifiedBar() {
    var hall = document.getElementById("stationTourHall");
    if (!hall || document.getElementById("hallUnifiedFeed")) return;

    var wrap = document.createElement("div");
    wrap.id = "hallUnifiedFeed";
    wrap.style.cssText =
      "margin-top:8px;padding:8px;border-radius:8px;background:#04101f;" +
      "border:1px solid #38bdf8;display:grid;gap:6px;font:600 11px/1.4 monospace;";
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
        '<span style="color:#7dd3fc;">UNIFIED TV + RADIO COMMENTARY</span>' +
        '<button type="button" id="hallUnifiedVoiceBtn" style="padding:4px 7px;border-radius:5px;border:1px solid #facc15;background:#0f172a;color:#fef08a;font:700 10px system-ui,sans-serif;">Radio Voice: OFF</button>' +
      "</div>" +
      '<div id="hallTvTicker" style="color:#bae6fd;"></div>' +
      '<div id="hallRadioFeed" style="color:#fde68a;"></div>';
    hall.appendChild(wrap);

    document.getElementById("hallUnifiedVoiceBtn").addEventListener("click", function (ev) {
      radioVoice = !radioVoice;
      ev.currentTarget.textContent = radioVoice ? "Radio Voice: ON" : "Radio Voice: OFF";
      if (radioVoice) {
        lastSpoken = "";
        speakRadio(formatRadioScript(snapshot));
      } else if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    });

    subscribe(function (snap) {
      var tvLine = formatTvLine(snap);
      var radioLine = formatRadioScript(snap);

      var tvEl = document.getElementById("hallTvTicker");
      var rEl = document.getElementById("hallRadioFeed");
      var comm = document.getElementById("hallAutoCommentary");
      var castStatus = document.getElementById("mcCastStatus");

      if (tvEl) tvEl.textContent = tvLine;
      if (rEl) rEl.textContent = "[RADIO " + snap.updatedUtc + "] " + radioLine;
      if (comm) comm.textContent = tvLine;
      if (castStatus) castStatus.textContent = "SYNC " + snap.updatedUtc + " | pp=" + snap.ppWhole + " | " + snap.specimen;

      speakRadio(radioLine);
    });

    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      if (t.closest && (t.closest("[data-cosmic-idx]") || t.closest("#hallRefreshScan") || t.closest("#hallCalZero") || t.closest("#hallCalStep"))) {
        setTimeout(pullDomIntoBus, 80);
      }
      var card = t.closest && t.closest("#hallSpecimenDeck div");
      if (card && card.textContent && card.textContent.indexOf("•") !== -1) {
        var firstLine = card.textContent.trim().split("\n")[0].slice(0, 80);
        publish({ specimen: firstLine });
      }
    });

    document.addEventListener("input", function (ev) {
      if (ev.target && ev.target.id === "hallPpSlider") {
        pullDomIntoBus();
      }
    });

    pullDomIntoBus();
    setInterval(pullDomIntoBus, 15000);
  }

  window.ZML_UNIFIED_BUS = {
    publish: publish,
    subscribe: subscribe,
    getSnapshot: function () { return Object.assign({}, snapshot); }
  };

  mountUnifiedBar();
  new MutationObserver(mountUnifiedBar).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
(function () {
  var LEO_PERIOD_S = 5554.7;
  var trace = [];
  for (var i = 0; i < 44; i++) trace.push(0);

  function mountSimCanvas() {
    var wrap = document.getElementById("hallUnifiedFeed");
    if (!wrap || document.getElementById("hallUnifiedCanvas")) return;
    var cv = document.createElement("canvas");
    cv.id = "hallUnifiedCanvas";
    cv.width = 340;
    cv.height = 96;
    cv.style.cssText =
      "width:100%;height:auto;border-radius:6px;border:1px solid #1e3a5f;display:block;background:#020617;";
    wrap.insertBefore(cv, wrap.children[1] || null);
  }

  function drawSim() {
    var cv = document.getElementById("hallUnifiedCanvas");
    if (!cv || !window.ZML_UNIFIED_BUS) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;

    var snap = window.ZML_UNIFIED_BUS.getSnapshot();
    var ppWhole = Math.min(100, Math.max(1, Math.round(Number(snap.ppWhole || 100))));
    var ppFrac = ppWhole / 100;
    var sgMatch = String(snap.atmos || "").match(/S\.g\s*=\s*([0-9.]+)/);
    var sg = sgMatch ? Math.max(Number(sgMatch[1]), 1e-6) : 0.00116;

    // Same dimensionless radical ratio used in the model check (rho_0 = 1000 kg/m^3)
    var radical = (40.0 * 0.02896) / (1000.0 * sg * ppFrac * 1.0);
    var phase = ((Date.now() / 1000) % LEO_PERIOD_S) / LEO_PERIOD_S;
    var modelVal = -10.04 * 0.1 * Math.sqrt(Math.max(0, radical)) * Math.cos(phase * Math.PI * 2);

    trace.push(Math.max(-1, Math.min(1, modelVal / 10.5)));
    if (trace.length > 44) trace.shift();

    var w = cv.width;
    var h = cv.height;
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    // Progress bar for UTC-synced 5554.7 s orbital cycle
    ctx.fillStyle = "rgba(56,189,248,0.22)";
    ctx.fillRect(10, 18, w - 20, 6);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(10, 18, (w - 20) * phase, 6);

    // Live model trace
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var i = 0; i < trace.length; i++) {
      var x = 10 + (i / (trace.length - 1)) * (w - 20);
      var y = 58 - trace[i] * 22;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = "#bae6fd";
    ctx.font = "600 9px monospace";
    ctx.fillText(
      "SIM • phase=" + (phase * 360).toFixed(1) + "° | S.g=" + sg.toFixed(5) + " | pp=" + ppWhole,
      10,
      12
    );
    ctx.fillStyle = "#fde68a";
    ctx.fillText(String(snap.cosmic || "LEO 408 km").slice(0, 48), 10, h - 18);
    ctx.fillStyle = "#86efac";
    ctx.fillText(String(snap.earth || "Earth poll pending").slice(0, 48), 10, h - 6);
  }

  mountSimCanvas();
  new MutationObserver(mountSimCanvas).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
  setInterval(drawSim, 200);
})();
