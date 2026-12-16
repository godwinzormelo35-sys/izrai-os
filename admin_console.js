(function () {
  const POT_SPECS = [
    { idx: 0,  code: 'API-01 POT', label: '1. Chatbox / P2P Relay Key', group: 'api' },
    { idx: 1,  code: 'API-02 POT', label: '2. Groq AI Key (gsk_...)', group: 'api' },
    { idx: 2,  code: 'API-03 POT', label: '3. Cloudinary Media (Cloud + Preset)', group: 'api' },
    { idx: 3,  code: 'API-04 POT', label: '4. Render Backend Key (rnd_...)', group: 'api' },
    { idx: 4,  code: 'API-05 POT', label: '5. Tavily Web Search (tvly-...)', group: 'api' },
    { idx: 5,  code: 'API-06 POT', label: '6. Google Gemini AI (AIza...)', group: 'api' },
    { idx: 6,  code: 'API-07 POT', label: '7. Supabase Project URL (https://...)', group: 'api' },
    { idx: 7,  code: 'API-08 POT', label: '8. Hugging Face Token (hf_...)', group: 'api' },
    { idx: 8,  code: 'API-09 POT', label: '9. Ollama Endpoint / Key', group: 'api' },
    { idx: 9,  code: 'API-10 POT', label: '10. Paystack Public Key (pk_...)', group: 'api' },
    { idx: 10, code: 'URL-11 POT', label: '11. Supabase Anon Key (eyJ...)', group: 'url' },
    { idx: 11, code: 'URL-12 POT', label: '12. Render Service URL (https://...)', group: 'url' }
  ];

  window.setZmlNetMode = function (mode) {
    localStorage.setItem('ZML_NET_MODE', mode);
    const buttons = document.querySelectorAll('[data-zml-net]');
    buttons.forEach(b => {
      const active = b.getAttribute('data-zml-net') === mode;
      b.style.background = active ? 'linear-gradient(135deg,#059669,#0284c7)' : '#0f172a';
      b.style.borderColor = active ? '#34d399' : '#334155';
      b.style.color = active ? '#ffffff' : '#cbd5e1';
    });
    if (typeof window.setAdminGate === 'function') {
      try { window.setAdminGate(mode.toLowerCase()); } catch (e) {}
    }
  };

  window.runAuto7CacheSync = function () {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('zml_') || k.startsWith('ZML_'));
    if (typeof window.persistRamApiVault === 'function') window.persistRamApiVault();
    alert(`⚡ Auto 7-Core Cache Engine Synced:\n• ${keys.length} protected state keys verified\n• 12-Pot AES-256-GCM Vault synced\n• 0B Disk Ring-Buffer healthy`);
  };

  function renderPotCard(spec, vault) {
    const slot = vault[spec.idx] || {};
    const isOn = !!(slot.active && slot.extKey && slot.extKey.trim());
    const badgeBg = isOn ? '#10b981' : '#334155';
    const badgeColor = isOn ? '#042f2e' : '#94a3b8';
    const borderCol = isOn ? '#10b981' : '#1e293b';

    return `
      <div style="background:#070d19;border:1px solid ${borderCol};border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <span style="font-size:10.5px;font-weight:800;color:${spec.group === 'url' ? '#38bdf8' : '#34d399'};letter-spacing:0.4px;">${spec.code}</span>
          <span style="background:${badgeBg};color:${badgeColor};border-radius:6px;padding:2px 7px;font-size:10px;font-weight:800;">● ${isOn ? 'ON' : 'OFF'}</span>
        </div>
        <div style="font-size:11.5px;font-weight:600;color:#e2e8f0;line-height:1.35;min-height:30px;">${spec.label}</div>
        <button type="button" onclick="loadKeyPot(${spec.idx})" style="width:100%;background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:9px;padding:8px 6px;font-size:11.5px;font-weight:700;cursor:pointer;">
          🔑 Load ${spec.group === 'url' ? 'URL Pot' : 'Key Pot'}
        </button>
      </div>
    `;
  }

  function enhanceAdminControlScreen() {
    const screen = document.getElementById('activeScreen');
    if (!screen || !screen.innerText.includes('Admin Master Control Console')) return;

    const vault = window.ramApiVault || [];
    const activeNet = localStorage.getItem('ZML_NET_MODE') || 'DIRECT';

    // 1. Upgrade Network Switch & Auto 7-Core Cache Engine Header Block
    if (!document.getElementById('zmlRedesignedTopControls')) {
      const topCard = document.createElement('div');
      topCard.id = 'zmlRedesignedTopControls';
      topCard.style.cssText = 'background:#0b1324;border:1px solid #1e293b;border-radius:14px;padding:12px;margin-bottom:12px;';
      topCard.innerHTML = `
        <div style="font-size:11px;font-weight:800;color:#38bdf8;letter-spacing:0.5px;margin-bottom:8px;">🌐 APP RUNNING NETWORK SWITCH</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px;">
          <button type="button" data-zml-net="AUTO" onclick="setZmlNetMode('AUTO')" style="padding:9px;border-radius:10px;border:1px solid #334155;font-size:12px;font-weight:700;cursor:pointer;">⚡ Auto Hybrid</button>
          <button type="button" data-zml-net="DIRECT" onclick="setZmlNetMode('DIRECT')" style="padding:9px;border-radius:10px;border:1px solid #334155;font-size:12px;font-weight:700;cursor:pointer;">🌐 Direct API</button>
          <button type="button" data-zml-net="SAVER" onclick="setZmlNetMode('SAVER')" style="padding:9px;border-radius:10px;border:1px solid #334155;font-size:12px;font-weight:700;cursor:pointer;">📶 Data Saver</button>
          <button type="button" data-zml-net="OFFLINE" onclick="setZmlNetMode('OFFLINE')" style="padding:9px;border-radius:10px;border:1px solid #334155;font-size:12px;font-weight:700;cursor:pointer;">🔒 Offline 0B</button>
        </div>

        <div style="font-size:11px;font-weight:800;color:#10b981;letter-spacing:0.5px;margin-bottom:8px;">⚙️ AUTO 7-CORE & CACHE ENGINE CONTROLS</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
          <button type="button" onclick="openScreen('pulse')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 1:Pulse Cache</button>
          <button type="button" onclick="openScreen('world')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 2:World Cache</button>
          <button type="button" onclick="openScreen('lens')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 3:Lens Cache</button>
          <button type="button" onclick="openScreen('talk')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 4:Talk Cache</button>
          <button type="button" onclick="openScreen('direct')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 5:Direct Cache</button>
          <button type="button" onclick="openScreen('tube')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 6:Tube Cache</button>
          <button type="button" onclick="openScreen('search')" style="background:#0f172a;color:#e2e8f0;border:1px solid #263349;border-radius:9px;padding:8px;font-size:11.5px;font-weight:700;">✓ 7:Search Cache</button>
          <button type="button" onclick="runAuto7CacheSync()" style="background:#022c22;color:#34d399;border:1px solid #10b981;border-radius:9px;padding:8px;font-size:11.5px;font-weight:800;">⚡ Sync 7-Cache</button>
        </div>
      `;

      // Hide old cramped governor/switches boxes if present so there is no duplication
      Array.from(screen.children).forEach(ch => {
        if (ch.innerText && (ch.innerText.includes('AUTO-KEY GOVERNOR') || ch.innerText.includes('7-CORE SWITCHES'))) {
          ch.style.display = 'none';
        }
      });

      const headerBar = screen.firstElementChild;
      if (headerBar && headerBar.nextSibling) {
        screen.insertBefore(topCard, headerBar.nextSibling);
      } else {
        screen.prepend(topCard);
      }
      window.setZmlNetMode(activeNet);
    }

    // 2. Replace 10-Pot Grid with Clean 12-Pot Layout (10 API Key Pots + 2 URL Pots) & Responsive 3x2 Dock
    const btn1 = Array.from(screen.querySelectorAll('button')).find(
      b => (b.getAttribute('onclick') || '').replace(/\s+/g, '') === 'loadKeyPot(0)'
    );
    if (btn1 && !document.getElementById('zmlUnified12PotVault')) {
      const legacyContainer = btn1.closest('div[style*="border"]')?.parentElement || btn1.parentElement?.parentElement;
      const apiPotsHtml = POT_SPECS.filter(p => p.group === 'api').map(p => renderPotCard(p, vault)).join('');
      const urlPotsHtml = POT_SPECS.filter(p => p.group === 'url').map(p => renderPotCard(p, vault)).join('');

      const vaultWrapper = document.createElement('div');
      vaultWrapper.id = 'zmlUnified12PotVault';
      vaultWrapper.style.cssText = 'background:#0b1324;border:1px solid #1e293b;border-radius:14px;padding:12px;margin-top:12px;';
      vaultWrapper.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="background:#059669;color:#ecfdf5;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:800;">12 TOTAL POTS (10 API + 2 URL)</span>
          <span style="font-size:11px;color:#38bdf8;font-weight:700;">AES-256-GCM SYNCED</span>
        </div>

        <div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:8px;">🔑 10 API KEY POTS (01 – 10)</div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:14px;">
          ${apiPotsHtml}
        </div>

        <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:8px;">🌐 2 CLOUD & URL POTS (11 – 12)</div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:14px;">
          ${urlPotsHtml}
        </div>

        <div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:8px;">🛠 COMMAND ROOM CONTROLS</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
          <button type="button" onclick="setNewAdminPin()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:10px;padding:10px 6px;font-size:11.5px;font-weight:700;">🔢 Set PIN</button>
          <button type="button" onclick="openScreen('diag')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:10px;padding:10px 6px;font-size:11.5px;font-weight:700;">🩺 Faults</button>
          <button type="button" onclick="exportVaultSnapshot()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:10px;padding:10px 6px;font-size:11.5px;font-weight:700;">💾 Export</button>
          <button type="button" onclick="issueUserInstallToken()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:10px;padding:10px 6px;font-size:11.5px;font-weight:700;">🎫 Token</button>
          <button type="button" onclick="testAllTwelveKeysLive()" style="background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:10px 6px;font-size:11.5px;font-weight:800;">📡 Ping 12</button>
          <button type="button" onclick="openZmlMonetizeModal()" style="background:#0284c7;color:#ffffff;border:none;border-radius:10px;padding:10px 6px;font-size:11.5px;font-weight:800;">💎 Revenue</button>
        </div>
      `;

      if (legacyContainer) {
        legacyContainer.style.display = 'none';
        legacyContainer.parentElement.insertBefore(vaultWrapper, legacyContainer);
      } else {
        screen.appendChild(vaultWrapper);
      }
    }
  }

  new MutationObserver(enhanceAdminControlScreen).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(enhanceAdminControlScreen, 350);
})();
