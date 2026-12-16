(function () {
  const CHANNELS = ['WORLD', 'AFRICA', 'ASIA', 'AMERICA', 'EUROPE', 'POETRY', 'INTERSCHOOL', 'LIVE_MUSIC'];
  const PILLARS = [
    { name: 'PILLAR 1 • LIVE VIDEO & ARTIST BROADCAST', desc: 'ISO/IEC 23008 adaptive video & live artist audio across CoRe7 nodes.' },
    { name: 'PILLAR 2 • SCIENTIFIC & ENGINEERING STAGE', desc: 'IZRAi-ZUF demonstrations, hardware telemetry, and field lectures.' },
    { name: 'PILLAR 3 • SOVEREIGN CREATOR & LIVE MUSIC HUB', desc: 'Direct artist streaming with zero-disk RAM delivery and GHS (₵) support.' }
  ];
  const SPEEDS = [1.0, 1.25, 1.5, 2.0, 0.75];

  let activeChannel = 'WORLD';
  let pillarIdx = 0;
  let speedIdx = 0;
  let theaterMode = false;
  let ccEnabled = true;
  let menuOpen = false;
  let liveMusicMode = false;

  const tubeQueue = [
    {
      id: 201,
      channel: 'LIVE_MUSIC',
      title: 'Volta & South Dayi Live Acoustic / Highlife Session',
      artist: '@southdayi_live_stage',
      src: '',
      isAudio: true,
      duration: 'LIVE AUDIO • 0B RAM'
    },
    {
      id: 202,
      channel: 'AFRICA',
      title: 'South Dayi Solar Mesh Field Broadcast',
      artist: '@core7_node',
      src: '',
      isAudio: false,
      duration: 'ISO 23008 • 0B RAM'
    }
  ];

  let activeItem = tubeQueue[0];

  window.tubeToggleMenu = function () {
    menuOpen = !menuOpen;
    window.renderTubeConsole();
  };

  window.tubeToggleLiveMusic = function () {
    liveMusicMode = !liveMusicMode;
    if (liveMusicMode) activeChannel = 'LIVE_MUSIC';
    window.renderTubeConsole();
  };

  window.tubeSetChannel = function (ch) {
    activeChannel = ch;
    liveMusicMode = (ch === 'LIVE_MUSIC');
    menuOpen = false;
    window.renderTubeConsole();
  };

  window.tubeCyclePillar = function () {
    pillarIdx = (pillarIdx + 1) % PILLARS.length;
    window.renderTubeConsole();
  };

  window.tubeCycleSpeed = function () {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    const rate = SPEEDS[speedIdx];
    const vid = document.getElementById('tubeVideoPlayer');
    if (vid) vid.playbackRate = rate;
    const lbl = document.getElementById('tubeSpeedLbl');
    if (lbl) lbl.textContent = rate.toFixed(rate % 1 === 0 ? 1 : 2) + '×';
  };

  window.tubeToggleTheater = function () {
    theaterMode = !theaterMode;
    const vid = document.getElementById('tubeVideoPlayer');
    if (vid && vid.videoHeight) {
      const isPortrait = vid.videoHeight > vid.videoWidth;
      vid.style.maxHeight = theaterMode ? '88vh' : (isPortrait ? '74vh' : '52vh');
    }
    window.renderTubeConsole();
  };

  window.tubeToggleCC = function () {
    ccEnabled = !ccEnabled;
    window.renderTubeConsole();
  };

  window.tubeLoadMedia = function (file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const isAudio = file.type.startsWith('audio/');
    const item = {
      id: Date.now(),
      channel: isAudio ? 'LIVE_MUSIC' : activeChannel,
      title: file.name,
      artist: '@core7_artist',
      src: url,
      isAudio,
      duration: isAudio ? 'LIVE AUDIO • 0B RAM' : 'LOCAL VIDEO • 0B RAM'
    };
    if (isAudio) liveMusicMode = true;
    tubeQueue.unshift(item);
    window.tubePlayItem(item.id);
  };

  window.tubeAddUrl = function () {
    const url = prompt('Enter Video or Live Music Stream URL (https://...mp4 / .mp3 / .m3u8):');
    if (!url || !url.trim()) return;
    const title = prompt('Enter Broadcast or Track Title:', 'Live Artist Stream') || 'Live Artist Stream';
    const isAudio = /\.(mp3|ogg|wav|aac|flac)(\?|$)/i.test(url.trim()) || liveMusicMode;
    const item = {
      id: Date.now(),
      channel: isAudio ? 'LIVE_MUSIC' : activeChannel,
      title: title.trim(),
      artist: '@live_stage',
      src: url.trim(),
      isAudio,
      duration: 'LIVE STREAM • 0B RAM'
    };
    tubeQueue.unshift(item);
    window.tubePlayItem(item.id);
  };

  window.tubePlayItem = function (id) {
    const item = tubeQueue.find(x => x.id === id);
    if (!item) return;
    activeItem = item;
    liveMusicMode = Boolean(item.isAudio);
    window.renderTubeConsole();
  };

  window.tubeDeleteItem = function (id) {
    const idx = tubeQueue.findIndex(x => x.id === id);
    if (idx !== -1) {
      tubeQueue.splice(idx, 1);
      if (activeItem && activeItem.id === id) {
        activeItem = tubeQueue[0] || { id: 0, channel: 'WORLD', title: 'Standby Stage', artist: '@core7_node', src: '', isAudio: false, duration: '0B RAM' };
      }
      window.renderTubeConsole();
    }
  };

  window.tubeShareVideo = function () {
    const title = activeItem ? `${activeItem.title} (${activeItem.artist})` : 'ZorMeLo Tube Live Stage';
    if (navigator.share) {
      navigator.share({ title: 'ZorMeLo Tube', text: title }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(title).catch(() => {});
      alert('Stream link/title copied!');
    }
  };

  function bindMediaElement() {
    const vid = document.getElementById('tubeVideoPlayer');
    if (!vid || !activeItem || !activeItem.src) return;
    vid.onloadedmetadata = function () {
      if (activeItem.isAudio) return;
      const w = vid.videoWidth || 16;
      const h = vid.videoHeight || 9;
      const isPortrait = h > w;
      vid.style.aspectRatio = w + ' / ' + h;
      vid.style.width = '100%';
      vid.style.height = 'auto';
      vid.style.maxHeight = theaterMode ? '88vh' : (isPortrait ? '74vh' : '52vh');
      vid.style.objectFit = 'contain';
      const badge = document.getElementById('tubeIsoBadge');
      if (badge) badge.textContent = `● ISO 23008 • ${w}×${h} (${isPortrait ? 'Portrait' : 'Landscape'})`;
    };
    vid.src = activeItem.src;
    vid.playbackRate = SPEEDS[speedIdx];
    vid.play().catch(() => {});
  }

  window.renderTubeConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const p = PILLARS[pillarIdx];
    const items = tubeQueue.filter(x => activeChannel === 'WORLD' || x.channel === activeChannel);

    scr.innerHTML = `
      <div id="zmlTubeOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <style>
          #zmlTubeOfficial button, #zmlTubeOfficial label {
            min-height: 30px !important;
            padding: 4px 7px !important;
            font-size: 10.5px !important;
            white-space: nowrap !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 4px !important;
            border-radius: 7px !important;
          }
        </style>

        <!-- Compact Single-Row Header with Dropdown Menu Trigger -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:6px;">
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📺 ZorMeLo Tube • ${activeChannel.replace('_', ' ')}</div>
            <div id="tubeIsoBadge" style="font-size:9.5px;color:#38bdf8;">● ISO 23008/639 • Pillar ${pillarIdx + 1}/3 • 0B Disk</div>
          </div>
          <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
            <button type="button" onclick="window.tubeToggleMenu()" style="background:${menuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;font-weight:800;">
              📂 Menu ${menuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;font-weight:700;">◀</button>
          </div>
        </div>

        <!-- Collapsible Dropdown Drawer (Saves Screen Space When Closed) -->
        ${menuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:10px;padding:8px;margin-bottom:7px;">
            <div style="font-size:9.5px;font-weight:800;color:#38bdf8;margin-bottom:5px;">CONTINENTAL &amp; LIVE ARTIST CHANNELS</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:7px;">
              ${CHANNELS.map(c => `
                <button type="button" onclick="window.tubeSetChannel('${c}')"
                  style="background:${c === activeChannel ? '#0284c7' : '#162033'};color:${c === activeChannel ? '#fff' : '#cbd5e1'};border:1px solid #2d3b55;font-weight:700;">
                  ${c === 'LIVE_MUSIC' ? '🎤 Live Music' : c[0] + c.slice(1).toLowerCase()}
                </button>
              `).join('')}
            </div>
            <div style="font-size:9.5px;font-weight:800;color:#34d399;margin-bottom:5px;">STAGE &amp; PLAYBACK CONTROLS</div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">
              <button type="button" onclick="window.tubeCyclePillar()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">🎭 P-${pillarIdx + 1}/3</button>
              <button type="button" onclick="window.tubeCycleSpeed()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⏩ <span id="tubeSpeedLbl">${SPEEDS[speedIdx]}×</span></button>
              <button type="button" onclick="window.tubeToggleTheater()" style="background:${theaterMode ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">🖥️ Wide</button>
              <button type="button" onclick="window.tubeToggleCC()" style="background:${ccEnabled ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">💬 CC</button>
            </div>
          </div>
        ` : ''}

        <!-- Spacious Video & Live Artist Stage -->
        <div style="background:#050914;border:1px solid #1e293b;border-radius:12px;padding:7px;margin-bottom:7px;">
          ${activeItem && activeItem.src && !activeItem.isAudio ? `
            <video id="tubeVideoPlayer" controls playsinline style="width:100%;height:auto;max-height:${theaterMode ? '88vh' : '74vh'};object-fit:contain;border-radius:8px;background:#000;display:block;margin-bottom:6px;"></video>
          ` : ''}

          ${activeItem && activeItem.src && activeItem.isAudio ? `
            <div style="background:radial-gradient(circle at top,#064e3b 0%,#090f1e 80%);border:1px solid #10b981;border-radius:10px;padding:12px;margin-bottom:6px;text-align:center;">
              <div style="font-size:24px;margin-bottom:4px;">🎤🎶</div>
              <div style="font-size:13px;font-weight:800;color:#fff;">${activeItem.title}</div>
              <div style="font-size:10.5px;color:#34d399;margin-bottom:8px;">${activeItem.artist} • Live Artist Audio Stream</div>
              <audio id="tubeVideoPlayer" controls autoplay style="width:100%;height:34px;"></audio>
            </div>
          ` : ''}

          ${!activeItem || !activeItem.src ? `
            <div style="background:${liveMusicMode ? 'radial-gradient(circle at top,#064e3b 0%,#0f172a 80%)' : '#0f172a'};border:1px solid ${liveMusicMode ? '#10b981' : '#1e293b'};border-radius:9px;padding:12px;margin-bottom:6px;">
              <div style="font-size:10.5px;font-weight:800;color:${liveMusicMode ? '#34d399' : '#38bdf8'};margin-bottom:3px;">
                ${liveMusicMode ? '🎤 LIVE ARTIST MUSIC & AUDIO STAGE' : p.name}
              </div>
              <div style="font-size:13px;font-weight:800;color:#f8fafc;margin-bottom:3px;">${activeItem ? activeItem.title : 'Ready for Broadcast'}</div>
              <div style="font-size:10.5px;color:#cbd5e1;line-height:1.35;">
                ${liveMusicMode ? 'Stream live performances, acoustic sessions, or upload audio tracks with instant GHS (₵) fan support.' : p.desc}
              </div>
            </div>
          ` : ''}

          ${ccEnabled ? `
            <div style="background:#0f172a;border-left:3px solid #10b981;padding:3px 8px;border-radius:5px;font-size:10px;color:#cbd5e1;margin-bottom:6px;">
              [ISO 639 CC] Synchronized captions &amp; live audio metadata active.
            </div>
          ` : ''}

          <!-- Slim 1-Row Primary Media & Live Music Strip -->
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;">
            <label style="background:#10b981;color:#042f2e;font-weight:800;cursor:pointer;">
              📁 Media
              <input type="file" accept="video/*,audio/*" onchange="window.tubeLoadMedia(this.files[0])" style="display:none;">
            </label>
            <button type="button" onclick="window.tubeAddUrl()" style="background:#0284c7;color:#fff;border:none;font-weight:800;">🔗 Stream</button>
            <button type="button" onclick="window.tubeToggleLiveMusic()" style="background:${liveMusicMode ? '#059669' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:800;">🎤 Music</button>
            <button type="button" onclick="window.tubeShareVideo()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">📤 Share</button>
          </div>
        </div>

        <!-- Compact Broadcast & Artist Track Queue -->
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${items.map(item => {
            const isPlaying = activeItem && activeItem.id === item.id;
            return `
              <div style="background:#0f172a;border:1px solid ${isPlaying ? '#10b981' : '#1e293b'};border-radius:9px;padding:7px 9px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div onclick="window.tubePlayItem(${item.id})" style="min-width:0;flex:1;cursor:pointer;">
                  <div style="font-size:11.5px;font-weight:800;color:${isPlaying ? '#34d399' : '#f8fafc'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${item.isAudio ? '🎵' : '🎬'} ${item.title}
                  </div>
                  <div style="font-size:9.5px;color:#94a3b8;">${item.artist} • ${item.duration}</div>
                </div>
                <button type="button" onclick="window.tubeDeleteItem(${item.id})" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;font-weight:700;">🗑️</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    bindMediaElement();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.tube = { title: '📺 ZorMeLo Tube', html: '' };

  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'tube') window.renderTubeConsole();
    };
  }
})();
