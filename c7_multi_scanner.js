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

  async function runEarthScan(out) {
    out.textContent = "Scanning seismic & surface feed...";
    try {
      var c = await getCoords();
      var res = await fetch("https://usgs.gov");
      if (!res.ok) throw new Error("HTTP " + res.status);
      var data = await res.json();
      var feats = Array.isArray(data.features) ? data.features : [];
      var top = feats[0] && feats[0].properties ? feats[0].properties : null;
      out.textContent =
        "Coords: " + c.lat + ", " + c.lon + " (" + c.label + ") | " +
        "Global quakes (past 1h): " + feats.length +
        (top ? " | Latest: M" + top.mag + " " + top.place : "");
    } catch (err) {
      out.textContent = "Earth Scan offline (" + (err && err.message ? err.message : "no network") + ")";
    }
  }

  async function runAtmosphereScan(out) {
    out.textContent = "Scanning atmosphere & air quality...";
    try {
      var c = await getCoords();
      var wxUrl =
        "https://open-meteo.com" + c.lat +
        "&longitude=" + c.lon +
        "&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m";
      var aqUrl =
        "https://open-meteo.com" + c.lat +
        "&longitude=" + c.lon +
        "&current=pm2_5,pm10,ozone";
      var pair = await Promise.all([fetch(wxUrl), fetch(aqUrl)]);
      var wx = pair[0].ok ? await pair[0].json() : {};
      var aq = pair[1].ok ? await pair[1].json() : {};
      var cur = wx.current || {};
      var aqc = aq.current || {};
      out.textContent =
        c.lat + ", " + c.lon +
        " | Temp: " + (cur.temperature_2m ?? "N/A") + " C" +
        " | RH: " + (cur.relative_humidity_2m ?? "N/A") + "%" +
        " | Pressure: " + (cur.surface_pressure ?? "N/A") + " hPa" +
        " | Wind: " + (cur.wind_speed_10m ?? "N/A") + " km/h" +
        " | PM2.5: " + (aqc.pm2_5 ?? "N/A") + " ug/m3" +
        " | PM10: " + (aqc.pm10 ?? "N/A") + " ug/m3" +
        " | O3: " + (aqc.ozone ?? "N/A") + " ug/m3";
    } catch (err) {
      out.textContent = "Atmosphere Scan offline (" + (err && err.message ? err.message : "no network") + ")";
    }
  }

  async function runSpaceCosmicScan(out) {
    out.textContent = "Scanning solar wind & geomagnetic Kp...";
    try {
      var kpRes = await fetch("https://noaa.gov");
      if (!kpRes.ok) throw new Error("HTTP " + kpRes.status);
      var kpRows = await kpRes.json();
      var lastKp = Array.isArray(kpRows) && kpRows.length > 1 ? kpRows[kpRows.length - 1] : null;
      var kpVal = lastKp ? lastKp[1] : "N/A";
      var kpTime = lastKp ? lastKp[0] + " UTC" : "";
      var satState = window.satFeedBridge ? "Bridge ready" : "NOAA SWPC live";
      out.textContent =
        "Planetary Kp: " + kpVal + (kpTime ? " (" + kpTime + ")" : "") +
        " | Orbital feed: " + satState;
    } catch (err) {
      out.textContent = "Space & Cosmic Scan offline (" + (err && err.message ? err.message : "no network") + ")";
    }
  }

  function buildCard(title, btnLabel, runner) {
    var card = el(
      "div",
      "background:#0f172a;border:1px solid #334155;border-radius:14px;padding:18px;min-height:132px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;color:#f8fafc;"
    );
    var head = el("div", "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;");
    var h = el("strong", "font-size:15px;", title);
    var btn = el(
      "button",
      "min-height:40px;padding:8px 14px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#ffffff;font-weight:700;cursor:pointer;",
      btnLabel
    );
    btn.type = "button";
    var out = el(
      "div",
      "margin-top:6px;padding:12px;border-radius:10px;background:#020617;border:1px solid #1e293b;min-height:54px;font:13.5px/1.65 monospace;color:#cbd5e1;word-break:break-word;",
      "Ready"
    );
    btn.addEventListener("click", function () {
      runner(out);
    });
    head.appendChild(h);
    head.appendChild(btn);
    card.appendChild(head);
    card.appendChild(out);
    return card;
  }

  function mount() {
    if (document.getElementById("c7MultiScannerRoot")) return;
    var root = el(
      "section",
      "width:100%;max-width:960px;margin:20px auto 36px;padding:16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;"
    );
    root.id = "c7MultiScannerRoot";
    root.setAttribute("aria-label", "Earth, Atmosphere, and Space Scanners");
    root.appendChild(buildCard("Earth Scan", "Run Earth Scan", runEarthScan));
    root.appendChild(buildCard("Atmosphere Scanner", "Run Atmosphere Scan", runAtmosphereScan));
    root.appendChild(buildCard("Space & Cosmic Scanner", "Run Cosmic Scan", runSpaceCosmicScan));
    document.body.appendChild(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
