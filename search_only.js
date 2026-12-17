(function () {
  const CORE_COUNT = 7;
  const CACHE_C = 3.15;
  const REALIGN_C = 6.85; // Constant invariant: 7(6.85 + 3.15) = 70
  const ENGINE_7K = 70;

  // Complete 118 IUPAC Periodic Elements Database (Z, Symbol, Name, Atomic Mass u, Periodic Group)
  const ELEMENTS_118 = [
    [1,'H','Hydrogen',1.008,'NONMETAL'],[2,'He','Helium',4.0026,'NOBLE'],[3,'Li','Lithium',6.94,'ALKALI'],[4,'Be','Beryllium',9.0122,'ALKALINE'],
    [5,'B','Boron',10.81,'METALLOID'],[6,'C','Carbon',12.011,'NONMETAL'],[7,'N','Nitrogen',14.007,'NONMETAL'],[8,'O','Oxygen',15.999,'NONMETAL'],
    [9,'F','Fluorine',18.998,'HALOGEN'],[10,'Ne','Neon',20.180,'NOBLE'],[11,'Na','Sodium',22.990,'ALKALI'],[12,'Mg','Magnesium',24.305,'ALKALINE'],
    [13,'Al','Aluminum',26.982,'POST_TRANS'],[14,'Si','Silicon',28.085,'METALLOID'],[15,'P','Phosphorus',30.974,'NONMETAL'],[16,'S','Sulfur',32.06,'NONMETAL'],
    [17,'Cl','Chlorine',35.45,'HALOGEN'],[18,'Ar','Argon',39.948,'NOBLE'],[19,'K','Potassium',39.098,'ALKALI'],[20,'Ca','Calcium',40.078,'ALKALINE'],
    [21,'Sc','Scandium',44.956,'TRANSITION'],[22,'Ti','Titanium',47.867,'TRANSITION'],[23,'V','Vanadium',50.942,'TRANSITION'],[24,'Cr','Chromium',51.996,'TRANSITION'],
    [25,'Mn','Manganese',54.938,'TRANSITION'],[26,'Fe','Iron',55.845,'TRANSITION'],[27,'Co','Cobalt',58.933,'TRANSITION'],[28,'Ni','Nickel',58.693,'TRANSITION'],
    [29,'Cu','Copper',63.546,'TRANSITION'],[30,'Zn','Zinc',65.38,'TRANSITION'],[31,'Ga','Gallium',69.723,'POST_TRANS'],[32,'Ge','Germanium',72.630,'METALLOID'],
    [33,'As','Arsenic',74.922,'METALLOID'],[34,'Se','Selenium',78.971,'NONMETAL'],[35,'Br','Bromine',79.904,'HALOGEN'],[36,'Kr','Krypton',83.798,'NOBLE'],
    [37,'Rb','Rubidium',85.468,'ALKALI'],[38,'Sr','Strontium',87.62,'ALKALINE'],[39,'Y','Yttrium',88.906,'TRANSITION'],[40,'Zr','Zirconium',91.224,'TRANSITION'],
    [41,'Nb','Niobium',92.906,'TRANSITION'],[42,'Mo','Molybdenum',95.95,'TRANSITION'],[43,'Tc','Technetium',98.0,'TRANSITION'],[44,'Ru','Ruthenium',101.07,'TRANSITION'],
    [45,'Rh','Rhodium',102.91,'TRANSITION'],[46,'Pd','Palladium',106.42,'TRANSITION'],[47,'Ag','Silver',107.87,'TRANSITION'],[48,'Cd','Cadmium',112.41,'TRANSITION'],
    [49,'In','Indium',114.82,'POST_TRANS'],[50,'Sn','Tin',118.71,'POST_TRANS'],[51,'Sb','Antimony',121.76,'METALLOID'],[52,'Te','Tellurium',127.60,'METALLOID'],
    [53,'I','Iodine',126.90,'HALOGEN'],[54,'Xe','Xenon',131.29,'NOBLE'],[55,'Cs','Cesium',132.91,'ALKALI'],[56,'Ba','Barium',137.33,'ALKALINE'],
    [57,'La','Lanthanum',138.91,'LANTHANIDE'],[58,'Ce','Cerium',140.12,'LANTHANIDE'],[59,'Pr','Praseodymium',140.91,'LANTHANIDE'],[60,'Nd','Neodymium',144.24,'LANTHANIDE'],
    [61,'Pm','Promethium',145.0,'LANTHANIDE'],[62,'Sm','Samarium',150.36,'LANTHANIDE'],[63,'Eu','Europium',151.96,'LANTHANIDE'],[64,'Gd','Gadolinium',157.25,'LANTHANIDE'],
    [65,'Tb','Terbium',158.93,'LANTHANIDE'],[66,'Dy','Dysprosium',162.50,'LANTHANIDE'],[67,'Ho','Holmium',164.93,'LANTHANIDE'],[68,'Er','Erbium',167.26,'LANTHANIDE'],
    [69,'Tm','Thulium',168.93,'LANTHANIDE'],[70,'Yb','Ytterbium',173.05,'LANTHANIDE'],[71,'Lu','Lutetium',174.97,'LANTHANIDE'],[72,'Hf','Hafnium',178.49,'TRANSITION'],
    [73,'Ta','Tantalum',180.95,'TRANSITION'],[74,'W','Tungsten',183.84,'TRANSITION'],[75,'Re','Rhenium',186.21,'TRANSITION'],[76,'Os','Osmium',190.23,'TRANSITION'],
    [77,'Ir','Iridium',192.22,'TRANSITION'],[78,'Pt','Platinum',195.08,'TRANSITION'],[79,'Au','Gold',196.97,'TRANSITION'],[80,'Hg','Mercury',200.59,'TRANSITION'],
    [81,'Tl','Thallium',204.38,'POST_TRANS'],[82,'Pb','Lead',207.2,'POST_TRANS'],[83,'Bi','Bismuth',208.98,'POST_TRANS'],[84,'Po','Polonium',209.0,'METALLOID'],
    [85,'At','Astatine',210.0,'HALOGEN'],[86,'Rn','Radon',222.0,'NOBLE'],[87,'Fr','Francium',223.0,'ALKALI'],[88,'Ra','Radium',226.0,'ALKALINE'],
    [89,'Ac','Actinium',227.0,'ACTINIDE'],[90,'Th','Thorium',232.04,'ACTINIDE'],[91,'Pa','Protactinium',231.04,'ACTINIDE'],[92,'U','Uranium',238.03,'ACTINIDE'],
    [93,'Np','Neptunium',237.0,'ACTINIDE'],[94,'Pu','Plutonium',244.0,'ACTINIDE'],[95,'Am','Americium',243.0,'ACTINIDE'],[96,'Cm','Curium',247.0,'ACTINIDE'],
    [97,'Bk','Berkelium',247.0,'ACTINIDE'],[98,'Cf','Californium',251.0,'ACTINIDE'],[99,'Es','Einsteinium',252.0,'ACTINIDE'],[100,'Fm','Fermium',257.0,'ACTINIDE'],
    [101,'Md','Mendelevium',258.0,'ACTINIDE'],[102,'No','Nobelium',259.0,'ACTINIDE'],[103,'Lr','Lawrencium',266.0,'ACTINIDE'],[104,'Rf','Rutherfordium',267.0,'TRANSITION'],
    [105,'Db','Dubnium',268.0,'TRANSITION'],[106,'Sg','Seaborgium',269.0,'TRANSITION'],[107,'Bh','Bohrium',270.0,'TRANSITION'],[108,'Hs','Hassium',277.0,'TRANSITION'],
    [109,'Mt','Meitnerium',278.0,'TRANSITION'],[110,'Ds','Darmstadtium',281.0,'TRANSITION'],[111,'Rg','Roentgenium',282.0,'TRANSITION'],[112,'Cn','Copernicium',285.0,'TRANSITION'],
    [113,'Nh','Nihonium',286.0,'POST_TRANS'],[114,'Fl','Flerovium',289.0,'POST_TRANS'],[115,'Mc','Moscovium',290.0,'POST_TRANS'],[116,'Lv','Livermorium',293.0,'POST_TRANS'],
    [117,'Ts','Tennessine',294.0,'HALOGEN'],[118,'Og','Oganesson',294.0,'NOBLE']
  ];

  const ATOMIC_MASS = {};
  const ELEMENT_META = {};
  ELEMENTS_118.forEach(([z, sym, name, mass, grp]) => {
    ATOMIC_MASS[sym] = mass;
    ELEMENT_META[sym] = { z, sym, name, mass, grp };
  });

  const GROUP_COLORS = {
    ALKALI:      { hex: '#f43f5e', label: 'Alkali Metal (IUPAC Group 1)' },
    ALKALINE:    { hex: '#fb923c', label: 'Alkaline Earth Metal (IUPAC Group 2)' },
    TRANSITION:  { hex: '#eab308', label: 'Transition / Precious Metal (IUPAC)' },
    POST_TRANS:  { hex: '#14b8a6', label: 'Post-Transition Metal (IUPAC)' },
    METALLOID:   { hex: '#a855f7', label: 'Metalloid / Quartz Silicate (IUPAC)' },
    NONMETAL:    { hex: '#22c55e', label: 'Reactive Nonmetal (IUPAC)' },
    HALOGEN:     { hex: '#84cc16', label: 'Halogen (IUPAC Group 17)' },
    NOBLE:       { hex: '#06b6d4', label: 'Noble Gas / Isotope (IUPAC Group 18)' },
    LANTHANIDE:  { hex: '#ec4899', label: 'Lanthanide Rare Earth (IUPAC)' },
    ACTINIDE:    { hex: '#f97316', label: 'Actinide Heavy Isotope (IUPAC)' },
    HYDROCARBON: { hex: '#10b981', label: 'Hydrocarbon Series (CₓHᵧ)' },
    ION_RADICAL: { hex: '#f97316', label: 'Cation / Anion / Free Radical' },
    NEW_ZORMELO: { hex: '#38bdf8', label: 'NEW • Pulsating After Zormelo (SI Verified)' }
  };

  // Full Matter Database (Quartz, Minerals, Hydrocarbons, Ions, Radicals, Isotopes)
  const MATTER_DB = [
    { isNew: false, cat: 'QUARTZ', grp: 'METALLOID', name: 'Crystalline Quartz & Silica', formula: 'SiO2', massU: 60.083, rgb: [220, 225, 235], community: 'South Dayi, Kpeve & Peki (Volta Basin)', distance: '0 km – 18 km (Local Node)', depth: '2 m – 120 m (Togo Structural Unit)', note: 'Piezoelectric quartz & semiconductor silica.' },
    { isNew: false, cat: 'MINERAL', grp: 'TRANSITION', name: 'Native Gold (¹⁹⁷Au • Z=79)', formula: 'Au', massU: 196.97, rgb: [215, 175, 55], community: 'Obuasi, Tarkwa & Volta Margin', distance: '215 km SW', depth: '450 m – 3,200 m', note: 'Monoisotopic precious metal in Birimian reef.' },
    { isNew: false, cat: 'MINERAL', grp: 'ALKALI', name: 'Lithium Spodumene Pegmatite', formula: 'LiAlSi2O6', massU: 186.09, rgb: [195, 185, 205], community: 'Ewoyaa & Mfantseman (Central Region)', distance: '198 km SW', depth: '35 m – 280 m', note: 'Battery-grade hard-rock lithium ore.' },
    { isNew: false, cat: 'MINERAL', grp: 'POST_TRANS', name: 'Bauxite Aluminum Ore', formula: 'AlO2H', massU: 59.988, rgb: [165, 82, 58], community: 'Awaso & Nyinahin (Western / Ashanti)', distance: '260 km W', depth: '5 m – 65 m', note: 'Lateritic aluminum hydroxide ore.' },
    { isNew: false, cat: 'HYDROCARBON', grp: 'HYDROCARBON', name: 'Jubilee Light Crude Oil (Octane)', formula: 'C8H18', massU: 114.23, rgb: [45, 38, 32], community: 'Cape Three Points (Western Offshore)', distance: '340 km SW', depth: '3,400 m – 4,350 m', note: 'Light sweet crude oil hydrocarbon benchmark.' },
    { isNew: false, cat: 'HYDROCARBON', grp: 'HYDROCARBON', name: 'Sankofa Natural Gas (Methane)', formula: 'CH4', massU: 16.043, rgb: [120, 200, 230], community: 'Sankofa-Gye Nyame & Atuabo Basin', distance: '330 km SW', depth: '3,100 m – 3,900 m', note: 'Clean natural gas hydrocarbon reservoir.' },
    { isNew: false, cat: 'ION', grp: 'ION_RADICAL', name: 'Ammonium Cation (+1)', formula: 'NH4+', massU: 18.039, rgb: [140, 210, 180], community: 'Volta Lake Hydrochemistry & Soil', distance: '0 km – 12 km', depth: '0 m – 45 m', note: 'Essential nitrogen cation in soil & water.' },
    { isNew: false, cat: 'ION', grp: 'ION_RADICAL', name: 'Sulfate Anion (-2)', formula: 'SO4^2-', massU: 96.056, rgb: [210, 195, 130], community: 'Volta Basin Aqueous Telemetry', distance: '0 km – 15 km', depth: '0 m – 60 m', note: 'Divalent sulfate anion in mineral waters.' },
    { isNew: false, cat: 'RADICAL', grp: 'ION_RADICAL', name: 'Hydroxyl Free Radical (•OH)', formula: 'OH•', massU: 17.007, rgb: [180, 230, 250], community: 'Troposphere / Global Atmosphere', distance: '0 m – 12,000 m', depth: 'Atmospheric Column', note: 'Primary atmospheric oxidant radical.' },
    { isNew: false, cat: 'ISOTOPE', grp: 'NOBLE', name: 'Lunar Helium-3 Isotope (³He)', formula: '3He', massU: 3.016, rgb: [90, 180, 220], community: 'Mare Tranquillitatis (Lunar Nearside)', distance: '3.844 × 10⁸ m', depth: '0.5 m – 5.0 m', note: 'Solar-wind implanted fusion isotope.' }
  ];

  // Universal Stoichiometric & ZUF-70 Solver
  function solveZufMatter(rawInput) {
    const clean = (rawInput || '').trim();
    if (!clean) return null;

    const byName = MATTER_DB.find(m => m.name.toLowerCase().includes(clean.toLowerCase()) || m.formula.toLowerCase() === clean.toLowerCase());
    const byElem = ELEMENTS_118.find(([, sym, name]) => sym.toLowerCase() === clean.toLowerCase() || name.toLowerCase() === clean.toLowerCase());
    const formula = byName ? byName.formula : (byElem ? byElem[1] : clean);

    const isRadical = formula.includes('•') || formula.includes('*');
    let charge = 0;
    const chargeMatch = formula.match(/(\^?\d*[+-])\$/);
    if (chargeMatch) {
      const cStr = chargeMatch[1].replace('^', '');
      const sign = cStr.endsWith('+') ? 1 : -1;
      const mag = parseInt(cStr.slice(0, -1), 10) || 1;
      charge = sign * mag;
    }

    let isotopeMass = null;
    let body = formula.replace(/[•*]/g, '').replace(/(\^?\d*[+-])\$/, '');
    const isoMatch = body.match(/^(\d+)([A-Z][a-z]?)\$/);
    if (isoMatch) {
      isotopeMass = Number(isoMatch[1]);
      body = isoMatch[2];
    }

    const tokenRe = /([A-Z][a-z]?)(\d*)/g;
    let match;
    let totalMass = 0;
    const counts = {};
    let matchedChars = 0;

    while ((match = tokenRe.exec(body)) !== null) {
      const sym = match[1];
      const cnt = match[2] ? parseInt(match[2], 10) : 1;
      if (!ATOMIC_MASS[sym]) return null;
      matchedChars += match[0].length;
      counts[sym] = (counts[sym] || 0) + cnt;
      totalMass += (isotopeMass || ATOMIC_MASS[sym]) * cnt;
    }

    if (!Object.keys(counts).length || matchedChars < body.replace(/[()]/g, '').length) return null;

    const syms = Object.keys(counts);
    let category = 'Compound / Molecule';
    let grp = byName ? byName.grp : 'TRANSITION';

    if (isotopeMass) { category = `Isotope (A=\${isotopeMass})`; grp = 'NOBLE'; }
    else if (isRadical) { category = 'Free Radical (•)'; grp = 'ION_RADICAL'; }
    else if (charge > 0) { category = `Cation (+\({charge})`; grp = 'ION_RADICAL'; } else if (charge < 0) { category = `Anion (\){charge})`; grp = 'ION_RADICAL'; }
    else if (syms.length === 1 && counts[syms[0]] === 1) {
      const meta = ELEMENT_META[syms[0]];
      category = `Atom / Element (Z=\({meta.z} •\){meta.name})`;
      grp = meta.grp;
    } else if (syms.length === 2 && counts.C && counts.H) {
      category = 'Hydrocarbon (CₓHᵧ)';
      grp = 'HYDROCARBON';
    } else if (counts.Si && counts.O) {
      category = 'Quartz / Silicate (SiO₂)';
      grp = 'METALLOID';
    }

    const zufConstant = +((totalMass * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(4);
    const mzRatio = charge !== 0 ? +(totalMass / Math.abs(charge)).toFixed(4) : +totalMass.toFixed(4);

    return {
      query: clean,
      formula,
      category,
      grp,
      massU: +totalMass.toFixed(4),
      molarKg: +(totalMass * 0.001).toFixed(6),
      mzRatio,
      zufConstant,
      community: byName ? byName.community : 'Global / Universal SI Reference',
      distance: byName ? byName.distance : '0 m (Reference Node)',
      depth: byName ? byName.depth : 'Surface / STP'
    };
  }

  window.ZML_MATTER_DB = { ELEMENTS_118, MATTER_DB, solveZufMatter };

  let activeSubTab = 'SCANNER'; // SCANNER | SOLVER | DB
  let scannerStream = null;
  let lastScanMatch = MATTER_DB[0];
  let lastSolved = solveZufMatter('SiO2');
  let dbFilter = 'ALL';

  window.filterSearchMatter = function (val) {
    const inp = document.getElementById('zmlSearchQueryIn');
    if (inp && typeof val === 'string') inp.value = val;
    window.searchSolveZuf();
  };

  window.searchSetTab = function (tab) {
    if (tab !== 'SCANNER') window.zumsStopScanner();
    activeSubTab = tab;
    window.renderSearchConsole();
  };

  window.searchSetDbFilter = function (f) {
    dbFilter = f;
    window.renderSearchConsole();
  };

  window.zumsStartScanner = async function () {
    const vid = document.getElementById('zumsScannerVideo');
    if (!vid) return;
    if (scannerStream) { scannerStream.getTracks().forEach(t => t.stop()); scannerStream = null; }
    try {
      scannerStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      vid.srcObject = scannerStream;
      await vid.play().catch(() => {});
      const hint = document.getElementById('zumsScannerHint');
      if (hint) hint.style.display = 'none';
    } catch (e) {
      alert('Camera access blocked or unavailable: ' + e.message);
    }
  };

  window.zumsStopScanner = function () {
    if (scannerStream) { scannerStream.getTracks().forEach(t => t.stop()); scannerStream = null; }
    const vid = document.getElementById('zumsScannerVideo');
    if (vid) vid.srcObject = null;
  };

  
  let scanZoom = 1.0;
  let scanTorch = false;
  let scanConf = 94;

  window.zumsSetScanZoom = function (val) {
    scanZoom = Math.min(10, Math.max(1, Number(val) || 1));
    const v = document.getElementById("zumsScannerVideo");
    if (v) v.style.transform = `scale(${scanZoom.toFixed(1)})`;
  };

  window.zumsToggleScanTorch = function () {
    scanTorch = !scanTorch;
    try {
      const tr = stream && stream.getVideoTracks && stream.getVideoTracks()[0];
      if (tr && tr.applyConstraints) tr.applyConstraints({ advanced: [{ torch: scanTorch }] }).catch(() => {});
    } catch (e) {}
    window.renderSearchConsole();
  };

  window.zumsSaveScanToAtlas = function () {
    if (!scanMatch) return;
    MATTER_DB.unshift(Object.assign({}, scanMatch, {
      isNew: true,
      grp: "NEW_ZORMELO",
      name: `Scanned • ${scanMatch.name}`,
      note: `Field Scanner Lock (${scanConf}% match) • ZUF=${+(scanMatch.massU*7).toFixed(2)} • 0B Disk`
    }));
    tab = "DB";
    filter = "ALL";
    window.renderSearchConsole();
  };

  
  let liveCanvasTimer = null;
  let liveTick = 0;

  function startLiveZumsTelemetry() {
    if (liveCanvasTimer) clearInterval(liveCanvasTimer);
    liveCanvasTimer = setInterval(() => {
      const canvas = document.getElementById("zumsLiveWaveCanvas");
      if (!canvas || tab !== "SCANNER") {
        clearInterval(liveCanvasTimer);
        liveCanvasTimer = null;
        return;
      }
      const ctx = canvas.getContext("2d");
      const w = canvas.width, h = canvas.height;
      const col = COLORS[scanMatch.grp] || "#38bdf8";
      liveTick += 0.18;

      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = "rgba(56,189,248,0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }

      // Real-time m/z + V1/V2 attenuation harmonic wave
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const freq = (scanMatch.massU % 12) * 0.03 + 0.05;
        const amp = (h * 0.34) * (0.65 + 0.35 * Math.sin(x * 0.02 + liveTick));
        const y = h * 0.5 + Math.sin(x * freq + liveTick * 2.2) * amp * Math.cos(x * 0.015 - liveTick);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      const tel = document.getElementById("zumsLiveTelStrip");
      if (tel) {
        const hz = (68.5 + 3.15 * Math.abs(Math.sin(liveTick))).toFixed(2);
        tel.textContent = `● LIVE ZUMS • ${hz} Hz • 7(6.85+3.15)=70 • Zc=100 • Match ${scanConf}% • 0B DISK`;
      }
    }, 120);
  }

  window.zumsBroadcastLive = function () {
    const canvas = document.getElementById("zumsLiveWaveCanvas");
    const waveImg = canvas ? canvas.toDataURL("image/webp", 0.92) : "";
    const zuf = +(scanMatch.massU * 7).toFixed(3);
    window.zumsStopScanner();
    if (typeof window.openScreen === "function") window.openScreen("world");
    setTimeout(() => {
      const feed = document.getElementById("worldFeedList");
      if (feed) {
        const card = document.createElement("div");
        card.style.cssText = "background:#0f172a;border:1.5px solid #38bdf8;border-radius:12px;padding:11px;margin-bottom:8px;";
        card.innerHTML = `<div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:3px;">📡 ZUMS LIVE TELEMETRY BROADCAST • ${new Date().toISOString().slice(11,19)}Z</div>
          <div style="font-size:13.5px;font-weight:800;color:#fff;">${scanMatch.name} (${scanMatch.formula})</div>
          <div style="font-size:11px;font-family:monospace;color:#fbbf24;margin:3px 0;">ZUF-70: ${zuf} • SI Mass: ${scanMatch.massU} u • Confidence: ${scanConf}%</div>
          <div style="font-size:10.5px;color:#cbd5e1;margin-bottom:6px;">📍 ${scanMatch.community} • 📏 ${scanMatch.distance} • ⬇️ ${scanMatch.depth}</div>
          ${waveImg ? `<img src="${waveImg}" style="display:block;width:100%;height:96px;object-fit:cover;border-radius:8px;border:1px solid #1e293b;">` : ""}`;
        feed.prepend(card);
      }
    }, 120);
  };

  window.zumsCaptureAndIdentify = function () {
    const vid = document.getElementById('zumsScannerVideo');
    let r = 210, g = 180, b = 80;
    if (vid && vid.videoWidth) {
      const c = document.createElement('canvas');
      c.width = 32; c.height = 32;
      const ctx = c.getContext('2d');
      ctx.drawImage(vid, 0, 0, 32, 32);
      const data = ctx.getImageData(8, 8, 16, 16).data;
      let tr = 0, tg = 0, tb = 0, n = data.length / 4;
      for (let i = 0; i < data.length; i += 4) { tr += data[i]; tg += data[i + 1]; tb += data[i + 2]; }
      r = Math.round(tr / n); g = Math.round(tg / n); b = Math.round(tb / n);
    }

    // Match sampled RGB reflectance against MATTER_DB using Euclidean spectral distance
    let best = MATTER_DB[0];
    let bestDist = Infinity;
    for (const item of MATTER_DB) {
      const d = Math.hypot(r - item.rgb[0], g - item.rgb[1], b - item.rgb[2]);
      if (d < bestDist) { bestDist = d; best = item; }
    }
    lastScanMatch = best;
    lastSolved = solveZufMatter(best.formula);
    window.renderSearchConsole();
  };

  window.searchSolveZuf = function (preset) {
    const inp = document.getElementById('zmlSearchQueryIn');
    if (preset && inp) inp.value = preset;
    const q = inp ? inp.value.trim() : '';
    if (!q) return;
    const solved = solveZufMatter(q);
    if (solved) {
      lastSolved = solved;
      activeSubTab = 'SOLVER';
      window.renderSearchConsole();
    } else {
      activeSubTab = 'DB';
      window.renderSearchConsole();
    }
  };

  window.searchRegisterDiscovery = function () {
    const name = prompt('New Pulsating Element / Matter Name (e.g., Zormelium-70):');
    if (!name || !name.trim()) return;
    const formula = prompt('Formula (e.g., Zm, SiO2, C8H18, NH4+, SO4^2-, OH•):', 'SiO2') || 'SiO2';
    const community = prompt('Community / Basin / Celestial Location:', 'South Dayi / Volta Basin, Ghana') || 'South Dayi / Volta Basin';
    const distance = prompt('SI Distance (m or km):', '6.2 km (6.2 × 10³ m)') || '0 km';
    const depth = prompt('SI Depth (m or km):', '380 m (0.38 km)') || '100 m';

    const solved = solveZufMatter(formula);
    MATTER_DB.unshift({
      isNew: true,
      cat: 'NEW_DISCOVERY',
      grp: 'NEW_ZORMELO',
      name: name.trim(),
      formula: formula.trim(),
      massU: solved ? solved.massU : 70.0,
      rgb: [56, 189, 248],
      community: community.trim(),
      distance: distance.trim(),
      depth: depth.trim(),
      note: `NEW • Pulsating After Zormelo • ZUF-70 Constant = \({solved ? solved.zufConstant : '490.0000'}.` }); activeSubTab = 'DB'; dbFilter = 'ALL'; window.renderSearchConsole(); };  function renderDbList() { const box = document.getElementById('zmlFullDbBox'); if (!box) return; const q = ((document.getElementById('zmlSearchQueryIn') \vert{}\vert{} {}).value \vert{}\vert{} '').toLowerCase();  if (dbFilter === '118') { const elems = ELEMENTS_118.filter(([z, sym, name]) => !q \vert{}\vert{} `\){z} \({sym}\){name}`.toLowerCase().includes(q));
      box.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
        \${elems.map(([z, sym, name, mass, grp]) => {
          const gCol = (GROUP_COLORS[grp] || GROUP_COLORS.TRANSITION).hex;
          const zuf = +((mass * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(2);
          return `<div onclick="window.searchSolveZuf('${sym}')" style="background:#0f172a;border:1px solid ${gCol};border-top:3px solid ${gCol};border-radius:8px;padding:6px;cursor:pointer;">
            <div style="display:flex;justify-content:space-between;font-size:9px;color:#94a3b8;"><span>Z=${z}</span><span>${mass} u</span></div>
            <div style="font-size:15px;font-weight:900;color:${gCol};">${sym}</div>
            <div style="font-size:10px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${name}</div>
            <div style="font-size:8.5px;font-family:monospace;color:#fbbf24;">ZUF: ${zuf}</div>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    const rows = MATTER_DB.filter(m => {
      if (dbFilter !== 'ALL' && m.cat !== dbFilter) return false;
      if (!q) return true;
      return (m.name + ' ' + m.formula + ' ' + m.community + ' ' + m.distance + ' ' + m.depth).toLowerCase().includes(q);
    });

    box.innerHTML = rows.map(m => {
      const gInfo = GROUP_COLORS[m.grp] || GROUP_COLORS.TRANSITION;
      const zuf = +((m.massU * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(3);
      return `<div class="\${m.isNew ? 'zml-pulsating-discovery' : ''}" style="background:#0f172a;border:1.5px solid \({gInfo.hex};border-left:5px solid\){gInfo.hex};border-radius:11px;padding:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
          <span style="font-size:13px;font-weight:800;color:\({gInfo.hex};">\){m.name}</span>
          <span style="font-size:9px;font-weight:800;background:\${m.isNew ? '#0284c7' : '#162033'};color:#fff;border:1px solid \${gInfo.hex};padding:2px 7px;border-radius:999px;">
            \${m.isNew ? '✨ NEW • Pulsating After Zormelo' : m.cat}
          </span>
        </div>
        <div style="font-size:10.5px;font-family:monospace;color:#f8fafc;background:#070d19;padding:4px 7px;border-radius:6px;margin-bottom:6px;">
          ⚛️ \({m.formula} •\){m.massU} u • ZUF Const: \${zuf}
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:5px;">
          <div style="background:#070d19;border:1px solid #1e293b;border-radius:6px;padding:4px 6px;"><div style="font-size:8px;color:#94a3b8;">📍 COMMUNITY</div><div style="font-size:9.5px;color:#e2e8f0;font-weight:700;">\${m.community}</div></div>
          <div style="background:#070d19;border:1px solid #1e293b;border-radius:6px;padding:4px 6px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:9.5px;font-family:monospace;color:#38bdf8;font-weight:800;">\${m.distance}</div></div>
          <div style="background:#070d19;border:1px solid #1e293b;border-radius:6px;padding:4px 6px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH</div><div style="font-size:9.5px;font-family:monospace;color:#34d399;font-weight:800;">\${m.depth}</div></div>
        </div>
        <div style="font-size:11px;color:#cbd5e1;">\${m.note}</div>
      </div>`;
    }).join('');
  }

  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const s = lastSolved || solveZufMatter('SiO2');
    const sCol = (GROUP_COLORS[s.grp] || GROUP_COLORS.METALLOID).hex;
    const mCol = (GROUP_COLORS[lastScanMatch.grp] || GROUP_COLORS.METALLOID).hex;
    const mZuf = +((lastScanMatch.massU * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(3);

    scr.innerHTML = `
      <div id="

cat << 'EOF' > ~/zormelo_core7/search_only.js
(function () {
  const CORE_COUNT = 7;
  const CACHE_C = 3.15;
  const REALIGN_C = 6.85; // Constant invariant: 7(6.85 + 3.15) = 70
  const ENGINE_7K = 70;

  const ELEMENTS_118 = [
    [1,'H','Hydrogen',1.008,'NONMETAL'],[2,'He','Helium',4.0026,'NOBLE'],[3,'Li','Lithium',6.94,'ALKALI'],[4,'Be','Beryllium',9.0122,'ALKALINE'],
    [5,'B','Boron',10.81,'METALLOID'],[6,'C','Carbon',12.011,'NONMETAL'],[7,'N','Nitrogen',14.007,'NONMETAL'],[8,'O','Oxygen',15.999,'NONMETAL'],
    [9,'F','Fluorine',18.998,'HALOGEN'],[10,'Ne','Neon',20.180,'NOBLE'],[11,'Na','Sodium',22.990,'ALKALI'],[12,'Mg','Magnesium',24.305,'ALKALINE'],
    [13,'Al','Aluminum',26.982,'POST_TRANS'],[14,'Si','Silicon',28.085,'METALLOID'],[15,'P','Phosphorus',30.974,'NONMETAL'],[16,'S','Sulfur',32.06,'NONMETAL'],
    [17,'Cl','Chlorine',35.45,'HALOGEN'],[18,'Ar','Argon',39.948,'NOBLE'],[19,'K','Potassium',39.098,'ALKALI'],[20,'Ca','Calcium',40.078,'ALKALINE'],
    [21,'Sc','Scandium',44.956,'TRANSITION'],[22,'Ti','Titanium',47.867,'TRANSITION'],[23,'V','Vanadium',50.942,'TRANSITION'],[24,'Cr','Chromium',51.996,'TRANSITION'],
    [25,'Mn','Manganese',54.938,'TRANSITION'],[26,'Fe','Iron',55.845,'TRANSITION'],[27,'Co','Cobalt',58.933,'TRANSITION'],[28,'Ni','Nickel',58.693,'TRANSITION'],
    [29,'Cu','Copper',63.546,'TRANSITION'],[30,'Zn','Zinc',65.38,'TRANSITION'],[31,'Ga','Gallium',69.723,'POST_TRANS'],[32,'Ge','Germanium',72.630,'METALLOID'],
    [33,'As','Arsenic',74.922,'METALLOID'],[34,'Se','Selenium',78.971,'NONMETAL'],[35,'Br','Bromine',79.904,'HALOGEN'],[36,'Kr','Krypton',83.798,'NOBLE'],
    [37,'Rb','Rubidium',85.468,'ALKALI'],[38,'Sr','Strontium',87.62,'ALKALINE'],[39,'Y','Yttrium',88.906,'TRANSITION'],[40,'Zr','Zirconium',91.224,'TRANSITION'],
    [41,'Nb','Niobium',92.906,'TRANSITION'],[42,'Mo','Molybdenum',95.95,'TRANSITION'],[43,'Tc','Technetium',98.0,'TRANSITION'],[44,'Ru','Ruthenium',101.07,'TRANSITION'],
    [45,'Rh','Rhodium',102.91,'TRANSITION'],[46,'Pd','Palladium',106.42,'TRANSITION'],[47,'Ag','Silver',107.87,'TRANSITION'],[48,'Cd','Cadmium',112.41,'TRANSITION'],
    [49,'In','Indium',114.82,'POST_TRANS'],[50,'Sn','Tin',118.71,'POST_TRANS'],[51,'Sb','Antimony',121.76,'METALLOID'],[52,'Te','Tellurium',127.60,'METALLOID'],
    [53,'I','Iodine',126.90,'HALOGEN'],[54,'Xe','Xenon',131.29,'NOBLE'],[55,'Cs','Cesium',132.91,'ALKALI'],[56,'Ba','Barium',137.33,'ALKALINE'],
    [57,'La','Lanthanum',138.91,'LANTHANIDE'],[58,'Ce','Cerium',140.12,'LANTHANIDE'],[59,'Pr','Praseodymium',140.91,'LANTHANIDE'],[60,'Nd','Neodymium',144.24,'LANTHANIDE'],
    [61,'Pm','Promethium',145.0,'LANTHANIDE'],[62,'Sm','Samarium',150.36,'LANTHANIDE'],[63,'Eu','Europium',151.96,'LANTHANIDE'],[64,'Gd','Gadolinium',157.25,'LANTHANIDE'],
    [65,'Tb','Terbium',158.93,'LANTHANIDE'],[66,'Dy','Dysprosium',162.50,'LANTHANIDE'],[67,'Ho','Holmium',164.93,'LANTHANIDE'],[68,'Er','Erbium',167.26,'LANTHANIDE'],
    [69,'Tm','Thulium',168.93,'LANTHANIDE'],[70,'Yb','Ytterbium',173.05,'LANTHANIDE'],[71,'Lu','Lutetium',174.97,'LANTHANIDE'],[72,'Hf','Hafnium',178.49,'TRANSITION'],
    [73,'Ta','Tantalum',180.95,'TRANSITION'],[74,'W','Tungsten',183.84,'TRANSITION'],[75,'Re','Rhenium',186.21,'TRANSITION'],[76,'Os','Osmium',190.23,'TRANSITION'],
    [77,'Ir','Iridium',192.22,'TRANSITION'],[78,'Pt','Platinum',195.08,'TRANSITION'],[79,'Au','Gold',196.97,'TRANSITION'],[80,'Hg','Mercury',200.59,'TRANSITION'],
    [81,'Tl','Thallium',204.38,'POST_TRANS'],[82,'Pb','Lead',207.2,'POST_TRANS'],[83,'Bi','Bismuth',208.98,'POST_TRANS'],[84,'Po','Polonium',209.0,'METALLOID'],
    [85,'At','Astatine',210.0,'HALOGEN'],[86,'Rn','Radon',222.0,'NOBLE'],[87,'Fr','Francium',223.0,'ALKALI'],[88,'Ra','Radium',226.0,'ALKALINE'],
    [89,'Ac','Actinium',227.0,'ACTINIDE'],[90,'Th','Thorium',232.04,'ACTINIDE'],[91,'Pa','Protactinium',231.04,'ACTINIDE'],[92,'U','Uranium',238.03,'ACTINIDE'],
    [93,'Np','Neptunium',237.0,'ACTINIDE'],[94,'Pu','Plutonium',244.0,'ACTINIDE'],[95,'Am','Americium',243.0,'ACTINIDE'],[96,'Cm','Curium',247.0,'ACTINIDE'],
    [97,'Bk','Berkelium',247.0,'ACTINIDE'],[98,'Cf','Californium',251.0,'ACTINIDE'],[99,'Es','Einsteinium',252.0,'ACTINIDE'],[100,'Fm','Fermium',257.0,'ACTINIDE'],
    [101,'Md','Mendelevium',258.0,'ACTINIDE'],[102,'No','Nobelium',259.0,'ACTINIDE'],[103,'Lr','Lawrencium',266.0,'ACTINIDE'],[104,'Rf','Rutherfordium',267.0,'TRANSITION'],
    [105,'Db','Dubnium',268.0,'TRANSITION'],[106,'Sg','Seaborgium',269.0,'TRANSITION'],[107,'Bh','Bohrium',270.0,'TRANSITION'],[108,'Hs','Hassium',277.0,'TRANSITION'],
    [109,'Mt','Meitnerium',278.0,'TRANSITION'],[110,'Ds','Darmstadtium',281.0,'TRANSITION'],[111,'Rg','Roentgenium',282.0,'TRANSITION'],[112,'Cn','Copernicium',285.0,'TRANSITION'],
    [113,'Nh','Nihonium',286.0,'POST_TRANS'],[114,'Fl','Flerovium',289.0,'POST_TRANS'],[115,'Mc','Moscovium',290.0,'POST_TRANS'],[116,'Lv','Livermorium',293.0,'POST_TRANS'],
    [117,'Ts','Tennessine',294.0,'HALOGEN'],[118,'Og','Oganesson',294.0,'NOBLE']
  ];

  const ATOMIC_MASS = {};
  const ELEMENT_META = {};
  ELEMENTS_118.forEach(([z, sym, name, mass, grp]) => {
    ATOMIC_MASS[sym] = mass;
    ELEMENT_META[sym] = { z, sym, name, mass, grp };
  });

  const GROUP_COLORS = {
    ALKALI:      { hex: '#f43f5e', label: 'Alkali Metal (IUPAC Group 1)' },
    ALKALINE:    { hex: '#fb923c', label: 'Alkaline Earth (IUPAC Group 2)' },
    TRANSITION:  { hex: '#eab308', label: 'Transition / Precious Metal (IUPAC)' },
    POST_TRANS:  { hex: '#14b8a6', label: 'Post-Transition Metal (IUPAC)' },
    METALLOID:   { hex: '#a855f7', label: 'Metalloid / Quartz Silicate (IUPAC)' },
    NONMETAL:    { hex: '#22c55e', label: 'Reactive Nonmetal (IUPAC)' },
    HALOGEN:     { hex: '#84cc16', label: 'Halogen (IUPAC Group 17)' },
    NOBLE:       { hex: '#06b6d4', label: 'Noble Gas / Isotope (IUPAC Group 18)' },
    LANTHANIDE:  { hex: '#ec4899', label: 'Lanthanide Rare Earth (IUPAC)' },
    ACTINIDE:    { hex: '#f97316', label: 'Actinide Heavy Isotope (IUPAC)' },
    HYDROCARBON: { hex: '#10b981', label: 'Hydrocarbon Series (CₓHᵧ)' },
    ION_RADICAL: { hex: '#f97316', label: 'Cation / Anion / Free Radical' },
    NEW_ZORMELO: { hex: '#38bdf8', label: 'NEW • Pulsating After Zormelo (SI Verified)' }
  };

  const MATTER_DB = [
    { isNew: false, cat: 'QUARTZ', grp: 'METALLOID', name: 'Crystalline Quartz & Silica', formula: 'SiO2', massU: 60.083, rgb: [220, 225, 235], community: 'South Dayi, Kpeve & Peki (Volta Basin)', distance: '0 km – 18 km (Local Node)', depth: '2 m – 120 m (Togo Structural Unit)', note: 'Piezoelectric quartz & semiconductor silica.' },
    { isNew: false, cat: 'MINERAL', grp: 'TRANSITION', name: 'Native Gold (¹⁹⁷Au • Z=79)', formula: 'Au', massU: 196.97, rgb: [215, 175, 55], community: 'Obuasi, Tarkwa & Volta Margin', distance: '215 km SW', depth: '450 m – 3,200 m', note: 'Monoisotopic precious metal in Birimian reef.' },
    { isNew: false, cat: 'MINERAL', grp: 'ALKALI', name: 'Lithium Spodumene Pegmatite', formula: 'LiAlSi2O6', massU: 186.09, rgb: [195, 185, 205], community: 'Ewoyaa & Mfantseman (Central Region)', distance: '198 km SW', depth: '35 m – 280 m', note: 'Battery-grade hard-rock lithium ore.' },
    { isNew: false, cat: 'MINERAL', grp: 'POST_TRANS', name: 'Bauxite Aluminum Ore', formula: 'AlO2H', massU: 59.988, rgb: [165, 82, 58], community: 'Awaso & Nyinahin (Western / Ashanti)', distance: '260 km W', depth: '5 m – 65 m', note: 'Lateritic aluminum hydroxide ore.' },
    { isNew: false, cat: 'HYDROCARBON', grp: 'HYDROCARBON', name: 'Jubilee Light Crude Oil (Octane)', formula: 'C8H18', massU: 114.23, rgb: [45, 38, 32], community: 'Cape Three Points (Western Offshore)', distance: '340 km SW', depth: '3,400 m – 4,350 m', note: 'Light sweet crude oil hydrocarbon benchmark.' },
    { isNew: false, cat: 'HYDROCARBON', grp: 'HYDROCARBON', name: 'Sankofa Natural Gas (Methane)', formula: 'CH4', massU: 16.043, rgb: [120, 200, 230], community: 'Sankofa-Gye Nyame & Atuabo Basin', distance: '330 km SW', depth: '3,100 m – 3,900 m', note: 'Clean natural gas hydrocarbon reservoir.' },
    { isNew: false, cat: 'ION', grp: 'ION_RADICAL', name: 'Ammonium Cation (+1)', formula: 'NH4+', massU: 18.039, rgb: [140, 210, 180], community: 'Volta Lake Hydrochemistry & Soil', distance: '0 km – 12 km', depth: '0 m – 45 m', note: 'Essential nitrogen cation in soil & water.' },
    { isNew: false, cat: 'ION', grp: 'ION_RADICAL', name: 'Sulfate Anion (-2)', formula: 'SO4^2-', massU: 96.056, rgb: [210, 195, 130], community: 'Volta Basin Aqueous Telemetry', distance: '0 km – 15 km', depth: '0 m – 60 m', note: 'Divalent sulfate anion in mineral waters.' },
    { isNew: false, cat: 'RADICAL', grp: 'ION_RADICAL', name: 'Hydroxyl Free Radical (•OH)', formula: 'OH•', massU: 17.007, rgb: [180, 230, 250], community: 'Troposphere / Global Atmosphere', distance: '0 m – 12,000 m', depth: 'Atmospheric Column', note: 'Primary atmospheric oxidant radical.' },
    { isNew: false, cat: 'ISOTOPE', grp: 'NOBLE', name: 'Lunar Helium-3 Isotope (³He)', formula: '3He', massU: 3.016, rgb: [90, 180, 220], community: 'Mare Tranquillitatis (Lunar Nearside)', distance: '3.844 × 10⁸ m', depth: '0.5 m – 5.0 m', note: 'Solar-wind implanted fusion isotope.' }
  ];

  function solveZufMatter(rawInput) {
    const clean = (rawInput || '').trim();
    if (!clean) return null;

    const byName = MATTER_DB.find(m => m.name.toLowerCase().includes(clean.toLowerCase()) || m.formula.toLowerCase() === clean.toLowerCase());
    const byElem = ELEMENTS_118.find(([, sym, name]) => sym.toLowerCase() === clean.toLowerCase() || name.toLowerCase() === clean.toLowerCase());
    const formula = byName ? byName.formula : (byElem ? byElem[1] : clean);

    const isRadical = formula.includes('•') || formula.includes('*');
    let charge = 0;
    const chargeMatch = formula.match(/(\^?\d*[+-])$/);
    if (chargeMatch) {
      const cStr = chargeMatch[1].replace('^', '');
      const sign = cStr.endsWith('+') ? 1 : -1;
      const mag = parseInt(cStr.slice(0, -1), 10) || 1;
      charge = sign * mag;
    }

    let isotopeMass = null;
    let body = formula.replace(/[•*]/g, '').replace(/(\^?\d*[+-])$/, '');
    const isoMatch = body.match(/^(\d+)([A-Z][a-z]?)$/);
    if (isoMatch) {
      isotopeMass = Number(isoMatch[1]);
      body = isoMatch[2];
    }

    const tokenRe = /([A-Z][a-z]?)(\d*)/g;
    let match;
    let totalMass = 0;
    const counts = {};
    let matchedChars = 0;

    while ((match = tokenRe.exec(body)) !== null) {
      const sym = match[1];
      const cnt = match[2] ? parseInt(match[2], 10) : 1;
      if (!ATOMIC_MASS[sym]) return null;
      matchedChars += match[0].length;
      counts[sym] = (counts[sym] || 0) + cnt;
      totalMass += (isotopeMass || ATOMIC_MASS[sym]) * cnt;
    }

    if (!Object.keys(counts).length || matchedChars < body.replace(/[()]/g, '').length) return null;

    const syms = Object.keys(counts);
    let category = 'Compound / Molecule';
    let grp = byName ? byName.grp : 'TRANSITION';

    if (isotopeMass) { category = `Isotope (A=\${isotopeMass})`; grp = 'NOBLE'; }
    else if (isRadical) { category = 'Free Radical (•)'; grp = 'ION_RADICAL'; }
    else if (charge > 0) { category = `Cation (+\({charge})`; grp = 'ION_RADICAL'; } else if (charge < 0) { category = `Anion (\){charge})`; grp = 'ION_RADICAL'; }
    else if (syms.length === 1 && counts[syms[0]] === 1) {
      const meta = ELEMENT_META[syms[0]];
      category = `Atom / Element (Z=\({meta.z} •\){meta.name})`;
      grp = meta.grp;
    } else if (syms.length === 2 && counts.C && counts.H) {
      category = 'Hydrocarbon (CₓHᵧ)';
      grp = 'HYDROCARBON';
    } else if (counts.Si && counts.O) {
      category = 'Quartz / Silicate (SiO₂)';
      grp = 'METALLOID';
    }

    const zufConstant = +((totalMass * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(4);
    const mzRatio = charge !== 0 ? +(totalMass / Math.abs(charge)).toFixed(4) : +totalMass.toFixed(4);

    return {
      query: clean,
      formula,
      category,
      grp,
      massU: +totalMass.toFixed(4),
      molarKg: +(totalMass * 0.001).toFixed(6),
      mzRatio,
      zufConstant,
      community: byName ? byName.community : 'Global / Universal SI Reference',
      distance: byName ? byName.distance : '0 m (Reference Node)',
      depth: byName ? byName.depth : 'Surface / STP'
    };
  }

  window.ZML_MATTER_DB = { ELEMENTS_118, MATTER_DB, solveZufMatter };

  let activeSubTab = 'SCANNER';
  let scannerStream = null;
  let lastScanMatch = MATTER_DB[0];
  let lastSolved = solveZufMatter('SiO2');
  let dbFilter = 'ALL';

  window.filterSearchMatter = function (val) {
    const inp = document.getElementById('zmlSearchQueryIn');
    if (inp && typeof val === 'string') inp.value = val;
    window.searchSolveZuf();
  };

  window.searchSetTab = function (tab) {
    if (tab !== 'SCANNER') window.zumsStopScanner();
    activeSubTab = tab;
    window.renderSearchConsole();
  };

  window.searchSetDbFilter = function (f) {
    dbFilter = f;
    window.renderSearchConsole();
  };

  window.zumsStartScanner = async function () {
    const vid = document.getElementById('zumsScannerVideo');
    if (!vid) return;
    if (scannerStream) { scannerStream.getTracks().forEach(t => t.stop()); scannerStream = null; }
    try {
      scannerStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      vid.srcObject = scannerStream;
      await vid.play().catch(() => {});
      const hint = document.getElementById('zumsScannerHint');
      if (hint) hint.style.display = 'none';
    } catch (e) {
      alert('Camera access blocked or unavailable: ' + e.message);
    }
  };

  window.zumsStopScanner = function () {
    if (scannerStream) { scannerStream.getTracks().forEach(t => t.stop()); scannerStream = null; }
    const vid = document.getElementById('zumsScannerVideo');
    if (vid) vid.srcObject = null;
  };

  window.zumsCaptureAndIdentify = function () {
    const vid = document.getElementById('zumsScannerVideo');
    let r = 220, g = 225, b = 235;
    if (vid && vid.videoWidth) {
      const c = document.createElement('canvas');
      c.width = 32; c.height = 32;
      const ctx = c.getContext('2d');
      ctx.drawImage(vid, 0, 0, 32, 32);
      const data = ctx.getImageData(8, 8, 16, 16).data;
      let tr = 0, tg = 0, tb = 0, n = data.length / 4;
      for (let i = 0; i < data.length; i += 4) { tr += data[i]; tg += data[i + 1]; tb += data[i + 2]; }
      r = Math.round(tr / n); g = Math.round(tg / n); b = Math.round(tb / n);
    }

    let best = MATTER_DB[0];
    let bestDist = Infinity;
    for (const item of MATTER_DB) {
      const d = Math.hypot(r - item.rgb[0], g - item.rgb[1], b - item.rgb[2]);
      if (d < bestDist) { bestDist = d; best = item; }
    }
    lastScanMatch = best;
    lastSolved = solveZufMatter(best.formula);
    window.renderSearchConsole();
  };

  window.searchSolveZuf = function (preset) {
    const inp = document.getElementById('zmlSearchQueryIn');
    if (preset && inp) inp.value = preset;
    const q = inp ? inp.value.trim() : '';
    if (!q) return;
    const solved = solveZufMatter(q);
    if (solved) {
      lastSolved = solved;
      activeSubTab = 'SOLVER';
      window.renderSearchConsole();
    } else {
      activeSubTab = 'DB';
      window.renderSearchConsole();
    }
  };

  window.searchRegisterDiscovery = function () {
    const name = prompt('New Pulsating Element / Matter Name (e.g., Zormelium-70):');
    if (!name || !name.trim()) return;
    const formula = prompt('Formula (e.g., Zm, SiO2, C8H18, NH4+, SO4^2-, OH•):', 'SiO2') || 'SiO2';
    const community = prompt('Community / Basin / Celestial Location:', 'South Dayi / Volta Basin, Ghana') || 'South Dayi / Volta Basin';
    const distance = prompt('SI Distance (m or km):', '6.2 km (6.2 × 10³ m)') || '0 km';
    const depth = prompt('SI Depth (m or km):', '380 m (0.38 km)') || '100 m';

    const solved = solveZufMatter(formula);
    MATTER_DB.unshift({
      isNew: true,
      cat: 'NEW_DISCOVERY',
      grp: 'NEW_ZORMELO',
      name: name.trim(),
      formula: formula.trim(),
      massU: solved ? solved.massU : 70.0,
      rgb: [56, 189, 248],
      community: community.trim(),
      distance: distance.trim(),
      depth: depth.trim(),
      note: `NEW • Pulsating After Zormelo • ZUF-70 Constant = \({solved ? solved.zufConstant : '490.0000'}.` }); activeSubTab = 'DB'; dbFilter = 'ALL'; window.renderSearchConsole(); };  function renderDbList() { const box = document.getElementById('zmlFullDbBox'); if (!box) return; const q = ((document.getElementById('zmlSearchQueryIn') \vert{}\vert{} {}).value \vert{}\vert{} '').toLowerCase();  if (dbFilter === '118') { const elems = ELEMENTS_118.filter(([z, sym, name]) => !q \vert{}\vert{} `\){z} \({sym}\){name}`.toLowerCase().includes(q));
      box.innerHTML = `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
        \${elems.map(([z, sym, name, mass, grp]) => {
          const gCol = (GROUP_COLORS[grp] || GROUP_COLORS.TRANSITION).hex;
          const zuf = +((mass * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(2);
          return `<div onclick="window.searchSolveZuf('${sym}')" style="background:#0f172a;border:1px solid ${gCol};border-top:3px solid ${gCol};border-radius:8px;padding:6px;cursor:pointer;">
            <div style="display:flex;justify-content:space-between;font-size:9px;color:#94a3b8;"><span>Z=${z}</span><span>${mass} u</span></div>
            <div style="font-size:15px;font-weight:900;color:${gCol};">${sym}</div>
            <div style="font-size:10px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${name}</div>
            <div style="font-size:8.5px;font-family:monospace;color:#fbbf24;">ZUF: ${zuf}</div>
          </div>`;
        }).join('')}
      </div>`;
      return;
    }

    const rows = MATTER_DB.filter(m => {
      if (dbFilter !== 'ALL' && m.cat !== dbFilter) return false;
      if (!q) return true;
      return (m.name + ' ' + m.formula + ' ' + m.community + ' ' + m.distance + ' ' + m.depth).toLowerCase().includes(q);
    });

    box.innerHTML = rows.map(m => {
      const gInfo = GROUP_COLORS[m.grp] || GROUP_COLORS.TRANSITION;
      const zuf = +((m.massU * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(3);
      return `<div class="\${m.isNew ? 'zml-pulsating-discovery' : ''}" style="background:#0f172a;border:1.5px solid \({gInfo.hex};border-left:5px solid\){gInfo.hex};border-radius:11px;padding:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
          <span style="font-size:13px;font-weight:800;color:\({gInfo.hex};">\){m.name}</span>
          <span style="font-size:9px;font-weight:800;background:\${m.isNew ? '#0284c7' : '#162033'};color:#fff;border:1px solid \${gInfo.hex};padding:2px 7px;border-radius:999px;">
            \${m.isNew ? '✨ NEW • Pulsating After Zormelo' : m.cat}
          </span>
        </div>
        <div style="font-size:10.5px;font-family:monospace;color:#f8fafc;background:#070d19;padding:4px 7px;border-radius:6px;margin-bottom:6px;">
          ⚛️ \({m.formula} •\){m.massU} u • ZUF Const: \${zuf}
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:5px;">
          <div style="background:#070d19;border:1px solid #1e293b;border-radius:6px;padding:4px 6px;"><div style="font-size:8px;color:#94a3b8;">📍 COMMUNITY</div><div style="font-size:9.5px;color:#e2e8f0;font-weight:700;">\${m.community}</div></div>
          <div style="background:#070d19;border:1px solid #1e293b;border-radius:6px;padding:4px 6px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:9.5px;font-family:monospace;color:#38bdf8;font-weight:800;">\${m.distance}</div></div>
          <div style="background:#070d19;border:1px solid #1e293b;border-radius:6px;padding:4px 6px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH</div><div style="font-size:9.5px;font-family:monospace;color:#34d399;font-weight:800;">\${m.depth}</div></div>
        </div>
        <div style="font-size:11px;color:#cbd5e1;">\${m.note}</div>
      </div>`;
    }).join('');
  }

  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const s = lastSolved || solveZufMatter('SiO2');
    const sCol = (GROUP_COLORS[s.grp] || GROUP_COLORS.METALLOID).hex;
    const mCol = (GROUP_COLORS[lastScanMatch.grp] || GROUP_COLORS.METALLOID).hex;
    const mZuf = +((lastScanMatch.massU * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(3);

    scr.innerHTML = `
      <div id="zmlSearchOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:10px;">
        <style>
          @keyframes zmlPulseGlow {
            0%   

cat << 'EOF' > ~/zormelo_core7/search_only.js
(function () {
  const CORE_COUNT = 7, CACHE_C = 3.15, REALIGN_C = 6.85, ENGINE_7K = 70;
  const SYMS = "H,He,Li,Be,B,C,N,O,F,Ne,Na,Mg,Al,Si,P,S,Cl,Ar,K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr,Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe,Cs,Ba,La,Ce,Pr,Nd,Pm,Sm,Eu,Gd,Tb,Dy,Ho,Er,Tm,Yb,Lu,Hf,Ta,W,Re,Os,Ir,Pt,Au,Hg,Tl,Pb,Bi,Po,At,Rn,Fr,Ra,Ac,Th,Pa,U,Np,Pu,Am,Cm,Bk,Cf,Es,Fm,Md,No,Lr,Rf,Db,Sg,Bh,Hs,Mt,Ds,Rg,Cn,Nh,Fl,Mc,Lv,Ts,Og".split(",");
  const MASSES = [1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.18,22.99,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.63,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.6,126.9,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.5,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,290,293,294,294];

  const ELEMENTS_118 = SYMS.map((sym, i) => {
    const z = i + 1;
    const grp = [2,10,18,36,54,86,118].includes(z) ? 'NOBLE' :
                [3,11,19,37,55,87].includes(z) ? 'ALKALI' :
                [5,14,32,33,51,52,84].includes(z) ? 'METALLOID' :
                [1,6,7,8,15,16,34,9,17,35,53,85,117].includes(z) ? 'NONMETAL' : 'TRANSITION';
    return { z, sym, mass: MASSES[i], grp };
  });
  const ATOMIC_MASS = Object.fromEntries(ELEMENTS_118.map(e => [e.sym, e.mass]));

  const COLORS = {
    ALKALI: '#f43f5e', TRANSITION: '#eab308', METALLOID: '#a855f7',
    NONMETAL: '#22c55e', NOBLE: '#06b6d4', HYDROCARBON: '#10b981',
    ION_RADICAL: '#f97316', NEW_ZORMELO: '#38bdf8'
  };

  const MATTER_DB = [
    { isNew: false, cat: 'QUARTZ', grp: 'METALLOID', name: 'Crystalline Quartz & Silica', formula: 'SiO2', massU: 60.083, rgb: [220,225,235], community: 'South Dayi, Kpeve & Peki (Volta Basin)', distance: '0 km – 18 km', depth: '2 m – 120 m', note: 'Piezoelectric quartz & semiconductor silica.' },
    { isNew: false, cat: 'MINERAL', grp: 'TRANSITION', name: 'Native Gold (¹⁹⁷Au • Z=79)', formula: 'Au', massU: 196.97, rgb: [215,175,55], community: 'Obuasi, Tarkwa & Volta Margin', distance: '215 km SW', depth: '450 m – 3,200 m', note: 'Monoisotopic precious metal in Birimian reef.' },
    { isNew: false, cat: 'MINERAL', grp: 'ALKALI', name: 'Lithium Spodumene Pegmatite', formula: 'LiAlSi2O6', massU: 186.09, rgb: [195,185,205], community: 'Ewoyaa & Mfantseman (Central)', distance: '198 km SW', depth: '35 m – 280 m', note: 'Battery-grade hard-rock lithium ore.' },
    { isNew: false, cat: 'HYDROCARBON', grp: 'HYDROCARBON', name: 'Jubilee Crude Oil (Octane)', formula: 'C8H18', massU: 114.23, rgb: [45,38,32], community: 'Cape Three Points (Offshore)', distance: '340 km SW', depth: '3,400 m – 4,350 m', note: 'Light sweet crude oil hydrocarbon benchmark.' },
    { isNew: false, cat: 'HYDROCARBON', grp: 'HYDROCARBON', name: 'Sankofa Natural Gas (Methane)', formula: 'CH4', massU: 16.043, rgb: [120,200,230], community: 'Sankofa & Atuabo Basin', distance: '330 km SW', depth: '3,100 m – 3,900 m', note: 'Clean natural gas hydrocarbon reservoir.' },
    { isNew: false, cat: 'ION', grp: 'ION_RADICAL', name: 'Ammonium Cation (+1)', formula: 'NH4+', massU: 18.039, rgb: [140,210,180], community: 'Volta Lake Hydrochemistry', distance: '0 km – 12 km', depth: '0 m – 45 m', note: 'Essential nitrogen cation in water & soil.' },
    { isNew: false, cat: 'ION', grp: 'ION_RADICAL', name: 'Sulfate Anion (-2)', formula: 'SO4^2-', massU: 96.056, rgb: [210,195,130], community: 'Volta Basin Aqueous Telemetry', distance: '0 km – 15 km', depth: '0 m – 60 m', note: 'Divalent sulfate anion in mineral waters.' },
    { isNew: false, cat: 'RADICAL', grp: 'ION_RADICAL', name: 'Hydroxyl Free Radical (•OH)', formula: 'OH•', massU: 17.007, rgb: [180,230,250], community: 'Troposphere / Atmosphere', distance: '0 m – 12,000 m', depth: 'Atmospheric', note: 'Primary atmospheric oxidant radical.' },
    { isNew: false, cat: 'ISOTOPE', grp: 'NOBLE', name: 'Lunar Helium-3 Isotope (³He)', formula: '3He', massU: 3.016, rgb: [90,180,220], community: 'Mare Tranquillitatis (Moon)', distance: '3.844 × 10⁸ m', depth: '0.5 m – 5.0 m', note: 'Solar-wind implanted fusion isotope.' }
  ];

  function solveZufMatter(raw) {
    const clean = (raw || '').trim();
    if (!clean) return null;
    const hit = MATTER_DB.find(m => m.formula.toLowerCase() === clean.toLowerCase() || m.name.toLowerCase().includes(clean.toLowerCase()));
    const formula = hit ? hit.formula : clean;
    const isRad = formula.includes('•') || formula.includes('*');
    let charge = 0;
    const cm = formula.match(/(\^?\d*[+-])$/);
    if (cm) { const s = cm[1].replace('^', ''); charge = (s.endsWith('+') ? 1 : -1) * (parseInt(s.slice(0, -1), 10) || 1); }
    let iso = null, body = formula.replace(/[•*]/g, '').replace(/(\^?\d*[+-])$/, '');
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
    const grp = hit ? hit.grp : (iso ? 'NOBLE' : (isRad || charge !== 0) ? 'ION_RADICAL' : (cnts.C && cnts.H && syms.length === 2) ? 'HYDROCARBON' : (cnts.Si && cnts.O) ? 'METALLOID' : 'TRANSITION');
    const zuf = +((mass * ENGINE_7K) / (REALIGN_C + CACHE_C)).toFixed(4);
    const mz = charge !== 0 ? +(mass / Math.abs(charge)).toFixed(4) : +mass.toFixed(4);
    return { query: clean, formula, cat, grp, massU: +mass.toFixed(4), mz, zuf, community: hit ? hit.community : 'Global SI Reference', distance: hit ? hit.distance : '0 m', depth: hit ? hit.depth : 'Surface / STP' };
  }

  window.ZML_MATTER_DB = { ELEMENTS_118, MATTER_DB, COLORS, solveZufMatter };
  const { ELEMENTS_118, MATTER_DB, COLORS, solveZufMatter } = window.ZML_MATTER_DB;
  let tab = 'SCANNER', stream = null, scanMatch = MATTER_DB[0], solved = solveZufMatter('SiO2'), filter = 'ALL';

  window.filterSearchMatter = function (v) {
    const i = document.getElementById('zmlSearchQueryIn');
    if (i && typeof v === 'string') i.value = v;
    window.searchSolveZuf();
  };
  window.searchSetTab = function (t) { if (t !== 'SCANNER') window.zumsStopScanner(); tab = t; window.renderSearchConsole(); };
  window.searchSetDbFilter = function (f) { filter = f; window.renderSearchConsole(); };

  window.zumsStartScanner = async function () {
    const v = document.getElementById('zumsScannerVideo');
    if (!v) return;
    window.zumsStopScanner();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      v.srcObject = stream; await v.play().catch(() => {});
      const h = document.getElementById('zumsScannerHint'); if (h) h.style.display = 'none';
    } catch (e) { alert('Camera error: ' + e.message); }
  };

  window.zumsStopScanner = function () {
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    const v = document.getElementById('zumsScannerVideo'); if (v) v.srcObject = null;
  };

  window.zumsCaptureAndIdentify = function () {
    const v = document.getElementById('zumsScannerVideo');
    let r = 220, g = 225, b = 235;
    if (v && v.videoWidth) {
      const c = document.createElement('canvas'); c.width = 32; c.height = 32;
      const ctx = c.getContext('2d'); ctx.drawImage(v, 0, 0, 32, 32);
      const d = ctx.getImageData(8, 8, 16, 16).data;
      let tr = 0, tg = 0, tb = 0, n = d.length / 4;
      for (let i = 0; i < d.length; i += 4) { tr += d[i]; tg += d[i + 1]; tb += d[i + 2]; }
      r = Math.round(tr / n); g = Math.round(tg / n); b = Math.round(tb / n);
    }
    let best = MATTER_DB[0], bestD = Infinity;
    for (const item of MATTER_DB) {
      const dist = Math.hypot(r - item.rgb[0], g - item.rgb[1], b - item.rgb[2]);
      if (dist < bestD) { bestD = dist; best = item; }
    }
    scanMatch = best; scanConf = Math.max(72, Math.min(99, Math.round(100 - bestDist / 4.5))); solved = solveZufMatter(best.formula); window.renderSearchConsole();
  };

  window.searchSolveZuf = function (preset) {
    const i = document.getElementById('zmlSearchQueryIn');
    if (preset && i) i.value = preset;
    const q = i ? i.value.trim() : ''; if (!q) return;
    const res = solveZufMatter(q);
    if (res) { solved = res; tab = 'SOLVER'; } else { tab = 'DB'; }
    window.renderSearchConsole();
  };

  window.searchRegisterDiscovery = function () {
    const name = prompt('New Pulsating Element / Matter Name:'); if (!name || !name.trim()) return;
    const formula = prompt('Formula (e.g., Zm, SiO2, C8H18, NH4+, SO4^2-, OH•):', 'SiO2') || 'SiO2';
    const community = prompt('Community / Basin / Celestial Location:', 'South Dayi / Volta Basin, Ghana') || 'South Dayi';
    const distance = prompt('SI Distance (m or km):', '6.2 km') || '0 km';
    const depth = prompt('SI Depth (m or km):', '380 m') || '100 m';
    const res = solveZufMatter(formula);
    MATTER_DB.unshift({ isNew: true, cat: 'NEW', grp: 'NEW_ZORMELO', name: name.trim(), formula: formula.trim(), massU: res ? res.massU : 70, rgb: [56,189,248], community: community.trim(), distance: distance.trim(), depth: depth.trim(), note: `NEW • Pulsating After Zormelo • ZUF=${res ? res.zuf : 490}` });
    tab = 'DB'; filter = 'ALL'; window.renderSearchConsole();
  };

  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen'); if (!scr) return;
    const s = solved || solveZufMatter('SiO2');
    const sCol = COLORS[s.grp] || '#38bdf8';
    const mCol = COLORS[scanMatch.grp] || '#a855f7';
    const mZuf = +(scanMatch.massU * 7).toFixed(3);
    const q = ((document.getElementById('zmlSearchQueryIn') || {}).value || '').toLowerCase();

    scr.innerHTML = `
      <div style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:9px;">
        <style>
          @keyframes zmlPulse { 0%,100%{box-shadow:0 0 5px #38bdf8} 50%{box-shadow:0 0 18px #facc15} }
          .zml-new-pulse { animation: zmlPulse 1.6s infinite; }
        </style>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <div>
            <div style="font-size:14.5px;font-weight:800;">🔬 ZUF-70 Universal Matter Scanner</div>
            <div style="font-size:10px;color:#38bdf8;">118 Elements • Ions • Radicals • Hydrocarbons • Quartz • 7(6.85+3.15)=70</div>
          </div>
          <button type="button" onclick="window.zumsStopScanner();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;min-height:30px;font-size:11px;font-weight:700;">◀ Back</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;background:#0b1324;padding:4px;border-radius:10px;border:1px solid #1e293b;">
          <button type="button" onclick="window.searchSetTab('SCANNER')" style="background:${tab==='SCANNER'?'#0284c7':'transparent'};color:#fff;border:none;border-radius:7px;padding:6px;font-size:11px;font-weight:800;">📷 Scanner</button>
          <button type="button" onclick="window.searchSetTab('SOLVER')" style="background:${tab==='SOLVER'?'#0284c7':'transparent'};color:#fff;border:none;border-radius:7px;padding:6px;font-size:11px;font-weight:800;">⚛️ ZUF Solver</button>
          <button type="button" onclick="window.searchSetTab('DB')" style="background:${tab==='DB'?'#0284c7':'transparent'};color:#fff;border:none;border-radius:7px;padding:6px;font-size:11px;font-weight:800;">🪐 Full DB (118+)</button>
        </div>

        <div style="display:flex;gap:6px;">
          <input id="zmlSearchQueryIn" onkeydown="if(event.key==='Enter')window.searchSolveZuf()" placeholder="Formula or element: SiO2, Au, 3He, CH4, NH4+, SO4^2-, OH•..."
            style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
          <button type="button" onclick="window.searchSolveZuf()" style="background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:0 12px;font-size:11px;font-weight:800;">Solve</button>
        </div>

        ${tab === 'SCANNER' ? `
          <div style="background:#0f172a;border:1.5px solid ${mCol};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="position:relative;height:34vh;min-height:190px;background:#020617;border-radius:10px;overflow:hidden;border:1px solid #1e293b;">
              <video id="zumsScannerVideo" autoplay muted playsinline style="width:100%;height:100%;object-fit:contain;"></video>
              <div id="zumsScannerHint" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(2,6,23,0.85);">
                <div style="font-size:26px;">🔬</div>
                <div style="font-size:12px;font-weight:800;">Optical Matter &amp; Mineral Scanner</div>
                <div style="font-size:10px;color:#94a3b8;">Aim at quartz, ore, liquid, or sample &amp; tap Scan</div>
              </div>
              <div style="position:absolute;top:50%;left:50%;width:64px;height:64px;transform:translate(-50%,-50%);border:2px solid #34d399;border-radius:50%;pointer-events:none;"></div>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:10px;color:#38bdf8;font-weight:800;">Macro 10×</span>
              <input type="range" min="1" max="10" step="0.5" value="${scanZoom}" oninput="window.zumsSetScanZoom(this.value)" style="flex:1;accent-color:#10b981;">
              <button type="button" onclick="window.zumsToggleScanTorch()" style="background:${scanTorch ? '#f59e0b' : '#162033'};color:${scanTorch ? '#0f172a' : '#fde68a'};border:1px solid #f59e0b;border-radius:7px;padding:3px 8px;font-size:10px;font-weight:800;">🔦</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;">
              <button type="button" onclick="window.zumsStartScanner()" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:7px;font-size:10.5px;font-weight:800;">▶️ Cam</button>
              <button type="button" onclick="window.zumsCaptureAndIdentify()" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px;font-size:10.5px;font-weight:800;">📡 Scan</button>
              <button type="button" onclick="window.zumsSaveScanToAtlas()" style="background:#eab308;color:#0f172a;border:none;border-radius:8px;padding:7px;font-size:10.5px;font-weight:800;">📌 Save</button>
              <button type="button" onclick="window.zumsStopScanner()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:8px;padding:7px;font-size:10.5px;font-weight:700;">⏹️ Stop</button>
            </div>
            <div style="background:#020617;border:1px solid #1e293b;border-radius:9px;padding:6px;">
              <div id="zumsLiveTelStrip" style="font-size:9.5px;font-family:monospace;color:#34d399;font-weight:800;margin-bottom:4px;">● LIVE ZUMS • 70.00 Hz • 7(6.85+3.15)=70 • Zc=100 • Match ${scanConf}% • 0B DISK</div>
              <canvas id="zumsLiveWaveCanvas" width="320" height="76" style="width:100%;height:76px;display:block;border-radius:6px;"></canvas>
            </div>
            <div style="background:#070d19;border-left:4px solid ${mCol};border-radius:8px;padding:9px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <span style="font-size:12.5px;font-weight:800;color:${mCol};">${scanMatch.name} (${scanMatch.formula})</span>
                <button type="button" onclick="window.zumsBroadcastLive()" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:4px 8px;min-height:26px;font-size:10px;font-weight:800;">📡 Broadcast</button>
              </div>
              <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;margin:3px 0;">Match: ${scanConf}% • ZUF-70: ${mZuf} • Mass: ${scanMatch.massU} u</div>
              <div style="font-size:10.5px;color:#cbd5e1;">📍 ${scanMatch.community} • 📏 ${scanMatch.distance} • ⬇️ ${scanMatch.depth}</div>
            </div>
          </div>
        ` : ''}

        ${tab === 'SOLVER' ? `
          <div style="background:#0f172a;border:1.5px solid ${sCol};border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;">
              ${['SiO2','Au','3He','CH4','C8H18','NH4+','SO4^2-','OH•'].map(x => `<button type="button" onclick="window.searchSolveZuf('${x}')" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;border-radius:6px;padding:3px 7px;font-size:10px;font-family:monospace;font-weight:800;">${x}</button>`).join('')}
            </div>
            <div style="background:#070d19;border-left:4px solid ${sCol};padding:8px 10px;border-radius:8px;">
              <div style="font-size:10px;font-weight:800;color:${sCol};">${s.cat.toUpperCase()}</div>
              <div style="font-size:15px;font-weight:800;">${s.formula} • ZUF Const: <span style="color:#fbbf24;">${s.zuf}</span></div>
              <div style="font-size:11px;font-family:monospace;color:#38bdf8;margin-top:2px;">SI Mass: ${s.massU} u • m/z: ${s.mz} u/e</div>
              <div style="font-size:10.5px;color:#cbd5e1;margin-top:3px;">📍 ${s.community} • 📏 ${s.distance} • ⬇️ ${s.depth}</div>
            </div>
          </div>
        ` : ''}

        ${tab === 'DB' ? `
          <div style="display:flex;flex-direction:column;gap:7px;">
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">
              <button type="button" onclick="window.searchSetDbFilter('ALL')" style="background:${filter==='ALL'?'#0284c7':'#162033'};color:#fff;border:1px solid #2d3b55;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">🌐 Matter</button>
              <button type="button" onclick="window.searchSetDbFilter('118')" style="background:${filter==='118'?'#a855f7':'#162033'};color:#fff;border:1px solid #2d3b55;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">⚛️ 118 Elem</button>
              <button type="button" onclick="window.searchSetDbFilter('HYDROCARBON')" style="background:${filter==='HYDROCARBON'?'#10b981':'#162033'};color:#fff;border:1px solid #2d3b55;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">🛢️ Oil/Gas</button>
              <button type="button" onclick="window.searchRegisterDiscovery()" style="background:#eab308;color:#0f172a;border:none;border-radius:7px;padding:5px;font-size:10px;font-weight:800;">✨ + New</button>
            </div>
            ${filter === '118' ? `
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
                ${ELEMENTS_118.filter(e => !q || `${e.z} ${e.sym}`.toLowerCase().includes(q)).map(e => {
                  const c = COLORS[e.grp] || '#eab308';
                  return `<div onclick="window.searchSolveZuf('${e.sym}')" style="background:#0f172a;border:1px solid ${c};border-top:3px solid ${c};border-radius:7px;padding:5px;cursor:pointer;">
                    <div style="font-size:9px;color:#94a3b8;">Z=${e.z} • ${e.mass}u</div>
                    <div style="font-size:14px;font-weight:900;color:${c};">${e.sym}</div>
                    <div style="font-size:8.5px;font-family:monospace;color:#fbbf24;">ZUF: ${+(e.mass*7).toFixed(2)}</div>
                  </div>`;
                }).join('')}
              </div>
            ` : MATTER_DB.filter(m => (filter === 'ALL' || m.cat === filter) && (!q || (m.name + m.formula + m.community).toLowerCase().includes(q))).map(m => {
              const c = COLORS[m.grp] || '#38bdf8';
              return `<div class="${m.isNew ? 'zml-new-pulse' : ''}" style="background:#0f172a;border:1.5px solid ${c};border-left:5px solid ${c};border-radius:10px;padding:9px;">
                <div style="display:flex;justify-content:space-between;gap:5px;">
                  <span style="font-size:12.5px;font-weight:800;color:${c};">${m.name} (${m.formula})</span>
                  <span style="font-size:9px;background:#162033;padding:2px 6px;border-radius:999px;">${m.isNew ? '✨ NEW • Pulsating After Zormelo' : m.cat}</span>
                </div>
                <div style="font-size:10px;font-family:monospace;color:#fbbf24;margin:3px 0;">Mass: ${m.massU} u • ZUF Const: ${+(m.massU*7).toFixed(3)}</div>
                <div style="font-size:10px;color:#cbd5e1;">📍 ${m.community} • 📏 ${m.distance} • ⬇️ ${m.depth}</div>
              </div>`;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  };

  if (tab === "SCANNER") startLiveZumsTelemetry();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: '🔬 ZUF-70 Universal Matter Scanner', html: '' };
  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) { origOpen.apply(this, arguments); if (k === 'search') window.renderSearchConsole(); };
  }
})();
