(function () {
  let pendingMedia = { type: '', src: '' };

  function getWorldPosts() {
    try { return JSON.parse(localStorage.getItem('zml_world_posts') || '[]'); }
    catch (e) { return []; }
  }

  function saveWorldPosts(list) {
    localStorage.setItem('zml_world_posts', JSON.stringify(list.slice(0, 50)));
    renderWorldPosts();
  }

  window.worldToggleProfileEdit = function () {
    const inp = document.querySelector('#activeScreen input[placeholder*="Price"], #activeScreen input[type="text"]');
    const current = localStorage.getItem('zml_world_identity') || 'Global Edge Node';
    const next = prompt('Update World Node Identity:', current);
    if (next && next.trim()) {
      localStorage.setItem('zml_world_identity', next.trim());
      alert('✔ Node Identity updated: ' + next.trim());
    }
  };

  window.worldSetAvatar = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      localStorage.setItem('zml_world_avatar', e.target.result);
      const img = document.querySelector('#activeScreen img');
      if (img) img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  window.worldAttachPhoto = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      pendingMedia = { type: 'image', src: e.target.result };
      updateMediaBadge('🖼 Photo attached: ' + file.name);
    };
    reader.readAsDataURL(file);
  };

  window.worldAttachVideoPath = function () {
    const choice = prompt('Paste Video URL/Path (https://...mp4) or leave blank to pick a local video file:');
    if (choice && choice.trim()) {
      pendingMedia = { type: 'video', src: choice.trim() };
      updateMediaBadge('🎬 Video Path linked: ' + choice.trim());
      return;
    }
    const picker = document.createElement('input');
    picker.type = 'file';
    picker.accept = 'video/*';
    picker.onchange = () => {
      const f = picker.files && picker.files[0];
      if (!f) return;
      pendingMedia = { type: 'video', src: URL.createObjectURL(f), name: f.name };
      updateMediaBadge('🎬 Video file loaded: ' + f.name);
    };
    picker.click();
  };

  function updateMediaBadge(msg) {
    let badge = document.getElementById('worldMediaStatus');
    if (!badge) {
      const ta = document.querySelector('#activeScreen textarea');
      if (!ta) return;
      badge = document.createElement('div');
      badge.id = 'worldMediaStatus';
      badge.style.cssText = 'font-size:11px;color:#38bdf8;margin-top:6px;font-weight:600;';
      ta.parentElement.appendChild(badge);
    }
    badge.textContent = msg;
  }

  window.worldPublish = function () {
    const ta = document.querySelector('#activeScreen textarea');
    const priceInp = document.querySelector('#activeScreen input[placeholder*="Price"]');
    const text = ta ? ta.value.trim() : '';
    const price = priceInp ? priceInp.value.trim() : '';
    if (!text && !pendingMedia.src) return alert('Write a broadcast message or attach a photo/video path first.');

    const posts = getWorldPosts();
    posts.unshift({
      id: 'post_' + Date.now(),
      author: localStorage.getItem('zml_world_identity') || 'Global Edge Node',
      text,
      price,
      mediaType: pendingMedia.type,
      mediaSrc: pendingMedia.src,
      ts: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC'
    });
    if (ta) ta.value = '';
    if (priceInp) priceInp.value = '';
    pendingMedia = { type: '', src: '' };
    updateMediaBadge('');
    saveWorldPosts(posts);
  };

  window.worldDeletePost = function (id) {
    const next = getWorldPosts().filter(p => p.id !== id);
    saveWorldPosts(next);
  };

  window.worldFilter = function (tag) {
    document.querySelectorAll('.zml-world-post-card').forEach(el => {
      el.style.display = (!tag || tag === 'all' || el.textContent.toLowerCase().includes(tag.toLowerCase())) ? '' : 'none';
    });
  };

  function renderWorldPosts() {
    const screen = document.getElementById('activeScreen');
    if (!screen || !screen.innerText.includes('ZorMeLo World')) return;

    // Inject Video Path button beside Attach Photo if missing
    const attachBtn = Array.from(screen.querySelectorAll('button')).find(b => b.textContent.includes('Attach Photo'));
    if (attachBtn && !document.getElementById('worldVideoPathBtn')) {
      const vBtn = document.createElement('button');
      vBtn.id = 'worldVideoPathBtn';
      vBtn.type = 'button';
      vBtn.style.cssText = attachBtn.style.cssText;
      vBtn.innerHTML = '🎬 Video Path';
      vBtn.onclick = window.worldAttachVideoPath;
      attachBtn.parentElement.insertBefore(vBtn, attachBtn.nextSibling);
    }

    let container = document.getElementById('zmlWorldPublishedFeed');
    if (!container) {
      container = document.createElement('div');
      container.id = 'zmlWorldPublishedFeed';
      container.style.cssText = 'margin-top:12px;display:flex;flex-direction:column;gap:10px;';
      screen.appendChild(container);
    }

    const posts = getWorldPosts();
    container.innerHTML = posts.map(p => `
      <div class="feed-item zml-world-post-card" style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <div>
            <strong style="color:#f8fafc;font-size:13px;">${p.author}</strong>
            <div style="font-size:10.5px;color:#94a3b8;">${p.ts} ${p.price ? '• <span style="color:#10b981;font-weight:700;">GHS ₵' + p.price + '</span>' : ''}</div>
          </div>
          <button type="button" onclick="worldDeletePost('${p.id}')" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">🗑 Delete</button>
        </div>
        ${p.text ? `<div style="font-size:13px;color:#e2e8f0;line-height:1.45;margin-bottom:8px;">${p.text}</div>` : ''}
        ${p.mediaType === 'image' && p.mediaSrc ? `<img src="${p.mediaSrc}" style="width:100%;border-radius:10px;max-height:260px;object-fit:cover;" />` : ''}
        ${p.mediaType === 'video' && p.mediaSrc ? `<video src="${p.mediaSrc}" controls playsinline style="width:100%;border-radius:10px;max-height:260px;background:#000;"></video>` : ''}
      </div>
    `).join('');
  }

  new MutationObserver(renderWorldPosts).observe(document.documentElement, { childList: true, subtree: true });
})();

