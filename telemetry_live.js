/* ZUMS Universal Mission Control - Live Space & Earth Telemetry Engine */
(function () {
  var WX_URL = "https://" + "open-meteo.com" + "/v1/forecast?latitude=5.6037&longitude=-0.1870&current=temperature_2m,surface_pressure,wind_speed_10m";
  var ISS_URL = "https://" + "api.wheretheiss.at" + "/v1/satellites/25544";
  var KP_URL = "https://" + "services.swpc.noaa.gov" + "/products/noaa-planetary-k-index.json";

  function updateTextMatch(searchText, newValue) {
    var nodes = document.querySelectorAll("td, span, div, strong, b");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.children.length === 0 && el.textContent.trim() === searchText) {
        el.textContent = newValue;
      }
    }
  }

  async function syncZumsTelemetry() {
    try {
      // 1. Live Accra & Volta Basin Weather JSON
      var wxRes = await fetch(WX_URL);
      var wx = await wxRes.json();
      if (wx && wx.current) {
        var temp = wx.current.temperature_2m.toFixed(1) + "°C";
        var press = Math.round(wx.current.surface_pressure) + " hPa";
        var wind = wx.current.wind_speed_10m.toFixed(1) + " km/h Vector";
        updateTextMatch("30.8°C", temp);
        updateTextMatch("1012 hPa", press);
        updateTextMatch("1012.4 hPa Sea-Level", press + " Sea-Level");
        updateTextMatch("11.2 km/h Vector", wind);
      }

      // 2. Live ISS Orbital Telemetry JSON
      var issRes = await fetch(ISS_URL);
      var iss = await issRes.json();
      if (iss && iss.altitude) {
        var alt = iss.altitude.toFixed(1) + " km Alt";
        updateTextMatch("384,400 km Lunar Gate", alt + " • ISS Orbit");
      }

      // 3. Live Space Weather Geomagnetic Kp JSON
      var kpRes = await fetch(KP_URL);
      var kpData = await kpRes.json();
      if (Array.isArray(kpData) && kpData.length > 1) {
        var latestKp = parseFloat(kpData[kpData.length - 1][1]).toFixed(1);
        updateTextMatch("Kp 2.3 • Z_uc 0.497", "Kp " + latestKp + " • Z_uc 0.497");
      }
    } catch (err) {
      console.warn("ZUMS Telemetry offline fallback active:", err);
    }
  }

  setTimeout(syncZumsTelemetry, 1500);
  setInterval(syncZumsTelemetry, 30000);
})();
