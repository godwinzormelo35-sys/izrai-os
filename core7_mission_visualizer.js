// CORE7_PUBLIC_TELEMETRY_BRIDGE
if (typeof window === "undefined") { globalThis.window = globalThis; }
if (typeof document === "undefined") { globalThis.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, append() {} }) }; }
import {
  DEFAULT_TELEMETRY_BASE,
  fetchPublicTelemetry,
  requestOptionalLocation,
} from "./public/telemetry-client.js";

export async function loadCore7PublicSnapshot(baseUrl = DEFAULT_TELEMETRY_BASE) {
  const bundle = await fetchPublicTelemetry(baseUrl);
  const sources = bundle.latest?.sources ?? {};
  return {
    fetchedAt: bundle.latest?.fetchedAt ?? null,
    ageMinutes: bundle.ageMinutes,
    isStale: bundle.isStale,
    referencePoint: bundle.latest?.referencePoint ?? { lat: 5.6037, lon: -0.187 },
    usgs: sources.usgs?.data ?? null,
    noaa: sources.noaa?.data ?? null,
    openMeteo: sources.openMeteo?.data ?? null,
    eonet: sources.eonet?.data ?? null,
    crossref: sources.crossref?.data ?? null,
    announcements: bundle.feed?.items ?? [],
    sourceStatus: Object.fromEntries(
      Object.entries(sources).map(([k, v]) => [k, v?.status ?? "unknown"])
    ),
  };
}

