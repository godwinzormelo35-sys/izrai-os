(function () {
  let worldHandle = localStorage.getItem('zml_world_handle') || '@core7_node';
  let worldFilterCat = 'ALL';
  let pendingPhoto = null;
  let pendingVideo = null;

  const worldPosts = [
    {
      id: 101,
      author: '@core7_node',
      hub: 'South Dayi Hub',
      cat: 'HUB',
      price: '',
      text: 'Welcome to ZorMeLo World — your independent social mesh, GHS (₵) marketplace, and regional community hub. Everything runs in zero-disk RAM.',
      photo: null,
      video: null,
      likes: 24,
      liked: false,
      comments: ['Mesh node online from Kpeve / Peki!'],
      ts: '14:30:00Z'
    },
    {
      id: 102,
      author: '@volta_solar_supply',
      hub: 'Marketplace',
      cat: 'MARKET',
      price: '450',
      text: '12V LiFePO4 Portable Router & Phone Power Pack — ideal for continuous 4G mesh uptime.',
      photo: null,
      video: null,
      likes: 15,
      liked: false,
      comments: [],
      ts: '14:40:00Z'
    }
  ];

  window.worldEditHandle = function () {
    const next = prompt('Set your ZorMeLo World Handle:', worldHandle);
    if (next && next.trim()) {
      worldHandle = next.trim().startsWith('@') ? next.trim() : '@' + next.trim();
      localStorage.setItem('zml_world_handle', worldHandle);
      const lbl = document.getElementById('worldHandleBadge');
      if (lbl) lbl.textContent = worldHandle;
    }
  };

  window.worldAttachPhoto = function (file) {
    if (!file) return;
    pendingPhoto = URL.createObjectURL(file);
    pendingVideo = null;
    updateAttachmentPreview(`📷 Photo attached: ${file.name}`);
  };

  window.worldAttachVideo = function (file) {
    if (!file) return;
    pendingVideo = URL.createObjectURL(file);
    pendingPhoto = null;
    updateAttachmentPreview(`🎬 Video attached: ${file.name}`);
  };

  function updateAttachmentPreview(label) {
    const el = document.getElementById('worldAttachPreview');
    if (!el) return;
    el.style.display = label ? 'flex' : 'none';
    el.innerHTML = label
      ? `<span style="font-size:10.5px;color:#38bdf8;font-weight:700;">${label}</span>
         <button type="button" onclick="window.worldClearMedia()" style="background:transparent;border:none;color:#f87171;font-size:11px;font-weight:800;">✕</button>`
      : '';
  }

  window.worldClearMedia = function () {
    pendingPhoto = null;
    pendingVideo = null;
    updateAttachmentPreview('');
  };

  window.worldPublish = function () {
    const txtEl = document.getElementById('worldPostText');
    const priceEl = document.getElementById('worldPostPrice');
    const hubEl = document.getElementById('worldPostHub');
    const text = txtEl ? txtEl.value.trim() : '';
    const price = priceEl ? priceEl.value.trim() : '';
    const hub = hubEl ? hubEl.value : 'South Dayi Hub';

    if (!text && !pendingPhoto && !pendingVideo) return;

    const cat = price ? 'MARKET' : (pendingPhoto || pendingVideo ? 'MEDIA' : 'HUB');
    worldPosts.unshift({
      id: Date.now(),
      author: worldHandle,
      hub: price ? 'Marketplace' : hub,
      cat,
      price,
      text: text || (price ? `Marketplace Listing (₵${price})` : 'Shared media broadcast'),
      photo: pendingPhoto,
      video: pendingVideo,
      likes: 1,
      liked: true,
      comments: [],
      ts: new Date().toISOString().slice(11, 19) + 'Z'
    });

    if (txtEl) txtEl.value = '';
    if (priceEl) priceEl.value = '';
    window.worldClearMedia();
    renderWorldFeed();
  };

  window.worldSetFilter = function (cat) {
    worldFilterCat = cat;
    ['ALL', 'MARKET', 'HUB', 'MEDIA'].forEach(c => {
      const btn = document.getElementById('worldTab_' + c);
      if (btn) {
        btn.style.background = c === cat ? '#0284c7' : '#162033';
        btn.style.color = c === cat ? '#ffffff' : '#cbd5e1';
      }
    });
    renderWorldFeed();
  };

  window.worldToggleLike = function (id) {
    const p = worldPosts.find(x => x.id === id);
    if (!p) return;
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    renderWorldFeed();
  };

  window.worldAddComment = function (id) {
    const p = worldPosts.find(x => x.id === id);
    if (!p) return;
    const reply = prompt(`Reply to ${p.author}:`);
    if (reply && reply.trim()) {
      p.comments.push(`${worldHandle}: ${reply.trim()}`);
      renderWorldFeed();
    }
  };

  window.worldSharePost = function (id) {
    const p = worldPosts.find(x => x.id === id);
    if (!p) return;
    const shareText = `${p.author} (${p.hub}): ${p.text}${p.price ? ' [₵' + p.price + ']' : ''}`;
    if (navigator.share) {
      navigator.share({ title: 'ZorMeLo World', text: shareText }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
      alert('Post copied to clipboard!');
    }
  };

  window.worldDeletePost = function (id) {
    const idx = worldPosts.findIndex(x => x.id === id);
    if (idx !== -1) {
      worldPosts.splice(idx, 1);
      renderWorldFeed();
    }
  };

  function renderWorldFeed() {
    const feed = document.getElementById('worldFeedList');
    if (!feed) return;
    const filtered = worldPosts.filter(p => {
      if (worldFilterCat === 'ALL') return true;
      if (worldFilterCat === 'MARKET') return Boolean(p.price) || p.cat === 'MARKET';
      if (worldFilterCat === 'HUB') return p.cat === 'HUB' || p.hub.includes('Hub');
      if (worldFilterCat === 'MEDIA') return Boolean(p.photo || p.video);
      return true;
    });

    if (!filtered.length) {
      feed.innerHTML = `<div style="text-align:center;color:#64748b;font-size:11.5px;padding:16px;">No posts in this tab yet. Share an update above!</div>`;
      return;
    }

    feed.innerHTML = filtered.map(p => `
      <div style="background:#0f172a;border:1px solid ${p.price ? '#10b981' : '#1e293b'};border-radius:12px;padding:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <span style="font-size:12px;font-weight:800;color:#38bdf8;">${p.author}</span>
            <span style="font-size:9.5px;background:#162033;color:#94a3b8;border:1px solid #2d3b55;padding:1px 6px;border-radius:999px;">${p.hub}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            ${p.price ? `<span style="background:#065f46;color:#34d399;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:999px;">₵${p.price}</span>` : ''}
            <span style="font-size:9.5px;color:#64748b;">${p.ts}</span>
          </div>
        </div>

        <div style="font-size:12px;color:#f1f5f9;line-height:1.4;margin-bottom:7px;">${p.text}</div>

        ${p.photo ? `<img src="${p.photo}" style="width:100%;max-height:220px;object-fit:cover;border-radius:8px;margin-bottom:7px;border:1px solid #1e293b;">` : ''}
        ${p.video ? `<video src="${p.video}" controls playsinline style="width:100%;max-height:220px;border-radius:8px;margin-bottom:7px;background:#020617;"></video>` : ''}

        ${p.comments.length ? `
          <div style="background:#09101f;border-left:2px solid #38bdf8;padding:5px 8px;border-radius:6px;margin-bottom:7px;display:flex;flex-direction:column;gap:3px;">
            ${p.comments.map(c => `<div style="font-size:10.5px;color:#cbd5e1;">💬 ${c}</div>`).join('')}
          </div>
        ` : ''}

        <div style="display:flex;align-items:center;gap:5px;border-top:1px solid #1e293b;padding-top:6px;">
          <button type="button" onclick="window.worldToggleLike(${p.id})" style="background:${p.liked ? '#4c0519' : '#162033'};color:${p.liked ? '#fda4af' : '#cbd5e1'};border:1px solid #2d3b55;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">❤️ ${p.likes}</button>
          <button type="button" onclick="window.worldAddComment(${p.id})" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">💬 ${p.comments.length}</button>
          <button type="button" onclick="window.worldSharePost(${p.id})" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">🔗 Share</button>
          ${p.price ? `<button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()" style="margin-left:auto;background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:4px 9px;font-size:10.5px;font-weight:800;">💳 Buy ₵${p.price}</button>` : ''}
          <button type="button" onclick="window.worldDeletePost(${p.id})" style="${p.price ? '' : 'margin-left:auto;'}background:#1e293b;color:#fca5a5;border:1px solid #334155;border-radius:7px;padding:4px 7px;font-size:10px;">🗑️</button>
        </div>
      </div>
    `).join('');
  }

  window.renderWorldConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    scr.innerHTML = `
      <div style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <!-- Header -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
          <div>
            <div style="font-size:14px;font-weight:800;">🌐 ZorMeLo World</div>
            <div style="font-size:10px;color:#34d399;">Social Mesh • GHS Market • Hubs • 0B Disk</div>
          </div>
          <div style="display:flex;align-items:center;gap:5px;">
            <button id="worldHandleBadge" type="button" onclick="window.worldEditHandle()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;border-radius:8px;padding:5px 8px;font-size:10.5px;font-weight:800;">${worldHandle}</button>
            <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- Composer Card -->
        <div style="background:#0b1324;border:1px solid #1e293b;border-radius:12px;padding:9px;margin-bottom:8px;">
          <textarea id="worldPostText" rows="2" placeholder="Share an update, trade listing, or broadcast..." style="width:100%;box-sizing:border-box;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px;font-size:12px;margin-bottom:6px;"></textarea>
          <div id="worldAttachPreview" style="display:none;align-items:center;justify-content:space-between;background:#0f172a;padding:4px 8px;border-radius:6px;margin-bottom:6px;"></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
            <select id="worldPostHub" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 6px;font-size:10.5px;font-weight:700;">
              <option value="South Dayi Hub">🏘️ South Dayi</option>
              <option value="Volta Mesh">⚡ Volta Mesh</option>
              <option value="Global Feed">🌍 Global</option>
            </select>
            <input id="worldPostPrice" type="number" placeholder="Price ₵" style="width:68px;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:5px 6px;font-size:10.5px;">
            <label style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">
              📷
              <input type="file" accept="image/*" onchange="window.worldAttachPhoto(this.files[0])" style="display:none;">
            </label>
            <label style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">
              🎬
              <input type="file" accept="video/*" onchange="window.worldAttachVideo(this.files[0])" style="display:none;">
            </label>
            <button type="button" onclick="window.worldPublish()" style="margin-left:auto;background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:5px 12px;font-size:11px;font-weight:800;">📢 Post</button>
          </div>
        </div>

        <!-- Filter Tabs -->
        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-bottom:8px;">
          <button id="worldTab_ALL" type="button" onclick="window.worldSetFilter('ALL')" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:5px 2px;font-size:10.5px;font-weight:800;">🌐 All</button>
          <button id="worldTab_MARKET" type="button" onclick="window.worldSetFilter('MARKET')" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 2px;font-size:10.5px;font-weight:700;">🛒 Market</button>
          <button id="worldTab_HUB" type="button" onclick="window.worldSetFilter('HUB')" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 2px;font-size:10.5px;font-weight:700;">🏘️ Hubs</button>
          <button id="worldTab_MEDIA" type="button" onclick="window.worldSetFilter('MEDIA')" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 2px;font-size:10.5px;font-weight:700;">🎬 Media</button>
        </div>

        <!-- Live Feed -->
        <div id="worldFeedList" style="display:flex;flex-direction:column;gap:8px;"></div>
      </div>
    `;
    renderWorldFeed();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.world = { title: '🌐 ZorMeLo World', html: '' };

  // Strictly scoped listener: mounts ONLY when openScreen('world') is called
  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'world') window.renderWorldConsole();
    };
  }
})();
