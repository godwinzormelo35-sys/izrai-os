/* Extracted from 24d9f03:index.html into direct_only.js */
function openDirectOnly() {
    document.documentElement.setAttribute("data-core7-view", "direct");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.direct &&
        typeof window.SCREENS.direct.html === "string" &&
        window.SCREENS.direct.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      var node = host;
      while (node && node !== document.body) {
        node.style.display = "block";
        node.style.visibility = "visible";
        node.style.opacity = "1";
        node = node.parentElement;
      }
    }
    try {
      if (typeof window.renderDirect === "function") {
        window.renderDirect();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Direct error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

window.openDirectOnly = openDirectOnly;
