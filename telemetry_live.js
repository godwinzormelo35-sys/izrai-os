/* ZUMS Universal Mission Control - Live Space & Earth Telemetry Engine */
(function () {
  function updateTextMatch(searchText, newValue) {
    const nodes = document.querySelectorAll("td, span, div, strong, b");
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.children.length === 0 && el.textContent.trim() === searchText) {
        el.textContent = newValue;
      }
    }
  }

  async function syncZumsTelemetry() {
    try {
      // 1. Live Accra & Volta Basin Weather (Open-Meteo)
      const wxRes = await fetch("https://open-meteo.com");
      const wx = await wxRes.json();
      if (wx && wx.current) {
        const temp = wx.current.temperature_2m.toFixed(1) + "°C";
        const press = Math.round(wx.current.surface_pressure) + " hPa";
        const wind = wx.current.wind_speed_10m.toFixed(1) + " km/h Vector";
        updateTextMatch("30.8°C", temp);
        updateTextMatch("1012 hPa", press);
        updateTextMatch("1012.4 hPa Sea-Level", press + " Sea-Level");
        updateTextMatch("11.2 km/h Vector", wind);
      }

      // 2. Live Orbital Telemetry (Where The ISS At)
      const issRes = await fetch("https://wheretheiss.at");
      const iss = await issRes.json();
      if (iss && iss.velocity) {
        const vel = Math.round(iss.velocity).toLocaleString() + " km/h";
        const alt = iss.altitude.toFixed(1) + " km Alt";
        updateTextMatch("384,400 km Lunar Gate", alt + " • ISS Orbit");
        console.log("ZUMS Orbital Telemetry Synced:", vel, alt);
      }

      // 3. Live Space Weather Geomagnetic Kp (NOAA SWPC)
      const kpRes = await fetch("https://noaa.gov");
      const kpData = await kpRes.json();
      if (Array.isArray(kpData) && kpData.length > 1) {
        const latestKp = parseFloat(kpData[kpData.length - 1][1]).toFixed(1);
        updateTextMatch("Kp 2.3 • Z_uc 0.497", "Kp " + latestKp + " • Z_uc 0.497");
      }
    } catch (err) {
      console.warn("ZUMS Telemetry running in Core7 OS offline mode:", err);
    }
  }

  setTimeout(syncZumsTelemetry, 1500);
  setInterval(syncZumsTelemetry, 30000);
})();
