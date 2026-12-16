(function () {
  const quals = ['HD', '4K-ZUF', 'SAVER'];
  let qIdx = 0;

  function getStageVideos() {
    try { return JSON.parse(localStorage.getItem('zml_stage_videos') || '[]'); }
    catch (e) { return []; }
  }

  function saveStageVideos(list) {
    localStorage.setItem('zml_stage_videos', JSON.stringify(list.slice(0, 30)));
    renderStageVideos();
  }

  window.stNextStream = function () {
    const list = getStageVideos();
    const desc = document.getElementById('stDesc');
    if (list.length > 0) {
      const next = list[Math.floor(Math.random() * list.length)];
      if (desc) desc.textContent = `Playing: ${next.title} (${next.src})`;
      playStageVideo(next.src);
    } else if (desc) {
      desc.textContent = 'Synced to Edge Relay Channel #' + Math.floor(100 + Math.random() * 900) + ' • Zero-Disk Stream';
    }
  };

  window.stVoteStage = function () {
    const v = document.getElementById('stVotes');
    if (v) v.textContent = String((parseInt(v.textContent, 10) || 128) + 1);
  };

  window.stCycleQuality = function () {
    qIdx = (qIdx + 1) % quals.length;
    const lbl = document.getElementById('stQualLbl');
    if (lbl) lbl.textContent = quals[qIdx];
  };

  window.stLoadVideo = function (file) {
    if (file) {
      const url = URL.createObjectURL(file);
      const list = getStageVideos();
      list.unshift({ id: 'vid_' + Date.now(), title: file.name, src: url, ts: new Date().toISOString().slice(11, 19) + 'Z' });
      saveStageVideos(list);
      playStageVideo(url);
      return;
    }
    const path = prompt('Enter Video Stream Path / URL (https://...mp4):');
    if (!path || !path.trim()) return;
    const title = prompt('Enter Video Title:', 'CoRe7 Stage Broadcast') || 'CoRe7 Stage Broadcast';
    const list = getStageVideos();
    list.unshift({ id: 'vid_' + Date.now(), title: title.trim(), src: path.trim(), ts: new Date().toISOString().slice(11, 19) + 'Z' });
    saveStageVideos(list);
    playStageVideo(path.trim());
  };

  window.stDeleteVideo = function (id) {
    saveStageVideos(getStageVideos().filter(v => v.id !== id));
  };

  function playStageVideo(src) {
    const screen = document.getElementById('activeScreen');
    if (!screen) return;
    let vid = screen.querySelector('video');
    if (!vid) {
      vid = document.createElement('video');
      vid.controls = true;
      vid.playsInline = true;
      vid.style.cssText = 'width:100%;border-radius:12px;margin-top:10px;background:#000;max-height:260px;';
      screen.prepend(vid);
    }
    vid.src = src;
    vid.play().catch(() => {});
  }

  function renderStageVideos() {
    const screen = document.getElementById('activeScreen');
    if (!screen || (!screen.innerText.includes('StreamTalk') && !screen.innerText.includes('ZorMeLo Tube'))) return;

    // Add Set Video Path button on StreamTalk / Tube
    const loadBtn = Array.from(screen.querySelectorAll('button, label')).find(b => /Load Video|Load Broadcast/i.test(b.textContent));
    if (loadBtn && !document.getElementById('stVideoPathBtn')) {
      const pBtn = document.createElement('button');
      pBtn.id = 'stVideoPathBtn';
      pBtn.type = 'button';
      pBtn.style.cssText = 'background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px 12px;font-weight:700;font-size:12px;margin-top:8px;width:100%;';
      pBtn.textContent = '🔗 Publish Video Path (URL / Stream)';
      pBtn.onclick = () => window.stLoadVideo(null);
      loadBtn.parentElement.appendChild(pBtn);
    }

    let box = document.getElementById('zmlStageVideoQueue');
    if (!box) {
      box = document.createElement('div');
      box.id = 'zmlStageVideoQueue';
      box.style.cssText = 'margin-top:12px;display:flex;flex-direction:column;gap:8px;';
      screen.appendChild(box);
    }

    const list = getStageVideos();
    box.innerHTML = list.map(v => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="min-width:0;flex:1;">
          <div style="font-size:13px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🎬 ${v.title}</div>
          <div style="font-size:11px;color:#38bdf8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${v.src}</div>
        </div>
        <button type="button" onclick="stDeleteVideo('${v.id}')" style="background:#450a0a;color:#fca5a5;border:1px solid #ef4444;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:700;">🗑 Delete</button>
      </div>
    `).join('');
  }

  new MutationObserver(renderStageVideos).observe(document.documentElement, { childList: true, subtree: true });
})();
