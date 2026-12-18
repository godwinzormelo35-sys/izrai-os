(function () {
  const PROFILE_KEY = 'zormelo_core7_universal_profile_v1';
  const TARGET_INBOX_KEY = 'zormelo_core_inbox_v1';
  const DROPBOX_TOKEN_KEY = 'zormelo_dropbox_token_v1';

  const CORE_TARGETS = [
    { id: 'pulse', label: '💬 Pulse' },
    { id: 'world', label: '🌍 World' },
    { id: 'lens', label: '📷 Multi-Lens' },
    { id: 'talk', label: '🎬 StreamTalk' },
    { id: 'direct', label: '💼 Direct' },
    { id: 'tube', label: '📺 Tube' },
    { id: 'search', label: '🔍 Search' },
    { id: 'zai', label: '🌐 ZAi Universal' }
  ];

  const PRO_SUITES = [
    { id: 'pulseHybridMessenger', label: '💬 Pulse Messenger & Calls' },
    { id: 'worldProToolbar', label: '🎙️ World Voice, Escrow & TTL' },
    { id: 'lensCamMgmtPanel', label: '☀️ Day/Night, Zoom & Recorder' },
    { id: 'streamTalkProSuite', label: '🌊 18 Live Scenes & Studio' },
    { id: 'directExecutiveSuite', label: '🎓 STEM Solver, Leaders & Jobs' },
    { id: 'tubeProSuite', label: '🎭 7 Cultural Halls & Studio' },
    { id: 'searchProSuite', label: '🌐 Quick U₁₀ Queries & ZAi' }
  ];

  // Global Mobile Alignment & Anti-Clipping Styles across all 7 Cores
  function injectGlobalAlignmentCSS() {
    if (document.getElementById('core7GlobalLayoutCSS')) return;
    const style = document.createElement('style');
    style.id = 'core7GlobalLayoutCSS';
    style.textContent = `
      /* Prevent top bar (Core7 Admin Blind Deaf ISO) from clipping on narrow phones */
      header nav, header > div:first-child {
        display: flex !important;
        flex-wrap: nowrap !important;
        gap: 4px !important;
        overflow-x: auto !important;
      }
      header button {
        padding-left: 8px !important;
        padding-right: 8px !important;
        font-size: 11px !important;
        white-space: nowrap !important;
        flex-shrink: 1 !important;
      }
      /* Keep Share Room / Join / Call buttons crisp and aligned */
      #pulseShareJoinRow {
        display: grid !important;
        grid-template-columns: auto 1fr auto !important;
        align-items: center !important;
        gap: 6px !important;
      }
      #pulseShareJoinRow button, #pulseShareJoinRow input {
        white-space: nowrap !important;
        min-width: 0 !important;
        height: 38px !important;
        box-sizing: border-box !important;
      }
      /* Neat single-row labels in Pulse Settings */
      #pulseSettingsDrawer label {
        white-space: nowrap !important;
        font-size: 10.5px !important;
      }
      /* Uniform card spacing across all 7 Cores */
      .core7-universal-identity-bar select,
      .core7-suite-dropdown {
        cursor: pointer;
        outline: none;
      }
    `;
    document.head.appendChild(style);
  }

  let profile = Object.assign({
    name: 'Global Edge Node',
    handle: '@core7_node',
    avatar: ''
  }, (() => {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}'); } catch (e) { return {}; }
  })());

  let coreInbox = (() => {
    try { return JSON.parse(localStorage.getItem(TARGET_INBOX_KEY) || '{}'); } catch (e) { return {}; }
  })();

  function saveProfile() {
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch (e) {}
    syncAllAvatars();
  }

  function saveInbox() {
    try { localStorage.setItem(TARGET_INBOX_KEY, JSON.stringify(coreInbox)); } catch (e) {}
  }

  function avatarHtml(size = 30) {
    if (profile.avatar) {
      return `<img src="${profile.avatar}" alt="Avatar" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;border:1.5px solid #38bdf8;flex-shrink:0;" />`;
    }
    const initials = (profile.name || 'Z').slice(0, 2).toUpperCase();
    return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,#0284c7,#10b981);color:#fff;font-weight:800;font-size:${Math.floor(size * 0.4)}px;display:flex;align-items:center;justify-content:center;border:1.5px solid #38bdf8;flex-shrink:0;">${initials}</div>`;
  }

  function compressAvatarFile(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 180;
        canvas.height = 180;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 180, 180);
        cb(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  
  function injectHomeLauncherProfileCard() {
    if (document.getElementById("core7HomeProfileHero")) return;
    const pulseEl = Array.from(document.querySelectorAll("*")).find(
      el => el.children.length === 0 && el.textContent.trim() === "ZorMeLo Pulse"
    );
    const pulseCard = pulseEl ? pulseEl.closest("div[onclick], button, a, div[style*=\"border\"]") : null;
    if (!pulseCard || !pulseCard.parentElement) return;

    const hero = document.createElement("div");
    hero.id = "core7HomeProfileHero";
    hero.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:10px;background:linear-gradient(135deg,#0f172a,#0b1324);border:1px solid #38bdf8;border-radius:14px;padding:10px 12px;margin-bottom:10px;cursor:pointer;";
    hero.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <div class="core7-universal-avatar-slot" data-size="46">${avatarHtml(46)}</div>
        <div style="min-width:0;">
          <div class="core7-universal-name-slot" style="font-size:13.5px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${profile.name}</div>
          <div style="font-size:10.5px;color:#38bdf8;">${profile.handle} · Tap to set Profile Picture</div>
        </div>
      </div>
      <span style="background:#0284c7;color:#fff;border-radius:8px;padding:5px 9px;font-size:10.5px;font-weight:700;flex-shrink:0;">📸 Photo</span>
    `;

    const fileInp = document.createElement("input");
    fileInp.type = "file";
    fileInp.accept = "image/*";
    fileInp.style.display = "none";
    hero.appendChild(fileInp);

    hero.onclick = () => fileInp.click();
    fileInp.onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      compressAvatarFile(f, (dataUrl) => {
        profile.avatar = dataUrl;
        const newName = prompt("Enter your Display Name:", profile.name);
        if (newName && newName.trim()) profile.name = newName.trim();
        saveProfile();
        if (window.sweepAllSevenCores) window.sweepAllSevenCores(false);
      });
    };

    pulseCard.parentElement.insertBefore(hero, pulseCard);
  }

  function syncAllAvatars() {
    document.querySelectorAll(".core7-universal-avatar-slot").forEach(slot => { const sz = Number(slot.dataset.size) || 32; slot.innerHTML = avatarHtml(sz); });
    document.querySelectorAll('.core7-universal-avatar-slot').forEach(slot => {
      slot.innerHTML = avatarHtml(30);
    });
    document.querySelectorAll('.core7-universal-name-slot').forEach(slot => {
      slot.textContent = profile.name;
    });
  }

  function buildFullSnapshotPayload() {
    return {
      system: 'ZorMeLo CoRe7.OS',
      exportedAt: new Date().toISOString(),
      profile,
      coreInbox,
      cvProfile: (() => { try { return JSON.parse(localStorage.getItem('zormelo_direct_cv_profile') || '{}'); } catch (e) { return {}; } })(),
      pulseSettings: (() => { try { return JSON.parse(localStorage.getItem('zormelo_pulse_settings') || '{}'); } catch (e) { return {}; } })()
    };
  }

  function applySnapshotPayload(data) {
    if (!data || typeof data !== 'object') return;
    if (data.profile) { profile = Object.assign(profile, data.profile); saveProfile(); }
    if (data.coreInbox) { coreInbox = data.coreInbox; saveInbox(); }
    if (data.cvProfile) { try { localStorage.setItem('zormelo_direct_cv_profile', JSON.stringify(data.cvProfile)); } catch (e) {} }
    if (data.pulseSettings) { try { localStorage.setItem('zormelo_pulse_settings', JSON.stringify(data.pulseSettings)); } catch (e) {} }
  }

  async function uploadToDropbox(token, statusEl) {
    if (!token) { statusEl.textContent = '⚠ Enter your Dropbox Access Token first.'; statusEl.style.color = '#fbbf24'; return; }
    statusEl.textContent = '⏳ Uploading CoRe7 snapshot to Dropbox...';
    statusEl.style.color = '#38bdf8';
    try {
      const res = await fetch('https://dropboxapi.com', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + token,
          'Content-Type': 'application/octet-stream',
          'Dropbox-API-Arg': JSON.stringify({ path: '/ZorMeLo_CoRe7/zormelo_core7_latest.json', mode: 'overwrite', autorename: false, mute: true })
        },
        body: JSON.stringify(buildFullSnapshotPayload(), null, 2)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const meta = await res.json();
      statusEl.textContent = `✔ Synced to Dropbox (${meta.path_display || '/ZorMeLo_CoRe7/zormelo_core7_latest.json'})`;
      statusEl.style.color = '#10b981';
    } catch (e) {
      statusEl.textContent = '❌ Dropbox upload failed: ' + e.message;
      statusEl.style.color = '#ef4444';
    }
  }

  async function restoreFromDropbox(token, statusEl) {
    if (!token) { statusEl.textContent = '⚠ Enter your Dropbox Access Token first.'; statusEl.style.color = '#fbbf24'; return; }
    statusEl.textContent = '⏳ Downloading snapshot from Dropbox...';
    statusEl.style.color = '#38bdf8';
    try {
      const res = await fetch('https://dropboxapi.com', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + token,
          'Dropbox-API-Arg': JSON.stringify({ path: '/ZorMeLo_CoRe7/zormelo_core7_latest.json' })
        }
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      applySnapshotPayload(data);
      statusEl.textContent = `✔ Restored CoRe7 snapshot (${data.exportedAt || 'Verified'})`;
      statusEl.style.color = '#10b981';
    } catch (e) {
      statusEl.textContent = '❌ Dropbox restore failed: ' + e.message;
      statusEl.style.color = '#ef4444';
    }
  }

  function openDropboxVaultModal() {
    let modal = document.getElementById('core7DropboxModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'core7DropboxModal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.9);z-index:100001;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
      document.body.appendChild(modal);
    }
    const savedToken = localStorage.getItem(DROPBOX_TOKEN_KEY) || '';
    modal.innerHTML = `
      <div style="width:100%;max-width:400px;background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:14px;color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-size:13.5px;font-weight:800;color:#38bdf8;">☁️ Dropbox Cloud Vault Sync</span>
          <button type="button" id="closeDropboxModalBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:7px;padding:4px 9px;font-size:11px;font-weight:700;">✕</button>
        </div>
        <div style="font-size:10.5px;color:#94a3b8;margin-bottom:8px;">Sync your Profile Picture, Verified CV, Pulse Settings &amp; Core Inbox directly to Dropbox (/ZorMeLo_CoRe7/).</div>
        <input id="dropboxTokenInput" type="password" value="${savedToken}" placeholder="Paste Dropbox App Access Token..." style="width:100%;box-sizing:border-box;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:8px;font-size:11px;margin-bottom:8px;" />
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button type="button" id="dbxUploadBtn" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">☁️ Backup Now</button>
          <button type="button" id="dbxRestoreBtn" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">📥 Restore Cloud</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button type="button" id="dbxLocalExportBtn" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:10.5px;font-weight:700;">⬇️ Local .JSON</button>
          <button type="button" id="dbxLocalImportBtn" style="flex:1;background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:8px;padding:7px;font-size:10.5px;font-weight:700;">📂 Load .JSON</button>
          <input type="file" id="dbxLocalFileInp" accept=".json,application/json" style="display:none;" />
        </div>
        <div id="dropboxSyncStatus" style="font-size:10.5px;color:#38bdf8;">Ready • Token stored locally only.</div>
      </div>
    `;
    modal.style.display = 'flex';
    const tokenInp = document.getElementById('dropboxTokenInput');
    const statusEl = document.getElementById('dropboxSyncStatus');
    document.getElementById('closeDropboxModalBtn').onclick = () => { modal.style.display = 'none'; };
    tokenInp.oninput = () => { try { localStorage.setItem(DROPBOX_TOKEN_KEY, tokenInp.value.trim()); } catch (e) {} };
    document.getElementById('dbxUploadBtn').onclick = () => uploadToDropbox(tokenInp.value.trim(), statusEl);
    document.getElementById('dbxRestoreBtn').onclick = () => restoreFromDropbox(tokenInp.value.trim(), statusEl);
    document.getElementById('dbxLocalExportBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(buildFullSnapshotPayload(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `zormelo-core7-vault-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      statusEl.textContent = '✔ Local JSON snapshot downloaded.';
    };
    document.getElementById('dbxLocalImportBtn').onclick = () => document.getElementById('dbxLocalFileInp').click();
    document.getElementById('dbxLocalFileInp').onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try { applySnapshotPayload(JSON.parse(r.result)); statusEl.textContent = '✔ Snapshot restored from file!'; statusEl.style.color = '#10b981'; }
        catch (err) { statusEl.textContent = '❌ Invalid JSON snapshot file.'; }
      };
      r.readAsText(f);
    };
  }

  function detectCurrentCoreId() {
    const txt = document.body.innerText || '';
    if (/ZorMeLo Pulse|API-01/i.test(txt)) return 'pulse';
    if (/ZorMeLo World|Situational Field Broadcast/i.test(txt)) return 'world';
    if (/ZorMeLo Lens|Multi-Lens|API-03/i.test(txt)) return 'lens';
    if (/StreamTalk|API-04/i.test(txt)) return 'talk';
    if (/ZorMeLo Direct|API-05/i.test(txt)) return 'direct';
    if (/ZorMeLo Tube|API-09/i.test(txt)) return 'tube';
    if (/ZorMeLo Search|API-06\/07\/08/i.test(txt)) return 'search';
    return 'pulse';
  }

  function routePostToSpecificCore(targetId, sourceCore, text) {
    const entry = {
      id: Date.now() + Math.random(),
      source: sourceCore,
      author: profile.name,
      avatar: profile.avatar,
      text: text,
      time: new Date().toISOString().slice(11, 19) + 'Z'
    };
    coreInbox[targetId] = coreInbox[targetId] || [];
    coreInbox[targetId].unshift(entry);
    saveInbox();
    if (navigator.vibrate) { try { navigator.vibrate([70, 35, 110]); } catch (e) {} }

    if (targetId === 'zai' && typeof window.openZaiUniversal === 'function') {
      window.openZaiUniversal();
      setTimeout(() => {
        const zInp = document.getElementById('zaiUniversalSearchInput');
        if (zInp) zInp.value = text.slice(0, 120);
      }, 150);
      return;
    }

    if (typeof window.openScreen === 'function') window.openScreen(targetId);

    setTimeout(() => {
      const targetInput = Array.from(document.querySelectorAll('textarea, input[type="text"], input:not([type])')).find(
        el => el.offsetParent !== null && !el.id.includes('Join') && !el.id.includes('Search') && !el.id.includes('cv')
      );
      if (targetInput && !targetInput.value) targetInput.value = `[From ${sourceCore}] ${text}`;
    }, 200);
  }

  function renderCoreSpecificInbox(box) {
    const coreId = detectCurrentCoreId();
    const list = coreInbox[coreId] || [];
    if (!list.length) {
      box.innerHTML = `<div style="font-size:11px;color:#94a3b8;text-align:center;padding:6px;">No shared messages in ${coreId.toUpperCase()} inbox yet.</div>`;
      return;
    }
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:700;color:#10b981;">📥 INBOX (${list.length})</span>
        <button type="button" class="core7-clear-inbox-btn" style="background:transparent;color:#94a3b8;border:none;font-size:10px;">Clear</button>
      </div>
      ${list.map(post => `
        <div style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:6px 8px;margin-bottom:5px;">
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:10px;color:#38bdf8;margin-bottom:3px;">
            <span><strong>${post.author}</strong> · From ${post.source}</span>
            <span style="color:#64748b;">${post.time}</span>
          </div>
          <div style="font-size:11px;color:#f1f5f9;margin-bottom:4px;">${post.text}</div>
          <div style="display:flex;gap:6px;justify-content:flex-end;">
            <button type="button" class="core7-inbox-del-btn" data-id="${post.id}" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:5px;padding:2px 7px;font-size:9.5px;font-weight:700;">🗑️ Delete</button>
          </div>
        </div>
      `).join('')}
    `;
    box.querySelector('.core7-clear-inbox-btn').onclick = () => { coreInbox[coreId] = []; saveInbox(); box.style.display = 'none'; };
    box.querySelectorAll('.core7-inbox-del-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-id');
        coreInbox[coreId] = list.filter(p => String(p.id) !== id);
        saveInbox();
        renderCoreSpecificInbox(box);
      };
    });
  }

  function injectUniversalCoreHeader() {
    const backBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.offsetParent !== null && /Back/i.test(b.textContent)
    );
    if (!backBtn) return;

    const headerRow = backBtn.parentElement;
    if (!headerRow || headerRow.parentElement.querySelector('.core7-universal-identity-bar')) return;

    const titleEl = headerRow.querySelector('h1, h2, h3, div, span');
    const coreName = titleEl ? titleEl.textContent.replace(/◀\s*Back/i, '').trim() : 'CoRe7 Module';
    const coreId = detectCurrentCoreId();
    const inboxCount = (coreInbox[coreId] || []).length;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="core7-universal-identity-bar" style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:6px 9px;margin:8px 0 8px 0;">
        <div style="display:flex;align-items:center;gap:7px;cursor:pointer;min-width:0;" class="core7-avatar-trigger" title="Tap to edit Profile">
          <div class="core7-universal-avatar-slot">${avatarHtml(30)}</div>
          <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span class="core7-universal-name-slot" style="font-size:11.5px;font-weight:700;color:#f8fafc;">${profile.name}</span>
          </div>
        </div>
        <div style="flex-shrink:0;">
          <input type="file" accept="image/*" class="core7-avatar-file-input" style="display:none;" />
          <select class="core7-header-dropdown" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;">
            <option value="">☰ Core Menu ▾</option>
            <optgroup label="Share Post To Individual Core">
              ${CORE_TARGETS.map(c => `<option value="SHARE:${c.id}">📤 Share → ${c.label}</option>`).join('')}
              <option value="SHARE:EXTERNAL">📲 Share Outside App</option>
            </optgroup>
            <optgroup label="Account & Cloud">
              <option value="INBOX">📥 View Core Inbox (${inboxCount})</option>
              <option value="DROPBOX">☁️ Dropbox Cloud Sync</option>
              <option value="AVATAR">📸 Change Profile Photo</option>
            </optgroup>
          </select>
        </div>
      </div>
      <div class="core7-target-inbox-box" style="display:none;background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:8px;margin-bottom:8px;"></div>
    `;

    headerRow.parentElement.insertBefore(wrapper, headerRow.nextSibling);

    const fileInp = wrapper.querySelector('.core7-avatar-file-input');
    const inboxBox = wrapper.querySelector('.core7-target-inbox-box');
    const dropdown = wrapper.querySelector('.core7-header-dropdown');

    wrapper.querySelector('.core7-avatar-trigger').onclick = () => fileInp.click();
    fileInp.onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      compressAvatarFile(f, (dataUrl) => {
        profile.avatar = dataUrl;
        const newName = prompt('Confirm Display Name (or leave as is):', profile.name);
        if (newName && newName.trim()) profile.name = newName.trim();
        saveProfile();
      });
    };

    dropdown.onchange = async (e) => {
      const val = e.target.value;
      e.target.value = '';
      if (!val) return;
      if (val === 'AVATAR') fileInp.click();
      else if (val === 'DROPBOX') openDropboxVaultModal();
      else if (val === 'INBOX') {
        if (inboxBox.style.display === 'none') { renderCoreSpecificInbox(inboxBox); inboxBox.style.display = 'block'; }
        else inboxBox.style.display = 'none';
      } else if (val.startsWith('SHARE:')) {
        const dest = val.split(':')[1];
        const textInput = Array.from(document.querySelectorAll('textarea, input[type="text"], input:not([type])')).find(
          el => el.offsetParent !== null && el.value && el.value.trim().length > 0 && !el.id.includes('Join') && !el.id.includes('Search')
        );
        const msg = (textInput ? textInput.value.trim() : '') || prompt(`Write message from ${coreName} to share:`);
        if (!msg) return;
        if (dest === 'EXTERNAL') {
          if (navigator.share) { try { await navigator.share({ title: `ZorMeLo (${coreName})`, text: msg }); return; } catch (err) {} }
          if (navigator.clipboard) await navigator.clipboard.writeText(msg);
          alert('Copied to clipboard:\n\n' + msg);
        } else {
          routePostToSpecificCore(dest, coreName, msg);
        }
      }
    };
  }

  function wrapProSuitesInDropdownBox() {
    PRO_SUITES.forEach(cfg => {
      const suiteEl = document.getElementById(cfg.id);
      if (!suiteEl || suiteEl.dataset.dropdownWrapped) return;
      suiteEl.dataset.dropdownWrapped = '1';

      suiteEl.style.display = 'none';

      const selectBox = document.createElement('select');
      selectBox.className = 'core7-suite-dropdown';
      selectBox.style.cssText = 'width:100%;margin-top:10px;background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:10px;padding:10px 12px;font-size:11.5px;font-weight:700;';
      selectBox.innerHTML = `
        <option value="CLOSED">⚡ ${cfg.label} (Select to Open ▾)</option>
        <option value="OPEN">✅ Open ${cfg.label}</option>
        <option value="CLOSED">🙈 Collapse Panel</option>
      `;

      selectBox.onchange = (e) => {
        suiteEl.style.display = e.target.value === 'OPEN' ? 'block' : 'none';
      };

      suiteEl.parentElement.insertBefore(selectBox, suiteEl);
    });
  }

  function attachUniversalPostControls() {
    const selectors = [
      '.feed-item',
      '#pulseMessengerFeed > div',
      '#streamTalkCommentList > div',
      '#tubeChaptersList > div',
      '#directGlobalJobsContainer > div'
    ];

    document.querySelectorAll(selectors.join(',')).forEach(item => {
      if (item.dataset.core7PostBound) return;
      item.dataset.core7PostBound = '1';

      if (!item.querySelector(".core7-post-avatar-badge") && /You|Core7|Global Edge|@core7|SHA256|STREAMTALK|PULSE|WORLD/i.test(item.textContent)) {
        const badge = document.createElement("div");
        badge.className = "core7-post-avatar-badge";
        badge.style.cssText = "display:flex;align-items:center;gap:6px;margin-bottom:4px;";
        badge.innerHTML = `<span class="core7-universal-avatar-slot" data-size="22">${avatarHtml(22)}</span><span class="core7-universal-name-slot" style="font-size:10.5px;font-weight:700;color:#38bdf8;">${profile.name}</span>`;
        item.insertBefore(badge, item.firstChild);
      }


      const actionWrap = document.createElement('div');
      actionWrap.style.cssText = 'display:flex;gap:5px;justify-content:flex-end;margin-top:4px;align-items:center;';

      const postSelect = document.createElement('select');
      postSelect.style.cssText = 'background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:2px 6px;font-size:9.5px;font-weight:700;';
      postSelect.innerHTML = `
        <option value="">📤 Share to... ▾</option>
        ${CORE_TARGETS.map(c => `<option value="${c.id}">${c.label}</option>`).join('')}
        <option value="EXTERNAL">📲 External App</option>
      `;
      postSelect.onchange = async (e) => {
        const dest = e.target.value;
        e.target.value = '';
        if (!dest) return;
        const raw = item.innerText.replace(/📤 Share to\.\.\. ▾|🗑️/g, '').trim();
        if (dest === 'EXTERNAL') {
          if (navigator.share) { try { await navigator.share({ title: 'ZorMeLo Post', text: raw }); return; } catch (err) {} }
          if (navigator.clipboard) await navigator.clipboard.writeText(raw);
          alert('Copied to clipboard:\n\n' + raw);
        } else {
          routePostToSpecificCore(dest, detectCurrentCoreId().toUpperCase(), raw);
        }
      };
      actionWrap.appendChild(postSelect);

      if (!/Delete|🗑️/i.test(item.textContent)) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.textContent = '🗑️';
        delBtn.title = 'Delete';
        delBtn.style.cssText = 'background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:5px;padding:2px 6px;font-size:9.5px;font-weight:700;';
        delBtn.onclick = (e) => {
          e.stopPropagation();
          if (confirm('Delete this item?')) item.remove();
        };
        actionWrap.appendChild(delBtn);
      }

      item.appendChild(actionWrap);
    });
  }

  function runCoreIdentityPass() {
    injectGlobalAlignmentCSS();
    injectHomeLauncherProfileCard();
    injectUniversalCoreHeader();
    wrapProSuitesInDropdownBox();
    attachUniversalPostControls();
  }

  const obs = new MutationObserver(runCoreIdentityPass);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();

