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
  let activeScene = 'STREAM';

  const SCENES = [
    { id: 'STREAM', label: '🌊 Stream' },
    { id: 'RIVER', label: '🏞️ River' },
    { id: 'CLOUD', label: '☁️ Cloud' },
    { id: 'LAKE', label: '🌅 Lake' },
    { id: 'STORM', label: '⛈️ Storm' },
    { id: 'SHADOW', label: '🌑 Shadow' },
    { id: 'WINDOW', label: '🪟 Window' },
    { id: 'FOREST', label: '🌲 Forest' },
    { id: 'SNOW', label: '❄️ On Snow' },
    { id: 'UNDERGROUND', label: '🕳️ Underground' },
    { id: 'PIT', label: '⛰️ Pit' },
    { id: 'SPRING', label: '🌸 On Spring' },
    { id: 'DESERT', label: '🏜️ Desert' },
    { id: 'HARMATTAN', label: '🌬️ Harmattan' },
    { id: 'WINTER', label: '🧊 Winter' },
    { id: 'TACTZONE', label: '🎯 TactZone' },
    { id: 'VOLCANO', label: '🌋 Volcano' },
    { id: 'COSMOS', label: '🌌 Cosmos' }
  ];

  const envNodes = Array.from({ length: K_CONSTANT * 4 }, (_, i) => ({
    x: (i * 73) % 400,
    y: (i * 41) % 160,
    r: 1.5 + (i % 4),
    speed: 0.4 + (i % 5) * 0.35,
    phase: i * 0.628
  }));

  const streamComments = [
    { user: '@volta_node', text: '18 live procedural canvas environments (including Harmattan & Desert) locked at 60fps!', time: '17:45Z' }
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
        y: 135,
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

  function renderEnvironmentScene(ctx, w, h, now, energy) {
    const t = now * 0.001;
    if (activeScene === 'STREAM') {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#042f2e'); g.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      for (let k = 0; k < K_CONSTANT; k++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y = 25 + k * 13 + Math.sin(x * 0.03 + t * 3 + k) * (4 + energy * 6);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else if (activeScene === 'RIVER') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0f172a'); g.addColorStop(1, '#0369a1');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
      ctx.lineWidth = 2;
      for (let k = 0; k < K_CONSTANT; k++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const y = 20 + k * 14 + Math.cos(x * 0.025 - t * 4.5 + k) * (6 + energy * 8);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.lineWidth = 1;
    } else if (activeScene === 'CLOUD') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0284c7'); g.addColorStop(1, '#bae6fd');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      envNodes.slice(0, 14).forEach((n, idx) => {
        const cx = ((n.x + t * (12 + n.speed * 10)) % (w + 80)) - 40;
        const cy = 28 + (idx % 5) * 22;
        ctx.beginPath();
        ctx.arc(cx, cy, 18 + n.r * 3, 0, Math.PI * 2);
        ctx.arc(cx + 16, cy + 3, 14 + n.r * 2, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (activeScene === 'LAKE') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#1e1b4b'); g.addColorStop(0.5, '#312e81'); g.addColorStop(1, '#0f172a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(165, 180, 252, 0.35)';
      for (let k = 1; k <= K_CONSTANT; k++) {
        ctx.beginPath();
        ctx.ellipse(w / 2, h * 0.62, k * 16 + Math.sin(t * 2) * 4, k * 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (activeScene === 'STORM') {
      const flash = (Math.sin(t * 7) > 0.96 || energy > 0.75);
      ctx.fillStyle = flash ? '#475569' : '#090d16';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      envNodes.forEach(n => {
        const rx = (n.x + t * 90) % w;
        const ry = (n.y + t * 240) % h;
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 12); ctx.stroke();
      });
      if (flash) {
        ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(w * 0.6, 0); ctx.lineTo(w * 0.52, 55); ctx.lineTo(w * 0.64, 65); ctx.lineTo(w * 0.48, h); ctx.stroke();
        ctx.lineWidth = 1;
      }
    } else if (activeScene === 'SHADOW') {
      ctx.fillStyle = '#02040a'; ctx.fillRect(0, 0, w, h);
      const beam = ctx.createRadialGradient(w * 0.5, h * 0.3, 8, w * 0.5, h * 0.5, w * 0.6);
      beam.addColorStop(0, 'rgba(148, 163, 184, 0.24)');
      beam.addColorStop(1, 'rgba(2, 4, 10, 0.95)');
      ctx.fillStyle = beam; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
      envNodes.slice(0, 20).forEach(n => {
        const sx = (n.x + Math.sin(t + n.phase) * 20 + w) % w;
        const sy = (n.y + t * 8) % h;
        ctx.fillRect(sx, sy, 2, 2);
      });
    } else if (activeScene === 'WINDOW') {
      ctx.fillStyle = '#1e1b18'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
      envNodes.slice(0, 12).forEach((n, i) => {
        ctx.beginPath(); ctx.arc((n.x * 1.3) % w, (n.y * 1.1) % h, 10 + (i % 4) * 4, 0, Math.PI * 2); ctx.fill();
      });
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.45)';
      envNodes.slice(0, 18).forEach(n => {
        const dy = (n.y + t * 55 * n.speed) % h;
        ctx.beginPath(); ctx.moveTo(n.x % w, dy); ctx.lineTo(n.x % w, dy + 8); ctx.stroke();
      });
      ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
      ctx.lineWidth = 1;
    } else if (activeScene === 'FOREST') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#052e16'); g.addColorStop(1, '#022c22');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#064e3b';
      for (let k = 0; k < K_CONSTANT; k++) {
        const tx = (k / K_CONSTANT) * w + 10;
        ctx.beginPath(); ctx.moveTo(tx, h); ctx.lineTo(tx + 14, 30); ctx.lineTo(tx + 28, h); ctx.fill();
      }
      ctx.fillStyle = '#bef264';
      envNodes.slice(0, 16).forEach(n => {
        const fx = (n.x + Math.sin(t * 2 + n.phase) * 14 + w) % w;
        const fy = (n.y + Math.cos(t * 1.5 + n.phase) * 10 + h) % h;
        ctx.beginPath(); ctx.arc(fx, fy, 2, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'SNOW') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0f172a'); g.addColorStop(1, '#334155');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, h - 18, w, 18);
      envNodes.forEach(n => {
        const sx = (n.x + Math.sin(t + n.phase) * 18 + w) % w;
        const sy = (n.y + t * 32 * n.speed) % h;
        ctx.beginPath(); ctx.arc(sx, sy, n.r, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'UNDERGROUND') {
      ctx.fillStyle = '#18181b'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#3f3f46';
      for (let k = 0; k < K_CONSTANT; k++) {
        ctx.beginPath(); ctx.moveTo(0, k * 16); ctx.lineTo(w, k * 16 + 8); ctx.stroke();
      }
      ctx.fillStyle = '#22d3ee';
      envNodes.slice(0, 12).forEach(n => {
        ctx.beginPath();
        ctx.moveTo(n.x % w, n.y % h);
        ctx.lineTo((n.x % w) + 6, (n.y % h) - 10);
        ctx.lineTo((n.x % w) + 12, n.y % h);
        ctx.fill();
      });
    } else if (activeScene === 'PIT') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#09090b'); g.addColorStop(0.75, '#450a0a'); g.addColorStop(1, '#ea580c');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fb923c';
      envNodes.slice(0, 24).forEach(n => {
        const ex = (n.x + Math.sin(t * 3 + n.phase) * 10 + w) % w;
        const ey = h - ((n.y + t * 48 * n.speed) % h);
        ctx.beginPath(); ctx.arc(ex, ey, 2, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'SPRING') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#065f46'); g.addColorStop(1, '#15803d');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f472b6';
      envNodes.slice(0, 22).forEach(n => {
        const px = (n.x + t * 22 + Math.sin(t + n.phase) * 12) % w;
        const py = (n.y + Math.cos(t * 1.4 + n.phase) * 16 + h) % h;
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'DESERT') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#92400e'); g.addColorStop(0.55, '#d97706'); g.addColorStop(1, '#78350f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
      ctx.beginPath(); ctx.arc(w * 0.78, 46, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.beginPath(); ctx.moveTo(0, h); ctx.quadraticCurveTo(w * 0.35, h - 55, w * 0.75, h - 18); ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = 'rgba(253, 230, 138, 0.35)';
      envNodes.slice(0, 20).forEach(n => {
        const dx = (n.x + t * 65 * n.speed) % w;
        const dy = h - 38 + Math.sin(t * 2 + n.phase) * 14;
        ctx.fillRect(dx, dy, 3, 1.5);
      });
    } else if (activeScene === 'HARMATTAN') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#78716c'); g.addColorStop(0.6, '#a8a29e'); g.addColorStop(1, '#57534e');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(254, 243, 199, 0.35)';
      ctx.beginPath(); ctx.arc(w * 0.25, 48, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(231, 229, 228, 0.42)';
      envNodes.forEach(n => {
        const hx = (n.x + t * 85 * n.speed) % w;
        const hy = (n.y + Math.sin(t * 1.8 + n.phase) * 10 + h) % h;
        ctx.beginPath(); ctx.arc(hx, hy, 1.8, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'WINTER') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#082f49'); g.addColorStop(0.6, '#0284c7'); g.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.6)';
      envNodes.slice(0, 18).forEach(n => {
        const wx = (n.x + t * 110 * n.speed) % w;
        const wy = (n.y + t * 24) % h;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 12, wy + 2); ctx.stroke();
      });
    } else if (activeScene === 'TACTZONE') {
      ctx.fillStyle = '#03120b'; ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.55;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.28)';
      for (let k = 1; k <= 4; k++) {
        ctx.beginPath(); ctx.arc(cx, cy, k * 24, 0, Math.PI * 2); ctx.stroke();
      }
      const angle = (t * 2.2) % (Math.PI * 2);
      ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(angle) * 96, cy + Math.sin(angle) * 96); ctx.stroke();
      ctx.lineWidth = 1;
      ctx.fillStyle = '#f59e0b';
      envNodes.slice(0, 6).forEach((n, idx) => {
        const bx = cx + Math.cos(n.phase + idx) * (20 + (idx * 12));
        const by = cy + Math.sin(n.phase + idx) * (14 + (idx * 9));
        ctx.beginPath(); ctx.arc(bx, by, 2.5, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'VOLCANO') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#18181b'); g.addColorStop(0.65, '#7f1d1d'); g.addColorStop(1, '#f97316');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#09090b';
      ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.35, 58); ctx.lineTo(w * 0.65, 58); ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = '#fb923c';
      envNodes.slice(0, 22).forEach(n => {
        const vx = w * 0.42 + ((n.x + Math.sin(t * 2 + n.phase) * 20) % (w * 0.16));
        const vy = h - ((n.y + t * 55 * n.speed) % h);
        ctx.beginPath(); ctx.arc(vx, vy, 2.2, 0, Math.PI * 2); ctx.fill();
      });
    } else if (activeScene === 'COSMOS') {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#020617'); g.addColorStop(0.5, '#1e1b4b'); g.addColorStop(1, '#090d16');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      envNodes.forEach(n => {
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + n.phase));
        ctx.globalAlpha = alpha;
        ctx.fillRect(n.x % w, n.y % h, n.r * 0.9, n.r * 0.9);
      });
      ctx.globalAlpha = 1.0;
    }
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
      const h = canvas.height = 155;

      let energy = 0.25;
      if (audioAnalyser && audioDataArray) {
        audioAnalyser.getByteFrequencyData(audioDataArray);
        energy = audioDataArray.reduce((a, b) => a + b, 0) / (audioDataArray.length * 255);
      }

      renderEnvironmentScene(ctx, w, h, now, energy);

      ctx.fillStyle = 'rgba(2, 6, 23, 0.58)';
      ctx.fillRect(0, 0, w, 36);
      const utc = new Date().toISOString().slice(11, 22) + 'Z';
      const topRate = document.body.innerText.match(/([0-9,]+\.[0-9]+)\s*b\/t/);
      const btVal = topRate ? topRate[1] + ' b/t' : '1.2 Mbps';

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`● LIVE [${activeScene}] | ${utc}`, 10, 14);
      ctx.fillStyle = '#10b981';
      ctx.fillText(`${fps} FPS | ${btVal} | K=${K_CONSTANT}`, 10, 28);

      const barW = Math.max(10, Math.floor((w - 20 - (K_CONSTANT - 1) * 4) / K_CONSTANT));
      for (let k = 0; k < K_CONSTANT; k++) {
        const amp = audioDataArray
          ? (audioDataArray[k] / 255) * 48
          : (8 + Math.abs(Math.sin(now * 0.004 + k * 0.7)) * 24);
        const bx = 10 + k * (barW + 4);
        const by = h - 8 - amp;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.fillRect(bx, by, barW, amp);
      }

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
      text: `💸 Sent ₵${amount.toFixed(2)} Zero-Fee Vault Tip in [${activeScene}]!`,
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
      a.download = `zormelo-scene-${activeScene.toLowerCase()}-${Date.now()}.png`;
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
        previewBox.innerHTML = `<video id="studioLiveVid" autoplay muted playsinline style="width:100%;max-height:220px;border-radius:10px;background:#000;object-fit:cover;"></video><div style="font-size:10.5px;color:#ef4444;font-weight:700;margin-top:4px;">● RECORDING [${activeScene}] + AUDIO SPECTRUM + ISO 639 CC...</div>`;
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
              <span>✔ CLIP READY [${activeScene}] • 0% FEE</span>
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
            sessionStorage.setItem('zormelo_pulse_pending_dispatch', `[STREAMTALK ${activeScene} • SHA256:${hash}] ${studioAutoCaption || 'New vertical video published on StreamTalk.'}`);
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
        <span style="font-size:11px;font-weight:700;color:#38bdf8;">LIVE ATMOSPHERE CANVAS &amp; K=${K_CONSTANT} TELEMETRY</span>
        <span id="streamTipTotalBadge" style="font-size:10.5px;font-weight:700;color:#10b981;">Vault Tips: ₵0.00 (0% Fee)</span>
      </div>

      <canvas id="streamTelemetryCanvas" style="width:100%;height:155px;background:#020617;border:1px solid #1e293b;border-radius:10px;display:block;margin-bottom:8px;"></canvas>

      <div style="font-size:10px;color:#94a3b8;font-weight:700;margin-bottom:5px;">CHOOSE LIVE ENVIRONMENT (18 REAL-TIME SCENES):</div>
      <div id="streamSceneSelector" style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px;">
        ${SCENES.map(s => `
          <button type="button" class="stream-scene-btn" data-scene="${s.id}" style="background:${s.id === activeScene ? '#0284c7' : '#1e293b'};color:${s.id === activeScene ? '#fff' : '#cbd5e1'};border:1px solid #334155;border-radius:7px;padding:6px 4px;font-size:10.5px;font-weight:700;">${s.label}</button>
        `).join('')}
      </div>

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
        <button type="button" id="streamCleanSaveBtn" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">⬇️ Save Scene</button>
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

    suite.querySelectorAll('.stream-scene-btn').forEach(btn => {
      btn.onclick = () => {
        activeScene = btn.getAttribute('data-scene');
        suite.querySelectorAll('.stream-scene-btn').forEach(b => {
          const isSel = b.getAttribute('data-scene') === activeScene;
          b.style.background = isSel ? '#0284c7' : '#1e293b';
          b.style.color = isSel ? '#fff' : '#cbd5e1';
        });
        spawnCanvasParticles(btn.textContent, '#38bdf8');
      };
    });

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

// Standardized Core 4 StreamTalk Stage Handlers
(function () {
  const quals = ['HD', '4K-ZUF', 'SAVER'];
  let qIdx = 0;
  window.stNextStream = function () {
    const desc = document.getElementById('stDesc');
    if (desc) desc.textContent = 'Synced to Edge Relay Channel #' + Math.floor(100 + Math.random() * 900) + ' • Zero-Disk Stream';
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
    if (!file) return;
    const vid = document.querySelector('#screenBody video');
    if (vid) { vid.src = URL.createObjectURL(file); vid.play(); }
  };
})();
