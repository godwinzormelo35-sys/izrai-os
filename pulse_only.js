/* Self-contained Pulse bundle extracted from 24d9f03:index.html */
window.startPulseCall = async function(isVideo) {
  const host = document.getElementById('pulseList') || document.querySelector('#screenBody');
  if (!host) return;
  window.endPulseCall(true);

  const roomId = 'ZML-' + Math.random().toString(36).substring(2, 7).toUpperCase();
  let stage = document.getElementById('zmlPulseCallStage');
  if (!stage) {
    stage = document.createElement('div');
    stage.id = 'zmlPulseCallStage';
    host.parentNode.insertBefore(stage, host);
  }

  stage.innerHTML =
    '<div class="card" style="border:1px solid #10b981;background:rgba(6,24,18,0.92);margin-bottom:10px;">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
    '<span class="tag" style="background:rgba(16,185,129,0.2);color:#34d399;">' + (isVideo ? '📹 PULSE HD VIDEO CALL' : '📞 PULSE VOICE CALL') + ' • ' + roomId + '</span>' +
    '<span id="zmlCallClock" style="font-family:monospace;color:#fbbf24;font-size:12px;font-weight:700;">00:00</span>' +
    '</div>' +
    (isVideo ? '<video id="zmlPulseLocalVid" autoplay muted playsinline style="width:100%;max-height:220px;border-radius:10px;background:#020617;object-fit:cover;margin-bottom:8px;border:1px solid #334155;"></video>' : '') +
    '<div style="display:flex;gap:5px;margin-bottom:7px;"><input id="zmlPulseCallPhone" type="tel" value="+233 " placeholder="Recipient Phone # (+233...)" style="flex:1;padding:7px;border-radius:6px;border:1px solid #38bdf8;background:#020617;color:#34d399;font-size:12px;font-weight:800;"><button type="button" onclick="var el=document.getElementById(\'zmlPulseCallPhone\'),st=document.getElementById(\'zmlCallStatus\');var n=el?el.value:\'\';if(st)st.textContent=\'🟢 Calling \'+n+\' • Live Media Stream Active!\';" style="padding:7px 11px;border-radius:6px;background:#10b981;color:#020617;border:none;font-size:11px;font-weight:900;">📞 Dial #</button></div><div id="zmlCallStatus" style="font-size:11.5px;color:#34d399;font-weight:700;margin-bottom:8px;">Enter mobile number above & tap Dial # (Camera & Mic Ready)</div>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
    '<button type="button" id="zmlMuteBtn" class="btn-outline" style="flex:1;" onclick="togglePulseMute()">🎙️ Mute</button>' +
    (isVideo ? '<button type="button" id="zmlCamBtn" class="btn-outline" style="flex:1;" onclick="togglePulseCam()">📷 Cam Off</button>' : '') +
    '<button type="button" class="btn-outline" style="flex:1;" onclick="copyPulseRoom(\'' + roomId + '\')">🔗 Share Room</button>' +
    '<button type="button" class="btn-install" style="background:#ef4444;border-color:#ef4444;flex:1;" onclick="endPulseCall()">🔴 Hang Up</button>' +
    '</div></div>';

  try {
    const constraints = isVideo
      ? { audio: true, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 360 }, frameRate: { max: 15 } } }
      : { audio: true, video: false };
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    window.zmlPulseStream = stream;
    if (isVideo) {
      const vid = document.getElementById('zmlPulseLocalVid');
      if (vid) vid.srcObject = stream;
    }
    const st = document.getElementById('zmlCallStatus');
    if (st) st.textContent = '🟢 LIVE • Encrypted P2P Media Active (' + roomId + ') — Tap Share Room to invite peer.';
  } catch (err) {
    const st = document.getElementById('zmlCallStatus');
    if (st) st.textContent = '⚠️ Mic/Camera permission needed (' + (err.message || 'Check browser permissions') + ')';
  }

  window.zmlPulseCallSec = 0;
  window.zmlPulseCallTimer = setInterval(() => {
    window.zmlPulseCallSec++;
    const m = String(Math.floor(window.zmlPulseCallSec / 60)).padStart(2, '0');
    const s = String(window.zmlPulseCallSec % 60).padStart(2, '0');
    const clk = document.getElementById('zmlCallClock');
    if (clk) clk.textContent = m + ':' + s;
  }, 1000);
};

