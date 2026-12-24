(function () {
  var socket = null;

  function connectSignal(wssUrl, onMessage) {
    if (!wssUrl || !/^wss:\/\//i.test(String(wssUrl))) {
      return { ok: false, error: "Provide a valid wss:// signaling server URL" };
    }
    try {
      if (socket) socket.close();
      socket = new WebSocket(wssUrl);
      socket.addEventListener("message", function (ev) {
        if (typeof onMessage === "function") {
          try {
            onMessage(JSON.parse(ev.data));
          } catch (_) {
            onMessage(ev.data);
          }
        }
      });
      return { ok: true, socket: socket };
    } catch (err) {
      return { ok: false, error: String((err && err.message) || err) };
    }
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

  window.ZML_PULSE_TRANSPORT = Object.freeze({
    connectSignal: connectSignal,
    sendSignal: sendSignal,
    enableNotifications: enableNotifications
  });
})();
