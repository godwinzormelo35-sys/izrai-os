/* === ZUMS MULTI-TIER UNIVERSE TELEMETRY BUS === */
(function () {
  if (window.__ZUMC_UNIVERSE_BUS_ACTIVE__) return;
  window.__ZUMC_UNIVERSE_BUS_ACTIVE__ = true;

  const USGS_HOUR_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson";
  const USGS_M25_DAY_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson";

  function utcDateOffset(daysBack) {
    const d = new Date(Date.now() - daysBack * 86400000);
    return d.toISOString().slice(0, 10);
  }

  const state = {
    earth_seismic: { source: "pending", hour_count: null, m25_day_count: null, peak_mag: null, peak_place: null },
    heliosphere: { source: "pending", flare_count_7d: null, latest_flare_class: null, cme_count_7d: null }
  };

  async function pollSeismic() {
    try {
      const [rHour, rDay] = await Promise.all([
        fetch(USGS_HOUR_URL, { cache: "no-store" }),
        fetch(USGS_M25_DAY_URL, { cache: "no-store" })
      ]);
      if (!rHour.ok && !rDay.ok) return;
      const dHour = rHour.ok ? await rHour.json() : { features: [] };
      const dDay = rDay.ok ? await rDay.json() : { features: [] };
      const features = Array.isArray(dHour.features) ? dHour.features : [];
      let peak = null;
      for (const f of features) {
        const mag = f && f.properties ? f.properties.mag : null;
        if (typeof mag === "number" && (!peak || mag > peak.mag)) {
          peak = { mag, place: f.properties.place || "unknown" };
        }
      }
      state.earth_seismic = {
        source: "usgs-geojson-live",
        hour_count: features.length,
        m25_day_count: Array.isArray(dDay.features) ? dDay.features.length : null,
        peak_mag: peak ? peak.mag : null,
        peak_place: peak ? peak.place : null
      };
    } catch (_) {
      state.earth_seismic.source = "offline-fallback";
    }
  }

  async function pollHeliosphere() {
    const start = utcDateOffset(7);
    const end = utcDateOffset(0);
    const flrUrl = `https://nasa.gov{start}&endDate=${end}&api_key=DEMO_KEY`;
    const cmeUrl = `https://nasa.gov{start}&endDate=${end}&api_key=DEMO_KEY`;
    try {
      const [rFlr, rCme] = await Promise.all([
        fetch(flrUrl, { cache: "no-store" }),
        fetch(cmeUrl, { cache: "no-store" })
      ]);
      if (!rFlr.ok && !rCme.ok) return;
      const flrs = rFlr.ok ? await rFlr.json() : [];
      const cmes = rCme.ok ? await rCme.json() : [];
      const latestFlr = Array.isArray(flrs) && flrs.length ? flrs[flrs.length - 1] : null;
      state.heliosphere = {
        source: "nasa-donki-live",
        flare_count_7d: Array.isArray(flrs) ? flrs.length : null,
        latest_flare_class: latestFlr ? latestFlr.classType || "recorded" : "none-7d",
        cme_count_7d: Array.isArray(cmes) ? cmes.length : null
      };
    } catch (_) {
      state.heliosphere.source = "offline-fallback";
    }
  }

  function render() {
    const frame = {
      timestamp_iso: new Date().toISOString(),
      tiers: {
        solid_earth: state.earth_seismic,
        atmosphere: window.ZUMC_GLOBAL_AQ_CURRENT || { source: "waiting" },
        orbit: window.ZUMC_ORBITAL_STATUS || { source: "waiting" },
        heliosphere: state.heliosphere,
        deep_cosmos: {
          source: "reference-model-light-delayed",
          matter_classes: Array.isArray(window.ZUMS_MATTER_CATALOG) ? window.ZUMS_MATTER_CATALOG.length : 14
        }
      }
    };
    window.ZUMC_UNIVERSE_FRAME = frame;
    window.dispatchEvent(new CustomEvent("zumc:universe-frame", { detail: frame }));

    let card = document.getElementById("zumcUniverseBusCard");
    if (!card) {
      card = document.createElement("section");
      card.id = "zumcUniverseBusCard";
      card.setAttribute("aria-live", "polite");
      card.style.cssText =
        "margin:12px auto;padding:12px;max-width:100%;border:1px solid #a78bfa;border-radius:8px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:12px;line-height:1.45;box-sizing:border-box;";
      document.body.appendChild(card);
    }

    const eq = state.earth_seismic;
    const hel = state.heliosphere;
    card.innerHTML =
      '<div style="color:#a78bfa;font-weight:bold;margin-bottom:4px;">MULTI-TIER UNIVERSE TELEMETRY BUS</div>' +
      `<div><b>UTC:</b> ${frame.timestamp_iso}</div>` +
      `<div><b>Solid Earth (USGS):</b> ${eq.hour_count ?? "--"} quakes/hr | M2.5+ (24h): ${eq.m25_day_count ?? "--"} | Peak: ${eq.peak_mag ?? "--"} ${eq.peak_place ? `(${eq.peak_place})` : ""}</div>` +
      `<div><b>Heliosphere (NASA DONKI 7d):</b> Flares: ${hel.flare_count_7d ?? "--"} (latest: ${hel.latest_flare_class ?? "--"}) | CMEs: ${hel.cme_count_7d ?? "--"}</div>` +
      `<div><b>Deep Cosmos:</b> Reference catalog (${frame.tiers.deep_cosmos.matter_classes} matter classes; non-instantaneous light cone)</div>`;
  }

  function boot() {
    render();
    pollSeismic().then(render);
    pollHeliosphere().then(render);
    setInterval(() => pollSeismic().then(render), 60000);
    setInterval(() => pollHeliosphere().then(render), 900000);
    setInterval(render, 10000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