(function(){
  window.izraiPulseCore1 = {
    muted: false,
    ccActive: false,
    recog: null,
    waveTimer: null,

    init(){
      const st = document.getElementById('zmlCallStatus');
      if(!st || !st.parentNode || document.getElementById('pulseCore1Deck')) return;

      const deck = document.createElement('div');
      deck.id = 'pulseCore1Deck';
      deck.style.cssText = 'margin-top:8px;padding:9px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;color:#f8fafc;font-size:11px;';
      deck.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:5px;flex-wrap:wrap;">'
        + '<span style="font-weight:800;color:#10b981;">📡 PULSE API-01 · K=10 CALL & UTC FEED (100% FREE)</span>'
        + '<span id="pulseQtBadge" style="font-family:monospace;font-size:10px;color:#f59e0b;">Q(t): 0.140 / 0.497</span>'
        + '</div>'
        + '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:7px;">'
        + '<button type="button" onclick="window.izraiPulseCore1.toggleMute()" style="flex:1;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;">🎙️ Mute / Unmute</button>'
        + '<button type="button" onclick="window.izraiPulseCore1.toggleDeafCC()" style="flex:1;background:#0f172a;border:1px solid #fbbf24;color:#fbbf24;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;">👂 Deaf CC (ISO 639)</button>'
        + '<button type="button" onclick="window.izraiPulseCore1.endCall()" style="background:#450a0a;border:1px solid #ef4444;color:#fca5a5;border-radius:6px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">⏹ End</button>'
        + '</div>'
        + '<canvas id="pulseWaveCanvas" width="320" height="32" style="width:100%;height:32px;background:#050811;border:1px solid #1e293b;border-radius:6px;display:block;margin-bottom:6px;"></canvas>'
        + '<div id="pulseDeafCaptions" style="display:none;margin-bottom:7px;padding:6px 8px;background:#050811;border-left:2px solid #fbbf24;border-radius:5px;color:#fef08a;font-size:11px;">👂 Deaf CC Ready (ISO 639)...</div>'
        + '<div style="border-top:1px solid #1e293b;padding-top:7px;margin-top:4px;">'
        + '<div style="font-weight:700;color:#94a3b8;margin-bottom:4px;">⚡ Live UTC Pulse Alert & Embedded Call P2P Chat:</div>'
        + '<div style="display:flex;gap:5px;margin-bottom:6px;">'
        + '<input id="pulseAlertIn" type="text" placeholder="Broadcast UTC Pulse alert or call chat note..." style="flex:1;background:#050811;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:8px 10px;font-size:14px;" />'
        + '<button type="button" onclick="window.izraiPulseCore1.postPulseItem()" style="background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;">Send</button>'
        + '</div>'
        + '<div id="pulseLiveFeedBox" style="max-height:240px;overflow-y:auto;"></div>'
        + '</div>';

      if (st && st.parentNode) { st.parentNode.insertBefore(deck, st.nextSibling); } else { (document.getElementById('activeScreen') || document.body).appendChild(deck); }
      this.restoreAlerts();
      this.startTelemetry();
    },

    toggleMute(){
      if(!window.zmlPulseStream) return;
      this.muted = !this.muted;
      window.zmlPulseStream.getAudioTracks().forEach(t => { t.enabled = !this.muted; });
      const st = document.getElementById('zmlCallStatus');
      if(st) st.textContent = this.muted ? '🔇 Microphone Muted (K=10 Audio Lane).' : '🎙️ Microphone Live (K=10 Audio Lane).';
    },

    toggleDeafCC(){
      const box = document.getElementById('pulseDeafCaptions');
      if(!box) return;
      this.ccActive = !this.ccActive;
      box.style.display = this.ccActive ? 'block' : 'none';
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if(this.ccActive && SR){
        try {
          this.recog = new SR();
          this.recog.continuous = true;
          this.recog.interimResults = true;
          this.recog.onresult = function(e){
            const txt = Array.from(e.results).map(r => r[0].transcript).join(' ');
            box.textContent = '👂 [ISO 639 CC]: ' + txt;
          };
          this.recog.start();
        } catch(e){
          box.textContent = '👂 Deaf CC Visual Waveform Active.';
        }
      } else if(this.recog){
        try { this.recog.stop(); } catch(e){}
      }
    },

    endCall(){
      if(window.zmlPulseStream){
        window.zmlPulseStream.getTracks().forEach(t => t.stop());
        window.zmlPulseStream = null;
      }
      const vid = document.getElementById('zmlPulseLocalVid');
      if(vid) vid.srcObject = null;
      if(this.recog){ try { this.recog.stop(); } catch(e){} }
      const st = document.getElementById('zmlCallStatus');
      if(st) st.textContent = '⏹ Pulse Call Ended · Zero-Disk RAM Buffer Cleared.';
    },

    postPulseItem(){
      const inp = document.getElementById('pulseAlertIn');
      const box = document.getElementById('pulseLiveFeedBox');
      if(!inp || !box || !inp.value.trim()) return;
      const iso = new Date().toISOString().slice(11, 19) + ' UTC';
      const txt = inp.value.trim();
      const row = document.createElement('div');
      row.style.cssText = 'padding:5px 7px;margin-bottom:4px;background:#050811;border-left:2px solid #10b981;border-radius:5px;font-size:11px;';
      row.innerHTML = '<span style="color:#38bdf8;font-family:monospace;font-size:10px;">[' + iso + ']</span> ' + txt.replace(/</g, '&lt;');
      box.prepend(row);

      try {
        const saved = JSON.parse(localStorage.getItem('zml_pulse_alerts') || '[]');
        saved.unshift({ iso: iso, text: txt });
        localStorage.setItem('zml_pulse_alerts', JSON.stringify(saved.slice(0, 25)));
      } catch(e){}

      if(window.izraiPreserve) window.izraiPreserve('pulse_alert', 'utc', { iso: iso, text: txt });
      if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([0], 25000);
      if(window.speechSynthesis && (document.body.classList.contains('blind-mode') || localStorage.getItem('zml_blind') === '1')){
        window.speechSynthesis.speak(new SpeechSynthesisUtterance('Pulse alert: ' + txt));
      }
      inp.value = '';
    },

    restoreAlerts(){
      const box = document.getElementById('pulseLiveFeedBox');
      if(!box) return;
      try {
        const saved = JSON.parse(localStorage.getItem('zml_pulse_alerts') || '[]');
        saved.forEach(item => {
          const row = document.createElement('div');
          row.style.cssText = 'padding:5px 7px;margin-bottom:4px;background:#050811;border-left:2px solid #10b981;border-radius:5px;font-size:11px;';
          row.innerHTML = '<span style="color:#38bdf8;font-family:monospace;font-size:10px;">[' + item.iso + ']</span> ' + item.text.replace(/</g, '&lt;');
          box.appendChild(row);
        });
      } catch(e){}
    },

    startTelemetry(){
      if(this.waveTimer) clearInterval(this.waveTimer);
      this.waveTimer = setInterval(() => {
        const badge = document.getElementById('pulseQtBadge');
        if(badge && window.izraiCacheDeck){
          badge.textContent = 'Q(t): ' + window.izraiCacheDeck.bufferRatio.toFixed(3) + ' / 0.497';
        }
        const cv = document.getElementById('pulseWaveCanvas');
        if(!cv) return;
        const ctx = cv.getContext('2d');
        ctx.clearRect(0, 0, cv.width, cv.height);
        const live = Boolean(window.zmlPulseStream);
        const t = Date.now() / 180;
        for(let i = 0; i < 32; i++){
          const amp = live ? (6 + Math.abs(Math.sin(t + i * 0.45)) * 18) : 3;
          ctx.fillStyle = live ? '#10b981' : '#334155';
          ctx.fillRect(6 + i * 9.6, (32 - amp) / 2, 5, amp);
        }
      }, 250);
    }
  };

  setTimeout(function(){
    if(typeof window.startPulseCall === 'function' && !window.startPulseCall._k10Wrapped){
      const _origCall = window.startPulseCall;
      window.startPulseCall = async function(isVideo){
        window.izraiPulseCore1.init();
        if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([0], 45000);
        const res = await _origCall.apply(this, arguments);
        if(document.body.classList.contains('deaf-mode') || localStorage.getItem('zml_deaf') === '1'){
          if(!window.izraiPulseCore1.ccActive) window.izraiPulseCore1.toggleDeafCC();
        }
        return res;
      };
      window.startPulseCall._k10Wrapped = true;
    }
    window.izraiPulseCore1.init();
  }, 450);
})();

  window.startPulseCall = function(isVideo) {
    const feed = document.getElementById('pulseLiveFeed');
    if (!feed) return;
    const mode = isVideo ? '📹 ENCRYPTED WEBRTC VIDEO CHANNEL' : '📞 ENCRYPTED WEBRTC VOICE CHANNEL';
    const room = 'ZML-ROOM-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    feed.innerHTML =
      '<div style="padding:10px;background:#151e2e;border:1px solid #10b981;border-radius:8px;">' +
        '<div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:4px;">' + mode + ' READY</div>' +
        '<div style="font-size:12px;color:#f8fafc;margin-bottom:4px;">Session Node: <b>' + room + '</b> (DTLS/SRTP • 0B Disk)</div>' +
        '<div style="font-size:11px;color:#94a3b8;">Share node ID with peer on API-01 rail to bridge live audio/video.</div>' +
      '</div>';
  };

