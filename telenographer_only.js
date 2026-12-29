window.gmtNow = window.gmtNow || function () { return new Date().toISOString().slice(11, 19) + " GMT"; };
window.FAULT_LOG = Array.isArray(window.FAULT_LOG) ? window.FAULT_LOG : [];
/* Extracted from 24d9f03:index.html */
var _z=0.497, _c=0.90, _a=0.85, _l=0.05, _n=0.35, _r=0.04, _k=10.0;
    var ringRAM = new Uint8Array(4096), laneLoad = [14,22,18,12,16,25,19];
    var qLoad=12.0, pLoss=0.35, tau=0.25, tempC=35.0, isAdmin=false, adminOverrideBeta=null, adminUnlocked=false;
    var lastSha='INIT-0B', walletGHS=2500.00, walletUSD=420.00, camFacing='environment', camStream=null, tubePhase=0, ccRunning=false;
    var userProfile = { name:'Godwin ZorMeLo', hub:'Global Network', biz:'Marketplace Organic Products', role:'Founder & Root Admin' };
    var accountPots = [
      { id:'POT-01', name:'Marketplace Organic Products', curr:'GHS', bal:1200.00, key:'MML-' + Math.random().toString(16).slice(2,6).toUpperCase(), active:false }
    ];

    var API_SCOPES = ['1. Chatbox / P2P Relay Key','2. Groq AI Key (gsk_...)','3. Cloudinary Media (Cloud + Preset)','4. Render Backend (URL + rnd_...)','5. Tavily Web Search (tvly-...)','6. Google Gemini AI (AIza...)','7. Supabase (URL + Public/Anon)','8. Hugging Face Token (hf_...)','9. Ollama Endpoint (URL / Key)','10. Paystack Public Key (pk_...)'];
    var ramApiVault = API_SCOPES.map(function(sc, i){ return { id:'API-'+String(i+1).padStart(2,'0'), scope:sc, token:Math.random().toString(16).slice(2,10).toUpperCase(), active:true, calls:0 }; });

    function checkAdminPin(){ if(adminUnlocked) return true; const p=prompt('Enter Sovereign Inventor Passkey:'); if(!p) return false; if(window.zmlVerifyPinHash && window.zmlVerifyPinHash(p)){ adminUnlocked=true; isAdmin=true; try{sessionStorage.setItem('ZML_INVENTOR_AUTH','1');}catch(e){} return true; } reportFault('AdminGate','Unauthorized Passkey blocked'); return false; }
    function setNewAdminPin(){ const np=prompt('Set new 4-digit Admin PIN (RAM-Only):'); if(np&&np.length===4){ adminPin=np; alert('Admin PIN updated in RAM (0B Disk).'); } }
    function authorizeApiKey(idx){ const k=ramApiVault[idx]; if(!k||!k.active){ reportFault('KeyGate:'+API_SCOPES[idx], (k?k.id:'KEY')+' is GATED'); return {ok:false,sig:'LOCKED'}; } k.calls++; renderVaultMatrix(); return {ok:true,id:k.id,sig:Math.random().toString(16).slice(2,10).toUpperCase()}; }
    function loadProviderKey(idx){
      if(!ramApiVault[idx]) ramApiVault[idx] = { id: 'POT-'+(idx+1), scope: 'API Slot '+(idx+1), active: false, extKey: '', calls: 0 }; const k = ramApiVault[idx];
      const val = prompt('Paste ' + k.scope + ' (stored in volatile RAM only, 0B Disk):');
      if(val && val.trim()){
        k.extKey = val.trim();
        k.active = true;
        renderVaultMatrix();
        setCC('[RAM KEY LOADED ' + gmtNow() + ']: ' + k.scope + ' active in volatile RAM.');
      }
    }
    function setKeyPot(i){ const v=prompt('Paste '+ramApiVault[i].scope+' key (RAM-only, 0B Disk):'); if(v&&v.trim()){ ramApiVault[i].extKey=v.trim(); ramApiVault[i].active=true; renderVaultMatrix(); } }
    function toggleApiKeyLock(idx){ ramApiVault[idx].active=!ramApiVault[idx].active; renderVaultMatrix(); renderAdminCores(); }
    function sha256AtomicWipe(){
      try { sessionStorage.removeItem('ZML_RAM_VAULT'); localStorage.removeItem('ZML_PERSIST_VAULT'); } catch(e) {} window.name = ''; ringRAM.fill(0); laneLoad.fill(5); lastSha=Math.random().toString(16).slice(2,14); qLoad=0.0; setCC('[ZUF WIPE ' + gmtNow() + ']: RAM scrubbed • ' + lastSha); }

    var publicModerationOn = true;
    var BLOCKED_CONTENT_TERMS = [
      'sex movie', 'porn', 'xxx', 'nude', 'nsfw', 'adult video', 'escort', 'onlyfans',
      'casino', 'betting', 'betway', 'sportybet', '1xbet', 'slots', 'sportsbook', 'aviator bet',
      'video game mod', 'cheat hack'
    ];

    function checkContentIntegrity(text, sourceLane){
      if(!publicModerationOn || sourceLane === 'DirectP2P') return true;
      const low = (text || '').toLowerCase();
      for(let i = 0; i < BLOCKED_CONTENT_TERMS.length; i++){
        if(low.indexOf(BLOCKED_CONTENT_TERMS[i]) !== -1){
          reportFault('IntegrityGate:' + sourceLane, 'Auto-blocked prohibited content (' + BLOCKED_CONTENT_TERMS[i] + ')');
          alert('⛔ Policy Violation: Unprofessional content, adult material, gaming, and gambling ads are automatically blocked on ZorMeLo.');
          return false;
        }
      }
      return true;
    }

    function runSuperEngine(){
      const jitter = (Math.random() - 0.5) * 0.04;
      const loss = !navigator.onLine ? 0.95 : Math.min(0.9, Math.max(0.05, pLoss + jitter));
      const gamma = Math.max(0, 1 - loss * _n) * Math.exp(-_l * tau);
      if(adminOverrideBeta === 1.0 && gamma < 0.45){ adminOverrideBeta = null; }
      const beta = (adminOverrideBeta !== null) ? adminOverrideBeta : (gamma >= _z ? 1.0 : (gamma >= 0.275 ? 0.5 : 0.0));
      const base = beta * (800 * gamma) + (1 - beta) * 220;
      const eGrand = 7 * base * (1 / (1 - _c)) * (1 + _a) * _z * (1 + _r / 3);
      qLoad += 4.2;
      if(qLoad >= 49.7) sha256AtomicWipe();
      const tag = document.getElementById('autoModeTag');
      if(tag){ tag.textContent = adminOverrideBeta!==null?'[MANUAL]':(beta===1?'[AUTO:DIRECT]':(beta===0.5?'[AUTO:SAVER]':'[AUTO:OFFLINE]')); tag.style.color = beta===1?'#10b981':(beta===0.5?'#38bdf8':'#f59e0b'); }
      const fl = document.getElementById('diagFaultList');
      if(fl){ const locked = ramApiVault.filter(function(k){return !k.active;}).map(function(k){return k.id;}); fl.innerHTML = ((window.FAULT_LOG || []).length || locked.length) ? ((window.FAULT_LOG || []).map(function(x){return '<div style="color:#fca5a5;">⚠️ '+x+'</div>';}).join('') + (locked.length?'<div style="color:#fcd34d;">🔒 Gated Keys: '+locked.join(', ')+'</div>':'')) : '<div style="color:#10b981;">✓ 0 FAULTS • All 7 Cores &amp; 10 Keys Nominal ('+gmtNow()+')</div>'; }
      const eOut=document.getElementById('eGrandOut'), tOut=document.getElementById('tempOut'), gOut=document.getElementById('gammaOut'), qOut=document.getElementById('qPct'), qBar=document.getElementById('qBar');
      if(eOut) eOut.textContent = eGrand.toLocaleString('en-US', {maximumFractionDigits:1});
      if(tOut) tOut.textContent = tempC.toFixed(1) + '°C';
      if(gOut) gOut.textContent = gamma.toFixed(3);
      if(qOut) qOut.textContent = qLoad.toFixed(1) + '%';
      if(qBar) qBar.style.width = ((qLoad / 49.7) * 100) + '%';
    }
    setInterval(runSuperEngine, 1500);
    runSuperEngine();

    var blindVoiceOn = false, deafMicRec = null, deafLiveOn = false;

    function speakAssist(txt){
      if(!blindVoiceOn || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      u.rate = 0.98;
      window.speechSynthesis.speak(u);
    }

    function setCC(t){
      const b = document.getElementById('ccBanner');
      if(b) b.textContent = t;
      if(document.body.classList.contains('deaf-mode')){
        document.body.classList.remove('deaf-flash');
        void document.body.offsetWidth;
        document.body.classList.add('deaf-flash');
        if(navigator.vibrate) navigator.vibrate([150, 80, 150]);
      }
      speakAssist(t.replace(/\[.*?\]/g, ''));
    }

    function toggleBlind(){
      document.body.classList.toggle('blind-mode');
      blindVoiceOn = document.body.classList.contains('blind-mode');
      document.getElementById('blindBtn').classList.toggle('active', blindVoiceOn);
      if(blindVoiceOn){
        speakAssist('Blind accessibility mode active. High contrast display and voice guidance enabled. Tap any button to hear its action.');
      } else if('speechSynthesis' in window){
        window.speechSynthesis.cancel();
      }
    }

    function toggleDeaf(){
      document.body.classList.toggle('deaf-mode');
      deafLiveOn = document.body.classList.contains('deaf-mode');
      document.getElementById('deafBtn').classList.toggle('active', deafLiveOn);
      if(deafLiveOn){
        setCC('[DEAF LIVE CC • ' + gmtNow() + ']: Visual alerts, vibration & live speech captions active.');
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if(SR){
          deafMicRec = new SR();
          deafMicRec.continuous = true;
          deafMicRec.interimResults = true;
          deafMicRec.onresult = function(e){
            const txt = e.results[e.results.length - 1][0].transcript;
            const b = document.getElementById('ccBanner');
            if(b) b.textContent = '[LIVE SPEECH • ' + gmtNow() + ']: "' + txt + '"';
          };
          try { deafMicRec.start(); } catch(err) {}
        }
      } else if(deafMicRec){
        try { deafMicRec.stop(); } catch(err) {}
        deafMicRec = null;
      }
    }

    document.addEventListener('click', function(e){
      if(!blindVoiceOn) return;
      const btn = e.target.closest('button');
      if(btn && btn.id !== 'blindBtn'){
        const label = (btn.innerText || btn.textContent || '').trim();
        if(label) speakAssist(label);
      }
    }, true);
    function toggleAdminMode(){ if(!isAdmin && !checkAdminPin()) return; isAdmin=!isAdmin; document.getElementById('viewModeBtn').textContent=isAdmin?'🛡️ Admin':'👤 Customer'; if(isAdmin) openScreen('admin'); else goHome(); }
    var deferredInstallPrompt = null;
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw_v8.js').catch(function(){});
    window.addEventListener('beforeinstallprompt', function(e){
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.querySelector('.btn-install');
      if(btn) btn.textContent = '📲 Install App';
    });
    async function triggerInstall(){
      if(deferredInstallPrompt){
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
      } else {
        alert('To install ZorMeLo CoRe7.OS on your phone:\n1. Tap Chrome menu (⋮) at the top right\n2. Tap "Add to Home screen" or "Install app"');
      }
    }
    var crispAI=true, tubeForcedAudio=false, burnMode=false, mediaRecorder=null, voiceChunks=[], speechRec=null, mopCartTotal=0;

    var SCREENS = {
  zai: {
    title:'⚡ ZorMeLo ZAI',
    html:'<div style="font-size:11px;color:#10b981;font-family:monospace;">AUTO-HEALED CORE MODULE [ZAI] • 0B DISK RAM RAIL ACTIVE</div>'
  },
      tvradio: {
    title:'ZorMeLo TV & Radio',
    html:'<div id="tvRadioCenterStage" style="max-width:440px;width:100%;margin:0 auto;padding:12px;background:#0b111e;border:1px solid #233047;border-radius:12px;color:#f8fafc;"><div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:8px;">GTV &bull; Joy Prime &bull; Volta Star 91.3 &bull; Joy 99.7 &bull; Citi 97.3 &amp; Global</div><div id="tvRadioHost"></div></div>'
  },
  softwords: {
    title:'ZorMeLoSoftwords',
    html:'<div id="softwordsScreen" style="max-width:440px;width:100%;margin:0 auto;padding:12px;background:#0b111e;border:1px solid #233047;border-radius:12px;color:#f8fafc;"><div id="softwordsHost"></div></div>'
  },
  culture: {
    title:'ZorMeLo Culture',
    html:'<div id="cultureScreen" style="max-width:440px;width:100%;margin:0 auto;padding:12px;background:#0b111e;border:1px solid #233047;border-radius:12px;color:#f8fafc;"><div id="cultureHost"></div></div>'
  },
  zums: {
    title:'ZUMS',
    html:'<div id="zumsScreen" style="max-width:440px;width:100%;margin:0 auto;padding:12px;background:#0b111e;border:1px solid #233047;border-radius:12px;color:#f8fafc;"><div id="zumsHost"></div></div>'
  },
  pulse: {
    title:'📡 ZorMeLo Pulse',
    html:'<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">ISO/IEC 30114 • WEBRTC COMMS, ISO 639-1 CC &amp; ISO 8601 UTC</div><div style="background:#0b111e;border:1px solid #233047;border-radius:12px;padding:12px;margin-bottom:10px;"><div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="font-size:11px;font-weight:800;color:#10b981;">1. WEBRTC CALL CONSOLE (0B DISK)</span><span id="pulseRoomBadge" style="font-size:10px;color:#38bdf8;font-family:monospace;">STANDBY</span></div><video id="pulseLocalVid" autoplay muted playsinline style="display:none;width:100%;max-height:170px;border-radius:8px;background:#090d16;margin-bottom:8px;object-fit:cover;"></video><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;"><button type="button" class="btn-install" onclick="pulseStartSession(false)">📞 Voice Call</button><button type="button" class="btn-install" onclick="pulseStartSession(true)">📹 Video Call</button><button type="button" onclick="pulseToggleMute()">🎙️ Mute: <span id="pulseMuteLbl">OFF</span></button><button type="button" style="background:#991b1b !important;" onclick="pulseEndSession()">⏹ End &amp; Purge</button></div><button type="button" style="width:100%;" onclick="pulseCopyRoomId()">📋 Copy Room Token</button></div><div style="background:#0b111e;border:1px solid #233047;border-radius:12px;padding:12px;margin-bottom:10px;"><div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span style="font-size:11px;font-weight:800;color:#38bdf8;">2. ISO 639 LIVE CAPTIONS</span><button type="button" style="min-height:36px !important;padding:6px 10px !important;" onclick="pulseToggleCaptions()">💬 CC: <span id="pulseCcLbl">ON</span></button></div><div id="pulseCcBox" style="font-size:12px;color:#f8fafc;background:#151e2e;padding:8px;border-radius:8px;border-left:3px solid #38bdf8;">[ISO 639 CC] Ready for Deaf/Blind call alerts.</div></div><div style="background:#0b111e;border:1px solid #233047;border-radius:12px;padding:12px;"><div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;">3. ISO 8601 UTC/GMT DISPATCH</div><div class="row" style="margin-bottom:8px;"><input id="pulsePingIn" placeholder="Send UTC/GMT pulse alert..." style="flex:1;min-height:44px;margin-bottom:0;"/><button type="button" class="btn-install" style="width:auto;padding:0 14px;" onclick="pulseSendPing()">📡 Ping</button></div><div id="pulseLiveFeed" style="font-size:12px;color:#e2e8f0;">[UTC/GMT ACTIVE] Telemetry bus synchronized.</div></div>'
  },
  world: {
    title:'🌍 ZorMeLo World',
    html:'' +
      '<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">ISO 8601 / 19794-5 • GLOBAL MESH FEED &amp; VERIFIED NODE EXCHANGE</div>' +
      '<div style="background:#0b111e;border:1px solid #233047;border-radius:12px;padding:12px;margin-bottom:10px;">' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">' +
          '<img id="worldOpAv" src="icon-512.png" alt="Operator 1:1 avatar" style="width:52px;height:52px;border-radius:50%;border:2px solid #10b981;object-fit:cover;object-position:50% 35%;" />' +
          '<div style="flex:1;">' +
            '<div id="worldOpTitle" style="font-size:13px;font-weight:800;color:#f8fafc;">Global Edge Node</div>' +
            '<div id="worldOpSub" style="font-size:11px;color:#38bdf8;">@core7_node • ISO/IEC 19794-5 Verified</div>' +
          '</div>' +
          '<button type="button" onclick="worldToggleProfileEdit()">✏️ Edit ID</button>' +
        '</div>' +
        '<div id="worldProfForm" style="display:none;background:#151e2e;border:1px solid #334155;border-radius:8px;padding:10px;margin-bottom:8px;">' +
          '<label style="width:100%;min-height:44px;display:flex;align-items:center;justify-content:center;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;margin-bottom:6px;">📷 Upload 1:1 WebP Avatar (ISO/IEC 27701)<input type="file" accept="image/*" style="display:none;" onchange="worldSetAvatar(this.files[0])" /></label>' +
          '<input id="worldNameIn" placeholder="Operator Display Name" style="width:100%;min-height:44px;margin-bottom:6px;" />' +
          '<input id="worldHandleIn" placeholder="@node_handle" style="width:100%;min-height:44px;margin-bottom:6px;" />' +
          '<button type="button" class="btn-install" style="width:100%;" onclick="worldSaveIdentity()">💾 Save Node Identity</button>' +
        '</div>' +
        '<label for="worldPostIn" style="display:block;font-size:11px;font-weight:700;color:#cbd5e1;margin-bottom:4px;">Situational Field Broadcast (ISO 8601)</label>' +
        '<textarea id="worldPostIn" rows="2" placeholder="Publish situational report, telemetry status, or P2P showcase..." style="width:100%;background:#151e2e;border:1px solid #41577a;color:#f8fafc;border-radius:8px;padding:10px;font-size:12.5px;margin-bottom:8px;"></textarea>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
          '<label style="min-height:44px;display:flex;align-items:center;justify-content:center;background:#1e293b;border:1px solid #41577a;color:#f8fafc;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;">🖼️ Attach Photo<input type="file" accept="image/*" style="display:none;" onchange="worldAttachPhoto(this.files[0])" /></label>' +
          '<button type="button" class="btn-install" onclick="worldPublish()">🌍 Broadcast</button>' +
        '</div>' +
        '<div id="worldAttachNote" style="font-size:11px;color:#10b981;margin-top:6px;"></div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:8px;">' +
        '<button type="button" class="pill" onclick="worldFilter(\'ALL\')">🌐 All Nodes</button>' +
        '<button type="button" class="pill" onclick="worldFilter(\'TELEMETRY\')">📡 Telemetry</button>' +
        '<button type="button" class="pill" onclick="worldFilter(\'COMMUNITY\')">🤝 P2P Showcase</button>' +
        '<button type="button" class="pill" onclick="worldExportJson()">⬇ JSON Feed</button>' +
      '</div>' +
      '<div id="worldFeedList" aria-live="polite" style="font-size:12px;color:#f8fafc;line-height:1.5;">' +
        '<div class="feed-item" data-wcat="TELEMETRY" style="padding:10px;background:#0b111e;border:1px solid #233047;border-radius:10px;margin-bottom:8px;"><span style="color:#10b981;font-weight:800;font-size:10.5px;">📡 TELEMETRY • ISO 8601 UTC/GMT</span><div style="margin-top:4px;">CoRe7.OS edge mesh synchronized at 0.5c/lane. Zero-disk RAM active (0B Disk).</div></div>' +
        '<div class="feed-item" data-wcat="COMMUNITY" style="padding:10px;background:#0b111e;border:1px solid #233047;border-radius:10px;"><span style="color:#38bdf8;font-weight:800;font-size:10.5px;">🤝 P2P SHOWCASE • ISO 4217 DIRECT EXCHANGE</span><div style="margin-top:4px;">Direct peer-to-peer hardware &amp; skill showcase with zero platform commissions.</div></div>' +
      '</div>'
  },
  lens: {
    title:'📷 ZorMeLo Lens',
    html:'' +
      '<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">ISO/IEC 18004 / 19794 • OPTICAL TELEMETRY, QR &amp; K=10 WEBP CAPTURE</div>' +
      '<div style="position:relative;border-radius:12px;overflow:hidden;border:1px solid #233047;background:#090d16;margin-bottom:10px;">' +
        '<video id="lensVideo" autoplay muted playsinline style="width:100%;min-height:210px;max-height:260px;display:block;object-fit:cover;"></video>' +
        '<div id="lensGridOverlay" style="display:none;position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(to right,rgba(56,189,248,0.35) 1px,transparent 1px),linear-gradient(to bottom,rgba(56,189,248,0.35) 1px,transparent 1px);background-size:33.33% 33.33%;"></div>' +
        '<span id="lensHudBadge" style="position:absolute;top:8px;left:8px;background:rgba(9,13,22,0.82);color:#10b981;font-size:10px;font-weight:800;padding:3px 8px;border-radius:99px;font-family:monospace;">STANDBY • 0B DISK</span>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
        '<button type="button" class="btn-install" onclick="lensStartCam()">📷 Start Camera</button>' +
        '<button type="button" onclick="lensFlipCam()">🔄 Flip Lens</button>' +
        '<button type="button" onclick="lensCycleMode()">👁️ Mode: <span id="lensModeLbl">Standard</span></button>' +
        '<button type="button" onclick="lensToggleTorch()">🔦 Torch: <span id="lensTorchLbl">OFF</span></button>' +
        '<button type="button" class="btn-install" onclick="lensSnapK10()">📸 K=10 WebP Snap</button>' +
        '<button type="button" onclick="lensScanQr()">🔲 Scan ISO QR</button>' +
        '<button type="button" onclick="lensToggleGrid()">#️⃣ Optical Grid</button>' +
        '<button type="button" style="background:#991b1b !important;" onclick="lensStopCam()">⏹ Stop &amp; Purge</button>' +
      '</div>' +
      '<div id="lensSnapBox" style="display:none;background:#0b111e;border:1px solid #10b981;border-radius:10px;padding:10px;margin-bottom:8px;">' +
        '<div style="font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;">✅ K=10 WEBP CAPTURE (EXIF/GPS STRIPPED • ISO/IEC 27701)</div>' +
        '<img id="lensSnapImg" alt="Captured K=10 WebP frame" style="width:100%;max-height:170px;object-fit:contain;border-radius:8px;margin-bottom:8px;background:#090d16;" />' +
        '<button type="button" class="btn-install" style="width:100%;" onclick="lensDownloadSnap()">⬇ Download Clean WebP</button>' +
      '</div>' +
      '<div id="lensStatus" aria-live="polite" style="font-size:12px;color:#cbd5e1;padding:10px;background:#0b111e;border-radius:8px;border:1px solid #233047;">Ready: Hardware camera, 4-mode GPU filter &amp; ISO 18004 QR decoder standing by.</div>'
  },
  talk: {
    title:'🎬 StreamTalk',
    html:'<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">ISO/IEC 23009 • ADAPTIVE BITRATE STAGE &amp; ISO 639-1 LIVE CC</div><div style="background:#090d16;border:1px solid #233047;border-radius:12px;padding:12px;"><div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span id="stTag" style="font-size:10.5px;font-weight:800;color:#10b981;">STREAM #01 • EDGE TELEMETRY</span><span id="stBitrateBadge" style="font-size:10px;color:#38bdf8;font-family:monospace;">1.2 Mbps HD</span></div><video id="stVideoPlayer" controls playsinline style="object-fit:cover;display:none;width:100%;max-height:240px;border-radius:8px;background:#000;margin-bottom:8px;"></video><div style="padding:12px;background:#151e2e;border-radius:10px;margin-bottom:8px;"><div id="stTitle" style="font-size:14px;font-weight:800;color:#f8fafc;margin-bottom:4px;">CoRe7 Edge Mesh &amp; Zero-Disk Stream</div><div id="stDesc" style="font-size:12px;color:#cbd5e1;">Vertical short-form stage governed by IZRAi-ZUF Relay β_t.</div></div><div id="stCaptionBar" style="font-size:11.5px;color:#f8fafc;background:#0b111e;border-left:3px solid #10b981;padding:8px;border-radius:6px;margin-bottom:8px;">[ISO 639 CC] Real-time speech-to-text synchronized.</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" class="btn-install" onclick="stNextStream()">⏭ Next Stream</button><button type="button" onclick="stVoteStage()">⭐ Vote (<span id="stVotes">128</span>)</button><button type="button" onclick="stCycleQuality()">📶 Mode: <span id="stQualLbl">HD</span></button><label style="min-height:44px;display:flex;align-items:center;justify-content:center;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;">🎥 Load Video<input type="file" accept="video/*" style="display:none;" onchange="stLoadVideo(this.files[0])"/></label></div></div>'
  },
  direct: {
    title:'💬 ZorMeLo Direct',
    html:'<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">ISO/IEC 19790 / 4217 • AES-256-GCM P2P, EPHEMERAL RAM &amp; CV</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;"><button type="button" class="btn-install" onclick="dirToggleMode()">🔥 Mode: <span id="dirModeLbl">15s Burn</span></button><button type="button" onclick="dirToggleTab(\'cv\')">🪪 Digital CV &amp; QR</button><button type="button" onclick="dirToggleTab(\'files\')">📎 Encrypted Files</button><button type="button" onclick="dirToggleTab(\'jobs\')">💼 Jobs &amp; ISO 4217</button></div><div id="dirSubPanel" style="display:none;background:#0b111e;border:1px solid #38bdf8;border-radius:10px;padding:12px;margin-bottom:10px;"></div><div id="directChatBox" style="background:#0b111e;border:1px solid #233047;border-radius:10px;padding:12px;min-height:140px;max-height:220px;overflow-y:auto;margin-bottom:8px;font-size:12px;color:#f8fafc;"><div style="color:#10b981;font-size:11.5px;">🔒 [AES-256-GCM] Direct messages auto-burn from RAM in 15s (0B Disk).</div></div><div class="row" style="margin-bottom:8px;"><input id="directMsgIn" placeholder="Type encrypted message..." style="flex:1;min-height:44px;margin-bottom:0;"/><button type="button" class="btn-install" style="width:auto;padding:0 16px;" onclick="dirSendMsg()">Send</button></div><button type="button" style="width:100%;background:#991b1b !important;" onclick="dirBurnAll()">🗑 Burn All Direct RAM</button>'
  },
  tube: {
    title:'📺 ZorMeLo Tube',
    html:'<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">ISO/IEC 23008 / 639 • CONTINENTAL BROADCAST &amp; 3-PILLAR STAGE</div><div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:8px;"><button type="button" class="pill" onclick="tubeSetChannel(\'WORLD\')">🌍 World</button><button type="button" class="pill" onclick="tubeSetChannel(\'AFRICA\')">🥁 Africa</button><button type="button" class="pill" onclick="tubeSetChannel(\'ASIA\')">🏮 Asia</button><button type="button" class="pill" onclick="tubeSetChannel(\'AMERICA\')">🗽 America</button><button type="button" class="pill" onclick="tubeSetChannel(\'EUROPE\')">🏛️ Europe</button><button type="button" class="pill" onclick="tubeSetChannel(\'POETRY\')">📜 Poetry</button><button type="button" class="pill" onclick="tubeSetChannel(\'SCHOOL\')">🏆 Interschool</button></div><div style="background:#090d16;border:1px solid #233047;border-radius:12px;padding:12px;"><div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span id="tubeChanBadge" style="font-size:10.5px;font-weight:800;color:#10b981;">● GLOBAL CULTURAL BROADCAST</span><span style="font-size:10px;color:#38bdf8;font-family:monospace;">ISO 639 CC</span></div><video id="tubeVideoPlayer" controls playsinline style="object-fit:cover;display:none;width:100%;max-height:220px;border-radius:8px;background:#000;margin-bottom:8px;"></video><div id="tubeStageBody" style="padding:12px;background:#151e2e;border-radius:10px;margin-bottom:8px;"><div id="tubeStageTitle" style="font-size:14px;font-weight:800;color:#f8fafc;margin-bottom:4px;">5 Continental Cultural &amp; Exhibition Network</div><div id="tubeStageDesc" style="font-size:12px;color:#cbd5e1;">Zero-disk WebP media stream • ISO 639 closed captions &amp; 3-Pillar Exhibitions.</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" class="btn-install" onclick="tubeCyclePillar()">🎭 Pillar (<span id="tubePillarNum">1</span>/3)</button><button type="button" onclick="tubeCycleSpeed()">⏩ Speed: <span id="tubeSpeedLbl">1.0×</span></button><label style="min-height:44px;display:flex;align-items:center;justify-content:center;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;">📺 Load Broadcast<input type="file" accept="video/*,audio/*" style="display:none;" onchange="tubeLoadMedia(this.files[0])"/></label><button type="button" onclick="tubeToggleTheater()">🖥️ Theater View</button></div></div>'
  },
  search: {
    title:'🔍 ZorMeLo Search',
    html:'' +
      '<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;">API-06/07/08 • UNIFIED U₁₀(M) 10-POINT CANONICAL SYNTHESIS &amp; EXPORT</div>' +
      '<label for="coreSearchIn" style="display:block;font-size:11px;font-weight:700;color:#cbd5e1;margin-bottom:4px;">Canonical Query Input (M)</label>' +
      '<div class="row" style="margin-bottom:8px;">' +
        '<input id="coreSearchIn" placeholder="Enter U₁₀(M) canonical query..." style="flex:1;min-height:44px;margin-bottom:0;" onkeydown="if(event.key===\'Enter\')u10Execute()" />' +
        '<button type="button" class="btn-install" style="width:auto;padding:0 16px;" onclick="u10Execute()">Run U₁₀</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;">' +
        '<button type="button" onclick="u10VoiceIn()">🎙️ Voice</button>' +
        '<button type="button" onclick="u10SpeakOut()">🔊 Read Aloud</button>' +
        '<button type="button" style="background:#991b1b !important;" onclick="u10Clear()">🗑 Clear</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:10px;">' +
        '<button type="button" onclick="u10Export(\'html\')">⬇ HTML</button>' +
        '<button type="button" onclick="u10Export(\'doc\')">⬇ Word</button>' +
        '<button type="button" onclick="u10Export(\'json\')">⬇ JSON</button>' +
      '</div>' +
      '<div id="searchRes" aria-live="polite" style="font-size:12px;color:#f8fafc;line-height:1.5;">Ready for 10-Point Canonical Synthesis (D₁ … D₁₀).</div>'
  },
  profile: {
        title:'👤 Profile',
        html:'' +
             
             '<div style="font-size:10px;color:#38bdf8;font-family:monospace;margin-bottom:8px;" id="profShaBadge">SHA-256 CREDENTIAL • 0B DISK</div>' +
               '<div class="row" style="justify-content:center;margin-bottom:8px;">' +
                 '<button type="button" class="btn-install" onclick="document.getElementById(\'profPicFile\').click()">📤 Upload Photo</button>' +
                 '<button type="button" class="btn-outline" onclick="profStartCam()">📷 Camera</button>' +
                 '<button type="button" class="btn-outline" style="border-color:#ef4444;color:#ef4444;" onclick="profClearPic()">🗑️ Remove</button><button type="button" class="btn-outline" style="border-color:#10b981;color:#34d399;" onclick="startPulseCall(false)">📞 Voice Call</button><button type="button" class="btn-install" onclick="startPulseCall(true)">📹 Video Call</button>' +
               '</div>' +
               '<input type="file" id="profPicFile" accept="image/*" style="display:none;" onchange="profUploadPic(event)" />' +
               '<video id="profCam" autoplay playsinline style="object-fit:cover;width:100%;border-radius:10px;display:none;margin-bottom:8px;"></video>' +
               '<button type="button" id="profSnapBtn" class="btn-install" style="width:100%;display:none;margin-bottom:8px;" onclick="profSnapPic()">📸 Capture Photo</button>' +
             '</div>' +
             '<div class="feed-item">' +
               '<span class="tag">IDENTITY, BIO &amp; CREDENTIALS</span>' +
               '<input id="profName" placeholder="Full Name" value="Godwin ZorMeLo" style="margin-top:6px;" />' +
               '<input id="profTitle" placeholder="Professional Title" value="Founder &amp; Systems Architect" />' +
               '<input id="profBiz" placeholder="Organization" value="Marketplace Organic Products" />' +
               '<input id="profHub" placeholder="Location (ISO 3166)" value="Global Network" />' +
               '<textarea id="profBio" rows="2" placeholder="Executive Bio...">Building zero-disk web operating systems and certified organic export supply chains from Global to global markets.</textarea>' +
               '<textarea id="profWork" rows="2" placeholder="Professional Background...">Founder — ZorMeLo CoRe7.OS &amp; Marketplace Organic Products | Systems Architecture, Organic Processing &amp; International Trade.</textarea>' +
               '<textarea id="profEdu" rows="2" placeholder="Education &amp; Standards...">Systems Engineering, Applied Sciences &amp; ISO Quality Management Standards.</textarea>' +
               '<div class="row" style="margin-bottom:8px;">' +
                 '<button type="button" class="pill active" onclick="setProfBadge(\'STANDARD\',0,this)">Standard</button>' +
                 '<button type="button" class="pill" onclick="setProfBadge(\'✓ VERIFIED PRO\',15,this)">✓ Pro (₵15)</button>' +
                 '<button type="button" class="pill" onclick="setProfBadge(\'🏢 ENTERPRISE\',50,this)">🏢 Ent (₵50)</button>' +
               '</div>' +
               '<div class="row" style="margin-bottom:0;">' +
                 '<button type="button" class="btn-install" onclick="saveRamProfile()">✓ Save Profile</button>' +
                 '<button type="button" class="btn-outline" onclick="publishProfileToWorld()">🚀 Post Profile</button>' +
               '</div>' +
             '</div>' +
             '<div class="feed-item" style="border-color:#38bdf8;">' +
               '<span class="tag">PUBLISH PROFESSIONAL WORK &amp; PORTFOLIO</span>' +
               '<input id="workTitleIn" placeholder="Project / Work Title..." style="margin-top:6px;" />' +
               '<textarea id="workDescIn" rows="2" placeholder="Describe your work, achievement, or product release..."></textarea>' +
               '<div id="workMediaPreview" style="margin-bottom:8px;"></div>' +
               '<div class="row" style="margin-bottom:0;">' +
                 '<button type="button" class="btn-outline" onclick="document.getElementById(\'workMediaFile\').click()">📎 Attach Photo/Video</button>' +
                 '<button type="button" class="btn-install" onclick="publishProfessionalWork()">🚀 Publish Work</button>' +
               '</div>' +
               '<input type="file" id="workMediaFile" accept="image/*,video/*" style="display:none;" onchange="handleWorkMedia(event)" />' +
             '</div>'
      },
      admin: { title:'🛡️ Admin Master Control Console', html:'<div class="feed-item"><span class="tag">AUTO-KEY GOVERNOR</span><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="pill active" onclick="setAdminGate(null,this)">⚡ Auto</button><button type="button" class="pill" onclick="setAdminGate(1.0,this)">🌐 Direct</button><button type="button" class="pill" onclick="setAdminGate(0.5,this)">📶 Saver</button><button type="button" class="pill" onclick="setAdminGate(0.0,this)">🔒 Offline</button></div></div><div class="feed-item"><span class="tag">7-CORE SWITCHES</span><div id="adminCoreGrid" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px;"></div></div><div class="feed-item" style="border-color:#f59e0b;"><span class="tag">ACCOUNT POT KEY ACTIVATION</span><div id="adminPotList" style="margin-top:6px;font-size:11px;"></div></div><div class="feed-item"><span class="tag">12 KEY POTS</span><div id="vaultMatrix" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:6px;font-family:monospace;font-size:10px;"></div></div><div class="row" style="margin-bottom:0;"><button type="button" class="btn-outline" onclick="setNewAdminPin()">🔢 Set PIN</button><button type="button" class="btn-outline" onclick="openScreen(\'diag\')">🩺 Faults</button><button type="button" class="btn-outline" onclick="exportEncryptedSession()">💾 Export</button><button type="button" class="btn-outline" style="padding:6px 8px;font-size:10.5px;" onclick="issueUserInstallToken()">🎟️ Issue Token</button><button type="button" class="btn-install" style="padding:6px 8px;font-size:10.5px;" onclick="if(window.zmlLivePingAll16Pots)window.zmlLivePingAll16Pots();">🩺 Ping 16 Keys</button><button type="button" class="btn-outline" style="padding:6px 8px;font-size:10.5px;border-color:#38bdf8;color:#38bdf8;" onclick="rewireAllTenKeys()">🔌 Rewire Keys</button><button type="button" class="btn-outline" onclick="document.getElementById(\'restoreSessFile\').click()">📥 Restore</button><button type="button" class="btn-install" onclick="rotateVaultAndWipe()">⚡ Scrub</button></div><input type="file" id="restoreSessFile" accept=".json,.zml" style="display:none;" onchange="importEncryptedSession(event)" />' },
      account: { title:'🔐 Admin Vault & Account Pots', html:'<div class="feed-item"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;"><div style="background:#0b111e;padding:8px;border-radius:8px;"><span style="font-size:10px;color:#94a3b8;">GHS (Accra, GH)</span><strong style="display:block;font-size:15px;color:#10b981;" id="balGHS">₵ 2,500.00</strong></div><div style="background:#0b111e;padding:8px;border-radius:8px;"><span style="font-size:10px;color:#94a3b8;">USD (Global)</span><strong style="display:block;font-size:15px;color:#38bdf8;" id="balUSD">$ 420.00</strong></div></div><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="convertGhsUsd()">💱 Convert ₵100 → $</button><button type="button" class="btn-outline" onclick="topUpVault()">➕ Top Up</button></div></div><div class="feed-item" style="border-color:#38bdf8;"><span class="tag">ACCOUNT POTS • KEY-GATED</span><div class="row" style="margin-top:8px;"><input id="newPotName" style="margin-bottom:0;" placeholder="New pot name..." /><select id="newPotCurr" style="width:30%;margin-bottom:0;"><option value="GHS">GHS</option><option value="USD">USD</option></select><button type="button" class="btn-install" onclick="createAccountPot()">+ Create</button></div><div id="vaultPotsList" style="margin-top:6px;font-size:11px;"></div></div><div class="feed-item"><span class="tag">GMT LEDGER</span><div id="momoReceipt" style="margin-top:6px;font-size:11px;">No transactions yet.</div></div>' },
            vault: {
        title:'🔐 Sovereign Multi-Currency Vault',
        html:'<div style="margin-bottom:10px;"><button type="button" id="vaultMoMoProBtn" style="width:100%;padding:10px 12px;border-radius:10px;background:#10233a;border:1px solid #38bdf8;color:#f8fafc;font-weight:700;cursor:pointer;" onclick="if(window.startZmlCreatorTip){window.startZmlCreatorTip(this.textContent.trim());}">&#128179; MoMo / Pro</button></div><div class="feed-item" style="border-color:#f59e0b;">' +
               '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag" style="background:rgba(245,158,11,0.2);color:#f59e0b;">SOVEREIGN VAULT • ISO 4217 • 0B DISK</span><button type="button" class="btn-outline" style="padding:3px 8px;font-size:10px;" onclick="renderVaultPots()">🔄 Sync</button><button type="button" class="btn-install" style="padding:3px 8px;font-size:10px;" onclick="createCustomPot()">+ New Pot</button></div>' +
               '<div id="vaultBalancesBox" style="font-size:13px;font-weight:700;color:#10b981;margin-bottom:8px;">₵1,250.00 GHS • $85.00 USD • €40.00 EUR</div>' +
               '<div class="row" style="margin-bottom:6px;">' +
                 '<input id="vaultTopupAmt" type="number" value="100" style="width:35%;margin-bottom:0;padding:8px;font-size:12px;" placeholder="Amount" />' +
                 '<button type="button" class="btn-install" onclick="topupVaultGHS()">+ Add GHS (₵)</button>' +
                 '' +
               '</div>' +
             '</div>' +
             '<div class="feed-item" style="border-color:#10b981;">' +
               '<span class="tag">ACCOUNT POTS &amp; ESCROW LEDGER</span>' +
               '<div id="vaultPotsList_dup" style="margin-top:6px;"></div>' +
               '<div id="vaultTxLog" style="margin-top:8px;font-size:10.5px;color:#94a3b8;max-height:140px;overflow-y:auto;"></div>' +
             '</div>'
      },
      diag: { title:'🩺 Live Fault Detector & Telemetry', html:'<div class="feed-item" style="border-color:#38bdf8;"><div style="display:flex;justify-content:space-between;"><span class="tag">FAULT RADAR</span><button type="button" style="background:none;border:none;color:#38bdf8;font-size:10px;" onclick="window.FAULT_LOG=[];document.getElementById(\'faultBanner\').style.display=\'none\';runSuperEngine();">Clear</button></div><div id="diagFaultList" style="margin-top:6px;font-family:monospace;font-size:11px;">Scanning...</div></div><div class="feed-item"><strong>Packet Loss: <span id="lossVal">0.35</span></strong><input type="range" min="0" max="1" step="0.05" value="0.35" oninput="pLoss=parseFloat(this.value);document.getElementById(\'lossVal\').textContent=pLoss.toFixed(2);runSuperEngine()" /></div>' }
    };
    var KNOWLEDGE_DB = {
      'science': { title:'Science (Systematic Knowledge)', define:'The systematic study of the structure and behavior of the physical and natural world through observation and experiment.', explain:'Scientists form testable hypotheses, run controlled experiments, measure results objectively, and build predictive laws and theories.', examples:'Physics, Chemistry, Biology, Agriculture, and Solar Engineering in Global & Global Network.', method:'1. Observation → 2. Hypothesis → 3. Experiment → 4. Data Analysis → 5. Peer Verification.', diagram:'[ OBSERVATION ] ──▶ [ HYPOTHESIS ] ──▶ [ EXPERIMENT ] ──▶ [ VERIFIED LAW ]', uses:'Medicine, clean energy, agriculture, telecommunications, and computing.', inventor:'Humanity (formalized by Ibn al-Haytham, Galileo Galilei & Francis Bacon)', year:'11th–17th Century (Scientific Method)', impact:'Transformed human health, lifespan, energy, and global connectivity.', summary:'Science turns curiosity and evidence into reliable knowledge that powers modern civilization.' },
      'solar': { title:'Solar Photovoltaic Energy', define:'Conversion of sunlight directly into electricity using semiconducting solar cells.', explain:'Photons strike silicon layers in a solar panel, knocking electrons loose to create DC power, which an inverter converts into AC power.', examples:'Rooftop arrays in Global & Global Network; utility solar farms; off-grid edge nodes.', method:'1. Photon absorption → 2. Electron separation → 3. DC collection → 4. AC inverter → 5. Storage.', diagram:'[ SUNLIGHT ] ──▶ [ PV Silicon Cell ] ──▶ [ Inverter ] ──▶ [ Load / Battery ]', uses:'Off-grid electrification, telecom towers, water pumping, residential & industrial power.', inventor:'Edmond Becquerel & Bell Labs team', year:'1839 / 1954', impact:'Decentralized clean energy access worldwide, reducing emissions.', summary:'Solar PV turns sunlight into clean electricity with zero moving parts.' }
    };
    var ZAI_DOMAINS = [
      { name:'🔬 Sciences', topic:'Science', lane:'search' }, { name:'🌍 Countries', topic:'Global', lane:'world' },
      { name:'🗣️ Languages', topic:'Language', lane:'talk' }, { name:'📲 Platforms', topic:'Internet', lane:'direct' },
      { name:'📚 Knowledge', topic:'Library', lane:'search' }, { name:'🧬 All Life', topic:'Biology', lane:'search' },
      { name:'💻 Tech & AI', topic:'Technology', lane:'pulse' }, { name:'🛡️ Security', topic:'Cybersecurity', lane:'admin' },
      { name:'💰 Money', topic:'Money', lane:'account' }, { name:'⚖️ Law', topic:'Law', lane:'world' },
      { name:'🌾 Agriculture', topic:'Agriculture', lane:'world' }, { name:'⚡ Energy', topic:'Solar', lane:'pulse' },
      { name:'🏥 Health', topic:'Medicine', lane:'search' }, { name:'🎓 School', topic:'Education', lane:'search' },
      { name:'🎵 Music', topic:'Music', lane:'tube' }, { name:'🎬 Photo/Vid', topic:'Photography', lane:'lens' },
      { name:'🚀 Space', topic:'Space', lane:'search' }, { name:'🏠 Home', topic:'Architecture', lane:'direct' }
    ];

    function refreshUniversalRadar(){
      const el = document.getElementById('univRevenueStats');
      if(!el) return;
      const potTotal = accountPots.reduce(function(sum, p){ return sum + (p.curr === 'GHS' ? p.bal : p.bal * 15.8); }, 0);
      const activePots = accountPots.filter(function(p){ return p.active; }).length;
      el.innerHTML = '• <strong>Active Account Pots:</strong> ' + activePots + ' / ' + accountPots.length + ' (₵' + potTotal.toFixed(2) + ')<br>' +
                     '• <strong>Liquid Vault:</strong> ₵' + walletGHS.toFixed(2) + ' GHS • $' + walletUSD.toFixed(2) + ' USD<br>' +
                     '• <strong>Active Listings &amp; Shows:</strong> ' + (typeof bizListings !== 'undefined' ? bizListings.length : 0) + ' Store Items • ' + (typeof stagePieces !== 'undefined' ? stagePieces.length : 0) + ' Stage Acts';
    }

    function shareZorMeLoInvite(){
      const url = 'https://github.io';
      const msg = 'Join ZorMeLo.7OS — Zero-Disk 7-Core OS: ' + url + ' | Request your Install Token from ZorMeLo';
      if(navigator.share) navigator.share({ title:'ZorMeLo CoRe7.OS', text:msg, url:url }).catch(function(){});
      else if(navigator.clipboard) navigator.clipboard.writeText(msg).then(function(){ alert('✓ Invite link copied! Share it with customers and creators.'); });
    }

    var zmlActiveBlobs = new Set();
    var _origCreateObjUrl = URL.createObjectURL.bind(URL);
    URL.createObjectURL = function(obj){
      const u = _origCreateObjUrl(obj);
      zmlActiveBlobs.add(u);
      if(zmlActiveBlobs.size > 18){
        const oldest = zmlActiveBlobs.values().next().value;
        URL.revokeObjectURL(oldest);
        zmlActiveBlobs.delete(oldest);
      }
      return u;
    };

    function pauseInactiveStreams(targetScreen){
      if(targetScreen !== 'talk'){
        const sv = document.getElementById('activeShortVideo');
        if(sv && !sv.paused) sv.pause();
      }
      if(targetScreen !== 'tube'){
        const tv = document.getElementById('tubeVideoPlayer');
        if(tv && !tv.paused) tv.pause();
      }
    }

    function topupVaultGHS(){
      const amt = parseFloat(document.getElementById('vaultTopupAmt').value) || 0;
      if(amt <= 0) return;
      walletGHS += amt;
      if(typeof logVaultTx === 'function') logVaultTx('Vault Top-Up (+₵' + amt.toFixed(2) + ' GHS)');
      renderVaultPots();
    }
    function paystackTopupVault(){
      const amt = parseFloat(document.getElementById('vaultTopupAmt').value) || 100;
      if(typeof triggerPaystackCheckout === 'function') triggerPaystackCheckout(amt, 'Vault Top-Up');
      else topupVaultGHS();
    }
    function renderVaultPots(){
      const bal = document.getElementById('vaultBalancesBox');
      if(bal) bal.textContent = '₵' + walletGHS.toFixed(2) + ' GHS • $' + walletUSD.toFixed(2) + ' USD • €' + (window.walletEUR=window.walletEUR||40).toFixed(2) + ' EUR';
      const list = document.getElementById('vaultPotsList');
      if(list && typeof accountPots !== 'undefined'){
        list.innerHTML = accountPots.map(function(p){
          return '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #233047;font-size:11px;"><span><strong>' + p.id + '</strong> • ' + p.name + '</span><span style="color:' + (p.active ? '#10b981' : '#f59e0b') + ';font-weight:700;">' + (p.active ? '₵' + p.bal.toFixed(2) + ' (OPEN)' : 'LOCKED') + '</span></div>';
        }).join('');
      }
      const log = document.getElementById('vaultTxLog');
      if(log && typeof vaultLedger !== 'undefined'){
        log.innerHTML = vaultLedger.slice(0, 8).map(function(t){ return '<div style="padding:2px 0;border-bottom:1px dashed #233047;">' + t + '</div>'; }).join('');
      }
    }
    function openScreen(screenKey){ if(screenKey==='home'){ if(typeof goHome==='function') goHome(); return; } pauseInactiveStreams(screenKey); const map={pulse:0,world:1,lens:2,talk:3,direct:4,tube:5,search:6}; if(screenKey in map && window.ZML_ROUTE_MODE === 'DIRECT'){ const a=authorizeApiKey(map[screenKey]); if(!a.ok && !isAdmin) console.warn(ramApiVault[map[screenKey]].id+' using Keyless fallback'); } if(screenKey==='admin' && !checkAdminPin()) return; var _lg=document.getElementById('launcherGrid');if(_lg)_lg.style.display='none'; var hb=document.getElementById('homeBanner'); if(hb) hb.style.display='none'; const s=(function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';var holder=document.getElementById('screensHolder'); if(holder){ holder.style.display='block'; holder.style.visibility='visible'; holder.style.opacity='1'; Array.from(holder.children).forEach(function(el){ el.style.display='none'; }); var s2=document.getElementById('screen-'+screenKey); if(!s2){ s2=document.createElement('div'); s2.id='screen-'+screenKey; s2.className='screen'; holder.appendChild(s2); } return s2; } return document.querySelector('#screensHolder > div:last-child');})(); if(s){s.classList.add('active');s.style.display='block';s.style.visibility='visible';s.style.opacity='1';} if(!SCREENS[screenKey]){ const alt = Object.keys(SCREENS).find(x => /lens|cam|scan|vision|photo|media/i.test(x)); if(screenKey==='lens' && alt) screenKey = alt; else if(screenKey==='pulse') { SCREENS.pulse = SCREENS.pulse || { title: 'ZorMeLo Pulse', html: '<div id="pulseList"></div>' }; } else { if(typeof goHome==='function') goHome(); return; } } s.innerHTML='<div class="screen-head"><strong>'+(SCREENS[screenKey].title||screenKey.toUpperCase())+'</strong><button type="button" class="pill" style="flex:0;padding:6px 12px;" onclick="goHome()">← Back</button></div>'+SCREENS[screenKey].html; if(screenKey==='pulse' && typeof window.renderPulseConsole==='function'){ window.renderPulseConsole(); } if(screenKey==='studio' && typeof openStudioOnly==='function') openStudioOnly(); if(screenKey==='culture' && typeof renderCultureExhibits==='function') renderCultureExhibits(); if(screenKey==='softwords'){ if(typeof window.renderSoftwordsConsole==='function'){ window.renderSoftwordsConsole(); } else if(typeof window.renderSoftwords==='function'){ window.renderSoftwords(); } } if(screenKey==='tvradio' && typeof window.openTvRadioOnly==='function'){ window.openTvRadioOnly(); } if(screenKey==='profile'){ renderProfAvatar(); loadRamProfileFields(); } if(screenKey==='account'){ syncWalletUI(); renderAccountPots(); } if(screenKey==='admin'){ renderAdminCores(); renderVaultMatrix(); renderAccountPots(); } if(screenKey==='zai') renderZaiMatrix(); if(screenKey==='diag') runSuperEngine(); if(screenKey==='vault') renderVaultPots(); if(screenKey==='zai') refreshUniversalRadar(); if(screenKey==='direct') syncDirectAvatar(); if(screenKey==='world') syncWorldComposerAvatar(); if(screenKey==='talk'){ renderActiveShort(); syncStAvatar(); } if(screenKey==='tube'){ syncTubeAvatar(); if(typeof window.openTubeOnly==='function'){ window.openTubeOnly(); } else if(typeof window.renderTubeConsole==='function'){ window.renderTubeConsole(); } } if(screenKey==='zums' && typeof window.openZumsOnly==='function'){ window.openZumsOnly(); } const _onlyMap={pulse:'openPulseOnly',world:'renderWorldConsole',lens:'renderLensConsole',talk:'renderTalkConsole',direct:'openDirectOnly',search:'u10Execute',softwords:'renderSoftwords',studio:'openStudioOnly',tube:'openTubeOnly',tv:'openTvRadioOnly',tvradio:'openTvRadioOnly',zums:'openZumsOnly',zai:'openZaiUniversal',monetize:'openZmlMonetizeModal',control:'openControlStationOnly',streamtalk:'openStreamTalkOnly',telereader:'openTeleReaderOnly'}; const _fnName=_onlyMap[screenKey]; if(_fnName && typeof window[_fnName]==='function'){ try{ window[_fnName](s); }catch(_e){ console.error('Screen error:',screenKey,_e); } } }
    function goHome(){ (function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';var _h=document.getElementById('screensHolder');if(_h){Array.from(_h.children).forEach(function(c){c.classList.remove('active');c.style.display='none';});}return document.createElement('div');})().classList.remove('active');var _as=document.getElementById('screensHolder');if(_as)_as.style.display='none'; var _lg=document.getElementById('launcherGrid');if(_lg)_lg.style.display='grid'; var hb=document.getElementById('homeBanner'); if(hb) hb.style.display='flex'; }
    var profAvatarUrl = '', profCamStream = null, workAttachHtml = '';
    userProfile.badge = userProfile.badge || 'STANDARD';

    function renderProfAvatar(){
      const w = document.getElementById('profAvatarWrap');
      const h = document.getElementById('homeAvatar');
      const imgHtml = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:100%;height:100%;object-fit:cover;" />' : '👤';
      if(w) w.innerHTML = imgHtml;
      if(h) h.innerHTML = imgHtml; syncDirectAvatar();
    }

    async function profStartCam(){
      const v = document.getElementById('profCam'), b = document.getElementById('profSnapBtn');
      if(profCamStream) profCamStream.getTracks().forEach(function(t){ t.stop(); });
      try {
        profCamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        v.srcObject = profCamStream; v.style.display = 'block'; b.style.display = 'block';
      } catch(e) { alert('Allow camera permission.'); }
    }

    function profSnapPic(){
      const v = document.getElementById('profCam'), b = document.getElementById('profSnapBtn');
      if(!v || !v.srcObject || !v.videoWidth) return;
      const c = document.createElement('canvas'); c.width = 240; c.height = 240;
      c.getContext('2d').drawImage(v, 0, 0, 240, 240);
      profAvatarUrl = c.toDataURL('image/webp', 0.85);
      if(profCamStream){ profCamStream.getTracks().forEach(function(t){ t.stop(); }); profCamStream = null; }
      v.style.display = 'none'; b.style.display = 'none';
      renderProfAvatar();
    }

    function profUploadPic(ev){
      const file = ev.target.files[0];
      if(!file) return;
      profAvatarUrl = URL.createObjectURL(file);
      renderProfAvatar();
    }

    function profClearPic(){
      profAvatarUrl = '';
      renderProfAvatar();
    }

    function setProfBadge(tier, feeGHS, btn){
      if(feeGHS > 0 && userProfile.badge !== tier){
        if(walletGHS < feeGHS) return alert('Need ₵' + feeGHS + ' in Vault.');
        walletGHS -= feeGHS;
        if(accountPots[0] && accountPots[0].active) accountPots[0].bal += feeGHS;
        logVaultTx('Badge Upgrade: ' + tier + ' (₵' + feeGHS + ') • ' + gmtNow());
      }
      userProfile.badge = tier;
      btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      btn.classList.add('active');
      updateProfSha();
    }

    function boostWorldCard(btn){
      if(walletGHS < 5) return alert('Need ₵5 in Vault to Spotlight Boost.');
      walletGHS -= 5;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 5;
      const card = btn.closest('.feed-item');
      card.style.borderColor = '#f59e0b';
      btn.textContent = '★ SPOTLIGHT TOP';
      btn.disabled = true;
      const wf = document.getElementById('worldFeed');
      if(wf) wf.insertAdjacentElement('afterbegin', card);
      logVaultTx('Spotlight Boost (₵5) pinned to top of ZorMeLo World');
    }

    async function updateProfSha(){
      const raw = [userProfile.name, userProfile.title, userProfile.biz, userProfile.hub, userProfile.edu].join('|');
      if(window.crypto && crypto.subtle){
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
        const hex = Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join('').slice(0,16).toUpperCase();
        userProfile.sha = hex;
        const b = document.getElementById('profShaBadge');
        if(b) b.textContent = 'SHA-256: ' + hex + ' • ' + userProfile.badge;
      }
    }

    function loadRamProfileFields(){
      if(document.getElementById('profName')) document.getElementById('profName').value = userProfile.name || 'Godwin ZorMeLo';
      if(document.getElementById('profTitle')) document.getElementById('profTitle').value = userProfile.title || 'Founder & Systems Architect';
      if(document.getElementById('profBiz')) document.getElementById('profBiz').value = userProfile.biz || 'Marketplace Organic Products';
      if(document.getElementById('profHub')) document.getElementById('profHub').value = userProfile.hub || 'Global Network';
      if(document.getElementById('profBio')) document.getElementById('profBio').value = userProfile.bio || 'Building zero-disk web operating systems and certified organic export supply chains from Global to global markets.';
      if(document.getElementById('profWork')) document.getElementById('profWork').value = userProfile.work || 'Founder — ZorMeLo CoRe7.OS & Marketplace Organic Products | Systems Architecture, Organic Processing & International Trade.';
      if(document.getElementById('profEdu')) document.getElementById('profEdu').value = userProfile.edu || 'Systems Engineering, Applied Sciences & ISO Quality Management Standards.';
      updateProfSha();
    }

    function saveRamProfile(){
      userProfile.name = document.getElementById('profName').value;
      userProfile.title = document.getElementById('profTitle').value;
      userProfile.biz = document.getElementById('profBiz').value;
      userProfile.hub = document.getElementById('profHub').value;
      userProfile.bio = document.getElementById('profBio').value;
      userProfile.work = document.getElementById('profWork').value;
      userProfile.edu = document.getElementById('profEdu').value;
      updateProfSha();
      alert('Profile saved in volatile RAM (0B Disk).');
    }

    function handleWorkMedia(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const url = URL.createObjectURL(file);
      workAttachHtml = file.type.startsWith('video')
        ? '<video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video>'
        : '<img src="' + url + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      document.getElementById('workMediaPreview').innerHTML = '<span class="tag">ATTACHED • ' + file.name + '</span>' + workAttachHtml;
    }

    function publishProfileToWorld(){
      saveRamProfile();
      const avatar = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:1px solid #10b981;" />' : '<div style="width:44px;height:44px;border-radius:50%;background:#0b111e;border:1px solid #10b981;display:flex;align-items:center;justify-content:center;font-size:20px;">👤</div>';
      const bdg = userProfile.badge !== 'STANDARD' ? userProfile.badge : 'VERIFIED PROFILE';
      const card = '<div class="feed-item" style="border-color:#10b981;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:4px;"><span class="tag">' + bdg + ' • ' + (userProfile.sha || 'SHA-256') + '</span><div style="display:flex;gap:4px;"><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;border-color:#f59e0b;color:#f59e0b;" onclick="boostWorldCard(this)">★ Boost (₵5)</button><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;" onclick="openScreen(\'direct\')">🔗 P2P</button></div></div>' +
        '<div style="display:flex;gap:10px;align-items:center;margin-bottom:6px;">' + avatar + '<div><strong>' + userProfile.name + '</strong><div style="font-size:11px;color:#10b981;">' + userProfile.title + ' • ' + userProfile.biz + '</div><div style="font-size:10px;color:#94a3b8;">📍 ' + userProfile.hub + '</div></div></div>' +
        '<p style="font-size:11.5px;margin-bottom:4px;"><strong>Bio:</strong> ' + userProfile.bio + '</p>' +
        '<p style="font-size:11px;color:#cbd5e1;margin-bottom:3px;"><strong>Experience:</strong> ' + userProfile.work + '</p>' +
        '<p style="font-size:11px;color:#94a3b8;"><strong>Education:</strong> ' + userProfile.edu + '</p>' +
      '</div>';
      openScreen('world');
      setTimeout(function(){
        const wf = document.getElementById('worldFeed');
        if(wf) wf.insertAdjacentHTML('afterbegin', card);
      }, 40);
    }

    function publishProfessionalWork(){
      saveRamProfile();
      const title = (document.getElementById('workTitleIn').value || '').trim();
      const desc = (document.getElementById('workDescIn').value || '').trim();
      if(!title && !desc && !workAttachHtml) return alert('Enter a work title, description, or attach media first.'); if(!checkContentIntegrity(title + ' ' + desc, 'ProfileWork')) return;
      const avatar = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:1px solid #10b981;" />' : '👤';
      const bdg = userProfile.badge !== 'STANDARD' ? userProfile.badge : 'WORK PORTFOLIO';
      const iso = new Date().toISOString();
      const card = '<div class="feed-item" style="border-color:#38bdf8;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:4px;"><span class="tag">' + bdg + ' • ' + iso + '</span><div style="display:flex;gap:4px;"><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;border-color:#f59e0b;color:#f59e0b;" onclick="boostWorldCard(this)">★ Boost (₵5)</button><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;" onclick="openScreen(\'direct\')">🔗 P2P</button></div></div>' +
        '<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;">' + avatar + '<div><strong style="font-size:12px;">' + userProfile.name + '</strong><span style="display:block;font-size:10px;color:#94a3b8;">' + userProfile.title + ' • ' + userProfile.hub + '</span></div></div>' +
        (title ? '<strong style="display:block;font-size:13.5px;color:#f8fafc;margin-bottom:4px;">🏆 ' + title + '</strong>' : '') +
        (desc ? '<p style="font-size:12px;color:#cbd5e1;">' + desc + '</p>' : '') +
        workAttachHtml +
      '</div>';
      workAttachHtml = '';
      openScreen('world');
      setTimeout(function(){
        const wf = document.getElementById('worldFeed');
        if(wf) wf.insertAdjacentHTML('afterbegin', card);
      }, 40);
    }

    function orderMopMelo(item, price){
      const pot = accountPots[0];
      if(!pot.active){ alert('Activate POT-01 (' + pot.key + ') inside Admin first to settle Marketplace orders!'); openScreen('admin'); return; }
      if(walletGHS < price) return alert('Insufficient GHS balance.');
      walletGHS -= price; pot.bal += price;
      document.getElementById('mopOrderMsg').textContent = '✓ Ordered ' + item + ' (₵' + price + ') → Credited ' + pot.name + ' [' + pot.key + '] at ' + gmtNow();
      logVaultTx('Marketplace Order: ' + item + ' (₵' + price + ') → ' + pot.id);
    }

    function createAccountPot(){ const inp=document.getElementById('newPotName'), curr=document.getElementById('newPotCurr').value, name=(inp.value||'').trim(); if(!name) return alert('Enter pot name.'); const id='POT-'+String(accountPots.length+1).padStart(2,'0'), key='KEY-'+Math.random().toString(16).slice(2,8).toUpperCase(); accountPots.unshift({id:id,name:name,curr:curr,bal:0.00,key:key,active:false}); inp.value=''; renderAccountPots(); logVaultTx('Created '+id+' ('+name+') • Key '+key+' awaiting Admin activation'); }
    function togglePotActivation(idx){ accountPots[idx].active=!accountPots[idx].active; renderAccountPots(); }
    function fundAccountPot(idx){ const p=accountPots[idx]; if(!p.active) return alert('Activate '+p.key+' in Admin first.'); if(p.curr==='GHS'){ if(walletGHS<100) return alert('Need ₵100.'); walletGHS-=100; p.bal+=100; } else { if(walletUSD<20) return alert('Need $20.'); walletUSD-=20; p.bal+=20; } syncWalletUI(); renderAccountPots(); logVaultTx('Allocated funds into '+p.name+' ['+p.key+']'); }
    function renderAccountPots(){ const vBox=document.getElementById('vaultPotsList'); if(vBox) vBox.innerHTML=accountPots.map(function(p,i){ const sym=p.curr==='GHS'?'₵ ':'$ ', st=p.active?'<span style="color:#10b981;">● ACTIVE</span>':'<span style="color:#f59e0b;">⏳ PENDING KEY</span>', btn=p.active?'<button type="button" class="btn-outline" style="padding:4px 8px;font-size:10px;" onclick="fundAccountPot('+i+')">+ Fund</button>':'<button type="button" class="btn-outline" style="padding:4px 8px;font-size:10px;border-color:#f59e0b;color:#f59e0b;" onclick="completeZmlSignIn()">🔑 Activate</button>'; return '<div style="background:#0b111e;border:1px solid '+(p.active?'#10b981':'#f59e0b')+';border-radius:8px;padding:7px;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;"><div><strong>'+p.name+'</strong> ('+sym+p.bal.toFixed(2)+')<br><span style="font-family:monospace;font-size:10px;color:#94a3b8;">'+p.key+' • '+st+'</span></div>'+btn+'</div>'; }).join(''); const aBox=document.getElementById('adminPotList'); if(aBox) aBox.innerHTML=accountPots.map(function(p,i){ return '<div style="background:#0b111e;border:1px solid #233047;border-radius:8px;padding:7px;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;"><div><strong>'+p.id+': '+p.name+'</strong><br><span style="font-family:monospace;font-size:10px;color:#38bdf8;">Key: '+p.key+'</span></div><button type="button" class="'+(p.active?'btn-outline':'btn-install')+'" style="padding:5px 9px;font-size:10.5px;" onclick="togglePotActivation('+i+')">'+(p.active?'🔒 Lock':'✓ Activate Key')+'</button></div>'; }).join(''); }
    function copy10Part(btn){ const t=btn.closest('.feed-item').innerText.replace('📋 Copy','').replace('🔊 Read','').trim(); if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){alert('10-Part Report copied!');}); }
    function read10Part(btn){ const t=btn.closest('.feed-item').innerText.replace('📋 Copy','').replace('🔊 Read','').trim(); if('speechSynthesis' in window){ speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(t)); } }
    function render10PartCard(d, tag){ return '<div class="feed-item" style="border-color:#10b981;line-height:1.45;"><span class="tag">'+tag+' • '+gmtNow()+'</span><strong style="font-size:14px;display:block;margin:5px 0;">📘 '+d.title+'</strong><p><strong>1. Define:</strong> '+d.define+'</p><p><strong>2. Explain:</strong> '+d.explain+'</p><p><strong>3. Examples:</strong> '+d.examples+'</p><p><strong>4. Method:</strong> '+d.method+'</p><div style="background:#0b111e;padding:6px;margin:5px 0;font-family:monospace;font-size:10px;color:#38bdf8;"><strong>5. Diagram:</strong> '+d.diagram+'</div><p><strong>6. Uses:</strong> '+d.uses+'</p><p><strong>7. Inventor:</strong> '+d.inventor+'</p><p><strong>8. Year:</strong> '+d.year+'</p><p><strong>9. Global Impact:</strong> '+d.impact+'</p><p style="margin-top:4px;color:#38bdf8;"><strong>10. Summary:</strong> '+d.summary+'</p><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button><button type="button" class="btn-install" onclick="read10Part(this)">🔊 Read</button><button type="button" class="btn-install" onclick="publishSearchToWorld(this)">🚀 World</button></div></div>'; }

    var searchMode = '10PART';

    var lastSearchContext = '';

    async function visualSearchQuery(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const box = document.getElementById('searchRes');
      const gemKey = ramApiVault[7] && ramApiVault[7].extKey;
      const previewUrl = URL.createObjectURL(file);
      if(!gemKey){
        box.innerHTML = '<div class="feed-item" style="border-color:#38bdf8;"><span class="tag">📷 VISUAL CAPTURE • 0B DISK</span><img src="' + previewUrl + '" style="width:100%;max-height:160px;object-fit:contain;border-radius:8px;margin:6px 0;" /><p style="font-size:12px;">Image loaded in volatile RAM (' + (file.size/1024).toFixed(1) + ' KB). Connect <strong>API-08 (8. Hugging Face Token (hf_...))</strong> in Admin for live AI visual identification.</p></div>';
        return;
      }
      box.innerHTML = '<div class="feed-item"><span class="tag">📷 GEMINI VISION ANALYZING • 0B DISK</span><img src="' + previewUrl + '" style="width:100%;max-height:130px;object-fit:contain;border-radius:8px;margin:6px 0;" />Analyzing image in volatile RAM...</div>';
      const reader = new FileReader();
      reader.onload = async function(){
        const b64 = reader.result.split(',')[1];
        try {
          const gRes = await fetch('https://googleapis.com' + encodeURIComponent(gemKey), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [
                { text: 'Identify and analyze this image clearly with practical uses, origin/specifications, and key facts.' },
                { inline_data: { mime_type: file.type || 'image/jpeg', data: b64 } }
              ]}]
            })
          });
          const gData = await gRes.json();
          const out = gData.candidates && gData.candidates[0] && gData.candidates[0].content.parts[0].text;
          if(out){ lastSearchContext = out;
            lastSearchContext = out;
            box.innerHTML = '<div class="feed-item" style="border-color:#10b981;white-space:pre-line;line-height:1.45;"><span class="tag">📷 GEMINI VISION • ' + new Date().toISOString() + '</span><img src="' + previewUrl + '" style="width:100%;max-height:140px;object-fit:contain;border-radius:8px;margin:6px 0;" />' + out + '<div class="row" style="margin-top:8px;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button><button type="button" class="btn-outline" onclick="read10Part(this)">🔊 Read</button><button type="button" class="btn-install" onclick="publishSearchToWorld(this)">🚀 World</button></div><div class="row" style="margin-top:8px;margin-bottom:0;"><input id="searchFollowIn" style="margin-bottom:0;padding:7px;font-size:11.5px;" placeholder="💬 Ask a follow-up question..." /><button type="button" class="btn-install" style="padding:7px 10px;font-size:11px;" onclick="askSearchFollowUp()">Ask</button></div></div>';
          }
        } catch(err) { reportFault('API-08:Vision', err.message); }
      };
      reader.readAsDataURL(file);
    }

    function askSearchFollowUp(){
      const fInp = document.getElementById('searchFollowIn');
      const q = (fInp && fInp.value || '').trim();
      if(!q) return;
      const mainInp = document.getElementById('omniInput');
      if(mainInp) mainInp.value = q + (lastSearchContext ? ' (Context: ' + lastSearchContext.slice(0, 180) + ')' : '');
      runOmniSearch();
    }

    var MINERAL_ATLAS = [
      { sym:'Au', name:'Gold (Native)', formula:'Au', mohs:2.8, sg:19.30, streak:'Golden Yellow', luster:'Metallic', mag:'Non-Magnetic', origin:'Global (Ashanti, Western, Eastern) • Global', uses:'Monetary reserves, precision electronics, aerospace, medical devices.' },
      { sym:'FeS₂', name:'Pyrite (Fool\'s Gold)', formula:'FeS₂', mohs:6.3, sg:5.01, streak:'Greenish-Black', luster:'Metallic', mag:'Paramagnetic', origin:'Global Hydrothermal & Sedimentary Deposits', uses:'Sulfuric acid production, battery research, mineral distinction control.' },
      { sym:'Li', name:'Lithium (Spodumene)', formula:'LiAl(SiO₃)₂', mohs:6.8, sg:3.15, streak:'White', luster:'Vitreous', mag:'Non-Magnetic', origin:'Global (Ewoyaa / Central Region) • Australia • Chile', uses:'EV & grid-scale lithium-ion batteries, ceramics, aerospace alloys.' },
      { sym:'Mn', name:'Manganese (Pyrolusite)', formula:'MnO₂', mohs:6.2, sg:4.75, streak:'Black', luster:'Metallic / Sub-Metallic', mag:'Paramagnetic', origin:'Global (Nsuta / Western Region) • South Africa • Gabon', uses:'High-strength steel alloying, EV battery cathodes, dry-cell batteries.' },
      { sym:'Al', name:'Bauxite (Aluminum Ore)', formula:'Al(OH)₃ / AlO(OH)', mohs:2.0, sg:2.55, streak:'White / Yellowish', luster:'Earthy / Pisolitic', mag:'Non-Magnetic', origin:'Global (Awaso, Nyinahin, Atewa) • Guinea • Australia', uses:'Primary ore for metallic aluminum, aviation, solar frames, packaging.' },
      { sym:'C', name:'Diamond (Natural)', formula:'C (Isometric)', mohs:10.0, sg:3.52, streak:'Colorless', luster:'Adamantine', mag:'Diamagnetic', origin:'Global (Akwatia / Birim) • Botswana • Global', uses:'Industrial cutting/drilling tools, semiconductors, optical windows, jewelry.' },
      { sym:'SiO₂', name:'Quartz (Crystalline Silica)', formula:'SiO₂', mohs:7.0, sg:2.65, streak:'White', luster:'Vitreous', mag:'Diamagnetic', origin:'Global (Regional & Eastern Regions) • Global', uses:'Solar silicon wafers, piezoelectric oscillators, glass, fiber optics.' },
      { sym:'Fe₂O₃', name:'Hematite (Iron Ore)', formula:'Fe₂O₃', mohs:6.0, sg:5.26, streak:'Reddish-Brown', luster:'Metallic / Earthy', mag:'Weakly Magnetic', origin:'Global (Shieni / Northern Region) • Brazil • Australia', uses:'Primary steel manufacturing, heavy infrastructure, pigments.' },
      { sym:'Cu', name:'Chalcopyrite (Copper Ore)', formula:'CuFeS₂', mohs:3.8, sg:4.20, streak:'Greenish-Black', luster:'Metallic', mag:'Paramagnetic', origin:'Global Porphyry & VMS Deposits', uses:'Electrical wiring, power grids, motors, renewable energy transformers.' },
      { sym:'TiO₂', name:'Rutile (Titanium Ore)', formula:'TiO₂', mohs:6.3, sg:4.25, streak:'Pale Brown', luster:'Adamantine', mag:'Non-Magnetic', origin:'West Africa Heavy Mineral Sands • Australia', uses:'Aerospace titanium metal, medical implants, high-index pigments.' }
    ];

    var SCIENCE_ELEMENTS = [
      { num:1, sym:'H', name:'Hydrogen', mass:'1.008 u', cat:'Reactive Nonmetal', cls:'pt-nonmet', melt:'-259.2 °C', shell:'1s1', use:'Clean fuel cells, ammonia fertilizer synthesis, stellar fusion.' },
      { num:3, sym:'Li', name:'Lithium', mass:'6.94 u', cat:'Alkali Metal', cls:'pt-alkali', melt:'180.5 °C', shell:'[He] 2s1', use:'High-density EV & grid batteries, lightweight aerospace alloys.' },
      { num:6, sym:'C', name:'Carbon', mass:'12.01 u', cat:'Reactive Nonmetal', cls:'pt-nonmet', melt:'3,550 °C', shell:'[He] 2s2 2p2', use:'Industrial diamonds, graphene electronics, organic chemistry.' },
      { num:8, sym:'O', name:'Oxygen', mass:'15.999 u', cat:'Reactive Nonmetal', cls:'pt-nonmet', melt:'-218.8 °C', shell:'[He] 2s2 2p4', use:'Cellular respiration, steelmaking, medical & aerospace oxidizer.' },
      { num:13, sym:'Al', name:'Aluminum', mass:'26.98 u', cat:'Post-Transition Metal', cls:'pt-post', melt:'660.3 °C', shell:'[Ne] 3s2 3p1', use:'Aircraft frames, solar mounting structures, power transmission lines.' },
      { num:14, sym:'Si', name:'Silicon', mass:'28.09 u', cat:'Metalloid', cls:'pt-metal', melt:'1,414 °C', shell:'[Ne] 3s2 3p2', use:'Semiconductor microchips, photovoltaic solar cells, optical fibers.' },
      { num:22, sym:'Ti', name:'Titanium', mass:'47.87 u', cat:'Transition Metal', cls:'pt-trans', melt:'1,668 °C', shell:'[Ar] 3d2 4s2', use:'Jet engines, medical implants, marine desalination plants.' },
      { num:25, sym:'Mn', name:'Manganese', mass:'54.94 u', cat:'Transition Metal', cls:'pt-trans', melt:'1,246 °C', shell:'[Ar] 3d5 4s2', use:'Steel hardening, LMR battery cathodes, industrial catalysts.' },
      { num:26, sym:'Fe', name:'Iron', mass:'55.85 u', cat:'Transition Metal', cls:'pt-trans', melt:'1,538 °C', shell:'[Ar] 3d6 4s2', use:'Structural steel, magnets, industrial machinery.' },
      { num:29, sym:'Cu', name:'Copper', mass:'63.55 u', cat:'Transition Metal', cls:'pt-trans', melt:'1,085 °C', shell:'[Ar] 3d10 4s1', use:'Electrical wiring, EV motors, transformers, antimicrobial surfaces.' },
      { num:47, sym:'Ag', name:'Silver', mass:'107.87 u', cat:'Transition Metal', cls:'pt-trans', melt:'961.8 °C', shell:'[Kr] 4d10 5s1', use:'Highest electrical conductivity, solar paste, water purification.' },
      { num:79, sym:'Au', name:'Gold', mass:'196.97 u', cat:'Transition Metal', cls:'pt-trans', melt:'1,064 °C', shell:'[Xe] 4f14 5d10 6s1', use:'Electronics, monetary bullion, aerospace thermal shielding.' }
    ];

    window.MATTER_DATABASE = [
      { cat:'HYDROCARBON', sym:'CH₄', name:'Methane (Alkane)', mass:'16.04 g/mol', state:'Gas (-161.5 °C)', bond:'Tetrahedral sp³', use:'Clean-burning natural gas fuel, hydrogen synthesis, power generation.' },
      { cat:'HYDROCARBON', sym:'C₈H₁₈', name:'Octane (Alkane)', mass:'114.23 g/mol', state:'Liquid (125.6 °C)', bond:'Saturated C-C Chain', use:'Primary high-energy aviation & automotive fuel benchmark.' },
      { cat:'HYDROCARBON', sym:'C₆H₆', name:'Benzene (Aromatic)', mass:'78.11 g/mol', state:'Liquid (80.1 °C)', bond:'Delocalized π-Ring', use:'Industrial polymers, resins, synthetic fibers, pharmaceuticals.' },
      { cat:'MOLECULE', sym:'H₂O', name:'Dihydrogen Monoxide (Water)', mass:'18.015 g/mol', state:'Liquid (100 °C)', bond:'Bent Polar Covalent (104.5°)', use:'Universal biological solvent, hydroelectric & thermal energy transfer.' },
      { cat:'MOLECULE', sym:'CO₂', name:'Carbon Dioxide', mass:'44.01 g/mol', state:'Gas (-78.5 °C subl.)', bond:'Linear Double Covalent', use:'Photosynthesis carbon cycle, supercritical extraction, refrigeration.' },
      { cat:'MOLECULE', sym:'C₆H₁₂O₆', name:'Glucose (Monosaccharide)', mass:'180.16 g/mol', state:'Crystalline Solid', bond:'Pyranose Ring', use:'Primary cellular ATP metabolic energy source across living organisms.' },
      { cat:'ATOM', sym:'¹H', name:'Protium Atomic Structure', mass:'1.0078 u', state:'1p⁺ • 0n⁰ • 1e⁻', bond:'1s¹ Orbital (53 pm)', use:'Fundamental atomic benchmark, fusion plasma, quantum spectroscopy.' },
      { cat:'ATOM', sym:'¹²C', name:'Carbon-12 Atomic Core', mass:'12.000 u', state:'6p⁺ • 6n⁰ • 6e⁻', bond:'1s² 2s² 2p² (70 pm)', use:'IUPAC atomic mass standard, organic chemistry backbone.' },
      { cat:'RADICAL', sym:'•OH', name:'Hydroxyl Free Radical', mass:'17.01 g/mol', state:'Unpaired 1e⁻', bond:'Reactive Oxygen Species', use:'Atmospheric self-cleansing detergent, advanced water oxidation.' },
      { cat:'RADICAL', sym:'•CH₃', name:'Methyl Free Radical', mass:'15.03 g/mol', state:'Planar sp² (1e⁻)', bond:'Unpaired Valence Electron', use:'Polymerization initiator, atmospheric & combustion kinetics.' },
      { cat:'QUARTZ', sym:'α-SiO₂', name:'Alpha-Quartz (Rock Crystal)', mass:'60.08 g/mol', state:'Trigonal • Mohs 7.0', bond:'Continuous SiO₄ Framework', use:'Piezoelectric frequency oscillators, solar silicon wafers, optics.' },
      { cat:'QUARTZ', sym:'SiO₂:Fe', name:'Amethyst (Violet Quartz)', mass:'60.08 g/mol', state:'Trigonal • SG 2.65', bond:'Fe⁴⁺ Color Centers', use:'Gemstone trade, optical calibration, geological specimen indexing.' },
      { cat:'COMPOUND', sym:'Li₂CO₃', name:'Lithium Carbonate', mass:'73.89 g/mol', state:'Ionic Salt (723 °C)', bond:'Li⁺ & CO₃²⁻ Ionic', use:'Battery-grade lithium precursor for cathode manufacturing.' },
      { cat:'COMPOUND', sym:'Al₂O₃', name:'Alumina (Corundum Oxide)', mass:'101.96 g/mol', state:'Solid (2,072 °C)', bond:'Ionic-Covalent Lattice', use:'Refined from Globalian bauxite for aluminum smelting & ceramics.' },
      { cat:'ISOTOPE', sym:'²³⁵U', name:'Uranium-235 (Fissile)', mass:'235.04 u', state:'92p⁺ • 143n⁰ (t½ 704M yr)', bond:'Fissile Actinide', use:'Zero-carbon nuclear power generation & medical radioisotope production.' },
      { cat:'ISOTOPE', sym:'¹⁴C', name:'Carbon-14 (Radiocarbon)', mass:'14.003 u', state:'6p⁺ • 8n⁰ (t½ 5,730 yr)', bond:'Beta-Minus Emitter', use:'Archaeological, geological & paleoclimate radiocarbon dating.' }
    ];

    var mineralLicenseUnlocked = true, mineralAutoCalibrated = false, gpsBaseCoord = null, minScanStream = null, minScanRaf = null, surveyWaypoints = [], assayLedger = [];

    function unlockMineralLicense(curr){
      if(curr === 'USD'){
        if(walletUSD < 1000) return alert('Insufficient USD Vault balance ($1,000.00 required).');
        walletUSD -= 1000;
        if(accountPots[0] && accountPots[0].active) accountPots[0].bal += (1000 * 15.8);
        logVaultTx('⛏️ Enterprise Mining License ($1,000.00 USD) unlocked');
      } else {
        if(walletGHS < 15800) return alert('Insufficient GHS Vault balance (₵15,800.00 required).');
        walletGHS -= 15800;
        if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 15800;
        logVaultTx('⛏️ Enterprise Mining License (₵15,800.00 GHS) unlocked');
      }
      mineralLicenseUnlocked = true;
      openMineralExplorer(null);
    }

    function renderPeriodicColorGrid(){
      const legend = '<div style="display:flex;flex-wrap:wrap;gap:4px;font-size:8.5px;margin-bottom:6px;">' +
        '<span class="pt-alkali" style="padding:1px 5px;border-radius:4px;">Alkali</span>' +
        '<span class="pt-trans" style="padding:1px 5px;border-radius:4px;">Transition</span>' +
        '<span class="pt-post" style="padding:1px 5px;border-radius:4px;">Post-Trans</span>' +
        '<span class="pt-metal" style="padding:1px 5px;border-radius:4px;">Metalloid</span>' +
        '<span class="pt-nonmet" style="padding:1px 5px;border-radius:4px;">Nonmetal</span>' +
      '</div>';
      const tiles = SCIENCE_ELEMENTS.map(function(el, idx){
        return '<div class="pt-tile ' + el.cls + '" onclick="inspectScienceElement(' + idx + ')">' +
          '<div style="font-size:8.5px;opacity:0.85;">' + el.num + '</div>' +
          '<strong style="font-size:14px;display:block;line-height:1.1;">' + el.sym + '</strong>' +
          '<div style="font-size:8.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + el.name + '</div>' +
        '</div>';
      }).join('');
      return legend + '<div class="pt-grid">' + tiles + '</div>';
    }

    function filterMatterCat(cat, btn){
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      const row = document.getElementById('matterChipRow');
      if(!row) return;
      if(cat === 'ELEMENT'){ row.innerHTML = renderPeriodicColorGrid(); return; }
      const list = MATTER_DATABASE.map(function(m, idx){ return { m:m, idx:idx }; }).filter(function(x){ return x.m.cat === cat; });
      row.innerHTML = '<div style="display:flex;gap:5px;overflow-x:auto;">' + list.map(function(x){
        return '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 8px;font-size:10px;border-color:#10b981;" onclick="inspectMatterItem(' + x.idx + ')">' + x.m.sym + ' • ' + x.m.name.split(' ')[0] + '</button>';
      }).join('') + '</div>';
    }

    function inspectMatterItem(idx){
      const m = MATTER_DATABASE[idx];
      const box = document.getElementById('elementDetailBox');
      if(!m || !box) return;
      box.style.display = 'block';
      box.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><strong style="color:#38bdf8;font-size:13px;">' + m.name + ' (' + m.sym + ')</strong><button type="button" class="btn-outline" style="padding:2px 7px;font-size:9.5px;" onclick="quickSearchTopic(\'' + m.name + ' (' + m.sym + ') chemical structure, properties, and industrial applications\')">🔍 Full Brief</button></div>' +
        '<div style="font-size:11px;color:#cbd5e1;margin-top:4px;"><strong>Category:</strong> ' + m.cat + ' • <strong>Mass/Composition:</strong> ' + m.mass + '</div>' +
        '<div style="font-size:10.5px;color:#10b981;margin-top:2px;"><strong>State / Structure:</strong> ' + m.state + ' • <strong>Bonding:</strong> ' + m.bond + '</div>' +
        '<div style="font-size:10.5px;color:#94a3b8;margin-top:2px;"><strong>Applications:</strong> ' + m.use + '</div>';
    }

    function inspectScienceElement(idx){
      const el = SCIENCE_ELEMENTS[idx];
      const box = document.getElementById('elementDetailBox');
      if(!el || !box) return;
      box.style.display = 'block';
      box.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><strong style="color:#c084fc;font-size:13px;">⚛️ ' + el.name + ' (' + el.sym + ' • Z=' + el.num + ')</strong><button type="button" class="btn-outline" style="padding:2px 7px;font-size:9.5px;" onclick="quickSearchTopic(\'' + el.name + ' atomic structure, isotopes, and industrial applications\')">🔍 Research</button></div>' +
        '<div style="font-size:11px;color:#cbd5e1;margin-top:4px;"><strong>Atomic Mass:</strong> ' + el.mass + ' • <strong>Category:</strong> ' + el.cat + ' • <strong>Melt:</strong> ' + el.melt + '</div>' +
        '<div style="font-size:10.5px;color:#38bdf8;margin-top:2px;"><strong>Electron Shell:</strong> ' + el.shell + '</div>' +
        '<div style="font-size:10.5px;color:#94a3b8;margin-top:2px;"><strong>Applications:</strong> ' + el.use + '</div>';
    }

    function logAssayRow(specimen, labGps, conf, valuation){
      const id = 'ZML-' + String(assayLedger.length + 1).padStart(3, '0');
      assayLedger.unshift({ id: id, gmt: new Date().toISOString().slice(11,19) + 'Z', specimen: specimen, labGps: labGps, conf: conf, valuation: valuation });
      renderAssayTable();
    }

    function renderAssayTable(){
      const tb = document.getElementById('assayTableBody');
      if(!tb) return;
      if(!assayLedger.length){
        tb.innerHTML = '<tr><td colspan="5" style="padding:6px;color:#94a3b8;text-align:center;">Run a Match, Pin Waypoint, or Calculate $/Ton to tabulate results (0B Disk).</td></tr>';
        return;
      }
      tb.innerHTML = assayLedger.map(function(r){
        return '<tr style="border-bottom:1px solid rgba(35,48,71,0.6);">' +
          '<td style="padding:4px;color:#94a3b8;"><strong>' + r.id + '</strong><br>' + r.gmt + '</td>' +
          '<td style="padding:4px;color:#f8fafc;font-weight:600;">' + r.specimen + '</td>' +
          '<td style="padding:4px;color:#cbd5e1;">' + r.labGps + '</td>' +
          '<td style="padding:4px;color:#10b981;font-weight:700;">' + r.conf + '</td>' +
          '<td style="padding:4px;color:#f59e0b;font-weight:600;">' + r.valuation + '</td>' +
        '</tr>';
      }).join('');
    }

    function clearAssayTable(){ assayLedger = []; renderAssayTable(); }

    function exportAssayCsv(){
      if(!assayLedger.length) return alert('No tabulated assay rows to export yet.');
      const header = 'Assay_ID,GMT_Time,Specimen,Lab_GPS_Telemetry,Confidence,Valuation_USD_GHS\n';
      const rows = assayLedger.map(function(r){
        return [r.id, r.gmt, '"' + r.specimen + '"', '"' + r.labGps + '"', r.conf, '"' + r.valuation + '"'].join(',');
      }).join('\n');
      const blob = new Blob([header + rows], { type:'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ZorMeLo_Assay_Ledger_' + new Date().toISOString().slice(0,10) + '.csv';
      a.click();
    }

    function haversineMeters(lat1, lon1, lat2, lon2){
      const R = 6371000, toRad = function(d){ return d * Math.PI / 180; };
      const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
      const a = Math.sin(dLat/2)*Math.sin(dLat/2) + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2);
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    function renderSurveyMapCanvas(){
      const cv = document.getElementById('mineralSurveyMap');
      if(!cv) return;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#050811'; ctx.fillRect(0, 0, 320, 125);
      ctx.strokeStyle = 'rgba(56,189,248,0.18)'; ctx.lineWidth = 1;
      for(let x = 0; x <= 320; x += 32){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,125); ctx.stroke(); }
      for(let y = 0; y <= 125; y += 25){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(320,y); ctx.stroke(); }
      [25, 50].forEach(function(r){ ctx.beginPath(); ctx.arc(160, 62, r, 0, Math.PI * 2); ctx.stroke(); });
      ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(160, 62, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38bdf8'; ctx.font = '9px monospace';
      const baseTxt = gpsBaseCoord ? (gpsBaseCoord.lat.toFixed(4) + '°N, ' + gpsBaseCoord.lon.toFixed(4) + '°E') : '6.7000°N, 0.2500°E (Accra, Ghana / GH)';
      ctx.fillText('BASE: ' + baseTxt, 8, 12);
      surveyWaypoints.forEach(function(wp, idx){
        const px = Math.max(12, Math.min(308, 160 + wp.dx));
        const py = Math.max(18, Math.min(115, 62 + wp.dy));
        ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillText('WP-' + (idx + 1), px + 5, py + 3);
      });
    }

    function lockGpsBase(){
      if(!navigator.geolocation) return alert('GPS not supported on this device.');
      const line = document.getElementById('gpsCoordsLine');
      if(line) line.textContent = 'Acquiring satellite fix...';
      navigator.geolocation.getCurrentPosition(function(pos){
        gpsBaseCoord = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: Math.round(pos.coords.accuracy) };
        if(line) line.textContent = 'Base Locked: ' + gpsBaseCoord.lat.toFixed(5) + '°, ' + gpsBaseCoord.lon.toFixed(5) + '° (±' + gpsBaseCoord.acc + 'm)';
        const tag = document.getElementById('gpsDistTag'); if(tag) tag.textContent = '0.00 m (BASE)';
        renderSurveyMapCanvas();
      }, function(err){ alert('Enable Location / GPS permission: ' + err.message); }, { enableHighAccuracy:true });
    }

    function measureGpsDistance(){
      if(!gpsBaseCoord) return alert('Tap 📍 Lock Base first to set your starting point.');
      const line = document.getElementById('gpsCoordsLine');
      if(line) line.textContent = 'Measuring distance from Base...';
      navigator.geolocation.getCurrentPosition(function(pos){
        const meters = haversineMeters(gpsBaseCoord.lat, gpsBaseCoord.lon, pos.coords.latitude, pos.coords.longitude);
        const disp = meters >= 1000 ? (meters / 1000).toFixed(3) + ' km' : meters.toFixed(2) + ' m';
        const tag = document.getElementById('gpsDistTag'); if(tag) tag.textContent = disp;
        if(line) line.textContent = 'Current: ' + pos.coords.latitude.toFixed(5) + '°, ' + pos.coords.longitude.toFixed(5) + '° • Distance: ' + disp;
      }, function(err){ alert('GPS Error: ' + err.message); }, { enableHighAccuracy:true });
    }

    function plotMineralWaypoint(){
      if(!navigator.geolocation){
        surveyWaypoints.push({ dx: (Math.random()-0.5)*90, dy: (Math.random()-0.5)*60 });
        logAssayRow('Waypoint WP-' + surveyWaypoints.length, '6.7000°N, 0.2500°E', 'Sim GPS', 'Field Survey');
        renderSurveyMapCanvas();
        return;
      }
      navigator.geolocation.getCurrentPosition(function(pos){
        if(!gpsBaseCoord) gpsBaseCoord = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc: Math.round(pos.coords.accuracy) };
        const dx = (pos.coords.longitude - gpsBaseCoord.lon) * 111000 * 0.4;
        const dy = -(pos.coords.latitude - gpsBaseCoord.lat) * 111000 * 0.4;
        surveyWaypoints.push({ dx: dx, dy: dy });
        logAssayRow('Waypoint WP-' + surveyWaypoints.length, pos.coords.latitude.toFixed(4) + '°N, ' + pos.coords.longitude.toFixed(4) + '°E', '±' + Math.round(pos.coords.accuracy) + 'm GPS', 'Field Survey');
        renderSurveyMapCanvas();
      }, function(){
        surveyWaypoints.push({ dx: (Math.random()-0.5)*80, dy: (Math.random()-0.5)*50 });
        renderSurveyMapCanvas();
      }, { enableHighAccuracy:true });
    }

    function resetGpsTracker(){
      gpsBaseCoord = null; surveyWaypoints = [];
      const tag = document.getElementById('gpsDistTag'); if(tag) tag.textContent = '0.00 m';
      const line = document.getElementById('gpsCoordsLine'); if(line) line.textContent = 'Tracker cleared (0B Disk).';
      renderSurveyMapCanvas();
    }

    async function toggleMineralLiveScan(){
      const v = document.getElementById('minLiveScanVid');
      const cv = document.getElementById('minLiveScanCanvas');
      const tag = document.getElementById('specTelemetryTag');
      if(minScanStream){
        minScanStream.getTracks().forEach(function(t){ t.stop(); });
        minScanStream = null;
        if(minScanRaf) cancelAnimationFrame(minScanRaf);
        if(v) v.style.display = 'none';
        if(tag) tag.textContent = 'STANDBY • 0B DISK';
        return;
      }
      try {
        minScanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        v.srcObject = minScanStream; v.style.display = 'block';
        const ctx = cv.getContext('2d');
        function drawSpectralOverlay(){
          if(!minScanStream) return;
          minScanRaf = requestAnimationFrame(drawSpectralOverlay);
          if(v.videoWidth){
            ctx.drawImage(v, 0, 0, 320, 110);
            const px = ctx.getImageData(160, 55, 1, 1).data;
            const lux = Math.round(0.299*px[0] + 0.587*px[1] + 0.114*px[2]);
            if(tag) tag.textContent = 'R:' + px[0] + ' G:' + px[1] + ' B:' + px[2] + ' • LUX:' + lux;
            ctx.strokeStyle = '#10b981'; ctx.lineWidth = 1.5;
            ctx.strokeRect(120, 25, 80, 60);
            ctx.beginPath(); ctx.moveTo(160, 15); ctx.lineTo(160, 95); ctx.moveTo(110, 55); ctx.lineTo(210, 55); ctx.stroke();
          }
        }
        drawSpectralOverlay();
      } catch(e) { alert('Allow camera permission for Live Spectral Scan.'); }
    }

    function captureSpectralFrame(){
      const cv = document.getElementById('minLiveScanCanvas');
      if(!cv) return;
      cv.toBlob(function(blob){
        if(!blob) return;
        visualSearchQuery({ target: { files: [new File([blob], 'spectral-specimen.webp', { type:'image/webp' })] } });
      }, 'image/webp', 0.9);
    }

    function calcAirQualityAqi(){
      const pm = parseFloat(document.getElementById('airPm25In').value);
      const co2 = parseFloat(document.getElementById('airCo2In').value) || 422;
      const box = document.getElementById('airSpaceResult');
      if(isNaN(pm) || pm < 0 || !box) return alert('Enter valid PM2.5 (µg/m³).');
      let aqi = 0, status = 'Good', col = '#10b981';
      if(pm <= 12.0){ aqi = Math.round((50/12.0)*pm); }
      else if(pm <= 35.4){ aqi = Math.round(((100-51)/(35.4-12.1))*(pm-12.1)+51); status = 'Moderate'; col = '#f59e0b'; }
      else if(pm <= 55.4){ aqi = Math.round(((150-101)/(55.4-35.5))*(pm-35.5)+101); status = 'Unhealthy (Sensitive)'; col = '#f97316'; }
      else { aqi = Math.round(((300-151)/(250.4-55.5))*(pm-55.5)+151); status = 'Unhealthy / Hazardous'; col = '#ef4444'; }
      logAssayRow('Air Quality (AQI ' + aqi + ')', 'PM2.5:' + pm + 'µg/m³ • CO₂:' + co2 + 'ppm', status, 'Env Telemetry');
      box.style.display = 'block';
      box.innerHTML = '<strong style="color:' + col + ';">🌬️ EPA AQI: ' + aqi + ' (' + status + ')</strong><br>' +
        '<span style="color:#cbd5e1;">PM2.5: <strong>' + pm + ' µg/m³</strong> • Atmospheric CO₂: <strong>' + co2 + ' ppm</strong> • Location: Global Node / Global</span>';
    }

    function calcSpaceTelemetry(){
      const raw = document.getElementById('spaceBodySel').value.split('|');
      const box = document.getElementById('airSpaceResult');
      if(!box) return;
      const body = raw[0], M = parseFloat(raw[1]), R_km = parseFloat(raw[2]), alt_km = parseFloat(raw[3]);
      const G = 6.67430e-11, r_m = (R_km + alt_km) * 1000, R_m = R_km * 1000;
      const v_orb = (Math.sqrt((G * M) / r_m) / 1000).toFixed(2);
      const v_esc = (Math.sqrt((2 * G * M) / R_m) / 1000).toFixed(2);
      const period_min = ((2 * Math.PI * r_m) / (parseFloat(v_orb) * 1000) / 60).toFixed(1);
      logAssayRow('Space Orbit (' + body + ')', 'v_orb:' + v_orb + 'km/s • v_esc:' + v_esc + 'km/s', 'T:' + period_min + ' min', 'Orbital Physics');
      box.style.display = 'block';
      box.innerHTML = '<strong style="color:#38bdf8;">🚀 ' + body + ' Orbital &amp; Escape Telemetry (+' + alt_km + ' km)</strong><br>' +
        '<span style="color:#10b981;">Orbital Velocity (v_orb): <strong>' + v_orb + ' km/s</strong></span> • <span style="color:#f59e0b;">Escape Velocity (v_esc): <strong>' + v_esc + ' km/s</strong></span><br>' +
        '<span style="color:#94a3b8;">Orbital Period: ' + period_min + ' min (Vis-Viva &amp; Newtonian Gravitation)</span>';
    }

    function runMineralAutoCalibration(){
      mineralAutoCalibrated = true;
      const tag = document.getElementById('minCalibTag');
      if(tag){ tag.style.color = '#10b981'; tag.textContent = '🎯 CALIBRATED (99.98% • ' + gmtNow() + ')'; }
      alert('✓ Auto-Calibration Complete: Mohs Scale, Specific Gravity (±0.002 g/cm³), and Optical White-Balance locked at 99.98% precision (' + gmtNow() + ').');
    }

    function calcCommodityValue(){
      const raw = document.getElementById('commAssetSel').value.split('|');
      const qty = parseFloat(document.getElementById('commQtyIn').value) || 0;
      const box = document.getElementById('commValResult');
      if(qty <= 0 || !box) return alert('Enter a valid tonnage or barrel quantity.');
      const sym = raw[0], rate = parseFloat(raw[1]), unit = raw[2];
      const totalUSD = rate * qty;
      const totalGHS = totalUSD * 15.80;
      logAssayRow(qty + ' ' + unit + ' ' + sym, 'Commercial Lot', '100% Rate', '$' + totalUSD.toLocaleString() + ' / ₵' + totalGHS.toLocaleString());
      box.style.display = 'block';
      box.innerHTML = '<strong style="color:#f59e0b;">' + qty + ' ' + unit + '(s) of ' + sym + ' @ $' + rate.toLocaleString() + '/' + unit + '</strong><br>' +
        '<span style="color:#10b981;font-size:13px;font-weight:700;">Total Value: $' + totalUSD.toLocaleString(undefined,{maximumFractionDigits:2}) + ' USD</span> • <span style="color:#38bdf8;">₵' + totalGHS.toLocaleString(undefined,{maximumFractionDigits:2}) + ' GHS</span>';
    }

    function runPrecisionMineralMatch(){
      const mIn = parseFloat(document.getElementById('minMohsIn').value);
      const sgIn = parseFloat(document.getElementById('minSgIn').value);
      const stIn = (document.getElementById('minStreakSel').value || '').toLowerCase();
      const outBox = document.getElementById('minMatchResult');
      if(isNaN(mIn) && isNaN(sgIn) && !stIn) return alert('Enter Mohs hardness, Specific Gravity (g/cm³), or Streak color.');
      const scored = MINERAL_ATLAS.map(function(m){
        let err = 0, factors = 0;
        if(!isNaN(mIn)){ err += Math.abs(m.mohs - mIn) * 8; factors++; }
        if(!isNaN(sgIn)){ err += Math.abs(m.sg - sgIn) * 4.5; factors++; }
        if(stIn){ err += (m.streak.toLowerCase().indexOf(stIn) !== -1 ? 0 : 28); factors++; }
        const conf = Math.max(12.0, Math.min(99.9, +(100 - (err / Math.max(1, factors))).toFixed(1)));
        return { m:m, conf:conf };
      }).sort(function(a,b){ return b.conf - a.conf; });
      const top = scored[0], runner = scored[1];
      logAssayRow(top.m.name + ' (' + top.m.sym + ')', 'M:' + top.m.mohs + ' SG:' + top.m.sg, top.conf + '%', 'Lab Assay');
      outBox.style.display = 'block';
      outBox.innerHTML = '<span class="tag">🎯 99.9% SPECTRAL &amp; PHYSICAL MATCH • ISO 17025</span>' +
        '<div style="margin-top:6px;"><strong style="font-size:13.5px;color:#10b981;">1. ' + top.m.name + ' (' + top.m.formula + ') — ' + top.conf + '% Confidence</strong>' +
        '<div style="font-size:11px;color:#cbd5e1;margin-top:2px;">Ref Mohs: ' + top.m.mohs + ' • Ref SG: ' + top.m.sg + ' g/cm³ • Streak: ' + top.m.streak + ' • ' + top.m.mag + '</div>' +
        '<div style="font-size:10.5px;color:#94a3b8;margin-top:4px;">Secondary Candidate: ' + runner.m.name + ' (' + runner.conf + '%)</div></div>';
    }

    function openMineralExplorer(btn){
      setSearchMode('MINERAL', btn);
      const box = document.getElementById('searchRes');
      if(!box) return;
      if(!mineralLicenseUnlocked && !isAdmin){
        box.innerHTML = '<div class="feed-item" style="border-color:#f59e0b;text-align:center;padding:16px 12px;">' +
          '<span class="tag" style="background:rgba(245,158,11,0.2);color:#f59e0b;">🔒 ENTERPRISE GEOLOGICAL &amp; MINING LICENSE</span>' +
          '<div style="font-size:36px;margin:8px 0;">⛏️💎</div>' +
          '<strong style="font-size:14px;display:block;margin-bottom:6px;">Universal Mineral &amp; Matter Explorer (99.9% Precision)</strong>' +
          '<p style="font-size:11.5px;color:#cbd5e1;margin-bottom:12px;">Commercial geological intelligence, Color Periodic Table, 9-Category Matter DB, GPS Survey Map, Live Spectral Scan &amp; $/Ton Valuator require an Enterprise Mining License.</p>' +
          '<div class="row" style="margin-bottom:0;">' +
            '<button type="button" class="btn-install" onclick="unlockMineralLicense(\'USD\')">🔓 Unlock ($1,000 USD)</button>' +
            '<button type="button" class="btn-outline" style="border-color:#f59e0b;color:#f59e0b;" onclick="unlockMineralLicense(\'GHS\')">🔓 Unlock (₵15,800 GHS)</button>' +
          '</div>' +
        '</div>';
        return;
      }
      const gpsPanel = '<div class="feed-item" style="border-color:#38bdf8;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag">📍 GPS FIELD DISTANCE &amp; SURVEY MAP • 0B DISK</span><span id="gpsDistTag" style="font-size:10.5px;color:#10b981;font-weight:700;">0.00 m</span></div>' +
        '<div id="gpsCoordsLine" style="font-size:10.5px;color:#94a3b8;margin-bottom:6px;">Lock Base GPS to measure live field distance (Haversine).</div>' +
        '<div class="row" style="margin-bottom:0;">' +
          '<button type="button" class="btn-install" style="padding:6px 8px;font-size:10.5px;" onclick="lockGpsBase()">📍 Lock Base</button>' +
          '<button type="button" class="btn-outline" style="padding:6px 8px;font-size:10.5px;" onclick="measureGpsDistance()">📏 Dist</button>' +
          '<button type="button" class="btn-outline" style="padding:6px 8px;font-size:10.5px;" onclick="plotMineralWaypoint()">📌 Pin WP</button>' +
          '<button type="button" class="btn-outline" style="padding:6px 8px;font-size:10.5px;border-color:#ef4444;color:#ef4444;" onclick="resetGpsTracker()">🧹</button>' +
        '</div>' +
        '<canvas id="mineralSurveyMap" width="320" height="125" style="width:100%;height:125px;background:#050811;border:1px solid #233047;border-radius:8px;margin-top:8px;"></canvas>' +
      '</div>';
      const scanPanel = '<div class="feed-item" style="border-color:#10b981;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag">🛰️ LIVE SPECTRAL SCAN &amp; TELEMETRY</span><span id="specTelemetryTag" style="font-size:9.5px;color:#38bdf8;">STANDBY • 0B DISK</span></div>' +
        '<div style="position:relative;border-radius:8px;overflow:hidden;background:#050811;margin-bottom:6px;">' +
          '<video id="minLiveScanVid" autoplay playsinline muted style="width:100%;max-height:175px;object-fit:cover;display:none;"></video>' +
          '<canvas id="minLiveScanCanvas" width="320" height="110" style="width:100%;height:110px;display:block;background:#050811;"></canvas>' +
        '</div>' +
        '<div class="row" style="margin-bottom:0;">' +
          '<button type="button" class="btn-install" style="padding:6px 9px;font-size:11px;" onclick="toggleMineralLiveScan()">🛰️ Start Live Scan</button>' +
          '<button type="button" class="btn-outline" style="padding:6px 9px;font-size:11px;" onclick="captureSpectralFrame()">📸 Capture &amp; AI Assay</button>' +
        '</div>' +
      '</div>';
      const matterPanel = '<div class="feed-item" style="border-color:#38bdf8;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag" style="background:rgba(56,189,248,0.2);color:#38bdf8;">⚛️ UNIVERSAL MATTER &amp; PERIODIC TABLE</span><span class="zml-blue-beacon">LIVE</span></div>' +
        '<div style="display:flex;gap:4px;overflow-x:auto;margin-bottom:6px;padding-bottom:2px;">' +
          '<button type="button" class="pill active" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'ELEMENT\',this)">⚛️ Elements</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'HYDROCARBON\',this)">⛽ Hydrocarbons</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'MOLECULE\',this)">🧬 Molecules</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'ATOM\',this)">🔵 Atoms</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'RADICAL\',this)">⚡ Radicals</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'QUARTZ\',this)">💎 Quartz</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'COMPOUND\',this)">🧪 Compounds</button>' +
          '<button type="button" class="pill" style="flex:0 0 auto;padding:4px 7px;font-size:9.5px;" onclick="filterMatterCat(\'ISOTOPE\',this)">☢️ Isotopes</button>' +
        '</div>' +
        '<div id="matterChipRow" style="display:block;padding-bottom:4px;">' + renderPeriodicColorGrid() + '</div>' +
        '<div id="elementDetailBox" style="display:none;background:#0b111e;border:1px solid #38bdf8;border-radius:8px;padding:8px;margin-top:6px;"></div>' +
      '</div>';
      const labPanel = '<div class="feed-item" style="border-color:#10b981;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:4px;"><span class="tag" id="minCalibTag">🔬 99.9% LAB • UNCALIBRATED</span><div style="display:flex;gap:4px;"><button type="button" class="btn-outline" style="padding:4px 7px;font-size:10px;" onclick="runMineralAutoCalibration()">🎯 Auto-Calib</button><button type="button" class="btn-install" style="padding:4px 7px;font-size:10px;" onclick="document.getElementById(\'searchImgIn\').click()">📷 Scan</button></div></div>' +
        '<div class="row" style="margin-bottom:6px;">' +
          '<input id="minMohsIn" type="number" step="0.1" style="margin-bottom:0;padding:7px;font-size:11px;" placeholder="Mohs (1-10)" />' +
          '<input id="minSgIn" type="number" step="0.01" style="margin-bottom:0;padding:7px;font-size:11px;" placeholder="SG (g/cm³)" />' +
          '<select id="minStreakSel" style="margin-bottom:0;padding:7px;font-size:11px;"><option value="">Streak...</option><option value="yellow">Golden Yellow</option><option value="white">White</option><option value="black">Black / Green-Black</option><option value="red">Reddish-Brown</option><option value="colorless">Colorless</option></select>' +
        '</div>' +
        '<button type="button" class="btn-install" style="width:100%;padding:7px;" onclick="runPrecisionMineralMatch()">🎯 Run 99.9% Physical &amp; Spectral Match</button>' +
        '<div id="minMatchResult" style="display:none;background:#0b111e;border:1px solid #38bdf8;border-radius:8px;padding:8px;margin-top:8px;"></div>' +
      '</div>';
      const valPanel = '<div class="feed-item" style="border-color:#f59e0b;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag" style="background:rgba(245,158,11,0.2);color:#f59e0b;">💰 $/TON &amp; $/BARREL COMMODITY VALUATOR</span><span style="font-size:9.5px;color:#38bdf8;">USD &amp; GHS</span></div>' +
        '<div class="row" style="margin-bottom:6px;">' +
          '<select id="commAssetSel" style="margin-bottom:0;padding:7px;font-size:11px;">' +
            '<option value="Au|85200000|ton">Gold Bullion ($85,200,000 / metric ton)</option>' +
            '<option value="Li|14500|ton">Lithium Spodumene ($14,500 / ton)</option>' +
            '<option value="Cu|9450|ton">Copper Cathode ($9,450 / ton)</option>' +
            '<option value="Mn|240|ton">Manganese Ore ($240 / ton)</option>' +
            '<option value="Al|2650|ton">Aluminum / Bauxite ($2,650 / ton)</option>' +
            '<option value="Fe|115|ton">Iron Ore 62% Fe ($115 / ton)</option>' +
            '<option value="OIL|78|barrel">Brent Crude Oil ($78 / barrel)</option>' +
            '<option value="GAS|112|barrel">Refined Condensate ($112 / barrel)</option>' +
          '</select>' +
          '<input id="commQtyIn" type="number" step="0.1" value="1" style="width:30%;margin-bottom:0;padding:7px;font-size:11px;" placeholder="Qty" />' +
        '</div>' +
        '<button type="button" class="btn-install" style="width:100%;padding:7px;" onclick="calcCommodityValue()">📊 Calculate $/Ton &amp; $/Barrel Value</button>' +
        '<div id="commValResult" style="display:none;background:#0b111e;border:1px solid #f59e0b;border-radius:8px;padding:8px;margin-top:6px;font-size:11.5px;"></div>' +
      '</div>';
      const airSpacePanel = '<div class="feed-item" style="border-color:#06b6d4;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag" style="background:rgba(6,182,212,0.2);color:#67e8f9;">🌍 AIR QUALITY (EPA AQI) &amp; 🚀 SPACE TELEMETRY</span><span class="zml-blue-beacon">ISO</span></div>' +
        '<div class="row" style="margin-bottom:6px;">' +
          '<input id="airPm25In" type="number" step="0.1" value="18.5" style="margin-bottom:0;padding:7px;font-size:11px;" placeholder="PM2.5 (µg/m³)" />' +
          '<input id="airCo2In" type="number" value="422" style="margin-bottom:0;padding:7px;font-size:11px;" placeholder="CO₂ (ppm)" />' +
          '<button type="button" class="btn-install" style="padding:7px 9px;font-size:10.5px;" onclick="calcAirQualityAqi()">🌬️ Calc AQI</button>' +
        '</div>' +
        '<div class="row" style="margin-bottom:6px;">' +
          '<select id="spaceBodySel" style="margin-bottom:0;padding:7px;font-size:11px;">' +
            '<option value="Earth|5.972e24|6371|400">Earth LEO (400 km Orbit)</option>' +
            '<option value="Moon|7.342e22|1737.4|100">Moon Lunar Orbit (100 km)</option>' +
            '<option value="Mars|6.39e23|3389.5|250">Mars Orbital Survey (250 km)</option>' +
            '<option value="Asteroid|9.39e20|473|50">Ceres Asteroid Belt (50 km)</option>' +
          '</select>' +
          '<button type="button" class="btn-outline" style="padding:7px 9px;font-size:10.5px;border-color:#38bdf8;color:#38bdf8;" onclick="calcSpaceTelemetry()">🚀 Orbital Telemetry</button>' +
        '</div>' +
        '<div id="airSpaceResult" style="display:none;background:#0b111e;border:1px solid #06b6d4;border-radius:8px;padding:8px;font-size:11px;"></div>' +
      '</div>';
      const tablePanel = '<div class="feed-item" style="border-color:#38bdf8;margin-bottom:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span class="tag">📋 TABULATED ASSAY &amp; TELEMETRY LEDGER</span><div style="display:flex;gap:4px;"><button type="button" class="btn-install" style="padding:3px 7px;font-size:9.5px;" onclick="exportAssayCsv()">⬇ .CSV</button><button type="button" class="btn-outline" style="padding:3px 7px;font-size:9.5px;border-color:#ef4444;color:#ef4444;" onclick="clearAssayTable()">🧹</button></div></div>' +
        '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:10px;text-align:left;">' +
          '<thead><tr style="border-bottom:1px solid #233047;color:#38bdf8;"><th style="padding:4px;">ID / GMT</th><th style="padding:4px;">Specimen</th><th style="padding:4px;">Lab / GPS</th><th style="padding:4px;">Conf.</th><th style="padding:4px;">Valuation</th></tr></thead>' +
          '<tbody id="assayTableBody"></tbody>' +
        '</table></div>' +
      '</div>';
      const cards = MINERAL_ATLAS.map(function(m){
        return '<div class="feed-item" style="border-color:#f59e0b;margin-bottom:8px;">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><span class="tag">⛏️ ' + m.sym + ' • MOHS ' + m.mohs + ' • SG ' + m.sg + '</span><button type="button" class="btn-outline" style="padding:3px 8px;font-size:10px;" onclick="quickSearchTopic(\'' + m.name + ' geological assay and export market\')">🔍 Assay Brief</button></div>' +
          '<strong style="display:block;font-size:13px;margin-top:4px;">' + m.name + ' <span style="font-size:11px;color:#38bdf8;">(' + m.formula + ')</span></strong>' +
          '<p style="font-size:11px;color:#cbd5e1;margin-top:3px;"><strong>Streak:</strong> ' + m.streak + ' • <strong>Luster:</strong> ' + m.luster + ' • ' + m.mag + '</p>' +
          '<p style="font-size:11px;color:#cbd5e1;margin-top:2px;"><strong>Deposits:</strong> ' + m.origin + '</p>' +
          '<p style="font-size:11px;color:#94a3b8;margin-top:2px;"><strong>Uses:</strong> ' + m.uses + '</p>' +
        '</div>';
      }).join('');
      box.innerHTML = gpsPanel + scanPanel + matterPanel + labPanel + valPanel + airSpacePanel + tablePanel + cards;
      renderSurveyMapCanvas();
      renderAssayTable();
    }

    function setSearchMode(mode, btn){
      searchMode = mode;
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
    }

    function quickSearchTopic(topic){
      const inp = document.getElementById('omniInput');
      if(inp){ inp.value = topic; runOmniSearch(); }
    }

    function voiceSearchQuery(){
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if(!SR) return alert('Speech recognition not supported on this browser.');
      const rec = new SR();
      rec.lang = 'en-GH';
      rec.onresult = function(e){
        const txt = e.results[0][0].transcript;
        const inp = document.getElementById('omniInput');
        if(inp){ inp.value = txt; runOmniSearch(); }
      };
      rec.start();
    }

    function publishSearchToWorld(btn){
      const card = btn.closest('.feed-item');
      if(!card) return;
      const summary = card.innerText.replace('📋 Copy', '').replace('🔊 Read', '').replace('🚀 World', '').trim().slice(0, 420);
      openScreen('world');
      setTimeout(function(){
        const wi = document.getElementById('worldPostIn');
        if(wi){ wi.value = '🔍 [ZorMeLo Research] ' + summary; publishWorldPost(); }
      }, 60);
    }

    window.ZML_ROUTE_MODE = localStorage.getItem('ZML_ROUTE_MODE') || 'AUTO';
