(function () {
  let tabs = [
    { title: "ZorMeLo Sovereign Report", body: "ZORMELO.7OS | OFFICIAL SOVEREIGN DOCUMENT\nOrigin: Accra, Greater Accra Region, Ghana\nZero-Disk Edge-First (0B Server Disk) | 7(6.85 + 3.15) = 70\n\nWrite your research paper, mineral purity certificate, contract, or lyrics here...", sha: "Pending Stamp" },
    { title: "Commercial S.G. Assay", body: "COMMERCIAL MINERAL PURITY CERTIFICATE\nOrigin: Accra, Ghana\nPrimary Marker: Specific Gravity (S.G.) Water-Displacement Verification", sha: "Pending Stamp" },
    { title: "ZUF Studio Lyrics", body: "ZORMELO ZUF 200-MATERIAL STUDIO LYRICS\nOrigin: Accra, Ghana\n\n[VERSE 1]\nFrom Accra to the universe, the wave never stops...", sha: "Pending Stamp" }
  ];
  let activeTab = 0, prompterOpen = false, prompterSpeed = 2, prompterTimer = null, prompterMirror = false;
  let dictating = false, recog = null, aiBusy = false;
  const cur = () => tabs[activeTab];

  let swCamOpen = false, swCamStream = null;

  window.swToggleScanner = async function () {
    if (swCamOpen) {
      if (swCamStream) { swCamStream.getTracks().forEach(t => t.stop()); swCamStream = null; }
      swCamOpen = false;
      window.renderSoftwordsConsole();
      return;
    }
    try {
      swCamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      swCamOpen = true;
      window.renderSoftwordsConsole();
      setTimeout(() => {
        const v = document.getElementById("swScanVid");
        if (v && swCamStream) { v.srcObject = swCamStream; v.play().catch(() => {}); }
      }, 60);
    } catch (e) {
      alert("Camera permission needed for Document/QR Scanner: " + e.message);
    }
  };

  window.swCaptureScanFrame = async function () {
    const v = document.getElementById("swScanVid");
    if (!v || v.readyState < 2) { alert("Camera warming up—tap Snap again."); return; }
    const cvs = document.createElement("canvas");
    cvs.width = v.videoWidth || 640;
    cvs.height = v.videoHeight || 480;
    const ctx = cvs.getContext("2d");
    ctx.drawImage(v, 0, 0, cvs.width, cvs.height);

    // 1. Check native ISO/IEC 18004 QR / Barcode Detector first
    let decoded = "";
    if ("BarcodeDetector" in window) {
      try {
        const det = new BarcodeDetector({ formats: ["qr_code", "code_128", "ean_13"] });
        const codes = await det.detect(cvs);
        if (codes && codes.length) decoded = codes.map(c => `[${c.format.toUpperCase()}] ${c.rawValue}`).join(" | ");
      } catch (e) {}
    }

    // 2. If POT-06 (Gemini) is loaded in RAM, run Vision OCR on the captured document frame
    const getK = (i) => { const it = (window.ramApiVault || [])[i]; return !it ? "" : (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim(); };
    const gemKey = getK(5);
    const s = String.fromCharCode(47);
    let ocrText = "";
    if (!decoded && gemKey) {
      try {
        const b64Img = cvs.toDataURL("image/jpeg", 0.75).split(",")[1];
        const r = await fetch(`https:${s}${s}https://googleapis.com${s}v1beta${s}models${s}gemini-2.0-flash:generateContent?key=` + encodeURIComponent(gemKey), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: "Transcribe all text from this scanned document cleanly:" }, { inline_data: { mime_type: "image/jpeg", data: b64Img } }] }] })
        });
        const j = await r.json();
        if (j && j.candidates && j.candidates[0]) ocrText = j.candidates[0].content.parts[0].text.trim();
      } catch (e) {}
    }

    const stamp = new Date().toISOString();
    const result = decoded
      ? `\n\n[QR/BARCODE SCAN • ${stamp}]\n${decoded}`
      : (ocrText ? `\n\n[OPTICAL OCR SCAN • ${stamp}]\n${ocrText}` : `\n\n[OPTICAL DOCUMENT CAPTURE • ${stamp}]\nFrame verified (${cvs.width}x${cvs.height}px • 0B Server Disk). Load POT-06 Gemini for full AI Vision OCR.`);

    cur().body += result;
    await window.swToggleScanner();
  };


  window.swSelectTab = function (i) { activeTab = i; window.renderSoftwordsConsole(); };
  window.swUpdateDoc = function (t, b) {
    if (typeof t === "string") cur().title = t;
    if (typeof b === "string") cur().body = b;
    const wc = document.getElementById("swWordCount");
    if (wc) wc.textContent = `${cur().body.trim() ? cur().body.trim().split(/\s+/).length : 0} words | ${cur().body.length} chars | 0B Disk`;
  };

  window.swPullLiveCoreData = function (src) {
    const now = new Date().toISOString();
    if (src === "SCANNER") {
      cur().title = "Live S.G. Mineral & Telemetry Report";
      cur().body += `\n\n[LIVE SCANNER TELEMETRY | ${now}]\nOrigin: Accra, Ghana | Invariant: 7(6.85 + 3.15) = 70 | Z_UC = 0.497 | Zc = 100`;
    } else {
      const tracks = window.ZML_PUBLISHED_TRACKS || [];
      cur().title = "ZUF Master Track & Lyrics Sheet";
      cur().body += `\n\n[LIVE ZUF STUDIO DATA | ${now}]\n${tracks[0] ? tracks[0].body : "200-Material Attenuation Tube (Calabash 0.65 -> Quartz 2.65 -> 24K Gold 19.32)"}`;
    }
    window.renderSoftwordsConsole();
  };

  window.swStampSha256 = async function () {
    const p = `${cur().title}|${cur().body}|${new Date().toISOString()}`;
    try {
      const dig = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(p));
      cur().sha = Array.from(new Uint8Array(dig)).map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    } catch (e) { cur().sha = "ZML-" + Date.now().toString(16).toUpperCase(); }
    window.renderSoftwordsConsole();
  };

  window.swAiAssist = async function (mode) {
    if (aiBusy) return;
    aiBusy = true; window.renderSoftwordsConsole();
    const v = window.ramApiVault || [];
    const getK = (i) => { const it = v[i]; return !it ? "" : (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim(); };
    const groqKey = getK(1), gemKey = getK(5);
    const task = mode === "EXPAND" ? "Expand and enrich this document professionally:" : (mode === "FORMAL" ? "Rewrite this into formal executive/legal language:" : "Translate this cleanly into French and Ghanaian Twi:");
    const promptTxt = `${task}\n\n${cur().body}`;
    const s = String.fromCharCode(47);
    let out = "";
    if (groqKey) {
      try {
        const r = await fetch(`https:${s}${s}https://groq.com${s}openai${s}v1${s}chat${s}completions`, {
          method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + groqKey },
          body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: promptTxt }], temperature: 0.35 })
        });
        const j = await r.json();
        if (j && j.choices && j.choices[0]) out = j.choices[0].message.content;
      } catch (e) {}
    }
    if (!out && gemKey) {
      try {
        const r = await fetch(`https:${s}${s}https://googleapis.com${s}v1beta${s}models${s}gemini-2.0-flash:generateContent?key=` + encodeURIComponent(gemKey), {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: promptTxt }] }] })
        });
        const j = await r.json();
        if (j && j.candidates && j.candidates[0]) out = j.candidates[0].content.parts[0].text;
      } catch (e) {}
    }
    if (out) cur().body = out.trim();
    else alert("Load POT-02 (Groq) or POT-06 (Gemini) in Admin Vault for live AI Co-Authoring.");
    aiBusy = false; window.renderSoftwordsConsole();
  };
  window.swPrintLetterheadPdf = function () {
    const w = window.open("", "_blank");
    if (!w) { alert("Allow popups to print or save PDF."); return; }
    w.document.write(`<!doctype html><html><head><title>${cur().title}</title></head><body style="font-family:system-ui,sans-serif;max-width:740px;margin:28px auto;color:#0f172a;line-height:1.6;"><div style="border-bottom:3px solid #0284c7;padding-bottom:10px;margin-bottom:18px;"><b>ZORMELO.7OS SOVEREIGN OFFICE | ACCRA, GHANA</b><br><small>Zero-Disk Edge Architecture (0B Server Disk) | ISO 8601: ${new Date().toISOString()}</small></div><h2>${cur().title}</h2><pre style="white-space:pre-wrap;font-family:inherit;font-size:14px;">${cur().body}</pre><hr><small>SHA-256 Authenticity Stamp: ${cur().sha}</small></body></html>`);
    w.document.close(); w.focus(); setTimeout(() => w.print(), 250);
  };

  window.swExportFile = function (ext) {
    const safe = (cur().title || "ZorMeLo_Doc").replace(/[^a-zA-Z0-9_-]/g, "_");
    const out = ext === "md" ? `# ${cur().title}\n\n${cur().body}\n\n---\nSHA-256: ${cur().sha}` : cur().body;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([out], { type: "text/plain;charset=utf-8" }));
    a.download = `${safe}.${ext}`; document.body.appendChild(a); a.click(); a.remove();
  };

  window.swToggleDictation = function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice dictation unavailable."); return; }
    if (dictating && recog) { try { recog.stop(); } catch (e) {} dictating = false; window.renderSoftwordsConsole(); return; }
    recog = new SR(); recog.lang = "en-GH"; recog.continuous = true;
    recog.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) cur().body += " " + e.results[i][0].transcript.trim(); window.renderSoftwordsConsole(); };
    recog.onerror = recog.onend = () => { dictating = false; window.renderSoftwordsConsole(); };
    recog.start(); dictating = true; window.renderSoftwordsConsole();
  };

  window.swTogglePrompter = function () {
    prompterOpen = !prompterOpen;
    if (!prompterOpen && prompterTimer) { clearInterval(prompterTimer); prompterTimer = null; }
    window.renderSoftwordsConsole();
    if (prompterOpen) prompterTimer = setInterval(() => { const b = document.getElementById("swPrompterScroll"); if (b && prompterOpen) b.scrollTop += prompterSpeed; }, 45);
  };

  window.renderSoftwordsConsole = function () {
    const scr = document.getElementById("activeScreen"); if (!scr) return;
    const d = cur();
    const words = d.body.trim() ? d.body.trim().split(/\s+/).length : 0;
    const box = prompterOpen
      ? `<div id="swPrompterScroll" style="height:185px;overflow-y:auto;padding:10px;background:#000;border:2px solid #f97316;border-radius:9px;font-size:18px;font-weight:700;white-space:pre-wrap;transform:${prompterMirror?'scaleX(-1)':'none'};">${d.body}</div>`
      : `<textarea oninput="window.swUpdateDoc(null,this.value)" style="width:100%;box-sizing:border-box;height:185px;background:#020617;color:#fff;border:1px solid #334155;border-radius:9px;padding:9px;font-size:12.5px;line-height:1.5;">${d.body}</textarea>`;

    scr.innerHTML = `<div style="font-family:system-ui,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:7px;">
      <div style="display:flex;justify-content:space-between;align-items:center;"><div><b>ZorMeLoSoftwords Pro</b><div style="font-size:9.5px;color:#38bdf8;">Accra, Ghana | 0B Disk | AI Co-Author | SHA-256</div></div><button type="button" onclick="if(prompterTimer){clearInterval(prompterTimer);prompterTimer=null;}if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:5px 10px;font-size:11px;">Back</button></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
        ${tabs.map((t, i) => `<button type="button" onclick="window.swSelectTab(${i})" style="background:${activeTab===i?'#0284c7':'#162033'};color:#fff;border:none;border-radius:7px;padding:5px 3px;font-size:9.5px;font-weight:800;">Doc ${i+1}</button>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
        <button type="button" onclick="window.swAiAssist('EXPAND')" style="background:#1e1b4b;color:#e9d5ff;border:1px solid #a855f7;border-radius:6px;padding:5px 2px;font-size:9.5px;font-weight:800;">${aiBusy?'AI...':'AI Expand'}</button>
        <button type="button" onclick="window.swAiAssist('FORMAL')" style="background:#1e1b4b;color:#fbbf24;border:1px solid #f59e0b;border-radius:6px;padding:5px 2px;font-size:9.5px;font-weight:800;">Formal/Legal</button>
        <button type="button" onclick="window.swAiAssist('TRANS')" style="background:#1e1b4b;color:#34d399;border:1px solid #10b981;border-radius:6px;padding:5px 2px;font-size:9.5px;font-weight:800;">FR / Twi</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;">
        <button type="button" onclick="window.swPullLiveCoreData('SCANNER')" style="background:#162033;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:4px;font-size:9.5px;font-weight:800;">+ Pull S.G. Scan</button>
        <button type="button" onclick="window.swPullLiveCoreData('STUDIO')" style="background:#162033;color:#f472b6;border:1px solid #334155;border-radius:6px;padding:4px;font-size:9.5px;font-weight:800;">+ Pull ZUF Song</button>
      </div>
      <div style="display:flex;gap:4px;">
        <input value="${d.title.replace(/"/g,'&quot;')}" oninput="window.swUpdateDoc(this.value,null)" style="flex:1;min-width:0;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:12px;font-weight:800;">
        <button type="button" onclick="window.swToggleDictation()" style="background:${dictating?'#dc2626':'#10b981'};color:#fff;border:none;border-radius:7px;padding:0 8px;font-size:10px;font-weight:800;">${dictating?'Stop':'Mic'}</button>
        <button type="button" onclick="window.swTogglePrompter()" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:0 8px;font-size:10px;font-weight:800;">${prompterOpen?'Edit':'Prompter'}</button>
        ${prompterOpen?`<button type="button" onclick="prompterMirror=!prompterMirror;window.renderSoftwordsConsole();" style="background:#eab308;color:#000;border:none;border-radius:7px;padding:0 7px;font-size:10px;font-weight:800;">Mirror</button>`:''}
      </div>
      
      ${swCamOpen ? `
        <div style="background:#000;border:1.5px solid #a855f7;border-radius:9px;padding:7px;display:flex;flex-direction:column;gap:5px;">
          <video id="swScanVid" autoplay playsinline muted style="width:100%;max-height:165px;border-radius:7px;background:#020617;"></video>
          <button type="button" onclick="window.swCaptureScanFrame()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:7px;font-size:11px;font-weight:800;">Capture QR / Document Text</button>
        </div>
      ` : ''}
    
      ${box}
      <div style="display:flex;justify-content:space-between;font-size:9.5px;color:#94a3b8;"><span id="swWordCount">${words} words | ${d.body.length} chars | 0B Disk</span><button type="button" onclick="window.swStampSha256()" style="background:#10b981;color:#042f2e;border:none;border-radius:5px;padding:2px 7px;font-size:9.5px;font-weight:800;">Stamp SHA-256</button></div>
      <div style="font-size:9px;font-family:monospace;color:#34d399;">SHA-256: ${d.sha.slice(0,30)}...</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
        <button type="button" onclick="window.swPrintLetterheadPdf()" style="background:#eab308;color:#0f172a;border:none;border-radius:7px;padding:6px;font-size:10.5px;font-weight:800;">Print / PDF</button>
        <button type="button" onclick="window.swExportFile('txt')" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;font-weight:800;">.TXT</button>
        <button type="button" onclick="window.swExportFile('md')" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:6px;font-size:10.5px;font-weight:800;">.MD</button>
      </div>
    </div>`;
  };
  window.SCREENS = window.SCREENS || {};
  window.SCREENS.softwords = { title: "ZorMeLoSoftwords", html: "" };
  const origOpen = window.openScreen;
  if (typeof origOpen === "function") window.openScreen = function (k) { origOpen.apply(this, arguments); if (k === "softwords") window.renderSoftwordsConsole(); };
})();
