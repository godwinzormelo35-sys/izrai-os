function openTvRadioOnly() { window.C7_TV_ENGINE=window.C7_TV_ENGINE||Object.freeze({K:10,kernel:7*(6.85+3.15),Z_uc:0.497}); document.documentElement.setAttribute("data-core7-view", "tvradio");
    if (window.SCREENS && window.SCREENS.tvradio) {
      var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
      if (host) {
        if (typeof window.SCREENS.tvradio.html === "string" && window.SCREENS.tvradio.html.trim()) {
          /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
        }
        host.style.display = "block";
        host.style.visibility = "visible";
        host.style.opacity = "1";
      }
    }
    document
      .querySelectorAll('[id*="tvradio" i]:not(script):not(style):not(script):not(style), [data-screen="tvradio"], [id*="tvStage" i]')
      .forEach(function (el) {
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
  }
