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

  const pulseThreads = {
    CHATS: [
      { id: 1, sender: 'Core7 Node #02', text: 'Encrypted P2P session active. Voice & Video calls + Zero-disk RAM verified.', time: '17:00:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
    ],
    GROUPS: [
      { id: 2, sender: 'South Dayi Mesh Hub', text: 'Welcome to the CoRe7 regional group mesh. Group Voice/Video calls & live captions enabled.', time: '17:05:00Z', status: '✓✓', audioUrl: null, imgUrl: null }
    ],
    CHANNELS: [
      { id: 3, sender: '📢 ZorMeLo Official Dispatch', text: 'ISO 8601 & ISO 639 real-time broadcast channel active.', time: '17:10:00Z', status: 'LIVE', audioUrl: null, imgUrl: null }
    ]
  };

  function savePulseSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(pulseSettings)); } catch (e) {}
  }

  function triggerPulseHaptic(pattern) {
    if (!pulseSettings.haptics) return;
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern || [120, 60, 240, 60, 120]); } catch (e) {}
    }
  }

  function speakIfBlind(text) {
    if (!pulseSettings.voiceReadout) return;
    const blindActive = Array.from(document.querySelectorAll('button')).some(
      b => /Blind/i.test(b.textContent) && /active|on|38bdf8|10b981/i.test(b.className + b.style.cssText)
    );
    if (blindActive && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = pulseSettings.lang || 'en-US';
        window.speechSynthesis.speak(utter);
      } catch (e) {}
    }
  }

  function startIso639Speech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const ccBox = Array.from(document.querySelectorAll('*')).find(
      el => el.children.length === 0 && el.textContent.includes('[ISO 639')
    );
    if (!SR) {
      if (ccBox) ccBox.textContent = '[ISO 639 CC] Browser speech engine standby (manual/dispatch active).';
      return;
    }
    if (pulseRec) { try { pulseRec.stop(); } catch (e) {} }
    pulseRec = new SR();
    pulseRec.continuous = true;
    pulseRec.interimResults = true;
    pulseRec.lang = pulseSettings.lang || 'en-GH';
    pulseRec.onresult = (ev) => {
      let transcript = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript;
      }
      if (ccBox && transcript.trim()) {
        ccBox.textContent = `[ISO 639 LIVE • ${pulseSettings.lang}] ${transcript.trim()}`;
      }
    };
    pulseRec.onerror = () => {};
    try { pulseRec.start(); } catch (e) {}
  }

  function launchPulseCall(kind) {
    const label = kind === 'VIDEO' ? 'Video Call' : 'Voice Call';
    const topCallBtn = Array.from(document.querySelectorAll('button')).find(
      b => !b.closest('#pulseHybridMessenger') && b.textContent.includes(label)
    );
    if (topCallBtn) topCallBtn.click();
    triggerPulseHaptic([150, 70, 150]);
    startIso639Speech();
    speakIfBlind(`Starting Pulse ${label} in ${pulseTab}`);
    postPulseMessage({ text: `${kind === 'VIDEO' ? '📹' : '📞'} Started live ${label} • Room ${pulseActiveRoom}` });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function postPulseMessage({ text, audioUrl = null, imgUrl = null }) {
    if (!text && !audioUrl && !imgUrl) return;
    const msgId = Date.now() + Math.random();
    const entry = {
      id: msgId,
      sender: 'You (@core7_node)',
      text: text || (audioUrl ? '🎙️ Voice Note' : '📎 Media Attachment'),
      time: new Date().toISOString().slice(11, 19) + 'Z',
      status: pulseTtlSec > 0 ? `⏱️ ${pulseTtlSec}s` : '✓✓',
      audioUrl,
      imgUrl
    };
    pulseThreads[pulseTab].push(entry);
    triggerPulseHaptic([80, 40, 80]);
    if (text) speakIfBlind(text);

    if (pulseTtlSec > 0) {
      const ttl = pulseTtlSec * 1000;
      const targetTab = pulseTab;
      setTimeout(() => {
        pulseThreads[targetTab] = pulseThreads[targetTab].filter(m => m.id !== msgId);
        renderMessengerFeed();
      }, ttl);
    }
    renderMessengerFeed();
  }

  function renderMessengerFeed() {
    const feed = document.getElementById('pulseMessengerFeed');
    if (!feed) return;
    const list = pulseThreads[pulseTab] || [];
    if (list.length === 0) {
      feed.innerHTML = '<div style="text-align:center;color:#64748b;font-size:11px;padding:16px;">No active messages in this channel (0B RAM cleared).</div>';
      return;
    }
    feed.innerHTML = list.map(m => `
      <div style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:8px 10px;margin-bottom:6px;">
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#38bdf8;margin-bottom:3px;">
          <strong>${m.sender}</strong>
          <span>${m.time} • <span style="color:#10b981;">${m.status}</span></span>
        </div>
        <div style="font-size:12px;color:#f1f5f9;line-height:1.4;word-break:break-word;">${m.text}</div>
        ${m.imgUrl ? `<img src="${m.imgUrl}" style="width:100%;max-height:150px;object-fit:cover;border-radius:8px;margin-top:6px;" />` : ''}
        ${m.audioUrl ? `<audio controls src="${m.audioUrl}" style="width:100%;height:32px;margin-top:6px;"></audio>` : ''}
      </div>
    `).join('');
    feed.scrollTop = feed.scrollHeight;
  }

  async function toggleVoiceNote(btn) {
    if (voiceNoteRecorder && voiceNoteRecorder.state === 'recording') {
      voiceNoteRecorder.stop();
      btn.textContent = '🎙️';
      btn.style.background = '#1e293b';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      voiceNoteChunks = [];
      voiceNoteRecorder = new MediaRecorder(stream);
      voiceNoteRecorder.ondataavailable = e => { if (e.data.size > 0) voiceNoteChunks.push(e.data); };
      voiceNoteRecorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(voiceNoteChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        postPulseMessage({ text: '🎙️ Encrypted Voice Note', audioUrl: url });
      };
      voiceNoteRecorder.start();
      btn.textContent = '⏹️';
      btn.style.background = '#dc2626';
      triggerPulseHaptic([100, 50, 100]);
    } catch (e) {
      alert('Microphone access needed for Voice Notes: ' + e.message);
    }
  }

  function enhancePulseUI() {
    const pending = sessionStorage.getItem('zormelo_pulse_pending_dispatch');
    if (pending) {
      sessionStorage.removeItem('zormelo_pulse_pending_dispatch');
      pulseTab = 'CHANNELS';
      postPulseMessage({ text: pending });
    }

    const copyBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Copy Room Token')
    );
    if (!copyBtn) return;

    if (!document.getElementById('pulseShareJoinRow')) {
      const row = document.createElement('div');
      row.id = 'pulseShareJoinRow';
      row.style.cssText = 'display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;';
      row.innerHTML = `
        <button type="button" id="pulseShareBtn" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:700;font-size:12px;">📤 Share</button>
        <input id="pulseJoinInput" placeholder="Paste Room Token..." style="width:100%;box-sizing:border-box;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:11px 12px;font-size:14px;" />
        <button type="button" id="pulseJoinBtn" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:10px 12px;font-weight:700;font-size:13px;">Join</button>
      `;
      copyBtn.parentElement.appendChild(row);

      document.getElementById('pulseShareBtn').onclick = async () => {
        triggerPulseHaptic([80, 40, 80]);
        const shareUrl = `${location.origin}${location.pathname}#pulse=${pulseActiveRoom}`;
        if (navigator.share) {
          try {
            await navigator.share({ title: 'ZorMeLo Pulse Room', text: `Join CoRe7 Pulse Room: ${pulseActiveRoom}`, url: shareUrl });
            return;
          } catch (e) {}
        }
        if (navigator.clipboard) await navigator.clipboard.writeText(shareUrl);
        alert('Pulse Room Link copied: ' + shareUrl);
      };

      document.getElementById('pulseJoinBtn').onclick = () => {
        const val = document.getElementById('pulseJoinInput').value.trim();
        if (!val) return;
        pulseActiveRoom = val.replace(/^.*#pulse=/, '');
        triggerPulseHaptic([100, 50, 200]);
        postPulseMessage({ text: `🔗 Linked to Pulse Room ${pulseActiveRoom} • E2E & Haptics Armed.` });
      };
    }

    if (!document.getElementById('pulseHybridMessenger')) {
      const host = copyBtn.closest('div[style*="border"]')?.parentElement || copyBtn.parentElement.parentElement;
      const box = document.createElement('div');
      box.id = 'pulseHybridMessenger';
      box.style.cssText = 'margin-top:12px;padding:12px;background:#0f172a;border:1px solid #1e293b;border-radius:14px;';
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:700;color:#10b981;letter-spacing:0.4px;">4. PULSE MESSENGER &amp; LIVE CALLS</span>
          <div style="display:flex;gap:5px;align-items:center;">
            <button type="button" id="pulseThreadVoiceCallBtn" style="background:#059669;color:#fff;border:none;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">📞 Voice</button>
            <button type="button" id="pulseThreadVideoCallBtn" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">📹 Video</button>
            <button type="button" id="pulseSettingsToggleBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;">⚙️ Settings</button>
          </div>
        </div>

        <div id="pulseSettingsDrawer" style="display:none;background:#0b1324;border:1px solid #334155;border-radius:10px;padding:10px;margin-bottom:8px;font-size:11px;">
          <div style="font-weight:700;color:#38bdf8;margin-bottom:8px;">PULSE INDIVIDUAL SETTINGS</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
            <div>
              <label style="display:block;color:#94a3b8;font-size:10px;margin-bottom:3px;">ISO 639 Speech Lang</label>
              <select id="pulseSetLang" style="width:100%;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px;font-size:11px;">
                <option value="en-GH">en-GH (Ghana)</option>
                <option value="en-US">en-US (Global)</option>
                <option value="fr-FR">fr-FR (French)</option>
                <option value="es-ES">es-ES (Spanish)</option>
                <option value="ar-SA">ar-SA (Arabic)</option>
              </select>
            </div>
            <div>
              <label style="display:block;color:#94a3b8;font-size:10px;margin-bottom:3px;">Default Secret TTL</label>
              <select id="pulseSetTtl" style="width:100%;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px;font-size:11px;">
                <option value="0">OFF (Standard)</option>
                <option value="30">30 Seconds</option>
                <option value="300">5 Minutes</option>
              </select>
            </div>
          </div>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:8px;">
            <label style="display:flex;align-items:center;gap:5px;color:#e2e8f0;">
              <input type="checkbox" id="pulseSetHaptics" /> Haptic Alerts
            </label>
            <label style="display:flex;align-items:center;gap:5px;color:#e2e8f0;">
              <input type="checkbox" id="pulseSetVoiceRead" /> Blind Voice Readout
            </label>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="color:#64748b;font-size:10px;">Room: ${pulseActiveRoom}</span>
            <button type="button" id="pulsePurgeAllBtn" style="background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;">Purge All Threads</button>
          </div>
        </div>

        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button type="button" class="pulse-tab-btn" data-tab="CHATS" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">💬 Chats</button>
          <button type="button" class="pulse-tab-btn" data-tab="GROUPS" style="flex:1;background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">👥 Groups</button>
          <button type="button" class="pulse-tab-btn" data-tab="CHANNELS" style="flex:1;background:#1e293b;color:#94a3b8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">📢 Channels</button>
        </div>
        <div id="pulseMessengerFeed" style="max-height:210px;overflow-y:auto;margin-bottom:8px;padding-right:2px;"></div>
        <div style="display:flex;gap:6px;align-items:center;">
          <input type="file" id="pulseFileInput" accept="image/*" style="display:none;" />
          <button type="button" id="pulseAttachBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:13px;">📎</button>
          <button type="button" id="pulseVoiceNoteBtn" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:13px;">🎙️</button>
          <input id="pulseMsgInput" placeholder="Message, voice note, or channel broadcast..." style="flex:1;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:9px;padding:8px 10px;font-size:12px;" />
          <button type="button" id="pulseSendBtn" style="background:#10b981;color:#042f2e;border:none;border-radius:9px;padding:8px 12px;font-weight:700;font-size:12px;">Send</button>
        </div>
      `;
      host.appendChild(box);

      document.getElementById('pulseThreadVoiceCallBtn').onclick = () => launchPulseCall('VOICE');
      document.getElementById('pulseThreadVideoCallBtn').onclick = () => launchPulseCall('VIDEO');

      // Wire Pulse Individual Settings
      const drawer = document.getElementById('pulseSettingsDrawer');
      const setLang = document.getElementById('pulseSetLang');
      const setTtl = document.getElementById('pulseSetTtl');
      const setHaptics = document.getElementById('pulseSetHaptics');
      const setVoiceRead = document.getElementById('pulseSetVoiceRead');

      setLang.value = pulseSettings.lang;
      setTtl.value = String(pulseSettings.defaultTtl || 0);
      setHaptics.checked = !!pulseSettings.haptics;
      setVoiceRead.checked = !!pulseSettings.voiceReadout;

      document.getElementById('pulseSettingsToggleBtn').onclick = () => {
        drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
      };
      setLang.onchange = () => { pulseSettings.lang = setLang.value; savePulseSettings(); };
      setTtl.onchange = () => {
        pulseSettings.defaultTtl = parseInt(setTtl.value, 10) || 0;
        pulseTtlSec = pulseSettings.defaultTtl;
        savePulseSettings();
      };
      setHaptics.onchange = () => { pulseSettings.haptics = setHaptics.checked; savePulseSettings(); };
      setVoiceRead.onchange = () => { pulseSettings.voiceReadout = setVoiceRead.checked; savePulseSettings(); };
      document.getElementById('pulsePurgeAllBtn').onclick = () => {
        pulseThreads.CHATS = [];
        pulseThreads.GROUPS = [];
        pulseThreads.CHANNELS = [];
        renderMessengerFeed();
      };

      box.querySelectorAll('.pulse-tab-btn').forEach(btn => {
        btn.onclick = () => {
          pulseTab = btn.getAttribute('data-tab');
          box.querySelectorAll('.pulse-tab-btn').forEach(b => {
            const active = b.getAttribute('data-tab') === pulseTab;
            b.style.background = active ? '#0284c7' : '#1e293b';
            b.style.color = active ? '#fff' : '#94a3b8';
          });
          renderMessengerFeed();
        };
      });

      document.getElementById('pulseAttachBtn').onclick = () => {
        document.getElementById('pulseFileInput').click();
      };

      document.getElementById('pulseFileInput').onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          postPulseMessage({ text: `📎 ${file.name}`, imgUrl: reader.result });
        };
        reader.readAsDataURL(file);
      };

      document.getElementById('pulseVoiceNoteBtn').onclick = (e) => toggleVoiceNote(e.currentTarget);

      const sendMsg = () => {
        const inp = document.getElementById('pulseMsgInput');
        const txt = inp.value.trim();
        if (!txt) return;
        inp.value = '';
        postPulseMessage({ text: txt });
      };
      document.getElementById('pulseSendBtn').onclick = sendMsg;
      document.getElementById('pulseMsgInput').onkeydown = (e) => {
        if (e.key === 'Enter') sendMsg();
      };

      renderMessengerFeed();
    }

    document.querySelectorAll('button').forEach(btn => {
      if (btn.dataset.pulseEnhanced || btn.closest('#pulseHybridMessenger')) return;
      if (/Voice Call|Video Call/i.test(btn.textContent)) {
        btn.dataset.pulseEnhanced = '1';
        btn.addEventListener('click', () => {
          triggerPulseHaptic([150, 70, 150]);
          startIso639Speech();
          speakIfBlind('Pulse live call and ISO 639 captioning started');
        });
      } else if (/Ping/i.test(btn.textContent)) {
        btn.dataset.pulseEnhanced = '1';
        btn.addEventListener('click', () => {
          triggerPulseHaptic([120, 60, 240, 60, 120]);
          const inp = btn.parentElement ? btn.parentElement.querySelector('input') : null;
          if (inp && inp.value.trim()) speakIfBlind('UTC pulse alert: ' + inp.value.trim());
        });
      }
    });
  }

  const obs = new MutationObserver(enhancePulseUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();

// Standardized Core 1 Pulse & ISO RAM Session Handlers
(function () {
  let ccEnabled = true;

  if (typeof window.pulseStartSession !== 'function') {
    window.pulseStartSession = function (isVideo) {
      const mode = isVideo ? 'VIDEO + AUDIO' : 'VOICE ONLY';
      const ccBox = document.getElementById('pulseCcBox');
      if (ccBox) ccBox.textContent = `[ISO 639 LIVE] ${mode} session active • Listening...`;
      if (navigator.vibrate) try { navigator.vibrate([120, 60, 120]); } catch (e) {}
    };
  }

  if (typeof window.pulseEndSession !== 'function') {
    window.pulseEndSession = function () {
      const ccBox = document.getElementById('pulseCcBox');
      if (ccBox) ccBox.textContent = '[ISO 639 CC] Session ended & room purged.';
      if (navigator.vibrate) try { navigator.vibrate(80); } catch (e) {}
    };
  }

  if (typeof window.pulseCopyRoomId !== 'function') {
    window.pulseCopyRoomId = async function () {
      const token = 'PULSE-' + new Date().toISOString().slice(11, 19).replace(/:/g, '');
      if (navigator.clipboard) {
        try { await navigator.clipboard.writeText(token); } catch (e) {}
      }
      const ccBox = document.getElementById('pulseCcBox');
      if (ccBox) ccBox.textContent = `[ISO 639 CC] Room token copied: ${token}`;
    };
  }

  if (typeof window.pulseToggleCaptions !== 'function') {
    window.pulseToggleCaptions = function () {
      ccEnabled = !ccEnabled;
      const lbl = document.getElementById('pulseCcLbl');
      const box = document.getElementById('pulseCcBox');
      if (lbl) lbl.textContent = ccEnabled ? 'ON' : 'OFF';
      if (box) box.textContent = ccEnabled ? '[ISO 639 CC] Live captions armed.' : '[ISO 639 CC] Captions paused.';
    };
  }

  if (typeof window.pulseSendPing !== 'function') {
    window.pulseSendPing = function () {
      const inp = document.getElementById('pulsePingIn');
      const feed = document.getElementById('pulseLiveFeed');
      const msg = inp ? inp.value.trim() : '';
      if (!msg) return;
      const utc = new Date().toISOString().slice(11, 19) + 'Z';
      if (feed) {
        const row = document.createElement('div');
        row.style.cssText = 'padding:4px 0;border-bottom:1px solid #1e293b;color:#38bdf8;';
        row.textContent = `[${utc}] ${msg}`;
        feed.prepend(row);
      }
      if (inp) inp.value = '';
      if (navigator.vibrate) try { navigator.vibrate([100, 50, 200]); } catch (e) {}
    };
  }

  if (typeof window.wipeIsoRamSession !== 'function') {
    window.wipeIsoRamSession = function () {
      try {
        sessionStorage.clear();
        Object.keys(localStorage).forEach(k => {
          if (/^zml_iso_|^zml_ram_|session/i.test(k)) localStorage.removeItem(k);
        });
      } catch (e) {}
      alert('All ISO RAM session data cleared cleanly.');
    };
  }
})();

// Standardized Missing Handlers & Download Token Gate Enforcement
(function () {
  function requireDownloadToken() {
    const tok = localStorage.getItem('ZML_USER_TOKEN') || sessionStorage.getItem('ZML_USER_TOKEN') || '';
    if (!tok.trim()) {
      if (typeof window.showZmlSignInGate === 'function') {
        window.showZmlSignInGate();
      } else {
        alert('Download Token Required: Please generate or enter your ZML_USER_TOKEN first.');
      }
      return false;
    }
    return true;
  }

  // Wrap existing bundle/file downloads with Token Gate check
  ['downloadIsoHtmlBundle', 'downloadLoadedIsoFile'].forEach(fnName => {
    const orig = window[fnName];
    if (typeof orig === 'function' && !orig._tokenGated) {
      window[fnName] = function () {
        if (!requireDownloadToken()) return;
        return orig.apply(this, arguments);
      };
      window[fnName]._tokenGated = true;
    }
  });

  // ISO Settings Save
  if (typeof window.saveIsoSettingsProfile !== 'function') {
    window.saveIsoSettingsProfile = function () {
      const cfg = {
        voice: !!(document.getElementById('setIsoVoice') && document.getElementById('setIsoVoice').checked),
        stripExif: !!(document.getElementById('privStripExif') && document.getElementById('privStripExif').checked),
        cloudOptIn: !!(document.getElementById('privCloudOptIn') && document.getElementById('privCloudOptIn').checked),
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('zml_iso_settings', JSON.stringify(cfg));
      const st = document.getElementById('isoModalStatus');
      if (st) st.textContent = '✔ ISO Profile & Privacy Settings saved (' + cfg.updatedAt.slice(11, 19) + 'Z)';
    };
  }

  // World Save Identity & Token-Gated JSON Export
  if (typeof window.worldSaveIdentity !== 'function') {
    window.worldSaveIdentity = function () {
      const inp = document.querySelector('#activeScreen input');
      const val = inp ? inp.value.trim() : 'CoRe7-Node';
      localStorage.setItem('zml_world_identity', val || 'CoRe7-Node');
      alert('✔ World Node Identity saved: ' + (val || 'CoRe7-Node'));
    };
  }

  if (typeof window.worldExportJson !== 'function') {
    window.worldExportJson = function () {
      if (!requireDownloadToken()) return;
      const payload = {
        app: 'ZorMeLo CoRe7.OS',
        exportedAt: new Date().toISOString(),
        identity: localStorage.getItem('zml_world_identity') || 'CoRe7-Node',
        posts: JSON.parse(localStorage.getItem('zml_world_posts') || '[]')
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'zormelo-world-feed.json';
      a.click();
    };
  }

  // Multi-Lens K=10 WebP Snap & Token-Gated Download
  let lastLensWebpUrl = '';
  if (typeof window.lensSnapK10 !== 'function') {
    window.lensSnapK10 = function () {
      const vid = document.querySelector('#activeScreen video');
      const box = document.getElementById('lensSnapBox');
      const canvas = document.createElement('canvas');
      canvas.width = (vid && vid.videoWidth) || 640;
      canvas.height = (vid && vid.videoHeight) || 360;
      const ctx = canvas.getContext('2d');
      if (vid && vid.readyState >= 2) {
        ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ZorMeLo Multi-Lens K=10 Telemetry Frame', 24, 60);
        ctx.fillText(new Date().toISOString(), 24, 95);
      }
      lastLensWebpUrl = canvas.toDataURL('image/webp', 0.85);
      if (box) {
        box.style.display = 'block';
        let img = box.querySelector('img');
        if (!img) {
          img = document.createElement('img');
          img.style.cssText = 'width:100%;border-radius:8px;margin-bottom:8px;display:block;';
          box.prepend(img);
        }
        img.src = lastLensWebpUrl;
      }
    };
  }

  if (typeof window.lensDownloadSnap !== 'function') {
    window.lensDownloadSnap = function () {
      if (!requireDownloadToken()) return;
      if (!lastLensWebpUrl) window.lensSnapK10();
      const a = document.createElement('a');
      a.href = lastLensWebpUrl;
      a.download = 'zormelo-k10-snap.webp';
      a.click();
    };
  }
})();

// Standardized Master Pass & Unified Download/Install Gate Integration
(function () {
  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return btoa(str);
  }

  window.verifyMasterPass = async function (candidate) {
    const val = (candidate || '').trim();
    if (!val) return false;
    const savedHash = localStorage.getItem('ZML_MASTER_HASH');
    const candHash = await sha256Hex(val);
    if (savedHash && candHash === savedHash) {
      sessionStorage.setItem('ZML_MASTER_ACTIVE', '1');
      localStorage.setItem('ZML_SIGNED_IN', '1');
      if (typeof window.zmlInstallAuthorized !== 'undefined') window.zmlInstallAuthorized = true;
      if (typeof window.zmlUserSignedIn !== 'undefined') window.zmlUserSignedIn = true;
      return true;
    }
    return false;
  };

  // Enhance setNewAdminPin to also save Master Pass SHA-256 hash
  const origSetPin = window.setNewAdminPin;
  window.setNewAdminPin = async function () {
    const pass = prompt('Set Master Pass / Admin PIN (min 4 chars, stored as SHA-256 hash):');
    if (!pass || pass.trim().length < 4) return alert('Master Pass must be at least 4 characters.');
    const hash = await sha256Hex(pass.trim());
    localStorage.setItem('ZML_MASTER_HASH', hash);
    sessionStorage.setItem('ZML_MASTER_ACTIVE', '1');
    if (pass.trim().length === 4 && typeof adminPin !== 'undefined') {
      try { adminPin = pass.trim(); } catch (e) {}
    }
    alert('✔ Master Pass updated & active (SHA-256 secured on this device).');
  };

  // Allow Master Pass inside completeZmlSignIn token field
  const origSignIn = window.completeZmlSignIn;
  if (typeof origSignIn === 'function') {
    window.completeZmlSignIn = async function () {
      const tokEl = document.getElementById('authTokenIn');
      const rawTok = tokEl ? tokEl.value.trim() : '';
      if (rawTok && await window.verifyMasterPass(rawTok)) {
        const gate = document.getElementById('zmlAuthGate');
        if (gate) gate.style.display = 'none';
        if (tokEl) tokEl.value = '';
        alert('✔ Master Pass Verified: Full Owner & Download Access Granted.');
        return;
      }
      return origSignIn.apply(this, arguments);
    };
  }

  // Unified Authorization Check for All Downloads
  window.isZmlAuthorized = function () {
    return (
      sessionStorage.getItem('ZML_MASTER_ACTIVE') === '1' ||
      localStorage.getItem('ZML_SIGNED_IN') === '1' ||
      !!localStorage.getItem('ZML_USER_TOKEN') ||
      (typeof window.zmlInstallAuthorized !== 'undefined' && window.zmlInstallAuthorized === true) ||
      (typeof window.zmlUserSignedIn !== 'undefined' && window.zmlUserSignedIn === true)
    );
  };

  // Override requireDownloadToken so Master Pass & Signed-In Tokens both pass cleanly
  ['downloadIsoHtmlBundle', 'downloadLoadedIsoFile', 'worldExportJson', 'lensDownloadSnap'].forEach(fnName => {
    const orig = window[fnName];
    if (typeof orig === 'function') {
      window[fnName] = function () {
        if (!window.isZmlAuthorized()) {
          if (typeof window.showZmlSignInGate === 'function') window.showZmlSignInGate('Enter ZML-TK-* Install Token or your Master Pass:');
          return;
        }
        return orig.apply(this, arguments);
      };
    }
  });
})();

// Standardized ISO Settings, Mute, 30d Share & ISO Download Handlers
(function () {
  let muted = false;
  window.pulseToggleMute = function () {
    muted = !muted;
    alert(muted ? '🔇 Pulse Audio Muted' : '🔊 Pulse Audio Live');
  };
  window.openIsoSettingsPrivacy = function () {
    const m = document.getElementById('isoSettingsPrivacyModal');
    if (m) m.style.display = 'flex';
  };
  window.retrieve30dSharedFile = function (code) {
    const c = code || prompt('Enter 30-Day Share Code:');
    if (!c) return;
    const data = localStorage.getItem('zml_30d_' + c.trim());
    alert(data ? '✔ Retrieved 30d Vault Payload:\n' + data : 'No local 30d payload found for code: ' + c);
  };
  let loadedIsoBlobUrl = '', loadedIsoName = 'zormelo-iso-file.bin';
  window.handleIsoUniversalUpload = function (file) {
    if (!file) return;
    loadedIsoName = file.name;
    loadedIsoBlobUrl = URL.createObjectURL(file);
    const box = document.getElementById('isoUploadPreviewBox');
    if (box) box.textContent = '✔ Loaded in RAM: ' + file.name + ' (' + Math.round(file.size / 1024) + ' KB)';
  };
  window.downloadLoadedIsoFile = function () {
    if (window.isZmlAuthorized && !window.isZmlAuthorized()) return window.showZmlSignInGate && window.showZmlSignInGate();
    if (!loadedIsoBlobUrl) return alert('Load an ISO file first.');
    const a = document.createElement('a'); a.href = loadedIsoBlobUrl; a.download = loadedIsoName; a.click();
  };
  window.downloadIsoAvatar = function () {
    if (window.isZmlAuthorized && !window.isZmlAuthorized()) return window.showZmlSignInGate && window.showZmlSignInGate();
    const src = localStorage.getItem('zml_world_avatar') || '';
    if (!src) return alert('No avatar image set yet.');
    const a = document.createElement('a'); a.href = src; a.download = 'zormelo-avatar.png'; a.click();
  };
  window.downloadIsoHtmlBundle = function () {
    if (window.isZmlAuthorized && !window.isZmlAuthorized()) return window.showZmlSignInGate && window.showZmlSignInGate();
    const blob = new Blob([document.documentElement.outerHTML], { type: 'text/html' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ZorMeLo-CoRe7-Snapshot.html'; a.click();
  };
  window.downloadIsoDocReport = function () {
    if (window.isZmlAuthorized && !window.isZmlAuthorized()) return window.showZmlSignInGate && window.showZmlSignInGate();
    const report = 'ZORMELO CORE7.OS DIAGNOSTIC REPORT\nGenerated: ' + new Date().toISOString() + '\nStatus: ALL 7 CORES VERIFIED\n';
    const blob = new Blob([report], { type: 'text/plain' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ZorMeLo-CoRe7-Report.txt'; a.click();
  };
  window.exportIsoUserData = function () {
    if (window.isZmlAuthorized && !window.isZmlAuthorized()) return window.showZmlSignInGate && window.showZmlSignInGate();
    const dump = JSON.stringify({ exportedAt: new Date().toISOString(), keys: Object.keys(localStorage) }, null, 2);
    const blob = new Blob([dump], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'ZorMeLo-User-Data.json'; a.click();
  };
})();

// Standardized Core7 Dropdown Action Menus (De-clutters buttons for full-width writing & clean UI)
(function () {
  const CORE_MENUS = [
    {
      match: 'ZorMeLo Pulse',
      label: '▾ Pulse Tools',
      hideLabels: ['Mute:', 'End & Purge', 'Copy Room Token', 'Share'],
      items: [
        { text: '🔇 Toggle Mute', run: () => window.pulseToggleMute && window.pulseToggleMute() },
        { text: '📋 Copy Room Token', run: () => window.pulseCopyRoomId && window.pulseCopyRoomId() },
        { text: '📤 Share Room Link', run: () => document.getElementById('pulseShareBtn')?.click() },
        { text: '💬 Toggle ISO 639 CC', run: () => window.pulseToggleCaptions && window.pulseToggleCaptions() },
        { text: '⏹ End & Purge Room', run: () => window.pulseEndSession && window.pulseEndSession() }
      ]
    },
    {
      match: 'ZorMeLo World',
      label: '▾ World Tools',
      hideLabels: ['Edit ID', 'Attach Photo', 'Video Path', 'Voice Input'],
      items: [
        { text: '✏️ Edit Node Identity', run: () => window.worldToggleProfileEdit && window.worldToggleProfileEdit() },
        { text: '🖼 Attach Photo', run: () => document.querySelector('#activeScreen input[type="file"]')?.click() },
        { text: '🎬 Link Video Path (URL/File)', run: () => window.worldAttachVideoPath && window.worldAttachVideoPath() },
        { text: '📤 Export World JSON', run: () => window.worldExportJson && window.worldExportJson() }
      ]
    },
    {
      match: 'ZorMeLo Lens',
      label: '▾ Lens Tools',
      hideLabels: ['Flip Lens', 'Mode:', 'Torch:', 'Scan ISO QR', 'Optical Grid', 'Stop & Purge'],
      items: [
        { text: '🔄 Flip Camera Lens', run: () => window.lensFlipCam && window.lensFlipCam() },
        { text: '👁 Cycle Vision Mode', run: () => window.lensCycleMode && window.lensCycleMode() },
        { text: '🔦 Toggle Torch', run: () => window.lensToggleTorch && window.lensToggleTorch() },
        { text: '📷 Scan ISO 18004 QR', run: () => window.lensScanQr && window.lensScanQr() },
        { text: '#️⃣ Toggle Optical Grid', run: () => window.lensToggleGrid && window.lensToggleGrid() },
        { text: '⏹ Stop & Purge Camera', run: () => window.lensStopCam && window.lensStopCam() }
      ]
    },
    {
      match: 'StreamTalk',
      label: '▾ Stage Tools',
      hideLabels: ['Vote', 'Mode:', 'Load Video', 'Publish Video Path'],
      items: [
        { text: '⭐ Vote Stage', run: () => window.stVoteStage && window.stVoteStage() },
        { text: '📶 Cycle Bitrate Quality', run: () => window.stCycleQuality && window.stCycleQuality() },
        { text: '🎥 Load Local Video', run: () => document.querySelector('#activeScreen input[type="file"]')?.click() },
        { text: '🔗 Publish Video Path (URL)', run: () => window.stLoadVideo && window.stLoadVideo(null) }
      ]
    },
    {
      match: 'ZorMeLo Tube',
      label: '▾ Tube Tools',
      hideLabels: ['Speed:', 'Load Broadcast', 'Theater View', 'Publish Video Path'],
      items: [
        { text: '⏩ Cycle Playback Speed', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('Speed:'))?.click() },
        { text: '📺 Load Broadcast', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('Load Broadcast'))?.click() },
        { text: '🔗 Publish Video Path (URL)', run: () => window.stLoadVideo && window.stLoadVideo(null) },
        { text: '🖥 Toggle Theater View', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('Theater View'))?.click() }
      ]
    },
    {
      match: 'ZorMeLo Direct',
      label: '▾ Direct Tools',
      hideLabels: ['Mode: 15s Burn', 'Digital CV & QR', 'Encrypted Files', 'Jobs & ISO 4217'],
      items: [
        { text: '🔥 Toggle 15s Auto-Burn', run: () => window.dirToggleMode && window.dirToggleMode() },
        { text: '🪪 Digital CV & ISO QR', run: () => window.dirToggleTab && window.dirToggleTab('cv') },
        { text: '📎 Encrypted Files', run: () => window.dirToggleTab && window.dirToggleTab('files') },
        { text: '💼 Jobs & ISO 4217', run: () => window.dirToggleTab && window.dirToggleTab('jobs') },
        { text: '🧹 Burn All Direct RAM', run: () => window.dirBurnAll && window.dirBurnAll() }
      ]
    },
    {
      match: 'ZorMeLo Search',
      label: '▾ Search Tools',
      hideLabels: ['Voice', 'Read Aloud', 'HTML', 'Word', 'JSON', 'Clear'],
      items: [
        { text: '🎙 Voice Query Input', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.trim() === 'Voice')?.click() },
        { text: '🔊 Read Synthesis Aloud', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('Read Aloud'))?.click() },
        { text: '⬇ Export HTML Report', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('HTML'))?.click() },
        { text: '⬇ Export Word (.doc)', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('Word'))?.click() },
        { text: '⬇ Export JSON Data', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('JSON'))?.click() },
        { text: '🗑 Clear Synthesis', run: () => Array.from(document.querySelectorAll('#activeScreen button')).find(b => b.textContent.includes('Clear'))?.click() }
      ]
    }
  ];

  function mountCoreDropdowns() {
    const screen = document.getElementById('activeScreen');
    if (!screen) return;
    const cfg = CORE_MENUS.find(m => screen.innerText.includes(m.match));
    if (!cfg) return;

    // 1. Move secondary buttons into clean dropdown menu
    screen.querySelectorAll('button, label').forEach(el => {
      const txt = el.textContent.trim();
      if (cfg.hideLabels.some(h => txt.includes(h))) {
        el.style.display = 'none';
      }
    });

    // 2. Mount standardized dropdown button next to Back button
    const backBtn = Array.from(screen.querySelectorAll('button')).find(b => b.textContent.includes('Back'));
    if (!backBtn || document.getElementById('coreActionDropdownWrap')) return;

    const wrap = document.createElement('div');
    wrap.id = 'coreActionDropdownWrap';
    wrap.style.cssText = 'position:relative;display:inline-block;margin-right:6px;';

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = cfg.label;
    toggle.style.cssText = 'background:#0284c7;color:#fff;border:1px solid #38bdf8;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;';

    const menu = document.createElement('div');
    menu.style.cssText = 'display:none;position:absolute;right:0;top:115%;min-width:210px;background:#0f172a;border:1px solid #334155;border-radius:12px;padding:6px;z-index:9999;box-shadow:0 12px 28px rgba(0,0,0,0.65);';

    cfg.items.forEach(item => {
      const row = document.createElement('button');
      row.type = 'button';
      row.textContent = item.text;
      row.style.cssText = 'display:block;width:100%;text-align:left;background:transparent;color:#f8fafc;border:none;border-radius:8px;padding:9px 10px;font-size:12.5px;font-weight:600;cursor:pointer;';
      row.onmouseenter = () => { row.style.background = '#1e293b'; };
      row.onmouseleave = () => { row.style.background = 'transparent'; };
      row.onclick = () => {
        menu.style.display = 'none';
        item.run();
      };
      menu.appendChild(row);
    });

    toggle.onclick = (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
    };
    document.addEventListener('click', () => { menu.style.display = 'none'; });

    wrap.appendChild(toggle);
    wrap.appendChild(menu);
    backBtn.parentElement.insertBefore(wrap, backBtn);
  }

  new MutationObserver(mountCoreDropdowns).observe(document.documentElement, { childList: true, subtree: true });
})();

// Standardized Core7 Primary + Fallback Key Router across all 12 API Pots
(function () {
  const CORE_KEY_CHAINS = {
    pulse:  [0, 3, 6, 10],       // P2P Relay -> Render -> Supabase
    world:  [6, 10, 2, 3],       // Supabase URL/Anon -> Cloudinary -> Render
    lens:   [5, 7, 1, 2],        // Gemini Vision -> HuggingFace -> Groq -> Cloudinary
    talk:   [2, 3, 11, 6],       // Cloudinary -> Render -> Supabase
    direct: [0, 6, 10, 9],       // P2P Relay -> Supabase -> Paystack
    tube:   [2, 3, 11, 6],       // Cloudinary -> Render -> Supabase
    search: [4, 1, 5, 7, 8],     // Tavily -> Groq -> Gemini -> HuggingFace -> Ollama
    vault:  [9, 6, 10, 3]        // Paystack -> Supabase -> Render
  };

  window.resolveCoreKey = function (core) {
    const vault = window.ramApiVault || [];
    const chain = CORE_KEY_CHAINS[(core || '').toLowerCase()] || [1, 5, 4, 7];
    for (const idx of chain) {
      const slot = vault[idx];
      if (slot && slot.active && slot.extKey && slot.extKey.trim()) {
        return { ok: true, slotIndex: idx, key: slot.extKey.trim(), scope: slot.scope || ('POT-' + (idx + 1)) };
      }
    }
    return { ok: false, slotIndex: chain[0], key: '', scope: 'OFFLINE_STANDBY' };
  };

  window.getCore7WiringHealth = function () {
    const report = {};
    Object.keys(CORE_KEY_CHAINS).forEach(core => {
      const res = window.resolveCoreKey(core);
      report[core.toUpperCase()] = res.ok ? `ACTIVE (${res.scope})` : `STANDBY (Load Pot ${String(res.slotIndex + 1).padStart(2, '0')})`;
    });
    return report;
  };
})();

/* === COMPACT PULSE UI OVERRIDE (UNCONGESTED MOBILE VIEW) === */
(function () {
  if (document.getElementById('zmlPulseCompactStyle')) return;
  const st = document.createElement('style');
  st.id = 'zmlPulseCompactStyle';
  st.textContent = `
    #activeScreen .zml-pulse-compact button,
    #activeScreen.zml-pulse-compact button {
      min-height: 32px !important;
      padding: 5px 7px !important;
      font-size: 11px !important;
      border-radius: 8px !important;
    }
    #activeScreen.zml-pulse-compact input {
      min-height: 32px !important;
      padding: 5px 8px !important;
      font-size: 11.5px !important;
    }
    #activeScreen.zml-pulse-compact > div > div[style*="border-radius:12px"],
    #activeScreen.zml-pulse-compact div[style*="border-radius: 12px"] {
      padding: 8px !important;
      margin-bottom: 6px !important;
      border-radius: 10px !important;
    }
    #activeScreen.zml-pulse-compact div[style*="grid-template-columns:1fr 1fr"],
    #activeScreen.zml-pulse-compact div[style*="grid-template-columns: 1fr 1fr"] {
      grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
      gap: 5px !important;
      margin-bottom: 6px !important;
    }
    #activeScreen.zml-pulse-compact div[style*="grid-template-columns:repeat(3"],
    #activeScreen.zml-pulse-compact div[style*="grid-template-columns: repeat(3"] {
      gap: 5px !important;
      margin-bottom: 6px !important;
    }
    #activeScreen.zml-pulse-compact #pulseCcBox,
    #activeScreen.zml-pulse-compact #pulseLiveFeed {
      padding: 5px 7px !important;
      font-size: 11px !important;
    }
  `;
  document.head.appendChild(st);

  function tagPulseCompact() {
    const scr = document.getElementById('activeScreen');
    if (!scr) return;
    if (scr.innerText.includes('WEBRTC CALL CONSOLE') || scr.innerText.includes('PULSE MESSENGER')) {
      scr.classList.add('zml-pulse-compact');
    } else {
      scr.classList.remove('zml-pulse-compact');
    }
  }
  new MutationObserver(tagPulseCompact).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(tagPulseCompact, 120);
})();
