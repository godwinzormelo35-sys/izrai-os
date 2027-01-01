(function () {
  "use strict";

  var HIST_KEY = "zml_pulse_chat_history_v1";
  var ROOM_KEY = "zml_pulse_active_room_v1";
  var SET_KEY = "zml_pulse_chat_settings_v1";
  var PRESETS = ["pulse-room-1", "field-ops", "support"];

  function loadSettings() {
    try {
      var s = JSON.parse(localStorage.getItem(SET_KEY) || "{}");
      var cap = Number(s && s.maxMessages);
      return {
        maxMessages: cap === 20 || cap === 200 ? cap : 60
      };
    } catch (_) {
      return { maxMessages: 60 };
    }
  }

  function saveSettings(s) {
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(s));
    } catch (_) {}
  }

  function loadHistory() {
    try {
      var data = JSON.parse(localStorage.getItem(HIST_KEY) || "{}");
      return data && typeof data === "object" ? data : {};
    } catch (_) {
      return {};
    }
  }

  function saveHistory(data) {
    try {
      localStorage.setItem(HIST_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function getRoom() {
    return String(localStorage.getItem(ROOM_KEY) || "pulse-room-1").trim() || "pulse-room-1";
  }

  function renderRoomFeed(room) {
    var feed = document.getElementById("feed");
    if (!feed) return;
    feed.innerHTML = "";
    var all = loadHistory();
    var items = Array.isArray(all[room]) ? all[room] : [];
    if (!items.length) {
      var empty = document.createElement("div");
      empty.textContent = "No messages in #" + room + " yet.";
      empty.style.cssText = "padding:10px;font:12px monospace;color:#94a3b8;";
      feed.appendChild(empty);
      return;
    }
    items.forEach(function (m) {
      var row = document.createElement("div");
      row.className = "pulse-chat-item";
      row.style.cssText =
        "margin:6px 0;padding:9px 10px;border-radius:10px;" +
        "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;";
      var meta = document.createElement("div");
      meta.textContent = (m.from || "PulseUser") + " • #" + room + " • " + (m.time || "");
      meta.style.cssText = "font:11px monospace;color:#38bdf8;margin-bottom:3px;";
      var body = document.createElement("div");
      body.textContent = String(m.text || "");
      body.style.cssText = "font-size:13.5px;line-height:1.4;word-break:break-word;";
      row.appendChild(meta);
      row.appendChild(body);
      feed.appendChild(row);
    });
  }

  function setRoom(room) {
    var clean = String(room || "pulse-room-1").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "-") || "pulse-room-1";
    localStorage.setItem(ROOM_KEY, clean);
    var rtcRoom = document.getElementById("zmlRtcRoom");
    if (rtcRoom) rtcRoom.value = clean;
    var badge = document.getElementById("zmlActiveRoomBadge");
    if (badge) badge.textContent = "#" + clean;
    document.querySelectorAll("[data-pulse-room]").forEach(function (b) {
      var active = b.getAttribute("data-pulse-room") === clean;
      b.style.background = active ? "#0369a1" : "#1e293b";
      b.style.borderColor = active ? "#38bdf8" : "#475569";
    });
    renderRoomFeed(clean);
  }

  function recordMessage(from, text) {
    var room = getRoom();
    var cap = loadSettings().maxMessages;
    var all = loadHistory();
    var list = Array.isArray(all[room]) ? all[room] : [];
    list.push({
      from: from || "PulseUser",
      text: text,
      time: new Date().toISOString().slice(11, 16) + " GMT"
    });
    all[room] = list.slice(-cap);
    saveHistory(all);
    renderRoomFeed(room);
  }

  function clearRoom(room) {
    var target = room || getRoom();
    var all = loadHistory();
    delete all[target];
    saveHistory(all);
    renderRoomFeed(target);
  }

  function mount() {
    if (document.getElementById("zmlPulseChatBar")) return;
    var bar = document.createElement("section");
    bar.id = "zmlPulseChatBar";
    bar.style.cssText =
      "max-width:680px;margin:10px auto;padding:12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #34d399;color:#f8fafc;font-family:system-ui,sans-serif;" +
      "display:flex;flex-direction:column;gap:8px;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
    head.innerHTML =
      '<strong style="font-size:13.5px;color:#34d399;">Pulse Chat Rooms & Settings</strong>' +
      '<span id="zmlActiveRoomBadge" style="font:11.5px monospace;color:#bae6fd;">#' + getRoom() + "</span>";

    var pills = document.createElement("div");
    pills.style.cssText = "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;";
    PRESETS.forEach(function (r) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-pulse-room", r);
      b.textContent = "#" + r;
      b.style.cssText =
        "min-height:36px;padding:6px;border-radius:8px;border:1px solid #475569;" +
        "background:#1e293b;color:#f8fafc;font:700 11.5px/1 system-ui,sans-serif;cursor:pointer;";
      b.addEventListener("click", function () { setRoom(r); });
      pills.appendChild(b);
    });

    var customRow = document.createElement("div");
    customRow.style.cssText = "display:grid;grid-template-columns:1fr auto;gap:6px;";
    var customIn = document.createElement("input");
    customIn.id = "zmlCustomRoomInput";
    customIn.type = "text";
    customIn.placeholder = "Custom room slug (e.g. accra-lab)";
    customIn.style.cssText =
      "min-width:0;min-height:36px;padding:6px 10px;border-radius:8px;" +
      "border:1px solid #475569;background:#020617;color:#f8fafc;font-size:12.5px;";
    var joinBtn = document.createElement("button");
    joinBtn.id = "zmlCustomRoomJoin";
    joinBtn.type = "button";
    joinBtn.textContent = "Join";
    joinBtn.style.cssText =
      "min-height:36px;padding:0 12px;border-radius:8px;border:1px solid #34d399;" +
      "background:#065f46;color:#ecfdf5;font:700 12px/1 system-ui,sans-serif;cursor:pointer;";
    joinBtn.addEventListener("click", function () {
      if (customIn.value.trim()) {
        setRoom(customIn.value);
        customIn.value = "";
      }
    });
    customRow.appendChild(customIn);
    customRow.appendChild(joinBtn);

    var setRow = document.createElement("div");
    setRow.style.cssText = "display:grid;grid-template-columns:1fr auto;gap:6px;align-items:center;";
    var capSel = document.createElement("select");
    capSel.id = "zmlRoomCapSelect";
    capSel.style.cssText =
      "min-height:36px;padding:6px 8px;border-radius:8px;border:1px solid #475569;" +
      "background:#020617;color:#f8fafc;font-size:12px;";
    var curCap = loadSettings().maxMessages;
    [
      [20, "Keep last 20 messages / room"],
      [60, "Keep last 60 messages / room"],
      [200, "Keep last 200 messages / room"]
    ].forEach(function (pair) {
      var opt = document.createElement("option");
      opt.value = String(pair[0]);
      opt.textContent = pair[1];
      if (pair[0] === curCap) opt.selected = true;
      capSel.appendChild(opt);
    });
    capSel.addEventListener("change", function () {
      var nextCap = Number(capSel.value) || 60;
      saveSettings({ maxMessages: nextCap });
      var all = loadHistory();
      var r = getRoom();
      if (Array.isArray(all[r])) {
        all[r] = all[r].slice(-nextCap);
        saveHistory(all);
        renderRoomFeed(r);
      }
    });
    var clrBtn = document.createElement("button");
    clrBtn.id = "zmlClearRoomBtn";
    clrBtn.type = "button";
    clrBtn.textContent = "Clear Room";
    clrBtn.style.cssText =
      "min-height:36px;padding:0 10px;border-radius:8px;border:1px solid #ef4444;" +
      "background:#7f1d1d;color:#fff;font:700 11.5px/1 system-ui,sans-serif;cursor:pointer;";
    clrBtn.addEventListener("click", function () { clearRoom(getRoom()); });
    setRow.appendChild(capSel);
    setRow.appendChild(clrBtn);

    bar.appendChild(head);
    bar.appendChild(pills);
    bar.appendChild(customRow);
    bar.appendChild(setRow);
    document.body.insertBefore(bar, document.body.firstChild);

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn || btn.id !== "btnSend") return;
      var msgEl = document.getElementById("msgInput");
      var text = String((msgEl && msgEl.value) || "").trim();
      if (!text) return;
      var hEl = document.getElementById("handleInput");
      var from = String((hEl && hEl.value) || "PulseUser").trim();
      recordMessage(from, text);
    }, true);

    setRoom(getRoom());
  }

  window.pulseChatRooms = {
    setRoom: setRoom,
    getRoom: getRoom,
    recordMessage: recordMessage,
    clearRoom: clearRoom,
    loadSettings: loadSettings
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
