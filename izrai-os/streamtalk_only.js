function openStreamTalkOnly() {
    document.documentElement.setAttribute("data-core7-view", "streamtalk");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.streamtalk &&
        typeof window.SCREENS.streamtalk.html === "string" &&
        window.SCREENS.streamtalk.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="streamtalk" i], [data-screen*="streamtalk" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderStreamTalk === "function") {
        window.renderStreamTalk();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">StreamTalk error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }
