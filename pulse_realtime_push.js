(function () {
  var STORE_KEY = "zml_pulse_wss_url";
  var socket = null;
  var activeUrl = "";
  var messageHandler = null;
  var reconnectTimer = null;

  function connectSignal(wssUrl, onMessage) {
    var url = String(wssUrl || activeUrl || "").trim();
    if (!/^wss:\/\//i.test(url)) {
      return { ok: false, error: "Provide a valid wss:// signaling server URL" };
    }
    activeUrl = url;
    if (typeof onMessage === "function") messageHandler = onMessage;
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    try {
      if (socket) socket.close();
      socket = new WebSocket(url);
      socket.addEventListener("message", function (ev) {
        if (typeof messageHandler !== "function") return;
        try {
          messageHandler(JSON.parse(ev.data));
        } catch (_) {
          messageHandler(ev.data);
        }
      });
      socket.addEventListener("close", function () {
        if (activeUrl && !reconnectTimer) {
          reconnectTimer = setTimeout(function () {
            reconnectTimer = null;
            connectSignal(activeUrl, messageHandler);
          }, 4000);
        }
      });
      return { ok: true, socket: socket };
    } catch (err) {
      return { ok: false, error: String((err && err.message) || err) };
    }
  }

  function saveEndpoint(wssUrl) {
    var url = String(wssUrl || "").trim();
    if (!/^wss:\/\//i.test(url)) {
      return { ok: false, error: "Endpoint must start with wss://" };
    }
    try {
      localStorage.setItem(STORE_KEY, url);
    } catch (_) {}
    return connectSignal(url, messageHandler);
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
    var saved = localStorage.getItem(STORE_KEY);
    if (saved && /^wss:\/\//i.test(saved)) connectSignal(saved);
  } catch (_) {}

  window.ZML_PULSE_TRANSPORT = Object.freeze({
    connectSignal: connectSignal,
    saveEndpoint: saveEndpoint,
    sendSignal: sendSignal,
    enableNotifications: enableNotifications
  });
})();