/* === RESTORE FULL ZORMELO WORLD (FACEBOOK-STYLE FEED, MARKET & HUBS) === */
window.SCREENS = window.SCREENS || {};
window.SCREENS.world = {
  title: '🌐 ZorMeLo World',
  html: `
    <div style="background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:10px;margin-bottom:8px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
        <span style="font-size:11px;font-weight:800;color:#38bdf8;letter-spacing:0.3px;">🌍 SOCIAL FEED • MARKET • HUBS (0B DISK)</span>
        <button type="button" onclick="if(typeof worldToggleProfileEdit==='function')worldToggleProfileEdit()" style="background:#1e293b;color:#34d399;border:1px solid #334155;border-radius:7px;padding:3px 8px;font-size:10px;font-weight:700;">👤 Edit Handle</button>
      </div>
      <textarea rows="2" placeholder="Share an update, listing, or broadcast across South Dayi & Global Mesh..." style="width:100%;box-sizing:border-box;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:12px;margin-bottom:6px;"></textarea>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <input type="text" placeholder="Price (₵)" style="width:82px;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 8px;font-size:11px;">
        <label style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:8px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;">
          📷 Photo
          <input type="file" accept="image/*" onchange="if(typeof worldAttachPhoto==='function')worldAttachPhoto(this.files[0])" style="display:none;">
        </label>
        <label style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:8px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;">
          🎬 Video
          <input type="file" accept="video/*" onchange="if(typeof worldAttachVideo==='function')worldAttachVideo(this.files[0])" style="display:none;">
        </label>
        <button type="button" onclick="if(typeof worldPublish==='function')worldPublish()" style="margin-left:auto;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:6px 14px;font-size:11.5px;font-weight:800;">📢 Post</button>
      </div>
    </div>

    <div style="display:flex;gap:6px;margin-bottom:8px;overflow-x:auto;">
      <button type="button" onclick="if(typeof worldFilter==='function')worldFilter('all')" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:800;">🌐 All Feed</button>
      <button type="button" onclick="if(typeof worldFilter==='function')worldFilter('GHS')" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;">🛒 Market (₵)</button>
      <button type="button" onclick="if(typeof worldFilter==='function')worldFilter('Hub')" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;">🏘️ South Dayi Hub</button>
      <button type="button" onclick="if(typeof openScreen==='function')openScreen('pulse')" style="background:#162033;color:#34d399;border:1px solid #2d3b55;border-radius:8px;padding:5px 11px;font-size:11px;font-weight:700;">💬 Pulse Chat</button>
    </div>

    <div id="worldFeedContainer" style="display:flex;flex-direction:column;gap:8px;">
      <div class="feed-item" style="background:#0f172a;border:1px solid #1e293b;border-radius:11px;padding:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
          <span style="font-size:12px;font-weight:800;color:#38bdf8;">@core7_node • South Dayi Hub</span>
          <span style="font-size:10px;color:#34d399;font-weight:700;">● LIVE MESH</span>
        </div>
        <div style="font-size:12px;color:#e2e8f0;line-height:1.4;">Welcome to ZorMeLo World — post updates, list items in ₵ (GHS), or share photos &amp; videos directly across the zero-disk mesh.</div>
      </div>
    </div>
  `
};