/* === ZORMELO UNIFIED PROFILE PICTURE SYNC & STAGE-7 LOCK (0B SERVER DISK) === */
(function(){
  window.zmlApplyUniversalAvatar = function(dataUrl){
    if(!dataUrl) return;
    try{
      if(typeof profAvatarUrl !== "undefined") profAvatarUrl = dataUrl;
      if(typeof userProfile === "object" && userProfile){
        userProfile.avatar = dataUrl;
        userProfile.photo  = dataUrl;
        userProfile.pic    = dataUrl;
      }
      const prev = JSON.parse(localStorage.getItem("ZML_PROFILE_CACHE") || "{}");
      prev.avatar = prev.photo = prev.pic = dataUrl;
      localStorage.setItem("ZML_PROFILE_CACHE", JSON.stringify(prev));
      if(window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.put){
        window.ZML_CACHE_ENGINE.put("PROFILE", "OPERATOR_AVATAR_STAGE7", {avatar: dataUrl}, 7);
      }
    }catch(e){}
    ["homeAvatar","profAvatarWrap"].forEach(id=>{
      const el = document.getElementById(id);
      if(el) el.innerHTML = `<img src="${dataUrl}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"/>`;
    });
    const wAv = document.getElementById("worldOpAv");
    if(wAv) wAv.src = dataUrl;
    if(typeof renderProfAvatar === "function") renderProfAvatar();
    if(typeof syncDirectAvatar === "function") syncDirectAvatar();
    if(typeof syncStAvatar === "function") syncStAvatar();
    if(typeof syncTubeAvatar === "function") syncTubeAvatar();
  };

  // Hook file uploads & camera captures automatically + restore from Stage 7
  const origWorldSet = window.worldSetAvatar;
  window.worldSetAvatar = function(file){
    if(origWorldSet) origWorldSet(file);
    if(!file) return;
    const rd = new FileReader();
    rd.onload = ()=>{
      const img = new Image();
      img.onload = ()=>{
        const c = document.createElement("canvas"); c.width = 240; c.height = 240;
        c.getContext("2d").drawImage(img, 0, 0, 240, 240);
        window.zmlApplyUniversalAvatar(c.toDataURL("image/webp", 0.85));
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  };

  setInterval(()=>{
    // Restore avatar from Stage 7 or ZML_PROFILE_CACHE whenever home/profile renders
    let saved = "";
    try{
      const stg7 = window.ZML_CACHE_ENGINE && window.ZML_CACHE_ENGINE.get && window.ZML_CACHE_ENGINE.get("OPERATOR_AVATAR_STAGE7");
      if(stg7 && stg7.avatar) saved = stg7.avatar;
      if(!saved){
        const c = JSON.parse(localStorage.getItem("ZML_PROFILE_CACHE") || "{}");
        saved = c.avatar || c.photo || c.pic || "";
      }
    }catch(e){}
    if(saved){
      const ha = document.getElementById("homeAvatar");
      if(ha && !ha.querySelector("img")) window.zmlApplyUniversalAvatar(saved);
      const pw = document.getElementById("profAvatarWrap");
      if(pw && !pw.querySelector("img")) window.zmlApplyUniversalAvatar(saved);
    }
  }, 700);
})();
