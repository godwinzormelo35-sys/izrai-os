/* Extracted from 24d9f03:index.html (10152..10193) */
  function openStudioOnly() {
    document.documentElement.setAttribute("data-core7-view", "studio");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.studio &&
        typeof window.SCREENS.studio.html === "string" &&
        window.SCREENS.studio.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="studio" i], [data-screen*="studio" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderStudioConsole === "function") {
        window.renderStudioConsole();
      } else if (
        (!window.SCREENS || !window.SCREENS.studio) &&
        typeof window.renderTubeConsole === "function"
      ) {
        window.renderTubeConsole();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Studio error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

window.openStudioOnly = openStudioOnly;
window.openZmStudio = openStudioOnly;
