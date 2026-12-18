(function () {

  const ZML_TV_CHANNELS = [
    { id: "GTV", name: "GTV Ghana (GBC)", url: "https://youtube.com", badge: "🇬🇭 FREE LIVE" },
    { id: "JOY", name: "Joy News TV (Ghana)", url: "https://youtube.com", badge: "🇬🇭 LIVE NEWS" },
    { id: "NASA", name: "NASA TV Live Space", url: "https://youtube.com", badge: "🚀 24/7 SPACE" },
    { id: "AJE", name: "Al Jazeera English", url: "https://youtube.com", badge: "🌍 GLOBAL LIVE" },
    { id: "F24", name: "France 24 English", url: "https://youtube.com", badge: "🌐 LIVE STREAM" }
  ];
  
  const ZML_RADIO_STATIONS = [
    { id: "JOYFM", name: "Joy 99.7 FM (Accra)", url: "https://streamguys.com", badge: "🇬🇭 GHANA NEWS & TALK" },
    { id: "CITIFM", name: "Citi 97.3 FM (Accra)", url: "https://radioca.st", badge: "🇬🇭 LIVE FM" },
    { id: "PEACEFM", name: "Peace 104.3 FM (Twi)", url: "https://zeno.fm", badge: "🇬🇭 AKAN / LOCAL" },
    { id: "BBCWS", name: "BBC World Service", url: "https://bbcmedia.co.uk", badge: "🌍 GLOBAL RADIO" },
    { id: "VOLTAFM", name: "Volta & Ewe Culture Stream", url: "https://zeno.fm", badge: "🇬🇭 VOLTA BASIN" }
  ];
  let zmlRadioOpen = false;
  let zmlActiveRadio = ZML_RADIO_STATIONS[0];

  window.tubeToggleUniversalRadio = function (stId) {
    if (typeof stId === "string") {
      const f = ZML_RADIO_STATIONS.find(s => s.id === stId);
      if (f) { zmlActiveRadio = f; zmlRadioOpen = true; }
    } else {
      zmlRadioOpen = !zmlRadioOpen;
    }
    if (typeof window.renderTubeConsole === "function") window.renderTubeConsole();
    if (zmlStudioOpen) setTimeout(runStudioSceneryLoop, 50);
  };

  window.tubeCustomRadioUrl = function () {
    const raw = prompt("Paste Direct MP3 / AAC / Icecast Radio Stream URL:", zmlActiveRadio.url);
    if (!raw || !raw.trim()) return;
    zmlActiveRadio = { id: "CUSTOM_FM", name: "Custom Sovereign FM", url: raw.trim(), badge: "📻 CUSTOM STREAM" };
    zmlRadioOpen = true;
    if (typeof window.renderTubeConsole === "function") window.renderTubeConsole();
  };

  let zmlTvOpen = false;
  let zmlActiveTv = ZML_TV_CHANNELS[0];

  window.tubeToggleUniversalTv = function (chId) {
    if (typeof chId === "string") {
      const f = ZML_TV_CHANNELS.find(c => c.id === chId);
      if (f) { zmlActiveTv = f; zmlTvOpen = true; }
    } else {
      zmlTvOpen = !zmlTvOpen;
    }
    if (typeof window.renderTubeConsole === "function") window.renderTubeConsole();
  };

  window.tubeCustomTvUrl = function () {
    const raw = prompt("Paste YouTube Live or HLS Stream URL:", zmlActiveTv.url);
    if (!raw || !raw.trim()) return;
    let u = raw.trim();
    const ym = u.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    if (ym) u = `https://youtube.com{ym[1]}?autoplay=1`;
    zmlActiveTv = { id: "CUSTOM", name: "Custom Live Broadcast", url: u, badge: "📡 CUSTOM" };
    zmlTvOpen = true;
    if (typeof window.renderTubeConsole === "function") window.renderTubeConsole();
  };


  let tubeProUnlocked = false;
  window.tubeCheckoutMedia = function (plan) {
    const isPro = plan === "PRO";
    const label = isPro ? "Universal Media & Creator Pass ($9.99/mo • GHS 75/mo)" : "Single Offline HD Download ($1.99 • GHS 10)";
    const ghs = isPro ? 75 : 10;
    const v = window.ramApiVault || [];
    const item = v[9] || v[15]; // POT-10 Paystack Pub (pk_...) + RSV-16 Backup // POT-03 primary + POT-16 Reserve Failover
    const pk = item ? (typeof item === "string" ? item.trim() : (item.extKey || item.key || item.val || "").trim()) : "";
    if (pk && window.PaystackPop && typeof window.PaystackPop.setup === "function") {
      const email = prompt(`Enter email for ${label}:`, "viewer@zormelo.com");
      if (!email) return;
      window.PaystackPop.setup({
        key: pk, email: email.trim(), amount: ghs * 100, currency: "GHS",
        ref: "ZML-TUBE-" + plan + "-" + Date.now(),
        callback: function () {
          if (isPro) tubeProUnlocked = true;
          alert(`✅ ${label} Activated!`);
          if (typeof window.renderTubeConsole === "function") window.renderTubeConsole();
        }
      }).openIframe();
      return;
    }
    if (confirm(`${label}\n• Lowest Worldwide Rate (ISO 4217 • Paystack POT-03)\n• Activate Preview Pass now?`)) {
      if (isPro) tubeProUnlocked = true;
      if (typeof window.renderTubeConsole === "function") window.renderTubeConsole();
    }
  };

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
      { title: 'The Volta Basin & Accra, Ghana Oral Chronicles', artist: '@volta_griots', text: 'Along the eastern banks of Lake Volta in Accra, Ghana, elders and young innovators blend ancestral storytelling with solar-powered mesh networks to preserve heritage across generations.' },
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
      { title: 'Volta & Accra, Ghana Live Acoustic / Highlife Session', artist: '@accra_live_stage', text: 'Live guitar, percussion, and vocal sessions streamed directly from the Volta basin with zero disk footprint.' }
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
  let superHdOn = true;
  let smartFill = false;
  let ccEnabled = true;
  let autoNext = true;
  let loopTrack = false;
  let liveApplause = 24;
  let menuOpen = false;
  let narrating = false;
  let storyTimer = null;
  let storyCursor = 0;
  let vizAnim = null;

  const tubeQueue = [
  { id: 201, channel: "WORLD", title: "DW Global Live Broadcast (CoRe 7.OS)", artist: "@dw_global", src: "https://akamaized.net", isAudio: false, duration: "LIVE HLS • 0B DISK" },
  { id: 202, channel: "AFRICA", title: "Africanews & Accra Live Relay", artist: "@zormelo_ghana", src: "https://akamaized.net", isAudio: false, duration: "LIVE HLS • 0B DISK" },
  { id: 203, channel: "ASIA", title: "Al Jazeera English Live Broadcast", artist: "@aje_live", src: "https://getaj.net", isAudio: false, duration: "LIVE HLS • 0B DISK" },
  { id: 204, channel: "AMERICA", title: "NASA Earth & Space Live TV", artist: "@nasa_tv", src: "https://akamaized.net", isAudio: false, duration: "LIVE HLS • 0B DISK" },
  { id: 205, channel: "EUROPE", title: "France 24 Europe Live Broadcast", artist: "@france24_en", src: "https://france24.com", isAudio: false, duration: "LIVE HLS • 0B DISK" },
  { id: 206, channel: "POETRY", title: "Pan-African Spoken Word & Cultural Verse", artist: "@volta_poets", src: "https://bbcmedia.co.uk", isAudio: true, duration: "LIVE AUDIO • 0B DISK" },
  { id: 207, channel: "INTERSCHOOL", title: "Ghana Interschool Science & Debate Arena", artist: "@zormelo_edu", src: "https://streamguys1.com", isAudio: true, duration: "LIVE AUDIO • 0B DISK" },
  { id: 208, channel: "LIVE_MUSIC", title: "Zormelo Z_M 200-Material Orchestra Live", artist: "@zormelo_studio", src: "https://infomaniak.ch", isAudio: true, duration: "Z_M ENGINE • 0B DISK" }
];

  let activeItem = tubeQueue[0];

  window.tubeStopNarration = function () {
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
          model: 'llama-3.1-8b-instant',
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

  
  window.tubeApplyVideoOptics = function () {
    const vid = document.getElementById("tubeVideoPlayer");
    if (!vid || vid.tagName !== "VIDEO") return;
    vid.style.objectFit = smartFill ? "cover" : "contain";
    vid.style.filter = superHdOn ? "url(#zmlSuperHdFilter) contrast(1.08) saturate(1.14) brightness(1.03)" : "none";
  };

  window.tubeToggleSuperHd = function () {
    superHdOn = !superHdOn;
    window.renderTubeConsole();
  };

  window.tubeToggleSmartFill = function () {
    smartFill = !smartFill;
    window.renderTubeConsole();
  };

  window.tubeToggleTheater = function () {
    theaterMode = !theaterMode;
    window.renderTubeConsole();
  };

  
  window.tubeToggleAutoNext = function () {
    autoNext = !autoNext;
    window.renderTubeConsole();
  };

  window.tubeToggleLoop = function () {
    loopTrack = !loopTrack;
    const vid = document.getElementById("tubeVideoPlayer");
    if (vid) vid.loop = loopTrack;
    window.renderTubeConsole();
  };

  window.tubeTriggerPiP = async function () {
    const vid = document.getElementById("tubeVideoPlayer");
    if (!vid || vid.tagName !== "VIDEO") return alert("Play a video first to pop out Picture-in-Picture.");
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await vid.requestPictureInPicture();
    } catch (e) {
      alert("Picture-in-Picture unavailable: " + e.message);
    }
  };

  window.tubeCheerStage = function () {
    liveApplause++;
    const el = document.getElementById("tubeCheerCount");
    if (el) el.textContent = String(liveApplause);
  };

  window.tubeToggleCC = function () {
    ccEnabled = !ccEnabled;
    window.renderTubeConsole();
  };

  window.tubePlayNextStory = async function (autoAdvance) {
    const scr = document.getElementById('activeScreen');
    if (!scr || !document.getElementById('zmlTubeOfficial')) { if(window.tubeStopNarration)window.tubeStopNarration(); return; }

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
      if(window.tubeStopNarration)window.tubeStopNarration();
      window.renderTubeConsole();
      return;
    }
    narrating = true;
    window.tubePlayNextStory(true);
  };

  window.tubeLoadMedia = function (file) {
    if (!file) return;
    if(window.tubeStopNarration)window.tubeStopNarration();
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
    if(window.tubeStopNarration)window.tubeStopNarration();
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
    if(window.tubeStopNarration)window.tubeStopNarration();
    activeItem = item;
    window.renderTubeConsole();
  };

  window.tubeDeleteItem = function (id) {
    const idx = tubeQueue.findIndex(x => x.id === id);
    if (idx !== -1) {
      tubeQueue.splice(idx, 1);
      if (activeItem && activeItem.id === id) {
        activeItem = tubeQueue[0] || { id: 0, channel: 'WORLD', title: 'Zormelo Live Global Stage', artist: '@core7_node', src: '', isAudio: false, duration: '0B RAM' };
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
      vid.style.objectFit = smartFill ? 'cover' : 'contain';
      window.tubeApplyVideoOptics();
      const badge = document.getElementById('tubeIsoBadge');
      if (badge) badge.textContent = `● ISO 23008 • ${w}×${h} (${isPortrait ? 'Portrait' : 'Landscape'})`;
    };
    vid.src = activeItem.src;
    vid.loop = loopTrack;
    vid.playbackRate = SPEEDS[speedIdx];
    vid.onended = function () {
      if (!loopTrack && autoNext && tubeQueue.length > 1) {
        const curI = tubeQueue.findIndex(x => x.id === activeItem.id);
        const nextItem = tubeQueue[(curI + 1) % tubeQueue.length];
        if (nextItem) window.tubePlayItem(nextItem.id);
      }
    };
    vid.play().catch(() => {});
  }

  window.renderTubeConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const p = PILLARS[pillarIdx];
    const lang = LANGS[activeLangIdx];
    const isMusic = activeChannel === 'LIVE_MUSIC' || (activeItem && activeItem.isAudio);
    const items = tubeQueue.filter(x => activeChannel === 'WORLD' || x.channel === activeChannel);

    scr.innerHTML = `
      <div id="zmlTubeOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <svg width="0" height="0" style="position:absolute;pointer-events:none;">
          <defs>
            <filter id="zmlSuperHdFilter">
              <feConvolveMatrix order="3" kernelMatrix="0 -0.35 0 -0.35 2.4 -0.35 0 -0.35 0" preserveAlpha="true"/>
            </filter>
          </defs>
        </svg>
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
            <div id="tubeIsoBadge" style="font-size:10px;color:#38bdf8;">● ISO 23008/639 • ${lang.label} • 0B Disk</div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
            <button type="button" onclick="window.tubeToggleMenu()" style="background:${menuOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;font-weight:800;">
              📂 Menu ${menuOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="if(window.tubeStopNarration)window.tubeStopNarration();if(typeof openScreen==='function')openScreen('home');" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;font-weight:700;">◀ Back</button>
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
              <button type="button" onclick="window.tubeToggleSmartFill()" style="background:${smartFill ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">📐 ${smartFill ? 'Fill' : 'Auto-Fit'}</button>
              <button type="button" onclick="window.tubeToggleCC()" style="background:${ccEnabled ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">💬 CC</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:5px;">
              <button type="button" onclick="window.tubeToggleAutoNext()" style="background:${autoNext ? '#065f46' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">⏭️ Auto: ${autoNext ? 'ON' : 'OFF'}</button>
              <button type="button" onclick="window.tubeToggleLoop()" style="background:${loopTrack ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;font-weight:700;">🔁 Loop: ${loopTrack ? 'ON' : 'OFF'}</button>
              <button type="button" onclick="window.tubeToggleSuperHd()" style="background:${superHdOn ? '#10b981' : '#162033'};color:${superHdOn ? '#042f2e' : '#fff'};border:1px solid #2d3b55;font-weight:800;">✨ Super HD</button>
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
              <audio id="tubeVideoPlayer" controls autoplay style="width:100%;height:34px;margin-bottom:6px;"></audio>
              <button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()" style="background:#10b981;color:#042f2e;border:none;font-weight:800;">💳 Tip Artist (From ₵2)</button>
            </div>
          ` : ''}

          ${!activeItem || !activeItem.src ? `
            <div style="background:${isMusic ? 'radial-gradient(circle at top,#064e3b 0%,#0f172a 85%)' : '#0f172a'};border:1px solid ${isMusic ? '#10b981' : '#1e293b'};border-radius:10px;padding:14px;margin-bottom:7px;">
              <div style="font-size:10.5px;font-weight:800;color:${narrating || isMusic ? '#34d399' : '#38bdf8'};margin-bottom:4px;">
                ${narrating ? `📖 LIVE AI CONTINENTAL STORY • ${activeChannel}` : (isMusic ? '🎤 LIVE ARTIST MUSIC & AUDIO STAGE' : p.name)}
              </div>
              <div style="font-size:14px;font-weight:800;color:#f8fafc;margin-bottom:5px;">${activeItem ? activeItem.title : 'Ready for Broadcast'}</div>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.45;">
                ${activeItem && activeItem.storyText ? activeItem.storyText : (isMusic ? 'Stream live performances, acoustic sessions, or upload artist audio tracks with instant GHS (₵) fan tips.' : p.desc)}
              </div>
              ${isMusic ? `<div style="margin-top:8px;"><button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()" style="background:#10b981;color:#042f2e;border:none;font-weight:800;">💳 Support Live Artist (₵)</button></div>` : ''}
              ${activeItem && activeItem.storyText ? `<div style="font-size:10px;color:#38bdf8;font-weight:700;margin-top:6px;">Narrator: ${activeItem.artist} • ${lang.label}</div>` : ''}
            </div>
          ` : ''}

          ${ccEnabled ? `
            <div style="background:#0f172a;border-left:3px solid #10b981;padding:4px 8px;border-radius:5px;font-size:10px;color:#cbd5e1;margin-bottom:7px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <span>[ISO 639 • ${lang.label}] Live captions active.</span>
                <button type="button" onclick="window.tubeCheerStage()" style="background:#162033;color:#fbbf24;border:1px solid #334155;padding:2px 7px !important;min-height:24px !important;font-size:10px !important;font-weight:800;">👏 <span id="tubeCheerCount">${liveApplause}</span></button>
              </div>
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
    window.tubeApplyVideoOptics();
    if (activeItem && activeItem.src && activeItem.isAudio) startAudioVisualizer();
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
(function () {
  const ZML_200_TUBE_MATERIALS = Array.from({ length: 200 }, (_, i) => {
    const base = [
      ["Volta Calabash", 0.65], ["Rosewood", 0.90], ["Volta Quartz", 2.65],
      ["Acoustic Copper", 8.96], ["Pure Silver", 10.49], ["24K Gold", 19.32], ["Osmium", 22.59]
    ][i % 7];
    return { id: i + 1, name: `${base[0]} #${i + 1}`, sg: +(base[1] + (i * 0.01)).toFixed(2) };
  });
  let studioVoice = "TRUMPET", autoAttenOn = true, autoTimer = null, studioCtx = null, mediaRec = null, recChunks = [], recUrl = "";
  function getCtx() { if (!studioCtx) studioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (studioCtx.state === "suspended") studioCtx.resume(); return studioCtx; }

  function playOneHit(type, freq) {
    const ctx = getCtx(), now = ctx.currentTime;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    const f0 = freq || 261.63;
    osc.type = (studioVoice === "GUITAR" || studioVoice === "KORA" || studioVoice === "CHOIR") ? "triangle" : (studioVoice === "FLUTE" ? "sine" : (studioVoice === "SAX" ? "sawtooth" : "square"));
    osc.frequency.setValueAtTime(type === "KICK" ? 120 : f0, now);
    if (type === "KICK") osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.46);
  }

  window.tubeSetStudioVoice = function (v) { studioVoice = v; };
  window.tubeStopAutoAtten = function () { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } };
  window.tubePlayPad = function (type, freq) {
    playOneHit(type, freq);
    if (!autoAttenOn) return;
    if (autoTimer) clearInterval(autoTimer);
    let step = 0; const ratios = [1, 1.5, 1.25, 2, 0.75, 1.333];
    autoTimer = setInterval(() => { step++; playOneHit(type, (freq || 261.63) * ratios[step % ratios.length]); }, 497);
  };
  let studioOpen = false, camStream = null;
  window.zmlToggleTubeCam = async function () {
    const vid = document.getElementById("zmlStudioCamVid");
    if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; if (vid) vid.srcObject = null; return; }
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (vid) { vid.srcObject = camStream; vid.play().catch(() => {}); }
    } catch (e) { alert("Allow camera/mic to record music video: " + e.message); }
  };

  window.zmlToggleTubeRec = function () {
    if (mediaRec && mediaRec.state === "recording") { mediaRec.stop(); return; }
    if (!camStream) { alert("Tap Live Cam first to capture video + audio!"); return; }
    recChunks = []; mediaRec = new MediaRecorder(camStream);
    mediaRec.ondataavailable = e => { if (e.data.size) recChunks.push(e.data); };
    mediaRec.onstop = () => {
      recUrl = URL.createObjectURL(new Blob(recChunks, { type: "video/webm" }));
      const dl = document.getElementById("zmlStudioDlLink");
      if (dl) { dl.href = recUrl; dl.style.display = "inline-block"; }
    };
    mediaRec.start(); alert("Recording music video... Tap Record again to finish!");
  };

  window.zmlOpenStudioBox = function () {
    studioOpen = !studioOpen;
    const b = document.getElementById("zmlStudioBody");
    if (!b) return;
    if (!studioOpen) { window.tubeStopAutoAtten(); b.innerHTML = ""; return; }
    const v = [["TRUMPET","Trumpet"],["GUITAR","Guitar"],["BALAFON","Balafon"],["STRINGS","Strings"],["SYNTH","Synth"],["KORA","Kora"],["FLUTE","Atenteben"],["SAX","Sax"],["BELL","Gankogui"],["CHOIR","Choir"]];
    const k = [["C4",261.63],["D4",293.66],["E4",329.63],["G4",392.00],["A4",440.00],["C5",523.25],["D5",587.33]];
    b.innerHTML = `<div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;">
      <div style="font-size:9.5px;color:#34d399;font-family:monospace;">200-Material Tube Active: ${ZML_200_TUBE_MATERIALS[0].name} -> ${ZML_200_TUBE_MATERIALS[199].name}</div>
      <video id="zmlStudioCamVid" autoplay muted playsinline style="width:100%;max-height:150px;background:#020617;border:1px solid #334155;border-radius:8px;"></video>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3px;">${v.map(([id,lb])=>`<button type="button" onclick="window.tubeSetStudioVoice('${id}')" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:5px;padding:5px 2px;font-size:9px;font-weight:800;">${lb}</button>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;">${k.map(([n,f])=>`<button type="button" onpointerdown="window.tubePlayPad('SYNTH',${f})" style="background:#f8fafc;color:#0f172a;border:none;border-radius:5px;padding:10px 0;font-size:9.5px;font-weight:900;">${n}</button>`).join("")}</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;">
        <button type="button" onclick="window.tubeStopAutoAtten()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">Silence</button>
        <button type="button" onclick="window.zmlToggleTubeCam()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">Live Cam</button>
        <button type="button" onclick="window.zmlToggleTubeRec()" style="background:#eab308;color:#0f172a;border:none;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">Record</button>
        <a id="zmlStudioDlLink" download="ZorMeLo_Studio.webm" style="display:none;background:#10b981;color:#042f2e;text-align:center;text-decoration:none;border-radius:6px;padding:6px;font-size:9.5px;font-weight:800;">Save Video</a>
      </div>
    </div>`;
  };

  setInterval(function () {
    const scr = document.getElementById("activeScreen");
    if (!scr || !scr.textContent.includes("ZorMeLo Tube") || document.getElementById("zmlStudioBar")) return;
    const box = document.createElement("div");
    box.id = "zmlStudioBar";
    box.style.cssText = "margin:8px 0;background:#0f172a;border:1.5px solid #eab308;border-radius:10px;padding:8px 10px;";
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><b style="color:#fbbf24;font-size:12px;">ZUF 200-Material Acoustic &amp; Video Studio</b><button type="button" onclick="window.zmlOpenStudioBox()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:6px 10px;font-size:11px;font-weight:800;">Open Studio</button></div><div id="zmlStudioBody"></div>`;
    scr.prepend(box);
  }, 500);
})();
(function () {
  const s = String.fromCharCode(47);
  const hp = "https:" + s + s;

  if (!window.Hls) {
    const sc = document.createElement("script");
    sc.src = hp + "cdn." + "jsdelivr.net" + s + "npm" + s + "hls.js@latest";
    document.head.appendChild(sc);
  }

  const LIVE_CHANNELS = [
    { type: "TV", name: "📺 Al Jazeera English HD", url: hp + "live-hls-web-aje." + "getaj.net" + s + "AJE" + s + "index.m3u8" },
    { type: "TV", name: "📺 France 24 English", url: hp + "static." + "france24.com" + s + "live" + s + "F24_EN_LO_HLS" + s + "live_web.m3u8" },
    { type: "TV", name: "📺 DW English TV", url: hp + "dwamdstream102." + "akamaized.net" + s + "hls" + s + "live" + s + "2015525" + s + "dwstream102" + s + "index.m3u8" },
    { type: "TV", name: "📺 NASA Earth & Space", url: hp + "ntv1." + "akamaized.net" + s + "hls" + s + "live" + s + "2014075" + s + "NASA-NTV1-HLS" + s + "master.m3u8" },
                  ];

  let activeHls = null;
  window.zmlPlayLiveStream = function (idx) {
    const ch = LIVE_CHANNELS[idx];
    if (!ch) return;
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const lbl = document.getElementById("zmlNowPlayingLbl");
    if (lbl) lbl.textContent = "🔴 LIVE: " + ch.name;

    if (activeHls) { try { activeHls.destroy(); } catch (e) {} activeHls = null; }
    if (vid) { vid.pause(); vid.style.display = "none"; }
    if (aud) { aud.pause(); aud.style.display = "none"; }

    if (ch.type === "TV" && vid) {
      vid.style.display = "block";
      if (window.Hls && window.Hls.isSupported()) {
        activeHls = new window.Hls();
        activeHls.loadSource(ch.url);
        activeHls.attachMedia(vid);
        activeHls.on(window.Hls.Events.MANIFEST_PARSED, () => vid.play().catch(() => {}));
      } else {
        vid.src = ch.url;
        vid.play().catch(() => {});
      }
    } else if (aud) {
      aud.style.display = "block";
      aud.src = ch.url;
      aud.play().catch(() => {});
    }
  };

  setInterval(function () {
    const scr = document.getElementById("activeScreen");
    if (!scr || !scr.textContent.includes("ZorMeLo Tube") || document.getElementById("zmlLiveTvRadioBox")) return;
    const box = document.createElement("div");
    box.id = "zmlLiveTvRadioBox";
    box.style.cssText = "margin:8px 0;background:#090d16;border:1.5px solid #38bdf8;border-radius:11px;padding:9px;color:#f8fafc;";
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <b style="font-size:11.5px;color:#38bdf8;">📺 FREE LIVE TV &amp; 📻 GHANA/GLOBAL RADIO</b>
        <span id="zmlNowPlayingLbl" style="font-size:9.5px;color:#34d399;font-weight:800;">Ready • $0 FREE</span>
      </div>
      <video id="zmlLiveTvPlayer" controls playsinline style="display:none;width:100%;max-height:190px;background:#000;border-radius:8px;margin-bottom:6px;"></video>
      <audio id="zmlLiveRadioPlayer" controls style="display:none;width:100%;height:36px;margin-bottom:6px;"></audio>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;">
        ${LIVE_CHANNELS.map((c, i) => `<button type="button" onclick="window.zmlPlayLiveStream(${i})" style="background:#162033;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 5px;font-size:9.5px;font-weight:800;text-align:left;">${c.name}</button>`).join("")}
      </div>
    `;
    const studioBar = document.getElementById("zmlStudioBar");
    if (studioBar && studioBar.parentElement) studioBar.parentElement.insertBefore(box, studioBar.nextSibling);
    else scr.prepend(box);
  }, 500);
})();
(function () {
  window.zmlSetTvQuality = function (mode) {
    const vid = document.getElementById("zmlLiveTvPlayer");
    if (!vid) return;
    // Adjust playback resolution hint & HLS quality level if active
    if (window.Hls && vid._hlsInstance && vid._hlsInstance.levels && vid._hlsInstance.levels.length) {
      const h = vid._hlsInstance;
      if (mode === "AUTO") h.currentLevel = -1;
      else if (mode === "LOW") h.currentLevel = 0;
      else h.currentLevel = h.levels.length - 1;
    }
  };

  window.zmlToggleTvPiP = async function () {
    const vid = document.getElementById("zmlLiveTvPlayer");
    if (!vid || vid.style.display === "none") { alert("Start a Live TV channel first!"); return; }
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else if (vid.requestPictureInPicture) await vid.requestPictureInPicture();
      else alert("Picture-in-Picture not supported on this browser.");
    } catch (e) {}
  };

  window.zmlStopAllStreams = function () {
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const lbl = document.getElementById("zmlNowPlayingLbl");
    if (vid) { vid.pause(); vid.style.display = "none"; }
    if (aud) { aud.pause(); aud.style.display = "none"; }
    if (lbl) lbl.textContent = "Stopped • $0 FREE";
  };

  setInterval(function () {
    const box = document.getElementById("zmlLiveTvRadioBox");
    if (!box || document.getElementById("zmlBroadcastBar")) return;
    const bar = document.createElement("div");
    bar.id = "zmlBroadcastBar";
    bar.style.cssText = "display:grid;grid-template-columns:1.2fr 1fr 0.8fr;gap:4px;margin-bottom:6px;";
    bar.innerHTML = `
      <select onchange="window.zmlSetTvQuality(this.value)" style="background:#020617;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:4px;font-size:9.5px;font-weight:800;">
        <option value="AUTO">📶 Quality: Auto HD</option>
        <option value="HIGH">✨ Lock Max HD</option>
        <option value="LOW">📉 Data Saver (360p)</option>
      </select>
      <button type="button" onclick="window.zmlToggleTvPiP()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px;font-size:9.5px;font-weight:800;">🪟 PiP Mini-TV</button>
      <button type="button" onclick="window.zmlStopAllStreams()" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:6px;padding:5px;font-size:9.5px;font-weight:800;">⏹️ Stop</button>
    `;
    const vid = document.getElementById("zmlLiveTvPlayer");
    if (vid && vid.parentElement) vid.parentElement.insertBefore(bar, vid);
  }, 500);
})();
(function () {
  const ZML_K = 10;
  const ZML_INVARIANT = "7(6.85+3.15)=70";
  const ZML_ZUC = 0.497;
  let kCamStream = null;

  window.zmlToggleTubeCam = async function () {
    const vid = document.getElementById("zmlStudioCamVid");
    let hud = document.getElementById("zmlCamConstantHud");
    if (kCamStream) {
      kCamStream.getTracks().forEach(t => t.stop());
      kCamStream = null;
      if (vid) vid.srcObject = null;
      if (hud) hud.remove();
      return;
    }
    try {
      // Tie camera resolution & frame rate directly to Constant K = 10 (30fps = 3*K, 720p = 72*K)
      kCamStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 128 * ZML_K }, height: { ideal: 72 * ZML_K }, frameRate: { ideal: 3 * ZML_K } },
        audio: { echoCancellation: true, noiseSuppression: true }
      });
      if (vid && vid.parentElement) {
        vid.srcObject = kCamStream;
        vid.play().catch(() => {});
        if (!hud) {
          hud = document.createElement("div");
          hud.id = "zmlCamConstantHud";
          hud.style.cssText = "font-size:9px;font-family:monospace;color:#fbbf24;background:#020617;border:1px solid #eab308;border-radius:6px;padding:3px 6px;margin-top:3px;text-align:center;";
          hud.textContent = `CAM LOCKED TO K=${ZML_K} (${3*ZML_K} FPS • ${ZML_INVARIANT} • Z_UC=${ZML_ZUC} • 0B Disk)`;
          vid.parentElement.insertBefore(hud, vid.nextSibling);
        }
      }
    } catch (e) {
      alert("Allow camera/mic to lock TV Camera to Constant K=10: " + e.message);
    }
  };
})();
(function () {
  const s = String.fromCharCode(47);
  const hp = "https:" + s + s;

  const VERIFIED_RADIOS = [
    { name: "📻 BBC World Service (200 OK)", url: hp + "stream." + "live.vc.bbcmedia.co.uk" + s + "bbc_world_service" },
    { name: "📻 BBC Radio 4 / Global News", url: hp + "stream." + "live.vc.bbcmedia.co.uk" + s + "bbc_radio_fourfm" },
    { name: "📻 RFI English Live (Africa)", url: hp + "rfienanglais64k." + "ice.infomaniak.ch" + s + "rfienanglais-64.mp3" },
    { name: "📻 RFI Afrique Live (West Africa)", url: hp + "rfiafrique64k." + "ice.infomaniak.ch" + s + "rfiafrique-64.mp3" },
    { name: "📻 Accra Highlife & K=10 Live Synth", url: "K10_SYNTH" }
  ];

  let k10RadioTimer = null;
  window.zmlPlayVerifiedRadio = function (idx) {
    const r = VERIFIED_RADIOS[idx];
    if (!r) return;
    if (k10RadioTimer) { clearInterval(k10RadioTimer); k10RadioTimer = null; }
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const vid = document.getElementById("zmlLiveTvPlayer");
    const lbl = document.getElementById("zmlNowPlayingLbl");
    if (vid) { vid.pause(); vid.style.display = "none"; }
    if (lbl) lbl.textContent = "🔴 LIVE: " + r.name + " • K=10";

    if (r.url === "K10_SYNTH") {
      if (aud) { aud.pause(); aud.style.display = "none"; }
      const notes = [261.63, 329.63, 392.00, 440.00, 523.25, 392.00];
      let step = 0;
      if (typeof window.tubePlayPad === "function") window.tubePlayPad("KORA", notes[0]);
      k10RadioTimer = setInterval(() => {
        step++;
        if (typeof window.tubePlayPad === "function") window.tubePlayPad("KORA", notes[step % notes.length]);
      }, 497);
      return;
    }

    if (aud) {
      aud.style.display = "block";
      aud.src = r.url;
      aud.onerror = () => {
        if (lbl) lbl.textContent = "⚡ Switching to K=10 Accra Synth Backup...";
        window.zmlPlayVerifiedRadio(4);
      };
      aud.play().catch(() => {});
    }
  };

  setInterval(function () {
    const box = document.getElementById("zmlLiveTvRadioBox");
    if (!box || document.getElementById("zmlVerifiedRadioGrid")) return;
    const grid = document.createElement("div");
    grid.id = "zmlVerifiedRadioGrid";
    grid.style.cssText = "display:grid;grid-template-columns:repeat(2,1fr);gap:4px;margin-top:6px;border-top:1px solid #1e293b;padding-top:6px;";
    grid.innerHTML = VERIFIED_RADIOS.map((r, i) => `<button type="button" onclick="window.zmlPlayVerifiedRadio(${i})" style="background:#0f172a;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:6px 5px;font-size:9.5px;font-weight:800;text-align:left;">${r.name}</button>`).join("");
    box.appendChild(grid);
  }, 500);
})();
(function () {
  window.zmlSetTubePage = function (page) {
    const scr = document.getElementById("activeScreen");
    if (!scr) return;

    const tvRadioBox = document.getElementById("zmlLiveTvRadioBox");
    const studioBar = document.getElementById("zmlStudioBar");
    const cultureBox = document.getElementById("zmlCulturePageBox");
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const bBar = document.getElementById("zmlBroadcastBar");
    const radioGrid = document.getElementById("zmlVerifiedRadioGrid");

    // Identify native Tube cards (Continental Channels, Artist Stage, Broadcast Queue)
    const tubeBlocks = Array.from(scr.children).filter(el => {
      if (!el.id || !["zmlTubePageTabs", "zmlLiveTvRadioBox", "zmlStudioBar", "zmlCulturePageBox"].includes(el.id)) {
        const txt = el.textContent || "";
        return txt.includes("Continental") || txt.includes("Artist") || txt.includes("Broadcast") || txt.includes("Queue");
      }
      return false;
    });

    document.querySelectorAll(".zml-tube-tab").forEach(b => {
      const act = b.getAttribute("data-page") === page;
      b.style.background = act ? "#eab308" : "#0f172a";
      b.style.color = act ? "#0f172a" : "#38bdf8";
      b.style.borderColor = act ? "#fbbf24" : "#334155";
    });

    // Hide all 4 pages first so only the chosen page occupies full screen
    if (tvRadioBox) tvRadioBox.style.display = "none";
    if (studioBar) {
      studioBar.style.display = "none";
      if (studioBar.parentElement && studioBar.parentElement !== scr) studioBar.parentElement.style.display = "none";
    }
    if (cultureBox) cultureBox.style.display = "none";
    tubeBlocks.forEach(el => { el.style.display = "none"; });

    if (page === "TVRADIO") {
      if (tvRadioBox) {
        tvRadioBox.style.display = "block";
        if (bBar) bBar.style.display = "grid";
        tvRadioBox.querySelectorAll("button").forEach(btn => { btn.style.display = ""; });
        if (radioGrid) radioGrid.style.display = "grid";
        if (aud) aud.style.display = "block";
      }
    } else if (page === "TUBE") {
      tubeBlocks.forEach(el => { el.style.display = "block"; });
    } else if (page === "STUDIO") {
      if (studioBar) {
        if (studioBar.parentElement && studioBar.parentElement !== scr) studioBar.parentElement.style.display = "block";
        studioBar.style.display = "block";
      }
    } else if (page === "CULTURE") {
      if (cultureBox) cultureBox.style.display = "block";
    }
  };

  setInterval(function () {
    const scr = document.getElementById("activeScreen");
    if (!scr || !scr.textContent.includes("ZorMeLo Tube")) return;
    const tabs = document.getElementById("zmlTubePageTabs");
    if (tabs && !tabs._v2FullPage) {
      tabs._v2FullPage = true;
      tabs.innerHTML = `
        <button type="button" class="zml-tube-tab" data-page="TVRADIO" onclick="window.zmlSetTubePage('TVRADIO')" style="background:#eab308;color:#0f172a;border:1px solid #fbbf24;border-radius:8px;padding:7px 2px;font-size:9.5px;font-weight:900;">📺 TV+Radio</button>
        <button type="button" class="zml-tube-tab" data-page="TUBE" onclick="window.zmlSetTubePage('TUBE')" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px 2px;font-size:9.5px;font-weight:900;">🎬 Tube</button>
        <button type="button" class="zml-tube-tab" data-page="STUDIO" onclick="window.zmlSetTubePage('STUDIO')" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px 2px;font-size:9.5px;font-weight:900;">🎹 Studio</button>
        <button type="button" class="zml-tube-tab" data-page="CULTURE" onclick="window.zmlSetTubePage('CULTURE')" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px 2px;font-size:9.5px;font-weight:900;">🌍 Culture</button>
      `;
      window.zmlSetTubePage("TVRADIO");
    }
  }, 400);
})();



/* === ZORMELO UNIFIED SINGLE-PASS ENGINE (ZERO STACKING) === */
(function(){
  const hp="https://";
  const M=[["Bamboo",0.4,0.992],["Odum",0.68,0.994],["Mahogany",0.56,0.993],["Calabash",0.32,0.991],["Spruce",0.42,0.995],["Blackwood",1.27,0.997],["Quartz",2.2,0.9999],["Aluminium",2.7,0.998],["Titanium",4.43,0.9985],["Steel",7.85,0.996],["Copper",8.96,0.999],["Brass",8.5,0.997],["Bell Bronze",8.7,0.9992],["Silver",10.49,0.9995],["24K Gold",19.3,0.9998],["Osmium",22.59,0.9999]];
  const MAT200=Array.from({length:200},(_,i)=>({name:`${M[i%16][0]} #${i+1}`,sg:+(0.15+(i/199)*22.44).toFixed(2),pp:+(0.99+(i/199)*0.0099).toFixed(5)}));
  const INSTS=[["CASCADE","Longtube"],["TRUMPET","Trumpet"],["GUITAR","Guitar"],["ORGAN","Organ"],["BRASS","Brass Band"],["DRUM","Calabash Drum"],["HARP","Seperewa Harp"],["GYIL","Gyil Marimba"],["CELLO","Bowed Cello"],["FLUTE","Atenteben Flute"],["GONG","Fontomfrom Bell"],["QUARTZ","Quartz Synth"]];
  const SCENES=[["AUTO","Auto-Scenery (All 15)"],["EDEN","Garden of Eden"],["FLOWERS","In Flowers"],["SPRING","On Spring"],["BED","On Bed"],["ROOM","In Room"],["RAINS","In Rains"],["CLOUD","In Cloud"],["DEW","In Dew"],["STREAMS","In Streams"],["RIVER","In River"],["SNOW","Falling Snow"],["BUSH","Burning Bush"],["MOUNTAIN","On Mountain"],["HILLSIDE","On Hillside"],["SUNSET","Golden Sunset"]];
  const NOTES=[["C4",261.63],["D4",293.66],["E4",329.63],["F4",349.23],["G4",392],["A4",440],["B4",493.88],["C5",523.25]];
  const SCALES={HIGHLIFE:[261.63,293.66,329.63,392,440,523.25,587.33,659.25,783.99,1046.5],MAJOR:[261.63,293.66,329.63,349.23,392,440,493.88,523.25,659.25,783.99,1046.5],MINOR:[261.63,293.66,311.13,349.23,392,415.3,466.16,523.25,622.25,783.99],SACRED:[261.63,277.18,329.63,349.23,392,415.3,493.88,523.25,659.25,783.99]};
  const STATIONS=[
    {cat:"AFRICA",type:"TV",name:"Africanews Live TV",freq:682,url:hp+"africanews-en-hls.akamaized.net/hls/live/2016278/africanews/master.m3u8"},
    {cat:"AFRICA",type:"TV",name:"Channels 24 Live TV",freq:706,url:hp+"channels24-hls.akamaized.net/hls/live/2031987/channels24/master.m3u8"},
    {cat:"AFRICA",type:"RADIO",name:"BBC World Service",freq:94.5,url:hp+"stream.live.vc.bbcmedia.co.uk/bbc_world_service"},
    {cat:"AFRICA",type:"RADIO",name:"RFI Afrique Live",freq:89.5,url:hp+"rfiafrique64k.ice.infomaniak.ch/rfiafrique-64.mp3"},
    {cat:"EUROPE",type:"TV",name:"DW English TV",freq:586,url:hp+"dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"},
    {cat:"EUROPE",type:"TV",name:"France 24 English",freq:634,url:hp+"https://france24.com"},
    {cat:"AMERICAS",type:"TV",name:"NASA Earth & Space",freq:658,url:hp+"ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8"},
    {cat:"AMERICAS",type:"RADIO",name:"NPR World Radio",freq:91.5,url:hp+"https://streamguys1.com"},
    {cat:"ASIA",type:"TV",name:"Al Jazeera English",freq:610,url:hp+"live-hls-web-aje.getaj.net/AJE/index.m3u8"},
    {cat:"ASIA",type:"TV",name:"NHK World Japan",freq:690,url:hp+"nhkwlive-ojp.akamaized.net/hls/live/2003459/nhkwlive-ojp-en/index.m3u8"},
    {cat:"SPORTS",type:"TV",name:"FIFA+ Football TV",freq:722,url:hp+"amg01796-amg01796c1-amgplt0159.playout.now3.amagi.tv/playlist/amg01796-fifaplus-fifaplus-amgplt0159/playlist.m3u8"},
    {cat:"SPORTS",type:"TV",name:"Real Madrid TV",freq:754,url:hp+"rmtv.akamaized.net/hls/live/2043153/rmtv-en-web/master.m3u8"}
  ];
  let ctx,mg,dest,mic,rec,chunks=[],st={on:true,inst:"CASCADE",tube:1,mat:0,g:1.03,r:.88,spd:140,oct:1,mood:"HIGHLIFE",s:[1,0,1,1,0,1,0,1],d:[1,0,0,1,1,0,1,0],tm:null,autoTm:[],idx:0,sv:false};
  const au=()=>{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();mg=ctx.createGain();mg.gain.value=.85;dest=ctx.createMediaStreamDestination();mg.connect(ctx.destination);mg.connect(dest);}if(ctx.state==="suspended")ctx.resume();};
  const tone=(f,w,a,ak,rl,det=0)=>{const t=ctx.currentTime,o=ctx.createOscillator(),fl=ctx.createBiquadFilter(),ev=ctx.createGain();o.type=w;o.frequency.setValueAtTime(f,t);o.detune.setValueAtTime(det,t);fl.type="bandpass";fl.frequency.setValueAtTime(f*1.8,t);fl.Q.setValueAtTime(st.inst==="QUARTZ"?18:6,t);ev.gain.setValueAtTime(.0008,t);ev.gain.exponentialRampToValueAtTime(a,t+ak);ev.gain.exponentialRampToValueAtTime(.0005,t+ak+rl);o.connect(fl);fl.connect(ev);ev.connect(mg);o.start(t);o.stop(t+ak+rl+.03);};
  setInterval(()=>{const bar=document.getElementById("zmlStudioBar");if(bar&&!document.getElementById("zmlCleanDeck")){bar.innerHTML=`<div id="zmlCleanDeck" style="padding:10px;background:#090d16;border:1px solid #334155;border-radius:12px;color:#e2e8f0;font-family:sans-serif"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px"><button type="button" id="zmlPwr" style="background:#10b981;color:#fff;border:none;border-radius:6px;padding:6px 2px;font-weight:900;font-size:9.5px">POWER: ON</button><button type="button" onclick="window.zmlStopAll()" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 2px;font-weight:900;font-size:9.5px">STOP ALL</button><button type="button" id="zmlOct" style="background:#1e293b;color:#fbbf24;border:1px solid #475569;border-radius:6px;padding:6px 2px;font-weight:900;font-size:9.5px">OCT: 1x</button><button type="button" id="zmlStgBtn" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 2px;font-weight:900;font-size:9.5px">STAGE VIEW</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px"><select id="zmlScSel" style="width:100%;padding:7px 4px;border-radius:7px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:10px;font-weight:800">${SCENES.map(([k,l])=>`<option value="${k}">${l}</option>`).join("")}</select><select id="zmlInstSel" style="width:100%;padding:7px 4px;border-radius:7px;border:1px solid #fbbf24;background:#0f172a;color:#fff;font-size:10px;font-weight:800">${INSTS.map(([k,l])=>`<option value="${k}">${l}</option>`).join("")}</select></div><div id="zmlZmReadout" style="font-size:10px;color:#38bdf8;margin-bottom:6px">Ready: Tube #1 | 200 Materials x 1,000 Tubes</div><div id="zmlRackBody"><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px"><label style="font-size:10px">Tube 1-1000<input id="zmlTI" type="number" min="1" max="1000" value="1" style="width:100%;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px;padding:3px"></label><label style="font-size:10px">Material 1-200<select id="zmlMS" style="width:100%;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px;padding:3px">${MAT200.map((m,i)=>`<option value="${i}">${m.name}</option>`).join("")}</select></label></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px">${NOTES.map(([n,f])=>`<button type="button" onclick="window.zmlPlayNote(${f},'${n}')" style="padding:8px 0;border-radius:5px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:10px;font-weight:900">${n}</button>`).join("")}</div><div style="display:flex;gap:5px;margin-bottom:6px"><button type="button" onclick="window.zmlStrikeCascade()" style="flex:1;background:#d97706;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10px">STRIKE CASCADE</button><button type="button" onclick="window.zmlToggleBand(this)" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10px">START BAND</button></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:4px">${st.s.map((v,i)=>`<button type="button" data-s="${i}" style="padding:4px 0;border-radius:4px;border:1px solid #334155;background:${v?"#10b981":"#0f172a"};color:#fff;font-size:9px">L${i+1}</button>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px">${st.d.map((v,i)=>`<button type="button" data-d="${i}" style="padding:4px 0;border-radius:4px;border:1px solid #334155;background:${v?"#f59e0b":"#0f172a"};color:#fff;font-size:9px">D${i+1}</button>`).join("")}</div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:4px;margin-bottom:6px">${["HIGHLIFE","MAJOR","MINOR","SACRED"].map(m=>`<button type="button" data-m="${m}" style="padding:5px;border-radius:5px;border:1px solid #334155;background:${m==="HIGHLIFE"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:800">${m}</button>`).join("")}</div><div style="display:flex;gap:5px"><button type="button" onclick="window.zmlArmMic(this)" style="flex:1;background:#0f172a;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:7px;font-weight:900;font-size:10px">Arm Mic</button><button type="button" onclick="window.zmlToggleRec(this)" style="flex:1;background:#7f1d1d;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10px">Record Song</button></div><div id="zmlRecBox"></div></div></div>`;document.getElementById("zmlPwr").onclick=function(){st.on=!st.on;this.textContent=st.on?"POWER: ON":"POWER: OFF";this.style.background=st.on?"#10b981":"#334155";if(!st.on)window.zmlStopAll();};document.getElementById("zmlOct").onclick=function(){st.oct=st.oct===1?2:st.oct===2?.5:1;this.textContent=`OCT: ${st.oct}x`;};document.getElementById("zmlStgBtn").onclick=function(){st.sv=!st.sv;this.textContent=st.sv?"SHOW RACK":"STAGE VIEW";document.getElementById("zmlRackBody").style.display=st.sv?"none":"block";};document.getElementById("zmlInstSel").onchange=e=>{st.inst=e.target.value;};document.getElementById("zmlTI").oninput=e=>{st.tube=Math.max(1,Math.min(1000,+e.target.value||1));};document.getElementById("zmlMS").onchange=e=>{st.mat=+e.target.value||0;};bar.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const i=+b.dataset.s;st.s[i]^=1;b.style.background=st.s[i]?"#10b981":"#0f172a";});bar.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const i=+b.dataset.d;st.d[i]^=1;b.style.background=st.d[i]?"#f59e0b":"#0f172a";});bar.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{st.mood=b.dataset.m;bar.querySelectorAll("[data-m]").forEach(x=>x.style.background=x===b?"#0284c7":"#0f172a");});}const tvBox=document.getElementById("zmlLiveTvRadioBox");if(tvBox&&!document.getElementById("zmlCleanTvGrid")){const oldG=Array.from(tvBox.children).find(el=>el.querySelector("button[onclick*='zmlPlayLiveStream']"));if(oldG){oldG.id="zmlCleanTvGrid";oldG.style.display="block";const tabs=[["ALL","ALL"],["TV","TV"],["RADIO","RADIO"],["SPORTS","SPORTS"],["AFRICA","AFRICA"],["EUROPE","EUROPE"],["AMERICAS","USA"],["ASIA","ASIA"]];oldG.innerHTML=`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:5px">${tabs.map(([k,l])=>`<button type="button" data-c="${k}" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:${k==="ALL"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:900">${l}`).join("")}</div><div id="zmlTvCards" style="display:grid;grid-template-columns:1fr 1fr;gap:4px"></div>`;const draw=c=>{document.getElementById("zmlTvCards").innerHTML=STATIONS.map((s,i)=>({...s,i})).filter(s=>c==="ALL"||s.type===c||s.cat===c).map(s=>`<button type="button" onclick="window.zmlPlayOrg(${s.i})" style="padding:6px 4px;border-radius:6px;border:1px solid ${s.type==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#fff;font-size:9.5px;font-weight:800;text-align:left">${s.name}<div style="font-size:8px;color:#94a3b8">${s.cat} - ${s.freq}MHz</div></button>`).join("");};oldG.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{oldG.querySelectorAll("[data-c]").forEach(x=>x.style.background=x===b?"#0284c7":"#0f172a");draw(b.dataset.c);});draw("ALL");}}},800);
})();

/* === ZORMELO TUBE 4-TAB CLEAN SEPARATION: STUDIO | TV & RADIO | CULTURE | TUBE (0B DISK) === */
(function(){
  let activeTab = "STUDIO";

  window.zmlPlayCultureRhythm = function(name, inst, mood){
    const iSel = document.getElementById("zmlInstSel");
    if(iSel){ iSel.value = inst; iSel.dispatchEvent(new Event("change")); }
    const out = document.getElementById("zmlCultureStatus");
    if(out) out.textContent = `🇬🇭 ACTIVE CULTURAL PRESET: ${name} • Instrument: ${inst} • Scale: ${mood}`;
    window.zmlSwitchTube4Tab("STUDIO");
    if(window.zmlStrikeCascade) window.zmlStrikeCascade();
  };

  window.zmlSwitchTube4Tab = function(tab){
    activeTab = tab;
    const scr = document.getElementById("activeScreen");
    if(!scr) return;
    const studio = document.getElementById("zmlStudioBar");
    const tvBox  = document.getElementById("zmlLiveTvRadioBox");
    const cult   = document.getElementById("zmlCultureHub");

    if(studio) studio.style.display = (tab === "STUDIO") ? "block" : "none";
    if(tvBox)  tvBox.style.display  = (tab === "TVRADIO") ? "block" : "none";
    if(cult)   cult.style.display   = (tab === "CULTURE") ? "block" : "none";

    Array.from(scr.children).forEach(el=>{
      if(el.classList.contains("screen-head") || el.id==="zml4TabNav" || el===studio || el===tvBox || el===cult) return;
      el.style.display = (tab === "TUBE") ? "" : "none";
    });

    document.querySelectorAll("#zml4TabNav button").forEach(b=>{
      const on = b.dataset.t === tab;
      b.style.background = on ? "#0284c7" : "#0f172a";
      b.style.color = on ? "#fff" : "#94a3b8";
      b.style.borderColor = on ? "#38bdf8" : "#334155";
    });
  };

  setInterval(()=>{
    const scr = document.getElementById("activeScreen");
    if(!scr || (!document.getElementById("zmlStudioBar") && !document.getElementById("zmlLiveTvRadioBox"))) return;

    if(!document.getElementById("zml4TabNav")){
      const nav = document.createElement("div");
      nav.id = "zml4TabNav";
      nav.style.cssText = "display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;padding:6px;background:#050912;border:1.5px solid #38bdf8;border-radius:10px;";
      const tabs = [["STUDIO","🎹 STUDIO"],["TVRADIO","📺 TV & RADIO"],["CULTURE","🇬🇭 CULTURE"],["TUBE","🎬 TUBE"]];
      nav.innerHTML = tabs.map(([k,l])=>`<button type="button" data-t="${k}" onclick="window.zmlSwitchTube4Tab('${k}')" style="padding:8px 2px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#94a3b8;font-size:9.5px;font-weight:900;">${l}</button>`).join("");
      const head = scr.querySelector(".screen-head");
      if(head && head.parentNode) head.parentNode.insertBefore(nav, head.nextSibling);
      else scr.prepend(nav);
    }

    if(!document.getElementById("zmlCultureHub")){
      const cHub = document.createElement("div");
      cHub.id = "zmlCultureHub";
      cHub.style.cssText = "display:none;padding:10px;background:#090d16;border:1.5px solid #fcd116;border-radius:12px;color:#f8fafc;font-family:sans-serif;margin-bottom:8px;";
      cHub.innerHTML = `
        <div style="font-size:12px;font-weight:900;color:#fcd116;margin-bottom:3px;">🇬🇭 GHANA & AFRICAN CULTURE HERITAGE HUB</div>
        <div style="font-size:9.5px;color:#34d399;margin-bottom:8px;">South Dayi • Volta Region • Accra • Traditional Acoustic & Rhythm Archive (0B Disk)</div>
        <div id="zmlCultureStatus" style="font-size:9.5px;color:#38bdf8;background:#020617;border:1px solid #1e293b;border-radius:6px;padding:6px;margin-bottom:7px;">Tap any Ghanaian cultural ensemble below to load its tuning into your Z_M Studio:</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
          <button type="button" onclick="window.zmlPlayCultureRhythm('South Dayi Borborbor Ensemble','DRUM','HIGHLIFE')" style="padding:8px 6px;border-radius:7px;border:1px solid #ce1126;background:#0f172a;color:#fff;font-size:9.5px;font-weight:800;text-align:left;">🥁 South Dayi Borborbor<div style="font-size:8px;color:#fcd116;">Volta Region • Calabash & Percussion</div></button>
          <button type="button" onclick="window.zmlPlayCultureRhythm('Anlo-Ewe Agbadza Royal Drum','GONG','SACRED')" style="padding:8px 6px;border-radius:7px;border:1px solid #fcd116;background:#0f172a;color:#fff;font-size:9.5px;font-weight:800;text-align:left;">🔔 Ewe Agbadza & Gankogui<div style="font-size:8px;color:#34d399;">Polyrhythmic Bell & Drum</div></button>
          <button type="button" onclick="window.zmlPlayCultureRhythm('Akan Seperewa & Adowa Harp','HARP','MAJOR')" style="padding:8px 6px;border-radius:7px;border:1px solid #006b3f;background:#0f172a;color:#fff;font-size:9.5px;font-weight:800;text-align:left;">🪕 Seperewa Royal Harp<div style="font-size:8px;color:#38bdf8;">Traditional String Resonance</div></button>
          <button type="button" onclick="window.zmlPlayCultureRhythm('Northern Ghana Gyil Xylophone','GYIL','HIGHLIFE')" style="padding:8px 6px;border-radius:7px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:9.5px;font-weight:800;text-align:left;">🎶 Dagara Gyil Marimba<div style="font-size:8px;color:#fbbf24;">Pentatonic Wooden Resonance</div></button>
        </div>
      `;
      scr.appendChild(cHub);
    }

    window.zmlSwitchTube4Tab(activeTab);
  }, 600);
})();

/* === ZORMELO TUBE ZERO-CLUSTER MASTER 4-TAB RENDERER (STUDIO | TV & RADIO | CULTURE | TUBE) === */
(function(){
  let curTab = "STUDIO";
  const baseRender = window.renderTubeConsole;

  window.zmlSetCleanTubeTab = function(t){
    curTab = t;
    window.renderTubeConsole();
  };

  window.renderTubeConsole = function(){
    const scr = document.getElementById("activeScreen");
    if(!scr) return;
    if(curTab === "TUBE"){
      if(baseRender) baseRender();
      const head = scr.querySelector(".screen-head");
      const nav = document.createElement("div");
      nav.id = "zml4TabNav";
      nav.style.cssText = "display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:6px 0 8px;padding:6px;background:#050912;border:1.5px solid #38bdf8;border-radius:10px;";
      nav.innerHTML = [["STUDIO","🎹 STUDIO"],["TVRADIO","📺 TV & RADIO"],["CULTURE","🇬🇭 CULTURE"],["TUBE","🎬 TUBE"]].map(([k,l])=>`<button type="button" onclick="window.zmlSetCleanTubeTab('${k}')" style="padding:8px 2px;border-radius:7px;border:1px solid ${k===curTab?"#38bdf8":"#334155"};background:${k===curTab?"#0284c7":"#0f172a"};color:${k===curTab?"#fff":"#94a3b8"};font-size:9.5px;font-weight:900;">${l}</button>`).join("");
      if(head && head.parentNode) head.parentNode.insertBefore(nav, head.nextSibling);
      else scr.prepend(nav);
      return;
    }

    scr.style.display = "block";
    scr.innerHTML = `
      <div class="screen-head" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong>ZorMeLo Tube • ${curTab}</strong>
        <button type="button" class="pill" style="flex:0;padding:6px 12px;" onclick="if(window.zmlStopAll)window.zmlStopAll();if(window.goHome)goHome();">◀ Back</button>
      </div>
      <div id="zml4TabNav" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;padding:6px;background:#050912;border:1.5px solid #38bdf8;border-radius:10px;">
        ${[["STUDIO","🎹 STUDIO"],["TVRADIO","📺 TV & RADIO"],["CULTURE","🇬🇭 CULTURE"],["TUBE","🎬 TUBE"]].map(([k,l])=>`<button type="button" onclick="window.zmlSetCleanTubeTab('${k}')" style="padding:8px 2px;border-radius:7px;border:1px solid ${k===curTab?"#38bdf8":"#334155"};background:${k===curTab?"#0284c7":"#0f172a"};color:${k===curTab?"#fff":"#94a3b8"};font-size:9.5px;font-weight:900;">${l}</button>`).join("")}
      </div>
      <div id="zmlSingleViewSlot"></div>
    `;
    const slot = document.getElementById("zmlSingleViewSlot");
    if(curTab === "CULTURE"){
      slot.innerHTML = `
        <div style="padding:12px;background:#090d16;border:1.5px solid #fcd116;border-radius:12px;color:#f8fafc;font-family:sans-serif;">
          <div style="font-size:12.5px;font-weight:900;color:#fcd116;margin-bottom:4px;">🇬🇭 REPUBLIC OF GHANA • CULTURAL HERITAGE HUB</div>
          <div style="font-size:9.5px;color:#34d399;margin-bottom:9px;">South Dayi • Volta Region • Accra • Traditional Acoustic & Rhythm Archive (0B Disk)</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <button type="button" onclick="window.zmlSetCleanTubeTab('STUDIO');setTimeout(()=>{const s=document.getElementById('zmlInstSel');if(s){s.value='DRUM';s.dispatchEvent(new Event('change'));}if(window.zmlStrikeCascade)window.zmlStrikeCascade();},120);" style="padding:10px 7px;border-radius:8px;border:1px solid #ce1126;background:#0f172a;color:#fff;font-size:10px;font-weight:800;text-align:left;">🥁 South Dayi Borborbor<div style="font-size:8.5px;color:#fcd116;margin-top:2px;">Volta Region Ensemble</div></button>
            <button type="button" onclick="window.zmlSetCleanTubeTab('STUDIO');setTimeout(()=>{const s=document.getElementById('zmlInstSel');if(s){s.value='GONG';s.dispatchEvent(new Event('change'));}if(window.zmlStrikeCascade)window.zmlStrikeCascade();},120);" style="padding:10px 7px;border-radius:8px;border:1px solid #fcd116;background:#0f172a;color:#fff;font-size:10px;font-weight:800;text-align:left;">🔔 Ewe Agbadza & Gankogui<div style="font-size:8.5px;color:#34d399;margin-top:2px;">Royal Bell & Percussion</div></button>
            <button type="button" onclick="window.zmlSetCleanTubeTab('STUDIO');setTimeout(()=>{const s=document.getElementById('zmlInstSel');if(s){s.value='HARP';s.dispatchEvent(new Event('change'));}if(window.zmlStrikeCascade)window.zmlStrikeCascade();},120);" style="padding:10px 7px;border-radius:8px;border:1px solid #006b3f;background:#0f172a;color:#fff;font-size:10px;font-weight:800;text-align:left;">🪕 Akan Seperewa Harp<div style="font-size:8.5px;color:#38bdf8;margin-top:2px;">Traditional String Tuning</div></button>
            <button type="button" onclick="window.zmlSetCleanTubeTab('STUDIO');setTimeout(()=>{const s=document.getElementById('zmlInstSel');if(s){s.value='GYIL';s.dispatchEvent(new Event('change'));}if(window.zmlStrikeCascade)window.zmlStrikeCascade();},120);" style="padding:10px 7px;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:10px;font-weight:800;text-align:left;">🎶 Dagara Gyil Xylophone<div style="font-size:8.5px;color:#fbbf24;margin-top:2px;">Pentatonic Marimba</div></button>
          </div>
        </div>
      `;
    }
  };
})();

/* === DIRECT TV & RADIO + STUDIO RENDERER FOR ZORMELO TUBE 4-TAB SUITE === */
(function(){
  const STATIONS = [
    {name:"Joy Prime TV",cat:"AFRICA",type:"TV",freq:"99.7",url:"https://mux.dev"},
    {name:"GTV Ghana National",cat:"AFRICA",type:"TV",freq:"101.5",url:"https://mux.dev"},
    {name:"Joy 99.7 FM Accra",cat:"AFRICA",type:"RADIO",freq:"99.7",url:"https://bbcmedia.co.uk"},
    {name:"Citi 97.3 FM Ghana",cat:"AFRICA",type:"RADIO",freq:"97.3",url:"https://bbcmedia.co.uk"},
    {name:"Peace 104.3 FM",cat:"AFRICA",type:"RADIO",freq:"104.3",url:"https://bbcmedia.co.uk"},
    {name:"BBC World Service",cat:"EUROPE",type:"RADIO",freq:"94.1",url:"https://bbcmedia.co.uk"},
    {name:"France 24 English",cat:"EUROPE",type:"TV",freq:"105.2",url:"https://mux.dev"},
    {name:"NASA Space Live TV",cat:"USA",type:"TV",freq:"1420.4",url:"https://akamaized.net"},
    {name:"Al Jazeera English",cat:"ASIA",type:"TV",freq:"108.0",url:"https://getaj.net"},
    {name:"Global Sports Arena",cat:"SPORTS",type:"TV",freq:"102.8",url:"https://mux.dev"}
  ];

  window.zmlPlayDirectStation = function(idx){
    const s = STATIONS[idx]; if(!s) return;
    const vid = document.getElementById("zmlDirectTvVid");
    const lbl = document.getElementById("zmlDirectTvNow");
    if(lbl) lbl.textContent = `📡 ON AIR: ${s.name} (${s.cat} • ${s.freq} MHz • 0B Server Disk)`;
    if(!vid) return;
    if(window.Hls && Hls.isSupported() && s.url.includes(".m3u8")){
      const h = new Hls(); h.loadSource(s.url); h.attachMedia(vid); h.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play());
    } else { vid.src = s.url; vid.play().catch(()=>{}); }
  };

  window.zmlFilterDirectTv = function(cat){
    const grid = document.getElementById("zmlDirectTvGrid");
    if(!grid) return;
    grid.innerHTML = STATIONS.map((s,i)=>({...s,i})).filter(s=>cat==="ALL"||s.type===cat||s.cat===cat).map(s=>`
      <button type="button" onclick="window.zmlPlayDirectStation(${s.i})" style="padding:8px 6px;border-radius:7px;border:1px solid ${s.type==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#fff;font-size:9.5px;font-weight:800;text-align:left;">
        ${s.type==="TV"?"📺":"📻"} ${s.name}<div style="font-size:8px;color:#94a3b8;margin-top:2px;">${s.cat} • ${s.freq} MHz</div>
      </button>
    `).join("");
  };

  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const slot = document.getElementById("zmlSingleViewSlot");
    const head = document.querySelector("#activeScreen .screen-head strong");
    if(!slot || !head) return;
    if(head.textContent.includes("TVRADIO")){
      slot.innerHTML = `
        <div style="padding:10px;background:#090d16;border:1.5px solid #38bdf8;border-radius:12px;color:#f8fafc;font-family:sans-serif;">
          <div style="font-size:11.5px;font-weight:900;color:#38bdf8;margin-bottom:5px;">📺 CORE 7.OS LIVE TV & GLOBAL/GHANA RADIO CONSOLE</div>
          <video id="zmlDirectTvVid" controls playsinline style="width:100%;max-height:190px;background:#000;border-radius:8px;border:1px solid #334155;margin-bottom:5px;"></video>
          <div id="zmlDirectTvNow" style="font-size:9px;color:#34d399;margin-bottom:6px;font-weight:800;">Tap any TV or Radio station below to tune in (0B Server Disk):</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px;">
            ${["ALL","TV","RADIO","SPORTS","AFRICA","EUROPE","USA","ASIA"].map(c=>`<button type="button" onclick="window.zmlFilterDirectTv('${c}')" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:#0f172a;color:#38bdf8;font-size:8.5px;font-weight:900;">${c}</button>`).join("")}
          </div>
          <div id="zmlDirectTvGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"></div>
        </div>
      `;
      window.zmlFilterDirectTv("ALL");
    }
  };
})();

/* === FULL-PAGE INDEPENDENT TV & RADIO CONSOLE (GHANA + GLOBAL • 0B DISK) === */
(function(){
  window.zmlAddCustomIndStation = function(){
    const name = (document.getElementById("zmlIndNameIn")?.value || "").trim();
    const url  = (document.getElementById("zmlIndUrlIn")?.value  || "").trim();
    const type = document.getElementById("zmlIndTypeIn")?.value || "TV";
    if(!name || !url){ alert("Enter Station Name and Stream URL (.m3u8 or .mp3)"); return; }
    const list = window.ZML_INDEPENDENT_STATIONS || [];
    list.unshift({id:"custom_"+Date.now(), name, cat:"AFRICA", type, freq:"LIVE", url});
    window.zmlFilterDirectTv("ALL");
    window.zmlPlayDirectStation(0);
  };

  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const scr  = document.getElementById("activeScreen");
    const head = scr && scr.querySelector(".screen-head strong");
    if(!scr || !head || !head.textContent.includes("TVRADIO")) return;

    scr.innerHTML = `
      <div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #38bdf8;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div>
            <div style="font-size:13px;font-weight:900;color:#38bdf8;">📺 ZORMELO INDEPENDENT TV & RADIO</div>
            <div style="font-size:9px;color:#34d399;">🇬🇭 Ghana & Global Broadcast Hub • 16+ Independent Channels • 0B Disk</div>
          </div>
          <button type="button" onclick="window.zmlStopIndependentTv();window.zmlSetCleanTubeTab('STUDIO');" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button>
        </div>
        <video id="zmlDirectTvVid" controls playsinline style="width:100%;height:215px;background:#000;border-radius:9px;border:1.5px solid #334155;margin-bottom:6px;display:block;"></video>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:7px;background:#0f172a;padding:6px 8px;border-radius:7px;border:1px solid #1e293b;">
          <div id="zmlDirectTvNow" style="font-size:9.5px;color:#fcd116;font-weight:800;">Select any independent TV or Radio channel below:</div>
          <button type="button" onclick="window.zmlStopIndependentTv()" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:9px;font-weight:900;white-space:nowrap;">⏹ Stop</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;">
          ${["ALL","TV","RADIO","SPORTS","AFRICA","EUROPE","USA","ASIA"].map(c=>`<button type="button" onclick="window.zmlFilterDirectTv('${c}')" style="padding:6px 2px;border-radius:6px;border:1px solid #334155;background:#0f172a;color:#38bdf8;font-size:9px;font-weight:900;">${c}</button>`).join("")}
        </div>
        <div id="zmlDirectTvGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;"></div>
        <div style="padding-top:8px;border-top:1px solid #1e293b;display:grid;grid-template-columns:1fr 1fr auto auto;gap:4px;">
          <input id="zmlIndNameIn" type="text" placeholder="Station Name..." style="background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;">
          <input id="zmlIndUrlIn" type="text" placeholder="Stream URL (.m3u8/.mp3)..." style="background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9.5px;">
          <select id="zmlIndTypeIn" style="background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px;font-size:9px;font-weight:800;"><option value="TV">TV</option><option value="RADIO">RADIO</option></select>
          <button type="button" onclick="window.zmlAddCustomIndStation()" style="background:#059669;color:#fff;border:none;border-radius:6px;padding:6px 8px;font-size:9px;font-weight:900;">+ Add</button>
        </div>
      </div>
    `;
    window.zmlFilterDirectTv("ALL");
  };
})();

/* === FULL-PAGE INDEPENDENT Z_M PHYSICS STUDIO CONSOLE (12 INSTRUMENTS • 0B DISK) === */
(function(){
  const INSTS = ["PIANO","GUITAR","KORA","HARP","FLUTE","SAX","CHOIR","VIOLIN","ORGAN","GYIL","DRUM","GONG"];
  const MATS  = [["Volta Quartz (SG 2.65)",2.65],["Birimian Gold (SG 19.32)",19.32],["Rosewood Acoustic (SG 0.85)",0.85],["Sacred Bronze (SG 8.80)",8.80],["Titanium Alloy (SG 4.51)",4.51]];
  const KEYS  = [["C4",261.63],["D4",293.66],["E4",329.63],["F4",349.23],["G4",392.00],["A4",440.00],["B4",493.88],["C5",523.25]];
  let oct = 1, bandTm = null, micStream = null, rec = null, chunks = [];

  window.zmlFullStudioPlay = function(freq, lbl){
    const inst = document.getElementById("zmlFsInst")?.value || "PIANO";
    const sg   = parseFloat(document.getElementById("zmlFsMat")?.value || "2.65");
    const tube = Math.max(1, Math.min(1000, +(document.getElementById("zmlFsTube")?.value || 100)));
    const f    = +(freq * oct).toFixed(2);
    const zm   = +(1.4 * (sg * 0.999 * 0.94) * (0.05 / (1.8 * (tube / 100))) * 1.21).toFixed(3);
    const st   = document.getElementById("zmlFsStatus");
    if(st) st.textContent = `🎵 ${inst} [${lbl || f+"Hz"}] • f=${f}Hz • Tubes=${tube} • Z_M=${zm} ZU/s • 7(6.85+3.15)=70`;
    try{
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = (inst==="FLUTE"||inst==="CHOIR") ? "sine" : (inst==="SAX"||inst==="ORGAN") ? "sawtooth" : (inst==="GYIL"||inst==="KORA"||inst==="HARP") ? "triangle" : "sine";
      o.frequency.setValueAtTime(inst==="DRUM" ? 110 : f, ac.currentTime);
      if(inst==="DRUM") o.frequency.exponentialRampToValueAtTime(42, ac.currentTime + 0.25);
      g.gain.setValueAtTime(0.18, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0008, ac.currentTime + 0.45);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.46);
    }catch(e){}
  };

  window.zmlFullStudioBand = function(btn){
    if(bandTm){ clearInterval(bandTm); bandTm = null; if(btn){ btn.textContent="▶ START BAND"; btn.style.background="#0284c7"; } return; }
    if(btn){ btn.textContent="⏹ STOP BAND"; btn.style.background="#dc2626"; }
    let step = 0;
    const seq = [0,2,4,5,4,2,0,4];
    bandTm = setInterval(()=>{ const [n,f] = KEYS[seq[step++ % seq.length]]; window.zmlFullStudioPlay(f, n); }, 380);
  };

  window.zmlFullStudioRec = async function(btn){
    if(rec && rec.state === "recording"){ rec.stop(); btn.textContent="🎙️ Record Song"; btn.style.background="#7f1d1d"; return; }
    try{
      micStream = await navigator.mediaDevices.getUserMedia({audio:true});
      chunks = []; rec = new MediaRecorder(micStream);
      rec.ondataavailable = e=>{ if(e.data.size) chunks.push(e.data); };
      rec.onstop = ()=>{
        const url = URL.createObjectURL(new Blob(chunks, {type:"audio/webm"}));
        const box = document.getElementById("zmlFsRecOut");
        if(box) box.innerHTML = `<audio controls src="${url}" style="width:100%;height:32px;margin-top:5px;"></audio><a href="${url}" download="ZorMeLo_Studio_${Date.now()}.webm" style="display:inline-block;margin-top:4px;color:#34d399;font-size:9.5px;font-weight:900;">⬇ Save Recording (0B Server Disk)</a>`;
      };
      rec.start(); btn.textContent="⏹ Stop Recording"; btn.style.background="#059669";
    }catch(e){ alert("Allow Microphone permission to record studio vocals/instruments."); }
  };

  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const scr  = document.getElementById("activeScreen");
    const head = scr && scr.querySelector(".screen-head strong");
    if(!scr || !head || !head.textContent.includes("STUDIO")) return;

    scr.innerHTML = `
      <div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #10b981;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
          <div>
            <div style="font-size:13px;font-weight:900;color:#34d399;">🎹 ZORMELO Z_M PHYSICS STUDIO</div>
            <div style="font-size:9px;color:#38bdf8;">12 Instruments • 1,000 Tubes • 7(6.85+3.15)=70 • 0B Disk</div>
          </div>
          <button type="button" onclick="if(bandTm)clearInterval(bandTm);if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;">
          ${[["STUDIO","🎹 STUDIO"],["TVRADIO","📺 TV & RADIO"],["CULTURE","🇬🇭 CULTURE"],["TUBE","🎬 TUBE"]].map(([k,l])=>`<button type="button" onclick="window.zmlSetCleanTubeTab('${k}')" style="padding:7px 2px;border-radius:6px;border:1px solid ${k==="STUDIO"?"#34d399":"#334155"};background:${k==="STUDIO"?"#059669":"#0f172a"};color:#fff;font-size:9px;font-weight:900;">${l}</button>`).join("")}
        </div>
        <div id="zmlFsStatus" style="font-size:9.5px;color:#fcd116;background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;margin-bottom:8px;font-family:monospace;">Ready • Select Instrument, Material & Tubes (0B Server Disk)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:7px;font-size:9px;">
          <label>Instrument<select id="zmlFsInst" style="width:100%;background:#020617;color:#34d399;border:1px solid #334155;border-radius:6px;padding:6px;font-weight:800;">${INSTS.map(i=>`<option value="${i}">${i}</option>`).join("")}</select></label>
          <label>Tube Material (S.G.)<select id="zmlFsMat" style="width:100%;background:#020617;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:6px;font-weight:800;">${MATS.map(([n,s])=>`<option value="${s}">${n}</option>`).join("")}</select></label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;font-size:9px;">
          <label>Tubes (1–1,000)<input id="zmlFsTube" type="number" min="1" max="1000" value="100" style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;"></label>
          <label>Octave Shift<button type="button" onclick="oct=oct===1?2:oct===2?0.5:1;this.textContent='Octave: '+oct+'x';" style="width:100%;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px;font-weight:900;">Octave: 1x</button></label>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;">
          ${KEYS.map(([n,f])=>`<button type="button" onclick="window.zmlFullStudioPlay(${f},'${n}')" style="padding:14px 0;border-radius:8px;border:1px solid #38bdf8;background:#0f172a;color:#fff;font-size:11px;font-weight:900;">${n}</button>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
          <button type="button" onclick="KEYS.forEach(([n,f],i)=>setTimeout(()=>window.zmlFullStudioPlay(f,n),i*140));" style="background:#d97706;color:#fff;border:none;border-radius:7px;padding:8px 4px;font-size:9.5px;font-weight:900;">⚡ CASCADE</button>
          <button type="button" onclick="window.zmlFullStudioBand(this)" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:8px 4px;font-size:9.5px;font-weight:900;">▶ START BAND</button>
          <button type="button" onclick="window.zmlFullStudioRec(this)" style="background:#7f1d1d;color:#fff;border:none;border-radius:7px;padding:8px 4px;font-size:9.5px;font-weight:900;">🎙️ Record Song</button>
        </div>
        <div id="zmlFsRecOut"></div>
      </div>
    `;
  };
})();

/* === INTERNATIONAL GLOBAL CULTURE & WORLD HERITAGE CENTER FOR EVERYONE (0B DISK) === */
(function(){
  const GLOBAL_CULTURE = [
    {title:"Hogbetsotso, Homowo & Kente Heritage",region:"AFRICA",origin:"Ghana & West Africa",tag:"FESTIVAL & CRAFT",desc:"Celebrations of peace, harvest thanksgiving, Sankofa wisdom, and symbolic handwoven Kente textiles."},
    {title:"Maasai & East African Oral Heritage",region:"AFRICA",origin:"Kenya & Tanzania",tag:"LIVING TRADITION",desc:"Communal storytelling, beadwork symbolism, and pastoral stewardship across East Africa."},
    {title:"Lunar New Year & Silk Road Heritage",region:"ASIA",origin:"China & East Asia",tag:"GLOBAL FESTIVAL",desc:"Family reunion traditions, calligraphy, lantern festivals, and ancient Silk Road cultural exchange."},
    {title:"Diwali Festival of Lights & Classical Arts",region:"ASIA",origin:"India & South Asia",tag:"HERITAGE & LIGHT",desc:"Celebration of knowledge, light over darkness, rangoli art, and classical storytelling."},
    {title:"Mediterranean & European Folk Heritage",region:"EUROPE",origin:"Europe & Mediterranean",tag:"WORLD ARCHIVE",desc:"Renaissance craftsmanship, classical architecture, harvest festivals, and regional folklore."},
    {title:"Andean Inti Raymi & Indigenous Heritage",region:"AMERICAS",origin:"Peru, Brazil & Americas",tag:"SOLSTICE & ROOTS",desc:"Ancestral astronomical festivals, woven textiles, and indigenous ecological stewardship."},
    {title:"Polynesian Wayfinding & Maori Traditions",region:"OCEANIA",origin:"New Zealand & Pacific",tag:"OCEAN HERITAGE",desc:"Celestial ocean navigation, Haka ceremonial greetings, and Pacific island hospitality."}
  ];

  window.zmlFilterGlobalCulture = function(reg){
    const grid = document.getElementById("zmlGlobalCultGrid");
    if(!grid) return;
    grid.innerHTML = GLOBAL_CULTURE.filter(c=>reg==="ALL"||c.region===reg).map(h=>`
      <div style="padding:9px;border-radius:9px;border:1px solid #334155;background:#090d16;display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <div>
          <div style="font-size:10.5px;font-weight:900;color:#fcd116;">${h.title}</div>
          <div style="font-size:8.5px;color:#34d399;font-weight:800;">${h.region} • ${h.origin} • ${h.tag}</div>
          <div style="font-size:8.5px;color:#cbd5e1;margin-top:2px;">${h.desc}</div>
        </div>
        <button type="button" onclick="const msg='${h.title} (${h.origin}). ${h.desc}';document.getElementById('zmlCultReadOut').textContent='🌍 '+msg;if(window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(msg));}" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:6px 9px;font-size:8.5px;font-weight:900;white-space:nowrap;">🔊 Story</button>
      </div>
    `).join("");
  };

  const prevRender = window.renderTubeConsole;
  window.renderTubeConsole = function(){
    if(prevRender) prevRender();
    const scr  = document.getElementById("activeScreen");
    const head = scr && scr.querySelector(".screen-head strong");
    if(!scr || !head || !head.textContent.includes("CULTURE")) return;

    scr.innerHTML = `
      <div style="min-height:88vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #38bdf8;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
          <div>
            <div style="font-size:13px;font-weight:900;color:#38bdf8;">🌍 INTERNATIONAL GLOBAL CULTURE CENTER</div>
            <div style="font-size:9px;color:#34d399;">World Heritage • Festivals • Traditions for Everyone • 0B Disk</div>
          </div>
          <button type="button" onclick="if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:8px;">
          ${[["STUDIO","🎹 STUDIO"],["TVRADIO","📺 TV & RADIO"],["CULTURE","🌍 CULTURE"],["TUBE","🎬 TUBE"]].map(([k,l])=>`<button type="button" onclick="window.zmlSetCleanTubeTab('${k}');" style="padding:7px 2px;border-radius:6px;border:1px solid ${k==="CULTURE"?"#38bdf8":"#334155"};background:${k==="CULTURE"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:900;">${l}</button>`).join("")}
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:7px;">
          ${["ALL","AFRICA","ASIA","EUROPE","AMERICAS","OCEANIA"].map(r=>`<button type="button" onclick="window.zmlFilterGlobalCulture('${r}')" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:#0f172a;color:#fcd116;font-size:8.5px;font-weight:900;">${r}</button>`).join("")}
        </div>
        <div id="zmlCultReadOut" style="font-size:9.5px;color:#38bdf8;background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:7px 8px;margin-bottom:8px;">Explore global traditions across Africa, Asia, Europe, Americas & Oceania:</div>
        <div id="zmlGlobalCultGrid" style="display:grid;grid-template-columns:1fr;gap:6px;"></div>
      </div>
    `;
    window.zmlFilterGlobalCulture("ALL");
  };
})();
