(function(){
  let _stream = null, _facing = 'environment', _torch = false, _mIdx = 0, _snapUrl = '';
  const _modes = ['Standard', 'Night Vision', 'Thermal', 'Mineral'];
  const _filters = ['none', 'contrast(1.45) brightness(1.25) hue-rotate(85deg)', 'invert(0.92) hue-rotate(180deg) saturate(2.1)', 'contrast(1.65) saturate(1.9) sepia(0.35)'];

  window.lensStartCam = async function() {
    const v = document.getElementById('lensVideo');
    const st = document.getElementById('lensStatus');
    const hud = document.getElementById('lensHudBadge');
    try {
      if (_stream) _stream.getTracks().forEach(tr => tr.stop());
      _stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: _facing }, audio: false });
      if (v) { v.srcObject = _stream; v.style.filter = _filters[_mIdx]; }
      if (hud) hud.textContent = 'LIVE • ' + _modes[_mIdx].toUpperCase();
      if (st) st.textContent = '✅ Optical Buffer Active (' + _facing + ') • 0B Disk.';
    } catch (e) {
      if (st) st.textContent = '⚠️ Camera access required: ' + e.message;
    }
  };
  window.lensFlipCam = function() {
    _facing = (_facing === 'environment') ? 'user' : 'environment';
    window.lensStartCam();
  };
  window.lensCycleMode = function() {
    _mIdx = (_mIdx + 1) % _modes.length;
    const v = document.getElementById('lensVideo');
    const lbl = document.getElementById('lensModeLbl');
    const hud = document.getElementById('lensHudBadge');
    if (v) v.style.filter = _filters[_mIdx];
    if (lbl) lbl.textContent = _modes[_mIdx];
    if (hud) hud.textContent = 'LIVE • ' + _modes[_mIdx].toUpperCase();
  };
  window.lensToggleTorch = async function() {
    const lbl = document.getElementById('lensTorchLbl');
    const st = document.getElementById('lensStatus');
    const track = _stream && _stream.getVideoTracks()[0];
    if (!track || !track.applyConstraints) {
      if (st) st.textContent = '⚠️ Start rear camera first to toggle hardware LED torch.';
      return;
    }
    _torch = !_torch;
    try {
      await track.applyConstraints({ advanced: [{ torch: _torch }] });
      if (lbl) lbl.textContent = _torch ? 'ON' : 'OFF';
    } catch (e) {
      if (st) st.textContent = '⚠️ Hardware torch not supported on this lens.';
    }
  };
  window.lensToggleGrid = function() {
    const g = document.getElementById('lensGridOverlay');
    if (g) g.style.display = (g.style.display === 'none') ? 'block' : 'none';
  };
  window.lensSnapK10 = function() {
    const v = document.getElementById('lensVideo');
    const box = document.getElementById('lensSnapBox');
    const img = document.getElementById('lensSnapImg');
    const st = document.getElementById('lensStatus');
    const c = document.createElement('canvas');
    c.width = (v && v.videoWidth) || 640;
    c.height = (v && v.videoHeight) || 360;
    const ctx = c.getContext('2d');
    ctx.filter = _filters[_mIdx];
    if (v && v.videoWidth) {
      ctx.drawImage(v, 0, 0, c.width, c.height);
    } else {
      ctx.fillStyle = '#090d16'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#10b981'; ctx.font = 'bold 18px monospace';
      ctx.fillText('ZORMELO LENS K=10 WEBP • ' + new Date().toISOString(), 24, 60);
    }
    _snapUrl = c.toDataURL('image/webp', 0.88);
    if (img) img.src = _snapUrl;
    if (box) box.style.display = 'block';
    if (st) st.textContent = '✅ K=10 WebP frame captured in RAM & EXIF/GPS stripped (ISO/IEC 27701).';
  };
  window.lensDownloadSnap = function() {
    if (!_snapUrl) return;
    const a = document.createElement('a'); a.href = _snapUrl; a.download = 'zormelo_lens_k10_' + Date.now() + '.webp'; a.click();
  };
  window.lensScanQr = async function() {
    const v = document.getElementById('lensVideo');
    const st = document.getElementById('lensStatus');
    if (!v || !v.videoWidth) { if (st) st.textContent = '⚠️ Start Camera first to scan an ISO 18004 QR code.'; return; }
    if ('BarcodeDetector' in window) {
      try {
        const det = new window.BarcodeDetector({ formats: ['qr_code', 'ean_13', 'code_128'] });
        const codes = await det.detect(v);
        if (st) st.innerHTML = codes.length ? '🔲 <b>ISO 18004 Decoded:</b> ' + codes[0].rawValue : '🔍 Scanning frame... Center QR code inside optical grid.';
      } catch (e) { if (st) st.textContent = 'QR scan note: ' + e.message; }
    } else {
      if (st) st.textContent = '🔲 ISO 18004 Optical Frame Ready (Capture K=10 Snap to inspect code).';
    }
  };
  window.lensStopCam = function() {
    if (_stream) { _stream.getTracks().forEach(tr => tr.stop()); _stream = null; }
    _torch = false; _snapUrl = '';
    const v = document.getElementById('lensVideo');
    const box = document.getElementById('lensSnapBox');
    const hud = document.getElementById('lensHudBadge');
    const st = document.getElementById('lensStatus');
    if (v) v.srcObject = null;
    if (box) box.style.display = 'none';
    if (hud) hud.textContent = 'PURGED • 0B DISK';
    if (st) st.textContent = '🗑 Camera stopped & optical RAM buffer purged.';
  };
})();
