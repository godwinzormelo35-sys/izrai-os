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

  const LANGS = [
    { code: 'en-GH', label: '🇬🇭 English (GH)' },
    { code: 'ee-GH', label: '🥁 Ewe (Volta)' },
    { code: 'ak-GH', label: '👑 Twi / Akan' },
    { code: 'fr-FR', label: '🌍 Français' }
  ];

  const PILLARS = [
    { name: 'PILLAR 1 • LIVE VIDEO & ARTIST BROADCAST', desc: 'ISO/IEC 23008 adaptive video & live artist audio across CoRe7 nodes.' },
    { name: 'PILLAR 2 • SCIENTIFIC & ENGINEERING STAGE', desc: 'IZRAi-ZUF demonstrations, hardware telemetry, and field lectures.' },
    { name: 'PILLAR 3 • SOVEREIGN CREATOR & LIVE MUSIC HUB', desc: 'Direct artist streaming with zero-disk RAM delivery and GHS (₵) support.' }
  ];

  const FALLBACK_STORIES = {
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
      { title: 'No active stream', artist: '@southdayi_live_stage', text: 'Live guitar, percussion, and vocal sessions streamed directly from the Volta basin with zero disk footprint.' }
    ],
    WORLD: [
      { title: 'One Planet, Seven Cores — Global Cultural Relay', artist: '@zormelo_world_stage', text: 'Broadcasting live stories, poetry, science, and music across Africa, Asia, the Americas, and Europe with zero disk footprint.' }
    ]
  };

  const SPEEDS = [1.0, 1.25, 1.5, 2.0, 0.75];

  let activeChannel = 'WORLD';
  let activeLangIdx = 0;
  let pillarIdx = 0;
  let speedIdx = 0;
  let theaterMode = false;
  let ccEnabled = true;
  let menuOpen = false;
  let narrating = false;
  let storyTimer = null;
  let storyCursor = 0;
  let vizAnim = null;

  const tubeQueue = [
    {
      id: 201,
      channel: 'LIVE_MUSIC',
      title: 'No active stream',
      artist: '@southdayi_live_stage',
      src: '',
      isAudio: true,
      duration: 'LIVE AUDIO • 0B RAM'
    },
    {
      id: 202,
      channel: 'AFRICA',
      title: 'Sample video stream',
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

  function getVaultKey(potIdx) {
    const v = window.ramApiVault || [];
    const item = v[potIdx];
    if (!item) return '';
    return typeof item === 'string' ? item.trim() : (item.key || item.val || '').trim();
  }

  async function fetchLiveAiStory(channel, langLabel) {
    const groqKey = getVaultKey(1); // POT-02 Groq
    if (!groqKey) return null;
    try {
      const res = await fetch('https://groq.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${groqKey}` },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',
          max_tokens: 140,
          messages: [{
            role: 'user',
            content: `Write a vivid 2-sentence cultural, historical, or scientific broadcast story for the "${channel}" channel in ${langLabel}. Output strictly JSON: {"title":"...","text":"..."}`
          }]
        })
      });
      const data = await res.json();
      const raw = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      const m = raw && raw.match(/\{[\s\S]*\}/);
      if (m) {
        const parsed = JSON.parse(m[0]);
        if (parsed.title && parsed.text) return { title: parsed.title, artist: '@zai_story_engine', text: parsed.text };
      }
    } catch (e) {}
    return null;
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

  window.tubeCycleLang = function () {
    activeLangIdx = (activeLangIdx + 1) % LANGS.length;
    window.renderTubeConsole();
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

  window.tubePlayNextStory = async function (autoAdvance) {
    const scr = (function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';return document.getElementById('activeScreen');})();
    if (!scr || !document.getElementById('zmlTubeOfficial')) { stopNarration(); return; }

    const lang = LANGS[activeLangIdx];
    const pool = FALLBACK_STORIES[activeChannel] || FALLBACK_STORIES.WORLD;
    let story = pool[storyCursor % pool.length];
    storyCursor++;

    // Try live AI continental story generation first, fallback cleanly if offline
    const aiStory = await fetchLiveAiStory(activeChannel, lang.label);
    if (aiStory) story = aiStory;
    if (!narrating) return;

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
        u.lang = lang.code;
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

  function startAudioVisualizer() {
    if (vizAnim) cancelAnimationFrame(vizAnim);
    const canvas = document.getElementById('tubeAudioViz');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;
    function draw() {
      if (!document.getElementById('tubeAudioViz')) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const bars = 28;
      const barW = (w / bars) - 2;
      for (let i = 0; i < bars; i++) {
        const amp = Math.abs(Math.sin(phase + i * 0.42)) * (h - 6) + 4;
        ctx.fillStyle = i % 2 === 0 ? '#10b981' : '#38bdf8';
        ctx.fillRect(i * (barW + 2), h - amp, barW, amp);
      }
      phase += 0.08;
      vizAnim = requestAnimationFrame(draw);
    }
    draw();
  }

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
    const scr = (function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';return document.getElementById('activeScreen');})();
    if (!scr) return;
    const p = PILLARS[pillarIdx];
    const lang = LANGS[activeLangIdx];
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
            <div style="font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📺 ZorMeLo Tube</div>
            <div id="tubeIsoBadge" style="font-size:10px;color:#38bdf8;">● ISO 23008/639 • ${lang.label} </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.tubeToggleMenu()" style="background:${menuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;font-weight:800;">
              📂 Menu ${menuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="stopNarration();if(typeof openScreen==='function')goHome();" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;font-weight:700;">◀ Back</button>
          </div>
        </div>

        <!-- 2. Collapsible Dropdown Drawer (Channels, ISO 639 Language & Stage Settings) -->
        ${menuOpen ? `
          <div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;margin-bottom:8px;">
            <div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:6px;">CONTINENTAL &amp; LIVE ARTIST CHANNELS</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:10px;">
              ${CHANNELS.map(c => `
                <button type="button" onclick="window.tubeSetChannel('${c.id}')"
                  style="background:${c.id === activeChannel ? '#0284c7' : '#162033'};color:${c.id === activeChannel ? '#fff' : '#cbd5e1'};border:1px solid #2d3b55;font-weight:700;justify-content:flex-start !important;padding-left:10px !important;">
                  ${c.label}
                </button>
              `).join('')}
            </div>

            <div style="font-size:10px;font-weight:800;color:#34d399;margin-bottom:6px;">STAGE, SPEED &amp; ISO 639 LANGUAGE</div>
            <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:5px;">
              <button type="button" onclick="window.tubeCycleLang()" style="background:#162033;color:#fbbf24;border:1px solid #2d3b55;font-weight:700;">🗣️ ${lang.label}</button>
              <button type="button" onclick="window.tubeCyclePillar()" style="background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">🎭 Pillar ${pillarIdx + 1}/3</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
              <button type="button" onclick="window.tubeCycleSpeed()" style="background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⏩ ${SPEEDS[speedIdx]}×</button>
              <button type="button" onclick="window.tubeToggleTheater()" style="background:${theaterMode ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">🖥️ Wide</button>
              <button type="button" onclick="window.tubeToggleCC()" style="background:${ccEnabled ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">💬 CC</button>
            </div>
          </div>
        ` : ''}

        <!-- 3. Full-Space Video, Live Artist Music & Continental Story Stage -->
        <div style="background:#050914;border:1px solid #1e293b;border-radius:12px;padding:8px;margin-bottom:8px;">
          ${activeItem && activeItem.src && !activeItem.isAudio ? `
            <video id="tubeVideoPlayer" controls playsinline style="width:100%;height:auto;max-height:${theaterMode ? '88vh' : '74vh'};object-fit:contain;border-radius:8px;background:#000;display:block;margin-bottom:7px;"></video>
          ` : ''}

          ${activeItem && activeItem.src && activeItem.isAudio ? `
            <div style="background:radial-gradient(circle at top,#064e3b 0%,#090f1e 80%);border:1px solid #10b981;border-radius:10px;padding:12px;margin-bottom:7px;text-align:center;">
              <canvas id="tubeAudioViz" width="260" height="36" style="width:100%;height:36px;margin-bottom:6px;display:block;"></canvas>
              <div style="font-size:13.5px;font-weight:800;color:#fff;">${activeItem.title}</div>
              <div style="font-size:10.5px;color:#34d399;margin-bottom:8px;">${activeItem.artist} • Live Artist Audio Stream</div>
              <audio id="tubeAudioPlayer" controls autoplay style="width:100%;height:34px;margin-bottom:6px;"></audio>
              <button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()" style="background:#10b981;color:#042f2e;border:none;font-weight:800;">💳 Tip Artist (From ₵2)</button>
            </div>
          ` : ''}

          ${!activeItem || !activeItem.src ? `
            <div style="background:${isMusic ? 'radial-gradient(circle at top,#064e3b 0%,#0f172a 85%)' : '#0f172a'};border:1px solid ${isMusic ? '#10b981' : '#1e293b'};border-radius:10px;padding:14px;margin-bottom:7px;">
              <div style="font-size:10.5px;font-weight:800;color:${narrating || isMusic ? '#34d399' : '#38bdf8'};margin-bottom:4px;">
                ${narrating ? `📖 LIVE AI CONTINENTAL STORY • ${activeChannel}` : (isMusic ? '🎤 LIVE MEDIA' : p.name)}
              </div>
              <div style="font-size:14px;font-weight:800;color:#f8fafc;margin-bottom:5px;">${activeItem ? activeItem.title : 'Ready for Broadcast'}</div>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.45;">
                ${activeItem && activeItem.storyText ? activeItem.storyText : (isMusic ? 'Play a live audio or video stream, or open a local media file.' : p.desc)}
              </div>
              ${isMusic ? `<div style="margin-top:8px;"><button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()" style="background:#10b981;color:#042f2e;border:none;font-weight:800;">💳 Support Creator</button></div>` : ''}
              ${activeItem && activeItem.storyText ? `<div style="font-size:10px;color:#38bdf8;font-weight:700;margin-top:6px;">Narrator: ${activeItem.artist} • ${lang.label}</div>` : ''}
            </div>
          ` : ''}

          ${ccEnabled ? `
            <div style="background:#0f172a;border-left:3px solid #10b981;padding:4px 8px;border-radius:5px;font-size:10px;color:#cbd5e1;margin-bottom:7px;">
              [ISO 639 • ${lang.label}] Captions ready.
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
        <div style="font-size:10.5px;font-weight:800;color:#94a3b8;margin-bottom:5px;letter-spacing:0.3px;">QUEUE (${items.length})</div>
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
    if (activeItem && activeItem.src && activeItem.isAudio) startAudioVisualizer();
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.tube = { title: '📺 ZorMeLo Tube', html: '' };

  })();

window.TUBE_GATE={Z_UC:0.497,SPLIT:0.275,K:10,room:"core7-tube",pool:"C6",controlStyle:"display:flex;flex-wrap:wrap;gap:6px;min-height:44px;",evalGate:function(g){return g>=0.497?1.0:(g>=0.275?0.5:0.0);},publish:function(p){if(window.CORE7_BUS)window.CORE7_BUS.send("tube:stage",p,"core7-tube");}};
(function () {
  function openTubeOnly() {
    document.documentElement.setAttribute('data-core7-view', 'tube');
    const host = (function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';return document.getElementById('activeScreen');})();
    if (host) {
      host.style.display = 'block';
      host.style.visibility = 'visible';
      host.style.opacity = '1';
    }
    try {
      if (typeof window.renderTubeConsole === 'function') window.renderTubeConsole();
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Tube error: ' +
          String((err && err.message) || err) +
          '</div>';
      }
    }
  }

  document.addEventListener('click', function (ev) {
    const tile = ev.target && ev.target.closest
      ? ev.target.closest('[onclick*="tube"], [data-screen="tube"]')
      : null;
    if (!tile) return;
    setTimeout(openTubeOnly, 0);
  });
})();
(function () {
  const KEY = "zml_tube_engage";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        likes: parsed.likes && typeof parsed.likes === "object" ? parsed.likes : {},
        subscribed: Array.isArray(parsed.subscribed) ? parsed.subscribed : [],
        comments: parsed.comments && typeof parsed.comments === "object" ? parsed.comments : {}
      };
    } catch (_) {
      return { likes: {}, subscribed: [], comments: {} };
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {}
    return state;
  }

  function toggleLike(itemId) {
    const id = String(itemId || "default");
    const st = load();
    st.likes[id] = !st.likes[id];
    save(st);
    return { id, liked: Boolean(st.likes[id]) };
  }

  function toggleSubscribe(channelId) {
    const ch = String(channelId || "default");
    const st = load();
    const idx = st.subscribed.indexOf(ch);
    if (idx >= 0) st.subscribed.splice(idx, 1);
    else st.subscribed.push(ch);
    save(st);
    return { channel: ch, subscribed: idx < 0 };
  }

  function addComment(itemId, text) {
    const id = String(itemId || "default");
    const body = String(text || "").trim();
    if (!body) return { ok: false, error: "Comment cannot be empty" };
    const st = load();
    const list = Array.isArray(st.comments[id]) ? st.comments[id] : [];
    const entry = { text: body.slice(0, 500), ts: Date.now() };
    list.push(entry);
    st.comments[id] = list.slice(-100);
    save(st);
    return { ok: true, entry, count: st.comments[id].length };
  }

  window.ZML_TUBE_ENGAGE = Object.freeze({
    getState: load,
    toggleLike,
    toggleSubscribe,
    addComment
  });
})();

/* TUBE_EXT_START */
(function () {
  var customFeeds = [];
  var chapters = [];
  var guidelines = [];

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function addCustomFeed(promptText) {
    var entry = {
      id: "feed-" + (customFeeds.length + 1),
      prompt: String(promptText || "").trim(),
      createdAt: new Date().toISOString()
    };
    customFeeds.push(entry);
    return entry;
  }

  function addChapter(startTime, endTime, title) {
    var ch = {
      start: String(startTime || "00:00:00.000"),
      end: String(endTime || "00:00:15.000"),
      text: String(title || "").trim()
    };
    chapters.push(ch);
    return ch;
  }

  function exportChaptersVtt() {
    if (window.CORE7_I18N && typeof window.CORE7_I18N.buildWebVtt === "function") {
      return window.CORE7_I18N.buildWebVtt(chapters);
    }
    var lines = ["WEBVTT", ""];
    chapters.forEach(function (c, i) {
      lines.push(String(i + 1));
      lines.push(c.start + " --> " + c.end);
      lines.push(c.text);
      lines.push("");
    });
    return lines.join("\n");
  }

  function createSeriesEntry(title, season, episode) {
    return {
      title: String(title || "").trim(),
      season: Math.max(1, parseInt(season, 10) || 1),
      episode: Math.max(1, parseInt(episode, 10) || 1)
    };
  }

  function createAbCompare(variants) {
    var list = (Array.isArray(variants) ? variants : [])
      .map(function (v) { return String(v).trim(); })
      .filter(Boolean)
      .slice(0, 3);
    return { count: list.length, variants: list };
  }

  function setGuidelines(rules) {
    guidelines = (Array.isArray(rules) ? rules : [])
      .map(function (r) { return String(r).trim(); })
      .filter(Boolean)
      .slice(0, 3);
    return guidelines.slice();
  }

  function createWatchWith(sourceHash, creatorHandle) {
    return {
      sourceHash: String(sourceHash || ""),
      attributedTo: String(creatorHandle || "").trim(),
      createdAt: new Date().toISOString()
    };
  }

  function selectBitrateTier() {
    var g = window.ZML_LIVE_FEED && typeof window.ZML_LIVE_FEED.gamma === "number"
      ? window.ZML_LIVE_FEED.gamma
      : null;
    if (g === null) return { gamma: null, beta: null, rateMbitPerS: 2.5 };
    var beta = g >= 0.497 ? 1.0 : (g >= 0.275 ? 0.5 : 0.0);
    var rate = beta === 1.0 ? 5.0 : (beta === 0.5 ? 1.5 : 0.3);
    return { gamma: g, beta: beta, rateMbitPerS: rate };
  }

  function saveTubeDraft(draft) {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve({ stored: false, reason: "no-indexedDB", draft: draft });
        return;
      }
      var req = indexedDB.open("c7_tube_drafts", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("drafts")) {
          req.result.createObjectStore("drafts", { keyPath: "id" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction("drafts", "readwrite");
        var rec = Object.assign({ id: String(Date.now()), savedAt: new Date().toISOString() }, draft || {});
        tx.objectStore("drafts").put(rec);
        tx.oncomplete = function () { db.close(); resolve({ stored: true, record: rec }); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      };
    });
  }

  window.TUBE_PRO = Object.freeze({
    sha256Hex: sha256Hex,
    addCustomFeed: addCustomFeed,
    addChapter: addChapter,
    exportChaptersVtt: exportChaptersVtt,
    createSeriesEntry: createSeriesEntry,
    createAbCompare: createAbCompare,
    setGuidelines: setGuidelines,
    createWatchWith: createWatchWith,
    selectBitrateTier: selectBitrateTier,
    saveTubeDraft: saveTubeDraft
  });
})();
/* TUBE_EXT_END */
