/* === ZORMELO CORE 7.OS UNIVERSAL RESPONSIVE EDGE-TO-EDGE FIT ENGINE (0B DISK) === */
(function(){
  // 1. Ensure viewport meta supports full-bleed mobile screens & safe areas
  let vp = document.querySelector('meta[name="viewport"]');
  if(!vp){ vp = document.createElement("meta"); vp.name = "viewport"; document.head.appendChild(vp); }
  vp.content = "width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover";

  // 2. Inject global fluid responsive rules across all hubs & orientations
  const st = document.createElement("style");
  st.id = "zmlUniversalResponsiveCss";
  st.textContent = `
    *, *::before, *::after { box-sizing: border-box !important; }
    html, body {
      width: 100% !important;
      max-width: 100vw !important;
      overflow-x: hidden !important;
      margin: 0 !important;
      padding-left: env(safe-area-inset-left, 0px) !important;
      padding-right: env(safe-area-inset-right, 0px) !important;
    }
    #homeScreen, #activeScreen, .screen-shell, .screen-card, #stStageShell {
      width: 100% !important;
      max-width: 100% !important;
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
    #activeScreen { padding: 6px !important; }
    img, video, canvas, iframe, svg { max-width: 100% !important; }
    input, select, textarea, button { max-width: 100% !important; }
    @media (orientation: landscape) and (max-height: 520px) {
      #stStageShell { height: calc(100dvh - 8px) !important; min-height: 260px !important; }
      #zmlTvPlayerOnly { max-height: 56vh !important; }
    }
  `;
  if(!document.getElementById("zmlUniversalResponsiveCss")) document.head.appendChild(st);
})();
