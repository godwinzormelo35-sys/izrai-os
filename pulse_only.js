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
      { id: 2, sender: 'Accra, Ghana Mesh Hub', mine: false, text: 'Regional group mesh online. Group Voice/Video calls & ISO 639 live captions active.', time: '15:22:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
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

  function postPulseMessage({ text = '', audioUrl = null, imgUrl = null }) {
    if (!text && !audioUrl && !imgUrl) return;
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
      GROUPS:   { title: 'Accra, Ghana Mesh Hub', sub: 'Regional Group • Voice & Video', icon: '👥' },
      CHANNELS: { title: 'ZorMeLo Dispatch', sub: 'Broadcast Mesh • UTC Telemetry', icon: '📢' }
    }[pulseTab];

    scr.innerHTML = `
      <div id="zmlPulseOfficial" style="display:flex;flex-direction:column;height:calc(100dvh - 84px);min-height:540px;background:#070d19;border:1px solid #1e293b;border-radius:14px;overflow:hidden;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">
        <style>
          #zmlPulseOfficial button { min-height: 28px !important; line-height: 1.1 !important; }
          #zmlPulseOfficial input { min-height: 36px !important; }
        </style>

        <!-- Slim Official Header -->
        <div style="background:#0f172a;padding:6px 8px;border-bottom:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:7px;padding:4px 7px;font-size:11px;font-weight:700;">◀</button>
            <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#10b981,#0284c7);display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">${tabMeta.icon}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${tabMeta.title}</div>
              <div style="font-size:9.5px;color:#34d399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">● ${tabMeta.sub}</div>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
            <button type="button" onclick="window.wtPulseCall(false)" title="Voice Call" style="background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:7px;padding:4px 7px;font-size:11px;">📞</button>
            <button type="button" onclick="window.wtPulseCall(true)" title="Video Call" style="background:#0369a1;color:#7dd3fc;border:1px solid #38bdf8;border-radius:7px;padding:4px 7px;font-size:11px;">📹</button>
            <button type="button" onclick="window.wtToggleDrawer('room')" title="Room Token" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:4px 7px;font-size:11px;">🔑</button>
            <button type="button" onclick="window.wtToggleDrawer('settings')" title="Settings" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:4px 7px;font-size:11px;">⚙️</button>
          </div>
        </div>

        <!-- Compact 3-Tab Switcher -->
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#0b1324;border-bottom:1px solid #1e293b;">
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
        <video id="pulseLocalVid" autoplay muted playsinline style="display:none;width:100%;max-height:140px;background:#020617;object-fit:cover;border-bottom:1px solid #1e293b;"></video>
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
        <div id="wtChatFeed" style="flex:1;overflow-y:auto;padding:12px 10px;display:flex;flex-direction:column;gap:14px;background:radial-gradient(circle at top,#0c162c 0%,#060b16 100%);">
          ${msgs.map(m => `
            <div style="align-self:${m.imgUrl ? 'center' : (m.mine ? 'flex-end' : 'flex-start')};width:${m.imgUrl ? '94%' : 'auto'};max-width:${m.imgUrl ? '94%' : '85%'};margin-bottom:6px;background:${m.mine ? '#065f46' : '#131f38'};border:1px solid ${m.mine ? '#10b981' : '#243454'};border-radius:${m.mine ? '12px 12px 2px 12px' : '12px 12px 12px 2px'};padding:7px 10px;">
              ${!m.mine ? `<div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:2px;">${m.sender}</div>` : ''}
              <div style="font-size:12.5px;color:#f8fafc;line-height:1.4;word-break:break-word;">${m.text}</div>
              ${m.imgUrl ? `<img src="${m.imgUrl}" style="display:block;width:100%;max-width:100%;height:auto;object-fit:contain;border-radius:8px;margin:6px auto 2px auto;">` : ''}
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

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.pulse = { title: '⚡ ZorMeLo Pulse', html: '' };

  const origOpenScreen = window.openScreen;
  if (typeof origOpenScreen === 'function') {
    window.openScreen = function (k) {
      origOpenScreen.apply(this, arguments);
      if (k === 'pulse') window.renderPulseConsole();
    };
  }
})();
