(function () {
  "use strict";

  var STORE_KEY = "zml_pulse_voice_notes_v1";
  var recorder = null;
  var recStream = null;
  var chunks = [];
  var startedAt = 0;

  function loadNotes() {
    try {
      var arr = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveNotes(arr) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(arr.slice(-12)));
    } catch (_) {}
  }

  function pickMime() {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    var list = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4"];
    for (var i = 0; i < list.length; i++) {
      if (MediaRecorder.isTypeSupported(list[i])) return list[i];
    }
    return "";
  }

  function renderNotes(listEl) {
    var notes = loadNotes();
    listEl.innerHTML = "";
    if (!notes.length) {
      var empty = document.createElement("div");
      empty.textContent = "No voice notes yet.";
      empty.style.cssText = "font-size:12px;color:#94a3b8;";
      listEl.appendChild(empty);
      return;
    }
    notes.slice().reverse().forEach(function (n) {
      var row = document.createElement("div");
      row.style.cssText =
        "display:flex;flex-direction:column;gap:4px;padding:8px;border-radius:8px;" +
        "background:#020617;border:1px solid #1e293b;";
      var meta = document.createElement("div");
      meta.textContent = n.time + " • " + n.dur + "s";
      meta.style.cssText = "font:11px monospace;color:#cbd5e1;";
      var audio = document.createElement("audio");
      audio.controls = true;
      audio.src = n.dataUrl;
      audio.style.cssText = "width:100%;height:34px;";
      row.appendChild(meta);
      row.appendChild(audio);
      listEl.appendChild(row);
    });
  }

  function mount() {
    if (document.getElementById("zmlVoiceNotePanel")) return;
    var panel = document.createElement("section");
    panel.id = "zmlVoiceNotePanel";
    panel.style.cssText =
      "max-width:680px;margin:10px auto;padding:12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #34d399;color:#f8fafc;font-family:system-ui,sans-serif;" +
      "display:flex;flex-direction:column;gap:8px;";

    var head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";

    var title = document.createElement("strong");
    title.textContent = "Pulse Voice Notes (MediaRecorder)";
    title.style.cssText = "font-size:13.5px;color:#34d399;";

    var status = document.createElement("span");
    status.id = "zmlVoiceNoteStatus";
    status.textContent = "Ready";
    status.style.cssText = "font:11.5px monospace;color:#cbd5e1;";

    var controls = document.createElement("div");
    controls.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";

    var recBtn = document.createElement("button");
    recBtn.id = "zmlVoiceRecBtn";
    recBtn.type = "button";
    recBtn.textContent = "Record Voice Note";
    recBtn.style.cssText =
      "min-height:40px;border-radius:8px;border:1px solid #34d399;" +
      "background:#065f46;color:#ecfdf5;font:700 12.5px/1 system-ui,sans-serif;cursor:pointer;";

    var clearBtn = document.createElement("button");
    clearBtn.id = "zmlVoiceClearBtn";
    clearBtn.type = "button";
    clearBtn.textContent = "Clear Notes";
    clearBtn.style.cssText =
      "min-height:40px;border-radius:8px;border:1px solid #475569;" +
      "background:#1e293b;color:#f8fafc;font:700 12.5px/1 system-ui,sans-serif;cursor:pointer;";

    var listEl = document.createElement("div");
    listEl.id = "zmlVoiceNoteList";
    listEl.style.cssText = "display:flex;flex-direction:column;gap:6px;";

    recBtn.addEventListener("click", async function () {
      if (recorder && recorder.state === "recording") {
        recorder.stop();
        return;
      }
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        status.textContent = "MediaRecorder unsupported";
        return;
      }
      try {
        recStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } });
        chunks = [];
        var mime = pickMime();
        recorder = mime ? new MediaRecorder(recStream, { mimeType: mime, audioBitsPerSecond: 24000 }) : new MediaRecorder(recStream, { audioBitsPerSecond: 24000 });
        startedAt = Date.now();
        recorder.ondataavailable = function (ev) {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };
        recorder.onstop = function () {
          var dur = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
          var blob = new Blob(chunks, { type: (recorder && recorder.mimeType) || "audio/webm" });
          if (recStream) {
            recStream.getTracks().forEach(function (t) { t.stop(); });
            recStream = null;
          }
          recBtn.textContent = "Record Voice Note";
          recBtn.style.background = "#065f46";
          var reader = new FileReader();
          reader.onloadend = function () {
            var cur = loadNotes();
            cur.push({
              time: new Date().toISOString().slice(11, 16) + " GMT",
              dur: dur,
              dataUrl: String(reader.result || "")
            });
            saveNotes(cur);
            renderNotes(listEl);
            status.textContent = "Saved (" + dur + "s)";
          };
          reader.readAsDataURL(blob);
        };
        recorder.start();
        recBtn.textContent = "Stop Recording";
        recBtn.style.background = "#b91c1c";
        status.textContent = "Recording...";
      } catch (err) {
        status.textContent = "Mic error: " + (err && err.message ? err.message : "denied");
      }
    });

    clearBtn.addEventListener("click", function () {
      try { localStorage.removeItem(STORE_KEY); } catch (_) {}
      renderNotes(listEl);
      status.textContent = "Cleared";
    });

    head.appendChild(title);
    head.appendChild(status);
    controls.appendChild(recBtn);
    controls.appendChild(clearBtn);
    panel.appendChild(head);
    panel.appendChild(controls);
    panel.appendChild(listEl);
    document.body.appendChild(panel);
    renderNotes(listEl);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
