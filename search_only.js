(function () {
  const MINERALS = [
    { sector: 'EARTH', name: 'Gold (Au) • Birimian & Ashanti Belt', formula: 'Au • SG 19.3', loc: 'Obuasi, Tarkwa & Volta Margin', note: 'High-conductivity precious metal hosted in quartz veins and Birimian greenstone belts.' },
    { sector: 'EARTH', name: 'Lithium (Li₂O) • Spodumene Pegmatite', formula: 'LiAl(SiO₃)₂', loc: 'Ewoyaa / Saltpond Basin', note: 'Battery-grade hard-rock lithium essential for clean energy storage and grid inverters.' },
    { sector: 'EARTH', name: 'Bauxite & Manganese Ore', formula: 'Al(OH)₃ / MnO₂', loc: 'Awaso, Nyinahin & Nsuta', note: 'Strategic industrial ores for aluminum smelting and high-strength steel alloys.' },
    { sector: 'SPACE', name: 'Helium-3 & Lunar Regolith Ilmenite', formula: '³He / FeTiO₃', loc: 'Mare Tranquillitatis, Moon', note: 'Solar-wind implanted isotope and titanium-iron oxide studied for fusion and lunar oxygen.' },
    { sector: 'SPACE', name: 'Iron-Nickel Widmanstätten Meteorite', formula: 'Fe-Ni Alloy', loc: 'Asteroid Belt / Bosumtwi Crater', note: 'Crystalline metallic alloy formed inside planetary cores over millions of years.' }
  ];

  let menuOpen = false;
  let activeSubTab = 'U10'; // U10 | MINERALS
  let sectorFilter = 'ALL';
  let lastSynthesis = 'Ready for U₁₀(M) 10-Point Canonical Synthesis & Global Scholar/Scientific Research.';

  function getVaultKey(idx) {
    const v = window.ramApiVault || [];
    const item = v[idx];
    if (!item) return '';
    return typeof item === 'string' ? item.trim() : (item.key || item.val || '').trim();
  }

  // Compatibility shim so any legacy inline handler never throws ReferenceError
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
      const u = new SpeechSynthesisUtterance(lastSynthesis);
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
    const q = (document.getElementById('zmlSearchQueryIn') || {}).value || 'Canonical_Query';
    let content = lastSynthesis;
    let mime = 'text/plain';
    let ext = 'txt';
    if (fmt === 'JSON') {
      content = JSON.stringify({ standard: 'API-06/07/08 U10(M)', query: q, timestamp: new Date().toISOString(), synthesis: lastSynthesis }, null, 2);
      mime = 'application/json';
      ext = 'json';
    } else if (fmt === 'HTML') {
      content = `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><h2>ZorMeLo Search • U10(M): ${q}</h2><pre style="white-space:pre-wrap;">${lastSynthesis}</pre></body></html>`;
      mime = 'text/html';
      ext = 'html';
    } else if (fmt === 'WORD') {
      content = `<html><body><h2>ZorMeLo Search • U10(M): ${q}</h2><p>${lastSynthesis.replace(/\n/g, '<br>')}</p></body></html>`;
      mime = 'application/msword';
      ext = 'doc';
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: mime }));
    a.download = `zormelo-u10-${Date.now()}.${ext}`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  window.searchRegisterDiscovery = function () {
    const name = prompt('Mineral / Discovery Name (e.g., Quartzite Pegmatite):');
    if (!name || !name.trim()) return;
    const formula = prompt('Chemical Formula / Classification:', 'SiO₂ / Terrestrial') || 'Terrestrial';
    const loc = prompt('Coordinates / Region:', 'Volta Basin / Earth') || 'Earth';
    MINERALS.unshift({ sector: 'EARTH', name: name.trim(), formula: formula.trim(), loc: loc.trim(), note: 'Registered in ZorMeLo Earth & Space Mineral Registry (0B Disk).' });
    activeSubTab = 'MINERALS';
    window.renderSearchConsole();
  };

  window.searchRunU10 = async function () {
    const inp = document.getElementById('zmlSearchQueryIn');
    const out = document.getElementById('zmlSearchResultBox');
    const q = inp ? inp.value.trim() : '';
    if (!q) return;
    if (out) out.innerHTML = `<span style="color:#38bdf8;">⏳ Running U₁₀(M) 10-Point Canonical Synthesis for "${q}"...</span>`;

    const groqKey = getVaultKey(1);   // POT-02
    const geminiKey = getVaultKey(5); // POT-06
    let reply = '';

    if (groqKey) {
      try {
        const res = await fetch('https://groq.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            max_tokens: 420,
            messages: [{ role: 'user', content: `Provide a crisp 10-point canonical synthesis (D1 through D10) for: "${q}". Include scientific, historical, and global impact dimensions.` }]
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
        `D1. Core Definition: Structured analysis of ${q} across physical, historical, and applied domains.`,
        `D2. Fundamental Principles: Governed by conservation laws, empirical observation, and invariant symmetry.`,
        `D3. Historical & Scholarly Lineage: Built upon foundational contributions from global mathematicians, scientists, and thinkers.`,
        `D4. Terrestrial & Space Context: Evaluated across Earth resource systems and orbital/cosmic telemetry.`,
        `D5. Mathematical & Structural Representation: Modeled with bounded state transitions and 7(6.85 + 3.15) = 70 stability.`,
        `D6. Practical Engineering Applications: Deployable on low-cost edge hardware and mobile devices.`,
        `D7. Regional & Global Relevance: Applicable to sustainable infrastructure, education, and clean energy.`,
        `D8. Verification & Standards: Aligned with ISO data integrity and zero-disk RAM delivery.`,
        `D9. Current Frontier: Active research in real-time synthesis and distributed knowledge networks.`,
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
    scr.innerHTML = `
      <div id="zmlSearchOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:10px;">
        <style>
          #zmlSearchOfficial button {
            min-height: 34px !important;
            border-radius: 9px !important;
            font-size: 11px !important;
            white-space: nowrap !important;
          }
        </style>

        <!-- Clean 2-Button Header with Dropdown Menu -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="min-width:0;">
            <div style="font-size:15px;font-weight:800;">🔍 ZorMeLo Search</div>
            <div style="font-size:10px;color:#38bdf8;">API-06/07/08 • U₁₀(M) Canonical Synthesis &amp; Mineral Registry</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.searchToggleMenu()" style="background:${menuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:800;">
              📂 Tools ${menuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="if('speechSynthesis' in window)window.speechSynthesis.cancel();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- Collapsible Dropdown Drawer (Replaces 6-Button Grid Clutter) -->
        ${menuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:10px;font-weight:800;color:#38bdf8;">VOICE, AUDIO &amp; CLEAR CONTROLS</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchVoiceInput()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">🎙️ Voice</button>
              <button type="button" onclick="window.searchReadAloud()" style="background:#162033;color:#34d399;border:1px solid #2d3b55;font-weight:700;">🔊 Read</button>
              <button type="button" onclick="window.searchClear()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;font-weight:700;">🗑️ Clear</button>
            </div>
            <div style="font-size:10px;font-weight:800;color:#34d399;">EXPORT SYNTHESIS DOCUMENT</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchExport('HTML')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⬇️ HTML</button>
              <button type="button" onclick="window.searchExport('WORD')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⬇️ Word</button>
              <button type="button" onclick="window.searchExport('JSON')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⬇️ JSON</button>
            </div>
          </div>
        ` : ''}

        <!-- Clean 2-Tab Switcher -->
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;background:#0b1324;padding:4px;border-radius:11px;border:1px solid #1e293b;">
          <button type="button" onclick="window.searchSetTab('U10')" style="background:${activeSubTab === 'U10' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'U10' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🧠 U₁₀(M) AI Synthesis</button>
          <button type="button" onclick="window.searchSetTab('MINERALS')" style="background:${activeSubTab === 'MINERALS' ? '#0284c7' : 'transparent'};color:${activeSubTab === 'MINERALS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🪐 Earth &amp; Space (${MINERALS.length})</button>
        </div>

        <!-- Unified Search Input Bar -->
        <div style="display:flex;gap:6px;">
          <input id="zmlSearchQueryIn" onkeydown="if(event.key==='Enter')window.searchRunU10()" oninput="if(activeSubTab==='MINERALS')renderMineralCards()"
            placeholder="${activeSubTab === 'U10' ? 'Enter U₁₀(M) query, scholar, or science topic...' : 'Filter Gold, Lithium, Helium-3, Meteorites...'}"
            style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px 12px;font-size:12px;">
          <button type="button" onclick="window.searchRunU10()" style="background:#10b981;color:#042f2e;border:none;padding:0 14px;font-weight:800;">Run U₁₀</button>
        </div>

        <!-- Active Workspace Content -->
        ${activeSubTab === 'U10' ? `
          <div id="zmlSearchResultBox" style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;font-size:12px;color:#e2e8f0;line-height:1.5;white-space:pre-wrap;">${lastSynthesis}</div>
        ` : `
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.searchSetSector('ALL')" style="background:${sectorFilter === 'ALL' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🌐 All</button>
              <button type="button" onclick="window.searchSetSector('EARTH')" style="background:${sectorFilter === 'EARTH' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">⛏️ Earth</button>
              <button type="button" onclick="window.searchSetSector('SPACE')" style="background:${sectorFilter === 'SPACE' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🚀 Space</button>
            </div>
            <div id="zmlMineralList" style="display:flex;flex-direction:column;gap:8px;"></div>
            <button type="button" onclick="window.searchRegisterDiscovery()" style="width:100%;background:#10b981;color:#042f2e;border:none;font-weight:800;">🏆 Register New Discovery (Earth / Space)</button>
          </div>
        `}
      </div>
    `;
    if (activeSubTab === 'MINERALS') renderMineralCards();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.search = { title: '🔍 ZorMeLo Search', html: '' };

  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) {
      origOpen.apply(this, arguments);
      if (k === 'search') window.renderSearchConsole();
    };
  }
})();
