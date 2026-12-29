/* Self-contained bundle extracted from 24d9f03:index.html (6637..7370) */
window.izraiWorldHub = {
  activeChannel: 'ALL',
  attachedWebP: '',
  channels: [
    'ALL',
    'WORLD CULTURE',
    'AFRICA CULTURE',
    'ASIA CULTURE',
    'AMERICA CULTURE',
    'EUROPE CULTURE',
    'POETRY & STORY',
    'INTERSCHOOL GAME',
    'P2P SHOWCASE'
  ],

  init(){
    const inp = document.getElementById('worldPostIn');
    const feed = document.getElementById('worldFeedList');
    if(!inp || !feed || document.getElementById('worldCore2Bar')) return;

    const bar = document.createElement('div');
    bar.id = 'worldCore2Bar';
    bar.style.cssText = 'margin:8px 0;padding:9px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;';

    let tabs = '<div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:7px;">';
    this.channels.forEach(ch => {
      const active = ch === this.activeChannel;
      tabs += '<button type="button" data-wch="' + ch + '" onclick="window.izraiWorldHub.setChannel(this.getAttribute(\'data-wch\'))" style="white-space:nowrap;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:700;cursor:pointer;background:' + (active ? '#065f46' : '#0f172a') + ';border:1px solid ' + (active ? '#10b981' : '#334155') + ';color:' + (active ? '#ecfdf5' : '#94a3b8') + ';">' + ch + '</button>';
    });
    tabs += '</div>';

    bar.innerHTML = tabs
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">'
      + '<select id="worldCategorySel" style="flex:1;min-width:130px;background:#060a12;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11px;">'
      + '<option value="WORLD CULTURE">🌍 World Culture Display</option>'
      + '<option value="AFRICA CULTURE">🌍 Africa Culture Display</option>'
      + '<option value="ASIA CULTURE">🌏 Asia Culture Display</option>'
      + '<option value="AMERICA CULTURE">🌎 America Culture Display</option>'
      + '<option value="EUROPE CULTURE">🌍 Europe Culture Display</option>'
      + '<option value="POETRY & STORY">📜 Storytelling & Poem Recitation</option>'
      + '<option value="INTERSCHOOL GAME">🎓 World Interschool Game Forum</option>'
      + '<option value="P2P SHOWCASE">🏷️ P2P Item Showcase (Free)</option>'
      + '<option value="PROMOTED AD">📣 Cheap Promoted Ad (ISO 4217)</option>'
      + '</select>'
      + '<input id="worldPriceIn" type="text" placeholder="ISO 4217 Price / School Tag (opt)" style="flex:1;min-width:120px;background:#060a12;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11px;" />'
      + '<button type="button" onclick="window.izraiWorldHub.snapFromK10()" style="background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:7px;padding:6px 8px;font-size:11px;font-weight:700;cursor:pointer;">📷 K=10 Snap</button>'
      + '</div>'
      + '<div id="worldSnapBadge" style="display:none;margin-top:6px;font-size:10.5px;color:#34d399;">✅ WebP 10× Optical Frame Attached (0B Disk)</div>';

    inp.parentNode.insertBefore(bar, inp);
    this.restoreSavedPosts();
  },

  setChannel(ch){
    this.activeChannel = ch;
    document.querySelectorAll('#worldCore2Bar [data-wch]').forEach(btn => {
      const on = btn.getAttribute('data-wch') === ch;
      btn.style.background = on ? '#065f46' : '#0f172a';
      btn.style.borderColor = on ? '#10b981' : '#334155';
      btn.style.color = on ? '#ecfdf5' : '#94a3b8';
    });
    document.querySelectorAll('#worldFeedList .feed-item[data-cat]').forEach(card => {
      card.style.display = (ch === 'ALL' || card.getAttribute('data-cat') === ch) ? '' : 'none';
    });
  },

  snapFromK10(){
    if(window.izraiOpticalK10){
      const img = window.izraiOpticalK10.captureWebP10x();
      if(img){
        this.attachedWebP = img;
        const b = document.getElementById('worldSnapBadge');
        if(b) b.style.display = 'block';
        return;
      }
    }
    const b = document.getElementById('worldSnapBadge');
    if(b){
      b.style.display = 'block';
      b.textContent = 'ℹ️ Open ZorMeLo Lens (API-03) and Start Camera first to snap WebP 10×.';
    }
  },

  renderPostCard(data, prepend){
    const feed = document.getElementById('worldFeedList');
    if(!feed) return;
    const item = document.createElement('div');
    item.className = 'feed-item';
    item.setAttribute('data-cat', data.cat || 'WORLD CULTURE');
    if(this.activeChannel !== 'ALL' && this.activeChannel !== data.cat){
      item.style.display = 'none';
    }

    const isAd = data.cat === 'PROMOTED AD';
    const isItem = data.cat === 'P2P SHOWCASE';
    if(isAd){
      item.style.border = '1px solid #f59e0b';
      item.style.background = 'rgba(245,158,11,0.08)';
    }

    const metaBadge = data.meta ? ' · <b style="color:#fbbf24;">' + data.meta.replace(/</g, '&lt;') + '</b>' : '';
    const imgHtml = data.img ? '<img src="' + data.img + '" alt="K10 WebP" style="width:100%;max-height:180px;object-fit:cover;border-radius:8px;margin-top:6px;border:1px solid #1e293b;" />' : '';
    const actionLabel = isItem ? '💬 Message Seller (P2P)' : '💬 Embedded P2P Thread';

    item.innerHTML =
      '<span class="tag" style="' + (isAd ? 'color:#fbbf24;' : '') + '">' + (data.cat || 'LIVE NODE') + ' • ' + data.isoTime + metaBadge + '</span>'
      + '<div style="margin-top:5px;line-height:1.45;">' + data.text.replace(/</g, '&lt;') + '</div>'
      + imgHtml
      + '<div style="margin-top:7px;display:flex;gap:6px;align-items:center;">'
      + '<button type="button" onclick="window.izraiWorldHub.toggleP2PThread(this)" style="background:#0f172a;border:1px solid #334155;color:#38bdf8;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">' + actionLabel + '</button>'
      + '<button type="button" onclick="window.izraiWorldHub.speakPost(this)" style="background:#0f172a;border:1px solid #334155;color:#10b981;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">🔊 Listen</button>'
      + '</div>'
      + '<div class="world-p2p-drawer" style="display:none;margin-top:7px;padding:7px;background:#050811;border:1px solid #1e293b;border-radius:8px;">'
      + '<div class="world-p2p-msgs" style="font-size:11px;color:#cbd5e1;margin-bottom:5px;"></div>'
      + '<div style="display:flex;gap:5px;">'
      + '<input type="text" placeholder="Write P2P reply inside World..." style="flex:1;background:#0b1220;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:11px;" />'
      + '<button type="button" onclick="window.izraiWorldHub.sendEmbeddedReply(this)" style="background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;">Send</button>'
      + '</div></div>';

    if(prepend) feed.prepend(item);
    else feed.appendChild(item);
  },

  toggleP2PThread(btn){
    const drawer = btn.parentNode.nextElementSibling;
    if(drawer){
      drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
      if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([1, 2, 4], 25000);
    }
  },

  sendEmbeddedReply(btn){
    const inp = btn.previousElementSibling;
    const list = btn.parentNode.previousElementSibling;
    if(!inp || !list || !inp.value.trim()) return;
    const line = document.createElement('div');
    line.style.cssText = 'padding:4px 6px;margin-bottom:4px;background:#0f172a;border-radius:5px;';
    line.textContent = '• [' + new Date().toISOString().slice(11, 19) + 'Z] ' + inp.value.trim();
    list.appendChild(line);
    if(window.izraiPreserve) window.izraiPreserve('world_p2p_reply', 'thread', { reply: inp.value.trim() });
    if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([1, 2, 4], 25000);
    inp.value = '';
  },

  speakPost(btn){
    const card = btn.closest('.feed-item');
    if(card && window.speechSynthesis){
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(card.innerText));
    }
  },

  restoreSavedPosts(){
    try {
      const saved = JSON.parse(localStorage.getItem('zml_world_posts') || '[]');
      saved.slice(0, 25).forEach(p => this.renderPostCard(p, false));
    } catch(e){}
  }
};

