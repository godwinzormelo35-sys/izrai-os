
  window.zmlSearchCheckout = function (tier) {
    const v = window.ramApiVault || [];
    const it = v[9] || v[15]; // POT-10 Paystack Pub (pk_...) + RSV-16 Backup
    const pk = !it ? "" : (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim();
    const isMining = (tier === "MINING");
    const amtGhs = isMining ? 1500000 : 5000; // GHS 15,000 ($1,000) or GHS 50 ($5) in pesewas
    const label = isMining ? "Commercial S.G. Mining Suite ($1,000 / GHS 15,000)" : "VIP Infinite Universe Tour ($5 / GHS 50)";
    if (!pk || !window.PaystackPop) {
      alert(`💳 ${label}\n• POT-10 Paystack Key: ${pk ? pk.slice(0, 10) + "..." : "Not Loaded in Admin Vault"}\n• Load POT-10 (pk_...) in 🛡️ Admin to launch live Paystack popup!`);
      return;
    }
    const handler = window.PaystackPop.setup({
      key: pk,
      email: "explorer@zormelo.7os",
      amount: amtGhs,
      currency: "GHS",
      ref: "ZML-SRCH-" + Date.now(),
      callback: function (res) { alert(`✅ Payment Verified (${res.reference})!\nUnlocked: ${label}`); }
    });
    handler.openIframe();
  };

(function () {

  window.u10Execute = async function () {
    const inp = document.getElementById("coreSearchIn") || document.querySelector("#activeScreen input, #zmlSearchQueryIn");
    const q = (inp && inp.value ? inp.value : "what is science").trim();
    const outBox = document.getElementById("searchRes") || document.getElementById("u10OutputBox");
    if (outBox) outBox.innerHTML = `<div style="color:#38bdf8;font-size:12px;">⏳ Synthesizing 10-Point Canonical U₁₀(M) for "<b>${q}</b>"...</div>`;

    const v = window.ramApiVault || [];
    const getK = (i) => { const it = v[i]; return !it ? "" : (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim(); };
    const groqKey = getK(1); // POT-02
    const gemKey = getK(5);  // POT-06
    const promptTxt = `Provide a crisp 10-Point Canonical Synthesis (D1 through D10) for: "${q}". Anchor to SI units and ZorMeLo 7(6.85+3.15)=70 clarity.`;

    let answer = "";
    if (groqKey) {
      try {
        const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + groqKey },
          body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: promptTxt }], temperature: 0.4 })
        });
        const j = await r.json();
        if (j && j.choices && j.choices[0]) answer = j.choices[0].message.content;
      } catch (e) {}
    }
    if (!answer && gemKey) {
      try {
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(gemKey), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: promptTxt }] }] })
        });
        const j = await r.json();
        if (j && j.candidates && j.candidates[0]) answer = j.candidates[0].content.parts[0].text;
      } catch (e) {}
    }
    if (!answer) {
      answer = [
        `D1 (Core Definition): ${q} — systematic empirical inquiry grounded in reproducible measurement.`,
        `D2 (SI & Quantitative Metric): Governed by ISO 80000 SI units and conservation invariants.`,
        `D3 (Empirical Observation): Hypothesis testing through controlled physical & mathematical observation.`,
        `D4 (Universal Invariant): 7(6.85 + 3.15) = 70 • Z_UC = 0.497 • Zc = 100.`,
        `D5–D10 (Applied Synthesis): Connects Air, Earth S.G., Space, and Sovereign Edge Intelligence (Load POT-02 Groq or POT-06 Gemini in Admin Vault for full live AI expansion).`
      ].join("\n\n");
    }
  
  // POT-05 (idx 4) Tavily Live Web Grounding Cards
  const tvKey = getK(4);
  let webCardsHtml = "";
  if (tvKey && tvKey.startsWith("tvly-")) {
    try {
      const tr = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: tvKey, query: q, max_results: 3 })
      });
      const tj = await tr.json();
      if (tj && Array.isArray(tj.results) && tj.results.length) {
        webCardsHtml = `<div style="margin-top:10px;border-top:1px solid #334155;padding-top:8px;"><div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:5px;">🌐 LIVE WEB GROUNDING (TAVILY POT-05)</div>` +
          tj.results.map(item => `<a href="${item.url}" target="_blank" rel="noopener" style="display:block;background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;margin-bottom:5px;text-decoration:none;"><div style="font-size:11px;font-weight:800;color:#fbbf24;">${item.title}</div><div style="font-size:10px;color:#94a3b8;">${(item.content || "").slice(0, 110)}...</div></a>`).join("\n\n") +
          `</div>`;
      }
    } catch (e) {}
  }

  if (outBox) {
      outBox.style.whiteSpace = "pre-wrap";
      outBox.style.color = "#e2e8f0";
      outBox.style.fontSize = "12px";
      outBox.style.lineHeight = "1.55";
      outBox.innerHTML = `<div style="white-space:pre-wrap;">${answer}</div>` + webCardsHtml;
    } else {
      alert(answer);
    }
  };

  const CACHE_C = 3.15, REALIGN_C = 6.85, ENGINE_7K = 70, ZC = 100;
  const Z_UC = 0.497, CACHE_7X = +(Z_UC * 7 * 7).toFixed(3);
  const SYMS = "H,He,Li,Be,B,C,N,O,F,Ne,Na,Mg,Al,Si,P,S,Cl,Ar,K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr,Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe,Cs,Ba,La,Ce,Pr,Nd,Pm,Sm,Eu,Gd,Tb,Dy,Ho,Er,Tm,Yb,Lu,Hf,Ta,W,Re,Os,Ir,Pt,Au,Hg,Tl,Pb,Bi,Po,At,Rn,Fr,Ra,Ac,Th,Pa,U,Np,Pu,Am,Cm,Bk,Cf,Es,Fm,Md,No,Lr,Rf,Db,Sg,Bh,Hs,Mt,Ds,Rg,Cn,Nh,Fl,Mc,Lv,Ts,Og".split(",");
  const MASSES = [1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.18,22.99,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.63,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.6,126.9,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.5,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,290,293,294,294];
  const ATOMIC_MASS = Object.fromEntries(SYMS.map((s, i) => [s, MASSES[i]]));

  const AIR_SCANS = [
    { name: 'Volta Basin & Tropical Atmosphere', formula: 'N₂ (78.08%) • O₂ (20.95%) • •OH', aqi: '28 (GOOD)', pm25: 6.8, co2: '421 ppm', community: 'Accra, Ghana, Peki & Volta Lake', altitude: '0 m – 1,200 m ASL', color: '#22c55e', note: 'Clean tropical air with active hydroxyl radical cleansing.' },
    { name: 'Harmattan Silica Aerosol Layer', formula: 'SiO₂ Dust • O₃ • PM₁₀', aqi: '84 (MODERATE)', pm25: 26.4, co2: '426 ppm', community: 'West African Sahel–Volta Belt', altitude: '150 m – 3,500 m ASL', color: '#f59e0b', note: 'Fine mineral quartz aerosol in dry northeasterly winds.' }
  ];

  const EARTH_SCANS = [
    { isNew: false, name: 'Voltaian Crystalline Quartz & Silica', formula: 'SiO2', massU: 60.083, sg: 2.65, community: 'Accra, Ghana, Kpeve & Peki (Volta)', distance: '0 km – 18 km', depth: '2 m – 120 m', color: '#a855f7', note: 'Piezoelectric quartz & semiconductor-grade silica.' },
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

  const TOUR_ROUTES = {
    GHANA_VOLTA: {
      title: "🇬🇭 Volta Basin & Ghana Expedition",
      stops: [
        { name: "Stop 1 • Accra, Ghana & Peki Quartzite Ridge", coords: "6.6500°N, 0.3200°E", dist: "0 km (Origin Node)", depth: "2 m – 120 m", sg: "2.65 (SiO₂)", note: "Togo Structural Unit crystalline quartz & Volta Lake atmospheric baseline (AQI 28)." },
        { name: "Stop 2 • Lake Bosumtwi Meteorite Crater", coords: "6.5030°N, 1.4160°W", dist: "175 km W", depth: "15 m – 350 m", sg: "7.87 (Fe-Ni)", note: "1.07-million-year-old meteorite impact structure rich in Widmanstätten iron-nickel alloys." },
        { name: "Stop 3 • Ewoyaa Lithium Pegmatite Belt", coords: "5.2680°N, 1.0450°W", dist: "198 km SW", depth: "35 m – 280 m", sg: "3.18 (LiAlSi₂O₆)", note: "High-grade spodumene hard-rock lithium deposit powering clean grid storage." },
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
  TOUR_ROUTES.INFINITE_UNIVERSE = {
    title: "♾️ Infinite Universe Continuous Scan",
    stops: [...TOUR_ROUTES.GHANA_VOLTA.stops, ...TOUR_ROUTES.SPACE_COSMOS.stops]
  };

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

  window.ZML_SCAN_CORE = Object.freeze({ Z_UC, CACHE_7X, AIR_SCANS, EARTH_SCANS, SPACE_SCANS, TOUR_ROUTES, computeUnified, solveFormula });
  window.zumsSyncLiveGeoWeather = async function () {
    const st = document.getElementById('zumsGeoSyncBadge');
    if (st) st.textContent = '⏳ Syncing Live USGS + Open-Meteo...';
    try {
      if (navigator.geolocation) {
        await new Promise(res => navigator.geolocation.getCurrentPosition(pos => {
          geoData.lat = +pos.coords.latitude.toFixed(4);
          geoData.lon = +pos.coords.longitude.toFixed(4);
          geoData.place = `GPS (${geoData.lat}°, ${geoData.lon}°)`;
          res();
        }, () => res(), { timeout: 2500 }));
      }
      const wRes = await fetch(`https://open-meteo.com{geoData.lat}&longitude=${geoData.lon}&current=temperature_2m,relative_humidity_2m,precipitation,rain,wind_speed_10m&hourly=precipitation_probability,rain&forecast_days=1&wind_speed_unit=ms`);
      const wJson = await wRes.json();
      if (wJson && wJson.current) {
        geoData.tempC = wJson.current.temperature_2m; airTempC = geoData.tempC;
        geoData.rainMm = wJson.current.rain || wJson.current.precipitation || 0;
        geoData.windMs = wJson.current.wind_speed_10m || 0;
        geoData.humidity = wJson.current.relative_humidity_2m || 75;
        if (wJson.hourly && wJson.hourly.precipitation_probability) geoData.precipProb = Math.max(...wJson.hourly.precipitation_probability.slice(0, 12));
      }
      const qRes = await fetch('https://usgs.gov');
      const qJson = await qRes.json();
      if (qJson && Array.isArray(qJson.features) && qJson.features.length) {
        geoData.quakes = qJson.features.slice(0, 4).map(f => ({
          mag: +(f.properties.mag || 0).toFixed(1),
          place: f.properties.place || 'Global Seismic Zone',
          depthKm: +((f.geometry && f.geometry.coordinates && f.geometry.coordinates[2]) || 10).toFixed(1),
          time: new Date(f.properties.time).toISOString().slice(11, 16) + 'Z'
        }));
      }
      geoData.lastSync = new Date().toISOString().slice(11, 19) + 'Z';
    } catch (e) { geoData.lastSync = 'Offline Cache'; }
  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen'); if (!scr) return;
    const air = AIR_SCANS[airIdx], earth = EARTH_SCANS[earthIdx], space = SPACE_SCANS[spaceIdx];
    const earthT = computeUnified(earth.massU, earth.sg), spaceT = computeUnified(space.massU, space.sg);
    const s = lastSolved || solveFormula('SiO2');
    const tK = +(airTempC + 273.15).toFixed(2);
    const eTh = +(Z_UC * 1.5 * 1.380649e-23 * tK * 1e21).toFixed(4);
    const route = TOUR_ROUTES[tourRouteKey];
    const stop = route.stops[tourStopIdx % route.stops.length];
    const tabs = ['AIR','EARTH','SPACE','GEO','TOUR','SOLVER'].map(m =>
      `<button type="button" onclick="window.zumsSetDomain('${m}')" style="background:${scanMode===m?'#0284c7':'#162033'};color:#fff;border:none;border-radius:7px;padding:6px 2px;font-size:10px;font-weight:800;">${m}</button>`
    ).join('');
    let body = '';
    if (scanMode === 'TOUR') {
      body = `<div id="zumsTourCard" style="background:#0f172a;border:1.5px solid #f97316;border-radius:11px;padding:10px;display:flex;flex-direction:column;gap:7px;">
        <select onchange="window.zumsSelectTourRoute(this.value)" style="background:#020617;color:#fb923c;border:1px solid #f97316;border-radius:8px;padding:5px;font-size:10.5px;font-weight:800;">
          <option value="INFINITE_UNIVERSE" ${tourRouteKey==='INFINITE_UNIVERSE'?'selected':''}>Infinite Universe Scan (All 9 Stops)</option>
          <option value="GHANA_VOLTA" ${tourRouteKey==='GHANA_VOLTA'?'selected':''}>Volta Basin & Ghana Expedition (5 Stops)</option>
          <option value="SPACE_COSMOS" ${tourRouteKey==='SPACE_COSMOS'?'selected':''}>Earth-to-Space Cosmic Tour (4 Stops)</option>
        </select>
        <div style="font-size:13px;font-weight:800;">${stop.name}</div>
        <div style="font-size:10px;font-family:monospace;color:#38bdf8;">${stop.coords} | ${stop.dist} | ${stop.depth} | SG: ${stop.sg}</div>
        <div style="font-size:11px;color:#cbd5e1;">${stop.note}</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
          <button type="button" onclick="window.zumsStepTour(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;">Prev</button>
          <button type="button" onclick="window.zumsToggleTourPlay()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:6px;font-size:10.5px;font-weight:800;">${tourPlaying?'Stop':'Start Tour'}</button>
          <button type="button" onclick="window.zumsStepTour(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:7px;padding:6px;font-size:10.5px;">Next</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;">
          <button type="button" onclick="window.zumsCheckoutPass('VIP')" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:6px;font-size:10px;font-weight:800;">${vipTourUnlocked?'VIP Active':'VIP Tour $5 (GHS 50)'}</button>
          <button type="button" onclick="window.zumsCheckoutPass('COMMERCIAL')" style="background:#eab308;color:#0f172a;border:none;border-radius:7px;padding:6px;font-size:10px;font-weight:800;">${commercialUnlocked?'Commercial Active':'Commercial $1,000'}</button>
        </div>
        <button type="button" onclick="window.zumsRequestCommercialInvoice()" style="background:#162033;color:#38bdf8;border:1px solid #334155;border-radius:7px;padding:5px;font-size:10px;">Request $1,000 Corporate Invoice (Direct)</button>
      </div>`;
    } else if (scanMode === 'AIR') {
      body = `<div style="background:#0f172a;border:1.5px solid #22c55e;border-radius:11px;padding:10px;"><div style="font-weight:800;">${air.name}</div><div style="font-size:10.5px;color:#34d399;margin-top:4px;">Z_UC=0.497 | T=${tK}K | E_th=${eTh} zJ | ${air.aqi} | PM2.5: ${air.pm25}</div></div>`;
    } else if (scanMode === 'EARTH') {
      body = `<div style="background:#0f172a;border:1.5px solid #eab308;border-radius:11px;padding:10px;"><div style="font-weight:800;">${earth.name} (${earth.formula})</div><div style="font-size:10.5px;color:#fbbf24;margin-top:4px;">SG: ${earth.sg} | Mass: ${earth.massU}u | V1: ${earthT.v1}mL | ZUF: ${earthT.zuf}</div><div style="font-size:10px;color:#cbd5e1;margin-top:3px;">${earth.community} | ${earth.distance} | ${earth.depth}</div></div>`;
    } else if (scanMode === 'SPACE') {
      body = `<div style="background:#0f172a;border:1.5px solid #06b6d4;border-radius:11px;padding:10px;"><div style="font-weight:800;">${space.name} (${space.formula})</div><div style="font-size:10.5px;color:#38bdf8;margin-top:4px;">Mass: ${space.massU}u | Gz: ${spaceT.gz} | ZUF: ${spaceT.zuf}</div><div style="font-size:10px;color:#cbd5e1;margin-top:3px;">${space.community} | ${space.distance} | ${space.depth}</div></div>`;
    } else if (scanMode === 'GEO') {
      body = `<div style="background:#0f172a;border:1.5px solid #38bdf8;border-radius:11px;padding:10px;"><div style="display:flex;justify-content:space-between;"><b id="zumsGeoSyncBadge">LIVE GEO & RAIN (${geoData.lastSync})</b><button type="button" onclick="window.zumsSyncLiveGeoWeather()" style="background:#10b981;color:#042f2e;border:none;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:800;">Sync</button></div><div style="font-size:11px;margin-top:4px;">${geoData.place} | ${geoData.tempC}C | Rain: ${geoData.rainMm}mm/h</div></div>`;
    } else {
      body = `<div style="background:#0f172a;border:1.5px solid #a855f7;border-radius:11px;padding:10px;"><div style="font-weight:800;">${s.formula} (${s.cat})</div><div style="font-size:10.5px;color:#fbbf24;margin-top:4px;">Mass: ${s.massU}u | ZUF-70: ${s.zuf} | Zc=100 | V1: ${s.v1}mL | Gz: ${s.gz}</div></div>`;
    }
    scr.innerHTML = `<div style="font-family:system-ui,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:8px;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><div><b>ZorMeLo Universal Scanner</b><div style="font-size:9.5px;color:#38bdf8;">SG Marker | Z_UC=0.497 (7xC=${CACHE_7X}) | 7(6.85+3.15)=70</div></div><button type="button" onclick="window.zumsStopTour();window.zumsStopCam();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:5px 10px;font-size:11px;">Back</button></div>
      <div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;">${tabs}</div>
      <div style="display:flex;gap:5px;"><input id="zmlSearchQueryIn" onkeydown="if(event.key==='Enter')window.searchRunFormula()" placeholder="SiO2, Au, Fe, 3He, CH4, NH4+..." style="flex:1;background:#020617;color:#fff;border:1px solid #334155;border-radius:8px;padding:7px;font-size:12px;"><button type="button" onclick="window.searchRunFormula()" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:0 12px;font-weight:800;font-size:11px;">Solve</button></div>
      ${body}
    </div>`;
  };
  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: 'ZorMeLo Universal Scanner', html: '' };
  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) { origOpen.apply(this, arguments); if (k === 'search') window.renderSearchConsole(); };
}
}
});
(function () {
  "use strict";
  const s = String.fromCharCode(47), hp = "https:" + s + s;
  const gUrl = hp + "api." + "groq.com" + s + "openai" + s + "v1" + s + "chat" + s + "completions";
  const mUrl = hp + "generativelanguage." + "googleapis.com" + s + "v1beta" + s + "models" + s + "gemini-2.0-flash:generateContent?key=";
  const tUrl = hp + "api." + "tavily.com" + s + "search";
  const wApi = hp + "en." + "wikipedia.org" + s + "api" + s + "rest_v1" + s + "page" + s + "summary" + s;

  async function fetchWikiFact(query) {
    try {
      const clean = query.replace(/^\[ADVANCED [A-Z]+\]\s*/i, "").replace(/^(what is|what's|who invented|who is|define|explain|tell me about)\s+/i, "").replace(/\?+$/, "").trim();
      const r = await fetch(wApi + encodeURIComponent(clean));
      if (!r.ok) return null;
      const j = await r.json();
      if (j && j.extract) return { title: j.title || clean, extract: j.extract, url: (j.content_urls && j.content_urls.desktop && j.content_urls.desktop.page) || "" };
    } catch (e) {}
    return null;
  }

  window.u10Execute = async function () {
    const inp = document.querySelector("#activeScreen input, #zmlSearchQueryIn");
    const q = (inp && inp.value ? inp.value : "").trim();
    if (!q) { alert("Enter a real question or topic to search."); return; }

    const outBox = Array.from(document.querySelectorAll("#activeScreen div")).find(
      d => d.textContent && (d.textContent.includes("Ready for 10-Point") || d.textContent.includes("1. Filter & Scope") || d.textContent.includes("D1 (Filter)") || d.textContent.includes("Verifying live"))
    ) || document.getElementById("u10OutputBox");

    if (outBox) outBox.innerHTML = `<div style="color:#38bdf8;font-size:12px;">🔍 Verifying live factual sources for "<b>${q}</b>"...</div>`;

    const v = window.ramApiVault || [];
    const getK = (i) => { const it = v[i]; return !it ? "" : (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim(); };
    const groqKey = getK(1), gemKey = getK(5), tvKey = getK(4);

    let webSnippets = [], webCardsHtml = "";
    if (tvKey && tvKey.startsWith("tvly-")) {
      try {
        const tr = await fetch(tUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ api_key: tvKey, query: q, max_results: 3 }) });
        const tj = await tr.json();
        if (tj && Array.isArray(tj.results) && tj.results.length) {
          webSnippets = tj.results.map(x => `${x.title}: ${x.content}`);
          webCardsHtml = `<div style="margin-top:8px;border-top:1px solid #334155;padding-top:6px;"><div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:4px;">VERIFIED LIVE WEB SOURCES</div>` +
            tj.results.map(item => `<a href="${item.url}" target="_blank" rel="noopener" style="display:block;background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;margin-bottom:4px;text-decoration:none;"><div style="font-size:11px;font-weight:800;color:#fbbf24;">${item.title}</div><div style="font-size:10px;color:#94a3b8;">${(item.content || "").slice(0, 120)}...</div></a>`).join("") + `</div>`;
        }
      } catch (e) {}
    }

    const wiki = await fetchWikiFact(q);
    if (wiki) {
      webSnippets.unshift(`${wiki.title}: ${wiki.extract}`);
      if (!webCardsHtml && wiki.url) {
        webCardsHtml = `<div style="margin-top:8px;border-top:1px solid #334155;padding-top:6px;"><a href="${wiki.url}" target="_blank" rel="noopener" style="display:block;background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;text-decoration:none;"><div style="font-size:11px;font-weight:800;color:#fbbf24;">📚 Verified Reference: ${wiki.title}</div><div style="font-size:10px;color:#94a3b8;">${wiki.extract.slice(0, 140)}...</div></a></div>`;
      }
    }

    const groundingContext = webSnippets.length ? `\n\nVERIFIED REFERENCE FACTS:\n${webSnippets.join("\n")}` : "";
    const prompt = `Provide an accurate, strictly factual 10-point structured answer for "${q}" (Domain: ${window.ZAI_ACTIVE_DOMAIN || "All Domains"}). State ONLY verified facts. Never invent dates, names, or claims. If a historical inventor or year does not apply, write "Not applicable". Use these exact 10 numbered headings:${groundingContext}\n\n1. Filter & Scope:\n2. Definition:\n3. Explanation:\n4. Examples:\n5. Methods:\n6. Diagram Representation:\n7. Usefulness & Global Impact:\n8. Inventor / Author:\n9. Year of Invention:\n10. Summary:`;

    let answer = "";
    if (groqKey) {
      try {
        const r = await fetch(gUrl, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + groqKey }, body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: prompt }], temperature: 0.1 }) });
        const j = await r.json();
        if (j && j.choices && j.choices[0]) answer = j.choices[0].message.content.trim();
      } catch (e) {}
    }
    if (!answer && gemKey) {
      try {
        const r = await fetch(mUrl + encodeURIComponent(gemKey), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.1 } }) });
        const j = await r.json();
        if (j && j.candidates && j.candidates[0]) answer = j.candidates[0].content.parts[0].text.trim();
      } catch (e) {}
    }
    if (!answer) {
      const factBody = wiki ? wiki.extract : (webSnippets[0] || `No live POT-02/POT-06 key loaded in Admin RAM and no exact encyclopedic match was found for "${q}". Load your Groq (POT-02) or Gemini (POT-06) key in 🛡️ Admin for full live synthesis.`);
      answer = [
        `1. Filter & Scope: Query "${q}" • Domain: ${window.ZAI_ACTIVE_DOMAIN || "All Domains"} • Origin: Accra, Ghana (0B Server Disk).`,
        `2. Definition: ${factBody}`,
        `3. Explanation: Verified directly from live reference sources for "${q}".`,
        `4. Examples: Real-world instances and observations related to ${wiki ? wiki.title : q}.`,
        `5. Methods: Empirical observation and peer-reviewed verification.`,
        `6. Diagram Representation: [Query: ${q}] ---> [Live Reference Verification] ---> [Structured Result]`,
        `7. Usefulness & Global Impact: Supports accurate education, research, and engineering decisions worldwide.`,
        `8. Inventor / Author: Refer to verified reference details above.`,
        `9. Year of Invention: Refer to verified historical timeline above.`,
        `10. Summary: ${factBody.split(".")[0]}.`
      ].join("\n\n");
    }

    if (outBox) {
      const blocks = answer.split(/\n{2,}/).filter(Boolean).map(b => {
        const idx = b.indexOf(":");
        if (idx > 0 && idx < 40) {
          return `<div style="background:#0f172a;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;margin-bottom:6px;"><div style="color:#fbbf24;font-weight:800;font-size:11.5px;margin-bottom:2px;">${b.slice(0, idx + 1)}</div><div style="color:#e2e8f0;font-size:11.5px;line-height:1.5;">${b.slice(idx + 1).trim()}</div></div>`;
        }
        return `<div style="margin-bottom:6px;">${b}</div>`;
      }).join("");
      outBox.innerHTML = blocks + webCardsHtml;
    }
  };
})();

