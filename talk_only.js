(function(){
  let _idx = 0, _votes = 128, _qIdx = 0;
  const _streams = [
    { tag:'STREAM #01 • EDGE TELEMETRY REPORT', title:'CoRe7 Edge Mesh & Zero-Disk Stream', desc:'Vertical short-form stage governed by IZRAi-ZUF Relay β_t.', cc:'[ISO 639 CC] Real-time speech-to-text & visual telemetry synchronized.' },
    { tag:'STREAM #02 • CREATOR INNOVATION STAGE', title:'Zero-Server-Cost Web Architecture', desc:'Client-side GPU & RAM execution without cloud bottleneck.', cc:'[ISO 639 CC] Local compute handles 100% of frame rendering.' },
    { tag:'STREAM #03 • STEM & APPLIED SCIENCES', title:'Applied Physics & Electronics Demonstration', desc:'Live technical demonstration across CoRe7.OS nodes.', cc:'[ISO 639 CC] Live subtitles active for Deaf/HoH accessibility.' }
  ];
  const _quals = [['HD', '1.2 Mbps HD'], ['ECO', '480 kbps Eco'], ['AUDIO', '64 kbps Audio-Only']];
  window.stNextStream = () => {
    _idx = (_idx + 1) % _streams.length;
    const s = _streams[_idx];
    const v = document.getElementById('stVideoPlayer'); if (v) { v.pause(); v.style.display = 'none'; }
    document.getElementById('stTag').textContent = s.tag;
    document.getElementById('stTitle').textContent = s.title;
    document.getElementById('stDesc').textContent = s.desc;
    document.getElementById('stCaptionBar').textContent = s.cc;
  };
  window.stVoteStage = () => { _votes++; const el = document.getElementById('stVotes'); if (el) el.textContent = _votes; };
  window.stCycleQuality = () => { _qIdx = (_qIdx + 1) % _quals.length; document.getElementById('stQualLbl').textContent = _quals[_qIdx][0]; document.getElementById('stBitrateBadge').textContent = _quals[_qIdx][1]; };
  window.stLoadVideo = f => {
    if (!f) return;
    const v = document.getElementById('stVideoPlayer'); if (v) { v.src = URL.createObjectURL(f); v.style.display = 'block'; v.play(); }
    document.getElementById('stTag').textContent = 'LOCAL RAM STREAM • 0B DISK';
    document.getElementById('stTitle').textContent = f.name;
  };
})();
