(function () {
  if (window._c7SuiteCoreLoaded) return;
  window._c7SuiteCoreLoaded = true;

  var HANDOFF_KEY = "c7_suite_handoff_v1";
  var MASK_KEY = "c7_ring_1000_mask_v1";
  var LYR_KEY = "c7_layers_per_tube_v1";
  var VOL_KEY = "c7_master_vol_v1";
  var AMP_KEY = "c7_cal_rattle_amp_v1";
  var chan = ("BroadcastChannel" in window) ? new BroadcastChannel("c7_suite_bus_v1") : null;

  function isRootPage() {
    return location.pathname.indexOf("/screens/") === -1;
  }

  function hrefFor(target) {
    if (target === "index.html") return isRootPage() ? "./index.html" : "../index.html";
    return isRootPage() ? ("./screens/" + target) : ("./" + target);
  }

  function setStatus(msg) {
    var el = document.getElementById("c7SuiteStatusBar");
    if (el) el.textContent = String(msg || "Ready");
  }

  async function sha256Hex(text) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      var bytes = new Uint8Array(buf);
      var out = "";
      for (var i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, "0");
      return out;
    }
    return "unavailable";
  }

  function readDraftText() {
    var field = document.querySelector("#c7LyricsInput, textarea, input[type='text']");
    return field ? String(field.value || "") : "";
  }

  function writeDraftText(text) {
    var field = document.querySelector("#c7LyricsInput, textarea");
    if (field && typeof text === "string") {
      field.value = text;
      field.dispatchEvent(new Event("input", { bubbles: true }));
      return true;
    }
    return false;
  }

  function sendHandoff(text) {
    var payload = {
      text: typeof text === "string" ? text : readDraftText(),
      from: location.pathname.split("/").pop() || "index.html",
      ts: Date.now()
    };
    try { localStorage.setItem(HANDOFF_KEY, JSON.stringify(payload)); } catch (_) {}
    if (chan) { try { chan.postMessage(payload); } catch (_) {} }
    setStatus("Handoff saved (" + payload.text.length + " chars)");
    return payload;
  }

  function loadHandoff() {
    try {
      var raw = localStorage.getItem(HANDOFF_KEY);
      if (!raw) { setStatus("No handoff queued yet"); return null; }
      var data = JSON.parse(raw);
      if (data && typeof data.text === "string") {
        writeDraftText(data.text);
        setStatus("Loaded handoff from " + (data.from || "suite"));
      }
      return data;
    } catch (err) {
      setStatus("Handoff read error: " + (err && err.message ? err.message : err));
      return null;
    }
  }

  async function exportBundle() {
    try {
      var fxEl = document.getElementById("c7Fx2000Num");
      var body = {
        format: "c7-suite-bundle-v1",
        exportedAt: new Date().toISOString(),
        mask1000: localStorage.getItem(MASK_KEY) || "1".repeat(1000),
        layersPerTube: Number(localStorage.getItem(LYR_KEY) || 200),
        masterVolPct: Number(localStorage.getItem(VOL_KEY) || 65),
        calRattleAmpPct: Number(localStorage.getItem(AMP_KEY) || 100),
        fxPresetId: fxEl ? Math.max(1, Math.min(2000, Number(fxEl.value) || 1)) : 1,
        text: readDraftText()
      };
      var canonical = JSON.stringify(body);
      var digest = await sha256Hex(canonical);
      var full = JSON.stringify({ sha256: digest, payload: body }, null, 2);
      var blob = new Blob([full], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "c7-bundle-" + digest.slice(0, 8) + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      setStatus("Exported bundle SHA-256 " + digest.slice(0, 12));
    } catch (err) {
      setStatus("Export error: " + (err && err.message ? err.message : err));
    }
  }

  async function importBundleFile(file) {
    try {
      if (!file) return;
      var parsed = JSON.parse(await file.text());
      var body = parsed && parsed.payload ? parsed.payload : parsed;
      if (!body || typeof body !== "object") throw new Error("Invalid bundle");
      var check = await sha256Hex(JSON.stringify(body));
      if (parsed.sha256 && parsed.sha256 !== "unavailable" && check !== parsed.sha256) {
        setStatus("Bundle hash mismatch");
        return;
      }
      if (typeof body.mask1000 === "string" && body.mask1000.length === 1000 && !/[^01]/.test(body.mask1000)) {
        localStorage.setItem(MASK_KEY, body.mask1000);
      }
      if ([20, 50, 100, 200].indexOf(Number(body.layersPerTube)) !== -1) {
        localStorage.setItem(LYR_KEY, String(body.layersPerTube));
      }
      if (!isNaN(Number(body.masterVolPct))) {
        localStorage.setItem(VOL_KEY, String(Math.max(0, Math.min(100, Math.round(Number(body.masterVolPct))))));
      }
      if (!isNaN(Number(body.calRattleAmpPct))) {
        localStorage.setItem(AMP_KEY, String(Math.max(0, Math.min(200, Math.round(Number(body.calRattleAmpPct))))));
      }
      var fxEl = document.getElementById("c7Fx2000Num");
      if (fxEl && !isNaN(Number(body.fxPresetId))) {
        fxEl.value = String(Math.max(1, Math.min(2000, Math.round(Number(body.fxPresetId)))));
        fxEl.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (typeof body.text === "string") writeDraftText(body.text);
      setStatus("Bundle imported (" + check.slice(0, 12) + ")");
    } catch (err) {
      setStatus("Import error: " + (err && err.message ? err.message : err));
    }
  }

  var activeRec = null;
  var activeRaf = 0;
  function toggleBakedRecording(btn) {
    if (activeRec && activeRec.state === "recording") {
      activeRec.stop();
      return;
    }
    var vids = document.querySelectorAll("video");
    var mainVid = null;
    for (var i = 0; i < vids.length; i++) {
      if (vids[i].id !== "c7StereoPreview") { mainVid = vids[i]; break; }
    }
    if (!mainVid || typeof HTMLCanvasElement.prototype.captureStream !== "function" || typeof MediaRecorder === "undefined") {
      setStatus("Baked canvas recording unavailable on this browser");
      return;
    }
    var comp = document.createElement("canvas");
    var w = Math.max(320, mainVid.videoWidth || mainVid.clientWidth || 640);
    var h = Math.max(180, mainVid.videoHeight || mainVid.clientHeight || 360);
    comp.width = w;
    comp.height = h;
    var ctx = comp.getContext("2d");
    var fxCanvas = document.getElementById("c7WeatherCanvas");
    function drawFrame() {
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, w, h);
      try { if (mainVid.readyState >= 2) ctx.drawImage(mainVid, 0, 0, w, h); } catch (_) {}
      try { if (fxCanvas && fxCanvas.width > 0 && fxCanvas.height > 0) ctx.drawImage(fxCanvas, 0, 0, w, h); } catch (_) {}
      activeRaf = requestAnimationFrame(drawFrame);
    }
    drawFrame();
    var stream = comp.captureStream(30);
    if (window._zmlEnsembleDest && window._zmlEnsembleDest.stream) {
      window._zmlEnsembleDest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
    }
    var chunks = [];
    var rec = new MediaRecorder(stream);
    activeRec = rec;
    rec.ondataavailable = function (ev) { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
    rec.onstop = function () {
      cancelAnimationFrame(activeRaf);
      stream.getTracks().forEach(function (t) { t.stop(); });
      if (btn) btn.textContent = "Rec FX";
      if (!chunks.length) { setStatus("No recorded frames captured"); return; }
      var blob = new Blob(chunks, { type: chunks[0].type || "video/webm" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "c7-baked-fx-" + Date.now() + ".webm";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      setStatus("Saved baked FX video (" + Math.round(blob.size / 1024) + " KB)");
    };
    rec.start(250);
    if (btn) btn.textContent = "Stop FX";
    setStatus("Recording baked video + FX overlay");
  }

  window.c7SuiteBus = {
    sendHandoff: sendHandoff,
    loadHandoff: loadHandoff,
    exportBundle: exportBundle,
    importBundleFile: importBundleFile,
    toggleBakedRecording: toggleBakedRecording,
    setStatus: setStatus
  };

  if (chan) {
    chan.onmessage = function (ev) {
      if (ev && ev.data && typeof ev.data.text === "string") {
        setStatus("Incoming handoff (" + ev.data.text.length + " chars)");
      }
    };
  }

  window.addEventListener("error", function (ev) {
    if (ev && ev.message) setStatus("Runtime: " + ev.message);
  });
  window.addEventListener("unhandledrejection", function (ev) {
    var reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : "Rejected task";
    setStatus("Async: " + reason);
  });

  function mountBar() {
    if (!document.body || document.getElementById("c7SuiteNavBar")) return;
    var wrap = document.createElement("header");
    wrap.id = "c7SuiteNavBar";
    wrap.style.cssText = "box-sizing:border-box;width:100%;max-width:100%;padding:8px;background:#020617;color:#e2e8f0;border-bottom:1px solid #334155;font-family:system-ui,sans-serif;display:grid;gap:6px;";

    var nav = document.createElement("nav");
    nav.style.cssText = "display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;";
    [
      ["Home", "index.html"],
      ["Studio", "studio.html"],
      ["Softwords", "softwords.html"],
      ["Telenog.", "telenographer.html"],
      ["Scanner", "scanner.html"]
    ].forEach(function (item) {
      var a = document.createElement("a");
      a.href = hrefFor(item[1]);
      a.textContent = item[0];
      a.style.cssText = "box-sizing:border-box;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:#f8fafc;background:#0f172a;border:1px solid #334155;border-radius:6px;text-decoration:none;padding:0 2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
      nav.appendChild(a);
    });

    var tools = document.createElement("div");
    tools.style.cssText = "display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;";
    function mkBtn(label, fn) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = "box-sizing:border-box;min-height:44px;font-size:11px;color:#e2e8f0;background:#1e293b;border:1px solid #475569;border-radius:6px;padding:0 2px;";
      b.addEventListener("click", fn);
      return b;
    }
    tools.appendChild(mkBtn("Send", function () { sendHandoff(); }));
    tools.appendChild(mkBtn("Load", function () { loadHandoff(); }));
    tools.appendChild(mkBtn("Export", function () { exportBundle(); }));

    var impLabel = document.createElement("label");
    impLabel.textContent = "Import";
    impLabel.style.cssText = "box-sizing:border-box;min-height:44px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#e2e8f0;background:#1e293b;border:1px solid #475569;border-radius:6px;cursor:pointer;";
    var impInput = document.createElement("input");
    impInput.type = "file";
    impInput.accept = "application/json,.json";
    impInput.style.cssText = "display:none;";
    impInput.addEventListener("change", function () {
      if (impInput.files && impInput.files[0]) importBundleFile(impInput.files[0]);
      impInput.value = "";
    });
    impLabel.appendChild(impInput);
    tools.appendChild(impLabel);

    var recBtn = mkBtn("Rec FX", function () { toggleBakedRecording(recBtn); });
    recBtn.id = "c7BakedRecBtn";
    tools.appendChild(recBtn);

    var status = document.createElement("div");
    status.id = "c7SuiteStatusBar";
    status.textContent = "Suite ready";
    status.style.cssText = "font-size:11px;color:#93c5fd;min-height:18px;line-height:1.3;word-break:break-word;";

    wrap.appendChild(nav);
    if (!isRootPage()) {
      wrap.appendChild(tools);
      wrap.appendChild(status);
    }
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBar);
  } else {
    mountBar();
  }
})();