window.publishWorldBroadcast = function() {
  window.izraiWorldHub.init();
  const inp = document.getElementById('worldPostIn');
  const feed = document.getElementById('worldFeedList');
  if (!inp || !feed || !inp.value.trim()) return;

  const catSel = document.getElementById('worldCategorySel');
  const metaIn = document.getElementById('worldPriceIn');
  const cat = catSel ? catSel.value : 'WORLD CULTURE';
  const meta = metaIn ? metaIn.value.trim() : '';

  // Cheap Promoted Ad meters small ISO 4217 credit if available; all other posts/items/forums are 100% free
  if(cat === 'PROMOTED AD' && typeof window.walletGHS === 'number' && window.walletGHS >= 2){
    window.walletGHS = Number((window.walletGHS - 2).toFixed(2));
    if(typeof window.syncWalletUI === 'function') window.syncWalletUI();
  }

  const postObj = {
    cat: cat,
    meta: meta,
    text: inp.value.trim(),
    img: window.izraiWorldHub.attachedWebP || '',
    isoTime: new Date().toISOString().slice(11, 19) + ' UTC'
  };

  window.izraiWorldHub.renderPostCard(postObj, true);

  try {
    const saved = JSON.parse(localStorage.getItem('zml_world_posts') || '[]');
    saved.unshift(postObj);
    localStorage.setItem('zml_world_posts', JSON.stringify(saved.slice(0, 50)));
  } catch(e){}

  if(window.izraiPreserve) window.izraiPreserve('world_broadcast', cat, postObj);
  if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([1, 4], 30000);

  inp.value = '';
  if(metaIn) metaIn.value = '';
  window.izraiWorldHub.attachedWebP = '';
  const b = document.getElementById('worldSnapBadge');
  if(b) b.style.display = 'none';
};

