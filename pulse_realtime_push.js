(function () {
  var PRIMARY_KEY = "zml_pulse_wss_url";
  var BACKUP_KEY = "zml_pulse_backup_wss_url";
  var ROOM_KEY = "zml_pulse_room";
  var OUTBOX_KEY = "zml_pulse_outbox";
  var MAX_OUTBOX = 100;

  var socket = null;
  var endpoints = [];
  var endpointIdx = 0;
  var activeRoom = "pulse-global";
  var messageHandler = null;
  var reconnectTimer = null;
  var pingTimer = null;

  function validWss(u) {
    return /^wss:\/\//i.test(String(u || "").trim());
  }

  function loadOutbox() {
    try {
      var raw = localStorage.getItem(OUTBOX_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveOutbox(items) {
    try {
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(items.slice(-MAX_OUTBOX)));
    } catch (_) {}
  }

  function flushOutbox() {
    if (!socket || socket.readyState !== 1) return 0;
    var items = loadOutbox();
    if (!items.length) return 0;
    var sent = 0;
    while (items.length && socket && socket.readyState === 1) {
      socket.send(items.shift());
      sent += 1;
    }
    saveOutbox(items);
    return sent;
  }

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

  function scheduleFailover() {
    if (!endpoints.length || reconnectTimer) return;
    reconnectTimer = setTimeout(function () {
      reconnectTimer = null;
      endpointIdx = (endpointIdx + 1) % endpoints.length;
      openCurrent();
    }, 4000);
  }

  function openCurrent() {
    if (!endpoints.length) {
      return { ok: false, error: "Provide at least one valid wss:// URL" };
    }
    var url = endpoints[endpointIdx % endpoints.length];
    stopTimers();

    try {
      if (socket) socket.close();
      socket = new WebSocket(url);

      socket.addEventListener("open", function () {
        socket.send(
          JSON.stringify({
            type: "join",
            room: activeRoom,
            layer: endpointIdx === 0 ? "primary" : "backup",
            bridge: "github-cloudflare-supabase-render",
            ts: Date.now()
          })
        );
        flushOutbox();
        pingTimer = setInterval(function () {
          if (socket && socket.readyState === 1 && document.visibilityState !== "hidden") {
            socket.send(JSON.stringify({ type: "ping", room: activeRoom, ts: Date.now() }));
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
        scheduleFailover();
      });

      return { ok: true, socket: socket, url: url, room: activeRoom };
    } catch (err) {
      scheduleFailover();
      return { ok: false, error: String((err && err.message) || err) };
    }
  }

  function connectSignal(wssUrl, onMessage, roomName, backupWssUrl) {
    var list = [];
    if (validWss(wssUrl)) list.push(String(wssUrl).trim());
    if (validWss(backupWssUrl)) list.push(String(backupWssUrl).trim());
    if (list.length) {
      endpoints = list;
      endpointIdx = 0;
    }
    if (roomName) activeRoom = String(roomName).trim() || "pulse-global";
    if (typeof onMessage === "function") messageHandler = onMessage;
    return openCurrent();
  }

  function saveEndpoint(primaryWssUrl, roomName, backupWssUrl) {
    if (!validWss(primaryWssUrl)) {
      return { ok: false, error: "Primary endpoint must start with wss://" };
    }
    var room = String(roomName || activeRoom || "pulse-global").trim();
    try {
      localStorage.setItem(PRIMARY_KEY, String(primaryWssUrl).trim());
      localStorage.setItem(ROOM_KEY, room);
      if (validWss(backupWssUrl)) {
        localStorage.setItem(BACKUP_KEY, String(backupWssUrl).trim());
      }
    } catch (_) {}
    return connectSignal(primaryWssUrl, messageHandler, room, backupWssUrl);
  }

  function sendSignal(payload) {
    var raw = typeof payload === "string" ? payload : JSON.stringify(payload);
    if (socket && socket.readyState === 1) {
      socket.send(raw);
      return { ok: true, queued: false };
    }
    var items = loadOutbox();
    items.push(raw);
    saveOutbox(items);
    return { ok: true, queued: true, outboxCount: Math.min(items.length, MAX_OUTBOX) };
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
    var savedPrimary = localStorage.getItem(PRIMARY_KEY);
    var savedBackup = localStorage.getItem(BACKUP_KEY);
    var savedRoom = localStorage.getItem(ROOM_KEY) || "pulse-global";
    if (validWss(savedPrimary)) {
      connectSignal(savedPrimary, null, savedRoom, savedBackup);
    }
  } catch (_) {}

  window.ZML_PULSE_TRANSPORT = Object.freeze({
    connectSignal: connectSignal,
    saveEndpoint: saveEndpoint,
    sendSignal: sendSignal,
    flushOutbox: flushOutbox,
    enableNotifications: enableNotifications
  });
})();
