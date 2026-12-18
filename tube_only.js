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


/* === ZORMELO UNIFIED MULTI-INSTRUMENT STUDIO === */
(function(){
  const M=[["Bamboo",0.4,0.992],["Odum",0.68,0.994],["Mahogany",0.56,0.993],["Calabash",0.32,0.991],["Spruce",0.42,0.995],["Blackwood",1.27,0.997],["Quartz",2.2,0.9999],["Aluminium",2.7,0.998],["Titanium",4.43,0.9985],["Steel",7.85,0.996],["Copper",8.96,0.999],["Brass",8.5,0.997],["Bell Bronze",8.7,0.9992],["Silver",10.49,0.9995],["24K Gold",19.3,0.9998],["Osmium",22.59,0.9999]];
  const MAT200=Array.from({length:200},(_,i)=>({name:`${M[i%16][0]} #${i+1}`,sg:+(0.15+(i/199)*22.44).toFixed(2),pp:+(0.99+(i/199)*0.0099).toFixed(5)}));
  const NOTES=[["C4",261.63],["D4",293.66],["E4",329.63],["F4",349.23],["G4",392],["A4",440],["B4",493.88],["C5",523.25]];
  const SCALE=[261.63,293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5,1567.98];
  let ctx,mg,dest,mic,rec,chunks=[],st={inst:"CASCADE",tube:1,mat:0,g:1.03,r:0.88,bpm:116,s:[1,0,1,1,0,1,0,1],d:[1,0,0,1,1,0,1,0],tm:null,idx:0};
  const au=()=>{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();mg=ctx.createGain();mg.gain.value=.85;dest=ctx.createMediaStreamDestination();mg.connect(ctx.destination);mg.connect(dest);}if(ctx.state==="suspended")ctx.resume();};
  const play=(inst,n,f,m)=>{
    au();const t=ctx.currentTime,L=Math.max(.1,5.4-n*.026),zm=1.4*(m.sg*m.pp*st.r)*(.05/(L*(f/261.63)))*Math.pow(st.g,n%20),a=Math.min(.35,Math.max(.03,zm*.075));
    const p=(fq,w,sc,ak,rl,qb,gl)=>{const o=ctx.createOscillator(),fl=ctx.createBiquadFilter(),ev=ctx.createGain();o.type=w;o.frequency.setValueAtTime(fq,t);if(gl)o.frequency.exponentialRampToValueAtTime(gl,t+rl*.8);fl.type=inst==="DRUM"?"lowpass":"bandpass";fl.frequency.setValueAtTime(fq*(inst==="TRUMPET"||inst==="BRASS"?2.4:1.3),t);fl.Q.setValueAtTime(Math.min(25,(2+(m.pp-.99)*1800)*qb),t);ev.gain.setValueAtTime(.0008,t);ev.gain.exponentialRampToValueAtTime(a*sc,t+ak);ev.gain.exponentialRampToValueAtTime(.0005,t+ak+rl);o.connect(fl);fl.connect(ev);ev.connect(mg);o.start(t);o.stop(t+ak+rl+.03);};
    if(inst==="TRUMPET"){p(f,"sawtooth",1.1,.03,.35+st.r*.5,1.3);p(f*2,"triangle",.45,.04,.3,1.5);}
    else if(inst==="GUITAR"){p(f,"triangle",1.2,.006,.45+st.r*.6,.8);p(f*2,"sawtooth",.35,.004,.18,.6);}
    else if(inst==="ORGAN"){p(f*.5,"sine",.7,.05,.85+st.r*.7,1.2);p(f,"triangle",.85,.05,.85+st.r*.7,1.4);p(f*2,"sine",.5,.06,.8+st.r*.6,1.6);}
    else if(inst==="BRASS"){p(f*.5,"sawtooth",.75,.04,.45+st.r*.5,1.1);p(f,"sawtooth",.95,.03,.45+st.r*.5,1.3);p(f*1.5,"sawtooth",.65,.03,.4+st.r*.4,1.4);}
    else if(inst==="DRUM"){p(155,"sine",1.5,.005,.28,.5,58);}
    else{p(f,m.sg>8?"triangle":m.sg>2?"sine":"sawtooth",1,.015,.28+st.r*.9,1);}
    return zm.toFixed(3);
  };
  window.zmlPlayNote=(f,l)=>{const zm=play(st.inst,1,f,MAT200[st.mat]),o=document.getElementById("zmlZmReadout");if(o)o.textContent=`${st.inst} | ${l} | ${MAT200[st.mat].name} | Z_M=${zm}`;};
  window.zmlStrikeCascade=()=>{au();const o=document.getElementById("zmlZmReadout");for(let n=0;n<16;n++){const m=MAT200[(st.mat+n*((st.tube%37)+1))%200],f=SCALE[(n+st.tube%8)%16];setTimeout(()=>{const zm=play(st.inst,n+1,f,m);if(o)o.textContent=`${st.inst} T#${st.tube} Stg ${n+1}/200: ${m.name} Z_M=${zm}`;},n*95);}};
  window.zmlToggleRhythm=b=>{if(st.tm){clearInterval(st.tm);st.tm=null;if(b)b.textContent="START FULL BAND";return;}au();if(b)b.textContent="STOP BAND";st.tm=setInterval(()=>{const i=st.idx%8;if(st.s[i])play(st.inst,i+1,SCALE[(i+st.tube%7)%16],MAT200[(st.mat+i*((st.tube%29)+1))%200]);if(st.d[i])play("DRUM",i+1,110,MAT200[3]);st.idx++;},Math.round(30000/st.bpm));};
  window.zmlArmMic=async b=>{au();if(mic){mic.getTracks().forEach(t=>t.stop());mic=null;b.textContent="Arm Mic";b.style.background="#0f172a";return;}try{mic=await navigator.mediaDevices.getUserMedia({audio:true});const s=ctx.createMediaStreamSource(mic),g=ctx.createGain();g.gain.value=1.25;s.connect(g);g.connect(mg);b.textContent="Mic Live";b.style.background="#065f46";}catch(e){alert("Allow Mic");}};
  window.zmlToggleRec=b=>{au();if(rec&&rec.state==="recording"){rec.stop();b.textContent="Record Song";b.style.background="#7f1d1d";return;}chunks=[];rec=new MediaRecorder(dest.stream);rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};rec.onstop=()=>{const u=URL.createObjectURL(new Blob(chunks,{type:"audio/webm"})),x=document.getElementById("zmlRecPlayback");if(x)x.innerHTML=`<audio controls src="${u}" style="width:100%;height:30px;margin-top:5px"></audio><a href="${u}" download="zormelo_${st.inst}.webm" style="color:#38bdf8;font-size:11px">Save Track (0B Disk)</a>`;};rec.start();b.textContent="Stop & Master";b.style.background="#dc2626";};
  setInterval(()=>{const bar=document.getElementById("zmlStudioBar");if(!bar||document.getElementById("zmlAcousticDeck"))return;const d=document.createElement("div");d.id="zmlAcousticDeck";d.style.cssText="margin-top:8px;padding:10px;background:#090d16;border:1px solid #1e293b;border-radius:12px;color:#e2e8f0;font-family:sans-serif";const il=[["CASCADE","Longtube"],["TRUMPET","Trumpet"],["GUITAR","Guitar"],["ORGAN","Organ"],["BRASS","Brass Band"],["DRUM","Calabash"]];d.innerHTML=`<div style="font-size:12px;font-weight:900;color:#fbbf24">ZORMELO Z_M COMPLETE STUDIO</div><div id="zmlZmReadout" style="font-size:10px;color:#38bdf8;margin:4px 0">Ready: Tube #1 | 200 Pure Materials</div><div id="zmlIR" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:6px">${il.map(([id,l])=>`<button type="button" data-i="${id}" style="padding:6px 2px;border-radius:6px;border:1px solid #334155;background:${id==="CASCADE"?"#d97706":"#0f172a"};color:#fff;font-size:10px;font-weight:800">${l}</button>`).join("")}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:6px"><label style="font-size:10px">Tube 1-1000<input id="zmlTI" type="number" min="1" max="1000" value="1" style="width:100%;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px;padding:3px"></label><label style="font-size:10px">Material 1-200<select id="zmlMS" style="width:100%;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:5px;padding:3px">${MAT200.map((m,i)=>`<option value="${i}">${m.name}</option>`).join("")}</select></label></div><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-bottom:6px">${NOTES.map(([n,f])=>`<button type="button" onclick="window.zmlPlayNote(${f},'${n}')" style="padding:9px 0;border-radius:5px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:10px;font-weight:900">${n}</button>`).join("")}</div><div style="display:flex;gap:5px;margin-bottom:6px"><button type="button" onclick="window.zmlStrikeCascade()" style="flex:1;background:#d97706;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10.5px">STRIKE CASCADE</button><button type="button" onclick="window.zmlToggleRhythm(this)" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10.5px">START FULL BAND</button></div><div id="zmlSR" style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-bottom:4px">${st.s.map((v,i)=>`<button type="button" data-s="${i}" style="padding:4px 0;border-radius:4px;border:1px solid #334155;background:${v?"#10b981":"#0f172a"};color:#fff;font-size:9px">L${i+1}</button>`).join("")}</div><div id="zmlDR" style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-bottom:8px">${st.d.map((v,i)=>`<button type="button" data-d="${i}" style="padding:4px 0;border-radius:4px;border:1px solid #334155;background:${v?"#f59e0b":"#0f172a"};color:#fff;font-size:9px">D${i+1}</button>`).join("")}</div><div style="display:flex;gap:5px"><button type="button" onclick="window.zmlArmMic(this)" style="flex:1;background:#0f172a;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:7px;font-weight:900;font-size:10.5px">Arm Mic</button><button type="button" onclick="window.zmlToggleRec(this)" style="flex:1;background:#7f1d1d;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10.5px">Record Song</button></div><div id="zmlRecPlayback"></div>`;bar.appendChild(d);d.querySelectorAll("#zmlIR button").forEach(b=>{b.onclick=()=>{st.inst=b.dataset.i;d.querySelectorAll("#zmlIR button").forEach(x=>x.style.background=x.dataset.i===st.inst?"#d97706":"#0f172a");};});document.getElementById("zmlTI").oninput=e=>{st.tube=Math.max(1,Math.min(1000,+e.target.value||1));};document.getElementById("zmlMS").onchange=e=>{st.mat=+e.target.value||0;};d.querySelectorAll("#zmlSR button").forEach(b=>{b.onclick=()=>{const i=+b.dataset.s;st.s[i]^=1;b.style.background=st.s[i]?"#10b981":"#0f172a";};});d.querySelectorAll("#zmlDR button").forEach(b=>{b.onclick=()=>{const i=+b.dataset.d;st.d[i]^=1;b.style.background=st.d[i]?"#f59e0b":"#0f172a";};});},600);
})();