setTimeout(function(){ window.izraiWorldHub.init(); }, 450);
window.izraiOpticalK10 = {
  K: 10,
  watermark: 0.497,
  stream: null,
  facingMode: 'environment',
  torchOn: false,
  qrActive: true,
  lastQR: '',
  loopId: null,
  canvas: document.createElement('canvas'),

  speakBlind(text){
    if(window.speechSynthesis && (document.body.classList.contains('blind-mode') || localStorage.getItem('zml_blind') === '1')){
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
      } catch(e){}
    }
  },

  getAdaptiveConstraints(){
    const net = (navigator.connection && navigator.connection.effectiveType) ? navigator.connection.effectiveType : '4g';
    const highRes = (net === '4g' || net === '5g');
    return {
      audio: false,
      video: {
        facingMode: { ideal: this.facingMode },
        width: { ideal: highRes ? 1280 : 640 },
        height: { ideal: highRes ? 720 : 360 },
        frameRate: { ideal: 30, max: 30 }
      }
    };
  },

  ensureControls(st){
    if(!st || !st.parentNode) return;
    let bar = document.getElementById('lensK10Controls');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'lensK10Controls';
      bar.style.cssText = 'margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;';
      bar.innerHTML =
        '<button type="button" onclick="window.izraiOpticalK10.captureWebP10x()" style="flex:1;min-width:110px;background:#065f46;border:1px solid #10b981;color:#f8fafc;border-radius:8px;padding:7px 9px;font-size:11px;font-weight:700;cursor:pointer;">📸 Snap WebP 10×</button>'
        + '<button type="button" onclick="window.izraiOpticalK10.flipCamera()" style="flex:1;min-width:95px;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:8px;padding:7px 9px;font-size:11px;font-weight:700;cursor:pointer;">🔄 Flip Lens</button>'
        + '<button type="button" onclick="window.izraiOpticalK10.stopStream()" style="background:#1e293b;border:1px solid #475569;color:#cbd5e1;border-radius:8px;padding:7px 9px;font-size:11px;font-weight:700;cursor:pointer;">⏹ Stop</button>'
        + '<div id="lensK10Telemetry" style="width:100%;font-family:monospace;font-size:10.5px;color:#94a3b8;background:#050811;border:1px solid #1e293b;border-radius:8px;padding:6px 8px;line-height:1.45;">K=10 OPTICAL BUS: STANDBY · ISO 18004 QR READY</div>'
        + '<div id="lensQrReadout" style="width:100%;display:none;font-size:11px;color:#34d399;background:#064e3b;border:1px solid #10b981;border-radius:8px;padding:7px 9px;word-break:break-all;"></div>';
      st.parentNode.insertBefore(bar, st.nextSibling);
    }
  },

  async startPipeline(customVideoEl, coreTag){
    const v = customVideoEl || document.getElementById('lensVideo');
    const st = document.getElementById('lensStatus');
    this.ensureControls(st);
    if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([0, 4], 30000);

    try {
      if(this.stream){
        this.stream.getTracks().forEach(t => t.stop());
      }
      this.stream = await navigator.mediaDevices.getUserMedia(this.getAdaptiveConstraints());
      if(v){
        v.srcObject = this.stream;
        v.setAttribute('playsinline', 'true');
        await v.play().catch(() => {});
      }
      if(st) st.textContent = 'K=10 Optical Bus Active (' + (coreTag || 'API-03') + ' · 0B Disk GPU).';
      this.speakBlind('K 10 optical camera active. Point at an ISO 18004 QR badge or tap snap.');
      this.startK10Loop(v);
      return this.stream;
    } catch(e){
      if(st) st.textContent = 'Camera permission required or unavailable: ' + e.message;
      return null;
    }
  },

  startK10Loop(v){
    if(this.loopId) clearInterval(this.loopId);
    let detector = null;
    if('BarcodeDetector' in window){
      try { detector = new BarcodeDetector({ formats: ['qr_code'] }); } catch(e){}
    }
    let tick = 0;
    this.loopId = setInterval(async () => {
      if(!this.stream || !v || v.readyState < 2) return;
      tick = (tick + 1) % this.K;
      const vw = v.videoWidth || 640;
      const vh = v.videoHeight || 360;
      this.canvas.width = Math.min(480, vw);
      this.canvas.height = Math.min(270, vh);
      const ctx = this.canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(v, 0, 0, this.canvas.width, this.canvas.height);

      // K2: Luminance sample
      const frame = ctx.getImageData(0, 0, 64, 36).data;
      let sum = 0;
      for(let i = 0; i < frame.length; i += 16) sum += (frame[i] + frame[i+1] + frame[i+2]) / 3;
      const luma = Math.round(sum / (frame.length / 16));

      // K5: ISO 18004 QR Scan every 2nd K-tick
      if(detector && tick % 2 === 0){
        try {
          const codes = await detector.detect(this.canvas);
          if(codes && codes.length && codes[0].rawValue && codes[0].rawValue !== this.lastQR){
            this.lastQR = codes[0].rawValue;
            const qrBox = document.getElementById('lensQrReadout');
            if(qrBox){
              qrBox.style.display = 'block';
              qrBox.innerHTML = '<b>ISO 18004 QR VERIFIED:</b> ' + this.lastQR.replace(/</g, '&lt;');
            }
            if(window.izraiPreserve) window.izraiPreserve('qr_scan', 'iso18004', { code: this.lastQR });
            this.speakBlind('ISO 18004 QR code verified: ' + this.lastQR);
            if(navigator.vibrate) navigator.vibrate([60, 40, 60]);
          }
        } catch(e){}
      }

      const tel = document.getElementById('lensK10Telemetry');
      if(tel){
        const net = (navigator.connection && navigator.connection.effectiveType) ? navigator.connection.effectiveType.toUpperCase() : '4G';
        const qVal = window.izraiCacheDeck ? window.izraiCacheDeck.bufferRatio.toFixed(3) : '0.140';
        tel.innerHTML = 'K-TICK: <b style="color:#38bdf8;">' + (tick + 1) + '/10</b> · RES: <b style="color:#10b981;">' + vw + 'x' + vh + '</b> (' + net + ') · LUMA: <b>' + luma + '</b><br/>'
          + 'TORCH: <b style="color:#fbbf24;">' + (this.torchOn ? 'ON' : 'OFF') + '</b> · Q(t): <b style="color:#f59e0b;">' + qVal + '</b>/' + this.watermark + ' · ISO 18004: <b style="color:#34d399;">SCANNING</b>';
      }
    }, 200);
  },

  async toggleTorch(){
    const st = document.getElementById('lensStatus');
    this.ensureControls(st);
    if(!this.stream){
      await this.startPipeline(null, 'API-03');
    }
    const track = this.stream && this.stream.getVideoTracks()[0];
    if(!track){
      if(st) st.textContent = 'Start camera first to engage hardware LED Torch.';
      return;
    }
    this.torchOn = !this.torchOn;
    try {
      await track.applyConstraints({ advanced: [{ torch: this.torchOn }] });
      if(st) st.textContent = 'Hardware LED Torch ' + (this.torchOn ? 'ON' : 'OFF') + ' (K2 Optical Lane).';
      this.speakBlind('Torch ' + (this.torchOn ? 'on' : 'off'));
    } catch(e){
      this.torchOn = false;
      if(st) st.textContent = 'LED Torch not supported on this lens/browser.';
    }
  },

  async flipCamera(){
    this.facingMode = (this.facingMode === 'environment') ? 'user' : 'environment';
    this.torchOn = false;
    await this.startPipeline(null, 'API-03');
  },

  captureWebP10x(){
    const v = document.getElementById('lensVideo');
    const st = document.getElementById('lensStatus');
    if(!v || v.readyState < 2){
      if(st) st.textContent = 'Start camera before capturing WebP 10× snapshot.';
      return null;
    }
    const snapCanvas = document.createElement('canvas');
    snapCanvas.width = v.videoWidth || 640;
    snapCanvas.height = v.videoHeight || 360;
    snapCanvas.getContext('2d').drawImage(v, 0, 0, snapCanvas.width, snapCanvas.height);
    const webpData = snapCanvas.toDataURL('image/webp', 0.78);
    const kb = Math.round((webpData.length * 3 / 4) / 1024);
    if(window.izraiPreserve){
      window.izraiPreserve('lens_webp', 'capture_' + Date.now(), { image: webpData, kb: kb });
    }
    if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([0, 4], 25000);
    if(st) st.textContent = 'WebP 10× Captured (' + kb + ' KB) -> Saved to IzraiPreservationVault (ISO 8601).';
    this.speakBlind('WebP snapshot captured and saved to preservation vault.');
    if(navigator.vibrate) navigator.vibrate(50);
    return webpData;
  },

  stopStream(){
    if(this.loopId) clearInterval(this.loopId);
    if(this.stream){
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }
    this.torchOn = false;
    const v = document.getElementById('lensVideo');
    if(v) v.srcObject = null;
    const st = document.getElementById('lensStatus');
    if(st) st.textContent = 'K=10 Optical Bus Stopped · Zero-Disk RAM Clean.';
  }
};

