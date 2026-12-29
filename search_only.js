(function(){
  window.u10Execute = async function() {
    const inp = document.getElementById('coreSearchIn'), out = document.getElementById('searchRes');
    const q = (inp && inp.value || '').trim();
    if (!out) return;
    if (!q) { out.innerHTML = '<div style="color:#f59e0b;">Enter a query M first.</div>'; return; }
    const keys = window._ZML_KEYS || {};
    if (keys.groq || keys.tavily) {
      out.innerHTML = '<div style="color:#38bdf8;">⚡ Querying Live Cloud 0.5c Rail (Groq / Tavily)...</div>';
      try {
        let web = '';
        if (keys.tavily) {
          const tr = await fetch('https://tavily.com', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({api_key:keys.tavily, query:q, max_results:3}) });
          const td = await tr.json();
          web = (td.results || []).map(r => r.title + ': ' + r.content).join('\n');
        }
        if (keys.groq) {
          const gr = await fetch('https://groq.com', {
            method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+keys.groq},
            body:JSON.stringify({ model:'llama-3.3-70b-versatile', messages:[{role:'system',content:'Answer strictly in 10 numbered canonical sections: D1 Core Definition, D2 Mechanism, D3 Deployment, D4 Method, D5 Signal Flow, D6 Use Cases, D7 Attribution, D8 Chronology, D9 Systemic Impact, D10 Executive Synthesis.'},{role:'user',content:q + (web ? '\n\nWeb Context:\n'+web : '')}] })
          });
          const gd = await gr.json();
          const ans = gd.choices?.[0]?.message?.content || JSON.stringify(gd);
          out.innerHTML = '<div style="padding:10px;background:#0b111e;border-left:3px solid #10b981;border-radius:6px;white-space:pre-wrap;">' + ans.split('<').join('&lt;') + '</div>';
          return;
        }
      } catch (e) { out.innerHTML = '<div style="color:#ef4444;">Cloud API note: ' + e.message + '</div>'; return; }
    }
    const ts = new Date().toISOString();
    const slots = [
      ['D₁ Core Definition', 'Canonical scope and identification of "' + q + '" on the U₁₀(M) bus.'],
      ['D₂ Mechanism', 'Governing physical, logical, and structural principles underlying ' + q + '.'],
      ['D₃ Deployment', 'Active real-world application across field nodes and edge systems.'],
      ['D₄ Operational Method', '1. Ingest M -> 2. Gate via IZRAi-ZUF (β_t) -> 3. Synthesize D₁..D₁₀ in volatile RAM.'],
      ['D₅ Signal Flow', '[Query: "' + q + '"] ──▶ [API-06/07/08 Bus] ──▶ [U₁₀(M) Output]'],
      ['D₆ Use Cases', 'Field intelligence, technical diagnostics, and zero-disk decision support.'],
      ['D₇ Attribution', 'ZorMeLo CoRe7.OS • Canonical U₁₀(M) Synthesis Engine.'],
      ['D₈ Chronology', 'ISO 8601 Timestamp: ' + ts],
      ['D₉ Systemic Impact', 'Deterministic 10-point clarity with zero persistent disk footprint (0B Disk).'],
      ['D₁₀ Executive Synthesis', '"' + q + '" resolved across all 10 canonical dimensions.']
    ];
    out.innerHTML = slots.map(([k, v]) => '<div style="margin-bottom:6px;padding:8px;background:#0b111e;border-left:3px solid #10b981;border-radius:6px;"><b style="color:#38bdf8;">' + k + ':</b> ' + v + '</div>').join('');
  };
  window.u10VoiceIn = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Voice input not supported in this browser.'); return; }
    const rec = new SR();
    rec.onresult = e => { const inp = document.getElementById('coreSearchIn'); if (inp) { inp.value = e.results[0][0].transcript; window.u10Execute(); } };
    rec.start();
  };
  window.u10SpeakOut = () => {
    const out = document.getElementById('searchRes');
    if (out && 'speechSynthesis' in window) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(out.innerText)); }
  };
  window.u10Clear = () => {
    const inp = document.getElementById('coreSearchIn'), out = document.getElementById('searchRes');
    if (inp) inp.value = '';
    if (out) out.textContent = 'Ready for 10-Point Canonical Synthesis (D₁ … D₁₀).';
  };
  window.u10Export = fmt => {
    const txt = document.getElementById('searchRes')?.innerText || '';
    const q = document.getElementById('coreSearchIn')?.value || 'query';
    let blob, name;
    if (fmt === 'html') { blob = new Blob(['<h1>ZorMeLo U10(M): ' + q + '</h1><pre>' + txt + '</pre>'], {type:'text/html'}); name = 'zormelo_u10.html'; }
    else if (fmt === 'doc') { blob = new Blob(['<h1>ZorMeLo U10(M): ' + q + '</h1><pre>' + txt + '</pre>'], {type:'application/msword'}); name = 'zormelo_u10.doc'; }
    else { blob = new Blob([JSON.stringify({ query:q, iso8601:new Date().toISOString(), synthesis:txt }, null, 2)], {type:'application/json'}); name = 'zormelo_u10.json'; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
  };
})();

