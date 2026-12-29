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
(function () {
  function mountPulseBridgeUI() {
    var view = (document.documentElement.getAttribute("data-core7-view") || "").toLowerCase();
    var host = document.getElementById("activeScreen");
    if (view !== "pulse" || !host || document.getElementById("pulseBridgePanel")) return;

    var savedPrimary = "";
    var savedBackup = "";
    var savedRoom = "pulse-global";
    try {
      savedPrimary = localStorage.getItem("zml_pulse_wss_url") || "";
      savedBackup = localStorage.getItem("zml_pulse_backup_wss_url") || "";
      savedRoom = localStorage.getItem("zml_pulse_room") || "pulse-global";
    } catch (_) {}

    var box = document.createElement("div");
    box.id = "pulseBridgePanel";
    box.style.cssText =
      "margin:10px 0 68px;padding:10px;border-radius:10px;background:#04101f;" +
      "border:1px solid #38bdf8;color:#e2e8f0;font:600 12px/1.4 system-ui,sans-serif;" +
      "display:grid;gap:7px;";
    box.innerHTML =
      '<div style="color:#38bdf8;font-weight:800;">APP-WIDE BRIDGE PULSE 3-LAYER BRIDGE &amp; ALERTSamp; ALERTS</div>' +
      '<input id="pbPrimaryUrl" type="url" placeholder="Primary wss:// Worker URL" value="' + savedPrimary.replace(/"/g, "&quot;") + '" style="width:100%;box-sizing:border-box;padding:8px;border-radius:6px;border:1px solid #334155;background:#020617;color:#f8fafc;font-size:12px;">' +
      '<input id="pbBackupUrl" type="url" placeholder="Backup wss:// Render URL (optional)" value="' + savedBackup.replace(/"/g, "&quot;") + '" style="width:100%;box-sizing:border-box;padding:8px;border-radius:6px;border:1px solid #334155;background:#020617;color:#f8fafc;font-size:12px;">' +
      '<input id="pbRoomName" type="text" placeholder="Room name" value="' + savedRoom.replace(/"/g, "&quot;") + '" style="width:100%;box-sizing:border-box;padding:8px;border-radius:6px;border:1px solid #334155;background:#020617;color:#f8fafc;font-size:12px;">' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
        '<button type="button" id="pbSaveBtn" style="padding:8px 10px;border-radius:6px;border:1px solid #38bdf8;background:#0c4a6e;color:#f0f9ff;font-weight:700;font-size:12px;">Save &amp; Connect</button>' +
        '<button type="button" id="pbNotifyBtn" style="padding:8px 10px;border-radius:6px;border:1px solid #facc15;background:#1e293b;color:#fef08a;font-weight:700;font-size:12px;">Enable Alerts</button>' +
      "</div>" +
      '<div style="display:flex;gap:6px;">' +
        '<input id="pbMsgIn" type="text" placeholder="Test room message..." style="flex:1;min-width:0;padding:8px;border-radius:6px;border:1px solid #334155;background:#020617;color:#f8fafc;font-size:12px;">' +
        '<button type="button" id="pbSendBtn" style="padding:8px 12px;border-radius:6px;border:1px solid #4ade80;background:#064e3b;color:#dcfce7;font-weight:700;font-size:12px;">Send</button>' +
      "</div>" +
      '<div id="pbStatus" style="font:600 11px/1.35 monospace;color:#93c5fd;overflow-wrap:anywhere;">Ready. Enter public wss:// endpoints only (never private keys).</div>';

    host.appendChild(box);

    var statusEl = document.getElementById("pbStatus");
    document.getElementById("pbSaveBtn").addEventListener("click", function () {
      var prim = document.getElementById("pbPrimaryUrl").value.trim();
      var back = document.getElementById("pbBackupUrl").value.trim();
      var room = document.getElementById("pbRoomName").value.trim() || "pulse-global";
      var res = window.ZML_PULSE_TRANSPORT.saveEndpoint(prim, room, back);
      statusEl.textContent = res.ok
        ? "Connecting room '" + res.room + "' -> " + res.url
        : "Error: " + res.error;
    });

    document.getElementById("pbNotifyBtn").addEventListener("click", async function () {
      var res = await window.ZML_PULSE_TRANSPORT.enableNotifications();
      statusEl.textContent = res.ok
        ? "Notifications enabled (" + res.permission + ")"
        : "Alerts: " + res.error;
    });

    document.getElementById("pbSendBtn").addEventListener("click", function () {
      var input = document.getElementById("pbMsgIn");
      var text = input.value.trim();
      if (!text) return;
      var res = window.ZML_PULSE_TRANSPORT.sendSignal({
        type: "chat",
        text: text,
        ts: Date.now()
      });
      input.value = "";
      statusEl.textContent = res.queued
        ? "Offline: queued in outbox (#" + res.outboxCount + ")"
        : "Sent live over active socket";
    });
  }

  new MutationObserver(mountPulseBridgeUI).observe(document.documentElement, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ["data-core7-view"]
  });
  document.addEventListener("DOMContentLoaded", mountPulseBridgeUI);
  setInterval(mountPulseBridgeUI, 1500);
})();
(function () {
  function sendReceipt(msgId, kind) {
    var state = kind === "read" ? "readReceipt" : "delivered";
    return window.ZML_PULSE_TRANSPORT.sendSignal({
      type: state,
      msgId: String(msgId || ""),
      ts: Date.now()
    });
  }

  function createPeerCall(iceList) {
    var servers = Array.isArray(iceList) && iceList.length
      ? iceList
      : [{ urls: "stun:cloudflare.com" }];
    return new RTCPeerConnection({ iceServers: servers });
  }

  window.ZML_PULSE_EXTRAS = Object.freeze({
    sendReceipt: sendReceipt,
    createPeerCall: createPeerCall
  });
})();

/* PULSE_EXT_START */
(function () {
  var messages = [];
  var topics = ["General", "Announcements", "Channels", "Stories"];
  var privacy = {
    advancedChatPrivacy: false,
    secretCodeHash: null,
    disappearingS: 0
  };

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function createIdentity(username, bsuid) {
    var clean = String(username || "").replace(/^@+/, "").trim();
    return {
      username: clean ? "@" + clean : null,
      bsuid: String(bsuid || "").trim() || null
    };
  }

  async function setChatLock(secretCode, advancedPrivacy) {
    privacy.advancedChatPrivacy = Boolean(advancedPrivacy);
    privacy.secretCodeHash = secretCode ? await sha256Hex(secretCode) : null;
    return {
      advancedChatPrivacy: privacy.advancedChatPrivacy,
      locked: Boolean(privacy.secretCodeHash)
    };
  }

  function sendMessage(opts) {
    var o = opts || {};
    var msg = {
      id: "msg-" + (messages.length + 1) + "-" + Date.now(),
      topic: String(o.topic || "General"),
      text: String(o.text || ""),
      replyTo: o.replyTo || null,
      spoiler: Boolean(o.spoiler),
      silent: Boolean(o.silent),
      viewOnce: Boolean(o.viewOnce),
      viewed: false,
      scheduledFor: o.scheduledFor || null,
      forwardedFrom: o.forwardedFrom || null,
      editedAt: null,
      deleted: false,
      transcript: o.transcript || null,
      reactions: {},
      createdAt: new Date().toISOString()
    };
    messages.push(msg);
    return msg;
  }

  function editMessage(id, nextText) {
    var m = messages.find(function (x) { return x.id === id && !x.deleted; });
    if (!m) return null;
    m.text = String(nextText || "");
    m.editedAt = new Date().toISOString();
    return m;
  }

  function deleteMessage(id) {
    var m = messages.find(function (x) { return x.id === id; });
    if (!m) return false;
    m.deleted = true;
    m.text = "";
    return true;
  }

  function forwardMessage(id, targetTopic) {
    var m = messages.find(function (x) { return x.id === id && !x.deleted; });
    if (!m || privacy.advancedChatPrivacy) return null;
    return sendMessage({
      topic: targetTopic || "General",
      text: m.text,
      forwardedFrom: m.id
    });
  }

  function toggleReaction(id, token) {
    var m = messages.find(function (x) { return x.id === id && !x.deleted; });
    if (!m) return null;
    var k = String(token || "+1");
    m.reactions[k] = (m.reactions[k] || 0) + 1;
    return m.reactions;
  }

  function createPoll(question, options, multiSelect, quizAnswerIndex) {
    var list = (Array.isArray(options) ? options : [])
      .map(function (s) { return String(s).trim(); })
      .filter(Boolean)
      .slice(0, 12);
    return {
      question: String(question || ""),
      multiSelect: Boolean(multiSelect),
      quizAnswerIndex: Number.isInteger(quizAnswerIndex) ? quizAnswerIndex : null,
      options: list.map(function (label) { return { label: label, votes: 0 }; })
    };
  }

  function createChecklist(title, items) {
    return {
      title: String(title || ""),
      items: (Array.isArray(items) ? items : [])
        .map(function (s) { return String(s).trim(); })
        .filter(Boolean)
        .map(function (label) { return { label: label, done: false }; })
    };
  }

  function summonGuestBot(handle, promptText) {
    var clean = String(handle || "").replace(/^@+/, "").trim();
    return {
      guestBot: clean ? "@" + clean : "@bot",
      prompt: String(promptText || ""),
      joinedChat: false,
      createdAt: new Date().toISOString()
    };
  }

  function listMessages(topic) {
    return messages.filter(function (m) {
      return !m.deleted && (!topic || m.topic === topic);
    });
  }

  window.PULSE_PRO = Object.freeze({
    topics: topics,
    createIdentity: createIdentity,
    setChatLock: setChatLock,
    sendMessage: sendMessage,
    editMessage: editMessage,
    deleteMessage: deleteMessage,
    forwardMessage: forwardMessage,
    toggleReaction: toggleReaction,
    createPoll: createPoll,
    createChecklist: createChecklist,
    summonGuestBot: summonGuestBot,
    listMessages: listMessages
  });
})();
/* PULSE_EXT_END */
