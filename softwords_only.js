/* === ZORMELO SOFTWORDS: ORDERED 3-TAB DOCS, LYRICS & TELEPROMPTER ($0 FREE • 0B DISK) === */
(function(){
  let docTitle = "Untitled Studio Lyrics / Document";
  let docBody  = "Write your song lyrics, sermon notes, speeches, or teleprompter script here...\n\nTip: Tap 'Send to Softwords' from ZorMeLo Search or ZUMS to import reports automatically.";
  let tpTimer = null, tpSpeed = 2, tpFont = 16, swTab = "DOCS";

  function syncToCache7(){
    if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.put){
      window.ZML_CACHE_ENGINE.put("PROFILE", "SOFTWORDS_ACTIVE_DOC", {title: docTitle, body: docBody}, 7);
    }
  }

  window.swUpdateDoc = function(title, body){
    if(title) docTitle = title;
    if(body)  docBody  = body;
    syncToCache7();
    const tEl = document.getElementById("zmlSwTitle");
    const bEl = document.getElementById("zmlSwEditor");
    if(tEl) tEl.value = docTitle;
    if(bEl) bEl.value = docBody;
  };

  window.zmlSwSetTab = function(tab){
    swTab = tab;
    const tpBar = document.getElementById("zmlSwTpBar");
    const lyrBar = document.getElementById("zmlSwLyrBar");
    const ed = document.getElementById("zmlSwEditor");
    if(tpBar)  tpBar.style.display  = (tab === "TP") ? "grid" : "none";
    if(lyrBar) lyrBar.style.display = (tab === "LYRICS") ? "grid" : "none";
    if(ed){
      ed.style.fontSize = (tab === "TP") ? `${tpFont + 6}px` : "14px";
      ed.style.textAlign = (tab === "TP") ? "center" : "left";
      ed.placeholder = tab === "LYRICS" ? "[Verse 1]\nWrite your lyrics here...\n\n[Chorus]\n..." : "Write your document or teleprompter script...";
    }
    document.querySelectorAll("#zmlSwTabs button").forEach(b=>{
      const on = b.dataset.t === tab;
      b.style.background = on ? "#0284c7" : "#0f172a";
      b.style.color = on ? "#fff" : "#94a3b8";
      b.style.borderColor = on ? "#38bdf8" : "#334155";
    });
  };

  window.zmlSwTeleprompter = function(btn){
    const box = document.getElementById("zmlSwEditor");
    if(!box) return;
    if(tpTimer){ clearInterval(tpTimer); tpTimer = null; btn.textContent = "▶ Start Scroll"; btn.style.background = "#0284c7"; return; }
    btn.textContent = "⏹ Stop Scroll"; btn.style.background = "#dc2626";
    tpTimer = setInterval(()=>{ box.scrollTop += tpSpeed; }, 45);
  };

  window.zmlSwExport = function(ext){
    const title = (document.getElementById("zmlSwTitle")?.value || "zormelo_doc").replace(/[^a-z0-9_-]/gi,"_");
    const text  = document.getElementById("zmlSwEditor")?.value || "";
    const content = ext === "html" ? `<html><body style="font-family:sans-serif;padding:20px;"><h1>${title}</h1><pre style="white-space:pre-wrap;font-size:15px;">${text}</pre></body></html>` : text;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], {type: ext==="html"?"text/html":"text/plain"}));
    a.download = `${title}.${ext}`; a.click();
  };

  window.renderSoftwordsConsole = function(){
    const saved = window.ZML_CACHE_ENGINE?.get?.("SOFTWORDS_ACTIVE_DOC");
    if(saved && saved.body){ docTitle = saved.title || docTitle; docBody = saved.body; }
    const scr = document.getElementById("activeScreen");
    if(!scr) return;
    scr.style.display = "block";
    scr.innerHTML = `
      <div style="padding:11px;background:#090d16;border:1.5px solid #38bdf8;border-radius:12px;color:#f8fafc;font-family:sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
          <div style="font-size:12.5px;font-weight:900;color:#38bdf8;">📝 ZORMELO SOFTWORDS • STAGE 7 • 0B DISK</div>
          <button type="button" onclick="if(window.goHome)goHome();else document.getElementById('activeScreen').style.display='none';" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 10px;font-size:10px;font-weight:800;">◀ Back</button>
        </div>
        <div id="zmlSwTabs" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:7px;">
          <button type="button" data-t="DOCS" onclick="window.zmlSwSetTab('DOCS')" style="padding:7px 2px;border-radius:7px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:9.5px;font-weight:900;">📄 DOCS</button>
          <button type="button" data-t="LYRICS" onclick="window.zmlSwSetTab('LYRICS')" style="padding:7px 2px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#94a3b8;font-size:9.5px;font-weight:900;">🎤 LYRICS</button>
          <button type="button" data-t="TP" onclick="window.zmlSwSetTab('TP')" style="padding:7px 2px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#94a3b8;font-size:9.5px;font-weight:900;">📺 TELEPROMPTER</button>
        </div>
        <input id="zmlSwTitle" type="text" value="${docTitle.replace(/"/g,'&quot;')}" placeholder="Document or Song Title..." style="width:100%;box-sizing:border-box;margin-bottom:6px;padding:8px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#fbbf24;font-weight:800;font-size:12px;">
        <div id="zmlSwLyrBar" style="display:none;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:6px;">
          <button type="button" onclick="const e=document.getElementById('zmlSwEditor');e.value+='\n\n[VERSE]\n';e.oninput();" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px;font-size:9px;font-weight:800;">+ [VERSE]</button>
          <button type="button" onclick="const e=document.getElementById('zmlSwEditor');e.value+='\n\n[CHORUS]\n';e.oninput();" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:5px;font-size:9px;font-weight:800;">+ [CHORUS]</button>
          <button type="button" onclick="if(window.openScreen)openScreen('tube');" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:5px;font-size:9px;font-weight:900;">🎹 Open Studio</button>
        </div>
        <div id="zmlSwTpBar" style="display:none;grid-template-columns:1.3fr 1fr 1fr;gap:4px;margin-bottom:6px;">
          <button type="button" onclick="window.zmlSwTeleprompter(this)" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9.5px;font-weight:900;">▶ Start Scroll</button>
          <button type="button" onclick="tpSpeed=tpSpeed>=4?1:tpSpeed+1;this.textContent='Speed: '+tpSpeed+'x';" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9px;font-weight:800;">Speed: 2x</button>
          <button type="button" onclick="tpFont=tpFont>=24?14:tpFont+2;document.getElementById('zmlSwEditor').style.fontSize=(tpFont+6)+'px';" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9px;font-weight:800;">Text A+</button>
        </div>
        <textarea id="zmlSwEditor" rows="10" style="width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #334155;background:#020617;color:#f8fafc;font-size:14px;line-height:1.55;resize:vertical;">${docBody}</textarea>
        <div id="zmlSwStats" style="font-size:9.5px;color:#34d399;margin:4px 0 7px;">Words: ${docBody.trim().split(/\s+/).length} • Stage 7 Auto-Saved • 0B Server Disk</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
          <button type="button" onclick="if(window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(document.getElementById('zmlSwEditor').value));}" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:9px;font-weight:900;">🔊 Read</button>
          <button type="button" onclick="window.zmlSwExport('txt')" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:7px 2px;font-size:9px;font-weight:800;">⬇ .TXT</button>
          <button type="button" onclick="window.zmlSwExport('html')" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:7px 2px;font-size:9px;font-weight:800;">⬇ .HTML</button>
          <button type="button" onclick="if(window.speechSynthesis)speechSynthesis.cancel();document.getElementById('zmlSwEditor').value='';docBody='';syncToCache7();" style="background:#7f1d1d;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:9px;font-weight:800;">Clear</button>
        </div>
      </div>
    `;
    const ed = document.getElementById("zmlSwEditor");
    ed.oninput = ()=>{
      docBody = ed.value;
      syncToCache7();
      const w = docBody.trim() ? docBody.trim().split(/\s+/).length : 0;
      document.getElementById("zmlSwStats").textContent = `Words: ${w} • Stage 7 Auto-Saved • 0B Server Disk`;
    };
    document.getElementById("zmlSwTitle").oninput = e=>{ docTitle = e.target.value; syncToCache7(); };
    window.zmlSwSetTab(swTab);
  };

  const origOpen = window.openScreen;
  window.openScreen = function(id){
    if(origOpen) origOpen(id);
    if(id === "softwords") window.renderSoftwordsConsole();
  };
})();
setInterval(()=>{const b=document.getElementById("homeSoftwordsBar"),a=document.getElementById("activeScreen");if(b)b.style.display=(a&&a.style.display==="block")?"none":"block";},300);

/* === AUTO-MOUNT ZORMELO SOFTWORDS BAR ON HOME SCREEN ONLY (0B DISK) === */
setInterval(()=>{
  const a=document.getElementById("activeScreen"),h=document.getElementById("homeScreen");
  const subOpen=a&&getComputedStyle(a).display!=="none"&&a.innerHTML.trim().length>20;
  let b=document.getElementById("homeSoftwordsBar");
  if(!b && h){
    b=document.createElement("button"); b.id="homeSoftwordsBar"; b.type="button";
    b.innerHTML="📝 <b>ZorMeLoSoftwords</b> (Docs, Lyrics &amp; Teleprompter) • <span style='color:#34d399;'>$0 FREE</span>";
    b.style.cssText="width:100%;margin-top:8px;padding:11px;border-radius:11px;background:linear-gradient(90deg,#0f172a,#1e293b);color:#f8fafc;border:1.5px solid #38bdf8;font-size:11px;font-weight:800;text-align:center;display:block;";
    b.onclick=function(){ if(typeof openScreen==="function") openScreen("softwords"); };
    h.appendChild(b);
  }
  if(b) b.style.display=subOpen?"none":"block";
}, 350);
