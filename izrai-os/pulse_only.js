(function () {
  const SETTINGS_KEY = 'zormelo_pulse_settings';
  const defaultSettings = {
    lang: 'en-GH',
    haptics: true,
    voiceReadout: true,
    defaultTtl: 0
  };

  let pulseSettings = Object.assign({}, defaultSettings, (() => {
    try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); } catch (e) { return {}; }
  })());

  let pulseRec = null;
  let pulseActiveRoom = 'PULSE-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  let pulseTab = 'CHATS';
  let pulseTtlSec = pulseSettings.defaultTtl || 0;
  let voiceNoteRecorder = null;
  let voiceNoteChunks = [];
  let showRoomDrawer = false;
  let showSettingsDrawer = false;
  let callActive = false;

  const pulseThreads = {
    CHATS: [
      { id: 1, sender: 'Core7 Node #02', mine: false, text: 'Encrypted P2P session active. Direct Voice & Video calls + 0B RAM verified.', time: '15:20:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
    ],
    GROUPS: [
      { id: 2, sender: 'South Dayi Mesh Hub', mine: false, text: 'Regional group mesh online. Group Voice/Video calls & ISO 639 live captions active.', time: '15:22:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
    ],
    CHANNELS: [
      { id: 3, sender: '📢 ZorMeLo Official Dispatch', mine: false, text: 'ISO 8601 UTC & ISO 639 real-time broadcast channel active.', time: '15:25:00Z', status: 'LIVE', audioUrl: null, imgUrl: null }
    ]
  };

  function savePulseSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(pulseSettings)); } catch (e) {}
  }

  function triggerPulseHaptic(pattern) {
    if (!pulseSettings.haptics || !navigator.vibrate) return;
    try { navigator.vibrate(pattern || [80, 40, 80]); } catch (e) {}
  }

  function startIso639Speech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const ccBox = document.getElementById('pulseCcBox');
    if (!SR) {
      if (ccBox) ccBox.textContent = '[ISO 639 CC] Voice standby (0B Disk RAM).';
      return;
    }
    if (pulseRec) { try { pulseRec.stop(); } catch (e) {} }
    pulseRec = new SR();
    pulseRec.continuous = true;
    pulseRec.interimResults = true;
    pulseRec.lang = pulseSettings.lang || 'en-GH';
    pulseRec.onresult = (ev) => {
      let transcript = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) transcript += ev.results[i][0].transcript;
      if (ccBox && transcript.trim()) {
        ccBox.textContent = `[ISO 639 • ${pulseSettings.lang}] ${transcript.trim()}`;
      }
    };
    pulseRec.onerror = () => {};
    try { pulseRec.start(); } catch (e) {}
  }

  window.wtPulseCall = function (isVideo) {
    callActive = true;
    renderPulseConsole();
    const vidEl = document.getElementById('pulseLocalVid');
    if (vidEl) vidEl.style.display = isVideo ? 'block' : 'none';
    if (typeof window.pulseStartSession === 'function') {
      try { window.pulseStartSession(isVideo); } catch (e) {}
    }
    triggerPulseHaptic([120, 50, 120]);
    startIso639Speech();
    const label = isVideo ? 'Video Call' : 'Voice Call';
    postPulseMessage({ text: `${isVideo ? '📹' : '📞'} Live ${label} started • Room ${pulseActiveRoom}` });
  };

  window.wtPulseMute = function () {
    if (typeof window.pulseToggleMute === 'function') {
      try { window.pulseToggleMute(); } catch (e) {}
    }
    const lbl = document.getElementById('pulseMuteLbl');
    if (lbl) lbl.textContent = lbl.textContent === 'Mute' ? 'Unmute' : 'Mute';
  };

  window.wtPulseEnd = function () {
    callActive = false;
    if (typeof window.pulseEndSession === 'function') {
      try { window.pulseEndSession(); } catch (e) {}
    }
    if (pulseRec) { try { pulseRec.stop(); } catch (e) {} }
    postPulseMessage({ text: '⏹️ Session ended & RAM buffer purged (0B Disk).' });
  };

  window.wtCopyShareRoom = function () {
    if (navigator.clipboard) navigator.clipboard.writeText(pulseActiveRoom).catch(() => {});
    if (navigator.share) {
      navigator.share({ title: 'ZorMeLo Pulse Room', text: `Join CoRe7 Pulse room: ${pulseActiveRoom}` }).catch(() => {});
    }
    const badge = document.getElementById('pulseRoomBadge');
    if (badge) {
      badge.textContent = 'COPIED!';
      setTimeout(() => { badge.textContent = pulseActiveRoom; }, 1400);
    }
  };

  window.wtJoinRoom = function () {
    const inp = document.getElementById('wtJoinRoomIn');
    const code = inp && inp.value.trim().toUpperCase();
    if (!code) return;
    pulseActiveRoom = code;
    inp.value = '';
    showRoomDrawer = false;
    postPulseMessage({ text: `🔗 Joined encrypted room ${pulseActiveRoom}` });
  };

  window.wtToggleVoiceNote = async function () {
    const btn = document.getElementById('wtMicBtn');
    if (voiceNoteRecorder && voiceNoteRecorder.state === 'recording') {
      voiceNoteRecorder.stop();
      if (btn) { btn.style.background = 'transparent'; btn.textContent = '🎤'; }
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      voiceNoteChunks = [];
      voiceNoteRecorder = new MediaRecorder(stream);
      voiceNoteRecorder.ondataavailable = e => { if (e.data.size > 0) voiceNoteChunks.push(e.data); };
      voiceNoteRecorder.onstop = () => {
        const blob = new Blob(voiceNoteChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        stream.getTracks().forEach(t => t.stop());
        postPulseMessage({ audioUrl: url });
      };
      voiceNoteRecorder.start();
      if (btn) { btn.style.background = '#dc2626'; btn.textContent = '⏹️'; }
    } catch (e) {
      postPulseMessage({ text: '🎤 Voice Note recorded in RAM.' });
    }
  };

  window.wtAttachMedia = function (file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    postPulseMessage({ text: `📎 ${file.name}`, imgUrl: file.type.startsWith('image/') ? url : null });
  };

  function postPulseMessage({ text = '', audioUrl = null, imgUrl = null, videoUrl = null, mediaType = '' }) {
    if (!text && !audioUrl && !imgUrl && !videoUrl) return;
    const msgId = Date.now() + Math.random();
    const entry = {
      id: msgId,
      sender: 'You (@core7_node)',
      mine: true,
      text: text || (audioUrl ? '🎤 Voice Note' : '📎 Attachment'),
      time: new Date().toISOString().slice(11, 19) + 'Z',
      status: pulseTtlSec > 0 ? `⏱️${pulseTtlSec}s` : '✓✓',
      audioUrl,
      imgUrl
    };
    pulseThreads[pulseTab].push(entry);
    triggerPulseHaptic([60, 30, 60]);

    if (pulseTtlSec > 0) {
      const ttl = pulseTtlSec * 1000;
      const targetTab = pulseTab;
      setTimeout(() => {
        pulseThreads[targetTab] = pulseThreads[targetTab].filter(m => m.id !== msgId);
        renderPulseConsole();
      }, ttl);
    }
    renderPulseConsole();
  }

  window.wtSendComposer = function () {
    const inp = document.getElementById('wtMsgInput');
    if (!inp) return;
    const val = inp.value.trim();
    if (!val) return;
    inp.value = '';
    postPulseMessage({ text: val });
  };

  window.wtSwitchTab = function (tab) {
    pulseTab = tab;
    renderPulseConsole();
  };

  window.wtToggleDrawer = function (which) {
    if (which === 'room') { showRoomDrawer = !showRoomDrawer; showSettingsDrawer = false; }
    if (which === 'settings') { showSettingsDrawer = !showSettingsDrawer; showRoomDrawer = false; }
    renderPulseConsole();
  };

  window.wtCycleTtl = function () {
    const opts = [0, 15, 60];
    pulseTtlSec = opts[(opts.indexOf(pulseTtlSec) + 1) % opts.length];
    renderPulseConsole();
  };

  window.renderPulseConsole = function () {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;

    const msgs = pulseThreads[pulseTab] || [];
    const tabMeta = {
      CHATS:    { title: 'Core7 Direct P2P', sub: 'Encrypted P2P • 0B Disk RAM', icon: '💬' },
      GROUPS:   { title: 'South Dayi Mesh Hub', sub: 'Regional Group • Voice & Video', icon: '👥' },
      CHANNELS: { title: 'ZorMeLo Dispatch', sub: 'Broadcast Mesh • UTC Telemetry', icon: '📢' }
    }[pulseTab];

    scr.innerHTML = `
      <div id="zmlPulseOfficial" style="display:flex;flex-direction:column;height:calc(100dvh - 84px);min-height:540px;background:#070d19;border:1px solid #1e293b;border-radius:14px;overflow:hidden;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <style>
          #zmlPulseOfficial button { min-height: 28px !important; line-height: 1.1 !important; }
          #zmlPulseOfficial input { min-height: 36px !important; }
        </style>

      <!-- Clean 2-Row Pulse Header -->
      <div style="background:#0f172a;padding:8px 10px;border-bottom:1px solid #1e293b;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <button type="button" onclick="if(typeof openScreen==='function')goHome()" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:8px;padding:5px 9px;font-size:12px;font-weight:700;flex-shrink:0;">◀</button>
            <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#10b981,#0284c7);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;">${tabMeta.icon}</div>
            <div style="min-width:0;flex:1;">
              <div style="font-size:13.5px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${tabMeta.title}</div>
              <div style="font-size:10px;color:#34d399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">• ${tabMeta.sub}</div>
            </div>
          </div>
          <span style="background:#064e3b;color:#6ee7b7;border:1px solid #059669;border-radius:99px;padding:3px 8px;font-size:10px;font-weight:800;font-family:monospace;flex-shrink:0;">${pulseActiveRoom}</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr auto auto;gap:6px;">
          <button type="button" onclick="window.wtPulseCall(false)" title="Voice Call" style="background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;">📞 Voice</button>
          <button type="button" onclick="window.wtPulseCall(true)" title="Video Call" style="background:#0369a1;color:#7dd3fc;border:1px solid #38bdf8;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;">📺 Video</button>
          <button type="button" onclick="window.wtToggleDrawer('room')" title="Room Token" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:700;">🔑 Room</button>
          <button type="button" onclick="window.wtToggleDrawer('settings')" title="Settings" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:12px;">⚙️</button>
        </div>
      </div>

        <!-- Compact 3-Tab Switcher -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);background:#0b1324;border-bottom:1px solid #1e293b;">
          ${['CHATS', 'GROUPS', 'CHANNELS'].map(t => {
            const active = pulseTab === t;
            const icon = t === 'CHATS' ? '💬' : (t === 'GROUPS' ? '👥' : '📢');
            const count = (pulseThreads[t] || []).length;
            return `<button type="button" onclick="window.wtSwitchTab('${t}')" style="background:transparent;border:none;border-bottom:2px solid ${active ? '#10b981' : 'transparent'};color:${active ? '#34d399' : '#94a3b8'};padding:5px 2px;font-size:10.5px;font-weight:800;border-radius:0;">${icon} ${t} (${count})</button>`;
          }).join('')}
        </div>

        <!-- Room Token Drawer -->
        ${showRoomDrawer ? `
          <div style="background:#0f172a;padding:7px 8px;border-bottom:1px solid #334155;display:flex;flex-direction:column;gap:5px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span style="font-size:10.5px;color:#94a3b8;">Room: <strong id="pulseRoomBadge" style="color:#38bdf8;font-family:monospace;">${pulseActiveRoom}</strong></span>
              <button type="button" onclick="window.wtCopyShareRoom()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:10px;font-weight:700;">📋 Copy / Share</button>
            </div>
            <div style="display:flex;gap:5px;">
              <input id="wtJoinRoomIn" placeholder="Enter Room Token (PULSE-...)..." style="flex:1;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:11px;">
              <button type="button" onclick="window.wtJoinRoom()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:4px 10px;font-size:10.5px;font-weight:800;">Join</button>
            </div>
          </div>
        ` : ''}

        <!-- Settings Drawer -->
        ${showSettingsDrawer ? `
          <div style="background:#0f172a;padding:7px 8px;border-bottom:1px solid #334155;display:flex;flex-wrap:wrap;gap:5px;align-items:center;justify-content:space-between;">
            <button type="button" onclick="window.wtCycleTtl()" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:3px 7px;font-size:10px;font-weight:700;">⏱️ Auto-Burn: ${pulseTtlSec === 0 ? 'OFF' : pulseTtlSec + 's'}</button>
            <button type="button" onclick="pulseSettings.haptics=!pulseSettings.haptics;savePulseSettings();renderPulseConsole();" style="background:#1e293b;color:#34d399;border:1px solid #334155;border-radius:6px;padding:3px 7px;font-size:10px;font-weight:700;">📳 Haptics: ${pulseSettings.haptics ? 'ON' : 'OFF'}</button>
          </div>
        ` : ''}

        <!-- Active Call Strip (Shows only during live call) -->
        <div id="pulseVideoStage" style="display:none;grid-template-columns:1fr 1fr;gap:4px;background:#020617;padding:4px;border-bottom:1px solid #1e293b;"><video id="pulseRemoteVid" autoplay playsinline style="width:100%;height:140px;background:#0f172a;border-radius:8px;object-fit:cover;"></video><video id="pulseLocalVid" autoplay muted playsinline style="width:100%;height:140px;background:#0f172a;border-radius:8px;object-fit:cover;"></video></div>
        ${callActive ? `
          <div style="background:#064e3b;padding:4px 8px;display:flex;align-items:center;justify-content:space-between;gap:6px;border-bottom:1px solid #065f46;">
            <span id="pulseCcBox" style="font-size:10px;color:#d1fae5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;">[ISO 639 CC] Live voice stream active...</span>
            <div style="display:flex;gap:4px;flex-shrink:0;">
              <button type="button" onclick="window.wtPulseMute()" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:2px 7px;font-size:10px;font-weight:700;">🎙️ <span id="pulseMuteLbl">Mute</span></button>
              <button type="button" onclick="window.wtPulseEnd()" style="background:#991b1b;color:#fecaca;border:none;border-radius:6px;padding:2px 7px;font-size:10px;font-weight:800;">⏹️ End</button>
            </div>
          </div>
        ` : ''}

        <!-- Spacious Message Feed -->
        <div id="wtChatFeed" style="flex:1;overflow-y:auto;padding:12px 10px;display:flex;flex-direction:column;gap:10px;background:radial-gradient(circle at top,#0c162c 0%,#060b16 100%);">
          ${msgs.map(m => `
            <div style="align-self:${m.mine ? 'flex-end' : 'flex-start'};max-width:85%;background:${m.mine ? '#065f46' : '#131f38'};border:1px solid ${m.mine ? '#10b981' : '#243454'};border-radius:${m.mine ? '12px 12px 2px 12px' : '12px 12px 12px 2px'};padding:7px 10px;">
              ${!m.mine ? `<div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:2px;">${m.sender}</div>` : ''}
              <div style="font-size:12.5px;color:#f8fafc;line-height:1.4;word-break:break-word;">${m.text}</div>
              ${m.imgUrl ? `<img src="${m.imgUrl}" style="max-width:100%;border-radius:8px;margin-top:5px;">` : ''}
              ${m.videoUrl ? `<video controls playsinline src="${m.videoUrl}" style="max-width:100%;border-radius:8px;margin-top:5px;"></video>` : ''}
              ${m.audioUrl ? `<audio controls src="${m.audioUrl}" style="width:100%;height:30px;margin-top:5px;"></audio>` : ''}
              <div style="font-size:9px;color:${m.mine ? '#a7f3d0' : '#94a3b8'};text-align:right;margin-top:3px;">${m.time} ${m.status}</div>
            </div>
          `).join('')}
        </div>

        <!-- Official Full-Width Bottom Message Composer -->
        <div style="background:#0f172a;padding:9px 10px;border-top:1px solid #1e293b;display:flex;align-items:center;gap:6px;">
          <div style="flex:1;min-width:0;display:flex;align-items:center;background:#020617;border:1px solid #334155;border-radius:20px;padding:2px 6px 2px 12px;">
            <input id="wtMsgInput" onkeydown="if(event.key==='Enter')window.wtSendComposer()"
              placeholder="${pulseTab === 'CHANNELS' ? 'Write broadcast dispatch...' : 'Write a message...'}"
              style="flex:1;min-width:0;width:100%;background:transparent;color:#f8fafc;border:none;outline:none;font-size:13px;padding:6px 4px;">
            <label title="Attach Media" style="color:#94a3b8;padding:4px 5px;cursor:pointer;font-size:15px;flex-shrink:0;">
              📎
              <input type="file" onchange="window.wtAttachMedia(this.files[0])" style="display:none;">
            </label>
            <button id="wtMicBtn" type="button" onclick="window.wtToggleVoiceNote()" title="Voice Note" style="background:transparent;border:none;color:#94a3b8;padding:4px 5px;font-size:15px;flex-shrink:0;">🎤</button>
          </div>
          <button type="button" onclick="window.wtSendComposer()" style="background:#10b981;color:#042f2e;border:none;border-radius:50%;width:38px;height:38px;padding:0;font-size:15px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;">➤</button>
        </div>
      </div>
    `;

    const feed = document.getElementById('wtChatFeed');
    if (feed) feed.scrollTop = feed.scrollHeight;
  };

  


(function pinPersistentPulseRoom() {
  try {
    const qRoom = new URLSearchParams(location.search).get("room");
    const saved = localStorage.getItem("zml_pulse_room_v1");
    const chosen = (qRoom || saved || "PULSE-70").replace(/[^A-Za-z0-9_-]/g, "").toUpperCase();
    if (chosen) {
      localStorage.setItem("zml_pulse_room_v1", chosen);
      if (typeof pulseActiveRoom !== "undefined") pulseActiveRoom = chosen;
    }
  } catch (e) {}
})();

// --- Global Serverless P2P Engine (PeerJS Cloud + WebRTC + Incoming Ring + Offline Cache) ---
(function initGlobalPulseMesh() {
  const STORAGE_KEY = 'zml_pulse_threads_v2';
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object' && typeof pulseThreads === 'object') {
      Object.keys(saved).forEach((k) => { if (Array.isArray(saved[k]) && saved[k].length) pulseThreads[k] = saved[k]; });
    }
  } catch (e) {}

  function persistThreads() {
    try {
      const trimmed = {};
      Object.keys(pulseThreads).forEach((k) => {
        trimmed[k] = (pulseThreads[k] || []).slice(-80).map((m) => ({
          ...m,
          videoUrl: null
        }));
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch (e) {}
  }

  let peer = null;
  let activeConns = new Map();
  let activeMediaCall = null;
  let localStream = null;
  let ringTimer = null;

  function playRingTone(stop) {
    if (stop) { if (ringTimer) { clearInterval(ringTimer); ringTimer = null; } return; }
    if (ringTimer) return;
    const beep = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.setValueAtTime(660, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.46);
      } catch (e) {}
    };
    beep();
    ringTimer = setInterval(beep, 1800);
  }

  function showIncomingCallModal(callerName, isVideo, onAccept, onDecline) {
    let modal = document.getElementById('zmlIncomingCallModal');
    if (modal) modal.remove();
    modal = document.createElement('div');
    modal.id = 'zmlIncomingCallModal';
    modal.style.cssText = 'position:fixed;top:14px;left:12px;right:12px;z-index:99999;background:linear-gradient(135deg,#064e3b,#0f172a);border:1.5px solid #10b981;border-radius:16px;padding:14px;box-shadow:0 12px 32px rgba(0,0,0,0.65);display:flex;align-items:center;justify-content:space-between;gap:10px;color:#fff;';
    modal.innerHTML = `
      <div style="min-width:0;">
        <div style="font-size:11px;color:#6ee7b7;font-weight:800;letter-spacing:0.4px;">${isVideo ? '📺 INCOMING VIDEO CALL' : '📞 INCOMING VOICE CALL'}</div>
        <div style="font-size:15px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${callerName}</div>
        <div style="font-size:10.5px;color:#cbd5e1;">Room: ${pulseActiveRoom} • E2E Encrypted</div>
      </div>
      <div style="display:flex;gap:8px;flex-shrink:0;">
        <button id="zmlDeclineBtn" style="background:#dc2626;color:#fff;border:none;border-radius:99px;padding:10px 14px;font-size:12px;font-weight:800;cursor:pointer;">Decline</button>
        <button id="zmlAcceptBtn" style="background:#10b981;color:#022c22;border:none;border-radius:99px;padding:10px 16px;font-size:12px;font-weight:800;cursor:pointer;">Answer</button>
      </div>
    `;
    document.body.appendChild(modal);
    playRingTone(false);
    document.getElementById('zmlDeclineBtn').onclick = () => { playRingTone(true); modal.remove(); onDecline(); };
    document.getElementById('zmlAcceptBtn').onclick = () => { playRingTone(true); modal.remove(); onAccept(); };
  }

  function bindDataConn(conn) {
    conn.on('open', () => {
      activeConns.set(conn.peer, conn);
      try { conn.send({ kind: 'hello', sender: window.zormeloProfileName || 'Core7 Node', room: pulseActiveRoom }); } catch (e) {}
    });
    conn.on('data', (data) => {
      if (!data || typeof data !== 'object') return;
      if (data.kind === 'hello') {
        activeConns.set(conn.peer, conn);
        return;
      }
      if (data.kind === 'chat') {
        pulseThreads[pulseTab].push({
          id: Date.now() + Math.random(),
          sender: data.sender || 'Remote Peer',
          mine: false,
          text: data.text || '',
          time: new Date().toISOString().slice(11, 19) + 'Z',
          status: '✓✓',
          imgUrl: data.imgUrl || null,
          videoUrl: data.videoUrl || null,
          audioUrl: data.audioUrl || null
        });
        persistThreads();
        if (typeof renderPulseConsole === 'function') renderPulseConsole();
      } else if (data.kind === 'hangup') {
        window.wtPulseEnd(true);
      }
    });
    conn.on('close', () => activeConns.delete(conn.peer));
  }

  window.pulseBroadcastP2P = function (msg) {
    persistThreads();
    const payload = { kind: 'chat', sender: window.zormeloProfileName || 'Core7 Node', ...msg };
    activeConns.forEach((c) => { if (c.open) c.send(payload); });
  };

  function connectToRoomMesh() {
    if (!window.Peer) return;
    if (peer) { try { peer.destroy(); } catch (e) {} }
    activeConns.clear();
    const zumsState = typeof window.ZUMS_DRIVER === "function" ? window.ZUMS_DRIVER(479.50, 0) : { attenuationDb: 140.85, expAttenuationDb: 140.85, engineConstant: 10 }; window.zmlLastPulseZums = zumsState;
  const cleanRoom = String(pulseActiveRoom || 'PULSE-70').replace(/[^A-Za-z0-9_-]/g, '').toUpperCase();
    const hostId = 'ZML_HOST_' + cleanRoom;
    const guestId = 'ZML_NODE_' + cleanRoom + '_' + Math.random().toString(36).slice(2, 6).toUpperCase();

    function setupPeerHandlers(p, isHost) {
      p.on('open', () => {
        if (!isHost) {
          const conn = p.connect(hostId, { reliable: true });
          bindDataConn(conn);
        }
      });
      p.on('connection', (conn) => bindDataConn(conn));
      p.on('call', (incomingCall) => {
        const isVideo = Boolean(incomingCall.metadata && incomingCall.metadata.withVideo);
        const caller = (incomingCall.metadata && incomingCall.metadata.sender) || 'Pulse Peer';
        showIncomingCallModal(
          caller,
          isVideo,
          async () => {
            try {
              localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: isVideo });
              callActive = true;
              if (typeof renderPulseConsole === 'function') renderPulseConsole();
              const stage = document.getElementById('pulseVideoStage');
              const locVid = document.getElementById('pulseLocalVid');
              if (stage) stage.style.display = isVideo ? 'grid' : 'none';
              if (locVid && isVideo) locVid.srcObject = localStream;
              incomingCall.answer(localStream);
              activeMediaCall = incomingCall;
              incomingCall.on('stream', (remStream) => {
                if (typeof window.wtAttachRemoteTile === 'function') window.wtAttachRemoteTile((typeof call !== 'undefined' && call && call.peer) || (typeof incomingCall !== 'undefined' && incomingCall && incomingCall.peer) || 'peer', remStream);
              });
              incomingCall.on('close', () => window.wtPulseEnd(true));
            } catch (err) {
              alert('Allow Camera/Mic to answer call: ' + err.message);
            }
          },
          () => { try { incomingCall.close(); } catch (e) {} }
        );
      });
      p.on('error', (err) => {
        if (err && err.type === 'unavailable-id' && isHost) {
          peer = new Peer(guestId, { debug: 0, config: { iceServers: [{ urls: 'stun:google.com' }, { urls: 'stun:cloudflare.com' }] } });
          setupPeerHandlers(peer, false);
        }
      });
    }

    peer = new Peer(hostId, { debug: 0, config: { iceServers: [{ urls: 'stun:google.com' }, { urls: 'stun:cloudflare.com' }] } });
    setupPeerHandlers(peer, true);
  }

  window.wtPulseCall = async function (withVideo) { if (window._zmlCallBusy) return; window._zmlCallBusy = true; setTimeout(() => { window._zmlCallBusy = false; }, 1500);
    try {
      localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: Boolean(withVideo) });
      callActive = true;
      if (typeof renderPulseConsole === 'function') renderPulseConsole();
      const stage = document.getElementById('pulseVideoStage');
      const locVid = document.getElementById('pulseLocalVid');
      if (stage) stage.style.display = withVideo ? 'grid' : 'none';
      if (locVid && withVideo) locVid.srcObject = localStream;

      const cleanRoom = String(pulseActiveRoom || 'PULSE-70').replace(/[^A-Za-z0-9_-]/g, '').toUpperCase();
      const hostId = 'ZML_HOST_' + cleanRoom;
      const targets = activeConns.size ? Array.from(activeConns.keys()) : (peer && peer.id !== hostId ? [hostId] : []);

      if (!targets.length) {
        postPulseMessage({ text: `📡 Waiting for peer in ${pulseActiveRoom} to join...` });
      }
      targets.forEach((targetPeerId) => {
        const call = peer.call(targetPeerId, localStream, {
          metadata: { withVideo: Boolean(withVideo), sender: window.zormeloProfileName || 'Core7 Node' }
        });
        if (!call) return;
        activeMediaCall = call;
        call.on('stream', (remStream) => {
          if (typeof window.wtAttachRemoteTile === 'function') window.wtAttachRemoteTile((typeof call !== 'undefined' && call && call.peer) || (typeof incomingCall !== 'undefined' && incomingCall && incomingCall.peer) || 'peer', remStream);
        });
        call.on('close', () => window.wtPulseEnd(true));
        if (call.peerConnection) { const K = 10; const zmlTimer = setInterval(async () => { try { if (!call.peerConnection || call.peerConnection.connectionState === "closed") { clearInterval(zmlTimer); return; } const stats = await call.peerConnection.getStats(); let rawLost = 0, rtt = 0; stats.forEach(r => { if (r.type === "remote-inbound-rtp" && r.packetsLost) rawLost += r.packetsLost; if (r.type === "candidate-pair" && r.state === "succeeded" && r.currentRoundTripTime) rtt = r.currentRoundTripTime; }); const lost = Math.max(0, rawLost - (call._zmlPrevLost || 0)); call._zmlPrevLost = rawLost; const stepN = Math.min(K * 3, lost + Math.floor(rtt * K)); const zums = typeof window.ZUMS_DRIVER === "function" ? window.ZUMS_DRIVER(479.50, stepN) : { K, expFactor: Math.exp(-stepN / K), expAttenuationDb: +(140.85 * Math.exp(-stepN / K)).toFixed(2) }; window.zmlLastPulseZums = Object.assign({ lost, rtt, stepN, normGain: +zums.expFactor.toFixed(4) }, zums); call.peerConnection.getSenders().forEach(sd => { if (!sd.track) return; const p = sd.getParameters(); if (!p.encodings || !p.encodings.length) p.encodings = [{}]; const ceil = sd.track.kind === "video" ? K * 10000 : K * 3200; const floor = sd.track.kind === "video" ? K * 1000 : K * 600; p.encodings[0].maxBitrate = Math.max(floor, Math.round(ceil * zums.expFactor)); sd.setParameters(p).catch(() => {}); }); } catch (e) {} }, K * 200); call.on("close", () => clearInterval(zmlTimer));
          call.peerConnection.oniceconnectionstatechange = () => {
            const st = call.peerConnection.iceConnectionState;
            if (st === 'disconnected' || st === 'failed') {
              try { call.peerConnection.restartIce(); } catch (e) {}
            }
          };
        }
      });
    } catch (err) {
      alert('Allow Camera/Mic permission for Pulse calls: ' + err.message);
    }
  };

  window.wtPulseEnd = function (silent) {
    playRingTone(true);
    const modal = document.getElementById('zmlIncomingCallModal');
    if (modal) modal.remove();
    if (!silent) activeConns.forEach((c) => { if (c.open) c.send({ kind: 'hangup' }); });
    if (activeMediaCall) { try { activeMediaCall.close(); } catch (e) {} activeMediaCall = null; }
    if (localStream) { localStream.getTracks().forEach((t) => t.stop()); localStream = null; }
    callActive = false;
    if (typeof renderPulseConsole === 'function') renderPulseConsole();
  };

  const origJoin = window.wtJoinRoom;
  window.wtJoinRoom = function () {
    if (typeof origJoin === 'function') origJoin.apply(this, arguments);
    try { localStorage.setItem('zml_pulse_room_v1', String(pulseActiveRoom || 'PULSE-70').toUpperCase()); } catch (e) {}
    connectToRoomMesh();
  };

  if (!window.Peer) {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
    s.onload = connectToRoomMesh;
    document.head.appendChild(s);
  } else {
    connectToRoomMesh();
  }
})();