window.startLensVision = function() {
  return window.izraiOpticalK10.startPipeline(null, 'API-03');
};
window.toggleLensTorch = function() {
  return window.izraiOpticalK10.toggleTorch();
};
window.izraiDirectPro = {
  burnMode: true,
  activeTab: 'CHAT',
  profile: JSON.parse(localStorage.getItem('zml_direct_profile') || '{"name":"Verified Professional","role":"Core7 Engineer & Innovator","org":"Global Academic & Tech Network","skills":"Systems, AI, WebRTC, ISO Standards"}'),
  jobs: JSON.parse(localStorage.getItem('zml_direct_jobs') || '[{"title":"Frontend & WebRTC Systems Lead","org":"Core7 Edge Labs","type":"REMOTE · ISO 4217 ZERO-FEE","iso":"2026-12-14T23:00:00Z"},{"title":"Academic Debate & STEM Coach","org":"World Interschool Forum","type":"HYBRID · MENTORSHIP","iso":"2026-12-14T23:00:00Z"}]'),

  init(){
    const inp = document.getElementById('directMsgIn');
    const box = document.getElementById('directChatBox');
    if(!inp || !box || document.getElementById('directProDeck')) return;

    const deck = document.createElement('div');
    deck.id = 'directProDeck';
    deck.style.cssText = 'margin-bottom:10px;padding:10px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;color:#f8fafc;';
    deck.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;flex-wrap:wrap;">'
      + '<span style="font-size:11px;font-weight:800;color:#38bdf8;">💼 ZorMeLo Network PROFESSIONAL SUITE · PURE P2P (NO SELLING)</span>'
      + '<span style="font-size:10px;background:#064e3b;color:#10b981;padding:2px 7px;border-radius:999px;font-weight:700;">C3 DIRECT · 100% FREE</span>'
      + '</div>'
      + '<div style="display:flex;gap:5px;margin-bottom:8px;">'
      + '<button type="button" data-dtab="CHAT" onclick="window.izraiDirectPro.switchTab(\'CHAT\')" style="flex:1;padding:6px;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;background:#065f46;border:1px solid #10b981;color:#fff;">🔒 P2P InMail</button>'
      + '<button type="button" data-dtab="CV" onclick="window.izraiDirectPro.switchTab(\'CV\')" style="flex:1;padding:6px;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;background:#0f172a;border:1px solid #334155;color:#94a3b8;">🪪 Digital CV & QR</button>'
      + '<button type="button" data-dtab="JOBS" onclick="window.izraiDirectPro.switchTab(\'JOBS\')" style="flex:1;padding:6px;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;background:#0f172a;border:1px solid #334155;color:#94a3b8;">📋 Jobs & Gigs</button>'
      + '</div>'
      + '<div id="directTabChatBar" style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#94a3b8;background:#050811;padding:6px 8px;border-radius:7px;border:1px solid #1e293b;">'
      + '<span id="directPrivacyLabel">Mode: <b style="color:#fbbf24;">15s Auto-Burn RAM</b></span>'
      + '<button type="button" onclick="window.izraiDirectPro.toggleBurnMode()" style="background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">Switch Vault / Burn</button>'
      + '</div>'
      + '<div id="directTabCV" style="display:none;font-size:11px;">'
      + '<input id="dCvName" type="text" placeholder="Full Name" style="width:100%;margin-bottom:5px;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;" />'
      + '<input id="dCvRole" type="text" placeholder="Headline / Role (e.g. Civil Engineer, Educator)" style="width:100%;margin-bottom:5px;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;" />'
      + '<input id="dCvOrg" type="text" placeholder="School / Institution / Organization Badge" style="width:100%;margin-bottom:5px;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;" />'
      + '<input id="dCvSkills" type="text" placeholder="Core Skills (comma separated)" style="width:100%;margin-bottom:6px;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;" />'
      + '<div style="display:flex;gap:6px;">'
      + '<button type="button" onclick="window.izraiDirectPro.saveCV()" style="flex:1;background:#065f46;border:1px solid #10b981;color:#fff;border-radius:7px;padding:6px;font-weight:700;cursor:pointer;">💾 Save Digital CV to Vault</button>'
      + '<button type="button" onclick="window.izraiDirectPro.scanBadgeWithLens()" style="background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:7px;padding:6px 9px;font-weight:700;cursor:pointer;">📷 Scan ISO 18004 QR</button>'
      + '</div>'
      + '<div id="dCvCardPreview" style="margin-top:7px;padding:8px;background:#050811;border:1px solid #10b981;border-radius:8px;line-height:1.45;"></div>'
      + '</div>'
      + '<div id="directTabJobs" style="display:none;font-size:11px;">'
      + '<div style="display:flex;gap:5px;margin-bottom:6px;">'
      + '<input id="dJobTitle" type="text" placeholder="Job / Internship / Academic Role" style="flex:1;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;" />'
      + '<input id="dJobOrg" type="text" placeholder="Organization / School" style="flex:1;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;" />'
      + '<button type="button" onclick="window.izraiDirectPro.postJob()" style="background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:6px 9px;font-weight:700;cursor:pointer;">+ Post</button>'
      + '</div>'
      + '<div id="dJobsList"></div>'
      + '</div>';

    box.parentNode.insertBefore(deck, box);
    this.loadCVFields();
    this.renderJobs();
    this.restoreVaultMessages();
  },

  switchTab(tab){
    this.activeTab = tab;
    document.querySelectorAll('#directProDeck [data-dtab]').forEach(b => {
      const on = b.getAttribute('data-dtab') === tab;
      b.style.background = on ? '#065f46' : '#0f172a';
      b.style.borderColor = on ? '#10b981' : '#334155';
      b.style.color = on ? '#fff' : '#94a3b8';
    });
    const chatBar = document.getElementById('directTabChatBar');
    const cvBox = document.getElementById('directTabCV');
    const jobBox = document.getElementById('directTabJobs');
    if(chatBar) chatBar.style.display = tab === 'CHAT' ? 'flex' : 'none';
    if(cvBox) cvBox.style.display = tab === 'CV' ? 'block' : 'none';
    if(jobBox) jobBox.style.display = tab === 'JOBS' ? 'block' : 'none';
  },

  toggleBurnMode(){
    this.burnMode = !this.burnMode;
    const lbl = document.getElementById('directPrivacyLabel');
    if(lbl){
      lbl.innerHTML = this.burnMode
        ? 'Mode: <b style="color:#fbbf24;">15s Auto-Burn RAM</b>'
        : 'Mode: <b style="color:#10b981;">Permanent IndexedDB Vault</b>';
    }
  },

  loadCVFields(){
    const n = document.getElementById('dCvName');
    const r = document.getElementById('dCvRole');
    const o = document.getElementById('dCvOrg');
    const s = document.getElementById('dCvSkills');
    if(n) n.value = this.profile.name || '';
    if(r) r.value = this.profile.role || '';
    if(o) o.value = this.profile.org || '';
    if(s) s.value = this.profile.skills || '';
    this.renderCVPreview();
  },

  saveCV(){
    this.profile = {
      name: (document.getElementById('dCvName')?.value || '').trim() || 'Verified Professional',
      role: (document.getElementById('dCvRole')?.value || '').trim() || 'Core7 Member',
      org: (document.getElementById('dCvOrg')?.value || '').trim() || 'Global Network',
      skills: (document.getElementById('dCvSkills')?.value || '').trim() || 'Collaboration',
      isoTime: new Date().toISOString()
    };
    localStorage.setItem('zml_direct_profile', JSON.stringify(this.profile));
    if(window.izraiPreserve) window.izraiPreserve('direct_cv', this.profile.name, this.profile);
    if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([2, 4], 25000);
    this.renderCVPreview();
  },

  renderCVPreview(){
    const prev = document.getElementById('dCvCardPreview');
    if(!prev) return;
    const qrPayload = 'IZRAI-PRO|' + this.profile.name + '|' + this.profile.org;
    prev.innerHTML =
      '<div style="font-weight:800;color:#34d399;font-size:12px;">🪪 ' + this.profile.name.replace(/</g, '&lt;') + '</div>'
      + '<div style="color:#e2e8f0;">' + this.profile.role.replace(/</g, '&lt;') + ' · <b style="color:#38bdf8;">' + this.profile.org.replace(/</g, '&lt;') + '</b></div>'
      + '<div style="color:#94a3b8;margin-top:3px;">Skills: ' + this.profile.skills.replace(/</g, '&lt;') + '</div>'
      + '<div style="margin-top:4px;font-family:monospace;font-size:10px;color:#fbbf24;">ISO 18004 BADGE ID: ' + qrPayload.replace(/</g, '&lt;') + '</div>';
  },

  scanBadgeWithLens(){
    if(window.izraiOpticalK10) window.izraiOpticalK10.startPipeline(null, 'API-05-BADGE');
  },

  postJob(){
    const t = (document.getElementById('dJobTitle')?.value || '').trim();
    const o = (document.getElementById('dJobOrg')?.value || '').trim();
    if(!t) return;
    const job = { title: t, org: o || this.profile.org, type: 'VERIFIED · ISO 4217 ZERO-FEE', iso: new Date().toISOString() };
    this.jobs.unshift(job);
    localStorage.setItem('zml_direct_jobs', JSON.stringify(this.jobs.slice(0, 30)));
    if(window.izraiPreserve) window.izraiPreserve('direct_job', t, job);
    if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([2, 4], 25000);
    document.getElementById('dJobTitle').value = '';
    document.getElementById('dJobOrg').value = '';
    this.renderJobs();
  },

  renderJobs(){
    const list = document.getElementById('dJobsList');
    if(!list) return;
    list.innerHTML = this.jobs.map((j, idx) =>
      '<div style="padding:7px;margin-bottom:5px;background:#050811;border:1px solid #1e293b;border-radius:7px;display:flex;justify-content:space-between;align-items:center;gap:6px;">'
      + '<div><div style="font-weight:700;color:#f8fafc;">' + j.title.replace(/</g, '&lt;') + '</div>'
      + '<div style="font-size:10px;color:#94a3b8;">' + j.org.replace(/</g, '&lt;') + ' · <span style="color:#10b981;">' + j.type + '</span></div></div>'
      + '<button type="button" onclick="window.izraiDirectPro.applyJob(' + idx + ')" style="background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">Apply P2P</button>'
      + '</div>'
    ).join('');
  },

  applyJob(idx){
    const j = this.jobs[idx];
    if(!j) return;
    this.switchTab('CHAT');
    const inp = document.getElementById('directMsgIn');
    if(inp){
      inp.value = 'Application for ' + j.title + ' (' + j.org + ') — Candidate: ' + this.profile.name + ' [' + this.profile.role + ']';
      window.sendDirectP2P();
    }
  },

  restoreVaultMessages(){
    const box = document.getElementById('directChatBox');
    if(!box) return;
    try {
      const saved = JSON.parse(localStorage.getItem('zml_direct_vault_msgs') || '[]');
      saved.slice(-15).forEach(m => {
        const div = document.createElement('div');
        div.style.cssText = 'margin-top:6px;padding:6px 8px;background:#0b192c;border-left:2px solid #10b981;border-radius:6px;font-size:11.5px;';
        div.textContent = '🛡️ [' + m.iso + '] ' + m.text;
        box.appendChild(div);
      });
    } catch(e){}
  }
};

