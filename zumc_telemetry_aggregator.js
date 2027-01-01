/* === ZUMS / MISSION CONTROL: UNIFIED VALUE COUNTER & SHA-256 FRAME INTEGRITY === */
(function () {
  if (window.__ZUMC_AGGREGATOR_ACTIVE__) return;
  window.__ZUMC_AGGREGATOR_ACTIVE__ = true;

  function isPresent(val) {
    if (val === null || val === undefined) return false;
    if (typeof val === "number") return Number.isFinite(val);
    if (typeof val === "string") return val.trim().length > 0;
    return true;
  }

  async function sha256Hex(text) {
    if (!window.crypto || !window.crypto.subtle || typeof TextEncoder === "undefined") {
      return "unavailable";
    }
    const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, 16);
  }

  function collectSnapshot() {
    const matter = window.ZUMC_LAST_TELEMETRY || {};
    const orbital = window.ZUMC_ORBITAL_STATUS || {};
    const iss = Array.isArray(orbital.satellites) ? orbital.satellites[0] || {} : {};
    const ctGroups = (window.ZUMC_CELESTRAK_GROUPS && window.ZUMC_CELESTRAK_GROUPS.groups) || [];
    const ctTotal = ctGroups.reduce((sum, g) => sum + (Number.isFinite(g.count) ? g.count : 0), 0);
    const aq = window.ZUMC_GLOBAL_AQ_CURRENT || {};

    const catalogCount = Array.isArray(window.ZUMS_MATTER_CATALOG)
      ? window.ZUMS_MATTER_CATALOG.length
      : Number(window.ZUMS_TOUR_MATTER_COUNT || 0);

    const trackedValues = {
      matter_catalog_entries: catalogCount || null,
      matter_sequence: matter.sequence || null,
      matter_name: matter.name || null,
      matter_definition: matter.definition || null,
      matter_interpretation: matter.interpretation || null,
      formula_lock: matter.formula || window.zmFormula || null,
      iss_lat_deg: iss.lat ?? null,
      iss_lon_deg: iss.lon ?? null,
      iss_alt_km: iss.altitude_km ?? null,
      iss_velocity_kmh: iss.velocity_kmh ?? null,
      celestrak_group_count: ctGroups.length || null,
      celestrak_tracked_objects: ctTotal || null,
      aq_station: aq.city || null,
      aq_us_aqi: aq.us_aqi ?? null,
      aq_eu_aqi: aq.eu_aqi ?? null,
      aq_pm2_5: aq.pm2_5 ?? null,
      aq_pm10: aq.pm10 ?? null,
      aq_ozone: aq.ozone ?? null,
      aq_no2: aq.no2 ?? null,
      aq_co: aq.co ?? null,
      aq_dust: aq.dust ?? null,
      aq_aod: aq.aod ?? null
    };

    const keys = Object.keys(trackedValues);
    const counted = keys.filter((k) => isPresent(trackedValues[k]));
    const pending = keys.filter((k) => !isPresent(trackedValues[k]));
    const coveragePct = keys.length ? Number(((counted.length / keys.length) * 100).toFixed(1)) : 0;

    return {
      timestamp_iso: new Date().toISOString(),
      total_fields: keys.length,
      counted_fields: counted.length,
      pending_fields: pending,
      coverage_pct: coveragePct,
      values: trackedValues
    };
  }

  function mount() {
    let box = document.getElementById("zumcValueLedgerCard");
    if (!box) {
      box = document.createElement("section");
      box.id = "zumcValueLedgerCard";
      box.setAttribute("aria-live", "polite");
      box.style.cssText =
        "margin:12px auto;padding:12px;max-width:100%;border:1px solid #34d399;border-radius:8px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:12px;line-height:1.45;box-sizing:border-box;";
      document.body.appendChild(box);
    }

    async function refreshLedger() {
      const snap = collectSnapshot();
      const digest = await sha256Hex(JSON.stringify(snap.values));
      const frame = { ...snap, sha256_16: digest };
      window.ZUMC_UNIFIED_FRAME = frame;
      window.dispatchEvent(new CustomEvent("zumc:unified-frame", { detail: frame }));

      const missingLabel = frame.pending_fields.length
        ? frame.pending_fields.join(", ")
        : "none";

      box.innerHTML =
        `<div style="color:#34d399;font-weight:bold;margin-bottom:4px;">UNIFIED VALUE LEDGER • ${frame.counted_fields}/${frame.total_fields} COUNTED (${frame.coverage_pct}%) • SHA-256: ${frame.sha256_16}</div>` +
        `<div><b>UTC:</b> ${frame.timestamp_iso}</div>` +
        `<div><b>Catalog:</b> ${frame.values.matter_catalog_entries ?? "--"} matters | <b>Active:</b> ${frame.values.matter_sequence ?? "--"} ${frame.values.matter_name ?? ""}</div>` +
        `<div><b>Orbital:</b> ISS (${frame.values.iss_lat_deg ?? "--"}°, ${frame.values.iss_lon_deg ?? "--"}°) | CelesTrak groups: ${frame.values.celestrak_group_count ?? 0} (${frame.values.celestrak_tracked_objects ?? 0} objects)</div>` +
        `<div><b>Air Quality:</b> ${frame.values.aq_station ?? "--"} | US AQI ${frame.values.aq_us_aqi ?? "--"} | PM2.5 ${frame.values.aq_pm2_5 ?? "--"} | AOD ${frame.values.aq_aod ?? "--"}</div>` +
        `<div style="color:#94a3b8;overflow-wrap:break-word;"><b>Pending / Offline Fields:</b> ${missingLabel}</div>`;
    }

    window.addEventListener("zumc:telemetry", refreshLedger);
    window.addEventListener("zumc:air-quality", refreshLedger);
    refreshLedger();
    setInterval(refreshLedger, 5000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
