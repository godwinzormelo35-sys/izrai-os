/* Core7.OS Live TV & Radio Commentary Engine — Android Chrome Speech Fix + SI Telemetry Announcer */
(function () {
  var commentaryOn = false, timer = null, idx = 0;

  function getActiveStationName() {
    var sels = document.querySelectorAll("select");
    for (var i = 0; i < sels.length; i++) {
      if (sels[i].selectedIndex > 0) return sels[i].options[sels[i].selectedIndex].text;
    }
    return "ZorMeLo Universal Global Broadcast Feed";
  }

  function speakNow(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
      var u = new SpeechSynthesisUtterance(text);
      var voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) {
        var en = voices.find(function (v) { return /en/i.test(v.lang); });
        if (en) u.voice = en;
      }
      u.lang = "en-US";
      u.rate = 1.0;
      u.pitch = 1.0;
      u.volume = 1.0;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  window.zmlToggleTvCommentary = function () {
    commentaryOn = !commentaryOn;
    var btn = document.getElementById("zmlTvCommBtn");
    if (btn) {
      btn.textContent = commentaryOn ? "🎙️ Commentary: ON" : "🎙️ TV Commentary";
      btn.style.background = commentaryOn ? "#10b981" : "#0284c7";
    }
    if (commentaryOn) {
      document.querySelectorAll("video, audio").forEach(function (m) { m.muted = false; m.volume = 1.0; });
      var lines = [
        function () { return "Live commentary active on " + getActiveStationName() + ". ZorMeLo Universal Telecast from South Dayi, Ghana."; },
        function () { return "Earth Crust density 2650 kilograms per cubic meter, Atmosphere 302.55 Kelvin, 100720 Pascals, Air Quality Index 28."; },
        function () { return "Planetary and Deep Space Cosmic telemetry locked across 10 to the minus 18 meters to 10 to the 26 meters."; }
      ];
      speakNow(lines[0]());
      idx = 1;
      if (timer) clearInterval(timer);
      timer = setInterval(function () {
        if (!commentaryOn) return;
        speakNow(lines[idx % lines.length]());
        idx++;
      }, 15000);
    } else {
      if (timer) { clearInterval(timer); timer = null; }
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }
  };

  if ("speechSynthesis" in window) window.speechSynthesis.getVoices();

  setInterval(function () {
    var stage = document.getElementById("zmlCosmicMultiStage") || document.querySelector("video")?.parentElement;
    if (stage && !document.getElementById("zmlTvCommBtn")) {
      var bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:6px;justify-content:flex-end;padding:4px 0;";
      var b = document.createElement("button");
      b.id = "zmlTvCommBtn";
      b.type = "button";
      b.textContent = "🎙️ TV Commentary";
      b.onclick = window.zmlToggleTvCommentary;
      b.style.cssText = "padding:6px 12px;border-radius:6px;background:#0284c7;color:#fff;border:1px solid #38bdf8;font-size:11px;font-weight:900;";
      bar.appendChild(b);
      stage.parentElement.insertBefore(bar, stage);
    }
  }, 600);
})();
