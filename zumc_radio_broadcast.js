(function () {
  "use strict";

  var timer = null;
  var active = false;

  function readSectionText(keyword) {
    var nodes = document.querySelectorAll("section, article, div");
    for (var i = 0; i < nodes.length; i++) {
      var txt = String(nodes[i].innerText || "").trim();
      if (txt.length > 16 && txt.length < 320 && txt.indexOf(keyword) !== -1) {
        return txt.replace(/\s+/g, " ");
      }
    }
    return "";
  }

  function buildBulletin() {
    var iso = new Date().toISOString();
    var tel = readSectionText("TELEMETRY") || "Telemetry link standing by.";
    var sat = readSectionText("SATELLITES") || "";
    var warn = readSectionText("EARLY WARNINGS") || "";
    return [
      "Mission Control radio bulletin, UTC " + iso + ".",
      tel,
      sat,
      warn
    ].filter(Boolean).join(" ");
  }

  function speakBulletin(statusEl) {
    var text = buildBulletin();
    if (statusEl) statusEl.textContent = text;
    if (!active || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function mount() {
    if (document.getElementById("zumcRadioCard")) return;
    var card = document.createElement("section");
    card.id = "zumcRadioCard";
    card.style.cssText =
      "max-width:760px;margin:14px auto 28px;padding:14px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;font-family:system-ui,sans-serif;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;";

    var title = document.createElement("strong");
    title.textContent = "MISSION CONTROL · LIVE TELEMETRY RADIO (ISO 8601)";
    title.style.cssText = "font-size:13px;letter-spacing:0.03em;color:#38bdf8;";

    var btn = document.createElement("button");
    btn.id = "zumcRadioToggleBtn";
    btn.type = "button";
    btn.textContent = "Broadcast Radio ON";
    btn.style.cssText =
      "min-height:40px;padding:8px 14px;border-radius:8px;border:1px solid #34d399;" +
      "background:#065f46;color:#ecfdf5;font-weight:700;cursor:pointer;";

    var out = document.createElement("div");
    out.id = "zumcRadioLog";
    out.style.cssText =
      "padding:10px;border-radius:8px;background:#020617;border:1px solid #1e293b;" +
      "font:12px/1.55 monospace;color:#cbd5e1;word-break:break-word;";
    out.textContent = buildBulletin();

    btn.addEventListener("click", function () {
      active = !active;
      btn.textContent = active ? "Stop Radio" : "Broadcast Radio ON";
      btn.style.background = active ? "#991b1b" : "#065f46";
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (active) {
        speakBulletin(out);
        timer = setInterval(function () { speakBulletin(out); }, 30000);
      } else if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    });

    head.appendChild(title);
    head.appendChild(btn);
    card.appendChild(head);
    card.appendChild(out);
    document.body.appendChild(card);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