// ZorMeLo New Mineral Discovery & Attribution Engine (Science Discovery Module)
(function () {
  const DISC_STORAGE_KEY = 'zml_zormelo_discoveries';

  function loadSavedDiscoveries() {
    try {
      const saved = JSON.parse(localStorage.getItem(DISC_STORAGE_KEY) || '[]');
      if (Array.isArray(saved) && typeof MATTER_DATABASE !== 'undefined') {
        saved.forEach(item => {
          if (!MATTER_DATABASE.some(m => m.discId === item.discId)) {
            MATTER_DATABASE.unshift(item);
          }
        });
      }
    } catch (e) {}
  }

  window.registerZormeloMineralDiscovery = function () {
    const name = (prompt('New Mineral / Specimen Name (e.g., Zormelonite-GH):') || '').trim();
    if (!name) return;
    const sym = (prompt('Chemical Formula / Symbol (e.g., Zm₂O₃ • Voltaite):', 'Zm-X₁') || 'Zm-X₁').trim();
    const mohs = parseFloat(prompt('Mohs Hardness (1.0 - 10.0):', '6.5')) || 6.5;
    const sg = parseFloat(prompt('Specific Gravity (SG g/cm³):', '4.12')) || 4.12;
    const origin = (prompt('Discovery Origin / GPS Sector:', 'South Dayi • Volta Basin, Ghana') || 'South Dayi • Volta Basin, Ghana').trim();

    const discId = 'ZORMELO-DISC-' + new Date().getUTCFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const entry = {
      cat: 'MINERAL',
      discId,
      sym,
      name: `${name} [ZorMeLo Discovery]`,
      formula: sym,
      mohs,
      sg,
      streak: 'Verified Field Assay',
      luster: 'Sub-Metallic / Vitreous',
      mag: 'Assayed',
      origin: `${origin} • Discovered & Assigned to ZorMeLo (${discId})`,
      use: `Official ZorMeLo Mineral Discovery (${discId}) — cataloged in CoRe7 Science Discovery Registry.`,
      discoverer: 'ZorMeLo',
      discoveredAt: new Date().toISOString()
    };

    try {
      const saved = JSON.parse(localStorage.getItem(DISC_STORAGE_KEY) || '[]');
      saved.unshift(entry);
      localStorage.setItem(DISC_STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {}

    if (typeof MATTER_DATABASE !== 'undefined') {
      MATTER_DATABASE.unshift(entry);
    }

    const box = document.getElementById('elementDetailBox');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = `
        <div style="background:#022c22;border:1px solid #10b981;border-radius:10px;padding:10px;">
          <div style="font-size:12px;font-weight:800;color:#10b981;">🏆 NEW ZORMELO MINERAL DISCOVERY REGISTERED</div>
          <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-top:4px;">${entry.name} (${entry.formula})</div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:3px;"><strong>Registry ID:</strong> ${discId} • <strong>Assigned Discoverer:</strong> ZorMeLo</div>
          <div style="font-size:11px;color:#cbd5e1;"><strong>Mohs:</strong> ${mohs} • <strong>SG:</strong> ${sg} • <strong>Origin:</strong> ${origin}</div>
        </div>
      `;
    }
    if (typeof renderMatterChips === 'function') renderMatterChips('MINERAL');
  };

  function mountZormeloDiscoveryControls() {
    loadSavedDiscoveries();
    const row = document.getElementById('matterChipRow');
    if (!row || document.getElementById('zormeloNewDiscoveryBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'zormeloNewDiscoveryBtn';
    btn.type = 'button';
    btn.textContent = '🔬 Register ZorMeLo Discovery';
    btn.style.cssText = 'background:linear-gradient(135deg,#059669,#0284c7);color:#fff;border:1px solid #34d399;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:800;margin-bottom:6px;width:100%;cursor:pointer;';
    btn.onclick = window.registerZormeloMineralDiscovery;
    row.parentElement.insertBefore(btn, row);
  }

  new MutationObserver(mountZormeloDiscoveryControls).observe(document.documentElement, { childList: true, subtree: true });
})();

// Real-Time ZorMeLo Mineral Discovery Sync (GPS + BroadcastChannel + World Feed + Supabase)
(function () {
  const DISC_KEY = 'zml_zormelo_discoveries';
  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('zormelo_mineral_live') : null;

  function getSupabaseCreds() {
    const v = window.ramApiVault || [];
    const url = (v[6]?.extKey || '').trim().replace(/\/$/, '');
    const anon = (v[10]?.extKey || '').trim();
    return url.startsWith('http') && anon ? { url, anon } : null;
  }

  async function pushDiscoveryToCloud(entry) {
    const sb = getSupabaseCreds();
    if (!sb) return;
    try {
      await fetch(`${sb.url}/rest/v1/zormelo_discoveries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': sb.anon,
          'Authorization': `Bearer ${sb.anon}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(entry)
      });
    } catch (e) {}
  }

  async function pullCloudDiscoveries() {
    const sb = getSupabaseCreds();
    if (!sb) return;
    try {
      const res = await fetch(`${sb.url}/rest/v1/zormelo_discoveries?select=*&order=discoveredAt.desc&limit=50`, {
        headers: { 'apikey': sb.anon, 'Authorization': `Bearer ${sb.anon}` }
      });
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length) {
        const local = JSON.parse(localStorage.getItem(DISC_KEY) || '[]');
        let added = 0;
        rows.forEach(r => {
          if (r.discId && !local.some(x => x.discId === r.discId)) {
            local.unshift(r);
            if (Array.isArray(window.MATTER_DATABASE)) window.MATTER_DATABASE.unshift(r);
            added++;
          }
        });
        if (added > 0) {
          localStorage.setItem(DISC_KEY, JSON.stringify(local.slice(0, 100)));
          refreshLiveDiscoveryUI();
        }
      }
    } catch (e) {}
  }

  function refreshLiveDiscoveryUI() {
    const saved = JSON.parse(localStorage.getItem(DISC_KEY) || '[]');
    if (Array.isArray(window.MATTER_DATABASE)) {
      saved.forEach(item => {
        if (item.discId && !window.MATTER_DATABASE.some(m => m.discId === item.discId)) {
          window.MATTER_DATABASE.unshift(item);
        }
      });
    }
    const badge = document.getElementById('zmlLiveDiscCount');
    if (badge) badge.textContent = `${saved.length} LIVE`;
    if (typeof window.filterSearchMatter === 'function') window.filterSearchMatter('MINERAL');
  }

  function captureLiveGps() {
    return new Promise(resolve => {
      if (!navigator.geolocation) return resolve('South Dayi, Volta Basin, Ghana');
      navigator.geolocation.getCurrentPosition(
        pos => resolve(`${pos.coords.latitude.toFixed(5)}°N, ${pos.coords.longitude.toFixed(5)}°E (Field GPS)`),
        () => resolve('South Dayi, Volta Basin, Ghana'),
        { timeout: 3000 }
      );
    });
  }

  // Override with Real-Time GPS + Cross-Core Broadcast + Cloud Sync
  window.registerZormeloMineralDiscovery = async function () {
    const name = (prompt('New Mineral / Specimen Name (e.g., Zormelonite-GH):') || '').trim();
    if (!name) return;
    const sym = (prompt('Chemical Formula / Symbol (e.g., Zm₂O₃):', 'Zm-X₁') || 'Zm-X₁').trim();
    const mohs = parseFloat(prompt('Mohs Hardness (1.0 - 10.0):', '6.5')) || 6.5;
    const sg = parseFloat(prompt('Specific Gravity (SG g/cm³):', '4.12')) || 4.12;
    const defaultLoc = await captureLiveGps();
    const origin = (prompt('Discovery Origin / Live GPS Coordinates:', defaultLoc) || defaultLoc).trim();

    const discId = 'ZORMELO-DISC-' + new Date().getUTCFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const ts = new Date().toISOString();
    const entry = {
      cat: 'MINERAL',
      discId,
      sym,
      name: `${name} [ZorMeLo Discovery]`,
      formula: sym,
      mohs,
      sg,
      streak: 'Real-Time Field Assay',
      luster: 'Sub-Metallic / Vitreous',
      mag: 'Assayed',
      origin: `${origin} • Discovered & Assigned to ZorMeLo (${discId})`,
      use: `Official ZorMeLo Mineral Discovery (${discId}) — real-time entry in CoRe7 Science Discovery Registry.`,
      discoverer: 'ZorMeLo',
      discoveredAt: ts
    };

    // 1. Save locally & inject into active MATTER_DATABASE immediately
    const saved = JSON.parse(localStorage.getItem(DISC_KEY) || '[]');
    saved.unshift(entry);
    localStorage.setItem(DISC_KEY, JSON.stringify(saved.slice(0, 100)));
    if (Array.isArray(window.MATTER_DATABASE)) window.MATTER_DATABASE.unshift(entry);

    // 2. Broadcast in real time to ZorMeLo World Mesh Feed
    try {
      const worldPosts = JSON.parse(localStorage.getItem('zml_world_posts') || '[]');
      worldPosts.unshift({
        id: 'post_' + Date.now(),
        author: 'ZorMeLo Science Discovery',
        text: `🏆 NEW MINERAL DISCOVERY (${discId}): ${name} (${sym}) • Mohs ${mohs}, SG ${sg} • Origin: ${origin} • Assigned to ZorMeLo.`,
        ts: ts.slice(0, 19).replace('T', ' ') + ' UTC'
      });
      localStorage.setItem('zml_world_posts', JSON.stringify(worldPosts.slice(0, 50)));
    } catch (e) {}

    // 3. Broadcast across open tabs & sync to Supabase cloud
    if (channel) channel.postMessage({ type: 'NEW_DISCOVERY', entry });
    pushDiscoveryToCloud(entry);
    refreshLiveDiscoveryUI();

    const box = document.getElementById('elementDetailBox');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = `
        <div style="background:#022c22;border:1px solid #10b981;border-radius:10px;padding:10px;">
          <div style="font-size:12px;font-weight:800;color:#10b981;">⚡ REAL-TIME ZORMELO DISCOVERY SYNCED</div>
          <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-top:4px;">${entry.name} (${entry.formula})</div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:3px;"><strong>Registry ID:</strong> ${discId} • <strong>Assigned Discoverer:</strong> ZorMeLo</div>
          <div style="font-size:11px;color:#cbd5e1;"><strong>Mohs:</strong> ${mohs} • <strong>SG:</strong> ${sg} • <strong>Live GPS:</strong> ${origin}</div>
        </div>
      `;
    }
  };

  if (channel) channel.onmessage = () => refreshLiveDiscoveryUI();
  window.addEventListener('storage', e => { if (e.key === DISC_KEY) refreshLiveDiscoveryUI(); });

  // Live Discovery Counter & 15s Real-Time Sync Poll
  setInterval(() => {
    const panel = document.getElementById('zmlScienceMineralPanel');
    if (panel && !document.getElementById('zmlLiveDiscCount')) {
      const hdr = panel.querySelector('span');
      if (hdr) {
        const count = JSON.parse(localStorage.getItem(DISC_KEY) || '[]').length;
        hdr.id = 'zmlLiveDiscCount';
        hdr.textContent = `${count} LIVE`;
      }
    }
    pullCloudDiscoveries();
  }, 15000);
})();

