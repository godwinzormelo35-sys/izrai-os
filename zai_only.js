(function () {
  const K_CONSTANT = 10;

  const ZAI_DOMAINS = [
    { id: 'TECHNOLOGY', label: '💻 Technology', query: 'Artificial intelligence', desc: 'Computers, Phones, Internet, AI, Robots & Machine Learning' },
    { id: 'SECURITY', label: '🔒 Security', query: 'Computer security', desc: 'Cyber Security, AES-256 Privacy & Zero-Disk Protection' },
    { id: 'SCIENCES', label: '🔬 All Sciences', query: 'Science', desc: 'Physics, Chemistry, Biology, Mathematics & Discovery' },
    { id: 'JOBS', label: '💼 All Jobs', query: 'Employment', desc: 'Global Careers, Remote Work & Escrow Contracts', linkCore: 'direct' },
    { id: 'LANGUAGES', label: '🗣️ All Languages', query: 'ISO 639', desc: 'ISO 639 Multilingual Speech & Live Captions', linkCore: 'pulse' },
    { id: 'COUNTRIES', label: '🌍 All Countries', query: 'List of sovereign states', desc: 'World Nations, Diplomacy & Global Mesh Nodes' },
    { id: 'AGRICULTURE', label: '🌾 Agriculture', query: 'Agriculture', desc: 'Agronomy, Food Security, Cocoa & Soil Science' },
    { id: 'HEALTH', label: '⚕️ Health', query: 'Public health', desc: 'Clinical Medicine, Wellness & Preventive Care' },
    { id: 'MONEY', label: '💰 Money', query: 'ISO 4217', desc: 'ISO 4217 Currencies, GHS Vault Escrow & Global Trade', linkCore: 'world' },
    { id: 'HISTORY', label: '🏛️ History', query: 'World history', desc: 'Civilizations, World Leaders & Historical Archives' },
    { id: 'CULTURE', label: '⚖️ Culture', query: 'Culture', desc: 'Heritage, Ethics, Law & Human Traditions' },
    { id: 'WEATHER', label: '🌦️ Weather', query: 'Meteorology', desc: 'Atmosphere, Harmattan, Climate & Live Telemetry' },
    { id: 'SPACE', label: '🚀 Space', query: 'Space exploration', desc: 'Astronomy, Orbital Mechanics & Satellites' },
    { id: 'OCEAN', label: '🌊 Ocean', query: 'Oceanography', desc: 'Marine Ecosystems, Hydrology & Maritime Routes' },
    { id: 'FOREST', label: '🌲 Forest', query: 'Forestry', desc: 'Biodiversity, Agroforestry & Ecological Balance' },
    { id: 'SCHOOL', label: '🎓 School', query: 'Education', desc: 'Continuous STEM Learning, Textbooks & Examinations' },
    { id: 'CHILDREN', label: '🧒 Children', query: 'Child development', desc: 'Early Learning, Safety & Youth Empowerment' },
    { id: 'FAMILY', label: '👨‍👩‍👧‍👦 Family', query: 'Family', desc: 'Community Welfare, Household Planning & Support' },
    { id: 'TRANSPORT', label: '🚚 Transport', query: 'Transport', desc: 'Vehicles, OBD-II Diagnostics, Aviation & Logistics' },
    { id: 'ENERGY', label: '⚡ Energy', query: 'Renewable energy', desc: 'Solar, Grid Telemetry, Power Storage & Engineering' },
    { id: 'FOOD', label: '🍲 Food', query: 'Nutrition', desc: 'Nutrition Science, Culinary Arts & Preservation' },
    { id: 'SPORTS', label: '⚽ Sports', query: 'Sport', desc: 'Global Athletics, Football & Fitness Telemetry' },
    { id: 'POLITICS', label: '🏛️ Politics', query: 'Governance', desc: 'Civic Governance, Policy & International Relations' },
    { id: 'KNOWLEDGE', label: '📚 All Knowledge', query: 'Encyclopedia', desc: 'Universal Cross-Disciplinary Knowledge Graph' }
  ];

  let activeDomain = ZAI_DOMAINS[0];

  async function queryZaiUniversal(topic, domainObj) {
    const out = document.getElementById('zaiUniversalResultBox');
    if (!out) return;
    out.innerHTML = `<div style="color:#38bdf8;font-size:11px;">🌐 ZAi UNIVERSAL scanning K=${K_CONSTANT} knowledge nodes for "${topic}"...</div>`;

    try {
      const searchUrl = 'https://wikipedia.org' + encodeURIComponent(topic) + '&srlimit=' + K_CONSTANT + '&format=json&origin=*';
      const res = await fetch(searchUrl);
      if (res.ok) {
        const data = await res.json();
        const hits = (data.query && data.query.search) || [];
        if (hits.length > 0) {
          out.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:10px;font-weight:700;color:#10b981;">✔ ZAi UNIVERSAL • ${hits.length} VERIFIED NODES (K=${K_CONSTANT})</span>
              ${domainObj && domainObj.linkCore ? `<button type="button" id="zaiJumpCoreBtn" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:700;">Open ${domainObj.linkCore.toUpperCase()} ↗</button>` : ''}
            </div>
            ${hits.map(h => {
              const snippet = h.snippet.replace(/<[^>]+>/g, '');
              const wikiHref = 'https://wikipedia.org' + encodeURIComponent(h.title.replace(/ /g, '_'));
              return `
                <div style="border-bottom:1px solid #1e293b;padding-bottom:6px;margin-bottom:6px;">
                  <div style="font-size:11.5px;font-weight:700;color:#f8fafc;">${h.title}</div>
                  <div style="font-size:10.5px;color:#cbd5e1;line-height:1.4;margin:2px 0;">${snippet}...</div>
                  <a href="${wikiHref}" target="_blank" rel="noopener noreferrer" style="font-size:10px;color:#38bdf8;text-decoration:none;font-weight:700;">📖 Read Full Entry ↗</a>
                </div>
              `;
            }).join('')}
          `;
          const jumpBtn = document.getElementById('zaiJumpCoreBtn');
          if (jumpBtn && domainObj && domainObj.linkCore) {
            jumpBtn.onclick = () => {
              const modal = document.getElementById('zaiUniversalModal');
              if (modal) modal.style.display = 'none';
              if (typeof window.openScreen === 'function') window.openScreen(domainObj.linkCore);
            };
          }
          return;
        }
      }
    } catch (e) {}

    out.innerHTML = `
      <div style="font-size:11px;color:#fbbf24;font-weight:700;">⚡ OFFLINE UNIVERSAL NODE (${domainObj ? domainObj.label : topic})</div>
      <div style="font-size:11px;color:#cbd5e1;margin-top:4px;">${domainObj ? domainObj.desc : 'Connect to mobile data or Wi-Fi to stream live global entries across all 24 ZAi Universal pillars.'}</div>
    `;
  }

  function openZaiUniversalModal() {
    let modal = document.getElementById('zaiUniversalModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'zaiUniversalModal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(4,9,20,0.97);z-index:99999;overflow-y:auto;padding:14px;font-family:system-ui,sans-serif;color:#f8fafc;';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="max-width:560px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:10px;margin-bottom:10px;">
          <div>
            <div style="font-size:17px;font-weight:800;color:#38bdf8;">🌐 ZAi UNIVERSAL</div>
            <div style="font-size:10.5px;color:#94a3b8;">For Everything, For Everyone, For Everywhere · K=${K_CONSTANT}</div>
          </div>
          <button type="button" id="closeZaiModalBtn" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 12px;font-size:11px;font-weight:700;">◀ Back</button>
        </div>

        <div style="display:flex;gap:6px;margin-bottom:10px;">
          <input id="zaiUniversalSearchInput" placeholder="Ask ZAi Universal anything (Science, Health, History, Money)..." style="flex:1;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;" />
          <button type="button" id="zaiUniversalGoBtn" style="background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:8px 14px;font-size:12px;font-weight:700;">Explore</button>
        </div>

        <div style="font-size:10px;font-weight:700;color:#94a3b8;margin-bottom:6px;">24 UNIVERSAL ECOSYSTEM PILLARS (TAP ANY DOMAIN):</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:10px;max-height:190px;overflow-y:auto;padding-right:2px;">
          ${ZAI_DOMAINS.map(d => `
            <button type="button" class="zai-domain-btn" data-id="${d.id}" style="background:${d.id === activeDomain.id ? '#0284c7' : '#1e293b'};color:${d.id === activeDomain.id ? '#fff' : '#e2e8f0'};border:1px solid #334155;border-radius:8px;padding:7px 5px;font-size:10.5px;font-weight:700;text-align:left;">${d.label}</button>
          `).join('')}
        </div>

        <div id="zaiUniversalResultBox" style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px;max-height:240px;overflow-y:auto;"></div>
      </div>
    `;

    modal.style.display = 'block';
    document.getElementById('closeZaiModalBtn').onclick = () => { modal.style.display = 'none'; };

    modal.querySelectorAll('.zai-domain-btn').forEach(btn => {
      btn.onclick = () => {
        const found = ZAI_DOMAINS.find(d => d.id === btn.getAttribute('data-id'));
        if (!found) return;
        activeDomain = found;
        modal.querySelectorAll('.zai-domain-btn').forEach(b => {
          const sel = b.getAttribute('data-id') === activeDomain.id;
          b.style.background = sel ? '#0284c7' : '#1e293b';
          b.style.color = sel ? '#fff' : '#e2e8f0';
        });
        queryZaiUniversal(found.query, found);
      };
    });

    const runCustom = () => {
      const val = document.getElementById('zaiUniversalSearchInput').value.trim();
      if (val) queryZaiUniversal(val, null);
    };
    document.getElementById('zaiUniversalGoBtn').onclick = runCustom;
    document.getElementById('zaiUniversalSearchInput').onkeydown = (e) => { if (e.key === 'Enter') runCustom(); };

    queryZaiUniversal(activeDomain.query, activeDomain);
  }

  function injectZaiCard() {
    if (document.getElementById('zormeloZaiCard')) return;
    const searchEl = Array.from(document.querySelectorAll('*')).find(
      el => el.children.length === 0 && el.textContent.trim() === 'ZorMeLo Search'
    );
    const searchCard = searchEl ? searchEl.closest('div[onclick], button, a, div[style*="border"]') : null;
    if (searchCard && searchCard.parentElement) {
      const card = document.createElement('div');
      card.id = 'zormeloZaiCard';
      card.style.cssText = searchCard.style.cssText + ';margin-top:10px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:linear-gradient(135deg,#0f172a,#1e3a8a);border:1px solid #38bdf8;border-radius:14px;';
      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:24px;">🌐</span>
          <div>
            <div style="font-weight:800;font-size:15px;color:#f8fafc;">ZAi UNIVERSAL</div>
            <div style="font-size:12px;color:#bae6fd;">For Everything, For Everyone, For Everywhere · 24 Pillars</div>
          </div>
        </div>
      `;
      card.onclick = openZaiUniversalModal;
      searchCard.parentElement.appendChild(card);
    }
  }

  window.openZaiUniversal = openZaiUniversalModal;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectZaiCard);
  } else {
    injectZaiCard();
  }
})();


(function () {
  window.ZAI_UNIVERSAL_K = 10;
  window.ZAI_UNIVERSAL_DOMAINS = [
    "All Countries", "All Sciences", "All Languages", "All Platforms", "All Knowledge",
    "Technology", "Security", "Business", "Trade", "Jobs", "Agriculture", "Transport",
    "Energy", "Health", "Food", "Sports", "Home", "Ocean", "Space", "Forest",
    "Religion", "Art", "Music", "Money", "School", "Family", "Children",
    "Law", "Culture", "History", "Politics", "Geography", "Weather", "News"
  ];

  window.zmlRenderUaiUniversalHubSvg = function (topic) {
    const qLabel = (topic || "UNIVERSAL").slice(0, 22).toUpperCase();
    return `<div style="margin:10px 0;background:linear-gradient(135deg,#020617,#0f172a);border:1.5px solid #eab308;border-radius:12px;padding:10px;text-align:center;">
      <div style="font-size:10.5px;font-weight:900;color:#fbbf24;letter-spacing:0.4px;">ZAi UNIVERSAL • U(Ai) • CONSTANT K = 10</div>
      <div style="font-size:9px;color:#38bdf8;margin-bottom:6px;">For Everything, For Everyone, For Everywhere • Active: ${qLabel}</div>
      <svg viewBox="0 0 360 150" style="width:100%;max-width:380px;height:145px;">
        <defs>
          <radialGradient id="uaiGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
            <stop offset="75%" stop-color="#0f172a" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#eab308" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <!-- Radial Bidirectional Links -->
        <line x1="180" y1="75" x2="55" y2="24" stroke="#38bdf8" stroke-width="1.4"/>
        <line x1="180" y1="75" x2="305" y2="24" stroke="#38bdf8" stroke-width="1.4"/>
        <line x1="180" y1="75" x2="45" y2="75" stroke="#fbbf24" stroke-width="1.5"/>
        <line x1="180" y1="75" x2="315" y2="75" stroke="#fbbf24" stroke-width="1.5"/>
        <line x1="180" y1="75" x2="55" y2="126" stroke="#10b981" stroke-width="1.4"/>
        <line x1="180" y1="75" x2="305" y2="126" stroke="#10b981" stroke-width="1.4"/>
        <!-- Surrounding Universal Domain Nodes -->
        <rect x="6" y="10" width="96" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="54" y="25" fill="#e2e8f0" font-size="8" font-weight="bold" text-anchor="middle">ALL SCIENCES • TECH</text>
        <rect x="258" y="10" width="96" height="24" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="306" y="25" fill="#e2e8f0" font-size="8" font-weight="bold" text-anchor="middle">ALL COUNTRIES • LANG</text>
        <rect x="4" y="63" width="84" height="24" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
        <text x="46" y="78" fill="#fbbf24" font-size="8" font-weight="bold" text-anchor="middle">LAW • SECURITY</text>
        <rect x="272" y="63" width="84" height="24" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2"/>
        <text x="314" y="78" fill="#fbbf24" font-size="8" font-weight="bold" text-anchor="middle">HEALTH • ENERGY</text>
        <rect x="6" y="114" width="96" height="24" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="1.2"/>
        <text x="54" y="129" fill="#34d399" font-size="8" font-weight="bold" text-anchor="middle">CULTURE • MUSIC • ART</text>
        <rect x="258" y="114" width="96" height="24" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="1.2"/>
        <text x="306" y="129" fill="#34d399" font-size="8" font-weight="bold" text-anchor="middle">SPACE • OCEAN • EARTH</text>
        <!-- Central Gold-Ringed U(Ai) Universal Core -->
        <circle cx="180" cy="75" r="42" fill="url(#uaiGold)" stroke="#fbbf24" stroke-width="3"/>
        <circle cx="180" cy="75" r="35" fill="none" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="180" y="69" fill="#ffffff" font-size="11" font-weight="900" text-anchor="middle">ZAi</text>
        <text x="180" y="80" fill="#fbbf24" font-size="8" font-weight="800" text-anchor="middle">U(Ai) • K=10</text>
        <text x="180" y="90" fill="#38bdf8" font-size="6.8" font-weight="bold" text-anchor="middle">UNIVERSAL</text>
      </svg>
    </div>`;
  };
})();
