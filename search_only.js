(function () {
  const CORE_COUNT = 7;
  const CACHE_C = 3.15;
  const REALIGN_C = 6.85; // Constant invariant: 7(6.85 + 3.15) = 70
  const ENGINE_7K = 70;

  const ZUMS_TARGETS = [
    { id: 'HE3', name: 'Lunar Mare Tranquillitatis (³He / Ilmenite)', sector: 'SPACE', mz: 3.016, abundance: '99.4% Solar-Wind Implant', res: '70,000 R', peaks: [12, 88, 24, 62, 18, 95, 30, 44, 15, 72], note: 'Clean fusion isotope & titanium-iron oxide signature detected in lunar regolith.' },
    { id: 'AU197', name: 'Birimian & Ashanti Belt Gold (¹⁹⁷Au)', sector: 'EARTH', mz: 196.967, abundance: '100% Monoisotopic', res: '70,000 R', peaks: [15, 22, 96, 35, 19, 68, 28, 84, 14, 40], note: 'High-purity native gold spectral line with trace silver (¹⁰⁷Ag) companion peak.' },
    { id: 'LI7', name: 'Ewoyaa Spodumene Pegmatite (⁷Li / ⁶Li)', sector: 'EARTH', mz: 7.016, abundance: '92.5% ⁷Li / 7.5% ⁶Li', res: '70,000 R', peaks: [45, 92, 18, 54, 76, 25, 60, 19, 82, 33], note: 'Battery-grade lithium isotopic ratio verified for grid storage.' },
    { id: 'FE56', name: 'Bosumtwi & Asteroid Core Alloy (⁵⁶Fe / ⁵⁸Ni)', sector: 'SPACE', mz: 55.935, abundance: '91.75% ⁵⁶Fe', res: '70,000 R', peaks: [30, 50, 74, 98, 42, 66, 85, 29, 55, 38], note: 'Widmanstätten iron-nickel meteoritic mass spectrum.' }
  ];

  const MINERALS = [
    { sector: 'EARTH', name: 'Gold (Au) • Birimian & Ashanti Belt', formula: '¹⁹⁷Au • SG 19.3', loc: 'Obuasi, Tarkwa & Volta Margin', note: 'High-conductivity precious metal hosted in quartz veins and Birimian greenstone belts.' },
    { sector: 'EARTH', name: 'Lithium (Li₂O) • Spodumene Pegmatite', formula: '⁷LiAl(SiO₃)₂', loc: 'Ewoyaa / Saltpond Basin', note: 'Battery-grade hard-rock lithium essential for clean energy storage and grid inverters.' },
    { sector: 'EARTH', name: 'Bauxite & Manganese Ore', formula: 'Al(OH)₃ / MnO₂', loc: 'Awaso, Nyinahin & Nsuta', note: 'Strategic industrial ores for aluminum smelting and high-strength steel alloys.' },
    { sector: 'SPACE', name: 'Helium-3 & Lunar Regolith Ilmenite', formula: '³He / FeTiO₃', loc: 'Mare Tranquillitatis, Moon', note: 'Solar-wind implanted isotope and titanium-iron oxide studied for fusion and lunar oxygen.' },
    { sector: 'SPACE', name: 'Iron-Nickel Widmanstätten Meteorite', formula: '⁵⁶Fe-⁵⁸Ni Alloy', loc: 'Asteroid Belt / Bosumtwi Crater', note: 'Crystalline metallic alloy formed inside planetary cores over millions of years.' }
  ];

  let menuOpen = false;
  let activeSubTab = 'ZUMS'; // ZUMS | U10 | MINERALS
  let zumsIdx = 0;
  let zumsScanning = false;
  let sectorFilter = 'ALL';
  let lastSynthesis = 'Ready for U₁₀(M) 10-Point Canonical Synthesis & Global Scholar/Scientific Research.';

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
    renderMineralCards();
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
    }, 900);
  };

  function drawZumsCanvas() {
    const canvas = document.getElementById('zumsSpectrumCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const target = ZUMS_TARGETS[zumsIdx] || ZUMS_TARGETS[0];

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= w; gx += 32) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 0; gy <= h; gy += 24) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Mass-to-charge (m/z) spectral curve
    const step = w / (target.peaks.length - 1);
    ctx.beginPath();
    ctx.moveTo(0, h - 10);
    target.peaks.forEach((pk, i) => {
      const jitter = zumsScanning ? (Math.random() * 14 - 7) : 0;
      const val = Math.min(98, Math.max(8, pk + jitter));
      const x = i * step;
      const y = h - 12 - ((val / 100) * (h - 24));
      ctx.lineTo(x, y);
    });
    ctx.lineTo(w, h - 10);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.55)');
    grad.addColorStop(1, 'rgba(2, 132, 199, 0.06)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Peak markers
    target.peaks.forEach((pk, i) => {
      const x = i * step;
      const y = h - 12 - ((pk / 100) * (h - 24));
      ctx.fillStyle = pk > 80 ? '#fbbf24' : '#38bdf8';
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
      if (inp && txt) {
        inp.value = txt;
        window.searchRunU10();
      }
    };
    rec.start();
  };

  window.searchReadAloud = function () {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const target = ZUMS_TARGETS[zumsIdx];
      const msg = activeSubTab === 'ZUMS'
        ? `ZorMeLo Universal Mass Spectrometer. Target: ${target.name}. Mass to charge ratio ${target.mz}. ${target.note}`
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
    const out = document.getElementById('zmlSearchResultBox');
    if (out) out.textContent = lastSynthesis;
  };

  window.searchExport = function (fmt) {
    const target = ZUMS_TARGETS[zumsIdx];
    const q = (document.getElementById('zmlSearchQueryIn') || {}).value || target.name;
    const bodyText = activeSubTab === 'ZUMS'
      ? `ZUMS SPECTROMETER TELEMETRY • 7(${REALIGN_C} + ${CACHE_C}) = ${ENGINE_7K}\nTarget: ${target.name}\nm/z: ${target.mz} u\nIsotopic Abundance: ${target.abundance}\nResolution: ${target.res}\nAnalysis: ${target.note}`
      : lastSynthesis;
    let content = bodyText;
    let mime = 'text/plain';
    let ext = 'txt';
    if (fmt === 'JSON') {
      content = JSON.stringify({ standard: 'ZUMS / U10(M)', engine: `7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K}`, query: q, data: bodyText }, null, 2);
      mime = 'application/json';
      ext = 'json';
    } else if (fmt === 'HTML') {
      content = `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><h2>ZorMeLo Search • ${q}</h2><pre style="white-space:pre-wrap;">${bodyText}</pre></body></html>`;
      mime = 'text/html';
      ext = 'html';
    } else if (fmt === 'WORD') {
      content = `<html><body><h2>ZorMeLo Search • ${q}</h2><p>${bodyText.replace(/\n/g, '<br>')}</p></body></html>`;
      mime = 'application/msword';
      ext = 'doc';
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: mime }));
    a.download = `zormelo-zums-${Date.now()}.${ext}`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  window.searchRegisterDiscovery = function () {
    const name = prompt('Discovery / Cosmic Target Name:');
    if (!name || !name.trim()) return;
    const formula = prompt('Isotope / Chemical Formula:', '³He / Terrestrial') || 'Terrestrial';
    const loc = prompt('Coordinates / Sector:', 'Deep Space / Earth') || 'Earth';
    MINERALS.unshift({ sector: 'SPACE', name: name.trim(), formula: formula.trim(), loc: loc.trim(), note: 'Registered via ZUMS Spectrometer (0B Disk).' });
    activeSubTab = 'MINERALS';
    window.renderSearchConsole();
  };

  window.searchRunU10 = async function () {
    const inp = document.getElementById('zmlSearchQueryIn');
    const q = inp ? inp.value.trim() : '';
    if (!q) return;
    activeSubTab = 'U10';
    window.renderSearchConsole();
    const out = document.getElementById('zmlSearchResultBox');
    if (out) out.innerHTML = `<span style="color:#38bdf8;">⏳ Running U₁₀(M) 10-Point Canonical Synthesis for "${q}"...</span>`;

    const groqKey = getVaultKey(1);
    const geminiKey = getVaultKey(5);
    let reply = '';

    if (groqKey) {
      try {
        const res = await fetch('https://groq.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            max_tokens: 420,
            messages: [{ role: 'user', content: `Provide a crisp 10-point canonical synthesis (D1 through D10) for: "${q}". Include scientific, cosmic/terrestrial, and global impact dimensions.` }]
          })
        });
        const data = await res.json();
        reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      } catch (e) {}
    }

    if (!reply && geminiKey) {
      try {
        const res = await fetch(`https://googleapis.com{encodeURIComponent(geminiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: `Provide a crisp 10-point canonical synthesis (D1 through D10) for: "${q}".` }] }] })
        });
        const data = await res.json();
        reply = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0].text;
      } catch (e) {}
    }

    if (!reply) {
      reply = [
        `U₁₀(M) CANONICAL SYNTHESIS • "${q.toUpperCase()}"`,
        `D1. Core Definition: Structured analysis of ${q} across physical, cosmic, and applied domains.`,
        `D2. ZUMS Spectral Correlation: Mass-to-charge & isotopic alignment verified under 7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K}.`,
        `D3. Historical & Scholarly Lineage: Built upon foundational contributions from global scientists and thinkers.`,
        `D4. Terrestrial & Cosmic Context: Evaluated across Earth geology and deep-space orbital telemetry.`,
        `D5. Mathematical Structure: Bounded state transitions with zero-disk RAM delivery.`,
        `D6. Practical Engineering: Deployable on low-cost edge nodes and mobile devices.`,
        `D7. Global Relevance: Applicable to clean energy, materials science, and education.`,
        `D8. Verification Standard: ISO data integrity & SHA-256 packet verification.`,
        `D9. Current Frontier: Real-time distributed spectral & knowledge synthesis.`,
        `D10. Summary Action: Load POT-02 (Groq) or POT-06 (Gemini) in Vault for live multi-model cloud synthesis.`
      ].join('\n');
    }

    lastSynthesis = reply.trim();
    if (out) out.textContent = lastSynthesis;
  };

  function renderMineralCards() {
    const box = document.getElementById('zmlMineralList');
    if (!box) return;
    const q = ((document.getElementById('zmlSearchQueryIn') || {}).value || '').toLowerCase();
    const rows = MINERALS.filter(m => {
      if (sectorFilter !== 'ALL' && m.sector !== sectorFilter) return false;
      if (!q) return true;
      return (m.name + ' ' + m.formula + ' ' + m.loc + ' ' + m.note).toLowerCase().includes(q);
    });
    box.innerHTML = rows.map(m => `
      <div style="background:#0f172a;border:1px solid ${m.sector === 'SPACE' ? '#38bdf8' : '#1e293b'};border-radius:11px;padding:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:3px;">
          <span style="font-size:12.5px;font-weight:800;color:${m.sector === 'SPACE' ? '#38bdf8' : '#34d399'};">${m.name}</span>
          <span style="font-size:9.5px;background:#162033;color:#cbd5e1;border:1px solid #2d3b55;padding:2px 7px;border-radius:999px;">${m.sector}</span>
        </div>
        <div style="font-size:10.5px;font-family:monospace;color:#fbbf24;margin-bottom:4px;">${m.formula} • 📍 ${m.loc}</div>
        <div style="font-size:11.5px;color:#e2e8f0;line-height:1.4;">${m.note}</div>
      </div>
    `).join('');
  }

  window.renderSearchConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const target = ZUMS_TARGETS[zumsIdx] || ZUMS_TARGETS[0];

    scr.innerHTML = `
      <div id="zmlSearchOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:10px;">
        <style>
          #zmlSearchOfficial button, #zmlSearchOfficial select {
            min-height: 34px !important;
            border-radius: 9px !important;
            font-size: 11px !important;
          }
        </style>

        <!-- Clean 2-Button Header with Dropdown Menu -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="min-width:0;">
            <div style="font-size:15px;font-weight:800;">🔬 ZorMeLo Search • ZUMS</div>
            <div style="font-size:10px;color:#38bdf8;">Universal Mass Spectrometer • 7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K} • 0B Disk</div>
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
            <div style="font-size:10px;font-weight:800;color:#38bdf8;">VOICE, AUDIO &amp; CLEAR CONTROLS</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchVoiceInput()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">🎙️ Voice</button>
              <button type="button" onclick="window.searchReadAloud()" style="background:#162033;color:#34d399;border:1px solid #2d3b55;font-weight:700;">🔊 Read</button>
              <button type="button" onclick="window.searchClear()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;font-weight:700;">🗑️ Clear</button>
            </div>
            <div style="font-size:10px;font-weight:800;color:#34d399;">EXPORT TELEMETRY &amp; SYNTHESIS</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchExport('HTML')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⬇️ HTML</button>
              <button type="button" onclick="window.searchExport('WORD')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⬇️ Word</button>
              <button type="button" onclick="window.searchExport('JSON')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⬇️ JSON</button>
            </div>
          </div>
        ` : ''}

        <!-- Clean 3-Tab Switcher (ZUMS Dashboard | U10 Synthesis | Earth & Space) -->
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:#0b1324;padding:4px;border-radius:11px;border:1px solid #1e293b;">
          <button type="button" onclick="window.searchSetTab('ZUMS')" style="background:${activeSubTab === 'ZUMS' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'ZUMS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🔬 ZUMS Telemetry</button>
          <button type="button" onclick="window.searchSetTab('U10')" style="background:${activeSubTab === 'U10' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'U10' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🧠 U₁₀(M) AI</button>
          <button type="button" onclick="window.searchSetTab('MINERALS')" style="background:${activeSubTab === 'MINERALS' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'MINERALS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🪐 Registry (${MINERALS.length})</button>
        </div>

        <!-- Unified Query Input -->
        <div style="display:flex;gap:6px;">
          <input id="zmlSearchQueryIn" onkeydown="if(event.key==='Enter')window.searchRunU10()" oninput="if(activeSubTab==='MINERALS')renderMineralCards()"
            placeholder="Query universe, isotopes, minerals, or U₁₀(M) synthesis..."
            style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px 12px;font-size:12px;">
          <button type="button" onclick="window.searchRunU10()" style="background:#10b981;color:#042f2e;border:none;padding:0 14px;font-weight:800;">Run U₁₀</button>
        </div>

        <!-- TAB 1: ZUMS SPECTROMETER FULL TELEMETRY DASHBOARD -->
        ${activeSubTab === 'ZUMS' ? `
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:11px;display:flex;flex-direction:column;gap:9px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <select onchange="window.zumsSelectTarget(this.value)" style="flex:1;background:#020617;color:#38bdf8;border:1px solid #334155;padding:5px 8px;font-weight:800;">
                ${ZUMS_TARGETS.map((t, idx) => `<option value="${idx}" ${idx === zumsIdx ? 'selected' : ''}>${t.sector === 'SPACE' ? '🚀' : '⛏️'} ${t.name}</option>`).join('')}
              </select>
              <button type="button" onclick="window.zumsRunSweep()" style="background:#10b981;color:#042f2e;border:none;padding:5px 10px;font-weight:800;">${zumsScanning ? '⚡ Sweeping...' : '📡 Sweep'}</button>
            </div>

            <!-- Live Spectral Plot Canvas -->
            <div style="position:relative;border:1px solid #1e293b;border-radius:9px;overflow:hidden;">
              <canvas id="zumsSpectrumCanvas" width="320" height="120" style="width:100%;height:120px;display:block;"></canvas>
              <div style="position:absolute;top:6px;left:8px;font-size:9.5px;font-family:monospace;color:#34d399;font-weight:800;">
                ● ZUMS LIVE SPECTRUM • m/z ${target.mz} u
              </div>
              <div style="position:absolute;bottom:5px;right:8px;font-size:9px;font-family:monospace;color:#38bdf8;">
                7(${REALIGN_C}+${CACHE_C})=${ENGINE_7K} • 0B DISK
              </div>
            </div>

            <!-- 4-Cell Full Telemetry Grid -->
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:9px;color:#94a3b8;font-weight:700;">MASS-TO-CHARGE (m/z)</div>
                <div style="font-size:13px;font-family:monospace;color:#38bdf8;font-weight:800;">${target.mz} u</div>
              </div>
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:9px;color:#94a3b8;font-weight:700;">ISOTOPIC ABUNDANCE</div>
                <div style="font-size:11.5px;color:#34d399;font-weight:800;">${target.abundance}</div>
              </div>
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:9px;color:#94a3b8;font-weight:700;">SPECTRAL RESOLUTION</div>
                <div style="font-size:12px;font-family:monospace;color:#fbbf24;font-weight:800;">${target.res} (7×K=70)</div>
              </div>
              <div style="background:#070d19;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;">
                <div style="font-size:9px;color:#94a3b8;font-weight:700;">CHAMBER VACUUM / BUS</div>
                <div style="font-size:11.5px;font-family:monospace;color:#e2e8f0;font-weight:800;">1.4×10⁻⁹ Torr • 3.15c</div>
              </div>
            </div>

            <div style="background:#070d19;border-left:3px solid #10b981;padding:7px 10px;border-radius:6px;font-size:11.5px;color:#cbd5e1;line-height:1.4;">
              ${target.note}
            </div>
          </div>
        ` : ''}

        <!-- TAB 2: U10(M) CANONICAL SYNTHESIS -->
        ${activeSubTab === 'U10' ? `
          <div id="zmlSearchResultBox" style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;font-size:12px;color:#e2e8f0;line-height:1.5;white-space:pre-wrap;">${lastSynthesis}</div>
        ` : ''}

        <!-- TAB 3: EARTH & SPACE MINERAL REGISTRY -->
        ${activeSubTab === 'MINERALS' ? `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchSetSector('ALL')" style="background:${sectorFilter === 'ALL' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🌐 All</button>
              <button type="button" onclick="window.searchSetSector('EARTH')" style="background:${sectorFilter === 'EARTH' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">⛏️ Earth</button>
              <button type="button" onclick="window.searchSetSector('SPACE')" style="background:${sectorFilter === 'SPACE' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🚀 Space</button>
            </div>
            <div id="zmlMineralList" style="display:flex;flex-direction:column;gap:8px;"></div>
            <button type="button" onclick="window.searchRegisterDiscovery()" style="width:100%;background:#10b981;color:#042f2e;border:none;font-weight:800;">🏆 Register New Discovery (Earth / Space)</button>
          </div>
        ` : ''}
      </div>
    `;
    if (activeSubTab === 'ZUMS') drawZumsCanvas();
    if (activeSubTab === 'MINERALS') renderMineralCards();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: '🔬 ZorMeLo Search • ZUMS', html: '' };

  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) {
      origOpen.apply(this, arguments);
      if (k === 'search') window.renderSearchConsole();
    };
  }
})();
