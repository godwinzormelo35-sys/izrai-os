(function () {
  const SETTINGS_KEY = 'zormelo_pulse_settings';
  const defaultSettings = {
    lang: 'en-GH',
    haptics: true,
    voiceReadout: true,
    persistLocal: false,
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

  const pulseThreads = {
    CHATS: [
      { id: 1, sender: 'Core7 Node #02', mine: false, text: 'Encrypted P2P session active. WhatsApp-style Voice & Video calls + 0B RAM verified.', time: '17:00:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
    ],
    GROUPS: [
      { id: 2, sender: 'South Dayi Mesh Hub', mine: false, text: 'Welcome to the CoRe7 regional group mesh. Group Voice/Video calls & live captions enabled.', time: '17:05:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
    ],
    CHANNELS: [
      { id: 3, sender: '📢 ZorMeLo Official Dispatch', mine: false, text: 'ISO 8601 & ISO 639 real-time broadcast channel active.', time: '17:10:00Z', status: 'LIVE', audioUrl: null, imgUrl: null }
    ]
  };

  function savePulseSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(pulseSettings)); } catch (e) {}
  }

  function triggerPulseHaptic(pattern) {
    if (!pulseSettings.haptics || !navigator.vibrate) return;
    try { navigator.vibrate(pattern || [100, 50, 100]); } catch (e) {}
  }

  function speakIfBlind(text) {
    if (!pulseSettings.voiceReadout || !('speechSynthesis' in window)) return;
    const blindActive = Array.from(document.querySelectorAll('button')).some(
      b => /Blind/i.test(b.textContent) && /active|on|38bdf8|10b981/i.test(b.className + b.style.cssText)
    );
    if (blindActive) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = pulseSettings.lang || 'en-GH';
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  }

  function startIso639Speech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const ccBox = document.getElementById('pulseCcBox');
    if (!SR) {
      if (ccBox) ccBox.textContent = '[ISO 639 CC] Speech standby (manual dispatch active).';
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
    const vidEl = document.getElementById('pulseLocalVid');
    if (vidEl) vidEl.style.display = isVideo ? 'block' : 'none';
    if (typeof window.pulseStartSession === 'function') {
      try { window.pulseStartSession(isVideo); } catch (e) {}
    }
    triggerPulseHaptic([140, 60, 140]);
    startIso639Speech();
    const label = isVideo ? 'Video Call' : 'Voice Call';
    speakIfBlind(`Starting ${label} in ${pulseTab}`);
    postPulseMessage({ text: `${isVideo ? '📹' : '📞'} Live ${label} started • Room ${pulseActiveRoom}` });
  };

  window.wtPulseMute = function () {
    if (typeof window.pulseToggleMute === 'function') {
      try { window.pulseToggleMute(); } catch (e) {}
    }
    const lbl = document.getElementById('pulseMuteLbl');
    if (lbl) lbl.textContent = lbl.textContent === 'OFF' ? 'ON' : 'OFF';
  };

  window.wtPulseEnd = function () {
    const vidEl = document.getElementById('pulseLocalVid');
    if (vidEl) vidEl.style.display = 'none';
    if (typeof window.pulseEndSession === 'function') {
      try { window.pulseEndSession(); } catch (e) {}
    }
    if (pulseRec) { try { pulseRec.stop(); } catch (e) {} }
    postPulseMessage({ text: '⏹️ Call ended & RAM buffer purged (0B Disk).' });
  };

  window.wtCopyShareRoom = function () {
    if (typeof window.pulseCopyRoomId === 'function') {
      try { window.pulseCopyRoomId(); } catch (e) {}
    }
    if (navigator.clipboard) navigator.clipboard.writeText(pulseActiveRoom).catch(() => {});
    if (navigator.share) {
      navigator.share({ title: 'ZorMeLo Pulse Room', text: `Join my encrypted CoRe7 Pulse room: ${pulseActiveRoom}` }).catch(() => {});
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
    const badge = document.getElementById('pulseRoomBadge');
    if (badge) badge.textContent = pulseActiveRoom;
    inp.value = '';
    showRoomDrawer = false;
    postPulseMessage({ text: `🔗 Joined encrypted room ${pulseActiveRoom}` });
    renderWhatsAppTelegramUI();
  };

  window.wtToggleVoiceNote = async function () {
    const btn = document.getElementById('wtMicBtn');
    if (voiceNoteRecorder && voiceNoteRecorder.state === 'recording') {
      voiceNoteRecorder.stop();
      if (btn) { btn.style.background = '#1e293b'; btn.textContent = '🎤'; }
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
      postPulseMessage({ text: '🎤 Voice Note simulated (mic permission restricted).' });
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
    triggerPulseHaptic([70, 35, 70]);
    if (text) speakIfBlind(text);

    // Also trigger UTC/GMT dispatch if user sends a /ping or broadcast
    if (typeof window.pulseSendPing === 'function' && pulseTab === 'CHANNELS') {
      const hiddenPing = document.getElementById('pulsePingIn');
      if (hiddenPing) {
        hiddenPing.value = text;
        try { window.pulseSendPing(); } catch (e) {}
      }
    }

    if (pulseTtlSec > 0) {
      const ttl = pulseTtlSec * 1000;
      const targetTab = pulseTab;
      setTimeout(() => {
        pulseThreads[targetTab] = pulseThreads[targetTab].filter(m => m.id !== msgId);
        renderWhatsAppTelegramUI();
      }, ttl);
    }
    renderWhatsAppTelegramUI();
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
    renderWhatsAppTelegramUI();
  };

  window.wtToggleDrawer = function (which) {
    if (which === 'room') { showRoomDrawer = !showRoomDrawer; showSettingsDrawer = false; }
    if (which === 'settings') { showSettingsDrawer = !showSettingsDrawer; showRoomDrawer = false; }
    renderWhatsAppTelegramUI();
  };

  window.wtCycleTtl = function () {
    const opts = [0, 15, 60];
    pulseTtlSec = opts[(opts.indexOf(pulseTtlSec) + 1) % opts.length];
    renderWhatsAppTelegramUI();
  };

  function renderWhatsAppTelegramUI() {
    const screen = document.getElementById('activeScreen');
    if (!screen) return;
    const isPulse = screen.dataset.zmlWtPulse === '1' || screen.innerText.includes('WEBRTC CALL CONSOLE') || screen.innerText.includes('ZorMeLo Pulse');
    if (!isPulse) return;

    const msgs = pulseThreads[pulseTab] || [];
    const tabMeta = {
      CHATS:    { title: 'Core7 Direct P2P', sub: 'WhatsApp-style E2EE • 0B RAM', icon: '💬' },
      GROUPS:   { title: 'South Dayi Mesh Hub', sub: 'Regional Group • Voice & Video', icon: '👥' },
      CHANNELS: { title: 'ZorMeLo Dispatch', sub: 'Telegram-style UTC Broadcast', icon: '📢' }
    }[pulseTab];

    screen.dataset.zmlWtPulse = '1';
    screen.innerHTML = `
      <div style="display:flex;flex-direction:column;height:79vh;min-height:500px;max-height:780px;background:#070d19;border:1px solid #1e293b;border-radius:14px;overflow:hidden;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;">

        <!-- 1. WhatsApp + Telegram Top App Header with Direct Call Icons -->
        <div style="background:#0f172a;padding:8px 10px;border-bottom:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;gap:6px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <button type="button" onclick="if(typeof openScreen==='function')openScreen('home')" style="background:#1e293b;color:#cbd5e1;border:none;border-radius:8px;padding:5px 8px;font-size:11px;font-weight:700;">◀</button>
            <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#10b981,#0284c7);display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;">${tabMeta.icon}</div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${tabMeta.title}</div>
              <div style="font-size:10px;color:#34d399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">● ${tabMeta.sub}</div>
            </div>
          </div>

          <!-- Compact Call & Room Icons -->
          <div style="display:flex;align-items:center;gap:5px;flex-shrink:0;">
            <button type="button" onclick="window.wtPulseCall(false)" title="Voice Call" style="background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:8px;padding:6px 8px;font-size:12px;font-weight:800;">📞</button>
            <button type="button" onclick="window.wtPulseCall(true)" title="Video Call" style="background:#0369a1;color:#7dd3fc;border:1px solid #38bdf8;border-radius:8px;padding:6px 8px;font-size:12px;font-weight:800;">📹</button>
            <button type="button" onclick="window.wtToggleDrawer('room')" title="Room Token & Join" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;">🔑</button>
            <button type="button" onclick="window.wtToggleDrawer('settings')" title="Settings" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11px;font-weight:700;">⚙️</button>
          </div>
        </div>

        <!-- 2. WhatsApp / Telegram 3-Tab Switcher -->
        <div style="display:grid;grid-template-columns:repeat(3,1fr);background:#0b1324;border-bottom:1px solid #1e293b;">
          ${['CHATS', 'GROUPS', 'CHANNELS'].map(t => {
            const active = pulseTab === t;
            const icon = t === 'CHATS' ? '💬' : (t === 'GROUPS' ? '👥' : '📢');
            const count = (pulseThreads[t] || []).length;
            return `<button type="button" onclick="window.wtSwitchTab('${t}')" style="background:transparent;border:none;border-bottom:2.5px solid ${active ? '#10b981' : 'transparent'};color:${active ? '#34d399' : '#94a3b8'};padding:7px 4px;font-size:11px;font-weight:800;cursor:pointer;">${icon} ${t} (${count})</button>`;
          }).join('')}
        </div>

        <!-- Collapsible Room Token / Join Bar (Only opens when 🔑 is tapped) -->
        ${showRoomDrawer ? `
          <div style="background:#0f172a;padding:8px 10px;border-bottom:1px solid #334155;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span style="font-size:11px;color:#94a3b8;">Room: <strong id="pulseRoomBadge" style="color:#38bdf8;font-family:monospace;">${pulseActiveRoom}</strong></span>
              <button type="button" onclick="window.wtCopyShareRoom()" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:4px 9px;font-size:10.5px;font-weight:700;">📋 Copy / Share</button>
            </div>
            <div style="display:flex;gap:5px;">
              <input id="wtJoinRoomIn" placeholder="Paste Room Token (PULSE-...)..." style="flex:1;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:7px;padding:5px 8px;font-size:11px;">
              <button type="button" onclick="window.wtJoinRoom()" style="background:#10b981;color:#042f2e;border:none;border-radius:7px;padding:5px 12px;font-size:11px;font-weight:800;">Join</button>
            </div>
          </div>
        ` : ''}

        <!-- Collapsible Settings Bar (Only opens when ⚙️ is tapped) -->
        ${showSettingsDrawer ? `
          <div style="background:#0f172a;padding:8px 10px;border-bottom:1px solid #334155;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;">
            <button type="button" onclick="window.wtCycleTtl()" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">⏱️ Auto-Delete: ${pulseTtlSec === 0 ? 'OFF' : pulseTtlSec + 's'}</button>
            <button type="button" onclick="if(typeof pulseToggleCaptions==='function')pulseToggleCaptions()" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">💬 CC: <span id="pulseCcLbl">ON</span></button>
            <button type="button" onclick="pulseSettings.haptics=!pulseSettings.haptics;savePulseSettings();renderWhatsAppTelegramUI();" style="background:#1e293b;color:#34d399;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">📳 Haptics: ${pulseSettings.haptics ? 'ON' : 'OFF'}</button>
          </div>
        ` : ''}

        <!-- Live Video & Call Controls Bar (Hidden until Video/Voice Call starts) -->
        <video id="pulseLocalVid" autoplay muted playsinline style="display:none;width:100%;max-height:150px;background:#020617;object-fit:cover;border-bottom:1px solid #1e293b;"></video>
        <div id="wtActiveCallBar" style="background:#064e3b;padding:5px 10px;display:flex;align-items:center;justify-content:space-between;gap:6px;border-bottom:1px solid #065f46;">
          <span id="pulseCcBox" style="font-size:10.5px;color:#d1fae5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;">[ISO 639 CC] Ready • 0B Disk RAM</span>
          <div style="display:flex;gap:4px;flex-shrink:0;">
            <button type="button" onclick="window.wtPulseMute()" style="background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:3px 7px;font-size:10px;font-weight:700;">🎙️ <span id="pulseMuteLbl">OFF</span></button>
            <button type="button" onclick="window.wtPulseEnd()" style="background:#991b1b;color:#fecaca;border:none;border-radius:6px;padding:3px 7px;font-size:10px;font-weight:800;">⏹️ End</button>
          </div>
        </div>

        <!-- 3. Center Chat / Group / Channel Message Feed -->
        <div id="wtChatFeed" style="flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:8px;background:radial-gradient(circle at top,#0c162c 0%,#060b16 100%);">
          ${msgs.map(m => `
            <div style="align-self:${m.mine ? 'flex-end' : 'flex-start'};max-width:84%;background:${m.mine ? '#065f46' : '#131f38'};border:1px solid ${m.mine ? '#10b981' : '#243454'};border-radius:${m.mine ? '12px 12px 2px 12px' : '12px 12px 12px 2px'};padding:7px 10px;">
              ${!m.mine ? `<div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:2px;">${m.sender}</div>` : ''}
              <div style="font-size:12px;color:#f8fafc;line-height:1.35;">${m.text}</div>
              ${m.imgUrl ? `<img src="${m.imgUrl}" style="max-width:100%;border-radius:8px;margin-top:5px;">` : ''}
              ${m.audioUrl ? `<audio controls src="${m.audioUrl}" style="width:100%;height:30px;margin-top:5px;"></audio>` : ''}
              <div style="font-size:9px;color:${m.mine ? '#a7f3d0' : '#94a3b8'};text-align:right;margin-top:3px;">${m.time} ${m.status}</div>
            </div>
          `).join('')}
        </div>

        <!-- 4. Bottom WhatsApp / Telegram Message Composer -->
        <div style="background:#0f172a;padding:7px 8px;border-top:1px solid #1e293b;display:flex;align-items:center;gap:6px;">
          <label style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:999px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;font-size:14px;">
            📎
            <input type="file" onchange="window.wtAttachMedia(this.files[0])" style="display:none;">
          </label>
          <button id="wtMicBtn" type="button" onclick="window.wtToggleVoiceNote()" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:999px;width:34px;height:34px;padding:0;flex-shrink:0;font-size:14px;">🎤</button>
          <input id="wtMsgInput" onkeydown="if(event.key==='Enter')window.wtSendComposer()"
            placeholder="${pulseTab === 'CHANNELS' ? 'Broadcast UTC/GMT channel dispatch...' : 'Message, voice note, or ping...'}"
            style="flex:1;min-width:0;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:7px 12px;font-size:12px;">
          <button type="button" onclick="window.wtSendComposer()" style="background:#10b981;color:#042f2e;border:none;border-radius:999px;padding:7px 14px;font-size:12px;font-weight:800;flex-shrink:0;">➤</button>
        </div>

        <input id="pulsePingIn" style="display:none;">
      </div>
    `;

    const feed = document.getElementById('wtChatFeed');
    if (feed) feed.scrollTop = feed.scrollHeight;
  }

  new MutationObserver(() => {
    const scr = document.getElementById('activeScreen');
    if (scr && scr.dataset.zmlWtPulse !== '1' && (scr.innerText.includes('WEBRTC CALL CONSOLE') || scr.innerText.includes('ZorMeLo Pulse'))) {
      renderWhatsAppTelegramUI();
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(renderWhatsAppTelegramUI, 150);
})();