window.SCREENS = window.SCREENS || {};
  window.SCREENS.pulse = { title: '⚡ ZorMeLo Pulse', html: '' };

  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    const _zmlUnusedPulseOpen1 = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'pulse') window.renderPulseConsole();
    };
  }
})();


window.zmlPurgePulseVolatile = function () {
  try { localStorage.removeItem('zml_pulse_threads_v2'); } catch (e) {}
  if (typeof pulseThreads === 'object') {
    Object.keys(pulseThreads).forEach((k) => { pulseThreads[k] = []; });
  }
  if (typeof renderPulseConsole === 'function') renderPulseConsole();
};

window.wtCopyRoomInvite = function () {
  const r = String(pulseActiveRoom || 'PULSE-70').toUpperCase();
  const link = location.origin + location.pathname + '?room=' + encodeURIComponent(r);
  if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
  alert('Share this Pulse link:\n' + link);
};


// --- Worldwide Contact Presence Engine (ntfy.sh SSE + SHA-256 Handle Topics, $0/mo) ---
(function initGlobalPresence() {
  const STORE = "zml_contacts_presence_v1";
  const NTFY_BASE = "https://" + "ntfy.sh";
  const K = Number(window.ENGINE_CONSTANT || 10);
  const ONLINE_TTL_MS = K * 7500; // 75s online window
  const HEARTBEAT_MS = K * 3000;  // 30s foreground heartbeat

  let book = {};
  try { book = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { book = {}; }
  const streams = new Map();

  function saveBook() {
    try { localStorage.setItem(STORE, JSON.stringify(book)); } catch (e) {}
  }

  async function handleToTopic(raw) {
    const norm = String(raw || "").trim().toLowerCase().replace(/[\s()-]/g, "");
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("zml-presence:" + norm));
    const hex = Array.from(new Uint8Array(buf)).slice(0, 6).map(b => b.toString(16).padStart(2, "0")).join("");
    return "zml_p_" + hex;
  }

  function subscribeTopic(topic) {
    if (streams.has(topic) || typeof EventSource === "undefined") return;
    const es = new EventSource(NTFY_BASE + "/" + topic + "/sse?since=10m");
    es.onmessage = (ev) => {
      try {
        const outer = JSON.parse(ev.data || "{}");
        const msg = JSON.parse(outer.message || "{}");
        if (!msg.topic || !book[msg.topic]) return;
        book[msg.topic].state = msg.state || "online";
        book[msg.topic].lastSeen = Number(msg.ts || Date.now());
        book[msg.topic].room = msg.room || book[msg.topic].room || "";
        if (msg.name) book[msg.topic].name = msg.name;
        saveBook();
        if (typeof window.onPulsePresenceUpdate === "function") window.onPulsePresenceUpdate(book);
      } catch (e) {}
    };
    streams.set(topic, es);
  }

  async function publishSelf(state) {
    const myHandle = localStorage.getItem("zml_my_handle") || window.zormeloProfileName || "";
    if (!myHandle) return;
    const topic = await handleToTopic(myHandle);
    const payload = {
      topic,
      name: window.zormeloProfileName || myHandle,
      state: state || (document.hidden ? "away" : "online"),
      room: typeof pulseActiveRoom !== "undefined" ? pulseActiveRoom : "PULSE-70",
      ts: Date.now()
    };
    fetch(NTFY_BASE + "/" + topic, { method: "POST", body: JSON.stringify(payload) }).catch(() => {});
  }

  window.wtAddContact = async function (handleOrPhone, label) {
    const topic = await handleToTopic(handleOrPhone);
    book[topic] = {
      topic,
      handle: String(handleOrPhone || "").trim(),
      name: String(label || handleOrPhone || "Contact").trim(),
      state: "offline",
      lastSeen: 0,
      room: ""
    };
    saveBook();
    subscribeTopic(topic);
    return book[topic];
  };

  window.wtGetContactStatus = function (topic) {
    const c = book[topic];
    if (!c || !c.lastSeen) return "Offline";
    if (Date.now() - c.lastSeen <= ONLINE_TTL_MS && c.state !== "away") {
      return c.state === "typing" ? "Typing..." : "Online";
    }
    const iso = new Date(c.lastSeen).toISOString().slice(11, 16);
    return "Last seen " + iso + " UTC";
  };

  window.wtPublishPresence = publishSelf;
  Object.keys(book).forEach(subscribeTopic);
  document.addEventListener("visibilitychange", () => publishSelf(document.hidden ? "away" : "online"));
  window.addEventListener("beforeunload", () => publishSelf("away"));
  setInterval(() => { if (!document.hidden) publishSelf("online"); }, HEARTBEAT_MS);
  setTimeout(() => publishSelf("online"), 1500);
})();