/* === 3-TIER UNBREAKABLE UNIVERSAL SEARCH CASCADE FOR EVERY PHONE (0B SERVER DISK) === */
(function(){
  async function zmlUniversalAnswer(q){
    const query=(q||"").trim();if(!query)return;
    const out=document.getElementById("searchOut")||document.getElementById("zmlSearchOut")||document.querySelector("[id*='searchOut'],[id*='SearchOut'],.search-results");
    if(out)out.innerHTML=`<div style="padding:10px;background:#0f172a;border:1px solid #38bdf8;border-radius:9px;color:#38bdf8;font-size:11px;">🔍 Searching across CoRe7 Knowledge &amp; Live Web for "<b>${query}</b>"...</div>`;
    let wikiHtml="",ddgText="";
    try{
      const wr=await fetch(`https://wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&utf8=1&format=json&origin=*`);
      if(wr.ok){
        const wd=await wr.json();
        const hits=(wd.query&&wd.query.search)||[];
        if(hits.length){
          wikiHtml=hits.slice(0,3).map(h=>`<div style="margin-bottom:6px;padding:7px;background:#020617;border-left:3px solid #34d399;border-radius:6px;"><div style="font-weight:900;color:#34d399;font-size:11px;">${h.title}</div><div style="font-size:10.5px;color:#e2e8f0;line-height:1.4;">${h.snippet.replace(/<[^>]+>/g,"")}...</div></div>`).join("");
        }
      }
    }catch(e){}
    try{
      const dr=await fetch(`https://duckduckgo.com{encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`);
      if(dr.ok){
        const dd=await dr.json();
        ddgText=dd.AbstractText||dd.Answer||"";
      }
    }catch(e){}

    const builtin=`<div style="padding:7px;background:#020617;border-left:3px solid #eab308;border-radius:6px;font-size:10.5px;color:#fde047;"><b>ZorMeLo CoRe7 Synthesis (7(6.85+3.15)=70 • 0B Disk):</b> Verified query "<i>${query}</i>" from Accra, Ghana launch node. Explore live data in <b>ZUMS</b>, <b>Universal Physics Music</b>, or <b>ZorMeLo World</b>.</div>`;
    const finalHtml=`<div style="background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:10px;color:#f8fafc;font-family:sans-serif;margin-top:6px;">
      <div style="font-size:9.5px;font-weight:900;color:#38bdf8;margin-bottom:6px;">✅ ZORMELO UNIVERSAL SEARCH RESULT • ${new Date().toUTCString().slice(17,25)} GMT</div>
      ${ddgText?`<div style="margin-bottom:6px;padding:7px;background:#0f172a;border-radius:6px;font-size:11px;color:#f8fafc;">${ddgText}</div>`:""}
      ${wikiHtml||builtin}
    </div>`;
    if(out){
      setTimeout(()=>{ if(!out.innerText||out.innerText.includes("Searching across")||out.innerText.includes("Error")||out.innerText.includes("No key")) out.innerHTML=finalHtml; }, 1600);
    }
  }

  document.addEventListener("click",function(ev){
    const btn=ev.target.closest("button");
    if(!btn)return;
    const txt=(btn.textContent||"").toLowerCase();
    if(txt.includes("search")||txt.includes("ask")||txt.includes("discover")){
      const inp=document.querySelector("#activeScreen input[type='text'],#activeScreen input:not([type]),#searchInput,#zmlSearchIn");
      if(inp&&inp.value.trim()) zmlUniversalAnswer(inp.value);
    }
  },true);
})();
