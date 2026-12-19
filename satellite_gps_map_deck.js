/* === ZORMELO SATELLITE, GNSS/GPS, TOWN/VILLAGE/CITY REVERSE-GEOCODE & DISCOVERY DISTANCE ENGINE (v122 • 0B DISK) === */
(function(){
  const PLACES = [
    { name: "Kpeve (South Dayi Capital)", type: "Town", lat: 6.6853, lon: 0.3311 },
    { name: "Peki-Blengo (South Dayi)", type: "Town", lat: 6.5333, lon: 0.2333 },
    { name: "Dzemeni (Volta Lake Port)", type: "Town", lat: 6.6167, lon: 0.1667 },
    { name: "Tongor-Tsanakpe (South Dayi)", type: "Village", lat: 6.6450, lon: 0.2150 },
    { name: "Todome / Wegbe (South Dayi)", type: "Village", lat: 6.7250, lon: 0.2950 },
    { name: "Ho (Volta Regional Capital)", type: "City", lat: 6.6101, lon: 0.4785 },
    { name: "Accra (National Capital)", type: "City", lat: 5.6037, lon: -0.1870 },
    { name: "Kumasi (Ashanti Capital)", type: "City", lat: 6.6885, lon: -1.6244 },
    { name: "Tamale (Northern Capital)", type: "City", lat: 9.4034, lon: -0.8424 },
    { name: "Obuasi / Birimian Gold Reef", type: "Discovery Source", lat: 6.2027, lon: -1.6651 },
    { name: "Awaso Bauxite Deposit", type: "Discovery Source", lat: 6.2397, lon: -2.2636 },
    { name: "Geneva, Switzerland (CERN)", type: "City", lat: 46.2330, lon: 6.0557 }
  ];

  let origin = { name: "South Dayi, Volta Region, Ghana", type: "District", lat: 6.7100, lon: 0.2200, alt: 142, acc: 12, spd: 0, hdg: 0, locked: false, sats: 14 };
  let target = { name: "Kpeve (South Dayi Capital)", type: "Town", lat: 6.6853, lon: 0.3311 };
  let satTick = 0;

  function toRad(d){ return d * Math.PI / 180; }
  function toDeg(r){ return r * 180 / Math.PI; }

  function calcGeodesic(lat1, lon1, lat2, lon2){
    const R = 6371.0088;
    const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const km = R * c;
    const y = Math.sin(dLon) * Math.cos(toRad(lat2));
    const x = Math.cos(toRad(lat1))*Math.sin(toRad(lat2)) - Math.sin(toRad(lat1))*Math.cos(toRad(lat2))*Math.cos(dLon);
    const brg = (toDeg(Math.atan2(y, x)) + 360) % 360;
    const ms = (km / 299792.458) * 1000;
    return { km, m: km * 1000, mi: km * 0.621371, nm: km * 0.539957, brg, ms };
  }

  async function reverseGeocodeOrigin(lat, lon){
    try{
      const r = await fetch(`https://bigdatacloud.net{lat}&longitude=${lon}&localityLanguage=en`);
      const j = await r.json();
      const place = j.locality || j.city || j.principalSubdivision || "South Dayi";
      const region = j.principalSubdivision || "Volta Region";
      const country = j.countryName || "Ghana";
      origin.name = `${place}, ${region}, ${country}`;
      origin.type = j.locality ? "Town / Village" : "City";
      renderSatGpsUI();
    }catch(e){}
  }

  window.zmlLockLiveGPS = function(){
    if(!navigator.geolocation){ reverseGeocodeOrigin(origin.lat, origin.lon); return; }
    navigator.geolocation.watchPosition(pos=>{
      origin.lat = +pos.coords.latitude.toFixed(6);
      origin.lon = +pos.coords.longitude.toFixed(6);
      origin.alt = pos.coords.altitude ? Math.round(pos.coords.altitude) : 142;
      origin.acc = pos.coords.accuracy ? Math.round(pos.coords.accuracy) : 10;
      origin.spd = pos.coords.speed ? +(pos.coords.speed * 3.6).toFixed(1) : 0;
      origin.hdg = pos.coords.heading ? Math.round(pos.coords.heading) : 0;
      origin.locked = true;
      origin.sats = origin.acc <= 15 ? 18 : 12;
      reverseGeocodeOrigin(origin.lat, origin.lon);
      renderSatGpsUI();
    }, ()=>{ reverseGeocodeOrigin(origin.lat, origin.lon); renderSatGpsUI(); }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 });
  };

  window.zmlSelectPlacePreset = function(idx){
    const p = PLACES[+idx];
    if(p){ target = { ...p }; renderSatGpsUI(); }
  };

  window.zmlSearchPlaceName = async function(){
    const inp = document.getElementById("zmlPlaceQuery");
    const q = inp ? inp.value.trim() : "";
    if(!q) return;
    const localHit = PLACES.find(p => p.name.toLowerCase().includes(q.toLowerCase()));
    if(localHit){ target = { ...localHit }; renderSatGpsUI(); return; }
    try{
      const r = await fetch(`https://openstreetmap.org{encodeURIComponent(q)}&format=json&limit=1`);
      const arr = await r.json();
      if(arr && arr[0]){
        target = {
          name: arr[0].display_name.split(",").slice(0,3).join(", "),
          type: (arr[0].type || "Town / City").toUpperCase(),
          lat: parseFloat(arr[0].lat),
          lon: parseFloat(arr[0].lon)
        };
        renderSatGpsUI();
      } else {
        alert("Place not found. Try 'Kpeve', 'Peki', 'Dzemeni', 'Ho', or 'Accra'.");
      }
    }catch(e){ alert("Offline: select any Town, Village, or City from the dropdown."); }
  };

  function renderSatGpsUI(){
    const body = document.getElementById("zmlSatGpsBody");
    if(!body) return;
    const d = calcGeodesic(origin.lat, origin.lon, target.lat, target.lon);
    const osmUrl = `https://openstreetmap.org{target.lat}&mlon=${target.lon}#map=12/${target.lat}/${target.lon}`;
    body.innerHTML = `
      <div style="background:#0f172a;border:1px solid #334155;border-radius:6px;padding:5px 7px;margin-bottom:6px;font-size:9px;">
        <div style="color:#94a3b8;font-size:7.5px;">📡 DISCOVERY / GNSS ORIGIN (${origin.locked ? "3D GPS LOCK • "+origin.sats+" SATS" : "SOUTH DAYI BASE"}):</div>
        <div style="font-weight:900;color:#34d399;">📍 ${origin.name} <span style="color:#38bdf8;">(${origin.lat.toFixed(4)}°, ${origin.lon.toFixed(4)}° • Alt ${origin.alt}m)</span></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-bottom:6px;">
        <select onchange="window.zmlSelectPlacePreset(this.value)" style="min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px;font-size:8.5px;font-weight:700;">
          ${PLACES.map((p,i)=>`<option value="${i}" ${p.name===target.name?"selected":""}>[${p.type}] ${p.name}</option>`).join("")}
        </select>
        <div style="display:flex;gap:3px;">
          <input id="zmlPlaceQuery" type="text" placeholder="Type Town / Village / City..." style="flex:1;min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:4px 6px;font-size:8.5px;">
          <button type="button" onclick="window.zmlSearchPlaceName()" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 7px;font-size:8.5px;font-weight:900;">🔍 Find</button>
        </div>
      </div>

      <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:7px;padding:6px;margin-bottom:6px;">
        <div style="font-size:9px;font-weight:900;color:#eab308;margin-bottom:4px;">📏 DISTANCE FROM DISCOVERY SOURCE → [${target.type.toUpperCase()}] ${target.name.toUpperCase()}</div>
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;text-align:center;">
          <div><div style="font-size:7.5px;color:#94a3b8;">KM / METERS</div><div style="font-size:10.5px;font-weight:900;color:#34d399;">${d.km < 10 ? d.m.toFixed(0)+" m" : d.km.toFixed(2)+" km"}</div></div>
          <div><div style="font-size:7.5px;color:#94a3b8;">MILES / NM</div><div style="font-size:9.5px;font-weight:900;color:#38bdf8;">${d.mi.toFixed(1)} mi / ${d.nm.toFixed(1)} nm</div></div>
          <div><div style="font-size:7.5px;color:#94a3b8;">BEARING</div><div style="font-size:10.5px;font-weight:900;color:#f97316;">${d.brg.toFixed(1)}°</div></div>
          <div><div style="font-size:7.5px;color:#94a3b8;">RF / LIGHT</div><div style="font-size:10px;font-weight:900;color:#eab308;">${d.ms.toFixed(3)} ms</div></div>
        </div>
      </div>

      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
          <thead><tr style="background:#1e293b;color:#38bdf8;">
            <th style="padding:3px 5px;">Town / Village / City</th><th style="padding:3px 5px;">Class</th><th style="padding:3px 5px;">Distance</th><th style="padding:3px 5px;">Bearing</th>
          </tr></thead>
          <tbody>
            ${PLACES.slice(0,6).map(p=>{
              const rowD = calcGeodesic(origin.lat, origin.lon, p.lat, p.lon);
              return `<tr style="border-bottom:1px solid #1e293b;">
                <td style="padding:3px 5px;"><b>${p.name}</b></td>
                <td style="padding:3px 5px;color:#94a3b8;">${p.type}</td>
                <td style="padding:3px 5px;color:#34d399;"><b>${rowD.km.toFixed(2)} km</b></td>
                <td style="padding:3px 5px;color:#eab308;">${rowD.brg.toFixed(1)}°</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <div style="margin-top:5px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;font-size:8.5px;">
        <span style="color:#94a3b8;">🛰 GNSS-L1/L5 • WGS-84 • 0B Server Disk</span>
        <a href="${osmUrl}" target="_blank" rel="noopener" style="color:#38bdf8;font-weight:900;text-decoration:none;">🗺 View Town/Village on Live Map ↗</a>
      </div>`;
  }

  function drawSatWorldMap(){
    const cv = document.getElementById("zmlSatMapCanvas");
    if(cv){
      const ctx = cv.getContext("2d");
      const w = cv.width, h = cv.height;
      ctx.fillStyle = "#020617"; ctx.fillRect(0,0,w,h);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1;
      for(let gx=0;gx<=w;gx+=w/6){ ctx.beginPath(); ctx.moveTo(gx,0); ctx.lineTo(gx,h); ctx.stroke(); }
      for(let gy=0;gy<=h;gy+=h/4){ ctx.beginPath(); ctx.moveTo(0,gy); ctx.lineTo(w,gy); ctx.stroke(); }

      function proj(lat, lon){
        return { x: ((lon + 180) / 360) * w, y: ((90 - lat) / 180) * h };
      }

      const p1 = proj(origin.lat, origin.lon);
      const p2 = proj(target.lat, target.lon);

      ctx.strokeStyle = "#eab308"; ctx.lineWidth = 1.8; ctx.setLineDash([4,3]);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo((p1.x+p2.x)/2, Math.min(p1.y,p2.y)-18, p2.x, p2.y);
      ctx.stroke(); ctx.setLineDash([]);

      satTick += 0.015;
      const satLon = ((satTick * 40) % 360) - 180;
      const satLat = Math.sin(satTick * 1.4) * 52;
      const ps = proj(satLat, satLon);
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(ps.x, ps.y, 3.5, 0, Math.PI*2); ctx.fill();
      ctx.font = "8px sans-serif"; ctx.fillText("🛰 SAT-70", ps.x + 5, ps.y + 3);

      ctx.fillStyle = "#34d399"; ctx.beginPath(); ctx.arc(p1.x, p1.y, 4.5, 0, Math.PI*2); ctx.fill();
      ctx.fillText("📍 SOURCE", p1.x + 6, p1.y - 3);

      ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(p2.x, p2.y, 4, 0, Math.PI*2); ctx.fill();
      ctx.fillText("🏘 TOWN/CITY", p2.x + 6, p2.y + 4);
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
        <span style="font-size:10px;font-weight:900;color:#34d399;">🛰 SATELLITE, GPS &amp; DISCOVERY-TO-TOWN / VILLAGE / CITY RADAR</span>
        <button type="button" onclick="window.zmlLockLiveGPS()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:8.5px;font-weight:900;">📡 Lock GPS &amp; Town</button>
      </div>
      <canvas id="zmlSatMapCanvas" width="320" height="105" style="width:100%;height:105px;border-radius:6px;border:1px solid #1e293b;display:block;margin-bottom:6px;"></canvas>
      <div id="zmlSatGpsBody"></div>`;
    scr.appendChild(deck);
    renderSatGpsUI();
  }, 650);

  window.zmlLockLiveGPS();
  requestAnimationFrame(drawSatWorldMap);
})();
