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
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(4,9,20,0.97);z-index:99999;overflow-y:auto;padding:8px;font-family:system-ui,sans-serif;color:#f8fafc;';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="max-width:560px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:8px;">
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
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:10px;max-height:28vh;-webkit-overflow-scrolling:touch;overflow-y:auto;padding-right:2px;">
          ${ZAI_DOMAINS.map(d => `
            <button type="button" class="zai-domain-btn" data-id="${d.id}" style="background:${d.id === activeDomain.id ? '#0284c7' : '#1e293b'};color:${d.id === activeDomain.id ? '#fff' : '#e2e8f0'};border:1px solid #334155;border-radius:8px;padding:7px 5px;font-size:10.5px;font-weight:700;text-align:left;">${d.label}</button>
          `).join('')}
        </div>

        <div id="zaiUniversalResultBox" style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px;max-height:28vh;-webkit-overflow-scrolling:touch;overflow-y:auto;"></div>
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
      card.style.cssText = searchCard.style.cssText + ';margin-top:10px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:linear-gradient(135deg,#0f172a,#1e3a8a);border:1px solid #38bdf8;border-radius:14px;';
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

window.core7ZaiLiveSummary = async function (q) {
  var clean = String(q || "").trim();
  if (!clean) return "";
  var ep = String(window.CORE7_OTP_ENDPOINT || 'https://zai-universal-proxya84b.godwinzormelo35.workers.dev').replace(/\/+$/, "");
  try {
    var r1 = await fetch(ep + "/?q=" + encodeURIComponent(clean));
    if (r1.ok) {
      var t1 = await r1.text();
      if (t1 && t1.length > 20 && t1.indexOf("<html") < 0) return t1.slice(0, 600);
    }
  } catch (e) {}
  try {
    var slug = encodeURIComponent(clean.replace(/^what\s+is\s+/i, "").replace(/\s+/g, "_"));
    var r2 = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + slug);
    if (r2.ok) {
      var d2 = await r2.json();
      if (d2 && d2.extract) return d2.extract;
    }
  } catch (e) {}
  return "";
};


(function () {
  if (window.__c7ZaiExploreHooked) return;
  window.__c7ZaiExploreHooked = true;
  document.addEventListener("click", async function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn || (btn.innerText || "").trim().toLowerCase() !== "explore") return;
    var modal = btn.closest("div") && btn.closest("div").parentElement;
    var inp = (modal && modal.querySelector("input")) || document.querySelector("input[type='text'], input:not([type])");
    var q = inp ? String(inp.value || "").trim() : "";
    if (!q || typeof window.core7ZaiLiveSummary !== "function") return;
    var summary = await window.core7ZaiLiveSummary(q);
    if (!summary) return;
    setTimeout(function () {
      var nodes = document.querySelectorAll("div, section, p");
      for (var i = nodes.length - 1; i >= 0; i--) {
        var el = nodes[i];
        var t = (el.innerText || "");
        if (t.indexOf("OFFLINE UNIVERSAL NODE") >= 0 && t.length < 260) {
          el.innerHTML =
            '<div style="font-size:12px;font-weight:800;color:#34d399;margin-bottom:4px;">' +
            'LIVE ZAi RESULT (' + q.replace(/</g, "&lt;") + ')</div>' +
            '<div style="font-size:12px;color:#e2e8f0;line-height:1.45;">' +
            summary.replace(/</g, "&lt;") + '</div>';
          break;
        }
      }
    }, 350);
  }, true);
})();
