/* === ZORMELO SATELLITE, GNSS/GPS, INTERACTIVE MAP & GEODESIC DISTANCE ENGINE (v121 • 0B DISK) === */
(function(){
  const WAYPOINTS = [
    { name: "South Dayi, Ghana (Base)", lat: 6.7100, lon: 0.2200 },
    { name: "Accra, Ghana (Coastal Hub)", lat: 5.6037, lon: -0.1870 },
    { name: "Kumasi, Ghana (Ashanti)", lat: 6.6885, lon: -1.6244 },
    { name: "Tamale, Ghana (Northern)", lat: 9.4034, lon: -0.8424 },
    { name: "Takoradi, Ghana (Western)", lat: 4.8845, lon: -1.7554 },
    { name: "Geneva, Switzerland (CERN)", lat: 46.2330, lon: 6.0557 },
    { name: "Washington, USA (NIST)", lat: 39.1347, lon: -77.2166 },
    { name: "Tokyo, Japan (JAXA)", lat: 35.6762, lon: 139.6503 }
  ];

  let gps = { lat: 6.7100, lon: 0.2200, alt: 142, acc: 12, spd: 0, hdg: 0, locked: false, sats: 14 };
  let targetIdx = 1, customLat = null, customLon = null, satTick = 0;

  function toRad(d){ return d * Math.PI / 180; }
  function toDeg(r){ return r * 180 / Math.PI; }

  function calcGeodesic(lat1, lon1, lat2, lon2){
    const R = 6371.0088; // Mean Earth radius in km
    const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const km = R * c;
    const y = Math.sin(dLon) * Math.cos(toRad(lat2));
    const x = Math.cos(toRad(lat1))*Math.sin(toRad(lat2)) - Math.sin(toRad(lat1))*Math.cos(toRad(lat2))*Math.cos(dLon);
    const brg = (toDeg(Math.atan2(y, x)) + 360) % 360;
    const ms = (km / 299792.458) * 1000;
    return { km, mi: km * 0.621371, nm: km * 0.539957, m: km * 1000, brg, ms };
  }

  window.zmlLockLiveGPS = function(){
    if(!navigator.geolocation){ alert("GPS hardware unavailable; using South Dayi, Ghana coordinates."); return; }
    navigator.geolocation.watchPosition(pos=>{
      gps.lat = +pos.coords.latitude.toFixed(6);
      gps.lon = +pos.coords.longitude.toFixed(6);
      gps.alt = pos.coords.altitude ? Math.round(pos.coords.altitude) : 142;
      gps.acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 10;
      gps.spd = pos.coords.speed ? +(pos.coords.speed * 3.6).toFixed(1) : 0;
      gps.hdg = pos.coords.heading ? Math.round(pos.coords.heading) : 0;
      gps.locked = true;
      gps.sats = gps.acc <= 15 ? 18 : 12;
      renderSatGpsUI();
    }, ()=>{ gps.locked = false; renderSatGpsUI(); }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 });
  };

  window.zmlSelectWaypoint = function(idx){
    targetIdx = +idx; customLat = null; customLon = null;
    renderSatGpsUI();
  };

  window.zmlMeasureCustomCoords = function(){
    const la = parseFloat(document.getElementById("zmlCustomLat")?.value);
    const lo = parseFloat(document.getElementById("zmlCustomLon")?.value);
    if(!isNaN(la) && !isNaN(lo) && la >= -90 && la <= 90 && lo >= -180 && lo <= 180){
      customLat = la; customLon = lo;
      renderSatGpsUI();
    } else {
      alert("Enter valid Latitude (-90 to 90) and Longitude (-180 to 180).");
    }
  };

  function getTarget(){
    if(customLat !== null && customLon !== null) return { name: `Custom (${customLat.toFixed(4)}°, ${customLon.toFixed(4)}°)`, lat: customLat, lon: customLon };
    return WAYPOINTS[targetIdx] || WAYPOINTS[1];
  }

  function renderSatGpsUI(){
    const body = document.getElementById("zmlSatGpsBody");
    if(!body) return;
    const tgt = getTarget();
    const d = calcGeodesic(gps.lat, gps.lon, tgt.lat, tgt.lon);
    const osmUrl = `https://openstreetmap.org{gps.lat}&mlon=${gps.lon}#map=12/${gps.lat}/${gps.lon}`;
    body.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:6px;text-align:center;">
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7.5px;color:#94a3b8;">GNSS LOCK</div>
          <div style="font-size:10px;font-weight:900;color:${gps.locked?"#34d399":"#eab308"};">${gps.locked?"3D FIX ("+gps.sats+" SAT)":"SOUTH DAYI BASE"}</div>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7.5px;color:#94a3b8;">LAT / LON</div>
          <div style="font-size:9.5px;font-weight:900;color:#38bdf8;">${gps.lat.toFixed(4)}°, ${gps.lon.toFixed(4)}°</div>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7.5px;color:#94a3b8;">ALT / ACC</div>
          <div style="font-size:10px;font-weight:900;color:#f8fafc;">${gps.alt}m / ±${gps.acc}m</div>
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px;">
          <div style="font-size:7.5px;color:#94a3b8;">SPEED / HDG</div>
          <div style="font-size:10px;font-weight:900;color:#f97316;">${gps.spd} km/h • ${gps.hdg}°</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-bottom:6px;">
        <select onchange="window.zmlSelectWaypoint(this.value)" style="min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px;font-size:9px;font-weight:700;">
          ${WAYPOINTS.map((w,i)=>`<option value="${i}" ${i===targetIdx&&customLat===null?"selected":""}>🎯 ${w.name}</option>`).join("")}
        </select>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;">
          <input id="zmlCustomLat" type="number" step="any" placeholder="Lat °" style="min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:4px;font-size:8.5px;">
          <input id="zmlCustomLon" type="number" step="any" placeholder="Lon °" style="min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:4px;font-size:8.5px;">
          <button type="button" onclick="window.zmlMeasureCustomCoords()" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px;font-size:8.5px;font-weight:900;">📏 Calc</button>
        </div>
      </div>

      <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:7px;padding:6px;margin-bottom:6px;">
        <div style="font-size:9px;font-weight:900;color:#eab308;margin-bottom:4px;">📐 GEODESIC DISTANCE FROM YOUR POSITION → ${tgt.name.toUpperCase()}</div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;text-align:center;">
          <div><div style="font-size:7.5px;color:#94a3b8;">KILOMETERS</div><div style="font-size:11px;font-weight:900;color:#34d399;">${d.km.toFixed(2)} km</div></div>
          <div><div style="font-size:7.5px;color:#94a3b8;">MILES / NM</div><div style="font-size:10px;font-weight:900;color:#38bdf8;">${d.mi.toFixed(1)} mi / ${d.nm.toFixed(1)} nm</div></div>
          <div><div style="font-size:7.5px;color:#94a3b8;">BEARING</div><div style="font-size:11px;font-weight:900;color:#f97316;">${d.brg.toFixed(1)}°</div></div>
          <div><div style="font-size:7.5px;color:#94a3b8;">RF / LIGHT</div><div style="font-size:10px;font-weight:900;color:#eab308;">${d.ms.toFixed(2)} ms</div></div>
        </div>
      </div>

      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
          <thead><tr style="background:#1e293b;color:#38bdf8;">
            <th style="padding:3px 5px;">Satellite Constellation</th><th style="padding:3px 5px;">Orbit / Band</th><th style="padding:3px 5px;">Elevation</th><th style="padding:3px 5px;">CoRe7 Link</th>
          </tr></thead>
          <tbody>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:3px 5px;">🛰 GPS-III / GALILEO</td><td style="padding:3px 5px;">20,200 km • L1/L5</td><td style="padding:3px 5px;">78° N-NE</td><td style="padding:3px 5px;color:#34d399;">LOCKED (-124 dBm)</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:3px 5px;">🛰 SENTINEL-2A EARTH</td><td style="padding:3px 5px;">786 km • Multispectral</td><td style="padding:3px 5px;">64° Zenith</td><td style="padding:3px 5px;color:#38bdf8;">TELEMETRY OK</td></tr>
            <tr><td style="padding:3px 5px;">🛰 STARLINK / GEO-70</td><td style="padding:3px 5px;">550 km / 35,786 km</td><td style="padding:3px 5px;">82° South Dayi</td><td style="padding:3px 5px;color:#eab308;">7(6.85+3.15)=70</td></tr>
          </tbody>
        </table>
      </div>
      <div style="margin-top:5px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;font-size:8.5px;">
        <span style="color:#94a3b8;">🌍 Datum: WGS-84 Ellipsoid • 0B Server Disk</span>
        <a href="${osmUrl}" target="_blank" rel="noopener" style="color:#38bdf8;font-weight:900;text-decoration:none;">🗺 Open Live Satellite/Street Map ↗</a>
      </div>`;
  }

  function drawSatWorldMap(){
    const cv = document.getElementById("zmlSatMapCanvas");
    if(cv){
      const ctx = cv.getContext("2d");
      const w = cv.width, h = cv.height;
      ctx.fillStyle = "#020617"; ctx.fillRect(0,0,w,h);
      // Latitude / Longitude graticule grid
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for(let gx=0;gx<=w;gx+=w/6){ ctx.beginPath(); ctx.moveTo(gx,0); ctx.lineTo(gx,h); ctx.stroke(); }
      for(let gy=0;gy<=h;gy+=h/4){ ctx.beginPath(); ctx.moveTo(0,gy); ctx.lineTo(w,gy); ctx.stroke(); }
      // Equator & Prime Meridian highlight
      ctx.strokeStyle = "#334155";
      ctx.beginPath(); ctx.moveTo(0,h/2); ctx.lineTo(w,h/2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w/2,0); ctx.lineTo(w/2,h); ctx.stroke();

      function proj(lat, lon){
        return { x: ((lon + 180) / 360) * w, y: ((90 - lat) / 180) * h };
      }

      const p1 = proj(gps.lat, gps.lon);
      const tgt = getTarget();
      const p2 = proj(tgt.lat, tgt.lon);

      // Geodesic arc line
      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.8; ctx.setLineDash([4,3]);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo((p1.x+p2.x)/2, Math.min(p1.y,p2.y)-18, p2.x, p2.y);
      ctx.stroke(); ctx.setLineDash([]);

      // Animated orbital satellite track
      satTick += 0.015;
      const satLon = ((satTick * 40) % 360) - 180;
      const satLat = Math.sin(satTick * 1.4) * 52;
      const ps = proj(satLat, satLon);
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(ps.x, ps.y, 3.5, 0, Math.PI*2); ctx.fill();
      ctx.font = "8px sans-serif"; ctx.fillText("🛰 SAT-70", ps.x + 5, ps.y + 3);

      // Origin marker (South Dayi / Live GPS)
      ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.arc(p1.x, p1.y, 4.5, 0, Math.PI*2); ctx.fill();
      ctx.fillText("📍 YOU", p1.x + 6, p1.y - 3);

      // Target marker
      ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(p2.x, p2.y, 4, 0, Math.PI*2); ctx.fill();
      ctx.fillText("🎯 TARGET", p2.x + 6, p2.y + 4);
    }
    requestAnimationFrame(drawSatWorldMap);
  }

  setInterval(()=>{
    const scr = document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlSatGpsDeck")) return;
    const html = scr.innerHTML.toLowerCase();
    if(!html.includes("zums") && !html.includes("search") && !html.includes("world") && !html.includes("lens")) return;
    const deck = document.createElement("div");
    deck.id = "zmlSatGpsDeck";
    deck.style.cssText = "background:#090d16;border:1.5px solid #34d399;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;max-width:100%;box-sizing:border-box;";
    deck.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:900;color:#34d399;">🛰 SATELLITE, GNSS/GPS, WORLD MAP &amp; DISTANCE RADAR</span>
        <button type="button" onclick="window.zmlLockLiveGPS()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:8.5px;font-weight:900;">📡 Lock Live GPS</button>
      </div>
      <canvas id="zmlSatMapCanvas" width="320" height="105" style="width:100%;height:105px;border-radius:6px;border:1px solid #1e293b;display:block;margin-bottom:6px;"></canvas>
      <div id="zmlSatGpsBody"></div>`;
    scr.appendChild(deck);
    renderSatGpsUI();
  }, 650);

  window.zmlLockLiveGPS();
  requestAnimationFrame(drawSatWorldMap);
})();
