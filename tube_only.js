(function () {
  const CHANNELS = [
    { id: 'WORLD', label: '🌍 World' },
    { id: 'AFRICA', label: '🦁 Africa' },
    { id: 'ASIA', label: '🏮 Asia' },
    { id: 'AMERICA', label: '🗽 America' },
    { id: 'EUROPE', label: '🏰 Europe' },
    { id: 'POETRY', label: '📜 Poetry' },
    { id: 'INTERSCHOOL', label: '🏆 Interschool' },
    { id: 'LIVE_MUSIC', label: '🎤 Live Music' }
  ];

  const PILLARS = [
    { name: 'PILLAR 1 • LIVE VIDEO & ARTIST BROADCAST', desc: 'ISO/IEC 23008 adaptive video & live artist audio across CoRe7 nodes.' },
    { name: 'PILLAR 2 • SCIENTIFIC & ENGINEERING STAGE', desc: 'IZRAi-ZUF demonstrations, hardware telemetry, and field lectures.' },
    { name: 'PILLAR 3 • SOVEREIGN CREATOR & LIVE MUSIC HUB', desc: 'Direct artist streaming with zero-disk RAM delivery and GHS (₵) support.' }
  ];

  const CONTINENTAL_STORIES = {
    AFRICA: [
      { title: 'The Volta Basin & South Dayi Oral Chronicles', artist: '@volta_griots', text: 'Along the eastern banks of Lake Volta in South Dayi, elders and young innovators blend ancestral storytelling with solar-powered mesh networks to preserve heritage across generations.' },
      { title: 'Pan-African Science & Continental Unity', artist: '@accra_archives', text: 'From ancient astronomical alignments in Nabta Playa to modern zero-disk edge computing in Ghana, African thinkers pioneer resilient, self-reliant technologies.' }
    ],
    ASIA: [
      { title: 'Silk Road Scholars & Astronomical Observatories', artist: '@samarkand_chronicle', text: 'Across Samarkand, Baghdad, and Kyoto, centuries of cross-continental scholars mapped the stars, translated mathematical treatises, and connected distant civilizations.' }
    ],
    AMERICA: [
      { title: 'Andean Sky Bridges & Pan-American Innovation', artist: '@andes_dispatch', text: 'High in the Andes, engineers wove suspended fiber bridges that endured for centuries—inspiring modern distributed mesh architectures across the Americas.' }
    ],
    EUROPE: [
      { title: 'Riemann Hypothesis & The Geometry of Primes', artist: '@euler_stage', text: 'For over 160 years, mathematicians across Europe and the world have explored the zeta function, seeking the deep harmonic order hidden inside prime numbers.' }
    ],
    POETRY: [
      { title: 'Drums of the Volta — Spoken Word Symphony', artist: '@ghana_poets_guild', text: 'Listen to the talking drum speak across the hills of Peki and Kpeve: every rhythm carries a proverb, every pause holds a memory, every voice unites the continent.' }
    ],
    INTERSCHOOL: [
      { title: 'National Science & Maths Quiz — Continental Challenge', artist: '@interschool_arena', text: 'Students from senior high schools across Ghana and West Africa compete in real-time physics, chemistry, and mathematics problem-solving rounds.' }
    ],
    LIVE_MUSIC: [
      { title: 'Volta & South Dayi Live Acoustic / Highlife Session', artist: '@southdayi_live_stage', text: 'Live guitar, percussion, and vocal sessions streamed directly from the Volta basin with zero disk footprint.' }
    ],
    WORLD: [
      { title: 'One Planet, Seven Cores — Global Cultural Relay', artist: '@zormelo_world_stage', text: 'Broadcasting live stories, poetry, science, and music across Africa, Asia, the Americas, and Europe with zero disk footprint.' }
    ]
  };

  const SPEEDS = [1.0, 1.25, 1.5, 2.0, 0.75];

  let activeChannel = 'WORLD';
  let pillarIdx = 0;
  let speedIdx = 0;
  let theaterMode = false;
  let ccEnabled = true;
  let menuOpen = false;
  let narrating = false;
  let storyTimer = null;
  let storyCursor = 0;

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

  function stopNarration() {
    narrating = false;
    if (storyTimer) { clearTimeout(storyTimer); storyTimer = null; }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  window.tubeToggleMenu = function () {
    menuOpen = !menuOpen;
    window.renderTubeConsole();
  };

  window.tubeSetChannel = function (ch) {
    activeChannel = ch;
    menuOpen = false;
    window.renderTubeConsole();
    if (narrating) window.tubePlayNextStory(true);
  };

  window.tubeCyclePillar = function () {
    pillarIdx = (pillarIdx + 1) % PILLARS.length;
    window.renderTubeConsole();
  };

  window.tubeCycleSpeed = function () {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    window.renderTubeConsole();
  };

  window.tubeToggleTheater = function () {
    theaterMode = !theaterMode;
    window.renderTubeConsole();
  };

  window.tubeToggleCC = function () {
    ccEnabled = !ccEnabled;
    window.renderTubeConsole();
  };

  window.tubePlayNextStory = function (autoAdvance) {
    const scr = document.getElementById('activeScreen');
    if (!scr || !document.getElementById('zmlTubeOfficial')) { stopNarration(); return; }

    const pool = CONTINENTAL_STORIES[activeChannel] || CONTINENTAL_STORIES.WORLD;
    const story = pool[storyCursor % pool.length];
    storyCursor++;

    activeItem = {
      id: Date.now(),
      channel: activeChannel,
      title: story.title,
      artist: story.artist,
      storyText: story.text,
      src: '',
      isAudio: false,
      duration: 'AUTO-STORY • LIVE'
    };

    window.renderTubeConsole();

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(`${story.title}. ${story.text}`);
        u.lang = (activeChannel === 'AFRICA' || activeChannel === 'POETRY' || activeChannel === 'INTERSCHOOL') ? 'en-GH' : 'en-US';
        u.rate = SPEEDS[speedIdx];
        u.onend = function () {
          if (narrating && autoAdvance) {
            storyTimer = setTimeout(() => window.tubePlayNextStory(true), 1200);
          }
        };
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  };

  window.tubeToggleAutoStory = function () {
    if (narrating) {
      stopNarration();
      window.renderTubeConsole();
      return;
    }
    narrating = true;
    window.tubePlayNextStory(true);
  };

  window.tubeLoadMedia = function (file) {
    if (!file) return;
    stopNarration();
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
    if (isAudio) activeChannel = 'LIVE_MUSIC';
    tubeQueue.unshift(item);
    activeItem = item;
    window.renderTubeConsole();
  };

  window.tubeAddUrl = function () {
    const url = prompt('Enter Video or Live Music Stream URL (https://...mp4 / .mp3 / .m3u8):');
    if (!url || !url.trim()) return;
    stopNarration();
    const title = prompt('Enter Broadcast or Track Title:', 'Live Artist Stream') || 'Live Artist Stream';
    const isAudio = /\.(mp3|ogg|wav|aac|flac)(\?|$)/i.test(url.trim()) || activeChannel === 'LIVE_MUSIC';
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
    activeItem = item;
    window.renderTubeConsole();
  };

  window.tubePlayItem = function (id) {
    const item = tubeQueue.find(x => x.id === id);
    if (!item) return;
    stopNarration();
    activeItem = item;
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
    const isMusic = activeChannel === 'LIVE_MUSIC' || (activeItem && activeItem.isAudio);
    const items = tubeQueue.filter(x => activeChannel === 'WORLD' || x.channel === activeChannel);

    scr.innerHTML = `
      <div id="zmlTubeOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <style>
          #zmlTubeOfficial button, #zmlTubeOfficial label {
            min-height: 32px !important;
            padding: 5px 8px !important;
            font-size: 11px !important;
            white-space: nowrap !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 4px !important;
            border-radius: 8px !important;
          }
        </style>

        <!-- 1. Orderly 2-Button Top Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <div style="min-width:0;">
            <div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📺 ZorMeLo Tube • ${activeChannel.replace('_', ' ')}</div>
            <div id="tubeIsoBadge" style="font-size:10px;color:#38bdf8;">● ISO 23008/639 • Pillar ${pillarIdx + 1}/3 • 0B Disk</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.tubeToggleMenu()" style="background:${menuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;font-weight:800;">
              📂 Menu ${menuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="stopNarration();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- 2. Collapsible Dropdown Drawer (Channels + Stage Settings) -->
        ${menuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;margin-bottom:8px;">
            <div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:6px;letter-spacing:0.3px;">CONTINENTAL &amp; LIVE ARTIST CHANNELS</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:10px;">
              ${CHANNELS.map(c => `
                <button type="button" onclick="window.tubeSetChannel('${c.id}')"
                  style="background:${c.id === activeChannel ? '#0284c7' : '#162033'};color:${c.id === activeChannel ? '#fff' : '#cbd5e1'};border:1px solid #2d3b55;font-weight:700;justify-content:flex-start !important;padding-left:10px !important;">
                  ${c.label}
                </button>
              `).join('')}
            </div>

            <div style="font-size:10px;font-weight:800;color:#34d399;margin-bottom:6px;letter-spacing:0.3px;">STAGE &amp; PLAYBACK CONTROLS</div>
            <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;">
              <button type="button" onclick="window.tubeCyclePillar()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">🎭 P-${pillarIdx + 1}/3</button>
              <button type="button" onclick="window.tubeCycleSpeed()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⏩ ${SPEEDS[speedIdx]}×</button>
              <button type="button" onclick="window.tubeToggleTheater()" style="background:${theaterMode ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">🖥️ Wide</button>
              <button type="button" onclick="window.tubeToggleCC()" style="background:${ccEnabled ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">💬 CC</button>
            </div>
          </div>
        ` : ''}

        <!-- 3. Full-Space Video, Music & Continental Story Stage -->
        <div style="background:#050914;border:1px solid #1e293b;border-radius:12px;padding:8px;margin-bottom:8px;">
          ${activeItem && activeItem.src && !activeItem.isAudio ? `
            <video id="tubeVideoPlayer" controls playsinline style="width:100%;height:auto;max-height:${theaterMode ? '88vh' : '74vh'};object-fit:contain;border-radius:8px;background:#000;display:block;margin-bottom:7px;"></video>
          ` : ''}

          ${activeItem && activeItem.src && activeItem.isAudio ? `
            <div style="background:radial-gradient(circle at top,#064e3b 0%,#090f1e 80%);border:1px solid #10b981;border-radius:10px;padding:14px;margin-bottom:7px;text-align:center;">
              <div style="font-size:26px;margin-bottom:4px;">🎤🎶</div>
              <div style="font-size:13.5px;font-weight:800;color:#fff;">${activeItem.title}</div>
              <div style="font-size:10.5px;color:#34d399;margin-bottom:8px;">${activeItem.artist} • Live Artist Audio Stream</div>
              <audio id="tubeVideoPlayer" controls autoplay style="width:100%;height:34px;"></audio>
            </div>
          ` : ''}

          ${!activeItem || !activeItem.src ? `
            <div style="background:${isMusic ? 'radial-gradient(circle at top,#064e3b 0%,#0f172a 85%)' : '#0f172a'};border:1px solid ${isMusic ? '#10b981' : '#1e293b'};border-radius:10px;padding:14px;margin-bottom:7px;">
              <div style="font-size:10.5px;font-weight:800;color:${narrating || isMusic ? '#34d399' : '#38bdf8'};margin-bottom:4px;">
                ${narrating ? `📖 CONTINENTAL AUTO-STORY • ${activeChannel}` : (isMusic ? '🎤 LIVE ARTIST MUSIC & AUDIO STAGE' : p.name)}
              </div>
              <div style="font-size:14px;font-weight:800;color:#f8fafc;margin-bottom:5px;">${activeItem ? activeItem.title : 'Ready for Broadcast'}</div>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.45;">
                ${activeItem && activeItem.storyText ? activeItem.storyText : (isMusic ? 'Stream live performances, acoustic sessions, or upload artist audio tracks in zero-disk RAM.' : p.desc)}
              </div>
              ${activeItem && activeItem.storyText ? `<div style="font-size:10px;color:#38bdf8;font-weight:700;margin-top:6px;">Narrator: ${activeItem.artist} • Multi-Accent Voice Synthesis</div>` : ''}
            </div>
          ` : ''}

          ${ccEnabled ? `
            <div style="background:#0f172a;border-left:3px solid #10b981;padding:4px 8px;border-radius:5px;font-size:10px;color:#cbd5e1;margin-bottom:7px;">
              [ISO 639 CC] Synchronized captions &amp; live audio metadata active.
            </div>
          ` : ''}

          <!-- 4. Evenly Aligned 4-Button Primary Action Bar -->
          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;">
            <label style="background:#10b981;color:#042f2e;font-weight:800;cursor:pointer;">
              📁 Media
              <input type="file" accept="video/*,audio/*" onchange="window.tubeLoadMedia(this.files[0])" style="display:none;">
            </label>
            <button type="button" onclick="window.tubeAddUrl()" style="background:#0284c7;color:#fff;border:none;font-weight:800;">🔗 Stream</button>
            <button type="button" onclick="window.tubeToggleAutoStory()" style="background:${narrating ? '#b91c1c' : '#162033'};color:${narrating ? '#fff' : '#34d399'};border:1px solid ${narrating ? '#ef4444' : '#10b981'};font-weight:800;">${narrating ? '⏹️ Stop' : '📖 Story'}</button>
            <button type="button" onclick="window.tubeShareVideo()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">📤 Share</button>
          </div>
        </div>

        <!-- 5. Orderly Broadcast & Artist Track Queue -->
        <div style="font-size:10.5px;font-weight:800;color:#94a3b8;margin-bottom:5px;letter-spacing:0.3px;">BROADCAST &amp; ARTIST QUEUE (${items.length})</div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${items.map(item => {
            const isPlaying = activeItem && activeItem.id === item.id;
            return `
              <div style="background:#0f172a;border:1px solid ${isPlaying ? '#10b981' : '#1e293b'};border-radius:10px;padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div onclick="window.tubePlayItem(${item.id})" style="min-width:0;flex:1;cursor:pointer;">
                  <div style="font-size:12px;font-weight:800;color:${isPlaying ? '#34d399' : '#f8fafc'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                    ${item.isAudio ? '🎵' : '🎬'} ${item.title}
                  </div>
                  <div style="font-size:10px;color:#94a3b8;">${item.artist} • ${item.duration}</div>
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
