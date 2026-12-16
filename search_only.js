(function () {
  const CORE_COUNT = 7;
  const CACHE_C = 3.15;
  const REALIGN_C = 6.85; // Constant invariant: 7(6.85 + 3.15) = 70
  const ENGINE_7K = 70;

  // IUPAC Periodic Group Colors
  const PERIODIC_COLORS = {
    TRANSITION_METAL: { hex: '#eab308', label: 'Transition Metal (IUPAC Group 3–12)' },
    ALKALI_METAL:     { hex: '#f43f5e', label: 'Alkali Metal (IUPAC Group 1)' },
    POST_TRANSITION:  { hex: '#14b8a6', label: 'Post-Transition Metal (IUPAC Group 13)' },
    NOBLE_GAS:        { hex: '#06b6d4', label: 'Noble Gas / Isotope (IUPAC Group 18)' },
    HYDROCARBON:      { hex: '#10b981', label: 'Hydrocarbon / Organic (IUPAC C-H Series)' },
    NEW_ZORMELO:      { hex: '#38bdf8', label: 'NEW • Pulsating After Zormelo (SI Verified)' }
  };

  const ZUMS_TARGETS = [
    { id: 'AU197', name: 'Gold (¹⁹⁷Au • Z=79)', sector: 'MINERAL', pType: 'TRANSITION_METAL', mz: '196.96657 u', density: '19,300 kg/m³', community: 'Obuasi & Tarkwa (Ashanti / Western)', distance: '215 km SW of South Dayi', depth: '450 m – 3,200 m (Birimian Reef)', abundance: '100% ¹⁹⁷Au', res: '70,000 R', peaks: [15, 22, 96, 35, 19, 68, 28, 84, 14, 40], note: 'Monoisotopic precious transition metal verified in Birimian quartz veins.' },
    { id: 'LI7', name: 'Lithium Spodumene (⁷Li • Z=3)', sector: 'MINERAL', pType: 'ALKALI_METAL', mz: '6.94 u (⁷Li 7.016 u)', density: '3,180 kg/m³', community: 'Ewoyaa & Saltpond (Central Region)', distance: '198 km SW of South Dayi', depth: '35 m – 280 m (Pegmatite Dyke)', abundance: '92.41% ⁷Li / 7.59% ⁶Li', res: '70,000 R', peaks: [45, 92, 18, 54, 76, 25, 60, 19, 82, 33], note: 'High-grade hard-rock lithium aluminosilicate for clean grid storage.' },
    { id: 'HC_CH4', name: 'Offshore Crude & Natural Gas (CH₄ / CₙH₂ₙ₊₂)', sector: 'HYDROCARBON', pType: 'HYDROCARBON', mz: '16.043 u – 114.23 u', density: '820 kg/m³ (API 37°)', community: 'Cape Three Points / Jubilee & Sankofa', distance: '340 km SW of South Dayi', depth: '3,400 m – 4,350 m (Sub-Seabed Cretaceous)', abundance: '98.9% ¹²C / 1.1% ¹³C', res: '70,000 R', peaks: [88, 76, 64, 52, 40, 82, 48, 30, 22, 18], note: 'Sweet light crude & associated methane gas in Tano-Cape Three Points Basin.' },
    { id: 'HE3', name: 'Lunar Helium-3 & Ilmenite (³He • Z=2)', sector: 'SPACE', pType: 'NOBLE_GAS', mz: '3.01603 u', density: '0.165 kg/m³ (STP)', community: 'Mare Tranquillitatis (Lunar Nearside)', distance: '384,400 km (3.844 × 10⁸ m)', depth: '0.5 m – 5.0 m (Lunar Regolith)', abundance: 'Solar-Wind Implanted', res: '70,000 R', peaks: [12, 88, 24, 62, 18, 95, 30, 44, 15, 72], note: 'Aneutronic fusion isotope & FeTiO₃ oxide in lunar mare basalt.' }
  ];

  const REGISTRY = [
    { isNew: false, sector: 'MINERAL', pType: 'TRANSITION_METAL', name: 'Gold (¹⁹⁷Au • Z=79)', formula: 'Au • 196.967 u • 19,300 kg/m³', community: 'Obuasi, Tarkwa & Volta Margin (Ghana)', distance: '215 km SW', depth: '450 m – 3,200 m', note: 'Birimian greenstone & alluvial gold deposits.' },
    { isNew: false, sector: 'MINERAL', pType: 'ALKALI_METAL', name: 'Lithium Spodumene (⁷Li • Z=3)', formula: 'LiAl(SiO₃)₂ • 6.94 u • 3,180 kg/m³', community: 'Ewoyaa & Mfantseman (Central Region)', distance: '198 km SW', depth: '35 m – 280 m', note: 'Hard-rock lithium pegmatite deposit.' },
    { isNew: false, sector: 'MINERAL', pType: 'POST_TRANSITION', name: 'Bauxite & Manganese (²⁷Al / ⁵⁵Mn)', formula: 'Al(OH)₃ / MnO₂ • 26.98 u / 54.94 u', community: 'Awaso, Nyinahin & Nsuta (Western / Ashanti)', distance: '260 km W', depth: '5 m – 65 m (Lateritic Cap)', note: 'Strategic industrial aluminum and manganese ores.' },
    { isNew: false, sector: 'MINERAL', pType: 'TRANSITION_METAL', name: 'Voltaian Quartzite & Silica (²⁸Si • Z=14)', formula: 'SiO₂ • 60.08 u • 2,650 kg/m³', community: 'South Dayi, Kpeve & Peki (Volta Basin)', distance: '0 km – 18 km (Local Node)', depth: '2 m – 120 m (Togo Structural Unit)', note: 'High-purity structural quartzite & semiconductor-grade silica.' },
    { isNew: false, sector: 'HYDROCARBON', pType: 'HYDROCARBON', name: 'Jubilee & TEN Light Crude Oil (C₈H₁₈)', formula: 'CₙH₂ₙ₊₂ • 820 kg/m³ • API 37°', community: 'Cape Three Points (Western Offshore)', distance: '340 km SW', depth: '3,400 m – 4,350 m', note: 'Low-sulfur light sweet crude oil reservoir.' },
    { isNew: false, sector: 'HYDROCARBON', pType: 'HYDROCARBON', name: 'Sankofa & Atuabo Natural Gas (CH₄)', formula: 'CH₄ / C₂H₆ • 16.04 u • 0.657 kg/m³', community: 'Sankofa-Gye Nyame & Ellembelle', distance: '330 km SW', depth: '3,100 m – 3,900 m', note: 'Non-associated & associated natural gas powering thermal grids.' },
    { isNew: false, sector: 'HYDROCARBON', pType: 'HYDROCARBON', name: 'Voltaian Onshore Basin Hydrocarbons', formula: 'CₙH₂ₙ₊₂ • Kerogen Type I/II', community: 'Buipe, Tamale & Voltaian Sedimentary Basin', distance: '290 km NW', depth: '1,200 m – 2,800 m', note: 'Onshore Paleozoic sedimentary hydrocarbon prospect.' },
    { isNew: false, sector: 'SPACE', pType: 'NOBLE_GAS', name: 'Lunar Helium-3 & Ilmenite (³He • Z=2)', formula: '³He / FeTiO₃ • 3.016 u', community: 'Mare Tranquillitatis (Moon)', distance: '3.844 × 10⁸ m (384,400 km)', depth: '0.5 m – 5.0 m', note: 'Lunar regolith fusion isotope & titanium ore.' },
    { isNew: false, sector: 'SPACE', pType: 'TRANSITION_METAL', name: 'Iron-Nickel Meteorite (⁵⁶Fe / ⁵⁸Ni)', formula: 'Fe-Ni • 55.845 u • 7,870 kg/m³', community: 'Lake Bosumtwi Impact Crater / Asteroid Belt', distance: '175 km W / 3.29 × 10¹¹ m', depth: '15 m – 350 m (Impact Breccia)', note: 'Extraterrestrial iron-nickel alloy verified by mass spectrometry.' }
  ];

  let menuOpen = false;
  let activeSubTab = 'MINERALS'; // MINERALS | ZUMS | U10
  let zumsIdx = 0;
  let zumsScanning = false;
  let sectorFilter = 'ALL';
  let lastSynthesis = 'Ready for U₁₀(M) 10-Point Canonical Synthesis & SI Discovery Verification.';

  function getVaultKey(idx) {
    const v = window.ramApiVault || [];
    const item = v[idx];
    if (!item) return '';
    return typeof item === 'string' ? item.trim() : (item.key || item.val || '').trim();
  }

  window.filterSearchMatter = function (val) {
    const inp = document.getElementById('zmlSearchQueryIn');
    if (inp && typeof val === 'string') inp.value = val;
    renderMineralCards();
  };

  window.searchToggleMenu = function () {
    menuOpen = !menuOpen;
    window.renderSearchConsole();
  };

  window.searchSetTab = function (tab) {
    activeSubTab = tab;
    menuOpen = false;
    window.renderSearchConsole();
  };

  window.searchSetSector = function (sec) {
    sectorFilter = sec;
    window.renderSearchConsole();
  };

  window.zumsSelectTarget = function (idx) {
    zumsIdx = Number(idx) || 0;
    window.renderSearchConsole();
  };

  window.zumsRunSweep = function () {
    zumsScanning = true;
    window.renderSearchConsole();
    setTimeout(() => {
      zumsScanning = false;
      window.renderSearchConsole();
    }, 850);
  };

  window.searchRegisterDiscovery = function () {
    const name = prompt('New Element / Discovery Name (e.g., Zormelium-70 / Deep-Basin Mineral):');
    if (!name || !name.trim()) return;
    const formula = prompt('SI Atomic Mass (u), Symbol & Density (kg/m³):', 'Zm-70 • 294.21 u • 21,400 kg/m³') || 'SI Verified • u / kg/m³';
    const community = prompt('Community / Basin / Celestial Location:', 'South Dayi / Volta Basin, Ghana') || 'South Dayi / Volta Basin';
    const distance = prompt('SI Distance from Reference Node (m or km):', '12.4 km (1.24 × 10⁴ m)') || '0 km';
    const depth = prompt('SI Depth Below Surface / Seafloor (m or km):', '1,450 m (1.45 km)') || '500 m';
    const sector = prompt('Category (MINERAL, HYDROCARBON, or SPACE):', 'MINERAL').toUpperCase();

    const cleanSec = ['MINERAL', 'HYDROCARBON', 'SPACE'].includes(sector) ? sector : 'MINERAL';
    REGISTRY.unshift({
      isNew: true,
      sector: cleanSec,
      pType: 'NEW_ZORMELO',
      name: name.trim(),
      formula: formula.trim(),
      community: community.trim(),
      distance: distance.trim(),
      depth: depth.trim(),
      note: 'NEW • Pulsating After Zormelo • Verified under IUPAC & SI Units (0B Disk).'
    });

    ZUMS_TARGETS.unshift({
      id: 'NEW_' + Date.now(),
      name: `NEW • ${name.trim()}`,
      sector: cleanSec,
      pType: 'NEW_ZORMELO',
      mz: formula.split('•')[1] ? formula.split('•')[1].trim() : '294.21 u',
      density: formula.split('•')[2] ? formula.split('•')[2].trim() : '21,400 kg/m³',
      community: community.trim(),
      distance: distance.trim(),
      depth: depth.trim(),
      abundance: 'NEW • Pulsating After Zormelo',
      res: '70,000 R',
      peaks: [25, 65, 98, 42, 89, 34, 94, 52, 78, 91],
      note: `Newly registered discovery in ${community.trim()} at depth ${depth.trim()} (${distance.trim()}).`
    });

    activeSubTab = 'MINERALS';
    sectorFilter = 'ALL';
    window.renderSearchConsole();
  };

  function drawZumsCanvas() {
    const canvas = document.getElementById('zumsSpectrumCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const target = ZUMS_TARGETS[zumsIdx] || ZUMS_TARGETS[0];
    const pCol = (PERIODIC_COLORS[target.pType] || PERIODIC_COLORS.TRANSITION_METAL).hex;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (let gy = 0; gy <= h; gy += 24) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    const step = w / (target.peaks.length - 1);
    ctx.beginPath();
    ctx.moveTo(0, h - 10);
    target.peaks.forEach((pk, i) => {
      const jitter = zumsScanning ? (Math.random() * 14 - 7) : 0;
      const val = Math.min(98, Math.max(8, pk + jitter));
      ctx.lineTo(i * step, h - 12 - ((val / 100) * (h - 24)));
    });
    ctx.lineTo(w, h - 10);
    ctx.closePath();

    ctx.fillStyle = pCol + '33';
    ctx.fill();
    ctx.strokeStyle = pCol;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    target.peaks.forEach((pk, i) => {
      const x = i * step;
      const y = h - 12 - ((pk / 100) * (h - 24));
      ctx.fillStyle = pk > 80 ? '#ffffff' : pCol;
      ctx.beginPath();
      ctx.arc(x, y, pk > 80 ? 3.5 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  window.searchVoiceInput = function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert('Voice dictation is not supported on this browser.');
    const rec = new SR();
    rec.lang = 'en-GH';
    rec.onresult = e => {
      const txt = e.results && e.results[0] && e.results[0][0] && e.results[0][0].transcript;
      const inp = document.getElementById('zmlSearchQueryIn');
      if (inp && txt) { inp.value = txt; window.searchRunU10(); }
    };
    rec.start();
  };

  window.searchReadAloud = function () {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const target = ZUMS_TARGETS[zumsIdx];
      const msg = activeSubTab === 'ZUMS'
        ? `ZorMeLo Universal Mass Spectrometer. ${target.name}. Community: ${target.community}. Distance: ${target.distance}. Depth: ${target.depth}.`
        : lastSynthesis;
      const u = new SpeechSynthesisUtterance(msg);
      u.lang = 'en-GH';
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };

  window.searchClear = function () {
    const inp = document.getElementById('zmlSearchQueryIn');
    if (inp) inp.value = '';
    lastSynthesis = 'Cleared • Ready for U₁₀(M) 10-Point Canonical Synthesis.';
    renderMineralCards();
  };

  window.searchExport = function (fmt) {
    const content = JSON.stringify({ standard: 'IUPAC / SI / ZUMS', engine: `7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K}`, registry: REGISTRY }, null, 2);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
    a.download = `zormelo-si-registry-${Date.now()}.${fmt.toLowerCase() === 'json' ? 'json' : 'txt'}`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  window.searchRunU10 = async function () {
    const inp = document.getElementById('zmlSearchQueryIn');
    const q = inp ? inp.value.trim() : '';
    if (!q) return;
    activeSubTab = 'U10';
    window.renderSearchConsole();
    const out = document.getElementById('zmlSearchResultBox');
    if (out) out.innerHTML = `<span style="color:#38bdf8;">⏳ Running U₁₀(M) SI Canonical Synthesis for "${q}"...</span>`;

    const groqKey = getVaultKey(1);
    let reply = '';
    if (groqKey) {
      try {
        const res = await fetch('https://groq.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            max_tokens: 420,
            messages: [{ role: 'user', content: `Provide a 10-point SI-calibrated scientific & geological synthesis (D1–D10) for: "${q}". Include IUPAC classification, atomic mass (u), density (kg/m³), depth (m), and distance.` }]
          })
        });
        const data = await res.json();
        reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      } catch (e) {}
    }

    if (!reply) {
      reply = `U₁₀(M) SI CANONICAL SYNTHESIS • "${q.toUpperCase()}"\nD1. IUPAC & SI Classification: Calibrated in unified atomic mass units (u), kg/m³, meters (m), and km.\nD2. ZUMS Telemetry: Spectral resolution 70,000 R under 7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K}.\nD3. Geological & Basin Context: Mapped with community coordinates, depth profile, and distance.\nD4. Load POT-02 (Groq) or POT-06 (Gemini) in Vault for live multi-model cloud synthesis.`;
    }
    lastSynthesis = reply.trim();
    if (out) out.textContent = lastSynthesis;
  };

  function renderMineralCards() {
    const box = document.getElementById('zmlMineralList');
    if (!box) return;
    const q = ((document.getElementById('zmlSearchQueryIn') || {}).value || '').toLowerCase();
    const rows = REGISTRY.filter(m => {
      if (sectorFilter !== 'ALL' && m.sector !== sectorFilter) return false;
      if (!q) return true;
      return (m.name + ' ' + m.formula + ' ' + m.community + ' ' + m.distance + ' ' + m.depth + ' ' + m.note).toLowerCase().includes(q);
    });

    box.innerHTML = rows.map(m => {
      const pInfo = PERIODIC_COLORS[m.pType] || PERIODIC_COLORS.TRANSITION_METAL;
      return `
        <div class="${m.isNew ? 'zml-pulsating-discovery' : ''}" style="background:#0f172a;border:1.5px solid ${pInfo.hex};border-left:5px solid ${pInfo.hex};border-radius:11px;padding:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
            <span style="font-size:13px;font-weight:800;color:${pInfo.hex};">${m.name}</span>
            <span style="font-size:9px;font-weight:800;background:${m.isNew ? '#0284c7' : '#162033'};color:#fff;border:1px solid ${pInfo.hex};padding:2px 7px;border-radius:999px;white-space:nowrap;">
              ${m.isNew ? '✨ NEW • Pulsating After Zormelo' : m.sector}
            </span>
          </div>

          <div style="font-size:10px;color:#94a3b8;font-weight:700;margin-bottom:4px;">🎨 ${pInfo.label}</div>
          <div style="font-size:11px;font-family:monospace;color:#f8fafc;background:#070d19;padding:4px 7px;border-radius:6px;margin-bottom:6px;">
            ⚛️ SI Formula &amp; Mass: ${m.formula}
          </div>

          <!-- Community, Distance & Depth SI Grid -->
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:6px;">
            <div style="background:#070d19;border:1px solid #1e293b;border-radius:7px;padding:5px 6px;">
              <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">📍 COMMUNITY / BASIN</div>
              <div style="font-size:10px;color:#e2e8f0;font-weight:700;line-height:1.25;">${m.community}</div>
            </div>
            <div style="background:#070d19;border:1px solid #1e293b;border-radius:7px;padding:5px 6px;">
              <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">📏 SI DISTANCE</div>
              <div style="font-size:10px;font-family:monospace;color:#38bdf8;font-weight:800;">${m.distance}</div>
            </div>
            <div style="background:#070d19;border:1px solid #1e293b;border-radius:7px;padding:5px 6px;">
              <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">⬇️ SI DEPTH</div>
              <div style="font-size:10px;font-family:monospace;color:#34d399;font-weight:800;">${m.depth}</div>
            </div>
          </div>

          <div style="font-size:11px;color:#cbd5e1;line-height:1.4;">${m.note}</div>
        </div>
      `;
    }).join('');
  }

  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const target = ZUMS_TARGETS[zumsIdx] || ZUMS_TARGETS[0];
    const tCol = (PERIODIC_COLORS[target.pType] || PERIODIC_COLORS.TRANSITION_METAL).hex;

    scr.innerHTML = `
      <div id="zmlSearchOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:10px;">
        <style>
          @keyframes zmlPulseGlow {
            0%   { box-shadow: 0 0 4px rgba(56,189,248,0.45), inset 0 0 4px rgba(250,204,21,0.2); }
            50%  { box-shadow: 0 0 18px rgba(56,189,248,0.95), inset 0 0 10px rgba(250,204,21,0.45); }
            100% { box-shadow: 0 0 4px rgba(56,189,248,0.45), inset 0 0 4px rgba(250,204,21,0.2); }
          }
          .zml-pulsating-discovery {
            animation: zmlPulseGlow 1.8s infinite ease-in-out;
          }
          #zmlSearchOfficial button, #zmlSearchOfficial select {
            min-height: 34px !important;
            border-radius: 9px !important;
            font-size: 11px !important;
          }
        </style>

        <!-- Clean 2-Button Header with Dropdown Menu -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="min-width:0;">
            <div style="font-size:15px;font-weight:800;">🔬 ZorMeLo Search • SI &amp; ZUMS</div>
            <div style="font-size:10px;color:#38bdf8;">IUPAC Periodic Registry • Hydrocarbons • 7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K}</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.searchToggleMenu()" style="background:${menuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:800;">
              📂 Tools ${menuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="if('speechSynthesis' in window)window.speechSynthesis.cancel();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- Collapsible Dropdown Drawer -->
        ${menuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:10px;font-weight:800;color:#38bdf8;">VOICE, AUDIO &amp; EXPORT</div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchVoiceInput()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">🎙️ Voice</button>
              <button type="button" onclick="window.searchReadAloud()" style="background:#162033;color:#34d399;border:1px solid #2d3b55;font-weight:700;">🔊 Read</button>
              <button type="button" onclick="window.searchExport('JSON')" style="background:#162033;color:#fbbf24;border:1px solid #2d3b55;font-weight:700;">⬇️ SI JSON</button>
              <button type="button" onclick="window.searchClear()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;font-weight:700;">🗑️ Clear</button>
            </div>
          </div>
        ` : ''}

        <!-- Clean 3-Tab Switcher -->
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:#0b1324;padding:4px;border-radius:11px;border:1px solid #1e293b;">
          <button type="button" onclick="window.searchSetTab('MINERALS')" style="background:${activeSubTab === 'MINERALS' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'MINERALS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🪐 Atlas (${REGISTRY.length})</button>
          <button type="button" onclick="window.searchSetTab('ZUMS')" style="background:${activeSubTab === 'ZUMS' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'ZUMS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🔬 ZUMS Live</button>
          <button type="button" onclick="window.searchSetTab('U10')" style="background:${activeSubTab === 'U10' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'U10' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🧠 U₁₀(M) AI</button>
        </div>

        <!-- Unified Search Bar -->
        <div style="display:flex;gap:6px;">
          <input id="zmlSearchQueryIn" onkeydown="if(event.key==='Enter')window.searchRunU10()" oninput="if(activeSubTab==='MINERALS')renderMineralCards()"
            placeholder="Search minerals, hydrocarbons, communities, depth, SI mass..."
            style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px 12px;font-size:12px;">
          <button type="button" onclick="window.searchRunU10()" style="background:#10b981;color:#042f2e;border:none;padding:0 14px;font-weight:800;">Run U₁₀</button>
        </div>

        <!-- TAB 1: SI MINERAL, HYDROCARBON & PULSATING ZORMELO DISCOVERY ATLAS -->
        ${activeSubTab === 'MINERALS' ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;">
              <button type="button" onclick="window.searchSetSector('ALL')" style="background:${sectorFilter === 'ALL' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🌐 All</button>
              <button type="button" onclick="window.searchSetSector('MINERAL')" style="background:${sectorFilter === 'MINERAL' ? '#eab308' : '#162033'};color:${sectorFilter === 'MINERAL' ? '#0f172a' : '#fff'};border:1px solid #2d3b55;font-weight:800;">⛏️ Minerals</button>
              <button type="button" onclick="window.searchSetSector('HYDROCARBON')" style="background:${sectorFilter === 'HYDROCARBON' ? '#10b981' : '#162033'};color:${sectorFilter === 'HYDROCARBON' ? '#042f2e' : '#fff'};border:1px solid #2d3b55;font-weight:800;">🛢️ Oil/Gas</button>
              <button type="button" onclick="window.searchSetSector('SPACE')" style="background:${sectorFilter === 'SPACE' ? '#06b6d4' : '#162033'};color:${sectorFilter === 'SPACE' ? '#042f2e' : '#fff'};border:1px solid #2d3b55;font-weight:800;">🚀 Space</button>
            </div>
            <button type="button" onclick="window.searchRegisterDiscovery()" style="width:100%;background:linear-gradient(90deg,#0284c7,#10b981);color:#fff;border:none;font-weight:800;">
              ✨ Register New Pulsating Element / Discovery (After Zormelo • SI)
            </button>
            <div id="zmlMineralList" style="display:flex;flex-direction:column;gap:10px;"></div>
          </div>
        ` : ''}

        <!-- TAB 2: ZUMS SPECTROMETER FULL TELEMETRY -->
        ${activeSubTab === 'ZUMS' ? `
          <div style="background:#0f172a;border:1px solid ${tCol};border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:9px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <select onchange="window.zumsSelectTarget(this.value)" style="flex:1;background:#020617;color:${tCol};border:1px solid #334155;padding:5px 8px;font-weight:800;">
                ${ZUMS_TARGETS.map((t, idx) => `<option value="${idx}" ${idx === zumsIdx ? 'selected' : ''}>${t.name}</option>`).join('')}
              </select>
              <button type="button" onclick="window.zumsRunSweep()" style="background:#10b981;color:#042f2e;border:none;padding:5px 10px;font-weight:800;">${zumsScanning ? '⚡ Sweeping...' : '📡 Sweep'}</button>
            </div>

            <div style="position:relative;border:1px solid #1e293b;border-radius:9px;overflow:hidden;">
              <canvas id="zumsSpectrumCanvas" width="320" height="120" style="width:100%;height:120px;display:block;"></canvas>
              <div style="position:absolute;top:6px;left:8px;font-size:9.5px;font-family:monospace;color:${tCol};font-weight:800;">
                ● ZUMS LIVE SPECTRUM • m/z ${target.mz}
              </div>
              <div style="position:absolute;bottom:5px;right:8px;font-size:9px;font-family:monospace;color:#38bdf8;">
                7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K} • SI
              </div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">MASS-TO-CHARGE &amp; DENSITY (SI)</div>
                <div style="font-size:11px;font-family:monospace;color:${tCol};font-weight:800;">${target.mz} • ${target.density}</div>
              </div>
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">COMMUNITY / BASIN</div>
                <div style="font-size:11px;color:#f8fafc;font-weight:800;">${target.community}</div>
              </div>
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">SI DISTANCE</div>
                <div style="font-size:11px;font-family:monospace;color:#38bdf8;font-weight:800;">${target.distance}</div>
              </div>
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:8.5px;color:#94a3b8;font-weight:800;">SI DEPTH</div>
                <div style="font-size:11px;font-family:monospace;color:#34d399;font-weight:800;">${target.depth}</div>
              </div>
            </div>

            <div style="background:#070d19;border-left:3px solid ${tCol};padding:7px 10px;border-radius:6px;font-size:11.5px;color:#cbd5e1;line-height:1.4;">
              ${target.note}
            </div>
          </div>
        ` : ''}

        <!-- TAB 3: U10(M) AI SYNTHESIS -->
        ${activeSubTab === 'U10' ? `
          <div id="zmlSearchResultBox" style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;font-size:12px;color:#e2e8f0;line-height:1.5;white-space:pre-wrap;">${lastSynthesis}</div>
        ` : ''}
      </div>
    `;
    if (activeSubTab === 'MINERALS') renderMineralCards();
    if (activeSubTab === 'ZUMS') drawZumsCanvas();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: '🔬 ZorMeLo Search • SI & ZUMS', html: '' };

  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) {
      origOpen.apply(this, arguments);
      if (k === 'search') window.renderSearchConsole();
    };
  }
})();
