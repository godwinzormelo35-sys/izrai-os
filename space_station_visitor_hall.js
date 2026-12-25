(function () {
  var USGS_URL = "https://" + "earthquake.usgs.gov" + "/earthquakes/feed/v1.0/summary/all_hour.geojson";
  var ATMOS_URL =
    "https://" + "api." + "open-meteo.com" +
    "/v1/forecast?latitude=5.6037&longitude=-0.1870&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m";
  var NOAA_KP_URL = "https://" + "services.swpc.noaa.gov" + "/json/planetary_k_index_1m.json";

  var LEO_PERIOD_S = 5554.7;
  var V_ORB_MS = 7668.1;
  var G_408_MS2 = 8.674;

  var state = {
    ppWhole: 100,
    calOffset: 0,
    autoVoice: false,
    telecastActive: true,
    waveHistory: [],
    earthSummary: "Polling USGS seismic feed...",
    atmosSummary: "Polling Accra atmosphere feed...",
    spaceSummary: "Polling NOAA Kp space-weather feed...",
    kpLatest: null,
    tick: 0,
    pollTimer: null,
    animTimer: null,
    commentTimer: null,
    commentIndex: 0
  };

  for (var i = 0; i < 48; i++) {
    state.waveHistory.push(Math.sin(i * 0.25) * 0.5);
  }

  function noaaStormLevel(kp) {
    if (kp >= 9) return "G5 Extreme";
    if (kp >= 8) return "G4 Severe";
    if (kp >= 7) return "G3 Strong";
    if (kp >= 6) return "G2 Moderate";
    if (kp >= 5) return "G1 Minor";
    return "G0 Quiet";
  }

  function buildCommentaryLines() {
    var phase = ((Date.now() / 1000) % LEO_PERIOD_S) / LEO_PERIOD_S;
    var deg = (phase * 360).toFixed(1);
    return [
      "Earth scan: " + state.earthSummary,
      "Atmosphere scan (Accra 5.6037 N, -0.1870 E): " + state.atmosSummary,
      "Space scan: " + state.spaceSummary + " Orbit phase " + deg + " deg at " + V_ORB_MS + " m/s.",
      "Lab calibration: whole-number pp = " + state.ppWhole + " (fraction " + (state.ppWhole / 100).toFixed(2) + "), offset " + state.calOffset.toFixed(2) + "."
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

  async function pollAllDomains() {
    // 1. Earth scan (USGS hourly GeoJSON)
    try {
      var rEarth = await fetch(USGS_URL);
      if (rEarth.ok) {
        var dEarth = await rEarth.json();
        var f = dEarth && dEarth.features && dEarth.features[0];
        if (f && f.properties) {
          var mag = Number(f.properties.mag || 0);
          var energyJ = Math.pow(10, 4.8 + 1.5 * mag);
          state.earthSummary =
            "M" + mag.toFixed(1) + " " + (f.properties.place || "event") +
            " | Es = " + energyJ.toExponential(2) + " J";
        } else {
          state.earthSummary = "0 earthquakes reported in the past hour";
        }
      }
    } catch (_) {
      state.earthSummary = "USGS feed temporarily unreachable";
    }

    // 2. Atmosphere scan (Open-Meteo live conditions for Accra, Ghana)
    try {
      var rAtmos = await fetch(ATMOS_URL);
      if (rAtmos.ok) {
        var dAtmos = await rAtmos.json();
        var cur = dAtmos && dAtmos.current;
        if (cur) {
          var tC = Number(cur.temperature_2m);
          var rh = Number(cur.relative_humidity_2m);
          var pHpa = Number(cur.surface_pressure);
          var wind = Number(cur.wind_speed_10m);
          var rho = (pHpa * 100) / (287.05 * (tC + 273.15));
          state.atmosSummary =
            tC.toFixed(1) + " C | RH " + rh.toFixed(0) + "% | " +
            pHpa.toFixed(1) + " hPa | rho ≈ " + rho.toFixed(3) + " kg/m³ | S.g = " + (rho / 1000).toFixed(5) + " | wind " + wind.toFixed(1) + " km/h";
        }
      }
    } catch (_) {
      state.atmosSummary = "Open-Meteo feed temporarily unreachable";
    }

    // 3. Space scan (NOAA SWPC planetary K-index)
    try {
      var rSpace = await fetch(NOAA_KP_URL);
      if (rSpace.ok) {
        var dSpace = await rSpace.json();
        if (Array.isArray(dSpace) && dSpace.length) {
          var last = dSpace[dSpace.length - 1];
          var kp = Number(last.kp_index ?? last.kp ?? 0);
          if (!Number.isNaN(kp)) {
            state.kpLatest = kp;
            state.spaceSummary = "Kp = " + kp.toFixed(2) + " (" + noaaStormLevel(kp) + ") | g(408 km) = " + G_408_MS2 + " m/s²";
          }
        }
      }
    } catch (_) {
      state.spaceSummary = "NOAA Kp feed temporarily unreachable";
    }

    var eEl = document.getElementById("hallEarthScan");
    var aEl = document.getElementById("hallAtmosScan");
    var sEl = document.getElementById("hallSpaceScan");
    if (eEl) eEl.textContent = state.earthSummary;
    if (aEl) aEl.textContent = state.atmosSummary;
    if (sEl) sEl.textContent = state.spaceSummary;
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
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(cx + Math.cos(theta) * rx, cy + Math.sin(theta) * ry, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 9px monospace";
    ctx.fillText("LEO 408 km", 42, h - 8);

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
      pollAllDomains();
      state.pollTimer = setInterval(pollAllDomains, 60000);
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
          '<strong style="color:#38bdf8;font-size:14px;">SPACE STATION VISITOR &amp; 3-DOMAIN SCAN HALL</strong>' +
          '<span style="font-size:10px;padding:2px 7px;border-radius:999px;background:#082f49;color:#7dd3fc;">AUTO</span>' +
        "</div>" +
        '<canvas id="hallSimCanvas" width="340" height="124" style="width:100%;height:auto;border-radius:8px;border:1px solid #1e293b;display:block;margin-bottom:8px;"></canvas>' +
        '<div style="display:grid;grid-template-columns:1fr;gap:6px;margin-bottom:8px;font-size:11px;">' +
          '<div style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e3a5f;">' +
            '<strong style="color:#38bdf8;">EARTH SCAN (USGS SEISMIC): </strong>' +
            '<span id="hallEarthScan">Connecting...</span>' +
          "</div>" +
          '<div style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e3a5f;">' +
            '<strong style="color:#4ade80;">ATMOSPHERE SCAN (ACCRA LIVE): </strong>' +
            '<span id="hallAtmosScan">Connecting...</span>' +
          "</div>" +
          '<div style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e3a5f;">' +
            '<strong style="color:#facc15;">SPACE SCAN (NOAA Kp &amp; LEO): </strong>' +
            '<span id="hallSpaceScan">Connecting...</span>' +
          "</div>" +
        "</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
          '<button type="button" id="hallCalZero" style="padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#e0f2fe;font-size:11px;font-weight:700;">Calibrate Zero</button>' +
          '<button type="button" id="hallCalStep" style="padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#e0f2fe;font-size:11px;font-weight:700;">Offset +0.5</button>' +
          '<button type="button" id="hallRefreshScan" style="padding:6px 8px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#e0f2fe;font-size:11px;font-weight:700;">Scan Now</button>' +
          '<button type="button" id="hallTvCastBtn" style="padding:6px 8px;border-radius:6px;border:1px solid #4ade80;background:#0f172a;color:#bbf7d0;font-size:11px;font-weight:700;">TV Telecast On/Off</button>' +
          '<button type="button" id="hallVoiceBtn" style="padding:6px 8px;border-radius:6px;border:1px solid #facc15;background:#0f172a;color:#fef08a;font-size:11px;font-weight:700;">Enable Auto Voice</button>' +
        "</div>" +
        '<label for="hallPpSlider" style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;">' +
          '<span>Sample Purity (whole number pp: 0–100)</span>' +
          '<span id="hallPpLabel">pp = 100</span>' +
        "</label>" +
        '<input id="hallPpSlider" type="range" min="0" max="100" step="1" value="100" style="width:100%;margin-bottom:8px;" />' +
        '<div id="hallAutoCommentary" style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e3a5f;font:600 11px/1.35 monospace;color:#86efac;">Initializing auto-commentary...</div>';

      var anchor = document.getElementById("mcCastPanel");
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(existing, anchor.nextSibling);
      else { existing.style.display = "none"; document.body.appendChild(existing); }

      document.getElementById("hallCalZero").addEventListener("click", function () {
        state.calOffset = 0;
        pushCommentary();
      });
      document.getElementById("hallCalStep").addEventListener("click", function () {
        state.calOffset = Number(((state.calOffset + 0.5) % 2.5).toFixed(2));
        pushCommentary();
      });
      document.getElementById("hallRefreshScan").addEventListener("click", pollAllDomains);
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

  window.stationVisitorHall = { render: renderHall, poll: pollAllDomains, state: state };
  new MutationObserver(renderHall).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-core7-view"]
  });
  document.addEventListener("DOMContentLoaded", renderHall);
})();
window.ZML_COSMIC_SCALES = Object.freeze({
  au_m: 149597870700,
  ly_m: 9.4607304725808e15,
  pc_m: 3.085677581491367e16,
  leo_m: 408000,
  moon_m: 384400000,
  proxima_ly: 4.246,
  milky_way_center_ly: 26600,
  andromeda_ly: 2537000,
  observable_radius_bly: 46.5
});
(function () {
  var C_MS = 299792458;
  var JULIAN_YR_S = 365.25 * 86400;

  function getStops() {
    var s = window.ZML_COSMIC_SCALES || {
      au_m: 149597870700,
      ly_m: 9.4607304725808e15,
      leo_m: 408000,
      proxima_ly: 4.246,
      observable_radius_bly: 46.5
    };
    return [
      { id: "leo", label: "408 km", name: "LEO Station", distM: s.leo_m },
      { id: "au", label: "1 AU", name: "Earth–Sun Mean", distM: s.au_m },
      { id: "prox", label: "4.246 ly", name: "Proxima Centauri", distM: s.proxima_ly * s.ly_m },
      { id: "obs", label: "46.5 Bly", name: "Observable Radius", distM: s.observable_radius_bly * 1e9 * s.ly_m }
    ];
  }

  function fmtLightTime(distM) {
    var sec = distM / C_MS;
    if (sec < 60) return (sec * 1000).toFixed(2) + " ms (" + sec.toFixed(5) + " s)";
    if (sec < 7200) return (sec / 60).toFixed(2) + " min (" + sec.toFixed(1) + " s)";
    return (sec / JULIAN_YR_S).toLocaleString(undefined, { maximumSignificantDigits: 4 }) + " yr";
  }

  function mountLadder() {
    var hall = document.getElementById("stationTourHall");
    if (!hall || document.getElementById("hallCosmicLadder")) return;

    var stops = getStops();
    var box = document.createElement("div");
    box.id = "hallCosmicLadder";
    box.style.cssText =
      "margin-top:8px;padding:8px;border-radius:8px;background:#020617;border:1px solid #1e3a5f;font-size:11px;";

    var btns = stops.map(function (st, idx) {
      return (
        '<button type="button" data-cosmic-idx="' + idx + '" style="' +
        "padding:5px 7px;border-radius:6px;border:1px solid #38bdf8;" +
        "background:" + (idx === 0 ? "#0c4a6e" : "#0f172a") + ";" +
        'color:#e0f2fe;font-size:11px;font-weight:700;">' + st.label + "</button>"
      );
    }).join("");

    box.innerHTML =
      '<div style="color:#7dd3fc;font-weight:800;margin-bottom:5px;">COSMIC DISTANCE LADDER (c = 299,792,458 m/s)</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px;">' + btns + "</div>" +
      '<div id="hallCosmicReadout" style="font-family:monospace;color:#e2e8f0;word-break:break-word;"></div>';

    hall.appendChild(box);

    function showStop(idx) {
      var st = stops[idx] || stops[0];
      var out = document.getElementById("hallCosmicReadout");
      if (out) {
        out.textContent =
          st.name + " | d = " + st.distM.toExponential(4) + " m | light time = " + fmtLightTime(st.distM);
      }
      box.querySelectorAll("[data-cosmic-idx]").forEach(function (b) {
        var active = Number(b.getAttribute("data-cosmic-idx")) === idx;
        b.style.background = active ? "#0c4a6e" : "#0f172a";
      });
    }

    box.querySelectorAll("[data-cosmic-idx]").forEach(function (b) {
      b.addEventListener("click", function () {
        showStop(Number(b.getAttribute("data-cosmic-idx")));
      });
    });
    showStop(0);
  }

  mountLadder();
  new MutationObserver(mountLadder).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
(function () {
  function collectDatasets() {
    var buckets = {
      HYDROCARBONS: [],
      ELEMENTS: [],
      ATOMS: [],
      MATTER: [],
      MINERALS: []
    };

    var seen = new Set();
    function scanArray(arr) {
      if (!Array.isArray(arr) || seen.has(arr)) return;
      seen.add(arr);
      arr.forEach(function (item) {
        if (!item || typeof item !== "object") return;
        var cat = String(item.cat || "").toUpperCase();
        if (cat.indexOf("HYDROCARBON") !== -1) {
          buckets.HYDROCARBONS.push(item);
        } else if (cat.indexOf("ATOM") !== -1) {
          buckets.ATOMS.push(item);
        } else if (typeof item.sg === "number" || typeof item.mohs === "number") {
          buckets.MINERALS.push(item);
        } else if (typeof item.num === "number" && item.sym) {
          buckets.ELEMENTS.push(item);
        } else if (item.sym && item.name) {
          buckets.MATTER.push(item);
        }
      });
    }

    if (Array.isArray(window.MATTER_DATABASE)) scanArray(window.MATTER_DATABASE);
    Object.keys(window).forEach(function (k) {
      try {
        var val = window[k];
        if (Array.isArray(val) && val.length > 0 && val.length < 500 && val[0] && typeof val[0] === "object") {
          if ("sym" in val[0] || "mohs" in val[0] || "cat" in val[0]) scanArray(val);
        }
      } catch (_) {}
    });
    return buckets;
  }

  function fmtEntry(item) {
    var head = (item.sym ? item.sym + " • " : "") + (item.name || "Specimen");
    var parts = [];
    if (typeof item.num === "number") parts.push("Z=" + item.num);
    if (item.mass) parts.push(item.mass);
    if (typeof item.sg === "number") parts.push("S.g=" + item.sg);
    if (typeof item.mohs === "number") parts.push("Mohs " + item.mohs);
    if (item.state) parts.push(item.state);
    if (item.bond) parts.push(item.bond);
    if (item.shell) parts.push(item.shell);
    if (item.use) parts.push(item.use);
    return (
      '<div style="padding:6px 7px;border-radius:6px;background:#071426;border:1px solid #1e293b;margin-bottom:4px;">' +
        '<div style="color:#f8fafc;font-weight:700;font-size:11px;">' + head + "</div>" +
        '<div style="color:#94a3b8;font-size:10px;line-height:1.35;">' + parts.join(" | ") + "</div>" +
      "</div>"
    );
  }

  function mountSpecimenDeck() {
    var hall = document.getElementById("stationTourHall");
    if (!hall || document.getElementById("hallSpecimenDeck")) return;

    var buckets = collectDatasets();
    var tabs = ["MINERALS", "ELEMENTS", "HYDROCARBONS", "ATOMS", "MATTER"];
    var active = tabs.find(function (t) { return buckets[t].length > 0; }) || "MINERALS";

    var box = document.createElement("div");
    box.id = "hallSpecimenDeck";
    box.style.cssText =
      "margin-top:8px;padding:8px;border-radius:8px;background:#020617;border:1px solid #1e3a5f;font-size:11px;";
    hall.appendChild(box);

    function draw() {
      var tabButtons = tabs.map(function (t) {
        var on = t === active;
        return (
          '<button type="button" data-spec-tab="' + t + '" style="' +
          "padding:4px 6px;border-radius:5px;border:1px solid " + (on ? "#38bdf8" : "#334155") + ";" +
          "background:" + (on ? "#0c4a6e" : "#0f172a") + ";" +
          'color:#e0f2fe;font-size:10px;font-weight:700;">' +
          t + " (" + buckets[t].length + ")</button>"
        );
      }).join("");

      var rows = buckets[active].slice(0, 12).map(fmtEntry).join("") ||
        '<div style="color:#64748b;font-size:11px;">No entries in this tab yet.</div>';

      box.innerHTML =
        '<div style="color:#7dd3fc;font-weight:800;margin-bottom:5px;">BUILT-IN MATTER &amp; MINERAL ARCHIVE</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">' + tabButtons + "</div>" +
        '<div style="max-height:210px;overflow-y:auto;">' + rows + "</div>";

      box.querySelectorAll("[data-spec-tab]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          active = btn.getAttribute("data-spec-tab");
          draw();
        });
      });
    }

    draw();
  }

  mountSpecimenDeck();
  new MutationObserver(mountSpecimenDeck).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