/* === ONE-STRIKE 200-MATERIAL SELF-PLAYING CASCADE UPGRADE === */
(function(){
  let cascadeTimers = [];
  window.zmlStopCascade = function(){
    cascadeTimers.forEach(clearTimeout);
    cascadeTimers = [];
    const o = document.getElementById("zmlZmReadout");
    if(o) o.textContent = "Cascade stopped. Ready for One-Strike impulse.";
  };
  window.zmlStrikeCascade = function(){
    window.zmlStopCascade();
    const tIn = document.getElementById("zmlTubeIn");
    const mSel = document.getElementById("zmlMatSel");
    const tube = tIn ? Math.max(1, Math.min(1000, +tIn.value||1)) : 1;
    const baseMat = mSel ? (+mSel.value||0) : 0;
    const scale = [261.63,293.66,329.63,349.23,392,440,493.88,523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5,1567.98];
    const o = document.getElementById("zmlZmReadout");
    for(let n=0; n<200; n++){
      const tm = setTimeout(()=>{
        const mIdx = (baseMat + (n * ((tube % 37) + 1))) % 200;
        const nextIdx = (baseMat + ((n+1) * ((tube % 37) + 1))) % 200;
        const sg1 = 0.15 + (mIdx/199)*22.44;
        const sg2 = 0.15 + (nextIdx/199)*22.44;
        const refl = Math.abs(sg2 - sg1) / (sg2 + sg1);
        const freq = scale[(n + (tube % 8) + Math.round(refl*5)) % scale.length];
        const btns = document.querySelectorAll("#zmlIR button");
        let activeInst = "CASCADE";
        btns.forEach(b=>{ if(b.style.background.includes("217")||b.style.background.includes("d97706")) activeInst = b.dataset.i; });
        if(window.zmlPlayNote) window.zmlPlayNote(freq, `Stg ${n+1}/200 (R=${refl.toFixed(2)})`);
        if(o) o.textContent = `ONE-STRIKE AUTO-PLAY | Tube #${tube} | Seg ${n+1}/200 | ΔSG Refl=${refl.toFixed(2)}`;
      }, n * 140);
      cascadeTimers.push(tm);
    }
  };
})();

