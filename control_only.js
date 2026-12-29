/* Extracted from 24d9f03:index.html (10315..10358) */
  function openControlStationOnly(keyHint) {
    var key = keyHint || "controlstation";
    document.documentElement.setAttribute("data-core7-view", key);
    var hs = document.getElementById("homeScreen");
    if (hs) hs.style.display = "none";
    var host = document.getElementById("activeScreen");
    if (host) {
      var entry =
        window.SCREENS &&
        (window.SCREENS[key] ||
          window.SCREENS.controlstation ||
          window.SCREENS.control_station ||
          window.SCREENS.control ||
          window.SCREENS.missionControl);
      if (entry && typeof entry.html === "string" && entry.html.trim()) {
        host.innerHTML = entry.html;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="controlStation" i], [id*="control_station" i], [id*="missionControl" i], [data-screen*="control" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderControlStation === "function") {
        window.renderControlStation();
      } else if (typeof window.openMissionControl === "function") {
        window.openMissionControl();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Control Station error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

window.openControlStationOnly = openControlStationOnly;
