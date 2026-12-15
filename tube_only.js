(function(){
  let _pIdx = 0, _sIdx = 0;
  const _speeds = [1.0, 1.25, 1.5, 2.0];
  const _chans = {
    WORLD: ['● WORLD CULTURAL CHANNEL', 'Global Heritage & Cross-Continental Symposium', 'Synchronized cultural programming across all 5 continents on API-09.'],
    AFRICA: ['● AFRICA CULTURAL CHANNEL', 'Pan-African Heritage & Innovation Stage', 'Traditional rhythms, oral history archives, and engineering showcases.'],
    ASIA: ['● ASIA CULTURAL CHANNEL', 'Asian Innovation & Heritage Broadcast', 'Robotics, classical arts, and regional educational broadcasts.'],
    AMERICA: ['● AMERICA CULTURAL CHANNEL', 'Pan-American Arts & Science Stage', 'Live music performances, open science talks, and cultural storytelling.'],
    EUROPE: ['● EUROPE CULTURAL CHANNEL', 'European Symposium & Classical Stage', 'ISO engineering standards forums, classical arts, and science documentaries.'],
    POETRY: ['● POETRY & STORY ARENA', 'Spoken-Word & Folklore Recitation', 'Live poetry readings and cultural storytelling in zero-disk RAM streams.'],
    SCHOOL: ['● INTERSCHOOL STEM ARENA', 'Interschool Quiz & Science Challenge', 'Live student competitions in mathematics, physics, and computing.']
  };
  const _pillars = [
    ['PILLAR 1 • LIVE TELEMETRY & CULTURAL STAGE', 'Real-time 0.5c/lane WebP video & audio stream across CoRe7 nodes.'],
    ['PILLAR 2 • SCIENTIFIC & ENGINEERING EXHIBITION', 'Interactive hardware schematics, IZRAi-ZUF physics, and live field demonstrations.'],
    ['PILLAR 3 • SOVEREIGN CREATOR BROADCAST', 'Zero-disk creator stage with direct ISO 4217 community support.']
  ];
  window.tubeSetChannel = k => {
    const d = _chans[k] || _chans.WORLD;
    document.getElementById('tubeChanBadge').textContent = d[0];
    document.getElementById('tubeStageTitle').textContent = d[1];
    document.getElementById('tubeStageDesc').textContent = d[2];
  };
  window.tubeCyclePillar = () => {
    _pIdx = (_pIdx + 1) % _pillars.length;
    document.getElementById('tubePillarNum').textContent = _pIdx + 1;
    document.getElementById('tubeStageTitle').textContent = _pillars[_pIdx][0];
    document.getElementById('tubeStageDesc').textContent = _pillars[_pIdx][1];
  };
  window.tubeCycleSpeed = () => {
    _sIdx = (_sIdx + 1) % _speeds.length;
    const sp = _speeds[_sIdx];
    document.getElementById('tubeSpeedLbl').textContent = sp.toFixed(2).replace('.00','.0') + '×';
    const v = document.getElementById('tubeVideoPlayer'); if (v) v.playbackRate = sp;
  };
  window.tubeLoadMedia = f => {
    if (!f) return;
    const v = document.getElementById('tubeVideoPlayer'); if (v) { v.src = URL.createObjectURL(f); v.style.display = 'block'; v.play(); }
    document.getElementById('tubeStageTitle').textContent = 'LIVE RAM BROADCAST: ' + f.name;
  };
  window.tubeToggleTheater = () => { const b = document.getElementById('tubeStageBody'); if (b) b.style.padding = (b.style.padding === '24px') ? '12px' : '24px'; };
})();
