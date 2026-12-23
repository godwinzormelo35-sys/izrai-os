(function () {
  var ROOMS = [
    "core7-global",
    "core7-pulse",
    "core7-streamtalk",
    "core7-direct",
    "core7-world",
    "core7-tube"
  ];

  function buildPanel() {
    if (document.getElementById("core7LiveDock")) return;
    var bus = window.CORE7_BUS;
    if (!bus) return;

    var wrap = document.createElement("section");
    wrap.id = "core7LiveDock";
    wrap.style.cssText =
      "margin:12px auto;max-width:720px;padding:10px;border:1px solid #334155;" +
      "border-radius:10px;background:#0b1220;color:#e2e8f0;font:13px system-ui,sans-serif;";

    var top = document.createElement("div");
    top.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;";

    var sel = document.createElement("select");
    sel.style.cssText =
      "background:#111827;color:#f8fafc;border:1px solid #475569;border-radius:6px;padding:6px;";
    for (var i = 0; i < ROOMS.length; i++) {
      var opt = document.createElement("option");
      opt.value = ROOMS[i];
      opt.textContent = ROOMS[i];
      sel.appendChild(opt);
    }

    var badge = document.createElement("span");
    badge.textContent = "K=10 | connecting";
    badge.style.cssText = "font:11px monospace;color:#38bdf8;margin-left:auto;";

    top.appendChild(sel);
    top.appendChild(badge);

    var feed = document.createElement("div");
    feed.style.cssText =
      "height:120px;overflow-y:auto;background:#020617;border:1px solid #1e293b;" +
      "border-radius:6px;padding:6px;margin-bottom:8px;font:12px monospace;";

    var form = document.createElement("form");
    form.style.cssText = "display:flex;gap:6px;";

    var input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Send live message to room...";
    input.style.cssText =
      "flex:1;min-width:0;background:#111827;color:#f8fafc;border:1px solid #475569;" +
      "border-radius:6px;padding:6px 8px;";

    var sendBtn = document.createElement("button");
    sendBtn.type = "submit";
    sendBtn.textContent = "Send";
    sendBtn.style.cssText =
      "background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 12px;cursor:pointer;";

    form.appendChild(input);
    form.appendChild(sendBtn);
    wrap.appendChild(top);
    wrap.appendChild(feed);
    wrap.appendChild(form);
    document.body.appendChild(wrap);

    function appendLine(label, text) {
      var row = document.createElement("div");
      row.style.marginBottom = "4px";
      row.textContent = "[" + label + "] " + text;
      feed.appendChild(row);
      while (feed.children.length > 40) feed.removeChild(feed.firstChild);
    }

    bus.on("status", function (st) {
      badge.textContent = "K=" + bus.K + " | " + (st.connected ? "live" : "reconnecting");
    });

    bus.on("chat:msg", function (packet) {
      var d = (packet && packet.data) || {};
      appendLine(packet.room || sel.value, (d.sender || "peer") + ": " + (d.text || ""));
    });

    bus.on("tube:comment", function (packet) {
      var d = (packet && packet.data) || {};
      appendLine("core7-tube", (d.sender || "viewer") + ": " + (d.text || ""));
    });

    sel.addEventListener("change", function () {
      bus.connect(sel.value);
      appendLine("room", "switched to " + sel.value);
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var txt = (input.value || "").trim();
      if (!txt) return;
      var room = sel.value;
      bus.connect(room);
      if (room === "core7-tube" && window.CORE7_TUBE) {
        window.CORE7_TUBE.sendComment(txt, "local");
      } else {
        bus.send("chat:msg", { sender: "local", text: txt, K: bus.K }, room);
      }
      appendLine(room, "you: " + txt);
      input.value = "";
    });

    bus.connect(sel.value);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildPanel);
  } else {
    buildPanel();
  }
})();
