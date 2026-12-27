(function () {
  var listeners = [];
  var radioVoice = false;
  var lastDigest = "";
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

  function cleanText(raw) {
    return String(raw || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function contentDigest(s) {
    return [s.earth, s.atmos, s.space, s.ppWhole, s.cosmic, s.specimen].join("|");
  }

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(snapshot);
      } catch (_) {}
    });
  }

  function publish(patch) {
    if (!patch || typeof patch !== "object") return;
    var next = Object.assign({}, snapshot);
    Object.keys(patch).forEach(function (k) {
      next[k] = k === "ppWhole" ? patch[k] : cleanText(patch[k]);
    });
    var digest = contentDigest(next);
    if (digest === lastDigest) return;
    lastDigest = digest;
    next.updatedUtc = new Date().toISOString().slice(11, 19) + " UTC";
    snapshot = next;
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
    return cleanText(
      "Radio update at " + snap.updatedUtc + ". " +
      "Earth: " + snap.earth + ". " +
      "Accra atmosphere: " + snap.atmos + ". " +
      "Space: " + snap.space + ". " +
      "Scale: " + snap.cosmic + ". " +
      "Specimen: " + snap.specimen + ", purity p p " + snap.ppWhole + "."
    );
  }

  function speakRadio(script, forceNow) {
    if (!radioVoice || !("speechSynthesis" in window)) return;
    if (!forceNow && (script === lastSpoken || window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      return;
    }
    lastSpoken = script;
    try {
      if (forceNow) window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(script);
      u.lang = "en-US";
      u.rate = 0.96;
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
      "border:1px solid #38bdf8;display:grid;gap:6px;font:600 11px/1.4 monospace;overflow-wrap:anywhere;";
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
        speakRadio(formatRadioScript(snapshot), true);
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

      speakRadio(radioLine, false);
    });

    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      if (t.closest && (t.closest("[data-cosmic-idx]") || t.closest("#hallRefreshScan") || t.closest("#hallCalZero") || t.closest("#hallCalStep"))) {
        setTimeout(pullDomIntoBus, 120);
      }
      var card = t.closest && t.closest("#hallSpecimenDeck div");
      if (card && card.textContent && card.textContent.indexOf("•") !== -1) {
        var firstLine = card.textContent.trim().split("\n")[0].slice(0, 80);
        publish({ specimen: firstLine });
      }
    });

    document.addEventListener("change", function (ev) {
      if (ev.target && ev.target.id === "hallPpSlider") {
        pullDomIntoBus();
      }
    });

    pullDomIntoBus();
    setInterval(pullDomIntoBus, 30000);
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
  var wakeSentinel = null;
  var radioActive = false;

  async function acquireWakeLock() {
    if (!radioActive || !("wakeLock" in navigator)) return;
    try {
      wakeSentinel = await navigator.wakeLock.request("screen");
      wakeSentinel.addEventListener("release", function () {
        wakeSentinel = null;
      });
    } catch (_) {}
  }

  function releaseWakeLock() {
    if (!wakeSentinel) return;
    try {
      wakeSentinel.release();
    } catch (_) {}
    wakeSentinel = null;
  }

  function updateMediaSession(active) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.playbackState = active ? "playing" : "paused";
      if (active && typeof window.MediaMetadata === "function") {
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: "Mission Control Radio Commentary",
          artist: "ZorMeLoCore7AA.OS",
          album: "Accra GMT Telemetry"
        });
      }
    } catch (_) {}
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("#hallUnifiedVoiceBtn") : null;
    if (!btn) return;
    setTimeout(function () {
      radioActive = /ON/i.test(btn.textContent || "");
      updateMediaSession(radioActive);
      if (radioActive) acquireWakeLock();
      else releaseWakeLock();
    }, 30);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && radioActive) {
      acquireWakeLock();
    }
  });
})();
(function () {
  var STATIONS = [
    { name: "Ghana (Accra)",       lat:  5.6037, lon:  -0.1870 },
    { name: "Kenya (Nairobi)",     lat: -1.2921, lon:  36.8219 },
    { name: "Egypt (Cairo)",       lat: 30.0444, lon:  31.2357 },
    { name: "UK (London)",         lat: 51.5072, lon:  -0.1276 },
    { name: "Japan (Tokyo)",       lat: 35.6762, lon: 139.6503 },
    { name: "Australia (Sydney)",  lat: -33.8688, lon: 151.2093 },
    { name: "USA (New York)",      lat: 40.7128, lon: -74.0060 }
  ];

  var url =
    "https://" + "api." + "open-meteo.com" + "/v1/forecast" +
    "?latitude=" + STATIONS.map(function (s) { return s.lat; }).join(",") +
    "&longitude=" + STATIONS.map(function (s) { return s.lon; }).join(",") +
    "&current=temperature_2m,surface_pressure";

  var timer = null;

  function mountPanel() {
    var hall = document.getElementById("stationTourHall");
    if (!hall || document.getElementById("hallSevenCountryCal")) return;
    var box = document.createElement("div");
    box.id = "hallSevenCountryCal";
    box.style.cssText =
      "margin-top:8px;padding:8px;border-radius:8px;background:#020617;" +
      "border:1px solid #1e3a5f;font:600 11px/1.35 monospace;color:#cbd5e1;";
    box.innerHTML =
      '<div style="color:#38bdf8;font-weight:800;margin-bottom:4px;">7-COUNTRY AUTONOMOUS S.g CALIBRATION</div>' +
      '<div id="hallSevenMean" style="color:#4ade80;margin-bottom:5px;">Polling 7 stations...</div>' +
      '<div id="hallSevenList" style="display:grid;grid-template-columns:1fr;gap:3px;font-size:10px;"></div>';
    hall.appendChild(box);
    pollSeven();
    if (!timer) timer = setInterval(pollSeven, 300000);
  }

  async function pollSeven() {
    var meanEl = document.getElementById("hallSevenMean");
    var listEl = document.getElementById("hallSevenList");
    if (!meanEl || !listEl) return;
    try {
      var res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      var data = await res.json();
      var rows = Array.isArray(data) ? data : [data];
      var sgs = [];
      var htmlRows = [];

      STATIONS.forEach(function (st, idx) {
        var cur = rows[idx] && rows[idx].current;
        if (!cur) return;
        var tC = Number(cur.temperature_2m);
        var pHpa = Number(cur.surface_pressure);
        if (!Number.isFinite(tC) || !Number.isFinite(pHpa)) return;
        var rho = (pHpa * 100.0) / (287.05 * (tC + 273.15));
        var sg = rho / 1000.0;
        sgs.push(sg);
        htmlRows.push(
          '<div style="display:flex;justify-content:space-between;gap:6px;">' +
            "<span>" + st.name + "</span>" +
            "<span>" + tC.toFixed(1) + "°C | " + pHpa.toFixed(0) + " hPa | S.g=" + sg.toFixed(5) + "</span>" +
          "</div>"
        );
      });

      if (sgs.length) {
        var meanSg = sgs.reduce(function (a, b) { return a + b; }, 0) / sgs.length;
        var summary = "7-site mean S.g = " + meanSg.toFixed(5) + " (" + sgs.length + "/7 live)";
        meanEl.textContent = summary;
        listEl.innerHTML = htmlRows.join("");
        if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
          window.ZML_UNIFIED_BUS.publish({ cal7: summary });
        }
      }
    } catch (err) {
      meanEl.textContent = "7-site calibration poll waiting (" + err.message + ")";
    }
  }

  mountPanel();
  new MutationObserver(mountPanel).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
(function () {
  function renderBaselineGraph() {
    var box = document.getElementById("hallSevenCountryCal");
    var listEl = document.getElementById("hallSevenList");
    if (!box || !listEl) return;

    var cv = document.getElementById("hallSevenChart");
    if (!cv) {
      cv = document.createElement("canvas");
      cv.id = "hallSevenChart";
      cv.width = 340;
      cv.height = 112;
      cv.style.cssText =
        "width:100%;height:auto;border-radius:6px;border:1px solid #1e3a5f;" +
        "background:#04101f;display:block;margin:6px 0;";
      box.insertBefore(cv, listEl);
    }

    var constBar = document.getElementById("hallSevenConstants");
    if (!constBar) {
      var k = window.ZML_CODATA_2022 || {
        c_m_s: 299792458,
        g_n_m_s2: 9.80665,
        G_m3_kg_s2: 6.67430e-11,
        h_J_Hz: 6.62607015e-34,
        kB_J_K: 1.380649e-23
      };
      constBar = document.createElement("div");
      constBar.id = "hallSevenConstants";
      constBar.style.cssText =
        "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;" +
        "margin-top:6px;padding-top:6px;border-top:1px solid #1e293b;" +
        "font:600 10px/1.3 monospace;color:#93c5fd;";
      constBar.innerHTML =
        "<div>c = " + k.c_m_s.toLocaleString() + " m/s</div>" +
        "<div>g_n = " + k.g_n_m_s2 + " m/s²</div>" +
        "<div>G = " + k.G_m3_kg_s2.toExponential(5) + "</div>" +
        "<div>h = " + k.h_J_Hz.toExponential(4) + "</div>" +
        "<div>k_B = " + k.kB_J_K.toExponential(4) + "</div>" +
        "<div>ρ₀ = 1000 kg/m³</div>";
      box.appendChild(constBar);
    }

    var entries = [];
    listEl.querySelectorAll("div").forEach(function (row) {
      var spans = row.querySelectorAll("span");
      if (spans.length < 2) return;
      var m = (spans[1].textContent || "").match(/S\.g=([0-9.]+)/);
      if (!m) return;
      var city = (spans[0].textContent || "").replace(/.*\(([^)]+)\).*/, "$1").slice(0, 6);
      entries.push({ label: city, sg: Number(m[1]) });
    });

    var ctx = cv.getContext("2d");
    if (!ctx) return;
    var w = cv.width;
    var h = cv.height;
    ctx.fillStyle = "#04101f";
    ctx.fillRect(0, 0, w, h);

    if (!entries.length) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 10px monospace";
      ctx.fillText("Waiting for 7-country S.g baseline data...", 12, h / 2);
      return;
    }

    var mean = entries.reduce(function (a, b) { return a + b.sg; }, 0) / entries.length;
    var maxVal = Math.max.apply(null, entries.map(function (e) { return e.sg; }).concat([mean])) * 1.15;
    var padL = 10;
    var padR = 10;
    var topY = 18;
    var baseY = h - 20;
    var plotH = baseY - topY;
    var slot = (w - padL - padR) / entries.length;

    entries.forEach(function (e, i) {
      var barH = Math.max(4, (e.sg / maxVal) * plotH);
      var x = padL + i * slot + 5;
      var bw = Math.max(12, slot - 10);
      var y = baseY - barH;
      ctx.fillStyle = e.sg >= mean ? "#38bdf8" : "#4ade80";
      ctx.fillRect(x, y, bw, barH);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 8px monospace";
      ctx.fillText(e.label, x, h - 7);
    });

    var meanY = baseY - (mean / maxVal) * plotH;
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, meanY);
    ctx.lineTo(w - padR, meanY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#fde68a";
    ctx.font = "600 9px monospace";
    ctx.fillText("MEAN BASELINE S.g = " + mean.toFixed(5), padL, 11);
  }

  setInterval(renderBaselineGraph, 2500);
  document.addEventListener("DOMContentLoaded", renderBaselineGraph);
})();
(function () {
  var LAUNCH_BASELINE = Object.freeze({
    launchUtc: "2026-12-19T15:59:00Z",
    launchLabel: "Saturday, December 19, 2026 15:59 GMT",
    hq: "Accra, Ghana (5.6037 N, -0.1870 E)",
    c_km_s: 299792.458,
    sg_h2o_ref: 0.99852,
    sg_au_ref: 19.3154
  });

  var RESEARCH_CORRECTIONS = [
    {
      dateUtc: "2026-12-24",
      note: "Active .js module count reconciled to release_manifest.json (55 files on disk vs. 82 in launch post); pp kept as whole number 0-100."
    }
  ];

  function mountBaselineBox() {
    var wrap = document.getElementById("hallUnifiedFeed");
    if (!wrap || document.getElementById("hallLaunchBaseline")) return;

    var box = document.createElement("div");
    box.id = "hallLaunchBaseline";
    box.style.cssText =
      "padding:7px 8px;border-radius:6px;background:#020617;" +
      "border:1px solid #1e3a5f;font:600 10px/1.4 monospace;color:#cbd5e1;";

    var latest = RESEARCH_CORRECTIONS[RESEARCH_CORRECTIONS.length - 1];
    box.innerHTML =
      '<div style="color:#38bdf8;">LAUNCH RECORD (Dec 19, 2026 15:59 GMT; later edits logged separately): ' +
        LAUNCH_BASELINE.launchLabel + " • " + LAUNCH_BASELINE.hq +
      "</div>" +
      '<div style="color:#fde68a;margin-top:3px;">CORRECTION LOG (' +
        latest.dateUtc + "): " + latest.note +
      "</div>";

    wrap.appendChild(box);
  }

  window.ZML_LAUNCH_RECORD = Object.freeze({
    baseline: LAUNCH_BASELINE,
    corrections: RESEARCH_CORRECTIONS
  });

  mountBaselineBox();
  new MutationObserver(mountBaselineBox).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
