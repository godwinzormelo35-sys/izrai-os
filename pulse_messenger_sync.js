(function () {
  "use strict";

  var OUTBOX_KEY = "zml_pulse_sync_outbox_v1";
  var ws = null;

  function loadOutbox() {
    try {
      var arr = JSON.parse(localStorage.getItem(OUTBOX_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveOutbox(arr) {
    try {
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(arr.slice(-30)));
    } catch (_) {}
  }

  var statusTimer = null;
  var lastStatus = "";
  function setStatus(txt) {
    var el = document.getElementById("zmlSyncStatus");
    if (!el || txt === lastStatus) return;
    if (statusTimer) { clearTimeout(statusTimer); statusTimer = null; }
    var isDrop = /^(Offline|WSS error|Connecting)/i.test(String(txt || ""));
    if (isDrop && /^Live/i.test(lastStatus)) {
      statusTimer = setTimeout(function () {
        lastStatus = txt;
        el.textContent = txt;
      }, 1500);
      return;
    }
    lastStatus = txt;
    el.textContent = txt;
  }

  function currentRoom() {
    var el = document.getElementById("zmlRtcRoom");
    return String((el && el.value) || "pulse-room-1").trim();
  }

  function appendIncoming(msg) {
    var feed = document.getElementById("feed");
    if (!feed || !msg) return;
    var bubble = document.createElement("div");
    bubble.className = "pulse-remote-msg";
    bubble.style.cssText =
      "margin:8px 0;padding:10px;border-radius:10px;" +
      "background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;font-family:system-ui,sans-serif;";
    var meta = document.createElement("div");
    meta.textContent = (msg.from || "Peer") + " • " + (msg.time || new Date().toISOString().slice(11, 16) + " GMT");
    meta.style.cssText = "font:11px monospace;color:#38bdf8;margin-bottom:4px;";
    bubble.appendChild(meta);

    if (msg.kind === "voice" && msg.dataUrl) {
      var audio = document.createElement("audio");
      audio.controls = true;
      audio.src = msg.dataUrl;
      audio.style.cssText = "width:100%;height:34px;";
      bubble.appendChild(audio);
    } else {
      var body = document.createElement("div");
      body.textContent = String(msg.text || "");
      body.style.cssText = "font-size:13.5px;line-height:1.4;word-break:break-word;";
      bubble.appendChild(body);
    }
    feed.appendChild(bubble);
  }

  function flushOutbox() {
    if (!ws || ws.readyState !== 1) return;
    var pending = loadOutbox();
    if (!pending.length) return;
    var left = [];
    pending.forEach(function (pkt) {
      try {
        ws.send(JSON.stringify(pkt));
      } catch (_) {
        left.push(pkt);
      }
    });
    saveOutbox(left);
    setStatus(left.length ? "Queued: " + left.length : "Live (" + currentRoom() + ")");
  }

  function dispatchPacket(packet) {
    var full = Object.assign({ room: currentRoom(), time: new Date().toISOString().slice(11, 16) + " GMT" }, packet);
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify(full));
      setStatus("Sent live (" + full.kind + ")");
      return true;
    }
    var q = loadOutbox();
    q.push(full);
    saveOutbox(q);
    setStatus("Queued offline (" + q.length + ")");
    return false;
  }

  function connectWss(url) {
    var clean = String(url || localStorage.getItem("zml_pulse_wss_url") || "").trim();
    if (!/^wss?:\/\//i.test(clean)) {
      setStatus("Local mode (set wss:// URL to sync)");
      return false;
    }
    localStorage.setItem("zml_pulse_wss_url", clean);
    if (ws) {
      try { ws.close(); } catch (_) {}
      ws = null;
    }
    ws = new WebSocket(clean);
    setStatus("Connecting...");
    ws.onopen = function () {
      ws.send(JSON.stringify({ type: "join", room: currentRoom() }));
      setStatus("Live (" + currentRoom() + ")");
      flushOutbox();
    };
    ws.onmessage = function (ev) {
      try {
        var data = JSON.parse(ev.data);
        if (data.room && data.room !== currentRoom()) return;
        if (data.kind === "text" || data.kind === "voice") {
          appendIncoming(data);
        }
      } catch (_) {}
    };
    ws.onclose = function () {
      setStatus("Offline — queued: " + loadOutbox().length);
    };
    ws.onerror = function () {
      setStatus("WSS error — queued: " + loadOutbox().length);
    };
    return true;
  }

  function mount() {
    if (document.getElementById("zmlMessengerSyncBar")) return;
    var bar = document.createElement("section");
    bar.id = "zmlMessengerSyncBar";
    bar.style.cssText =
      "max-width:680px;margin:10px auto;padding:12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;font-family:system-ui,sans-serif;" +
      "display:flex;flex-direction:column;gap:8px;";
    bar.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
        '<strong style="font-size:13.5px;color:#38bdf8;">Pulse Messenger Relay</strong>' +
        '<span id="zmlSyncStatus" style="font:11.5px monospace;color:#cbd5e1;">Local mode</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr auto;gap:8px;">' +
        '<input id="zmlWssInput" type="url" placeholder="wss://your-relay.example/ws" ' +
          'style="min-width:0;min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font-size:12.5px;" />' +
        '<button id="zmlWssConnectBtn" type="button" ' +
          'style="min-height:38px;padding:0 12px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font:700 12px/1 system-ui,sans-serif;cursor:pointer;">Connect</button>' +
      '</div>';
    document.body.appendChild(bar);

    var inp = document.getElementById("zmlWssInput");
    inp.value = localStorage.getItem("zml_pulse_wss_url") || "";
    document.getElementById("zmlWssConnectBtn").addEventListener("click", function () {
      connectWss(inp.value);
    });

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn) return;
      var handleEl = document.getElementById("handleInput");
      var from = String((handleEl && handleEl.value) || "PulseUser").trim();
      if (btn.id === "btnSend") {
        var msgEl = document.getElementById("msgInput");
        var text = String((msgEl && msgEl.value) || "").trim();
        if (text) dispatchPacket({ kind: "text", from: from, text: text });
      } else if (String(btn.textContent || "").trim() === "Send to Feed") {
        var row = btn.parentElement && btn.parentElement.parentElement;
        var audio = row && row.querySelector ? row.querySelector("audio") : null;
        if (audio && audio.src) {
          dispatchPacket({ kind: "voice", from: from, dataUrl: audio.src });
        }
      }
    }, true);

    if (inp.value) connectWss(inp.value);
  }

  window.pulseMessengerSync = { connectWss: connectWss, dispatchPacket: dispatchPacket, flushOutbox: flushOutbox };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