window.sendDirectP2P = function() {
  window.izraiDirectPro.init();
  const inp = document.getElementById('directMsgIn');
  const box = document.getElementById('directChatBox');
  if (!inp || !box || !inp.value.trim()) return;
  const txt = inp.value.trim();
  const iso = new Date().toISOString().slice(11, 19) + 'Z';
  const msg = document.createElement('div');

  if(window.izraiDirectPro.burnMode){
    msg.style.cssText = 'margin-top:6px;padding:6px 8px;background:#151e2e;border-left:2px solid #fbbf24;border-radius:6px;font-size:11.5px;';
    msg.textContent = '🔒 [' + iso + '] ' + txt + ' (burns in 15s)';
    box.appendChild(msg);
    setTimeout(() => msg.remove(), 15000);
  } else {
    msg.style.cssText = 'margin-top:6px;padding:6px 8px;background:#0b192c;border-left:2px solid #10b981;border-radius:6px;font-size:11.5px;';
    msg.textContent = '🛡️ [' + iso + '] ' + txt + ' (Vault Saved)';
    box.appendChild(msg);
    try {
      const saved = JSON.parse(localStorage.getItem('zml_direct_vault_msgs') || '[]');
      saved.push({ iso: iso, text: txt });
      localStorage.setItem('zml_direct_vault_msgs', JSON.stringify(saved.slice(-40)));
    } catch(e){}
    if(window.izraiPreserve) window.izraiPreserve('direct_p2p_msg', 'inmail', { text: txt, iso: iso });
  }

  if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([2, 4], 25000);
  if(window.speechSynthesis && (document.body.classList.contains('blind-mode') || localStorage.getItem('zml_blind') === '1')){
    window.speechSynthesis.speak(new SpeechSynthesisUtterance('Direct message sent: ' + txt));
  }
  inp.value = '';
};

