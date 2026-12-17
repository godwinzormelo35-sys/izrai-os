(function () {
  let docTitle = "ZorMeLo Sovereign Report";
  let docBody = "ZORMELO.7OS | OFFICIAL SOVEREIGN DOCUMENT\nOrigin: Accra, Greater Accra Region, Ghana\nZero-Disk Edge-First (0B Server Disk) | 7(6.85 + 3.15) = 70\n\nWrite your research paper, mineral purity certificate, contract, or lyrics here...";
  let prompterOpen = false, prompterSpeed = 2, prompterTimer = null, prompterMirror = false;
  let dictating = false, recog = null, lastSha256 = "Pending Stamp";

  window.swUpdateDoc = function (t, b) {
    if (typeof t === "string") docTitle = t;
    if (typeof b === "string") docBody = b;
    const wc = document.getElementById("swWordCount");
    if (wc) wc.textContent = `${docBody.trim() ? docBody.trim().split(/\s+/).length : 0} words | ${docBody.length} chars | 0B Disk`;
  };

  window.swImportTemplate = function (k) {
    const now = new Date().toISOString();
    if (k === "MINING") { docTitle = "Commercial S.G. Mineral Purity Certificate"; docBody = `ZORMELO COMMERCIAL ASSAY CERTIFICATE\nISO 8601: ${now}\nOrigin: Accra, Ghana\nVerified S.G.: 19.32 (24K Gold) / 2.65 (Quartz)\nLicense: $1,000 USD (ISO 4217)`; }
    else if (k === "LYRICS") { docTitle = "ZUF 200-Material Lyrics Sheet"; docBody = `ZORMELO ZUF ATTENUATION STUDIO LYRICS\nISO 8601: ${now}\nWaveguide: Calabash (0.65) -> Quartz (2.65) -> Gold (19.32)\n\n[VERSE 1]\nFrom Accra, Ghana to the universe...`; }
    else { docTitle = "ISO 4217 Escrow Agreement"; docBody = `ZORMELO DIRECT ESCROW CONTRACT\nISO 8601: ${now}\nCurrency: ISO 4217 (GHS / USD / EUR)\nVerified via SHA-256 & Zero-Disk Edge Privacy.`; }
    window.renderSoftwordsConsole();
  };

  window.swStampSha256 = async function () {
    const p = `${docTitle}|${docBody}|${new Date().toISOString()}`;
    try {
      const dig = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(p));
      lastSha256 = Array.from(new Uint8Array(dig)).map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    } catch (e) { lastSha256 = "ZML-" + Date.now().toString(16).toUpperCase(); }
    window.renderSoftwordsConsole();
  };

  window.swExportFile = function (ext) {
    const safe = (docTitle || "ZorMeLo_Doc").replace(/[^a-zA-Z0-9_-]/g, "_");
    const out = ext === "md" ? `# ${docTitle}\n\n${docBody}\n\nSHA-256: ${lastSha256}` : docBody;
    const url = URL.createObjectURL(new Blob([out], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = `${safe}.${ext}`;
    document.body.appendChild(a); a.click(); a.remove();
  };
  window.swToggleDictation = function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice dictation unavailable."); return; }
    if (dictating && recog) { try { recog.stop(); } catch (e) {} dictating = false; window.renderSoftwordsConsole(); return; }
    recog = new SR(); recog.lang = "en-GH"; recog.continuous = true;
    recog.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) docBody += " " + e.results[i][0].transcript.trim(); window.renderSoftwordsConsole(); };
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
    const words = docBody.trim() ? docBody.trim().split(/\s+/).length : 0;
    const box = prompterOpen
      ? `<div id="swPrompterScroll" style="height:185px;overflow-y:auto;padding:10px;background:#000;border:2px solid #f97316;border-radius:9px;font-size:18px;font-weight:700;white-space:pre-wrap;transform:${prompterMirror?'scaleX(-1)':'none'};">${docBody}</div>`
      : `<textarea oninput="window.swUpdateDoc(null,this.value)" style="width:100%;box-sizing:border-box;height:195px;background:#020617;color:#fff;border:1px solid #334155;border-radius:9px;padding:9px;font-size:12.5px;">${docBody}</textarea>`;
    scr.innerHTML = `<div style="font-family:system-ui,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:7px;">
      <div style="display:flex;justify-content:space-between;align-items:center;"><div><b>ZorMeLoSoftwords</b><div style="font-size:9.5px;color:#38bdf8;">Zero-Disk (0B) | ISO 639 en-GH | SHA-256</div></div><button type="button" onclick="if(prompterTimer){clearInterval(prompterTimer);prompterTimer=null;}if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:5px 10px;font-size:11px;">Back</button></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
        <button type="button" onclick="window.swImportTemplate('MINING')" style="background:#162033;color:#fbbf24;border:1px solid #f59e0b;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">S.G. Assay</button>
        <button type="button" onclick="window.swImportTemplate('LYRICS')" style="background:#162033;color:#e9d5ff;border:1px solid #a855f7;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">ZUF Lyrics</button>
        <button type="button" onclick="window.swImportTemplate('CONTRACT')" style="background:#162033;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">Contract</button>
      </div>
      <div style="display:flex;gap:4px;">
        <input value="${docTitle.replace(/"/g,'&quot;')}" oninput="window.swUpdateDoc(this.value,null)" style="flex:1;min-width:0;background:#020617;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:12px;font-weight:800;">
        <button type="button" onclick="window.swToggleDictation()" style="background:${dictating?'#dc2626':'#10b981'};color:#fff;border:none;border-radius:7px;padding:0 8px;font-size:10px;font-weight:800;">${dictating?'Stop':'Mic'}</button>
        <button type="button" onclick="window.swTogglePrompter()" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:0 8px;font-size:10px;font-weight:800;">${prompterOpen?'Edit':'Prompter'}</button>
        ${prompterOpen?`<button type="button" onclick="prompterMirror=!prompterMirror;window.renderSoftwordsConsole();" style="background:#eab308;color:#000;border:none;border-radius:7px;padding:0 7px;font-size:10px;font-weight:800;">Mirror</button>`:''}
      </div>
      ${box}
      <div style="display:flex;justify-content:space-between;font-size:9.5px;color:#94a3b8;"><span id="swWordCount">${words} words | ${docBody.length} chars | 0B Disk</span><button type="button" onclick="window.swStampSha256()" style="background:#10b981;color:#042f2e;border:none;border-radius:5px;padding:2px 7px;font-size:9.5px;font-weight:800;">Stamp SHA-256</button></div>
      <div style="font-size:9px;font-family:monospace;color:#34d399;">SHA-256: ${lastSha256.slice(0,30)}...</div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;">
        <button type="button" onclick="window.swExportFile('txt')" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;font-weight:800;">Download .TXT</button>
        <button type="button" onclick="window.swExportFile('md')" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:6px;font-size:10.5px;font-weight:800;">Download .MD</button>
      </div>
    </div>`;
  };
  window.SCREENS = window.SCREENS || {};
  window.SCREENS.softwords = { title: "ZorMeLoSoftwords", html: "" };
  const origOpen = window.openScreen;
  if (typeof origOpen === "function") window.openScreen = function (k) { origOpen.apply(this, arguments); if (k === "softwords") window.renderSoftwordsConsole(); };
})();