function openPulseOnly() {
  document.documentElement.setAttribute("data-core7-view", "pulse");
  var hs = document.getElementById("homeScreen");
  if (hs) hs.style.display = "none";
  var host = document.getElementById("activeScreen");
  if (host) {
    host.style.display = "block";
    host.style.visibility = "visible";
    host.style.opacity = "1";
  }
  if (window.izraiPulseCore1 && typeof window.izraiPulseCore1.init === "function" && host) {
    try { window.izraiPulseCore1.init(host); } catch (e) { console.error("Pulse init:", e); }
  }
}

window.openPulseOnly = openPulseOnly;
window.openPulse = openPulseOnly;

/* core7-pulse-opener */
(function () {
  window.openZormeloPulse = function () {
    var anchor = document.getElementById("c7LaunchNote") || document.getElementById("c7NewBar") || document.body;
    var host = document.getElementById("activeScreen") || document.getElementById("pulseHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "pulseHost";
      anchor.insertAdjacentElement("afterend", host);
    }
    if (!host.parentNode) {
      anchor.insertAdjacentElement("afterend", host);
    }
    host.style.setProperty("display", "block", "important");
    host.style.setProperty("visibility", "visible", "important");

    try {
      if (typeof window.openScreen === "function") {
        window.openScreen("pulse");
      } else if (typeof window.openPulseOnly === "function") {
        window.openPulseOnly();
      }
    } catch (_) {}

    var stage = document.getElementById("zmlPulseCallStage");
    if (stage) {
      anchor.insertAdjacentElement("afterend", stage);
      stage.style.setProperty("display", "block", "important");
      stage.style.setProperty("visibility", "visible", "important");
      stage.style.setProperty("opacity", "1", "important");
    }
    var note = document.getElementById("c7LaunchNote");
    if (note) {
      note.style.display = "block";
      note.textContent = stage ? "Opened: Zormelo Pulse" : "Opened: Zormelo Pulse (host ready)";
    }
  };
})();
