(function () {
  "use strict";

  var ENGINE_K = 10;

  var ICE_SERVERS = [{ urls: "stun:stun.l.google.com:19302" }];
  var pc = null;
  var localStream = null;
  var ws = null;

  function setStatus(msg) {
    var el = document.getElementById("zmlCallStatus") || document.getElementById("zmlRtcStatus");
    if (el) el.textContent = msg;
  }

  function sendSignal(room, payload) {
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify({ room: room, signal: payload }));
      return true;
    }
    var box = document.getElementById("zmlRtcSignalBox");
    if (box) box.value = JSON.stringify(payload);
    return false;
  }

  function stopCall() {
    if (pc) {
      try { pc.close(); } catch (_) {}
      pc = null;
    }
    if (localStream) {
      localStream.getTracks().forEach(function (t) { t.stop(); });
      localStream = null;
    }
    if (ws) {
      try { ws.close(); } catch (_) {}
      ws = null;
    }
    var lv = document.getElementById("zmlPulseLocalVid");
    var rv = document.getElementById("zmlPulseRemoteVid");
    if (lv) lv.srcObject = null;
    if (rv) rv.srcObject = null;
    setStatus("Call ended");
  }

  function applyVideoParams(sender) {
    if (!sender || !sender.getParameters || !sender.setParameters) return;
    var params = sender.getParameters() || {};
    if (!params.encodings || !params.encodings.length) params.encodings = [{}];
    params.encodings[0].maxBitrate = ENGINE_K * 25000;
    params.encodings[0].maxFramerate = ENGINE_K;
    params.degradationPreference = "maintain-framerate";
    sender.setParameters(params).catch(function () {});
  }

  function applyAllVideoSenders() {
    if (!pc || !pc.getSenders) return;
    pc.getSenders().forEach(function (snd) {
      if (snd.track && snd.track.kind === "video") applyVideoParams(snd);
    });
  }

  async function ensurePeer(room, withVideo) {
    if (pc) return pc;
    localStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
      video: withVideo ? { facingMode: "user", width: { ideal: 426 }, height: { ideal: 240 }, frameRate: { ideal: ENGINE_K, max: ENGINE_K } } : false
    });
    var lv = document.getElementById("zmlPulseLocalVid");
    if (lv) {
      lv.srcObject = localStream;
      lv.muted = true;
      lv.playsInline = true;
      try { await lv.play(); } catch (_) {}
    }

    pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    localStream.getTracks().forEach(function (track) {
      var sender = pc.addTrack(track, localStream);
      if (track.kind === "video") applyVideoParams(sender);
    });

    pc.ontrack = function (ev) {
      var rv = document.getElementById("zmlPulseRemoteVid");
      if (rv && ev.streams && ev.streams[0]) {
        rv.srcObject = ev.streams[0];
        rv.playsInline = true;
        rv.play().catch(function () {});
        setStatus("Connected (" + room + ")");
      }
    };

    pc.onicecandidate = function (ev) {
      if (ev.candidate && ws && ws.readyState === 1) {
        sendSignal(room, { type: "candidate", candidate: ev.candidate });
      } else if (!ev.candidate && pc && pc.localDescription) {
        sendSignal(room, pc.localDescription);
      }
    };

    pc.onconnectionstatechange = function () {
      if (pc) setStatus("RTC: " + pc.connectionState + " (" + room + ")");
    };

    return pc;
  }

  function connectWss(room) {
    var wssUrl = localStorage.getItem("zml_pulse_wss_url") || "";
    if (!/^wss?:\/\//i.test(wssUrl)) return false;
    if (ws && ws.readyState === 1) return true;
    ws = new WebSocket(wssUrl);
    ws.onopen = function () {
      ws.send(JSON.stringify({ type: "join", room: room }));
      setStatus("Signaling connected (" + room + ")");
    };
    ws.onmessage = async function (ev) {
      try {
        var msg = JSON.parse(ev.data);
        if (msg.room && msg.room !== room) return;
        await applySignal(room, msg.signal || msg);
      } catch (_) {}
    };
    ws.onerror = function () {
      setStatus("Signaling error — use manual Offer/Answer box");
    };
    return true;
  }

  async function applySignal(room, sig) {
    if (!sig || !sig.type) return;
    if (sig.type === "offer") {
      var peer = await ensurePeer(room, true);
      await peer.setRemoteDescription(new RTCSessionDescription(sig));
      var ans = await peer.createAnswer();
      await peer.setLocalDescription(ans);
      applyAllVideoSenders();
      var sent = sendSignal(room, peer.localDescription);
      setStatus(sent ? "Answer sent (" + room + ")" : "Copy Answer JSON back to caller");
    } else if (sig.type === "answer" && pc) {
      await pc.setRemoteDescription(new RTCSessionDescription(sig));
      applyAllVideoSenders();
      setStatus("Answer applied — connecting...");
    } else if (sig.type === "candidate" && pc && sig.candidate) {
      await pc.addIceCandidate(new RTCIceCandidate(sig.candidate));
    }
  }

  function mount() {
    if (document.getElementById("zmlRtcPanel")) return;
    var panel = document.createElement("section");
    panel.id = "zmlRtcPanel";
    panel.style.cssText =
      "max-width:680px;margin:10px auto;padding:12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;font-family:system-ui,sans-serif;" +
      "display:flex;flex-direction:column;gap:8px;";

    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
        '<strong style="font-size:13.5px;color:#38bdf8;">Pulse Video Call (WebRTC)</strong>' +
        '<span id="zmlRtcStatus" style="font:11.5px monospace;color:#cbd5e1;">Idle</span>' +
      '</div>' +
      '<input id="zmlRtcRoom" type="text" value="pulse-room-1" placeholder="Room ID" ' +
        'style="width:100%;min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font-size:13px;" />' +
      '<div style="display:grid;grid-template-columns:1fr;gap:10px;">' +
        '<video id="zmlPulseLocalVid" autoplay muted playsinline style="width:100%;height:260px;object-fit:cover;border-radius:8px;background:#020617;border:1px solid #1e293b;"></video>' +
        '<video id="zmlPulseRemoteVid" autoplay playsinline style="width:100%;height:260px;object-fit:cover;border-radius:8px;background:#020617;border:1px solid #1e293b;"></video>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">' +
        '<button id="zmlRtcStart" type="button" style="min-height:38px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font:700 12px/1 system-ui,sans-serif;">Call</button>' +
        '<button id="zmlRtcMic" type="button" style="min-height:38px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font:700 12px/1 system-ui,sans-serif;">Mic</button>' +
        '<button id="zmlRtcCam" type="button" style="min-height:38px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font:700 12px/1 system-ui,sans-serif;">Cam</button>' +
        '<button id="zmlRtcEnd" type="button" style="min-height:38px;border-radius:8px;border:1px solid #ef4444;background:#7f1d1d;color:#fff;font:700 12px/1 system-ui,sans-serif;">End</button>' +
      '</div>' +
      '<textarea id="zmlRtcSignalBox" rows="2" placeholder="Offer / Answer JSON (automatic if zml_pulse_wss_url is set)" ' +
        'style="width:100%;padding:6px 8px;border-radius:8px;border:1px solid #334155;background:#020617;color:#cbd5e1;font:11px monospace;"></textarea>' +
      '<button id="zmlRtcApply" type="button" style="min-height:36px;border-radius:8px;border:1px solid #34d399;background:#065f46;color:#ecfdf5;font:700 12px/1 system-ui,sans-serif;">Apply Signal JSON</button>';

    document.body.appendChild(panel);

    document.getElementById("zmlRtcStart").addEventListener("click", async function () {
      var room = String(document.getElementById("zmlRtcRoom").value || "pulse-room-1").trim();
      try {
        var hasWss = connectWss(room);
        var peer = await ensurePeer(room, true);
        var offer = await peer.createOffer();
        await peer.setLocalDescription(offer);
      applyAllVideoSenders();
        sendSignal(room, peer.localDescription);
        setStatus(hasWss ? "Offer sent (" + room + ")" : "Copy Offer JSON to peer");
      } catch (err) {
        setStatus("Media error: " + (err && err.message ? err.message : "denied"));
      }
    });

    document.getElementById("zmlRtcMic").addEventListener("click", function () {
      if (!localStream) return;
      localStream.getAudioTracks().forEach(function (t) { t.enabled = !t.enabled; });
      var on = localStream.getAudioTracks().some(function (t) { return t.enabled; });
      setStatus(on ? "Mic ON" : "Mic MUTED");
    });

    document.getElementById("zmlRtcCam").addEventListener("click", function () {
      if (!localStream) return;
      localStream.getVideoTracks().forEach(function (t) { t.enabled = !t.enabled; });
      var on = localStream.getVideoTracks().some(function (t) { return t.enabled; });
      setStatus(on ? "Cam ON" : "Cam OFF");
    });

    document.getElementById("zmlRtcEnd").addEventListener("click", stopCall);

    document.getElementById("zmlRtcApply").addEventListener("click", async function () {
      var room = String(document.getElementById("zmlRtcRoom").value || "pulse-room-1").trim();
      try {
        var sig = JSON.parse(document.getElementById("zmlRtcSignalBox").value || "{}");
        await applySignal(room, sig);
      } catch (_) {
        setStatus("Invalid JSON signal");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
