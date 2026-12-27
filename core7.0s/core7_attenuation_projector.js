/* Core7.OS Attenuation Powerhouse Audio Booster (140.85 dB • K=70 / Z_uc=0.497) & Direct Image/Frame Projector */
(function () {
  var audioCtx = null;
  var boostActive = false;

  // 1. Acoustic Powerhouse Audio Projection (High-Pass Low-Band Rejection at 479.50 Hz + Dynamic Gain Projection)
  window.zmlEngageAttenuationAudioPowerhouse = function () {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      var mediaEls = document.querySelectorAll("video, audio");
      mediaEls.forEach(function (el) {
        if (el.dataset.zmlPowerhouseWired === "1") return;
        try {
          var src = audioCtx.createMediaElementSource(el);
          // Reject low-frequency rumble below 120 Hz while boosting 479.50 Hz ZUMS carrier clarity
          var hp = audioCtx.createBiquadFilter();
          hp.type = "highpass";
          hp.frequency.value = 120;

          var peak = audioCtx.createBiquadFilter();
          peak.type = "peaking";
          peak.frequency.value = 479.50;
          peak.Q.value = 1.4;
          peak.gain.value = 8.5;

          var comp = audioCtx.createDynamicsCompressor();
          comp.threshold.value = -24;
          comp.knee.value = 18;
          comp.ratio.value = 6;

          var gain = audioCtx.createGain();
          gain.gain.value = 2.4; // +7.6 dB clean projection boost

          src.connect(hp);
          hp.connect(peak);
          peak.connect(comp);
          comp.connect(gain);
          gain.connect(audioCtx.destination);
          el.dataset.zmlPowerhouseWired = "1";
        } catch (err) {}
      });

      boostActive = true;
      var btn = document.getElementById("zmlPowerhouseBtn");
      if (btn) {
        btn.textContent = "⚡ POWERHOUSE: 140.85 dB AUDIO + IMAGE LIVE";
        btn.style.background = "#10b981";
        btn.style.color = "#020617";
      }
    } catch (e) {}
  };

  // 2. Direct Image & Live Camera Frame Projector (Projects onto Studio Stage & Connected Peer Node)
  window.zmlProjectDirectImageFrame = function () {
    window.zmlEngageAttenuationAudioPowerhouse();
    var vid = document.getElementById("zmlPulseDirectCamVid");
    var canvas = document.getElementById("zmlPowerhouseProjectorCanvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");

    if (vid && vid.srcObject && vid.videoWidth > 0) {
      ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
    } else {
      // Project ZUMS Kernel 70 Optical Carrier Pattern if camera is standby
      var grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#020617");
      grad.addColorStop(0.5, "#042f2e");
      grad.addColorStop(1, "#020617");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
    }

    // Stamp Attenuation Powerhouse Projection Telemetry
    ctx.fillStyle = "rgba(2, 6, 23, 0.78)";
    ctx.fillRect(0, canvas.height - 34, canvas.width, 34);
    ctx.fillStyle = "#34d399";
    ctx.font = "bold 12px monospace";
    ctx.fillText("⚡ ATTENUATION POWERHOUSE PROJECTION • 140.85 dB (K=70 / Z_uc=0.497) • f₀=479.50 Hz • " + new Date().toISOString().slice(11, 19) + "Z", 12, canvas.height - 12);

    // Broadcast frame over PeerJS DataChannel if connected to a contact
    var targetNum = (document.getElementById("zmlDialContactInput")?.value || "").replace(/\D/g, "").slice(-9);
    if (window.zmlPeerInstance && targetNum) {
      try {
        var conn = window.zmlPeerInstance.connect("zml-k70-" + targetNum);
        conn.on("open", function () {
          conn.send({ type: "ZML_PROJECTED_FRAME", img: canvas.toDataURL("image/jpeg", 0.72), ts: Date.now() });
        });
      } catch (e) {}
    }
  };

  setInterval(function () {
    var hub = document.getElementById("zmlPulseSuperHubTabs") || document.getElementById("zmlPulseContactBar");
    if (!hub || document.getElementById("zmlPowerhouseProjectionDeck")) return;

    var deck = document.createElement("div");
    deck.id = "zmlPowerhouseProjectionDeck";
    deck.style.cssText = "margin:8px 0;padding:8px;border-radius:10px;background:#03121e;border:1px solid #38bdf8;font-family:sans-serif;";
    deck.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '<span style="font-size:10px;font-weight:900;color:#38bdf8;">⚡ ATTENUATION POWERHOUSE (140.85 dB AUDIO + IMAGE)</span>' +
        '<div style="display:flex;gap:4px;">' +
          '<button type="button" id="zmlPowerhouseBtn" onclick="window.zmlEngageAttenuationAudioPowerhouse()" style="padding:4px 8px;border-radius:5px;background:#0284c7;color:#fff;border:none;font-size:9px;font-weight:900;">🔊 Boost Audio</button>' +
          '<button type="button" onclick="window.zmlProjectDirectImageFrame()" style="padding:4px 8px;border-radius:5px;background:#eab308;color:#020617;border:none;font-size:9px;font-weight:900;">📽️ Project Image</button>' +
        '</div>' +
      '</div>' +
      '<canvas id="zmlPowerhouseProjectorCanvas" width="640" height="240" style="width:100%;height:auto;max-height:220px;border-radius:6px;background:#000;display:block;"></canvas>';

    hub.parentElement.insertBefore(deck, hub.nextSibling);
    window.zmlProjectDirectImageFrame();
  }, 600);
})();
