(function () {
  "use strict";

  var USGS_URL = "https://" + "earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";
  var WX_URL = "https://" + "open-meteo.com";
  var AQ_URL = "https://" + "open-meteo.com";
  var KP_URL = "https://" + "services.swpc.noaa.gov/products/noaa-planetary-k-index.json";

  function meanAndSd(nums) {
    if (!nums.length) return { mean: 0, sd: 0 };
    var sum = nums.reduce(function (a, b) { return a + b; }, 0);
    var mean = sum / nums.length;
    var v = nums.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0) / nums.length;
    return { mean: mean, sd: Math.sqrt(v) };
  }

  async function runLiveAudit(out) {
    out.textContent = "Querying live USGS, Open-Meteo (Accra), and NOAA SWPC feeds...";
    var lines = ["UTC: " + new Date().toISOString(), ""];

    try {
      var qRes = await fetch(USGS_URL);
      var qData = await qRes.json();
      var feats = Array.isArray(qData.features) ? qData.features : [];
      var mags = feats.map(function (f) { return Number(f.properties && f.properties.mag); }).filter(function (n) { return isFinite(n); });
      var st = meanAndSd(mags);
      var outliers = feats.filter(function (f) {
        var m = Number(f.properties && f.properties.mag);
        return isFinite(m) && st.sd > 0 && Math.abs((m - st.mean) / st.sd) >= 2;
      });
      var peak = feats.reduce(function (best, cur) {
        var bm = best && best.properties ? Number(best.properties.mag) : -99;
        var cm = cur && cur.properties ? Number(cur.properties.mag) : -99;
        return cm > bm ? cur : best;
      }, null);
      lines.push(
        "EARTH (USGS 24h): n=" + mags.length +
        " | mean M=" + st.mean.toFixed(2) + " (SD " + st.sd.toFixed(2) + ")" +
        " | |z|>=2 outliers=" + outliers.length +
        (peak && peak.properties ? " | peak=M" + Number(peak.properties.mag).toFixed(1) + " (" + peak.properties.place + ")" : "")
      );
    } catch (e) {
      lines.push("EARTH (USGS 24h): unavailable (" + (e && e.message ? e.message : "network") + ")");
    }

    try {
      var wRes = await fetch(WX_URL);
      var wCur = (await wRes.json()).current || {};
      var aRes = await fetch(AQ_URL);
      var aCur = (await aRes.json()).current || {};
      lines.push(
        "ATMOSPHERE (Accra 5.60N, 0.19W): T=" + wCur.temperature_2m + " C" +
        " | RH=" + wCur.relative_humidity_2m + "%" +
        " | P=" + wCur.surface_pressure + " hPa" +
        " | US AQI=" + aCur.us_aqi +
        " | PM2.5=" + aCur.pm2_5 + " ug/m3" +
        " | O3=" + aCur.ozone + " ug/m3"
      );
    } catch (e) {
      lines.push("ATMOSPHERE (Accra): unavailable (" + (e && e.message ? e.message : "network") + ")");
    }

    try {
      var kRes = await fetch(KP_URL);
      var rows = await kRes.json();
      var latest = Array.isArray(rows) && rows.length > 1 ? rows[rows.length - 1] : null;
      var kp = latest ? Number(latest[1]) : NaN;
      var storm = isFinite(kp) ? (kp >= 5 ? "G1+ geomagnetic storm threshold" : "Quiet/unsettled magnetosphere (Kp < 5)") : "unknown";
      lines.push(
        "SPACE (NOAA SWPC Kp): latest Kp=" + (isFinite(kp) ? kp.toFixed(2) : "--") +
        (latest ? " (" + latest[0] + " UTC)" : "") +
        " | " + storm
      );
    } catch (e) {
      lines.push("SPACE (NOAA SWPC): unavailable (" + (e && e.message ? e.message : "network") + ")");
    }

    out.textContent = lines.join("\n");
  }

  function mount() {
    if (document.getElementById("zumsLiveDiscoveryCard")) return;
    var card = document.createElement("section");
    card.id = "zumsLiveDiscoveryCard";
    card.style.cssText =
      "max-width:760px;margin:16px auto 28px;padding:16px;border-radius:14px;" +
      "background:#0f172a;border:1px solid #34d399;color:#f8fafc;font-family:system-ui,sans-serif;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;";

    var title = document.createElement("strong");
    title.textContent = "ZUMS Live Feed Anomaly & Measurement Check (Public Observatories)";
    title.style.cssText = "font-size:14px;color:#34d399;";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Refresh Live Feeds";
    btn.style.cssText =
      "min-height:38px;padding:6px 12px;border-radius:8px;border:1px solid #34d399;" +
      "background:#065f46;color:#ecfdf5;font:700 12px/1 system-ui,sans-serif;cursor:pointer;";

    var out = document.createElement("pre");
    out.id = "zumsLiveDiscoveryOut";
    out.style.cssText =
      "margin:0;padding:12px;border-radius:10px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.6 monospace;color:#e2e8f0;white-space:pre-wrap;word-break:break-word;";

    btn.addEventListener("click", function () { runLiveAudit(out); });
    head.appendChild(title);
    head.appendChild(btn);
    card.appendChild(head);
    card.appendChild(out);
    document.body.appendChild(card);
    runLiveAudit(out);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
