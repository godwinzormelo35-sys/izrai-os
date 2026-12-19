/* ZUMS Universal Mission Control - Autonomous Telemetry, Clock & UI Polish (Accra, Ghana) */
(function () {
  var WX_URL = "https://" + "open-meteo.com" + "/v1/forecast?latitude=5.6037&longitude=-0.1870&current=temperature_2m,surface_pressure,wind_speed_10m";
  var ISS_URL = "https://" + "api.wheretheiss.at" + "/v1/satellites/25544";
  var KP_URL = "https://" + "services.swpc.noaa.gov" + "/products/noaa-planetary-k-index.json";
  var USGS_URL = "https://" + "earthquake.usgs.gov" + "/earthquakes/feed/v1.0/summary/2.5_day.geojson";

  function updateTextMatch(searchText, newValue, stateKey) {
    var nodes = document.querySelectorAll("td, span, div, strong, b");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length === 0) {
        var txt = el.textContent.trim();
        if (txt === searchText || (stateKey && el.getAttribute("data-zums-live") === stateKey)) {
          el.textContent = newValue;
          if (stateKey) el.setAttribute("data-zums-live", stateKey);
        }
      }
    }
  }

  /* 1. Live Accra, Ghana GMT Mission Clock */
  function startAccraClock() {
    var nodes = document.querySelectorAll("div, span, p");
    var target = null;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].children.length === 0 && nodes[i].textContent.indexOf("Accra, Ghana") !== -1 && nodes[i].textContent.indexOf("0B Server Disk") !== -1) {
        target = nodes[i];
        break;
      }
    }
    if (!target) return;
    setInterval(function () {
      var now = new Date();
      var dateStr = now.toLocaleDateString("en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "Africa/Accra"
      });
      var timeStr = now.toLocaleTimeString("en-GB", {
        hour12: false, timeZone: "Africa/Accra"
      });
      target.textContent = "Launch: " + dateStr + " • " + timeStr + " GMT • Accra, Ghana • 0B Server Disk • ● AUTONOMOUS LOCK";
    }, 1000);
  }

  /* 2. Autonomous Space, Seismic & Accra Atmospheric Sync */
  async function syncZumsTelemetry() {
    try {
      var wxRes = await fetch(WX_URL);
      var wx = await wxRes.json();
      if (wx && wx.current) {
        var temp = wx.current.temperature_2m.toFixed(1) + "°C";
        var press = Math.round(wx.current.surface_pressure) + " hPa";
        var wind = wx.current.wind_speed_10m.toFixed(1) + " km/h Vector";
        updateTextMatch("30.8°C", temp, "accra-temp");
        updateTextMatch("1012 hPa", press, "accra-press");
        updateTextMatch("1012.4 hPa Sea-Level", press + " Sea-Level", "sea-press");
        updateTextMatch("11.2 km/h Vector", wind, "accra-wind");
      }

      var issRes = await fetch(ISS_URL);
      var iss = await issRes.json();
      if (iss && iss.altitude) {
        var alt = iss.altitude.toFixed(1) + " km Alt • ISS Orbit";
        updateTextMatch("384,400 km Lunar Gate", alt, "iss-alt");
      }

      var kpRes = await fetch(KP_URL);
      var kpData = await kpRes.json();
      if (Array.isArray(kpData) && kpData.length > 1) {
        var latestKp = parseFloat(kpData[kpData.length - 1][1]).toFixed(1);
        updateTextMatch("Kp 2.3 • Z_uc 0.497", "Kp " + latestKp + " • Z_uc 0.497", "solar-kp");
      }

      var eqRes = await fetch(USGS_URL);
      var eqData = await eqRes.json();
      if (eqData && Array.isArray(eqData.features) && eqData.features.length > 0) {
        var latestMag = eqData.features[0].properties.mag.toFixed(1);
        updateTextMatch("1,510.43 m/s P-Wave", "M" + latestMag + " • 1,510.43 m/s P-Wave", "usgs-seis");
      }
    } catch (err) {
      console.warn("ZUMS Telemetry Core7 OS fallback active:", err);
    }
  }

  /* 3. Live Radio Commentary & Carrier Transcript Bar */
  function attachCommentaryTicker() {
    var btns = document.querySelectorAll("button");
    var radioBtn = null;
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].textContent.indexOf("Radio Commentary") !== -1) {
        radioBtn = btns[i];
        break;
      }
    }
    if (!radioBtn || document.getElementById("zums-live-ticker")) return;
    var ticker = document.createElement("div");
    ticker.id = "zums-live-ticker";
    ticker.textContent = "📡 ACCRA FLAGSHIP FEED READY • 479.5Hz CARRIER • Z_uc = 0.497";
    radioBtn.parentElement.insertAdjacentElement("afterend", ticker);

    document.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var label = b.textContent.trim();
      if (label.indexOf("Radio Commentary") !== -1) {
        ticker.textContent = "🎙️ LIVE COMMENTARY: Accra, Ghana Mission Control • Autonomous Telemetry Locked";
      } else if (label.indexOf("479.5Hz") !== -1) {
        ticker.textContent = "📻 CARRIER LOCKED: 479.5Hz Harmonic Tone • 7(6.85 + 3.15) = 70";
      } else if (label.indexOf("TR-0") !== -1) {
        ticker.textContent = "🌐 PAVILION ACTIVE: " + label.replace(/\s+/g, " ");
      }
    });
  }

  setTimeout(function () {
    startAccraClock();
    syncZumsTelemetry();
    attachCommentaryTicker();
  }, 1200);
  setInterval(syncZumsTelemetry, 30000);
})();
