(function () {
  const K_CONSTANT = 10;
  let streamViewCount = 1;
  let streamTipsTotal = 0;
  let studioRecorder = null;
  let studioChunks = [];
  let studioSpeechRec = null;
  let studioAutoCaption = '';
  let hudAnimId = null;
  let audioAnalyser = null;
  let audioDataArray = null;
  let particles = [];
  let pollVotes = { yes: 14, no: 2 };

  const streamComments = [
    { user: '@volta_node', text: 'Live telemetry canvas + zero-disk HD stream is locked at 60fps!', time: '17:37Z' }
  ];

  async function computeSha256Short(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf)).slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      }
    } catch (e) {}
    return Math.random().toString(36).slice(2, 10).toUpperCase();
  }

  function spawnCanvasParticles(label, color) {
    for (let i = 0; i < K_CONSTANT; i++) {
      particles.push({
        x: 40 + Math.random() * 220,
        y: 120,
        vy: -(1.2 + Math.random() * 1.8),
        alpha: 1.0,
        label,
        color
      });
    }
  }

  function attachAudioVisualizer(stream) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const src = ctx.createMediaStreamSource(stream);
      audioAnalyser = ctx.createAnalyser();
      audioAnalyser.fftSize = 32;
      src.connect(audioAnalyser);
      audioDataArray = new Uint8Array(audioAnalyser.frequencyBinCount);
    } catch (e) {}
  }

  function startRealtimeTelemetryCanvas() {
    const canvas = document.getElementById('streamTelemetryCanvas');
    if (!canvas) return;
    if (hudAnimId) cancelAnimationFrame(hudAnimId);

    const ctx = canvas.getContext('2d');
    let lastFrameTime = performance.now();
    let fps = 60;

    function drawLoop(now) {
      if (!document.getElementById('streamTelemetryCanvas')) return;
      const dt = now - lastFrameTime;
      if (dt > 0) fps = Math.round(0.9 * fps + 0.1 * (1000 / dt));
      lastFrameTime = now;

      const w = canvas.width = canvas.offsetWidth || 320;
      const h = canvas.height = 135;
      ctx.clearRect(0, 0, w, h);

      // Background grid lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }

      // Top real-time telemetry strip
      const utc = new Date().toISOString().slice(11, 22) + 'Z';
      const topRate = document.body.innerText.match(/([0-9,]+\.[0-9]+)\s*b\/t/);
      const btVal = topRate ? topRate[1] + ' b/t' : '1.2 Mbps';

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`● LIVE TELEMETRY | ${utc}`, 10, 16);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`${fps} FPS | ${btVal} | K=${K_CONSTANT}`, 10, 30);

      // K=10 Real-Time Audio Spectrum Bars
      if (audioAnalyser && audioDataArray) {
        audioAnalyser.getByteFrequencyData(audioDataArray);
      }
      const barW = Math.max(10, Math.floor((w - 20 - (K_CONSTANT - 1) * 4) / K_CONSTANT));
      for (let k = 0; k < K_CONSTANT; k++) {
        const amp = audioDataArray
          ? (audioDataArray[k] / 255) * 65
          : (12 + Math.abs(Math.sin(now * 0.004 + k * 0.7)) * 34);
        const bx = 10 + k * (barW + 4);
        const by = h - 14 - amp;
        ctx.fillStyle = k % 2 === 0 ? 'rgba(16, 185, 129, 0.85)' : 'rgba(56, 189, 248, 0.85)';
        ctx.fillRect(bx, by, barW, amp);
      }

      // Floating real-time reaction particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.vy;
        p.alpha -= 0.015;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(p.label, p.x, p.y);
        ctx.globalAlpha = 1.0;
      }

      hudAnimId = requestAnimationFrame(drawLoop);
    }

    hudAnimId = requestAnimationFrame(drawLoop);
  }

  function renderStreamComments() {
    const listEl = document.getElementById('streamTalkCommentList');
    if (!listEl) return;
    listEl.innerHTML = streamComments.slice(-6).map(c => `
      <div style="font-size:11px;padding:5px 8px;background:#020617;border-radius:7px;margin-bottom:4px;color:#e2e8f0;">
        <strong style="color:#38bdf8;">${c.user}</strong> <span style="color:#64748b;font-size:9.5px;">${c.time}</span>: ${c.text}
      </div>
    `).join('');
  }

  function updatePollUI() {
    const total = pollVotes.yes + pollVotes.no || 1;
    const yesPct = Math.round((pollVotes.yes / total) * 100);
    const bar = document.getElementById('streamPollYesBar');
    const lbl = document.getElementById('streamPollStats');
    if (bar) bar.style.width = `${yesPct}%`;
    if (lbl) lbl.textContent = `YES ${yesPct}% (${pollVotes.yes}) · NO ${100 - yesPct}% (${pollVotes.no})`;
  }

  function tipCreatorGHS(amount) {
    streamTipsTotal += amount;
    if (navigator.vibrate) { try { navigator.vibrate([90, 40, 140]); } catch (e) {} }
    spawnCanvasParticles(`+₵${amount}`, '#10b981');
    const tipStatus = document.getElementById('streamTipTotalBadge');
    if (tipStatus) tipStatus.textContent = `Vault Tips: ₵${streamTipsTotal.toFixed(2)} (0% Fee)`;
    streamComments.push({
      user: 'You (@core7_node)',
      text: `💸 Sent ₵${amount.toFixed(2)} Zero-Fee Vault Tip!`,
      time: new Date().toISOString().slice(11, 16) + 'Z'
    });
    renderStreamComments();
  }

  function downloadActiveStream() {
    const video = document.querySelector('video');
    if (video && video.src) {
      const a = document.createElement('a');
      a.href = video.src;
      a.download = `zormelo-streamtalk-${Date.now()}.webm`;
      a.click();
      return;
    }
    const canvas = document.getElementById('streamTelemetryCanvas');
    if (canvas) {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = `zormelo-telemetry-hud-${Date.now()}.png`;
      a.click();
    }
  }

  async function toggleVerticalStudio(btn) {
    const previewBox = document.getElementById('streamStudioPreview');
    if (studioRecorder && studioRecorder.state === 'recording') {
      studioRecorder.stop();
      if (studioSpeechRec) { try { studioSpeechRec.stop(); } catch (e) {} }
      btn.textContent = '🎬 Record Vertical Clip';
      btn.style.background = '#0284c7';
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', aspectRatio: { ideal: 0.5625 } },
        audio: true
      });
      attachAudioVisualizer(stream);
      studioChunks = [];
      studioAutoCaption = '';
      studioRecorder = new MediaRecorder(stream);
      studioRecorder.ondataavailable = e => { if (e.data.size > 0) studioChunks.push(e.data); };

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        studioSpeechRec = new SR();
        studioSpeechRec.continuous = true;
        studioSpeechRec.interimResults = true;
        studioSpeechRec.lang = 'en-GH';
        studioSpeechRec.onresult = (ev) => {
          let txt = '';
          for (let i = ev.resultIndex; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
          if (txt.trim()) studioAutoCaption = txt.trim();
        };
        try { studioSpeechRec.start(); } catch (e) {}
      }

      if (previewBox) {
        previewBox.style.display = 'block';
        previewBox.innerHTML = `<video id="studioLiveVid" autoplay muted playsinline style="width:100%;max-height:220px;border-radius:10px;background:#000;object-fit:cover;"></video><div style="font-size:10.5px;color:#ef4444;font-weight:700;margin-top:4px;">● RECORDING LIVE STAGE + AUDIO SPECTRUM + ISO 639 CC...</div>`;
        document.getElementById('studioLiveVid').srcObject = stream;
      }

      studioRecorder.onstop = async () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(studioChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const hash = await computeSha256Short(url + Date.now());
        if (previewBox) {
          previewBox.innerHTML = `
            <div style="display:flex;justify-content:space-between;font-size:10px;color:#10b981;margin-bottom:4px;">
              <span>✔ VERTICAL CLIP READY • 0% FEE CREATOR STAMP</span>
              <span>SHA256:${hash}</span>
            </div>
            <video controls src="${url}" style="width:100%;max-height:220px;border-radius:10px;background:#000;"></video>
            <div style="font-size:11px;color:#cbd5e1;margin-top:4px;"><strong>ISO 639 CC:</strong> ${studioAutoCaption || 'Live voice track captured.'}</div>
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button type="button" id="publishClipWorldBtn" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">📡 Dispatch to Pulse</button>
              <a href="${url}" download="zormelo-streamtalk-${Date.now()}.webm" style="flex:1;text-align:center;text-decoration:none;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">⬇️ Save Clip</a>
            </div>
          `;
          document.getElementById('publishClipWorldBtn').onclick = () => {
            sessionStorage.setItem('zormelo_pulse_pending_dispatch', `[STREAMTALK LIVE • SHA256:${hash}] ${studioAutoCaption || 'New vertical video published on StreamTalk.'}`);
            if (typeof window.openScreen === 'function') window.openScreen('pulse');
            else alert('StreamTalk Creator Clip dispatched to Pulse!');
          };
        }
      };

      studioRecorder.start(250);
      btn.textContent = '⏹️ Stop & Preview Clip';
      btn.style.background = '#dc2626';
    } catch (e) {
      alert('Camera/Mic access required for StreamTalk Studio: ' + e.message);
    }
  }

  function enhanceStreamTalkUI() {
    const loadVideoBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Load Video')
    );
    if (!loadVideoBtn || document.getElementById('streamTalkProSuite')) return;

    const nextBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Next Stream')
    );
    if (nextBtn && !nextBtn.dataset.k10Hooked) {
      nextBtn.dataset.k10Hooked = '1';
      nextBtn.addEventListener('click', () => {
        streamViewCount++;
        spawnCanvasParticles('⏭️ NEXT', '#38bdf8');
        const counterEl = document.getElementById('streamK10Counter');
        if (counterEl) {
          const mod = streamViewCount % K_CONSTANT;
          counterEl.textContent = mod === 0
            ? `K=${K_CONSTANT} CYCLE COMPLETE • 0-ALGO CHECKPOINT`
            : `Stream ${streamViewCount} (Cycle ${mod}/${K_CONSTANT})`;
        }
      });
    }

    const voteBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Vote')
    );
    if (voteBtn && !voteBtn.dataset.voteCanvasHooked) {
      voteBtn.dataset.voteCanvasHooked = '1';
      voteBtn.addEventListener('click', () => spawnCanvasParticles('★ VOTE', '#fbbf24'));
    }

    const gridContainer = loadVideoBtn.parentElement;
    const suite = document.createElement('div');
    suite.id = 'streamTalkProSuite';
    suite.style.cssText = 'margin-top:10px;padding:12px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;';
    suite.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:4px;">
        <span style="font-size:11px;font-weight:700;color:#38bdf8;">REAL-TIME TELEMETRY CANVAS &amp; K=${K_CONSTANT} SPECTRUM</span>
        <span id="streamTipTotalBadge" style="font-size:10.5px;font-weight:700;color:#10b981;">Vault Tips: ₵0.00 (0% Fee)</span>
      </div>

      <canvas id="streamTelemetryCanvas" style="width:100%;height:135px;background:#020617;border:1px solid #1e293b;border-radius:10px;display:block;margin-bottom:8px;"></canvas>

      <div style="background:#0b1324;border:1px solid #1e293b;border-radius:8px;padding:8px;margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#94a3b8;margin-bottom:4px;">
          <span>LIVE STAGE POLL: Boost Edge Relay Bandwidth?</span>
          <span id="streamPollStats">YES 88% (14) · NO 12% (2)</span>
        </div>
        <div style="height:6px;background:#1e293b;border-radius:4px;overflow:hidden;margin-bottom:6px;">
          <div id="streamPollYesBar" style="width:88%;height:100%;background:#10b981;transition:width 0.25s;"></div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" id="pollYesBtn" style="flex:1;background:#065f46;color:#a7f3d0;border:none;border-radius:6px;padding:5px;font-size:10.5px;font-weight:700;">👍 Vote YES</button>
          <button type="button" id="pollNoBtn" style="flex:1;background:#1e293b;color:#cbd5e1;border:none;border-radius:6px;padding:5px;font-size:10.5px;font-weight:700;">👎 Vote NO</button>
        </div>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
        <button type="button" id="tipGhs5Btn" style="flex:1;background:#065f46;color:#a7f3d0;border:1px solid #10b981;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">💸 Tip ₵5</button>
        <button type="button" id="tipGhs20Btn" style="flex:1;background:#065f46;color:#a7f3d0;border:1px solid #10b981;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">💸 Tip ₵20</button>
        <button type="button" id="streamCleanSaveBtn" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">⬇️ Clean Save</button>
      </div>

      <button type="button" id="streamStudioBtn" style="width:100%;background:#0284c7;color:#fff;border:none;border-radius:9px;padding:9px;font-size:12px;font-weight:700;margin-bottom:8px;">🎬 Record Vertical Clip (Live Canvas + Auto-CC)</button>
      <div id="streamStudioPreview" style="display:none;margin-bottom:8px;padding:8px;background:#0b1324;border:1px solid #334155;border-radius:10px;"></div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-size:10px;color:#94a3b8;font-weight:700;">LIVE STAGE COMMENTS</span>
        <span id="streamK10Counter" style="font-size:10px;color:#fbbf24;">Stream 1 (Cycle 1/${K_CONSTANT})</span>
      </div>
      <div id="streamTalkCommentList" style="max-height:110px;overflow-y:auto;margin-bottom:6px;"></div>
      <div style="display:flex;gap:6px;">
        <input id="streamCommentInput" placeholder="Add live stage comment..." style="flex:1;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px 9px;font-size:11px;" />
        <button type="button" id="streamCommentPostBtn" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:7px 11px;font-size:11px;font-weight:700;">Post</button>
      </div>
    `;
    gridContainer.parentElement.insertBefore(suite, gridContainer.nextSibling);

    document.getElementById('pollYesBtn').onclick = () => { pollVotes.yes++; updatePollUI(); spawnCanvasParticles('👍 YES', '#10b981'); };
    document.getElementById('pollNoBtn').onclick = () => { pollVotes.no++; updatePollUI(); spawnCanvasParticles('👎 NO', '#f87171'); };
    document.getElementById('tipGhs5Btn').onclick = () => tipCreatorGHS(5);
    document.getElementById('tipGhs20Btn').onclick = () => tipCreatorGHS(20);
    document.getElementById('streamCleanSaveBtn').onclick = downloadActiveStream;
    document.getElementById('streamStudioBtn').onclick = (e) => toggleVerticalStudio(e.currentTarget);

    const postComment = () => {
      const inp = document.getElementById('streamCommentInput');
      const txt = inp.value.trim();
      if (!txt) return;
      inp.value = '';
      spawnCanvasParticles('💬', '#38bdf8');
      streamComments.push({ user: 'You (@core7_node)', text: txt, time: new Date().toISOString().slice(11, 16) + 'Z' });
      renderStreamComments();
    };
    document.getElementById('streamCommentPostBtn').onclick = postComment;
    document.getElementById('streamCommentInput').onkeydown = (e) => { if (e.key === 'Enter') postComment(); };

    renderStreamComments();
    startRealtimeTelemetryCanvas();
  }

  const obs = new MutationObserver(enhanceStreamTalkUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();
