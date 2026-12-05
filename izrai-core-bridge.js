(function () {
  // 1. ZAI-UNIFIED-001 Real-Time Temperature Correction Telemetry
  const T_REF = 25.0;
  const K_T = 0.008;
  let currentTemp = 33.0;
  let activeSpace = 'All Unified';

  function computeTheta(T) {
    const raw = 1 - K_T * Math.max(0, T - T_REF);
    return Math.min(1.0, Math.max(0.75, raw));
  }

  function updateTelemetry() {
    if (navigator.getBattery) {
      navigator.getBattery().then(b => {
        if (b && typeof b.temperature === 'number' && b.temperature > 0) {
          currentTemp = b.temperature;
        }
      }).catch(() => {});
    }
    const theta = computeTheta(currentTemp);
    const gammaBase = 0.854;
    const gammaEff = +(gammaBase * theta).toFixed(3);
    const beta = gammaEff >= 0.60 ? 1.0 : (gammaEff >= 0.25 ? 0.5 : 0.0);
    const R = Math.round(beta * (800 * gammaEff) + (1 - beta) * 220);
    const qBytes = new Blob([localStorage.getItem('izrai_zai_store_004') || '']).size;

    const topLine = document.body.innerHTML;
    const bar = Array.from(document.querySelectorAll('div, span')).find(el =>
      el.children.length === 0 && el.textContent.includes('ZAI-001')
    );
    if (bar) {
      bar.textContent = `⚡ ZAI-001 γ:${gammaEff} θ(T):${theta.toFixed(3)} R:${R} Q:${qBytes}b 🛡️ 90% (0.3ms)`;
    }
  }

  // 2. Clickable Profile Picture Avatar in Header
  function initProfileAvatar() {
    if (document.getElementById('izrai-pfp-wrap')) return;
    const signInBtn = Array.from(document.querySelectorAll('button')).find(b =>
      b.textContent.trim().includes('Sign In')
    );
    if (!signInBtn) return;

    const wrap = document.createElement('label');
    wrap.id = 'izrai-pfp-wrap';
    wrap.title = 'Set Profile Photo';
    wrap.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:50%;background:#1e293b;border:1.5px solid #f59e0b;cursor:pointer;overflow:hidden;margin-left:6px;flex-shrink:0;';

    const img = document.createElement('img');
    img.id = 'izrai-pfp-img';
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:none;';

    const ico = document.createElement('span');
    ico.id = 'izrai-pfp-ico';
    ico.textContent = '👤';
    ico.style.fontSize = '15px';

    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.hidden = true;
    inp.onchange = function () {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = e => {
        localStorage.setItem('izrai_pfp_data', e.target.result);
        renderAvatar();
      };
      r.readAsDataURL(f);
    };

    wrap.append(img, ico, inp);
    signInBtn.parentNode.insertBefore(wrap, signInBtn.nextSibling);
    renderAvatar();
  }

  function renderAvatar() {
    const saved = localStorage.getItem('izrai_pfp_data');
    const img = document.getElementById('izrai-pfp-img');
    const ico = document.getElementById('izrai-pfp-ico');
    if (saved && img && ico) {
      img.src = saved;
      img.style.display = 'block';
      ico.style.display = 'none';
    }
  }

  // 3. Independent Workspace Isolation + ZAI-STORE-004 Live Post Engine
  function getStore() {
    try { return JSON.parse(localStorage.getItem('izrai_zai_store_004') || '[]'); }
    catch { return []; }
  }

  function saveStore(items) {
    localStorage.setItem('izrai_zai_store_004', JSON.stringify(items));
    updateTelemetry();
  }

  function renderFeed() {
    const feed = document.getElementById('feed');
    if (!feed) return;
    const all = getStore();
    const filtered = activeSpace === 'All Unified'
      ? all
      : all.filter(p => p.space === activeSpace);

    const pfp = localStorage.getItem('izrai_pfp_data');
    if (filtered.length === 0) {
      feed.innerHTML = `<div style="text-align:center;opacity:0.65;padding:18px;font-size:13px;">No broadcasts in <b>${activeSpace}</b> yet.</div>`;
      return;
    }

    feed.innerHTML = filtered.map(p => `
      <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(245,158,11,0.35);border-radius:14px;padding:12px;margin:10px 0;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
          ${pfp
            ? `<img src="${pfp}" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:1px solid #f59e0b;">`
            : `<span style="width:28px;height:28px;border-radius:50%;background:#1e293b;display:inline-flex;align-items:center;justify-content:center;font-size:13px;">👤</span>`}
          <div style="flex:1;">
            <div style="font-size:12px;font-weight:700;color:#fbbf24;">${p.space} • <span style="color:#94a3b8;font-weight:400;">${p.time}</span></div>
            <div style="font-size:10px;color:#38bdf8;">ZAI-001 θ(T)=${p.theta} | 90% WebP Edge</div>
          </div>
        </div>
        <div style="font-size:14px;line-height:1.45;color:#f8fafc;white-space:pre-wrap;">${p.text.replace(/</g, '&lt;')}</div>
      </div>
    `).join('');
  }

  function bindWorkspacesAndPost() {
    // Track top workspace pill clicks independently
    document.querySelectorAll('button').forEach(btn => {
      const label = btn.textContent.trim();
      if (['All Unified', 'PulseWire', 'WorldsGate', 'AuraLens', 'StreamForge'].some(s => label.includes(s))) {
        btn.addEventListener('click', () => {
          const matched = ['All Unified', 'PulseWire', 'WorldsGate', 'AuraLens', 'StreamForge'].find(s => label.includes(s));
          if (matched) {
            activeSpace = matched;
            renderFeed();
          }
        });
      }
    });

    // Bind Post Now cleanly to ZAI-STORE-004
    const postBtn = Array.from(document.querySelectorAll('button')).find(b =>
      b.textContent.includes('Post Now') || b.id === 'sp-btn'
    );
    const txtBox = document.getElementById('sp-txt') || document.querySelector('textarea');

    if (postBtn && txtBox && !postBtn.dataset.zaiBound) {
      postBtn.dataset.zaiBound = '1';
      postBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const val = txtBox.value.trim();
        if (!val) return;
        const items = getStore();
        items.unshift({
          id: Date.now(),
          space: activeSpace,
          text: val,
          theta: computeTheta(currentTemp).toFixed(3),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        txtBox.value = '';
        saveStore(items);
        renderFeed();
      }, true);
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    initProfileAvatar();
    bindWorkspacesAndPost();
    updateTelemetry();
    renderFeed();
    setInterval(updateTelemetry, 5000);
  });
})();

// 4. Clean Screen Layout & Anti-Stacking Controller
(function fixLayoutStacking() {
  const style = document.createElement('style');
  style.textContent = `
    html, body { max-width: 100vw; overflow-x: hidden; margin: 0; padding: 0; }
    section[id^="v-"] { width: 100%; box-sizing: border-box; padding-bottom: 96px; }
    section[id^="v-"].hid { display: none !important; }
    header, .top, .hdr { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; max-width: 100%; box-sizing: border-box; }
    .dock { position: fixed; bottom: 0; left: 0; right: 0; z-index: 999; }
  `;
  document.head.appendChild(style);

  function enforceSingleActiveView() {
    const sections = Array.from(document.querySelectorAll('section[id^="v-"]'));
    if (!sections.length) return;
    const active = sections.find(s => !s.classList.contains('hid') && s.style.display !== 'none') || sections[0];
    sections.forEach(s => {
      if (s === active) {
        s.classList.remove('hid');
        s.classList.add('on');
        s.style.display = 'block';
      } else {
        s.classList.add('hid');
        s.classList.remove('on');
        s.style.display = 'none';
      }
    });
  }

  window.addEventListener('DOMContentLoaded', enforceSingleActiveView);
  if (document.readyState !== 'loading') enforceSingleActiveView();
})();

// 5. Horizontal Icon Alignment & Anti-Wrap Fix
(function fixIconRows() {
  const iconStyle = document.createElement('style');
  iconStyle.textContent = `
    header, .top, .hdr {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      overflow-x: auto !important;
      scrollbar-width: none;
    }
    header::-webkit-scrollbar, .top::-webkit-scrollbar, .hdr::-webkit-scrollbar { display: none; }
    header > *, .top > *, .hdr > * { flex-shrink: 0 !important; }
    .tabs, .pills, .spaces, .ws-bar {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      gap: 8px !important;
      overflow-x: auto !important;
      scrollbar-width: none;
    }
    .tabs::-webkit-scrollbar, .pills::-webkit-scrollbar, .spaces::-webkit-scrollbar, .ws-bar::-webkit-scrollbar { display: none; }
    .tabs button, .pills button, .spaces button, .ws-bar button { flex-shrink: 0 !important; white-space: nowrap !important; }
    .dock {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      align-items: center !important;
      justify-content: space-around !important;
      width: 100% !important;
      padding: 6px 4px !important;
      box-sizing: border-box !important;
    }
    .dock button {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      flex: 1 1 0 !important;
      min-width: 0 !important;
      gap: 2px !important;
    }
  `;
  document.head.appendChild(iconStyle);
})();

// 6. Simulated Optimal 5-Slot Symmetric Dock & Compact Header Geometry
(function applyOptimalIconLayout() {
  const optStyle = document.createElement('style');
  optStyle.textContent = `
    header, .top, .hdr {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      padding: 8px 10px !important;
      min-height: 48px !important;
    }
    .dock {
      display: grid !important;
      grid-template-columns: repeat(5, 1fr) !important;
      align-items: center !important;
      height: 64px !important;
      padding: 4px 6px env(safe-area-inset-bottom, 6px) !important;
      background: rgba(10, 15, 28, 0.96) !important;
      backdrop-filter: blur(12px) !important;
      border-top: 1px solid rgba(245, 158, 11, 0.25) !important;
    }
    .dock button {
      min-height: 48px !important;
      min-width: 48px !important;
      padding: 4px 2px !important;
      font-size: 11px !important;
      border-radius: 12px !important;
      transition: transform 0.15s ease, color 0.15s ease !important;
    }
    .dock button:nth-child(3) {
      transform: translateY(-10px) !important;
      width: 52px !important;
      height: 52px !important;
      margin: 0 auto !important;
      border-radius: 50% !important;
      box-shadow: 0 4px 16px rgba(245, 158, 11, 0.45) !important;
    }
    .dock button.on {
      color: #fbbf24 !important;
    }
  `;
  document.head.appendChild(optStyle);
})();
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('./sw.js').catch(()=>{}); }

// 7. Polish Top Telemetry Sync, Single Avatar Circle & Studio Trigger
(function polishUI() {
  window.addEventListener('DOMContentLoaded', () => {
    // Remove extra avatar if original header circle exists
    const hdr = document.querySelector('header, .top, .hdr');
    const extraPfp = document.getElementById('izrai-pfp-wrap');
    if (hdr && extraPfp) {
      const circles = Array.from(hdr.querySelectorAll('div, span, button')).filter(el =>
        el.id !== 'izrai-pfp-wrap' && el.offsetWidth >= 26 && el.offsetWidth <= 40 && el.offsetHeight >= 26 && el.offsetHeight <= 40
      );
      if (circles.length >= 2) {
        const targetCircle = circles[0];
        targetCircle.innerHTML = '';
        targetCircle.appendChild(extraPfp);
        extraPfp.style.marginLeft = '0';
      }
    }

    // Sync top status bar with live header temperature (e.g. 37.5°C)
    setInterval(() => {
      const tempEl = Array.from(document.querySelectorAll('span, div')).find(el =>
        el.children.length === 0 && el.textContent.includes('°C')
      );
      const topBar = Array.from(document.querySelectorAll('div, span')).find(el =>
        el.children.length === 0 && el.textContent.includes('ZAI-001') && el.getBoundingClientRect().top < 70
      );
      if (tempEl && topBar) {
        const m = tempEl.textContent.match(/([\d.]+)\s*°C/);
        const T = m ? parseFloat(m[1]) : 33.0;
        const theta = Math.min(1, Math.max(0.75, 1 - 0.008 * Math.max(0, T - 25))).toFixed(3);
        const qBytes = new Blob([localStorage.getItem('izrai_zai_store_004') || '']).size;
        topBar.textContent = `⚡ ZAI-001 γ:0.799 θ(T):${theta} R:639 Q:${qBytes}b 🛡️ 90% (0.3ms)`;
      }
    }, 2000);
  });
})();