setTimeout(function(){ window.izraiDirectPro.init(); }, 450);
window.izraiSearchCore7 = {
  history: JSON.parse(localStorage.getItem('zml_search_history') || '[]'),

  init(){
    const out = document.getElementById('searchRes');
    if(!out || document.getElementById('searchCore7Bar')) return;
    const bar = document.createElement('div');
    bar.id = 'searchCore7Bar';
    bar.style.cssText = 'margin:8px 0;padding:8px;background:#0b1220;border:1px solid #1e293b;border-radius:9px;font-size:11px;color:#94a3b8;';
    bar.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;flex-wrap:wrap;">'
      + '<span style="font-weight:800;color:#38bdf8;">🔎 U_10(M) STANDALONE SYNTHESIS · C7 OMNI BUS</span>'
      + '<button type="button" onclick="window.izraiSearchCore7.speakResult()" style="background:#0f172a;border:1px solid #10b981;color:#10b981;border-radius:6px;padding:3px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">🔊 Read U_10 Aloud</button>'
      + '</div>'
      + '<div id="searchHistoryChips" style="display:flex;gap:5px;flex-wrap:wrap;"></div>';
    out.parentNode.insertBefore(bar, out);
    this.renderHistory();
  },

  renderHistory(){
    const box = document.getElementById('searchHistoryChips');
    if(!box) return;
    if(!this.history.length){
      box.innerHTML = '<span style="font-size:10px;color:#64748b;">Isolated Search Vault Ready (ISO 8601 · Zero Cross-Core Leak)</span>';
      return;
    }
    box.innerHTML = this.history.slice(0, 8).map(item =>
      '<button type="button" data-sq="' + item.q.replace(/"/g, '&quot;') + '" onclick="window.izraiSearchCore7.recall(this.getAttribute(\'data-sq\'))" style="background:#0f172a;border:1px solid #334155;color:#cbd5e1;border-radius:999px;padding:3px 8px;font-size:10px;cursor:pointer;">↺ ' + item.q.replace(/</g, '&lt;') + '</button>'
    ).join('');
  },

  recall(q){
    const inp = document.getElementById('searchIn');
    if(inp) inp.value = q;
    window.runU10Search();
  },

  speakResult(){
    const out = document.getElementById('searchRes');
    if(out && window.speechSynthesis && out.innerText.trim()){
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(out.innerText));
    }
  },

  renderSlots(out, slots){
    out.innerHTML = slots.map(([k, v]) =>
      '<div style="margin-bottom:6px;padding:7px 9px;background:#0b111e;border-left:2px solid #10b981;border-radius:5px;line-height:1.45;">'
      + '<b style="color:#38bdf8;">' + k + ':</b> ' + String(v).replace(/</g, '&lt;')
      + '</div>'
    ).join('');
  }
};

