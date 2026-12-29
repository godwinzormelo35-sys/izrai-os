/* Extracted from 24d9f03:index.html (4533..4538, 10108..10127) */
    function publishLiveSetToHub(url, title){
      musicTracks.unshift({ title: '📺 [LIVE SET] ' + title, artist: userProfile.name || 'Live Artist', genre: 'Live TV Stage', origin: userProfile.hub || 'Global', url: url, tips: 0 });
      document.getElementById('tvRecordedOut').innerHTML = '';
      renderMusicTracks();
      alert('✓ Live TV Performance published to Music Hub!');
    }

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

window.publishLiveSetToHub = publishLiveSetToHub;
window.openTvRadioOnly = openTvRadioOnly;
window.openTvOnly = openTvRadioOnly;

/* TVRADIO_EXT_START */
(function () {
  var stations = [];
  var schedule = [];

  function selectStreamTier() {
    var g = window.ZML_LIVE_FEED && typeof window.ZML_LIVE_FEED.gamma === "number"
      ? window.ZML_LIVE_FEED.gamma
      : null;
    if (g === null) return { gamma: null, beta: null, mode: "video+audio", rateMbitPerS: 2.5 };
    var beta = g >= 0.497 ? 1.0 : (g >= 0.275 ? 0.5 : 0.0);
    var mode = beta === 1.0 ? "video+audio" : (beta === 0.5 ? "audio-only" : "low-bitrate");
    var rate = beta === 1.0 ? 2.5 : (beta === 0.5 ? 0.128 : 0.048);
    return { gamma: g, beta: beta, mode: mode, rateMbitPerS: rate };
  }

  function addStation(opts) {
    var o = opts || {};
    var st = {
      id: "st-" + (stations.length + 1),
      name: String(o.name || "").trim(),
      kind: o.kind === "tv" ? "tv" : "radio",
      region: String(o.region || "Ghana").trim(),
      language: String(o.language || "en").trim(),
      streamUrl: String(o.streamUrl || "").trim()
    };
    stations.push(st);
    return st;
  }

  function addProgram(stationId, title, startIso, endIso) {
    var ev = {
      stationId: String(stationId || ""),
      title: String(title || "").trim(),
      startUtc: String(startIso || new Date().toISOString()),
      endUtc: String(endIso || new Date(Date.now() + 3600000).toISOString())
    };
    schedule.push(ev);
    return ev;
  }

  window.TVRADIO_PRO = Object.freeze({
    selectStreamTier: selectStreamTier,
    addStation: addStation,
    addProgram: addProgram,
    listStations: function () { return stations.slice(); },
    listSchedule: function () { return schedule.slice(); }
  });
})();
/* TVRADIO_EXT_END */
