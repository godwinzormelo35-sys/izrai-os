(function () {
  var K = 10;
  var relay = window.CORE7_RELAY || {};
  var ws = null;
  var activeRoom = "core7-global";
  var handlers = {};
  var reconnectTimer = null;

  function computeAttenuation(n) {
    return Math.exp(-Math.max(0, Number(n) || 0) / K);
  }

  function emitLocal(type, payload) {
    var list = handlers[type] || [];
    for (var i = 0; i < list.length; i++) {
      try { list[i](payload); } catch (e) {}
    }
  }

  function connect(room) {
    if (room) activeRoom = String(room);
    if (!relay.wsBase) return null;
    if (ws && (ws.readyState === 0 || ws.readyState === 1)) return ws;
    var sep = relay.wsBase.indexOf("?") === -1 ? "?" : "&";
    var url = relay.wsBase + sep + "room=" + encodeURIComponent(activeRoom);
    try {
      ws = new WebSocket(url);
    } catch (e) {
      return null;
    }
    ws.onopen = function () {
      emitLocal("status", { connected: true, room: activeRoom, K: K });
    };
    ws.onmessage = function (ev) {
      var msg;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      emitLocal("message", msg);
      if (msg && msg.type) emitLocal(msg.type, msg);
    };
    ws.onclose = function () {
      emitLocal("status", { connected: false, room: activeRoom, K: K });
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(function () { connect(activeRoom); }, 4000);
    };
    return ws;
  }

  function send(type, data, moduleName) {
    var packet = {
      type: type,
      module: moduleName || "core7",
      room: activeRoom,
      ts: Date.now(),
      data: data || {}
    };
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify(packet));
      return true;
    }
    return false;
  }

  function attachK10Scaling(pc, gainNode, opts) {
    var baseBitrate = (opts && opts.baseBitrate) || 900000;
    var timer = setInterval(function () {
      if (!pc || pc.connectionState === "closed") {
        clearInterval(timer);
        return;
      }
      if (typeof pc.getStats !== "function") return;
      pc.getStats().then(function (stats) {
        var loss = 0;
        var rtt = 0;
        stats.forEach(function (r) {
          if (r.type === "remote-inbound-rtp" && typeof r.fractionLost === "number") {
            loss = Math.max(loss, r.fractionLost * 10);
          }
          if (r.type === "candidate-pair" && r.state === "succeeded" && typeof r.currentRoundTripTime === "number") {
            rtt = Math.max(rtt, r.currentRoundTripTime * 10);
          }
        });
        var n = loss + rtt;
        var factor = computeAttenuation(n);
        if (gainNode && gainNode.gain) {
          gainNode.gain.value = Math.max(0.15, Math.min(1, factor));
        }
        if (typeof pc.getSenders === "function") {
          var targetBitrate = Math.max(64000, Math.round(baseBitrate * factor));
          pc.getSenders().forEach(function (sender) {
            if (!sender.track || sender.track.kind !== "video" || !sender.getParameters) return;
            var params = sender.getParameters();
            if (!params.encodings || !params.encodings.length) params.encodings = [{}];
            params.encodings[0].maxBitrate = targetBitrate;
            sender.setParameters(params).catch(function () {});
          });
        }
      }).catch(function () {});
    }, 2000);
    return function stop() { clearInterval(timer); };
  }

  window.CORE7_BUS = {
    K: K,
    attenuation: computeAttenuation,
    connect: connect,
    send: send,
    on: function (type, fn) {
      (handlers[type] = handlers[type] || []).push(fn);
    },
    createPeerConnection: function () {
      var cfg = (relay.peerConfig && relay.peerConfig.config) || { iceServers: [] };
      return new RTCPeerConnection(cfg);
    },
    attachK10Scaling: attachK10Scaling
  };
})();

// CORE7_ADAPTER_EXPORT
export async function publish(roomId, envelope) {
  const payload = { ...(envelope || {}), roomId, bridge: "core7_universal_bus" };
  if (typeof globalThis.dispatchEvent === "function" && typeof CustomEvent === "function") {
    globalThis.dispatchEvent(new CustomEvent("core7:bridge-send", { detail: payload }));
  }
  return { ok: true, bridge: "core7_universal_bus", id: payload.id ?? null };
}
