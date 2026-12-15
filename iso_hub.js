(function(){
  const style = document.createElement('style');
  style.textContent = `
    #activeScreen button, .iso-core-deck button, .iso-core-deck label {
      min-height: 44px !important; padding: 10px 14px !important; border-radius: 10px !important;
      font-weight: 800 !important; font-size: 12.5px !important; display: inline-flex !important;
      align-items: center !important; justify-content: center !important; gap: 6px !important;
      background: linear-gradient(180deg,#283852,#162032) !important; color: #f8fafc !important;
      border: 1px solid #41577a !important; box-shadow: 0 3px 0 #080c14 !important; cursor: pointer !important;
    }
    .iso-core-deck .btn-primary {
      background: linear-gradient(180deg,#10b981,#059669) !important; color: #03150e !important; border-color: #34d399 !important;
    }
  `;
  document.head.appendChild(style);

  function buildDeck(coreName) {
    const d = document.createElement('div');
    d.className = 'iso-core-deck';
    d.style.cssText = 'margin-top:12px;background:#0b111e;border:1px solid #10b981;border-radius:12px;padding:12px;color:#f8fafc;';
    d.innerHTML = `
      <div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:8px;">🛡️ ${coreName.toUpperCase()} • ISO PROFILE PHOTO, MEDIA I/O &amp; SETTINGS</div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
        <img class="isoAvPreview" src="${window._isoAv || 'icon-512.png'}" style="width:56px;height:56px;border-radius:50%;border:2px solid #10b981;object-fit:cover;object-position:50% 35%;" />
        <label style="flex:1;">📷 1:1 Profile Photo<input type="file" accept="image/*" style="display:none;" onchange="window.isoLoadAvatar(this.files[0])" /></label>
        <button type="button" onclick="window.isoDlAvatar()">⬇ WebP</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
        <input id="isoCoreName" placeholder="Operator Name" value="${(window._zmlIsoProfile&&window._zmlIsoProfile.name)||''}" style="min-height:44px;" />
        <input id="isoCoreHandle" placeholder="@node_user" value="${(window._zmlIsoProfile&&window._zmlIsoProfile.handle)||''}" style="min-height:44px;" />
      </div>
      <label class="btn-primary" style="width:100%;margin-bottom:6px;">📤 Upload PDF, Doc, HTML, ZIP, Photo or Video<input type="file" accept=".pdf,.doc,.docx,.txt,.md,.html,.htm,.zip,image/*,video/*" style="display:none;" onchange="window.isoUploadFile(this.files[0])" /></label>
      <div class="isoFileStatus" style="font-size:11px;color:#cbd5e1;margin-bottom:6px;">${window._isoUp ? '✅ Loaded: ' + window._isoUp.name : 'Ready for PDF, Docs, HTML, ZIP, Photo or Video (0B Disk RAM).'}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
        <button type="button" onclick="window.isoDlFile()">⬇ Download File</button>
        <button type="button" onclick="window.isoDlHtml()">⬇ Export HTML</button>
        <button type="button" onclick="window.isoDlDoc()">⬇ Export Word</button>
        <button type="button" onclick="window.isoDlJson()">⬇ Export JSON</button>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn-primary" onclick="window.isoSave()" style="flex:2;">💾 Save Profile &amp; Settings</button>
        <button type="button" onclick="window.isoWipe()" style="flex:1;background:#991b1b !important;">🗑 Wipe</button>
      </div>
    `;
    return d;
  }
  window.isoLoadAvatar = f => {
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const s = Math.min(img.width, img.height);
        c.getContext('2d').drawImage(img, (img.width-s)/2, (img.height-s)/2, s, s, 0, 0, 512, 512);
        window._isoAv = c.toDataURL('image/webp', 0.85);
        document.querySelectorAll('.isoAvPreview').forEach(el => el.src = window._isoAv);
      };
      img.src = e.target.result;
    };
    r.readAsDataURL(f);
  };
  window.isoDlAvatar = () => { if (!window._isoAv) return; const a = document.createElement('a'); a.href = window._isoAv; a.download = 'zormelo_avatar_512.webp'; a.click(); };
  window.isoUploadFile = f => {
    if (!f) return;
    const u = URL.createObjectURL(f);
    window._isoUp = { name: f.name, url: u, size: f.size };
    let pv = f.type.startsWith('image/') ? `<img src="${u}" style="max-width:100%;max-height:130px;margin-top:6px;border-radius:6px;display:block;">` : (f.type.startsWith('video/') ? `<video src="${u}" controls playsinline style="max-width:100%;max-height:150px;margin-top:6px;border-radius:6px;display:block;"></video>` : '');
    document.querySelectorAll('.isoFileStatus').forEach(el => el.innerHTML = `✅ Loaded in RAM (0B Disk): <b>${f.name}</b> (${(f.size/1024).toFixed(1)} KB)` + pv);
  };
  const dl = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
  window.isoDlFile = () => { if (window._isoUp) { const a = document.createElement('a'); a.href = window._isoUp.url; a.download = window._isoUp.name; a.click(); } };
  window.isoDlHtml = () => dl(new Blob([`<h1>ZorMeLo CoRe7.OS Snapshot</h1><p>ISO 8601: ${new Date().toISOString()}</p>`], {type:'text/html'}), 'zormelo_snapshot.html');
  window.isoDlDoc = () => dl(new Blob([`<h1>ZorMeLo CoRe7.OS Report</h1><p>ISO 8601: ${new Date().toISOString()}</p>`], {type:'application/msword'}), 'zormelo_report.doc');
  window.isoDlJson = () => dl(new Blob([JSON.stringify(window._zmlIsoProfile||{})], {type:'application/json'}), 'zormelo_data.json');
  window.isoSave = () => {
    window._zmlIsoProfile = { name: document.getElementById('isoCoreName')?.value || '', handle: document.getElementById('isoCoreHandle')?.value || '', ts: new Date().toISOString() };
    document.querySelectorAll('.isoFileStatus').forEach(el => el.textContent = '✅ Profile & Settings Saved in Volatile RAM (ISO 8601)');
  };
  window.isoWipe = () => { if (confirm('Wipe all RAM session data?')) { window._isoUp = null; window._isoAv = ''; window._zmlIsoProfile = null; document.querySelectorAll('.isoFileStatus').forEach(el => el.textContent = '🗑 Volatile RAM Wiped (0B Disk)'); } };

  const _origOpen = window.openScreen;
  window.openScreen = function(k) {
    if (_origOpen) _origOpen(k);
    setTimeout(() => {
      const act = document.getElementById('activeScreen');
      if (act && ['pulse','world','lens','talk','direct','tube','search'].includes(k)) {
        act.querySelectorAll('.iso-core-deck').forEach(e => e.remove());
        act.appendChild(buildDeck(k));
      }
    }, 40);
  };
})();
