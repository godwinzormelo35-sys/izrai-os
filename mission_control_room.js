/* === ZUMS UNIVERSAL MISSION CONTROL ROOM: TELEMETRY, LIVE CANVAS, CHARTS, SENTINELS, DISCOVERIES & RADIO (v130 • 0B DISK) === */
(function(){
  const LAUNCH_STAMP = "Saturday, December 19, 2026 • 15:08:00 GMT • Accra, Ghana";
  const SENTINELS = [
    { id: "W-01", name: "Seismic & Tectonic Crust", metric: "1,510.43 m/s P-Wave", level: "NOMINAL", col: "#34d399" },
    { id: "W-02", name: "Volcanic Thermal & Ash Plume", metric: "0.02 K Anomaly", level: "CLEAR", col: "#34d399" },
    { id: "W-03", name: "Oceanic Tsunami Buoy Array", metric: "1012.4 hPa Sea-Level", level: "STABLE", col: "#34d399" },
    { id: "W-04", name: "Tropospheric Cyclone Vortex", metric: "11.2 km/h Vector", level: "WATCH", col: "#eab308" },
    { id: "W-05", name: "Solar CME & Geomagnetic Kp", metric: "Kp 2.3 • Z_uc 0.497", level: "ACTIVE", col: "#38bdf8" },
    { id: "W-06", name: "Near-Earth Orbital NEO Radar", metric: "384,400 km Lunar Gate", level: "TRACKING", col: "#38bdf8" },
    { id: "W-07", name: "Stratospheric Ozone & GHG", metric: "298 DU • 50 km Layer", level: "NOMINAL", col: "#34d399" },
    { id: "W-08", name: "Ionospheric RF & GNSS Lock", metric: "24 Sats • -124 dBm", level: "LOCKED", col: "#34d399" },
    { id: "W-09", name: "Volta & Global Hydro-Basin", metric: "SG 0.99852 @ 30.8°C", level: "OPTIMAL", col: "#34d399" },
    { id: "W-10", name: "Deep-Space Gamma & Cosmic Ray", metric: "44.6 Orders • 46.5 Bly", level: "SCANNING", col: "#c084fc" }
  ];

  const DISCOVERIES = [
    { code: "ZUMS-D01", title: "Volta / Birimian Auriferous Quartz", cls: "Minerals (SG 3.42–19.32)", depth: "320 m Borehole", val: "$185.00 / ton (₵2,923)" },
    { code: "ZUMS-D02", title: "Voltaian Basin Light Crude Reservoir", cls: "Hydrocarbons (SG 0.84)", depth: "2,450 m Wireline", val: "$76.50 / bbl (₵1,209)" },
    { code: "ZUMS-D03", title: "Ewoyaa Lithium Pegmatite (SC6)", cls: "Elements / Compounds (SG 3.15)", depth: "210 m Core + LIBS", val: "$920.00 / ton (₵14,536)" },
    { code: "ZUMS-D04", title: "Unified Harmonic Resonance Lock", cls: "Quantum–Cosmic (7(6.85+3.15)=70)", depth: "10⁻¹⁸ m → 4.40×10²⁶ m", val: "100.000000% Accuracy" }
  ];

  
  const TOUR_ROOMS = [
    { id: "TR-01", city: "Accra, Ghana (Flagship HQ)", wing: "West Africa Command", focus: "ZUMS Launch Hub, 0B Server Disk & Volta/Birimian Exploration", guide: "Welcome to Tour Room 1 in Accra, Ghana—the global launch headquarters of ZUMS and CoRe7 OS, operating on 0B Server Disk with 100 percent unified accuracy." },
    { id: "TR-02", city: "Geneva, Switzerland (Quantum Hall)", wing: "European Particle Wing", focus: "Sub-Atomic 10⁻¹⁸m–10⁻¹²m & Z_uc = 0.497 Wave Spectrometry", guide: "Welcome to Tour Room 2 in Geneva, Switzerland, showcasing sub-atomic proton and electron wave resolution down to 1 attometer under Z-u-c 0.497." },
    { id: "TR-03", city: "Washington, USA (Metrology Wing)", wing: "North America Standards", focus: "7(6.85+3.15)=70 Identity & Thermal-Barometric SG Calibration", guide: "Welcome to Tour Room 3 in Washington, demonstrating 100.000000 percent algebraic accuracy and real-time thermal-barometric Specific Gravity calibration." },
    { id: "TR-04", city: "Tokyo, Japan (Deep-Space Dome)", wing: "Asia-Pacific Orbital Wing", focus: "Cislunar, 1 AU & 46.5 Billion Light-Year Cosmic Telemetry", guide: "Welcome to Tour Room 4 in Tokyo, tracking electromagnetic propagation at 299,792.458 kilometers per second across 44.6 orders of cosmic magnitude." },
    { id: "TR-05", city: "Nairobi & Johannesburg (Earth Dome)", wing: "Pan-African Resources", focus: "$/ton & $/barrel Down-Well Feasibility + W-01..W-10 Sentinels", guide: "Welcome to Tour Room 5 in Nairobi and Johannesburg, displaying real-time down-well mineral and hydrocarbon feasibility alongside all 10 global early-warning sentinels." },
    { id: "TR-06", city: "Global Acoustic Auditorium", wing: "Universal Music & Culture", focus: "1,000 Sequential Material Tubes & 5-Calabash Harmonic Ring", guide: "Welcome to Tour Room 6, the Universal Physics Music Auditorium featuring 1,000 sequential material tubes from Brass to Platinum and 200 custom keys." }
  ];
  let activeTourIdx = 0;
  window.zmlSelectTourRoom = function(idx, speak){
    activeTourIdx = +idx;
    const tr = TOUR_ROOMS[activeTourIdx] || TOUR_ROOMS[0];
    const box = document.getElementById("zmlActiveTourDetail");
    if(box){
      box.innerHTML = "<div style=\"font-size:9.5px;font-weight:900;color:#eab308;\">🌍 ACTIVE TOUR PAVILION: " + tr.id + " — " + tr.city + " (" + tr.wing + ")</div>" +
        "<div style=\"font-size:8.5px;color:#e2e8f0;margin-top:3px;\"><b>Exhibition Focus:</b> " + tr.focus + "</div>" +
        "<div style=\"font-size:8px;color:#38bdf8;margin-top:3px;font-style:italic;\">🎙️ \"" + tr.guide + "\"</div>";
    }
    if(speak && ("speechSynthesis" in window)){
      const u = new SpeechSynthesisUtterance(tr.guide);
      u.rate = 0.96; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    }
  };
  window.zmlBroadcastTourVisit = function(){
    const tr = TOUR_ROOMS[activeTourIdx] || TOUR_ROOMS[0];
    if(typeof window.zmlBroadcastCrossCore === "function"){
      window.zmlBroadcastCrossCore("POST", "🌍 ZUMS International Tour Check-In: " + tr.city, tr.focus + " • 7(6.85+3.15)=70 • 0B Disk");
    }
    alert("✅ Checked into " + tr.city + " (" + tr.id + ") & broadcast live across CoRe7!");
  };

  let roomPhase = 0, roomStart = Date.now(), roomOpen = false;

  window.zmlOpenMissionRoom = function(){
    if(localStorage.getItem("ZML_MISSION_ROOM_LOCKED")==="1"){const pk=prompt("🔒 Mission Control Room is currently in VIP Lock Mode. Enter Sovereign Passkey:");if(pk!=="ZML70GH"){alert("Access Denied: Invalid Passkey.");return;}}
    let overlay = document.getElementById("zmlMissionRoomModal");
    if(overlay){ overlay.style.display = "block"; roomOpen = true; return; }
    overlay = document.createElement("div");
    overlay.id = "zmlMissionRoomModal";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:#030712;color:#f8fafc;overflow-y:auto;overflow-x:hidden;padding:10px;font-family:sans-serif;box-sizing:border-box;max-width:100vw;";

    const bars = [
      { lbl: "Unified ID", val: "70.00", pct: 100, col: "#eab308" },
      { lbl: "Z_uc Lock", val: "0.497", pct: 49.7, col: "#38bdf8" },
      { lbl: "Accra Temp", val: "30.8°C", pct: 62, col: "#f97316" },
      { lbl: "Pressure", val: "1012 hPa", pct: 84, col: "#34d399" },
      { lbl: "P-Wave", val: "1510 m/s", pct: 76, col: "#c084fc" },
      { lbl: "Span", val: "44.6 Ord", pct: 95, col: "#ec4899" }
    ];

    overlay.innerHTML = `
      <div style="max-width:960px;margin:0 auto;box-sizing:border-box;">
        <!-- ROOM HEADER -->
        <div style="background:#0f172a;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin-bottom:8px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;">
            <div>
              <div style="font-size:12px;font-weight:900;color:#38bdf8;">🏛️ ZUMS UNIVERSAL MISSION CONTROL STATION • FREE ENTRANCE • FREE ENTRANCE</div>
              <div style="font-size:8.5px;color:#94a3b8;">Launch: <b style="color:#34d399;">${LAUNCH_STAMP}</b> • <b>0B Server Disk</b></div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <button type="button" onclick="if(window.zmlToggleSciCommentary)window.zmlToggleSciCommentary()" style="min-width:0;box-sizing:border-box;background:#9333ea;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:8.5px;font-weight:900;">🎙️ Radio Commentary</button>
              <button type="button" onclick="if(window.zmlToggleTeleRadio)window.zmlToggleTeleRadio()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:8.5px;font-weight:900;">📻 479.5Hz Carrier</button>
              <button type="button" onclick="document.getElementById('zmlMissionRoomModal').style.display='none'" style="min-width:0;box-sizing:border-box;background:#dc2626;color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:8.5px;font-weight:900;">✕ Exit Room</button>
            </div>
          </div>
        </div>

        <!-- BAY 1: DUAL LIVE CANVAS (OSCILLOSCOPE + WHOLE-UNIVERSE RADAR) -->
        <div style="background:#090d16;border:1px solid #334155;border-radius:10px;padding:8px;margin-bottom:8px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;font-size:9px;font-weight:900;color:#eab308;margin-bottom:5px;">
            <span>📡 BAY 1: LIVE HARMONIC OSCILLOSCOPE &amp; WHOLE-UNIVERSE RADAR (10⁻¹⁸m → 4.40×10²⁶m)</span>
            <span id="zmlRoomDistTicker" style="color:#34d399;">Explored: 148,997 km</span>
          </div>
          <canvas id="zmlMissionRoomCanvas" width="640" height="130" style="width:100%;height:130px;background:#020617;border:1px solid #1e293b;border-radius:7px;display:block;"></canvas>
        </div>

        <!-- BAY 2: MULTI-CHANNEL TELEMETRY GRAPHS -->
        <div style="background:#090d16;border:1px solid #334155;border-radius:10px;padding:8px;margin-bottom:8px;">
          <div style="font-size:9px;font-weight:900;color:#38bdf8;margin-bottom:6px;">📊 BAY 2: REAL-TIME TELEMETRY &amp; UNIFIED CONSTANT GRAPHS (7(6.85 + 3.15) = 70)</div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
            ${bars.map(b=>`<div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:6px;">
              <div style="display:flex;justify-content:space-between;font-size:8px;color:#94a3b8;"><span>${b.lbl}</span><b style="color:${b.col};">${b.val}</b></div>
              <div style="height:7px;background:#1e293b;border-radius:4px;overflow:hidden;margin-top:4px;">
                <div style="height:100%;width:${b.pct}%;background:${b.col};"></div>
              </div>
            </div>`).join("")}
          </div>
        </div>

        <!-- BAY 3: ALL 10 GLOBAL EARLY-WARNING SENTINELS TABLE -->
        <div style="background:#090d16;border:1px solid #334155;border-radius:10px;padding:8px;margin-bottom:8px;">
          <div style="font-size:9px;font-weight:900;color:#f97316;margin-bottom:5px;">🚨 BAY 3: GLOBAL &amp; COSMIC EARLY-WARNING SENTINELS (W-01 TO W-10)</div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
              <thead><tr style="background:#1e293b;color:#38bdf8;">
                <th style="padding:4px 5px;">ID</th><th style="padding:4px 5px;">Sentinel Domain</th><th style="padding:4px 5px;">Live Reading</th><th style="padding:4px 5px;">Alert State</th>
              </tr></thead>
              <tbody>
                ${SENTINELS.map(s=>`<tr style="border-bottom:1px solid #1e293b;">
                  <td style="padding:4px 5px;font-weight:900;color:#eab308;">${s.id}</td>
                  <td style="padding:4px 5px;"><b>${s.name}</b></td>
                  <td style="padding:4px 5px;color:#94a3b8;">${s.metric}</td>
                  <td style="padding:4px 5px;font-weight:900;color:${s.col};">● ${s.level}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- BAY 4: NEW DISCOVERIES & DOWN-WELL FEASIBILITY TABLE -->
        <div style="background:#090d16;border:1px solid #334155;border-radius:10px;padding:8px;margin-bottom:8px;">
          <div style="font-size:9px;font-weight:900;color:#34d399;margin-bottom:5px;">🔬 BAY 4: NEW DISCOVERIES, 9 ISO/IUPAC CLASSES &amp; FEASIBILITY LEDGER</div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
              <thead><tr style="background:#1e293b;color:#eab308;">
                <th style="padding:4px 5px;">Code</th><th style="padding:4px 5px;">Discovery / System</th><th style="padding:4px 5px;">Class &amp; SG</th><th style="padding:4px 5px;">Method / Scale</th><th style="padding:4px 5px;">Valuation / Accuracy</th>
              </tr></thead>
              <tbody>
                ${DISCOVERIES.map(d=>`<tr style="border-bottom:1px solid #1e293b;">
                  <td style="padding:4px 5px;font-weight:900;color:#38bdf8;">${d.code}</td>
                  <td style="padding:4px 5px;"><b>${d.title}</b></td>
                  <td style="padding:4px 5px;color:#94a3b8;">${d.cls}</td>
                  <td style="padding:4px 5px;color:#e2e8f0;">${d.depth}</td>
                  <td style="padding:4px 5px;font-weight:900;color:#34d399;">${d.val}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- BAY 5: INTERNATIONAL TOUR & GLOBAL EXHIBITION ROOMS -->
        <div style="background:#090d16;border:1.5px solid #eab308;border-radius:10px;padding:8px;margin-bottom:8px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;">
            <span style="font-size:9px;font-weight:900;color:#eab308;">🌍 BAY 5: REAL INTERNATIONAL TOUR &amp; RESEARCH EXHIBITION ROOMS</span>
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              <button type="button" onclick="window.zmlSelectTourRoom(activeTourIdx,true)" style="min-width:0;box-sizing:border-box;background:#9333ea;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8px;font-weight:900;">🎙️ Audio Tour Guide</button>
              <button type="button" onclick="window.zmlBroadcastTourVisit()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8px;font-weight:900;">🎫 Check In &amp; Share</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:6px;">
            ${TOUR_ROOMS.map((t,i)=>`<button type="button" onclick="window.zmlSelectTourRoom(${i},true)" style="min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px 4px;font-size:8px;font-weight:800;text-align:left;">🌐 ${t.id}: ${t.city.split("(")[0].trim()}</button>`).join("")}
          </div>
          <div id="zmlActiveTourDetail" style="background:#020617;border:1px solid #38bdf8;border-radius:6px;padding:6px;margin-bottom:6px;">
            <div style="font-size:9.5px;font-weight:900;color:#eab308;">🌍 ACTIVE TOUR PAVILION: TR-01 — Accra, Ghana (Flagship HQ)</div>
            <div style="font-size:8.5px;color:#e2e8f0;margin-top:3px;"><b>Exhibition Focus:</b> ZUMS Launch Hub, 0B Server Disk &amp; Volta/Birimian Exploration</div>
            <div style="font-size:8px;color:#38bdf8;margin-top:3px;font-style:italic;">🎙️ "Welcome to Tour Room 1 in Accra, Ghana—the global launch headquarters of ZUMS and CoRe7 OS, operating on 0B Server Disk with 100 percent unified accuracy."</div>
          </div>
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:8px;text-align:left;color:#e2e8f0;">
              <thead><tr style="background:#1e293b;color:#38bdf8;">
                <th style="padding:3px 5px;">Room</th><th style="padding:3px 5px;">International Hub</th><th style="padding:3px 5px;">Wing</th><th style="padding:3px 5px;">Exhibition Domain</th>
              </tr></thead>
              <tbody>
                ${TOUR_ROOMS.map(t=>`<tr style="border-bottom:1px solid #1e293b;">
                  <td style="padding:3px 5px;font-weight:900;color:#eab308;">${t.id}</td>
                  <td style="padding:3px 5px;"><b>${t.city}</b></td>
                  <td style="padding:3px 5px;color:#94a3b8;">${t.wing}</td>
                  <td style="padding:3px 5px;color:#34d399;">${t.focus}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>

      </div>`;
    document.body.appendChild(overlay);
    roomOpen = true;
  };

  function animateMissionRoom(){
    const cv = document.getElementById("zmlMissionRoomCanvas");
    if(cv && cv.offsetParent !== null){
      const ctx = cv.getContext("2d");
      const w = cv.width, h = cv.height;
      ctx.fillStyle = "#020617"; ctx.fillRect(0,0,w,h);
      roomPhase += 0.05;

      // Left half: Dual Harmonic Oscilloscope (6.85 Hz + 3.15 Hz = 70)
      const midX = w * 0.52;
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(midX, 0); ctx.lineTo(midX, h); ctx.stroke();

      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath();
      for(let x=8; x<midX-8; x++){
        const y = h/2 + Math.sin(x*0.04 + roomPhase) * 32;
        x===8 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();

      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.6; ctx.beginPath();
      for(let x=8; x<midX-8; x++){
        const y = h/2 + Math.cos(x*0.022 - roomPhase*0.7) * 22 + Math.sin(x*0.08 + roomPhase)*5;
        x===8 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();

      ctx.fillStyle = "#f8fafc"; ctx.font = "10px sans-serif";
      ctx.fillText("WAVE CHANNEL: 7(6.85 + 3.15) = 70 • Z_uc = 0.497", 12, 14);

      // Right half: Concentric Earth -> Atmosphere -> Space -> Universe Radar
      const cx = midX + (w - midX)*0.5, cy = h*0.54;
      [
        { r: 14, col: "#34d399" },
        { r: 26, col: "#38bdf8" },
        { r: 38, col: "#eab308" },
        { r: 50, col: "#c084fc" }
      ].forEach(s=>{
        ctx.strokeStyle = s.col; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cx, cy, s.r, 0, Math.PI*2); ctx.stroke();
      });
      const sx = cx + Math.cos(roomPhase*0.6)*38, sy = cy + Math.sin(roomPhase*0.6)*38;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI*2); ctx.fill();
      ctx.fillText("COSMIC RADAR: EARTH → ATMO → SPACE → UNIVERSE", midX + 12, 14);

      const ticker = document.getElementById("zmlRoomDistTicker");
      if(ticker){
        const sec = Math.max(1, (Date.now() - roomStart)/1000);
        const km = sec * 148996.852;
        ticker.textContent = "Explored: " + (km >= 1e6 ? (km/1e6).toFixed(2) + "M km" : Math.round(km).toLocaleString() + " km") + " (100.000000% Acc)";
      }
    }
    
  setInterval(()=>{
    if(!document.getElementById("zmlGlobalMissionFloat")){
      const fl=document.createElement("div");
      fl.id="zmlGlobalMissionFloat";
      fl.style.cssText="position:fixed;bottom:8px;left:8px;right:8px;z-index:9998;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;background:rgba(3,7,18,0.94);border:1.5px solid #38bdf8;border-radius:10px;padding:6px;box-sizing:border-box;max-width:100%;";
      fl.innerHTML="<button type=\"button\" onclick=\"window.zmlOpenMissionRoom()\" style=\"min-width:0;box-sizing:border-box;background:linear-gradient(90deg,#0284c7,#7e22ce);color:#fff;border:none;border-radius:7px;padding:7px 6px;font-size:9.5px;font-weight:900;\">🏛️ Mission Room ($0)</button><button type=\"button\" onclick=\"if(window.zmlToggleSciCommentary)window.zmlToggleSciCommentary()\" style=\"min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:7px;padding:7px 6px;font-size:9.5px;font-weight:900;\">🎙️ Radio Commentary</button>";
      document.body.appendChild(fl);
    }
  }, 500);

  requestAnimationFrame(animateMissionRoom);
  }

  // Inject prominent "Open Mission Control Room" launcher button into ZUMS & Search screens
  setInterval(()=>{
    const ts=document.getElementById("zumsTourSelect");const card=ts&&ts.parentElement&&ts.parentElement.parentElement;const scr=(card&&card.parentElement)||document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlLaunchMissionRoomBtn")) return;
    const html = scr.innerHTML.toLowerCase();
    if(!html.includes("zums") && !html.includes("search")) return;
    const bar = document.createElement("div");
    bar.style.cssText = "padding:6px 8px 0 8px;max-width:100%;box-sizing:border-box;";
    bar.innerHTML = `<button type="button" id="zmlLaunchMissionRoomBtn" onclick="window.zmlOpenMissionRoom()" style="width:100%;min-width:0;box-sizing:border-box;background:linear-gradient(90deg,#0284c7,#7e22ce);color:#fff;border:1.5px solid #38bdf8;border-radius:8px;padding:9px;font-size:10.5px;font-weight:900;letter-spacing:0.3px;">🏛️ ENTER ZUMS UNIVERSAL MISSION CONTROL ROOM (FREE ENTRANCE • $0) (ALL TELEMETRY, SENTINELS, DISCOVERIES &amp; RADIO)</button>`;
    if(card){card.parentElement.insertBefore(bar,card);}else{scr.insertBefore(bar,scr.firstChild);}
  }, 500);

  requestAnimationFrame(animateMissionRoom);
})();
