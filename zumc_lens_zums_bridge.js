/* === UNIVERSAL SCANNER <-> ZUMS MATTER, SG DENSITY & CSV BRIDGE === */
(function () {
  if (window.__ZUMC_LENS_ZUMS_BRIDGE__) return;
  window.__ZUMC_LENS_ZUMS_BRIDGE__ = true;

  const QUEUE_KEY = "zums_field_queue_v1";
  const AQ_BASE = "https://" + "open-meteo.com" + "/v1/air-quality";

  const FALLBACK_MATTERS = [
    "Solid", "Liquid", "Gas", "Plasma", "Ions & Free Radicals",
    "Bose-Einstein Condensate", "Fermionic Condensate & Superfluid",
    "Superconductor", "Elements & Isotopes",
    "Hydrocarbons, Organics & Bio-Water",
    "Metals, Alloys, Minerals & Polymers",
    "Colloids & Amorphous Glasses",
    "Degenerate Matter & Quark-Gluon Plasma",
    "Antimatter & Dark Matter"
  ];

  function loadQueue() {
    try {
      const parsed = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveQueue(rows) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(rows.slice(-200)));
    } catch (_) {}
  }

  function csvCell(v) {
    const s = v === null || v === undefined ? "" : String(v);
    return '"' + s.replace(/"/g, '""') + '"';
  }

  async function fetchAmbientAq(lat, lon) {
    const url = `${AQ_BASE}?latitude=${lat}&longitude=${lon}&current=pm2_5,us_aqi&timezone=GMT`;
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return null;
      const d = await res.json();
      return d && d.current
        ? { pm2_5: d.current.pm2_5 ?? null, us_aqi: d.current.us_aqi ?? null }
        : null;
    } catch (_) {
      return null;
    }
  }

  function mount() {
    const wrap = document.querySelector(".wrap") || document.body;
    const panel = document.createElement("div");
    panel.id = "zumcZumsBridgePanel";
    panel.className = "panel";
    panel.style.cssText =
      "font-family:monospace;font-size:11px;line-height:1.45;color:#e2e8f0;display:flex;flex-direction:column;gap:8px;";

    const names = Array.isArray(window.ZUMS_MATTER_CATALOG) && window.ZUMS_MATTER_CATALOG.length
      ? window.ZUMS_MATTER_CATALOG.map((m) => m.name)
      : FALLBACK_MATTERS;

    const options = names
      .map((n, i) => `<option value="${n}">${i + 1}/14 • ${n}</option>`)
      .join("");

    panel.innerHTML =
      '<div style="color:#38bdf8;font-weight:bold;">ZUMS MATTER CLASS, SG DENSITY &amp; CSV EXPORT</div>' +
      `<select id="zumsMatterSelect" style="width:100%;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-family:monospace;font-size:12px;">${options}</select>` +
      '<div class="row cols-3">' +
      '  <input id="zumsMassAir" type="number" step="any" placeholder="m_air (g)" />' +
      '  <input id="zumsMassWater" type="number" step="any" placeholder="m_water (g)" />' +
      '  <button type="button" class="blue" id="btnZumsCalcSg">CALC SG</button>' +
      "</div>" +
      '<div id="zumsSgReadout">SG: -- | Density: -- kg/m^3 | Ambient AQ: standby</div>' +
      '<div class="row cols-3">' +
      '  <button type="button" class="green" id="btnZumsAttach">TAG LAST</button>' +
      '  <button type="button" id="btnZumsCsv">EXPORT CSV</button>' +
      '  <button type="button" id="btnZumsAqStamp">STAMP AQ</button>' +
      "</div>";
    wrap.appendChild(panel);

    const sel = document.getElementById("zumsMatterSelect");
    const mAirEl = document.getElementById("zumsMassAir");
    const mWatEl = document.getElementById("zumsMassWater");
    const readout = document.getElementById("zumsSgReadout");

    let lastSg = null;
    let lastDensity = null;
    let lastAq = null;

    function refreshReadout() {
      const sgTxt = lastSg !== null ? lastSg.toFixed(3) : "--";
      const denTxt = lastDensity !== null ? lastDensity.toFixed(1) : "--";
      const aqTxt = lastAq ? `AQI ${lastAq.us_aqi ?? "--"}, PM2.5 ${lastAq.pm2_5 ?? "--"}` : "standby";
      readout.textContent = `SG: ${sgTxt} | Density: ${denTxt} kg/m^3 | Ambient AQ: ${aqTxt}`;
    }

    document.getElementById("btnZumsCalcSg").addEventListener("click", () => {
      const mAir = Number(mAirEl.value);
      const mWat = Number(mWatEl.value);
      if (!Number.isFinite(mAir) || !Number.isFinite(mWat) || mAir <= 0 || mAir <= mWat) {
        lastSg = null;
        lastDensity = null;
        readout.textContent = "Enter valid masses with m_air > m_water (both in grams).";
        return;
      }
      lastSg = mAir / (mAir - mWat);
      lastDensity = lastSg * 1000;
      refreshReadout();
    });

    document.getElementById("btnZumsAqStamp").addEventListener("click", async () => {
      const q = loadQueue();
      const latest = q[q.length - 1];
      const lat = latest && latest.gps_wgs84 ? latest.gps_wgs84.lat : 5.6037;
      const lon = latest && latest.gps_wgs84 ? latest.gps_wgs84.lon : -0.1870;
      lastAq = await fetchAmbientAq(lat, lon);
      refreshReadout();
    });

    document.getElementById("btnZumsAttach").addEventListener("click", () => {
      const q = loadQueue();
      if (!q.length) {
        readout.textContent = "Seal at least one sample first using SEAL SAMPLE above.";
        return;
      }
      const last = q[q.length - 1];
      last.zums_matter_class = sel.value;
      last.specific_gravity = lastSg !== null ? Number(lastSg.toFixed(4)) : null;
      last.density_kg_m3 = lastDensity !== null ? Number(lastDensity.toFixed(1)) : null;
      last.ambient_aq = lastAq;
      saveQueue(q);
      const out = document.getElementById("scanOutput");
      if (out) out.value = `Tagged ${last.sample_id} -> ${sel.value} (SG=${last.specific_gravity ?? "--"})`;
    });

    document.getElementById("btnZumsCsv").addEventListener("click", () => {
      const q = loadQueue();
      const header = [
        "timestamp_iso", "sample_id", "zums_matter_class",
        "specific_gravity", "density_kg_m3",
        "lat", "lon", "quality", "us_aqi", "pm2_5", "sha256"
      ];
      const lines = [header.join(",")];
      for (const r of q) {
        lines.push([
          r.timestamp_iso,
          r.sample_id,
          r.zums_matter_class || "",
          r.specific_gravity ?? "",
          r.density_kg_m3 ?? "",
          r.gps_wgs84 ? r.gps_wgs84.lat : "",
          r.gps_wgs84 ? r.gps_wgs84.lon : "",
          r.frame_stats ? r.frame_stats.quality : "",
          r.ambient_aq ? r.ambient_aq.us_aqi ?? "" : "",
          r.ambient_aq ? r.ambient_aq.pm2_5 ?? "" : "",
          r.sha256 || ""
        ].map(csvCell).join(","));
      }
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zums-field-samples-${Date.now()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
