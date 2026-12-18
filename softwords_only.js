/* === ZORMELO SOFTWORDS: DOCS, LYRICS & TELEPROMPTER ($0 FREE • 0B DISK) === */
(function(){
  let docTitle = "Untitled Studio Lyrics / Document";
  let docBody = "Write your song lyrics, sermon notes, speeches, or teleprompter script here...\n\nTip: Tap 'Send to Softwords' from ZorMeLo Search to import 10-point reports automatically.";
  let tpTimer = null, tpSpeed = 2;

  window.swUpdateDoc = function(title, body){
    if(title) docTitle = title;
    if(body) docBody = body;
    const tEl = document.getElementById("zmlSwTitle");
    const bEl = document.getElementById("zmlSwEditor");
    if(tEl) tEl.value = docTitle;
    if(bEl) bEl.value = docBody;
  };

  window.zmlSwTeleprompter = function(btn){
    const box = document.getElementById("zmlSwEditor");
    if(!box) return;
    if(tpTimer){
      clearInterval(tpTimer); tpTimer = null;
      btn.textContent = "▶ Start Teleprompter"; btn.style.background = "#0284c7";
      return;
    }
    btn.textContent = "⏹ Stop Teleprompter"; btn.style.background = "#dc2626";
    tpTimer = setInterval(()=>{ box.scrollTop += tpSpeed; }, 45);
  };

  window.zmlSwExport = function(ext){
    const title = (document.getElementById("zmlSwTitle")?.value || "zormelo_doc").replace(/[^a-z0-9_-]/gi,"_");
    const text = document.getElementById("zmlSwEditor")?.value || "";
    const content = ext === "html" ? `<html><body><h1>${title}</h1><pre style="font-family:sans-serif;white-space:pre-wrap">${text}</pre></body></html>` : text;
    const blob = new Blob([content], {type: ext==="html"?"text/html":"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `${title}.${ext}`; a.click();
  };

  window.renderSoftwordsConsole = function(){
    const scr = document.getElementById("activeScreen");
    if(!scr) return;
    scr.style.display = "block";
    scr.innerHTML = `
      <div style="padding:12px;background:#090d16;border:1.5px solid #38bdf8;border-radius:12px;color:#f8fafc;font-family:sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="font-size:13px;font-weight:900;color:#38bdf8;">📝 ZORMELO SOFTWORDS • $0 FREE</div>
          <button type="button" onclick="if(window.goHome)goHome();else document.getElementById('activeScreen').style.display='none';" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 10px;font-size:10px;font-weight:800;">◀ Back</button>
        </div>
        <input id="zmlSwTitle" type="text" value="${docTitle.replace(/"/g,'&quot;')}" placeholder="Document or Song Title..." style="width:100%;box-sizing:border-box;margin-bottom:6px;padding:8px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#fbbf24;font-weight:800;font-size:12px;">
        <textarea id="zmlSwEditor" rows="11" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #334155;background:#020617;color:#f8fafc;font-size:14px;line-height:1.55;resize:vertical;">${docBody}</textarea>
        <div id="zmlSwStats" style="font-size:10px;color:#94a3b8;margin:4px 0 8px;">Words: ${docBody.trim().split(/\s+/).length} • 0B Server Disk</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px;">
          <button type="button" onclick="window.zmlSwTeleprompter(this)" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:8px;font-weight:900;font-size:10.5px;">▶ Start Teleprompter</button>
          <button type="button" onclick="if(window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(document.getElementById('zmlSwEditor').value));}" style="background:#059669;color:#fff;border:none;border-radius:7px;padding:8px;font-weight:900;font-size:10.5px;">🔊 Read Aloud</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;">
          <button type="button" onclick="window.zmlSwExport('txt')" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">⬇ Save .TXT</button>
          <button type="button" onclick="window.zmlSwExport('html')" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">⬇ Save .HTML</button>
          <button type="button" onclick="document.getElementById('zmlSwEditor').value='';docBody='';" style="background:#7f1d1d;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">Clear</button>
        </div>
      </div>
    `;
    const ed = document.getElementById("zmlSwEditor");
    ed.oninput = ()=>{
      docBody = ed.value;
      const w = docBody.trim() ? docBody.trim().split(/\s+/).length : 0;
      document.getElementById("zmlSwStats").textContent = `Words: ${w} • Characters: ${docBody.length} • 0B Server Disk`;
    };
    document.getElementById("zmlSwTitle").oninput = e=>{ docTitle = e.target.value; };
  };

  // Hook openScreen('softwords') automatically if called directly
  const origOpen = window.openScreen;
  window.openScreen = function(id){
    if(origOpen) origOpen(id);
    if(id === "softwords") window.renderSoftwordsConsole();
  };
})();
