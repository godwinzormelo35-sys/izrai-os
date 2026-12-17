(function () {
  const CACHE_C = 3.15, REALIGN_C = 6.85, ENGINE_7K = 70, ZC = 100;
  const SYMS = "H,He,Li,Be,B,C,N,O,F,Ne,Na,Mg,Al,Si,P,S,Cl,Ar,K,Ca,Sc,Ti,V,Cr,Mn,Fe,Co,Ni,Cu,Zn,Ga,Ge,As,Se,Br,Kr,Rb,Sr,Y,Zr,Nb,Mo,Tc,Ru,Rh,Pd,Ag,Cd,In,Sn,Sb,Te,I,Xe,Cs,Ba,La,Ce,Pr,Nd,Pm,Sm,Eu,Gd,Tb,Dy,Ho,Er,Tm,Yb,Lu,Hf,Ta,W,Re,Os,Ir,Pt,Au,Hg,Tl,Pb,Bi,Po,At,Rn,Fr,Ra,Ac,Th,Pa,U,Np,Pu,Am,Cm,Bk,Cf,Es,Fm,Md,No,Lr,Rf,Db,Sg,Bh,Hs,Mt,Ds,Rg,Cn,Nh,Fl,Mc,Lv,Ts,Og".split(",");
  const MASSES = [1.008,4.0026,6.94,9.0122,10.81,12.011,14.007,15.999,18.998,20.18,22.99,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.63,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.91,106.42,107.87,112.41,114.82,118.71,121.76,127.6,126.9,131.29,132.91,137.33,138.91,140.12,140.91,144.24,145,150.36,151.96,157.25,158.93,162.5,164.93,167.26,168.93,173.05,174.97,178.49,180.95,183.84,186.21,190.23,192.22,195.08,196.97,200.59,204.38,207.2,208.98,209,210,222,223,226,227,232.04,231.04,238.03,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,290,293,294,294];
  const ATOMIC_MASS = Object.fromEntries(SYMS.map((s, i) => [s, MASSES[i]]));

  const AIR_SCANS = [
    { name: 'Volta Basin & Tropical Atmosphere', formula: 'N₂ (78.08%) • O₂ (20.95%) • •OH', aqi: '28 (GOOD)', pm25: '6.8 µg/m³', co2: '421 ppm', community: 'South Dayi, Peki & Volta Lake', altitude: '0 m – 1,200 m ASL', massU: 28.97, sg: 0.001225, color: '#22c55e', note: 'Clean tropical air with active hydroxyl radical cleansing.' },
    { name: 'Harmattan Silica Aerosol Layer', formula: 'SiO₂ Dust • O₃ • PM₁₀', aqi: '84 (MODERATE)', pm25: '26.4 µg/m³', co2: '426 ppm', community: 'West African Sahel–Volta Belt', altitude: '150 m – 3,500 m ASL', massU: 60.083, sg: 0.00129, color: '#f59e0b', note: 'Fine mineral quartz aerosol in dry northeasterly winds.' }
  ];

  const EARTH_SCANS = [
    { isNew: false, name: 'Voltaian Crystalline Quartz & Silica', formula: 'SiO2', massU: 60.083, sg: 2.65, rgb:, community: 'South Dayi, Kpeve & Peki (Volta)', distance: '0 km – 18 km', depth: '2 m – 120 m', color: '#a855f7', note: 'Piezoelectric quartz & semiconductor-grade silica.' },
    { isNew: false, name: 'Birimian Native Gold (¹⁹⁷Au)', formula: 'Au', massU: 196.97, sg: 19.32, rgb:, community: 'Obuasi, Tarkwa & Volta Margin', distance: '215 km SW', depth: '450 m – 3,200 m', color: '#eab308', note: 'Monoisotopic precious metal verified at V₁ = 10.19 mL.' },
    { isNew: false, name: 'Ewoyaa Lithium Spodumene', formula: 'LiAlSi2O6', massU: 186.09, sg: 3.18, rgb:, community: 'Ewoyaa & Mfantseman (Central)', distance: '198 km SW', depth: '35 m – 280 m', color: '#f43f5e', note: 'Battery-grade hard-rock lithium ore.' },
    { isNew: false, name: 'Jubilee Light Crude Hydrocarbon', formula: 'C8H18', massU: 114.23, sg: 0.82, rgb:, community: 'Cape Three Points (Offshore)', distance: '340 km SW', depth: '3,400 m – 4,350 m', color: '#10b981', note: 'Light sweet crude oil (API 37°).' },
    { isNew: false, name: 'Sankofa Natural Gas (CH₄)', formula: 'CH4', massU: 16.043, sg: 0.00066, rgb:, community: 'Sankofa & Atuabo Basin', distance: '330 km SW', depth: '3,100 m – 3,900 m', color: '#10b981', note: 'Clean methane hydrocarbon gas field.' }
  ];

  const SPACE_SCANS = [
    { isNew: false, name: 'Lunar Helium-3 & Ilmenite', formula: '3He / FeTiO3', massU: 3.016, sg: 4.72, rgb:, community: 'Mare Tranquillitatis (Moon)', distance: '3.844 × 10⁸ m (384,400 km)', depth: '0.5 m – 5.0 m', color: '#06b6d4', note: 'Solar-wind implanted fusion isotope & titanium-iron oxide.' },
    { isNew: false, name: 'Iron-Nickel Widmanstätten Meteorite', formula: 'Fe-Ni (⁵⁶Fe)', massU: 55.845, sg: 7.87, rgb:, community: 'Lake Bosumtwi / Asteroid Belt', distance: '175 km W / 3.29 × 10¹¹ m', depth: '15 m – 350 m', color: '#38bdf8', note: 'Planetary core iron-nickel alloy verified at V₁ = 7.09 mL.' },
    { isNew: false, name: 'Solar Corona Ionized Plasma', formula: '¹H⁺ / ⁴He²⁺', massU: 1.008, sg: 0.0001, rgb:, community: 'Heliosphere / Solar Photosphere', distance: '1.496 × 10¹¹ m (1.00 AU)', depth: '500 km – 2,100 km', color: '#fbbf24', note: 'High-velocity solar wind cation stream.' }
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

  window.ZML_SCAN_CORE = { AIR_SCANS, EARTH_SCANS, SPACE_SCANS, computeUnified, solveFormula };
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
              <span style="font-size:10px;font-weight:800;color:${air.color};">🌬️ AIR QUALITY FINDINGS (${scanConf}% LOCK)</span>
              <div style="display:flex;gap:4px;">
                <button type="button" onclick="window.zumsCycleResult(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">◀</button>
                <button type="button" onclick="window.zumsCycleResult(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">▶</button>
              </div>
            </div>
            <div style="font-size:14px;font-weight:800;">${air.name}</div>
            <div style="font-size:10.5px;font-family:monospace;color:#38bdf8;">${air.formula}</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              <div style="background:#070d19;padding:6px 8px;border-radius:7px;"><div style="font-size:8.5px;color:#94a3b8;">AIR QUALITY INDEX</div><div style="font-size:11.5px;font-weight:800;color:${air.color};">${air.aqi}</div></div>
              <div style="background:#070d19;padding:6px 8px;border-radius:7px;"><div style="font-size:8.5px;color:#94a3b8;">PM2.5 &amp; CO₂</div><div style="font-size:11px;font-family:monospace;color:#fbbf24;font-weight:800;">${air.pm25} • ${air.co2}</div></div>
              <div style="background:#070d19;padding:6px 8px;border-radius:7px;"><div style="font-size:8.5px;color:#94a3b8;">📍 COMMUNITY</div><div style="font-size:10.5px;font-weight:700;">${air.community}</div></div>
              <div style="background:#070d19;padding:6px 8px;border-radius:7px;"><div style="font-size:8.5px;color:#94a3b8;">⬆️ SI ALTITUDE</div><div style="font-size:10.5px;font-family:monospace;color:#34d399;font-weight:800;">${air.altitude}</div></div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;">${air.note}</div>
          </div>
        ` : ''}

        ${scanMode === 'EARTH' ? `
          <div class="${earth.isNew ? 'zml-new-pulse' : ''}" style="background:#0f172a;border:1.5px solid ${earth.color};border-left:5px solid ${earth.color};border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:7px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:10px;font-weight:800;color:${earth.color};">🌍 EARTH SCAN FINDINGS (${scanConf}% LOCK)</span>
              <div style="display:flex;gap:4px;">
                <button type="button" onclick="window.zumsCycleResult(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">◀</button>
                <button type="button" onclick="window.zumsCycleResult(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">▶</button>
              </div>
            </div>
            <div style="font-size:14px;font-weight:800;">${earth.name} (${earth.formula})</div>
            <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;">SI Mass: ${earth.massU} u • S.G. ${earth.sg} • V₁: ${earthT.v1} mL • ZUF: ${earthT.zuf}</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📍 COMMUNITY</div><div style="font-size:10px;font-weight:700;">${earth.community}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:10px;font-family:monospace;color:#38bdf8;font-weight:800;">${earth.distance}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH</div><div style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">${earth.depth}</div></div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;">${earth.note}</div>
          </div>
        ` : ''}

        ${scanMode === 'SPACE' ? `
          <div class="${space.isNew ? 'zml-new-pulse' : ''}" style="background:#0f172a;border:1.5px solid ${space.color};border-left:5px solid ${space.color};border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:7px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:10px;font-weight:800;color:${space.color};">🚀 SPACE SCAN FINDINGS (${scanConf}% LOCK)</span>
              <div style="display:flex;gap:4px;">
                <button type="button" onclick="window.zumsCycleResult(-1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">◀</button>
                <button type="button" onclick="window.zumsCycleResult(1)" style="background:#162033;color:#fff;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;">▶</button>
              </div>
            </div>
            <div style="font-size:14px;font-weight:800;">${space.name} (${space.formula})</div>
            <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;">SI Mass: ${space.massU} u • V₁/V₂: ${spaceT.ratio} • Gz: ${spaceT.gz} • ZUF: ${spaceT.zuf}</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">🌌 CELESTIAL BODY</div><div style="font-size:10px;font-weight:700;">${space.community}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">📏 SI DISTANCE</div><div style="font-size:10px;font-family:monospace;color:#38bdf8;font-weight:800;">${space.distance}</div></div>
              <div style="background:#070d19;padding:6px;border-radius:7px;"><div style="font-size:8px;color:#94a3b8;">⬇️ SI DEPTH</div><div style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">${space.depth}</div></div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;">${space.note}</div>
          </div>
        ` : ''}

        ${scanMode === 'SOLVER' ? `
          <div style="background:#0f172a;border:1.5px solid #a855f7;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:8px;">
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
    if (scanMode !== 'SOLVER') startWaveLoop();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: '🛰️ ZorMeLo Universal Scanner', html: '' };
  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {


    window.openScreen = function (k) { origOpen.apply(this, arguments); if (k === 'search') window.renderSearchConsole(); };
  }
})();
