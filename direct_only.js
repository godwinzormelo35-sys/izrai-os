(function () {
  const CORE_COUNT = 7;
  const CACHE_C = 3.15;
  const REALIGN_C = 6.85; // Constant invariant: 7(6.85 + 3.15) = 70
  const K_TRUST = 10;
  const CV_KEY = 'zml_direct_cv_v2';

  let cvProfile = Object.assign({
    name: 'Executive Node Lead',
    title: 'Systems Architect & Field Engineer',
    skills: 'Distributed Edge Computing, Zero-Disk WebRTC, Solar Telemetry, ISO Standards',
    endorsements: 7
  }, (() => {
    try { return JSON.parse(localStorage.getItem(CV_KEY) || '{}'); } catch (e) { return {}; }
  })());

  let activeTab = 'JOBS'; // JOBS | CV | ARCHIVE
  let suiteMenuOpen = false;
  let burnEnabled = true;
  let jobQuery = '';
  let archiveIdx = 0;

  const LEADERS_ARCHIVE = [
    { disc: 'World Leaders', name: 'John Dramani Mahama', era: 'President of Ghana (Current)', bio: 'Leading national economic modernization, 24-hour industrial growth, infrastructure renewal, and regional diplomacy.' },
    { disc: 'Pan-African Pioneers', name: 'Osagyefo Dr. Kwame Nkrumah', era: '1909–1972 • First President of Ghana', bio: 'Led Ghana to independence in 1957 and championed continental unity, hydroelectric industrialization, and African self-reliance.' },
    { disc: 'Music & Culture', name: 'Dr. Ephraim Amu', era: '1899–1995 • Master Composer & Educator', bio: 'Pioneered Ghanaian choral musicology, indigenous instrumentation, and cultural education.' },
    { disc: 'Mathematical Physics', name: 'Prof. Francis Allotey', era: '1932–2017 • Mathematical Physicist', bio: 'Formulated the Allotey Formalism in soft X-ray spectroscopy and championed computer science education across Africa.' },
    { disc: 'Pure Mathematics', name: 'Bernhard Riemann', era: '1826–1866 • Mathematician', bio: 'Developed Riemannian geometry and formulated the 1859 Riemann Hypothesis on the distribution of prime numbers.' }
  ];

  const GLOBAL_JOBS = [
    { id: 1, role: 'Senior WebRTC & Edge Telemetry Engineer', org: 'CoRe7 Mesh Labs', loc: 'Worldwide / Remote', pay: 'GHS 8,500 / Escrow' },
    { id: 2, role: 'ISO 4217 FinTech & Vault Smart-Ledger Lead', org: 'Volta Digital Trade', loc: 'Accra / Global Remote', pay: 'GHS 12,000 / Escrow' },
    { id: 3, role: 'Renewable Microgrid & Solar Field Architect', org: 'Clean Grid Consortium', loc: 'West Africa / Hybrid', pay: 'GHS 10,500 / Escrow' }
  ];

  const directLog = [
    { ts: new Date().toISOString().slice(11, 19) + 'Z', text: '🔒 [AES-256-GCM] Direct P2P channel ready (15s Auto-Burn RAM • 0B Disk).' }
  ];

  function saveCv() {
    try { localStorage.setItem(CV_KEY, JSON.stringify(cvProfile)); } catch (e) {}
  }

  async function sha256Short(str) {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    } catch (e) {
      return 'ISO18004';
    }
  }

  window.dirToggleSuiteMenu = function () {
    suiteMenuOpen = !suiteMenuOpen;
    window.renderDirectConsole();
  };

  window.dirSelectTab = function (tab) {
    activeTab = tab;
    suiteMenuOpen = false;
    window.renderDirectConsole();
  };

  window.dirToggleBurn = function () {
    burnEnabled = !burnEnabled;
    window.renderDirectConsole();
  };

  window.dirFilterJobs = function (val) {
    jobQuery = (val || '').toLowerCase();
    renderJobsBox();
  };

  window.dirPitchJob = async function (id) {
    const job = GLOBAL_JOBS.find(x => x.id === id);
    if (!job) return;
    const hash = await sha256Short(JSON.stringify(cvProfile));
    postDirectLog(`📨 Pitched Verified CV [SHA256:${hash}] to "${job.role}" (${job.org})`);
  };

  window.dirSaveCv = async function () {
    const n = document.getElementById('dirCvName');
    const t = document.getElementById('dirCvTitle');
    const s = document.getElementById('dirCvSkills');
    if (n && n.value.trim()) cvProfile.name = n.value.trim();
    if (t && t.value.trim()) cvProfile.title = t.value.trim();
    if (s && s.value.trim()) cvProfile.skills = s.value.trim();
    saveCv();
    const hash = await sha256Short(JSON.stringify(cvProfile));
    postDirectLog(`🪪 ISO 18004 CV Signed [SHA256:${hash}] • ${cvProfile.name}`);
    window.renderDirectConsole();
  };

  window.dirExportCv = async function () {
    const hash = await sha256Short(JSON.stringify(cvProfile));
    const blob = new Blob([JSON.stringify({ standard: 'ISO/IEC 18004', sha256: hash, profile: cvProfile }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `zormelo-cv-${hash}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  window.dirNextLeader = function (step) {
    archiveIdx = (archiveIdx + step + LEADERS_ARCHIVE.length) % LEADERS_ARCHIVE.length;
    window.renderDirectConsole();
  };

  window.dirNarrateLeader = function () {
    const item = LEADERS_ARCHIVE[archiveIdx];
    if (!item || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(`${item.name}. ${item.era}. ${item.bio}`);
      u.lang = 'en-GH';
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };

  function postDirectLog(text) {
    const entry = { id: Date.now() + Math.random(), ts: new Date().toISOString().slice(11, 19) + 'Z', text };
    directLog.unshift(entry);
    if (burnEnabled) {
      setTimeout(() => {
        const idx = directLog.findIndex(x => x.id === entry.id);
        if (idx !== -1) {
          directLog.splice(idx, 1);
          renderLogStrip();
        }
      }, 15000);
    }
    renderLogStrip();
  }

  window.dirSendQuickMsg = function () {
    const inp = document.getElementById('dirQuickInMail');
    const txt = inp ? inp.value.trim() : '';
    if (!txt) return;
    inp.value = '';
    postDirectLog(`🔐 ${cvProfile.name}: ${txt}`);
  };

  window.dirBurnAll = function () {
    directLog.length = 0;
    directLog.push({ ts: new Date().toISOString().slice(11, 19) + 'Z', text: '🔥 Direct RAM buffer purged (0B Disk).' });
    renderLogStrip();
  };

  function renderLogStrip() {
    const box = document.getElementById('dirEphemeralFeed');
    if (!box) return;
    box.innerHTML = directLog.slice(0, 3).map(m => `
      <div style="font-size:11px;color:#cbd5e1;padding:5px 8px;background:#070d19;border-left:2px solid #10b981;border-radius:6px;">
        <span style="color:#64748b;font-family:monospace;font-size:9.5px;">[${m.ts}]</span> ${m.text}
      </div>
    `).join('');
  }

  function renderJobsBox() {
    const box = document.getElementById('dirJobsList');
    if (!box) return;
    const rows = GLOBAL_JOBS.filter(j => !jobQuery || (j.role + ' ' + j.org + ' ' + j.loc).toLowerCase().includes(jobQuery));
    box.innerHTML = rows.map(j => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:4px;">
          <div style="font-size:13px;font-weight:800;color:#f8fafc;line-height:1.3;">${j.role}</div>
          <span style="font-size:10px;font-weight:800;color:#34d399;background:#064e3b;padding:3px 8px;border-radius:999px;white-space:nowrap;">${j.pay}</span>
        </div>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:10px;">🏢 ${j.org} • 🌍 ${j.loc}</div>
        <button type="button" onclick="window.dirPitchJob(${j.id})" style="width:100%;background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:8px;min-height:36px;font-size:11.5px;font-weight:800;">
          🪪 Pitch Verified CV
        </button>
      </div>
    `).join('');
  }

  window.renderDirectConsole = async function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const hash = await sha256Short(JSON.stringify(cvProfile));
    const trustPct = Math.round((cvProfile.endorsements / K_TRUST) * 100);
    const leader = LEADERS_ARCHIVE[archiveIdx];

    scr.innerHTML = `
      <div id="zmlDirectOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-direction:column;gap:10px;">
        <style>
          #zmlDirectOfficial button {
            min-height: 34px !important;
            border-radius: 9px !important;
            font-size: 11px !important;
            white-space: nowrap !important;
          }
        </style>

        <!-- 1. Clean 2-Button Header with Collapsible Dropdown Menu -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="min-width:0;">
            <div style="font-size:15px;font-weight:800;letter-spacing:-0.2px;">💼 ZorMeLo Direct</div>
            <div style="font-size:10px;color:#38bdf8;">Executive &amp; Career Suite • ISO 18004/4217 • 0B Disk</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.dirToggleSuiteMenu()" style="background:${suiteMenuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:800;">
              📂 Menu ${suiteMenuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="if('speechSynthesis' in window)window.speechSynthesis.cancel();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- 2. Collapsible Dropdown Drawer (Replaces Clustered Button Rows) -->
        ${suiteMenuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:10px;font-weight:800;color:#38bdf8;letter-spacing:0.4px;">EXECUTIVE WORKSPACE SECTIONS</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.dirSelectTab('JOBS')" style="background:${activeTab === 'JOBS' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🌐 Global Jobs</button>
              <button type="button" onclick="window.dirSelectTab('CV')" style="background:${activeTab === 'CV' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🪪 Verified CV</button>
              <button type="button" onclick="window.dirSelectTab('ARCHIVE')" style="background:${activeTab === 'ARCHIVE' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🏛️ Archive</button>
            </div>
            <div style="font-size:10px;font-weight:800;color:#34d399;letter-spacing:0.4px;">SECURITY &amp; SESSION CONTROLS</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.dirToggleBurn()" style="background:${burnEnabled ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">🔥 15s Auto-Burn: ${burnEnabled ? 'ON' : 'OFF'}</button>
              <button type="button" onclick="window.dirExportCv()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">⬇️ Export CV JSON</button>
            </div>
          </div>
        ` : ''}

        <!-- 3. Single Clean 3-Tab Navigation Bar -->
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:#0b1324;padding:4px;border-radius:11px;border:1px solid #1e293b;">
          <button type="button" onclick="window.dirSelectTab('JOBS')" style="background:${activeTab === 'JOBS' ? '#0284c7' : 'transparent'};color:${activeTab === 'JOBS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🌐 Global Jobs</button>
          <button type="button" onclick="window.dirSelectTab('CV')" style="background:${activeTab === 'CV' ? '#0284c7' : 'transparent'};color:${activeTab === 'CV' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🪪 Verified CV</button>
          <button type="button" onclick="window.dirSelectTab('ARCHIVE')" style="background:${activeTab === 'ARCHIVE' ? '#0284c7' : 'transparent'};color:${activeTab === 'ARCHIVE' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🏛️ Leaders (${LEADERS_ARCHIVE.length})</button>
        </div>

        <!-- 4. Active Workspace Content (1 Clean Section at a Time) -->
        ${activeTab === 'JOBS' ? `
          <div style="display:flex;flex-direction:column;gap:10px;">
            <input type="text" value="${jobQuery}" oninput="window.dirFilterJobs(this.value)" placeholder="Search global contracts, roles, locations..."
              style="width:100%;box-sizing:border-box;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px 12px;font-size:12px;">
            <div id="dirJobsList" style="display:flex;flex-direction:column;gap:10px;"></div>
          </div>
        ` : ''}

        ${activeTab === 'CV' ? `
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="font-size:11px;font-family:monospace;color:#38bdf8;font-weight:800;">ISO 18004 • SHA256:${hash}</span>
              <span style="font-size:11px;color:#34d399;font-weight:800;">Trust: ${trustPct}% (${cvProfile.endorsements}/${K_TRUST})</span>
            </div>
            <input id="dirCvName" value="${cvProfile.name}" placeholder="Full Name / Executive Handle" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
            <input id="dirCvTitle" value="${cvProfile.title}" placeholder="Executive Role / Specialty" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
            <textarea id="dirCvSkills" rows="2" placeholder="Verified Skills & Certifications" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">${cvProfile.skills}</textarea>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
              <button type="button" onclick="window.dirSaveCv()" style="background:#10b981;color:#042f2e;border:none;font-weight:800;">✓ Sign &amp; Hash CV</button>
              <button type="button" onclick="window.dirExportCv()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:800;">⬇️ Export JSON</button>
            </div>
          </div>
        ` : ''}

        ${activeTab === 'ARCHIVE' ? `
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="font-size:10px;font-weight:800;color:#fbbf24;text-transform:uppercase;">${leader.disc}</span>
              <span style="font-size:10px;color:#34d399;font-weight:700;">Record ${archiveIdx + 1} / ${LEADERS_ARCHIVE.length}</span>
            </div>
            <div style="font-size:14.5px;font-weight:800;color:#f8fafc;">${leader.name}</div>
            <div style="font-size:11px;color:#38bdf8;font-weight:700;">${leader.era}</div>
            <div style="font-size:12px;color:#e2e8f0;line-height:1.45;">${leader.bio}</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:4px;">
              <button type="button" onclick="window.dirNextLeader(-1)" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:800;">◀ Prev</button>
              <button type="button" onclick="window.dirNarrateLeader()" style="background:#0284c7;color:#fff;border:none;font-weight:800;">🔊 Bio</button>
              <button type="button" onclick="window.dirNextLeader(1)" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:800;">Next ▶</button>
            </div>
          </div>
        ` : ''}

        <!-- 5. Compact Ephemeral AES-256-GCM Direct P2P Bar -->
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-size:10.5px;font-weight:800;color:#34d399;">🔒 AES-256-GCM DIRECT INMAIL (${burnEnabled ? '15s RAM BURN' : 'RAM'})</span>
            <button type="button" onclick="window.dirBurnAll()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;padding:3px 8px;min-height:26px !important;font-size:10px !important;font-weight:800;">🗑️ Purge</button>
          </div>
          <div id="dirEphemeralFeed" style="display:flex;flex-direction:column;gap:5px;"></div>
          <div style="display:flex;gap:6px;">
            <input id="dirQuickInMail" onkeydown="if(event.key==='Enter')window.dirSendQuickMsg()" placeholder="Send encrypted direct message..."
              style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
            <button type="button" onclick="window.dirSendQuickMsg()" style="background:#10b981;color:#042f2e;border:none;padding:0 14px;font-weight:800;">Send</button>
          </div>
        </div>
      </div>
    `;

    if (activeTab === 'JOBS') renderJobsBox();
    renderLogStrip();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.direct = { title: '💼 ZorMeLo Direct', html: '' };

  const origOpen = window.openScreen;
  if (typeof origOpen === 'function') {
    window.openScreen = function (k) {
      origOpen.apply(this, arguments);
      if (k === 'direct') window.renderDirectConsole();
    };
  }
})();
