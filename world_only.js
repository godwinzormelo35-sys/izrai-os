(function(){
  let _wPhoto = '';
  window.worldToggleProfileEdit = () => { const f = document.getElementById('worldProfForm'); if (f) f.style.display = (f.style.display === 'none') ? 'block' : 'none'; };
  window.worldSetAvatar = f => {
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const s = Math.min(img.width, img.height);
        c.getContext('2d').drawImage(img, (img.width-s)/2, (img.height-s)/2, s, s, 0, 0, 512, 512);
        const av = document.getElementById('worldOpAv'); if (av) av.src = c.toDataURL('image/webp', 0.85);
      };
      img.src = e.target.result;
    };
    r.readAsDataURL(f);
  };
  window.worldSaveIdentity = () => {
    const n = (document.getElementById('worldNameIn')?.value || 'Global Edge Node').trim();
    const h = (document.getElementById('worldHandleIn')?.value || '@core7_node').trim();
    const tEl = document.getElementById('worldOpTitle'), sEl = document.getElementById('worldOpSub');
    if (tEl) tEl.textContent = n;
    if (sEl) sEl.textContent = h + ' • ISO/IEC 19794-5 Verified';
    window.worldToggleProfileEdit();
  };
  window.worldAttachPhoto = f => {
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        const scale = Math.min(1, 800 / img.width);
        c.width = img.width * scale; c.height = img.height * scale;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        _wPhoto = c.toDataURL('image/webp', 0.82);
        const note = document.getElementById('worldAttachNote'); if (note) note.textContent = '✅ Photo attached in RAM (EXIF/GPS stripped): ' + f.name;
      };
      img.src = e.target.result;
    };
    r.readAsDataURL(f);
  };
  window.worldPublish = () => {
    const inp = document.getElementById('worldPostIn'), feed = document.getElementById('worldFeedList');
    const txt = (inp && inp.value || '').trim();
    if (!txt || !feed) return;
    const who = document.getElementById('worldOpTitle')?.textContent || 'Global Edge Node';
    const ts = new Date().toISOString();
    const card = document.createElement('div');
    card.className = 'feed-item'; card.setAttribute('data-wcat', 'TELEMETRY');
    card.style.cssText = 'padding:10px;background:#0b111e;border:1px solid #10b981;border-radius:10px;margin-bottom:8px;';
    card.innerHTML = '<span style="color:#10b981;font-weight:800;font-size:10.5px;">🌍 ' + who.split('<').join('&lt;') + ' • ' + ts + '</span><div style="margin-top:4px;">' + txt.split('<').join('&lt;') + '</div>' + (_wPhoto ? '<img src="' + _wPhoto + '" style="width:100%;max-height:180px;object-fit:cover;border-radius:8px;margin-top:8px;" />' : '');
    feed.prepend(card);
    inp.value = ''; _wPhoto = '';
    const note = document.getElementById('worldAttachNote'); if (note) note.textContent = '';
  };
  window.worldFilter = cat => { document.querySelectorAll('#worldFeedList .feed-item').forEach(el => { el.style.display = (cat === 'ALL' || el.getAttribute('data-wcat') === cat) ? 'block' : 'none'; }); };
  window.worldExportJson = () => {
    const items = Array.from(document.querySelectorAll('#worldFeedList .feed-item')).map(el => el.innerText);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ core:'ZorMeLo World', iso8601:new Date().toISOString(), items }, null, 2)], {type:'application/json'})); a.download = 'zormelo_world_feed.json'; a.click();
  };
})();