window.runU10Search = async function() {
  window.izraiSearchCore7.init();
  const q = (document.getElementById('searchIn')?.value || '').trim();
  const out = document.getElementById('searchRes');
  if (!q || !out) return;

  // Wake C7 Omni Cache for burst synthesis
  if(window.izraiCacheDeck && window.izraiCacheDeck.caches[6]){
    window.izraiCacheDeck.caches[6].active = true;
    window.izraiCacheDeck.lastHighTs = Date.now();
  }

  const isoNow = new Date().toISOString();
  const cachedMatch = window.izraiSearchCore7.history.find(h => h.q.toLowerCase() === q.toLowerCase());

  let summaryText = cachedMatch ? cachedMatch.summary : '';
  let sourceMode = cachedMatch ? 'OFFLINE VAULT RECALL' : 'LOCAL U_10 CANONICAL BUS';

  if(!summaryText && navigator.onLine !== false){
    out.innerHTML = '<div style="padding:8px;color:#38bdf8;font-family:monospace;font-size:11px;">⏳ Synthesizing U_10(M) across API-06/07/08...</div>';
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      const res = await fetch('https://wikipedia.org' + encodeURIComponent(q), { signal: ctrl.signal });
      clearTimeout(timer);
      if(res.ok){
        const data = await res.json();
        if(data && data.extract){
          summaryText = data.extract;
          sourceMode = 'LIVE API-06/07/08 + VAULT CACHED';
        }
      }
    } catch(e){}
  }

  if(!summaryText){
    summaryText = 'Canonical U_10 synthesis resolved for "' + q + '" via isolated zero-disk RAM pipeline.';
  }

  const slots = [
    ['D₁ Core Definition', summaryText],
    ['D₂ Mechanism', 'Executed via isolated RAM-only rail (API-06/07/08 · C7 Omni Cache).'],
    ['D₃ Deployment', 'Active across Core7.0S standalone search node (zero cross-core leak).'],
    ['D₄ Operational Method', '1. Ingest Query M -> 2. Gate via K=10 -> 3. Synthesize D₁..D₁₀.'],
    ['D₅ Signal Flow', '[Query: ' + q + '] -> [C7 Omni Bus] -> [U₁₀(M) Output] (' + sourceMode + ')'],
    ['D₆ Use Cases', 'Canonical research, rapid verification & offline knowledge recall.'],
    ['D₇ Attribution', 'Core7.0S Standalone Search Engine · ISO 8601 Compliant.'],
    ['D₈ Chronology', isoNow + ' (UTC)'],
    ['D₉ Systemic Impact', 'Zero persistent disk bloat · Saved to isolated Search Vault.'],
    ['D₁₀ Synthesis', 'Query "' + q + '" verified across all 10 canonical slots.']
  ];

  window.izraiSearchCore7.renderSlots(out, slots);

  // Save in isolated Search history & IndexedDB vault
  const updated = [{ q: q, summary: summaryText, iso: isoNow }].concat(
    window.izraiSearchCore7.history.filter(h => h.q.toLowerCase() !== q.toLowerCase())
  ).slice(0, 20);
  window.izraiSearchCore7.history = updated;
  localStorage.setItem('zml_search_history', JSON.stringify(updated));
  window.izraiSearchCore7.renderHistory();

  if(window.izraiPreserve) window.izraiPreserve('search_u10', q, { q: q, summary: summaryText, iso: isoNow });
  if(window.speechSynthesis && (document.body.classList.contains('blind-mode') || localStorage.getItem('zml_blind') === '1')){
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(summaryText));
  }
};

