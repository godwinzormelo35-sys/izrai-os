(function () {
  const quals = ['HD', '4K-ZUF', 'SAVER'];
  let qIdx = 0;
  let feedIdx = 0;

  function getStageVideos() {
    try { return JSON.parse(localStorage.getItem('zml_stage_videos') || '[]'); }
    catch (e) { return []; }
  }

  function saveStageVideos(list) {
    localStorage.setItem('zml_stage_videos', JSON.stringify(list.slice(0, 30)));
    renderStreamTalkStage();
  }

  window.stPrevStream = function () {
    const list = getStageVideos();
    if (list.length > 0) {
      feedIdx = (feedIdx - 1 + list.length) % list.length;
      playStageVideo(list[feedIdx]);
    }
  };

  window.stNextStream = function () {
    const list = getStageVideos();
    const desc = document.getElementById('stDesc');
    if (list.length > 0) {
      feedIdx = (feedIdx + 1) % list.length;
      playStageVideo(list[feedIdx]);
    } else if (desc) {
      desc.textContent = 'Synced to Edge Relay Channel #' + Math.floor(100 + Math.random() * 900) + ' • Zero-Disk Stream';
    }
  };

  window.stVoteStage = function () {
    const v = document.getElementById('stVotes');
    const railV = document.getElementById('ttRailVotes');
    const nextVal = String((parseInt((v && v.textContent) || (railV && railV.textContent) || '128', 10) || 128) + 1);
    if (v) v.textContent = nextVal;
    if (railV) railV.textContent = nextVal;
  };

  window.stCycleQuality = function () {
    qIdx = (qIdx + 1) % quals.length;
    const lbl = document.getElementById('stQualLbl');
    const railQ = document.getElementById('ttRailQual');
    if (lbl) lbl.textContent = quals[qIdx];
    if (railQ) railQ.textContent = quals[qIdx];
  };

  window.stToggleMute = function () {
    const vid = document.getElementById('ttStageVideo');
    const btn = document.getElementById('ttMuteBtn');
    if (!vid) return;
    vid.muted = !vid.muted;
    if (btn) btn.textContent = vid.muted ? '🔇' : '🔊';
  };

  window.stLoadVideo = function (file) {
    if (file) {
      const url = URL.createObjectURL(file);
      const list = getStageVideos();
      const item = { id: 'vid_' + Date.now(), title: file.name, src: url, ts: new Date().toISOString().slice(11, 19) + 'Z' };
      list.unshift(item);
      feedIdx = 0;
      saveStageVideos(list);
      playStageVideo(item);
      return;
    }
    const path = prompt('Enter Video Stream Path / URL (https://...mp4):');
    if (!path || !path.trim()) return;
    const title = prompt('Enter Video Title:', 'CoRe7 Edge Broadcast') || 'CoRe7 Edge Broadcast';
    const list = getStageVideos();
    const item = { id: 'vid_' + Date.now(), title: title.trim(), src: path.trim(), ts: new Date().toISOString().slice(11, 19) + 'Z' };
    list.unshift(item);
    feedIdx = 0;
    saveStageVideos(list);
    playStageVideo(item);
  };

  window.stDeleteVideo = function (id) {
    feedIdx = 0;
    saveStageVideos(getStageVideos().filter(v => v.id !== id));
  };

  function playStageVideo(itemOrSrc) {
    const item = typeof itemOrSrc === 'string' ? { title: 'CoRe7 Live Stream', src: itemOrSrc } : itemOrSrc;
    const vid = document.getElementById('ttStageVideo');
    const titleEl = document.getElementById('ttStreamTitle');
    const subEl = document.getElementById('ttStreamSub');
    if (titleEl) titleEl.textContent = item.title || 'CoRe7 Edge Mesh Stream';
    if (subEl) subEl.textContent = item.src ? `LIVE STREAM • ${item.src}` : 'Edge Relay Channel #232 • Zero-Disk';
    if (vid && item.src) {
      vid.src = item.src;
      vid.play().catch(() => {});
    }
  }

  function renderStreamTalkStage() {
    const screen = document.getElementById('activeScreen');
    if (!screen) return;

    // Keep ZorMeLo Tube queue support intact
    if (screen.innerText.includes('ZorMeLo Tube') && !screen.innerText.includes('StreamTalk')) {
      return;
    }
    if (!screen.innerText.includes('StreamTalk') && screen.dataset.zmlStreamTalk !== '1') return;

    const list = getStageVideos();
    const current = list[feedIdx] || {
      title: 'CoRe7 Edge Mesh & Zero-Disk Stream',
      src: ''
    };
    const votes = (document.getElementById('stVotes') && document.getElementById('stVotes').textContent) || '128';

    if (screen.dataset.zmlStreamTalk !== '1') {
      screen.dataset.zmlStreamTalk = '1';
      screen.innerHTML = `
        <div id="ttStageShell" style="position:relative;width:100%;height:78vh;min-height:480px;max-height:760px;background:radial-gradient(circle at 30% 20%,#0f2942 0%,#050914 75%);border-radius:16px;overflow:hidden;border:1px solid #1e293b;user-select:none;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
          <!-- Full-Screen Vertical Video Layer -->
          <video id="ttStageVideo" playsinline loop autoplay muted
            onclick="this.paused ? this.play() : this.pause()"
            ondblclick="window.stVoteStage()"
            style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#020617;"></video>

          <!-- Subtle Top & Bottom Gradient Vignettes -->
          <div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(2,6,23,0.72) 0%,rgba(2,6,23,0.05) 35%,rgba(2,6,23,0.12) 60%,rgba(2,6,23,0.92) 100%);"></div>

          <!-- Top Floating Bar -->
          <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;gap:6px;z-index:4;">
            <div style="display:flex;align-items:center;gap:6px;background:rgba(15,23,42,0.72);backdrop-filter:blur(6px);padding:5px 10px;border-radius:999px;border:1px solid rgba(56,189,248,0.35);">
              <span style="width:7px;height:7px;border-radius:50%;background:#10b981;display:inline-block;"></span>
              <span style="font-size:11px;font-weight:800;letter-spacing:0.3px;">StreamTalk • For You</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button id="ttMuteBtn" type="button" onclick="window.stToggleMute()" style="background:rgba(15,23,42,0.75);color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:5px 9px;font-size:12px;">🔇</button>
              <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:rgba(15,23,42,0.75);color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;">◀ Back</button>
            </div>
          </div>

          <!-- Center Swipe Hint Pill (when no custom video loaded yet) -->
          <div id="ttEmptyHint" style="position:absolute;top:42%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none;z-index:3;">
            <div style="font-size:28px;margin-bottom:4px;">🎬</div>
            <div style="font-size:12px;font-weight:800;color:#e2e8f0;">Swipe Up ⬆️ for Next Stream</div>
            <div style="font-size:10px;color:#94a3b8;margin-top:2px;">Double-tap video to Vote • Tap + to Post</div>
          </div>

          <!-- StreamTalk Floating Right Action Rail -->
          <div style="position:absolute;right:10px;bottom:86px;display:flex;flex-direction:column;align-items:center;gap:12px;z-index:4;">
            <button type="button" onclick="window.stVoteStage()" style="background:rgba(15,23,42,0.75);border:1px solid #334155;color:#f8fafc;width:46px;height:46px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;">
              <span style="font-size:16px;line-height:1;">❤️</span>
              <span id="ttRailVotes" style="font-size:9.5px;font-weight:800;margin-top:2px;">${votes}</span>
            </button>

            <button type="button" onclick="window.stCycleQuality()" style="background:rgba(15,23,42,0.75);border:1px solid #334155;color:#38bdf8;width:46px;height:46px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;">
              <span style="font-size:14px;line-height:1;">📶</span>
              <span id="ttRailQual" style="font-size:9px;font-weight:800;margin-top:2px;">${quals[qIdx]}</span>
            </button>

            <button type="button" onclick="window.stLoadVideo(null)" style="background:#10b981;border:none;color:#042f2e;width:46px;height:46px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;font-weight:900;">
              <span style="font-size:18px;line-height:1;">➕</span>
              <span style="font-size:8.5px;font-weight:800;">URL</span>
            </button>

            <label style="background:#0284c7;color:#ffffff;width:46px;height:46px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;">
              <span style="font-size:15px;line-height:1;">📁</span>
              <span style="font-size:8.5px;font-weight:800;">File</span>
              <input type="file" accept="video/*" onchange="window.stLoadVideo(this.files[0])" style="display:none;">
            </label>

            <button type="button" onclick="window.stPrevStream()" style="background:rgba(15,23,42,0.75);border:1px solid #334155;color:#f8fafc;width:40px;height:40px;border-radius:50%;font-size:13px;padding:0;">⬆️</button>
            <button type="button" onclick="window.stNextStream()" style="background:rgba(15,23,42,0.75);border:1px solid #334155;color:#f8fafc;width:40px;height:40px;border-radius:50%;font-size:13px;padding:0;">⬇️</button>
          </div>

          <!-- Bottom Creator, Live CC & Tip Bar -->
          <div style="position:absolute;left:10px;right:64px;bottom:10px;z-index:4;">
            <div style="font-size:13px;font-weight:800;color:#ffffff;margin-bottom:2px;" id="ttStreamTitle">@core7_node • ${current.title}</div>
            <div style="font-size:10.5px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:6px;" id="ttStreamSub">
              ${current.src || 'Synced to Edge Relay Channel #232 • 0B Disk Stream'}
            </div>
            <div style="background:rgba(15,23,42,0.78);border-left:3px solid #10b981;padding:4px 8px;border-radius:6px;font-size:10.5px;color:#e2e8f0;margin-bottom:7px;">
              [ISO 639-1 CC] Real-time speech-to-text synchronized.
            </div>
            <button type="button" onclick="if(typeof openZmlMonetizeModal==='function')openZmlMonetizeModal()"
              style="width:100%;background:linear-gradient(90deg,#059669,#0284c7);color:#ffffff;border:none;border-radius:10px;padding:8px 10px;font-size:11.5px;font-weight:800;text-align:left;">
              💸 Tip Creator / PPV Pass (95% Host • From ₵2 / $0.20)
            </button>
          </div>
        </div>

        <!-- Compact Saved Queue Strip Below Stage -->
        <div id="zmlStageVideoQueue" style="margin-top:8px;display:flex;flex-direction:column;gap:6px;"></div>
      `;

      // Bind Touch Swipe Up / Down Gestures (StreamTalk navigation)
      const shell = document.getElementById('ttStageShell');
      let startY = 0;
      shell.addEventListener('touchstart', e => {
        if (e.touches && e.touches[0]) startY = e.touches[0].clientY;
      }, { passive: true });
      shell.addEventListener('touchend', e => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const diffY = startY - e.changedTouches[0].clientY;
        if (diffY > 45) window.stNextStream();       // Swipe Up -> Next Video
        else if (diffY < -45) window.stPrevStream(); // Swipe Down -> Previous Video
      }, { passive: true });

      if (current.src) playStageVideo(current);
    }

    const hint = document.getElementById('ttEmptyHint');
    if (hint) hint.style.display = current.src ? 'none' : 'block';

    const box = document.getElementById('zmlStageVideoQueue');
    if (box) {
      box.innerHTML = list.map((v, i) => `
        <div style="background:#0f172a;border:1px solid ${i === feedIdx ? '#10b981' : '#1e293b'};border-radius:10px;padding:7px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div onclick="window.stPlayIndex(${i})" style="min-width:0;flex:1;cursor:pointer;">
            <div style="font-size:12px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🎬 ${v.title}</div>
            <div style="font-size:10px;color:#38bdf8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${v.src}</div>
          </div>
          <button type="button" onclick="stDeleteVideo('${v.id}')" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">🗑️</button>
        </div>
      `).join('');
    }
  }

  window.stPlayIndex = function (i) {
    const list = getStageVideos();
    if (list[i]) {
      feedIdx = i;
      playStageVideo(list[i]);
      renderStreamTalkStage();
    }
  };

  new MutationObserver(renderStreamTalkStage).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(renderStreamTalkStage, 150);
})();
