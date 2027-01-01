/* === ZUMS / MISSION CONTROL: ORDERED LAYOUT & LIVE SCIENTIFIC ANALYSIS GRAPH === */
(function () {
  if (window.__ZUMC_SCI_GRAPH_ACTIVE__) return;
  window.__ZUMC_SCI_GRAPH_ACTIVE__ = true;

  const MAX_SAMPLES = 40;
  const history = {
    timestamps: [],
    usAqi: [],
    pm25: [],
    issAltKm: [],
    kpIndex: [],
    peakMag: []
  };

  function finiteOrNull(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function stats(arr) {
    const valid = arr.filter((v) => typeof v === "number" && Number.isFinite(v));
    if (!valid.length) return { min: "--", max: "--", mean: "--", latest: "--", n: 0 };
    const min = Math.min(...valid);
    const max = Math.max(...valid);
    const mean = valid.reduce((a, b) => a + b, 0) / valid.length;
    const latest = valid[valid.length - 1];
    return {
      min: min.toFixed(1),
      max: max.toFixed(1),
      mean: mean.toFixed(1),
      latest: latest.toFixed(1),
      n: valid.length
    };
  }

  function recordSample() {
    const aq = window.ZUMC_GLOBAL_AQ_CURRENT || {};
    const orb = window.ZUMC_ORBITAL_STATUS || {};
    const iss = Array.isArray(orb.satellites) ? orb.satellites[0] || {} : {};
    const ew = window.ZUMC_EARLY_WARNING || {};
    const uni = (window.ZUMC_UNIVERSE_FRAME && window.ZUMC_UNIVERSE_FRAME.tiers) || {};
    const eq = uni.solid_earth || {};

    history.timestamps.push(new Date().toISOString().slice(11, 19));
    history.usAqi.push(finiteOrNull(aq.us_aqi));
    history.pm25.push(finiteOrNull(aq.pm2_5));
    history.issAltKm.push(finiteOrNull(iss.altitude_km));
    history.kpIndex.push(finiteOrNull(ew.space && ew.space.kp_index));
    history.peakMag.push(finiteOrNull(eq.peak_mag ?? (ew.earth && ew.earth.peak_mag_1h)));

    if (history.timestamps.length > MAX_SAMPLES) {
      Object.keys(history).forEach((k) => history[k].shift());
    }
  }

  function organizeMissionControl() {
    let deck = document.getElementById("zumcOrderedDeck");
    if (!deck) {
      deck = document.createElement("main");
      deck.id = "zumcOrderedDeck";
      deck.style.cssText =
        "display:flex;flex-direction:column;gap:12px;width:100%;max-width:960px;margin:12px auto 150px auto;padding:0 8px;box-sizing:border-box;";
      document.body.appendChild(deck);
    }

    const orderedCards = [
      { id: "zumcValueLedgerCard", label: "01 / VALUE LEDGER & SHA-256 INTEGRITY" },
      { id: "zumcAutoBroadcastCard", label: "02 / AUTONOMOUS RADIO & ORBITAL TELEMETRY" },
      { id: "zumcLiveSimCanvasCard", label: "03 / SPACE, ATMOSPHERE & GLOBAL AIR QUALITY CANVAS" },
      { id: "zumcUniverseBusCard", label: "04 / MULTI-TIER EARLY-WARNING TELEMETRY BUS" },
      { id: "zumcSciGraphCard", label: "05 / SCIENTIFIC TIME-SERIES ANALYSIS GRAPH" }
    ];

    orderedCards.forEach((item, idx) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      el.style.order = String(idx + 1);
      el.style.margin = "0";
      el.style.width = "100%";
      el.setAttribute("data-mc-order", item.label);
      if (!el.querySelector(".zumc-order-tag")) {
        const tag = document.createElement("div");
        tag.className = "zumc-order-tag";
        tag.textContent = item.label;
        tag.style.cssText =
          "font-family:monospace;font-size:10px;letter-spacing:0.06em;color:#94a3b8;margin-bottom:4px;border-bottom:1px solid #1e293b;padding-bottom:3px;";
        el.insertBefore(tag, el.firstChild);
      }
      if (el.parentNode !== deck) {
        deck.appendChild(el);
      }
    });

    // Lift floating CAL / VOX / TOP controls clear of the bottom accessibility bar
    if (!document.getElementById("zumcDeckLayoutStyle")) {
      const st = document.createElement("style");
      st.id = "zumcDeckLayoutStyle";
      st.textContent =
        "body { padding-bottom: 160px !important; }\n" +
        "#zumcOrderedDeck > section { box-sizing: border-box !important; overflow-x: auto !important; }\n" +
        '[id*="Float"], [class*="float"], button[onclick*="CAL"], button[onclick*="VOX"] { margin-bottom: 58px; }\n';
      document.head.appendChild(st);
    }
  }

  function drawPanel(ctx, x, y, w, h, title, unit, values, color, fixedMin, fixedMax) {
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);

    // Horizontal reference gridlines
    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    for (let g = 1; g <= 3; g += 1) {
      const gy = y + 22 + ((h - 32) * g) / 4;
      ctx.beginPath();
      ctx.moveTo(x + 8, gy);
      ctx.lineTo(x + w - 8, gy);
      ctx.stroke();
    }

    const s = stats(values);
    ctx.fillStyle = color;
    ctx.font = "bold 10px monospace";
    ctx.fillText(`${title} (${unit})`, x + 8, y + 14);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "9px monospace";
    ctx.fillText(`now=${s.latest}  min=${s.min}  mean=${s.mean}  max=${s.max}  n=${s.n}`, x + 8, y + h - 5);

    const pts = values
      .map((v, i) => ({ v, i }))
      .filter((p) => typeof p.v === "number" && Number.isFinite(p.v));
    if (!pts.length) {
      ctx.fillStyle = "#64748b";
      ctx.font = "10px monospace";
      ctx.fillText("Waiting for live telemetry sample...", x + 8, y + h / 2);
      return;
    }

    const lo = fixedMin !== null ? fixedMin : Math.min(...pts.map((p) => p.v)) - 1;
    const hi = fixedMax !== null ? fixedMax : Math.max(...pts.map((p) => p.v)) + 1;
    const span = hi - lo || 1;
    const plotTop = y + 22;
    const plotH = h - 38;
    const plotLeft = x + 10;
    const plotW = w - 20;
    const denom = Math.max(values.length - 1, 1);

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach((p, idx) => {
      const px = plotLeft + (p.i / denom) * plotW;
      const py = plotTop + plotH - ((p.v - lo) / span) * plotH;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    ctx.fillStyle = color;
    pts.forEach((p) => {
      const px = plotLeft + (p.i / denom) * plotW;
      const py = plotTop + plotH - ((p.v - lo) / span) * plotH;
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function mount() {
    let card = document.getElementById("zumcSciGraphCard");
    if (!card) {
      card = document.createElement("section");
      card.id = "zumcSciGraphCard";
      card.setAttribute("aria-live", "polite");
      card.style.cssText =
        "padding:12px;max-width:100%;border:1px solid #38bdf8;border-radius:8px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:12px;line-height:1.45;box-sizing:border-box;";
      document.body.appendChild(card);
    }

    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
      '<strong style="color:#38bdf8;">LIVE SCIENTIFIC TELEMETRY GRAPH (4-CHANNEL ANALYSIS)</strong>' +
      '<span id="zumcGraphSampleBadge" style="color:#7dd3fc;font-size:11px;">SAMPLES: 0/40</span>' +
      "</div>" +
      '<canvas id="zumcSciAnalysisCanvas" width="640" height="390" style="width:100%;height:auto;display:block;border-radius:6px;border:1px solid #1e293b;background:#020617;"></canvas>';

    const canvas = document.getElementById("zumcSciAnalysisCanvas");
    const ctx = canvas.getContext("2d");
    const badge = document.getElementById("zumcGraphSampleBadge");

    function updateAndDraw() {
      recordSample();
      organizeMissionControl();
      badge.textContent = `SAMPLES: ${history.timestamps.length}/${MAX_SAMPLES} UTC`;

      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const pad = 10;
      const pw = canvas.width - pad * 2;
      const ph = 84;

      drawPanel(ctx, pad, 10, pw, ph, "CH1 • US AIR QUALITY INDEX", "AQI", history.usAqi, "#34d399", 0, 200);
      drawPanel(ctx, pad, 104, pw, ph, "CH2 • FINE PARTICULATE PM2.5", "ug/m3", history.pm25, "#38bdf8", 0, null);
      drawPanel(ctx, pad, 198, pw, ph, "CH3 • ISS ORBITAL ALTITUDE", "km", history.issAltKm, "#a78bfa", null, null);
      drawPanel(ctx, pad, 292, pw, ph, "CH4 • GEOMAGNETIC Kp INDEX", "0-9", history.kpIndex, "#facc15", 0, 9);
    }

    updateAndDraw();
    setInterval(updateAndDraw, 5000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
