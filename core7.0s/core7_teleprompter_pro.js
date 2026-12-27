/* Core7.OS Pro Teleprompter + Radio Broadcast Voice Speaker + Dictation + Fullscreen Stage */
(function () {
  var running = false, speaking = false, speed = 2, fontSize = 22, mirrored = false, isFs = false, raf = null;

  function getEditor() {
    return Array.from(document.querySelectorAll("textarea")).find(function (t) {
      return t.offsetParent !== null && t.offsetHeight > 100;
    });
  }

  function step() {
    if (!running) return;
    var ed = getEditor();
    if (ed) {
      ed.scrollTop += speed * 0.45;
      if (ed.scrollTop + ed.clientHeight >= ed.scrollHeight - 2) running = false;
    }
    if (running) raf = requestAnimationFrame(step);
  }

  window.zmlToggleProTeleprompter = function () {
    var ed = getEditor();
    if (!ed) return;
    running = !running;
    ed.style.fontSize = fontSize + "px";
    ed.style.lineHeight = "1.65";
    ed.style.scrollBehavior = "auto";
    if (running) {
      if (ed.scrollTop + ed.clientHeight >= ed.scrollHeight - 4) ed.scrollTop = 0;
      step();
    } else if (raf) cancelAnimationFrame(raf);
    renderHud(ed);
  };

  window.zmlToggleRadioSpeaker = function () {
    var ed = getEditor();
    if (!ed || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      renderHud(ed);
      return;
    }
    var text = (ed.value || "").trim();
    if (!text) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.rate = 0.8 + speed * 0.12;
    u.pitch = 1.0;
    u.onend = function () { speaking = false; renderHud(ed); };
    u.onerror = function () { speaking = false; renderHud(ed); };
    speaking = true;
    window.speechSynthesis.speak(u);
    renderHud(ed);
  };

  window.zmlToggleVoiceDictate = function () {
    var ed = getEditor();
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!ed || !SR) return;
    var rec = new SR();
    rec.lang = "en-US";
    rec.onresult = function (ev) {
      var transcript = ev.results[0][0].transcript;
      ed.value = (ed.value ? ed.value + " " : "") + transcript;
      ed.dispatchEvent(new Event("input", { bubbles: true }));
    };
    rec.start();
  };

  window.zmlToggleTpFullscreen = function () {
    var ed = getEditor();
    if (!ed) return;
    var box = ed.parentElement;
    isFs = !isFs;
    if (isFs) {
      box.dataset.origStyle = box.getAttribute("style") || "";
      box.style.cssText = "position:fixed;inset:0;z-index:999999;background:#020617;padding:12px;display:flex;flex-direction:column;justify-content:space-between;";
      ed.style.height = "74vh";
    } else {
      box.setAttribute("style", box.dataset.origStyle || "");
      ed.style.height = "";
    }
    renderHud(ed);
  };

  function renderHud(ed) {
    var hud = document.getElementById("zmlTeleprompterHud");
    if (!hud) {
      hud = document.createElement("div");
      hud.id = "zmlTeleprompterHud";
      hud.style.cssText = "margin-top:6px;padding:7px;border-radius:8px;background:#041318;border:1px solid #38bdf8;font-family:sans-serif;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;";
      ed.parentElement.insertBefore(hud, ed.nextSibling);
    }
    hud.innerHTML =
      '<button type="button" onclick="window.zmlToggleProTeleprompter()" style="padding:6px 2px;border-radius:5px;background:' + (running ? "#dc2626" : "#10b981") + ';color:#fff;border:none;font-size:10px;font-weight:900;">' + (running ? "⏸ Pause" : "▶ Scroll") + '</button>' +
      '<button type="button" onclick="window.zmlToggleRadioSpeaker()" style="padding:6px 2px;border-radius:5px;background:' + (speaking ? "#eab308" : "#0284c7") + ';color:' + (speaking ? "#020617" : "#fff") + ';border:none;font-size:10px;font-weight:900;">' + (speaking ? "⏹ Stop Voice" : "🗣️ Speaker") + '</button>' +
      '<button type="button" onclick="window.zmlToggleVoiceDictate()" style="padding:6px 2px;border-radius:5px;background:#0f172a;color:#34d399;border:1px solid #10b981;font-size:10px;font-weight:800;">🎤 Dictate</button>' +
      '<button type="button" onclick="window.zmlToggleTpFullscreen()" style="padding:6px 2px;border-radius:5px;background:#0f172a;color:#38bdf8;border:1px solid #38bdf8;font-size:10px;font-weight:800;">' + (isFs ? "↙ Exit FS" : "⛶ Full") + '</button>' +
      '<button type="button" onclick="window.zmlTpSpeed()" style="padding:5px 2px;border-radius:5px;background:#0f172a;color:#cbd5e1;border:1px solid #334155;font-size:10px;font-weight:800;">⚡ ' + speed + 'x</button>' +
      '<button type="button" onclick="window.zmlTpFont(3)" style="padding:5px 2px;border-radius:5px;background:#0f172a;color:#fff;border:1px solid #334155;font-size:10px;font-weight:800;">A+</button>' +
      '<button type="button" onclick="window.zmlTpFont(-3)" style="padding:5px 2px;border-radius:5px;background:#0f172a;color:#fff;border:1px solid #334155;font-size:10px;font-weight:800;">A-</button>' +
      '<button type="button" onclick="window.zmlTpMirror()" style="padding:5px 2px;border-radius:5px;background:' + (mirrored ? "#eab308" : "#0f172a") + ';color:' + (mirrored ? "#020617" : "#facc15") + ';border:1px solid #eab308;font-size:10px;font-weight:800;">↔ Mirror</button>';
  }

  window.zmlTpSpeed = function () { speed = speed >= 5 ? 1 : speed + 1; var ed = getEditor(); if (ed) renderHud(ed); };
  window.zmlTpFont = function (d) { fontSize = Math.min(38, Math.max(14, fontSize + d)); var ed = getEditor(); if (ed) { ed.style.fontSize = fontSize + "px"; renderHud(ed); } };
  window.zmlTpMirror = function () { mirrored = !mirrored; var ed = getEditor(); if (ed) { ed.style.transform = mirrored ? "scaleX(-1)" : ""; renderHud(ed); } };

  setInterval(function () {
    var ed = getEditor();
    if (ed && !document.getElementById("zmlTeleprompterHud")) renderHud(ed);
    document.querySelectorAll("button").forEach(function (b) {
      if (!b.dataset.zmlTpHooked && (b.innerText || "").indexOf("Scroll") !== -1 && !b.closest("#zmlTeleprompterHud")) {
        b.dataset.zmlTpHooked = "1";
        b.onclick = function (e) { e.preventDefault(); window.zmlToggleProTeleprompter(); };
      }
    });
  }, 500);
})();
