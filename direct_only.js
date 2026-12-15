(function () {
  const K_CONSTANT = 10;
  const CV_KEY = 'zormelo_direct_cv_profile';

  let cvProfile = Object.assign({
    name: 'Global Edge Professional',
    title: 'Lead Systems Architect & CoRe7 Node Operator',
    skills: 'JavaScript, WebRTC, ISO 8601/4217, Telemetry Systems',
    location: 'South Dayi, Volta, Ghana / Global Remote',
    endorsements: 7
  }, (() => {
    try { return JSON.parse(localStorage.getItem(CV_KEY) || '{}'); } catch (e) { return {}; }
  })());

  const PIONEERS_ARCHIVE = [
    // SCIENCE (5)
    { domain: 'Science', name: 'Marie Curie (1867–1934)', era: 'Physics & Chemistry', work: 'Pioneered radioactivity research, isolated polonium and radium, and became the first person to win Nobel Prizes in two scientific fields.' },
    { domain: 'Science', name: 'Ibn al-Haytham (965–1040)', era: 'Optics & Scientific Method', work: 'Authored the Book of Optics (Kitab al-Manazir), proving vision occurs when light enters the eye and establishing experimental methodology.' },
    { domain: 'Science', name: 'Albert Einstein (1879–1955)', era: 'Theoretical Physics', work: 'Formulated Special and General Relativity and explained the photoelectric effect, reshaping modern physics and cosmology.' },
    { domain: 'Science', name: 'Rosalind Franklin (1920–1958)', era: 'Molecular Biophysics', work: 'Captured X-ray diffraction Photo 51, revealing the double-helix structure of DNA and advancing molecular biology.' },
    { domain: 'Science', name: 'Allotey Francis Kofi Ampenyin (1932–2017)', era: 'Mathematical Physics (Ghana)', work: 'Renowned Ghanaian mathematical physicist who established the Allotey Formalism in soft X-ray spectroscopy.' },

    // MEDICINE (5)
    { domain: 'Medicine', name: 'Avicenna / Ibn Sina (980–1037)', era: 'Clinical Medicine', work: 'Wrote The Canon of Medicine, systematizing clinical pharmacology, infectious quarantine, and evidence-based medical diagnosis.' },
    { domain: 'Medicine', name: 'Tu Youyou (b. 1930)', era: 'Pharmaceutical Medicine', work: 'Discovered artemisinin from traditional herbal archives, revolutionizing global malaria treatment and saving millions of lives.' },
    { domain: 'Medicine', name: 'Alexander Fleming (1881–1955)', era: 'Microbiology & Antibiotics', work: 'Discovered penicillin in 1928, ushering in the era of modern antibiotics and transforming infectious disease care.' },
    { domain: 'Medicine', name: 'Elizabeth Blackwell (1821–1910)', era: 'Medical Education & Public Health', work: 'First woman to earn a medical degree in the United States, pioneering preventive medicine and clinical hygiene.' },
    { domain: 'Medicine', name: 'Raphael Armattoe (1913–1953)', era: 'Tropical Medicine & Anthropology (Ghana)', work: 'Ghanaian physician and researcher from Volta Region who investigated tropical diseases and West African medical traditions.' },

    // AGRICULTURE (5)
    { domain: 'Agriculture', name: 'Tetteh Quarshie (1842–1892)', era: 'West African Agronomy (Ghana)', work: 'Introduced cocoa cultivation to Mampong-Akuapem in Ghana, transforming regional agriculture and global cocoa production.' },
    { domain: 'Agriculture', name: 'George Washington Carver (1864–1943)', era: 'Soil Science & Crop Rotation', work: 'Restored depleted farmlands through nitrogen-fixing crop rotation and developed hundreds of sustainable agricultural products.' },
    { domain: 'Agriculture', name: 'Norman Borlaug (1914–2009)', era: 'Agronomy & Food Security', work: 'Developed high-yield, disease-resistant wheat varieties, sparking the Green Revolution and preventing widespread famine.' },
    { domain: 'Agriculture', name: 'Wangari Maathai (1940–2011)', era: 'Agroforestry & Ecology', work: 'Founded the Green Belt Movement, mobilizing communities across Africa to plant over 50 million trees and restore watersheds.' },
    { domain: 'Agriculture', name: 'Esther Afua Ocloo (1919–2002)', era: 'Agribusiness & Food Processing (Ghana)', work: 'Pioneered indigenous food preservation and agribusiness enterprise in Ghana, co-founding Women’s World Banking.' },

    // SOFTWARE (5)
    { domain: 'Software', name: 'Ada Lovelace (1815–1852)', era: 'Algorithmic Computing', work: 'Wrote the first machine algorithm for Charles Babbage’s Analytical Engine, envisioning programmable symbolic computing.' },
    { domain: 'Software', name: 'Grace Hopper (1906–1992)', era: 'Compilers & COBOL', work: 'Invented the first linker/compiler (A-0) and championed human-readable programming languages that shaped modern software.' },
    { domain: 'Software', name: 'Margaret Hamilton (b. 1936)', era: 'Fault-Tolerant Software', work: 'Led flight software engineering for NASA’s Apollo missions, pioneering asynchronous priority scheduling and self-recovering systems.' },
    { domain: 'Software', name: 'Alan Turing (1912–1954)', era: 'Computer Science & AI', work: 'Formalized computation via the Turing Machine and laid the mathematical foundations of modern software and artificial intelligence.' },
    { domain: 'Software', name: 'Linus Torvalds (b. 1969)', era: 'Operating Systems & Git', work: 'Created the Linux kernel and Git version control system—powering global servers, Android devices, and open-source collaboration.' },

    // DISCOVERERS (5)
    { domain: 'Discoverers', name: 'Katherine Johnson (1918–2020)', era: 'Orbital Mechanics', work: 'Calculated critical launch windows and orbital trajectories for Project Mercury and Apollo 11 moon landings.' },
    { domain: 'Discoverers', name: 'Ibn Battuta (1304–1369)', era: 'Global Exploration', work: 'Traveled over 117,000 km across Africa, the Middle East, India, and China, documenting medieval trade and cultures in the Rihla.' },
    { domain: 'Discoverers', name: 'Zheng He (1371–1433)', era: 'Maritime Navigation', work: 'Commanded treasure fleets across the Indian Ocean to East Africa, advancing celestial navigation and diplomatic exchange.' },
    { domain: 'Discoverers', name: 'Mae Jemison (b. 1956)', era: 'Space Exploration & Medicine', work: 'Physician and engineer who became the first African American woman to travel into space aboard Space Shuttle Endeavour.' },
    { domain: 'Discoverers', name: 'Alexander von Humboldt (1769–1859)', era: 'Biogeography & Earth Systems', work: 'Mapped isothermal lines and interconnected ecosystems across continents, founding modern environmental science.' },

    // JEWISH PHILOSOPHY (5)
    { domain: 'Jewish Philosophy', name: 'Moses Maimonides / Rambam (1138–1204)', era: 'Rationalist Ethics & Law', work: 'Synthesized Aristotelian philosophy with Jewish jurisprudence in Guide for the Perplexed and Mishneh Torah.' },
    { domain: 'Jewish Philosophy', name: 'Baruch Spinoza (1632–1677)', era: 'Metaphysics & Ethics', work: 'Authored Ethics, advancing rationalism, freedom of thought, and a unified philosophical view of nature and mind.' },
    { domain: 'Jewish Philosophy', name: 'Martin Buber (1878–1965)', era: 'Philosophy of Dialogue', work: 'Developed the "I and Thou" (Ich und Du) framework emphasizing authentic human encounter, empathy, and ethical community.' },
    { domain: 'Jewish Philosophy', name: 'Hannah Arendt (1906–1975)', era: 'Political Philosophy & Action', work: 'Explored civic responsibility, human plurality, and the vita activa in The Human Condition and Origins of Totalitarianism.' },
    { domain: 'Jewish Philosophy', name: 'Philo of Alexandria (c. 20 BCE–50 CE)', era: 'Hellenistic-Jewish Synthesis', work: 'Bridged biblical wisdom with Greek Stoic and Platonic philosophy through allegorical interpretation and Logos theory.' },

    // RELIGIONS (5)
    { domain: 'Religions', name: 'Jalal al-Din Rumi (1207–1273)', era: 'Spiritual Wisdom & Poetry', work: 'Composed the Masnavi, exploring universal love, spiritual introspection, and harmony across human traditions.' },
    { domain: 'Religions', name: 'Thomas Aquinas (1225–1274)', era: 'Natural Law & Theology', work: 'Wrote Summa Theologiae, harmonizing faith with classical reason and shaping ethics and jurisprudence.' },
    { domain: 'Religions', name: 'Guru Nanak (1469–1539)', era: 'Sikhism & Human Equality', work: 'Founded Sikhism, teaching devotion to one truth, selfless service (seva), and equality beyond caste or status.' },
    { domain: 'Religions', name: 'Al-Ghazali (1058–1111)', era: 'Islamic Ethics & Epistemology', work: 'Authored The Revival of the Religious Sciences, uniting ethical discipline, jurisprudence, and spiritual reflection.' },
    { domain: 'Religions', name: 'Confucius (551–479 BCE)', era: 'Social Harmony & Virtue Ethics', work: 'Taught filial piety, moral integrity (ren), and ethical governance that shaped East Asian philosophy for millennia.' },

    // HISTORY (5)
    { domain: 'History', name: 'Yaa Asantewaa (1840–1921)', era: 'Leadership & Sovereignty (Ghana)', work: 'Queen Mother of Ejisu who led the 1900 Ashanti defense of the Golden Stool, standing as an enduring symbol of courage.' },
    { domain: 'History', name: 'Kofi Annan (1938–2018)', era: 'Global Diplomacy (Ghana)', work: 'Ghanaian diplomat and 7th UN Secretary-General who championed global peacekeeping, public health funds, and human rights.' },
    { domain: 'History', name: 'Mansa Musa (c. 1280–1337)', era: 'West African Statecraft & Learning', work: 'Ruler of the Mali Empire who transformed Timbuktu into a global center of scholarship, libraries, and architecture.' },
    { domain: 'History', name: 'Kwame Nkrumah (1909–1972)', era: 'Pan-Africanism & Independence (Ghana)', work: 'Led Ghana to independence in 1957 and championed continental African unity, education, and industrial self-reliance.' },
    { domain: 'History', name: 'Ibn Khaldun (1332–1406)', era: 'Historiography & Sociology', work: 'Authored the Muqaddimah, pioneering scientific historiography, economic cycles, and social cohesion theory (asabiyyah).' },

    // LITERATURE (5)
    { domain: 'Literature', name: 'Chinua Achebe (1930–2013)', era: 'Modern World Literature', work: 'Authored Things Fall Apart, redefining African storytelling in global literature with profound historical and cultural depth.' },
    { domain: 'Literature', name: 'Ama Ata Aidoo (1942–2023)', era: 'Ghanaian Drama & Prose', work: 'Celebrated playwright and novelist whose works like Anowa and Changes examined society, education, and resilience.' },
    { domain: 'Literature', name: 'Wole Soyinka (b. 1934)', era: 'Drama & Poetics', work: 'First sub-Saharan African Nobel Laureate in Literature, renowned for plays and essays blending Yoruba mythology with modern drama.' },
    { domain: 'Literature', name: 'William Shakespeare (1564–1616)', era: 'World Drama & Poetry', work: 'Wrote 39 plays and 154 sonnets exploring ambition, justice, mercy, and the full spectrum of human psychology.' },
    { domain: 'Literature', name: 'Toni Morrison (1931–2019)', era: 'Literary Fiction & Memory', work: 'Nobel Prize-winning novelist whose works like Beloved and Song of Solomon illuminated history, memory, and community.' },

    // PSYCHOLOGY (5)
    { domain: 'Psychology', name: 'Viktor Frankl (1905–1997)', era: 'Logotherapy & Resilience', work: 'Authored Man’s Search for Meaning, demonstrating how purpose and inner freedom sustain human resilience under adversity.' },
    { domain: 'Psychology', name: 'Carl Jung (1875–1961)', era: 'Analytical Psychology', work: 'Introduced archetypes, the collective unconscious, and psychological types that transformed personality theory.' },
    { domain: 'Psychology', name: 'Lev Vygotsky (1896–1934)', era: 'Cognitive & Social Development', work: 'Developed Sociocultural Theory and the Zone of Proximal Development, showing how language and community shape thought.' },
    { domain: 'Psychology', name: 'Jean Piaget (1896–1980)', era: 'Developmental Epistemology', work: 'Mapped the stages of cognitive development in children, revolutionizing educational psychology worldwide.' },
    { domain: 'Psychology', name: 'Mamie Phipps Clark (1917–1983)', era: 'Social & Identity Psychology', work: 'Conducted groundbreaking research on self-esteem and identity development that shaped modern civil rights jurisprudence.' }
  ];

  let pioneerIndex = 0;
  let pioneerDomainFilter = 'ALL';
  let pioneerPaused = false;
  let pioneerTimer = null;

  const fallbackJobs = [
    { id: 'CORE-101', role: 'Senior WebRTC & Edge Telemetry Engineer', org: 'CoRe7 Mesh Labs', location: 'Worldwide / Remote', budget: 'GHS 8,500.00 / Escrow', url: '' },
    { id: 'CORE-102', role: 'ISO 4217 FinTech & Vault Smart-Ledger Lead', org: 'Volta Digital Trade', location: 'Accra / Global Remote', budget: 'GHS 12,000.00 / Escrow', url: '' },
    { id: 'CORE-103', role: 'Autonomous Vision & Embedded Diagnostics Consultant', org: 'South Dayi Innovation Hub', location: 'Ghana / Hybrid', budget: 'GHS 6,200.00 / Escrow', url: '' }
  ];

  let liveGlobalJobs = [...fallbackJobs];

  async function computeSha256Short(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf)).slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      }
    } catch (e) {}
    return Math.random().toString(36).slice(2, 10).toUpperCase();
  }

  function saveCvProfile() {
    try { localStorage.setItem(CV_KEY, JSON.stringify(cvProfile)); } catch (e) {}
  }

  function injectMessageToDirectInput(text) {
    const inp = document.querySelector('input[placeholder*="encrypted message"], input[placeholder*="Type encrypted"]');
    if (inp) {
      inp.value = text;
      inp.focus();
      inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert(text);
    }
  }

  function getFilteredPioneers() {
    if (pioneerDomainFilter === 'ALL') return PIONEERS_ARCHIVE;
    return PIONEERS_ARCHIVE.filter(p => p.domain === pioneerDomainFilter);
  }

  function renderPioneerCard() {
    const card = document.getElementById('directPioneerDisplay');
    if (!card) return;
    const list = getFilteredPioneers();
    if (!list.length) return;
    const item = list[pioneerIndex % list.length];
    const cleanWikiQuery = encodeURIComponent(item.name.replace(/\s*\(.*?\)\s*/g, '').split('/')[0].trim());

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-size:10px;font-weight:700;color:#fbbf24;text-transform:uppercase;">🏛️ ${item.domain} · ${item.era}</span>
        <span style="font-size:9.5px;color:#64748b;">${(pioneerIndex % list.length) + 1}/${list.length} · Auto ${K_CONSTANT}s</span>
      </div>
      <div style="font-size:12.5px;font-weight:700;color:#f8fafc;margin-bottom:3px;">${item.name}</div>
      <div style="font-size:11px;color:#cbd5e1;line-height:1.4;margin-bottom:7px;">${item.work}</div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        <button type="button" id="pioneerPrevBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:700;">◀</button>
        <button type="button" id="pioneerPauseBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:700;">${pioneerPaused ? '▶' : '⏸'}</button>
        <button type="button" id="pioneerNextBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:700;">▶</button>
        <a href="https://wikipedia.org{cleanWikiQuery}" target="_blank" rel="noopener noreferrer" style="background:#1e293b;color:#10b981;border:1px solid #334155;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:700;text-decoration:none;">📖 Bio</a>
        <button type="button" id="pioneerCiteBtn" style="margin-left:auto;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;">💬 Cite</button>
      </div>
    `;

    document.getElementById('pioneerPrevBtn').onclick = () => {
      pioneerIndex = (pioneerIndex - 1 + list.length) % list.length;
      renderPioneerCard();
    };
    document.getElementById('pioneerNextBtn').onclick = () => {
      pioneerIndex = (pioneerIndex + 1) % list.length;
      renderPioneerCard();
    };
    document.getElementById('pioneerPauseBtn').onclick = () => {
      pioneerPaused = !pioneerPaused;
      renderPioneerCard();
    };
    document.getElementById('pioneerCiteBtn').onclick = () => {
      injectMessageToDirectInput(`[WORLD ARCHIVE • ${item.domain}] ${item.name} (${item.era}): ${item.work}`);
    };
  }

  function startPioneerLoop() {
    if (pioneerTimer) clearInterval(pioneerTimer);
    pioneerTimer = setInterval(() => {
      if (!document.getElementById('directPioneerDisplay') || pioneerPaused) return;
      pioneerIndex++;
      renderPioneerCard();
    }, K_CONSTANT * 1000);
  }

  function renderGlobalJobsList() {
    const container = document.getElementById('directGlobalJobsContainer');
    if (!container) return;

    container.innerHTML = liveGlobalJobs.slice(0, K_CONSTANT).map(j => `
      <div style="border-bottom:1px solid #1e293b;padding-bottom:8px;margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;font-size:11px;color:#f8fafc;font-weight:700;">
          <span>${j.role}</span>
          <span style="color:#10b981;white-space:nowrap;font-size:10px;">${j.budget}</span>
        </div>
        <div style="font-size:10px;color:#94a3b8;margin-top:2px;">🏢 ${j.org} · 🌍 ${j.location}</div>
        <div style="display:flex;gap:6px;margin-top:5px;">
          <button type="button" class="direct-apply-btn" data-role="${j.role.replace(/"/g, '&quot;')}" data-org="${j.org.replace(/"/g, '&quot;')}" data-budget="${j.budget}" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:10px;font-weight:700;">🪪 Pitch Verified CV</button>
          ${j.url ? `<a href="${j.url}" target="_blank" rel="noopener noreferrer" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px 8px;font-size:10px;font-weight:700;text-decoration:none;">🌐 Open</a>` : ''}
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.direct-apply-btn').forEach(btn => {
      btn.onclick = async () => {
        const role = btn.getAttribute('data-role');
        const org = btn.getAttribute('data-org');
        const budget = btn.getAttribute('data-budget');
        const hash = await computeSha256Short(JSON.stringify(cvProfile) + role);
        injectMessageToDirectInput(`[GLOBAL APPLICATION • SHA256:${hash}] Applying for "${role}" @ ${org} (${budget}) | Candidate: ${cvProfile.name} (${cvProfile.title})`);
      };
    });
  }

  async function fetchLiveGlobalJobs(keyword = '') {
    const statusEl = document.getElementById('directJobsStatus');
    if (statusEl) {
      statusEl.textContent = `⏳ Fetching K=${K_CONSTANT} live global positions...`;
      statusEl.style.color = '#38bdf8';
    }

    const q = encodeURIComponent(keyword.trim());
    const endpoints = [
      `https://remotive.com{K_CONSTANT}${q ? `&search=${q}` : ''}`,
      `https://arbeitnow.com`
    ];

    for (const url of endpoints) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const data = await res.json();

        if (data && Array.isArray(data.jobs) && data.jobs.length > 0) {
          liveGlobalJobs = data.jobs.slice(0, K_CONSTANT).map((item, idx) => ({
            id: item.id || `GLOB-${idx}`,
            role: item.title || 'Global Specialist',
            org: item.company_name || 'International Employer',
            location: item.candidate_required_location || 'Worldwide Remote',
            budget: item.salary || 'Global Market Rate',
            url: item.url || ''
          }));
          if (statusEl) {
            statusEl.textContent = `✔ LIVE GLOBAL FEED (${liveGlobalJobs.length} roles synced)`;
            statusEl.style.color = '#10b981';
          }
          renderGlobalJobsList();
          return;
        }

        if (data && Array.isArray(data.data) && data.data.length > 0) {
          const filtered = keyword.trim()
            ? data.data.filter(j => `${j.title} ${j.company_name} ${j.location}`.toLowerCase().includes(keyword.trim().toLowerCase()))
            : data.data;
          liveGlobalJobs = (filtered.length ? filtered : data.data).slice(0, K_CONSTANT).map((item, idx) => ({
            id: item.slug || `INTL-${idx}`,
            role: item.title || 'Global Role',
            org: item.company_name || 'Global Enterprise',
            location: item.location || (item.remote ? 'Remote Worldwide' : 'International'),
            budget: item.remote ? 'Remote Global' : 'On-Site / Hybrid',
            url: item.url || ''
          }));
          if (statusEl) {
            statusEl.textContent = `✔ LIVE INTERNATIONAL FEED (${liveGlobalJobs.length} roles synced)`;
            statusEl.style.color = '#10b981';
          }
          renderGlobalJobsList();
          return;
        }
      } catch (e) {}
    }

    liveGlobalJobs = [...fallbackJobs];
    if (statusEl) {
      statusEl.textContent = `⚡ OFFLINE VAULT FALLBACK (${liveGlobalJobs.length} Escrow contracts)`;
      statusEl.style.color = '#fbbf24';
    }
    renderGlobalJobsList();
  }

  function enhanceDirectUI() {
    const isDirectScreen = Array.from(document.querySelectorAll('*')).some(
      el => el.children.length === 0 && /ZorMeLo Direct|API-05/i.test(el.textContent)
    );
    if (!isDirectScreen || document.getElementById('directExecutiveSuite')) return;

    const jobsBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Jobs & ISO 4217')
    );
    if (!jobsBtn) return;

    const topGrid = jobsBtn.parentElement;
    const suite = document.createElement('div');
    suite.id = 'directExecutiveSuite';
    suite.style.cssText = 'margin-top:10px;padding:12px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;';

    const trustPct = Math.min(100, Math.round((cvProfile.endorsements / K_CONSTANT) * 100));
    const domains = ['ALL', ...new Set(PIONEERS_ARCHIVE.map(p => p.domain))];

    suite.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:4px;">
        <span style="font-size:11px;font-weight:700;color:#38bdf8;letter-spacing:0.4px;">💼 GLOBAL CAREERS, 50 PIONEERS &amp; K=${K_CONSTANT} CV</span>
        <span id="directTrustBadge" style="font-size:10.5px;font-weight:700;color:#10b981;">Trust: ${trustPct}% (${cvProfile.endorsements}/${K_CONSTANT})</span>
      </div>

      <div style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:9px;margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;">
          <span style="font-size:10px;font-weight:700;color:#94a3b8;">CONTINUOUS 50-PIONEER ARCHIVE</span>
          <select id="pioneerDomainSelect" style="background:#0f172a;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:3px 6px;font-size:10px;">
            ${domains.map(d => `<option value="${d}">${d === 'ALL' ? 'All 10 Disciplines (50)' : d}</option>`).join('')}
          </select>
        </div>
        <div id="directPioneerDisplay"></div>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button type="button" class="direct-subtab" data-panel="CONTRACTS" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">🌍 Global Jobs</button>
        <button type="button" class="direct-subtab" data-panel="CV" style="flex:1;background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">🪪 Verified CV</button>
        <button type="button" class="direct-subtab" data-panel="INTERVIEW" style="flex:1;background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">🎙️ Live Pitch</button>
      </div>

      <div id="directPanelCONTRACTS" style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px;">
        <div style="display:flex;gap:6px;margin-bottom:6px;">
          <input id="directJobSearchInput" placeholder="Search global jobs (Developer, Medicine, Finance)..." style="flex:1;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11px;" />
          <button type="button" id="directFetchJobsBtn" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:6px 10px;font-size:11px;font-weight:700;">🔄 Fetch</button>
        </div>
        <div id="directJobsStatus" style="font-size:10px;color:#38bdf8;margin-bottom:6px;">Initializing global job feed...</div>
        <div id="directGlobalJobsContainer" style="max-height:210px;overflow-y:auto;padding-right:2px;"></div>
      </div>

      <div id="directPanelCV" style="display:none;background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px;">
        <div style="display:grid;grid-template-columns:1fr;gap:6px;margin-bottom:8px;">
          <input id="cvNameInput" value="${cvProfile.name}" placeholder="Full Name / Node Handle" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11px;" />
          <input id="cvTitleInput" value="${cvProfile.title}" placeholder="Executive Title / Role" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11px;" />
          <input id="cvSkillsInput" value="${cvProfile.skills}" placeholder="Core Verified Skills" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11px;" />
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" id="cvSaveStampBtn" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">✔ Stamp &amp; Attach CV</button>
          <button type="button" id="cvEndorseBtn" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:8px;padding:7px 9px;font-size:11px;font-weight:700;">⭐ Endorse (+1)</button>
          <button type="button" id="cvExportJsonBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px 9px;font-size:11px;font-weight:700;">⬇️ Export</button>
        </div>
      </div>

      <div id="directPanelINTERVIEW" style="display:none;background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px;text-align:center;">
        <div style="font-size:11px;color:#cbd5e1;margin-bottom:8px;">Launch an encrypted WebRTC Executive Interview or B2B Deal Room with live ISO 639 captions.</div>
        <button type="button" id="directLaunchPulseRoomBtn" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:9px;font-size:11.5px;font-weight:700;">📡 Open Encrypted Deal Room in Pulse</button>
      </div>
    `;

    topGrid.parentElement.insertBefore(suite, topGrid.nextSibling);

    document.getElementById('pioneerDomainSelect').onchange = (e) => {
      pioneerDomainFilter = e.target.value;
      pioneerIndex = 0;
      renderPioneerCard();
    };
    renderPioneerCard();
    startPioneerLoop();

    suite.querySelectorAll('.direct-subtab').forEach(btn => {
      btn.onclick = () => {
        const target = btn.getAttribute('data-panel');
        suite.querySelectorAll('.direct-subtab').forEach(b => {
          const active = b.getAttribute('data-panel') === target;
          b.style.background = active ? '#0284c7' : '#1e293b';
          b.style.color = active ? '#fff' : '#94a3b8';
        });
        document.getElementById('directPanelCONTRACTS').style.display = target === 'CONTRACTS' ? 'block' : 'none';
        document.getElementById('directPanelCV').style.display = target === 'CV' ? 'block' : 'none';
        document.getElementById('directPanelINTERVIEW').style.display = target === 'INTERVIEW' ? 'block' : 'none';
      };
    });

    document.getElementById('directFetchJobsBtn').onclick = () => {
      const kw = document.getElementById('directJobSearchInput').value;
      fetchLiveGlobalJobs(kw);
    };
    document.getElementById('directJobSearchInput').onkeydown = (e) => {
      if (e.key === 'Enter') fetchLiveGlobalJobs(e.target.value);
    };

    document.getElementById('cvSaveStampBtn').onclick = async () => {
      cvProfile.name = document.getElementById('cvNameInput').value.trim() || cvProfile.name;
      cvProfile.title = document.getElementById('cvTitleInput').value.trim() || cvProfile.title;
      cvProfile.skills = document.getElementById('cvSkillsInput').value.trim() || cvProfile.skills;
      saveCvProfile();
      const hash = await computeSha256Short(JSON.stringify(cvProfile));
      injectMessageToDirectInput(`[ISO 18004 VERIFIED CV • SHA256:${hash}] ${cvProfile.name} — ${cvProfile.title} | Skills: ${cvProfile.skills}`);
    };

    document.getElementById('cvEndorseBtn').onclick = () => {
      cvProfile.endorsements = Math.min(K_CONSTANT, cvProfile.endorsements + 1);
      saveCvProfile();
      const pct = Math.min(100, Math.round((cvProfile.endorsements / K_CONSTANT) * 100));
      document.getElementById('directTrustBadge').textContent = `Trust: ${pct}% (${cvProfile.endorsements}/${K_CONSTANT})`;
    };

    document.getElementById('cvExportJsonBtn').onclick = async () => {
      const hash = await computeSha256Short(JSON.stringify(cvProfile));
      const payload = Object.assign({ standard: 'ZorMeLo-Direct-CV-ISO18004', sha256: hash, exportedAt: new Date().toISOString() }, cvProfile);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `zormelo-verified-cv-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    };

    document.getElementById('directLaunchPulseRoomBtn').onclick = () => {
      sessionStorage.setItem('zormelo_pulse_pending_dispatch', `[DIRECT EXECUTIVE ROOM • ${cvProfile.name}] Live B2B / Interview session initiated.`);
      if (typeof window.openScreen === 'function') window.openScreen('pulse');
      else alert('Executive Deal Room queued in ZorMeLo Pulse!');
    };

    fetchLiveGlobalJobs('');
  }

  const obs = new MutationObserver(enhanceDirectUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();
