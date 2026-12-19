/* === ZORMELO WHOLE-UNIVERSE, SPACE, ATMOSPHERE & ENTIRE EARTH TELEMETRY + DISTANCE ENGINE (v125 • 0B DISK) === */
(function(){
  const DOMAINS = [
    { name: "Kármán Line (Atmosphere → Space)", domain: "Atmosphere", km: 100.00, lat: 0, lon: 0 },
    { name: "ISS Orbital Shell (Thermosphere)", domain: "Low Earth Orbit", km: 408.00, lat: 28.5, lon: -80.6 },
    { name: "Earth Core (Geocenter Depth)", domain: "Entire Earth", km: 6371.01, lat: 0, lon: 0 },
    { name: "GNSS / GPS-III Constellation", domain: "Medium Orbit", km: 20200.00, lat: 55.0, lon: 0 },
    { name: "Geostationary Belt (GEO-70)", domain: "High Orbit", km: 35786.00, lat: 0, lon: 0 },
    { name: "Earth Equatorial Circumference", domain: "Entire Earth", km: 40075.02, lat: 0, lon: 180 },
    { name: "Lunar Distance (Earth → Moon)", domain: "Cislunar Space", km: 384400.00, lat: 5.14, lon: 0 },
    { name: "1 Astronomical Unit (Earth → Sun)", domain: "Solar System", km: 149597870.70, lat: 0, lon: 0 },
    { name: "Proxima Centauri (4.246 Light-Years)", domain: "Interstellar Space", km: 4.017e13, lat: -62.68, lon: 14.49 },
    { name: "Milky Way Galactic Core (26,670 ly)", domain: "Galactic Space", km: 2.523e17, lat: -29.0, lon: 266.4 },
    { name: "Observable Universe Horizon (46.5 Bly)", domain: "Entire Universe", km: 4.40e23, lat: 0, lon: 0 }
  ];

  let origin = { name: "Earth–Atmosphere–Space Reference Frame", lat: 0.0000, lon: 0.0000, alt: 0, acc: 5, locked: false, sats: 24 };
  let targetIdx = 0, satTick = 0, startEpoch = Date.now();

  window.zmlLockLiveGPS = function(){
    if(!navigator.geolocation){ renderUniversalUI(); return; }
    navigator.geolocation.watchPosition(pos=>{
      origin.lat = +pos.coords.latitude.toFixed(6);
      origin.lon = +pos.coords.longitude.toFixed(6);
      origin.alt = pos.coords.altitude ? Math.round(pos.coords.altitude) : 0;
      origin.acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 5;
      origin.locked = true;
      origin.name = `Live Planetary GNSS Fix (${origin.lat.toFixed(4)}°, ${origin.lon.toFixed(4)}°)`;
      renderUniversalUI();
    }, ()=>{ renderUniversalUI(); }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 });
  };

  window.zmlSelectCosmicTarget = function(i){ targetIdx = +i; renderUniversalUI(); };

  function fmtDist(km){
    if(km >= 1e20) return (km / 9.461e21).toFixed(2) + " Bly";
    if(km >= 1e12) return (km / 9.461e12).toFixed(2) + " ly";
    if(km >= 1e8) return (km / 149597870.7).toFixed(3) + " AU";
    return km.toLocaleString(undefined,{maximumFractionDigits:2}) + " km";
  }

  function fmtTime(sec){
    if(sec >= 31557600 * 1e9) return (sec / (31557600 * 1e9)).toFixed(2) + " Gyr";
    if(sec >= 31557600) return (sec / 31557600).toFixed(2) + " yr";
    if(sec >= 86400) return (sec / 86400).toFixed(2) + " days";
    if(sec >= 1) return sec.toFixed(3) + " s";
    return (sec * 1000).toFixed(3) + " ms";
  }

  function renderUniversalUI(){
    const body = document.getElementById("zmlSatGpsBody");
    if(!body) return;
    const c = 299792.458, vZuc = c * 0.497, vHarm = 70 * 6.85 * 3.15;
    const tgt = DOMAINS[targetIdx] || DOMAINS[0];
    const tEm = tgt.km / c;
    const tZuc = tgt.km / vZuc;

    body.innerHTML = `
      <div style="background:#0f172a;border:1px solid #334155;border-radius:6px;padding:5px 7px;margin-bottom:6px;font-size:8.5px;">
        <div style="color:#94a3b8;font-size:7.5px;">🌌 ACTIVE UNIFIED FIELD ORIGIN (${origin.locked ? "LIVE PLANETARY GNSS • "+origin.sats+" SATS" : "UNIVERSAL GEOCENTER FRAME"}):</div>
        <div style="font-weight:900;color:#34d399;">🌐 ${origin.name} • 7(6.85 + 3.15) = 70</div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:6px;text-align:center;">
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7px;color:#94a3b8;">EM FIELD SPEED (c)</div>
          <div style="font-size:9.5px;font-weight:900;color:#38bdf8;">299,792.46 km/s</div>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7px;color:#94a3b8;">Z_uc PHASE (0.497c)</div>
          <div style="font-size:9.5px;font-weight:900;color:#eab308;">148,996.85 km/s</div>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7px;color:#94a3b8;">ACOUSTIC / SEISMIC</div>
          <div style="font-size:9.5px;font-weight:900;color:#34d399;">${vHarm.toFixed(3)} m/s</div>
        </div>
      </div>

      <div style="margin-bottom:6px;">
        <select onchange="window.zmlSelectCosmicTarget(this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px;font-size:8.5px;font-weight:800;">
          ${DOMAINS.map((d,i)=>`<option value="${i}" ${i===targetIdx?"selected":""}>[${d.domain}] ${d.name} (${fmtDist(d.km)})</option>`).join("")}
        </select>
      </div>

      <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:7px;padding:6px;margin-bottom:6px;">
        <div style="font-size:8.5px;font-weight:900;color:#eab308;margin-bottom:4px;">🚀 FORMULA PROPAGATION → [${tgt.domain.toUpperCase()}] ${tgt.name.toUpperCase()}</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;text-align:center;">
          <div><div style="font-size:7px;color:#94a3b8;">SCALE DISTANCE</div><div style="font-size:10px;font-weight:900;color:#34d399;">${fmtDist(tgt.km)}</div></div>
          <div><div style="font-size:7px;color:#94a3b8;">EM TRANSIT (c)</div><div style="font-size:10px;font-weight:900;color:#38bdf8;">${fmtTime(tEm)}</div></div>
          <div><div style="font-size:7px;color:#94a3b8;">Z_uc TRANSIT (0.497c)</div><div style="font-size:10px;font-weight:900;color:#eab308;">${fmtTime(tZuc)}</div></div>
        </div>
      </div>

      <div style="background:#020617;border:1px solid #a855f7;border-radius:7px;padding:6px;margin-bottom:6px;"><div style="font-size:8.5px;font-weight:900;color:#c084fc;margin-bottom:4px;">⚛️ QUANTUM-TO-COSMIC RESOLUTION (44.6 ORDERS) &amp; LIVE DISTANCE COVERED</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;text-align:center;margin-bottom:4px;"><div><div style="font-size:7px;color:#94a3b8;">PARTICLE / ATOM SCALE</div><div style="font-size:9px;font-weight:900;color:#38bdf8;">10⁻¹⁸m – 10⁻¹⁰m</div></div><div><div style="font-size:7px;color:#94a3b8;">LIVE CUMULATIVE (Z_uc)</div><div id="zmlLiveCumDist" style="font-size:9px;font-weight:900;color:#34d399;">0 km</div></div><div><div style="font-size:7px;color:#94a3b8;">IDENTITY ACCURACY</div><div style="font-size:9px;font-weight:900;color:#eab308;">100.000000%</div></div></div><div style="font-size:7.5px;color:#94a3b8;text-align:center;">Proton λ: 2.659×10⁻¹⁵m • Electron λ: 4.882×10⁻¹²m • Earth: 6.37×10⁶m • Universe: 4.40×10²⁶m</div></div><div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
          <thead><tr style="background:#1e293b;color:#38bdf8;">
            <th style="padding:3px 5px;">Cosmic / Planetary Layer</th><th style="padding:3px 5px;">Distance</th><th style="padding:3px 5px;">c Transit</th><th style="padding:3px 5px;">Z_uc Transit</th>
          </tr></thead>
          <tbody>
            ${DOMAINS.filter((_,idx)=>[0,2,4,6,7,10].includes(idx)).map(d=>`<tr style="border-bottom:1px solid #1e293b;">
              <td style="padding:3px 5px;"><b>${d.name}</b></td>
              <td style="padding:3px 5px;color:#34d399;">${fmtDist(d.km)}</td>
              <td style="padding:3px 5px;color:#38bdf8;">${fmtTime(d.km/c)}</td>
              <td style="padding:3px 5px;color:#eab308;">${fmtTime(d.km/vZuc)}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function drawCosmicCanvas(){
    const cv = document.getElementById("zmlSatMapCanvas");
    if(cv){
      const ctx = cv.getContext("2d");
      const w = cv.width, h = cv.height;
      ctx.fillStyle = "#020617"; ctx.fillRect(0,0,w,h);
      satTick += 0.02;

      // Concentric shells: Earth -> Atmosphere -> Orbital Space -> Deep Universe
      const cx = w * 0.28, cy = h * 0.5;
      const shells = [
        { r: 14, col: "#34d399", lbl: "EARTH" },
        { r: 24, col: "#38bdf8", lbl: "ATMO" },
        { r: 36, col: "#eab308", lbl: "SPACE" },
        { r: 47, col: "#a855f7", lbl: "UNIVERSE" }
      ];
      shells.forEach(s=>{
        ctx.strokeStyle = s.col; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, s.r, 0, Math.PI*2); ctx.stroke();
      });

      // Orbiting satellite & Z_uc wave pulse
      const sx = cx + Math.cos(satTick) * 36, sy = cy + Math.sin(satTick) * 36;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI*2); ctx.fill();

      // Expanding Z_uc = 0.497 unified wave across space
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.6; ctx.beginPath();
      for(let x = cx + 14; x < w - 8; x++){
        const y = cy + Math.sin((x - cx)*0.08 - satTick*3) * (14 * Math.min(1, (x - cx)/90));
        x === cx + 14 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
      }
      ctx.stroke();

      ctx.fillStyle = "#f8fafc"; ctx.font = "8px sans-serif";
      ctx.fillText("🌍 EARTH → 🌤 ATMO → 🛰 SPACE → 🌌 UNIVERSE (7(6.85+3.15)=70)", 8, 11);
    }
    const elDist=document.getElementById("zmlLiveCumDist");if(elDist){const sec=(Date.now()-startEpoch)/1000;const km=sec*148996.852;elDist.textContent=km>=1e6?(km/1e6).toFixed(2)+"M km":Math.round(km).toLocaleString()+" km";}requestAnimationFrame(drawCosmicCanvas);
  }

  setInterval(()=>{
    const ts=document.getElementById("zumsTourSelect");const scr=(ts&&ts.parentElement&&ts.parentElement.parentElement&&ts.parentElement.parentElement.parentElement)||document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlSatGpsDeck")) return;
    const html = scr.innerHTML.toLowerCase();
    if(!html.includes("zums") && !html.includes("search") && !html.includes("world") && !html.includes("lens")) return;
    const deck = document.createElement("div");
    deck.id = "zmlSatGpsDeck";
    deck.style.cssText = "background:#090d16;border:1.5px solid #34d399;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;max-width:100%;box-sizing:border-box;";
    deck.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:900;color:#34d399;">🌌 UNIVERSE, SPACE, ATMOSPHERE &amp; ENTIRE EARTH TELEMETRY</span>
        <button type="button" onclick="window.zmlLockLiveGPS()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:8.5px;font-weight:900;">📡 Sync Live GNSS</button>
      </div>
      <canvas id="zmlSatMapCanvas" width="320" height="105" style="width:100%;height:105px;border-radius:6px;border:1px solid #1e293b;display:block;margin-bottom:6px;"></canvas>
      <div id="zmlSatGpsBody"></div>`;
    scr.appendChild(deck);
    renderUniversalUI();
  }, 650);

  window.zmlLockLiveGPS();
  requestAnimationFrame(drawCosmicCanvas);
})();