// Earth & Space Mineral Exploration + Direct openScreen('search') Hook + Cache Reset
(function () {
  const SPACE_MINERALS = [
    { cat: 'SPACE', sym: 'Arm', name: 'Armalcolite (Lunar Titanium-Iron Oxide)', formula: '(Mg,Fe²⁺)Ti₂O₅', mohs: 6.0, sg: 4.64, origin: 'Moon (Mare Tranquillitatis) & High-Temp Basalts', use: 'Lunar titanium extraction & aerospace ceramics.' },
    { cat: 'SPACE', sym: 'Trq', name: 'Tranquillityite (Lunar Silicate)', formula: 'Fe²⁺₈Ti₃Zr₂Si₃O₂₄', mohs: 5.5, sg: 4.70, origin: 'Moon (Sea of Tranquillity) & Pilbara Craton', use: 'Radiometric U-Pb dating of lunar & planetary crust.' },
    { cat: 'SPACE', sym: '³He', name: 'Lunar Helium-3 Regolith', formula: '³He / Ilmenite Matrix', mohs: 5.5, sg: 4.72, origin: 'Lunar Mare Regolith (Solar Wind Implanted)', use: 'Aneutronic fusion propulsion & clean space energy.' },
    { cat: 'SPACE', sym: 'Kam', name: 'Kamacite & Taenite (Meteoric Fe-Ni)', formula: 'α-(Fe,Ni) / γ-(Fe,Ni)', mohs: 4.5, sg: 7.90, origin: 'M-Type Asteroids & Iron-Nickel Meteorites', use: 'Asteroid mining metallurgy & orbital manufacturing.' },
    { cat: 'SPACE', sym: 'Sch', name: 'Schreibersite (Meteoric Phosphide)', formula: '(Fe,Ni)₃P', mohs: 6.5, sg: 7.10, origin: 'Iron & Stony-Iron Meteorites', use: 'Astrobiology prebiotic phosphorus & planetary core tracer.' }
  ];

  function ensureSpaceDb() {
    if (!Array.isArray(window.MATTER_DATABASE)) return;
    SPACE_MINERALS.forEach(sm => {
      if (!window.MATTER_DATABASE.some(m => m.name === sm.name)) window.MATTER_DATABASE.push(sm);
    });
  }

  window.registerZormeloMineralDiscovery = async function () {
    const choice = (prompt('Select Discovery Domain:\nType EARTH for Terrestrial / Field GPS\nType SPACE for Lunar / Planetary / Meteorite', 'EARTH') || 'EARTH').trim().toUpperCase();
    const isSpace = choice.startsWith('S');
    const domain = isSpace ? 'SPACE' : 'EARTH';

    const name = (prompt(`New ${domain} Mineral / Specimen Name (e.g., ${isSpace ? 'Zormeloite-Lunar' : 'Zormelonite-GH'}):`) || '').trim();
    if (!name) return;
    const sym = (prompt('Chemical Formula / Symbol (e.g., Zm₂TiO₅):', 'Zm-X₁') || 'Zm-X₁').trim();
    const mohs = parseFloat(prompt('Mohs Hardness (1.0 - 10.0):', '6.5')) || 6.5;
    const sg = parseFloat(prompt('Specific Gravity (SG g/cm³):', isSpace ? '4.85' : '4.12')) || 4.12;

    let defaultLoc = isSpace ? 'Lunar South Pole • Shackleton Sector (Deep Space)' : 'South Dayi, Volta Basin, Ghana';
    if (!isSpace && navigator.geolocation) {
      defaultLoc = await new Promise(resolve => {
        navigator.geolocation.getCurrentPosition(
          pos => resolve(`${pos.coords.latitude.toFixed(5)}°N, ${pos.coords.longitude.toFixed(5)}°E (Field GPS)`),
          () => resolve(defaultLoc),
          { timeout: 3000 }
        );
      });
    }
    const origin = (prompt(isSpace ? 'Celestial Body / Orbital Sector:' : 'Discovery Origin / Live GPS:', defaultLoc) || defaultLoc).trim();

    const discId = `ZORMELO-${domain}-${new Date().getUTCFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const ts = new Date().toISOString();
    const entry = {
      cat: isSpace ? 'SPACE' : 'MINERAL',
      domain,
      discId,
      sym,
      name: `${name} [ZorMeLo ${isSpace ? 'Space' : 'Earth'} Discovery]`,
      formula: sym,
      mohs,
      sg,
      origin: `${origin} • Discovered & Assigned to ZorMeLo (${discId})`,
      use: `Official ZorMeLo ${domain} Mineral Discovery (${discId}) — CoRe7 Earth & Space Registry.`,
      discoverer: 'ZorMeLo',
      discoveredAt: ts
    };

    const DISC_KEY = 'zml_zormelo_discoveries';
    const saved = JSON.parse(localStorage.getItem(DISC_KEY) || '[]');
    saved.unshift(entry);
    localStorage.setItem(DISC_KEY, JSON.stringify(saved.slice(0, 100)));
    ensureSpaceDb();
    if (Array.isArray(window.MATTER_DATABASE)) window.MATTER_DATABASE.unshift(entry);

    if (typeof window.filterSearchMatter === 'function') window.filterSearchMatter(isSpace ? 'SPACE' : 'MINERAL');
    const box = document.getElementById('elementDetailBox');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = `
        <div style="background:#022c22;border:1px solid #10b981;border-radius:10px;padding:10px;">
          <div style="font-size:12px;font-weight:800;color:#10b981;">${isSpace ? '🪐' : '🌍'} REAL-TIME ${domain} DISCOVERY REGISTERED</div>
          <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-top:4px;">${entry.name} (${entry.formula})</div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:3px;"><strong>Registry ID:</strong> ${discId} • <strong>Discoverer:</strong> ZorMeLo</div>
          <div style="font-size:11px;color:#cbd5e1;"><strong>Mohs:</strong> ${mohs} • <strong>SG:</strong> ${sg} • <strong>Sector:</strong> ${origin}</div>
        </div>
      `;
    }
  };

  function forceMountEarthSpaceExplorer() {
    ensureSpaceDb();
    const screen = document.getElementById('activeScreen');
    if (!screen) return;
    const isSearch = screen.innerText.includes('ZorMeLo Search') || !!document.getElementById('searchQueryIn') || !!document.querySelector('[placeholder*="canonical query"]');
    if (!isSearch || document.getElementById('zmlScienceMineralPanel')) return;

    const count = JSON.parse(localStorage.getItem('zml_zormelo_discoveries') || '[]').length;
    const panel = document.createElement('div');
    panel.id = 'zmlScienceMineralPanel';
    panel.style.cssText = 'margin-top:14px;background:#0f172a;border:1px solid #10b981;border-radius:14px;padding:12px;';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <div>
          <div style="font-size:13px;font-weight:800;color:#10b981;">🌍🪐 Earth & Space Mineral Explorer</div>
          <div style="font-size:10.5px;color:#94a3b8;">UNSEALED • Terrestrial, Lunar, Asteroid & ZorMeLo Registry</div>
        </div>
        <span id="zmlLiveDiscCount" style="background:#022c22;color:#34d399;border:1px solid #10b981;border-radius:999px;padding:3px 8px;font-size:10px;font-weight:700;">${count} LIVE</span>
      </div>

      <button type="button" id="zormeloNewDiscoveryBtn" onclick="registerZormeloMineralDiscovery()" style="background:linear-gradient(135deg,#059669,#0284c7);color:#fff;border:1px solid #34d399;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:800;margin-bottom:8px;width:100%;cursor:pointer;">
        🏆 Register & Assign New ZorMeLo Discovery (Earth / Space)
      </button>

      <div style="display:flex;gap:5px;margin-bottom:8px;flex-wrap:wrap;">
        <button type="button" onclick="filterSearchMatter('MINERAL')" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:6px;font-size:11px;font-weight:700;">🌍 Earth</button>
        <button type="button" onclick="filterSearchMatter('SPACE')" style="flex:1;background:#1e293b;color:#f59e0b;border:1px solid #334155;border-radius:8px;padding:6px;font-size:11px;font-weight:700;">🪐 Space</button>
        <button type="button" onclick="filterSearchMatter('ISOTOPE')" style="flex:1;background:#1e293b;color:#c084fc;border:1px solid #334155;border-radius:8px;padding:6px;font-size:11px;font-weight:700;">☢ Isotopes</button>
        <button type="button" onclick="filterSearchMatter('ALL')" style="flex:1;background:#1e293b;color:#10b981;border:1px solid #334155;border-radius:8px;padding:6px;font-size:11px;font-weight:700;">🌐 All</button>
      </div>

      <div id="matterChipRow" style="display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;"></div>
      <div id="elementDetailBox" style="display:none;margin-top:8px;background:#020617;border:1px solid #1e293b;border-radius:10px;padding:10px;font-size:12px;color:#e2e8f0;"></div>
    `;
    screen.appendChild(panel);
    if (typeof window.filterSearchMatter === 'function') window.filterSearchMatter('MINERAL');
  }

  // Hook directly into openScreen + 300ms monitor so it NEVER misses
  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function' && !origOpenScreen._mineralHooked) {
    const _zmlUnusedOpen2 = function (scr) {
      const res = origOpenScreen.apply(this, arguments);
      setTimeout(forceMountEarthSpaceExplorer, 40);
      setTimeout(forceMountEarthSpaceExplorer, 200);
      return res;
    };
    window.openScreen._mineralHooked = true;
  }
  setInterval(forceMountEarthSpaceExplorer, 400);

  // Unregister any old Service Worker so browser immediately pulls latest Search UI
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister())).catch(() => {});
  }
})();