/* === ZORMELO MASTER POWER SWITCH & CUSTOM MUSIC TUNING CONSOLE === */
(function(){
  let powerOn = true, scaleMode = "HIGHLIFE", octShift = 1, speedMs = 140, customG = 1.03, customR = 0.88, autoTimers = [];
  const SCALES = {
    HIGHLIFE: [261.63,293.66,329.63,392.00,440.00,523.25,587.33,659.25,783.99,880.00,1046.50],
    MAJOR:    [261.63,293.66,329.63,349.23,392.00,440.00,493.88,523.25,587.33,659.25,783.99,1046.50,1567.98],
    MINOR:    [261.63,293.66,311.13,349.23,392.00,415.30,466.16,523.25,622.25,783.99,1046.50],
    SACRED:   [261.63,277.18,329.63,349.23,392.00,415.30,493.88,523.25,659.25,783.99,1046.50]
  };

  window.zmlStopAll = function(){
    autoTimers.forEach(clearTimeout); autoTimers = [];
    if(window.zmlToggleRhythm && document.querySelector("#zmlAcousticDeck button")?.textContent?.includes("STOP")) window.zmlToggleRhythm();
    const o = document.getElementById("zmlZmReadout");
    if(o) o.textContent = powerOn ? "STOPPED | Ready for Strike or Custom Play" : "STUDIO POWER: OFF";
  };

  window.zmlMasterSwitch = function(btn){
    powerOn = !powerOn;
    btn.textContent = powerOn ? "POWER: ON" : "POWER: OFF";
    btn.style.background = powerOn ? "#10b981" : "#334155";
    const body = document.getElementById("zmlCustomPanel");
    if(body) body.style.opacity = powerOn ? "1" : "0.4";
    if(!powerOn) window.zmlStopAll();
  };

  const origPlay = window.zmlPlayNote;
  window.zmlPlayNote = function(f, lbl){
    if(!powerOn) return;
    if(origPlay) origPlay(f * octShift, lbl);
  };

  window.zmlStrikeCascade = function(){
    if(!powerOn) return;
    window.zmlStopAll();
    const tube = +(document.getElementById("zmlTubeIn")?.value || 1);
    const baseMat = +(document.getElementById("zmlMatSel")?.value || 0);
    const sc = SCALES[scaleMode] || SCALES.HIGHLIFE;
    const o = document.getElementById("zmlZmReadout");
    for(let n=0; n<200; n++){
      const tm = setTimeout(()=>{
        if(!powerOn) return;
        const mIdx = (baseMat + (n * ((tube % 37) + 1))) % 200;
        const sg1 = 0.15 + (mIdx/199)*22.44;
        const sg2 = 0.15 + (((mIdx+1)%200)/199)*22.44;
        const refl = Math.abs(sg2 - sg1) / (sg2 + sg1);
        const freq = sc[(n + (tube % 7) + Math.round(refl*4)) % sc.length];
        window.zmlPlayNote(freq, `Seg ${n+1}/200`);
        if(o) o.textContent = `ON | ${scaleMode} | T#${tube} Seg ${n+1}/200 | G=${customG} R=${customR}`;
      }, n * speedMs);
      autoTimers.push(tm);
    }
  };

  setInterval(()=>{
    const deck = document.getElementById("zmlAcousticDeck");
    if(!deck || document.getElementById("zmlTopBar")) return;
    const top = document.createElement("div");
    top.id = "zmlTopBar";
    top.style.cssText = "display:flex;gap:5px;margin-bottom:8px;align-items:center;";
    top.innerHTML = `
      <button type="button" onclick="window.zmlMasterSwitch(this)" style="flex:1;background:#10b981;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:11px;">POWER: ON</button>
      <button type="button" onclick="window.zmlStopAll()" style="flex:1;background:#ef4444;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:11px;">STOP ALL</button>
      <button type="button" id="zmlOctBtn" style="flex:1;background:#1e293b;color:#fbbf24;border:1px solid #475569;border-radius:7px;padding:7px;font-weight:900;font-size:10.5px;">OCTAVE: 1x</button>
    `;
    deck.insertBefore(top, deck.firstChild);

    const panel = document.createElement("div");
    panel.id = "zmlCustomPanel";
    panel.style.cssText = "margin-top:8px;padding-top:8px;border-top:1px solid #1e293b;";
    panel.innerHTML = `
      <div style="font-size:9.5px;color:#fbbf24;font-weight:800;margin-bottom:4px;">CUSTOM MUSIC TUNING & SCALE MOOD</div>
      <div id="zmlMoodRow" style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px;">
        ${["HIGHLIFE","MAJOR","MINOR","SACRED"].map(m=>`<button type="button" data-m="${m}" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:${m==="HIGHLIFE"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:800;">${m}</button>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
        <label style="font-size:9.5px;">Gain G^n<input id="zmlCG" type="range" min="0.95" max="1.12" step="0.01" value="1.03" style="width:100%;"></label>
        <label style="font-size:9.5px;">Ring R<input id="zmlCR" type="range" min="0.20" max="0.99" step="0.01" value="0.88" style="width:100%;"></label>
        <label style="font-size:9.5px;">Wave Speed<input id="zmlCS" type="range" min="60" max="300" step="10" value="140" style="width:100%;"></label>
      </div>
    `;
    deck.appendChild(panel);

    document.getElementById("zmlOctBtn").onclick = function(){
      octShift = octShift === 1 ? 2 : (octShift === 2 ? 0.5 : 1);
      this.textContent = `OCTAVE: ${octShift}x`;
    };
    panel.querySelectorAll("#zmlMoodRow button").forEach(b=>{
      b.onclick = ()=>{
        scaleMode = b.dataset.m;
        panel.querySelectorAll("#zmlMoodRow button").forEach(x=>x.style.background = x.dataset.m===scaleMode ? "#0284c7" : "#0f172a");
      };
    });
    document.getElementById("zmlCG").oninput = e=>{ customG = +e.target.value; };
    document.getElementById("zmlCR").oninput = e=>{ customR = +e.target.value; };
    document.getElementById("zmlCS").oninput = e=>{ speedMs = +e.target.value; };
  }, 650);
})();

/* === ZORMELO FULL-PAGE GLOBAL STUDIO ROOM UPGRADE === */
(function(){
  setInterval(()=>{
    const bar = document.getElementById("zmlStudioBar");
    const deck = document.getElementById("zmlAcousticDeck");
    if(!bar || !deck || document.getElementById("zmlStudioRoomHdr")) return;

    bar.style.cssText += ";width:100%;min-height:86vh;padding:12px;box-sizing:border-box;background:radial-gradient(circle at top,#0f172a 0%,#030712 100%);border-radius:14px;";
    deck.style.cssText += ";padding:14px;background:rgba(9,13,22,0.94);border:1px solid #334155;box-shadow:0 12px 35px rgba(0,0,0,0.65);";

    const hdr = document.createElement("div");
    hdr.id = "zmlStudioRoomHdr";
    hdr.style.cssText = "margin-bottom:10px;padding:10px;background:linear-gradient(90deg,#1e1b4b,#0f172a,#064e3b);border:1px solid #38bdf8;border-radius:10px;text-align:center;";
    hdr.innerHTML = `
      <div style="font-size:13px;font-weight:900;color:#fbbf24;letter-spacing:.8px;">🌍 ZORMELO GLOBAL ACOUSTIC & VOCAL STUDIO ROOM</div>
      <div style="font-size:10px;color:#cbd5e1;margin-top:2px;">Unified Z_M Engine • 200 Pure Materials × 1,000 Tubes • Full Band & Live Mic • 0B Disk</div>
      <canvas id="zmlWaveScope" height="44" style="width:100%;height:44px;margin-top:8px;background:#020617;border:1px solid #1e293b;border-radius:7px;display:block;"></canvas>
    `;
    deck.insertBefore(hdr, deck.firstChild);

    const cv = document.getElementById("zmlWaveScope");
    const c2d = cv.getContext("2d");
    let phase = 0;
    setInterval(()=>{
      const w = cv.width = cv.offsetWidth || 300, h = cv.height;
      c2d.fillStyle = "#020617"; c2d.fillRect(0,0,w,h);
      const active = document.getElementById("zmlZmReadout")?.textContent?.includes("ON |") || document.getElementById("zmlZmReadout")?.textContent?.includes("Stg");
      c2d.strokeStyle = active ? "#38bdf8" : "#334155";
      c2d.lineWidth = 2; c2d.beginPath();
      for(let x=0; x<w; x+=4){
        const amp = active ? (12 + Math.sin(x*0.04 + phase)*7) : 2;
        const y = h/2 + Math.sin(x*0.06 + phase*2)*amp;
        x===0 ? c2d.moveTo(x,y) : c2d.lineTo(x,y);
      }
      c2d.stroke(); phase += 0.25;
    }, 60);
  }, 700);
})();

/* === ZORMELO STANDING-WAVE POLYRHYTHMIC PHYSICS LOOP ENGINE === */
(function(){
  let polyTm = null, polyStep = 0, echoFeedback = 0.35, polyMode = "12/8 AFRO";
  const BELL_12 = [1,0,1,0,1,1,0,1,0,1,0,1]; // Classic 12-pulse polyrhythmic timeline
  const CROSS_9 = [1,0,1,0,1,0,1,1,0];       // 9-pulse asymmetrical physics phase

  window.zmlTogglePolyLoop = function(btn){
    if(polyTm){
      clearInterval(polyTm); polyTm = null;
      if(btn) btn.textContent = "POLYRHYTHM LOOP: OFF";
      if(btn) btn.style.background = "#1e293b";
      return;
    }
    if(btn){ btn.textContent = "POLYRHYTHM LOOP: ON"; btn.style.background = "#7c3aed"; }
    const pat = polyMode === "12/8 AFRO" ? BELL_12 : CROSS_9;
    const sc = [261.63,293.66,329.63,392.00,440.00,523.25,659.25,783.99,1046.50];
    polyTm = setInterval(()=>{
      const idx = polyStep % pat.length;
      if(pat[idx] && window.zmlPlayNote){
        const tube = +(document.getElementById("zmlTubeIn")?.value || 1);
        const f = sc[(idx + (tube % 5)) % sc.length];
        window.zmlPlayNote(f, `Poly ${idx+1}/${pat.length}`);
        if(echoFeedback > 0.15){
          setTimeout(()=>{ if(window.zmlPlayNote) window.zmlPlayNote(f * 1.5, "Standing Echo"); }, Math.round(180 * echoFeedback));
        }
      }
      polyStep++;
    }, 165);
  };

  setInterval(()=>{
    const panel = document.getElementById("zmlCustomPanel");
    if(!panel || document.getElementById("zmlPolyBox")) return;
    const box = document.createElement("div");
    box.id = "zmlPolyBox";
    box.style.cssText = "margin-top:8px;padding-top:8px;border-top:1px solid #1e293b;display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:5px;align-items:center;";
    box.innerHTML = `
      <button type="button" onclick="window.zmlTogglePolyLoop(this)" style="background:#1e293b;color:#e9d5ff;border:1px solid #8b5cf6;border-radius:6px;padding:6px 4px;font-weight:900;font-size:9.5px;">POLYRHYTHM LOOP: OFF</button>
      <button type="button" id="zmlPolyType" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:6px 4px;font-weight:800;font-size:9.5px;">12/8 AFRO</button>
      <label style="font-size:9px;color:#cbd5e1;">Echo Γ<input id="zmlEchoIn" type="range" min="0" max="0.85" step="0.05" value="0.35" style="width:100%;"></label>
    `;
    panel.appendChild(box);
    document.getElementById("zmlPolyType").onclick = function(){
      polyMode = polyMode === "12/8 AFRO" ? "9-PULSE PHASE" : "12/8 AFRO";
      this.textContent = polyMode;
    };
    document.getElementById("zmlEchoIn").oninput = e=>{ echoFeedback = +e.target.value; };
  }, 750);
})();

/* === ZORMELO UNIFIED GHANA + GLOBAL TV & RADIO MATRIX (FULL STREAM PATHS) === */
(function(){
  const FULL_MATRIX = [
    // GLOBAL LIVE TV (HLS .m3u8)
    {name:"DW English TV",type:"TV",freq:586.0,mirrors:["https://akamaized.net","https://akamaized.net"]},
    {name:"Al Jazeera English",type:"TV",freq:610.0,mirrors:["https://getaj.net"]},
    {name:"France 24 English",type:"TV",freq:634.0,mirrors:["https://france24.com"]},
    {name:"NASA Live TV",type:"TV",freq:658.0,mirrors:["https://akamaized.net"]},
    {name:"Africanews Live",type:"TV",freq:682.0,mirrors:["https://akamaized.net"]},
    {name:"Channels 24 (Africa)",type:"TV",freq:706.0,mirrors:["https://akamaized.net"]},
    // GHANA & GLOBAL LIVE RADIO (AAC / MP3)
    {name:"Joy 99.7 FM (Accra)",type:"RADIO",freq:99.7,mirrors:["https://zeno.fm"]},
    {name:"Citi 97.3 FM (Accra)",type:"RADIO",freq:97.3,mirrors:["https://zeno.fm"]},
    {name:"Peace 104.3 FM (Accra)",type:"RADIO",freq:104.3,mirrors:["https://zeno.fm"]},
    {name:"Adom 106.3 FM (Accra)",type:"RADIO",freq:106.3,mirrors:["https://zeno.fm"]},
    {name:"Volta Premier 98.1 (Ho)",type:"RADIO",freq:98.1,mirrors:["https://zeno.fm"]},
    {name:"BBC World Service",type:"RADIO",freq:94.5,mirrors:["https://bbcmedia.co.uk"]},
    {name:"DW Radio Africa",type:"RADIO",freq:96.8,mirrors:["https://akamaized.net"]},
    {name:"RFI Afrique",type:"RADIO",freq:89.5,mirrors:["https://infomaniak.ch"]}
  ];

  let mode = "ALL";
  window.zmlTuneFull = function(idx, mStep=0){
    const st = FULL_MATRIX[idx]; if(!st) return;
    const url = st.mirrors[mStep % st.mirrors.length];
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const tel = document.getElementById("zmlZufTelemetry");
    const gamma = Math.max(0.1, +(1 - mStep*0.18 - 0.08).toFixed(3));
    const beta = gamma >= 0.497 ? 1.0 : (gamma >= 0.275 ? 0.5 : 0.0);
    const zm = (1.4 * (8.7 * 0.999 * 0.92) * (0.05 / ((300/st.freq) * (st.freq/100))) * Math.pow(1.04, mStep+1)).toFixed(2);
    if(tel) tel.textContent = `LOCKED | ${st.name} (${st.freq}MHz) | γ=${gamma} β=${beta} | Z_M=${zm} | Q(t)≤0.497`;

    if(st.type === "TV" && vid){
      if(aud) aud.pause();
      vid.style.display = "block";
      if(window.Hls && Hls.isSupported()){
        const hls = new Hls({maxBufferLength:14, maxMaxBufferLength:28});
        hls.loadSource(url); hls.attachMedia(vid);
        hls.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
        hls.on(Hls.Events.ERROR, (_,d)=>{ if(d.fatal && mStep+1 < st.mirrors.length) window.zmlTuneFull(idx, mStep+1); });
      } else { vid.src = url; vid.play().catch(()=>{}); }
    } else if(aud){
      if(vid) vid.pause();
      aud.src = url; aud.play().catch(()=>{});
    }
  };

  setInterval(()=>{
    const grid = document.getElementById("zmlStGrid");
    const deck = document.getElementById("zmlZufTunerDeck");
    if(!grid || !deck || deck.dataset.merged === "1") return;
    deck.dataset.merged = "1";
    const draw = ()=>{
      const items = FULL_MATRIX.map((s,i)=>({...s,i})).filter(s=>mode==="ALL"||s.type===mode);
      grid.innerHTML = items.map(s=>`<button type="button" onclick="window.zmlTuneFull(${s.i},0)" style="padding:7px 5px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:10px;font-weight:800;text-align:left;">${s.type==="TV"?"📺":"📻"} ${s.name}<div style="font-size:8.5px;color:#38bdf8;">${s.freq} MHz • CoRe 7.OS</div></button>`).join("");
    };
    deck.querySelectorAll("[data-f]").forEach(b=>{
      b.onclick = ()=>{
        mode = b.dataset.f;
        deck.querySelectorAll("[data-f]").forEach(x=>x.style.background = x===b ? "#0284c7" : "#1e293b");
        draw();
      };
    });
    draw();
  }, 700);
})();

/* === ZORMELO YOUTH FOOTBALL & SPORTS TV + GHANA MATCHDAY RADIO === */
(function(){
  const SPORTS_CH = [
    // FREE-TO-AIR GLOBAL SPORTS & FOOTBALL TV (HLS .m3u8)
    {name:"FIFA+ Football TV",type:"SPORTS",freq:722.0,mirrors:["https://amagi.tv"]},
    {name:"Red Bull TV Sports",type:"SPORTS",freq:738.0,mirrors:["https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8"]},
    {name:"Real Madrid TV",type:"SPORTS",freq:754.0,mirrors:["https://akamaized.net"]},
    {name:"SportsGrid Live",type:"SPORTS",freq:770.0,mirrors:["https://amagi.tv"]},
    {name:"ATG Live Sport",type:"SPORTS",freq:786.0,mirrors:["https://httpcache0-00688-cacheliveedge0.dna.qbrick.com/00688-cacheliveedge0/out/u/atg_sdi_1_free.m3u8"]},
    // GHANA LIVE FOOTBALL & SPORTS COMMENTARY RADIO
    {name:"Asempa 94.7 FM (Sports)",type:"SPORTS",freq:94.7,mirrors:["https://zeno.fm"]},
    {name:"Happy 98.9 FM (Accra)",type:"SPORTS",freq:98.9,mirrors:["https://zeno.fm"]},
    {name:"Joy 99.7 FM (Sports)",type:"SPORTS",freq:99.7,mirrors:["https://zeno.fm"]},
    {name:"Peace 104.3 FM (Sports)",type:"SPORTS",freq:104.3,mirrors:["https://zeno.fm"]}
  ];

  window.zmlTuneSport = function(idx){
    const st = SPORTS_CH[idx]; if(!st) return;
    const url = st.mirrors[0];
    const isTv = url.includes(".m3u8");
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const tel = document.getElementById("zmlZufTelemetry");
    const zm = (1.4 * (8.7 * 0.999 * 0.92) * (0.05 / ((300/st.freq) * (st.freq/100))) * 1.04).toFixed(2);
    if(tel) tel.textContent = `⚽ LIVE SPORTS | ${st.name} (${st.freq}MHz) | γ=0.92 β=1.0 | Z_M=${zm}`;

    if(isTv && vid){
      if(aud) aud.pause();
      vid.style.display = "block";
      if(window.Hls && Hls.isSupported()){
        const hls = new Hls({maxBufferLength:14, maxMaxBufferLength:28});
        hls.loadSource(url); hls.attachMedia(vid);
        hls.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
      } else { vid.src = url; vid.play().catch(()=>{}); }
    } else if(aud){
      if(vid) vid.pause();
      aud.src = url; aud.play().catch(()=>{});
    }
  };

  setInterval(()=>{
    const deck = document.getElementById("zmlZufTunerDeck");
    const grid = document.getElementById("zmlStGrid");
    if(!deck || !grid || deck.dataset.sports === "1") return;
    deck.dataset.sports = "1";
    const bar = deck.querySelector("[data-f='ALL']")?.parentElement;
    if(bar){
      const sb = document.createElement("button");
      sb.type = "button"; sb.dataset.f = "SPORTS"; sb.textContent = "⚽ SPORTS";
      sb.style.cssText = "flex:1;padding:5px;border-radius:6px;border:none;background:#059669;color:#fff;font-size:9.5px;font-weight:900;";
      sb.onclick = ()=>{
        deck.querySelectorAll("[data-f]").forEach(x=>x.style.background = x===sb ? "#059669" : "#1e293b");
        grid.innerHTML = SPORTS_CH.map((s,i)=>`<button type="button" onclick="window.zmlTuneSport(${i})" style="padding:7px 5px;border-radius:7px;border:1px solid #10b981;background:#064e3b;color:#f8fafc;font-size:10px;font-weight:800;text-align:left;">⚽ ${s.name}<div style="font-size:8.5px;color:#6ee7b7;">${s.freq} MHz • Live Matchday</div></button>`).join("");
      };
      bar.appendChild(sb);
    }
  }, 750);
})();

/* === ZORMELO 6-CONTINENT GLOBAL TV & RADIO MATRIX (ANTI-ATTENUATION G^n) === */
(function(){
  const WORLD_STATIONS = [
    // AFRICA (GHANA & CONTINENTAL)
    {zone:"AFRICA",name:"Africanews Live TV",type:"TV",freq:682.0,url:"https://akamaized.net"},
    {zone:"AFRICA",name:"Channels 24 Nigeria",type:"TV",freq:706.0,url:"https://akamaized.net"},
    {zone:"AFRICA",name:"Joy 99.7 FM Accra",type:"RADIO",freq:99.7,url:"https://zeno.fm"},
    {zone:"AFRICA",name:"Citi 97.3 FM Accra",type:"RADIO",freq:97.3,url:"https://zeno.fm"},
    {zone:"AFRICA",name:"Asempa 94.7 FM Sports",type:"RADIO",freq:94.7,url:"https://zeno.fm"},
    // EUROPE
    {zone:"EUROPE",name:"DW English TV (Germany)",type:"TV",freq:586.0,url:"https://akamaized.net"},
    {zone:"EUROPE",name:"France 24 English TV",type:"TV",freq:634.0,url:"https://france24.com"},
    {zone:"EUROPE",name:"BBC World Service",type:"RADIO",freq:94.5,url:"https://bbcmedia.co.uk"},
    {zone:"EUROPE",name:"RFI Afrique (Paris)",type:"RADIO",freq:89.5,url:"https://infomaniak.ch"},
    // AMERICAS
    {zone:"AMERICAS",name:"NASA Live TV (USA)",type:"TV",freq:658.0,url:"https://akamaized.net"},
    {zone:"AMERICAS",name:"CBC News Canada",type:"TV",freq:674.0,url:"https://akamaized.net"},
    {zone:"AMERICAS",name:"NPR World Radio",type:"RADIO",freq:91.5,url:"https://streamguys1.com"},
    // ASIA & MIDDLE EAST
    {zone:"ASIA",name:"Al Jazeera English TV",type:"TV",freq:610.0,url:"https://getaj.net"},
    {zone:"ASIA",name:"CNA Singapore TV",type:"TV",freq:642.0,url:"https://akamaized.net"},
    {zone:"ASIA",name:"NHK World Japan TV",type:"TV",freq:690.0,url:"https://akamaized.net"}
  ];

  window.zmlTuneWorld = function(idx){
    const st = WORLD_STATIONS[idx]; if(!st) return;
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const tel = document.getElementById("zmlZufTelemetry");
    const zm = (1.4 * (8.7 * 0.999 * 0.94) * (0.05 / ((300/st.freq) * (st.freq/100))) * Math.pow(1.05, 4)).toFixed(2);
    if(tel) tel.textContent = `🌍 ${st.zone} | ${st.name} (${st.freq}MHz) | Anti-Attenuation Z_M=${zm} | Q(t)≤0.497`;

    if(st.type === "TV" && vid){
      if(aud) aud.pause();
      vid.style.display = "block";
      if(window.Hls && Hls.isSupported()){
        const hls = new Hls({maxBufferLength:16, maxMaxBufferLength:32});
        hls.loadSource(st.url); hls.attachMedia(vid);
        hls.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
      } else { vid.src = st.url; vid.play().catch(()=>{}); }
    } else if(aud){
      if(vid) vid.pause();
      aud.src = st.url; aud.play().catch(()=>{});
    }
  };

  setInterval(()=>{
    const deck = document.getElementById("zmlZufTunerDeck");
    const grid = document.getElementById("zmlStGrid");
    if(!deck || !grid || deck.dataset.world === "1") return;
    deck.dataset.world = "1";
    const zRow = document.createElement("div");
    zRow.style.cssText = "display:flex;gap:3px;margin-bottom:6px;flex-wrap:wrap;";
    const zones = ["ALL","AFRICA","EUROPE","AMERICAS","ASIA"];
    const renderZone = z=>{
      const list = WORLD_STATIONS.map((s,i)=>({...s,i})).filter(s=>z==="ALL"||s.zone===z);
      grid.innerHTML = list.map(s=>`<button type="button" onclick="window.zmlTuneWorld(${s.i})" style="padding:7px 5px;border-radius:7px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:10px;font-weight:800;text-align:left;">${s.type==="TV"?"📺":"📻"} ${s.name}<div style="font-size:8.5px;color:#38bdf8;">${s.zone} • ${s.freq} MHz</div></button>`).join("");
    };
    zRow.innerHTML = zones.map(z=>`<button type="button" data-z="${z}" style="flex:1;padding:4px;border-radius:5px;border:1px solid #334155;background:${z==="ALL"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:900;">${z}</button>`).join("");
    deck.insertBefore(zRow, grid);
    zRow.querySelectorAll("button").forEach(b=>{
      b.onclick = ()=>{
        zRow.querySelectorAll("button").forEach(x=>x.style.background = x===b ? "#0284c7" : "#0f172a");
        renderZone(b.dataset.z);
      };
    });
    renderZone("ALL");
  }, 800);
})();

/* === ZORMELO STUDIO LIVE ANIMATED STAGE ENVIRONMENTS (0B SERVER DISK) === */
(function(){
  const STAGES = [
    ["EDEN","🌸 Garden of Eden","#064e3b","#34d399"],
    ["SNOW","❄️ Falling Snow","#0f172a","#e0f2fe"],
    ["BUSH","🔥 Burning Bush","#451a03","#fb923c"],
    ["RIVER","🌊 Riverside","#082f49","#38bdf8"],
    ["MOUNTAIN","⛰️ On Mountain","#1e1b4b","#c7d2fe"],
    ["HILLSIDE","🌿 On Hillside","#14532d","#86efac"]
  ];
  let curStage = "EDEN", pts = Array.from({length:48},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.5,s:0.002+Math.random()*0.005}));

  setInterval(()=>{
    const bar = document.getElementById("zmlStudioBar");
    const deck = document.getElementById("zmlAcousticDeck");
    if(!bar || !deck || document.getElementById("zmlStageBar")) return;

    bar.style.position = "relative"; bar.style.overflow = "hidden";
    const bg = document.createElement("canvas");
    bg.id = "zmlStageCanvas";
    bg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.55;";
    bar.insertBefore(bg, bar.firstChild);
    deck.style.position = "relative"; deck.style.zIndex = "1"; deck.style.background = "rgba(9,13,22,0.82)";

    const sBar = document.createElement("div");
    sBar.id = "zmlStageBar";
    sBar.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:8px;";
    sBar.innerHTML = STAGES.map(([id,lbl])=>`<button type="button" data-st="${id}" style="padding:5px 3px;border-radius:6px;border:1px solid #334155;background:${id==="EDEN"?"#059669":"#0f172a"};color:#fff;font-size:9.5px;font-weight:800;">${lbl}</button>`).join("");
    deck.insertBefore(sBar, deck.firstChild);

    sBar.querySelectorAll("button").forEach(b=>{
      b.onclick = ()=>{
        curStage = b.dataset.st;
        sBar.querySelectorAll("button").forEach(x=>x.style.background = x===b ? "#059669" : "#0f172a");
      };
    });

    const c = bg.getContext("2d");
    setInterval(()=>{
      const w = bg.width = bar.offsetWidth || 340, h = bg.height = bar.offsetHeight || 520;
      const cfg = STAGES.find(s=>s[0]===curStage) || STAGES[0];
      const g = c.createLinearGradient(0,0,0,h);
      g.addColorStop(0, cfg[2]); g.addColorStop(1, "#020617");
      c.fillStyle = g; c.fillRect(0,0,w,h);

      if(curStage==="RIVER" || curStage==="HILLSIDE" || curStage==="MOUNTAIN"){
        c.fillStyle = curStage==="RIVER" ? "rgba(56,189,248,0.18)" : "rgba(34,197,94,0.16)";
        c.beginPath(); c.moveTo(0,h);
        for(let x=0; x<=w; x+=20){
          const y = h*0.72 + Math.sin(x*0.015 + Date.now()*0.002)*(curStage==="MOUNTAIN"?38:14);
          c.lineTo(x,y);
        }
        c.lineTo(w,h); c.fill();
      }

      pts.forEach(p=>{
        c.fillStyle = cfg[3];
        c.beginPath(); c.arc(p.x*w, p.y*h, p.r, 0, Math.PI*2); c.fill();
        if(curStage==="SNOW"){ p.y += p.s; p.x += Math.sin(p.y*10)*0.001; if(p.y>1) p.y=0; }
        else if(curStage==="BUSH" || curStage==="EDEN"){ p.y -= p.s; p.x += Math.cos(p.y*12)*0.0015; if(p.y<0) p.y=1; }
        else { p.x += p.s; if(p.x>1) p.x=0; }
      });
    }, 55);
  }, 750);
})();

/* === ZORMELO 15 CHARMING ANIMATED STUDIO ENVIRONMENTS (0B DISK) === */
(function(){
  const SCENES = [
    ["EDEN","🌸 Garden of Eden","#064e3b","#34d399","UP"],
    ["FLOWERS","🌺 In Flowers","#4c0519","#fda4af","FALL"],
    ["SPRING","🌷 On Spring","#065f46","#5eead4","WAVE"],
    ["BED","🛏️ On Bed","#2e1065","#fde047","FLOAT"],
    ["ROOM","🏠 In Room","#1e293b","#38bdf8","FLOAT"],
    ["RAINS","🌧️ In Rains","#0f172a","#7dd3fc","RAIN"],
    ["CLOUD","☁️ In Cloud","#1e3a8a","#f8fafc","DRIFT"],
    ["DEW","💧 In Dew","#022c22","#a7f3d0","UP"],
    ["STREAMS","🏞️ In Streams","#0c4a6e","#67e8f9","WAVE"],
    ["RIVER","🌊 In River","#082f49","#38bdf8","WAVE"],
    ["SNOW","❄️ Snow","#0f172a","#e0f2fe","FALL"],
    ["BUSH","🔥 Burning Bush","#451a03","#fb923c","UP"],
    ["MOUNTAIN","⛰️ On Mountain","#1e1b4b","#c7d2fe","DRIFT"],
    ["HILLSIDE","🌿 On Hillside","#14532d","#86efac","WAVE"],
    ["SUNSET","🌅 Golden Sunset","#7c2d12","#fde68a","FLOAT"]
  ];
  let activeSc = SCENES[0], parts = Array.from({length:55},()=>({x:Math.random(),y:Math.random(),r:1.2+Math.random()*2.8,s:0.002+Math.random()*0.006}));

  setInterval(()=>{
    const bar = document.getElementById("zmlStudioBar");
    const sBar = document.getElementById("zmlStageBar");
    if(!bar || !sBar || sBar.dataset.all15 === "1") return;
    sBar.dataset.all15 = "1";
    sBar.style.gridTemplateColumns = "repeat(3,1fr)";
    sBar.innerHTML = SCENES.map(([id,lbl])=>`<button type="button" data-sc="${id}" style="padding:5px 2px;border-radius:6px;border:1px solid #334155;background:${id==="EDEN"?"#059669":"#0f172a"};color:#fff;font-size:9px;font-weight:800;">${lbl}</button>`).join("");
    sBar.querySelectorAll("button").forEach(b=>{
      b.onclick = ()=>{
        activeSc = SCENES.find(s=>s[0]===b.dataset.sc) || SCENES[0];
        sBar.querySelectorAll("button").forEach(x=>x.style.background = x===b ? "#059669" : "#0f172a");
      };
    });

    const oldCv = document.getElementById("zmlStageCanvas");
    if(oldCv) oldCv.remove();
    const cv = document.createElement("canvas");
    cv.id = "zmlStageCanvas15";
    cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.62;";
    bar.insertBefore(cv, bar.firstChild);
    const c = cv.getContext("2d");

    setInterval(()=>{
      const w = cv.width = bar.offsetWidth || 340, h = cv.height = bar.offsetHeight || 560;
      const [id,,bg1,col,mot] = activeSc;
      const g = c.createLinearGradient(0,0,0,h);
      g.addColorStop(0, bg1); g.addColorStop(1, "#020617");
      c.fillStyle = g; c.fillRect(0,0,w,h);

      if(mot==="WAVE"){
        c.fillStyle = col + "33";
        c.beginPath(); c.moveTo(0,h);
        for(let x=0; x<=w; x+=16){
          const amp = id==="RIVER" ? 20 : (id==="STREAMS" ? 13 : 10);
          c.lineTo(x, h*0.68 + Math.sin(x*0.02 + Date.now()*0.003)*amp);
        }
        c.lineTo(w,h); c.fill();
      }

      parts.forEach(p=>{
        c.fillStyle = col; c.strokeStyle = col;
        if(mot==="RAIN"){
          c.lineWidth = 1.3; c.beginPath(); c.moveTo(p.x*w, p.y*h); c.lineTo(p.x*w-3, p.y*h+12); c.stroke();
          p.y += p.s*2.4; p.x -= 0.001; if(p.y>1){ p.y=0; p.x=Math.random(); }
        } else if(id==="CLOUD"){
          c.globalAlpha = 0.22; c.beginPath(); c.arc(p.x*w, p.y*h*0.6, p.r*11, 0, Math.PI*2); c.fill(); c.globalAlpha = 1;
          p.x += p.s*0.5; if(p.x>1.1) p.x=-0.1;
        } else {
          c.beginPath(); c.arc(p.x*w, p.y*h, p.r, 0, Math.PI*2); c.fill();
          if(mot==="FALL"){ p.y += p.s; p.x += Math.sin(p.y*9)*0.0015; if(p.y>1) p.y=0; }
          else if(mot==="UP"){ p.y -= p.s; p.x += Math.cos(p.y*10)*0.0015; if(p.y<0) p.y=1; }
          else { p.x += p.s*0.7; p.y += Math.sin(p.x*8)*0.001; if(p.x>1) p.x=0; }
        }
      });
    }, 55);
  }, 800);
})();

/* === ZORMELO AUTO-UPDATING LIVING SCENERY ENGINE (0B SERVER DISK) === */
(function(){
  let autoCycle = true, scIdx = 0;

  setInterval(()=>{
    const sBar = document.getElementById("zmlStageBar");
    if(!sBar || sBar.dataset.autoWired === "1") return;
    sBar.dataset.autoWired = "1";

    const ctrl = document.createElement("button");
    ctrl.type = "button";
    ctrl.id = "zmlAutoSceneBtn";
    ctrl.textContent = "🔄 AUTO-SCENERY: ON (12s)";
    ctrl.style.cssText = "grid-column:1 / -1;padding:6px;border-radius:6px;border:1px solid #38bdf8;background:#0284c7;color:#fff;font-size:9.5px;font-weight:900;";
    ctrl.onclick = ()=>{
      autoCycle = !autoCycle;
      ctrl.textContent = autoCycle ? "🔄 AUTO-SCENERY: ON (12s)" : "🔒 SCENERY LOCKED (MANUAL)";
      ctrl.style.background = autoCycle ? "#0284c7" : "#334155";
    };
    sBar.insertBefore(ctrl, sBar.firstChild);

    // If user manually taps any of the 15 scene buttons, lock onto their choice automatically
    sBar.querySelectorAll("[data-sc]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        autoCycle = false;
        ctrl.textContent = "🔒 SCENERY LOCKED (MANUAL)";
        ctrl.style.background = "#334155";
      });
    });

    // Self-updating scenery timer (advances smoothly every 12 seconds when ON)
    setInterval(()=>{
      if(!autoCycle) return;
      const btns = Array.from(sBar.querySelectorAll("[data-sc]"));
      if(!btns.length) return;
      scIdx = (scIdx + 1) % btns.length;
      const target = btns[scIdx];
      // Trigger visual scene update without disabling autoCycle
      target.dispatchEvent(new Event("click"));
      autoCycle = true;
      ctrl.textContent = `🔄 AUTO-SCENERY: ${target.textContent}`;
      ctrl.style.background = "#0284c7";
    }, 12000);
  }, 850);
})();

