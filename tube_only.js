(function () {
  const CHANNELS = ['WORLD', 'AFRICA', 'ASIA', 'AMERICA', 'EUROPE', 'POETRY', 'INTERSCHOOL'];
  const PILLARS = [
    { name: 'PILLAR 1 • LIVE TELEMETRY & EDGE BROADCAST', desc: 'Real-time WebP video & audio stream synchronized across CoRe7 nodes.', bitrate: '1.4 Mbps WebP-Stream' },
    { name: 'PILLAR 2 • SCIENTIFIC & ENGINEERING EXHIBITION', desc: 'Interactive hardware schematics, IZRAi-ZUF physics, and live field demonstrations.', bitrate: '980 kbps Adaptive' },
    { name: 'PILLAR 3 • SOVEREIGN CREATOR & GLOBAL STAGE', desc: 'Zero-disk creator broadcasts with instant Paystack/MoMo settlement rail (API-10).', bitrate: '1.2 Mbps Low-Latency' }
  ];
  const SPEEDS = [1.0, 1.25, 1.5, 2.0, 0.75];

  let activeChannel = 'WORLD';
  let pillarIdx = 0;
  let speedIdx = 0;
  let theaterMode = false;
  let ccEnabled = true;

  const tubeQueue = [
    {
      id: 201,
      channel: 'AFRICA',
      title: 'South Dayi & Volta Basin Solar Mesh Field Report',
      src: '',
      duration: 'LIVE • 0B RAM',
      pillar: 'Pillar 1'
    },
    {
      id: 202,
      channel: 'WORLD',
      title: 'IZRAi-ZUF Engine Constant K=10 Optical & Physics Demo',
      src: '',
      duration: '04:18 • Adaptive',
      pillar: 'Pillar 2'
    }
  ];

  let activeItem = tubeQueue[0];

  window.tubeSetChannel = function (ch) {
    activeChannel = ch;
    CHANNELS.forEach(c => {
      const btn = document.getElementById('tubeCh_' + c);
      if (btn) {
        btn.style.background = c === ch ? '#0284c7' : '#162033';
        btn.style.color = c === ch ? '#ffffff' : '#cbd5e1';
      }
    });
    renderTubePlaylist();
  };

  window.tubeCyclePillar = function () {
    pillarIdx = (pillarIdx + 1) % PILLARS.length;
    const p = PILLARS[pillarIdx];
    const numEl = document.getElementById('tubePillarNum');
    const titleEl = document.getElementById('tubePillarTitle');
    const descEl = document.getElementById('tubePillarDesc');
    const bitEl = document.getElementById('tubeBitrateBadge');
    if (numEl) numEl.textContent = String(pillarIdx + 1);
    if (titleEl) titleEl.textContent = p.name;
    if (descEl) descEl.textContent = p.desc;
    if (bitEl) bitEl.textContent = p.bitrate;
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
    if (vid) vid.style.maxHeight = theaterMode ? '340px' : '210px';
    const btn = document.getElementById('tubeTheaterBtn');
    if (btn) {
      btn.style.background = theaterMode ? '#0284c7' : '#162033';
      btn.style.color = theaterMode ? '#ffffff' : '#cbd5e1';
    }
  };

  window.tubeToggleCC = function () {
    ccEnabled = !ccEnabled;
    const cc = document.getElementById('tubeCcStrip');
    if (cc) cc.style.display = ccEnabled ? 'block' : 'none';
  };

  window.tubeTogglePiP = async function () {
    const vid = document.getElementById('tubeVideoPlayer');
    if (vid && document.pictureInPictureEnabled && vid.src) {
      try {
        if (document.pictureInPictureElement) await document.exitPictureInPicture();
        else await vid.requestPictureInPicture();
      } catch (e) {}
    } else {
      alert('Load a video stream first to use Picture-in-Picture.');
    }
  };

  window.tubeLoadMedia = function (file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const item = {
      id: Date.now(),
      channel: activeChannel,
      title: file.name,
      src: url,
      duration: 'LOCAL RAM • 0B DISK',
      pillar: `Pillar ${pillarIdx + 1}`
    };
    tubeQueue.unshift(item);
    window.tubePlayItem(item.id);
  };

  window.tubeAddUrl = function () {
    const url = prompt('Enter Video or Audio Stream URL (https://...mp4 / .webm / .mp3):');
    if (!url || !url.trim()) return;
    const title = prompt('Enter Broadcast Title:', 'CoRe7 Edge Media Stream') || 'CoRe7 Edge Media Stream';
    const item = {
      id: Date.now(),
      channel: activeChannel,
      title: title.trim(),
      src: url.trim(),
      duration: 'STREAM • LIVE',
      pillar: `Pillar ${pillarIdx + 1}`
    };
    tubeQueue.unshift(item);
    window.tubePlayItem(item.id);
  };

  window.tubePlayItem = function (id) {
    const item = tubeQueue.find(x => x.id === id);
    if (!item) return;
    activeItem = item;
    const vid = document.getElementById('tubeVideoPlayer');
    const ph = document.getElementById('tubeStagePlaceholder');
    const tEl = document.getElementById('tubeActiveTitle');
    if (tEl) tEl.textContent = item.title;

    if (vid && item.src) {
      vid.onloadedmetadata = function () {
        const w = vid.videoWidth || 16;
        const h = vid.videoHeight || 9;
        const isPortrait = h > w;
        vid.style.aspectRatio = w + " / " + h;
        vid.style.width = "100%";
        vid.style.height = "auto";
        vid.style.maxHeight = theaterMode ? "86vh" : (isPortrait ? "72vh" : "46vh");
        vid.style.objectFit = "contain";
        const badge = document.getElementById("tubeBitrateBadge");
        if (badge) badge.textContent = `● ISO 23008 • ${w}×${h} (${isPortrait ? "Portrait" : "Landscape"})`;
      };
      vid.src = item.src;
      vid.style.display = 'block';
      vid.playbackRate = SPEEDS[speedIdx];
      vid.play().catch(() => {});
      if (ph) ph.style.display = 'none';
    } else if (vid && ph) {
      vid.pause();
      vid.style.display = 'none';
      ph.style.display = 'flex';
    }
    renderTubePlaylist();
  };

  window.tubeDeleteItem = function (id) {
    const idx = tubeQueue.findIndex(x => x.id === id);
    if (idx !== -1) {
      tubeQueue.splice(idx, 1);
      if (activeItem && activeItem.id === id) {
        activeItem = tubeQueue[0] || { id: 0, channel: activeChannel, title: 'Standby Broadcast Stage', src: '', duration: '0B RAM', pillar: 'Pillar 1' };
        window.tubePlayItem(activeItem.id);
      }
      renderTubePlaylist();
    }
  };

  window.tubeShareVideo = function () {
    const title = activeItem ? activeItem.title : 'ZorMeLo Tube Broadcast';
    if (navigator.share) {
      navigator.share({ title: 'ZorMeLo Tube', text: title }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(title).catch(() => {});
      alert('Broadcast title copied!');
    }
  };

  function renderTubePlaylist() {
    const listEl = document.getElementById('tubeQueueList');
    if (!listEl) return;
    const items = tubeQueue.filter(x => activeChannel === 'WORLD' || x.channel === activeChannel);
    if (!items.length) {
      listEl.innerHTML = `<div style="text-align:center;color:#64748b;font-size:11px;padding:12px;">No broadcasts in ${activeChannel} yet. Tap 📁 Load File or 🔗 Stream URL above.</div>`;
      return;
    }
    listEl.innerHTML = items.map(item => {
      const isPlaying = activeItem && activeItem.id === item.id;
      return `
        <div style="background:#0f172a;border:1px solid ${isPlaying ? '#10b981' : '#1e293b'};border-radius:10px;padding:8px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div onclick="window.tubePlayItem(${item.id})" style="min-width:0;flex:1;cursor:pointer;">
            <div style="font-size:11.5px;font-weight:800;color:${isPlaying ? '#34d399' : '#f8fafc'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${isPlaying ? '▶️' : '🎬'} ${item.title}
            </div>
            <div style="font-size:9.5px;color:#94a3b8;">${item.channel} • ${item.pillar} • ${item.duration}</div>
          </div>
          <button type="button" onclick="window.tubeDeleteItem(${item.id})" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:7px;padding:4px 7px;font-size:10px;font-weight:700;">🗑️</button>
        </div>
      `;
    }).join('');
  }

  window.renderTubeConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const p = PILLARS[pillarIdx];
    const chIcons = { WORLD: '🌍', AFRICA: '🦁', ASIA: '🏮', AMERICA: '🗽', EUROPE: '🏰', POETRY: '📜', INTERSCHOOL: '🏆' };

    scr.innerHTML = `
      <div style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <!-- Header -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
          <div>
            <div style="font-size:14px;font-weight:800;">📺 ZorMeLo Tube</div>
            <div style="font-size:10px;color:#38bdf8;">ISO/IEC 23008 / 639 • 3-Pillar Stage • 0B Disk</div>
          </div>
          <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">◀ Back</button>
        </div>

        <!-- Continental & Cultural Channel Pills -->
        <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;">
          ${CHANNELS.map(c => `
            <button id="tubeCh_${c}" type="button" onclick="window.tubeSetChannel('${c}')"
              style="background:${c === activeChannel ? '#0284c7' : '#162033'};color:${c === activeChannel ? '#ffffff' : '#cbd5e1'};border:1px solid #2d3b55;border-radius:999px;padding:4px 10px;font-size:10.5px;font-weight:700;white-space:nowrap;flex-shrink:0;">
              ${chIcons[c]} ${c[0] + c.slice(1).toLowerCase()}
            </button>
          `).join('')}
        </div>

        <!-- Broadcast Stage Card -->
        <div style="background:#090d16;border:1px solid #1e293b;border-radius:12px;padding:9px;margin-bottom:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span id="tubeBitrateBadge" style="font-size:10px;font-weight:800;color:#10b981;">● ${p.bitrate}</span>
            <button type="button" onclick="window.tubeToggleCC()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;border-radius:6px;padding:2px 7px;font-size:9.5px;font-weight:700;">ISO 639 CC</button>
          </div>

          <!-- Video Player / Stage Display -->
          <video id="tubeVideoPlayer" controls playsinline style="display:${activeItem && activeItem.src ? 'block' : 'none'};width:100%;max-height:210px;border-radius:8px;background:#000;margin-bottom:6px;"></video>

          <div id="tubeStagePlaceholder" style="display:${activeItem && activeItem.src ? 'none' : 'flex'};flex-direction:column;justify-content:center;background:#0f172a;border:1px solid #1e293b;border-radius:9px;padding:12px;margin-bottom:6px;">
            <div id="tubePillarTitle" style="font-size:11.5px;font-weight:800;color:#38bdf8;margin-bottom:3px;">${p.name}</div>
            <div id="tubeActiveTitle" style="font-size:13px;font-weight:800;color:#f8fafc;margin-bottom:4px;">${activeItem ? activeItem.title : 'Ready for Broadcast'}</div>
            <div id="tubePillarDesc" style="font-size:11px;color:#cbd5e1;line-height:1.35;">${p.desc}</div>
          </div>

          <div id="tubeCcStrip" style="background:#0f172a;border-left:3px solid #10b981;padding:4px 8px;border-radius:5px;font-size:10px;color:#cbd5e1;margin-bottom:7px;">
            [ISO 639 CC] Adaptive audio &amp; closed captions active • 0B Disk RAM.
          </div>

          <!-- 3x2 Compact Stage Controls -->
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
            <button type="button" onclick="window.tubeCyclePillar()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;border-radius:7px;padding:6px 3px;font-size:10.5px;font-weight:700;">🎭 Pillar (<span id="tubePillarNum">${pillarIdx + 1}</span>/3)</button>
            <button type="button" onclick="window.tubeCycleSpeed()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;border-radius:7px;padding:6px 3px;font-size:10.5px;font-weight:700;">⏩ <span id="tubeSpeedLbl">1.0×</span></button>
            <button id="tubeTheaterBtn" type="button" onclick="window.tubeToggleTheater()" style="background:#162033;color:#cbd5e1;border:1px solid #2d3b55;border-radius:7px;padding:6px 3px;font-size:10.5px;font-weight:700;">🖥️ Theater</button>

            <label style="background:#10b981;color:#042f2e;border-radius:7px;padding:6px 3px;font-size:10.5px;font-weight:800;text-align:center;cursor:pointer;">
              📁 Load File
              <input type="file" accept="video/*,audio/*" onchange="window.tubeLoadMedia(this.files[0])" style="display:none;">
            </label>
            <button type="button" onclick="window.tubeAddUrl()" style="background:#0284c7;color:#ffffff;border:none;border-radius:7px;padding:6px 3px;font-size:10.5px;font-weight:800;">🔗 Stream URL</button>
            <button type="button" onclick="window.tubeShareVideo()" style="background:#162033;color:#34d399;border:1px solid #2d3b55;border-radius:7px;padding:6px 3px;font-size:10.5px;font-weight:700;">📤 Share</button>
          </div>
        </div>

        <!-- Zero-Disk Broadcast Queue -->
        <div style="font-size:10.5px;font-weight:800;color:#34d399;margin-bottom:5px;">CHANNEL BROADCAST QUEUE (0B DISK RAM)</div>
        <div id="tubeQueueList" style="display:flex;flex-direction:column;gap:6px;"></div>
      </div>
    `;
    renderTubePlaylist();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.tube = { title: '📺 ZorMeLo Tube', html: '' };

  // Strictly scoped listener: mounts ONLY when openScreen('tube') is called
  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'tube') window.renderTubeConsole();
    };
  }
})();
