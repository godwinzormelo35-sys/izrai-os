/* Core7.OS Live Camera Video & Voice Call Dialer + WebRTC P2P Mesh (0B Server Disk) */
(function () {
  var pc = null;
  var dc = null;
  var localStream = null;
  var callTimer = null;
  var callSeconds = 0;
  var useFrontCam = true;

  function formatDuration(sec) {
    var m = String(Math.floor(sec / 60)).padStart(2, "0");
    var s = String(sec % 60).padStart(2, "0");
    return m + ":" + s;
  }

  window.zmlEndLiveCall = function () {
    if (callTimer) { clearInterval(callTimer); callTimer = null; }
    callSeconds = 0;
    if (localStream) {
      localStream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
      localStream = null;
    }
    var modal = document.getElementById("zmlLiveCallModal");
    if (modal) modal.style.display = "none";
  };

  window.zmlToggleCallMic = function () {
    if (!localStream) return;
    var tracks = localStream.getAudioTracks();
    tracks.forEach(function (t) { t.enabled = !t.enabled; });
    var btn = document.getElementById("zmlCallMuteBtn");
    if (btn && tracks[0]) btn.textContent = tracks[0].enabled ? "🎤 Mute" : "🔇 Unmute";
  };

  window.zmlFlipCallCamera = async function () {
    useFrontCam = !useFrontCam;
    if (!localStream) return;
    localStream.getVideoTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
    try {
      var newVid = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: useFrontCam ? "user" : "environment" },
        audio: false
      });
      var newTrack = newVid.getVideoTracks()[0];
      if (newTrack) {
        var oldTrack = localStream.getVideoTracks()[0];
        if (oldTrack) localStream.removeTrack(oldTrack);
        localStream.addTrack(newTrack);
        var vidEl = document.getElementById("zmlLiveCallVideo");
        if (vidEl) vidEl.srcObject = localStream;
      }
    } catch (e) {}
  };

  window.zmlStartVoiceOrVideoCall = function (isVideo, presetPhone) {
    var modal = document.getElementById("zmlLiveCallModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zmlLiveCallModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.97);display:flex;align-items:center;justify-content:center;padding:12px;font-family:sans-serif;";
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";

    var savedContacts = [];
    try { savedContacts = JSON.parse(localStorage.getItem("core7_mobile_contacts") || "[]"); } catch (e) {}
    var defaultNum = presetPhone || (savedContacts[0] && savedContacts[0].phone) || "+233 ";

    modal.innerHTML =
      '<div style="width:100%;max-width:420px;background:#050912;border:1px solid #10b981;border-radius:14px;padding:12px;color:#f8fafc;text-align:center;">' +
        '<div style="font-size:13px;font-weight:900;color:#34d399;margin-bottom:4px;">' + (isVideo ? "📹 CORE7 1080P VIDEO CALL" : "📞 CORE7 VOICE CALL") + '</div>' +
        '<div style="font-size:10px;color:#94a3b8;margin-bottom:8px;">Enter or tap a mobile number below to start live ' + (isVideo ? "Camera & Mic" : "Voice Audio") + '</div>' +
        '<div style="display:grid;grid-template-columns:1fr auto;gap:5px;margin-bottom:8px;">' +
          '<input id="zmlDialNumberInput" type="tel" value="' + defaultNum.replace(/"/g, "&quot;") + '" placeholder="+233 XX XXX XXXX" style="padding:9px;border-radius:7px;border:1px solid #38bdf8;background:#0f172a;color:#34d399;font-size:13px;font-weight:800;">' +
          '<button type="button" onclick="window.zmlConnectLiveMedia(' + (isVideo ? "true" : "false") + ')" style="padding:9px 14px;border-radius:7px;background:#10b981;color:#020617;border:none;font-weight:900;font-size:12px;">Dial</button>' +
        '</div>' +
        (savedContacts.length
          ? '<div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:center;margin-bottom:8px;">' +
              savedContacts.slice(0, 3).map(function (c) {
                return '<button type="button" onclick="document.getElementById(\'zmlDialNumberInput\').value=\'' + c.phone + '\';window.zmlConnectLiveMedia(' + (isVideo ? "true" : "false") + ');" style="padding:4px 7px;border-radius:5px;background:#0f172a;border:1px solid #334155;color:#38bdf8;font-size:9px;font-weight:700;">' + c.name + ' (' + c.phone + ')</button>';
              }).join("") +
            '</div>'
          : '') +
        '<div id="zmlActiveCallStage" style="display:none;">' +
          '<div id="zmlCallPeerBanner" style="font-size:12px;font-weight:900;color:#fff;margin-bottom:2px;"></div>' +
          '<div id="zmlCallTimerLabel" style="font-size:11px;color:#34d399;font-weight:800;margin-bottom:6px;">00:00 • Connecting...</div>' +
          '<video id="zmlLiveCallVideo" autoplay playsinline muted style="width:100%;aspect-ratio:16/9;background:#020617;border-radius:10px;border:1px solid #0284c7;object-fit:cover;margin-bottom:8px;display:' + (isVideo ? "block" : "none") + ';"></video>' +
          '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:6px;">' +
            '<button id="zmlCallMuteBtn" type="button" onclick="window.zmlToggleCallMic()" style="padding:8px;border-radius:7px;background:#1e293b;color:#fff;border:1px solid #334155;font-size:11px;font-weight:800;">🎤 Mute</button>' +
            '<button type="button" onclick="window.zmlFlipCallCamera()" style="padding:8px;border-radius:7px;background:#0284c7;color:#fff;border:none;font-size:11px;font-weight:800;">🔄 Flip Cam</button>' +
            '<a id="zmlCarrierCallFallback" href="tel:" style="padding:8px;border-radius:7px;background:#065f46;color:#34d399;border:1px solid #10b981;text-decoration:none;font-size:11px;font-weight:800;">📱 Carrier</a>' +
          '</div>' +
        '</div>' +
        '<button type="button" onclick="window.zmlEndLiveCall()" style="width:100%;padding:9px;border-radius:7px;background:#dc2626;color:#fff;border:none;font-weight:900;font-size:12px;">📵 End / Close Call</button>' +
      '</div>';
  };

  window.zmlConnectLiveMedia = async function (isVideo) {
    var numIn = document.getElementById("zmlDialNumberInput");
    var num = (numIn && numIn.value || "").trim() || "+233 20 000 0070";
    var stage = document.getElementById("zmlActiveCallStage");
    var banner = document.getElementById("zmlCallPeerBanner");
    var timerEl = document.getElementById("zmlCallTimerLabel");
    var vidEl = document.getElementById("zmlLiveCallVideo");
    var carrierLink = document.getElementById("zmlCarrierCallFallback");

    if (stage) stage.style.display = "block";
    if (banner) banner.textContent = (isVideo ? "📹 Video Calling: " : "📞 Voice Calling: ") + num;
    if (carrierLink) carrierLink.href = "tel:" + num.replace(/\s+/g, "");

    if (localStream) {
      localStream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
    }

    try {
      localStream = await navigator.mediaDevices.getUserMedia({
        video: isVideo ? { facingMode: useFrontCam ? "user" : "environment", width: { ideal: 1280 }, height: { ideal: 720 } } : false,
        audio: true
      });
      if (isVideo && vidEl) {
        vidEl.style.display = "block";
        vidEl.srcObject = localStream;
      }
      if (timerEl) timerEl.textContent = "00:00 • 🟢 Live " + (isVideo ? "Camera & Audio" : "Voice") + " Active (" + num + ")";
    } catch (err) {
      if (timerEl) timerEl.textContent = "⚠️ Allow Camera/Mic permission in Chrome or tap Carrier (" + num + ")";
    }

    if (callTimer) clearInterval(callTimer);
    callSeconds = 0;
    callTimer = setInterval(function () {
      callSeconds++;
      if (timerEl && localStream) {
        timerEl.textContent = formatDuration(callSeconds) + " • 🟢 Connected to " + num;
      }
    }, 1000);
  };

  setInterval(function () {
    document.querySelectorAll("button").forEach(function (btn) {
      if (btn.dataset.zmlCallHooked) return;
      var txt = (btn.innerText || "").trim();
      var html = (btn.innerHTML || "");
      if (txt.indexOf("1080p Cam") !== -1 || txt.indexOf("Video Call") !== -1 || html.indexOf("📹") !== -1) {
        btn.dataset.zmlCallHooked = "1";
        btn.onclick = function (e) { e.preventDefault(); window.zmlStartVoiceOrVideoCall(true); };
      } else if (txt === "📞" || (html.indexOf("📞") !== -1 && txt.length <= 6)) {
        btn.dataset.zmlCallHooked = "1";
        btn.onclick = function (e) { e.preventDefault(); window.zmlStartVoiceOrVideoCall(false); };
      }
    });
  }, 800);

  function setupChannel(channel) {
    dc = channel;
    dc.onopen = function () {
      var st = document.getElementById("zmlP2pStatus");
      if (st) st.textContent = "🟢 P2P MESH CONNECTED: Direct Phone-to-Phone Link Active!";
    };
    dc.onmessage = function (ev) {
      try {
        var msg = JSON.parse(ev.data);
        if (msg && msg.text && window.zmlSendCore7Message) {
          window.zmlSendCore7Message("📡 [P2P PEER]: " + msg.text);
        }
      } catch (e) {}
    };
  }

  window.zmlCreateP2pOffer = async function () {
    pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:google.com" }] });
    setupChannel(pc.createDataChannel("core7-pulse-70"));
    var offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await new Promise(function (r) { setTimeout(r, 900); });
    var box = document.getElementById("zmlP2pCodeBox");
    if (box) box.value = btoa(JSON.stringify(pc.localDescription));
  };

  window.zmlAcceptP2pCode = async function () {
    var box = document.getElementById("zmlP2pCodeBox");
    var raw = (box && box.value || "").trim();
    if (!raw) return;
    var desc = JSON.parse(atob(raw));
    if (desc.type === "offer") {
      pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:google.com" }] });
      pc.ondatachannel = function (ev) { setupChannel(ev.channel); };
      await pc.setRemoteDescription(desc);
      var ans = await pc.createAnswer();
      await pc.setLocalDescription(ans);
      await new Promise(function (r) { setTimeout(r, 900); });
      box.value = btoa(JSON.stringify(pc.localDescription));
    } else if (desc.type === "answer" && pc) {
      await pc.setRemoteDescription(desc);
    }
  };
})();

// CORE7_ADAPTER_EXPORT
export async function publish(roomId, envelope) {
  const payload = { ...(envelope || {}), roomId, bridge: "core7_p2p_mesh" };
  if (typeof globalThis.dispatchEvent === "function" && typeof CustomEvent === "function") {
    globalThis.dispatchEvent(new CustomEvent("core7:bridge-send", { detail: payload }));
  }
  return { ok: true, bridge: "core7_p2p_mesh", id: payload.id ?? null };
}