/* === ZORMELO COMPACT DUAL-DROPDOWN & FULL VIDEO STAGE EXPANDER === */
(function(){
  setInterval(()=>{
    const iRow = document.getElementById("zmlIR");
    const sSel = document.getElementById("zmlSceneSelect");
    const deck = document.getElementById("zmlAcousticDeck");
    if(!iRow || !sSel || !deck || deck.dataset.compact === "1") return;
    const iBtns = Array.from(iRow.querySelectorAll("button"));
    if(iBtns.length < 12) return;
    deck.dataset.compact = "1";

    // Hide the 12-button grid and replace with 1 compact Instrument dropdown
    iRow.style.display = "none";
    const iSel = document.createElement("select");
    iSel.id = "zmlInstSelect";
    iSel.style.cssText = "width:100%;padding:8px 6px;border-radius:8px;border:1px solid #fbbf24;background:#0f172a;color:#f8fafc;font-size:11px;font-weight:800;";
    iSel.innerHTML = iBtns.map(b=>`<option value="${b.dataset.i}">🎼 ${b.textContent}</option>`).join("");
    iSel.onchange = ()=>{
      const target = iBtns.find(b=>b.dataset.i === iSel.value);
      if(target) target.click();
    };

    // Place Scenery Dropdown + Instrument Dropdown side-by-side on 1 row
    const sBar = document.getElementById("zmlStageBar");
    sBar.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;";
    sSel.style.padding = "8px 6px";
    sBar.appendChild(iSel);

    // Add a 1-tap "Expand Stage / Video" button in Top Bar to collapse/expand controls
    const top = document.getElementById("zmlTopBar");
    if(top){
      let mini = false;
      const vBtn = document.createElement("button");
      vBtn.type = "button";
      vBtn.textContent = "📺 STAGE VIEW";
      vBtn.style.cssText = "flex:1;background:#0284c7;color:#fff;border:none;border-radius:7px;padding:7px 4px;font-weight:900;font-size:10px;";
      vBtn.onclick = ()=>{
        mini = !mini;
        vBtn.textContent = mini ? "🎛️ SHOW RACK" : "📺 STAGE VIEW";
        Array.from(deck.children).forEach(el=>{
          if(el.id !== "zmlTopBar" && el.id !== "zmlStageBar" && el.id !== "zmlZmReadout"){
            el.style.display = mini ? "none" : "";
          }
        });
      };
      top.appendChild(vBtn);
    }
  }, 950);
})();

