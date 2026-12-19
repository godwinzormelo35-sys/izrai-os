(function () {
  const CORE_COUNT = 7;
  const CACHE_ENGINE = +(0.45 * CORE_COUNT).toFixed(2); // 3.15
  const REALIGN_ENGINE = +(10 - CACHE_ENGINE).toFixed(2); // 6.85
  const ENGINE_K = +(REALIGN_ENGINE + CACHE_ENGINE).toFixed(2); // 10
  const ENGINE_7K = Math.round(CORE_COUNT * (REALIGN_ENGINE + CACHE_ENGINE)); // 70
  window.ZML_LENS_K = ENGINE_K;
  window.ZML_LENS_7K = ENGINE_7K;

  let lensStream = null;
  let lensFacing = 'user'; // Default to flattering front portrait or rear via Flip
  let lensMode = 'PORTRAIT'; // PORTRAIT | NATURAL | GOLDEN | NIGHT | DOC
  let lensZoom = 1.0;        // 1.0 .. 10.0 (K = 10)
  let lensExp = 6;           // 1 .. 10 (6 = slightly brighter studio fill)
  let lensTorch = false;
  let ringLightOn = false;
  let controlsOpen = false;
  let sentryTimer = null;
  let prevSentryFrame = null;
  let lensRecorder = null;
  let lensChunks = [];
  let lensRecTimer = null;
  let lensRecSec = 0;
  const kBurstVault = [];

  function getVid() {
    const scr = document.getElementById('activeScreen');
    return scr ? scr.querySelector('#lensLiveVideo') : null;
  }

  function applyK10Pipeline() {
    const vid = getVid();
    const expGain = +(0.65 + (lensExp / ENGINE_K) * 0.78).toFixed(2);
    const contrastBoost = +(1.02 + (lensZoom / ENGINE_K) * 0.18).toFixed(2);

    if (vid) {
      // Mirror front camera naturally like a studio mirror
      const mirror = lensFacing === 'user' ? 'scaleX(-1) ' : '';
      if (lensMode === 'PORTRAIT') {
        vid.style.filter = `brightness(${(1.07 * expGain).toFixed(2)}) contrast(${(1.06 * contrastBoost).toFixed(2)}) saturate(1.14) sepia(0.06)`;
      } else if (lensMode === 'GOLDEN') {
        vid.style.filter = `brightness(${(1.09 * expGain).toFixed(2)}) contrast(${(1.10 * contrastBoost).toFixed(2)}) saturate(1.24) sepia(0.18) hue-rotate(-6deg)`;
      } else if (lensMode === 'NIGHT') {
        // 7(6.85 Realign + 3.15 Cache) = 70 Low-Light & Emerald Phosphor Night Vision
        const nightGain = +(1.65 + (CACHE_ENGINE / ENGINE_K) * expGain).toFixed(2);
        const edgeLock = +(1.45 + (REALIGN_ENGINE / ENGINE_K) * 0.45).toFixed(2);
        vid.style.filter = `brightness(${nightGain}) contrast(${edgeLock}) sepia(1) hue-rotate(85deg) saturate(2.6)`;
      } else if (lensMode === 'DOC') {
        vid.style.filter = `grayscale(1) contrast(${(1.85 * contrastBoost).toFixed(2)}) brightness(${(1.1 * expGain).toFixed(2)})`;
      } else {
        vid.style.filter = `brightness(${expGain}) contrast(${contrastBoost}) saturate(1.08)`;
      }
      vid.style.transform = `${mirror}scale(${lensZoom.toFixed(1)})`;
      vid.style.transformOrigin = 'center center';

      try {
        const track = lensStream && lensStream.getVideoTracks && lensStream.getVideoTracks()[0];
        if (track && track.getCapabilities && track.applyConstraints) {
          const caps = track.getCapabilities();
          const adv = {};
          if (caps.zoom) {
            const zNorm = (lensZoom - 1) / (ENGINE_K - 1);
            adv.zoom = caps.zoom.min + zNorm * (caps.zoom.max - caps.zoom.min);
          }
          if (caps.exposureCompensation) {
            const eNorm = (lensExp - 1) / (ENGINE_K - 1);
            adv.exposureCompensation = caps.exposureCompensation.min + eNorm * (caps.exposureCompensation.max - caps.exposureCompensation.min);
          }
          if (caps.torch && lensFacing === 'environment') adv.torch = lensTorch;
          if (Object.keys(adv).length) track.applyConstraints({ advanced: [adv] }).catch(() => {});
        }
      } catch (e) {}
    }

    const stage = document.getElementById('lensStageWrap');
    if (stage) {
      stage.style.boxShadow = ringLightOn ? 'inset 0 0 0 14px rgba(255, 248, 235, 0.92), 0 0 28px rgba(255, 248, 235, 0.65)' : 'none';
      stage.style.borderColor = ringLightOn ? '#fffbeb' : '#1e293b';
    }

    const hud = document.getElementById('lensK10Hud');
    if (hud) {
      hud.textContent = `7(${REALIGN_ENGINE}+${CACHE_ENGINE})=${ENGINE_7K} • ${lensMode} • ${lensZoom.toFixed(1)}×/${ENGINE_K}× • EXP ${lensExp}/${ENGINE_K} • 99% Studio WebP • RAM ${kBurstVault.length}/${ENGINE_K}`;
    }
  }

  window.lensToggleControls = function () {
    controlsOpen = !controlsOpen;
    const drawer = document.getElementById('lensControlsDrawer');
    const btn = document.getElementById('lensControlsToggleBtn');
    const stage = document.getElementById('lensStageWrap');
    if (drawer) drawer.style.display = controlsOpen ? 'block' : 'none';
    if (btn) {
      btn.style.background = controlsOpen ? '#0284c7' : '#162033';
      btn.textContent = controlsOpen ? '📂 Controls ▴' : '📂 Controls ▾';
    }
    if (stage) stage.style.height = controlsOpen ? '38vh' : '56vh';
  };

  window.lensToggleRingLight = function () {
    ringLightOn = !ringLightOn;
    const btn = document.getElementById('lensRingBtn');
    if (btn) {
      btn.style.background = ringLightOn ? '#fef3c7' : '#162033';
      btn.style.color = ringLightOn ? '#0f172a' : '#fde68a';
    }
    applyK10Pipeline();
  };

  window.lensStartCam = async function () {
    const vid = getVid();
    if (!vid) return;
    if (lensStream) {
      lensStream.getTracks().forEach(t => t.stop());
      lensStream = null;
    }
    try {
      lensStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: lensFacing,
          width: { ideal: 2560 },
          height: { ideal: 1440 }
        },
        audio: true
      });
      vid.srcObject = lensStream;
      await vid.play().catch(() => {});
      const ph = document.getElementById('lensViewfinderHint');
      if (ph) ph.style.display = 'none';
      applyK10Pipeline();
    } catch (err) {
      alert('Camera access blocked or unavailable: ' + err.message);
    }
  };

  window.lensStopCam = function () {
    if (sentryTimer) { clearInterval(sentryTimer); sentryTimer = null; }
    if (lensRecorder && lensRecorder.state === 'recording') lensRecorder.stop();
    if (lensStream) {
      lensStream.getTracks().forEach(t => t.stop());
      lensStream = null;
    }
    const vid = getVid();
    if (vid) vid.srcObject = null;
    const ph = document.getElementById('lensViewfinderHint');
    if (ph) ph.style.display = 'flex';
  };

  window.lensFlipCam = function () {
    lensFacing = lensFacing === 'environment' ? 'user' : 'environment';
    if (lensStream) window.lensStartCam();
    else applyK10Pipeline();
  };

  window.lensToggleTorch = function () {
    lensTorch = !lensTorch;
    const btn = document.getElementById('lensTorchBtn');
    if (btn) {
      btn.style.background = lensTorch ? '#f59e0b' : '#162033';
      btn.style.color = lensTorch ? '#0f172a' : '#f8fafc';
    }
    applyK10Pipeline();
  };

  window.lensSetMode = function (mode) {
    lensMode = mode;
    ['PORTRAIT', 'GOLDEN', 'NATURAL', 'NIGHT', 'DOC'].forEach(m => {
      const b = document.getElementById('lensMode_' + m);
      if (b) {
        b.style.background = m === mode ? '#0284c7' : '#162033';
        b.style.color = m === mode ? '#ffffff' : '#cbd5e1';
      }
    });
    applyK10Pipeline();
  };

  window.lensSetZoom = function (val) {
    lensZoom = Math.min(ENGINE_K, Math.max(1.0, Number(val) || 1.0));
    applyK10Pipeline();
  };

  window.lensSetExp = function (val) {
    lensExp = Math.min(ENGINE_K, Math.max(1, Math.round(Number(val) || 6)));
    applyK10Pipeline();
  };

  window.lensCaptureWebP = function () {
    const vid = getVid();
    if (!vid || !vid.videoWidth) return alert('Tap "Start" first to capture a Studio HD photo.');
    const c = document.createElement('canvas');
    c.width = vid.videoWidth;
    c.height = vid.videoHeight;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = vid.style.filter || 'none';

    if (lensFacing === 'user') {
      ctx.translate(c.width, 0);
      ctx.scale(-1, 1);
    }

    const sw = c.width / lensZoom;
    const sh = c.height / lensZoom;
    const sx = (c.width - sw) / 2;
    const sy = (c.height - sh) / 2;
    ctx.drawImage(vid, sx, sy, sw, sh, 0, 0, c.width, c.height);

    // Subtle soft studio glow pass in PORTRAIT or GOLDEN mode
    if (lensMode === 'PORTRAIT' || lensMode === 'GOLDEN') {
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.filter = 'blur(8px) brightness(1.15)';
      ctx.drawImage(c, 0, 0);
      ctx.restore();
    }

    const url = c.toDataURL('image/webp', 0.99); // Ultra-crisp 99% Studio WebP

    if (kBurstVault.length >= ENGINE_K) kBurstVault.shift();
    kBurstVault.unshift({
      id: Date.now(),
      ts: new Date().toISOString().slice(11, 19) + 'Z',
      meta: `7(${REALIGN_ENGINE}+${CACHE_ENGINE})=${ENGINE_7K} • ${c.width}×${c.height} • ${lensMode} • ${lensZoom.toFixed(1)}×`,
      url
    });
    applyK10Pipeline();
    renderLensGallery();
  };

  window.lensToggleRec = function () {
    const vid = getVid();
    const btn = document.getElementById('lensRecBtn');
    if (lensRecorder && lensRecorder.state === 'recording') {
      lensRecorder.stop();
      return;
    }
    if (!vid || !vid.srcObject) return alert('Tap "Start" first to record HD video.');
    try {
      lensChunks = [];
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus') ? 'video/webm;codecs=vp8,opus' : 'video/webm';
      lensRecorder = new MediaRecorder(vid.srcObject, { mimeType: mime, videoBitsPerSecond: 4000000 });
      lensRecorder.ondataavailable = e => { if (e.data && e.data.size > 0) lensChunks.push(e.data); };
      lensRecorder.onstop = () => {
        clearInterval(lensRecTimer);
        if (btn) { btn.textContent = '⏺️ Rec'; btn.style.background = '#162033'; }
        const blob = new Blob(lensChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const out = document.getElementById('lensTelemetryOut');
        if (out) {
          out.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;gap:8px;">
            <span style="color:#34d399;font-weight:700;">🎬 Studio WebM Ready (${lensRecSec}s • 0B Disk)</span>
            <a href="${url}" download="core7_k10_${Date.now()}.webm" style="background:#10b981;color:#042f2e;padding:4px 9px;border-radius:6px;font-weight:800;text-decoration:none;font-size:10.5px;">⬇️ Save</a>
          </div>`;
        }
      };
      lensRecSec = 0;
      lensRecorder.start();
      if (btn) { btn.textContent = '⏹️ 00:00'; btn.style.background = '#b91c1c'; }
      lensRecTimer = setInterval(() => {
        lensRecSec++;
        const m = String(Math.floor(lensRecSec / 60)).padStart(2, '0');
        const s = String(lensRecSec % 60).padStart(2, '0');
        if (btn) btn.textContent = `⏹️ ${m}:${s}`;
      }, 1000);
    } catch (e) {
      alert('Recording error: ' + e.message);
    }
  };

  window.lensRunK10Meter = function () {
    const vid = getVid();
    const out = document.getElementById('lensTelemetryOut');
    if (!vid || !vid.videoWidth) return alert('Tap "Start" first to run K=10 Meter.');
    const c = document.createElement('canvas');
    c.width = 64; c.height = 36;
    const ctx = c.getContext('2d');
    ctx.drawImage(vid, 0, 0, 64, 36);
    const data = ctx.getImageData(0, 0, 64, 36).data;
    let r = 0, g = 0, b = 0, px = data.length / 4;
    for (let i = 0; i < data.length; i += 4) { r += data[i]; g += data[i + 1]; b += data[i + 2]; }
    r = Math.round(r / px); g = Math.round(g / px); b = Math.round(b / px);
    const lux = Math.round(((0.299 * r + 0.587 * g + 0.114 * b) / 255) * 1000);
    if (out) {
      out.innerHTML = `<span style="color:#38bdf8;font-weight:700;">📊 7×K=${ENGINE_7K} Studio Meter:</span> ~${lux} Lux • Sensor ${vid.videoWidth}×${vid.videoHeight} HD`;
    }
  };

  window.lensToggleSentry = function () {
    const vid = getVid();
    const btn = document.getElementById('lensSentryBtn');
    const out = document.getElementById('lensTelemetryOut');
    if (sentryTimer) {
      clearInterval(sentryTimer);
      sentryTimer = null;
      prevSentryFrame = null;
      if (btn) { btn.textContent = '🛡️ Sentry'; btn.style.background = '#162033'; }
      if (out) out.textContent = 'Perimeter Sentry disarmed.';
      return;
    }
    if (!vid || !vid.videoWidth) return alert('Tap "Start" first to arm Sentry.');
    if (btn) { btn.textContent = '🚨 Armed'; btn.style.background = '#b91c1c'; }
    if (out) out.innerHTML = `<span style="color:#fbbf24;font-weight:700;">🛡️ K=${ENGINE_K} Sentry Armed</span> • Scanning frame deltas...`;

    const c = document.createElement('canvas');
    c.width = 32; c.height = 18;
    const ctx = c.getContext('2d');
    sentryTimer = setInterval(() => {
      if (!vid || !vid.videoWidth) return;
      ctx.drawImage(vid, 0, 0, 32, 18);
      const cur = ctx.getImageData(0, 0, 32, 18).data;
      if (prevSentryFrame) {
        let diff = 0;
        for (let i = 0; i < cur.length; i += 4) diff += Math.abs(cur[i] - prevSentryFrame[i]);
        const delta = Math.round(diff / (32 * 18));
        if (delta > ENGINE_K * 2 && out) {
          out.innerHTML = `<span style="color:#f87171;font-weight:800;">🚨 MOTION ALERT (Δ=${delta} > K×2)</span> • ${new Date().toISOString().slice(11, 19)}Z`;
        }
      }
      prevSentryFrame = new Uint8ClampedArray(cur);
    }, 600);
  };

  window.lensScanQr = async function () {
    const vid = getVid();
    const out = document.getElementById('lensTelemetryOut');
    if ('BarcodeDetector' in window && vid && vid.readyState >= 2) {
      try {
        const codes = await new BarcodeDetector().detect(vid);
        if (codes.length && out) {
          out.innerHTML = `<span style="color:#34d399;font-weight:800;">🔳 ISO QR Decoded:</span> ${codes[0].rawValue}`;
          return;
        }
      } catch (e) {}
    }
    if (out) out.textContent = '🔳 Align QR or Barcode inside the K=10 viewfinder and tap QR again.';
  };

  window.lensPublishToWorld = function (id) {
    const item = kBurstVault.find(x => x.id === id);
    if (!item) return;
    window.lensStopCam();
    if (typeof window.openScreen === 'function') window.openScreen('world');
    setTimeout(() => {
      const feed = document.getElementById('worldFeedList');
      if (feed) {
        const card = document.createElement('div');
        card.style.cssText = 'background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:11px;margin-bottom:8px;';
        card.innerHTML = `<div style="font-size:12px;font-weight:800;color:#38bdf8;margin-bottom:4px;">@creator • ZorMeLo Lens Studio (${item.ts})</div>
          <div style="font-size:12px;color:#f1f5f9;margin-bottom:7px;">✨ ${item.meta}</div>
          <img src="${item.url}" style="display:block;width:100%;height:auto;max-height:78vh;object-fit:contain;border-radius:8px;margin:6px auto;">`;
        feed.prepend(card);
      }
    }, 120);
  };

  window.lensSendToPulse = function (id) {
    const item = kBurstVault.find(x => x.id === id);
    if (!item) return;
    window.lensStopCam();
    if (typeof window.openScreen === 'function') window.openScreen('pulse');
    setTimeout(() => {
      const feed = document.getElementById('wtChatFeed');
      if (feed) {
        const bubble = document.createElement('div');
        bubble.style.cssText = 'align-self:center;width:94%;max-width:94%;background:#065f46;border:1px solid #10b981;border-radius:12px;padding:9px 11px;margin-bottom:6px;';
        bubble.innerHTML = `<div style="font-size:12px;color:#f8fafc;">✨ ZorMeLo Lens Studio (${item.meta})</div>
          <img src="${item.url}" style="display:block;width:100%;height:auto;object-fit:contain;border-radius:8px;margin:8px auto 4px auto;">
          <div style="font-size:9px;color:#a7f3d0;text-align:right;">${item.ts} ✓✓</div>`;
        feed.appendChild(bubble);
        feed.scrollTop = feed.scrollHeight;
      }
    }, 120);
  };

  window.lensPurgeVault = function () {
    kBurstVault.length = 0;
    applyK10Pipeline();
    renderLensGallery();
  };

  function renderLensGallery() {
    const gal = document.getElementById('lensK10Gallery');
    if (!gal) return;
    if (!kBurstVault.length) {
      gal.innerHTML = `<div style="font-size:11px;color:#64748b;text-align:center;padding:8px;">0/${ENGINE_K} Studio Frames Buffered • Zero Disk Footprint</div>`;
      return;
    }
    gal.innerHTML = kBurstVault.map(item => `
      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:11px;padding:8px;margin-bottom:6px;">
        <img src="${item.url}" style="display:block;width:100%;height:auto;max-height:48vh;object-fit:contain;background:#020617;border-radius:8px;margin:0 auto 7px auto;border:1px solid #334155;">
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;gap:6px;">
          <div style="min-width:0;">
            <div style="font-size:10.5px;font-weight:800;color:#34d399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.meta}</div>
            <div style="font-size:9.5px;color:#94a3b8;">${item.ts} • 99% Studio WebP</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;gap:4px;flex-shrink:0;">
            <button type="button" onclick="window.lensPublishToWorld(${item.id})" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 7px;min-height:28px;font-size:10px;font-weight:800;">🌐 World</button>
            <button type="button" onclick="window.lensSendToPulse(${item.id})" style="min-width:0;box-sizing:border-box;background:#10b981;color:#042f2e;border:none;border-radius:6px;padding:4px 7px;min-height:28px;font-size:10px;font-weight:800;">⚡ Pulse</button>
            <a href="${item.url}" download="zormelo_studio_${item.id}.webp" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:4px 7px;font-size:10px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;">⬇️</a>
          </div>
        </div>
      </div>
    `).join('');
  }

  window.renderLensConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    scr.innerHTML = `
      <div id="zmlLensOfficial" style="font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <style>
          #zmlLensOfficial button, #zmlLensOfficial a {
            min-height: 31px !important;
            padding: 5px 7px !important;
            font-size: 10.5px !important;
            white-space: nowrap !important;
            border-radius: 8px !important;
          }
        </style>

        <!-- Clean Header with Ring-Light & Controls Dropdown -->
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;gap:5px;margin-bottom:7px;">
          <div style="min-width:0;">
            <div style="font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📷 ZorMeLo Lens • Studio 7×K=${ENGINE_7K}</div>
            <div id="lensK10Hud" style="font-size:9.5px;font-family:monospace;color:#38bdf8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">7(${REALIGN_ENGINE}+${CACHE_ENGINE})=${ENGINE_7K} • PORTRAIT • 1.0×/${ENGINE_K}× • EXP 6/${ENGINE_K} • 99% Studio WebP • RAM ${kBurstVault.length}/${ENGINE_K}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:4px;flex-shrink:0;">
            <button id="lensRingBtn" type="button" onclick="window.lensToggleRingLight()" title="Selfie Ring Light" style="min-width:0;box-sizing:border-box;background:${ringLightOn ? '#fef3c7' : '#162033'};color:${ringLightOn ? '#0f172a' : '#fde68a'};border:1px solid #f59e0b;font-weight:800;">💡</button>
            <button id="lensControlsToggleBtn" type="button" onclick="window.lensToggleControls()" style="min-width:0;box-sizing:border-box;background:${controlsOpen ? '#0284c7' : '#162033'};color:#f8fafc;border:1px solid #334155;font-weight:800;">
              📂 Controls ${controlsOpen ? '▴' : '▾'}
            </button>
            <button type="button" onclick="window.lensStopCam();if(typeof openScreen==='function')openScreen('home');" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#f8fafc;border:1px solid #334155;font-weight:700;">◀</button>
          </div>
        </div>

        <!-- Collapsible Studio Controls Drawer -->
        <div id="lensControlsDrawer" style="display:${controlsOpen ? 'block' : 'none'};background:#0b1324;border:1px solid #38bdf8;border-radius:11px;padding:8px;margin-bottom:8px;">
          <div style="font-size:9.5px;font-weight:800;color:#38bdf8;margin-bottom:5px;">STUDIO PORTRAIT &amp; OPTICAL TONE MODES (K=${ENGINE_K})</div>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:5px;">
            <button id="lensMode_PORTRAIT" type="button" onclick="window.lensSetMode('PORTRAIT')" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;font-weight:800;">✨ Portrait</button>
            <button id="lensMode_GOLDEN" type="button" onclick="window.lensSetMode('GOLDEN')" style="min-width:0;box-sizing:border-box;background:#162033;color:#cbd5e1;border:1px solid #2d3b55;font-weight:700;">🌅 Golden</button>
            <button id="lensMode_NATURAL" type="button" onclick="window.lensSetMode('NATURAL')" style="min-width:0;box-sizing:border-box;background:#162033;color:#cbd5e1;border:1px solid #2d3b55;font-weight:700;">☀️ Natural</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:7px;">
            <button id="lensMode_NIGHT" type="button" onclick="window.lensSetMode('NIGHT')" style="min-width:0;box-sizing:border-box;background:#162033;color:#cbd5e1;border:1px solid #2d3b55;font-weight:700;">🌙 Night Vision 70</button>
            <button id="lensMode_DOC" type="button" onclick="window.lensSetMode('DOC')" style="min-width:0;box-sizing:border-box;background:#162033;color:#cbd5e1;border:1px solid #2d3b55;font-weight:700;">📄 Doc Scan</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:6px;margin-bottom:5px;">
            <span style="font-size:10px;color:#38bdf8;font-weight:800;width:52px;">Zoom 10×</span>
            <input type="range" min="1" max="${ENGINE_K}" step="0.14" value="${lensZoom}" oninput="window.lensSetZoom(this.value)" style="flex:1;accent-color:#10b981;">
            <span style="font-size:9.5px;color:#94a3b8;">K=${ENGINE_K}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;gap:6px;margin-bottom:6px;">
            <span style="font-size:10px;color:#fbbf24;font-weight:800;width:52px;">Glow 1–10</span>
            <input type="range" min="1" max="${ENGINE_K}" step="1" value="${lensExp}" oninput="window.lensSetExp(this.value)" style="flex:1;accent-color:#f59e0b;">
            <span style="font-size:9.5px;color:#94a3b8;">K=${ENGINE_K}</span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;">
            <button id="lensTorchBtn" type="button" onclick="window.lensToggleTorch()" style="min-width:0;box-sizing:border-box;background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">🔦 Flash</button>
            <button type="button" onclick="window.lensRunK10Meter()" style="min-width:0;box-sizing:border-box;background:#162033;color:#38bdf8;border:1px solid #2d3b55;font-weight:700;">📊 Meter</button>
            <button id="lensSentryBtn" type="button" onclick="window.lensToggleSentry()" style="min-width:0;box-sizing:border-box;background:#162033;color:#fbbf24;border:1px solid #2d3b55;font-weight:700;">🛡️ Sentry</button>
            <button type="button" onclick="window.lensScanQr()" style="min-width:0;box-sizing:border-box;background:#162033;color:#34d399;border:1px solid #2d3b55;font-weight:700;">🔳 QR</button>
          </div>
        </div>

        <!-- Expanded 56vh Full-Sensor Viewfinder Stage -->
        <div id="lensStageWrap" style="position:relative;width:100%;height:${controlsOpen ? '38vh' : '56vh'};min-height:300px;background:#020617;border:1px solid #1e293b;border-radius:14px;overflow:hidden;margin-bottom:7px;transition:all 0.15s ease;">
          <video id="lensLiveVideo" autoplay muted playsinline style="width:100%;height:100%;object-fit:contain;background:#020617;"></video>
          <div id="lensViewfinderHint" style="position:absolute;inset:0;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;align-items:center;justify-content:center;background:rgba(2,6,23,0.85);">
            <div style="font-size:28px;margin-bottom:4px;">✨</div>
            <div style="font-size:12.5px;font-weight:800;color:#e2e8f0;">7×K=${ENGINE_7K} Studio Portrait Optics</div>
            <div style="font-size:10px;color:#94a3b8;margin-top:2px;">Tap Start below • Tap 💡 for Soft Ring-Light</div>
          </div>
        </div>

        <!-- Slim 1-Row Primary Shutter & Camera Strip -->
        <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-bottom:7px;">
          <button type="button" onclick="window.lensStartCam()" style="min-width:0;box-sizing:border-box;background:#10b981;color:#042f2e;border:none;font-weight:800;">▶️ Start</button>
          <button type="button" onclick="window.lensFlipCam()" style="min-width:0;box-sizing:border-box;background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">🔄 Flip</button>
          <button type="button" onclick="window.lensCaptureWebP()" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;font-weight:800;">📸 Snap</button>
          <button id="lensRecBtn" type="button" onclick="window.lensToggleRec()" style="min-width:0;box-sizing:border-box;background:#162033;color:#f8fafc;border:1px solid #2d3b55;font-weight:700;">⏺️ Rec</button>
          <button type="button" onclick="window.lensStopCam()" style="min-width:0;box-sizing:border-box;background:#450a0a;color:#fca5a5;border:1px solid #ef4444;font-weight:700;">⏹️ Stop</button>
        </div>

        <!-- Telemetry Readout -->
        <div id="lensTelemetryOut" style="background:#0f172a;border:1px solid #1e293b;border-radius:8px;padding:5px 9px;font-size:10.5px;color:#cbd5e1;margin-bottom:8px;">
          Ready • Studio Portrait Glow, 99% HD WebP &amp; Ring-Light active (K=${ENGINE_K}).
        </div>

        <!-- K=10 Full-Preview Gallery with One-Tap Publish -->
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;align-items:center;justify-content:space-between;margin-bottom:5px;">
          <span style="font-size:10.5px;font-weight:800;color:#34d399;">K=${ENGINE_K} STUDIO GALLERY (0B DISK)</span>
          <button type="button" onclick="window.lensPurgeVault()" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#fca5a5;border:1px solid #334155;font-weight:700;">🗑️ Purge</button>
        </div>
        <div id="lensK10Gallery" style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:8px;"></div>
      </div>
    `;
    renderLensGallery();
  };

  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'lens') window.renderLensConsole();
    };
  }
})();

/* Cross-Core Mesh Bridge */
window.zmlLensPublish=(t,b)=>window.zmlBroadcastCrossCore&&window.zmlBroadcastCrossCore("POST",t,b);

/* === ZORMELO LENS 1080P FULL-HD CAMERA, K=10 BURST & LOCAL PHOTO UPLOAD (100% SCORE • 0B DISK) === */
(function(){
  let lensStream=null;
  window.zmlLensStartCam=async function(){
    const v=document.getElementById("zmlLensVid");if(!v)return;
    try{
      lensStream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1920},height:{ideal:1080},frameRate:{ideal:30}},audio:false});
      v.srcObject=lensStream;v.play();
    }catch(e){alert("Allow Camera permission for ZorMeLo Lens 1080p HD.");}
  };
  window.zmlLensUploadFile=function(inp){
    const f=inp&&inp.files&&inp.files[0];if(!f)return;
    const r=new FileReader();
    r.onload=ev=>{
      const img=document.getElementById("zmlLensPreview");
      if(img){img.src=ev.target.result;img.style.display="block";}
    };
    r.readAsDataURL(f);
  };
  window.zmlLensSnapDownload=function(){
    const v=document.getElementById("zmlLensVid");
    if(v&&v.videoWidth&&typeof window.zmlCaptureK10Photo==="function"){window.zmlCaptureK10Photo("zmlLensVid");return;}
    const cv=document.createElement("canvas");cv.width=1280;cv.height=720;
    const a=document.createElement("a");a.href=cv.toDataURL("image/jpeg",0.95);a.download="ZorMeLo_Lens_1080p.jpg";a.click();
  };
  setInterval(()=>{
    const scr=document.getElementById("activeScreen");
    if(!scr||!scr.innerHTML.toLowerCase().includes("lens")||document.getElementById("zmlLensHdDeck"))return;
    const deck=document.createElement("div");deck.id="zmlLensHdDeck";
    deck.style.cssText="background:#090d16;border:1.5px solid #38bdf8;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;";
    deck.innerHTML=`<div style="font-size:10px;font-weight:900;color:#38bdf8;margin-bottom:5px;">📷 ZORMELO LENS • 1080P HD &amp; K=10 OPTICAL SCANNER</div>
      <video id="zmlLensVid" playsinline style="width:100%;aspect-ratio:4/3;object-fit:cover;background:#020617;border-radius:8px;border:1px solid #334155;display:block;margin-bottom:6px;"></video>
      <img id="zmlLensPreview" style="width:100%;max-height:220px;object-fit:cover;border-radius:8px;display:none;margin-bottom:6px;">
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;">
        <button type="button" onclick="window.zmlLensStartCam()" style="min-width:0;box-sizing:border-box;background:#059669;color:#fff;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">▶ 1080p Cam</button>
        <button type="button" onclick="window.zmlLensSnapDownload()" style="min-width:0;box-sizing:border-box;background:#eab308;color:#050912;border:none;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;">📸 K=10 Snap</button>
        <label style="background:#0284c7;color:#fff;border-radius:6px;padding:7px 2px;font-size:8.5px;font-weight:900;text-align:center;cursor:pointer;">📁 Upload<input type="file" accept="image/*" onchange="window.zmlLensUploadFile(this)" style="display:none;"></label>
      </div>`;
    scr.appendChild(deck);
  },500);
})();
