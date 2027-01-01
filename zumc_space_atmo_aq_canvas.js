/* === ZUMS / MISSION CONTROL: LIVE SPACE, ATMOSPHERE & GLOBAL AIR QUALITY CANVAS === */
(function () {
  if (window.__ZUMC_SPACE_ATMO_AQ_MOUNTED__) return;
  window.__ZUMC_SPACE_ATMO_AQ_MOUNTED__ = true;

  const STATIONS = [
    { city: "Accra", region: "West Africa", lat: 5.6037, lon: -0.1870 },
    { city: "London", region: "Europe", lat: 51.5072, lon: -0.1276 },
    { city: "New York", region: "North America", lat: 40.7128, lon: -74.0060 },
    { city: "Tokyo", region: "East Asia", lat: 35.6762, lon: 139.6503 },
    { city: "Sao Paulo", region: "South America", lat: -23.5505, lon: -46.6333 },
    { city: "Sydney", region: "Oceania", lat: -33.8688, lon: 151.2093 }
  ];

  const AQ_VARS = "pm2_5,pm10,ozone,nitrogen_dioxide,carbon_monoxide,dust,aerosol_optical_depth,us_aqi,european_aqi";
  const AQ_API_BASE = "https://air-quality-api.open-meteo.com/v1/air-quality";

  let stationIdx = 0;
  let frame = 0;
  const aqCache = new Map();

  const stars = Array.from({ length: 75 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 62) / 100,
    r: (i % 3) * 0.6 + 0.7,
    phase: i * 0.37
  }));

  const aerosols = Array.from({ length: 34 }, (_, i) => ({
    x: ((i * 29) % 100) / 100,
    band: 0.64 + ((i * 17) % 30) / 100,
    speed: 0.0005 + (i % 5) * 0.00022,
    size: (i % 3) + 1.1
  }));

  async function refreshGlobalAQ() {
    const lats = STATIONS.map((s) => s.lat).join(",");
    const lons = STATIONS.map((s) => s.lon).join(",");
    const url = `${AQ_API_BASE}?latitude=${lats}&longitude=${lons}&current=${AQ_VARS}&timezone=GMT`;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const payload = await res.json();
      const rows = Array.isArray(payload) ? payload : [payload];
      rows.forEach((entry, idx) => {
        const st = STATIONS[idx];
        if (!st || !entry || !entry.current) return;
        aqCache.set(st.city, {
          ...st,
          source: "open-meteo-cams",
          time_iso: entry.current.time || new Date().toISOString(),
          pm2_5: entry.current.pm2_5,
          pm10: entry.current.pm10,
          ozone: entry.current.ozone,
          no2: entry.current.nitrogen_dioxide,
          co: entry.current.carbon_monoxide,
          dust: entry.current.dust,
          aod: entry.current.aerosol_optical_depth,
          us_aqi: entry.current.us_aqi,
          eu_aqi: entry.current.european_aqi
        });
      });
    } catch (_) {
      // Retain last valid station cache when offline
    }
  }

  function aqiColor(usAqi) {
    if (typeof usAqi !== "number") return "#38bdf8";
    if (usAqi <= 50) return "#34d399";
    if (usAqi <= 100) return "#facc15";
    if (usAqi <= 150) return "#fb923c";
    return "#f87171";
  }

  function fmt(val, unit) {
    return typeof val === "number" && Number.isFinite(val) ? `${val.toFixed(1)} ${unit}` : "--";
  }

  function mount() {
    let wrap = document.getElementById("zumcLiveSimCanvasCard");
    if (!wrap) {
      wrap = document.createElement("section");
      wrap.id = "zumcLiveSimCanvasCard";
      wrap.setAttribute("aria-live", "polite");
      wrap.style.cssText =
        "margin:12px auto;padding:12px;max-width:100%;border:1px solid #38bdf8;border-radius:8px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:12px;line-height:1.45;box-sizing:border-box;";
      document.body.appendChild(wrap);
    }

    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
      '<strong style="color:#38bdf8;">SPACE, EARTH ATMOSPHERE &amp; GLOBAL AIR QUALITY LIVE CANVAS</strong>' +
      '<span id="zumcAqFeedBadge" style="color:#7dd3fc;font-size:11px;">SYNCING...</span>' +
      "</div>" +
      '<canvas id="zumcSpaceAtmoAqCanvas" width="640" height="260" style="width:100%;height:auto;display:block;border-radius:6px;border:1px solid #1e293b;background:#020617;"></canvas>' +
      '<div id="zumcGlobalAqReadout" style="margin-top:8px;overflow-wrap:break-word;"></div>';

    const canvas = document.getElementById("zumcSpaceAtmoAqCanvas");
    const ctx = canvas.getContext("2d");
    const badge = document.getElementById("zumcAqFeedBadge");
    const readout = document.getElementById("zumcGlobalAqReadout");

    function updateBroadcastBanner() {
      const st = STATIONS[stationIdx % STATIONS.length];
      const d = aqCache.get(st.city);
      const ts = new Date().toISOString();
      if (d) {
        badge.textContent = "LIVE: OPEN-METEO / CAMS";
        badge.style.color = aqiColor(d.us_aqi);
        readout.innerHTML =
          `<div><b>UTC:</b> ${ts} | <b>Station:</b> ${d.city} (${d.region}, ${d.lat.toFixed(2)}°, ${d.lon.toFixed(2)}°)</div>` +
          `<div><b>US AQI:</b> ${d.us_aqi ?? "--"} | <b>EU AQI:</b> ${d.eu_aqi ?? "--"} | <b>PM2.5:</b> ${fmt(d.pm2_5, "µg/m³")} | <b>PM10:</b> ${fmt(d.pm10, "µg/m³")}</div>` +
          `<div><b>O3:</b> ${fmt(d.ozone, "µg/m³")} | <b>NO2:</b> ${fmt(d.no2, "µg/m³")} | <b>CO:</b> ${fmt(d.co, "µg/m³")} | <b>Dust:</b> ${fmt(d.dust, "µg/m³")}</div>`;
      } else {
        badge.textContent = "OFFLINE / WAITING";
        badge.style.color = "#94a3b8";
        readout.innerHTML =
          `<div><b>UTC:</b> ${ts} | <b>Station:</b> ${st.city} (${st.region}, ${st.lat.toFixed(2)}°, ${st.lon.toFixed(2)}°)</div>` +
          "<div><b>Air Quality:</b> Waiting for public Open-Meteo / CAMS feed response</div>";
      }
      window.ZUMC_GLOBAL_AQ_CURRENT = d || { ...st, source: "offline-waiting", timestamp_iso: ts };
      window.dispatchEvent(new CustomEvent("zumc:air-quality", { detail: window.ZUMC_GLOBAL_AQ_CURRENT }));
    }

    function draw() {
      frame += 1;
      const w = canvas.width;
      const h = canvas.height;
      const st = STATIONS[stationIdx % STATIONS.length];
      const live = aqCache.get(st.city);
      const accent = aqiColor(live && live.us_aqi);

      // Deep space background
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, w, h);

      // Twinkling starfield
      for (const s of stars) {
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.025 + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Atmospheric shell bands (Exosphere -> Thermosphere -> Mesosphere -> Stratosphere -> Troposphere)
      const bands = [
        { y: 0.56, label: "EXOSPHERE (>500 km)", color: "rgba(30, 58, 138, 0.28)" },
        { y: 0.64, label: "THERMOSPHERE / ISS ORBIT", color: "rgba(3, 105, 161, 0.34)" },
        { y: 0.73, label: "MESOSPHERE (50-85 km)", color: "rgba(14, 116, 144, 0.38)" },
        { y: 0.81, label: "STRATOSPHERE / OZONE", color: "rgba(15, 118, 110, 0.42)" },
        { y: 0.89, label: "TROPOSPHERE / SURFACE AQ", color: "rgba(21, 128, 61, 0.45)" }
      ];
      bands.forEach((b, i) => {
        const nextY = i < bands.length - 1 ? bands[i + 1].y : 1;
        ctx.fillStyle = b.color;
        ctx.fillRect(0, b.y * h, w, (nextY - b.y) * h);
        ctx.fillStyle = "rgba(226, 232, 240, 0.72)";
        ctx.font = "9px monospace";
        ctx.fillText(b.label, 8, b.y * h + 11);
      });

      // Live ISS orbital track arc across upper atmosphere
      const orbX = ((frame * 1.15) % (w + 60)) - 30;
      const orbY = 0.34 * h + Math.sin((orbX / w) * Math.PI) * -28;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, 0.34 * h);
      ctx.quadraticCurveTo(w * 0.5, 0.14 * h, w, 0.34 * h);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(orbX, orbY, 4, 0, Math.PI * 2);
      ctx.fill();
      const iss = window.ZUMC_ORBITAL_STATUS && window.ZUMC_ORBITAL_STATUS.satellites && window.ZUMC_ORBITAL_STATUS.satellites[0];
      const issLabel = iss ? `ISS ${iss.lat}°, ${iss.lon}° (${iss.altitude_km} km)` : "ISS ORBITAL TRACK";
      ctx.fillStyle = "#e0f2fe";
      ctx.font = "10px monospace";
      ctx.fillText(issLabel, Math.min(Math.max(orbX + 8, 8), w - 210), Math.max(orbY - 6, 14));

      // Drifting particulate / aerosol plume particles scaled by PM2.5 when available
      const pmFactor = live && typeof live.pm2_5 === "number" ? Math.min(Math.max(live.pm2_5 / 25, 0.6), 3.0) : 1;
      ctx.fillStyle = accent;
      for (const p of aerosols) {
        p.x = (p.x + p.speed * pmFactor) % 1;
        ctx.beginPath();
        ctx.arc(p.x * w, p.band * h, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active broadcast city indicator
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(w - 204, 8, 196, 22);
      ctx.strokeStyle = accent;
      ctx.strokeRect(w - 204, 8, 196, 22);
      ctx.fillStyle = accent;
      ctx.font = "bold 10px monospace";
      const aqiTxt = live && live.us_aqi != null ? `US AQI ${live.us_aqi}` : "AQ SYNC";
      ctx.fillText(`${st.city.toUpperCase()} • ${aqiTxt}`, w - 196, 22);

      requestAnimationFrame(draw);
    }

    refreshGlobalAQ().then(updateBroadcastBanner);
    updateBroadcastBanner();
    setInterval(refreshGlobalAQ, 300000);
    setInterval(() => {
      stationIdx = (stationIdx + 1) % STATIONS.length;
      updateBroadcastBanner();
    }, 6000);
    requestAnimationFrame(draw);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
