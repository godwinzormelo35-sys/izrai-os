(function () {
  "use strict";

  var DEFAULT_LAT = 5.6037;
  var DEFAULT_LON = -0.1870;

  function el(tag, css, text) {
    var node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function getCoords() {
    return new Promise(function (resolve) {
      if (!navigator.geolocation) {
        resolve({ lat: DEFAULT_LAT, lon: DEFAULT_LON, label: "Accra, GH (default)" });
        return;
      }
      var done = false;
      var timer = setTimeout(function () {
        if (!done) {
          done = true;
          resolve({ lat: DEFAULT_LAT, lon: DEFAULT_LON, label: "Accra, GH (default)" });
        }
      }, 3500);
      navigator.geolocation.getCurrentPosition(
        function (pos) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve({
            lat: Number(pos.coords.latitude.toFixed(4)),
            lon: Number(pos.coords.longitude.toFixed(4)),
            label: "Device GNSS"
          });
        },
        function () {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve({ lat: DEFAULT_LAT, lon: DEFAULT_LON, label: "Accra, GH (default)" });
        },
        { enableHighAccuracy: true, timeout: 3200, maximumAge: 60000 }
      );
    });
  }

  function drawChart(canvas, labels, values, unit, color, mode) {
    var ctx = canvas.getContext("2d");
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, w, h);

    if (!values.length) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "13px monospace";
      ctx.fillText("No numeric series returned", 16, h / 2);
      return;
    }

    var padL = 46, padR = 14, padT = 22, padB = 28;
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;
    var minV = Math.min.apply(null, values);
    var maxV = Math.max.apply(null, values);
    if (mode === "bar" && minV > 0) minV = 0;
    var span = maxV - minV || 1;

    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1;
    for (var g = 0; g <= 3; g++) {
      var gy = padT + (plotH * g) / 3;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(w - padR, gy);
      ctx.stroke();
      var tick = (maxV - (span * g) / 3).toFixed(span < 10 ? 1 : 0);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "11px monospace";
      ctx.fillText(tick, 6, gy + 4);
    }

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "11px monospace";
    ctx.fillText(unit, padL, 14);

    if (mode === "bar") {
      var step = plotW / values.length;
      var bw = Math.max(6, step * 0.62);
      values.forEach(function (v, i) {
        var bh = ((v - minV) / span) * plotH;
        var x = padL + i * step + (step - bw) / 2;
        var y = padT + plotH - bh;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, bw, Math.max(2, bh));
      });
    } else {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      values.forEach(function (v, i) {
        var x = padL + (values.length === 1 ? plotW / 2 : (i / (values.length - 1)) * plotW);
        var y = padT + plotH - ((v - minV) / span) * plotH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      values.forEach(function (v, i) {
        var x = padL + (values.length === 1 ? plotW / 2 : (i / (values.length - 1)) * plotW);
        var y = padT + plotH - ((v - minV) / span) * plotH;
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px monospace";
    if (labels[0]) ctx.fillText(String(labels[0]).slice(0, 10), padL, h - 8);
    if (labels.length > 1 && labels[labels.length - 1]) {
      var endLbl = String(labels[labels.length - 1]).slice(0, 10);
      ctx.fillText(endLbl, Math.max(padL + 60, w - padR - endLbl.length * 6.2), h - 8);
    }
  }

  
  function analyzeSeries(values, unit, stepLabel) {
    var nums = (values || []).map(Number).filter(function (v) { return Number.isFinite(v); });
    var n = nums.length;
    if (!n) return "Data Analyst: No numeric observations available.";
    var sorted = nums.slice().sort(function (a, b) { return a - b; });
    var sum = nums.reduce(function (a, b) { return a + b; }, 0);
    var mean = sum / n;
    var mid = Math.floor(n / 2);
    var median = n % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    var q1 = sorted[Math.floor((n - 1) * 0.25)];
    var q3 = sorted[Math.floor((n - 1) * 0.75)];
    var iqr = q3 - q1;
    var variance = n > 1
      ? nums.reduce(function (acc, v) { return acc + Math.pow(v - mean, 2); }, 0) / (n - 1)
      : 0;
    var sd = Math.sqrt(variance);
    var slope = 0;
    if (n > 1) {
      var xMean = (n - 1) / 2;
      var num = 0, den = 0;
      for (var i = 0; i < n; i++) {
        num += (i - xMean) * (nums[i] - mean);
        den += Math.pow(i - xMean, 2);
      }
      slope = den ? num / den : 0;
    }
    var anomalies = sd > 0
      ? nums.filter(function (v) { return Math.abs((v - mean) / sd) >= 2.0; }).length
      : 0;
    var dir = slope > 0.01 ? "rising" : (slope < -0.01 ? "falling" : "flat");
    return (
      "Data Analyst (n=" + n + ", " + unit + "): " +
      "mean " + mean.toFixed(2) +
      " | median " + median.toFixed(2) +
      " | SD " + sd.toFixed(2) +
      " | IQR " + iqr.toFixed(2) +
      " | range " + sorted[0].toFixed(2) + " to " + sorted[n - 1].toFixed(2) +
      " | trend " + (slope >= 0 ? "+" : "") + slope.toFixed(3) + "/" + stepLabel + " (" + dir + ")" +
      " | outliers (|z|>=2): " + anomalies
    );
  }

  function toCsv(headers, rows) {
    function esc(v) {
      var t = String(v === null || v === undefined ? "" : v);
      return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    }
    return [headers.map(esc).join(",")].concat(
      (rows || []).map(function (r) { return r.map(esc).join(","); })
    ).join("\n");
  }

  function renderTable(host, headers, rows) {
    host.innerHTML = "";
    var wrap = el("div", "width:100%;overflow-x:auto;border:1px solid #1e293b;border-radius:10px;");
    var tbl = el("table", "width:100%;border-collapse:collapse;font:12.5px/1.45 monospace;color:#e2e8f0;");
    var thead = document.createElement("thead");
    var htr = document.createElement("tr");
    headers.forEach(function (h) {
      var th = el(
        "th",
        "text-align:left;padding:8px 10px;background:#0f172a;color:#38bdf8;border-bottom:1px solid #334155;white-space:nowrap;",
        h
      );
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    tbl.appendChild(thead);

    var tbody = document.createElement("tbody");
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      r.forEach(function (cell) {
        var td = el("td", "padding:7px 10px;border-bottom:1px solid #1e293b;", String(cell));
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);
    host.appendChild(wrap);
  }

  async function runEarthScan(ui) {
    ui.status.textContent = "Scanning global USGS seismic stream (past 24 hours)...";
    try {
      var c = await getCoords();
      var res = await fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson");
      if (!res.ok) throw new Error("HTTP " + res.status);
      var data = await res.json();
      var feats = (Array.isArray(data.features) ? data.features : []).filter(function (f) {
        return f && f.properties && typeof f.properties.mag === "number";
      });
      var sorted = feats.slice().sort(function (a, b) {
        return b.properties.mag - a.properties.mag;
      });
      var top8 = sorted.slice(0, 8);
      var labels = top8.map(function (_, i) { return "#" + (i + 1); });
      var mags = top8.map(function (f) { return Number(f.properties.mag.toFixed(2)); });
      drawChart(ui.canvas, labels, mags, "Magnitude (M)", "#38bdf8", "bar");

      var rows = top8.slice(0, 6).map(function (f) {
        var p = f.properties;
        var depth = f.geometry && Array.isArray(f.geometry.coordinates)
          ? Number(f.geometry.coordinates[2]).toFixed(1) + " km"
          : "N/A";
        return [
          "M" + p.mag.toFixed(1),
          depth,
          String(p.place || "Unlisted region").slice(0, 34),
          new Date(p.time).toISOString().slice(11, 16) + " GMT"
        ];
      });
      ui.setCsv("earth_scan.csv", ["Mag", "Depth", "Region", "Time"], rows);
      ui.analyst.textContent = analyzeSeries(mags, "M", "rank");
      renderTable(ui.table, ["Mag", "Depth", "Region", "Time"], rows);

      var lead = top8[0];
      ui.discovery.textContent = lead
        ? "Discovery (" + c.lat + ", " + c.lon + " " + c.label + "): " + feats.length +
          " global events in 24h; peak energy release is M" + lead.properties.mag.toFixed(1) +
          " near " + lead.properties.place + ". Seismic energy scales ~31.6x per +1.0 magnitude step."
        : "Discovery: No magnitude-resolved events returned in the 24h window.";
      ui.status.textContent = "Earth Scan live (" + new Date().toISOString().slice(11, 19) + " GMT)";
    } catch (err) {
      ui.status.textContent = "Earth Scan offline (" + (err && err.message ? err.message : "no network") + ")";
    }
  }

  async function runAtmosphereScan(ui) {
    ui.status.textContent = "Scanning boundary-layer weather & aerosol profile...";
    try {
      var c = await getCoords();
      var wxUrl =
        "https://open-meteo.com" + c.lat +
        "&longitude=" + c.lon +
        "&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m" +
        "&hourly=temperature_2m,surface_pressure&forecast_days=1";
      var aqUrl =
        "https://open-meteo.com" + c.lat +
        "&longitude=" + c.lon +
        "&current=pm2_5,pm10,ozone,nitrogen_dioxide";
      var pair = await Promise.all([fetch(wxUrl), fetch(aqUrl)]);
      var wx = pair[0].ok ? await pair[0].json() : {};
      var aq = pair[1].ok ? await pair[1].json() : {};
      var cur = wx.current || {};
      var aqc = aq.current || {};
      var hr = wx.hourly || {};
      var times = Array.isArray(hr.time) ? hr.time.slice(0, 24).map(function (t) { return t.slice(11, 16); }) : [];
      var temps = Array.isArray(hr.temperature_2m) ? hr.temperature_2m.slice(0, 24) : [];
      drawChart(ui.canvas, times, temps, "24h Temp (C)", "#34d399", "line");

      var rows = [
        ["Temperature (2 m)", cur.temperature_2m ?? "N/A", "C", "Sensible thermal state"],
        ["Relative Humidity", cur.relative_humidity_2m ?? "N/A", "%", "Moisture saturation ratio"],
        ["Surface Pressure", cur.surface_pressure ?? "N/A", "hPa", "Sea-level baseline ~1013.25"],
        ["Wind Speed (10 m)", cur.wind_speed_10m ?? "N/A", "km/h", "Boundary-layer transport"],
        ["PM2.5 Fine Aerosol", aqc.pm2_5 ?? "N/A", "ug/m3", "WHO 24h guideline: 15"],
        ["PM10 Coarse Dust", aqc.pm10 ?? "N/A", "ug/m3", "Harmattan / mineral dust indicator"],
        ["Ozone (O3)", aqc.ozone ?? "N/A", "ug/m3", "Photochemical oxidant"]
      ];
      ui.setCsv("atmosphere_scan.csv", ["Metric", "Value", "Unit", "Scientific Note"], rows);
      ui.analyst.textContent = analyzeSeries(temps, "C", "hr");
      renderTable(ui.table, ["Metric", "Value", "Unit", "Scientific Note"], rows);

      var pmRatio = (typeof aqc.pm2_5 === "number" && typeof aqc.pm10 === "number" && aqc.pm10 > 0)
        ? (aqc.pm2_5 / aqc.pm10).toFixed(2)
        : null;
      ui.discovery.textContent =
        "Discovery (" + c.lat + ", " + c.lon + " " + c.label + "): " +
        (pmRatio !== null
          ? "PM2.5/PM10 ratio is " + pmRatio + (Number(pmRatio) < 0.45
              ? " (coarse mineral/Harmattan dust signature dominates)."
              : " (fine combustion/secondary aerosol fraction is elevated).")
          : "Live vertical-surface telemetry captured for local radiative and aerosol tracking.");
      ui.status.textContent = "Atmosphere Scan live (" + new Date().toISOString().slice(11, 19) + " GMT)";
    } catch (err) {
      ui.status.textContent = "Atmosphere Scan offline (" + (err && err.message ? err.message : "no network") + ")";
    }
  }

  async function runSpaceCosmicScan(ui) {
    ui.status.textContent = "Scanning NOAA SWPC planetary Kp & solar-wind plasma...";
    try {
      var pair = await Promise.all([
        fetch("https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json"),
        fetch("https://services.swpc.noaa.gov/products/solar-wind/plasma-2-hour.json")
      ]);
      if (!pair[0].ok) throw new Error("HTTP " + pair[0].status);
      var kpRaw = await pair[0].json();
      var kpRows = Array.isArray(kpRaw) ? kpRaw.slice(1).slice(-12) : [];
      var kpLabels = kpRows.map(function (r) { return String(r[0] || "").slice(11, 16); });
      var kpVals = kpRows.map(function (r) { return Number(r[1]) || 0; });
      drawChart(ui.canvas, kpLabels, kpVals, "Planetary Kp (0-9)", "#facc15", "bar");

      var windRows = pair[1].ok ? await pair[1].json() : [];
      var latestWind = Array.isArray(windRows) && windRows.length > 1 ? windRows[windRows.length - 1] : null;
      var latestKp = kpRows.length ? kpRows[kpRows.length - 1] : null;
      var kpNow = latestKp ? Number(latestKp[1]) : 0;
      var storm = kpNow >= 5 ? "G1+ Geomagnetic Storm" : (kpNow >= 4 ? "Active Magnetosphere" : "Quiet Magnetosphere");

      var tableRows = [
        ["Planetary Kp", latestKp ? latestKp[1] : "N/A", "0-9", storm],
        ["Solar Wind Density", latestWind && latestWind[1] ? latestWind[1] : "N/A", "p/cm3", "Proton number density"],
        ["Solar Wind Speed", latestWind && latestWind[2] ? latestWind[2] : "N/A", "km/s", "Typical quiet ~350-450"],
        ["Proton Temperature", latestWind && latestWind[3] ? latestWind[3] : "N/A", "K", "Heliospheric plasma state"],
        ["Orbital Bridge", window.satFeedBridge ? "Connected" : "Ready", "NORAD", "sat_feed_bridge.js"]
      ];
      ui.setCsv("space_cosmic_scan.csv", ["Observable", "Value", "Unit", "Regime"], tableRows);
      ui.analyst.textContent = analyzeSeries(kpVals, "Kp", "3h");
      renderTable(ui.table, ["Observable", "Value", "Unit", "Regime"], tableRows);

      ui.discovery.textContent =
        "Discovery: Current planetary index is Kp " + (latestKp ? latestKp[1] : "N/A") +
        " (" + storm + "). Enhanced solar-wind coupling compresses the dayside magnetopause and modulates HF propagation and GNSS scintillation.";
      ui.status.textContent = "Space & Cosmic Scan live (" + new Date().toISOString().slice(11, 19) + " GMT)";
    } catch (err) {
      ui.status.textContent = "Space & Cosmic Scan offline (" + (err && err.message ? err.message : "no network") + ")";
    }
  }

  function buildPanel(title, btnLabel, runner) {
    var card = el(
      "article",
      "background:#0f172a;border:1px solid #334155;border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:12px;color:#f8fafc;"
    );
    var head = el("div", "display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;");
    head.appendChild(el("h2", "margin:0;font-size:17px;font-weight:800;", title));
    var btn = el(
      "button",
      "min-height:42px;padding:8px 16px;border-radius:9px;border:1px solid #38bdf8;background:#0369a1;color:#ffffff;font-weight:700;cursor:pointer;",
      btnLabel
    );
    btn.type = "button";
    head.appendChild(btn);

    var status = el("div", "font:12.5px/1.4 monospace;color:#93c5fd;", "Ready — tap to plot live graph, table & discovery");
    var canvas = document.createElement("canvas");
    canvas.width = 580;
    canvas.height = 190;
    canvas.style.cssText = "width:100%;height:auto;border-radius:10px;border:1px solid #1e293b;display:block;background:#020617;";
    var table = el("div", "width:100%;");
    var discovery = el(
      "div",
      "padding:12px;border-radius:10px;background:#020617;border-left:3px solid #38bdf8;font:13.5px/1.6 system-ui,sans-serif;color:#e2e8f0;",
      "Discovery insight appears after scan."
    );
    var analyst = el(
      "div",
      "padding:10px 12px;border-radius:10px;background:#020617;border-left:3px solid #34d399;font:12.5px/1.55 monospace;color:#a7f3d0;",
      "Data Analyst: Run scan to compute mean, median, SD, IQR, trend slope, and |z|>=2 outliers."
    );
    var lastCsv = { name: "scan.csv", text: "" };
    var csvBtn = el(
      "button",
      "align-self:flex-start;min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#e2e8f0;font:600 12px/1 sans-serif;cursor:pointer;",
      "Download CSV"
    );
    csvBtn.type = "button";
    csvBtn.disabled = true;
    csvBtn.addEventListener("click", function () {
      if (!lastCsv.text) return;
      var blob = new Blob([lastCsv.text], { type: "text/csv;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = lastCsv.name;
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    });

    var ui = {
      status: status,
      canvas: canvas,
      table: table,
      discovery: discovery,
      analyst: analyst,
      setCsv: function (name, headers, rows) {
        lastCsv.name = name;
        lastCsv.text = toCsv(headers, rows);
        csvBtn.disabled = false;
      }
    };
    btn.addEventListener("click", function () {
      runner(ui);
    });

    card.appendChild(head);
    card.appendChild(status);
    card.appendChild(canvas);
    card.appendChild(table);
    card.appendChild(discovery);
    card.appendChild(analyst);
    card.appendChild(csvBtn);
    return card;
  }

  function mount() {
    var existing = document.getElementById("c7MultiScannerRoot");
    if (existing) existing.remove();
    var root = el(
      "section",
      "width:100%;max-width:980px;margin:20px auto 48px;padding:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;"
    );
    root.id = "c7MultiScannerRoot";
    root.setAttribute("aria-label", "Earth, Atmosphere, and Space Scientific Scanners");
    var allBtn = el(
      "button",
      "grid-column:1/-1;min-height:44px;padding:10px 18px;border-radius:10px;border:1px solid #34d399;background:#065f46;color:#ecfdf5;font-weight:800;cursor:pointer;",
      "Scan All (Earth + Atmosphere + Space)"
    );
    allBtn.type = "button";
    allBtn.addEventListener("click", function () {
      root.querySelectorAll("article button").forEach(function (b) {
        if (/^Scan /.test(b.textContent || "")) b.click();
      });
      if (window.ZML_CACHE_ENGINE && typeof window.ZML_CACHE_ENGINE.put === "function") {
        try { window.ZML_CACHE_ENGINE.put("SCANNER", "last_scan_all", { ts: Date.now() }); } catch (_) {}
      }
    });
    root.appendChild(allBtn);
    /* Auto-run on mount */
    setTimeout(function () { allBtn.click(); }, 150);
    root.appendChild(buildPanel("Earth Scan", "Scan Earth", runEarthScan));
    root.appendChild(buildPanel("Atmosphere Scanner", "Scan Atmosphere", runAtmosphereScan));
    root.appendChild(buildPanel("Space & Cosmic Scanner", "Scan Space", runSpaceCosmicScan));
    document.body.appendChild(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