/* === FAILSAFE CORE ROUTER (ENSURES ALL 7 CORES ALWAYS OPEN ON TAP) === */
(function () {
  const nativeOpen = typeof window.openScreen === 'function' ? window.openScreen : null;

  window.openScreen = function (k) {
    const grid = document.getElementById('launcherGrid');
    const scr = document.getElementById('activeScreen');
    if (k === 'home') {
      if (grid) grid.style.display = 'grid';
      if (scr) { scr.classList.remove('active'); scr.style.display = 'none'; scr.innerHTML = ''; }
      return;
    }
    if (nativeOpen) {
      try {
        nativeOpen(k);
        if (scr && scr.classList.contains('active')) return;
      } catch (e) {}
    }
    if (scr && window.SCREENS && window.SCREENS[k]) {
      if (grid) grid.style.display = 'none';
      scr.innerHTML = `<div class="screen-head"><h2 style="margin:0;font-size:15px;">${window.SCREENS[k].title || k.toUpperCase()}</h2><button type="button" onclick="openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">◀ Back</button></div>${window.SCREENS[k].html || ''}`;
      scr.classList.add('active');
      scr.style.display = 'block';
    }
  };

  document.addEventListener('click', function (ev) {
    const card = ev.target && ev.target.closest('.core-card');
    if (!card) return;
    const oc = card.getAttribute('onclick') || '';
    const m = oc.match(/openScreen\(['"]([^'"]+)['"]\)/);
    if (m && m[1]) {
      ev.preventDefault();
      window.openScreen(m[1]);
    }
  }, true);
})();

/* === FAILSAFE CORE ROUTER (ENSURES ALL 7 CORES ALWAYS OPEN ON TAP) === */
(function () {
  const nativeOpen = typeof window.openScreen === 'function' ? window.openScreen : null;

  window.openScreen = function (k) {
    const grid = document.getElementById('launcherGrid');
    const scr = document.getElementById('activeScreen');
    if (k === 'home') {
      if (grid) grid.style.display = 'grid';
      if (scr) { scr.classList.remove('active'); scr.style.display = 'none'; scr.innerHTML = ''; }
      return;
    }
    if (nativeOpen) {
      try {
        nativeOpen(k);
        if (scr && scr.classList.contains('active')) return;
      } catch (e) {}
    }
    if (scr && window.SCREENS && window.SCREENS[k]) {
      if (grid) grid.style.display = 'none';
      scr.innerHTML = `<div class="screen-head"><h2 style="margin:0;font-size:15px;">${window.SCREENS[k].title || k.toUpperCase()}</h2><button type="button" onclick="openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">◀ Back</button></div>${window.SCREENS[k].html || ''}`;
      scr.classList.add('active');
      scr.style.display = 'block';
    }
  };

  document.addEventListener('click', function (ev) {
    const card = ev.target && ev.target.closest('.core-card');
    if (!card) return;
    const oc = card.getAttribute('onclick') || '';
    const m = oc.match(/openScreen\(['"]([^'"]+)['"]\)/);
    if (m && m[1]) {
      ev.preventDefault();
      window.openScreen(m[1]);
    }
  }, true);
})();
