/* Extracted from 24d9f03:index.html into pulse_only.js */
function openPulseOnly() {
  document.documentElement.setAttribute("data-core7-view", "pulse");
  var hs = document.getElementById("homeScreen");
  if (hs) hs.style.display = "none";
  var host = document.getElementById("activeScreen");
  if (host) {
    host.style.display = "block";
    host.style.visibility = "visible";
    host.style.opacity = "1";
  }
  if (window.izraiPulseCore1 && typeof window.izraiPulseCore1.init === "function" && host) {
    try { window.izraiPulseCore1.init(host); } catch (e) {}
  }
}

window.openPulseOnly = openPulseOnly;
