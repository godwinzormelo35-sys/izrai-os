(function () {
  const QUALITIES = ['1080p HD', '480p SD', '1080p Full', '360p Lite'];
  let qIdx = 0;
  let isMuted = false;
  let activeFeed = 'FOR_YOU'; // FOR_YOU | TRENDING
  let currentIdx = 0;
  let camRecStream = null;
  let camRecorder = null;
  let camChunks = [];

  const streams = [
    {
      id: 301,
      feed: 'FOR_YOU',
      creator: '@creator_01',
      title: 'Zero-Disk Adaptive Video Stream • Live Stage',
      sub: 'Global Mesh • ISO/IEC 23008 & 639-1 CC',
      src: '',
      likes: 128,
      liked: false,
      comments: ['Smooth adaptive playback!']
    },
    {
      id: 302,
      feed: 'TRENDING',
      creator: '@science_stage',
      title: 'Real-Time Optical Telemetry & Edge Computing',
      sub: 'Trending Channel • 0B Disk RAM Stream',
      src: '',
      likes: 94,
      liked: false,
      comments: []
    }
  ];

  function getFilteredStreams() {
    if (activeFeed === 'TRENDING') {
      const list = streams.filter(s => s.feed === 'TRENDING');
      return list.length ? list : streams;
    }
    return streams;
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(Math.floor(sec % 60)).padStart(2, '0');
    return `${m}:${s}`;
  }

  window.stSwitchFeed = function (feed) {
    activeFeed = feed;
    currentIdx = 0;
    window.renderTalkConsole();
  };

  window.stToggleMute = function () {
    isMuted = !isMuted;
    const vid = document.getElementById('stStageVideo');
    if (vid) vid.muted = isMuted;
    const btn = document.getElementById('stMuteBtn');
    if (btn) btn.textContent = isMuted ? '🔇' : '🔊';
  };

  window.stCycleQuality = function () {
    qIdx = (qIdx + 1) % QUALITIES.length;
    const lbl = document.getElementById('stRailQual');
    if (lbl) lbl.textContent = QUALITIES[qIdx].split(' ')[0];
  };

  window.stSeekVideo = function (pct) {
    const vid = document.getElementById('stStageVideo');
    if (!vid || !isFinite(vid.duration) || vid.duration <= 0) return;
    vid.currentTime = (Number(pct) / 100) * vid.duration;
  };

  window.stVoteStage = function () {
    let list = getFilteredStreams(); if(!list.length) list = [{id:1,feed:activeFeed,creator:"@zormelo_live",title:"ZorMeLo CoRe7 Live Showcase",sub:"Accra, Ghana • 1080p HD • 0B Disk",src:"https://mux.dev",likes:70,liked:false,comments:[]},{id:2,feed:activeFeed,creator:"@accra_horizon",title:"Global Live Broadcast Stage",sub:"100×10 Tube Circle & 5-Calabash Ring",src:"https://france24.com",likes:42,liked:false,comments:[]},{id:3,feed:activeFeed,creator:"@zums_universe",title:"ZUMS Planetary Telemetry Feed",sub:"7(6.85+3.15)=70 • Z_uc=0.497",src:"https://apple.com",likes:35,liked:false,comments:[]}];
    const cur = list[currentIdx];
    if (!cur) return;
    cur.liked = !cur.liked;
    cur.likes += cur.liked ? 1 : -1;
    const lbl = document.getElementById('stRailVotes');
    if (lbl) lbl.textContent = String(cur.likes);
    const btn = document.getElementById('stLikeBtn');
    if (btn) btn.style.borderColor = cur.liked ? '#f43f5e' : '#334155';
  };

  window.stAddComment = function () {
    const list = getFilteredStreams();
    const cur = list[currentIdx];
    if (!cur) return;
    const txt = prompt(`Comment on ${cur.creator}'s stream:`);
    if (txt && txt.trim()) {
      cur.comments.push(`@viewer: ${txt.trim()}`);
      window.renderTalkConsole();
    }
  };

  window.stShareStream = function () {
    const list = getFilteredStreams();
    const cur = list[currentIdx];
    if (!cur) return;
    const msg = `${cur.creator}: ${cur.title} (ZorMeLo StreamTalk)`;
    if (navigator.share) {
      navigator.share({ title: 'ZorMeLo StreamTalk', text: msg }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(msg).catch(() => {});
      alert('Stream info copied!');
    }
  };

  window.stLoadVideo = function (file) {
    if (!file) {
      const url = prompt('Enter Video Stream URL (https://...mp4 / .webm):');
      if (!url || !url.trim()) return;
      const title = prompt('Enter Video Title:', 'Live Creator Stream') || 'Live Creator Stream';
      streams.unshift({
        id: Date.now(),
        feed: activeFeed,
        creator: '@creator',
        title: title.trim(),
        sub: 'Live Stream • 0B Disk RAM',
        src: url.trim(),
        likes: 1,
        liked: true,
        comments: []
      });
      currentIdx = 0;
      window.renderTalkConsole();
      return;
    }
    const url = URL.createObjectURL(file);
    streams.unshift({
      id: Date.now(),
      feed: activeFeed,
      creator: '@creator',
      title: file.name,
      sub: 'Uploaded Media • 0B Disk RAM',
      src: url,
      likes: 1,
      liked: true,
      comments: []
    });
    currentIdx = 0;
    window.renderTalkConsole();
  };

  window.stToggleQuickCam = async function () {
    const btn = document.getElementById('stQuickCamBtn');
    if (camRecorder && camRecorder.state === 'recording') {
      camRecorder.stop();
      return;
    }
    try {
      window.zmlCamFacing = window.zmlCamFacing || 'environment'; camRecStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: window.zmlCamFacing }, width: { ideal: 1920, min: 1280 }, height: { ideal: 1080, min: 720 }, frameRate: { ideal: 30, max: 60 } }, audio: { echoCancellation: true, noiseSuppression: true, sampleRate: 48000 } });
      camChunks = [];
      const hdMime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus') ? 'video/webm;codecs=vp9,opus' : 'video/webm'; camRecorder = new MediaRecorder(camRecStream, { mimeType: hdMime, videoBitsPerSecond: 6000000, audioBitsPerSecond: 128000 });
      camRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) camChunks.push(e.data); };
      camRecorder.onstop = () => {
        const blob = new Blob(camChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        if (camRecStream) camRecStream.getTracks().forEach(t => t.stop());
        streams.unshift({
          id: Date.now(),
          feed: activeFeed,
          creator: '@creator',
          title: `Live Clip (${new Date().toISOString().slice(11, 19)}Z)`,
          sub: 'Camera Capture • 0B Disk RAM',
          src: url,
          likes: 1,
          liked: true,
          comments: []
        });
        currentIdx = 0;
        window.renderTalkConsole();
      };
      camRecorder.start();
      if (btn) { btn.style.background = '#dc2626'; btn.innerHTML = '<span style="font-size:14px;">⏹️</span><span style="font-size:8.5px;font-weight:800;">Stop</span>'; }
    } catch (e) {
      alert('Camera access unavailable: ' + e.message);
    }
  };

  window.stNextStream = function () {
    const list = getFilteredStreams();
    if (!list.length) return;
    currentIdx = (currentIdx + 1) % list.length;
    window.renderTalkConsole();
  };

  window.stPrevStream = function () {
    const list = getFilteredStreams();
    if (!list.length) return;
    currentIdx = (currentIdx - 1 + list.length) % list.length;
    window.renderTalkConsole();
  };

  window.stSelectStream = function (idx) {
    currentIdx = idx;
    window.renderTalkConsole();
  };

  window.stDeleteStream = function (id) {
    const idx = streams.findIndex(x => x.id === id);
    if (idx !== -1) {
      streams.splice(idx, 1);
      const list = getFilteredStreams();
      if (currentIdx >= list.length) currentIdx = Math.max(0, list.length - 1);
      window.renderTalkConsole();
    }
  };

  function bindTimelineScrubber() {
    const vid = document.getElementById('stStageVideo');
    const bar = document.getElementById('stScrubberBar');
    const timeLbl = document.getElementById('stTimeCode');
    if (!vid || !bar || !timeLbl) return;

    const update = () => {
      const dur = vid.duration || 0;
      const cur = vid.currentTime || 0;
      bar.value = dur > 0 ? String((cur / dur) * 100) : '0';
      timeLbl.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    };
    vid.addEventListener('timeupdate', update);
    vid.addEventListener('loadedmetadata', update);
  }

  window.renderTalkConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    const list = getFilteredStreams();
    const cur = list[currentIdx] || { id: 0, feed: activeFeed, creator: '@creator', title: 'Standby Stage', sub: '0B Disk RAM', src: '', likes: 0, liked: false, comments: [] };

    scr.innerHTML = `
      <div id="zmlStreamTalkOfficial" style="max-width:100%;overflow-x:hidden;box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <style>
          #zmlStreamTalkOfficial .st-rail-btn {
            width: 44px !important;
            height: 44px !important;
            min-height: 44px !important;
            border-radius: 50% !important;
            padding: 0 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
          }
        </style>

        <!-- Full-Viewport Vertical Creator Stage -->
        <div id="stStageShell" style="position:relative;width:100%;height:calc(100dvh - 14px);min-height:300px;max-height:100dvh;box-sizing:border-box;background:radial-gradient(circle at 30% 20%,#0f2942 0%,#050914 80%);border-radius:16px;overflow:hidden;border:1px solid #1e293b;user-select:none;">

          <!-- Full-Fit Video Layer -->
          ${cur.src ? `
            <video id="stStageVideo" src="${cur.src}" playsinline loop autoplay ${isMuted ? 'muted' : ''}
              onclick="this.paused ? this.play() : this.pause()"
              ondblclick="window.stVoteStage()"
              style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#020617;"></video>
          ` : ''}

          <!-- Subtle Gradient Vignette -->
          <div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(2,6,23,0.78) 0%,rgba(2,6,23,0.0) 28%,rgba(2,6,23,0.12) 60%,rgba(2,6,23,0.95) 100%);"></div>

          <!-- Top Floating Bar with Standard Feed Switcher (For You | Trending) -->
          <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;gap:5px;z-index:4;">
            <div style="display:flex;align-items:center;background:rgba(15,23,42,0.82);backdrop-filter:blur(6px);padding:3px;border-radius:999px;border:1px solid rgba(56,189,248,0.35);">
              <button type="button" onclick="window.stSwitchFeed('FOR_YOU')"
                style="background:${activeFeed === 'FOR_YOU' ? '#0284c7' : 'transparent'};color:${activeFeed === 'FOR_YOU' ? '#fff' : '#94a3b8'};border:none;border-radius:999px;padding:4px 10px;min-height:24px;padding:3px 6px;font-size:9px;font-weight:800;white-space:nowrap;">
                🌐 For You
              </button>
              <button type="button" onclick="window.stSwitchFeed('TRENDING')"
                style="background:${activeFeed === 'TRENDING' ? '#10b981' : 'transparent'};color:${activeFeed === 'TRENDING' ? '#042f2e' : '#94a3b8'};border:none;border-radius:999px;padding:4px 10px;min-height:24px;padding:3px 6px;font-size:9px;font-weight:800;white-space:nowrap;">
                🔥 Trending
              </button>
            </div>

            <div style="display:flex;align-items:center;gap:5px;">
              <button id="stMuteBtn" type="button" onclick="window.stToggleMute()" style="background:rgba(15,23,42,0.82);color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:4px 6px;min-height:26px;font-size:10px;">${isMuted ? '🔇' : '🔊'}</button>
              <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:rgba(15,23,42,0.82);color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:4px 6px;min-height:26px;font-size:9px;font-weight:800;white-space:nowrap;">◀ Back</button>
            </div>
          </div>

          <!-- Center Hint (When No Video Loaded Yet) -->
          ${!cur.src ? `
            <div style="position:absolute;top:37%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;z-index:3;width:82%;">
              <div style="font-size:30px;margin-bottom:4px;">🎬</div>
              <div style="font-size:13px;font-weight:800;color:#e2e8f0;">${activeFeed === 'TRENDING' ? 'Trending Stream' : 'For You Stream'} (${currentIdx + 1}/${list.length})</div>
              <div style="font-size:10.5px;color:#94a3b8;margin-top:3px;">Swipe Up ⬆️ for Next • Tap 📁 File to upload • Tap ⏺️ Cam to record</div>
            </div>
          ` : ''}

          <!-- Standard Right Action Rail -->
          <div style="position:absolute;right:10px;bottom:112px;display:flex;flex-direction:column;align-items:center;gap:8px;z-index:4;">
            <button id="stLikeBtn" class="st-rail-btn" type="button" onclick="window.stVoteStage()" style="background:rgba(15,23,42,0.82);border:1px solid ${cur.liked ? '#f43f5e' : '#334155'};color:#f8fafc;">
              <span style="font-size:15px;line-height:1;">❤️</span>
              <span id="stRailVotes" style="font-size:9px;font-weight:800;margin-top:2px;">${cur.likes}</span>
            </button>

            <button class="st-rail-btn" type="button" onclick="window.stAddComment()" style="background:rgba(15,23,42,0.82);border:1px solid #334155;color:#f8fafc;">
              <span style="font-size:15px;line-height:1;">💬</span>
              <span style="font-size:9px;font-weight:800;margin-top:2px;">${cur.comments.length}</span>
            </button>

            <button class="st-rail-btn" type="button" onclick="window.stCycleQuality()" style="background:rgba(15,23,42,0.82);border:1px solid #334155;color:#38bdf8;">
              <span style="font-size:13px;line-height:1;">📶</span>
              <span id="stRailQual" style="font-size:8.5px;font-weight:800;margin-top:2px;">${QUALITIES[qIdx].split(' ')[0]}</span>
            </button>

            <label class="st-rail-btn" style="background:#0284c7;color:#ffffff;cursor:pointer;">
              <span style="font-size:15px;line-height:1;">📁</span>
              <span style="font-size:8.5px;font-weight:800;margin-top:1px;">File</span>
              <input type="file" accept="video/*" onchange="window.stLoadVideo(this.files[0])" style="display:none;">
            </label>

            <button id="stQuickCamBtn" class="st-rail-btn" type="button" onclick="window.stToggleQuickCam()" style="background:#10b981;border:none;color:#042f2e;font-weight:900;">
              <span style="font-size:14px;line-height:1;">⏺️</span>
              <span style="font-size:8.5px;font-weight:800;margin-top:1px;">Cam</span>
            </button>

            <button class="st-rail-btn" type="button" onclick="window.stShareStream()" style="background:rgba(15,23,42,0.82);border:1px solid #334155;color:#34d399;">
              <span style="font-size:14px;line-height:1;">📤</span>
              <span style="font-size:8.5px;font-weight:800;margin-top:1px;">Share</span>
            </button>

            <div style="display:flex;gap:4px;">
              <button type="button" onclick="window.stPrevStream()" style="background:rgba(15,23,42,0.82);border:1px solid #334155;color:#f8fafc;width:30px;height:30px;min-height:30px;border-radius:50%;font-size:11px;padding:0;">⬆️</button>
              <button type="button" onclick="window.stNextStream()" style="background:rgba(15,23,42,0.82);border:1px solid #334155;color:#f8fafc;width:30px;height:30px;min-height:30px;border-radius:50%;font-size:11px;padding:0;">⬇️</button>
            </div>
          </div>

          <!-- Bottom Caption, Video Timeline Scrubber & Tip Bar -->
          <div style="position:absolute;left:12px;right:62px;bottom:10px;z-index:4;">
            <div style="font-size:12.5px;font-weight:800;color:#ffffff;margin-bottom:2px;">${cur.creator} • ${cur.title}</div>
            <div style="font-size:10px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:5px;">${cur.sub}</div>

            ${cur.comments.length ? `
              <div style="background:rgba(15,23,42,0.82);border-left:2px solid #38bdf8;padding:3px 7px;border-radius:5px;font-size:10px;color:#e2e8f0;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                💬 ${cur.comments[cur.comments.length - 1]}
              </div>
            ` : ''}

            <!-- Interactive Video Timeline Scrubber -->
            <div style="display:flex;align-items:center;gap:6px;background:rgba(15,23,42,0.82);padding:4px 8px;border-radius:8px;border:1px solid #1e293b;margin-bottom:6px;">
              <input id="stScrubberBar" type="range" min="0" max="100" step="0.5" value="0" oninput="window.stSeekVideo(this.value)"
                style="flex:1;height:4px;accent-color:#10b981;cursor:pointer;">
              <span id="stTimeCode" style="font-size:9.5px;font-family:monospace;color:#38bdf8;font-weight:700;white-space:nowrap;">00:00 / 00:00</span>
            </div>

            <button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()"
              style="width:100%;background:linear-gradient(90deg,#059669,#0284c7);color:#ffffff;border:none;border-radius:9px;padding:7px 10px;min-height:32px;font-size:11px;font-weight:800;text-align:left;">
              💸 Tip Creator / PPV Pass (95% Host • From ₵2 / $0.20)
            </button>
          </div>
        </div>

        <!-- Compact Stream Playlist & Delete Strip Below Stage -->
        <div style="margin-top:8px;display:flex;flex-direction:column;gap:5px;">
          ${list.map((s, idx) => `
            <div style="background:#0f172a;border:1px solid ${idx === currentIdx ? '#10b981' : '#1e293b'};border-radius:9px;padding:7px 9px;display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div onclick="window.stSelectStream(${idx})" style="min-width:0;flex:1;cursor:pointer;">
                <div style="font-size:11.5px;font-weight:800;color:${idx === currentIdx ? '#34d399' : '#f8fafc'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${idx === currentIdx ? '▶️' : '🎬'} ${s.creator} • ${s.title}
                </div>
                <div style="font-size:9.5px;color:#94a3b8;">${s.sub} • ❤️ ${s.likes}</div>
              </div>
              <button type="button" onclick="window.stDeleteStream(${s.id})" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:7px;padding:4px 7px;min-height:28px;font-size:10px;font-weight:700;">🗑️</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindTimelineScrubber();

    const shell = document.getElementById('stStageShell');
    if (shell) {
      let startY = 0;
      shell.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) startY = e.touches[0].clientY;
      }, { passive: true });
      shell.addEventListener('touchend', e => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const diffY = startY - e.changedTouches[0].clientY;
        if (diffY > 45) window.stNextStream();
        else if (diffY < -45) window.stPrevStream();
      });
    }
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.talk = { title: '🎬 StreamTalk', html: '' };

  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'talk') window.renderTalkConsole();
    };
  }
})();



