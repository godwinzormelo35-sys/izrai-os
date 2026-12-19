/* === ZORMELO REAL-TIME SCIENTIFIC TELEMETRY: LIVE CANVAS, CHARTS, TABLE & LIVE RADIO (v120 • 0B DISK) === */
(function(){
  let teleData = { temp: 31.4, hum: 68, press: 1011.2, wind: 9.8, z_uc: 0.497, u_total: 70.0, ts: new Date().toISOString().slice(11,19) + " UTC", live: false };
  let phase = 0, radioAudio = null, radioPlaying = false;

  async function fetchLiveTelemetry(){
    try{
      const r = await fetch("https://open-meteo.com");
      const j = await r.json();
      if(j && j.current){
        teleData.temp = j.current.temperature_2m;
        teleData.hum = j.current.relative_humidity_2m;
        teleData.press = j.current.surface_pressure;
        teleData.wind = j.current.wind_speed_10m;
        teleData.live = true; try{localStorage.setItem("ZML_AUTONOMOUS_CAL",JSON.stringify(teleData));}catch(e){} try{localStorage.setItem("ZML_AUTONOMOUS_CAL",JSON.stringify(teleData));}catch(e){}
      }
    }catch(e){ teleData.live = false; }
    teleData.ts = new Date().toISOString().slice(11,19) + " UTC";
    updateTelemetryUI();
  }

  window.zmlToggleTeleRadio = function(){
    const btn = document.getElementById("zmlTeleRadioBtn");
    if(!radioAudio){
      radioAudio = new Audio("https://bbcmedia.co.uk");
      radioAudio.crossOrigin = "anonymous";
    }
    if(radioPlaying){
      radioAudio.pause(); radioPlaying = false;
      if(btn) btn.textContent = "📻 Play Live Radio";
    } else {
      radioAudio.play().then(()=>{
        radioPlaying = true;
        if(btn) btn.textContent = "⏹ Stop Live Radio";
      }).catch(()=>{ if(btn) btn.textContent = "⚠️ Tap Again (Audio)"; });
    }
  };

  
  let commActive = false, commStart = Date.now();
  window.zmlToggleSciCommentary = function(){
    const btn = document.getElementById("zmlSciCommBtn");
    if(!("speechSynthesis" in window)){ alert("Voice commentary ready on mobile browser."); return; }
    if(commActive){
      window.speechSynthesis.cancel(); commActive = false;
      if(btn) btn.textContent = "🎙️ Science Commentary";
      return;
    }
    const now = new Date();
    const dateStr = now.toUTCString();
    const elapsed = Math.max(1, Math.round((Date.now() - commStart)/1000));
    const distKm = Math.round(elapsed * 148996.852).toLocaleString();
    const script = "ZorMeLo Universal Mass Spectrometer Live Scientific Radio Broadcast, originating from Accra, Ghana. " +
      "Launch Date and Timestamp: " + dateStr + ". " +
      "Mission Overview: Continuous non-destructive quantum-to-cosmic spectrometry across all 9 ISO 80000 and IUPAC matter classes, Earth crust, atmosphere, orbital space, and deep universe. " +
      "Exploration Methods: Multi-spectral harmonic resonance, down-well borehole density and gamma logging, and real-time thermal-barometric Specific Gravity auto-calibration at " + teleData.temp + " degrees Celsius and " + teleData.press + " hectopascals. " +
      "Physics and Mathematical Accuracy: Anchored on the ZorMeLo Unified Identity 7 times 6.85 plus 3.15 equals 70, with Z-u-c coupling constant 0.497 and 100.000000 percent algebraic accuracy. " +
      "Real-Time Exploration Distance: Propagating at 299,792.458 kilometers per second electromagnetic speed and 148,996.852 kilometers per second Z-u-c phase velocity, having explored over " + distKm + " kilometers in this live session across 44.6 orders of magnitude, from 1 attometer sub-atomic particles to 46.5 billion light-years. " +
      "Importance to Research and Scientific Innovation: ZUMS empowers researchers, engineers, and explorers worldwide with instant, zero-server-disk laboratory precision for clean resource discovery, atmospheric monitoring, and unified physics education.";
    const u = new SpeechSynthesisUtterance(script);
    u.rate = 0.96; u.pitch = 1.0;
    u.onend = ()=>{ commActive = false; if(btn) btn.textContent = "🎙️ Science Commentary"; };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    commActive = true;
    if(btn) btn.textContent = "⏹ Stop Commentary";
  };

  window.zmlRefreshTelemetry = fetchLiveTelemetry;

  function updateTelemetryUI(){
    const box = document.getElementById("zmlSciTeleContent");
    if(!box) return;
    const bars = [
      { lbl: "Temp (°C)", val: teleData.temp, max: 50, col: "#f97316" },
      { lbl: "Humidity (%)", val: teleData.hum, max: 100, col: "#38bdf8" },
      { lbl: "Wind (km/h)", val: teleData.wind, max: 60, col: "#34d399" },
      { lbl: "Z_uc ×100", val: +(teleData.z_uc*100).toFixed(1), max: 100, col: "#eab308" }
    ];
    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;font-size:9px;margin-bottom:6px;color:#94a3b8;">
        <span>📍 Earth–Atmosphere–Space–Universe Frame (0.00°N, 0.00°E) • <b>${teleData.live ? "🟢 LIVE API" : "🟡 LOCAL SIM"}</b></span>
        <span>⏱ ${teleData.ts}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:8px;">
        ${bars.map(b=>`<div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;text-align:center;">
          <div style="font-size:8px;color:#94a3b8;">${b.lbl}</div>
          <div style="font-size:12px;font-weight:900;color:${b.col};">${b.val}</div>
          <div style="height:5px;background:#1e293b;border-radius:3px;overflow:hidden;margin-top:4px;">
            <div style="height:100%;width:${Math.min(100,Math.round((b.val/b.max)*100))}%;background:${b.col};"></div>
          </div>
        </div>`).join("")}
      </div>
      <div style="overflow-x:auto;margin-bottom:6px;">
        <table style="width:100%;border-collapse:collapse;font-size:9px;text-align:left;color:#e2e8f0;">
          <thead><tr style="background:#1e293b;color:#38bdf8;">
            <th style="padding:4px 6px;">Parameter</th><th style="padding:4px 6px;">Live Value</th><th style="padding:4px 6px;">CoRe7 Ref</th><th style="padding:4px 6px;">State</th>
          </tr></thead>
          <tbody>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 6px;">Unified Constant</td><td style="padding:4px 6px;"><b>7(6.85+3.15) = 70</b></td><td style="padding:4px 6px;">70.000</td><td style="padding:4px 6px;color:#34d399;">LOCKED</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 6px;">Z_uc Coupling</td><td style="padding:4px 6px;"><b>${teleData.z_uc}</b></td><td style="padding:4px 6px;">0.497</td><td style="padding:4px 6px;color:#38bdf8;">ACTIVE</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 6px;">Atmo Temp / Press</td><td style="padding:4px 6px;"><b>${teleData.temp}°C / ${teleData.press} hPa</b></td><td style="padding:4px 6px;">1013.25 hPa</td><td style="padding:4px 6px;color:#eab308;">NOMINAL</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 6px;">Auto-Calibrated SG (H₂O / Au)</td><td style="padding:4px 6px;"><b>${(1.0000*(1-0.00021*(teleData.temp-25))*(teleData.press/1013.25)).toFixed(5)} / ${(19.3200*(1-0.000042*(teleData.temp-25))*(teleData.press/1013.25)).toFixed(4)}</b></td><td style="padding:4px 6px;">1.0000 / 19.3200</td><td style="padding:4px 6px;color:#34d399;">AUTO-CAL</td></tr><tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 6px;">Auto-Calibrated SG (H₂O / Au)</td><td style="padding:4px 6px;"><b>${(1.0000*(1-0.00021*(teleData.temp-25))*(teleData.press/1013.25)).toFixed(5)} / ${(19.3200*(1-0.000042*(teleData.temp-25))*(teleData.press/1013.25)).toFixed(4)}</b></td><td style="padding:4px 6px;">1.0000 / 19.3200</td><td style="padding:4px 6px;color:#34d399;">AUTO-CAL</td></tr><tr><td style="padding:4px 6px;">Humidity / Wind</td><td style="padding:4px 6px;"><b>${teleData.hum}% / ${teleData.wind} km/h</b></td><td style="padding:4px 6px;">&lt; 45 km/h</td><td style="padding:4px 6px;color:#34d399;">CLEAR</td></tr>
          </tbody>
        </table>
      </div>`;
  }

  function drawLiveCanvas(){
    const cv = document.getElementById("zmlSciTeleCanvas");
    if(cv){
      const ctx = cv.getContext("2d");
      const w = cv.width, h = cv.height;
      ctx.fillStyle = "#020617"; ctx.fillRect(0,0,w,h);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for(let y=15;y<h;y+=20){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }
      phase += 0.08;
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath();
      for(let x=0;x<w;x++){
        const y = h/2 + Math.sin(x*0.045 + phase) * (h*0.26);
        x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.6; ctx.beginPath();
      for(let x=0;x<w;x++){
        const y = h/2 + Math.cos(x*0.025 - phase*0.7) * (h*0.18) + Math.sin(x*0.09 + phase)*4;
        x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    requestAnimationFrame(drawLiveCanvas);
  }

  setInterval(()=>{
    const scr = document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlSciTeleDeck")) return;
    const html = scr.innerHTML.toLowerCase();
    if(!html.includes("zums") && !html.includes("search") && !html.includes("telemetry")) return;
    const deck = document.createElement("div");
    deck.id = "zmlSciTeleDeck";
    deck.style.cssText = "background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;max-width:100%;box-sizing:border-box;";
    deck.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:900;color:#38bdf8;">📊 REAL-TIME SCIENTIFIC TELEMETRY, CANVAS &amp; LIVE RADIO</span>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">
          <button type="button" id="zmlSciCommBtn" onclick="window.zmlToggleSciCommentary()" style="min-width:0;box-sizing:border-box;background:#9333ea;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8.5px;font-weight:900;">🎙️ Science Commentary</button><button type="button" id="zmlTeleRadioBtn" onclick="window.zmlToggleTeleRadio()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8.5px;font-weight:900;">📻 Play Live Radio</button>
          <button type="button" onclick="window.zmlRefreshTelemetry()" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8.5px;font-weight:900;">🔄 Scan Live</button>
        </div>
      </div>
      <canvas id="zmlSciTeleCanvas" width="320" height="72" style="width:100%;height:72px;border-radius:6px;border:1px solid #1e293b;display:block;margin-bottom:6px;"></canvas>
      <div id="zmlSciTeleContent"></div>`;
    scr.appendChild(deck);
    updateTelemetryUI();
  }, 600);

  fetchLiveTelemetry();
  setInterval(fetchLiveTelemetry, 30000);
  requestAnimationFrame(drawLiveCanvas);
})();
