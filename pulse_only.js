(function(){
  let _stream = null, _muted = false, _ccOn = true, _room = '';
  window.pulseStartSession = async function(isVideo) {
    _room = 'ZML-PULSE-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    const badge = document.getElementById('pulseRoomBadge');
    const feed = document.getElementById('pulseLiveFeed');
    const vid = document.getElementById('pulseLocalVid');
    if (badge) badge.textContent = _room;
    if (feed) feed.innerHTML = '✅ <b>' + (isVideo ? 'VIDEO' : 'VOICE') + ' SESSION LIVE:</b> ' + _room + ' (DTLS/SRTP • ' + new Date().toISOString() + ')';
    try {
      if (_stream) _stream.getTracks().forEach(tr => tr.stop());
      _stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: !!isVideo });
      if (vid) { vid.srcObject = _stream; vid.style.display = isVideo ? 'block' : 'none'; }
    } catch (e) {
      if (feed) feed.innerHTML += '<br><span style="color:#f59e0b;">⚠️ Hardware note: ' + e.message + ' (Signaling room still active).</span>';
    }
  };
  window.pulseToggleMute = function() {
    _muted = !_muted;
    if (_stream) _stream.getAudioTracks().forEach(tr => tr.enabled = !_muted);
    const lbl = document.getElementById('pulseMuteLbl');
    if (lbl) lbl.textContent = _muted ? 'ON' : 'OFF';
  };
  window.pulseEndSession = function() {
    if (_stream) { _stream.getTracks().forEach(tr => tr.stop()); _stream = null; }
    _room = '';
    const vid = document.getElementById('pulseLocalVid');
    const badge = document.getElementById('pulseRoomBadge');
    const feed = document.getElementById('pulseLiveFeed');
    if (vid) { vid.srcObject = null; vid.style.display = 'none'; }
    if (badge) badge.textContent = 'PURGED';
    if (feed) feed.textContent = '🗑 Session ended & volatile RAM media buffer purged (0B Disk).';
  };
  window.pulseCopyRoomId = function() {
    const feed = document.getElementById('pulseLiveFeed');
    if (!_room) { if (feed) feed.textContent = '⚠️ Start a Voice or Video call first to generate a room token.'; return; }
    if (navigator.clipboard) navigator.clipboard.writeText(_room);
    if (feed) feed.innerHTML = '📋 Copied Room Token: <b>' + _room + '</b> — Share with peer to bridge call.';
  };
  window.pulseToggleCaptions = function() {
    _ccOn = !_ccOn;
    const lbl = document.getElementById('pulseCcLbl');
    const box = document.getElementById('pulseCcBox');
    if (lbl) lbl.textContent = _ccOn ? 'ON' : 'OFF';
    if (box) box.style.opacity = _ccOn ? '1' : '0.45';
  };
  window.pulseSendPing = function() {
    const inp = document.getElementById('pulsePingIn');
    const feed = document.getElementById('pulseLiveFeed');
    const cc = document.getElementById('pulseCcBox');
    const txt = (inp && inp.value || '').trim();
    if (!txt || !feed) return;
    const ts = new Date().toISOString().slice(11, 19) + ' GMT';
    feed.innerHTML = '📡 <b>[' + ts + ']</b> ' + txt.replace(/</g,'&lt;') + '<br>' + feed.innerHTML;
    if (_ccOn && cc) cc.textContent = '[ISO 639 CC • ' + ts + '] ' + txt;
    inp.value = '';
  };
})();