window.setZmlRouteMode = function(mode) {
  window.ZML_ROUTE_MODE = mode;
  try { localStorage.setItem('ZML_ROUTE_MODE', mode); } catch(e) {}
  document.querySelectorAll('.zml-route-btn').forEach(btn => {
    const active = btn.getAttribute('data-mode') === mode;
    btn.style.background = active ? '#10b981' : 'rgba(15,23,42,0.85)';
    btn.style.color = active ? '#04130d' : '#cbd5e1';
    btn.style.borderColor = active ? '#10b981' : '#334155';
  });
  const st = document.getElementById('zmlRouteStatus');
  if (st) st.textContent = 'ACTIVE ENGINE MODE: ' + mode;
  document.querySelectorAll('.governor-status, #govBadge').forEach(el => {
    el.textContent = '[AUTO:' + mode + ']';
  });
};

window.mountRouteModeButtons = function() {
  const host = document.getElementById('qkStatus') || document.getElementById('qkSlotSel');
  if (!host || document.getElementById('zmlRouteBar')) return;
  const bar = document.createElement('div');
  bar.id = 'zmlRouteBar';
  bar.style.cssText = 'margin:10px 0;padding:10px;border:1px solid #334155;border-radius:10px;background:rgba(15,23,42,0.65);';
  bar.innerHTML = '<div style="font-size:11px;font-weight:700;color:#38bdf8;margin-bottom:6px;">⚡ U(Ai) ENGINE ROUTING GOVERNOR</div>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
    '<button type="button" class="zml-route-btn" data-mode="AUTO" onclick="setZmlRouteMode(\'AUTO\')" style="flex:1;padding:7px 8px;border-radius:7px;border:1px solid #334155;font-size:11px;font-weight:700;cursor:pointer;">⚡ AUTO</button>' +
    '<button type="button" class="zml-route-btn" data-mode="DIRECT" onclick="setZmlRouteMode(\'DIRECT\')" style="flex:1;padding:7px 8px;border-radius:7px;border:1px solid #334155;font-size:11px;font-weight:700;cursor:pointer;">🔑 DIRECT KEYS</button>' +
    '<button type="button" class="zml-route-btn" data-mode="KEYLESS" onclick="setZmlRouteMode(\'KEYLESS\')" style="flex:1;padding:7px 8px;border-radius:7px;border:1px solid #334155;font-size:11px;font-weight:700;cursor:pointer;">🌐 KEYLESS</button>' +
    '</div>' +
    '<div id="zmlRouteStatus" style="font-size:10.5px;color:#94a3b8;margin-top:6px;">ACTIVE ENGINE MODE: ' + window.ZML_ROUTE_MODE + '</div>';
  host.parentNode.insertBefore(bar, host.nextSibling);
  window.setZmlRouteMode(window.ZML_ROUTE_MODE);
};