/* === STREAMER ENVIRONMENT, ARCHITECTURAL SCENERY & CUSTOM BACKDROP ENGINE === */
(function () {
  const SCENES = [
    { id: 'NONE', label: '✨ Clean', filter: 'none' },
    { id: 'EDEN', label: '🌺 Eden', filter: 'brightness(1.10) contrast(1.12) saturate(1.38)' },
    { id: 'JERUSALEM', label: '🌈 Temple', filter: 'brightness(1.08) contrast(1.14) saturate(1.28) sepia(0.16)' },
    { id: 'ROMAN', label: '🏛️ Roman', filter: 'brightness(1.06) contrast(1.16) saturate(1.15) sepia(0.22)' },
    { id: 'BACKYARD', label: '🏡 Patio', filter: 'brightness(1.04) contrast(1.10) saturate(1.24) sepia(0.12)' },
    { id: 'STREAM', label: '🌊 Stream', filter: 'brightness(1.04) contrast(1.12) saturate(1.25) hue-rotate(-8deg)' },
    { id: 'LAKE', label: '🏞️ Lake', filter: 'brightness(0.98) contrast(1.15) saturate(1.18) hue-rotate(-14deg)' },
    { id: 'WATERFALLS', label: '💦 Falls', filter: 'brightness(1.06) contrast(1.18) saturate(1.22)' },
    { id: 'SPRING', label: '🌸 Spring', filter: 'brightness(1.10) contrast(1.08) saturate(1.32) sepia(0.14)' },
    { id: 'RAIN', label: '🌧️ Rain', filter: 'brightness(0.86) contrast(1.25) saturate(0.85) hue-rotate(8deg)' },
    { id: 'SNOW', label: '❄️ Snow', filter: 'brightness(1.14) contrast(1.10) saturate(0.82)' },
    { id: 'SHADOWS', label: '🌑 Shadows', filter: 'brightness(0.78) contrast(1.55) saturate(0.75)' },
    { id: 'NIGHT70', label: '🌙 Night70', filter: 'brightness(1.75) contrast(1.58) sepia(1) hue-rotate(85deg) saturate(2.6)' },
    { id: 'SUNSET', label: '🌅 Sunset', filter: 'brightness(1.08) contrast(1.18) saturate(1.42) sepia(0.26) hue-rotate(-12deg)' },
    { id: 'AURORA', label: '🌌 Aurora', filter: 'brightness(0.92) contrast(1.25) saturate(1.30) hue-rotate(22deg)' },
    { id: 'CAMPFIRE', label: '🔥 Embers', filter: 'brightness(1.02) contrast(1.22) saturate(1.35) sepia(0.22)' },
    { id: 'OCEAN', label: '🏖️ Ocean', filter: 'brightness(1.05) contrast(1.14) saturate(1.28) hue-rotate(-10deg)' },
    { id: 'NEON', label: '🪩 Neon', filter: 'brightness(1.02) contrast(1.32) saturate(1.55) hue-rotate(18deg)' },
    { id: 'CUSTOM', label: '🖼️ Custom', filter: 'brightness(1.04) contrast(1.08)' }
  ];

  let sceneIdx = 0;
  let sceneDrawerOpen = false;
  let customBgUrl = '';
  let fxAnim = null;
  let particles = [];

  function initParticles(sceneId, w, h) {
    particles = [];
    const count = (sceneId === 'RAIN' || sceneId === 'WATERFALLS') ? 85 : 55;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 3.8 + 1.4,
        vx: sceneId === 'RAIN' ? -1.5 : (sceneId === 'STREAM' ? 2.2 : (Math.random() - 0.5) * 1.1),
        vy: sceneId === 'WATERFALLS' ? (Math.random() * 7 + 6) :
            sceneId === 'RAIN' ? (Math.random() * 6 + 5) :
            sceneId === 'CAMPFIRE' ? -(Math.random() * 2.2 + 0.9) :
            (sceneId === 'SNOW' || sceneId === 'EDEN') ? (Math.random() * 1.3 + 0.5) : (Math.random() * 0.8 + 0.3),
        phase: Math.random() * Math.PI * 2,
        isFlower: i % 3 === 0
      });
    }
  }

  function drawRainbowArc(ctx, w, h, alpha) {
    const cols = ['239,68,68','245,158,11','234,179,8','16,185,129','59,130,246','168,85,247'];
    cols.forEach((rgb, i) => {
      ctx.strokeStyle = `rgba(${rgb},${alpha})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.36, w * 0.48 - i * 6, Math.PI, 0);
      ctx.stroke();
    });
  }

  function startSceneCanvas() {
    if (fxAnim) cancelAnimationFrame(fxAnim);
    const canvas = document.getElementById('stFxCanvas');
    const vid = document.getElementById('stStageVideo');
    const shell = document.getElementById('stStageShell');
    const scene = SCENES[sceneIdx];

    if (vid) vid.style.filter = scene.filter;
    if (shell) {
      if (scene.id === 'CUSTOM' && customBgUrl) {
        shell.style.backgroundImage = `url("${customBgUrl}")`;
        shell.style.backgroundSize = 'cover';
        shell.style.backgroundPosition = 'center';
      } else {
        shell.style.backgroundImage = 'none';
      }
    }

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (scene.id === 'NONE') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    initParticles(scene.id, canvas.width, canvas.height);
    let tick = 0;

    function renderLoop() {
      if (!document.getElementById('stFxCanvas')) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      tick += 0.04;

      if (scene.id === 'EDEN') {
        const g = ctx.createLinearGradient(0, h * 0.65, 0, h);
        g.addColorStop(0, 'rgba(16,185,129,0.05)');
        g.addColorStop(1, 'rgba(6,95,70,0.52)');
        ctx.fillStyle = g;
        ctx.fillRect(0, h * 0.65, w, h * 0.35);
      }

      if (scene.id === 'JERUSALEM') {
        drawRainbowArc(ctx, w, h, 0.24);
        ctx.fillStyle = 'rgba(245,158,11,0.20)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.78, w * 0.24, Math.PI, 0);
        ctx.fillRect(w * 0.16, h * 0.78, w * 0.68, h * 0.22);
        ctx.fill();
      }

      if (scene.id === 'ROMAN') {
        ctx.fillStyle = 'rgba(241,245,249,0.16)';
        [0.06, 0.20, 0.74, 0.88].forEach(rx => {
          ctx.fillRect(w * rx, h * 0.18, 16, h * 0.76);
        });
        ctx.fillRect(w * 0.04, h * 0.15, w * 0.92, 12);
      }

      if (scene.id === 'BACKYARD') {
        const patio = ctx.createRadialGradient(w * 0.5, h * 0.85, 10, w * 0.5, h * 0.85, w * 0.65);
        patio.addColorStop(0, 'rgba(251,191,36,0.28)');
        patio.addColorStop(1, 'rgba(6,78,59,0.35)');
        ctx.fillStyle = patio;
        ctx.fillRect(0, h * 0.60, w, h * 0.40);
      }

      if (scene.id === 'SHADOWS') {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.14, w * 0.5, h * 0.5, w * 0.72);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(2,6,23,0.84)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      if (scene.id === 'LAKE' || scene.id === 'STREAM' || scene.id === 'OCEAN') {
        const waterY = h * 0.68;
        const wGrad = ctx.createLinearGradient(0, waterY, 0, h);
        wGrad.addColorStop(0, 'rgba(14,165,233,0.08)');
        wGrad.addColorStop(1, 'rgba(6,182,212,0.45)');
        ctx.fillStyle = wGrad;
        ctx.fillRect(0, waterY, w, h - waterY);
        ctx.strokeStyle = 'rgba(186,230,253,0.35)';
        ctx.lineWidth = 1.3;
        for (let r = 0; r < 6; r++) {
          const y = waterY + r * 18 + Math.sin(tick + r) * 3;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 20) {
            const wy = y + Math.sin(x * 0.03 + tick * 1.8 + r) * 3;
            if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }
      }

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.65;
        p.y += p.vy;
        if (p.y > h) { p.y = -8; p.x = Math.random() * w; }
        if (p.y < -10) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        if (scene.id === 'EDEN') {
          if (p.isFlower) {
            ctx.fillStyle = 'rgba(244,63,94,0.88)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r + 1.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(253,224,71,0.95)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(255,255,255,0.92)';
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        } else if (scene.id === 'RAIN') {
          ctx.strokeStyle = 'rgba(147,197,253,0.58)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 3, p.y + 12);
          ctx.stroke();
        } else if (scene.id === 'WATERFALLS') {
          ctx.strokeStyle = 'rgba(224,242,254,0.42)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + 22);
          ctx.stroke();
        } else if (scene.id === 'CAMPFIRE' || scene.id === 'BACKYARD') {
          ctx.fillStyle = 'rgba(251,191,36,0.85)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        } else if (scene.id === 'SNOW') {
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(253,224,71,0.55)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      fxAnim = requestAnimationFrame(renderLoop);
    }
    renderLoop();
  }

  window.stSelectSceneIdx = function (idx) {
    sceneIdx = idx;
    sceneDrawerOpen = false;
    window.renderTalkConsole();
  };

  window.stUploadCustomBg = function (file) {
    if (!file) return;
    customBgUrl = URL.createObjectURL(file);
    sceneIdx = SCENES.findIndex(s => s.id === 'CUSTOM');
    sceneDrawerOpen = false;
    window.renderTalkConsole();
  };

  window.stToggleSceneDrawer = function () {
    sceneDrawerOpen = !sceneDrawerOpen;
    const box = document.getElementById('stSceneDrawerBox');
    if (box) box.style.display = sceneDrawerOpen ? 'block' : 'none';
  };

  const prevRenderTalk = window.renderTalkConsole;
  if (typeof prevRenderTalk === 'function') {
    window.renderTalkConsole = function () {
      prevRenderTalk.apply(this, arguments);
      const shell = document.getElementById('stStageShell');
      if (!shell) return;

      if (!document.getElementById('stFxCanvas')) {
        const c = document.createElement('canvas');
        c.id = 'stFxCanvas';
        c.width = 360;
        c.height = 640;
        c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
        shell.appendChild(c);
      }

      // Add compact Scenes dropdown trigger in top bar
      const topRight = shell.querySelector('div[style*="top:10px"] > div:last-child');
      if (topRight && !document.getElementById('stScenesDropBtn')) {
        const cur = SCENES[sceneIdx];
        const b = document.createElement('button');
        b.id = 'stScenesDropBtn';
        b.type = 'button';
        b.onclick = window.stToggleSceneDrawer;
        b.style.cssText = 'background:rgba(15,23,42,0.85);color:#38bdf8;border:1px solid #38bdf8;border-radius:999px;padding:4px 9px;min-height:28px;font-size:10.5px;font-weight:800;';
        b.textContent = `${cur.label} ▾`;
        topRight.prepend(b);
      }

      // Add collapsible Scenic Backdrops Drawer
      if (!document.getElementById('stSceneDrawerBox')) {
        const drawer = document.createElement('div');
        drawer.id = 'stSceneDrawerBox';
        drawer.style.cssText = `display:${sceneDrawerOpen ? 'block' : 'none'};position:absolute;top:46px;left:10px;right:10px;z-index:6;background:rgba(15,23,42,0.95);border:1px solid #38bdf8;border-radius:12px;padding:9px;max-height:52vh;overflow-y:auto;`;
        drawer.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-size:10px;font-weight:800;color:#38bdf8;">SCENIC BACKDROPS &amp; GARDENS (0B DISK)</span>
            <label style="background:#10b981;color:#042f2e;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:800;cursor:pointer;">
              🖼️ Upload Backdrop
              <input type="file" accept="image/*" onchange="window.stUploadCustomBg(this.files[0])" style="display:none;">
            </label>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;">
            ${SCENES.map((s, idx) => `
              <button type="button" onclick="window.stSelectSceneIdx(${idx})"
                style="background:${idx === sceneIdx ? '#0284c7' : '#162033'};color:#fff;border:1px solid #2d3b55;border-radius:7px;padding:5px 3px;min-height:28px;font-size:10px;font-weight:700;">
                ${s.label}
              </button>
            `).join('')}
          </div>
        `;
        shell.appendChild(drawer);
      }

      startSceneCanvas();
    };
  }
})();

window.zmlFlipStreamCam = function(btn){ window.zmlCamFacing = (window.zmlCamFacing === 'environment') ? 'user' : 'environment'; if(btn) btn.textContent = window.zmlCamFacing === 'environment' ? '📷 Rear 1080p' : '🤳 Front 1080p'; };