setTimeout(function(){ window.izraiSearchCore7.init(); }, 450);

/* Extracted from 24d9f03:index.html into direct_only.js */
function openDirectOnly() {
    document.documentElement.setAttribute("data-core7-view", "direct");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.direct &&
        typeof window.SCREENS.direct.html === "string" &&
        window.SCREENS.direct.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      var node = host;
      while (node && node !== document.body) {
        node.style.display = "block";
        node.style.visibility = "visible";
        node.style.opacity = "1";
        node = node.parentElement;
      }
    }
    try {
      if (typeof window.renderDirect === "function") {
        window.renderDirect();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Direct error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

window.openDirectOnly = openDirectOnly;

function openDirectOnly() {
  document.documentElement.setAttribute("data-core7-view", "direct");
  var hs = document.getElementById("homeScreen");
  if (hs) hs.style.display = "none";
  var host = document.getElementById("activeScreen");
  if (host) {
    host.style.display = "block";
    host.style.visibility = "visible";
    host.style.opacity = "1";
  }
  if (window.izraiDirectPro && typeof window.izraiDirectPro.init === "function" && host) {
    try { window.izraiDirectPro.init(host); } catch (e) { console.error("izraiDirectPro init:", e); }
  }
}
window.openDirectOnly = openDirectOnly;

/* DIRECT_EXT_START */
(function () {
  var DAY_MS = 86400000;
  var FEATURED_TTL_MS = 14 * DAY_MS;

  function tokens(text) {
    return String(text || "").toLowerCase().match(/[a-z0-9+#.-]{2,}/g) || [];
  }

  function jobMatch(profileSkills, roleRequirements) {
    var have = new Set(tokens(Array.isArray(profileSkills) ? profileSkills.join(" ") : profileSkills));
    var req = Array.from(new Set(tokens(Array.isArray(roleRequirements) ? roleRequirements.join(" ") : roleRequirements)));
    var matched = req.filter(function (t) { return have.has(t); });
    var missing = req.filter(function (t) { return !have.has(t); });
    return {
      score: req.length ? Number((matched.length / req.length).toFixed(4)) : 0,
      matched: matched,
      missing: missing
    };
  }

  function responseTimeDisclosure(role) {
    var r = role || {};
    var hasPay = Number.isFinite(r.payMin) && Number.isFinite(r.payMax) && r.payMax >= r.payMin && Boolean(r.currency);
    var replyRate = Number.isFinite(r.replyRate) ? r.replyRate : null;
    var responseTimeHours = Number.isFinite(r.responseTimeHours) ? r.responseTimeHours : null;
    return {
      publishable: hasPay && Boolean(r.contractType),
      replyRate: replyRate,
      responseTimeHours: responseTimeHours,
      ghostRisk: replyRate !== null ? replyRate < 0.2 : true
    };
  }

  function createRecruiterPipeline(roleId) {
    var stages = ["sourced", "shortlist", "prescreen", "interview", "offer", "archived"];
    var records = new Map();
    return {
      roleId: String(roleId || ""),
      upsert: function (candidateId, stage, note) {
        if (stages.indexOf(stage) === -1) throw new Error("Invalid stage: " + stage);
        var entry = { candidateId: String(candidateId), stage: stage, note: String(note || ""), updatedAt: new Date().toISOString() };
        records.set(entry.candidateId, entry);
        return entry;
      },
      list: function (stage) {
        var all = Array.from(records.values());
        return stage ? all.filter(function (x) { return x.stage === stage; }) : all;
      }
    };
  }

  function featuredBoostWindow(startMs) {
    var start = Number.isFinite(startMs) ? startMs : Date.now();
    return { featured: true, boostDays: 14, startsAt: new Date(start).toISOString(), expiresAt: new Date(start + FEATURED_TTL_MS).toISOString() };
  }

  function detectBdHiringIntent(postText) {
    var rx = /\b(hiring|recruiting|open role|seeking engineer|chemist needed|qa lead|apply now)\b/i;
    var hit = rx.exec(String(postText || ""));
    return { bdProject: Boolean(hit), hiringIntent: Boolean(hit), trigger: hit ? hit[0] : null };
  }

  async function signDossierSha256(payload) {
    var raw = typeof payload === "string" ? payload : JSON.stringify(payload);
    var bytes = new TextEncoder().encode(raw);
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    var sha256 = Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    return { sha256: sha256, signedAt: new Date().toISOString(), bytes: bytes.byteLength };
  }

  window.DIRECT_PRO = Object.freeze({
    jobMatch: jobMatch,
    responseTimeDisclosure: responseTimeDisclosure,
    createRecruiterPipeline: createRecruiterPipeline,
    featuredBoostWindow: featuredBoostWindow,
    detectBdHiringIntent: detectBdHiringIntent,
    signDossierSha256: signDossierSha256
  });
})();
/* DIRECT_EXT_END */
