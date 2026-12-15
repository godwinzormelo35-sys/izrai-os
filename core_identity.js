(function () {
  const PROFILE_KEY = 'zormelo_core7_universal_profile_v1';
  const TARGET_INBOX_KEY = 'zormelo_core_inbox_v1';

  const CORE_TARGETS = [
    { id: 'pulse', label: '💬 Pulse', screen: 'pulse' },
    { id: 'world', label: '🌍 World', screen: 'world' },
    { id: 'lens', label: '📷 Multi-Lens', screen: 'lens' },
    { id: 'talk', label: '🎬 StreamTalk', screen: 'talk' },
    { id: 'direct', label: '💼 Direct', screen: 'direct' },
    { id: 'tube', label: '📺 Tube', screen: 'tube' },
    { id: 'search', label: '🔍 Search', screen: 'search' },
    { id: 'zai', label: '🌐 ZAi Universal', screen: 'zai' }
  ];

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

  function avatarHtml(size = 34) {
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
        canvas.width = 96;
        canvas.height = 96;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 96, 96);
        cb(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function syncAllAvatars() {
    document.querySelectorAll('.core7-universal-avatar-slot').forEach(slot => {
      slot.innerHTML = avatarHtml(36);
    });
    document.querySelectorAll('.core7-universal-name-slot').forEach(slot => {
      slot.textContent = profile.name;
    });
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
      handle: profile.handle,
      avatar: profile.avatar,
      text: text,
      time: new Date().toISOString().slice(11, 19) + 'Z'
    };

    coreInbox[targetId] = coreInbox[targetId] || [];
    coreInbox[targetId].unshift(entry);
    saveInbox();

    if (navigator.vibrate) { try { navigator.vibrate([70, 35, 110]); } catch (e) {} }

    // Navigate directly to the chosen Core so the user sees it arrive immediately
    if (targetId === 'zai' && typeof window.openZaiUniversal === 'function') {
      window.openZaiUniversal();
      setTimeout(() => {
        const zInp = document.getElementById('zaiUniversalSearchInput');
        if (zInp) zInp.value = text.slice(0, 120);
      }, 150);
      return;
    }

    if (typeof window.openScreen === 'function') {
      window.openScreen(targetId);
    }

    setTimeout(() => {
      renderCoreSpecificInbox();
      // Also pre-fill the target Core's primary input box if present
      const targetInput = Array.from(document.querySelectorAll('textarea, input[type="text"], input:not([type])')).find(
        el => el.offsetParent !== null && !el.id.includes('Join') && !el.id.includes('Search') && !el.id.includes('cv')
      );
      if (targetInput && !targetInput.value) {
        targetInput.value = `[From ${sourceCore}] ${text}`;
      }
    }, 200);
  }

  function openCoreSharePicker(sourceCore, textToShare) {
    let modal = document.getElementById('core7SharePickerModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'core7SharePickerModal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="width:100%;max-width:400px;background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:14px;color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-size:13px;font-weight:800;color:#38bdf8;">📤 Share to Individual Core</span>
          <button type="button" id="closeCoreSharePickerBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:7px;padding:4px 9px;font-size:11px;font-weight:700;">✕</button>
        </div>
        <div style="font-size:11px;color:#cbd5e1;background:#0b1324;border:1px solid #1e293b;border-radius:8px;padding:8px;margin-bottom:10px;max-height:70px;overflow-y:auto;">${textToShare}</div>
        <div style="font-size:10px;font-weight:700;color:#94a3b8;margin-bottom:6px;">CHOOSE DESTINATION CORE:</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:8px;">
          ${CORE_TARGETS.map(c => `
            <button type="button" class="core7-dest-btn" data-target="${c.id}" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:9px 8px;font-size:11.5px;font-weight:700;text-align:left;">${c.label}</button>
          `).join('')}
        </div>
        <button type="button" id="core7ExternalShareBtn" style="width:100%;background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:9px;font-size:11.5px;font-weight:700;">📲 Share Outside App (Phone Sheet)</button>
      </div>
    `;

    modal.style.display = 'flex';
    document.getElementById('closeCoreSharePickerBtn').onclick = () => { modal.style.display = 'none'; };

    modal.querySelectorAll('.core7-dest-btn').forEach(btn => {
      btn.onclick = () => {
        const destId = btn.getAttribute('data-target');
        modal.style.display = 'none';
        routePostToSpecificCore(destId, sourceCore, textToShare);
      };
    });

    document.getElementById('core7ExternalShareBtn').onclick = async () => {
      modal.style.display = 'none';
      if (navigator.share) {
        try { await navigator.share({ title: `ZorMeLo (${sourceCore})`, text: textToShare }); return; } catch (e) {}
      }
      if (navigator.clipboard) await navigator.clipboard.writeText(textToShare);
      alert('Copied to clipboard:\n\n' + textToShare);
    };
  }

  function renderCoreSpecificInbox() {
    const coreId = detectCurrentCoreId();
    const list = coreInbox[coreId] || [];
    document.querySelectorAll('.core7-target-inbox-box').forEach(box => {
      if (!list.length) {
        box.style.display = 'none';
        return;
      }
      box.style.display = 'block';
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:10px;font-weight:700;color:#10b981;">📥 SHARED DIRECTLY TO ${coreId.toUpperCase()} (${list.length})</span>
          <button type="button" class="core7-clear-inbox-btn" style="background:transparent;color:#94a3b8;border:none;font-size:10px;">Clear</button>
        </div>
        ${list.map(post => `
          <div style="background:#020617;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;margin-bottom:5px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">
              <div style="display:flex;align-items:center;gap:6px;">
                ${post.avatar ? `<img src="${post.avatar}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;" />` : avatarHtml(20)}
                <span style="font-size:10.5px;font-weight:700;color:#38bdf8;">${post.author}</span>
                <span style="font-size:9px;background:#1e293b;color:#fbbf24;padding:1px 5px;border-radius:4px;">From ${post.source}</span>
              </div>
              <span style="font-size:9.5px;color:#64748b;">${post.time}</span>
            </div>
            <div style="font-size:11.5px;color:#f1f5f9;margin-bottom:5px;word-break:break-word;">${post.text}</div>
            <div style="display:flex;gap:6px;justify-content:flex-end;">
              <button type="button" class="core7-inbox-forward-btn" data-id="${post.id}" style="background:#0284c7;color:#fff;border:none;border-radius:5px;padding:3px 7px;font-size:9.5px;font-weight:700;">📤 Forward</button>
              <button type="button" class="core7-inbox-del-btn" data-id="${post.id}" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:5px;padding:3px 7px;font-size:9.5px;font-weight:700;">🗑️ Delete</button>
            </div>
          </div>
        `).join('')}
      `;

      box.querySelector('.core7-clear-inbox-btn').onclick = () => {
        coreInbox[coreId] = [];
        saveInbox();
        renderCoreSpecificInbox();
      };

      box.querySelectorAll('.core7-inbox-forward-btn').forEach(btn => {
        btn.onclick = () => {
          const item = list.find(p => String(p.id) === btn.getAttribute('data-id'));
          if (item) openCoreSharePicker(coreId.toUpperCase(), item.text);
        };
      });

      box.querySelectorAll('.core7-inbox-del-btn').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-id');
          coreInbox[coreId] = list.filter(p => String(p.id) !== id);
          saveInbox();
          renderCoreSpecificInbox();
        };
      });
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

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="core7-universal-identity-bar" style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#0b1324;border:1px solid #1e293b;border-radius:12px;padding:8px 10px;margin:8px 0 8px 0;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:8px;cursor:pointer;" class="core7-avatar-trigger" title="Tap to change Profile Picture">
          <div class="core7-universal-avatar-slot">${avatarHtml(36)}</div>
          <div>
            <div class="core7-universal-name-slot" style="font-size:12px;font-weight:700;color:#f8fafc;">${profile.name}</div>
            <div style="font-size:10px;color:#38bdf8;">${profile.handle} · Tap photo to edit</div>
          </div>
        </div>
        <div style="display:flex;gap:5px;align-items:center;">
          <input type="file" accept="image/*" class="core7-avatar-file-input" style="display:none;" />
          <button type="button" class="core7-edit-profile-btn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:10.5px;font-weight:700;">📸 Photo</button>
          <button type="button" class="core7-universal-publish-btn" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:700;">📤 Share to Core</button>
        </div>
      </div>
      <div class="core7-target-inbox-box" style="display:none;background:#0f172a;border:1px solid #1e293b;border-radius:12px;padding:9px;margin-bottom:10px;"></div>
    `;

    headerRow.parentElement.insertBefore(wrapper, headerRow.nextSibling);

    const fileInp = wrapper.querySelector('.core7-avatar-file-input');
    const openPicker = () => fileInp.click();
    wrapper.querySelector('.core7-avatar-trigger').onclick = openPicker;
    wrapper.querySelector('.core7-edit-profile-btn').onclick = openPicker;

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

    wrapper.querySelector('.core7-universal-publish-btn').onclick = () => {
      const textInput = Array.from(document.querySelectorAll('textarea, input[type="text"], input:not([type])')).find(
        el => el.offsetParent !== null && el.value && el.value.trim().length > 0 && !el.id.includes('Join') && !el.id.includes('Search')
      );
      const msg = (textInput ? textInput.value.trim() : '') || prompt(`Write message from ${coreName} to share to another Core:`);
      if (msg) openCoreSharePicker(coreName, msg);
    };

    renderCoreSpecificInbox();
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

      const actionWrap = document.createElement('div');
      actionWrap.style.cssText = 'display:flex;gap:6px;justify-content:flex-end;margin-top:6px;';

      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.textContent = '📤 Share to Core';
      shareBtn.style.cssText = 'background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:700;';
      shareBtn.onclick = (e) => {
        e.stopPropagation();
        const raw = item.innerText.replace(/📤 Share to Core|🗑️ Delete/g, '').trim();
        openCoreSharePicker(detectCurrentCoreId().toUpperCase(), raw);
      };
      actionWrap.appendChild(shareBtn);

      if (!/Delete|🗑️/i.test(item.textContent)) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.textContent = '🗑️ Delete';
        delBtn.style.cssText = 'background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:700;';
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
    injectUniversalCoreHeader();
    attachUniversalPostControls();
  }

  const obs = new MutationObserver(runCoreIdentityPass);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();
