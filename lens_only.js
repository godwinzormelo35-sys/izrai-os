(function () {
  const K_CONSTANT = 10;
  let lensMode = 'DAY';
  let lensZoom = 1.0;
  let lensRecorder = null;
  let lensChunks = [];
  let lensRecTimer = null;
  let lensRecSeconds = 0;
  let sentryActive = false;
  let sentryTimer = null;
  let prevSentryFrame = null;

  function formatRecTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function getActiveVideo() {
    return Array.from(document.querySelectorAll('video')).find(v => v.srcObject || v.offsetParent !== null) || document.querySelector('video');
  }

  function applyLensTransform(video) {
    if (!video) return;
    if (lensMode === 'NIGHT') {
      video.style.filter = 'brightness(1.65) contrast(1.35) saturate(0.85)';
    } else if (lensMode === 'DOC') {
      video.style.filter = 'grayscale(1) contrast(1.85) brightness(1.15)';
    } else {
      video.style.filter = 'brightness(1.0) contrast(1.05) saturate(1.05)';
    }
    video.style.transform = `scale(${lensZoom.toFixed(1)})`;
    video.style.transformOrigin = 'center center';
  }

  async function runK10Meter() {
    const video = getActiveVideo();
    const outBox = document.getElementById('lensK10Output');
    if (!video || !video.srcObject || video.videoWidth === 0) {
      alert('Tap "Start Camera" first to run K=10 Lux/Color Meter.');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    let sumR = 0, sumG = 0, sumB = 0, sumLum = 0;
    for (let k = 1; k <= K_CONSTANT; k++) {
      ctx.drawImage(video, 0, 0, 64, 64);
      const center = ctx.getImageData(27, 27, 10, 10).data;
      for (let i = 0; i < center.length; i += 4) {
        const r = center[i], g = center[i + 1], b = center[i + 2];
        sumR += r; sumG += g; sumB += b;
        sumLum += (0.2126 * r + 0.7152 * g + 0.0722 * b);
      }
      await new Promise(r => setTimeout(r, 25));
    }

    const samples = 100 * K_CONSTANT;
    const avgR = Math.round(sumR / samples);
    const avgG = Math.round(sumG / samples);
    const avgB = Math.round(sumB / samples);
    const hex = '#' + [avgR, avgG, avgB].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
    const estLux = Math.round((sumLum / samples) * 3.9);
    const recMode = estLux < 180 ? 'NIGHT VISION RECOMMENDED' : 'DAY MODE OPTIMAL';

    if (outBox) {
      outBox.style.display = 'block';
      outBox.innerHTML = `
        <div style="font-size:10px;color:#38bdf8;font-weight:700;margin-bottom:6px;">💡 K=${K_CONSTANT} LUX &amp; COLOR SPECTROMETER</div>
        <div style="display:flex;align-items:center;gap:10px;background:#020617;padding:8px;border-radius:8px;">
          <div style="width:32px;height:32px;border-radius:8px;background:${hex};border:1px solid #475569;"></div>
          <div style="font-size:11px;color:#f8fafc;line-height:1.4;">
            <div><strong>Ambient Light:</strong> ~${estLux} lx (${recMode})</div>
            <div><strong>Center Color:</strong> ${hex} · RGB(${avgR}, ${avgG}, ${avgB})</div>
          </div>
        </div>
      `;
    }
  }

  function toggleK10Sentry() {
    const video = getActiveVideo();
    const btn = document.getElementById('lensSentryBtn');
    const outBox = document.getElementById('lensK10Output');

    if (sentryActive) {
      sentryActive = false;
      clearInterval(sentryTimer);
      prevSentryFrame = null;
      if (btn) { btn.textContent = '🛡️ Sentry: OFF'; btn.style.background = '#1e293b'; }
      return;
    }

    if (!video || !video.srcObject || video.videoWidth === 0) {
      alert('Tap "Start Camera" first before arming K=10 Sentry.');
      return;
    }

    sentryActive = true;
    prevSentryFrame = null;
    if (btn) { btn.textContent = '🛡️ Sentry: ARMED'; btn.style.background = '#b91c1c'; }
    if (outBox) {
      outBox.style.display = 'block';
      outBox.innerHTML = `<div style="color:#fbbf24;font-size:11px;">🛡️ K=${K_CONSTANT} Perimeter Sentry armed. Monitoring frame deltas...</div>`;
    }

    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 48;
    const ctx = canvas.getContext('2d');
    let hitStreak = 0;

    sentryTimer = setInterval(() => {
      if (!sentryActive || !video.srcObject) return;
      ctx.drawImage(video, 0, 0, 48, 48);
      const curr = ctx.getImageData(0, 0, 48, 48).data;
      if (prevSentryFrame) {
        let diff = 0;
        for (let i = 0; i < curr.length; i += 4) {
          diff += Math.abs(curr[i] - prevSentryFrame[i]);
        }
        const avgDiff = diff / (48 * 48);
        if (avgDiff > 22) {
          hitStreak++;
          if (hitStreak >= 3) {
            hitStreak = 0;
            if (navigator.vibrate) { try { navigator.vibrate([200, 80, 200, 80, 300]); } catch (e) {} }
            if (outBox) {
              outBox.innerHTML = `<div style="color:#ef4444;font-weight:700;font-size:11px;">🚨 MOTION ALERT (${new Date().toISOString().slice(11, 19)}Z) • Delta ${avgDiff.toFixed(1)}!</div>`;
            }
            const snapBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('K=10 WebP Snap'));
            if (snapBtn) snapBtn.click();
          }
        } else {
          hitStreak = 0;
        }
      }
      prevSentryFrame = new Uint8ClampedArray(curr);
    }, 300);
  }

  async function startLensRecording() {
    const video = getActiveVideo();
    if (!video || !video.srcObject) {
      alert('Tap "Start Camera" first before recording.');
      return;
    }
    if (lensRecorder && lensRecorder.state === 'recording') return;

    try {
      lensChunks = [];
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
        ? 'video/webm;codecs=vp8,opus'
        : 'video/webm';
      lensRecorder = new MediaRecorder(video.srcObject, { mimeType: mime });
      lensRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) lensChunks.push(ev.data);
      };
      lensRecorder.onstop = () => {
        clearInterval(lensRecTimer);
        const blob = new Blob(lensChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `zormelo-lens-${lensMode.toLowerCase()}-${Date.now()}.webm`;
        a.click();
        URL.revokeObjectURL(url);
        const statusEl = document.getElementById('lensRecStatus');
        if (statusEl) {
          statusEl.textContent = `SAVED (${formatRecTime(lensRecSeconds)})`;
          statusEl.style.color = '#10b981';
        }
      };
      lensRecorder.start(250);
      lensRecSeconds = 0;
      const statusEl = document.getElementById('lensRecStatus');
      if (statusEl) {
        statusEl.textContent = '● REC 00:00';
        statusEl.style.color = '#ef4444';
      }
      lensRecTimer = setInterval(() => {
        lensRecSeconds++;
        const st = document.getElementById('lensRecStatus');
        if (st) st.textContent = `● REC ${formatRecTime(lensRecSeconds)}`;
      }, 1000);
    } catch (e) {
      alert('Recording error: ' + e.message);
    }
  }

  function stopLensRecording() {
    if (lensRecorder && lensRecorder.state === 'recording') {
      lensRecorder.stop();
    }
  }

  function enhanceLensUI() {
    const stopPurgeBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Stop & Purge')
    );
    if (!stopPurgeBtn || document.getElementById('lensCamMgmtPanel')) return;

    const video = getActiveVideo();
    if (video && video.parentElement) video.parentElement.style.overflow = 'hidden';

    const gridContainer = stopPurgeBtn.parentElement;
    const panel = document.createElement('div');
    panel.id = 'lensCamMgmtPanel';
    panel.style.cssText = 'margin-top:10px;padding:12px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;';
    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:11px;font-weight:700;color:#38bdf8;letter-spacing:0.4px;">OPTICAL PRO &amp; K=${K_CONSTANT} TELEMETRY</span>
        <span id="lensRecStatus" style="font-size:11px;font-weight:700;color:#94a3b8;">STANDBY (${lensMode})</span>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button type="button" class="lens-mode-btn" data-mode="DAY" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">☀️ Day</button>
        <button type="button" class="lens-mode-btn" data-mode="NIGHT" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">🌙 Night</button>
        <button type="button" class="lens-mode-btn" data-mode="DOC" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">📄 Doc Scan</button>
      </div>

      <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;background:#0b1324;padding:6px 10px;border-radius:8px;border:1px solid #1e293b;">
        <span style="font-size:11px;color:#94a3b8;font-weight:700;">🔍 Zoom:</span>
        <input type="range" id="lensZoomSlider" min="1.0" max="4.0" step="0.1" value="1.0" style="flex:1;" />
        <span id="lensZoomVal" style="font-size:11px;color:#38bdf8;font-weight:700;min-width:32px;">1.0x</span>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
        <button type="button" id="lensK10MeterBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">💡 K=${K_CONSTANT} Lux/Color</button>
        <button type="button" id="lensSentryBtn" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">🛡️ Sentry: OFF</button>
      </div>

      <div style="display:flex;gap:8px;">
        <button type="button" id="lensStartRecBtn" style="flex:1;background:#dc2626;color:#fff;border:none;border-radius:9px;padding:9px;font-size:11.5px;font-weight:700;">⏺️ Start Recording</button>
        <button type="button" id="lensStopRecBtn" style="flex:1;background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:9px;padding:9px;font-size:11.5px;font-weight:700;">⏹️ Stop Recording</button>
      </div>

      <div id="lensK10Output" style="display:none;margin-top:10px;padding:10px;background:#0b1324;border:1px solid #334155;border-radius:10px;"></div>
    `;
    gridContainer.parentElement.insertBefore(panel, gridContainer.nextSibling);

    panel.querySelectorAll('.lens-mode-btn').forEach(btn => {
      btn.onclick = () => {
        lensMode = btn.getAttribute('data-mode');
        applyLensTransform(getActiveVideo());
        panel.querySelectorAll('.lens-mode-btn').forEach(b => {
          const active = b.getAttribute('data-mode') === lensMode;
          b.style.background = active ? '#0284c7' : '#1e293b';
          b.style.color = active ? '#fff' : '#38bdf8';
        });
        const st = document.getElementById('lensRecStatus');
        if (st && (!lensRecorder || lensRecorder.state !== 'recording')) st.textContent = `STANDBY (${lensMode})`;
      };
    });

    document.getElementById('lensZoomSlider').oninput = (e) => {
      lensZoom = parseFloat(e.target.value) || 1.0;
      document.getElementById('lensZoomVal').textContent = `${lensZoom.toFixed(1)}x`;
      applyLensTransform(getActiveVideo());
    };

    document.getElementById('lensK10MeterBtn').onclick = runK10Meter;
    document.getElementById('lensSentryBtn').onclick = toggleK10Sentry;
    document.getElementById('lensStartRecBtn').onclick = startLensRecording;
    document.getElementById('lensStopRecBtn').onclick = stopLensRecording;
  }

  const obs = new MutationObserver(enhanceLensUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();

// Standardized Core 3 Multi-Lens Camera & Scan Handlers
(function () {
  let lensStream = null;
  let facingMode = 'environment';
  const modes = ['Standard', 'HD Telemetry', 'Night Boost', 'ISO Macro'];
  let modeIdx = 0;

  window.lensStartCam = async function () {
    try {
      if (lensStream) lensStream.getTracks().forEach(t => t.stop());
      lensStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode }, audio: false });
      const vid = document.querySelector('#activeScreen video');
      if (vid) { vid.srcObject = lensStream; vid.play(); }
    } catch (e) {
      alert('Camera standby: ' + e.message);
    }
  };
  window.lensFlipCam = function () {
    facingMode = facingMode === 'environment' ? 'user' : 'environment';
    window.lensStartCam();
  };
  window.lensCycleMode = function () {
    modeIdx = (modeIdx + 1) % modes.length;
    const lbl = document.getElementById('lensModeLbl');
    if (lbl) lbl.textContent = modes[modeIdx];
  };
  window.lensScanQr = async function () {
    const vid = document.querySelector('#activeScreen video');
    if ('BarcodeDetector' in window && vid && vid.readyState >= 2) {
      try {
        const codes = await new BarcodeDetector().detect(vid);
        if (codes.length) return alert('ISO QR Decoded: ' + codes[0].rawValue);
      } catch (e) {}
    }
    alert('ISO QR Optical Scanner active — align code inside viewfinder.');
  };
  window.lensStopCam = function () {
    if (lensStream) { lensStream.getTracks().forEach(t => t.stop()); lensStream = null; }
    const vid = document.querySelector('#activeScreen video');
    if (vid) vid.srcObject = null;
  };
})();
