  let worldNight70 = false;
  window.worldToggleNight70 = function () { worldNight70 = !worldNight70; window.renderWorldConsole(); };
(function () {
  let worldProfile = Object.assign({
    handle: '@core7_node',
    bio: 'CoRe7 Mesh Node • Accra, Ghana',
    avatar: '',
    showMarket: true,
    autoPlayVideo: false
  }, (() => {
    try { return JSON.parse(localStorage.getItem('zml_world_profile') || '{}'); } catch (e) { return {}; }
  })());

  let worldFilterCat = 'ALL';
  let pendingPhoto = null;
  let pendingVideo = null;
  let showProfileSettings = false;

  const worldPosts = [
    {
      id: 101,
      author: worldProfile.handle,
      avatar: worldProfile.avatar,
      hub: 'Accra Hub',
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
      avatar: '',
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

  
  window.persistWorldPosts = function() {
    try {
      const serializable = window.worldPosts.slice(0, 40).map(item => Object.assign({}, item, {
        photo: (item.photo && item.photo.startsWith("data:")) ? item.photo : null,
        video: null
      }));
      if (window.ZML_CACHE_ENGINE) {
        window.ZML_CACHE_ENGINE.put("POST", "zml_world_feed_posts", serializable, 7);
      }
      localStorage.setItem("zml_world_saved_posts", JSON.stringify(serializable));
    } catch (e) {}
  }

  function restoreWorldPosts() {
    try {
      const cached = (window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.get("zml_world_feed_posts")) ||
                     JSON.parse(localStorage.getItem("zml_world_saved_posts") || "null");
      if (Array.isArray(cached) && cached.length) {
        window.worldPosts.length = 0;
        cached.forEach(x => window.worldPosts.push(x));
      }
    } catch (e) {}
  }

  function saveWorldProfile() {
    try { localStorage.setItem('zml_world_profile', JSON.stringify(worldProfile)); } catch (e) {}
  }

  window.worldToggleProfilePanel = function () {
    showProfileSettings = !showProfileSettings;
    window.renderWorldConsole();
  };

  window.worldUploadAvatar = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      worldProfile.avatar = e.target.result;
      saveWorldProfile();
      window.worldPosts.forEach(p => { if (p.author === worldProfile.handle) p.avatar = worldProfile.avatar; });
      window.renderWorldConsole();
    };
    reader.readAsDataURL(file);
  };

  window.worldSaveSettings = function () {
    const hIn = document.getElementById('worldSetHandle');
    const bIn = document.getElementById('worldSetBio');
    const oldHandle = worldProfile.handle;
    if (hIn && hIn.value.trim()) {
      const clean = hIn.value.trim();
      worldProfile.handle = clean.startsWith('@') ? clean : '@' + clean;
    }
    if (bIn) worldProfile.bio = bIn.value.trim() || 'CoRe7 Mesh Node';
    window.worldPosts.forEach(p => {
      if (p.author === oldHandle) {
        p.author = worldProfile.handle;
        p.avatar = worldProfile.avatar;
      }
    });
    saveWorldProfile();
    showProfileSettings = false;
    window.renderWorldConsole();
  };

  window.worldToggleSetting = function (key) {
    worldProfile[key] = !worldProfile[key];
    saveWorldProfile();
    window.renderWorldConsole();
  };

  window.worldPurgeAllPosts = function () {
    window.worldPosts.length = 0;
    window.persistWorldPosts();
    window.renderWorldFeed();
  };

  window.worldAttachPhoto = function (file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = function(ev){ pendingPhoto = ev.target.result; };
    r.readAsDataURL(file);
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
    const hub = hubEl ? hubEl.value : 'Accra Hub';

    if (!text && !pendingPhoto && !pendingVideo) return;

    const cat = price ? 'MARKET' : (pendingPhoto || pendingVideo ? 'MEDIA' : 'HUB');
    window.worldPosts.unshift({
      id: Date.now(),
      author: worldProfile.handle,
      avatar: worldProfile.avatar,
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
    window.persistWorldPosts();
    window.renderWorldFeed();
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
    window.persistWorldPosts();
    window.renderWorldFeed();
  };

  window.worldToggleLike = function (id) {
    const p = window.worldPosts.find(x => x.id === id);
    if (!p) return;
    p.liked = !p.liked;
    p.likes += p.liked ? 1 : -1;
    window.persistWorldPosts();
    window.renderWorldFeed();
  };

  window.worldAddComment = function (id) {
    const p = window.worldPosts.find(x => x.id === id);
    if (!p) return;
    const reply = prompt(`Reply to ${p.author}:`);
    if (reply && reply.trim()) {
      p.comments.push(`${worldProfile.handle}: ${reply.trim()}`);
      window.renderWorldFeed();
    }
  };

  window.worldSharePost = function (id) {
    const p = window.worldPosts.find(x => x.id === id);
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
    const idx = window.worldPosts.findIndex(x => x.id === id);
    if (idx !== -1) {
      window.worldPosts.splice(idx, 1);
      window.renderWorldFeed();
    }
  };

  function avatarBadge(src, name, size) {
    if (src) {
      return `<img src="${src}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;border:1.5px solid #38bdf8;flex-shrink:0;">`;
    }
    const letter = (name || 'Z').replace('@', '').charAt(0).toUpperCase();
    return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,#0284c7,#10b981);color:#fff;font-weight:800;font-size:${Math.round(size * 0.45)}px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${letter}</div>`;
  }

  window.renderWorldFeed = function() {
    const feed = document.getElementById('worldFeedList');
    if (!feed) return;
    const filtered = window.worldPosts.filter(p => {
      if (!worldProfile.showMarket && (p.price || p.cat === 'MARKET')) return false;
      if (worldFilterCat === 'ALL') return true;
      if (worldFilterCat === 'MARKET') return Boolean(p.price) || p.cat === 'MARKET';
      if (worldFilterCat === 'HUB') return p.cat === 'HUB' || p.hub.includes('Hub');
      if (worldFilterCat === 'MEDIA') return Boolean(p.photo || p.video);
      return true;
    });

    if (!filtered.length) {
      feed.innerHTML = `<div style="text-align:center;color:#64748b;font-size:11.5px;padding:16px;">No posts in this feed. Share an update above!</div>`;
      return;
    }

    feed.innerHTML = filtered.map(p => `
      <div style="background:#0f172a;border:1px solid ${p.price ? '#10b981' : '#1e293b'};border-radius:12px;padding:11px;margin-bottom:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
          <div style="display:flex;align-items:center;gap:7px;min-width:0;">
            ${avatarBadge(p.avatar, p.author, 28)}
            <div style="min-width:0;">
              <div style="font-size:12px;font-weight:800;color:#38bdf8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.author}</div>
              <div style="font-size:9.5px;color:#94a3b8;">${p.hub} • ${p.ts}</div>
            </div>
          </div>
          ${p.price ? `<span style="background:#065f46;color:#34d399;font-size:10.5px;font-weight:800;padding:2px 8px;border-radius:999px;flex-shrink:0;">₵${p.price}</span>` : ''}
        </div>

        <div style="font-size:12px;color:#f1f5f9;line-height:1.4;margin-bottom:7px;">${p.text}</div>

        ${p.photo ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));background:#020617;border:1px solid #1e293b;border-radius:10px;overflow:hidden;margin-bottom:7px;"><img src="${p.photo}" onclick="window.worldOpenPhoto(this.src)" style="width:100%;height:auto;max-height:78vh;object-fit:contain;display:block;margin:0 auto;cursor:zoom-in;filter:${worldNight70 ? 'brightness(1.65) contrast(1.50) sepia(1) hue-rotate(85deg) saturate(2.4)' : 'none'};"></div>` : ''}
        ${p.video ? `<video src="${p.video}" controls ${worldProfile.autoPlayVideo ? 'autoplay muted' : ''} playsinline style="width:100%;max-height:220px;border-radius:8px;margin-bottom:7px;background:#020617;"></video>` : ''}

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
          ${(p.isMine || sessionStorage.getItem("ZML_INVENTOR_AUTH")==="1") ? `<button type="button" onclick="window.worldDeletePost(${p.id})" title="Delete Post" style="${p.price ? '' : 'margin-left:auto;'}background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">🗑️</button>` : ''}
        </div>
      </div>
    `).join('');
  }

  window.renderWorldConsole = function () {
    restoreWorldPosts();
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    scr.innerHTML = `
      <div style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <!-- Header with Avatar, Profile & Settings Toggle -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            ${avatarBadge(worldProfile.avatar, worldProfile.handle, 34)}
            <div style="min-width:0;">
              <div style="font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🌐 ZorMeLo World • ${worldProfile.handle}</div>
              <div style="font-size:10px;color:#34d399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${worldProfile.bio}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:5px;flex-shrink:0;">
            <button type="button" onclick="window.worldToggleProfilePanel()" style="background:${showProfileSettings ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #2d3b55;border-radius:8px;padding:5px 8px;font-size:11px;font-weight:700;">👤⚙️</button>
            <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- Collapsible Profile Picture & World Settings Drawer -->
        ${showProfileSettings ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;margin-bottom:8px;">
            <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:8px;">👤 PROFILE PICTURE &amp; WORLD SETTINGS</div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
              ${avatarBadge(worldProfile.avatar, worldProfile.handle, 46)}
              <div style="display:flex;flex-direction:column;gap:5px;flex:1;">
                <label style="background:#0284c7;color:#fff;border-radius:7px;padding:5px 10px;font-size:11px;font-weight:800;text-align:center;cursor:pointer;">
                  📷 Upload Profile Picture
                  <input type="file" accept="image/*" onchange="window.worldUploadAvatar(this.files[0])" style="display:none;">
                </label>
                ${worldProfile.avatar ? `<button type="button" onclick="worldProfile.avatar='';saveWorldProfile();window.renderWorldConsole();" style="background:#1e293b;color:#fca5a5;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:10px;">Remove Picture</button>` : ''}
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
              <input id="worldSetHandle" value="${worldProfile.handle}" placeholder="@handle" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11.5px;">
              <input id="worldSetBio" value="${worldProfile.bio}" placeholder="Bio & Hub Location" style="background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11.5px;">
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">
              <button type="button" onclick="window.worldToggleSetting('showMarket')" style="background:#162033;color:${worldProfile.showMarket ? '#34d399' : '#94a3b8'};border:1px solid #2d3b55;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">🛒 Market: ${worldProfile.showMarket ? 'ON' : 'OFF'}</button>
              <button type="button" onclick="window.worldToggleSetting('autoPlayVideo')" style="background:#162033;color:${worldProfile.autoPlayVideo ? '#34d399' : '#94a3b8'};border:1px solid #2d3b55;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">🎬 Auto-Play: ${worldProfile.autoPlayVideo ? 'ON' : 'OFF'}</button>
              ${sessionStorage.getItem("ZML_INVENTOR_AUTH")==="1" ? `<button type="button" onclick="window.worldPurgeAllPosts()" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">🗑️ Purge Feed</button>` : ''}
            </div>
            <button type="button" onclick="window.worldSaveSettings()" style="width:100%;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:6px;font-size:11.5px;font-weight:800;">✓ Save Profile &amp; Settings</button>
          </div>
        ` : ''}

        <!-- Composer Card -->
        <div style="background:#0b1324;border:1px solid #1e293b;border-radius:12px;padding:9px;margin-bottom:8px;">
          <textarea id="worldPostText" rows="2" placeholder="Share an update, picture, video, or GHS listing..." style="width:100%;box-sizing:border-box;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px;font-size:12px;margin-bottom:6px;"></textarea>
          <div id="worldAttachPreview" style="display:none;align-items:center;justify-content:space-between;background:#0f172a;padding:4px 8px;border-radius:6px;margin-bottom:6px;"></div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
            <select id="worldPostHub" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:5px 6px;font-size:10.5px;font-weight:700;">
              <option value="Accra Hub">🏘️ Accra, Ghana</option>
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
        <div id="worldFeedList" style="display:flex;flex-direction:column;gap:14px;"></div>
      </div>
    `;
    window.persistWorldPosts();
    window.renderWorldFeed();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.world = { title: '🌐 ZorMeLo World', html: '' };

  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'world') window.renderWorldConsole();
    };
  }
})();

/* === ZORMELO WORLD LIVE CROSS-PHONE SOCIAL FEED MESH (0B SERVER DISK) === */
(function(){
  const W_URL = "https://" + "ntfy.sh/zormelo_core7_world_feed_70";
  const SEEN = new Set();
  function bcast(pkt){ try{ fetch(W_URL, { method: "POST", body: JSON.stringify(pkt) }).catch(()=>{}); }catch(e){} }

  const es = new EventSource(W_URL + "/sse?since=24h");
  es.onmessage = function(ev){
    try{
      const env = JSON.parse(ev.data); if(!env.message || SEEN.has(env.id)) return;
      SEEN.add(env.id);
      const pkt = JSON.parse(env.message);
      if(pkt.op === "POST" && pkt.post && !window.worldPosts.some(x => x.id === pkt.post.id)){
        const incoming = Object.assign({}, pkt.post, { isMine: false, liked: false });
        window.worldPosts.unshift(incoming);
        if(typeof persistWorldPosts === "function") window.persistWorldPosts();
        if(typeof renderWorldFeed === "function") window.renderWorldFeed();
      } else if(pkt.op === "LIKE"){
        const p = window.worldPosts.find(x => x.id === pkt.id);
        if(p && typeof pkt.likes === "number"){ p.likes = pkt.likes; if(typeof renderWorldFeed === "function") window.renderWorldFeed(); }
      } else if(pkt.op === "COMMENT" && pkt.line){
        const p = window.worldPosts.find(x => x.id === pkt.id);
        if(p && !p.comments.includes(pkt.line)){ p.comments.push(pkt.line); if(typeof persistWorldPosts === "function") window.persistWorldPosts(); if(typeof renderWorldFeed === "function") window.renderWorldFeed(); }
      }
    }catch(e){}
  };

  const origPub = window.worldPublish;
  window.worldPublish = function(){
    const beforeId = (window.worldPosts||[])[0] ? (window.worldPosts||[])[0].id : null;
    if(origPub) origPub.apply(this, arguments);
    const newest = (window.worldPosts||[])[0];
    if(newest && newest.id !== beforeId){
      const lite = Object.assign({}, newest);
      if(lite.media && lite.media.length > 3800) lite.media = "";
      bcast({ op: "POST", post: lite });
    }
  };

  const origLike = window.worldToggleLike;
  window.worldToggleLike = function(id){
    if(origLike) origLike.apply(this, arguments);
    const p = window.worldPosts.find(x => x.id === id);
    if(p) bcast({ op: "LIKE", id: p.id, likes: p.likes });
  };

  const origCom = window.worldAddComment;
  window.worldAddComment = function(id){
    const p = window.worldPosts.find(x => x.id === id);
    const prevLen = p ? p.comments.length : 0;
    if(origCom) origCom.apply(this, arguments);
    if(p && p.comments.length > prevLen){
      bcast({ op: "COMMENT", id: p.id, line: p.comments[p.comments.length - 1] });
    }
  };
})();