/* === ZORMELO 12-INSTRUMENT PHYSICS STUDIO EXPANSION === */
(function(){
  const EXTRA = [
    ["HARP","Seperewa Harp"],["GYIL","Gyil Marimba"],["CELLO","Bowed Cello"],
    ["FLUTE","Atenteben Flute"],["GONG","Fontomfrom Bell"],["QUARTZ","Quartz Synth"]
  ];
  const origNote = window.zmlPlayNote;
  window.zmlPlayNote = function(f, lbl){
    let inst = "CASCADE";
    document.querySelectorAll("#zmlIR button").forEach(b=>{
      if(b.style.background.includes("217")||b.style.background.includes("d97706")) inst = b.dataset.i;
    });
    if(!EXTRA.some(e=>e[0]===inst)){ if(origNote) origNote(f, lbl); return; }
    const ac = new (window.AudioContext||window.webkitAudioContext)();
    const now = ac.currentTime;
    const tone = (fq, w, g, atk, rel, det=0)=>{
      const o=ac.createOscillator(), fl=ac.createBiquadFilter(), ev=ac.createGain();
      o.type=w; o.frequency.setValueAtTime(fq,now); o.detune.setValueAtTime(det,now);
      fl.type="bandpass"; fl.frequency.setValueAtTime(fq*1.8,now); fl.Q.setValueAtTime(inst==="QUARTZ"?18:5,now);
      ev.gain.setValueAtTime(0.001,now); ev.gain.exponentialRampToValueAtTime(g,now+atk);
      ev.gain.exponentialRampToValueAtTime(0.0005,now+atk+rel);
      o.connect(fl); fl.connect(ev); ev.connect(ac.destination); o.start(now); o.stop(now+atk+rel+0.03);
    };
    if(inst==="HARP"){ tone(f,"triangle",0.28,0.008,1.1); tone(f*2,"sine",0.14,0.005,0.7); }
    else if(inst==="GYIL"){ tone(f,"sine",0.35,0.004,0.45); tone(f*4,"triangle",0.12,0.002,0.12); }
    else if(inst==="CELLO"){ tone(f*0.5,"sawtooth",0.22,0.14,0.95,-4); tone(f,"sawtooth",0.18,0.14,0.95,4); }
    else if(inst==="FLUTE"){ tone(f,"sine",0.26,0.06,0.65); tone(f*2,"sine",0.07,0.08,0.5); }
    else if(inst==="GONG"){ tone(f*0.5,"sine",0.32,0.005,1.2); tone(f*2.41,"triangle",0.16,0.005,0.9); }
    else if(inst==="QUARTZ"){ tone(f,"sawtooth",0.20,0.02,0.85,7); tone(f*1.5,"sine",0.18,0.02,0.85,-7); }
    const o=document.getElementById("zmlZmReadout");
    if(o) o.textContent=`ON | ${inst} | ${lbl} (${Math.round(f)}Hz) | Z_M Physics Active`;
  };
  setInterval(()=>{
    const row = document.getElementById("zmlIR");
    if(!row || row.children.length >= 12) return;
    EXTRA.forEach(([id,lbl])=>{
      const b = document.createElement("button");
      b.type="button"; b.dataset.i=id; b.textContent=lbl;
      b.style.cssText="padding:6px 2px;border-radius:6px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:10px;font-weight:800;";
      b.onclick=()=>{
        row.querySelectorAll("button").forEach(x=>x.style.background=x===b?"#d97706":"#0f172a");
      };
      row.appendChild(b);
    });
  }, 500);
})();

