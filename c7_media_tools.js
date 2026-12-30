(function () {
  if (window._c7MediaToolsLoaded) return;
  window._c7MediaToolsLoaded = true;

  function status(msg) {
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(msg);
    }
  }

  function readWords() {
    var field = document.querySelector("#c7LyricsInput, textarea, input[type='text']");
    var raw = field ? String(field.value || "").trim() : "";
    return raw || "ZormeLo CoRe7";
  }

  function writeWords(txt) {
    var field = document.querySelector("#c7LyricsInput, textarea");
    if (field && typeof txt === "string") {
      field.value = txt;
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    status("Downloaded " + name);
  }

  function wrapLines(ctx, text, maxW) {
    var words = text.split(/\s+/);
    var lines = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? (cur + " " + words[i]) : words[i];
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function makeImagePng() {
    var k = (window.c7EngineConst && typeof window.c7EngineConst.massFromSg === "function")
      ? (window.c7EngineConst.massFromSg(1.0) / 1000.0)
      : 1.0;
    var w = Math.max(640, Math.min(1920, Math.round(1280 * k)));
    var h = Math.max(360, Math.min(1080, Math.round(720 * k)));
    var c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    var ctx = c.getContext("2d");
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#020617");
    g.addColorStop(1, "#0f172a");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, w - 64, h - 64);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "600 38px system-ui, sans-serif";
    var lines = wrapLines(ctx, readWords(), w - 140).slice(0, 10);
    var y = 130;
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], 70, y);
      y += 54;
    }
    c.toBlob(function (blob) {
      if (blob) downloadBlob(blob, "c7-image-" + Date.now() + ".png");
    }, "image/png");
  }

  function openReader() {
    var old = document.getElementById("c7ReaderOverlay");
    if (old) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      old.remove();
      return;
    }
    var txt = readWords();
    var ov = document.createElement("div");
    ov.id = "c7ReaderOverlay";
    ov.style.cssText = "box-sizing:border-box;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.96);color:#f8fafc;padding:20px;overflow:auto;font-family:system-ui,sans-serif;display:grid;gap:12px;align-content:start;";
    var top = document.createElement("div");
    top.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;";
    var speakBtn = document.createElement("button");
    speakBtn.type = "button";
    speakBtn.textContent = "Read Aloud";
    speakBtn.style.cssText = "min-height:44px;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#f8fafc;";
    speakBtn.addEventListener("click", function () {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(txt));
        status("Reading aloud");
      } else {
        status("Speech reader unavailable on this browser");
      }
    });
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Close";
    closeBtn.style.cssText = "min-height:44px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#f8fafc;";
    closeBtn.addEventListener("click", function () {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      ov.remove();
    });
    top.appendChild(speakBtn);
    top.appendChild(closeBtn);
    var pre = document.createElement("pre");
    pre.textContent = txt;
    pre.style.cssText = "white-space:pre-wrap;word-break:break-word;font-size:18px;line-height:1.65;margin:0;";
    ov.appendChild(top);
    ov.appendChild(pre);
    document.body.appendChild(ov);
  }

  async function scanFile(file) {
    if (!file) return;
    try {
      if (file.type.indexOf("image/") === 0 && "BarcodeDetector" in window) {
        var bmp = await createImageBitmap(file);
        var det = new window.BarcodeDetector();
        var codes = await det.detect(bmp);
        if (codes && codes.length && codes[0].rawValue) {
          writeWords(codes[0].rawValue);
          status("Scanned code: " + codes[0].rawValue.slice(0, 48));
          return;
        }
      }
      if (file.type.indexOf("text/") === 0 || /\.(txt|json|csv|md)$/i.test(file.name)) {
        var content = await file.text();
        writeWords(content);
        status("Loaded text from " + file.name + " (" + content.length + " chars)");
        return;
      }
      status("Selected " + file.name + " (no barcode detected)");
    } catch (err) {
      status("Scan error: " + (err && err.message ? err.message : err));
    }
  }

  window.c7MediaTools = {
    makeImagePng: makeImagePng,
    openReader: openReader,
    scanFile: scanFile
  };

  function onSoftwords() {
    return location.pathname.toLowerCase().indexOf("softwords") !== -1;
  }
  function ensureSoftwordsEditor() {
    if (!onSoftwords() || document.getElementById("c7LyricsInput")) return;
    var ta = document.createElement("textarea");
    ta.id = "c7LyricsInput";
    ta.rows = 6;
    ta.placeholder = "Write or paste words for TXT, ZIP, PPTX, Reader, Image PNG, or Zai Tr...";
    ta.style.cssText = "box-sizing:border-box;width:100%;margin:8px 0;padding:10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:15px;";
    var nav = document.getElementById("c7SuiteNavBar");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(ta, nav.nextSibling);
  }
  function mountRow() {
    if (!onSoftwords()) return;
    ensureSoftwordsEditor();
    var bar = document.getElementById("c7SuiteNavBar");
    if (!bar || document.getElementById("c7MediaToolsRow")) return;
    var row = document.createElement("div");
    row.id = "c7MediaToolsRow";
    row.style.cssText = "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;";

    var readB = document.createElement("button");
    readB.type = "button";
    readB.textContent = "Reader";
    readB.style.cssText = "box-sizing:border-box;min-height:44px;font-size:11px;color:#e2e8f0;background:#0f172a;border:1px solid #334155;border-radius:6px;";
    readB.addEventListener("click", openReader);

    var scanLbl = document.createElement("label");
    scanLbl.textContent = "Scan";
    scanLbl.style.cssText = "box-sizing:border-box;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#e2e8f0;background:#0f172a;border:1px solid #334155;border-radius:6px;cursor:pointer;";
    var scanIn = document.createElement("input");
    scanIn.type = "file";
    scanIn.accept = "image/*,text/*,.txt,.json,.csv,.md";
    scanIn.style.cssText = "display:none;";
    scanIn.addEventListener("change", function () {
      if (scanIn.files && scanIn.files[0]) scanFile(scanIn.files[0]);
      scanIn.value = "";
    });
    scanLbl.appendChild(scanIn);

    var imgB = document.createElement("button");
    imgB.type = "button";
    imgB.textContent = "Image PNG";
    imgB.style.cssText = "box-sizing:border-box;min-height:44px;font-size:11px;color:#e2e8f0;background:#0f172a;border:1px solid #334155;border-radius:6px;";
    imgB.addEventListener("click", makeImagePng);

    row.appendChild(readB);
    row.appendChild(scanLbl);
    row.appendChild(imgB);
    var statusEl = document.getElementById("c7SuiteStatusBar");
    if (statusEl) bar.insertBefore(row, statusEl);
    else bar.appendChild(row);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mountRow, 120); });
  } else {
    setTimeout(mountRow, 120);
  }
})();
