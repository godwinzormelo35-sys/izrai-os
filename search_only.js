(function () {
  const CACHE_C = 3.15, REALIGN_C = 6.85, ENGINE_7K = 70, ZC = 100;
  const Z_UC = 0.497, CACHE_7X = +(Z_UC * 7 * 7).toFixed(3);
  const SYMS = "H,He,Li,Be,B,C,N,O,F,Ne,Na,Mg,Al,Si,P,S,Cl,Ar,K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr,Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe,Cs,Ba,La,Ce,Pr,Nd,Pm,Sm,Eu,Gd,Tb,Dy,Ho,Er,Tm,Yb,Lu,Hf,Ta,W,Re,Os,Ir,Pt,Au,Hg,Tl,Pb,Bi,Po,At,Rn,Fr,Ra,Ac,Th,Pa,U,Np,Pu,Am,Cm,Bk,Cf,Es,Fm,Md,No,Lr,Rf,Db,Sg,Bh,Hs,Mt,Ds,Rg,Cn,Nh,Fl,Mc,Lv,Ts,Og".split(",");
  const MASSES = [1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.18,22.99,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.63,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.6,126.9,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.5,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,290,293,294,294];
  const ATOMIC_MASS = Object.fromEntries(SYMS.map((s, i) => [s, MASSES[i]]));

  const AIR_SCANS = [
    { name: 'Volta Basin & Tropical Atmosphere', formula: 'N₂ (78.08%) • O₂ (20.95%) • •OH', aqi: '28 (GOOD)', pm25: 6.8, co2: '421 ppm', community: 'South Dayi, Peki & Volta Lake', altitude: '0 m – 1,200 m ASL', color: '#22c55e', note: 'Clean tropical air with active hydroxyl radical cleansing.' },
    { name: 'Harmattan Silica Aerosol Layer', formula: 'SiO₂ Dust • O₃ • PM₁₀', aqi: '84 (MODERATE)', pm25: 26.4, co2: '426 ppm', community: 'West African Sahel–Volta Belt', altitude: '150 m – 3,500 m ASL', color: '#f59e0b', note: 'Fine mineral quartz aerosol in dry northeasterly winds.' }
  ];

  const EARTH_SCANS = [
    { isNew: false, name: 'Voltaian Crystalline Quartz & Silica', formula: 'SiO2', massU: 60.083, sg: 2.65, community: 'South Dayi, Kpeve & Peki (Volta)', distance: '0 km – 18 km', depth: '2 m – 120 m', color: '#a855f7', note: 'Piezoelectric quartz & semiconductor-grade silica.' },
    { isNew: false, name: 'Birimian Native Gold (¹⁹⁷Au)', formula: 'Au', massU: 196.97, sg: 19.32, community: 'Obuasi, Tarkwa & Volta Margin', distance: '215 km SW', depth: '450 m – 3,200 m', color: '#eab308', note: 'Monoisotopic precious metal verified at V₁ = 10.19 mL.' },
    { isNew: false, name: 'Ewoyaa Lithium Spodumene', formula: 'LiAlSi2O6', massU: 186.09, sg: 3.18, community: 'Ewoyaa & Mfantseman (Central)', distance: '198 km SW', depth: '35 m – 280 m', color: '#f43f5e', note: 'Battery-grade hard-rock lithium ore.' },
    { isNew: false, name: 'Jubilee Light Crude Hydrocarbon', formula: 'C8H18', massU: 114.23, sg: 0.82, community: 'Cape Three Points (Offshore)', distance: '340 km SW', depth: '3,400 m – 4,350 m', color: '#10b981', note: 'Light sweet crude oil (API 37°).' },
    { isNew: false, name: 'Sankofa Natural Gas (CH₄)', formula: 'CH4', massU: 16.043, sg: 0.00066, community: 'Sankofa & Atuabo Basin', distance: '330 km SW', depth: '3,100 m – 3,900 m', color: '#10b981', note: 'Clean methane hydrocarbon gas field.' }
  ];

  const SPACE_SCANS = [
    { isNew: false, name: 'Lunar Helium-3 & Ilmenite', formula: '3He / FeTiO3', massU: 3.016, sg: 4.72, community: 'Mare Tranquillitatis (Moon)', distance: '3.844 × 10⁸ m (384,400 km)', depth: '0.5 m – 5.0 m', color: '#06b6d4', note: 'Solar-wind implanted fusion isotope & titanium-iron oxide.' },
    { isNew: false, name: 'Iron-Nickel Widmanstätten Meteorite', formula: 'Fe-Ni (⁵⁶Fe)', massU: 55.845, sg: 7.87, community: 'Lake Bosumtwi / Asteroid Belt', distance: '175 km W / 3.29 × 10¹¹ m', depth: '15 m – 350 m', color: '#38bdf8', note: 'Planetary core iron-nickel alloy verified at V₁ = 7.09 mL.' },
    { isNew: false, name: 'Solar Corona Ionized Plasma', formula: '¹H⁺ / ⁴He²⁺', massU: 1.008, sg: 0.0001, community: 'Heliosphere / Solar Photosphere', distance: '1.496 × 10¹¹ m (1.00 AU)', depth: '500 km – 2,100 km', color: '#fbbf24', note: 'High-velocity solar wind cation stream.' }
  ];

  function computeUnified(massU, sg) {
    const SG = Number(sg) || 2.65;
    const v1 = +((massU * 100) / (SG * 100)).toFixed(4);
    const ratio = +(v1 / 1000).toExponential(3);
    const gz = +(ZC * (SG * (100 / massU)) * (v1 / 1000)).toFixed(4);
    const zuf = +((massU * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(3);
    return { v1, ratio, gz, zuf };
  }

  function solveFormula(raw) {
    const clean = (raw || '').trim();
    if (!clean) return null;
    const isRad = clean.includes('•');
    let charge = 0;
    const cm = clean.match(/(\^?\d*[+-])$/);
    if (cm) { const s = cm[1].replace('^', ''); charge = (s.endsWith('+') ? 1 : -1) * (parseInt(s.slice(0, -1), 10) || 1); }
    let iso = null, body = clean.replace(/[•*]/g, '').replace(/(\^?\d*[+-])$/, '');
    const im = body.match(/^(\d+)([A-Z][a-z]?)$/);
    if (im) { iso = Number(im[1]); body = im[2]; }
    const re = /([A-Z][a-z]?)(\d*)/g; let m, mass = 0, cnts = {}, okLen = 0;
    while ((m = re.exec(body)) !== null) {
      if (!ATOMIC_MASS[m[1]]) return null;
      okLen += m[0].length;
      const n = m[2] ? parseInt(m[2], 10) : 1;
      cnts[m[1]] = (cnts[m[1]] || 0) + n;
      mass += (iso || ATOMIC_MASS[m[1]]) * n;
    }
    if (!Object.keys(cnts).length || okLen < body.length) return null;
    const syms = Object.keys(cnts);
    const cat = iso ? `Isotope (A=${iso})` : isRad ? 'Free Radical (•)' : charge > 0 ? `Cation (+${charge})` : charge < 0 ? `Anion (${charge})` :
                (syms.length === 1 && cnts[syms[0]] === 1) ? `Atom / Element (${syms[0]})` :
                (syms.length === 2 && cnts.C && cnts.H) ? 'Hydrocarbon (CₓHᵧ)' :
                (cnts.Si && cnts.O) ? 'Quartz / Silicate (SiO₂)' : 'Compound / Molecule';
    const sg = clean === 'Au' ? 19.32 : clean === 'Fe' ? 7.87 : clean === 'SiO2' ? 2.65 : 1.0;
    return Object.assign({ formula: clean, cat, massU: +mass.toFixed(4) }, computeUnified(mass, sg));
  }

  
  let geoData = {
    lat: 6.65, lon: 0.32, place: "South Dayi, Volta Basin (Ghana)",
    tempC: 27.5, rainMm: 0.0, precipProb: 15, windMs: 2.8, humidity: 78,
    quakes: [
      { mag: 4.6, place: "Mid-Atlantic Ridge / Gulf of Guinea Margin", depthKm: 10.0, time: "Live Baseline" },
      { mag: 5.1, place: "East African Rift / Virunga Volcanic Sector", depthKm: 12.4, time: "Live Baseline" }
    ],
    volcanoes: [
      { name: "Mount Cameroon (Fako)", region: "West/Central Africa • 1,120 km E", status: "NORMAL • Seismic Monitored", elev: "4,040 m" },
      { name: "Nyiragongo & Nyamuragira", region: "East African Rift • 3,340 km SE", status: "ACTIVE • Thermal & Lava Lake Watch", elev: "3,470 m" }
    ],
    lastSync: "Tap Sync Live"
  };

  window.zumsSyncLiveGeoWeather = async function () {
    const st = document.getElementById("zumsGeoSyncBadge");
    if (st) st.textContent = "⏳ Syncing Live USGS + Open-Meteo...";
    try {
      if (navigator.geolocation) {
        await new Promise(res => navigator.geolocation.getCurrentPosition(pos => {
          geoData.lat = +pos.coords.latitude.toFixed(4);
          geoData.lon = +pos.coords.longitude.toFixed(4);
          geoData.place = `GPS (${geoData.lat}°, ${geoData.lon}°)`;
          res();
        }, () => res(), { timeout: 2500 }));
      }
      // 1. Live Weather & Rain Tracking (Open-Meteo, no API key)
      const wRes = await fetch(`https://open-meteo.com{geoData.lat}&longitude=${geoData.lon}&current=temperature_2m,relative_humidity_2m,precipitation,rain,wind_speed_10m&hourly=precipitation_probability,rain&forecast_days=1&wind_speed_unit=ms`);
      const wJson = await wRes.json();
      if (wJson && wJson.current) {
        geoData.tempC = wJson.current.temperature_2m;
        airTempC = geoData.tempC;
        geoData.rainMm = wJson.current.rain || wJson.current.precipitation || 0;
        geoData.windMs = wJson.current.wind_speed_10m || 0;
        geoData.humidity = wJson.current.relative_humidity_2m || 75;
        if (wJson.hourly && wJson.hourly.precipitation_probability) {
          geoData.precipProb = Math.max(...wJson.hourly.precipitation_probability.slice(0, 12));
        }
      }
      // 2. Live Global Earthquakes (USGS M4.5+ Past Day, no API key)
      const qRes = await fetch("https://usgs.gov");
      const qJson = await qRes.json();
      if (qJson && Array.isArray(qJson.features) && qJson.features.length) {
        geoData.quakes = qJson.features.slice(0, 4).map(f => ({
          mag: +(f.properties.mag || 0).toFixed(1),
          place: f.properties.place || "Global Seismic Zone",
          depthKm: +((f.geometry && f.geometry.coordinates && f.geometry.coordinates[2]) || 10).toFixed(1),
          time: new Date(f.properties.time).toISOString().slice(11, 16) + "Z"
        }));
      }
      geoData.lastSync = new Date().toISOString().slice(11, 19) + "Z";
    } catch (e) {
      geoData.lastSync = "Offline Cache";
    }
    window.renderSearchConsole();
  };

  
  const TOUR_ROUTES = {
    GHANA_VOLTA: {
      title: "🇬🇭 Volta Basin & Ghana Resource Expedition",
      stops: [
        { name: "Stop 1 • South Dayi & Peki Quartzite Ridge", coords: "6.6500°N, 0.3200°E", dist: "0 km (Origin Node)", depth: "2 m – 120 m", sg: "2.65 (SiO₂)", note: "Togo Structural Unit crystalline quartz & Volta Lake clean atmospheric baseline (AQI 28)." },
        { name: "Stop 2 • Lake Bosumtwi Meteorite Impact Crater", coords: "6.5030°N, 1.4160°W", dist: "175 km W", depth: "15 m – 350 m", sg: "7.87 (Fe-Ni)", note: "1.07-million-year-old meteorite impact structure rich in Widmanstätten iron-nickel alloys." },
        { name: "Stop 3 • Ewoyaa Lithium Pegmatite Belt", coords: "5.2680°N, 1.0450°W", dist: "198 km SW", depth: "35 m – 280 m", sg: "3.18 (LiAlSi₂O₆)", note: "High-grade spodumene hard-rock lithium deposit powering clean grid energy storage." },
        { name: "Stop 4 • Obuasi & Tarkwa Birimian Gold Reef", coords: "6.2020°N, 1.6680°W", dist: "215 km SW", depth: "450 m – 3,200 m", sg: "19.32 (¹⁹⁷Au)", note: "Deep Birimian quartz-vein gold reef verified at V₁ = 10.19 mL under Zc = 100." },
        { name: "Stop 5 • Cape Three Points & Sankofa Offshore", coords: "4.7420°N, 2.0890°W", dist: "340 km SW", depth: "3,100 m – 4,350 m", sg: "0.82 (C₈H₁₈ / CH₄)", note: "Deep-water Cretaceous light sweet crude oil and natural gas reservoirs." }
      ]
    },
    SPACE_COSMOS: {
      title: "🚀 Earth-to-Deep-Space Cosmic Tour",
      stops: [
        { name: "Stop 1 • Earth Stratosphere & Ozone Shield", coords: "Altitude 25 km ASL", dist: "2.50 × 10⁴ m", depth: "15 km – 50 km", sg: "0.00004 (O₃)", note: "UV-absorbing stratospheric ozone and hydroxyl radical atmospheric boundary." },
        { name: "Stop 2 • Lunar Mare Tranquillitatis (³He Base)", coords: "0.6741°N, 23.4730°E (Moon)", dist: "3.844 × 10⁸ m", depth: "0.5 m – 5.0 m", sg: "4.72 (FeTiO₃ / ³He)", note: "Solar-wind implanted Helium-3 aneutronic fusion isotope and lunar titanium ore." },
        { name: "Stop 3 • Solar Photosphere & Corona Plasma", coords: "Heliosphere Center", dist: "1.496 × 10¹¹ m (1 AU)", depth: "500 km – 2,100 km", sg: "0.0001 (¹H⁺)", note: "High-velocity solar wind hydrogen & helium plasma stream." },
        { name: "Stop 4 • Main Asteroid Belt Metallic Core", coords: "2.2 AU – 3.2 AU Orbit", dist: "3.29 × 10¹¹ m", depth: "Core Alloy", sg: "7.87 (⁵⁶Fe-⁵⁸Ni)", note: "Planetary core iron-nickel and platinum-group asteroid bodies." }
      ]
    }
  };

  let tourRouteKey = "GHANA_VOLTA";
  let tourStopIdx = 0;
  let tourPlaying = false;
  let tourTimer = null;

  window.zumsStopTour = function () {
    tourPlaying = false;
    if (tourTimer) { clearTimeout(tourTimer); tourTimer = null; }
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  };

  window.zumsSelectTourRoute = function (k) {
    window.zumsStopTour();
    tourRouteKey = k;
    tourStopIdx = 0;
    window.renderSearchConsole();
  };

  window.zumsStepTour = function (delta) {
    TOUR_ROUTES.INFINITE_UNIVERSE = TOUR_ROUTES.INFINITE_UNIVERSE || { title: '♾️ Infinite Universe Continuous Scan', stops: [...TOUR_ROUTES.GHANA_VOLTA.stops, ...TOUR_ROUTES.SPACE_COSMOS.stops] };
    const stops = TOUR_ROUTES[tourRouteKey].stops;
    tourStopIdx = (tourStopIdx + delta + stops.length) % stops.length;
    window.renderSearchConsole();
    if (tourPlaying) window.zumsNarrateTourStop(true);
  };

  window.zumsNarrateTourStop = function (autoNext) {
    if (!document.getElementById("zumsTourCard") || scanMode !== "TOUR") { window.zumsStopTour(); return; }
    TOUR_ROUTES.INFINITE_UNIVERSE = TOUR_ROUTES.INFINITE_UNIVERSE || { title: '♾️ Infinite Universe Continuous Scan', stops: [...TOUR_ROUTES.GHANA_VOLTA.stops, ...TOUR_ROUTES.SPACE_COSMOS.stops] };
            const route = TOUR_ROUTES[tourRouteKey];
    const stop = route.stops[tourStopIdx % route.stops.length];
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(`${stop.name}. Coordinates: ${stop.coords}. Distance: ${stop.dist}. Depth: ${stop.depth}. Specific Gravity: ${stop.sg}. ${stop.note}`);
        u.lang = "en-GH";
        u.rate = 0.96;
        u.onend = function () {
          if (tourPlaying && autoNext) {
            tourTimer = setTimeout(() => {
              tourStopIdx = (tourStopIdx + 1) % route.stops.length;
              window.renderSearchConsole();
              window.zumsNarrateTourStop(true);
            }, 1300);
          }
        };
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  };

  window.zumsToggleTourPlay = function () {
    if (tourPlaying) {
      window.zumsStopTour();
      window.renderSearchConsole();
      return;
    }
    tourPlaying = true;
    window.renderSearchConsole();
    window.zumsNarrateTourStop(true);
  };

  let scanMode = 'EARTH', stream = null, scanZoom = 1.0, scanTorch = false;
  let targetSg = 2.65, airTempC = 35.0, airIdx = 0, earthIdx = 0, spaceIdx = 0, scanConf = 97.5;
  let lastSolved = solveFormula('SiO2'), waveTimer = null, tick = 0;

  window.filterSearchMatter = function (v) { const i = document.getElementById('zmlSearchQueryIn'); if (i && typeof v === 'string') i.value = v; window.searchRunFormula(); };
  window.zumsSetDomain = function (m) { if (m === 'SOLVER') window.zumsStopCam(); scanMode = m; window.renderSearchConsole(); };
  window.zumsSetZoom = function (val) { scanZoom = Math.min(10, Math.max(1, Number(val) || 1)); const v = document.getElementById('zumsCamVid'); if (v) v.style.transform = `scale(${scanZoom.toFixed(1)})`; };
  window.zumsToggleTorch = function () { scanTorch = !scanTorch; try { const tr = stream && stream.getVideoTracks()[0]; if (tr) tr.applyConstraints({ advanced: [{ torch: scanTorch }] }).catch(() => {}); } catch (e) {} window.renderSearchConsole(); };
  window.zumsUpdateAirTemp = function (c) { airTempC = Math.max(-50, Math.min(65, Number(c) || 35.0)); window.renderSearchConsole(); };

  window.zumsMatchBySg = function (sgVal) {
    targetSg = Math.max(0.0001, Math.min(25.0, Number(sgVal) || 2.65));
    const pool = scanMode === 'SPACE' ? SPACE_SCANS : EARTH_SCANS;
    let bi = 0, bd = Infinity;
    pool.forEach((it, idx) => { const d = Math.abs((Number(it.sg) || 2.65) - targetSg); if (d < bd) { bd = d; bi = idx; } });
    if (scanMode === 'SPACE') spaceIdx = bi; else { scanMode = 'EARTH'; earthIdx = bi; }
    scanConf = Math.max(76, Math.min(99.8, +(100 - bd * 4.2).toFixed(1)));
    window.renderSearchConsole();
  };

  window.zumsStartCam = async function () {
    const v = document.getElementById('zumsCamVid'); if (!v) return;
    window.zumsStopCam();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      v.srcObject = stream; await v.play().catch(() => {});
      const h = document.getElementById('zumsCamHint'); if (h) h.style.display = 'none';
    } catch (e) { alert('Camera error: ' + e.message); }
  };
  window.zumsStopCam = function () { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } const v = document.getElementById('zumsCamVid'); if (v) v.srcObject = null; };

  window.zumsExecuteDomainScan = function () {
    const v = document.getElementById('zumsCamVid');
    let r = 180, g = 195, b = 210;
    if (v && v.videoWidth) {
      const c = document.createElement('canvas'); c.width = 32; c.height = 32;
      const ctx = c.getContext('2d'); ctx.drawImage(v, 0, 0, 32, 32);
      const d = ctx.getImageData(8, 8, 16, 16).data;
      let tr = 0, tg = 0, tb = 0, n = d.length / 4;
      for (let i = 0; i < d.length; i += 4) { tr += d[i]; tg += d[i + 1]; tb += d[i + 2]; }
      r = Math.round(tr / n); g = Math.round(tg / n); b = Math.round(tb / n);
    }
    if (scanMode === 'AIR') { airIdx = (r > 190 && g > 170 && b < 140) ? 1 : 0; scanConf = 98.2; window.renderSearchConsole(); }
    else {
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      const estSg = r > 175 && g > 140 && b < 95 ? 19.32 : (lum > 0.72 ? 2.65 : (lum < 0.25 ? 0.82 : 3.18));
      window.zumsMatchBySg(estSg);
    }
  };

  window.zumsCycleResult = function (step) {
    if (scanMode === 'AIR') airIdx = (airIdx + step + AIR_SCANS.length) % AIR_SCANS.length;
    else if (scanMode === 'EARTH') { earthIdx = (earthIdx + step + EARTH_SCANS.length) % EARTH_SCANS.length; targetSg = EARTH_SCANS[earthIdx].sg; }
    else if (scanMode === 'SPACE') { spaceIdx = (spaceIdx + step + SPACE_SCANS.length) % SPACE_SCANS.length; targetSg = SPACE_SCANS[spaceIdx].sg; }

    window.renderSearchConsole();
  };

  window.zumsRegisterNewDiscovery = function () {
    const name = prompt('New Pulsating Discovery Name (After Zormelo):'); if (!name || !name.trim()) return;
    const formula = prompt('Formula (e.g., SiO2, Au, C8H18, 3He, NH4+, OH•):', 'SiO2') || 'SiO2';
    const sg = Number(prompt('Specific Gravity (S.G. Marker, e.g., 2.65 or 19.32):', String(targetSg))) || 2.65;
    const community = prompt('Community / Basin / Celestial Location:', 'South Dayi / Volta Basin') || 'South Dayi';
    const distance = prompt('SI Distance (m or km):', '8.4 km') || '0 km';
    const depth = prompt('SI Depth (m or km):', '640 m') || '100 m';
    const s = solveFormula(formula);
    const entry = { isNew: true, name: name.trim(), formula: formula.trim(), massU: s ? s.massU : 70, sg, community: community.trim(), distance: distance.trim(), depth: depth.trim(), color: '#38bdf8', note: 'NEW • Pulsating After Zormelo • S.G. & SI Verified.' };
    if (scanMode === 'SPACE') { SPACE_SCANS.unshift(entry); spaceIdx = 0; }
    else { EARTH_SCANS.unshift(entry); earthIdx = 0; scanMode = 'EARTH'; }
    targetSg = sg; window.renderSearchConsole();
  };

  window.searchRunFormula = function (preset) {
    const i = document.getElementById('zmlSearchQueryIn');
    if (preset && i) i.value = preset;
    const q = i ? i.value.trim() : ''; if (!q) return;
    const res = solveFormula(q);
    if (res) { lastSolved = res; scanMode = 'SOLVER'; window.renderSearchConsole(); }
  };

  function startWaveLoop() {
    if (waveTimer) clearInterval(waveTimer);
    waveTimer = setInterval(() => {
      const c = document.getElementById('zumsWaveCanvas');
      if (!c || scanMode === 'SOLVER') { clearInterval(waveTimer); waveTimer = null; return; }
      const ctx = c.getContext('2d'), w = c.width, h = c.height;
      const obj = scanMode === 'AIR' ? AIR_SCANS[airIdx] : (scanMode === 'EARTH' ? EARTH_SCANS[earthIdx] : SPACE_SCANS[spaceIdx]);
      tick += 0.2;
      ctx.fillStyle = '#020617'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = obj.color || '#38bdf8'; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y = h * 0.5 + Math.sin(x * 0.06 + tick * 2) * (h * 0.32) * Math.cos(x * 0.02 - tick);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }, 120);
  }

  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen'); if (!scr) return;
    const air = AIR_SCANS[airIdx], earth = EARTH_SCANS[earthIdx], space = SPACE_SCANS[spaceIdx];
    const earthT = computeUnified(earth.massU, earth.sg), spaceT = computeUnified(space.massU, space.sg);
    const s = lastSolved || solveFormula('SiO2');
    const tKelvin = +(airTempC + 273.15).toFixed(2);
    const eThermal = +(Z_UC * 1.5 * 1.380649e-23 * tKelvin * 1e21).toFixed(4);

    scr.innerHTML = `
      <div style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:8px;">
        <style>
          @keyframes zmlPulse { 0%,100%{box-shadow:0 0 5px #38bdf8} 50%{box-shadow:0 0 18px #facc15} }
          .zml-new-pulse { animation: zmlPulse 1.6s infinite; }
          .zml-dom-btn { border-radius:8px;padding:6px 2px;font-size:10.5px;font-weight:800;border:none;min-height:32px; }
        </style>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <div>
            <div style="font-size:14.5px;font-weight:800;">🛰️ ZorMeLo Universal Scanner</div>
            <div style="font-size:10px;color:#38bdf8;">S.G. Primary Marker • Z_UC=0.497 (7×C=${CACHE_7X}) • 7(6.85+3.15)=70</div>
          </div>
          <button type="button" onclick="window.zumsStopCam();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;min-height:30px;font-size:11px;font-weight:700;">◀ Back</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;background:#0b1324;padding:4px;border-radius:10px;border:1px solid #1e293b;">
          <button type="button" class="zml-dom-btn" onclick="window.zumsSetDomain('AIR')" style="background:${scanMode==='AIR'?'#22c55e':'transparent'};color:${scanMode==='AIR'?'#042f2e':'#94a3b8'};">🌬️ Air</button>
          <button type="button" class="zml-dom-btn" onclick="window.zumsSetDomain('EARTH')" style="background:${scanMode==='EARTH'?'#eab308':'transparent'};color:${scanMode==='EARTH'?'#0f172a':'#94a3b8'};">🌍 Earth</button>
          <button type="button" class="zml-dom-btn" onclick="window.zumsSetDomain('SPACE')" style="background:${scanMode==='SPACE'?'#06b6d4':'transparent'};color:${scanMode==='SPACE'?'#042f2e':'#94a3b8'};">🚀 Space</button>
          <button type="button" class="zml-dom-btn" onclick="window.zumsSetDomain('GEO')" style="background:${scanMode==='GEO'?'#38bdf8':'transparent'};color:${scanMode==='GEO'?'#042f2e':'#94a3b8'};">🌦️ Geo</button>
          <button type="button" class="zml-dom-btn" onclick="window.zumsSetDomain('TOUR')" style="background:${scanMode==='TOUR'?'#f97316':'transparent'};color:#fff;">🧭 Tour</button>
          <button type="button" class="zml-dom-btn" onclick="window.zumsSetDomain('SOLVER')" style="background:${scanMode==='SOLVER'?'#a855f7':'transparent'};color:#fff;">⚛️ ZUF</button>
        </div>

        <div style="display:flex;gap:6px;">
          <input id="zmlSearchQueryIn" onkeydown="if(event.key==='Enter')window.searchRunFormula()" placeholder="Formula: SiO2, Au, Fe, 3He, CH4, C8H18, NH4+, OH•..."
            style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
          <button type="button" onclick="window.searchRunFormula()" style="background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:0 12px;font-size:11px;font-weight:800;">Solve</button>
        </div>

        ${(scanMode !== 'SOLVER' && scanMode !== 'GEO' && scanMode !== 'TOUR') ? `
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:9px;display:flex;flex-direction:column;gap:7px;">
            <div style="position:relative;height:25vh;min-height:155px;background:#020617;border-radius:9px;overflow:hidden;border:1px solid #1e293b;">
              <video id="zumsCamVid" autoplay muted playsinline style="width:100%;height:100%;object-fit:contain;"></video>
              <div id="zumsCamHint" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(2,6,23,0.85);">
                <div style="font-size:24px;">${scanMode==='AIR'?'🌬️':(scanMode==='EARTH'?'🌍':'🚀')}</div>
                <div style="font-size:11.5px;font-weight:800;">${scanMode==='AIR'?'Universal Air Quality Sensor':(scanMode==='EARTH'?'Specific Gravity (S.G.) Earth Scanner':'Universal Space & Cosmic Scanner')}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:10px;color:#fbbf24;font-weight:800;">⚖️ S.G. Marker:</span>
              <input type="number" step="0.01" min="0.0001" max="25" value="${targetSg}" onchange="window.zumsMatchBySg(this.value)" style="width:68px;background:#020617;color:#fbbf24;border:1px solid #f59e0b;border-radius:6px;padding:3px 6px;font-size:11px;font-family:monospace;font-weight:800;">
              <span style="font-size:9.5px;color:#34d399;font-family:monospace;">7×C=${CACHE_7X}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:10px;color:#38bdf8;font-weight:800;">10× Optic</span>
              <input type="range" min="1" max="10" step="0.5" value="${scanZoom}" oninput="window.zumsSetZoom(this.value)" style="flex:1;accent-color:#10b981;">
              <button type="button" onclick="window.zumsToggleTorch()" style="background:${scanTorch?'#f59e0b':'#162033'};color:${scanTorch?'#0f172a':'#fde68a'};border:1px solid #f59e0b;border-radius:7px;padding:3px 8px;font-size:10px;font-weight:800;">🔦</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;">
              <button type="button" onclick="window.zumsStartCam()" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:7px;font-size:10.5px;font-weight:800;">▶️ Cam</button>
              <button type="button" onclick="window.zumsExecuteDomainScan()" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px;font-size:10.5px;font-weight:800;">📡 Scan</button>
              <button type="button" onclick="window.zumsRegisterNewDiscovery()" style="background:#eab308;color:#0f172a;border:none;border-radius:8px;padding:7px;font-size:10.5px;font-weight:800;">✨ +New</button>
              <button type="button" onclick="window.zumsStopCam()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:8px;padding:7px;font-size:10.5px;font-weight:700;">⏹️ Stop</button>
            </div>
            <canvas id="zumsWaveCanvas" width="320" height="58" style="width:100%;height:58px;display:block;border-radius:7px;border:1px solid #1e293b;"></canvas>
          </div>
        ` : ''}

        ${scanMode === 'AIR' ? `
          <div style="background:#0f172a;border:1.5px solid ${air.color};border-left:5px solid ${air.color};border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:7px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:10px;font-weight:800;color:${air.color};">🌬️ AIR QUALITY • Z_UC=0.497 (${scanConf}% LOCK)</span>
              <div style="display:flex;gap:4px;">
                <button type="button" onclick="window.zumsCycleResult(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">◀</button>
                <button type="button" onclick="window.zumsCycleResult(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">▶</button>
              </div>
            </div>
            <div style="font-size:14px;font-weight:800;">${air.name}</div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:#070d19;padding:6px 8px;border-radius:7px;">
              <span style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">T=${tKelvin}K • E_th=${eThermal} zJ</span>
              <label style="font-size:9.5px;color:#fbbf24;font-weight:800;">°C: <input type="number" step="0.5" value="${airTempC}" onchange="window.zumsUpdateAirTemp(this.value)" style="width:48px;background:#020617;color:#fbbf24;border:1px solid #f59e0b;border-radius:5px;padding:2px 4px;font-size:10px;font-weight:800;"></label>
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              <div style="background:#070d19;padding:6px 8px;border-radius:7px;"><div style="font-size:8.5px;color:#94a3b8;">AQI &amp; PM2.5</div><div style="font-size:11px;font-weight:800;color:${air.color};">${air.aqi} • ${air.pm25} µg/m³</div></div>
              <div style="background:#070d19;padding:6px 8px;border-radius:7px;"><div style="font-size:8.5px;color:#94a3b8;">📍 COMMUNITY &amp; ALT</div><div style="font-size:10px;font-weight:700;">${air.community} (${air.altitude})</div></div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;">${air.note}</div>
          </div>
        ` : ''}

        ${scanMode === 'EARTH' ? `
          <div class="${earth.isNew ? 'zml-new-pulse' : ''}" style="background:#0f172a;border:1.5px solid ${earth.color};border-left:5px solid ${earth.color};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:10px;font-weight:800;color:${earth.color};">🌍 EARTH SCAN • S.G. ${earth.sg} PRIMARY MARKER (${scanConf}%)</span>
              <div style="display:flex;gap:4px;">
                <button type="button" onclick="window.zumsCycleResult(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">◀</button>
                <button type="button" onclick="window.zumsCycleResult(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">▶</button>
              </div>
            </div>
            <div style="font-size:13.5px;font-weight:800;">${earth.name} (${earth.formula})</div>
            <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;">S.G. ${earth.sg} • Mass: ${earth.massU} u • V₁: ${earthT.v1} mL • ZUF: ${earthT.zuf}</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📍 COMMUNITY</div><div style="font-size:10px;font-weight:700;">${earth.community}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:10px;font-family:monospace;color:#38bdf8;font-weight:800;">${earth.distance}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH</div><div style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">${earth.depth}</div></div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;">${earth.note}</div>
          </div>
        ` : ''}

        ${scanMode === 'SPACE' ? `
          <div class="${space.isNew ? 'zml-new-pulse' : ''}" style="background:#0f172a;border:1.5px solid ${space.color};border-left:5px solid ${space.color};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:10px;font-weight:800;color:${space.color};">🚀 SPACE SCAN • S.G. ${space.sg} (${scanConf}% LOCK)</span>
              <div style="display:flex;gap:4px;">
                <button type="button" onclick="window.zumsCycleResult(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">◀</button>
                <button type="button" onclick="window.zumsCycleResult(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">▶</button>
              </div>
            </div>
            <div style="font-size:13.5px;font-weight:800;">${space.name} (${space.formula})</div>
            <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;">Mass: ${space.massU} u • V₁/V₂: ${spaceT.ratio} • Gz: ${spaceT.gz} • ZUF: ${spaceT.zuf}</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">🌌 BODY / SECTOR</div><div style="font-size:10px;font-weight:700;">${space.community}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:10px;font-family:monospace;color:#38bdf8;font-weight:800;">${space.distance}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH</div><div style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">${space.depth}</div></div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;">${space.note}</div>
          </div>
        ` : ''}

        
        ${scanMode === 'GEO' ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <!-- Live Weather & Rain Tracking -->
            <div style="background:#0f172a;border:1.5px solid #38bdf8;border-left:5px solid #38bdf8;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <span id="zumsGeoSyncBadge" style="font-size:10px;font-weight:800;color:#38bdf8;">🌦️ LIVE WEATHER &amp; RAIN RADAR (${geoData.lastSync})</span>
                <button type="button" onclick="window.zumsSyncLiveGeoWeather()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:4px 9px;min-height:26px;font-size:10px;font-weight:800;">🔄 Sync Live</button>
              </div>
              <div style="font-size:12.5px;font-weight:800;color:#fff;">📍 ${geoData.place}</div>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
                <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">🌡️ TEMP (SI)</div><div style="font-size:11px;font-family:monospace;color:#fbbf24;font-weight:800;">${geoData.tempC}°C (${+(geoData.tempC+273.15).toFixed(1)}K)</div></div>
                <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">🌧️ RAIN TRACK</div><div style="font-size:11px;font-family:monospace;color:#38bdf8;font-weight:800;">${geoData.rainMm} mm/h (${geoData.precipProb}%)</div></div>
                <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">💨 WIND / RH</div><div style="font-size:11px;font-family:monospace;color:#34d399;font-weight:800;">${geoData.windMs} m/s • ${geoData.humidity}%</div></div>
              </div>
            </div>

            <!-- Real-Time USGS Earthquake Telemetry -->
            <div style="background:#0f172a;border:1.5px solid #f59e0b;border-left:5px solid #f59e0b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;">
              <div style="font-size:10px;font-weight:800;color:#fbbf24;">🌋 REAL-TIME EARTHQUAKE TELEMETRY (USGS M4.5+)</div>
              ${geoData.quakes.map(q => `
                <div style="background:#070d19;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <div style="min-width:0;">
                    <div style="font-size:11px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${q.place}</div>
                    <div style="font-size:9.5px;color:#94a3b8;">⬇️ Depth: ${q.depthKm} km • 🕒 ${q.time}</div>
                  </div>
                  <span style="font-size:11px;font-family:monospace;font-weight:800;background:#451a03;color:#fbbf24;border:1px solid #f59e0b;padding:2px 7px;border-radius:999px;white-space:nowrap;">M ${q.mag}</span>
                </div>
              `).join('')}
            </div>

            <!-- Global & Regional Volcano Detection -->
            <div style="background:#0f172a;border:1.5px solid #ef4444;border-left:5px solid #ef4444;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:5px;">
              <div style="font-size:10px;font-weight:800;color:#f87171;">🔥 VOLCANO DETECTION &amp; THERMAL WATCH</div>
              ${geoData.volcanoes.map(v => `
                <div style="background:#070d19;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;">
                  <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#fca5a5;"><span>${v.name}</span><span>⬆️ ${v.elev}</span></div>

                  <div style="font-size:10px;color:#cbd5e1;margin-top:2px;">${v.region} • ${v.status}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        
        ${scanMode === 'TOUR' ? `
          ${(() => {
            const route = TOUR_ROUTES[tourRouteKey];
            const stop = route.stops[tourStopIdx % route.stops.length];
            return `<div id="zumsTourCard" style="background:radial-gradient(circle at top right,#1e293b 0%,#0b1324 80%);border:1.5px solid #f97316;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <select onchange="window.zumsSelectTourRoute(this.value)" style="flex:1;background:#020617;color:#fb923c;border:1px solid #f97316;border-radius:8px;padding:5px 8px;font-size:11px;font-weight:800;">
                  <option value="GHANA_VOLTA" ${tourRouteKey==='GHANA_VOLTA'?'selected':''}>🇬🇭 Volta Basin &amp; Ghana Expedition (5 Stops)</option>
                  <option value="SPACE_COSMOS" ${tourRouteKey==='SPACE_COSMOS'?'selected':''}>🚀 Earth-to-Deep-Space Cosmic Tour (4 Stops)</option>
                  <option value="INFINITE_UNIVERSE" ${tourRouteKey==='INFINITE_UNIVERSE'?'selected':''}>♾️ Infinite Universe Continuous Scan (All Sectors)</option>
                </select>
                <span style="font-size:10.5px;font-weight:800;color:#34d399;white-space:nowrap;">${(tourStopIdx % route.stops.length) + 1} / ${route.stops.length}</span>
              </div>

              <div style="background:#070d19;border-left:4px solid #f97316;border-radius:8px;padding:9px;">
                <div style="font-size:10px;font-weight:800;color:#fb923c;">🧭 UNIVERSAL EXPLORER TOUR CENTER</div>
                <div style="font-size:14px;font-weight:800;color:#fff;margin:2px 0;">${stop.name}</div>
                <div style="font-size:10.5px;font-family:monospace;color:#38bdf8;">🌐 ${stop.coords}</div>
              </div>

              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">

                <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:10px;font-family:monospace;color:#38bdf8;font-weight:800;">${stop.dist}</div></div>
                <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH/ALT</div><div style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">${stop.depth}</div></div>
                <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">⚖️ S.G. / FORMULA</div><div style="font-size:10px;font-family:monospace;color:#fbbf24;font-weight:800;">${stop.sg}</div></div>
              </div>

              <div style="background:#070d19;padding:8px 10px;border-radius:8px;font-size:11.5px;color:#e2e8f0;line-height:1.45;">${stop.note}</div>

              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
                <button type="button" onclick="window.zumsStepTour(-1)" style="background:#162033;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:800;">◀ Prev</button>
                <button type="button" onclick="window.zumsToggleTourPlay()" style="background:${tourPlaying?'#b91c1c':'#10b981'};color:${tourPlaying?'#fff':'#042f2e'};border:none;border-radius:8px;padding:7px;font-size:11px;font-weight:800;">${tourPlaying?'⏹️ Stop Tour':'🎙️ Start Tour'}</button>
                <button type="button" onclick="window.zumsStepTour(1)" style="background:#162033;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:800;">Next ▶</button>
              </div>
            </div>`;
          })()}
        ` : ''}

        ${scanMode === 'SOLVER' ? `
          <div style="background:#0f172a;border:1.5px solid #a855f7;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              ${['SiO2','Au','Fe','3He','CH4','C8H18','NH4+','SO4^2-','OH•'].map(x => `<button type="button" onclick="window.searchRunFormula('${x}')" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;border-radius:6px;padding:3px 7px;font-size:10px;font-family:monospace;font-weight:800;">${x}</button>`).join('')}
            </div>
            <div style="background:#070d19;border-left:4px solid #a855f7;padding:9px;border-radius:8px;">
              <div style="font-size:10px;font-weight:800;color:#a855f7;">${s.cat.toUpperCase()}</div>
              <div style="font-size:15px;font-weight:800;">${s.formula} • SI Mass: <span style="color:#38bdf8;">${s.massU} u</span></div>
              <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;margin-top:3px;">ZUF-70: ${s.zuf} • Zc = 100 • V₁ = ${s.v1} mL • V₁/V₂ = ${s.ratio} • Gz = ${s.gz}</div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
    if (scanMode !== 'SOLVER' && scanMode !== 'GEO' && scanMode !== 'TOUR') startWaveLoop();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: '🛰️ ZorMeLo Universal Scanner', html: '' };
  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) { origOpen.apply(this, arguments); if (k === 'search') window.renderSearchConsole(); };
  }
})();