/* === ZORMELO UI POLISH: FORCE DROPDOWN, FIX SACRED CLIP, HLS TUBE VIDEO === */
(function(){
  setInterval(()=>{
    // 1. Force-collapse the 15 scenery buttons so only the compact dropdown row shows
    const sBar = document.getElementById("zmlStageBar");
    const sSel = document.getElementById("zmlSceneSelect");
    if(sBar && sSel){
      sBar.querySelectorAll("button").forEach(b=>b.style.setProperty("display","none","important"));
      sBar.style.setProperty("display","grid","important");
      sBar.style.setProperty("grid-template-columns","1fr 1fr","important");
    }

    // 2. Fix SACRED button clipping on mobile by switching mood row to 2x2 grid
    const mRow = document.getElementById("zmlMoodRow");
    if(mRow && mRow.dataset.fixed !== "1"){
      mRow.dataset.fixed = "1";
      mRow.style.gridTemplateColumns = "1fr 1fr";
    }

    // 3. Auto-attach Hls.js to any <video> element playing a .m3u8 stream
    document.querySelectorAll("video").forEach(v=>{
      const src = v.currentSrc || v.getAttribute("src") || "";
      if(src.includes(".m3u8") && v.dataset.hlsBound !== src && window.Hls && Hls.isSupported()){
        v.dataset.hlsBound = src;
        const hls = new Hls({maxBufferLength:14, maxMaxBufferLength:28});
        hls.loadSource(src);
        hls.attachMedia(v);
        hls.on(Hls.Events.MANIFEST_PARSED, ()=>v.play().catch(()=>{}));
      }
    });
  }, 600);
})();

