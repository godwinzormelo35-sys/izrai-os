(function () {
  var STORE_KEY = "zml_pulse_wss_url";
  var ROOM_KEY = "zml_pulse_room";
  var socket = null;
  var activeUrl = "";
  var activeRoom = "pulse-global";
  var messageHandler = null;
  var reconnectTimer = null;
  var pingTimer = null;

  function stopTimers() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
  }

  function connectSignal(wssUrl, onMessage, roomName) {
    var url = String(wssUrl || activeUrl || "").trim();
    if (!/^wss:\/\//i.test(url)) {
      return { ok: false, error: "Provide a valid wss:// Worker URL" };
    }
    activeUrl = url;
    if (roomName) activeRoom = String(roomName).trim() || "pulse-global";
    if (typeof onMessage === "function") messageHandler = onMessage;
    stopTimers();

    try {
      if (socket) socket.close();
      socket = new WebSocket(url);

      socket.addEventListener("open", function () {
        sendSignal({
          type: "join",
          room: activeRoom,
          bridge: "github-cloudflare-supabase-render",
          ts: Date.now()
        });
        pingTimer = setInterval(function () {
          if (socket && socket.readyState === 1) {
            sendSignal({ type: "ping", room: activeRoom, ts: Date.now() });
          }
        }, 25000);
      });

      socket.addEventListener("message", function (ev) {
        if (typeof messageHandler !== "function") return;
        try {
          messageHandler(JSON.parse(ev.data));
        } catch (_) {
          messageHandler(ev.data);
        }
      });

      socket.addEventListener("close", function () {
        if (pingTimer) {
          clearInterval(pingTimer);
          pingTimer = null;
        }
        if (activeUrl && !reconnectTimer) {
          reconnectTimer = setTimeout(function () {
            reconnectTimer = null;
            connectSignal(activeUrl, messageHandler, activeRoom);
          }, 4000);
        }
      });

      return { ok: true, socket: socket, room: activeRoom };
    } catch (err) {
      return { ok: false, error: String((err && err.message) || err) };
    }
  }

  function saveEndpoint(wssUrl, roomName) {
    var url = String(wssUrl || "").trim();
    if (!/^wss:\/\//i.test(url)) {
      return { ok: false, error: "Endpoint must start with wss://" };
    }
    var room = String(roomName || activeRoom || "pulse-global").trim();
    try {
      localStorage.setItem(STORE_KEY, url);
      localStorage.setItem(ROOM_KEY, room);
    } catch (_) {}
    return connectSignal(url, messageHandler, room);
  }

  function sendSignal(payload) {
    if (!socket || socket.readyState !== 1) {
      return { ok: false, error: "Signaling socket is not open" };
    }
    socket.send(typeof payload === "string" ? payload : JSON.stringify(payload));
    return { ok: true };
  }

  async function enableNotifications(vapidPublicKey) {
    if (!("Notification" in window)) {
      return { ok: false, error: "Notifications API not supported in this browser" };
    }
    var perm = await Notification.requestPermission();
    if (perm !== "granted") {
      return { ok: false, permission: perm, error: "Notification permission not granted" };
    }
    if (vapidPublicKey && "serviceWorker" in navigator) {
      var reg = await navigator.serviceWorker.ready;
      if (reg && reg.pushManager) {
        var sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: vapidPublicKey
        });
        return { ok: true, permission: perm, subscription: sub };
      }
    }
    return { ok: true, permission: perm, subscription: null };
  }

  try {
    var savedUrl = localStorage.getItem(STORE_KEY);
    var savedRoom = localStorage.getItem(ROOM_KEY) || "pulse-global";
    if (savedUrl && /^wss:\/\//i.test(savedUrl)) {
      connectSignal(savedUrl, null, savedRoom);
    }
  } catch (_) {}

  window.ZML_PULSE_TRANSPORT = Object.freeze({
    connectSignal: connectSignal,
    saveEndpoint: saveEndpoint,
    sendSignal: sendSignal,
    enableNotifications: enableNotifications
  });
})();
