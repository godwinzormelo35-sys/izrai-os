(function () {
  if (window._c7TelenographerProLoaded) return;
  window._c7TelenographerProLoaded = true;

  var STORE_KEY = "c7_telenographer_script_v1";

  function status(msg) {
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(msg);
    }
  }

  function engineK() {
    var raw = (window.c7EngineConst && typeof window.c7EngineConst.massFromSg === "function")
      ? (window.c7EngineConst.massFromSg(1.0) / 1000.0)
      : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function saveLocal(text) {
    if (window.c7GlobalCache && window.c7GlobalCache.set) {
      var res = window.c7GlobalCache.set(STORE_KEY, text);
      status("Saved locally (" + res.bytes + " B, " + res.mode + ")");
      return;
    }
    try {
      localStorage.setItem(STORE_KEY, text);
      status("Saved locally (" + text.length + " chars)");
    } catch (err) {
      status("Save error: " + (err && err.message ? err.message : err));
    }
  }

  function loadLocal() {
    if (window.c7GlobalCache && window.c7GlobalCache.get) {
      return window.c7GlobalCache.get(STORE_KEY) || "";
    }
    try { return localStorage.getItem(STORE_KEY) || ""; } catch (_) { return ""; }
  }

  function mount() {
    if (!document.body || document.getElementById("c7TelenographerPro")) return;

    var panel = document.createElement("section");
    panel.id = "c7TelenographerPro";
    panel.style.cssText = "box-sizing:border-box;width:100%;max-width:100%;padding:12px;background:#020617;color:#f8fafc;font-family:system-ui,sans-serif;display:grid;gap:10px;";

    var title = document.createElement("h2");
    title.textContent = "Telenographer Prompter & Voice Writer";
    title.style.cssText = "margin:0;font-size:16px;font-weight:700;color:#e2e8f0;";

    var editor = document.createElement("textarea");
    editor.id = "c7LyricsInput";
    editor.rows = 6;
    editor.placeholder = "Type, paste, or tap Dictate to write your script...";
    editor.value = loadLocal();
    editor.style.cssText = "box-sizing:border-box;width:100%;padding:10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:15px;line-height:1.5;";

    var liveLine = document.createElement("div");
    liveLine.id = "c7DictationInterim";
    liveLine.style.cssText = "font-size:12px;color:#7dd3fc;min-height:18px;";

    var stageWrap = document.createElement("div");
    stageWrap.style.cssText = "box-sizing:border-box;position:relative;width:100%;height:260px;overflow-y:auto;border:1px solid #38bdf8;border-radius:10px;background:#000000;padding:24px 16px;";

    var guide = document.createElement("div");
    guide.style.cssText = "position:sticky;top:38%;height:2px;background:rgba(56,189,248,0.45);pointer-events:none;";

    var prompterText = document.createElement("div");
    prompterText.id = "c7PrompterBody";
    prompterText.style.cssText = "white-space:pre-wrap;word-break:break-word;font-size:32px;line-height:1.45;color:#f8fafc;padding:90px 0 180px 0;transform-origin:center;";

    stageWrap.appendChild(guide);
    stageWrap.appendChild(prompterText);

    function syncPrompter() {
      prompterText.textContent = editor.value.trim() || "Ready to scroll. Type or dictate above.";
    }
    editor.addEventListener("input", syncPrompter);
    syncPrompter();

    var controls = document.createElement("div");
    controls.style.cssText = "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;";

    function mkBtn(label, id) {
      var b = document.createElement("button");
      b.type = "button";
      if (id) b.id = id;
      b.textContent = label;
      b.style.cssText = "box-sizing:border-box;min-height:44px;font-size:12px;font-weight:600;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;";
      return b;
    }

    var scrollBtn = mkBtn("Scroll", "c7TelScrollBtn");
    var topBtn = mkBtn("Top", "c7TelTopBtn");
    var mirrorBtn = mkBtn("Mirror: OFF", "c7TelMirrorBtn");
    var micBtn = mkBtn("Dictate", "c7TelMicBtn");
    var speakBtn = mkBtn("Speak", "c7TelSpeakBtn");
    var saveBtn = mkBtn("Save", "c7TelSaveBtn");

    var sliders = document.createElement("div");
    sliders.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";

    var speedWrap = document.createElement("label");
    speedWrap.style.cssText = "display:grid;gap:4px;font-size:12px;color:#cbd5e1;font-variant-numeric:tabular-nums;";
    var speedVal = document.createElement("span");
    var speedIn = document.createElement("input");
    speedIn.type = "range";
    speedIn.min = "10";
    speedIn.max = "180";
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    speedIn.value = reduceMotion ? "18" : "48";
    speedIn.style.cssText = "width:100%;min-height:44px;";
    function updateSpeedLabel() { speedVal.textContent = "Speed: " + speedIn.value + " px/s"; }
    speedIn.addEventListener("input", updateSpeedLabel);
    updateSpeedLabel();
    speedWrap.appendChild(speedVal);
    speedWrap.appendChild(speedIn);

    var sizeWrap = document.createElement("label");
    sizeWrap.style.cssText = "display:grid;gap:4px;font-size:12px;color:#cbd5e1;font-variant-numeric:tabular-nums;";
    var sizeVal = document.createElement("span");
    var sizeIn = document.createElement("input");
    sizeIn.type = "range";
    sizeIn.min = "20";
    sizeIn.max = "64";
    sizeIn.value = "32";
    sizeIn.style.cssText = "width:100%;min-height:44px;";
    function updateSizeLabel() {
      sizeVal.textContent = "Text: " + sizeIn.value + " px";
      prompterText.style.fontSize = sizeIn.value + "px";
    }
    sizeIn.addEventListener("input", updateSizeLabel);
    updateSizeLabel();
    sizeWrap.appendChild(sizeVal);
    sizeWrap.appendChild(sizeIn);

    sliders.appendChild(speedWrap);
    sliders.appendChild(sizeWrap);

    var scrolling = false;
    var scrollPos = 0;
    var lastTs = performance.now();
    function step(now) {
      var dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      if (scrolling) {
        scrollPos += Number(speedIn.value || 48) * engineK() * dt;
        var maxScroll = Math.max(0, stageWrap.scrollHeight - stageWrap.clientHeight);
        if (scrollPos >= maxScroll) {
          scrollPos = maxScroll;
          scrolling = false;
          scrollBtn.textContent = "Scroll";
          status("Reached end of script");
        }
        stageWrap.scrollTop = scrollPos;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);

    scrollBtn.addEventListener("click", function () {
      scrolling = !scrolling;
      scrollPos = stageWrap.scrollTop;
      lastTs = performance.now();
      scrollBtn.textContent = scrolling ? "Pause" : "Scroll";
    });

    topBtn.addEventListener("click", function () {
      scrolling = false;
      scrollPos = 0;
      stageWrap.scrollTop = 0;
      scrollBtn.textContent = "Scroll";
    });

    var mirrored = false;
    mirrorBtn.addEventListener("click", function () {
      mirrored = !mirrored;
      prompterText.style.transform = mirrored ? "scaleX(-1)" : "none";
      mirrorBtn.textContent = mirrored ? "Mirror: ON" : "Mirror: OFF";
    });

    var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    var rec = null;
    var dictating = false;

    function stopDictation() {
      dictating = false;
      micBtn.textContent = "Dictate";
      liveLine.textContent = "";
      if (rec) { try { rec.stop(); } catch (_) {} }
    }

    micBtn.addEventListener("click", function () {
      if (dictating) {
        stopDictation();
        saveLocal(editor.value);
        return;
      }
      if (!SpeechRec) {
        status("Voice dictation requires Chrome/Edge speech support");
        return;
      }
      rec = new SpeechRec();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = navigator.language || "en";
      rec.onresult = function (ev) {
        var interim = "";
        var finalChunk = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var t = ev.results[i][0] ? ev.results[i][0].transcript : "";
          if (ev.results[i].isFinal) finalChunk += t;
          else interim += t;
        }
        if (finalChunk.trim()) {
          var sep = editor.value && !/\s$/.test(editor.value) ? " " : "";
          editor.value = editor.value + sep + finalChunk.trim();
          editor.dispatchEvent(new Event("input", { bubbles: true }));
          saveLocal(editor.value);
        }
        liveLine.textContent = interim ? ("Listening: " + interim) : "Listening...";
      };
      rec.onerror = function (ev) {
        status("Mic dictation error: " + (ev && ev.error ? ev.error : "unknown"));
        if (ev && (ev.error === "not-allowed" || ev.error === "service-not-allowed")) {
          stopDictation();
        }
      };
      rec.onend = function () {
        if (dictating) {
          try { rec.start(); } catch (_) { stopDictation(); }
        }
      };
      try {
        dictating = true;
        micBtn.textContent = "Stop Mic";
        liveLine.textContent = "Listening...";
        rec.start();
      } catch (err) {
        stopDictation();
        status("Mic start error: " + (err && err.message ? err.message : err));
      }
    });

    speakBtn.addEventListener("click", function () {
      if (!("speechSynthesis" in window)) {
        status("Speech read-aloud unavailable on this browser");
        return;
      }
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        speakBtn.textContent = "Speak";
        return;
      }
      var text = editor.value.trim();
      if (!text) { status("Nothing to read yet"); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.rate = Math.max(0.7, Math.min(1.5, engineK()));
      u.onend = function () { speakBtn.textContent = "Speak"; };
      u.onerror = function () { speakBtn.textContent = "Speak"; };
      speakBtn.textContent = "Stop Voice";
      window.speechSynthesis.speak(u);
    });

    saveBtn.addEventListener("click", function () {
      saveLocal(editor.value);
      if (window.c7SuiteBus && window.c7SuiteBus.sendHandoff) {
        window.c7SuiteBus.sendHandoff(editor.value);
      }
    });

    controls.appendChild(scrollBtn);
    controls.appendChild(topBtn);
    controls.appendChild(mirrorBtn);
    controls.appendChild(micBtn);
    controls.appendChild(speakBtn);
    controls.appendChild(saveBtn);

    panel.appendChild(title);
    panel.appendChild(editor);
    panel.appendChild(liveLine);
    panel.appendChild(controls);
    panel.appendChild(sliders);
    panel.appendChild(stageWrap);

    var nav = document.getElementById("c7SuiteNavBar");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(panel, nav.nextSibling);
    else document.body.insertBefore(panel, document.body.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mount, 160); });
  } else {
    setTimeout(mount, 160);
  }
})();