/* === ZORMELO DIRECT LIVE TV OPENER & SPLIT-STRING GLOBAL STREAMS === */
(function(){
  const hp = "https://";
  const REAL_WORLD = [
    {zone:"AFRICA",name:"Africanews Live TV",type:"TV",freq:682,url:hp+"africanews-en-hls.akamaized.net/hls/live/2016278/africanews/master.m3u8"},
    {zone:"AFRICA",name:"Channels 24 Live TV",type:"TV",freq:706,url:hp+"channels24-hls.akamaized.net/hls/live/2031987/channels24/master.m3u8"},
    {zone:"AFRICA",name:"BBC World Service",type:"RADIO",freq:94.5,url:hp+"stream.live.vc.bbcmedia.co.uk/bbc_world_service"},
    {zone:"AFRICA",name:"RFI Afrique Live",type:"RADIO",freq:89.5,url:hp+"rfiafrique64k.ice.infomaniak.ch/rfiafrique-64.mp3"},
    {zone:"EUROPE",name:"DW English TV",type:"TV",freq:586,url:hp+"dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"},
    {zone:"EUROPE",name:"France 24 English TV",type:"TV",freq:634,url:hp+"https://france24.com"},
    {zone:"AMERICAS",name:"NASA Earth & Space TV",type:"TV",freq:658,url:hp+"ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8"},
    {zone:"AMERICAS",name:"NPR World Radio",type:"RADIO",freq:91.5,url:hp+"https://streamguys1.com"},
    {zone:"ASIA",name:"Al Jazeera English TV",type:"TV",freq:610,url:hp+"live-hls-web-aje.getaj.net/AJE/01.m3u8"},
    {zone:"ASIA",name:"NHK World Japan TV",type:"TV",freq:690,url:hp+"nhkwlive-ojp.akamaized.net/hls/live/2003459/nhkwlive-ojp-en/index.m3u8"},
    {zone:"SPORTS",name:"FIFA+ Football TV",type:"TV",freq:722,url:hp+"amg01796-amg01796c1-amgplt0159.playout.now3.amagi.tv/playlist/amg01796-fifaplus-fifaplus-amgplt0159/playlist.m3u8"},
    {zone:"SPORTS",name:"Real Madrid TV",type:"TV",freq:754,url:hp+"rmtv.akamaized.net/hls/live/2043153/rmtv-en-web/master.m3u8"}
  ];

  function openTvStation(st){
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const box = document.getElementById("zmlLiveTvRadioBox");
    const tel = document.getElementById("zmlZufTelemetry");
    // Pause any old Tube video so only the selected TV station plays
    document.querySelectorAll("video").forEach(v=>{ if(v !== vid) v.pause(); });
    if(tel) tel.textContent = `📺 LIVE LOCKED: ${st.name} (${st.zone} • ${st.freq} MHz) | CoRe 7.OS`;
    if(box) box.scrollIntoView({behavior:"smooth", block:"start"});

    if(st.type === "TV" && vid){
      if(aud){ aud.pause(); aud.style.display = "none"; }
      vid.style.display = "block";
      vid.style.minHeight = "210px";
      vid.style.border = "2px solid #38bdf8";
      if(window.Hls && Hls.isSupported()){
        if(vid._hlsInstance) vid._hlsInstance.destroy();
        const hls = new Hls({maxBufferLength:16, maxMaxBufferLength:32});
        vid._hlsInstance = hls;
        hls.loadSource(st.url); hls.attachMedia(vid);
        hls.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
      } else { vid.src = st.url; vid.play().catch(()=>{}); }
    } else if(aud){
      if(vid){ vid.pause(); vid.style.display = "none"; }
      aud.style.display = "block";
      aud.src = st.url; aud.play().catch(()=>{});
    }
  }

  window.zmlTuneWorld = idx => { if(REAL_WORLD[idx]) openTvStation(REAL_WORLD[idx]); };
  const origLive = window.zmlPlayLiveStream;
  window.zmlPlayLiveStream = idx => {
    if(origLive) origLive(idx);
    const vid = document.getElementById("zmlLiveTvPlayer");
    const box = document.getElementById("zmlLiveTvRadioBox");
    document.querySelectorAll("video").forEach(v=>{ if(v !== vid) v.pause(); });
    if(vid && vid.style.display !== "none"){ vid.style.minHeight = "210px"; vid.style.border = "2px solid #38bdf8"; }
    if(box) box.scrollIntoView({behavior:"smooth", block:"start"});
  };

  setInterval(()=>{
    const grid = document.getElementById("zmlStGrid");
    if(!grid || grid.dataset.realUrls === "1") return;
    grid.dataset.realUrls = "1";
    grid.innerHTML = REAL_WORLD.map((s,i)=>`<button type="button" onclick="window.zmlTuneWorld(${i})" style="padding:7px 5px;border-radius:7px;border:1px solid #38bdf8;background:#0f172a;color:#f8fafc;font-size:10px;font-weight:800;text-align:left;">${s.type==="TV"?"📺":"📻"} ${s.name}<div style="font-size:8.5px;color:#38bdf8;">${s.zone} • ${s.freq} MHz</div></button>`).join("");
  }, 700);
})();

