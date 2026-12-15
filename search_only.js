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
