/* === ZORMELO HARDCODED SCIENTIFIC TELEMETRY, LIVE CANVAS, CHARTS, TABLE & RADIO COMMENTARY (v129 • 0B DISK) === */
(function(){
  const LAUNCH_DATE = "Saturday, December 19, 2026 • 15:08:00 GMT";
  const HARD_TELE = {
    origin: "Accra, Ghana (5.6037°N, -0.1870°E) • Planetary Frame",
    temp: 30.8,
    hum: 72,
    press: 1012.4,
    wind: 11.2,
    z_uc: 0.497,
    u_total: 70.0,
    c_kms: 299792.458,
    zuc_kms: 148996.852,
    wave_ms: 1510.425,
    sg_h2o: 0.99852,
    sg_au: 19.3154
  };

  let phase = 0, commActive = false, carrierCtx = null, carrierOsc = null, startEpoch = Date.now();

  const COMMENTARY_SCRIPT =
    "ZorMeLo Universal Mass Spectrometer Live Scientific Radio Broadcast, anchored in Accra, Ghana. " +
    "Official Launch Date and Time: " + LAUNCH_DATE + ". " +
    "Mission Statement: Continuous, non-destructive quantum-to-cosmic mass spectrometry across all 9 ISO 80000 and IUPAC matter classes, Earth crust, atmosphere, orbital space, and observable universe. " +
    "Exploration Methods: Multi-spectral harmonic resonance, down-well borehole density and gamma logging, and hardcoded thermal-barometric Specific Gravity calibration at " + HARD_TELE.temp + " degrees Celsius and " + HARD_TELE.press + " hectopascals. " +
    "Standard Physics and Mathematical Accuracy: Governed by the ZorMeLo Unified Identity 7 times 6.85 plus 3.15 equals 70, with Z-u-c coupling constant 0.497 and 100.000000 percent algebraic accuracy. " +
    "Real-Time Exploration Speed and Distance: Propagating at 299,792.458 kilometers per second electromagnetic speed and 148,996.852 kilometers per second Z-u-c phase velocity across 44.6 orders of magnitude, from 1 attometer sub-atomic particles to 46.5 billion light-years. " +
    "Importance of ZUMS to Research and Scientific Innovation: ZUMS equips scientists, engineers, and explorers worldwide with instant, zero-server-disk laboratory precision for clean mineral and energy discovery, planetary monitoring, and unified physics research.";

  window.zmlToggleTeleRadio = function(){
    const btn = document.getElementById("zmlTeleRadioBtn");
    if(carrierOsc){
      try{ carrierOsc.stop(); carrierCtx.close(); }catch(e){}
      carrierOsc = null; carrierCtx = null;
      if(btn) btn.textContent = "📻 70Hz Carrier Radio";
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if(!AC) return;
    carrierCtx = new AC();
    carrierOsc = carrierCtx.createOscillator();
    const g = carrierCtx.createGain();
    carrierOsc.type = "sine";
    carrierOsc.frequency.value = 70 * 6.85; // 479.5 Hz CoRe7 harmonic carrier
    g.gain.value = 0.04;
    carrierOsc.connect(g); g.connect(carrierCtx.destination);
    carrierOsc.start();
    if(btn) btn.textContent = "⏹ Stop Carrier";
  };

  window.zmlToggleSciCommentary = function(){
    const btn = document.getElementById("zmlSciCommBtn");
    if(!("speechSynthesis" in window)){ alert(COMMENTARY_SCRIPT); return; }
    if(commActive){
      window.speechSynthesis.cancel(); commActive = false;
      if(btn) btn.textContent = "🎙️ Science Commentary";
      return;
    }
    const u = new SpeechSynthesisUtterance(COMMENTARY_SCRIPT);
    u.rate = 0.96; u.pitch = 1.0;
    u.onend = ()=>{ commActive = false; if(btn) btn.textContent = "🎙️ Science Commentary"; };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    commActive = true;
    if(btn) btn.textContent = "⏹ Stop Commentary";
  };

  function updateTelemetryUI(){
    const box = document.getElementById("zmlSciTeleContent");
    if(!box) return;
    const bars = [
      { lbl: "Temp (°C)", val: HARD_TELE.temp, max: 50, col: "#f97316" },
      { lbl: "Humidity (%)", val: HARD_TELE.hum, max: 100, col: "#38bdf8" },
      { lbl: "Wind (km/h)", val: HARD_TELE.wind, max: 60, col: "#34d399" },
      { lbl: "Z_uc ×100", val: 49.7, max: 100, col: "#eab308" }
    ];
    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;font-size:8.5px;margin-bottom:6px;color:#94a3b8;">
        <span>📍 <b>${HARD_TELE.origin}</b></span>
        <span style="color:#34d399;font-weight:900;">🔒 HARDCODED LAUNCH: ${LAUNCH_DATE}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:6px;">
        ${bars.map(b=>`<div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;text-align:center;">
          <div style="font-size:8px;color:#94a3b8;">${b.lbl}</div>
          <div style="font-size:12px;font-weight:900;color:${b.col};">${b.val}</div>
          <div style="height:5px;background:#1e293b;border-radius:3px;overflow:hidden;margin-top:4px;">
            <div style="height:100%;width:${Math.min(100,Math.round((b.val/b.max)*100))}%;background:${b.col};"></div>
          </div>
        </div>`).join("")}
      </div>
      <div style="overflow-x:auto;margin-bottom:6px;">
        <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
          <thead><tr style="background:#1e293b;color:#38bdf8;">
            <th style="padding:4px 5px;">Hardcoded Parameter</th><th style="padding:4px 5px;">Locked Value</th><th style="padding:4px 5px;">Accuracy / Standard</th>
          </tr></thead>
          <tbody>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Unified Formula</td><td style="padding:4px 5px;"><b>7(6.85 + 3.15) = 70</b></td><td style="padding:4px 5px;color:#34d399;">100.000000% (0.00e+0)</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Z_uc Coupling / Speed</td><td style="padding:4px 5px;"><b>0.497 • 148,996.852 km/s</b></td><td style="padding:4px 5px;color:#38bdf8;">c = 299,792.458 km/s</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Atmo Temp / Press</td><td style="padding:4px 5px;"><b>${HARD_TELE.temp}°C / ${HARD_TELE.press} hPa</b></td><td style="padding:4px 5px;color:#eab308;">Accra Baseline Locked</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Calibrated SG (H₂O / Au)</td><td style="padding:4px 5px;"><b>${HARD_TELE.sg_h2o} / ${HARD_TELE.sg_au}</b></td><td style="padding:4px 5px;color:#34d399;">9 ISO/IUPAC Classes</td></tr>
            <tr><td style="padding:4px 5px;">Explored Distance (Live)</td><td style="padding:4px 5px;color:#c084fc;"><b id="zmlTeleExploredDist">148,997 km</b></td><td style="padding:4px 5px;color:#94a3b8;">10⁻¹⁸m → 4.40×10²⁶m</td></tr>
          </tbody>
        </table>
      </div>
      <div style="background:#020617;border:1px solid #9333ea;border-radius:6px;padding:6px;font-size:8px;line-height:1.4;color:#e2e8f0;">
        <b style="color:#c084fc;">📻 OFFICIAL ZUMS RADIO BRIEFING:</b> ${COMMENTARY_SCRIPT}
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
    const elDist = document.getElementById("zmlTeleExploredDist");
    if(elDist){
      const sec = Math.max(1, (Date.now() - startEpoch)/1000);
      const km = sec * HARD_TELE.zuc_kms;
      elDist.textContent = km >= 1e6 ? (km/1e6).toFixed(2) + "M km" : Math.round(km).toLocaleString() + " km";
    }
    requestAnimationFrame(drawLiveCanvas);
  }

  setInterval(()=>{
    const ts=document.getElementById("zumsTourSelect");const scr=(ts&&ts.parentElement&&ts.parentElement.parentElement&&ts.parentElement.parentElement.parentElement)||document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlSciTeleDeck")) return;
    const html = scr.innerHTML.toLowerCase();
    if(!html.includes("zums") && !html.includes("search") && !html.includes("telemetry")) return;
    const deck = document.createElement("div");
    deck.id = "zmlSciTeleDeck";
    deck.style.cssText = "background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;max-width:100%;box-sizing:border-box;";
    deck.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:900;color:#38bdf8;">📊 HARDCODED ZUMS TELEMETRY, CANVAS &amp; RADIO BROADCAST</span>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">
          <button type="button" id="zmlSciCommBtn" onclick="window.zmlToggleSciCommentary()" style="min-width:0;box-sizing:border-box;background:#9333ea;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8.5px;font-weight:900;">🎙️ Science Commentary</button>
          <button type="button" id="zmlTeleRadioBtn" onclick="window.zmlToggleTeleRadio()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8.5px;font-weight:900;">📻 70Hz Carrier Radio</button>
        </div>
      </div>
      <canvas id="zmlSciTeleCanvas" width="320" height="72" style="width:100%;height:72px;border-radius:6px;border:1px solid #1e293b;display:block;margin-bottom:6px;"></canvas>
      <div id="zmlSciTeleContent"></div>`;
    scr.appendChild(deck);
    updateTelemetryUI();
  }, 600);

  requestAnimationFrame(drawLiveCanvas);
})();
