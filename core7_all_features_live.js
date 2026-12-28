/* Core7.OS Unified Live Camera, Stage & Broadcast Activator for Lens, StreamTalk, Tube, Direct & World (0B Disk) */
(function () {
  var activeFeatureStreams = {};

  async function startLiveVideoIntoElement(videoId, facing) {
    var vid = document.getElementById(videoId);
    if (!vid) return false;
    vid.style.display = "block";
    vid.style.background = "#020617";
    try {
      if (activeFeatureStreams[videoId]) {
        activeFeatureStreams[videoId].getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      }
      var stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing || "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: true
      });
      activeFeatureStreams[videoId] = stream;
      vid.srcObject = stream;
      vid.muted = true;
      await vid.play().catch(function () {});
      return true;
    } catch (e) {
      return false;
    }
  }

  // Wire all camera, stage, studio, and broadcast triggers across Lens, StreamTalk, Tube & Direct
  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest("button");
    if (!btn) return;
    var txt = (btn.innerText || "").toLowerCase();
    var id = (btn.id || "").toLowerCase();

    // 1. ZorMeLo Lens (Studio 7xK=70 & 1080p Optical Scanner)
    if (txt.indexOf("1080p cam") !== -1 || txt.indexOf("start") !== -1 || id.indexOf("lens") !== -1) {
      startLiveVideoIntoElement("minLiveScanVid", "environment");
      document.querySelectorAll("video").forEach(function (v) {
        if (!v.src && !v.srcObject && v.offsetParent !== null) {
          v.style.display = "block";
          navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then(function (s) {
            v.srcObject = s;
            v.play().catch(function () {});
          }).catch(function () {});
        }
      });
    }

    // 2. StreamTalk Live Stage
    if (txt.indexOf("stage") !== -1 || txt.indexOf("go live") !== -1 || id.indexOf("stage") !== -1) {
      startLiveVideoIntoElement("stLiveStageVid", "user");
    }

    // 3. ZorMeLo Tube Live Broadcast
    if (txt.indexOf("broadcast") !== -1 || txt.indexOf("stream") !== -1 || id.indexOf("tube") !== -1) {
      startLiveVideoIntoElement("tubeBroadcastVid", "user");
    }

    // 4. Stop all active feature cameras cleanly on Stop
    if (txt === "⏹ stop" || txt === "stop") {
      Object.keys(activeFeatureStreams).forEach(function (k) {
        activeFeatureStreams[k].getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
        delete activeFeatureStreams[k];
      });
    }
  }, true);
})();