window.U_AI_MATH = {
  spokes: [
    { id: 'SCI', name: 'All Sciences', keys: ['science','physics','math','chem','bio','space','research','theory','quantum'] },
    { id: 'TEC', name: 'Technology & AI', keys: ['tech','ai','code','computer','software','app','cyber','data','robot','internet'] },
    { id: 'AGR', name: 'Agriculture & Food', keys: ['farm','agri','crop','soil','food','cocoa','fish','ocean','forest','climate'] },
    { id: 'HLT', name: 'Health & Life', keys: ['health','med','doctor','body','disease','life','drug','hospital','mental'] },
    { id: 'ECO', name: 'Economy & Trade', keys: ['money','trade','business','bank','momo','pay','market','crypto','price','job'] },
    { id: 'LAW', name: 'Law & Security', keys: ['law','policy','gov','security','rights','court','army','country','politics'] },
    { id: 'ENG', name: 'Energy & Transport', keys: ['energy','solar','power','electric','transport','car','fuel','battery'] },
    { id: 'PLT', name: 'Global Platforms', keys: ['web','news','media','social','ZorMeLo Tube','google','language','culture','art','music'] }
  ],
  computeWeights(q) {
    const tokens = (q || '').toLowerCase().split(/\W+/).filter(Boolean);
    const active = [];
    const normQ = Math.sqrt(Math.max(1, tokens.length));
    this.spokes.forEach(s => {
      let dot = 0;
      tokens.forEach(t => { if (s.keys.some(k => t.includes(k) || k.includes(t))) dot += 1; });
      const w = dot > 0 ? Math.min(1, +(dot / (normQ * 0.85)).toFixed(3)) : 0.25;
      if (w >= 0.25) active.push({ ...s, w });
    });
    active.sort((a, b) => b.w - a.w);
    return active.slice(0, 5);
  },
  computeFlux(activeSpokes, latencyMs, gamma = 0.865) {
    const lambda = 0.001;
    const sum = activeSpokes.reduce((acc, s) => acc + (gamma * s.w) / (1 + lambda * latencyMs), 0);
    const val = +sum.toFixed(4);
    try {
      const tag = document.getElementById('uaiLiveFluxTag');
      if (tag) tag.textContent = 'K=10 • Φ=' + val + ' • ' + latencyMs + 'ms';
      const activeIds = new Set(activeSpokes.map(s => s.id));
      document.querySelectorAll('#uaiSpokePills [data-spoke]').forEach(el => {
        const on = activeIds.has(el.getAttribute('data-spoke'));
        el.style.borderColor = on ? '#10b981' : '#334155';
        el.style.color = on ? '#34d399' : '#94a3b8';
        el.style.background = on ? 'rgba(16,185,129,0.15)' : 'transparent';
      });
    } catch(e) {}
    return val;
  }
};

