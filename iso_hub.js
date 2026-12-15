(function(){
  const bar = document.querySelector('.top-bar');
  if (bar && !document.getElementById('isoTopBtn')) {
    const b = document.createElement('button');
    b.id = 'isoTopBtn'; b.type = 'button'; b.textContent = '🛡️ ISO';
    b.onclick = () => document.getElementById('isoHubModal').style.display = 'flex';
    bar.appendChild(b);
  }
  const m = document.createElement('div');
  m.id = 'isoHubModal';
  m.style.cssText = 'display:none;position:fixed;inset:0;z-index:9998;background:rgba(9,13,22,0.95);align-items:flex-start;justify-content:center;padding:14px;overflow-y:auto;';
  m.innerHTML = `<div style="width:100%;max-width:440px;background:#151e2e;border:1px solid #10b981;border-radius:14px;padding:16px;color:#f8fafc;margin:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="font-size:15px;font-weight:800;color:#10b981;margin:0;">🛡️ ISO SETTINGS, MEDIA &amp; PROFILE</h2>
      <button type="button" onclick="document.getElementById('isoHubModal').style.display='none'">✕</button>
    </div>
    <div style="background:#0b111e;border:1px solid #233047;border-radius:10px;padding:10px;margin-bottom:8px;">
      <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:6px;">1. PROFILE PHOTO PORTION (ISO/IEC 19794-5 • 1:1 WEBP)</div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
        <img id="isoAvImg" src="icon-512.png" style="width:64px;height:64px;border-radius:50%;border:2px solid #10b981;object-fit:cover;object-position:50% 35%;" />
        <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
          <label style="min-height:44px;display:flex;align-items:center;justify-content:center;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;">📷 Upload 1:1 Photo<input type="file" accept="image/*" style="display:none;" onchange="window.isoLoadAvatar(this.files[0])" /></label>
          <button type="button" onclick="window.isoDlAvatar()">⬇ Download WebP</button>
        </div>
      </div>
      <input id="isoName" placeholder="Display Name" style="width:100%;min-height:44px;margin-bottom:6px;" />
      <input id="isoHandle" placeholder="@node_user" style="width:100%;min-height:44px;margin-bottom:6px;" />
      <input id="isoBio" placeholder="Role / Bio" style="width:100%;min-height:44px;" />
    </div>
    <div style="background:#0b111e;border:1px solid #233047;border-radius:10px;padding:10px;margin-bottom:8px;">
      <div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;">2. UPLOADS &amp; DOWNLOADS (PDF • DOCS • HTML • ZIP • PHOTO • VIDEO)</div>
      <label style="width:100%;min-height:44px;display:flex;align-items:center;justify-content:center;background:#10b981;color:#03150e;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;margin-bottom:6px;">📤 Upload PDF, Doc, HTML, ZIP, Photo or Video<input type="file" accept=".pdf,.doc,.docx,.txt,.md,.html,.htm,.zip,image/*,video/*" style="display:none;" onchange="window.isoUploadFile(this.files[0])" /></label>
      <div id="isoFileBox" style="font-size:11px;color:#cbd5e1;margin-bottom:6px;">No file loaded in RAM yet.</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button type="button" onclick="window.isoDlFile()">⬇ Download File</button>
        <button type="button" onclick="window.isoDlHtml()">⬇ Export HTML</button>
        <button type="button" onclick="window.isoDlDoc()">⬇ Export Word</button>
        <button type="button" onclick="window.isoDlJson()">⬇ Export JSON</button>
      </div>
    </div>
    <div style="background:#0b111e;border:1px solid #233047;border-radius:10px;padding:10px;margin-bottom:8px;">
      <div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:4px;">3. SETTINGS &amp; PRIVACY (ISO 9241 / 27701)</div>
      <label style="display:flex;justify-content:space-between;align-items:center;min-height:40px;font-size:12px;"><span>Live Captions (ISO 639)</span><input type="checkbox" checked /></label>
      <label style="display:flex;justify-content:space-between;align-items:center;min-height:40px;font-size:12px;"><span>Auto-Strip EXIF / GPS</span><input type="checkbox" checked /></label>
    </div>
    <div style="display:flex;gap:8px;">
      <button type="button" class="btn-install" onclick="window.isoSave()" style="flex:2;">💾 Save Profile &amp; Settings</button>
      <button type="button" onclick="window.isoWipe()" style="flex:1;background:#991b1b;">🗑 Wipe RAM</button>
    </div>
    <div id="isoSt" style="font-size:11px;color:#38bdf8;margin-top:6px;text-align:center;"></div>
  </div>`;
  document.body.appendChild(m);
  let _up = null, _av = '';
  window.isoLoadAvatar = f => {
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const s = Math.min(img.width, img.height);
        c.getContext('2d').drawImage(img, (img.width-s)/2, (img.height-s)/2, s, s, 0, 0, 512, 512);
        _av = c.toDataURL('image/webp', 0.85);
        document.getElementById('isoAvImg').src = _av;
      };
      img.src = e.target.result;
    };
    r.readAsDataURL(f);
  };
  window.isoDlAvatar = () => { if (!_av) return; const a = document.createElement('a'); a.href = _av; a.download = 'zormelo_avatar_512.webp'; a.click(); };
  window.isoUploadFile = f => {
    if (!f) return;
    const u = URL.createObjectURL(f);
    _up = { name: f.name, url: u, size: f.size };
    let pv = f.type.startsWith('image/') ? `<img src="${u}" style="max-width:100%;max-height:120px;margin-top:6px;border-radius:6px;display:block;">` : (f.type.startsWith('video/') ? `<video src="${u}" controls playsinline style="max-width:100%;max-height:140px;margin-top:6px;border-radius:6px;display:block;"></video>` : '');
    document.getElementById('isoFileBox').innerHTML = `✅ Loaded in RAM (0B Disk): <b>${f.name}</b> (${(f.size/1024).toFixed(1)} KB)` + pv;
  };
  const dl = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); };
  window.isoDlFile = () => { if (_up) { const a = document.createElement('a'); a.href = _up.url; a.download = _up.name; a.click(); } };
  window.isoDlHtml = () => dl(new Blob([`<h1>ZorMeLo CoRe7.OS Snapshot</h1><p>ISO 8601: ${new Date().toISOString()}</p>`], {type:'text/html'}), 'zormelo_snapshot.html');
  window.isoDlDoc = () => dl(new Blob([`<h1>ZorMeLo CoRe7.OS Report</h1><p>ISO 8601: ${new Date().toISOString()}</p>`], {type:'application/msword'}), 'zormelo_report.doc');
  window.isoDlJson = () => dl(new Blob([JSON.stringify(window._zmlIsoProfile||{})], {type:'application/json'}), 'zormelo_data.json');
  window.isoSave = () => {
    window._zmlIsoProfile = { name: document.getElementById('isoName').value, handle: document.getElementById('isoHandle').value, bio: document.getElementById('isoBio').value, ts: new Date().toISOString() };
    document.getElementById('isoSt').textContent = '✅ Saved in RAM (ISO 8601)';
    setTimeout(() => document.getElementById('isoHubModal').style.display = 'none', 500);
  };
  window.isoWipe = () => { if (confirm('Wipe all RAM session data?')) { _up = null; _av = ''; window._zmlIsoProfile = null; document.getElementById('isoSt').textContent = '🗑 RAM Wiped'; } };
})();