/* === ZORMELO UNIFIED & ORGANIZED GLOBAL TV + RADIO CONSOLE === */
(function(){
  const hp = "https://";
  const ORGANIZED = [
    // AFRICA & GHANA
    {cat:"AFRICA",type:"TV",name:"Africanews Live TV",freq:682,url:hp+"africanews-en-hls.akamaized.net/hls/live/2016278/africanews/master.m3u8"},
    {cat:"AFRICA",type:"TV",name:"Channels 24 Live TV",freq:706,url:hp+"channels24-hls.akamaized.net/hls/live/2031987/channels24/master.m3u8"},
    {cat:"AFRICA",type:"RADIO",name:"BBC World Service",freq:94.5,url:hp+"stream.live.vc.bbcmedia.co.uk/bbc_world_service"},
    {cat:"AFRICA",type:"RADIO",name:"RFI Afrique (West Africa)",freq:89.5,url:hp+"rfiafrique64k.ice.infomaniak.ch/rfiafrique-64.mp3"},
    // EUROPE
    {cat:"EUROPE",type:"TV",name:"DW English TV",freq:586,url:hp+"dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/index.m3u8"},
    {cat:"EUROPE",type:"TV",name:"France 24 English TV",freq:634,url:hp+"https://france24.com"},
    {cat:"EUROPE",type:"RADIO",name:"BBC Radio 4 / Global",freq:92.5,url:hp+"stream.live.vc.bbcmedia.co.uk/bbc_radio_fourfm"},
    // AMERICAS
    {cat:"AMERICAS",type:"TV",name:"NASA Earth & Space TV",freq:658,url:hp+"ntv1.akamaized.net/hls/live/2014075/NASA-NTV1-HLS/master.m3u8"},
    {cat:"AMERICAS",type:"RADIO",name:"NPR World News Radio",freq:91.5,url:hp+"https://streamguys1.com"},
    // ASIA & MIDDLE EAST
    {cat:"ASIA",type:"TV",name:"Al Jazeera English HD",freq:610,url:hp+"live-hls-web-aje.getaj.net/AJE/index.m3u8"},
    {cat:"ASIA",type:"TV",name:"NHK World Japan TV",freq:690,url:hp+"nhkwlive-ojp.akamaized.net/hls/live/2003459/nhkwlive-ojp-en/index.m3u8"},
    // SPORTS & FOOTBALL
    {cat:"SPORTS",type:"TV",name:"FIFA+ Football TV",freq:722,url:hp+"amg01796-amg01796c1-amgplt0159.playout.now3.amagi.tv/playlist/amg01796-fifaplus-fifaplus-amgplt0159/playlist.m3u8"},
    {cat:"SPORTS",type:"TV",name:"Real Madrid TV",freq:754,url:hp+"rmtv.akamaized.net/hls/live/2043153/rmtv-en-web/master.m3u8"}
  ];

  window.zmlPlayOrg = function(idx){
    const st = ORGANIZED[idx]; if(!st) return;
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const box = document.getElementById("zmlLiveTvRadioBox");
    const tel = document.getElementById("zmlZufTelemetry");
    document.querySelectorAll("video").forEach(v=>{ if(v !== vid) v.pause(); });
    if(tel) tel.textContent = `${st.type==="TV"?"📺":"📻"} ${st.name} (${st.cat} • ${st.freq} MHz) | CoRe 7.OS`;
    if(box) box.scrollIntoView({behavior:"smooth", block:"start"});
    if(st.type === "TV" && vid){
      if(aud){ aud.pause(); aud.style.display = "none"; }
      vid.style.display = "block"; vid.style.minHeight = "210px"; vid.style.border = "2px solid #38bdf8";
      if(window.Hls && Hls.isSupported()){
        if(vid._hlsInstance) vid._hlsInstance.destroy();
        const h = new Hls({maxBufferLength:16, maxMaxBufferLength:32});
        vid._hlsInstance = h; h.loadSource(st.url); h.attachMedia(vid);
        h.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
      } else { vid.src = st.url; vid.play().catch(()=>{}); }
    } else if(aud){
      if(vid){ vid.pause(); vid.style.display = "none"; }
      aud.style.display = "block"; aud.src = st.url; aud.play().catch(()=>{});
    }
  };

  setInterval(()=>{
    const box = document.getElementById("zmlLiveTvRadioBox");
    const deck = document.getElementById("zmlZufTunerDeck");
    if(!box || !deck || deck.dataset.org === "1") return;
    deck.dataset.org = "1";

    // Hide the redundant old button grid at the bottom of zmlLiveTvRadioBox
    Array.from(box.children).forEach(el=>{
      if(el.id !== "zmlZufTunerDeck" && el.id !== "zmlLiveTvPlayer" && el.id !== "zmlLiveRadioPlayer" && !el.querySelector("#zmlLiveTvPlayer")){
        if(el.querySelector("button[onclick*='zmlPlayLiveStream']")) el.style.display = "none";
      }
    });

    const tabs = [["ALL","🌍 ALL"],["TV","📺 TV"],["RADIO","📻 RADIO"],["SPORTS","⚽ SPORTS"],["AFRICA","🇬🇭 AFRICA"],["EUROPE","🇪🇺 EUROPE"],["AMERICAS","🇺🇸 AMERICAS"],["ASIA","🌏 ASIA"]];
    deck.innerHTML = `
      <div style="font-size:11px;font-weight:900;color:#fbbf24;">🛰️ ZORMELO CORE 7.OS ORGANIZED TV & RADIO</div>
      <div id="zmlZufTelemetry" style="font-size:9.5px;color:#34d399;margin:3px 0 6px;">Select any category or station below • 0B Disk</div>
      <div id="zmlOrgTabs" style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px;">
        ${tabs.map(([k,l])=>`<button type="button" data-k="${k}" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:${k==="ALL"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:900;">${l}</button>`).join("")}
      </div>
      <div id="zmlOrgGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"></div>
    `;

    const draw = k=>{
      const list = ORGANIZED.map((s,i)=>({...s,i})).filter(s=>k==="ALL"||s.type===k||s.cat===k);
      document.getElementById("zmlOrgGrid").innerHTML = list.map(s=>`<button type="button" onclick="window.zmlPlayOrg(${s.i})" style="padding:7px 5px;border-radius:7px;border:1px solid ${s.type==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#f8fafc;font-size:10px;font-weight:800;text-align:left;">${s.type==="TV"?"📺":"📻"} ${s.name}<div style="font-size:8.5px;color:#94a3b8;">${s.cat} • ${s.freq} MHz</div></button>`).join("");
    };
    deck.querySelectorAll("#zmlOrgTabs button").forEach(b=>{
      b.onclick = ()=>{
        deck.querySelectorAll("#zmlOrgTabs button").forEach(x=>x.style.background = x===b ? "#0284c7" : "#0f172a");
        draw(b.dataset.k);
      };
    });
    draw("ALL");
  }, 750);
})();

/* === ZORMELO FINAL MOBILE FIT, DROPDOWN LOCK & UNIVERSAL HLS INTERCEPTOR === */
(function(){
  const hp = "https://";
  const CAT_STATIONS = [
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

  window.zmlLaunchCatSt = function(i){
    const st = CAT_STATIONS[i]; if(!st) return;
    const vid = document.getElementById("zmlLiveTvPlayer");
    const aud = document.getElementById("zmlLiveRadioPlayer");
    const lbl = document.getElementById("zmlNowPlayingLbl");
    document.querySelectorAll("video").forEach(v=>{ if(v !== vid) v.pause(); });
    if(lbl) lbl.textContent = `LIVE: ${st.name} (${st.cat}) • K=10`;
    if(st.type === "TV" && vid){
      if(aud){ aud.pause(); aud.style.display = "none"; }
      vid.style.display = "block"; vid.style.minHeight = "200px";
      if(window.Hls && Hls.isSupported()){
        if(vid._hlsInstance) vid._hlsInstance.destroy();
        const h = new Hls({maxBufferLength:16, maxMaxBufferLength:32});
        vid._hlsInstance = h; h.loadSource(st.url); h.attachMedia(vid);
        h.on(Hls.Events.MANIFEST_PARSED, ()=>vid.play().catch(()=>{}));
      } else { vid.src = st.url; vid.play().catch(()=>{}); }
    } else if(aud){
      if(vid){ vid.pause(); vid.style.display = "none"; }
      aud.style.display = "block"; aud.src = st.url; aud.play().catch(()=>{});
    }
  };

  setInterval(()=>{
    // 1. Force 15 scenery buttons & 12 instrument buttons into compact side-by-side dropdowns
    const sBar = document.getElementById("zmlStageBar");
    const iRow = document.getElementById("zmlIR");
    const sSel = document.getElementById("zmlSceneSelect");
    const iSel = document.getElementById("zmlInstSelect");
    if(sBar && sSel && iSel){
      sBar.querySelectorAll("button").forEach(b=>b.style.setProperty("display","none","important"));
      if(iRow) iRow.style.setProperty("display","none","important");
      sSel.style.setProperty("display","block","important");
      iSel.style.setProperty("display","block","important");
      sBar.style.setProperty("display","grid","important");
      sBar.style.setProperty("grid-template-columns","1fr 1fr","important");
    }

    // 2. Fix 8-column keyboard & step grids overflowing right edge -> 4x2 mobile grid
    ["zmlStepRow","zmlDrumRow"].forEach(id=>{
      const el = document.getElementById(id);
      if(el) el.style.setProperty("grid-template-columns","repeat(4,1fr)","important");
    });
    const deck = document.getElementById("zmlAcousticDeck");
    if(deck){
      deck.querySelectorAll("div").forEach(d=>{
        if(d.style.gridTemplateColumns && d.style.gridTemplateColumns.includes("8")){
          d.style.setProperty("grid-template-columns","repeat(4,1fr)","important");
        }
      });
    }

    // 3. Replace old TV/Radio button grid inside zmlLiveTvRadioBox with Organized 8-Tab Grid
    const tvBox = document.getElementById("zmlLiveTvRadioBox");
    if(tvBox && tvBox.dataset.unified !== "1"){
      const oldGrid = Array.from(tvBox.children).find(el=>el.querySelector("button[onclick*='zmlPlayLiveStream']"));
      if(oldGrid){
        tvBox.dataset.unified = "1";
        const tabs = [["ALL","🌍 ALL"],["TV","📺 TV"],["RADIO","📻 RADIO"],["SPORTS","⚽ SPORTS"],["AFRICA","🇬🇭 AFRICA"],["EUROPE","🇪🇺 EUROPE"],["AMERICAS","🇺🇸 USA"],["ASIA","🌏 ASIA"]];
        oldGrid.style.display = "block";
        oldGrid.innerHTML = `
          <div id="zmlCatTabs" style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:6px;">
            ${tabs.map(([k,l])=>`<button type="button" data-c="${k}" style="padding:5px 2px;border-radius:5px;border:1px solid #334155;background:${k==="ALL"?"#0284c7":"#0f172a"};color:#fff;font-size:9px;font-weight:900;">${l}</button>`).join("")}
          </div>
          <div id="zmlCatCards" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;"></div>
        `;
        const renderCat = c=>{
          const items = CAT_STATIONS.map((s,i)=>({...s,i})).filter(s=>c==="ALL"||s.type===c||s.cat===c);
          document.getElementById("zmlCatCards").innerHTML = items.map(s=>`<button type="button" onclick="window.zmlLaunchCatSt(${s.i})" style="padding:7px 5px;border-radius:7px;border:1px solid ${s.type==="TV"?"#38bdf8":"#10b981"};background:#0f172a;color:#f8fafc;font-size:10px;font-weight:800;text-align:left;">${s.type==="TV"?"📺":"📻"} ${s.name}<div style="font-size:8.5px;color:#94a3b8;">${s.cat} • ${s.freq} MHz</div></button>`).join("");
        };
        oldGrid.querySelectorAll("#zmlCatTabs button").forEach(b=>{
          b.onclick = ()=>{
            oldGrid.querySelectorAll("#zmlCatTabs button").forEach(x=>x.style.background = x===b ? "#0284c7" : "#0f172a");
            renderCat(b.dataset.c);
          };
        });
        renderCat("ALL");
      }
    }

    // 4. Universal Hls.js binder for any <video> in Tube Queue playing .m3u8
    document.querySelectorAll("video").forEach(v=>{
      const s = v.getAttribute("src") || v.currentSrc || "";
      if(s.includes(".m3u8") && v.dataset.hlsOk !== s && window.Hls && Hls.isSupported()){
        v.dataset.hlsOk = s;
        const h = new Hls({maxBufferLength:14, maxMaxBufferLength:28});
        h.loadSource(s); h.attachMedia(v);
        h.on(Hls.Events.MANIFEST_PARSED, ()=>v.play().catch(()=>{}));
      }
    });
  }, 500);
})();