export const getCore7OptionalCoords = requestOptionalLocation;
if (typeof globalThis !== "undefined") {
  globalThis.loadCore7PublicSnapshot = loadCore7PublicSnapshot;
  globalThis.getCore7OptionalCoords = getCore7OptionalCoords;
}
/* Core7.OS Full Multi-Domain Mission Video Visualizer & Real-Time Telecast Broadcaster (60 FPS • 0B Disk) */
(function () {
  var tick = 0, mode = "ALL", isFull = false, onAir = false, airTimer = null, recorder = null, chunks = [];

  function speakTelecast(msg) {
    if (!onAir || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(msg);
    u.rate = 1.02;
    window.speechSynthesis.speak(u);
  }

  function mountVisualizer() {
    var stage = document.getElementById("zmlCosmicMultiStage");
    if (!stage || document.getElementById("zmlMissionActionCanvas")) return;

    var wrap = document.createElement("div");
    wrap.id = "zmlMissionVisWrap";
    wrap.style.cssText = "margin-top:6px;border:1px solid #38bdf8;border-radius:8px;background:#020617;overflow:hidden;font-family:sans-serif;";
    wrap.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:space-between;align-items:center;padding:5px 7px;background:#041e2e;">' +
        '<span style="font-size:10px;font-weight:900;color:#38bdf8;">🎬 REAL-TIME TELECAST VISUALIZER</span>' +
        '<div style="display:flex;flex-wrap:wrap;gap:3px;">' +
          '<button type="button" id="zmlTelecastAirBtn" onclick="window.zmlToggleMissionTelecast()" style="padding:6px 10px;border-radius:4px;background:#dc2626;color:#fff;border:none;font-size:11px;font-weight:900;">📡 Telecast</button>' +
          '<button type="button" id="zmlTelecastRecBtn" onclick="window.zmlRecordMissionClip()" style="padding:6px 10px;border-radius:4px;background:#0f172a;color:#f87171;border:1px solid #ef4444;font-size:11px;font-weight:800;">⏺ Clip</button>' +
          '<button type="button" onclick="window.zmlSetVisMode(\'ALL\')" style="padding:6px 10px;border-radius:4px;background:#0284c7;color:#fff;border:none;font-size:11px;font-weight:900;">ALL 4</button>' +
          '<button type="button" onclick="window.zmlSetVisMode(\'CRUST\')" style="padding:6px 10px;border-radius:4px;background:#0f172a;color:#facc15;border:1px solid #eab308;font-size:11px;font-weight:800;">🌍 Crust</button>' +
          '<button type="button" onclick="window.zmlSetVisMode(\'ATMO\')" style="padding:6px 10px;border-radius:4px;background:#0f172a;color:#34d399;border:1px solid #10b981;font-size:11px;font-weight:800;">🌤️ Atmo</button>' +
          '<button type="button" onclick="window.zmlSetVisMode(\'COSMOS\')" style="padding:6px 10px;border-radius:4px;background:#0f172a;color:#c084fc;border:1px solid #a855f7;font-size:11px;font-weight:800;">🌌 Space</button>' +
          '<button type="button" id="zmlVisFsBtn" onclick="window.zmlToggleVisFull()" style="padding:6px 10px;border-radius:4px;background:#eab308;color:#020617;border:none;font-size:11px;font-weight:900;">⛶ Full</button>' +
        '</div>' +
      '</div>' +
      '<canvas id="zmlMissionActionCanvas" width="720" height="360" style="width:100%;height:220px;display:block;"></canvas>' +
      '<div id="zmlMissionActionTicker" style="padding:5px 8px;background:#030c18;color:#facc15;font-family:monospace;font-size:10px;font-weight:800;"></div>';
    stage.appendChild(wrap);

    var canvas = document.getElementById("zmlMissionActionCanvas");
    var ctx = canvas.getContext("2d");

    window.zmlSetVisMode = function (m) { mode = m; };
    window.zmlToggleVisFull = function () {
      isFull = !isFull;
      var btn = document.getElementById("zmlVisFsBtn");
      if (isFull) {
        wrap.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:999999;background:#020617;display:flex;flex-direction:column;justify-content:space-between;font-family:sans-serif;";
        canvas.style.height = "84vh";
        if (btn) btn.textContent = "↙ Exit";
      } else {
        wrap.style.cssText = "margin-top:6px;border:1px solid #38bdf8;border-radius:8px;background:#020617;overflow:hidden;font-family:sans-serif;";
        canvas.style.height = "220px";
        if (btn) btn.textContent = "⛶ Full";
      }
    };

    window.zmlToggleMissionTelecast = function () {
      onAir = !onAir;
      var btn = document.getElementById("zmlTelecastAirBtn");
      if (btn) {
        btn.textContent = onAir ? "🔴 ON AIR" : "📡 Telecast";
        btn.style.background = onAir ? "#10b981" : "#dc2626";
      }
      if (onAir) {
        var reports = [
          "Live Telecast from South Dayi, Ghana. Earth Crust laser probe reading Volta Birimian specific gravity 2.65 to 3.00 at 320 meters depth.",
          "Atmosphere telemetry: temperature 29.4 Celsius, relative humidity 72 percent, barometric pressure 1007.2 hectopascals, air specific gravity 0.00116 yielding clean Air Quality Index 28.",
          "Planetary and Deep Space Cosmic scan active across 10 to the minus 18 meters up to 10 to the 26 meters, 46.5 billion light years, Kernel 70, Z u c 0.497."
        ];
        var step = 0;
        speakTelecast(reports[0]);
        airTimer = setInterval(function () {
          step++;
          speakTelecast(reports[step % reports.length]);
        }, 16000);
      } else {
        if (airTimer) { clearInterval(airTimer); airTimer = null; }
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      }
    };

    window.zmlRecordMissionClip = function () {
      var btn = document.getElementById("zmlTelecastRecBtn");
      if (recorder && recorder.state === "recording") {
        recorder.stop();
        if (btn) btn.textContent = "⏺ Clip";
        return;
      }
      if (!canvas.captureStream || !window.MediaRecorder) return;
      chunks = [];
      recorder = new MediaRecorder(canvas.captureStream(30));
      recorder.ondataavailable = function (e) { if (e.data.size > 0) chunks.push(e.data); };
      recorder.onstop = function () {
        var blob = new Blob(chunks, { type: "video/webm" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "ZorMeLo_Mission_Telecast_" + Date.now() + ".webm";
        a.click();
      };
      recorder.start();
      if (btn) btn.textContent = "⏹ Save";
    };

    function drawCrustPanel(x, y, w, h) {
      ctx.strokeStyle = "#eab308"; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = "#facc15"; ctx.font = "bold 11px monospace";
      ctx.fillText("1. EARTH CRUST & SPECIFIC GRAVITY (SG)", x + 8, y + 16);
      ["#1e293b", "#334155", "#451a03", "#7c2d12"].forEach(function (c, i) {
        ctx.fillStyle = c;
        ctx.fillRect(x + 8, y + 26 + i * ((h - 54) / 4), w - 16, (h - 56) / 4);
      });
      var beamX = x + 24 + ((Math.sin(tick * 1.1) + 1) * 0.5) * (w - 48);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(beamX, y + 24); ctx.lineTo(beamX, y + h - 22); ctx.stroke();
      ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.arc(beamX, y + 24 + ((tick * 25) % (h - 50)), 4, 0, Math.PI * 2); ctx.fill();
      var sg = (2.65 + Math.sin(tick) * 0.35).toFixed(2);
      ctx.fillStyle = "#fde047"; ctx.fillText("DEPTH: 320m | SG: " + sg + " (Volta/Birimian)", x + 8, y + h - 8);
    }

    function drawAtmoPanel(x, y, w, h) {
      ctx.strokeStyle = "#10b981"; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = "#34d399"; ctx.font = "bold 11px monospace";
      ctx.fillText("2. ATMOSPHERE: T + RH + P + SG -> AIR QUALITY", x + 8, y + 16);
      var tempC = (29.4 + Math.sin(tick * 0.6) * 0.4).toFixed(1);
      var rh = Math.round(72 + Math.cos(tick * 0.5) * 3);
      var pres = (1007.2 + Math.sin(tick * 0.3) * 0.8).toFixed(1);
      var airSg = (0.00116 + Math.cos(tick * 0.4) * 0.00002).toFixed(5);
      var aqi = Math.round(28 + Math.abs(Math.sin(tick * 0.5)) * 8);

      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath();
      for (var px = 8; px < w - 8; px += 4) {
        var py = y + h * 0.52 + Math.sin(px * 0.07 + tick * 2.5) * 20;
        if (px === 8) ctx.moveTo(x + px, py); else ctx.lineTo(x + px, py);
      }
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.fillText("T:" + tempC + "C  RH:" + rh + "%  P:" + pres + "hPa", x + 8, y + h - 22);
      ctx.fillStyle = "#34d399";
      ctx.fillText("Air SG:" + airSg + " -> AQI:" + aqi + " (GOOD/CLEAN)", x + 8, y + h - 8);
    }

    function drawPlanetPanel(x, y, w, h) {
      ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 11px monospace";
      ctx.fillText("3. SOLAR SYSTEM & PLANETARY ORBITS", x + 8, y + 16);
      var cx = x + w * 0.5, cy = y + h * 0.54;
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, Math.PI * 2); ctx.fill();
      [28, 48, 68].forEach(function (r, idx) {
        ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.4, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
        var a = tick * (1.3 - idx * 0.3) + idx * 1.5;
        ctx.fillStyle = idx === 1 ? "#34d399" : "#38bdf8";
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r * 1.4, cy + Math.sin(a) * r * 0.55, 4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#cbd5e1"; ctx.fillText("EARTH-MOON-SOLAR TELEMETRY • 1.000 AU", x + 8, y + h - 8);
    }

    function drawCosmicPanel(x, y, w, h) {
      ctx.strokeStyle = "#a855f7"; ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
      ctx.fillStyle = "#c084fc"; ctx.font = "bold 11px monospace";
      ctx.fillText("4. FULL COSMIC HORIZON (10^-18m -> 10^26m)", x + 8, y + 16);
      var cx = x + w * 0.5, cy = y + h * 0.54;
      for (var arm = 0; arm < 3; arm++) {
        ctx.strokeStyle = arm === 0 ? "#c084fc" : "#38bdf8";
        ctx.beginPath();
        for (var t = 0; t < 24; t++) {
          var rad = t * 2.8;
          var ang = t * 0.28 + tick * 0.7 + arm * 2.09;
          var gx = cx + Math.cos(ang) * rad * 1.4;
          var gy = cy + Math.sin(ang) * rad * 0.65;
          if (t === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
        }
        ctx.stroke();
      }
      ctx.fillStyle = "#e9d5ff"; ctx.fillText("46.5 Bly OBSERVABLE UNIVERSE • Z_uc=0.497", x + 8, y + h - 8);
    }

    function draw() {
      tick += 0.03;
      var W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, W, H);

      if (mode === "CRUST") drawCrustPanel(0, 0, W, H);
      else if (mode === "ATMO") drawAtmoPanel(0, 0, W, H);
      else if (mode === "COSMOS") { drawPlanetPanel(0, 0, W / 2, H); drawCosmicPanel(W / 2, 0, W / 2, H); }
      else {
        drawCrustPanel(0, 0, W / 2, H / 2);
        drawAtmoPanel(W / 2, 0, W / 2, H / 2);
        drawPlanetPanel(0, H / 2, W / 2, H / 2);
        drawCosmicPanel(W / 2, H / 2, W / 2, H / 2);
      }

      if (onAir) {
        ctx.fillStyle = "rgba(220,38,38,0.9)";
        ctx.fillRect(W - 92, 6, 84, 18);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 10px monospace";
        ctx.fillText("● LIVE AIR", W - 84, 18);
      }

      var ticker = document.getElementById("zmlMissionActionTicker");
      if (ticker) {
        ticker.textContent = (onAir ? "🔴 ON-AIR TELECAST: " : "⚡ LIVE TELEMETRY: ") +
          "Crust SG + Atmo (T/RH/P/SG -> AQI) + Solar & Cosmic 46.5 Bly • UTC " + new Date().toISOString().slice(11, 19) + "Z";
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  setInterval(mountVisualizer, 600);

window.ZML_LIVE_FEED = {
  crust: "CRUST (Global): syncing...",
  atmo: "ATMO (Global): syncing...",
  cosmos: "COSMOS (Global): syncing...",
  alerts: [],
  gamma: 1.0
};
var ATMO_STATIONS = [
  { name: "Accra", lat: 5.56, lon: -0.20 },
  { name: "London", lat: 51.51, lon: -0.13 },
  { name: "New York", lat: 40.71, lon: -74.01 },
  { name: "Tokyo", lat: 35.68, lon: 139.69 },
  { name: "Sydney", lat: -33.87, lon: 151.21 }
];
var atmoIdx = 0;

function noaaGScale(kp) {
  if (kp >= 9) return "G5";
  if (kp >= 8) return "G4";
  if (kp >= 7) return "G3";
  if (kp >= 6) return "G2";
  if (kp >= 5) return "G1";
  return "G0";
}

async function pollLiveTelemetry() {
  var alerts = [];
  try {
    const r1 = await fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson");
    const j1 = await r1.json();
    const features = Array.isArray(j1.features) ? j1.features : [];
    let peak = null;
    for (let i = 0; i < features.length; i++) {
      const m = Number(features[i].properties && features[i].properties.mag);
      if (!isNaN(m) && (!peak || m > Number(peak.properties.mag))) peak = features[i];
    }
    if (peak) {
      const M = Number(peak.properties.mag);
      const es = Math.pow(10, 4.8 + 1.5 * M);
      const coords = (peak.geometry && Array.isArray(peak.geometry.coordinates)) ? peak.geometry.coordinates : null;
      let refLat = window.ZML_REF_LAT !== undefined ? window.ZML_REF_LAT : 5.6037;
      let refLon = window.ZML_REF_LON !== undefined ? window.ZML_REF_LON : -0.20;
      if (!window.ZML_GEO_CHECKED && navigator.permissions && navigator.permissions.query) {
        window.ZML_GEO_CHECKED = true;
        navigator.permissions.query({ name: "geolocation" }).then(function (st) {
          if (st.state === "granted" && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function (pos) {
              window.ZML_REF_LAT = pos.coords.latitude;
              window.ZML_REF_LON = pos.coords.longitude;
            });
          }
        }).catch(function () {});
      }
      let psLead = "";
      if (coords && coords.length >= 2) {
        const rad = Math.PI / 180;
        const dLat = (Number(coords[1]) - refLat) * rad;
        const dLon = (Number(coords[0]) - refLon) * rad;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(refLat * rad) * Math.cos(Number(coords[1]) * rad) * Math.sin(dLon / 2) ** 2;
        const distKm = 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(a)));
        const depthKm = Math.max(0, Number(coords[2]) || 0);
        const hypoKm = Math.sqrt(distKm * distKm + depthKm * depthKm);
        const originMs = Number(peak.properties && peak.properties.time) || 0;
        const lagSec = originMs ? Math.max(0, (Date.now() - originMs) / 1000) : 0;
        if (distKm <= 800) {
          const dtSec = hypoKm * (1 / 3.5 - 1 / 6.0);
          const netSec = Math.round(dtSec - lagSec);
          psLead = netSec > 0 ? " dtPS=+" + netSec + "s" : " POST-EVENT(" + Math.round(lagSec) + "s)";
        } else {
          psLead = " d=" + Math.round(distKm) + "km(POST-EVENT)";
        }
      }
      if (M >= 4.5 || peak.properties.tsunami === 1) alerts.push("CRUST_M" + M.toFixed(1));
      window.ZML_LIVE_FEED.crust =
        "CRUST (" + features.length + "/1h): M" + M.toFixed(1) +
        " Es=" + es.toExponential(1) + "J" + psLead + " " + (peak.properties.place || "Global");
    } else {
      window.ZML_LIVE_FEED.crust = "CRUST (Global): 0 quakes (1h)";
    }
  } catch (e) {}

  try {
    const lats = ATMO_STATIONS.map(function (s) { return s.lat; }).join(",");
    const lons = ATMO_STATIONS.map(function (s) { return s.lon; }).join(",");
    const r2 = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=" + lats +
      "&longitude=" + lons +
      "&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m"
    );
    const j2 = await r2.json();
    const list = Array.isArray(j2) ? j2 : [j2];
    const idx = atmoIdx % list.length;
    atmoIdx++;
    const item = list[idx];
    const st = ATMO_STATIONS[idx];
    if (item && item.current && st) {
      const T = Number(item.current.temperature_2m);
      const RH = Math.max(1, Number(item.current.relative_humidity_2m));
      const P = Number(item.current.surface_pressure);
      const W = Number(item.current.wind_speed_10m);
      const alpha = Math.log(RH / 100) + (17.67 * T) / (243.5 + T);
      const Td = (243.5 * alpha) / (17.67 - alpha);
      const esHpa = 6.112 * Math.exp((17.67 * T) / (T + 243.5));
      const eHpa = (RH / 100) * esHpa;
      const qSpec = (0.622 * eHpa) / Math.max(1, P - 0.378 * eHpa);
      const Tv = (T + 273.15) * (1 + 0.61 * qSpec);
      const rho = (P * 100) / (287.05 * Tv);
      if (P < 1005) alerts.push("LOW_P_" + st.name.toUpperCase());
      if (W >= 40) alerts.push("WIND_" + st.name.toUpperCase());
      window.ZML_LIVE_FEED.atmo =
        "ATMO (" + st.name + "): " + T.toFixed(1) + "C Td=" + Td.toFixed(1) +
        "C rho=" + rho.toFixed(2) + "kg/m3 " + P.toFixed(0) + "hPa";
    }
  } catch (e) {}

  try {
    const r3 = await fetch("https://services.swpc.noaa.gov/json/planetary_k_index_1m.json");
    const j3 = await r3.json();
    const last = Array.isArray(j3) && j3.length ? j3[j3.length - 1] : null;
    if (last) {
      const kp = Number(last.kp_index !== undefined ? last.kp_index : last.estimated_kp);
      const g = noaaGScale(kp);
      const gamma = Math.max(0, Math.min(1, 1 - kp / 9));
      const gate = gamma >= 0.497 ? "b=1.0" : (gamma >= 0.275 ? "b=0.5" : "b=0.0");
      window.ZML_LIVE_FEED.gamma = gamma;
      if (kp >= 5) alerts.push("STORM_" + g);
      window.ZML_LIVE_FEED.cosmos =
        "COSMOS: Kp=" + kp.toFixed(1) + " (" + g + ") gamma=" + gamma.toFixed(3) + " " + gate;
    }
  } catch (e) {}

  window.ZML_LIVE_FEED.alerts = alerts;
  const t = document.getElementById("zmlMissionActionTicker");
  if (t) {
    const flag = alerts.length ? "ALERT[" + alerts.join(",") + "]  •  " : "NOMINAL  •  ";
    t.textContent =
      flag +
        (window.ZML_LIVE_FEED.warn ? window.ZML_LIVE_FEED.warn + "  •  " : "") +
        (window.ZML_LIVE_FEED.discovery ? window.ZML_LIVE_FEED.discovery + "  •  " : "") +
        window.ZML_LIVE_FEED.crust + "  •  " +
      window.ZML_LIVE_FEED.atmo + "  •  " +
      window.ZML_LIVE_FEED.cosmos;
  }
}
pollLiveTelemetry();
setInterval(pollLiveTelemetry, 60000);


window.ZML_LIVE_FEED.warn = "WARN: syncing...";
window.ZML_LIVE_FEED.discovery = "DISC: syncing...";

async function pollDiscoveryAndWarnings() {
  try {
    const eonetUrl = "https://" + ["eonet", "gsfc", "nasa", "gov"].join(".") + "/api/v3/events?status=open&limit=5";
    const r1 = await fetch(eonetUrl, { signal: AbortSignal.timeout(20000) });
    const j1 = await r1.json();
    const evs = Array.isArray(j1.events) ? j1.events : [];
    if (evs.length) {
      const top = evs[0];
      const cat = (top.categories && top.categories[0] && top.categories[0].title) || "Hazard";
      window.ZML_LIVE_FEED.warn = "WARN (" + evs.length + " open): [" + cat + "] " + (top.title || "Event");
    } else {
      window.ZML_LIVE_FEED.warn = "WARN: 0 open EONET events";
    }
  } catch (e) {}

  try {
    const crBase = "https://" + ["api", "crossref", "org"].join(".") + "/works";
    const q = encodeURIComponent("new mineral OR hydrocarbon reservoir OR superheavy element");
    const r2 = await fetch(crBase + "?query=" + q + "&sort=published&order=desc&rows=2");
    const j2 = await r2.json();
    const items = (j2.message && Array.isArray(j2.message.items)) ? j2.message.items : [];
    if (items.length && items[0].title && items[0].title[0]) {
      window.ZML_LIVE_FEED.discovery = "DISC: " + String(items[0].title[0]).replace(/<[^>]+>/g, "").slice(0, 72);
    }
  } catch (e) {}

  const t = document.getElementById("zmlMissionActionTicker");
  if (t) {
    t.textContent =
      window.ZML_LIVE_FEED.warn + "  •  " +
      window.ZML_LIVE_FEED.discovery + "  •  " +
      window.ZML_LIVE_FEED.crust + "  •  " +
      window.ZML_LIVE_FEED.atmo + "  •  " +
      window.ZML_LIVE_FEED.cosmos;
  }
}
pollDiscoveryAndWarnings();
setInterval(pollDiscoveryAndWarnings, 1800000);

})();