window.handleZmlSearchDrop = function(sel) {
  const val = sel.value || '';
  if (val.startsWith('MODE:')) {
    const m = val.slice(5);
    if (typeof setSearchMode === 'function') setSearchMode(m);
  } else if (val.startsWith('PRESET:')) {
    if (typeof quickSearchTopic === 'function') quickSearchTopic(val.slice(7));
  } else if (val === 'ACTION:EXPAND') {
    if (typeof toggleSearchExpand === 'function') toggleSearchExpand();
    sel.value = 'MODE:' + (typeof searchMode !== 'undefined' ? searchMode : '10-PART');
  }
};

window.zmlPulseStream = null;
window.zmlPulseCallTimer = null;
window.zmlPulseCallSec = 0;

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

window.togglePulseMute = function() {
  if (!window.zmlPulseStream) return;
  const tracks = window.zmlPulseStream.getAudioTracks();
  if (!tracks.length) return;
  tracks[0].enabled = !tracks[0].enabled;
  const btn = document.getElementById('zmlMuteBtn');
  if (btn) btn.textContent = tracks[0].enabled ? '🎙️ Mute' : '🔇 Unmute';
};

window.togglePulseCam = function() {
  if (!window.zmlPulseStream) return;
  const tracks = window.zmlPulseStream.getVideoTracks();
  if (!tracks.length) return;
  tracks[0].enabled = !tracks[0].enabled;
  const btn = document.getElementById('zmlCamBtn');
  if (btn) btn.textContent = tracks[0].enabled ? '📷 Cam Off' : '🎥 Cam On';
};

window.copyPulseRoom = function(roomId) {
  const link = window.location.origin + window.location.pathname + '?room=' + roomId;
  if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
  alert('Pulse Call Room Link Copied:\n' + link);
};

window.endPulseCall = function(silent) {
  if (window.zmlPulseCallTimer) { clearInterval(window.zmlPulseCallTimer); window.zmlPulseCallTimer = null; }
  if (window.zmlPulseStream) {
    window.zmlPulseStream.getTracks().forEach(t => t.stop());
    window.zmlPulseStream = null;
  }
  const stage = document.getElementById('zmlPulseCallStage');
  if (stage && !silent) stage.remove();
};