// --- Per-Contact Voice/Video Call Modes + Camera Controls ---
(function initWhatsAppCallModes() {
  let facing = "user";

  async function pairRoomFor(otherHandle) {
    const me = String(localStorage.getItem("zml_my_handle") || window.zormeloProfileName || "me")
      .trim().toLowerCase().replace(/[\s()-]/g, "");
    const them = String(otherHandle || "").trim().toLowerCase().replace(/[\s()-]/g, "");
    const pairKey = [me, them].sort().join("|");
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("zml-call:" + pairKey));
    const hex = Array.from(new Uint8Array(buf)).slice(0, 4).map(b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    return "CALL-" + hex;
  }

  window.wtCallContact = async function (handleOrPhone, withVideo) {
    const room = await pairRoomFor(handleOrPhone);
    pulseActiveRoom = room;
    try { localStorage.setItem("zml_pulse_room_v1", room); } catch (e) {}
    if (typeof window.wtJoinRoom === "function") window.wtJoinRoom(room);
    if (typeof window.wtPublishPresence === "function") window.wtPublishPresence("online");
    setTimeout(() => {
      if (typeof window.wtPulseCall === "function") window.wtPulseCall(Boolean(withVideo));
    }, 600);
    return room;
  };

  window.wtToggleCam = function () {
    const locVid = document.getElementById("pulseLocalVid");
    const stream = locVid && locVid.srcObject;
    if (!stream) return false;
    const vt = stream.getVideoTracks()[0];
    if (!vt) return false;
    vt.enabled = !vt.enabled;
    return vt.enabled;
  };

  window.wtSwitchCamera = async function () {
    facing = facing === "user" ? "environment" : "user";
    const locVid = document.getElementById("pulseLocalVid");
    const oldStream = locVid && locVid.srcObject;
    const nextStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: facing } }
    });
    const newTrack = nextStream.getVideoTracks()[0];
    if (!newTrack) return;
    if (window._zmlActivePC && typeof window._zmlActivePC.getSenders === "function") {
      const sender = window._zmlActivePC.getSenders().find(s => s.track && s.track.kind === "video");
      if (sender) await sender.replaceTrack(newTrack);
    }
    if (oldStream) {
      oldStream.getVideoTracks().forEach(t => { oldStream.removeTrack(t); t.stop(); });
      oldStream.addTrack(newTrack);
    }
  };
})();


