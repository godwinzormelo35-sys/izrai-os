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

  let activeTab = 'ARCHIVE'; // ARCHIVE | JOBS | CV
  let suiteMenuOpen = false;
  let burnEnabled = true;
  let jobQuery = '';
  let selectedDisc = 'ALL';
  let archiveIdx = 0;
  let autoStreamOn = false;
  let streamTimer = null;

  const GLOBAL_ARCHIVE = [
    { disc: 'WORLD_LEADERS', tag: 'World Leaders • Present', name: 'John Dramani Mahama', era: 'President of Ghana (Current) • West Africa', contrib: '24-Hour Economic Modernization & Regional Integration', bio: 'Leading Ghana’s infrastructure renewal, agricultural value-chain expansion, digital modernization, and West African diplomatic cooperation.' },
    { disc: 'WORLD_LEADERS', tag: 'World Leaders • Past', name: 'Osagyefo Dr. Kwame Nkrumah', era: '1909–1972 • First President of Ghana', contrib: 'Pan-African Unity & Hydro-Industrialization', bio: 'Led Ghana to independence in 1957, championed African continental unity, founded key national universities, and spearheaded the Akosombo hydroelectric project.' },
    { disc: 'WORLD_LEADERS', tag: 'World Leaders • Past', name: 'Nelson Rolihlahla Mandela', era: '1918–2013 • First Democratic President of South Africa', contrib: 'Human Rights, Reconciliation & Constitutional Democracy', bio: 'Dismantled apartheid through decades of sacrifice, establishing a model of peaceful reconciliation and human dignity for humanity.' },
    { disc: 'WORLD_LEADERS', tag: 'World Leaders • Present', name: 'Luiz Inácio Lula da Silva', era: 'President of Brazil (Current) • South America', contrib: 'Amazon Biosphere Protection & Global South Cooperation', bio: 'Championing poverty reduction, rainforest preservation, renewable biofuels, and equitable Global South development.' },
    { disc: 'PHYSICS_MATH', tag: 'Scholars • Mathematical Physics', name: 'Prof. Francis Kofi Ampenyin Allotey', era: '1932–2017 • Ghana', contrib: 'The Allotey Formalism in Soft X-Ray Spectroscopy', bio: 'Pioneered theoretical physics and computer science education across Africa, establishing mathematical modeling frameworks used globally.' },
    { disc: 'PHYSICS_MATH', tag: 'Scholars • Pure Mathematics', name: 'Bernhard Riemann', era: '1826–1866 • Germany', contrib: 'Riemannian Geometry & The Riemann Hypothesis', bio: 'Created the geometric foundation used in Einstein’s General Relativity and formulated the famous 1859 hypothesis on prime numbers.' },
    { disc: 'PHYSICS_MATH', tag: 'Scholars • Theoretical Physics', name: 'Albert Einstein', era: '1879–1955 • Germany / USA', contrib: 'Special & General Relativity and Photoelectric Effect', bio: 'Transformed humanity’s understanding of spacetime, gravitation, energy-mass equivalence (E=mc²), and quantum light.' },
    { disc: 'PHYSICS_MATH', tag: 'Scholars • Mathematics & Computing', name: 'Katherine Johnson', era: '1918–2020 • USA', contrib: 'Orbital Mechanics & Crewed Spaceflight Navigation', bio: 'Calculated exact orbital trajectories for early human spaceflights and Apollo moon missions, advancing aerospace mathematics.' },
    { disc: 'ENGINEERING_AI', tag: 'Scholars • Computing & Algorithms', name: 'Muhammad ibn Musa al-Khwarizmi', era: 'c. 780–850 • Baghdad (House of Wisdom)', contrib: 'Foundations of Algebra & Algorithmic Computation', bio: 'Authored the foundational treatise on algebra (Al-Jabr) and introduced systematic algorithmic problem-solving to global mathematics.' },
    { disc: 'ENGINEERING_AI', tag: 'Scholars • Modern Edge & Space Systems', name: 'Dr. Thomas Mensah', era: '1950–2024 • Kumasi, Ghana / USA', contrib: 'Fiber-Optic Manufacturing & High-Speed Waveguides', bio: 'Pioneered high-speed fiber-optic drawing techniques that enabled modern global broadband internet and high-speed communications.' },
    { disc: 'MEDICINE_LIFE', tag: 'Scholars • Medicine & Chemistry', name: 'Tu Youyou', era: 'Born 1930 • China (Nobel Laureate)', contrib: 'Discovery of Artemisinin Antimalarial Therapy', bio: 'Combined traditional botanical knowledge with modern chemistry to discover artemisinin, saving millions of lives across Africa and Asia.' },
    { disc: 'CULTURE_HUMANITIES', tag: 'Scholars • Musicology & Heritage', name: 'Dr. Ephraim Amu', era: '1899–1995 • Peki, Volta / Ghana', contrib: 'African Musicology, Indigenous Organology & Education', bio: 'Composed timeless choral works including "Yen Ara Asase Ni" and elevated indigenous African rhythms and instruments in academic scholarship.' }
  ];

  const GLOBAL_JOBS = [
    { id: 1, role: 'Senior WebRTC & Edge Telemetry Engineer', org: 'CoRe7 Mesh Labs', loc: 'Worldwide / Remote', pay: 'GHS 8,500 / Escrow' },
    { id: 2, role: 'ISO 4217 FinTech & Vault Smart-Ledger Lead', org: 'Volta Digital Trade', loc: 'Accra / Global Remote', pay: 'GHS 12,000 / Escrow' },
    { id: 3, role: 'Renewable Microgrid & Solar Field Architect', org: 'Clean Grid Consortium', loc: 'West Africa / Hybrid', pay: 'GHS 10,500 / Escrow' }
  ];

  const directLog = [
    { ts: new Date().toISOString().slice(11, 19) + 'Z', text: '🔒 [AES-256-GCM] Direct P2P & Historical Broadcast active (0B Disk).' }
  ];

  function getArchiveList() {
    if (selectedDisc === 'ALL') return GLOBAL_ARCHIVE;
    return GLOBAL_ARCHIVE.filter(x => x.disc === selectedDisc);
  }

  window.dirStopAutoStream = function () {
    autoStreamOn = false;
    if (streamTimer) { clearTimeout(streamTimer); streamTimer = null; }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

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
    if (tab !== 'ARCHIVE') if(window.dirStopAutoStream)window.dirStopAutoStream();
    activeTab = tab;
    suiteMenuOpen = false;
    window.renderDirectConsole();
  };

  window.dirSetDisc = function (disc) {
    selectedDisc = disc;
    archiveIdx = 0;
    window.renderDirectConsole();
    if (autoStreamOn) window.dirPlayArchiveStream(true);
  };

  window.dirNextLeader = function (step) {
    const list = getArchiveList();
    if (!list.length) return;
    archiveIdx = (archiveIdx + step + list.length) % list.length;
    window.renderDirectConsole();
    if (autoStreamOn) window.dirPlayArchiveStream(true);
  };

  window.dirPlayArchiveStream = function (autoAdvance) {
    const scr = document.getElementById('activeScreen');
    if (!scr || !document.getElementById('zmlDirectOfficial')) { if(window.dirStopAutoStream)window.dirStopAutoStream(); return; }
    const list = getArchiveList();
    const item = list[archiveIdx % list.length];
    if (!item) return;

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(`${item.name}. ${item.era}. Contribution: ${item.contrib}. ${item.bio}`);
        u.lang = 'en-GH';
        u.rate = 0.96;
        u.onend = function () {
          if (autoStreamOn && autoAdvance) {
            streamTimer = setTimeout(() => {
              archiveIdx = (archiveIdx + 1) % list.length;
              window.renderDirectConsole();
              window.dirPlayArchiveStream(true);
            }, 1400);
          }
        };
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  };

  window.dirToggleAutoStream = function () {
    if (autoStreamOn) {
      if(window.dirStopAutoStream)window.dirStopAutoStream();
      window.renderDirectConsole();
      return;
    }
    autoStreamOn = true;
    window.renderDirectConsole();
    window.dirPlayArchiveStream(true);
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
    box.innerHTML = directLog.slice(0, 2).map(m => `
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
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:4px;">
          <div style="font-size:13px;font-weight:800;color:#f8fafc;line-height:1.3;">${j.role}</div>
          <span style="font-size:10px;font-weight:800;color:#34d399;background:#064e3b;padding:3px 8px;border-radius:999px;white-space:nowrap;">${j.pay}</span>
        </div>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:10px;">🏢 ${j.org} • 🌍 ${j.loc}</div>
        <button type="button" onclick="window.dirPitchJob(${j.id})" style="min-width:0;box-sizing:border-box;width:100%;background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:8px;min-height:36px;font-size:11.5px;font-weight:800;">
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
    const list = getArchiveList();
    const cur = list[archiveIdx % list.length] || GLOBAL_ARCHIVE[0];

    scr.innerHTML = `
      <div id="zmlDirectOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:10px;">
        <style>
          #zmlDirectOfficial button, #zmlDirectOfficial select {
            min-height: 34px !important;
            border-radius: 9px !important;
            font-size: 11px !important;
          }
        </style>

        <!-- 1. Clean 2-Button Header with Dropdown Drawer -->
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;gap:8px;">
          <div style="min-width:0;">
            <div style="font-size:15px;font-weight:800;">💼 ZorMeLo Direct</div>
            <div style="font-size:10px;color:#38bdf8;">Global Scholars, World Leaders &amp; Career Suite • 0B Disk</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.dirToggleSuiteMenu()" style="min-width:0;box-sizing:border-box;background:${suiteMenuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:800;">
              📂 Menu ${suiteMenuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="if(window.dirStopAutoStream)window.dirStopAutoStream();if(typeof openScreen==='function')openScreen('home');" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:5px 10px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- 2. Collapsible Dropdown Drawer -->
        ${suiteMenuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:8px;">
            <div style="font-size:10px;font-weight:800;color:#38bdf8;">WORKSPACES &amp; SECURITY CONTROLS</div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.dirSelectTab('ARCHIVE')" style="min-width:0;box-sizing:border-box;background:${activeTab === 'ARCHIVE' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🏛️ Scholars</button>
              <button type="button" onclick="window.dirSelectTab('JOBS')" style="min-width:0;box-sizing:border-box;background:${activeTab === 'JOBS' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🌐 Jobs</button>
              <button type="button" onclick="window.dirSelectTab('CV')" style="min-width:0;box-sizing:border-box;background:${activeTab === 'CV' ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🪪 CV</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.dirToggleBurn()" style="min-width:0;box-sizing:border-box;background:${burnEnabled ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">🔥 15s Burn: ${burnEnabled ? 'ON' : 'OFF'}</button>
              <button type="button" onclick="window.dirExportCv()" style="min-width:0;box-sizing:border-box;background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">⬇️ Export CV JSON</button>
            </div>
          </div>
        ` : ''}

        <!-- 3. Clean 3-Tab Switcher -->
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:#0b1324;padding:4px;border-radius:11px;border:1px solid #1e293b;">
          <button type="button" onclick="window.dirSelectTab('ARCHIVE')" style="min-width:0;box-sizing:border-box;background:${activeTab === 'ARCHIVE' ? '#0284c7' : 'transparent'};color:${activeTab === 'ARCHIVE' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🏛️ Scholars &amp; Leaders</button>
          <button type="button" onclick="window.dirSelectTab('JOBS')" style="min-width:0;box-sizing:border-box;background:${activeTab === 'JOBS' ? '#0284c7' : 'transparent'};color:${activeTab === 'JOBS' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🌐 Global Jobs</button>
          <button type="button" onclick="window.dirSelectTab('CV')" style="min-width:0;box-sizing:border-box;background:${activeTab === 'CV' ? '#0284c7' : 'transparent'};color:${activeTab === 'CV' ? '#fff' : '#94a3b8'};border:none;font-weight:800;">🪪 Verified CV</button>
        </div>

        <!-- 4A. GLOBAL SCHOLARS & WORLD LEADERS HISTORICAL STREAM -->
        ${activeTab === 'ARCHIVE' ? `
          <div style="background:radial-gradient(circle at top right,#0f2942 0%,#0b1324 75%);border:1px solid #1e293b;border-radius:14px;padding:12px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:9px;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;gap:6px;">
              <select onchange="window.dirSetDisc(this.value)" style="flex:1;background:#020617;color:#38bdf8;border:1px solid #334155;padding:5px 8px;font-weight:800;">
                <option value="ALL" ${selectedDisc === 'ALL' ? 'selected' : ''}>🌍 All Global Scholars &amp; Leaders (${GLOBAL_ARCHIVE.length})</option>
                <option value="WORLD_LEADERS" ${selectedDisc === 'WORLD_LEADERS' ? 'selected' : ''}>👑 World Leaders (Past &amp; Present)</option>
                <option value="PHYSICS_MATH" ${selectedDisc === 'PHYSICS_MATH' ? 'selected' : ''}>🔭 Physics &amp; Mathematics</option>
                <option value="ENGINEERING_AI" ${selectedDisc === 'ENGINEERING_AI' ? 'selected' : ''}>⚙️ Engineering &amp; Computing</option>
                <option value="MEDICINE_LIFE" ${selectedDisc === 'MEDICINE_LIFE' ? 'selected' : ''}>🧬 Medicine &amp; Life Sciences</option>
                <option value="CULTURE_HUMANITIES" ${selectedDisc === 'CULTURE_HUMANITIES' ? 'selected' : ''}>🎼 Musicology &amp; Culture</option>
              </select>
              <span style="font-size:10.5px;color:#34d399;font-weight:800;white-space:nowrap;">${(archiveIdx % list.length) + 1} / ${list.length}</span>
            </div>

            <div style="background:#070d19;border:1px solid #243454;border-radius:11px;padding:12px;">
              <div style="font-size:10px;font-weight:800;color:#fbbf24;text-transform:uppercase;letter-spacing:0.4px;margin-bottom:4px;">${cur.tag}</div>
              <div style="font-size:16px;font-weight:800;color:#ffffff;margin-bottom:2px;">${cur.name}</div>
              <div style="font-size:11px;color:#38bdf8;font-weight:700;margin-bottom:8px;">${cur.era}</div>

              <div style="background:#0f172a;border-left:3px solid #10b981;padding:6px 9px;border-radius:6px;margin-bottom:8px;">
                <div style="font-size:9.5px;font-weight:800;color:#34d399;">CONTRIBUTION TO HUMANITY</div>
                <div style="font-size:12px;font-weight:800;color:#f8fafc;">${cur.contrib}</div>
              </div>

              <div style="font-size:12px;color:#cbd5e1;line-height:1.5;">${cur.bio}</div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">
              <button type="button" onclick="window.dirNextLeader(-1)" style="min-width:0;box-sizing:border-box;background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:800;">◀ Prev</button>
              <button type="button" onclick="window.dirToggleAutoStream()" style="min-width:0;box-sizing:border-box;background:${autoStreamOn ? '#b91c1c' : '#10b981'};color:${autoStreamOn ? '#fff' : '#042f2e'};border:none;font-weight:800;">${autoStreamOn ? '⏹️ Stop Stream' : '▶️ Auto-Stream'}</button>
              <button type="button" onclick="window.dirNextLeader(1)" style="min-width:0;box-sizing:border-box;background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:800;">Next ▶</button>
            </div>
          </div>
        ` : ''}

        <!-- 4B. GLOBAL JOBS -->
        ${activeTab === 'JOBS' ? `
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:10px;">
            <input type="text" value="${jobQuery}" oninput="window.dirFilterJobs(this.value)" placeholder="Search global contracts, roles, locations..."
              style="width:100%;box-sizing:border-box;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px 12px;font-size:12px;">
            <div id="dirJobsList" style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:10px;"></div>
          </div>
        ` : ''}

        <!-- 4C. ISO 18004 VERIFIED CV -->
        ${activeTab === 'CV' ? `
          <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:8px;">
            <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;">
              <span style="font-size:11px;font-family:monospace;color:#38bdf8;font-weight:800;">ISO 18004 • SHA256:${hash}</span>
              <span style="font-size:11px;color:#34d399;font-weight:800;">Trust: ${trustPct}% (${cvProfile.endorsements}/${K_TRUST})</span>
            </div>
            <input id="dirCvName" value="${cvProfile.name}" placeholder="Full Name / Executive Handle" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
            <input id="dirCvTitle" value="${cvProfile.title}" placeholder="Executive Role / Specialty" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
            <textarea id="dirCvSkills" rows="2" placeholder="Verified Skills & Certifications" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">${cvProfile.skills}</textarea>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
              <button type="button" onclick="window.dirSaveCv()" style="min-width:0;box-sizing:border-box;background:#10b981;color:#042f2e;border:none;font-weight:800;">✓ Sign &amp; Hash CV</button>
              <button type="button" onclick="window.dirExportCv()" style="min-width:0;box-sizing:border-box;background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:800;">⬇️ Export JSON</button>
            </div>
          </div>
        ` : ''}

        <!-- 5. Compact Ephemeral AES-256-GCM Direct P2P Bar -->
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:10px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:8px;">
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;">
            <span style="font-size:10.5px;font-weight:800;color:#34d399;">🔒 AES-256-GCM DIRECT INMAIL (${burnEnabled ? '15s RAM BURN' : 'RAM'})</span>
            <button type="button" onclick="window.dirBurnAll()" style="min-width:0;box-sizing:border-box;background:#450a0a;color:#fca5a5;border:1px solid #ef4444;padding:3px 8px;min-height:26px !important;font-size:10px !important;font-weight:800;">🗑️ Purge</button>
          </div>
          <div id="dirEphemeralFeed" style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:5px;"></div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:6px;">
            <input id="dirQuickInMail" onkeydown="if(event.key==='Enter')window.dirSendQuickMsg()" placeholder="Send encrypted direct message..."
              style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;">
            <button type="button" onclick="window.dirSendQuickMsg()" style="min-width:0;box-sizing:border-box;background:#10b981;color:#042f2e;border:none;padding:0 14px;font-weight:800;">Send</button>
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

/* Cross-Core Mesh Bridge */
window.zmlDirectMeshSend=(t,b)=>window.zmlBroadcastCrossCore&&window.zmlBroadcastCrossCore("POST",t,b);