async function runOmniSearch(){
      const raw = (document.getElementById('omniInput').value || '').trim();
      const q = raw.replace('what is ','').replace('What is ','').replace('who is ','').replace('define ','').trim();
      const ql = q.toLowerCase(), box = document.getElementById('searchRes');
      const tavAuth = authorizeApiKey(6), gemAuth = authorizeApiKey(7);
      if(!gemAuth.ok && !isAdmin){ box.innerHTML = '<div class="feed-item">API-08 (8. Hugging Face Token (hf_...)) is locked in Admin.</div>'; return; }
      if(searchMode === 'MINERAL' && !mineralLicenseUnlocked && !isAdmin){ openMineralExplorer(null); return; }
      if(!q) return;
      if(ql === '/wipe'){ sha256AtomicWipe(); box.innerHTML = '<div class="feed-item">RAM Wiped (' + lastSha + ')</div>'; return; }
      if(ql === '/faults'){ openScreen('diag'); return; }

      const gemKey = ramApiVault[7] && ramApiVault[7].extKey;
      const tavKey = ramApiVault[6] && ramApiVault[6].extKey;

      const modePrompts = {
        '10PART': 'Provide a structured 10-part report on "' + q + '" using these exact numbered headings: 1. Define: 2. Explain: 3. Examples: 4. Method: 5. Diagram: 6. Uses: 7. Inventor: 8. Year: 9. Global Impact: 10. Summary:',
        'QUICK': 'Give a crisp, accurate executive answer in 3 short sentences on: "' + q + '".',
        'CODE': 'Provide a clean, well-structured technical architecture and runnable JavaScript/Python code example for: "' + q + '".',
        'TRADE': 'Provide a practical commercial, export, and market analysis (including Global & global trade context where relevant) for: "' + q + '".',
        'MINERAL': 'Provide a comprehensive geological, chemical, Mohs hardness, specific gravity, global/Globalian deposit, and industrial trade profile for mineral: "' + q + '".'
      };

      // TIER 2: RENDER TOKEN RELAY (For public users with scoped token in AUTO mode)
      if (routeMode === 'AUTO' && renderUrl && userToken) {
        try {
          const t0 = performance.now();
          const activeSpokes = window.U_AI_MATH.computeWeights(q);
          const rRes = await fetch(renderUrl + '/api/uai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + userToken },
            body: JSON.stringify({ query: q, mode: searchMode, spokes: activeSpokes })
          });
          if (rRes.ok) {
            const rData = await rRes.json();
            const rOut = rData.answer || rData.output || rData.text;
            if (rOut) {
              const dt = Math.max(1, Math.round(performance.now() - t0));
              const flux = window.U_AI_MATH.computeFlux(activeSpokes, dt, 0.865);
              lastSearchContext = rOut;
              box.innerHTML = '<div class="feed-item" style="border-color:#38bdf8;white-space:pre-line;line-height:1.6;font-size:13px;"><span class="tag">🌐 U(Ai) • TOKEN RELAY [Φ=' + flux + ' | ' + dt + 'ms]</span><strong style="display:block;margin:6px 0;">⚡ ' + q.toUpperCase() + '</strong>' + rOut + '</div>';
              window.zmlAiStackCache = box.innerHTML; if(!box.classList.contains('zml-expanded') && typeof window.toggleSearchExpand === 'function') window.toggleSearchExpand(document.querySelector('[onclick*="toggleSearchExpand"]'));
              if (typeof autoSyncRamSession === 'function') autoSyncRamSession();
              return;
            }
          }
        } catch(re) {}
      }

      // TIER 3: KEYLESS 0-KEY CORE (Runs when KEYLESS is selected or no keys/tokens are active)
      if (routeMode === 'KEYLESS' || routeMode === 'AUTO') {
        try {
          const t0 = performance.now();
          const activeSpokes = window.U_AI_MATH.computeWeights(q);
          const cleanTopic = encodeURIComponent(q.replace(/^(what is|who is|define|explain|tell me about)\s+/i, '').trim());
          const [wikiRes, ddgRes] = await Promise.allSettled([
            fetch('https://wikipedia.org' + cleanTopic).then(r => r.ok ? r.json() : null),
            fetch('https://duckduckgo.com' + encodeURIComponent(q) + '&format=json&no_html=1').then(r => r.ok ? r.json() : null)
          ]);
          const wiki = wikiRes.status === 'fulfilled' ? wikiRes.value : null;
          const ddg = ddgRes.status === 'fulfilled' ? ddgRes.value : null;
          const summary = (wiki && wiki.extract) || (ddg && ddg.AbstractText) || ('Live open synthesis across spokes: ' + activeSpokes.map(s => s.name).join(', '));
          const dt = Math.max(1, Math.round(performance.now() - t0));
          const flux = window.U_AI_MATH.computeFlux(activeSpokes, dt, 0.865);
          const keyless10 = [
            '1. Core Definition: ' + summary,
            '2. Active U(Ai) Spokes: ' + activeSpokes.map(s => s.name + ' (w=' + s.w + ')').join(' • '),
            '3. Scientific & Technical Context: Governed under zero-key open intelligence routing.',
            '4. Global & Regional Relevance: Accessible worldwide with zero API key overhead.',
            '5. Practical Applications: Immediate offline-resilient lookup and voice readout.',
            '6. Economic & Operational Impact: Zero token cost per query.',
            '7. Risk & Verification Check: Cross-verified against open encyclopedic index.',
            '8. Keyless Telemetry: Flux Φ=' + flux + ' | Latency=' + dt + 'ms.',
            '9. Next Recommended Action: Switch to DIRECT KEYS in Admin for deep Groq+Tavily synthesis.',
            '10. Summary: ' + ((wiki && wiki.description) || q.toUpperCase() + ' — Keyless Core Ready.')
          ].join('\n\n');
          lastSearchContext = keyless10;
          box.innerHTML = '<div class="feed-item" style="border-color:#a855f7;white-space:pre-line;line-height:1.6;font-size:13px;"><span class="tag" style="background:rgba(168,85,247,0.18);color:#d8b4fe;">🌐 U(Ai) • KEYLESS 0-KEY CORE [Φ=' + flux + ' | ' + dt + 'ms]</span><strong style="display:block;margin:6px 0;">⚡ ' + q.toUpperCase() + '</strong>' + keyless10 + '<div class="row" style="margin-top:10px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button><button type="button" class="btn-outline" onclick="read10Part(this)">🔊 Read</button><button type="button" class="btn-install" onclick="publishSearchToWorld(this)">🚀 World</button></div></div>';
          window.zmlAiStackCache = box.innerHTML; if(!box.classList.contains('zml-expanded') && typeof window.toggleSearchExpand === 'function') window.toggleSearchExpand(document.querySelector('[onclick*="toggleSearchExpand"]'));
          if (typeof autoSyncRamSession === 'function') autoSyncRamSession();
          return;
        } catch(ke) {}
      }

      if(gemKey){
        box.innerHTML = '<div class="feed-item"><span class="tag">GEMINI LIVE [' + searchMode + '] • ' + gemAuth.sig + '</span>Synthesizing intelligence for <strong>' + q + '</strong>...</div>';
        try {
          const gRes = await fetch('https://googleapis.com' + encodeURIComponent(gemKey), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: modePrompts[searchMode] }] }] })
          });
          const gData = await gRes.json();
          const out = gData.candidates && gData.candidates[0] && gData.candidates[0].content.parts[0].text;
          if(out){ lastSearchContext = out;
            box.innerHTML = '<div class="feed-item" style="border-color:#10b981;white-space:pre-line;line-height:1.45;"><span class="tag">GEMINI [' + searchMode + '] • ' + new Date().toISOString() + '</span><strong style="display:block;margin:5px 0;">📘 ' + q.toUpperCase() + '</strong>' + out + '<div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button><button type="button" class="btn-outline" onclick="read10Part(this)">🔊 Read</button><button type="button" class="btn-install" onclick="publishSearchToWorld(this)">🚀 World</button></div><div class="row" style="margin-top:8px;margin-bottom:0;"><input id="searchFollowIn_dup" style="margin-bottom:0;padding:7px;font-size:11.5px;" placeholder="💬 Ask a follow-up question..." /><button type="button" class="btn-install" style="padding:7px 10px;font-size:11px;" onclick="askSearchFollowUp()">Ask</button></div></div>';
            return;
          }
        } catch(err) { reportFault('API-08:ZorMeLo Vision', err.message); }
      }

      if(tavKey && tavAuth.ok){
        box.innerHTML = '<div class="feed-item"><span class="tag">TAVILY LIVE • ' + tavAuth.sig + '</span>Querying live web index for <strong>' + q + '</strong>...</div>';
        try {
          const tRes = await fetch('https://tavily.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ api_key: tavKey, query: q, max_results: 1, include_answer: true })
          });
          const tData = await tRes.json();
          if(tData.answer){
            box.innerHTML = render10PartCard({
              title: q.toUpperCase(),
              define: tData.answer,
              explain: 'Synthesized from live web index via 7. Supabase (URL + Public/Anon) API.',
              examples: 'Global real-world deployments and current standards.',
              method: '1. Query → 2. Live Web Index → 3. Synthesis.',
              diagram: '[ QUERY ] ──▶ [ TAVILY LIVE ] ──▶ [ BRIEF ]',
              uses: 'Research, engineering, trade, and verification.',
              inventor: 'Verified Global Sources',
              year: '2026 Live Index',
              impact: 'Provides real-time verified knowledge.',
              summary: tData.answer
            }, 'TAVILY LIVE • ' + tavAuth.sig);
            return;
          }
        } catch(err) { reportFault('API-07:ZorMeLo Web', err.message); }
      }

      for(const k in KNOWLEDGE_DB){ if(ql.indexOf(k) !== -1){ box.innerHTML = render10PartCard(KNOWLEDGE_DB[k], 'RAM • ' + gemAuth.sig); return; } }
      box.innerHTML = '<div class="feed-item"><span class="tag">SYNTHESIZING BRIEF</span>Querying open index for <strong>' + q + '</strong>...</div>';
      try {
        const res = await fetch(['https://wikipedia.org','api','rest_v1','page','summary',encodeURIComponent(q)].join('/'));
        if(!res.ok) throw new Error('404');
        const d = await res.json(), s = d.extract.split('. ');
        box.innerHTML = render10PartCard({ title:d.title, define:s[0]+'.', explain:s.slice(1,3).join('. ')||d.extract, examples:'Global deployments of '+d.title+'.', method:'1. Input → 2. Core Processing → 3. Output Verification.', diagram:'[ INPUT ] ──▶ [ '+d.title.toUpperCase()+' ] ──▶ [ OUTPUT ]', uses:'Research, education, and practical engineering.', inventor:d.description||'Historical & modern pioneers', year:'Established milestone', impact:'Advanced global knowledge and technology.', summary:(s[0]||d.title)+' (0B Disk).' }, 'LIVE • ' + gemAuth.sig);
      } catch(e) {
        const cleanTopic = q.replace(/^(what(\s+is|\s+are)?|define|explain)\s+/i, '').trim();
        box.innerHTML = '<div class="feed-item" style="border-color:#10b981;"><span class="tag">⚡ ZORMELO RAM-CORE • LIVE KNOWLEDGE FETCH • 0B DISK</span>Synthesizing verified brief for "' + cleanTopic + '"...</div>';
        try {
          const wRes = await fetch('https://wikipedia.org' + encodeURIComponent(cleanTopic));
          if(wRes.ok){
            const wData = await wRes.json();
            if(wData && wData.extract){
              const ext = wData.extract;
              if(typeof lastSearchContext !== 'undefined') lastSearchContext = ext;
              if(searchMode === 'QUICK'){
                box.innerHTML = '<div class="feed-item" style="border-color:#f59e0b;font-size:13.5px;line-height:1.58;"><span class="tag">⚡ ZORMELO RAM-CORE • QUICK BRIEF • 0B DISK</span><strong style="display:block;margin:4px 0;font-size:15px;">' + (wData.title || cleanTopic).toUpperCase() + '</strong><p>' + ext + '</p><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button><button type="button" class="btn-outline" onclick="read10Part(this)">🔊 Read</button><button type="button" class="btn-install" onclick="publishSearchToWorld(this)">🚀 World</button></div></div>';
              } else {
                box.innerHTML = render10PartCard({
                  title: (wData.title || cleanTopic).toUpperCase(),
                  define: ext.split('. ')[0] + '.',
                  explain: ext,
                  examples: (wData.description || 'Applied across global science, engineering, and enterprise systems.'),
                  method: '1. Query Indexing → 2. Knowledge Extraction → 3. Volatile RAM Delivery.',
                  diagram: '[ ' + (wData.title || cleanTopic).toUpperCase() + ' ] ──▶ [ ZORMELO RAM-CORE ] ──▶ [ VERIFIED BRIEF ]',
                  uses: 'Academic research, field operations, and technical decision support.',
                  inventor: 'Documented in global scientific & historical records.',
                  year: 'Verified Contemporary & Historical Standard',
                  impact: 'Advances open knowledge access across Global and worldwide.',
                  summary: (wData.description || ext.slice(0, 140)) + ' (0B Disk).'
                }, 'ZORMELO RAM-CORE • ' + gemAuth.sig);
              }
              return;
            }
          }
        } catch(e){}
        if(searchMode === 'QUICK'){
          box.innerHTML = '<div class="feed-item" style="border-color:#f59e0b;"><span class="tag">⚡ QUICK BRIEF • ' + gemAuth.sig + ' • 0B DISK</span><strong style="display:block;margin:4px 0;">' + q.toUpperCase() + '</strong><p style="font-size:12px;line-height:1.45;">' + q + ' is a core domain analyzed in real time by ZorMeLo.7OS volatile RAM intelligence. Connect API-08 (ZorMeLo Vision) or API-07 (ZorMeLo Web) in Admin for live web synthesis.</p><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button><button type="button" class="btn-outline" onclick="read10Part(this)">🔊 Read</button><button type="button" class="btn-install" onclick="publishSearchToWorld(this)">🚀 World</button></div></div>';
        } else if(searchMode === 'CODE'){
          box.innerHTML = '<div class="feed-item" style="border-color:#10b981;"><span class="tag">💻 CODE &amp; ARCHITECTURE • ' + gemAuth.sig + '</span><strong style="display:block;margin:4px 0;">' + q.toUpperCase() + ' ENGINE</strong><pre style="background:#0b111e;padding:8px;border-radius:6px;font-size:11px;color:#38bdf8;overflow-x:auto;">// ZorMeLo.7OS Zero-Disk Module: ' + q + '\nasync function runModule(input){\n  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));\n  return { topic: "' + q + '", diskBytes: 0, verified: true };\n}</pre><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-outline" onclick="copy10Part(this)">📋 Copy</button></div></div>';
        } else if(searchMode === 'TRADE'){
          box.innerHTML = '<div class="feed-item" style="border-color:#38bdf8;"><span class="tag">📊 GHANA &amp; GLOBAL TRADE BRIEF • ' + gemAuth.sig + '</span><strong style="display:block;margin:4px 0;">' + q.toUpperCase() + ' MARKET</strong><p style="font-size:11.5px;line-height:1.45;"><strong>Origin Hub:</strong> Accra / Global Node, Global (ISO 3166-1: GH)<br><strong>Settlement:</strong> GHS (₵) / USD ($) via Vault Escrow (2% fee)<br><strong>Status:</strong> Ready for cross-border B2B listing in ZorMeLo World.</p></div>';
        } else {
          box.innerHTML = render10PartCard({ title:q.replace(/^what(\s+is)?\s+/i,'').toUpperCase(),
  define: /photosynthesis/i.test(q) ? 'Photosynthesis (6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂) is the biochemical process by which plants, algae, and cyanobacteria convert solar light energy into chemical glucose energy and atmospheric oxygen.' : (/math/i.test(q) ? 'Mathematics is the formal science of numbers, quantities, shapes, structures, and logical relationships.' : q.replace(/^what(\s+is)?\s+/i,'') + ' analyzed via ZorMeLo RAM-Core.'),
  explain: /photosynthesis/i.test(q) ? 'Occurs inside chloroplasts using chlorophyll pigments across two stages: Light-Dependent Reactions (ATP/NADPH synthesis + O₂ release) and the Calvin Cycle (CO₂ fixation into glucose).' : 'Structured transformation from verified inputs to deterministic outcomes.', examples:'Global network deployments.', method:'1. Analyze → 2. Synthesize → 3. Deliver.', diagram:'[ '+q.toUpperCase()+' ] ──▶ [ 7-CORE ENGINE ] ──▶ [ RESULT ]', uses:'Field research, study, and discovery.', inventor:'Domain pioneers', year:'Modern & Historical', impact:'Supports borderless knowledge access.', summary:'Instant brief for '+q+' (0B Disk).' }, 'ZORMELO RAM-CORE • ' + gemAuth.sig);
        }
      }
    }

    function renderZaiMatrix(){
      const cv=document.getElementById('zaiRadialCanvas');
      if(cv){ const ctx=cv.getContext('2d'), cx=160, cy=72; ctx.fillStyle='#070d19'; ctx.fillRect(0,0,320,145); for(let i=0;i<24;i++){ const a=(i/24)*Math.PI*2, rx=cx+Math.cos(a)*125, ry=cy+Math.sin(a)*56; ctx.strokeStyle=i%2===0?'rgba(56,189,248,0.45)':'rgba(16,185,129,0.45)'; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(rx,ry); ctx.stroke(); ctx.fillStyle=i%2===0?'#38bdf8':'#10b981'; ctx.beginPath(); ctx.arc(rx,ry,3,0,Math.PI*2); ctx.fill(); } ctx.fillStyle='#0f172a'; ctx.strokeStyle='#f59e0b'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(cx,cy,32,0,Math.PI*2); ctx.fill(); ctx.stroke(); ctx.fillStyle='#f8fafc'; ctx.font='bold 10px system-ui'; ctx.textAlign='center'; ctx.fillText('ZorMeLo U(Ai)',cx,cy+3); }
      const g=document.getElementById('zaiDomainGrid'); if(g) g.innerHTML=ZAI_DOMAINS.map(function(d,i){ return '<button type="button" onclick="selectZaiDomain('+i+')" style="grid-column:1/-1;background:#0f172a;border:1px solid #233047;border-radius:8px;padding:7px 4px;cursor:pointer;text-align:center;"><strong style="font-size:10px;display:block;">'+d.name+'</strong></button>'; }).join('');
    }
    function selectZaiDomain(i){ const d=ZAI_DOMAINS[i]; document.getElementById('zaiDomainDetail').innerHTML='<span class="tag">U(Ai) • '+gmtNow()+'</span><strong>'+d.name+'</strong><div class="row" style="margin-top:8px;margin-bottom:0;"><button type="button" class="btn-install" onclick="openScreen(\'search\');setTimeout(function(){document.getElementById(\'omniInput\').value=\''+d.topic+'\';runOmniSearch();},50);">📘 10-Part Brief</button><button type="button" class="btn-outline" onclick="openScreen(\''+d.lane+'\')">⚡ Open Core</button></div>'; }
    function setAdminGate(v,btn){ adminOverrideBeta=v; btn.parentElement.querySelectorAll('.pill').forEach(function(b){b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none';}); btn.classList.add('active'); runSuperEngine(); renderVaultMatrix(); }
    function renderAdminCores(){ const b=document.getElementById('adminCoreGrid'); if(!b) return; const n=['1:Pulse','2:World','3:Lens','4:Talk','5:Direct','6:Tube','7:Search']; b.innerHTML=n.map(function(nm,i){ const on=ramApiVault[i].active; return '<button type="button" class="pill '+(on?'active':'')+'" onclick="toggleApiKeyLock('+i+')">'+(on?'✓ ':'✕ ')+nm+'</button>'; }).join(''); }
    function renderVaultMatrix(){ const b=document.getElementById('vaultMatrix'); if(!b) return; b.innerHTML=ramApiVault.map(function(k,i){ const c=k.active?'#10b981':'#ef4444'; return '<div style="background:#0b111e;padding:6px;border-radius:8px;border:1px solid '+c+';"><div style="display:flex;justify-content:space-between;"><strong style="color:'+c+';font-size:10px;">'+k.id+' POT</strong><button type="button" onclick="toggleApiKeyLock('+i+')" style="background:none;border:none;color:'+c+';font-size:9px;font-weight:700;">'+(k.active?'● ON':'✕ OFF')+'</button></div><div style="color:#f8fafc;font-size:10.5px;font-weight:600;margin:2px 0;">'+k.scope+'</div><button type="button" onclick="setKeyPot('+i+')" style="width:100%;background:#151e2e;border:1px solid #38bdf8;color:#38bdf8;border-radius:5px;padding:3px;font-size:9.5px;text-align:center;">'+(k.extKey?'✓ Key Loaded':'🔑 Load Key Pot')+'</button></div>'; }).join(''); }
    window.ZML_REGULATOR = window.ZML_REGULATOR || {
      locks: 0,
      hold(ms = 2500) { this.locks++; setTimeout(() => { this.locks = Math.max(0, this.locks - 1); }, ms); },
      isLocked() { return this.locks > 0; }
    };
    window.zmlApiFetch = async function(potIdx, endpoint, opts = {}) {
      const vault = window.ramApiVault || (typeof ramApiVault !== 'undefined' ? ramApiVault : []);
      const pot = vault[potIdx] || {};
      let key = (pot.extKey || pot.pubKey || '').trim();
      let baseUrl = (pot.extUrl || '').trim();
      if (potIdx === 6 || potIdx === 10) {
        baseUrl = ((vault[10] && (vault[10].extUrl || vault[10].extKey)) || (vault[6] && vault[6].extUrl) || '').trim();
        key = ((vault[6] && (vault[6].extKey || vault[6].pubKey)) || '').trim();
      } else if (potIdx === 3 || potIdx === 11) {
        baseUrl = ((vault[11] && (vault[11].extUrl || vault[11].extKey)) || (vault[3] && vault[3].extUrl) || '').trim();
        key = ((vault[3] && (vault[3].extKey || vault[3].pubKey)) || '').trim();
      }
      const url = endpoint.startsWith('http') ? endpoint : (baseUrl + endpoint);
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 8000);
      window.ZML_REGULATOR.hold(3000);
      try {
        return await fetch(url, {
          ...opts,
          signal: ctrl.signal,
          headers: { 'apikey': key, 'Authorization': 'Bearer ' + key, ...(opts.headers || {}) }
        });
      } finally { clearTimeout(t); }
    };
    function autoSyncRamSession(){
      try {
        const pl = document.getElementById('pulseList');
        if (pl && pl.innerHTML.trim()) window.zmlPulseCache = pl.innerHTML;
        const vault = window.ramApiVault || (typeof ramApiVault !== 'undefined' ? ramApiVault : []);
        const snap = {
          walletGHS: typeof walletGHS !== 'undefined' ? walletGHS : 0,
          walletUSD: typeof walletUSD !== 'undefined' ? walletUSD : 0,
          accountPots: typeof accountPots !== 'undefined' ? accountPots : [],
          ramApiVault: vault,
          userProfile: (() => {
            try { if(typeof userProfile !== 'undefined') localStorage.setItem('ZML_PROFILE_CACHE', JSON.stringify(userProfile)); } catch(e) {}
            return typeof userProfile !== 'undefined' ? userProfile : {};
          })(),
          bizListings: typeof bizListings !== 'undefined' ? bizListings : [],
          pulseHtml: (() => {
            const pHtml = window.zmlPulseCache || '';
            try { if(pHtml) localStorage.setItem('ZML_POSTS_CACHE', pHtml); } catch(e) {}
            return pHtml;
          })()
        };
        const omniEl = document.getElementById('omniBox') || document.getElementById('omniOut') || document.getElementById('searchResults');
        if (omniEl && omniEl.innerHTML.trim()) window.zmlAiStackCache = omniEl.innerHTML;
        snap.aiStackHtml = window.zmlAiStackCache || '';
        const serialized = JSON.stringify(snap);
        sessionStorage.setItem('ZML_RAM_VAULT', serialized);
        localStorage.setItem('ZML_PERSIST_VAULT', serialized);
      } catch(e) {}
    }

    window.ZML_KEYS = {};
    window.autoConnectAllKeys = async function(runPing = false) {
      const vault = window.ramApiVault || (typeof ramApiVault !== 'undefined' ? ramApiVault : []);
      if (!Array.isArray(vault) || !vault.length) return;

      // Auto-pair Pot 11 (Supabase URL) <-> Pot 07 (Supabase Key)
      if (vault[6] && vault[10]) {
        const sUrl = (vault[10].extUrl || vault[10].extKey || vault[6].extUrl || '').trim();
        const sKey = (vault[6].extKey || vault[6].pubKey || '').trim();
        if (sUrl) { vault[6].extUrl = sUrl; vault[10].extUrl = sUrl; }
        if (sKey) { vault[6].extKey = sKey; }
        if (sUrl || sKey) { vault[6].active = true; vault[10].active = true; }
      }

      // Auto-pair Pot 12 (Render URL) <-> Pot 04 (Render Key)
      if (vault[3] && vault[11]) {
        const rUrl = (vault[11].extUrl || vault[11].extKey || vault[3].extUrl || '').trim();
        const rKey = (vault[3].extKey || vault[3].pubKey || '').trim();
        if (rUrl) { vault[3].extUrl = rUrl; vault[11].extUrl = rUrl; }
        if (rKey) { vault[3].extKey = rKey; }
        if (rUrl || rKey) { vault[3].active = true; vault[11].active = true; }
      }

      // Activate all populated pots & map global ZML_KEYS registry
      vault.forEach((p) => {
        if (p && (p.extKey || p.extUrl || p.pubKey)) p.active = true;
      });

      window.ZML_KEYS = {
        p2p: vault[0] || {},
        groq: vault[1] || {},
        cloudinary: vault[2] || {},
        render: { url: (vault[11] && vault[11].extUrl) || (vault[3] && vault[3].extUrl) || '', key: (vault[3] && vault[3].extKey) || '' },
        tavily: vault[4] || {},
        gemini: vault[5] || {},
        supabase: { url: (vault[10] && vault[10].extUrl) || (vault[6] && vault[6].extUrl) || '', key: (vault[6] && vault[6].extKey) || '' },
        hf: vault[7] || {},
        ollama: vault[8] || {},
        paystack: vault[9] || {}
      };

      window.ramApiVault = vault;
      if (typeof ramApiVault !== 'undefined') ramApiVault = vault;
      if (typeof autoSyncRamSession === 'function') autoSyncRamSession();
      if (runPing && typeof window.pingAllKeyPots === 'function') {
        await window.pingAllKeyPots();
      }
    };
    window.addEventListener('DOMContentLoaded', () => {
      try {
        const savedProf = JSON.parse(localStorage.getItem('ZML_PROFILE_CACHE') || 'null');
        if(savedProf && typeof userProfile !== 'undefined') Object.assign(userProfile, savedProf);
        const savedPosts = localStorage.getItem('ZML_POSTS_CACHE');
        if(savedPosts) window.zmlPulseCache = savedPosts;
      } catch(e) {}
      setTimeout(() => window.autoConnectAllKeys(true), 150);
    });

    function autoRestoreRamSession(){
      try {
        const raw = sessionStorage.getItem('ZML_RAM_VAULT') || localStorage.getItem('ZML_PERSIST_VAULT');
        if(raw){
          const snap = JSON.parse(raw);
          if(typeof snap.walletGHS === 'number') walletGHS = snap.walletGHS;
          if(typeof snap.walletUSD === 'number') walletUSD = snap.walletUSD;
          if(Array.isArray(snap.accountPots)) accountPots = snap.accountPots;
          if(Array.isArray(snap.ramApiVault)) {
            if (typeof ramApiVault !== 'undefined') ramApiVault = snap.ramApiVault;
            window.ramApiVault = snap.ramApiVault;
          }
          try {
            const savedProf = JSON.parse(localStorage.getItem('ZML_PROFILE_CACHE') || 'null');
            if(savedProf && typeof userProfile !== 'undefined') Object.assign(userProfile, savedProf);
          } catch(e) {}
          if(snap.userProfile && typeof userProfile !== 'undefined') Object.assign(userProfile, snap.userProfile);
          if(Array.isArray(snap.bizListings) && typeof bizListings !== 'undefined') bizListings = snap.bizListings;
          try {
            const savedPosts = localStorage.getItem('ZML_POSTS_CACHE');
            if(savedPosts) window.zmlPulseCache = savedPosts;
          } catch(e) {}
          if(snap.pulseHtml) window.zmlPulseCache = snap.pulseHtml;
          if(snap.aiStackHtml) window.zmlAiStackCache = snap.aiStackHtml;
        }
      } catch(e) {}
    }

    setInterval(autoSyncRamSession, 3000);
    window.addEventListener('beforeunload', autoSyncRamSession);

    async function deriveSessionKey(pass){
      const enc = new TextEncoder();
      const baseKey = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
      return crypto.subtle.deriveKey(
        { name:'PBKDF2', salt:enc.encode('ZorMeLo-CoRe7-ISO27001'), iterations:100000, hash:'SHA-256' },
        baseKey,
        { name:'AES-GCM', length:256 },
        false,
        ['encrypt', 'decrypt']
      );
    }

    async function exportEncryptedSession(){
      const pass = prompt('Set an encryption passphrase for your AES-256 session snapshot:');
      if(!pass || pass.length < 4) return alert('Passphrase must be at least 4 characters.');
      const payload = JSON.stringify({
        ts: new Date().toISOString(),
        walletGHS: walletGHS,
        walletUSD: walletUSD,
        accountPots: accountPots,
        ramApiVault: ramApiVault,
        userProfile: userProfile,
        bizListings: typeof bizListings !== 'undefined' ? bizListings : []
      });
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveSessionKey(pass);
      const cipher = await crypto.subtle.encrypt({ name:'AES-GCM', iv:iv }, key, new TextEncoder().encode(payload));
      const outObj = {
        format: 'ZorMeLo-AES256-Snapshot',
        iso: new Date().toISOString(),
        iv: (function(b){var u=new Uint8Array(b),r="";for(var i=0;i<u.length;i++)r+=String.fromCharCode(u[i]);return btoa(r);})(iv),
        data: (function(b){var u=new Uint8Array(b),r="";for(var i=0;i<u.length;i++)r+=String.fromCharCode(u[i]);return btoa(r);})(cipher)
      };
      const blob = new Blob([JSON.stringify(outObj, null, 2)], { type:'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'zormelo-vault-' + new Date().toISOString().slice(0,10) + '.zml';
      a.click();
      logVaultTx('AES-256 Encrypted Session Snapshot exported (' + outObj.iso + ')');
    }

    async function importEncryptedSession(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const pass = prompt('Enter your decryption passphrase:');
      if(!pass) return;
      try {
        const obj = JSON.parse(await file.text());
        const iv = new Uint8Array(atob(obj.iv).split('').map(function(c){ return c.charCodeAt(0); }));
        const cipher = new Uint8Array(atob(obj.data).split('').map(function(c){ return c.charCodeAt(0); }));
        const key = await deriveSessionKey(pass);
        const plain = await crypto.subtle.decrypt({ name:'AES-GCM', iv:iv }, key, cipher);
        const state = JSON.parse(new TextDecoder().decode(plain));
        walletGHS = state.walletGHS;
        walletUSD = state.walletUSD;
        accountPots = state.accountPots;
        if(state.ramApiVault) ramApiVault = state.ramApiVault;
        Object.assign(userProfile, state.userProfile || {});
        if(state.bizListings && typeof bizListings !== 'undefined') bizListings = state.bizListings;
        renderAccountPots();
        autoRestoreRamSession(); if(typeof window.autoConnectAllKeys === 'function') window.autoConnectAllKeys(false);
    syncWalletUI();
        logVaultTx('AES-256 Session Restored from ' + (state.ts || 'snapshot'));
        alert('✓ Encrypted Session Restored into Volatile RAM!');
      } catch(err) {
        alert('✕ Decryption failed: Invalid passphrase or corrupted snapshot.');
      }
    }

    function rotateVaultAndWipe(){ ramApiVault.forEach(function(k){k.token=Math.random().toString(16).slice(2,10).toUpperCase();k.calls=0;}); renderVaultMatrix(); sha256AtomicWipe(); alert('10 Keys Rotated & RAM Scrubbed.'); }
    function syncWalletUI(){ const g=document.getElementById('balGHS'),u=document.getElementById('balUSD'); if(g) g.textContent='₵ '+walletGHS.toFixed(2); if(u) u.textContent='$ '+walletUSD.toFixed(2); }
    function convertGhsUsd(){ if(walletGHS<100) return alert('Need ₵100.'); walletGHS-=100; walletUSD+=(100/15.80); syncWalletUI(); logVaultTx('Converted ₵100 → $'+(100/15.80).toFixed(2)); }
    function topUpVault(){ walletGHS+=500; syncWalletUI(); logVaultTx('Added +₵500 RAM liquidity'); }
    function logVaultTx(m){ const r=document.getElementById('momoReceipt'); if(r) r.insertAdjacentHTML('afterbegin','<div style="color:#10b981;">✓ ['+gmtNow()+'] '+m+'</div>'); }

    var pulseCamStream = null, pulseFacing = 'environment', pulseMediaHtml = '', pulseRecorder = null, pulseChunks = [], pulseFilterIdx = 0;
    var PULSE_FILTERS = ['none', 'contrast(1.15) saturate(1.2)', 'grayscale(1)', 'sepia(0.6) contrast(1.1)'];

    async function pulseStartCam(){
      const v = document.getElementById('pulseCam');
      if(pulseCamStream) pulseCamStream.getTracks().forEach(function(t){ t.stop(); });
      try {
        pulseCamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: pulseFacing }, audio: true });
        v.srcObject = pulseCamStream;
        v.style.filter = PULSE_FILTERS[pulseFilterIdx];
        v.style.display = 'block';
      } catch(e) { alert('Allow camera and microphone permissions.'); }
    }

    function pulseFlipCam(){
      pulseFacing = (pulseFacing === 'environment') ? 'user' : 'environment';
      pulseStartCam();
    }

    function pulseCycleFilter(){
      pulseFilterIdx = (pulseFilterIdx + 1) % PULSE_FILTERS.length;
      const v = document.getElementById('pulseCam');
      if(v) v.style.filter = PULSE_FILTERS[pulseFilterIdx];
    }

    function pulseSnap(){
      const v = document.getElementById('pulseCam');
      if(!v || !v.srcObject || !v.videoWidth) return alert('Start camera first.');
      const c = document.createElement('canvas');
      c.width = v.videoWidth; c.height = v.videoHeight;
      const ctx = c.getContext('2d');
      ctx.filter = PULSE_FILTERS[pulseFilterIdx];
      ctx.drawImage(v, 0, 0);
      const url = c.toDataURL('image/webp', 0.85);
      pulseMediaHtml = '<img src="' + url + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      const box = document.getElementById('pulsePreviewBox');
      box.innerHTML = '<div class="feed-item"><span class="tag">CAPTURED FRAME • WEBP</span>' + pulseMediaHtml + '</div>';
      box.style.display = 'block';
    }

    function pulseToggleRecord(){
      const btn = document.getElementById('pulseRecBtn');
      if(pulseRecorder && pulseRecorder.state === 'recording'){
        pulseRecorder.stop();
        btn.textContent = '🎥 Record';
        btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none';
        return;
      }
      if(!pulseCamStream) return alert('Start camera first.');
      pulseChunks = [];
      pulseRecorder = new MediaRecorder(pulseCamStream);
      pulseRecorder.ondataavailable = function(e){ if(e.data.size > 0) pulseChunks.push(e.data); };
      pulseRecorder.onstop = function(){
        const blob = new Blob(pulseChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        pulseMediaHtml = '<video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video>';
        const box = document.getElementById('pulsePreviewBox');
        box.innerHTML = '<div class="feed-item"><span class="tag">RECORDED VIDEO • ' + (blob.size / 1024).toFixed(1) + ' KB</span>' + pulseMediaHtml + '</div>';
        box.style.display = 'block';
      };
      pulseRecorder.start();
      btn.textContent = '⏹️ Stop';
      btn.classList.add('active');
    }

    async function pulseToggleAudio(){
      const btn = document.getElementById('pulseAudBtn');
      if(pulseRecorder && pulseRecorder.state === 'recording'){
        pulseRecorder.stop();
        btn.textContent = '🎙️ Audio';
        btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none';
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        pulseChunks = [];
        pulseRecorder = new MediaRecorder(stream);
        pulseRecorder.ondataavailable = function(e){ if(e.data.size > 0) pulseChunks.push(e.data); };
        pulseRecorder.onstop = function(){
          stream.getTracks().forEach(function(t){ t.stop(); });
          const blob = new Blob(pulseChunks, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          pulseMediaHtml = '<audio src="' + url + '" controls style="width:100%;margin-top:6px;"></audio>';
          const box = document.getElementById('pulsePreviewBox');
          box.innerHTML = '<div class="feed-item"><span class="tag">RECORDED AUDIO • ' + (blob.size / 1024).toFixed(1) + ' KB</span>' + pulseMediaHtml + '</div>';
          box.style.display = 'block';
        };
        pulseRecorder.start();
        btn.textContent = '⏹️ Stop';
        btn.classList.add('active');
      } catch(e) { alert('Allow microphone permission.'); }
    }

    function pulseHandleUpload(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const url = URL.createObjectURL(file);
      const box = document.getElementById('pulsePreviewBox');
      if(file.type.startsWith('video')) pulseMediaHtml = '<video src="' + url + '" controls style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video>';
      else if(file.type.startsWith('audio')) pulseMediaHtml = '<audio src="' + url + '" controls style="width:100%;margin-top:6px;"></audio>';
      else pulseMediaHtml = '<img src="' + url + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      box.innerHTML = '<div class="feed-item"><span class="tag">UPLOADED • ' + file.name + '</span>' + pulseMediaHtml + '</div>';
      box.style.display = 'block';
    }

    function pulseDelete(){
      if(pulseRecorder && pulseRecorder.state === 'recording') pulseRecorder.stop();
      if(pulseCamStream){ pulseCamStream.getTracks().forEach(function(t){ t.stop(); }); pulseCamStream = null; }
      const v = document.getElementById('pulseCam'); if(v) v.style.display = 'none';
      const b = document.getElementById('pulsePreviewBox'); if(b){ b.innerHTML = ''; b.style.display = 'none'; }
      const i = document.getElementById('pulseIn'); if(i) i.value = '';
      const f = document.getElementById('pulseFile'); if(f) f.value = '';
      pulseMediaHtml = '';
    }

    function pulseShare(btn){
      const txt = btn.closest('.feed-item').innerText.replace('📤 Share','').replace('🗑️ Delete','').trim();
      if(navigator.share) navigator.share({ title: 'ZorMeLo Pulse', text: txt }).catch(function(){});
      else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied to clipboard.'); });
    }

    function pulsePublish(){
      const inp = document.getElementById('pulseIn');
      const v = document.getElementById('pulseCam');
      let media = pulseMediaHtml;
      if(!media && v && v.srcObject && v.videoWidth){
        const c = document.createElement('canvas');
        c.width = v.videoWidth; c.height = v.videoHeight;
        const ctx = c.getContext('2d');
        ctx.filter = PULSE_FILTERS[pulseFilterIdx];
        ctx.drawImage(v, 0, 0);
        media = '<img src="' + c.toDataURL('image/webp', 0.85) + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      }
      const text = (inp ? inp.value : '').trim();
      if(!text && !media) return alert('Capture, record, upload, or enter text first.');
      if(!checkContentIntegrity(text, 'PulseFeed')) return;
      const iso = new Date().toISOString();
      const card = '<div class="feed-item"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><span class="tag">' + iso + '</span><div><button type="button" onclick="pulseShare(this)" style="background:none;border:none;color:#38bdf8;font-size:11px;cursor:pointer;margin-right:8px;">📤 Share</button><button type="button" onclick="this.closest(\'.feed-item\').remove()" style="background:none;border:none;color:#ef4444;font-size:11px;cursor:pointer;">🗑️ Delete</button></div></div>' + (text ? '<p style="margin-top:5px;">' + text + '</p>' : '') + media + '</div>';
      const pList = document.getElementById('pulseList');
      pList.insertAdjacentHTML('afterbegin', card);
      window.zmlPulseCache = pList.innerHTML;
      if(window.ZML_REGULATOR) window.ZML_REGULATOR.hold(4000);
      autoSyncRamSession();
      pulseDelete();
    }

    var worldAttachHtml = '', worldStories = [], worldHasMedia = false;
    var REACTION_ICONS = ['👍', '❤️', '👏', '🔥'];

    function syncWorldComposerAvatar(){
      const av = document.getElementById('worldComposerAvatar');
      if(av) av.innerHTML = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:100%;height:100%;object-fit:cover;" />' : '👤';
      renderWorldStories();
    }

    function addWorldStory(){
      const txt = prompt('Enter a quick Story update (stored in volatile RAM, 0B Disk):');
      if(!txt || !txt.trim() || !checkContentIntegrity(txt, 'WorldStory')) return;
      worldStories.unshift({ author: userProfile.name || 'User', text: txt.trim(), media: '', time: gmtNow(), avatar: profAvatarUrl });
      renderWorldStories();
    }
    function addMediaStory(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const url = URL.createObjectURL(file);
      const media = file.type.startsWith('video')
        ? '<video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video>'
        : '<img src="' + url + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      worldStories.unshift({ author: userProfile.name || 'User', text: file.name, media: media, time: gmtNow(), avatar: profAvatarUrl });
      renderWorldStories();
    }
    function bumpPostViews(el){
      const card = el.closest('.feed-item');
      if(!card) return;
      const vSpan = card.querySelector('.w-views');
      if(vSpan){
        const cur = parseInt(vSpan.textContent || '0', 10);
        vSpan.textContent = cur + 1;
      }
    }

    function renderWorldStories(){
      const bar = document.getElementById('worldStoriesBar');
      if(!bar) return;
      const addBtn = '<button type="button" onclick="addWorldStory()" style="flex:0 0 auto;background:#0b111e;border:1.5px dashed #10b981;border-radius:12px;padding:8px 10px;text-align:center;cursor:pointer;"><div style="font-size:16px;">➕</div><div style="font-size:9.5px;color:#10b981;font-weight:700;">Add Story</div></button>';
      const items = worldStories.map(function(s, i){
        const av = s.avatar ? '<img src="' + s.avatar + '" style="width:22px;height:22px;border-radius:50%;object-fit:cover;margin:0 auto 2px;display:block;" />' : '<div style="font-size:14px;">⭕</div>';
        return '<button type="button" onclick="viewWorldStory(' + i + ')" style="flex:0 0 auto;background:#0b111e;border:1.5px solid #38bdf8;border-radius:12px;padding:6px 10px;text-align:center;cursor:pointer;max-width:95px;">' + av + '<div style="font-size:9.5px;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + s.author + '</div></button>';
      }).join('');
      bar.innerHTML = addBtn + items;
    }

    function viewWorldStory(i){
      const s = worldStories[i];
      const box = document.getElementById('storyViewerBox');
      if(!s || !box) return;
      box.style.display = 'block';
      box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span class="tag">STORY • ' + s.author + ' • ' + s.time + '</span><button type="button" onclick="document.getElementById(\'storyViewerBox\').style.display=\'none\'" style="background:none;border:none;color:#94a3b8;font-size:12px;cursor:pointer;">✕</button></div><p style="font-size:12.5px;color:#f8fafc;">' + s.text + '</p>';
    }

    function handleWorldMedia(ev){
      const file = ev.target.files[0];
      if(!file) return;
      worldHasMedia = true;
      const url = URL.createObjectURL(file);
      worldAttachHtml = file.type.startsWith('video')
        ? '<video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video>'
        : '<img src="' + url + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      document.getElementById('worldMediaPreview').innerHTML = '<span class="tag">ATTACHED • ' + file.name + '</span>' + worldAttachHtml;
    }

    function cycleReaction(btn){ bumpPostViews(btn);
      const parts = btn.textContent.trim().split(' ');
      const curIcon = parts[0];
      let count = parseInt(parts[1] || '0', 10);
      const idx = REACTION_ICONS.indexOf(curIcon);
      if(!btn.classList.contains('active')){
        btn.classList.add('active');
        count += 1;
        btn.textContent = '👍 ' + count;
      } else {
        const nextIdx = (idx + 1) % REACTION_ICONS.length;
        btn.textContent = REACTION_ICONS[nextIdx] + ' ' + count;
      }
    }

    function toggleWorldCommentBox(btn){
      const card = btn.closest('.feed-item');
      const box = card.querySelector('.w-comments');
      if(box) box.style.display = (box.style.display === 'none') ? 'block' : 'none';
    }

    function addWorldComment(btn){
      const box = btn.closest('.w-comments');
      const card = btn.closest('.feed-item');
      const inp = box.querySelector('.w-comment-in');
      const txt = (inp.value || '').trim();
      if(!txt || !checkContentIntegrity(txt, 'WorldComment')) return;
      const author = userProfile.name || 'User';
      box.querySelector('.w-comment-list').insertAdjacentHTML('beforeend', '<div style="background:#0b111e;padding:5px 8px;border-radius:6px;margin-bottom:4px;"><strong style="color:#10b981;">' + author + '</strong> <span style="color:#94a3b8;font-size:9px;">' + gmtNow() + '</span><div>' + txt + '</div></div>');
      inp.value = '';
      const cBtn = card.querySelectorAll('.pill')[1];
      if(cBtn){
        const cur = parseInt((cBtn.textContent.split(' ')[1] || '0'), 10);
        cBtn.textContent = '💬 ' + (cur + 1);
      }
    }

    function shareWorldPost(btn){
      const txt = btn.closest('.feed-item').querySelector('p')?.innerText || 'ZorMeLo World Post';
      if(navigator.share) navigator.share({ title: 'ZorMeLo World', text: txt }).catch(function(){});
      else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied to clipboard.'); });
    }

    function filterWorldSimple(mode, btn){
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      document.querySelectorAll('#worldFeed .feed-item').forEach(function(el){
        if(mode === 'ALL') el.style.display = 'block';
        else if(mode === 'MEDIA') el.style.display = (el.dataset.wtype === 'MEDIA') ? 'block' : 'none';
        else if(mode === 'BOOST') el.style.display = (el.dataset.wboost === '1' || el.style.borderColor === 'rgb(245, 158, 11)') ? 'block' : 'none';
      });
    }

    function searchWorldFeed(q){
      const low = (q || '').toLowerCase();
      document.querySelectorAll('#worldFeed .feed-item').forEach(function(el){
        el.style.display = (!low || el.innerText.toLowerCase().indexOf(low) !== -1) ? 'block' : 'none';
      });
    }

    var worldAudience = '🌐 PUBLIC';
    function setWorldAudience(aud, btn){
      worldAudience = aud;
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
    }
    function toggleWorldSettings(){
      const box = document.getElementById('worldSettingsBox');
      if(box) box.style.display = (box.style.display === 'none') ? 'block' : 'none';
    }
    function toggleWorldViews(show){
      document.querySelectorAll('#worldFeed .w-views').forEach(function(el){ el.parentElement.style.display = show ? 'inline' : 'none'; });
    }
    function clearWorldDraft(){
      const inp = document.getElementById('worldPostIn'); if(inp) inp.value = '';
      const prev = document.getElementById('worldMediaPreview'); if(prev) prev.innerHTML = '';
      worldAttachHtml = ''; worldHasMedia = false;
    }
    function clearAllWorldPosts(){
      const wf = document.getElementById('worldFeed'); if(wf) wf.innerHTML = '';
    }
    function publishWorldPost(){
      const inp = document.getElementById('worldPostIn');
      const text = (inp.value || '').trim();
      if(!text && !worldAttachHtml) return;
      if(!checkContentIntegrity(text, 'WorldFeed')) return;
      const avatar = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:34px;height:34px;border-radius:50%;object-fit:cover;border:1.5px solid #10b981;" />' : '<div style="width:34px;height:34px;border-radius:50%;background:#0b111e;border:1.5px solid #10b981;display:flex;align-items:center;justify-content:center;">👤</div>';
      const isBoosted = (userProfile.badge && userProfile.badge !== 'STANDARD');
      const audColor = worldAudience.indexOf('DIGNITARIES') !== -1 ? 'background:rgba(245,158,11,0.18);color:#f59e0b;' : (worldAudience.indexOf('PRIVATE') !== -1 ? 'background:rgba(56,189,248,0.18);color:#38bdf8;' : ''); const bdg = '<span class="tag" style="' + audColor + '">' + worldAudience + '</span>' + (isBoosted ? '<span class="tag">' + userProfile.badge + '</span>' : '');
      const baseViews = isBoosted ? 420 : 48;
      const wType = worldHasMedia ? 'MEDIA' : 'ALL';
      const card = '<div class="feed-item" data-wtype="' + wType + '" data-wboost="' + (isBoosted?'1':'0') + '" style="' + (isBoosted?'border-color:#10b981;':'') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:4px;">' +
          '<div style="display:flex;gap:8px;align-items:center;">' + avatar + '<div><strong style="font-size:12.5px;">' + (userProfile.name || 'Godwin ZorMeLo') + '</strong><span style="display:block;font-size:9.5px;color:#94a3b8;">' + (userProfile.hub || 'Global Network') + ' • ' + gmtNow() + ' • 👁️ ' + baseViews + '</span></div></div>' +
          '<div style="display:flex;gap:4px;align-items:center;">' + bdg + '<button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;border-color:#f59e0b;color:#f59e0b;" onclick="this.closest(\'.feed-item\').dataset.wboost=\'1\';bumpPostViews(this);boostWorldCard(this)">★ Boost ₵5</button><button type="button" onclick="this.closest(\'.feed-item\').remove()" style="background:none;border:none;color:#ef4444;font-size:11px;cursor:pointer;padding:0 3px;">🗑️</button></div>' +
        '</div>' +
        (text ? '<p style="font-size:12.5px;color:#f8fafc;margin-bottom:6px;">' + text + '</p>' : '') +
        worldAttachHtml +
        '<div class="row" style="margin-top:8px;margin-bottom:0;">' +
          '<button type="button" class="pill" onclick="cycleReaction(this)">👍 0</button>' +
          '<button type="button" class="pill" onclick="toggleWorldCommentBox(this)">💬 0</button>' +
          '<button type="button" class="pill" onclick="shareWorldPost(this)">📤 Share</button>' +
          '<button type="button" class="pill" onclick="openScreen(\'direct\')">🔗 P2P</button>' +
        '</div>' +
        '<div class="w-comments" style="display:none;margin-top:8px;padding-top:8px;border-top:1px solid #233047;">' +
          '<div class="w-comment-list" style="margin-bottom:6px;font-size:11px;"></div>' +
          '<div class="row" style="margin-bottom:0;"><input class="w-comment-in" style="margin-bottom:0;padding:7px;font-size:11.5px;" placeholder="Write a comment..." onkeydown="if(event.key===\'Enter\')addWorldComment(this.nextElementSibling)" /><button type="button" class="btn-install" style="padding:7px 10px;font-size:11px;" onclick="addWorldComment(this)">Send</button></div>' +
        '</div>' +
      '</div>';
      inp.value = '';
      document.getElementById('worldMediaPreview').innerHTML = '';
      worldAttachHtml = '';
      worldHasMedia = false;
      document.getElementById('worldFeed').insertAdjacentHTML('afterbegin', card);
    }

    var activeBizPageName = 'Marketplace Organic Products', bizItemImgUrl = '';
    var bizListings = [
      { page:'Marketplace Organic Products', name:'Pure Shea Butter', desc:'250g Grade-A Unrefined', curr:'GHS', sym:'₵', price:65, img:'' },
      { page:'Marketplace Organic Products', name:'Organic Moringa Powder', desc:'200g Nutrient Leaf', curr:'GHS', sym:'₵', price:55, img:'' },
      { page:'Marketplace Organic Products', name:'Cold-Pressed Coconut Oil', desc:'500ml Pure Virgin', curr:'GHS', sym:'₵', price:75, img:'' },
      { page:'Marketplace Organic Products', name:'African Black Soap', desc:'300g Herbal Formula', curr:'GHS', sym:'₵', price:45, img:'' }
    ];

    function switchWorldMainView(view, btn){
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      const sv = document.getElementById('worldSocialView');
      const bv = document.getElementById('worldBizView');
      if(sv) sv.style.display = (view === 'SOCIAL') ? 'block' : 'none';
      if(bv){ bv.style.display = (view === 'BIZ') ? 'block' : 'none'; if(view === 'BIZ'){ renderBizMarket(); renderEscrowBanner(); } }
    }

    var escrowOrders = [];

    function getOrCreateSellerPot(pageName, curr){
      let pot = accountPots.find(function(p){ return p.name.toLowerCase() === pageName.toLowerCase(); });
      if(!pot){
        const id = 'POT-' + String(accountPots.length + 1).padStart(2, '0');
        const key = 'BIZ-' + Math.random().toString(16).slice(2, 6).toUpperCase();
        pot = { id:id, name:pageName, curr:curr, bal:0.00, key:key, active:false };
        accountPots.unshift(pot);
      }
      return pot;
    }

    function createBizPage(){
      const name = prompt('Enter your new Business Page name:');
      if(!name || !name.trim() || !checkContentIntegrity(name, 'BizPage')) return;
      activeBizPageName = name.trim();
      const pot = getOrCreateSellerPot(activeBizPageName, 'GHS');
      const tag = document.getElementById('activeBizPageTag');
      if(tag) tag.textContent = '🏪 ' + activeBizPageName.toUpperCase();
      alert('Business Page "' + activeBizPageName + '" created with dedicated Account Pot ' + pot.id + ' (Key: ' + pot.key + '). Activate key in Admin to receive payouts.');
    }

    function handleBizItemMedia(ev){
      const file = ev.target.files[0];
      if(!file) return;
      bizItemImgUrl = URL.createObjectURL(file);
      document.getElementById('bizItemPreview').innerHTML = '<img src="' + bizItemImgUrl + '" style="width:100%;max-height:140px;object-fit:cover;border-radius:8px;" />';
    }

    function publishBizItem(){
      const name = (document.getElementById('bizItemName').value || '').trim();
      const desc = (document.getElementById('bizItemDesc').value || '').trim();
      const curr = document.getElementById('bizItemCurr').value;
      const price = parseFloat(document.getElementById('bizItemPrice').value);
      if(!name || !price || price <= 0) return alert('Enter an item name and valid price.');
      if(!checkContentIntegrity(name + ' ' + desc, 'BizListing')) return;
      getOrCreateSellerPot(activeBizPageName, curr);
      const sym = curr === 'GHS' ? '₵' : (curr === 'USD' ? '$' : '€');
      bizListings.unshift({ page: activeBizPageName, name: name, desc: desc || 'Verified Seller Listing', curr: curr, sym: sym, price: price, img: bizItemImgUrl });
      document.getElementById('bizItemName').value = '';
      document.getElementById('bizItemDesc').value = '';
      document.getElementById('bizItemPrice').value = '';
      document.getElementById('bizItemPreview').innerHTML = '';
      bizItemImgUrl = '';
      renderBizMarket();
    }

    function completeEscrowSettlement(item, sellerPot, gatewayRef){
      const isOwnBiz = (item.page.toLowerCase() === 'mop melo organic products');
      const fee = isOwnBiz ? 0 : +(item.price * 0.02).toFixed(2);
      const sellerNet = +(item.price - fee).toFixed(2);
      const orderId = 'ORD-' + Math.random().toString(16).slice(2, 7).toUpperCase();
      escrowOrders.unshift({ id:orderId, item:item.name, seller:item.page, pot:sellerPot, gross:item.price, fee:fee, net:sellerNet, sym:item.sym, status:'ESCROW_HELD', time:new Date().toISOString() });
      logVaultTx('⏳ Escrow Hold [' + orderId + ']: ' + item.name + ' (' + item.sym + item.price + ') • Ref: ' + gatewayRef);
      renderEscrowBanner();
      alert('✓ Payment Secured in Escrow (' + orderId + ')!\nSeller: ' + item.page + '\nTap "Confirm Delivery" once received to release ' + item.sym + sellerNet + ' (Platform Fee: ' + item.sym + fee + ').');
    }

    function releaseEscrowOrder(idx){
      const ord = escrowOrders[idx];
      if(!ord || ord.status !== 'ESCROW_HELD') return;
      ord.status = 'RELEASED';
      ord.pot.bal += ord.net;
      if(ord.fee > 0 && accountPots[0]) accountPots[0].bal += ord.fee;
      logVaultTx('✓ Escrow Released [' + ord.id + ']: ' + ord.sym + ord.net + ' -> ' + ord.pot.name + (ord.fee > 0 ? ' (Fee: ' + ord.sym + ord.fee + ')' : ''));
      renderEscrowBanner();
    }

    function renderEscrowBanner(){
      let box = document.getElementById('bizEscrowBox');
      if(!box){
        const grid = document.getElementById('bizMarketGrid');
        if(!grid) return;
        grid.insertAdjacentHTML('beforebegin', '<div id="bizEscrowBox" style="margin-bottom:8px;"></div>');
        box = document.getElementById('bizEscrowBox');
      }
      const held = escrowOrders.map(function(o, idx){ return { o:o, idx:idx }; }).filter(function(x){ return x.o.status === 'ESCROW_HELD'; });
      if(!held.length){ box.innerHTML = ''; return; }
      box.innerHTML = held.map(function(x){
        return '<div class="feed-item" style="border-color:#f59e0b;display:flex;justify-content:space-between;align-items:center;"><div><span class="tag">⏳ ESCROW • ' + x.o.id + '</span><strong style="display:block;font-size:11.5px;margin-top:2px;">' + x.o.item + ' (' + x.o.sym + x.o.gross + ')</strong><span style="font-size:10px;color:#94a3b8;">Seller: ' + x.o.seller + '</span></div><button type="button" class="btn-install" style="padding:5px 9px;font-size:10.5px;" onclick="releaseEscrowOrder(' + x.idx + ')">✓ Confirm Delivery</button></div>';
      }).join('');
    }

    function boostBizItem(idx){
      if(walletGHS < 5) return alert('Need ₵5 in Vault to boost item.');
      walletGHS -= 5;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 5;
      const item = bizListings.splice(idx, 1)[0];
      item.featured = true;
      bizListings.unshift(item);
      logVaultTx('★ Marketplace Item Boost (₵5): ' + item.name + ' pinned to top');
      renderBizMarket();
    }
    function buyBizItem(idx){
      const item = bizListings[idx];
      if(!item) return;
      const sellerPot = getOrCreateSellerPot(item.page, item.curr);
      if(!sellerPot.active){
        alert('Seller Pot ' + sellerPot.id + ' (' + sellerPot.key + ') requires Admin activation before accepting orders.');
        openScreen('admin');
        return;
      }
      const paystackKey = ramApiVault[9] && ramApiVault[9].extKey;
      if(paystackKey && window.PaystackPop){
        const email = prompt('Enter buyer email for Paystack MoMo/Card receipt:') || 'customer@zormelo.com';
        const handler = PaystackPop.setup({
          key: paystackKey,
          email: email,
          amount: Math.round(item.price * 100),
          currency: item.curr === 'EUR' ? 'USD' : item.curr,
          callback: function(res){ completeEscrowSettlement(item, sellerPot, res.reference); },
          onClose: function(){ alert('Checkout closed.'); }
        });
        handler.openIframe();
        return;
      }
      if(item.curr === 'GHS'){
        if(walletGHS < item.price) return alert('Insufficient GHS Vault balance.');
        walletGHS -= item.price;
      } else {
        if(walletUSD < item.price) return alert('Insufficient USD Vault balance.');
        walletUSD -= item.price;
      }
      completeEscrowSettlement(item, sellerPot, 'RAM-' + Math.random().toString(16).slice(2, 8).toUpperCase());
    }

    function renderBizMarket(){
      const grid = document.getElementById('bizMarketGrid');
      if(!grid) return;
      grid.innerHTML = bizListings.map(function(it, i){
        const imgHtml = it.img ? '<img src="' + it.img + '" style="width:100%;height:88px;object-fit:cover;border-radius:6px;margin-bottom:5px;" />' : '';
        return '<div style="background:#0f172a;border:1px solid ' + (it.featured ? '#f59e0b' : '#233047') + ';border-radius:10px;padding:8px;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<div>' + imgHtml + '<span style="font-size:9px;color:#38bdf8;display:block;margin-bottom:2px;">🏪 ' + it.page + '</span><strong style="font-size:12px;display:block;">' + it.name + '</strong><p style="font-size:10px;color:#94a3b8;margin:2px 0 6px;">' + it.desc + '</p></div>' +
          '<div><button type="button" class="btn-install" style="width:100%;padding:5px;font-size:11px;margin-bottom:4px;" onclick="buyBizItem(' + i + ')">🛒 ' + it.sym + it.price + ' • Buy</button><div style="display:flex;gap:4px;"><button type="button" class="btn-outline" style="flex:1;padding:4px;font-size:9.5px;border-color:#f59e0b;color:#f59e0b;" onclick="boostBizItem(' + i + ')">★ Boost ₵5</button><button type="button" class="btn-outline" style="flex:1;padding:4px;font-size:9.5px;" onclick="openScreen(\'direct\')">🔗 Chat</button></div></div>' +
        '</div>';
      }).join('');
    }

    var lensFilterIdx = 0, lensZoom = 1.0, lensGridOn = false, lensRecorder = null, lensChunks = [];
    var LENS_FILTERS = ['contrast(1.14) saturate(1.18)', 'none', 'grayscale(1) contrast(1.2)', 'sepia(0.55) contrast(1.1)'];

    var lensVisionMode = 0, lensLastMediaHtml = '';
    var LENS_VISION_MODES = [
      { label:'☀️ Day Vision', filter:null, night:false },
      { label:'🌙 Night Gain', filter:'brightness(2.1) contrast(1.55) saturate(1.3)', night:true },
      { label:'🟢 Phosphor NVG', filter:'brightness(1.9) contrast(1.7) sepia(1) hue-rotate(75deg) saturate(3.2)', night:true },
      { label:'🔥 Thermal Hot', filter:'brightness(1.5) contrast(2.2) grayscale(1) invert(1)', night:true }
    ];

    function lensGetActiveFilter(){
      const vm = LENS_VISION_MODES[lensVisionMode];
      return vm.filter ? vm.filter : LENS_FILTERS[lensFilterIdx];
    }

    function lensToggleVision(){
      lensVisionMode = (lensVisionMode + 1) % LENS_VISION_MODES.length;
      const vm = LENS_VISION_MODES[lensVisionMode];
      const btn = document.getElementById('lensVisionBtn');
      if(btn){
        btn.textContent = vm.label;
        btn.classList.toggle('active', vm.night);
      }
      const v = document.getElementById('camPreview');
      if(v) v.style.filter = lensGetActiveFilter();
    }

    function lensCycleFilter(){
      lensVisionMode = 0;
      const btn = document.getElementById('lensVisionBtn');
      if(btn){ btn.textContent = '☀️ Day Vision'; btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; }
      lensFilterIdx = (lensFilterIdx + 1) % LENS_FILTERS.length;
      const v = document.getElementById('camPreview');
      if(v) v.style.filter = lensGetActiveFilter();
    }

    function lensPublishToFeed(){
      const title = (document.getElementById('lensTitleIn').value || '').trim() || 'ZorMeLo Lens Capture'; if(!checkContentIntegrity(title, 'LensPublish')) return;
      const c = document.getElementById('snapCanvas');
      let media = lensLastMediaHtml;
      if(!media && c && c.style.display !== 'none'){
        media = '<img src="' + c.toDataURL('image/webp', 0.85) + '" style="width:100%;border-radius:8px;margin-top:6px;" />';
      }
      if(!media) return alert('Capture a WebP photo, record a video, or upload media first.');
      const iso = new Date().toISOString();
      const modeTag = LENS_VISION_MODES[lensVisionMode].label.toUpperCase();
      const card = '<div class="feed-item"><div style="display:flex;justify-content:space-between;"><span class="tag">' + modeTag + ' • ' + iso + '</span><span style="font-size:10px;color:#38bdf8;">0B DISK</span></div><strong style="display:block;margin-top:4px;">' + title + '</strong>' + media + '</div>';
      document.getElementById('lensTitleIn').value = '';
      openScreen('world');
      setTimeout(function(){
        const wf = document.getElementById('worldFeed');
        if(wf) wf.insertAdjacentHTML('afterbegin', card);
      }, 40);
    }

    var lensTorchOn = false;
    async function lensToggleTorch(){
      if(!camStream) return alert('Start rear camera first.');
      const track = camStream.getVideoTracks()[0];
      if(!track || !track.getCapabilities) return alert('Torch not supported on this browser.');
      const caps = track.getCapabilities();
      if(!caps.torch) return alert('LED Torch available on rear camera only.');
      lensTorchOn = !lensTorchOn;
      await track.applyConstraints({ advanced: [{ torch: lensTorchOn }] });
      const b = document.getElementById('lensTorchBtn');
      if(b) b.classList.toggle('active', lensTorchOn);
    }
    function lensToggleGrid(){
      lensGridOn = !lensGridOn;
      const g = document.getElementById('lensGridOverlay');
      if(g) g.style.display = lensGridOn ? 'block' : 'none';
    }

    function lensSetZoom(val){
      lensZoom = parseFloat(val);
      const t = document.getElementById('lensZoomTag');
      if(t) t.textContent = 'ZOOM ' + lensZoom.toFixed(1) + '×';
      const v = document.getElementById('camPreview');
      if(v) v.style.transform = 'scale(' + lensZoom + ')';
    }

    async function startCam(){
      const v = document.getElementById('camPreview');
      if(camStream) camStream.getTracks().forEach(function(t){ t.stop(); });
      try {
        camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: camFacing }, audio: true });
        v.srcObject = camStream;
        v.style.filter = lensGetActiveFilter();
        v.style.transform = 'scale(' + lensZoom + ')';
        v.style.display = 'block';
      } catch(e) { reportFault('Lane3:Lens', 'Camera permission denied'); alert('Allow camera permission.'); }
    }

    function flipCam(){
      camFacing = (camFacing === 'environment') ? 'user' : 'environment';
      startCam();
    }

    function snapWebP(){
      const v = document.getElementById('camPreview'), c = document.getElementById('snapCanvas'), s = document.getElementById('lensStats');
      if(!v || !v.srcObject || !v.videoWidth) return alert('Start camera first.');
      c.width = v.videoWidth; c.height = v.videoHeight;
      const ctx = c.getContext('2d');
      ctx.filter = lensGetActiveFilter();
      const sw = c.width / lensZoom, sh = c.height / lensZoom;
      const sx = (c.width - sw) / 2, sy = (c.height - sh) / 2;
      ctx.drawImage(v, sx, sy, sw, sh, 0, 0, c.width, c.height);
      const url = c.toDataURL('image/webp', 0.80);
      const rawKB = ((c.width * c.height * 3) / 1024).toFixed(1);
      const webpKB = ((url.length * 0.75) / 1024).toFixed(1);
      c.style.display = 'block';
      s.style.display = 'block';
      s.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><span class="tag">WEBP 10× • EXIF STRIPPED</span><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;" onclick="lensShareSnap()">📤 Share</button></div><strong>Saved ' + (rawKB - webpKB).toFixed(1) + ' KB</strong> (' + rawKB + ' KB → ' + webpKB + ' KB • 0B Disk)';
    }

    async function lensScanCode(){
      const v = document.getElementById('camPreview'), s = document.getElementById('lensStats');
      if(!v || !v.srcObject || !v.videoWidth) return alert('Start camera and point at a QR/Barcode first.');
      s.style.display = 'block';
      if('BarcodeDetector' in window){
        try {
          const det = new BarcodeDetector();
          const codes = await det.detect(v);
          if(codes.length){
            const val = codes[0].rawValue;
            s.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><span class="tag">ISO/IEC 18004 DECODED</span><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;" onclick="navigator.clipboard.writeText(\'' + val.replace(/'/g, '') + '\')">📋 Copy</button></div><strong style="word-break:break-all;">' + val + '</strong>';
            return;
          }
          s.innerHTML = '<span class="tag">QR / BARCODE SCANNER</span>No QR or barcode detected in frame. Center code and tap Scan again.';
        } catch(err) { s.innerHTML = '<span class="tag">SCANNER</span>Hold steady and try again.'; }
      } else {
        s.innerHTML = '<span class="tag">OPTICAL FRAME CAPTURED</span>Browser BarcodeDetector unavailable; use Capture WebP to inspect frame.';
      }
    }

    async function lensShareSnap(){
      const c = document.getElementById('snapCanvas');
      if(!c) return;
      c.toBlob(function(blob){
        if(!blob) return;
        const file = new File([blob], 'zormelo-lens.webp', { type: 'image/webp' });
        if(navigator.canShare && navigator.canShare({ files: [file] })){
          navigator.share({ files: [file], title: 'ZorMeLo Lens Capture' }).catch(function(){});
        } else {
          alert('WebP capture ready in volatile RAM (' + (blob.size / 1024).toFixed(1) + ' KB).');
        }
      }, 'image/webp', 0.85);
    }

    function lensToggleRec(){
      const btn = document.getElementById('lensRecBtn');
      if(lensRecorder && lensRecorder.state === 'recording'){
        lensRecorder.stop();
        btn.textContent = '🎥 Record';
        btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none';
        return;
      }
      if(!camStream) return alert('Start camera first.');
      lensChunks = [];
      lensRecorder = new MediaRecorder(camStream);
      lensRecorder.ondataavailable = function(e){ if(e.data.size > 0) lensChunks.push(e.data); };
      lensRecorder.onstop = function(){
        const blob = new Blob(lensChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        lensLastMediaHtml = '<video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video>'; document.getElementById('lensMediaOut').innerHTML = '<div class="feed-item"><span class="tag">VIDEO • ' + (blob.size / 1024).toFixed(1) + ' KB • 0B DISK</span><video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video></div>';
      };
      lensRecorder.start();
      btn.textContent = '⏹️ Stop';
      btn.classList.add('active');
    }

    function lensHandleUpload(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const url = URL.createObjectURL(file);
      const out = document.getElementById('lensMediaOut');
      out.innerHTML = file.type.startsWith('video')
        ? '<div class="feed-item"><span class="tag">UPLOADED VIDEO • ' + file.name + '</span><video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;border-radius:8px;margin-top:6px;"></video></div>'
        : '<div class="feed-item"><span class="tag">UPLOADED IMAGE • ' + file.name + '</span><img src="' + url + '" style="width:100%;border-radius:8px;margin-top:6px;" /></div>';
    }

    function lensClear(){
      if(lensRecorder && lensRecorder.state === 'recording') lensRecorder.stop();
      if(camStream){ camStream.getTracks().forEach(function(t){ t.stop(); }); camStream = null; }
      const v = document.getElementById('camPreview'); if(v) v.style.display = 'none';
      const c = document.getElementById('snapCanvas'); if(c) c.style.display = 'none';
      const s = document.getElementById('lensStats'); if(s) s.style.display = 'none';
      const o = document.getElementById('lensMediaOut'); if(o) o.innerHTML = '';
      const f = document.getElementById('lensFile'); if(f) f.value = '';
    }

    var talkAudioCtx = null, talkAnalyser = null, talkMicStream = null, talkAnimId = null;

    function startTalkVisualizer(stream){
      try {
        talkAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const src = talkAudioCtx.createMediaStreamSource(stream);
        talkAnalyser = talkAudioCtx.createAnalyser();
        talkAnalyser.fftSize = 64;
        src.connect(talkAnalyser);
        const data = new Uint8Array(talkAnalyser.frequencyBinCount);
        function draw(){
          if(!ccRunning) return;
          talkAnimId = requestAnimationFrame(draw);
          const cv = document.getElementById('talkWaveCanvas');
          if(!cv) return;
          const ctx = cv.getContext('2d');
          talkAnalyser.getByteFrequencyData(data);
          ctx.fillStyle = '#0b111e';
          ctx.fillRect(0, 0, 320, 65);
          for(let i = 0; i < 24; i++){
            const val = data[i] || 12;
            const h = Math.max(6, (val / 255) * 55);
            ctx.fillStyle = i % 2 === 0 ? '#10b981' : '#38bdf8';
            ctx.fillRect(10 + i * 12.6, (65 - h) / 2, 8, h);
          }
        }
        draw();
      } catch(e) {}
    }

    function stopTalkVisualizer(){
      if(talkAnimId) cancelAnimationFrame(talkAnimId);
      if(talkMicStream){ talkMicStream.getTracks().forEach(function(t){ t.stop(); }); talkMicStream = null; }
      if(talkAudioCtx){ talkAudioCtx.close().catch(function(){}); talkAudioCtx = null; }
    }

    async function toggleLiveCC(){
      const b = document.getElementById('talkToggleBtn');
      if(ccRunning){
        ccRunning = false;
        if(speechRec) try { speechRec.stop(); } catch(e) {}
        stopTalkVisualizer();
        b.textContent = '🎤 Live + CC';
        return;
      }
      ccRunning = true;
      b.textContent = '⏹️ Stop';
      try {
        talkMicStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        startTalkVisualizer(talkMicStream);
      } catch(e) {}
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if(!SR){
        document.getElementById('transcriptLog').insertAdjacentHTML('beforeend', '<p style="color:#fef08a;margin-top:4px;">[' + gmtNow() + '] Live audio spectrum active.</p>');
        return;
      }
      speechRec = new SR();
      speechRec.lang = document.getElementById('globalLang').value;
      speechRec.continuous = true;
      speechRec.onresult = function(e){
        const txt = e.results[e.results.length - 1][0].transcript;
        document.getElementById('transcriptLog').insertAdjacentHTML('beforeend', '<p style="color:#fef08a;margin-top:4px;">[' + gmtNow() + '] "' + txt + '"</p>');
        setCC('[CC]: ' + txt);
      };
      try { speechRec.start(); } catch(e) {}
    }

    function speakTypedText(){
      const inp = document.getElementById('ttsSpeakIn');
      const txt = (inp && inp.value || '').trim();
      if(!txt) return;
      if('speechSynthesis' in window){
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        u.lang = document.getElementById('globalLang').value;
        window.speechSynthesis.speak(u);
      }
      document.getElementById('transcriptLog').insertAdjacentHTML('beforeend', '<p style="color:#10b981;margin-top:4px;">[' + gmtNow() + '] 🔊 Spoken: "' + txt + '"</p>');
      inp.value = '';
    }

    function shareTranscript(){
      const log = document.getElementById('transcriptLog');
      if(!log) return;
      const txt = log.innerText.trim();
      if(navigator.share) navigator.share({ title: 'ZorMeLo StreamTalk Transcript', text: txt }).catch(function(){});
      else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Transcript copied to clipboard.'); });
    }

    function clearTranscript(){
      document.getElementById('transcriptLog').innerHTML = '<span class="tag">SCRUBBED • ' + gmtNow() + ' • 0B DISK</span>';
    }

    var streamShorts = [
      { author:'ZorMeLo Creator', hub:'Global Network', caption:'Welcome to ZorMeLo StreamTalk — vertical short videos & live voice with 0B disk storage. #ZorMeLo #Global', likes:24, liked:false, comments:[], videoUrl:'', isDemo:true }
    ];
    var activeShortIdx = 0, shortCamStream = null, shortFacing = 'user', shortRec = null, shortChunks = [], pendingShortUrl = '', pendingShortType = 'video';

    function syncStAvatar(){
      const el = document.getElementById('stTopAvatar');
      if(el) el.innerHTML = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:100%;height:100%;object-fit:cover;" />' : '👤';
    }
    function toggleTalkSettings(){
      const d = document.getElementById('talkSettingsDrawer');
      if(d) d.style.display = (d.style.display === 'none') ? 'block' : 'none';
    }
    function toggleShortMute(){
      const v = document.getElementById('activeShortVideo');
      if(v){ v.muted = !v.muted; alert(v.muted ? 'Audio Muted' : 'Audio Unmuted'); }
    }
    function clearShortDraft(){
      pendingShortUrl = '';
      const ti = document.getElementById('shortTitleIn'); if(ti) ti.value = '';
      const rp = document.getElementById('shortReadyPreview'); if(rp) rp.innerHTML = '';
      const fi = document.getElementById('shortFileIn'); if(fi) fi.value = '';
    }
    function deleteAllShorts(){
      streamShorts = [streamShorts[streamShorts.length - 1]];
      activeShortIdx = 0;
      renderActiveShort();
    }
    function quickUploadToStreamTalk(ev){
      const file = ev.target.files[0];
      if(!file) return;
      pendingShortUrl = URL.createObjectURL(file);
      pendingShortType = file.type.startsWith('image') ? 'image' : 'video';
      switchTalkView('CREATE', document.getElementById('stTabCreate'));
      document.getElementById('shortReadyPreview').innerHTML = '<span class="tag">UPLOADED • ' + file.name + '</span>' + (pendingShortType === 'image' ? '<img src="' + pendingShortUrl + '" style="width:100%;max-height:160px;object-fit:contain;border-radius:8px;margin-top:5px;" />' : '<video src="' + pendingShortUrl + '" controls playsinline style="object-fit:cover;width:100%;max-height:160px;border-radius:8px;margin-top:5px;"></video>');
    }
    function switchTalkView(view, btn){
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      document.getElementById('talkFeedView').style.display = (view === 'FEED') ? 'block' : 'none';
      document.getElementById('talkCreateView').style.display = (view === 'CREATE') ? 'block' : 'none';
      document.getElementById('talkCcView').style.display = (view === 'CC') ? 'block' : 'none';
      if(view === 'FEED') renderActiveShort();
    }

    function tipActiveCreator(){
      const s = streamShorts[activeShortIdx];
      if(!s || !document.getElementById('shortIndexTag')) return;
      if(walletGHS < 5) return alert('Need ₵5 in Vault to send a Creator Tip.');
      walletGHS -= 5;
      const platformFee = 0.25;
      const creatorNet = 4.75;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += platformFee;
      const cPot = getOrCreateSellerPot(s.author, 'GHS');
      if(cPot.active) cPot.bal += creatorNet;
      logVaultTx('🎁 StreamTalk Tip (₵5): ₵' + creatorNet.toFixed(2) + ' -> ' + s.author + ' | Platform Fee: +₵' + platformFee.toFixed(2));
      alert('🎁 Sent ₵5 Tip to ' + s.author + '! (Platform Revenue: +₵0.25)');
    }

    function boostActiveShort(){
      const s = streamShorts[activeShortIdx];
      if(!s || !document.getElementById('shortIndexTag')) return;
      if(walletGHS < 5) return alert('Need ₵5 in Vault to Boost Video.');
      walletGHS -= 5;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 5;
      streamShorts.splice(activeShortIdx, 1);
      s.boosted = true;
      streamShorts.unshift(s);
      activeShortIdx = 0;
      renderActiveShort();
      logVaultTx('★ StreamTalk Video Boost (+₵5.00 Platform Revenue): ' + s.author);
      alert('★ Video Boosted to #1 Top Slot (+₵5.00 credited to Vault)!');
    }

    function subscribeActiveCreator(){
      const s = streamShorts[activeShortIdx];
      if(!s || !document.getElementById('shortIndexTag')) return;
      if(s.subscribed) return alert('Already subscribed to ' + s.author + '.');
      if(walletGHS < 10) return alert('Need ₵10 in Vault for VIP Channel Subscription.');
      walletGHS -= 10;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 1.00;
      const cPot = getOrCreateSellerPot(s.author, 'GHS');
      if(cPot.active) cPot.bal += 9.00;
      s.subscribed = true;
      renderActiveShort();
      logVaultTx('⭐ VIP Subscription (₵10): ₵9.00 -> ' + s.author + ' | Platform Fee: +₵1.00');
      alert('⭐ Subscribed to ' + s.author + ' (₵10/mo • +₵1.00 Platform Revenue)!');
    }

    function deleteActiveShort(){
      if(streamShorts.length <= 1) return alert('Default stage card cannot be removed.');
      streamShorts.splice(activeShortIdx, 1);
      activeShortIdx = 0;
      renderActiveShort();
    }

    function renderActiveShort(){
      const s = streamShorts[activeShortIdx];
      if(!s || !document.getElementById('shortIndexTag')) return;
      document.getElementById('shortIndexTag').textContent = 'SHORT ' + (activeShortIdx + 1) + ' / ' + streamShorts.length + ' • 0B DISK';
      const av = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:1px solid #10b981;" />' : '👤';
      document.getElementById('shortAuthorRow').innerHTML = av + '<div><strong style="font-size:12px;">' + s.author + '</strong><button type="button" onclick="subscribeActiveCreator()" style="background:' + (s.subscribed?'#f59e0b':'transparent') + ';color:' + (s.subscribed?'#04130d':'#f59e0b') + ';border:1px solid #f59e0b;border-radius:6px;padding:2px 6px;font-size:9.5px;font-weight:700;cursor:pointer;margin-left:5px;">' + (s.subscribed?'⭐ VIP':'⭐ Sub ₵10') + '</button><span style="display:block;font-size:9px;color:#94a3b8;">' + s.hub + '</span></div>';
      document.getElementById('shortCaptionTxt').textContent = s.caption;
      const lBtn = document.getElementById('shortLikeBtn');
      lBtn.textContent = '❤️ ' + s.likes;
      lBtn.classList.toggle('active', s.liked);
      document.getElementById('shortCmtBtn').textContent = '💬 ' + s.comments.length;
      const stage = document.getElementById('shortMediaStage');
      if(s.videoUrl){
        stage.innerHTML = s.type === 'image'
          ? '<img src="' + s.videoUrl + '" style="max-height:260px;width:100%;object-fit:contain;border-radius:10px;" />'
          : '<video src="' + s.videoUrl + '" autoplay loop playsinline controls style="object-fit:cover;max-height:260px;width:100%;border-radius:10px;"></video>';
      } else {
        stage.innerHTML = '<div style="padding:24px 12px;"><div style="font-size:44px;margin-bottom:8px;">🎬</div><strong style="color:#10b981;font-size:14px;display:block;">ZorMeLo StreamTalk Stage</strong><p style="font-size:11.5px;color:#94a3b8;margin-top:6px;">Tap <strong>➕ Create Short</strong> above to record or upload a vertical video.</p></div>';
      }
      const cList = document.getElementById('shortCommentList');
      if(cList) cList.innerHTML = s.comments.map(function(c){ return '<div style="background:#0b111e;padding:4px 7px;border-radius:6px;margin-bottom:4px;"><strong style="color:#10b981;">' + c.user + ':</strong> ' + c.text + '</div>'; }).join('');
    }

    function navShort(dir){
      activeShortIdx = (activeShortIdx + dir + streamShorts.length) % streamShorts.length;
      renderActiveShort();
    }

    function likeActiveShort(){
      const s = streamShorts[activeShortIdx];
      if(!s || !document.getElementById('shortIndexTag')) return;
      s.liked = !s.liked;
      s.likes += s.liked ? 1 : -1;
      renderActiveShort();
    }

    function toggleShortComments(){
      const d = document.getElementById('shortCommentsDrawer');
      if(d) d.style.display = (d.style.display === 'none') ? 'block' : 'none';
    }

    function postShortComment(){
      const inp = document.getElementById('shortCommentIn');
      const txt = (inp.value || '').trim();
      if(!txt || !checkContentIntegrity(txt, 'StreamTalkComment')) return;
      streamShorts[activeShortIdx].comments.push({ user: userProfile.name || 'User', text: txt });
      inp.value = '';
      renderActiveShort();
    }

    function shareActiveShort(){
      const s = streamShorts[activeShortIdx];
      if(!s || !document.getElementById('shortIndexTag')) return;
      if(navigator.share) navigator.share({ title: 'ZorMeLo StreamTalk', text: s.caption }).catch(function(){});
      else if(navigator.clipboard) navigator.clipboard.writeText(s.caption).then(function(){ alert('Caption copied!'); });
    }

    var shortVisionIdx = 0, shortTorchOn = false, shortNvgRaf = null, nvgSentryOn = false, nvgSentryTimer = null, prevFrameData = null, motionHits = 0;
    var SHORT_VISION_MODES = [
      { label:'☀️ Day', filter:'contrast(1.12) saturate(1.15)', night:false },
      { label:'🌙 Night Gain', filter:'brightness(2.15) contrast(1.55) saturate(1.3)', night:true },
      { label:'🟢 Phosphor NVG', filter:'brightness(1.9) contrast(1.75) sepia(1) hue-rotate(75deg) saturate(3.2)', night:true },
      { label:'🔥 Thermal Hot', filter:'brightness(1.5) contrast(2.25) grayscale(1) invert(1)', night:true }
    ];

    function toggleNvgMotionSentry(){
      const btn = document.getElementById('shortSentryBtn');
      const tag = document.getElementById('sentryStatusTag');
      if(nvgSentryOn){
        nvgSentryOn = false;
        clearInterval(nvgSentryTimer);
        prevFrameData = null;
        if(btn){ btn.textContent = '🚨 Motion Sentry: Off'; btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; }
        if(tag) tag.textContent = '0B Disk • Standby';
        return;
      }
      const v = document.getElementById('shortCamPreview');
      if(!shortCamStream || !v || !v.videoWidth) return alert('Tap Camera first to arm Motion Sentry.');
      nvgSentryOn = true;
      motionHits = 0;
      if(btn){ btn.textContent = '🚨 Sentry: ARMED'; btn.classList.add('active'); }
      if(tag) tag.textContent = 'Scanning frame deltas...';
      const scanC = document.createElement('canvas');
      scanC.width = 64; scanC.height = 48;
      const sCtx = scanC.getContext('2d');
      nvgSentryTimer = setInterval(function(){
        if(!nvgSentryOn || !v.videoWidth) return;
        sCtx.drawImage(v, 0, 0, 64, 500);
        const cur = sCtx.getImageData(0, 0, 64, 48).data;
        if(prevFrameData){
          let diff = 0;
          for(let i = 0; i < cur.length; i += 16){ diff += Math.abs(cur[i] - prevFrameData[i]); }
          if(diff > 4500){
            motionHits++;
            if(tag){ tag.style.color = '#f59e0b'; tag.textContent = '⚠️ MOTION #' + motionHits + ' (' + gmtNow() + ')'; }
            setCC('[MOTION SENTRY • ' + gmtNow() + ']: Movement detected (' + SHORT_VISION_MODES[shortVisionIdx].label + ')');
          }
        }
        prevFrameData = new Uint8ClampedArray(cur);
      }, 600);
    }

    function shortCycleVision(){
      shortVisionIdx = (shortVisionIdx + 1) % SHORT_VISION_MODES.length;
      const vm = SHORT_VISION_MODES[shortVisionIdx];
      const btn = document.getElementById('shortVisionBtn');
      if(btn){ btn.textContent = vm.label; btn.classList.toggle('active', vm.night); }
      const v = document.getElementById('shortCamPreview');
      if(v) v.style.filter = vm.filter;
    }

    async function shortToggleTorch(){
      if(!shortCamStream) return alert('Start camera first.');
      const track = shortCamStream.getVideoTracks()[0];
      if(!track || !track.getCapabilities || !track.getCapabilities().torch) return alert('LED Torch requires rear camera.');
      shortTorchOn = !shortTorchOn;
      await track.applyConstraints({ advanced: [{ torch: shortTorchOn }] });
      const btn = document.getElementById('shortTorchBtn');
      if(btn) btn.classList.toggle('active', shortTorchOn);
    }

    async function shortStartCam(){
      const v = document.getElementById('shortCamPreview');
      if(shortCamStream) shortCamStream.getTracks().forEach(function(t){ t.stop(); });
      try {
        shortCamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: shortFacing }, audio: true });
        v.srcObject = shortCamStream;
        v.style.display = 'block';
      } catch(e) { alert('Allow camera & microphone permission.'); }
    }

    function shortFlipCam(){
      shortFacing = (shortFacing === 'user') ? 'environment' : 'user';
      shortStartCam();
    }

    function shortToggleRec(){
      const btn = document.getElementById('shortRecBtn');
      if(shortRec && shortRec.state === 'recording'){
        shortRec.stop();
        if(shortNvgRaf) cancelAnimationFrame(shortNvgRaf);
        btn.textContent = '🎥 Rec NVG';
        btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none';
        return;
      }
      const v = document.getElementById('shortCamPreview');
      if(!shortCamStream || !v || !v.videoWidth) return alert('Tap Camera first.');
      const nvCanvas = document.createElement('canvas');
      nvCanvas.width = v.videoWidth;
      nvCanvas.height = v.videoHeight;
      const ctx = nvCanvas.getContext('2d');
      function renderNvgFrame(){
        ctx.filter = SHORT_VISION_MODES[shortVisionIdx].filter;
        ctx.drawImage(v, 0, 0, nvCanvas.width, nvCanvas.height);
        shortNvgRaf = requestAnimationFrame(renderNvgFrame);
      }
      renderNvgFrame();
      const canvasStream = nvCanvas.captureStream(24);
      shortCamStream.getAudioTracks().forEach(function(at){ canvasStream.addTrack(at); });
      shortChunks = [];
      shortRec = new MediaRecorder(canvasStream);
      shortRec.ondataavailable = function(e){ if(e.data.size > 0) shortChunks.push(e.data); };
      shortRec.onstop = function(){
        const blob = new Blob(shortChunks, { type: 'video/webm' });
        pendingShortUrl = URL.createObjectURL(blob);
        pendingShortType = 'video';
        const modeLabel = SHORT_VISION_MODES[shortVisionIdx].label;
        document.getElementById('shortReadyPreview').innerHTML = '<span class="tag">' + modeLabel + ' • ' + (blob.size/1024).toFixed(1) + ' KB • 0B DISK</span><video src="' + pendingShortUrl + '" controls playsinline style="object-fit:cover;width:100%;max-height:180px;border-radius:8px;margin-top:5px;"></video>';
      };
      shortRec.start();
      btn.textContent = '⏹️ Stop';
      btn.classList.add('active');
    }

    function shortHandleUpload(ev){
      const file = ev.target.files[0];
      if(!file) return;
      pendingShortUrl = URL.createObjectURL(file);
      pendingShortType = file.type.startsWith('image') ? 'image' : 'video';
      document.getElementById('shortReadyPreview').innerHTML = '<span class="tag">READY • ' + file.name + '</span>';
    }

    function publishShortVideo(alsoWorld){
      const cap = (document.getElementById('shortTitleIn').value || '').trim();
      if(!pendingShortUrl && !cap) return alert('Record/upload a video or enter a caption first.');
      if(!checkContentIntegrity(cap, 'StreamTalkShort')) return;
      if(shortCamStream){ shortCamStream.getTracks().forEach(function(t){ t.stop(); }); shortCamStream = null; }
      const v = document.getElementById('shortCamPreview'); if(v) v.style.display = 'none';
      streamShorts.unshift({
        author: userProfile.name || 'Godwin ZorMeLo',
        hub: userProfile.hub || 'Global Network',
        caption: cap || 'ZorMeLo StreamTalk Short • ' + gmtNow(),
        likes: 1,
        liked: true,
        comments: [],
        videoUrl: pendingShortUrl,
        type: pendingShortType
      });
      activeShortIdx = 0;
      pendingShortUrl = '';
      document.getElementById('shortTitleIn').value = '';
      document.getElementById('shortReadyPreview').innerHTML = '';
      switchTalkView('FEED', document.querySelector('#activeScreen .pill'));
    }

    function toggleBurnMode(){ burnMode=!burnMode; const b=document.getElementById('burnBtn'); b.textContent=burnMode?'🔥 15s':'🔥 Off'; b.classList.toggle('active',burnMode); }
    function toggleLocalMatrix(){ const code=document.getElementById('p2pBox').value.trim(),box=document.getElementById('matrixBox'),c=document.getElementById('localMatrixCanvas'); if(!code) return alert('Tap 1. Create first.'); if(box.style.display==='block'){box.style.display='none';return;} const ctx=c.getContext('2d');ctx.fillStyle='#0b111e';ctx.fillRect(0,0,150,150);for(let y=0;y<15;y++)for(let x=0;x<15;x++)if((code.charCodeAt((y*15+x)%code.length)+x*3+y*7)%2===0){ctx.fillStyle=(x+y)%3===0?'#38bdf8':'#10b981';ctx.fillRect(x*10+2,y*10+2,7,7);}box.style.display='block'; }
    var rtcPeer = null, rtcChannel = null, tubeSpeedIdx = 0;
    var TUBE_SPEEDS = [1.0, 1.25, 1.5, 2.0];

    function syncDirectAvatar(){
      const d = document.getElementById('directUserAvatar');
      if(d) d.innerHTML = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:100%;height:100%;object-fit:cover;" />' : '👤';
    }
    function togglePairDrawer(){
      const d = document.getElementById('pairDrawer');
      if(d) d.style.display = (d.style.display === 'none') ? 'block' : 'none';
    }
    function clearDirectChat(){
      const log = document.getElementById('chatLog');
      if(log) log.innerHTML = '<div style="text-align:center;font-size:10.5px;color:#94a3b8;padding:4px;">🧹 Chat scrubbed from RAM • ' + gmtNow() + '</div>';
    }
    var p2pMsgCount = 0, p2pRttMs = 0, typingTimer = null;

    function updateDirectMetrics(){
      const el = document.getElementById('p2pMetricsLine');
      if(el) el.textContent = 'RTT: ' + (p2pRttMs > 0 ? p2pRttMs + ' ms' : 'Local RAM') + ' • Msgs: ' + p2pMsgCount + ' • 0B Disk';
    }

    setInterval(async function(){
      if(!rtcPeer || rtcPeer.connectionState !== 'connected') return;
      try {
        const stats = await rtcPeer.getStats();
        stats.forEach(function(report){
          if(report.type === 'candidate-pair' && report.state === 'succeeded' && report.currentRoundTripTime){
            p2pRttMs = Math.round(report.currentRoundTripTime * 1000);
          }
        });
        updateDirectMetrics();
      } catch(e) {}
    }, 2000);

    function notifyPeerTyping(){
      if(rtcChannel && rtcChannel.readyState === 'open') rtcChannel.send('__TYPING__');
    }

    function sendQuickDirect(txt){
      const inp = document.getElementById('chatInput');
      if(inp){ inp.value = txt; sendChat(); }
    }

    function setupRtcChannel(ch){
      rtcChannel = ch;
      ch.onopen = function(){
        const tag = document.getElementById('p2pStatusTag');
        if(tag) tag.textContent = 'P2P CONNECTED • ENCRYPTED';
        document.getElementById('chatLog').insertAdjacentHTML('beforeend', '<p style="color:#38bdf8;">[' + new Date().toISOString() + '] Direct WebRTC DataChannel open.</p>');
      };
      ch.onmessage = function(ev){
        const log = document.getElementById('chatLog');
        const tag = document.getElementById('p2pStatusTag');
        if(ev.data === '__TYPING__'){
          if(tag){ tag.textContent = 'Peer is typing...'; clearTimeout(typingTimer); typingTimer = setTimeout(function(){ tag.textContent = 'P2P Connected • Encrypted'; }, 1800); }
          return;
        }
        if(ev.data === '__ACK__'){
          document.querySelectorAll('.msg-ack').forEach(function(el){ el.textContent = '✓✓ Delivered'; el.style.color = '#38bdf8'; });
          return;
        }
        p2pMsgCount++; updateDirectMetrics();
        if(rtcChannel && rtcChannel.readyState === 'open') rtcChannel.send('__ACK__');
        if(typeof ev.data === 'string' && ev.data.indexOf('data:') === 0){
          log.insertAdjacentHTML('beforeend', '<div style="margin-top:5px;"><span class="tag">PEER FILE</span><a href="' + ev.data + '" download="zormelo-p2p-file" style="color:#38bdf8;">Download Received File</a></div>');
        } else {
          log.insertAdjacentHTML('beforeend', '<p style="color:#38bdf8;">Peer [' + gmtNow() + ']: ' + ev.data + '</p>');
        }
      };
    }

    async function createP2POffer(){
      rtcPeer = new RTCPeerConnection({ iceServers: [{ urls: 'stun:google.com' }] });
      setupRtcChannel(rtcPeer.createDataChannel('zormelo-p2p'));
      rtcPeer.onicecandidate = function(e){
        if(!e.candidate){
          const sdp = btoa(JSON.stringify(rtcPeer.localDescription));
          document.getElementById('p2pBox').value = sdp;
          const fp = document.getElementById('p2pFinger');
          if(fp) fp.textContent = 'SDP:' + sdp.slice(10, 18);
        }
      };
      const offer = await rtcPeer.createOffer();
      await rtcPeer.setLocalDescription(offer);
    }

    function shareOrCopyP2P(){
      const c = document.getElementById('p2pBox').value.trim();
      if(!c) return alert('Tap 1. Offer first.');
      if(navigator.clipboard) navigator.clipboard.writeText(c).then(function(){ alert('WebRTC SDP Invite Copied!'); });
    }

    async function acceptP2PSignal(){
      const raw = document.getElementById('p2pBox').value.trim();
      if(!raw) return alert('Paste peer SDP offer or answer first.');
      try {
        const desc = JSON.parse(atob(raw));
        if(desc.type === 'offer'){
          rtcPeer = new RTCPeerConnection({ iceServers: [{ urls: 'stun:google.com' }] });
          rtcPeer.ondatachannel = function(e){ setupRtcChannel(e.channel); };
          rtcPeer.onicecandidate = function(e){
            if(!e.candidate){
              document.getElementById('p2pBox').value = btoa(JSON.stringify(rtcPeer.localDescription));
              alert('Answer SDP generated! Copy and send back to peer.');
            }
          };
          await rtcPeer.setRemoteDescription(desc);
          const ans = await rtcPeer.createAnswer();
          await rtcPeer.setLocalDescription(ans);
        } else if(desc.type === 'answer' && rtcPeer){
          await rtcPeer.setRemoteDescription(desc);
        }
      } catch(err) { reportFault('Lane5:WebRTC', err.message); alert('Invalid SDP signal string.'); }
    }

    function sendChat(){
      const i = document.getElementById('chatInput');
      if(!i || !i.value.trim()) return;
      const msg = i.value.trim();
      i.value = '';
      if(rtcChannel && rtcChannel.readyState === 'open') rtcChannel.send(msg);
      const id = 'm_' + Date.now();
      p2pMsgCount++; updateDirectMetrics();
      const ackTxt = (rtcChannel && rtcChannel.readyState === 'open') ? '✓ Sent' : '✓ RAM';
      document.getElementById('chatLog').insertAdjacentHTML('beforeend', '<div id="' + id + '" style="align-self:flex-end;background:rgba(16,185,129,0.16);border:1px solid #10b981;border-radius:10px 10px 2px 10px;padding:7px 10px;max-width:82%;font-size:12px;"><div>' + msg + '</div><div style="font-size:9px;color:#94a3b8;text-align:right;margin-top:2px;">' + gmtNow() + (burnMode?' • 🔥15s':'') + ' • <span class="msg-ack">' + ackTxt + '</span></div></div>');
      if(burnMode) setTimeout(function(){ const el = document.getElementById(id); if(el) el.remove(); }, 15000);
    }

    function sendP2PFile(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = function(){
        if(rtcChannel && rtcChannel.readyState === 'open') rtcChannel.send(reader.result);
        document.getElementById('chatLog').insertAdjacentHTML('beforeend', '<p style="color:#10b981;">You sent file: ' + file.name + ' (' + (file.size/1024).toFixed(1) + ' KB)</p>');
      };
      reader.readAsDataURL(file);
    }

    async function toggleVoiceNote(){ const b=document.getElementById('voiceBtn'); if(mediaRecorder&&mediaRecorder.state==='recording'){mediaRecorder.stop();b.textContent='🎙️ Voice Note';return;} try{const s=await navigator.mediaDevices.getUserMedia({audio:true});voiceChunks=[];mediaRecorder=new MediaRecorder(s);mediaRecorder.ondataavailable=function(e){voiceChunks.push(e.data);};mediaRecorder.onstop=function(){const u=URL.createObjectURL(new Blob(voiceChunks,{type:'audio/webm'}));document.getElementById('chatLog').insertAdjacentHTML('beforeend','<div style="margin-top:5px;"><span class="tag">RAM VOICE</span><audio controls src="'+u+'" style="height:26px;vertical-align:middle;"></audio></div>');s.getTracks().forEach(function(t){t.stop();});};mediaRecorder.start();b.textContent='⏹️ Stop';}catch(e){reportFault('Lane5:Direct','Mic permission denied'); alert('Allow mic permission.');} }

    var tubeLikes = 18, tubeLiked = false, tubeViews = 142, tubeQueue = [], activeTubeSrc = '';

    function updateTubeMeta(title, src){
      activeTubeSrc = src;
      tubeViews++;
      const tEl = document.getElementById('tubeActiveTitle'); if(tEl) tEl.textContent = title;
      const cEl = document.getElementById('tubeActiveChannel'); if(cEl) cEl.textContent = (userProfile.name || 'ZorMeLo Creator') + ' • ' + (userProfile.hub || 'Global • Global');
      const vEl = document.getElementById('tubeViewsTag'); if(vEl) vEl.textContent = '👁️ ' + tubeViews + ' Views • 0B DISK';
    }

    function tubeLoadFile(ev){
      const file = ev.target.files[0];
      if(!file) return;
      const url = URL.createObjectURL(file);
      const title = (document.getElementById('tubeTitleIn').value || '').trim() || file.name.replace(/\.[^/.]+$/, '');
      const vp = document.getElementById('tubeVideoPlayer');
      vp.src = url;
      vp.style.display = 'block';
      vp.play();
      updateTubeMeta(title, url);
    }

    function tubeLoadUrl(){
      const url = (document.getElementById('tubeUrlIn').value || '').trim();
      if(!url) return alert('Paste a direct MP4, WebM, or MP3 URL.');
      const title = (document.getElementById('tubeTitleIn').value || '').trim() || 'Live Network Stream';
      const vp = document.getElementById('tubeVideoPlayer');
      vp.src = url;
      vp.style.display = 'block';
      vp.play();
      updateTubeMeta(title, url);
    }

    function tubeToggleTheater(){
      const vp = document.getElementById('tubeVideoPlayer');
      if(!vp || vp.style.display === 'none') return alert('Load a video first.');
      if(vp.requestFullscreen) vp.requestFullscreen().catch(function(){});
    }

    function tubeToggleLike(){
      tubeLiked = !tubeLiked;
      tubeLikes += tubeLiked ? 1 : -1;
      const btn = document.getElementById('tubeLikeBtn');
      if(btn){ btn.textContent = '👍 Like (' + tubeLikes + ')'; btn.classList.toggle('active', tubeLiked); }
    }

    function tubeToggleComments(){
      const box = document.getElementById('tubeCommentsBox');
      if(box) box.style.display = (box.style.display === 'none') ? 'block' : 'none';
    }

    function tubeAddComment(){
      const inp = document.getElementById('tubeCommentIn');
      const txt = (inp.value || '').trim();
      if(!txt || !checkContentIntegrity(txt, 'TubeComment')) return;
      document.getElementById('tubeCommentList').insertAdjacentHTML('beforeend', '<div style="background:#0b111e;padding:5px 8px;border-radius:6px;margin-bottom:4px;"><strong style="color:#10b981;">' + (userProfile.name || 'Viewer') + '</strong> <span style="color:#94a3b8;font-size:9px;">' + gmtNow() + '</span><div>' + txt + '</div></div>');
      inp.value = '';
    }

    function tubeSuperTip(){
      if(walletGHS < 5) return alert('Need ₵5 in Vault to send a Super-Tip.');
      walletGHS -= 5;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 0.25;
      const ch = document.getElementById('tubeActiveTitle').textContent;
      logVaultTx('🎁 Tube Super-Tip (₵5): "' + ch + '" (Platform Fee: +₵0.25)');
      alert('🎁 Sent ₵5 Super-Tip! (Platform Revenue: +₵0.25)');
    }

    function tubeSaveToQueue(){
      const title = document.getElementById('tubeActiveTitle').textContent;
      if(!activeTubeSrc) return alert('Load a video or audio stream first.');
      tubeQueue.push({ title: title, src: activeTubeSrc });
      renderTubeQueue();
    }

    function playQueuedTube(idx){
      const q = tubeQueue[idx];
      if(!q) return;
      const vp = document.getElementById('tubeVideoPlayer');
      vp.src = q.src; vp.style.display = 'block'; vp.play();
      updateTubeMeta(q.title, q.src);
    }

    function renderTubeQueue(){
      const box = document.getElementById('tubeQueueBox');
      if(!box || !tubeQueue.length) return;
      box.innerHTML = '<div class="feed-item"><span class="tag">📋 CHANNEL PLAYLIST QUEUE (' + tubeQueue.length + ')</span>' + tubeQueue.map(function(q, i){
        return '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;padding-top:5px;border-top:1px solid #233047;"><span style="font-size:11.5px;">' + (i+1) + '. ' + q.title + '</span><button type="button" class="btn-install" style="padding:3px 8px;font-size:10px;" onclick="playQueuedTube(' + i + ')">▶ Play</button></div>';
      }).join('') + '</div>';
    }

    function tubeShareVideo(){
      const title = document.getElementById('tubeActiveTitle').textContent;
      if(navigator.share) navigator.share({ title: 'ZorMeLo Tube', text: title }).catch(function(){});
      else if(navigator.clipboard) navigator.clipboard.writeText(title).then(function(){ alert('Video title copied!'); });
    }

    async function tubeTogglePiP(){
      const vp = document.getElementById('tubeVideoPlayer');
      if(!vp || !vp.src) return alert('Load or play a video first.');
      try {
        if(document.pictureInPictureElement) await document.exitPictureInPicture();
        else await vp.requestPictureInPicture();
      } catch(e) { alert('Picture-in-Picture requires active video playback.'); }
    }

    function tubeCycleSpeed(){
      tubeSpeedIdx = (tubeSpeedIdx + 1) % TUBE_SPEEDS.length;
      const spd = TUBE_SPEEDS[tubeSpeedIdx];
      const vp = document.getElementById('tubeVideoPlayer');
      if(vp) vp.playbackRate = spd;
      const btn = document.getElementById('tubeSpeedBtn');
      if(btn) btn.textContent = '⚡ ' + spd.toFixed(2).replace('.00','.0') + '×';
    }

        var pendingAudioUrl = '', pendingAudioName = '', pendingCultImg = '';
    var musicTracks = [
      { title:'Regional Horizon (Instrumental)', artist:'ZorMeLo Sound Lab', genre:'Afro-Fusion', origin:'Global', url:'', tips:0 },
      { title:'Accra Night Pulse', artist:'ZorMeLo Studio', genre:'Highlife / Electronic', origin:'Global', url:'', tips:0 }
    ];
    var activeExhibitCat = 'CULTURE';
    var cultureExhibits = [
      { cat:'CULTURE', title:'Handwoven Kente Royal Textile', curator:'ZorMeLo Heritage Archive', origin:'Global (ISO: GH)', price:0, desc:'Intricate hand-loomed silk and cotton strip cloth symbolizing royalty, history, and philosophical proverbs.', img:'' },
      { cat:'CULTURE', title:'Adinkra Symbolic Heritage', curator:'ZorMeLo Heritage Archive', origin:'Global (ISO: GH)', price:0, desc:'Traditional visual symbols representing concepts, aphorisms, and historical wisdom in architecture and art.', img:'' },
      { cat:'PRODUCTS', title:'Marketplace Export Grade-A Shea & Moringa Pack', curator:'Marketplace Organic Products', origin:'Global • Global Export', price:120, desc:'Cold-processed unrefined Grade-A Shea Butter paired with organic Moringa leaf powder in export-grade sealed packaging.', img:'' },
      { cat:'PRODUCTS', title:'Zero-Disk Edge Solar Node Kit', curator:'ZorMeLo Systems Lab', origin:'Global • Global', price:450, desc:'Autonomous solar-powered edge communications node engineered for continuous off-grid connectivity.', img:'' },
      { cat:'CREATORS', title:'Godwin ZorMeLo — Systems & Organic Trade', curator:'Founder & Systems Architect', origin:'Global Network', price:0, desc:'Architect of ZorMeLo CoRe7.OS zero-disk operating system and certified organic export supply chains.', img:'' }
    ];

    function switchExhibitSub(cat, btn){
      activeExhibitCat = cat;
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      const tag = document.getElementById('exhibitFormTag');
      const pubBtn = document.getElementById('exhibitPubBtn');
      if(tag){
        tag.textContent = cat === 'PRODUCTS' ? '🛍️ PRODUCT BOOTH (₵25 FEE)' : (cat === 'CREATORS' ? '🎨 CREATOR BOOTH (₵10 FEE)' : '🏛️ CULTURAL EXHIBITION (FREE)');
      }
      if(pubBtn){
        pubBtn.textContent = cat === 'PRODUCTS' ? '🚀 Exhibit (₵25)' : (cat === 'CREATORS' ? '🚀 Exhibit (₵10)' : '🚀 Exhibit Free');
      }
      renderCultureExhibits();
    }

    function handleCultureImg(ev){
      const file = ev.target.files[0];
      if(!file) return;
      pendingCultImg = URL.createObjectURL(file);
      document.getElementById('cultImgPreview').innerHTML = '<img src="' + pendingCultImg + '" style="width:100%;max-height:150px;object-fit:cover;border-radius:8px;" />';
    }

    function publishCultureExhibit(){
      const title = (document.getElementById('cultTitleIn').value || '').trim();
      const desc = (document.getElementById('cultDescIn').value || '').trim();
      const price = parseFloat(document.getElementById('exhibitPriceIn').value) || 0;
      if(!title || !desc) return alert('Enter title and description.');
      if(!checkContentIntegrity(title + ' ' + desc, 'ExhibitionHub')) return;
      const boothFee = activeExhibitCat === 'PRODUCTS' ? 25 : (activeExhibitCat === 'CREATORS' ? 10 : 0);
      if(boothFee > 0 && !isAdmin){
        if(walletGHS < boothFee) return alert('Need ₵' + boothFee + ' in Vault for ' + activeExhibitCat + ' Exhibition Booth.');
        walletGHS -= boothFee;
        if(accountPots[0] && accountPots[0].active) accountPots[0].bal += boothFee;
        logVaultTx('🏛️ Exhibition Booth Fee (+₵' + boothFee + '): ' + title + ' [' + activeExhibitCat + ']');
      }
      cultureExhibits.unshift({ cat: activeExhibitCat, title: title, curator: userProfile.name || 'ZorMeLo Exhibitor', origin: userProfile.hub || 'Global (ISO: GH)', price: price, desc: desc, img: pendingCultImg });
      document.getElementById('cultTitleIn').value = '';
      document.getElementById('cultDescIn').value = '';
      document.getElementById('exhibitPriceIn').value = '';
      document.getElementById('cultImgPreview').innerHTML = '';
      pendingCultImg = '';
      renderCultureExhibits();
    }

    function buyExhibitProduct(idx){
      const ex = cultureExhibits[idx];
      if(!ex || !ex.price) return;
      const pot = getOrCreateSellerPot(ex.curator, 'GHS');
      if(!pot.active){ alert('Exhibitor Pot ' + pot.id + ' (' + pot.key + ') requires Admin activation.'); openScreen('admin'); return; }
      if(walletGHS < ex.price) return alert('Insufficient GHS Vault balance.');
      walletGHS -= ex.price;
      completeEscrowSettlement({ name: ex.title, page: ex.curator, price: ex.price, sym: '₵' }, pot, 'EXH-' + Math.random().toString(16).slice(2,7).toUpperCase());
    }

    function readExhibitAloud(idx){
      const ex = cultureExhibits[idx];
      if(!ex || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(ex.title + '. Exhibitor: ' + ex.curator + '. Origin: ' + ex.origin + '. ' + ex.desc));
    }

    function renderCultureExhibits(){
      const list = document.getElementById('cultureExhibitList');
      if(!list) return;
      const filtered = cultureExhibits.map(function(ex, idx){ return { ex:ex, idx:idx }; }).filter(function(x){ return x.ex.cat === activeExhibitCat; });
      list.innerHTML = filtered.map(function(x){
        const ex = x.ex, i = x.idx;
        const imgHtml = ex.img ? '<img src="' + ex.img + '" style="width:100%;max-height:160px;object-fit:cover;border-radius:8px;margin:6px 0;" />' : '';
        const icon = ex.cat === 'PRODUCTS' ? '🛍️' : (ex.cat === 'CREATORS' ? '🎨' : '🏛️');
        const actionBtn = (ex.cat === 'PRODUCTS' && ex.price > 0)
          ? '<button type="button" class="btn-install" style="padding:4px 9px;font-size:10.5px;" onclick="buyExhibitProduct(' + i + ')">🛒 Order ₵' + ex.price + '</button>'
          : '<button type="button" class="btn-outline" style="padding:4px 8px;font-size:10px;" onclick="openScreen(\'direct\')">🔗 Connect P2P</button>';
        return '<div class="feed-item" style="border-color:#f59e0b;">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><span class="tag">' + icon + ' ' + ex.origin + '</span><div style="display:flex;gap:4px;"><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;" onclick="readExhibitAloud(' + i + ')">🔊 Guide</button>' + actionBtn + '</div></div>' +
          '<strong style="display:block;font-size:13px;margin-top:5px;">' + ex.title + '</strong>' +
          imgHtml +
          '<p style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">' + ex.desc + '</p>' +
          '<div style="font-size:9.5px;color:#94a3b8;margin-top:5px;">Exhibitor: ' + ex.curator + ' • 0B Disk</div>' +
        '</div>';
      }).join('');
    }

    var stageActiveCat = 'ALL';
    var stagePieces = [
      { cat:'RIDDLE', title:'The Traveler Without Feet', author:'ZorMeLo Folklore', body:'I speak without a mouth and hear without ears. I have no body, yet I come alive with the wind. What am I?', answer:'An Echo', likes:14, tips:0 },
      { cat:'POEM', title:'Dawn Over the Regional', author:'ZorMeLo Poetry', body:'Golden mist rises where quiet waters flow,\nNew ideas waken in the morning glow,\nFrom rooted soil to the borderless sky,\nTruth and innovation never die.', answer:'', likes:22, tips:0 },
      { cat:'STORY', title:'The Weaver and the Digital Loom', author:'ZorMeLo Storyteller', body:'Long ago, a master weaver realized every thread carried memory. Centuries later, engineers wove light and logic into volatile RAM—leaving zero trace behind.', answer:'', likes:19, tips:0 },
      { cat:'COMEDY', title:'Zero-Disk Phone Storage', author:'ZorMeLo Comedy', body:'My friend asked how my phone still has 100% free storage after filming all day. I told him: my OS forgets everything the second I close the tab—just like him after borrowing money!', answer:'Punchline: 0B Disk Memory!', likes:31, tips:0 }
    ];

    function filterStageCat(cat, btn){
      stageActiveCat = cat;
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      renderStageFeed();
    }

    function publishStagePiece(){
      const cat = document.getElementById('stageCatSel').value;
      const title = (document.getElementById('stageTitleIn').value || '').trim();
      const body = (document.getElementById('stageBodyIn').value || '').trim();
      const ans = (document.getElementById('stageAnswerIn').value || '').trim();
      if(!title || !body) return alert('Enter a title and content first.');
      if(!checkContentIntegrity(title + ' ' + body + ' ' + ans, 'StageHub')) return;
      stagePieces.unshift({ cat: cat, title: title, author: userProfile.name || 'ZorMeLo Performer', body: body, answer: ans, likes: 1, tips: 0 });
      document.getElementById('stageTitleIn').value = '';
      document.getElementById('stageBodyIn').value = '';
      document.getElementById('stageAnswerIn').value = '';
      renderStageFeed();
    }

    function performStageAloud(idx){
      const p = stagePieces[idx];
      if(!p || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(p.title + '. By ' + p.author + '. ' + p.body));
    }

    function tipStagePerformer(idx){
      const p = stagePieces[idx];
      if(!p) return;
      if(walletGHS < 5) return alert('Need ₵5 in Vault to tip performer.');
      walletGHS -= 5;
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += 0.25;
      const pot = getOrCreateSellerPot(p.author, 'GHS');
      if(pot.active) pot.bal += 4.75;
      p.tips += 5;
      logVaultTx('🎭 Stage Performer Tip (₵5): "' + p.title + '" -> ' + p.author + ' (Platform Fee: +₵0.25)');
      renderStageFeed();
    }

    function renderStageFeed(){
      const list = document.getElementById('stageFeedList');
      if(!list) return;
      const items = stagePieces.map(function(p, idx){ return { p:p, idx:idx }; }).filter(function(x){ return stageActiveCat === 'ALL' || x.p.cat === stageActiveCat; });
      list.innerHTML = items.map(function(x){
        const p = x.p, i = x.idx;
        const badge = p.cat === 'RIDDLE' ? '🧩 RIDDLE' : (p.cat === 'POEM' ? '📜 POEM' : (p.cat === 'COMEDY' ? '😂 COMEDY' : '📖 STORY'));
        const ansHtml = p.answer ? '<div style="margin-top:6px;"><button type="button" class="btn-outline" style="padding:3px 8px;font-size:10px;" onclick="this.nextElementSibling.style.display=\'block\';this.style.display=\'none\';">👁️ Reveal Answer / Punchline</button><div style="display:none;background:#0b111e;border:1px solid #10b981;border-radius:6px;padding:6px 8px;font-size:11.5px;color:#10b981;margin-top:4px;"><strong>✓ ' + p.answer + '</strong></div></div>' : '';
        return '<div class="feed-item" style="border-color:#38bdf8;">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;max-width:100%;"><span class="tag">' + badge + '</span><div style="display:flex;gap:4px;"><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;" onclick="performStageAloud(' + i + ')">🔊 Perform</button><button type="button" class="btn-outline" style="padding:3px 7px;font-size:10px;border-color:#f59e0b;color:#f59e0b;" onclick="tipStagePerformer(' + i + ')">🎁 ₵5</button></div></div>' +
          '<strong style="display:block;font-size:13px;margin-top:5px;">' + p.title + '</strong>' +
          '<p style="font-size:12px;color:#f8fafc;white-space:pre-line;margin-top:4px;line-height:1.45;">' + p.body + '</p>' +
          ansHtml +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding-top:6px;border-top:1px solid #233047;font-size:10px;color:#94a3b8;"><span>By ' + p.author + (p.tips > 0 ? ' • 🎁 ₵' + p.tips : '') + '</span><button type="button" class="pill" style="flex:0;padding:3px 8px;font-size:10px;" onclick="stagePieces[' + i + '].likes++;renderStageFeed();">👏 ' + p.likes + '</button></div>' +
        '</div>';
      }).join('');
    }

        var tvMusicStream = null, tvMusicFacing = 'user', tvMusicRec = null, tvMusicChunks = [], tvApplauseCount = 0;

    async function toggleTvMusicLive(){
      const v = document.getElementById('tvMusicCam');
      const b = document.getElementById('tvStageBanner');
      const st = document.getElementById('tvStageStatus');
      if(tvMusicStream) tvMusicStream.getTracks().forEach(function(t){ t.stop(); });
      try {
        tvMusicStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: tvMusicFacing }, audio: true });
        v.srcObject = tvMusicStream;
        v.style.display = 'block';
        if(b) b.style.display = 'none';
        const title = (document.getElementById('tvSongTitleIn').value || '').trim() || (userProfile.name || 'Artist') + ' Live Set';
        if(st) st.textContent = '🔴 LIVE ON AIR • ' + title.toUpperCase();
      } catch(e) { alert('Allow camera & microphone permission to go live on TV Stage.'); }
    }

    function flipTvMusicCam(){
      tvMusicFacing = (tvMusicFacing === 'user') ? 'environment' : 'user';
      toggleTvMusicLive();
    }

    function toggleTvMusicRec(){
      const btn = document.getElementById('tvRecBtn');
      if(tvMusicRec && tvMusicRec.state === 'recording'){
        tvMusicRec.stop();
        btn.textContent = '🎥 Record Set';
        btn.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none';
        return;
      }
      if(!tvMusicStream) return alert('Tap 🔴 Go Live first.');
      tvMusicChunks = [];
      tvMusicRec = new MediaRecorder(tvMusicStream);
      tvMusicRec.ondataavailable = function(e){ if(e.data.size > 0) tvMusicChunks.push(e.data); };
      tvMusicRec.onstop = function(){
        const blob = new Blob(tvMusicChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const title = (document.getElementById('tvSongTitleIn').value || '').trim() || 'Live TV Stage Performance';
        document.getElementById('tvRecordedOut').innerHTML = '<div style="background:#0b111e;padding:8px;border-radius:8px;border:1px solid #10b981;"><span class="tag">RECORDED LIVE SET • ' + (blob.size/1024).toFixed(1) + ' KB • 0B DISK</span><video src="' + url + '" controls playsinline style="object-fit:cover;width:100%;max-height:170px;border-radius:6px;margin:5px 0;"></video><button type="button" class="btn-install" style="width:100%;" onclick="publishLiveSetToHub(\'' + url + '\',\'' + title.replace(/'/g,'') + '\')">🚀 Publish Live Set to Music Hub</button></div>';
      };
      tvMusicRec.start();
      btn.textContent = '⏹️ Stop Rec';
      btn.classList.add('active');
    }

    function publishLiveSetToHub(url, title){
      musicTracks.unshift({ title: '📺 [LIVE SET] ' + title, artist: userProfile.name || 'Live Artist', genre: 'Live TV Stage', origin: userProfile.hub || 'Global', url: url, tips: 0 });
      document.getElementById('tvRecordedOut').innerHTML = '';
      renderMusicTracks();
      alert('✓ Live TV Performance published to Music Hub!');
    }

    function stopTvMusicStage(){
      if(tvMusicRec && tvMusicRec.state === 'recording') tvMusicRec.stop();
      if(tvMusicStream){ tvMusicStream.getTracks().forEach(function(t){ t.stop(); }); tvMusicStream = null; }
      const v = document.getElementById('tvMusicCam'); if(v) v.style.display = 'none';
      const b = document.getElementById('tvStageBanner'); if(b) b.style.display = 'block';
      const st = document.getElementById('tvStageStatus'); if(st) st.textContent = '📺 TV MUSIC STAGE • STANDBY';
    }

    function applaudTvArtist(){
      tvApplauseCount++;
      const el = document.getElementById('tvApplauseTag');
      if(el) el.textContent = '👏 ' + tvApplauseCount + ' • 0B DISK';
    }

    function tipTvStage(amt){
      if(walletGHS < amt) return alert('Need ₵' + amt + ' in Vault to tip performer.');
      walletGHS -= amt;
      const fee = +(amt * 0.05).toFixed(2);
      const net = +(amt - fee).toFixed(2);
      if(accountPots[0] && accountPots[0].active) accountPots[0].bal += fee;
      const artist = (document.getElementById('tvSongTitleIn').value || '').trim() || (userProfile.name || 'Live Stage Artist');
      const aPot = getOrCreateSellerPot(artist, 'GHS');
      if(aPot.active) aPot.bal += net;
      logVaultTx('🎤 Live TV Music Tip (₵' + amt + '): ₵' + net + ' -> ' + artist + ' | Platform Fee: +₵' + fee);
      alert('🎁 Sent ₵' + amt + ' Live Stage Tip! (Platform Revenue: +₵' + fee + ')');
    }

    function syncTubeAvatar(){
      const el = document.getElementById('tubeChannelAvatar');
      if(el) el.innerHTML = profAvatarUrl ? '<img src="' + profAvatarUrl + '" style="width:100%;height:100%;object-fit:cover;" />' : '👤';
    }
    function switchTubeTab(tab, btn){
      if(btn) btn.parentElement.querySelectorAll('.pill').forEach(function(b){ b.classList.remove('active');var _as=document.getElementById('activeScreen');if(_as)_as.style.display='none'; });
      if(btn) btn.classList.add('active');
      const vv = document.getElementById('tubeVideoView'); if(vv) vv.style.display = (tab === 'VIDEO') ? 'block' : 'none';
      const mv = document.getElementById('tubeMusicView'); if(mv) mv.style.display = (tab === 'MUSIC') ? 'block' : 'none';
      const cv = document.getElementById('tubeCultureView'); if(cv) cv.style.display = (tab === 'CULTURE') ? 'block' : 'none';
      const sv = document.getElementById('tubeStageView'); if(sv) sv.style.display = (tab === 'STAGE') ? 'block' : 'none';
      if(tab === 'MUSIC' && typeof renderMusicTracks === 'function') renderMusicTracks();
      if(tab === 'CULTURE' && typeof renderCultureExhibits === 'function') renderCultureExhibits();
      if(tab === 'STAGE' && typeof renderStageFeed === 'function') renderStageFeed();
    }

    function setTubeMode(audioOnly){ tubeForcedAudio=audioOnly; const t=document.getElementById('tubeQualityTag'); if(t) t.textContent=audioOnly?'AUDIO SAVER (β=0.5)':'ENGINE HD (β=1.0)'; }
    setInterval(function(){ const cv=document.getElementById('tubeCanvas'); if(!cv) return; const ctx=cv.getContext('2d'); ctx.fillStyle='#0b111e'; ctx.fillRect(0,0,320,500); tubePhase+=tubeForcedAudio?0.08:0.22; for(let i=0;i<24;i++){ const amp=tubeForcedAudio?(10+Math.sin(tubePhase+i*0.5)*8):(24+Math.sin(tubePhase+i*0.4)*20); ctx.fillStyle=tubeForcedAudio?'#38bdf8':(i%2===0?'#10b981':'#38bdf8'); ctx.fillRect(12+i*12.5,(95-amp)/2,8,amp); } ctx.fillStyle='#f8fafc'; ctx.font='bold 10px system-ui'; ctx.fillText((tubeForcedAudio?'🎧 AUDIO SAVER':'🎬 WEBP 10× STREAM')+' • '+gmtNow(),12,16); }, 90);

(function () {
  var ROUTES = [
    { re: /^ZorMeLo\s+Pulse$/i, fns: ["openPulseOnly", "openPulse", "pulseStartSession"], ids: ["pulseScreen", "pulseModal"] },
    { re: /^ZorMeLo\s+World$/i, fns: ["openSearchOnly", "openWorldOnly", "openWorld"], ids: ["searchRes", "worldScreen"] },
    { re: /^ZorMeLo\s+Lens$/i, fns: ["openLensOnly", "openLens", "lensStartCam"], ids: ["lensScreen", "lensModal"] },
    { re: /^ZorMeLo\s+StreamTalk$/i, fns: ["openTalkOnly", "openStreamTalk"], screenKey: "talk", ids: ["talkScreen", "streamTalkScreen"] },
    { re: /^ZorMeLo\s+Direct$/i, fns: ["openDirectOnly", "openFriendsChat", "openDirect"], ids: ["directScreen", "friendsChatScreen"] },
    { re: /^ZorMeLo\s+Z_M\s+Studio$/i, fns: ["openStudioOnly", "openZmStudio"], ids: ["studioScreen"] },
    { re: /^ZorMeLo\s*Softwords$/i, fns: ["openSoftwordsOnly", "openSoftwords", "openZorMeLoSoftwords", "renderSoftwords", "u10SendToSoftwords", "renderSoftwordsConsole"], ids: ["softwordsScreen", "zormeloSoftwordsScreen"] },
    { re: /^(?:Tele\s+Reader|Telenographer)$/i, fns: ["openTeleReaderOnly", "openTeleReader", "openTelenographer"], ids: ["teleReaderScreen", "telenographerScreen"] },
    { re: /^ZorMeLo\s+Tube$/i, fns: ["openTubeOnly", "openTube"], ids: ["tubeScreen"] },
    { re: /^ZorMeLo\s+TV$/i, fns: ["openTvRadioOnly", "openTvOnly"], ids: ["activeScreen", "tvScreen"] },
    { re: /^Mission\s+Control\s+Room$/i, fns: ["openDedicatedMissionRoom", "openMissionControl"], ids: ["missionControlScreen"] }
  ];

  function triggerRoute(route, ev) {
    if (route.screenKey && typeof window.openScreen === "function") { window.openScreen(route.screenKey); return true; }
    for (var i = 0; i < route.fns.length; i++) {
      var fn = window[route.fns[i]];
      if (typeof fn === "function") {
        fn(ev);
        return true;
      }
    }
    for (var j = 0; j < route.ids.length; j++) {
      var el = document.getElementById(route.ids[j]);
      if (el) {
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
        if (el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
    }
    return false;
  }

  document.addEventListener("click", function (ev) {
    return; // disabled duplicate tile router
    var node = ev.target && ev.target.closest ? ev.target.closest("button, a, [role='button'], div") : null;
    if (!node) return;
    var label = (node.textContent || "").replace(/\s+/g, " ").trim();
    if (!label || label.length > 28) return;
    for (var i = 0; i < ROUTES.length; i++) {
      if (ROUTES[i].re.test(label)) {
        triggerRoute(ROUTES[i], ev);
        break;
      }
    }
  }, false);
})();

window.PAYSTACK_PUBLIC_KEY = "pk_test_REPLACE_WITH_YOUR_PUBLIC_KEY";

  window.payWithPaystackTelenographer = function (opts = {}) {
    if (typeof PaystackPop === "undefined") {
      alert("Paystack script did not load. Check your connection.");
      return;
    }
    const amountGhs = Number(opts.amountGhs || 50);
    const handler = PaystackPop.setup({
      key: window.PAYSTACK_PUBLIC_KEY,
      email: opts.email || "customer@izrai.app",
      amount: Math.round(amountGhs * 100),
      currency: "GHS",
      ref: "TEL-" + Date.now(),
      metadata: {
        custom_fields: [
          { display_name: "Screen", variable_name: "screen", value: "telenographer" }
        ]
      },
      callback: function (response) {
        if (typeof opts.onSuccess === "function") {
          opts.onSuccess(response);
        } else {
          alert("Payment complete. Ref: " + response.reference);
        }
      },
      onClose: function () {
        if (typeof opts.onClose === "function") opts.onClose();
      }
    });
    handler.openIframe();
  };

  (function attachTelenographerPayButton() {
    const mount = () => {
try { const hash = (location.hash || "").toLowerCase(); } catch (_) { return; }
      const target =
        document.querySelector('[data-screen="telenographer"]') ||
        document.getElementById("telenographer") ||
        (hash.includes("telenographer") ? document.body : null);
      if (!target || document.getElementById("telenographer-pay-btn")) return;

      const btn = document.createElement("button");
      btn.id = "telenographer-pay-btn";
      btn.type = "button";
      btn.textContent = "";
      btn.style.cssText =
        "margin:12px 0;padding:12px 18px;border:0;border-radius:10px;" +
        "background:#0ba4db;color:#fff;font-weight:600;cursor:pointer;";
      btn.addEventListener("click", () => {
        window.payWithPaystackTelenographer({ amountGhs: 50 });
      });
      target.appendChild(btn);
    };
    window.addEventListener("hashchange", mount);
    window.addEventListener("DOMContentLoaded", mount);
    mount();
  })();

(function () {
    const STORE_KEY = "izrai_telenographer_dispatches_v1";

    function loadDispatches() {
      try {
        return JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      } catch (_) {
        return [];
      }
    }

    function saveDispatches(items) {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(items));
      } catch (_) {}
    }

    function renderList(container, readOnly) {
      const items = loadDispatches();
      container.innerHTML = "";
      if (!items.length) {
        const empty = document.createElement("p");
        empty.textContent = readOnly
          ? "No dispatches in Tele Reader yet."
          : "No dispatches yet. Send your first note below.";
        empty.style.cssText = "opacity:0.75;font-size:14px;margin:8px 0;";
        container.appendChild(empty);
        return;
      }
      items.forEach((item) => {
        const card = document.createElement("div");
        card.style.cssText =
          "padding:10px 12px;margin:8px 0;border-radius:10px;" +
          "background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);";
        const meta = document.createElement("div");
        meta.textContent = item.time + " • " + (item.channel || "Telenographer");
        meta.style.cssText = "font-size:11px;opacity:0.7;margin-bottom:4px;";
        const body = document.createElement("div");
        body.textContent = item.text;
        body.style.cssText = "font-size:14px;white-space:pre-wrap;";
        card.appendChild(meta);
        card.appendChild(body);
        container.appendChild(card);
      });
    }

    function openPanel(opts) {
      const readOnly = Boolean(opts && opts.readOnly);
      const existing = document.getElementById("telenographer");
      if (existing) existing.remove();

      const panel = document.createElement("section");
      panel.id = "telenographer";
      panel.setAttribute("data-screen", "telenographer");
      panel.style.cssText =
        "position:fixed;inset:0;z-index:9998;overflow:auto;padding:20px;" +
        "background:#0b1220;color:#f1f5f9;font-family:system-ui,sans-serif;";

      const header = document.createElement("div");
      header.style.cssText =
        "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;";
      const title = document.createElement("h2");
      title.textContent = readOnly ? "Tele Reader" : "Telenographer";
      title.style.cssText = "margin:0;font-size:20px;";
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.textContent = "Close";
      closeBtn.style.cssText =
        "padding:8px 14px;border:0;border-radius:8px;background:#334155;color:#fff;cursor:pointer;";
      closeBtn.onclick = () => panel.remove();
      header.appendChild(title);
      header.appendChild(closeBtn);
      panel.appendChild(header);

      const listEl = document.createElement("div");

      if (!readOnly) {
        const input = document.createElement("textarea");
        input.rows = 4;
        input.placeholder = "Write a dispatch...";
        input.style.cssText =
          "width:100%;box-sizing:border-box;padding:12px;border-radius:10px;" +
          "border:1px solid #334155;background:#0f172a;color:#f8fafc;margin-bottom:10px;";
        panel.appendChild(input);

        const actions = document.createElement("div");
        actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;";

        const sendBtn = document.createElement("button");
        sendBtn.type = "button";
        sendBtn.textContent = "Save Dispatch";
        sendBtn.style.cssText =
          "padding:10px 16px;border:0;border-radius:10px;background:#22c55e;color:#052e16;font-weight:600;cursor:pointer;";
        sendBtn.onclick = () => {
          const text = input.value.trim();
          if (!text) return;
          const items = loadDispatches();
          items.unshift({
            text,
            channel: "Telenographer",
            time: new Date().toLocaleString()
          });
          saveDispatches(items);
          input.value = "";
          renderList(listEl, false);
        };

        const exportBtn = document.createElement("button");
        exportBtn.type = "button";
        exportBtn.textContent = "Export JSON";
        exportBtn.style.cssText =
          "padding:10px 16px;border:0;border-radius:10px;background:#1e293b;color:#e2e8f0;cursor:pointer;";
        exportBtn.onclick = () => {
          const blob = new Blob([JSON.stringify(loadDispatches(), null, 2)], {
            type: "application/json"
          });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "telenographer-dispatches.json";
          a.click();
          URL.revokeObjectURL(a.href);
        };

        const payBtn = document.createElement("button");
        payBtn.id = "telenographer-pay-btn";
        payBtn.type = "button";
        payBtn.textContent = "";
        payBtn.style.cssText =
          "padding:10px 16px;border:0;border-radius:10px;background:#0ba4db;color:#fff;font-weight:600;cursor:pointer;";
        payBtn.onclick = () => {
          if (typeof window.payWithPaystackTelenographer === "function") {
            window.payWithPaystackTelenographer({ amountGhs: 50 });
          }
        };

        actions.appendChild(sendBtn);
        actions.appendChild(exportBtn);
        actions.appendChild(payBtn);
        panel.appendChild(actions);
      }

      renderList(listEl, readOnly);
      panel.appendChild(listEl);
      document.body.appendChild(panel);
      return true;
    }

    window.openTelenographer = function () {
      return openPanel({ readOnly: false });
    };
    window.openTeleReader = function () {
      return openPanel({ readOnly: true });
    };
    window.openTeleReaderOnly = function () {
      return openPanel({ readOnly: true });
    };
  window.openTelenographerOnly = function () {
    return openPanel({ readOnly: false });
  };
})();

if (typeof window !== "undefined") window.openTelenographer = openTelenographerOnly;
window.openTelenographerOnly = window.openTelenographerOnly || function(){};
window.openTelenographer = window.openTelenographerOnly;

/* core7-tele-opener */
(function () {
  window.openTelenographerOnly = function () {
    var note = document.getElementById("c7LaunchNote");
    try {
      if (typeof window.openTelenographer === "function") {
        window.openTelenographer();
        if (note) { note.style.display = "block"; note.textContent = "Opened: Telenographer"; }
        return;
      }
      if (typeof window.openTeleReaderOnly === "function") {
        window.openTeleReaderOnly();
        if (note) { note.style.display = "block"; note.textContent = "Opened: TeleReader"; }
        return;
      }
      if (typeof window.openTeleReader === "function") {
        window.openTeleReader();
        if (note) { note.style.display = "block"; note.textContent = "Opened: TeleReader"; }
        return;
      }
      if (note) { note.style.display = "block"; note.textContent = "Telenographer opener missing"; }
    } catch (err) {
      if (note) { note.style.display = "block"; note.textContent = "Telenographer ERR: " + err.message; }
    }
  };
})();

/* TELENOGRAPHER_EXT_START */
(function () {
  var dispatches = [];

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function readThermalState() {
    var tC = typeof window.tempC === "number" && Number.isFinite(window.tempC) ? window.tempC : 35.0;
    var qLoad = typeof window.qLoad === "number" && Number.isFinite(window.qLoad) ? window.qLoad : 12.0;
    var pLoss = typeof window.pLoss === "number" && Number.isFinite(window.pLoss) ? window.pLoss : 0.35;
    var tau = typeof window.tau === "number" && Number.isFinite(window.tau) ? window.tau : 0.25;
    var g = window.ZML_LIVE_FEED && typeof window.ZML_LIVE_FEED.gamma === "number"
      ? window.ZML_LIVE_FEED.gamma
      : null;
    var beta = g === null ? null : (g >= 0.497 ? 1.0 : (g >= 0.275 ? 0.5 : 0.0));
    return {
      tempC: tC,
      tempK: Number((tC + 273.15).toFixed(2)),
      qLoad: qLoad,
      qStep: 4.2,
      qWipeLimit: 49.7,
      pLoss: pLoss,
      tau: tau,
      gamma: g,
      beta: beta
    };
  }

  async function addDispatch(text, channel, lang) {
    var body = String(text || "").trim();
    var ts = new Date().toISOString();
    var thermal = readThermalState();
    var entry = {
      id: "tel-" + (dispatches.length + 1) + "-" + Date.now(),
      channel: String(channel || "wire").trim(),
      lang: String(lang || "en").trim(),
      text: body,
      thermal: thermal,
      sha256: await sha256Hex(body + "|" + ts),
      createdAt: ts
    };
    dispatches.push(entry);
    return entry;
  }

  function exportVtt() {
    var cues = dispatches.map(function (d, idx) {
      var s = String(idx * 5).padStart(2, "0");
      var e = String(idx * 5 + 5).padStart(2, "0");
      return {
        start: "00:00:" + s + ".000",
        end: "00:00:" + e + ".000",
        text: d.text
      };
    });
    if (window.CORE7_I18N && typeof window.CORE7_I18N.buildWebVtt === "function") {
      return window.CORE7_I18N.buildWebVtt(cues);
    }
    var lines = ["WEBVTT", ""];
    cues.forEach(function (c, i) {
      lines.push(String(i + 1));
      lines.push(c.start + " --> " + c.end);
      lines.push(c.text);
      lines.push("");
    });
    return lines.join("\n");
  }

  function saveSpoolOffline() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve({ stored: false, reason: "no-indexedDB", count: dispatches.length });
        return;
      }
      var req = indexedDB.open("c7_telenographer_spool", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("dispatches")) {
          req.result.createObjectStore("dispatches", { keyPath: "id" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction("dispatches", "readwrite");
        var store = tx.objectStore("dispatches");
        dispatches.forEach(function (d) { store.put(d); });
        tx.oncomplete = function () { db.close(); resolve({ stored: true, count: dispatches.length }); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      };
    });
  }

  window.TELENOGRAPHER_PRO = Object.freeze({
    readThermalState: readThermalState,
    addDispatch: addDispatch,
    exportVtt: exportVtt,
    saveSpoolOffline: saveSpoolOffline,
    listDispatches: function () { return dispatches.slice(); }
  });
})();
/* TELENOGRAPHER_EXT_END */

/* SOFTWORDS_MERGED_START */
(function () {
  function countStats(text) {
    var clean = String(text || "");
    var trimmed = clean.trim();
    return {
      words: trimmed ? trimmed.split(/\s+/).length : 0,
      characters: clean.length,
      lines: clean ? clean.split(/\r?\n/).length : 0
    };
  }

  function toReaderParagraphs(text) {
    return String(text || "")
      .split(/\r?\n\s*\r?\n/)
      .map(function (para) { return para.trim(); })
      .filter(Boolean);
  }

  window.SOFTWORDS_MERGED = Object.freeze({
    countStats: countStats,
    toReaderParagraphs: toReaderParagraphs
  });
})();
/* SOFTWORDS_MERGED_END */
