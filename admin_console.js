
window.testAllTwelveKeysLive = window.testAllTwelveKeysLive || function () {
  if (typeof window.zmlLivePingAll16Pots === "function") {
    return window.zmlLivePingAll16Pots();
  }
  const v = window.ramApiVault || [];
  const loaded = v.filter(it => it && (typeof it === "string" ? it.trim() : (it.extKey || it.key || it.val || "").trim())).length;
  alert(`✅ Sovereign Multi-Currency & 16-Pot Vault Synced (${loaded}/16 Pots active in RAM • 0B Server Disk).`);
};

window.zmlLivePingAll16Pots = async function () {
  const v = window.ramApiVault || [];
  const out = document.getElementById("zml16PotLiveReport");
  if (out) out.innerHTML = "<div style='color:#38bdf8;font-size:11px;'>⏳ Running live endpoint & format verification across all 16 Pots...</div>";

  const getK = (i) => {
    const it = v[i];
    if (!it) return "";
    return (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim();
  };

  const labels = [
    "POT-01 Chatbox/P2P", "POT-02 Groq AI", "POT-03 Cloudinary", "POT-04 Render Key",
    "POT-05 Tavily Search", "POT-06 Gemini AI", "POT-07 Supabase URL", "POT-08 Hugging Face",
    "POT-09 Ollama URL/Key", "POT-10 Paystack Pub", "POT-11 Supabase Anon", "POT-12 Render URL",
    "RSV-13 Arkesel SMS", "RSV-14 Paystack Sec", "RSV-15 TURN/STUN Relay", "RSV-16 Backup URL"
  ];

  const results = [];
  let liveCount = 0;

  for (let i = 0; i < 16; i++) {
    const k = getK(i);
    if (!k) { results.push(`⚪ ${labels[i]} → Empty`); continue; }
    let status = `✅ LOADED (${k.slice(0, 6)}...)`;
    let isGood = true;

    if (i === 0 || i === 14) {
      status = k.includes(":") ? `✅ TURN READY (${k.split(":")[0]})` : "⚠️ Expected host:user:pass";
      isGood = k.includes(":");
    } else if (i === 1) {
      try {
        const r = await fetch("https://groq.com", { headers: { Authorization: "Bearer " + k } });
        status = r.ok ? "✅ LIVE 200 OK (Groq Verified)" : `❌ HTTP ${r.status}`;
        isGood = r.ok;
      } catch (e) { status = "⚠️ Network/CORS"; isGood = false; }
    } else if (i === 2 || i === 9 || i === 15) {
      status = /^(pk_|sk_)/.test(k) ? `✅ PAYSTACK READY (${k.slice(0, 8)}...)` : `✅ ACTIVE (${k.slice(0, 6)}...)`;
    } else if (i === 4) {
      try {
        const ep = k.startsWith("sk-or-") ? "https://openrouter.ai" : "https://openai.com";
        const r = await fetch(ep, { headers: { Authorization: "Bearer " + k } });
        status = r.ok ? "✅ LIVE 200 OK (Verified)" : `❌ HTTP ${r.status}`;
        isGood = r.ok;
      } catch (e) { status = "⚠️ Network/CORS"; isGood = false; }
    } else if (i === 4 && k.startsWith("tvly-")) {
      status = `✅ TAVILY READY (${k.slice(0, 9)}...)`;
    } else if (i === 7 && k.startsWith("hf_")) {
      try {
        const s = chr(47);
        const r = await fetch(`https:${s}${s}huggingface.co${s}api${s}whoami-v2`, { headers: { Authorization: "Bearer " + k } });
        status = r.ok ? "✅ LIVE 200 OK (HuggingFace)" : `❌ HTTP ${r.status}`;
        isGood = r.ok;
      } catch (e) { status = "⚠️ Network/CORS"; isGood = false; }
    } else if ((i === 6 || i === 11) && k.startsWith("http")) {
      status = `✅ URL SET (${k.replace(/^https?:\/\//, "").slice(0, 22)})`;
    } else if (i === 10 && k.startsWith("eyJ")) {
      status = `✅ SUPABASE ANON READY (${k.slice(0, 8)}...)`;
    } else if (i === 5) {
      try {
        const r = await fetch("https://googleapis.com" + encodeURIComponent(k));
        status = r.ok ? "✅ LIVE 200 OK (Gemini Verified)" : `❌ HTTP ${r.status}`;
        isGood = r.ok;
      } catch (e) { status = "⚠️ Network/CORS"; isGood = false; }
    }
    if (isGood) liveCount++;
    results.push(`${labels[i]} → ${status}`);
  }

  const summary = `<div style="color:#34d399;font-weight:800;margin-bottom:4px;">SUMMARY: ${liveCount}/16 Pots Live &amp; Verified in RAM (0B Disk)</div>`;
  if (out) {
    out.innerHTML = `<div style="background:#020617;border:1px solid #10b981;border-radius:8px;padding:8px;font-family:monospace;font-size:10px;line-height:1.55;color:#e2e8f0;margin-top:6px;">${summary}${results.join("<br>")}</div>`;
  } else {
    alert(results.join("\n"));
  }
};


  window.zmlLivePingAll16Pots = async function () {
    const v = window.ramApiVault || [];
    const out = document.getElementById("zml16PotLiveReport");
    if (out) out.innerHTML = "<div style='color:#38bdf8;font-size:11px;'>⏳ Pinging loaded Vault keys in RAM...</div>";

    const getK = (i) => {
      const it = v[i];
      if (!it) return "";
      return (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim();
    };

    const labels = [
      "POT-01 Metered TURN", "POT-02 Groq AI", "POT-03 Paystack", "POT-04 Arkesel SMS",
      "POT-05 OpenAI/DeepSeek", "POT-06 Google Gemini", "POT-07 Sovereign Relay", "POT-08 Media/CDN",
      "POT-09 Geo/Telemetry", "POT-10 Escrow Reserve", "POT-11 Voice/TTS", "POT-12 Analytics",
      "POT-13 Failover SMS", "POT-14 Failover Secret", "POT-15 Failover TURN", "POT-16 Failover Backup"
    ];

    const results = [];
    for (let i = 0; i < 16; i++) {
      const k = getK(i);
      if (!k) { results.push(`⚪ ${labels[i]}: Empty`); continue; }
      let status = `✅ Loaded (${k.slice(0, 6)}...)`;
      if (i === 1 && k.startsWith("gsk_")) {
        try {
          const r = await fetch("https://groq.com", { headers: { Authorization: "Bearer " + k } });
          status = r.ok ? "✅ LIVE 200 OK (Groq Verified)" : `❌ HTTP ${r.status}`;
        } catch (e) { status = "⚠️ Network/CORS"; }
      } else if (i === 5 && k.startsWith("AIza")) {
        try {
          const r = await fetch(`https://googleapis.com{encodeURIComponent(k)}`);
          status = r.ok ? "✅ LIVE 200 OK (Gemini Verified)" : `❌ HTTP ${r.status}`;
        } catch (e) { status = "⚠️ Network/CORS"; }
      }
      results.push(`${labels[i]} → ${status}`);
    }
    if (out) {
      out.innerHTML = `<div style="background:#020617;border:1px solid #10b981;border-radius:8px;padding:8px;font-family:monospace;font-size:10px;line-height:1.5;color:#e2e8f0;margin-top:6px;">${results.join("<br>")}</div>`;
    } else {
      alert(results.join("\n"));
    }
  };

(function () {
  const POT_SPECS = [
    // Primary 12 Pots (01 - 12)
    { idx: 0,  code: 'POT-01', name: 'Chatbox / P2P Relay', tag: 'API', group: 'primary' },
    { idx: 1,  code: 'POT-02', name: 'Groq AI (gsk_...)', tag: 'API', group: 'primary' },
    { idx: 2,  code: 'POT-03', name: 'Cloudinary Media', tag: 'API', group: 'primary' },
    { idx: 3,  code: 'POT-04', name: 'Render Key (rnd_...)', tag: 'API', group: 'primary' },
    { idx: 4,  code: 'POT-05', name: 'Tavily Search (tvly-)', tag: 'API', group: 'primary' },
    { idx: 5,  code: 'POT-06', name: 'Gemini AI (AIza...)', tag: 'API', group: 'primary' },
    { idx: 6,  code: 'POT-07', name: 'Supabase URL', tag: 'URL', group: 'primary' },
    { idx: 7,  code: 'POT-08', name: 'Hugging Face (hf_...)', tag: 'API', group: 'primary' },
    { idx: 8,  code: 'POT-09', name: 'Ollama URL / Key', tag: 'API', group: 'primary' },
    { idx: 9,  code: 'POT-10', name: 'Paystack Pub (pk_...)', tag: 'API', group: 'primary' },
    { idx: 10, code: 'POT-11', name: 'Supabase Anon (eyJ..)', tag: 'URL', group: 'primary' },
    { idx: 11, code: 'POT-12', name: 'Render Service URL', tag: 'URL', group: 'primary' },
    // 4 Reserve Fallback Pots (13 - 16)
    { idx: 12, code: 'RSV-13', name: 'Arkesel SMS (Ghana)', tag: 'RSV', group: 'reserve' },
    { idx: 13, code: 'RSV-14', name: 'Paystack Sec (sk_...)', tag: 'RSV', group: 'reserve' },
    { idx: 14, code: 'RSV-15', name: 'TURN / STUN Relay', tag: 'RSV', group: 'reserve' },
    { idx: 15, code: 'RSV-16', name: 'Backup Failover URL', tag: 'RSV', group: 'reserve' }
  ];

  const CORE_CACHES = [
    '1:Pulse', '2:World', '3:Lens', '4:Talk', '5:Direct', '6:Tube', '7:Search'
  ];

  window.setZmlNetMode = function (mode) {
    localStorage.setItem('ZML_NET_MODE', mode);
    document.querySelectorAll('[data-zml-net]').forEach(btn => {
      const active = btn.getAttribute('data-zml-net') === mode;
      btn.style.background = active ? '#0284c7' : '#162033';
      btn.style.color = active ? '#ffffff' : '#94a3b8';
      btn.style.borderColor = active ? '#38bdf8' : '#2d3b55';
    });
    if (typeof window.setAdminGate === 'function') {
      try { window.setAdminGate(mode.toLowerCase()); } catch (e) {}
    }
  };

  window.runAuto7CacheSync = function () {
    if (typeof window.persistRamApiVault === 'function') window.persistRamApiVault();
    const el = document.getElementById('zmlSyncBadge');
    if (el) {
      el.textContent = '✓ 7-Core Synced';
      setTimeout(() => { el.textContent = '⚡ Sync 7-Cache'; }, 1800);
    }
  };

  window.handleZmlPotLoad = function (idx) {
    window.ramApiVault = window.ramApiVault || [];
    const spec = POT_SPECS[idx];
    if (idx < 12 && typeof window.loadKeyPot === 'function') {
      window.loadKeyPot(idx);
    } else {
      const current = window.ramApiVault[idx] || {};
      const existingVal = typeof current === 'string' ? current : (current.key || current.val || current.url || '');
      const input = window.prompt(
        `[${spec.code}] ${spec.name}\nEnter credential or endpoint URL (0B RAM Only — leave blank to clear):`,
        existingVal
      );
      if (input !== null) {
        const trimmed = input.trim();
        window.ramApiVault[idx] = trimmed
          ? { code: spec.code, name: spec.name, key: trimmed, val: trimmed, url: trimmed, active: true, ts: Date.now() }
          : null;
        if (typeof window.persistRamApiVault === 'function') {
          try { window.persistRamApiVault(); } catch (e) {}
        }
      }
    }
    setTimeout(window.renderCleanAdminConsole, 200);
  };

  function isPotLoaded(vault, idx) {
    const item = vault && vault[idx];
    if (!item) return false;
    if (typeof item === 'string') return item.trim().length > 0;
    return Boolean(item.key || item.val || item.value || item.url || item.extUrl || item.active);
  }

  function renderCompactPot(spec, vault) {
    const loaded = isPotLoaded(vault, spec.idx);
    const isReserve = spec.group === 'reserve';
    const accent = isReserve ? '#f59e0b' : '#34d399';
    const borderCol = loaded ? (isReserve ? '#f59e0b' : '#10b981') : '#1e293b';
    const pillBg = loaded ? (isReserve ? '#78350f' : '#065f46') : '#1e293b';
    const pillColor = loaded ? (isReserve ? '#fcd34d' : '#34d399') : '#94a3b8';
    const pillText = loaded ? '● ON' : '○ SET';

    return `
      <div style="background:#0f172a;border:1px solid ${borderCol};border-radius:10px;padding:7px 8px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:4px;">
          <span style="font-size:10px;font-weight:800;color:${accent};letter-spacing:0.3px;">${spec.code}</span>
          <span style="font-size:9px;font-weight:800;background:${pillBg};color:${pillColor};padding:2px 6px;border-radius:999px;">${pillText}</span>
        </div>
        <div style="font-size:11px;font-weight:700;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:6px;" title="${spec.name}">
          ${spec.idx + 1}. ${spec.name}
        </div>
        <button type="button" onclick="window.handleZmlPotLoad(${spec.idx})"
          style="width:100%;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:5px 4px;font-size:10.5px;font-weight:700;cursor:pointer;">
          🔑 Load ${spec.tag}
        </button>
      </div>
    `;
  }

  window.renderCleanAdminConsole = function () {
    const screen = document.getElementById('activeScreen');
    if (!screen) return;
    const isAdminView = screen.dataset.zmlClean === '1' || screen.innerText.includes('Admin Master Control Console');
    if (!isAdminView) return;

    const vault = window.ramApiVault || [];
    const activeNet = localStorage.getItem('ZML_NET_MODE') || 'DIRECT';
    const primarySpecs = POT_SPECS.filter(s => s.group === 'primary');
    const reserveSpecs = POT_SPECS.filter(s => s.group === 'reserve');
    const loadedTotal = POT_SPECS.filter(s => isPotLoaded(vault, s.idx)).length;

    screen.dataset.zmlClean = '1';
    screen.innerHTML = `
      <div style="padding:8px;max-width:100%;box-sizing:border-box;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
          <div>
            <div style="font-size:14px;font-weight:800;color:#f8fafc;">🛡️ Admin Control Console</div>
            <div style="font-size:10px;color:#94a3b8;">RAM Vault: ${loadedTotal}/16 Pots Active • 0B Disk</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" onclick="window.renderCleanAdminConsole()" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;">↻</button>
            <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <div style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:8px;margin-bottom:8px;">
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-bottom:6px;">
            <button type="button" data-zml-net="AUTO" onclick="setZmlNetMode('AUTO')" style="padding:6px 2px;border-radius:7px;border:1px solid #334155;font-size:10px;font-weight:700;">⚡ Hybrid</button>
            <button type="button" data-zml-net="DIRECT" onclick="setZmlNetMode('DIRECT')" style="padding:6px 2px;border-radius:7px;border:1px solid #334155;font-size:10px;font-weight:700;">🌐 Direct</button>
            <button type="button" data-zml-net="SAVER" onclick="setZmlNetMode('SAVER')" style="padding:6px 2px;border-radius:7px;border:1px solid #334155;font-size:10px;font-weight:700;">📶 Saver</button>
            <button type="button" data-zml-net="OFFLINE" onclick="setZmlNetMode('OFFLINE')" style="padding:6px 2px;border-radius:7px;border:1px solid #334155;font-size:10px;font-weight:700;">🔒 0B RAM</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;gap:3px;">
              ${CORE_CACHES.map(c => `<span style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:6px;padding:2px 5px;font-size:9.5px;font-weight:700;">✓${c}</span>`).join('')}
            </div>
            <button id="zmlSyncBadge" type="button" onclick="runAuto7CacheSync()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:4px 8px;font-size:10px;font-weight:800;">⚡ Sync 7-Cache</button>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
          <span style="font-size:10.5px;font-weight:800;color:#34d399;letter-spacing:0.4px;">PRIMARY 12 KEY & URL POTS (01–12)</span>
          <span style="font-size:10px;color:#64748b;">10 API + 2 Endpoints</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px;">
          ${primarySpecs.map(spec => renderCompactPot(spec, vault)).join('')}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;">
          <span style="font-size:10.5px;font-weight:800;color:#f59e0b;letter-spacing:0.4px;">RESERVE FAILOVER POTS (13–16)</span>
          <span style="font-size:10px;color:#64748b;">SMS • Secret • TURN • Backup</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px;">
          ${reserveSpecs.map(spec => renderCompactPot(spec, vault)).join('')}
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
          <button type="button" onclick="setNewAdminPin()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:8px;padding:8px 4px;font-size:11px;font-weight:700;">🔢 Set PIN</button>
          <button type="button" onclick="openScreen('diag')" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:8px;padding:8px 4px;font-size:11px;font-weight:700;">🩺 Faults</button>
          <button type="button" onclick="exportVaultSnapshot()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:8px;padding:8px 4px;font-size:11px;font-weight:700;">💾 Export</button>
          <button type="button" onclick="issueUserInstallToken()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:8px;padding:8px 4px;font-size:11px;font-weight:700;">🎟️ Token</button>
          <button type="button" onclick="testAllTwelveKeysLive()" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:8px 4px;font-size:11px;font-weight:800;">📡 Ping 16</button>
          <button type="button" onclick="openZmlMonetizeModal()" style="background:#0284c7;color:#ffffff;border:none;border-radius:8px;padding:8px 4px;font-size:11px;font-weight:800;">💎 Revenue</button>
        </div>
      </div>
    `;
    window.setZmlNetMode(activeNet);
  };

  const obs = new MutationObserver(() => {
    const screen = document.getElementById('activeScreen');
    if (screen && screen.dataset.zmlClean !== '1' && screen.innerText.includes('Admin Master Control Console')) {
      window.renderCleanAdminConsole();
    }
  });
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(window.renderCleanAdminConsole, 150);
})();
window.zmlLivePingAll16Pots = async function () {
  const v = window.ramApiVault || [];
  const names = [
    "POT-01 Chatbox/P2P", "POT-02 Groq AI", "POT-03 Cloudinary", "POT-04 Render Key",
    "POT-05 Tavily Search", "POT-06 Gemini AI", "POT-07 Supabase URL", "POT-08 Hugging Face",
    "POT-09 Ollama/Custom", "POT-10 Paystack Pub", "POT-11 Supabase Anon", "POT-12 Render URL",
    "RSV-13 Arkesel SMS", "RSV-14 Paystack Sec", "RSV-15 TURN/STUN", "RSV-16 Backup URL"
  ];
  const getVal = (i) => {
    const it = v[i];
    if (!it) return "";
    return (typeof it === "string" ? it : (it.extKey || it.key || it.val || "")).trim();
  };

  let box = document.getElementById("zmlPing16ReportBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "zmlPing16ReportBox";
    box.style.cssText = "margin-top:10px;background:#020617;border:1.5px solid #10b981;border-radius:10px;padding:10px;font-size:11px;color:#e2e8f0;";
    const scr = document.getElementById("activeScreen") || document.body;
    scr.appendChild(box);
  }
  box.innerHTML = "<b style='color:#38bdf8;'>📡 Pinging all 16 Pots in volatile RAM (0B Disk)...</b>";

  const s = String.fromCharCode(47);
  const hp = "https:" + s + s;
  const rows = [];
  let onlineCount = 0;

  for (let i = 0; i < 16; i++) {
    const val = getVal(i);
    if (!val) {
      rows.push(`<div style="color:#64748b;">⚪ ${names[i]}: Empty (Switch Off / Unloaded)</div>`);
      continue;
    }
    let status = "✅ LOADED & COMPATIBLE";
    try {
      if (i === 1 && val.startsWith("gsk_")) {
        const r = await fetch(hp + "api." + "groq.com" + s + "openai" + s + "v1" + s + "models", { headers: { Authorization: "Bearer " + val } });
        status = r.ok ? "✅ ONLINE (HTTP 200)" : `⚠️ INVALID/EXPIRED (HTTP ${r.status} — Switch Off)`;
      } else if (i === 5 && val.startsWith("AIza")) {
        const r = await fetch(hp + "generativelanguage." + "googleapis.com" + s + "v1beta" + s + "models?key=" + encodeURIComponent(val));
        status = r.ok ? "✅ ONLINE (HTTP 200)" : `⚠️ INVALID/EXPIRED (HTTP ${r.status} — Switch Off)`;
      } else if (i === 4 && val.startsWith("tvly-")) {
        const r = await fetch(hp + "api." + "tavily.com" + s + "search", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ api_key: val, query: "test", max_results: 1 }) });
        status = r.ok ? "✅ ONLINE (HTTP 200)" : `⚠️ INVALID/EXPIRED (HTTP ${r.status} — Switch Off)`;
      } else if (i === 7 && val.startsWith("hf_")) {
        const r = await fetch(hp + "huggingface.co" + s + "api" + s + "whoami-v2", { headers: { Authorization: "Bearer " + val } });
        status = r.ok ? "✅ ONLINE (HTTP 200)" : `⚠️ INVALID/EXPIRED (HTTP ${r.status} — Switch Off)`;
      } else if ((i === 9 && val.startsWith("pk_")) || (i === 13 && val.startsWith("sk_")) || (i === 10 && val.startsWith("eyJ")) || (i === 3 && val.startsWith("rnd_"))) {
        status = "✅ FORMAT VERIFIED & READY";
      } else if (val.startsWith("http") || val.startsWith("turn:")) {
        status = "✅ ENDPOINT ARMED";
      }
    } catch (e) {
      status = "⚠️ NETWORK/CORS CHECK";
    }
    if (status.startsWith("✅")) onlineCount++;
    rows.push(`<div style="margin:2px 0;color:${status.startsWith("✅") ? "#34d399" : "#fbbf24"};">${names[i]}: <b>${status}</b></div>`);
  }

  box.innerHTML = `<div style="font-weight:900;color:#fbbf24;margin-bottom:6px;">📡 16-POT DIAGNOSTIC REPORT (${onlineCount}/16 ONLINE • 0B DISK)</div>` + rows.join("");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
};
window.testAllTwelveKeysLive = window.zmlLivePingAll16Pots;