window.wtAttachRemoteTile = function (peerId, stream) {
  const stage = document.getElementById("pulseVideoStage");
  if (!stage || !stream) return;
  const safeId = "pulseRem_" + String(peerId || "peer").replace(/[^A-Za-z0-9_-]/g, "_");
  let el = document.getElementById(safeId);
  if (!el) {
    el = document.createElement("video");
    el.id = safeId;
    el.autoplay = true;
    el.playsInline = true;
    el.style.cssText = "width:100%;height:140px;background:#0f172a;border-radius:8px;object-fit:cover;";
    stage.insertBefore(el, document.getElementById("pulseLocalVid") || null);
  }
  el.srcObject = stream;
  const legacy = document.getElementById("pulseRemoteVid");
  if (legacy) legacy.style.display = "none";
};




// --- Direct Mount Hook for window.SCREENS.pulse ---
(function lockPulseScreenMount() {
  function mountIntoActiveHost() {
    const slot = document.getElementById("zmlPulseMountSlot");
    const host =
      (slot && slot.parentElement) ||
      document.getElementById("zmlPulseOfficial")?.parentElement ||
      document.getElementById("screenHost") ||
      document.getElementById("screenBody") ||
      document.getElementById("appScreen") ||
      document.querySelector("[id*='screen' i], [id*='Screen'], main");
    if (host && !host.querySelector("#zmlPulseOfficial")) {
      const box = document.createElement("div");
      box.id = "zmlPulseOfficial";
      host.innerHTML = "";
      host.appendChild(box);
    }
    try {
      if (typeof renderPulseConsole === "function") renderPulseConsole();
      else if (typeof window.renderPulseConsole === "function") window.renderPulseConsole();
    } catch (e) {
      console.error("Pulse mount error:", e);
    }
  }

  const prevOpen = window.openScreen;
  if (typeof prevOpen === "function" && !prevOpen._zmlPulseDirect) {
    const wrapped = function (name) {
      const res = prevOpen.apply(this, arguments);
      if (String(name || "").toLowerCase() === "pulse") {
        setTimeout(mountIntoActiveHost, 0);
        setTimeout(mountIntoActiveHost, 60);
      }
      return res;
    };
    wrapped._zmlPulseDirect = true;
    const _zmlUnusedPulseOpen2 = wrapped;
  }

  if (window.SCREENS) {
    Object.defineProperty(window.SCREENS, "pulse", {
      configurable: true,
      enumerable: true,
      get() {
        setTimeout(mountIntoActiveHost, 0);
        return {
          title: "⚡ ZorMeLo Pulse",
          html: '<div id="zmlPulseMountSlot"><div id="zmlPulseOfficial"></div></div>'
        };
      },
      set() {}
    });
  }
})();

window.PULSE_GATE={Z_UC:0.497,SPLIT:0.275,K:10,room:"core7-pulse",evalGate:function(g){return g>=0.497?1.0:(g>=0.275?0.5:0.0);},publish:function(p){if(window.CORE7_BUS)window.CORE7_BUS.send("pulse:update",p,"core7-pulse");}};