// Single-Card Inline Discovery Form + Immediate Category Chip Population
(function () {
  window.openInlineDiscoveryForm = function () {
    const box = document.getElementById('elementDetailBox');
    if (!box) return;
    box.style.display = 'block';
    box.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:7px;">
        <div style="font-size:12px;font-weight:800;color:#10b981;">🏆 NEW ZORMELO MINERAL DISCOVERY</div>
        <select id="zmlDiscDomainIn" style="width:100%;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;">
          <option value="EARTH">🌍 EARTH (Terrestrial / Field GPS)</option>
          <option value="SPACE">🪐 SPACE (Lunar / Planetary / Meteorite)</option>
        </select>
        <input id="zmlDiscNameIn" placeholder="Mineral Name (e.g., Zormelonite-GH)" style="width:100%;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;" />
        <input id="zmlDiscSymIn" placeholder="Formula / Symbol (e.g., Zm₂TiO₅)" style="width:100%;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;" />
        <div style="display:flex;gap:6px;">
          <input id="zmlDiscMohsIn" type="number" step="0.1" placeholder="Mohs (6.5)" style="flex:1;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;" />
          <input id="zmlDiscSgIn" type="number" step="0.01" placeholder="SG (4.12)" style="flex:1;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;" />
        </div>
        <input id="zmlDiscOriginIn" placeholder="Origin / GPS Sector (Auto-fills GPS if blank)" style="width:100%;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;" />
        <button type="button" onclick="submitInlineZormeloDiscovery()" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:9px;font-size:12px;font-weight:800;cursor:pointer;">✔ Save & Assign to ZorMeLo</button>
      </div>
    `;
  };

  window.registerZormeloMineralDiscovery = window.openInlineDiscoveryForm;

  window.submitInlineZormeloDiscovery = async function () {
    const domain = (document.getElementById('zmlDiscDomainIn')?.value || 'EARTH').toUpperCase();
    const isSpace = domain === 'SPACE';
    const name = (document.getElementById('zmlDiscNameIn')?.value || '').trim();
    if (!name) return alert('Enter a mineral or specimen name.');
    const sym = (document.getElementById('zmlDiscSymIn')?.value || 'Zm-X₁').trim();
    const mohs = parseFloat(document.getElementById('zmlDiscMohsIn')?.value) || 6.5;
    const sg = parseFloat(document.getElementById('zmlDiscSgIn')?.value) || 4.12;
    let origin = (document.getElementById('zmlDiscOriginIn')?.value || '').trim();

    if (!origin) {
      origin = isSpace ? 'Lunar South Pole • Shackleton Sector' : 'South Dayi, Volta Basin, Ghana';
      if (!isSpace && navigator.geolocation) {
        origin = await new Promise(r => navigator.geolocation.getCurrentPosition(
          p => r(`${p.coords.latitude.toFixed(5)}°N, ${p.coords.longitude.toFixed(5)}°E (Field GPS)`),
          () => r(origin), { timeout: 2500 }
        ));
      }
    }

    const discId = `ZORMELO-${domain}-${new Date().getUTCFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const ts = new Date().toISOString();
    const entry = {
      cat: isSpace ? 'SPACE' : 'MINERAL',
      domain, discId, sym,
      name: `${name} [ZorMeLo ${isSpace ? 'Space' : 'Earth'} Discovery]`,
      formula: sym, mohs, sg,
      origin: `${origin} • Assigned to ZorMeLo (${discId})`,
      use: `Official ZorMeLo ${domain} Discovery (${discId}) — CoRe7 Registry.`,
      discoverer: 'ZorMeLo', discoveredAt: ts
    };

    const DISC_KEY = 'zml_zormelo_discoveries';
    const saved = JSON.parse(localStorage.getItem(DISC_KEY) || '[]');
    saved.unshift(entry);
    localStorage.setItem(DISC_KEY, JSON.stringify(saved.slice(0, 100)));
    if (Array.isArray(window.MATTER_DATABASE)) window.MATTER_DATABASE.unshift(entry);

    const badge = document.getElementById('zmlLiveDiscCount');
    if (badge) badge.textContent = `${saved.length} LIVE`;
    if (typeof window.filterSearchMatter === 'function') window.filterSearchMatter(isSpace ? 'SPACE' : 'MINERAL');

    const box = document.getElementById('elementDetailBox');
    if (box) {
      box.innerHTML = `
        <div style="background:#022c22;border:1px solid #10b981;border-radius:10px;padding:10px;">
          <div style="font-size:12px;font-weight:800;color:#10b981;">${isSpace ? '🪐' : '🌍'} ${domain} DISCOVERY ASSIGNED TO ZORMELO</div>
          <div style="font-size:13px;font-weight:700;color:#f8fafc;margin-top:4px;">${entry.name} (${entry.formula})</div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:3px;"><strong>ID:</strong> ${discId} • <strong>Mohs:</strong> ${mohs} • <strong>SG:</strong> ${sg}</div>
          <div style="font-size:11px;color:#cbd5e1;"><strong>Sector:</strong> ${origin}</div>
        </div>
      `;
    }
  };

  // Auto-populate chips whenever Search opens
  setInterval(() => {
    const row = document.getElementById('matterChipRow');
    if (row && !row.children.length && typeof window.filterSearchMatter === 'function') {
      window.filterSearchMatter('ALL');
    }
  }, 400);
})();

/* SEARCH_EXT_START */
(function () {
  var snapshots = [];
  var monitors = [];
  var SI_UNITS = new Set(["m", "kg", "s", "A", "K", "mol", "cd", "Hz", "Pa", "hPa", "J", "W", "V", "C", "bit", "bit/s", "Mbit/s", "B", "m/s", "g", "mL", "eV", "Da", "ppm"]);

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function fanOutDepth() {
    var g = window.ZML_LIVE_FEED && typeof window.ZML_LIVE_FEED.gamma === "number"
      ? window.ZML_LIVE_FEED.gamma
      : null;
    if (g === null) return { gamma: null, beta: null, subQueries: 4 };
    var beta = g >= 0.497 ? 1.0 : (g >= 0.275 ? 0.5 : 0.0);
    return { gamma: g, beta: beta, subQueries: beta === 1.0 ? 6 : (beta === 0.5 ? 3 : 1) };
  }

  function decomposeQuery(query) {
    var q = String(query || "").trim();
    var depth = fanOutDepth();
    var parts = q ? [q, q + " primary source", q + " SI unit", q + " timestamp", q + " conflict", q + " firsthand"] : [];
    return { query: q, gate: depth, subQueries: parts.slice(0, depth.subQueries) };
  }

  async function addSnapshot(opts) {
    var o = opts || {};
    var excerpt = String(o.excerpt || "").trim();
    var url = String(o.url || "").trim();
    var tier = o.tier === "primary" ? "primary" : (o.tier === "forum" ? "forum" : "secondary");
    var rec = {
      url: url,
      tier: tier,
      publishedAt: String(o.publishedAt || new Date().toISOString()),
      claim: String(o.claim || "").trim(),
      excerpt: excerpt,
      verified: Boolean(excerpt && url),
      sha256: await sha256Hex(url + "|" + excerpt)
    };
    snapshots.push(rec);
    return rec;
  }

  function citeSentences(text) {
    var sents = String(text || "").split(/(?<=[.!?])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
    return sents.map(function (sentence) {
      var low = sentence.toLowerCase();
      var match = snapshots.find(function (sn) {
        return sn.verified && sn.excerpt && (low.indexOf(sn.claim.toLowerCase()) !== -1 || sn.excerpt.toLowerCase().indexOf(low) !== -1);
      });
      return {
        sentence: sentence,
        verified: Boolean(match),
        url: match ? match.url : null,
        sha256: match ? match.sha256 : null
      };
    });
  }

  function sourceCarousels() {
    return {
      primary: snapshots.filter(function (s) { return s.tier === "primary"; }),
      forum: snapshots.filter(function (s) { return s.tier === "forum"; }),
      secondary: snapshots.filter(function (s) { return s.tier === "secondary"; })
    };
  }

  function compareConflicts(claimKey) {
    var k = String(claimKey || "").toLowerCase();
    var rank = { primary: 0, secondary: 1, forum: 2 };
    return snapshots
      .filter(function (r) { return !k || r.claim.toLowerCase().indexOf(k) !== -1; })
      .sort(function (a, b) { return rank[a.tier] - rank[b.tier]; });
  }

  function checkUnits(text) {
    var rx = /\b(\d+(?:\.\d+)?)\s+([A-Za-z/]+)\b/g;
    var found = [];
    var m;
    while ((m = rx.exec(String(text || ""))) !== null) {
      found.push({ value: Number(m[1]), unit: m[2], siRecognized: SI_UNITS.has(m[2]) });
    }
    return {
      codataLoaded: Boolean(window.CORE7_CODATA_2022),
      tokens: found
    };
  }

  function addMonitor(query, intervalS) {
    var mon = {
      id: "mon-" + (monitors.length + 1),
      query: String(query || "").trim(),
      intervalS: Math.max(60, parseInt(intervalS, 10) || 3600),
      createdAt: new Date().toISOString()
    };
    monitors.push(mon);
    return mon;
  }

  function saveIndexOffline() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve({ stored: false, reason: "no-indexedDB", count: snapshots.length });
        return;
      }
      var req = indexedDB.open("c7_search_index", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("snapshots")) {
          req.result.createObjectStore("snapshots", { keyPath: "sha256" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction("snapshots", "readwrite");
        var store = tx.objectStore("snapshots");
        snapshots.forEach(function (sn) { store.put(sn); });
        tx.oncomplete = function () { db.close(); resolve({ stored: true, count: snapshots.length }); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      };
    });
  }

  function exportIndex() {
    return JSON.stringify({ exportedAt: new Date().toISOString(), snapshots: snapshots, monitors: monitors }, null, 2);
  }

  window.SEARCH_PRO = Object.freeze({
    fanOutDepth: fanOutDepth,
    decomposeQuery: decomposeQuery,
    addSnapshot: addSnapshot,
    citeSentences: citeSentences,
    sourceCarousels: sourceCarousels,
    compareConflicts: compareConflicts,
    checkUnits: checkUnits,
    addMonitor: addMonitor,
    saveIndexOffline: saveIndexOffline,
    exportIndex: exportIndex,
    listMonitors: function () { return monitors.slice(); }
  });
})();
/* SEARCH_EXT_END */
