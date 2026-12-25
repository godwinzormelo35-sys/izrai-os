(function () {
  const QUALITIES = ['720p HD', '480p SD', '1080p Full', '360p Lite'];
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
    const list = getFilteredStreams();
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
      if (window.stShareClip) { window.stShareClip(cur); } else { if (typeof window.stShareClip === 'function') { window.stShareClip(cur); } else if (navigator.share) { navigator.share({ title: 'ZorMeLo StreamTalk', text: msg }).catch(() => {}); } }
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
      camRecStream = await (function(){var _p=window.stGetMaxCameraProfile?window.stGetMaxCameraProfile():{constraints:{video:true,audio:true}};return navigator.mediaDevices.getUserMedia(_p.constraints).then(function(_s){if(window.stBoostVideoTrack)window.stBoostVideoTrack(_s);return _s;});})();
      camChunks = [];
      camRecorder = new MediaRecorder(camRecStream, (window.stGetMaxCameraProfile ? window.stGetMaxCameraProfile().recorderOptions : undefined));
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
    const scr = document.(document.querySelector('#screensHolder > div:last-child')||document.getElementById('screensHolder'));
    if (!scr) return;
    const list = getFilteredStreams();
    const cur = list[currentIdx] || { id: 0, feed: activeFeed, creator: '@creator', title: 'Standby Stage', sub: '0B Disk RAM', src: '', likes: 0, liked: false, comments: [] };

    scr.innerHTML = `
      <div id="zmlStreamTalkOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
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
        <div id="stStageShell" style="position:relative;width:100%;height:calc(100dvh - 96px);min-height:490px;max-height:790px;background:radial-gradient(circle at 30% 20%,#0f2942 0%,#050914 80%);border-radius:16px;overflow:hidden;border:1px solid #1e293b;user-select:none;">

          <!-- Full-Fit Video Layer -->
          ${cur.src ? `
            ${(/\.(png|jpe?g|gif|webp|avif)(\?.*)?$/i.test(cur.src || '') || /^data:image\//i.test(cur.src || '') || cur.isImage)
      ? `<img id="stStageImage" src="${cur.src}" alt="${cur.title || 'Stream Media'}" style="width:100%;height:100%;object-fit:contain;background:#000;display:block;border-radius:10px;">`
      : `<video id="stStageVideo" src="${cur.src || ''}" controls playsinline loop autoplay preload="metadata" ${isMuted ? 'muted' : ''} style="width:100%;height:100%;object-fit:contain;background:#000;display:block;border-radius:10px;"></video>`}
          ` : ''}

          <!-- Subtle Gradient Vignette -->
          <div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(2,6,23,0.78) 0%,rgba(2,6,23,0.0) 28%,rgba(2,6,23,0.12) 60%,rgba(2,6,23,0.95) 100%);"></div>

          <!-- Top Floating Bar with Standard Feed Switcher (For You | Trending) -->
          <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;gap:5px;z-index:4;">
            <div style="display:flex;align-items:center;background:rgba(15,23,42,0.82);backdrop-filter:blur(6px);padding:3px;border-radius:999px;border:1px solid rgba(56,189,248,0.35);">
              <button type="button" onclick="window.stSwitchFeed('FOR_YOU')"
                style="background:${activeFeed === 'FOR_YOU' ? '#0284c7' : 'transparent'};color:${activeFeed === 'FOR_YOU' ? '#fff' : '#94a3b8'};border:none;border-radius:999px;padding:4px 10px;min-height:26px;font-size:10.5px;font-weight:800;">
                🌐 For You
              </button>
              <button type="button" onclick="window.stSwitchFeed('TRENDING')"
                style="background:${activeFeed === 'TRENDING' ? '#10b981' : 'transparent'};color:${activeFeed === 'TRENDING' ? '#042f2e' : '#94a3b8'};border:none;border-radius:999px;padding:4px 10px;min-height:26px;font-size:10.5px;font-weight:800;">
                🔥 Trending
              </button>
            </div>

            <div style="display:flex;align-items:center;gap:5px;">
              <button id="stMuteBtn" type="button" onclick="window.stToggleMute()" style="background:rgba(15,23,42,0.82);color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:4px 8px;min-height:28px;font-size:11.5px;">${isMuted ? '🔇' : '🔊'}</button>
              <button type="button" onclick="if(typeof openScreen==='function')goHome()" style="background:rgba(15,23,42,0.82);color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:4px 9px;min-height:28px;font-size:10.5px;font-weight:700;">◀ Back</button>
            </div>
          </div>

          <!-- Center Hint (When No Video Loaded Yet) -->
          ${!cur.src ? `
            <div style="position:absolute;top:37%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;z-index:3;width:82%;">
              <div style="font-size:30px;margin-bottom:4px;">🎬</div>
              <div style="font-size:13px;font-weight:800;color:#e2e8f0;">${activeFeed === 'TRENDING' ? 'Trending Stream' : 'For You Stream'} (${currentIdx + 1}/${list.length})</div>
              <div style="font-size:10.5px;color:#94a3b8;margin-top:3px;padding:0 68px 0 12px;line-height:1.35;">Swipe Up ⬆️ for Next • Tap 📁 File to upload • Tap ⏺️ Cam to record</div>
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

            ${window.stRenderPinnedBadge ? window.stRenderPinnedBadge((cur && (cur.id || cur.title)) || "featured") : ""}
${typeof window.stRenderPinnedBadge === "function" ? window.stRenderPinnedBadge((cur && (cur.id || cur.title)) || "featured") : ""}
<div style="margin-top:6px;background:#0b1220;border:1px solid #1e293b;border-radius:9px;padding:8px;">
  <div style="display:flex;flex-direction:column;gap:4px;max-height:110px;overflow-y:auto;margin-bottom:6px;">
    ${(cur.comments || []).length
      ? (cur.comments || []).map(c => `<div style="font-size:11px;color:#e2e8f0;background:#111827;padding:5px 7px;border-radius:6px;word-break:break-word;">${String(c).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div>`).join('')
      : `<div style="font-size:10.5px;color:#64748b;">No messages yet.</div>`}
  </div>
  <div style="display:flex;gap:6px;">
    <input id="stMsgInput" type="text" placeholder="Write a message..." style="flex:1;min-width:0;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:6px 8px;font-size:11.5px;">
    <button type="button" onclick="(function(){var el=document.getElementById('stMsgInput');var v=(el&&el.value||'').trim();if(!v)return;cur.comments=cur.comments||[];cur.comments.push('@viewer: '+v);el.value='';if(typeof window.renderTalkConsole==='function')window.renderTalkConsole();})()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:6px 10px;font-size:11.5px;font-weight:800;">Send</button>
  </div>
</div>

            <!-- Interactive Video Timeline Scrubber -->
            <div style="display:flex;align-items:center;gap:6px;background:rgba(15,23,42,0.82);padding:4px 8px;border-radius:8px;border:1px solid #1e293b;margin-bottom:6px;">
              <input id="stScrubberBar" type="range" min="0" max="100" step="0.5" value="0" oninput="window.stSeekVideo(this.value)"
                style="flex:1;height:4px;accent-color:#10b981;cursor:pointer;">
              <span id="stTimeCode" style="font-size:9.5px;font-family:monospace;color:#38bdf8;font-weight:700;white-space:nowrap;">00:00 / 00:00</span>
            </div>

            <button type="button" onclick="if(typeof window.openZmlMonetizeModal)openZmlMonetizeModal()"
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


/* === STREAMER ENVIRONMENT & WEATHER FX ENGINE (200 LIVE SCENES) === */
(function () {
  const SCENES = [
    { id: 'NONE', label: '✨ Clean', filter: 'none' },
    { id: 'STREAM', label: '🌊 Stream', filter: 'brightness(1.04) contrast(1.12) saturate(1.25) hue-rotate(-8deg)' },
    { id: 'LAKE', label: '🏞️ Lake', filter: 'brightness(0.98) contrast(1.15) saturate(1.18) hue-rotate(-14deg)' },
    { id: 'SHADOWS', label: '🌑 Shadows', filter: 'brightness(0.78) contrast(1.55) saturate(0.75)' },
    { id: 'SPRING', label: '🌸 Spring', filter: 'brightness(1.10) contrast(1.08) saturate(1.32) sepia(0.14)' },
    { id: 'WATERFALLS', label: '💦 Waterfalls', filter: 'brightness(1.06) contrast(1.18) saturate(1.22)' },
    { id: 'RAIN', label: '🌧️ Rain', filter: 'brightness(0.86) contrast(1.25) saturate(0.85) hue-rotate(8deg)' },
    { id: 'SNOW', label: '❄️ Snow', filter: 'brightness(1.14) contrast(1.10) saturate(0.82)' },
    { id: 'SUNSET', label: '🌅 Sunset', filter: 'brightness(1.08) contrast(1.18) saturate(1.42) sepia(0.26) hue-rotate(-12deg)' },
    { id: 'LIGHTNING', label: '⚡ Storm', filter: 'brightness(0.82) contrast(1.38) saturate(0.80) hue-rotate(14deg)' },
    { id: 'CAMPFIRE', label: '🔥 Embers', filter: 'brightness(1.02) contrast(1.22) saturate(1.35) sepia(0.22)' },
    { id: 'MIST', label: '🌫️ Mist', filter: 'brightness(1.06) contrast(0.88) saturate(0.85)' },
    { id: 'AURORA', label: '🌌 Aurora', filter: 'brightness(0.92) contrast(1.25) saturate(1.30) hue-rotate(22deg)' },
    { id: 'OCEAN', label: '🏖️ Ocean', filter: 'brightness(1.05) contrast(1.14) saturate(1.28) hue-rotate(-10deg)' },
    { id: 'AUTUMN', label: '🍂 Autumn', filter: 'brightness(1.04) contrast(1.16) saturate(1.30) sepia(0.28)' },
    { id: 'NEON', label: '🪩 Neon', filter: 'brightness(1.02) contrast(1.32) saturate(1.55) hue-rotate(18deg)' },
    { id: 'HARMATTAN', label: '🏜️ Haze', filter: 'brightness(1.05) contrast(0.95) saturate(0.92) sepia(0.32)' },
    { id: 'RAINBOW', label: '🌈 Rainbow', filter: 'brightness(1.12) contrast(1.10) saturate(1.30)' },
    { id: 'LABADI_TIDE', label: '🌅 Labadi Tide', filter: 'brightness(1.07) contrast(1.16) saturate(1.34) sepia(0.20) hue-rotate(-10deg)' },
    { id: 'ABURI_MIST', label: '🌫️ Aburi Mist', filter: 'brightness(1.05) contrast(0.90) saturate(1.12) hue-rotate(12deg)' },
    { id: 'COAST_DAWN', label: '🌊 Coast Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.18) sepia(0.14) hue-rotate(-8deg)' },
    { id: 'COAST_MORNING', label: '🌊 Coast Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.18) sepia(0.04) hue-rotate(-8deg)' },
    { id: 'COAST_NOON', label: '🌊 Coast Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.18) sepia(0.00) hue-rotate(-8deg)' },
    { id: 'COAST_GOLDEN', label: '🌊 Coast Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.18) sepia(0.26) hue-rotate(-8deg)' },
    { id: 'COAST_DUSK', label: '🌊 Coast Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.18) sepia(0.18) hue-rotate(-8deg)' },
    { id: 'COAST_TWILIGHT', label: '🌊 Coast Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.18) sepia(0.08) hue-rotate(-8deg)' },
    { id: 'COAST_MOONLIT', label: '🌊 Coast Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.18) sepia(0.00) hue-rotate(-8deg)' },
    { id: 'COAST_STARLIGHT', label: '🌊 Coast Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.18) sepia(0.00) hue-rotate(-8deg)' },
    { id: 'COAST_BREEZE', label: '🌊 Coast Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.18) sepia(0.02) hue-rotate(-8deg)' },
    { id: 'COAST_DRIZZLE', label: '🌊 Coast Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.18) sepia(0.00) hue-rotate(-8deg)' },
    { id: 'COAST_MONSOON', label: '🌊 Coast Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.18) sepia(0.00) hue-rotate(-8deg)' },
    { id: 'COAST_FOG', label: '🌊 Coast Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.18) sepia(0.05) hue-rotate(-8deg)' },
    { id: 'COAST_DEW', label: '🌊 Coast Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.18) sepia(0.03) hue-rotate(-8deg)' },
    { id: 'COAST_HEATWAVE', label: '🌊 Coast Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.18) sepia(0.28) hue-rotate(-8deg)' },
    { id: 'COAST_SOLSTICE', label: '🌊 Coast Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.18) sepia(0.20) hue-rotate(-8deg)' },
    { id: 'COAST_EQUINOX', label: '🌊 Coast Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.18) sepia(0.10) hue-rotate(-8deg)' },
    { id: 'COAST_TRADEWIND', label: '🌊 Coast Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.18) sepia(0.06) hue-rotate(-8deg)' },
    { id: 'COAST_HORIZON', label: '🌊 Coast Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.18) sepia(0.12) hue-rotate(-8deg)' },
    { id: 'FOREST_DAWN', label: '🌿 Forest Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.24) sepia(0.14) hue-rotate(14deg)' },
    { id: 'FOREST_MORNING', label: '🌿 Forest Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.24) sepia(0.04) hue-rotate(14deg)' },
    { id: 'FOREST_NOON', label: '🌿 Forest Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.24) sepia(0.00) hue-rotate(14deg)' },
    { id: 'FOREST_GOLDEN', label: '🌿 Forest Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.24) sepia(0.26) hue-rotate(14deg)' },
    { id: 'FOREST_DUSK', label: '🌿 Forest Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.24) sepia(0.18) hue-rotate(14deg)' },
    { id: 'FOREST_TWILIGHT', label: '🌿 Forest Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.24) sepia(0.08) hue-rotate(14deg)' },
    { id: 'FOREST_MOONLIT', label: '🌿 Forest Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.24) sepia(0.00) hue-rotate(14deg)' },
    { id: 'FOREST_STARLIGHT', label: '🌿 Forest Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.24) sepia(0.00) hue-rotate(14deg)' },
    { id: 'FOREST_BREEZE', label: '🌿 Forest Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.24) sepia(0.02) hue-rotate(14deg)' },
    { id: 'FOREST_DRIZZLE', label: '🌿 Forest Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.24) sepia(0.00) hue-rotate(14deg)' },
    { id: 'FOREST_MONSOON', label: '🌿 Forest Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.24) sepia(0.00) hue-rotate(14deg)' },
    { id: 'FOREST_FOG', label: '🌿 Forest Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.24) sepia(0.05) hue-rotate(14deg)' },
    { id: 'FOREST_DEW', label: '🌿 Forest Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.24) sepia(0.03) hue-rotate(14deg)' },
    { id: 'FOREST_HEATWAVE', label: '🌿 Forest Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.24) sepia(0.28) hue-rotate(14deg)' },
    { id: 'FOREST_SOLSTICE', label: '🌿 Forest Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.24) sepia(0.20) hue-rotate(14deg)' },
    { id: 'FOREST_EQUINOX', label: '🌿 Forest Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.24) sepia(0.10) hue-rotate(14deg)' },
    { id: 'FOREST_TRADEWIND', label: '🌿 Forest Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.24) sepia(0.06) hue-rotate(14deg)' },
    { id: 'FOREST_HORIZON', label: '🌿 Forest Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.24) sepia(0.12) hue-rotate(14deg)' },
    { id: 'SAVANNA_DAWN', label: '🌾 Savanna Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.22) sepia(0.14) hue-rotate(-16deg)' },
    { id: 'SAVANNA_MORNING', label: '🌾 Savanna Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.22) sepia(0.04) hue-rotate(-16deg)' },
    { id: 'SAVANNA_NOON', label: '🌾 Savanna Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.22) sepia(0.00) hue-rotate(-16deg)' },
    { id: 'SAVANNA_GOLDEN', label: '🌾 Savanna Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.22) sepia(0.26) hue-rotate(-16deg)' },
    { id: 'SAVANNA_DUSK', label: '🌾 Savanna Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.22) sepia(0.18) hue-rotate(-16deg)' },
    { id: 'SAVANNA_TWILIGHT', label: '🌾 Savanna Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.22) sepia(0.08) hue-rotate(-16deg)' },
    { id: 'SAVANNA_MOONLIT', label: '🌾 Savanna Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.22) sepia(0.00) hue-rotate(-16deg)' },
    { id: 'SAVANNA_STARLIGHT', label: '🌾 Savanna Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.22) sepia(0.00) hue-rotate(-16deg)' },
    { id: 'SAVANNA_BREEZE', label: '🌾 Savanna Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.22) sepia(0.02) hue-rotate(-16deg)' },
    { id: 'SAVANNA_DRIZZLE', label: '🌾 Savanna Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.22) sepia(0.00) hue-rotate(-16deg)' },
    { id: 'SAVANNA_MONSOON', label: '🌾 Savanna Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.22) sepia(0.00) hue-rotate(-16deg)' },
    { id: 'SAVANNA_FOG', label: '🌾 Savanna Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.22) sepia(0.05) hue-rotate(-16deg)' },
    { id: 'SAVANNA_DEW', label: '🌾 Savanna Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.22) sepia(0.03) hue-rotate(-16deg)' },
    { id: 'SAVANNA_HEATWAVE', label: '🌾 Savanna Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.22) sepia(0.28) hue-rotate(-16deg)' },
    { id: 'SAVANNA_SOLSTICE', label: '🌾 Savanna Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.22) sepia(0.20) hue-rotate(-16deg)' },
    { id: 'SAVANNA_EQUINOX', label: '🌾 Savanna Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.22) sepia(0.10) hue-rotate(-16deg)' },
    { id: 'SAVANNA_TRADEWIND', label: '🌾 Savanna Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.22) sepia(0.06) hue-rotate(-16deg)' },
    { id: 'SAVANNA_HORIZON', label: '🌾 Savanna Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.22) sepia(0.12) hue-rotate(-16deg)' },
    { id: 'LAGOON_DAWN', label: '🪷 Lagoon Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.16) sepia(0.14) hue-rotate(-12deg)' },
    { id: 'LAGOON_MORNING', label: '🪷 Lagoon Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.16) sepia(0.04) hue-rotate(-12deg)' },
    { id: 'LAGOON_NOON', label: '🪷 Lagoon Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.16) sepia(0.00) hue-rotate(-12deg)' },
    { id: 'LAGOON_GOLDEN', label: '🪷 Lagoon Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.16) sepia(0.26) hue-rotate(-12deg)' },
    { id: 'LAGOON_DUSK', label: '🪷 Lagoon Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.16) sepia(0.18) hue-rotate(-12deg)' },
    { id: 'LAGOON_TWILIGHT', label: '🪷 Lagoon Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.16) sepia(0.08) hue-rotate(-12deg)' },
    { id: 'LAGOON_MOONLIT', label: '🪷 Lagoon Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.16) sepia(0.00) hue-rotate(-12deg)' },
    { id: 'LAGOON_STARLIGHT', label: '🪷 Lagoon Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.16) sepia(0.00) hue-rotate(-12deg)' },
    { id: 'LAGOON_BREEZE', label: '🪷 Lagoon Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.16) sepia(0.02) hue-rotate(-12deg)' },
    { id: 'LAGOON_DRIZZLE', label: '🪷 Lagoon Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.16) sepia(0.00) hue-rotate(-12deg)' },
    { id: 'LAGOON_MONSOON', label: '🪷 Lagoon Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.16) sepia(0.00) hue-rotate(-12deg)' },
    { id: 'LAGOON_FOG', label: '🪷 Lagoon Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.16) sepia(0.05) hue-rotate(-12deg)' },
    { id: 'LAGOON_DEW', label: '🪷 Lagoon Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.16) sepia(0.03) hue-rotate(-12deg)' },
    { id: 'LAGOON_HEATWAVE', label: '🪷 Lagoon Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.16) sepia(0.28) hue-rotate(-12deg)' },
    { id: 'LAGOON_SOLSTICE', label: '🪷 Lagoon Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.16) sepia(0.20) hue-rotate(-12deg)' },
    { id: 'LAGOON_EQUINOX', label: '🪷 Lagoon Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.16) sepia(0.10) hue-rotate(-12deg)' },
    { id: 'LAGOON_TRADEWIND', label: '🪷 Lagoon Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.16) sepia(0.06) hue-rotate(-12deg)' },
    { id: 'LAGOON_HORIZON', label: '🪷 Lagoon Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.16) sepia(0.12) hue-rotate(-12deg)' },
    { id: 'HIGHLAND_DAWN', label: '⛰️ Highland Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.10) sepia(0.14) hue-rotate(6deg)' },
    { id: 'HIGHLAND_MORNING', label: '⛰️ Highland Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.10) sepia(0.04) hue-rotate(6deg)' },
    { id: 'HIGHLAND_NOON', label: '⛰️ Highland Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.10) sepia(0.00) hue-rotate(6deg)' },
    { id: 'HIGHLAND_GOLDEN', label: '⛰️ Highland Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.10) sepia(0.26) hue-rotate(6deg)' },
    { id: 'HIGHLAND_DUSK', label: '⛰️ Highland Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.10) sepia(0.18) hue-rotate(6deg)' },
    { id: 'HIGHLAND_TWILIGHT', label: '⛰️ Highland Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.10) sepia(0.08) hue-rotate(6deg)' },
    { id: 'HIGHLAND_MOONLIT', label: '⛰️ Highland Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.10) sepia(0.00) hue-rotate(6deg)' },
    { id: 'HIGHLAND_STARLIGHT', label: '⛰️ Highland Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.10) sepia(0.00) hue-rotate(6deg)' },
    { id: 'HIGHLAND_BREEZE', label: '⛰️ Highland Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.10) sepia(0.02) hue-rotate(6deg)' },
    { id: 'HIGHLAND_DRIZZLE', label: '⛰️ Highland Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.10) sepia(0.00) hue-rotate(6deg)' },
    { id: 'HIGHLAND_MONSOON', label: '⛰️ Highland Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.10) sepia(0.00) hue-rotate(6deg)' },
    { id: 'HIGHLAND_FOG', label: '⛰️ Highland Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.10) sepia(0.05) hue-rotate(6deg)' },
    { id: 'HIGHLAND_DEW', label: '⛰️ Highland Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.10) sepia(0.03) hue-rotate(6deg)' },
    { id: 'HIGHLAND_HEATWAVE', label: '⛰️ Highland Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.10) sepia(0.28) hue-rotate(6deg)' },
    { id: 'HIGHLAND_SOLSTICE', label: '⛰️ Highland Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.10) sepia(0.20) hue-rotate(6deg)' },
    { id: 'HIGHLAND_EQUINOX', label: '⛰️ Highland Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.10) sepia(0.10) hue-rotate(6deg)' },
    { id: 'HIGHLAND_TRADEWIND', label: '⛰️ Highland Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.10) sepia(0.06) hue-rotate(6deg)' },
    { id: 'HIGHLAND_HORIZON', label: '⛰️ Highland Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.10) sepia(0.12) hue-rotate(6deg)' },
    { id: 'CANYON_DAWN', label: '🏜️ Canyon Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.28) sepia(0.14) hue-rotate(-20deg)' },
    { id: 'CANYON_MORNING', label: '🏜️ Canyon Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.28) sepia(0.04) hue-rotate(-20deg)' },
    { id: 'CANYON_NOON', label: '🏜️ Canyon Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.28) sepia(0.00) hue-rotate(-20deg)' },
    { id: 'CANYON_GOLDEN', label: '🏜️ Canyon Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.28) sepia(0.26) hue-rotate(-20deg)' },
    { id: 'CANYON_DUSK', label: '🏜️ Canyon Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.28) sepia(0.18) hue-rotate(-20deg)' },
    { id: 'CANYON_TWILIGHT', label: '🏜️ Canyon Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.28) sepia(0.08) hue-rotate(-20deg)' },
    { id: 'CANYON_MOONLIT', label: '🏜️ Canyon Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.28) sepia(0.00) hue-rotate(-20deg)' },
    { id: 'CANYON_STARLIGHT', label: '🏜️ Canyon Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.28) sepia(0.00) hue-rotate(-20deg)' },
    { id: 'CANYON_BREEZE', label: '🏜️ Canyon Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.28) sepia(0.02) hue-rotate(-20deg)' },
    { id: 'CANYON_DRIZZLE', label: '🏜️ Canyon Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.28) sepia(0.00) hue-rotate(-20deg)' },
    { id: 'CANYON_MONSOON', label: '🏜️ Canyon Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.28) sepia(0.00) hue-rotate(-20deg)' },
    { id: 'CANYON_FOG', label: '🏜️ Canyon Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.28) sepia(0.05) hue-rotate(-20deg)' },
    { id: 'CANYON_DEW', label: '🏜️ Canyon Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.28) sepia(0.03) hue-rotate(-20deg)' },
    { id: 'CANYON_HEATWAVE', label: '🏜️ Canyon Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.28) sepia(0.28) hue-rotate(-20deg)' },
    { id: 'CANYON_SOLSTICE', label: '🏜️ Canyon Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.28) sepia(0.20) hue-rotate(-20deg)' },
    { id: 'CANYON_EQUINOX', label: '🏜️ Canyon Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.28) sepia(0.10) hue-rotate(-20deg)' },
    { id: 'CANYON_TRADEWIND', label: '🏜️ Canyon Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.28) sepia(0.06) hue-rotate(-20deg)' },
    { id: 'CANYON_HORIZON', label: '🏜️ Canyon Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.28) sepia(0.12) hue-rotate(-20deg)' },
    { id: 'RIVER_DAWN', label: '💧 River Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.20) sepia(0.14) hue-rotate(-6deg)' },
    { id: 'RIVER_MORNING', label: '💧 River Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.20) sepia(0.04) hue-rotate(-6deg)' },
    { id: 'RIVER_NOON', label: '💧 River Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.20) sepia(0.00) hue-rotate(-6deg)' },
    { id: 'RIVER_GOLDEN', label: '💧 River Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.20) sepia(0.26) hue-rotate(-6deg)' },
    { id: 'RIVER_DUSK', label: '💧 River Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.20) sepia(0.18) hue-rotate(-6deg)' },
    { id: 'RIVER_TWILIGHT', label: '💧 River Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.20) sepia(0.08) hue-rotate(-6deg)' },
    { id: 'RIVER_MOONLIT', label: '💧 River Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.20) sepia(0.00) hue-rotate(-6deg)' },
    { id: 'RIVER_STARLIGHT', label: '💧 River Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.20) sepia(0.00) hue-rotate(-6deg)' },
    { id: 'RIVER_BREEZE', label: '💧 River Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.20) sepia(0.02) hue-rotate(-6deg)' },
    { id: 'RIVER_DRIZZLE', label: '💧 River Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.20) sepia(0.00) hue-rotate(-6deg)' },
    { id: 'RIVER_MONSOON', label: '💧 River Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.20) sepia(0.00) hue-rotate(-6deg)' },
    { id: 'RIVER_FOG', label: '💧 River Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.20) sepia(0.05) hue-rotate(-6deg)' },
    { id: 'RIVER_DEW', label: '💧 River Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.20) sepia(0.03) hue-rotate(-6deg)' },
    { id: 'RIVER_HEATWAVE', label: '💧 River Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.20) sepia(0.28) hue-rotate(-6deg)' },
    { id: 'RIVER_SOLSTICE', label: '💧 River Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.20) sepia(0.20) hue-rotate(-6deg)' },
    { id: 'RIVER_EQUINOX', label: '💧 River Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.20) sepia(0.10) hue-rotate(-6deg)' },
    { id: 'RIVER_TRADEWIND', label: '💧 River Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.20) sepia(0.06) hue-rotate(-6deg)' },
    { id: 'RIVER_HORIZON', label: '💧 River Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.20) sepia(0.12) hue-rotate(-6deg)' },
    { id: 'GARDEN_DAWN', label: '🌺 Garden Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.32) sepia(0.14) hue-rotate(10deg)' },
    { id: 'GARDEN_MORNING', label: '🌺 Garden Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.32) sepia(0.04) hue-rotate(10deg)' },
    { id: 'GARDEN_NOON', label: '🌺 Garden Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.32) sepia(0.00) hue-rotate(10deg)' },
    { id: 'GARDEN_GOLDEN', label: '🌺 Garden Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.32) sepia(0.26) hue-rotate(10deg)' },
    { id: 'GARDEN_DUSK', label: '🌺 Garden Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.32) sepia(0.18) hue-rotate(10deg)' },
    { id: 'GARDEN_TWILIGHT', label: '🌺 Garden Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.32) sepia(0.08) hue-rotate(10deg)' },
    { id: 'GARDEN_MOONLIT', label: '🌺 Garden Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.32) sepia(0.00) hue-rotate(10deg)' },
    { id: 'GARDEN_STARLIGHT', label: '🌺 Garden Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.32) sepia(0.00) hue-rotate(10deg)' },
    { id: 'GARDEN_BREEZE', label: '🌺 Garden Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.32) sepia(0.02) hue-rotate(10deg)' },
    { id: 'GARDEN_DRIZZLE', label: '🌺 Garden Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.32) sepia(0.00) hue-rotate(10deg)' },
    { id: 'GARDEN_MONSOON', label: '🌺 Garden Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.32) sepia(0.00) hue-rotate(10deg)' },
    { id: 'GARDEN_FOG', label: '🌺 Garden Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.32) sepia(0.05) hue-rotate(10deg)' },
    { id: 'GARDEN_DEW', label: '🌺 Garden Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.32) sepia(0.03) hue-rotate(10deg)' },
    { id: 'GARDEN_HEATWAVE', label: '🌺 Garden Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.32) sepia(0.28) hue-rotate(10deg)' },
    { id: 'GARDEN_SOLSTICE', label: '🌺 Garden Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.32) sepia(0.20) hue-rotate(10deg)' },
    { id: 'GARDEN_EQUINOX', label: '🌺 Garden Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.32) sepia(0.10) hue-rotate(10deg)' },
    { id: 'GARDEN_TRADEWIND', label: '🌺 Garden Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.32) sepia(0.06) hue-rotate(10deg)' },
    { id: 'GARDEN_HORIZON', label: '🌺 Garden Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.32) sepia(0.12) hue-rotate(10deg)' },
    { id: 'ISLAND_DAWN', label: '🏝️ Island Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.26) sepia(0.14) hue-rotate(-10deg)' },
    { id: 'ISLAND_MORNING', label: '🏝️ Island Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.26) sepia(0.04) hue-rotate(-10deg)' },
    { id: 'ISLAND_NOON', label: '🏝️ Island Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.26) sepia(0.00) hue-rotate(-10deg)' },
    { id: 'ISLAND_GOLDEN', label: '🏝️ Island Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.26) sepia(0.26) hue-rotate(-10deg)' },
    { id: 'ISLAND_DUSK', label: '🏝️ Island Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.26) sepia(0.18) hue-rotate(-10deg)' },
    { id: 'ISLAND_TWILIGHT', label: '🏝️ Island Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.26) sepia(0.08) hue-rotate(-10deg)' },
    { id: 'ISLAND_MOONLIT', label: '🏝️ Island Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.26) sepia(0.00) hue-rotate(-10deg)' },
    { id: 'ISLAND_STARLIGHT', label: '🏝️ Island Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.26) sepia(0.00) hue-rotate(-10deg)' },
    { id: 'ISLAND_BREEZE', label: '🏝️ Island Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.26) sepia(0.02) hue-rotate(-10deg)' },
    { id: 'ISLAND_DRIZZLE', label: '🏝️ Island Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.26) sepia(0.00) hue-rotate(-10deg)' },
    { id: 'ISLAND_MONSOON', label: '🏝️ Island Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.26) sepia(0.00) hue-rotate(-10deg)' },
    { id: 'ISLAND_FOG', label: '🏝️ Island Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.26) sepia(0.05) hue-rotate(-10deg)' },
    { id: 'ISLAND_DEW', label: '🏝️ Island Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.26) sepia(0.03) hue-rotate(-10deg)' },
    { id: 'ISLAND_HEATWAVE', label: '🏝️ Island Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.26) sepia(0.28) hue-rotate(-10deg)' },
    { id: 'ISLAND_SOLSTICE', label: '🏝️ Island Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.26) sepia(0.20) hue-rotate(-10deg)' },
    { id: 'ISLAND_EQUINOX', label: '🏝️ Island Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.26) sepia(0.10) hue-rotate(-10deg)' },
    { id: 'ISLAND_TRADEWIND', label: '🏝️ Island Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.26) sepia(0.06) hue-rotate(-10deg)' },
    { id: 'ISLAND_HORIZON', label: '🏝️ Island Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.26) sepia(0.12) hue-rotate(-10deg)' },
    { id: 'VALLEY_DAWN', label: '🌄 Valley Dawn', filter: 'brightness(1.06) contrast(1.04) saturate(1.15) sepia(0.14) hue-rotate(4deg)' },
    { id: 'VALLEY_MORNING', label: '🌄 Valley Morning', filter: 'brightness(1.10) contrast(1.06) saturate(1.15) sepia(0.04) hue-rotate(4deg)' },
    { id: 'VALLEY_NOON', label: '🌄 Valley Noon', filter: 'brightness(1.14) contrast(1.12) saturate(1.15) sepia(0.00) hue-rotate(4deg)' },
    { id: 'VALLEY_GOLDEN', label: '🌄 Valley Golden', filter: 'brightness(1.08) contrast(1.16) saturate(1.15) sepia(0.26) hue-rotate(4deg)' },
    { id: 'VALLEY_DUSK', label: '🌄 Valley Dusk', filter: 'brightness(0.94) contrast(1.22) saturate(1.15) sepia(0.18) hue-rotate(4deg)' },
    { id: 'VALLEY_TWILIGHT', label: '🌄 Valley Twilight', filter: 'brightness(0.88) contrast(1.26) saturate(1.15) sepia(0.08) hue-rotate(4deg)' },
    { id: 'VALLEY_MOONLIT', label: '🌄 Valley Moonlit', filter: 'brightness(0.84) contrast(1.28) saturate(1.15) sepia(0.00) hue-rotate(4deg)' },
    { id: 'VALLEY_STARLIGHT', label: '🌄 Valley Starlight', filter: 'brightness(0.80) contrast(1.34) saturate(1.15) sepia(0.00) hue-rotate(4deg)' },
    { id: 'VALLEY_BREEZE', label: '🌄 Valley Breeze', filter: 'brightness(1.05) contrast(1.08) saturate(1.15) sepia(0.02) hue-rotate(4deg)' },
    { id: 'VALLEY_DRIZZLE', label: '🌄 Valley Drizzle', filter: 'brightness(0.92) contrast(1.14) saturate(1.15) sepia(0.00) hue-rotate(4deg)' },
    { id: 'VALLEY_MONSOON', label: '🌄 Valley Monsoon', filter: 'brightness(0.83) contrast(1.30) saturate(1.15) sepia(0.00) hue-rotate(4deg)' },
    { id: 'VALLEY_FOG', label: '🌄 Valley Fog', filter: 'brightness(1.07) contrast(0.86) saturate(1.15) sepia(0.05) hue-rotate(4deg)' },
    { id: 'VALLEY_DEW', label: '🌄 Valley Dew', filter: 'brightness(1.09) contrast(1.05) saturate(1.15) sepia(0.03) hue-rotate(4deg)' },
    { id: 'VALLEY_HEATWAVE', label: '🌄 Valley Heatwave', filter: 'brightness(1.11) contrast(1.18) saturate(1.15) sepia(0.28) hue-rotate(4deg)' },
    { id: 'VALLEY_SOLSTICE', label: '🌄 Valley Solstice', filter: 'brightness(1.12) contrast(1.20) saturate(1.15) sepia(0.20) hue-rotate(4deg)' },
    { id: 'VALLEY_EQUINOX', label: '🌄 Valley Equinox', filter: 'brightness(1.03) contrast(1.14) saturate(1.15) sepia(0.10) hue-rotate(4deg)' },
    { id: 'VALLEY_TRADEWIND', label: '🌄 Valley Tradewind', filter: 'brightness(1.04) contrast(1.12) saturate(1.15) sepia(0.06) hue-rotate(4deg)' },
    { id: 'VALLEY_HORIZON', label: '🌄 Valley Horizon', filter: 'brightness(1.01) contrast(1.18) saturate(1.15) sepia(0.12) hue-rotate(4deg)' }
  ];

  let sceneIdx = 0;
  let fxAnim = null;
  let particles = [];

  function initParticles(sceneId, w, h) {
    particles = [];
    const count = (sceneId === 'RAIN' || sceneId === 'WATERFALLS' || sceneId === 'LIGHTNING') ? 85 : 55;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 3.5 + 1.2,
        vx: (sceneId === 'RAIN' || sceneId === 'LIGHTNING') ? -1.6 :
            (sceneId === 'STREAM' || sceneId === 'HARMATTAN') ? 2.2 : (Math.random() - 0.5) * 1.1,
        vy: sceneId === 'WATERFALLS' ? (Math.random() * 7 + 6) :
            (sceneId === 'RAIN' || sceneId === 'LIGHTNING') ? (Math.random() * 6.5 + 5) :
            sceneId === 'CAMPFIRE' ? -(Math.random() * 2.4 + 1.0) :
            sceneId === 'SNOW' ? (Math.random() * 1.4 + 0.6) :
            (sceneId === 'SPRING' || sceneId === 'AUTUMN') ? (Math.random() * 1.5 + 0.6) : (Math.random() * 0.6 + 0.2),
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function startSceneCanvas() {
    if (fxAnim) cancelAnimationFrame(fxAnim);
    const canvas = document.getElementById('stFxCanvas');
    const vid = document.getElementById('stStageVideo');
    const scene = SCENES[sceneIdx];
    if (vid) vid.style.filter = scene.filter;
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

      if (scene.id === 'SHADOWS') {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.14, w * 0.5, h * 0.5, w * 0.72);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(2,6,23,0.84)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      if (scene.id === 'SUNSET') {
        const sGrad = ctx.createLinearGradient(0, 0, 0, h * 0.65);
        sGrad.addColorStop(0, 'rgba(249,115,22,0.34)');
        sGrad.addColorStop(0.5, 'rgba(234,179,8,0.18)');
        sGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sGrad;
        ctx.fillRect(0, 0, w, h * 0.65);
      }

      if (scene.id === 'LIGHTNING' && Math.random() < 0.025) {
        ctx.fillStyle = 'rgba(224,242,254,0.45)';
        ctx.fillRect(0, 0, w, h);
      }

      if (scene.id === 'AURORA') {
        const aGrad = ctx.createLinearGradient(0, 0, w, h * 0.48);
        aGrad.addColorStop(0, 'rgba(16,185,129,0.28)');
        aGrad.addColorStop(0.5, 'rgba(56,189,248,0.24)');
        aGrad.addColorStop(1, 'rgba(168,85,247,0.22)');
        ctx.fillStyle = aGrad;
        ctx.fillRect(0, 0, w, h * 0.48);
      }

      if (scene.id === 'NEON') {
        ctx.strokeStyle = 'rgba(16,185,129,0.65)';
        ctx.lineWidth = 5;
        ctx.strokeRect(4, 4, w - 8, h - 8);
      }

      if (scene.id === 'RAINBOW') {
        const cols = ['rgba(239,68,68,0.18)','rgba(245,158,11,0.18)','rgba(234,179,8,0.18)','rgba(16,185,129,0.18)','rgba(59,130,246,0.18)'];
        cols.forEach((c, idx) => {
          ctx.strokeStyle = c;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.42, w * 0.46 - idx * 7, Math.PI, 0);
          ctx.stroke();
        });
      }

      if (scene.id === 'LAKE' || scene.id === 'STREAM' || scene.id === 'OCEAN') {
        const waterY = h * 0.68;
        const wGrad = ctx.createLinearGradient(0, waterY, 0, h);
        wGrad.addColorStop(0, 'rgba(14,165,233,0.08)');
        wGrad.addColorStop(1, scene.id === 'OCEAN' ? 'rgba(2,132,199,0.52)' : 'rgba(6,182,212,0.45)');
        ctx.fillStyle = wGrad;
        ctx.fillRect(0, waterY, w, h - waterY);

        ctx.strokeStyle = scene.id === 'OCEAN' ? 'rgba(255,255,255,0.55)' : 'rgba(186,230,253,0.35)';
        ctx.lineWidth = scene.id === 'OCEAN' ? 2.0 : 1.2;
        for (let r = 0; r < 6; r++) {
          const y = waterY + r * 18 + Math.sin(tick + r) * 3;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 20) {
            const wy = y + Math.sin(x * 0.03 + tick * (scene.id === 'STREAM' ? 2.5 : 1.2) + r) * 3.5;
            if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }
      }

      if (scene.id === 'WATERFALLS' || scene.id === 'MIST' || scene.id === 'HARMATTAN') {
        const mist = ctx.createLinearGradient(0, h * 0.62, 0, h);
        mist.addColorStop(0, 'rgba(224,242,254,0)');
        mist.addColorStop(1, scene.id === 'HARMATTAN' ? 'rgba(217,119,6,0.35)' : 'rgba(224,242,254,0.45)');
        ctx.fillStyle = mist;
        ctx.fillRect(0, h * 0.62, w, h * 0.38);
      }

      for (const p of particles) {
        p.x += p.vx + (scene.id === 'SNOW' || scene.id === 'SPRING' || scene.id === 'AUTUMN' ? Math.sin(tick + p.phase) * 0.7 : 0);
        p.y += p.vy;
        if (p.y > h) { p.y = -8; p.x = Math.random() * w; }
        if (p.y < -10) { p.y = h + 6; p.x = Math.random() * w; }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        if (scene.id === 'RAIN' || scene.id === 'LIGHTNING') {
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
        } else if (scene.id === 'CAMPFIRE') {
          ctx.fillStyle = 'rgba(251,146,60,0.88)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        } else if (scene.id === 'SNOW' || scene.id === 'AURORA') {
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (scene.id === 'SPRING' || scene.id === 'AUTUMN') {
          ctx.fillStyle = scene.id === 'AUTUMN' ? 'rgba(245,158,11,0.85)' : 'rgba(251,207,232,0.82)';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.r + 1.5, p.r * 0.6, tick + p.phase, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = scene.id === 'HARMATTAN' ? 'rgba(253,230,138,0.42)' : 'rgba(125,211,252,0.45)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      fxAnim = requestAnimationFrame(renderLoop);
    }
    renderLoop();
  }

  window.stCycleSceneFx = function () {
    sceneIdx = (sceneIdx + 1) % SCENES.length;
    const lbl = document.getElementById('stSceneLbl');
    if (lbl) lbl.textContent = SCENES[sceneIdx].label.split(' ')[1] || 'Clean';
    const icon = document.getElementById('stSceneIcon');
    if (icon) icon.textContent = SCENES[sceneIdx].label.split(' ')[0] || '✨';
    startSceneCanvas();
  };

  const prevRenderTalk = window.renderTalkConsole;
  if (typeof prevRenderTalk === 'function') {
    window.renderTalkConsole = function () {
      prevRenderTalk.apply(this, arguments);
      const shell = document.getElementById('stStageShell');
      if (shell && !document.getElementById('stFxCanvas')) {
        const c = document.createElement('canvas');
        c.id = 'stFxCanvas';
        c.width = 360;
        c.height = 640;
        c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
        shell.appendChild(c);
      }
      const rail = shell && shell.querySelector('div[style*="right:10px"]');
      if (rail && !document.getElementById('stSceneFxBtn')) {
        const curScene = SCENES[sceneIdx];
        const parts = curScene.label.split(' ');
        const btn = document.createElement('button');
        btn.id = 'stSceneFxBtn';
        btn.className = 'st-rail-btn';
        btn.type = 'button';
        btn.onclick = window.stCycleSceneFx;
        btn.style.cssText = 'background:rgba(15,23,42,0.85);border:1px solid #38bdf8;color:#38bdf8;';
        btn.innerHTML = `<span id="stSceneIcon" style="font-size:14px;line-height:1;">${parts[0]}</span><span id="stSceneLbl" style="font-size:8px;font-weight:800;margin-top:2px;">${parts[1]}</span>`;
        rail.insertBefore(btn, rail.children[2] || null);
      }
      startSceneCanvas();
    };
  }
})();

window.TALK_GATE={Z_UC:0.497,SPLIT:0.275,K:10,room:"core7-talk",pool:"C4",evalGate:function(g){return g>=0.497?1.0:(g>=0.275?0.5:0.0);},publish:function(p){if(window.CORE7_BUS)window.CORE7_BUS.send("talk:stage",p,"core7-talk");}};

window.stSaveState = function (item) {
  try {
    var key = "core7_talk_state_v1";
    var store = JSON.parse(localStorage.getItem(key) || "{}");
    if (item && item.id !== undefined) {
      store[String(item.id)] = { likes: item.likes || 0, liked: !!item.liked, comments: item.comments || [] };
      localStorage.setItem(key, JSON.stringify(store));
    }
  } catch (e) {}
};
window.stLoadState = function (item) {
  try {
    var store = JSON.parse(localStorage.getItem("core7_talk_state_v1") || "{}");
    var saved = item && store[String(item.id)];
    if (saved) {
      item.likes = saved.likes;
      item.liked = saved.liked;
      item.comments = saved.comments;
    }
  } catch (e) {}
};
window.stSyncFeed = function (endpoint, payload) {
  if (!endpoint || typeof fetch !== "function") return Promise.resolve(null);
  return fetch(endpoint, {
    method: payload ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined
  }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
};

window.ST_ISO = {
  country: "GH",
  currency: "GHS",
  defaultLang: "en",
  languages: [
    { code: "en", label: "English" },
    { code: "tw", label: "Twi" },
    { code: "gaa", label: "Ga" },
    { code: "ee", label: "Ewe" },
    { code: "ha", label: "Hausa" },
    { code: "fr", label: "French" }
  ]
};
window.stFormatIsoPrice = function (amount, currency) {
  var cur = currency || window.ST_ISO.currency;
  var val = Number(amount || 0).toFixed(2);
  return cur + " " + val;
};
window.stTranslateText = function (text, targetLang, endpoint) {
  var clean = String(text || "").trim();
  var lang = targetLang || window.ST_ISO.defaultLang;
  if (!clean || lang === window.ST_ISO.defaultLang) return Promise.resolve(clean);
  var cacheKey = "core7_talk_i18n_v1";
  try {
    var cache = JSON.parse(localStorage.getItem(cacheKey) || "{}");
    var hit = cache[lang + "::" + clean];
    if (hit && hit.text) return Promise.resolve(hit.text);
  } catch (e) {}
  if (!endpoint || typeof fetch !== "function") return Promise.resolve(clean);
  return fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: clean,
      target: lang,
      country: window.ST_ISO.country,
      at: new Date().toISOString()
    })
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      var out = (data && (data.translatedText || data.translation || data.text)) || clean;
      try {
        var store = JSON.parse(localStorage.getItem(cacheKey) || "{}");
        store[lang + "::" + clean] = { text: out, at: new Date().toISOString() };
        localStorage.setItem(cacheKey, JSON.stringify(store));
      } catch (e) {}
      return out;
    })
    .catch(function () { return clean; });
};

window.stGetMaxCameraProfile = function (freqHz, stepN) {
  var drv = (typeof window.ZUMS_DRIVER === "function")
    ? window.ZUMS_DRIVER(freqHz || 479.50, stepN || 0)
    : { K: 10, Z_uc: 0.497, expFactor: 1 };
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var baseBps = saveData ? 2500000 : 8000000;
  var scaledBps = Math.round(Math.min(12000000, Math.max(2500000, baseBps * (drv.expFactor || 1))));
  return {
    constraints: {
      video: {
        width: { ideal: saveData ? 1280 : 3840 },
        height: { ideal: saveData ? 720 : 2160 },
        frameRate: { ideal: saveData ? 30 : 60, max: 60 },
        facingMode: "user"
      },
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        sampleRate: 48000
      }
    },
    recorderOptions: {
      videoBitsPerSecond: scaledBps,
      audioBitsPerSecond: 192000
    },
    driver: drv
  };
};
window.stBoostVideoTrack = function (stream, freqHz, stepN) {
  var prof = window.stGetMaxCameraProfile(freqHz, stepN);
  var track = stream && stream.getVideoTracks ? stream.getVideoTracks()[0] : null;
  if (!track || !track.applyConstraints) return Promise.resolve(prof);
  var caps = track.getCapabilities ? track.getCapabilities() : {};
  var target = {
    width: caps.width && caps.width.max ? caps.width.max : prof.constraints.video.width.ideal,
    height: caps.height && caps.height.max ? caps.height.max : prof.constraints.video.height.ideal,
    frameRate: caps.frameRate && caps.frameRate.max ? Math.min(60, caps.frameRate.max) : 30
  };
  return track.applyConstraints(target).then(function () { return prof; }).catch(function () { return prof; });
};

window.stBuildClipUrl = function (clipId) {
  var u = new URL(window.location.href);
  if (clipId !== undefined && clipId !== null && String(clipId) !== "") {
    u.searchParams.set("clip", String(clipId));
  }
  return u.toString();
};
window.stGetRequestedClip = function () {
  try {
    return new URLSearchParams(window.location.search).get("clip") || "";
  } catch (e) {
    return "";
  }
};
window.stShareClip = function (clip) {
  var cid = (clip && (clip.id || clip.title)) || "featured";
  var url = window.stBuildClipUrl(cid);
  var label = ((clip && clip.creator) ? clip.creator + ": " : "") + ((clip && clip.title) || "ZorMeLo StreamTalk");
  var text = label + " — " + url;
  if (navigator.share) {
    return navigator.share({ title: "ZorMeLo StreamTalk", text: label, url: url }).catch(function () { return url; });
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(function () {});
  }
  return Promise.resolve("https://wa.me" + encodeURIComponent(text));
};
window.stPinProduct = function (clipId, title, priceGhs) {
  var key = "core7_talk_products_v1";
  var item = {
    clipId: String(clipId || "featured"),
    title: String(title || "Featured Item").trim(),
    price: Number(priceGhs || 0),
    currency: (window.ST_ISO && window.ST_ISO.currency) || "GHS",
    country: (window.ST_ISO && window.ST_ISO.country) || "GH",
    updatedAt: new Date().toISOString()
  };
  try {
    var map = JSON.parse(localStorage.getItem(key) || "{}");
    map[item.clipId] = item;
    localStorage.setItem(key, JSON.stringify(map));
  } catch (e) {}
  return item;
};
window.stGetPinnedProduct = function (clipId) {
  try {
    var map = JSON.parse(localStorage.getItem("core7_talk_products_v1") || "{}");
    return map[String(clipId || "featured")] || null;
  } catch (e) {
    return null;
  }
};
window.stRenderPinnedBadge = function (clipId) {
  var p = window.stGetPinnedProduct(clipId);
  if (!p) return "";
  var priceTxt = (typeof window.stFormatIsoPrice === "function")
    ? window.stFormatIsoPrice(p.price, p.currency)
    : (p.currency + " " + Number(p.price || 0).toFixed(2));
  var safeTitle = String(p.title).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return '<button type="button" onclick="if(typeof window.openZmlMonetizeModal)openZmlMonetizeModal()" style="background:#f59e0b;color:#111827;border:none;border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;">Shop: ' + safeTitle + ' • ' + priceTxt + ' (₵)</button>';
};

