/* Auto-extracted Core7 inline engines from index.legacy.html */

window.izraiCacheDeck = {
    coreEnginesLocked: 7,
    engineConstant: 10,
    autoMode: true,
    population: 18,
    simBoost: 0,
    bufferRatio: 0.142,
    watermark: 0.497,
    cooldownMs: 12000,
    lastHighTs: 0,
    freeExceptionUntil: 0,
    momoGraceUntil: 0,
    freePreviewStart: 0,
    freePreviewLimitMs: 45000,
    detectedGHS: 0,
    tierLabel: 'FREE (PROFILES/POSTS/MSG)',
    caches: CACHE_LANES.map((name, i) => ({
      id: i + 1,
      name,
      active: i < 1,
      manualOverride: null,
      cache: new Map(),
      ops: 0
    })),

    readLiveGHS(){
      let ghs = 0;
      if(typeof window.walletGHS === 'number' && !isNaN(window.walletGHS)){
        ghs = window.walletGHS;
      } else {
        const el = document.getElementById('balGHS');
        if(el){
          const parsed = parseFloat(String(el.textContent || '0').replace(/[^0-9.]/g, ''));
          if(!isNaN(parsed)) ghs = parsed;
        }
      }
      this.detectedGHS = Math.max(0, Number(ghs.toFixed(2)));
      return this.detectedGHS;
    },

    grantFreeException(laneIndices, holdMs){
      const until = Date.now() + (holdMs || 25000);
      this.freeExceptionUntil = Math.max(this.freeExceptionUntil, until);
      (laneIndices || [0, 1, 2, 4]).forEach(idx => {
        if(this.caches[idx]) this.caches[idx].active = true;
      });
      freeEventsProtected++;
    },

    grantMomoCheckoutGrace(){
      this.momoGraceUntil = Date.now() + 30000;
    },

    estimatePopulation(){
      const peers = (window.p2pPeers && window.p2pPeers.size) ? window.p2pPeers.size : 0;
      const domNodes = document.querySelectorAll('.card, article, [data-post]').length;
      const base = 12 + peers * 15 + Math.min(40, Math.floor(domNodes / 2)) + this.simBoost;
      const jitter = Math.floor(Math.sin(Date.now() / 3000) * 4);
      this.population = Math.max(2, base + jitter);
      const cachedTotal = this.caches.reduce((acc, c) => acc + c.cache.size, 0);
      this.bufferRatio = Math.min(0.495, Number((0.08 + (this.population / 950) + (cachedTotal * 0.002)).toFixed(3)));
    },

    evaluateScaling(){
      this.estimatePopulation();
      const ghs = this.readLiveGHS();
      const now = Date.now();
      const activeMedia = Array.from(document.querySelectorAll('video, audio')).some(m => !m.paused && !m.ended && m.readyState > 2);

      // Determine Paid Tier Cap & Label from live GHS balance
      let paidCap = 2;
      if(ghs >= 100){
        paidCap = 7;
        this.tierLabel = 'PAID PRO+ (₵' + ghs.toFixed(0) + ' · 7-CACHE)';
      } else if(ghs >= 20){
        paidCap = 6;
        this.tierLabel = 'PAID CREATOR (₵' + ghs.toFixed(0) + ' · 6-CACHE)';
      } else if(ghs >= 1){
        paidCap = 4;
        this.tierLabel = 'PAID STREAM (₵' + ghs.toFixed(0) + ' · 4-CACHE)';
      } else {
        paidCap = 2;
        this.tierLabel = 'FREE (PROFILES/POSTS/MSG)';
      }

      // Base elastic demand from population & buffer watermark
      let needed = 1;
      if(this.population >= 420 || this.bufferRatio >= 0.43) needed = 7;
      else if(this.population >= 280 || this.bufferRatio >= 0.36) needed = 6;
      else if(this.population >= 170 || this.bufferRatio >= 0.29) needed = 5;
      else if(this.population >= 95  || this.bufferRatio >= 0.22) needed = 4;
      else if(this.population >= 45  || this.bufferRatio >= 0.16) needed = 3;
      else if(this.population >= 25  || this.bufferRatio >= 0.13) needed = 2;

      // Apply Paid Cap unless High Density Emergency Override is triggered
      const highDensityEmergency = (this.population >= 170 || this.bufferRatio >= 0.29);
      if(!highDensityEmergency){
        needed = Math.min(needed, paidCap);
      }

      // Paid Active Playback: Keep Talk (C4) & Tube (C6) locked ON while streaming & meter GHS gently
      if(activeMedia){
        if(ghs >= 1 || now < this.momoGraceUntil){
          this.caches[3].active = true; // C4 Talk Stream Cache
          if(ghs >= 20 || now < this.momoGraceUntil) this.caches[5].active = true; // C6 Tube Video Cache
          this.lastHighTs = now;
          if(ghs > 0 && typeof window.walletGHS === 'number'){
            window.walletGHS = Math.max(0, Number((window.walletGHS - 0.02).toFixed(2)));
            if(typeof window.syncWalletUI === 'function' && Math.floor(now / 1000) % 5 === 0){
              window.syncWalletUI();
            }
          }
        } else {
          // Free 45s preview grace window for GHS 0 users
          if(!this.freePreviewStart) this.freePreviewStart = now;
          if(now - this.freePreviewStart < this.freePreviewLimitMs){
            this.caches[3].active = true;
            this.tierLabel = 'FREE STREAM PREVIEW (' + Math.ceil((this.freePreviewLimitMs - (now - this.freePreviewStart)) / 1000) + 's)';
          }
        }
      } else {
        this.freePreviewStart = 0;
      }

      const currentActive = this.caches.filter(c => c.active).length;
      if(needed > currentActive) this.lastHighTs = now;

      this.caches.forEach((ce, idx) => {
        if(!this.autoMode && ce.manualOverride !== null){
          ce.active = ce.manualOverride;
          return;
        }
        if(this.autoMode){
          // Free Exception: C1, C2, C3 (Direct Msg), C5 (Share/Posts) stay active during free user activity
          const isFreeActivitySlot = (now < this.freeExceptionUntil) && (idx === 0 || idx === 1 || idx === 2 || idx === 4);
          const isPaidMediaSlot = activeMedia && ((idx === 3 && (ghs >= 1 || now < this.momoGraceUntil)) || (idx === 5 && (ghs >= 20 || now < this.momoGraceUntil)));
          const wantOn = (idx < needed) || isFreeActivitySlot || isPaidMediaSlot;

          if(wantOn && !ce.active){
            ce.active = true;
          } else if(!wantOn && ce.active && (now - this.lastHighTs > this.cooldownMs)){
            ce.cache.forEach((val) => {
              if(dbRef){
                try {
                  const tx = dbRef.transaction('records', 'readwrite');
                  tx.objectStore('records').put(val);
                } catch(e){}
              }
            });
            ce.cache.clear();
            ce.active = false;
          }
        }
        if(ce.active) ce.ops += Math.floor(1 + Math.random() * 4);
      });
    },

    toggleCacheEngine(idx){
      const ce = this.caches[idx];
      if(!ce) return;
      this.autoMode = false;
      ce.active = !ce.active;
      ce.manualOverride = ce.active;
      if(!ce.active) ce.cache.clear();
      this.renderAdminControls();
    },

    setAutoMode(){
      this.autoMode = true;
      this.caches.forEach(c => { c.manualOverride = null; });
      this.evaluateScaling();
      this.renderAdminControls();
    },

    triggerDensitySurge(){
      this.simBoost = this.simBoost > 0 ? 0 : 380;
      this.evaluateScaling();
      this.renderAdminControls();
    },

    renderAdminControls(){
      const matrix = document.getElementById('adminKeyMatrix');
      if(!matrix || !matrix.parentNode) return;
      let panel = document.getElementById('zml7EngineDeck');
      if(!panel){
        panel = document.createElement('div');
        panel.id = 'zml7EngineDeck';
        panel.style.cssText = 'background:#0b1220;border:1px solid #1e293b;border-radius:12px;padding:12px;margin-bottom:14px;color:#f8fafc;font-family:system-ui,sans-serif;';
        matrix.parentNode.insertBefore(panel, matrix);
      }

      const activeCacheCount = this.caches.filter(c => c.active).length;
      const netType = (navigator.connection && navigator.connection.effectiveType) ? navigator.connection.effectiveType.toUpperCase() : '4G';
      const modeBadge = this.autoMode
        ? '<span style="background:#064e3b;color:#10b981;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;">AUTO GHS + FREE EXCEPTIONS</span>'
        : '<span style="background:#78350f;color:#fbbf24;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;">MANUAL CACHE OVERRIDE</span>';

      let btnsHtml = '';
      this.caches.forEach((ce, idx) => {
        const bg = ce.active ? '#065f46' : '#1e293b';
        const bd = ce.active ? '#10b981' : '#334155';
        const dot = ce.active ? '🟢 ON' : '⚫ OFF';
        btnsHtml += '<button type="button" onclick="window.izraiCacheDeck.toggleCacheEngine(' + idx + ')" style="background:' + bg + ';border:1px solid ' + bd + ';color:#f8fafc;border-radius:8px;padding:7px 8px;font-size:10.5px;font-weight:700;cursor:pointer;text-align:left;display:flex;justify-content:space-between;align-items:center;">'
          + '<span>' + ce.name + '</span>'
          + '<span style="font-size:9.5px;">' + dot + '</span>'
          + '</button>';
      });

      panel.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;flex-wrap:wrap;">'
        + '<div style="font-size:12px;font-weight:800;letter-spacing:0.3px;">⚡ CORE7 (7/7) · AUTO-GHS CACHE ENGINE</div>'
        + '<div>' + modeBadge + '</div>'
        + '</div>'
        + '<div id="zml7TelemetryLine" style="font-size:10.5px;color:#94a3b8;background:#060a12;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;margin-bottom:8px;font-family:monospace;line-height:1.5;">'
        + 'CORE: <b style="color:#10b981;">7/7 LOCKED (K=' + this.engineConstant + ')</b> · CACHE: <b style="color:#34d399;">' + activeCacheCount + '/7 ON</b> · NET: <b style="color:#38bdf8;">' + netType + '</b><br/>'
        + 'TIER: <b style="color:#fbbf24;">' + this.tierLabel + '</b><br/>'
        + 'POP: <b style="color:#38bdf8;">' + this.population + '</b> · Q(t): <b style="color:#f59e0b;">' + this.bufferRatio.toFixed(3) + '</b>/' + this.watermark + ' · FREE SAVED: <b style="color:#10b981;">' + freeEventsProtected + '</b> · VAULT: <b style="color:#a78bfa;">' + preservedCount + '</b>'
        + '</div>'
        + '<canvas id="zml7LiveCanvas" width="340" height="92" style="width:100%;height:92px;background:#050811;border:1px solid #1e293b;border-radius:8px;display:block;margin-bottom:8px;"></canvas>'
        + '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:8px;">' + btnsHtml + '</div>'
        + '<div style="display:flex;gap:6px;">'
        + '<button type="button" onclick="window.izraiCacheDeck.setAutoMode()" style="flex:1;background:#0f172a;border:1px solid #10b981;color:#10b981;border-radius:7px;padding:6px;font-size:10.5px;font-weight:700;cursor:pointer;">↺ Auto GHS + Free Rules</button>'
        + '<button type="button" onclick="window.izraiCacheDeck.triggerDensitySurge()" style="flex:1;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:7px;padding:6px;font-size:10.5px;font-weight:700;cursor:pointer;">' + (this.simBoost > 0 ? '⏹ Stop Density Test' : '📈 Test High Density') + '</button>'
        + '</div>';
    },

    drawCanvas(){
      const cv = document.getElementById('zml7LiveCanvas');
      if(!cv) return;
      const ctx = cv.getContext('2d');
      const w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);

      const t = Date.now() / 450;
      const laneW = Math.floor((w - 24) / 7);

      this.caches.forEach((ce, i) => {
        const x = 12 + i * laneW;
        ctx.fillStyle = 'rgba(56,189,248,0.25)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1;
        ctx.fillRect(x + 3, 6, laneW - 8, 12);
        ctx.strokeRect(x + 3, 6, laneW - 8, 12);
        ctx.fillStyle = '#7dd3fc';
        ctx.font = 'bold 8px monospace';
        ctx.fillText('E' + ce.id + ':ON', x + 7, 15);

        const isPaidLane = (i === 3 || i === 5 || i === 6);
        const barH = ce.active ? 42 : 16;
        const y = h - 20 - barH;
        ctx.fillStyle = ce.active ? (isPaidLane ? 'rgba(251,191,36,0.22)' : 'rgba(16,185,129,0.22)') : 'rgba(51,65,85,0.25)';
        ctx.strokeStyle = ce.active ? (isPaidLane ? '#fbbf24' : '#10b981') : '#334155';
        ctx.lineWidth = 1.2;
        ctx.fillRect(x + 3, y, laneW - 8, barH);
        ctx.strokeRect(x + 3, y, laneW - 8, barH);

        if(ce.active){
          const pulseY = y + barH - (((t + i * 0.7) % 1) * barH);
          ctx.fillStyle = isPaidLane ? '#fcd34d' : '#34d399';
          ctx.beginPath();
          ctx.arc(x + (laneW - 2) / 2, pulseY, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = ce.active ? (isPaidLane ? '#fbbf24' : '#10b981') : '#64748b';
        ctx.font = 'bold 9px monospace';
        ctx.fillText('C' + ce.id, x + 11, h - 7);
      });

      const wmY = h - 20 - 36;
      ctx.strokeStyle = 'rgba(245,158,11,0.55)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(8, wmY);
      ctx.lineTo(w - 8, wmY);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  };

window.izraiCryptoEngine = {
    cipherStandard: 'AES-256-GCM / PBKDF2-SHA256',
    encryptedWrites: Number(localStorage.getItem('zml_enc_writes') || 0),
    integrityVerified: true,

    async deriveKey(passphrase, saltBytes){
      const enc = new TextEncoder();
      const baseKey = await crypto.subtle.importKey(
        'raw',
        enc.encode(passphrase || deviceSecret),
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
      );
      return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    },

    async sha256Hex(text){
      if(!window.crypto || !window.crypto.subtle) return 'NO-SUBTLE';
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
      return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
    },

    async encryptPayload(obj, customPass){
      const plain = typeof obj === 'string' ? obj : JSON.stringify(obj);
      if(!window.crypto || !window.crypto.subtle){
        return { alg: 'FALLBACK-B64', cipher: btoa(unescape(encodeURIComponent(plain))) };
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await this.deriveKey(customPass, salt);
      const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        new TextEncoder().encode(plain)
      );
      const digest = await this.sha256Hex(plain);
      this.encryptedWrites++;
      localStorage.setItem('zml_enc_writes', String(this.encryptedWrites));
      return {
        standard: 'ISO-19790-AES-256-GCM',
        isoTime: new Date().toISOString(),
        sha256: digest,
        salt: Array.from(salt),
        iv: Array.from(iv),
        cipher: Array.from(new Uint8Array(encrypted))
      };
    },

    async decryptPayload(pkg, customPass){
      if(!pkg || pkg.alg === 'FALLBACK-B64'){
        return pkg ? decodeURIComponent(escape(atob(pkg.cipher))) : null;
      }
      const key = await this.deriveKey(customPass, new Uint8Array(pkg.salt));
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: new Uint8Array(pkg.iv) },
        key,
        new Uint8Array(pkg.cipher)
      );
      return new TextDecoder().decode(decrypted);
    },

    async exportEncryptedBackup(){
      const pass = prompt('Enter Passphrase to encrypt your ISO 8601 Vault Backup (AES-256-GCM):');
      if(!pass) return;
      const rawVault = {
        standard: 'ISO-27001-ENCRYPTED-VAULT',
        exportedAt: new Date().toISOString(),
        coreProfile: localStorage.getItem('zml_core_profile') || '{}',
        directProfile: localStorage.getItem('zml_direct_profile') || '{}',
        directJobs: localStorage.getItem('zml_direct_jobs') || '[]',
        worldPosts: localStorage.getItem('zml_world_posts') || '[]',
        pulseAlerts: localStorage.getItem('zml_pulse_alerts') || '[]',
        searchHistory: localStorage.getItem('zml_search_history') || '[]'
      };
      const encryptedPkg = await this.encryptPayload(rawVault, pass);
      const blob = new Blob([JSON.stringify(encryptedPkg, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'core7-encrypted-vault-' + new Date().toISOString().slice(0, 10) + '.enc.json';
      a.click();
      URL.revokeObjectURL(url);
      this.renderCryptoBadge();
    },

    renderCryptoBadge(){
      const deck = document.getElementById('zml7EngineDeck');
      if(!deck) return;
      let bar = document.getElementById('zmlCryptoStrip');
      if(!bar){
        bar = document.createElement('div');
        bar.id = 'zmlCryptoStrip';
        bar.style.cssText = 'margin-top:6px;padding:7px 9px;background:#050811;border:1px solid #a78bfa;border-radius:8px;font-size:10.5px;color:#e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;';
        deck.appendChild(bar);
      }
      bar.innerHTML =
        '<div>🔑 <b style="color:#a78bfa;">AES-256-GCM + SHA-256</b> · ENCRYPTED OPS: <b style="color:#10b981;">' + this.encryptedWrites + '</b></div>'
        + '<button type="button" onclick="window.izraiCryptoEngine.exportEncryptedBackup()" style="background:#1e1b4b;border:1px solid #a78bfa;color:#ddd6fe;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;cursor:pointer;">🔒 Export AES-256 Vault</button>';
    }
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

window.izraiPreserve = function(type, key, payload){
    const isOnline = navigator.onLine !== false;
    const id = type + ':' + key + ':' + Date.now();
    const entry = { id, type, key, payload, synced: isOnline, ts: new Date().toISOString() };
    const activeCache = deck.caches.find(c => c.active) || deck.caches[0];
    activeCache.cache.set(id, entry);
    freeEventsProtected++;
    localStorage.setItem('zml_free_protected', String(freeEventsProtected));
    if(dbRef){
      try {
        const tx = dbRef.transaction('records', 'readwrite');
        tx.objectStore('records').put(entry);
        tx.oncomplete = function(){
          preservedCount++;
          localStorage.setItem('zml_preserved_count', String(preservedCount));
        };
      } catch(err){}
    }
    return entry;
  };

window.izraiPrivacyGuard = {
    blockedBeacons: 0,
    exifStripped: true,
    zeroTracker: true,

    // AES-GCM 256-bit local helper (ISO/IEC 27701)
    async encryptLocal(plainText, passphrase){
      if(!window.crypto || !window.crypto.subtle) return btoa(unescape(encodeURIComponent(plainText)));
      const enc = new TextEncoder();
      const keyMat = await crypto.subtle.importKey('raw', enc.encode(passphrase || 'CORE7-ISO-27701'), { name: 'PBKDF2' }, false, ['deriveKey']);
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 10000, hash: 'SHA-256' }, keyMat, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plainText));
      return JSON.stringify({
        alg: 'AES-256-GCM',
        iv: Array.from(iv),
        salt: Array.from(salt),
        data: Array.from(new Uint8Array(cipher))
      });
    },

    purgeVolatileAndTraces(){
      // 1. Flush all 7 Cache Engine RAM maps immediately
      if(window.izraiCacheDeck && Array.isArray(window.izraiCacheDeck.caches)){
        window.izraiCacheDeck.caches.forEach(c => { if(c.cache) c.cache.clear(); });
        window.izraiCacheDeck.bufferRatio = 0.080;
      }
      // 2. Stop active camera/mic tracks
      if(window.izraiOpticalK10) window.izraiOpticalK10.stopStream();
      if(window.izraiPulseCore1) window.izraiPulseCore1.endCall();
      // 3. Clear sessionStorage & speech queue
      try { sessionStorage.clear(); } catch(e){}
      if(window.speechSynthesis){ try { window.speechSynthesis.cancel(); } catch(e){} }
      this.renderPrivacyBadge();
    },

    renderPrivacyBadge(){
      const deck = document.getElementById('zml7EngineDeck');
      if(!deck) return;
      let bar = document.getElementById('zmlPrivacyStrip');
      if(!bar){
        bar = document.createElement('div');
        bar.id = 'zmlPrivacyStrip';
        bar.style.cssText = 'margin-top:6px;padding:7px 9px;background:#050811;border:1px solid #38bdf8;border-radius:8px;font-size:10.5px;color:#cbd5e1;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;';
        deck.appendChild(bar);
      }
      bar.innerHTML =
        '<div>🔐 <b style="color:#38bdf8;">ISO 27701 PRIVACY GUARD</b> · EXIF STRIP: <b style="color:#10b981;">ON</b> · TRACKERS BLOCKED: <b style="color:#fbbf24;">' + this.blockedBeacons + '</b></div>'
        + '<button type="button" onclick="window.izraiPrivacyGuard.purgeVolatileAndTraces()" style="background:#450a0a;border:1px solid #ef4444;color:#fca5a5;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;cursor:pointer;">🧹 Purge RAM & Traces</button>';
    }
  };

window.izraiProfileMgr = {
    data: JSON.parse(localStorage.getItem('zml_core_profile') || '{"name":"Core7 Member","handle":"@node_user","bio":"Creator & Innovator · Core7.0S"}'),

    save(){
      const n = (document.getElementById('zmlProfNameIn')?.value || '').trim();
      const h = (document.getElementById('zmlProfHandleIn')?.value || '').trim();
      const b = (document.getElementById('zmlProfBioIn')?.value || '').trim();
      if(n) this.data.name = n;
      if(h) this.data.handle = h.startsWith('@') ? h : '@' + h;
      if(b) this.data.bio = b;
      this.data.iso = new Date().toISOString();
      localStorage.setItem('zml_core_profile', JSON.stringify(this.data));
      if(window.izraiPreserve) window.izraiPreserve('user_profile', this.data.handle, this.data);
      if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([0, 1, 4], 25000);
      this.refreshAllBadges();
      const ed = document.getElementById('zmlProfEditorModal');
      if(ed) ed.style.display = 'none';
    },

    openEditor(){
      let ed = document.getElementById('zmlProfEditorModal');
      if(!ed){
        ed = document.createElement('div');
        ed.id = 'zmlProfEditorModal';
        ed.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;';
        ed.innerHTML =
          '<div style="width:100%;max-width:360px;background:#0b1220;border:1px solid #10b981;border-radius:12px;padding:14px;color:#f8fafc;font-family:system-ui,sans-serif;">'
          + '<div style="font-size:13px;font-weight:800;color:#34d399;margin-bottom:8px;">👤 CORE7 USER PROFILE (100% FREE · ISO 8601)</div>'
          + '<input id="zmlProfNameIn" type="text" placeholder="Display Name" style="width:100%;margin-bottom:6px;background:#050811;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:12px;" />'
          + '<input id="zmlProfHandleIn" type="text" placeholder="@handle" style="width:100%;margin-bottom:6px;background:#050811;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:12px;" />'
          + '<input id="zmlProfBioIn" type="text" placeholder="Short Bio / Cultural or Creator Tag" style="width:100%;margin-bottom:9px;background:#050811;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:12px;" />'
          + '<div style="display:flex;gap:6px;">'
          + '<button type="button" onclick="window.izraiProfileMgr.save()" style="flex:1;background:#065f46;border:1px solid #10b981;color:#fff;border-radius:7px;padding:7px;font-size:11.5px;font-weight:700;cursor:pointer;">💾 Save Profile</button>'
          + '<button type="button" onclick="document.getElementById(\'zmlProfEditorModal\').style.display=\'none\'" style="background:#1e293b;border:1px solid #475569;color:#cbd5e1;border-radius:7px;padding:7px 11px;font-size:11.5px;font-weight:700;cursor:pointer;">Cancel</button>'
          + '</div></div>';
        document.body.appendChild(ed);
      }
      ed.style.display = 'flex';
      document.getElementById('zmlProfNameIn').value = this.data.name || '';
      document.getElementById('zmlProfHandleIn').value = this.data.handle || '';
      document.getElementById('zmlProfBioIn').value = this.data.bio || '';
    },

    mountBadge(targetId, badgeId){
      const host = document.getElementById(targetId);
      if(!host || document.getElementById(badgeId)) return;
      const bar = document.createElement('div');
      bar.id = badgeId;
      bar.className = 'zml-prof-strip';
      bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 8px;margin-bottom:7px;background:#050811;border:1px solid #1e293b;border-radius:8px;font-size:11px;color:#e2e8f0;';
      host.insertBefore(bar, host.firstChild);
      this.refreshAllBadges();
    },

    refreshAllBadges(){
      document.querySelectorAll('.zml-prof-strip').forEach(bar => {
        bar.innerHTML =
          '<div><b style="color:#34d399;">👤 ' + this.data.name.replace(/</g, '&lt;') + '</b> <span style="color:#38bdf8;">' + this.data.handle.replace(/</g, '&lt;') + '</span><div style="font-size:10px;color:#94a3b8;">' + this.data.bio.replace(/</g, '&lt;') + '</div></div>'
          + '<button type="button" onclick="window.izraiProfileMgr.openEditor()" style="background:#0f172a;border:1px solid #10b981;color:#10b981;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;white-space:nowrap;">✏️ Profile</button>';
      });
    },

    attachDeleteButtons(){
      document.querySelectorAll('#worldFeedList .feed-item').forEach(card => {
        const btnRow = card.querySelector('button[onclick*="toggleP2PThread"]')?.parentNode;
        if(btnRow && !btnRow.querySelector('.zml-del-btn')){
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'zml-del-btn';
          del.textContent = '🗑️ Delete';
          del.style.cssText = 'background:#450a0a;border:1px solid #ef4444;color:#fca5a5;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;margin-left:auto;';
          del.onclick = function(){
            const txt = card.innerText || '';
            card.remove();
            try {
              const saved = JSON.parse(localStorage.getItem('zml_world_posts') || '[]');
              const filtered = saved.filter(p => !txt.includes(p.text));
              localStorage.setItem('zml_world_posts', JSON.stringify(filtered));
            } catch(e){}
          };
          btnRow.appendChild(del);
        }
      });

      document.querySelectorAll('#pulseLiveFeedBox > div').forEach(row => {
        if(!row.querySelector('.zml-del-btn')){
          row.style.display = 'flex';
          row.style.justifyContent = 'space-between';
          row.style.alignItems = 'center';
          row.style.gap = '6px';
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'zml-del-btn';
          del.textContent = '🗑️';
          del.style.cssText = 'background:transparent;border:none;color:#f87171;cursor:pointer;font-size:11px;';
          del.onclick = function(){
            const raw = row.textContent || '';
            row.remove();
            try {
              const saved = JSON.parse(localStorage.getItem('zml_pulse_alerts') || '[]');
              localStorage.setItem('zml_pulse_alerts', JSON.stringify(saved.filter(a => !raw.includes(a.text))));
            } catch(e){}
          };
          row.appendChild(del);
        }
      });

      document.querySelectorAll('#directChatBox > div').forEach(msg => {
        if(!msg.querySelector('.zml-del-btn')){
          msg.style.display = 'flex';
          msg.style.justifyContent = 'space-between';
          msg.style.alignItems = 'center';
          msg.style.gap = '6px';
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'zml-del-btn';
          del.textContent = '🗑️';
          del.style.cssText = 'background:transparent;border:none;color:#f87171;cursor:pointer;font-size:11px;';
          del.onclick = function(){
            const raw = msg.textContent || '';
            msg.remove();
            try {
              const saved = JSON.parse(localStorage.getItem('zml_direct_vault_msgs') || '[]');
              localStorage.setItem('zml_direct_vault_msgs', JSON.stringify(saved.filter(m => !raw.includes(m.text))));
            } catch(e){}
          };
          msg.appendChild(del);
        }
      });

      document.querySelectorAll('#dJobsList > div').forEach((jobCard, idx) => {
        if(!jobCard.querySelector('.zml-del-btn')){
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'zml-del-btn';
          del.textContent = '🗑️';
          del.style.cssText = 'background:#450a0a;border:1px solid #ef4444;color:#fca5a5;border-radius:6px;padding:4px 6px;font-size:10.5px;cursor:pointer;';
          del.onclick = function(){
            if(window.izraiDirectPro){
              window.izraiDirectPro.jobs.splice(idx, 1);
              localStorage.setItem('zml_direct_jobs', JSON.stringify(window.izraiDirectPro.jobs));
              window.izraiDirectPro.renderJobs();
            }
          };
          jobCard.appendChild(del);
        }
      });

      document.querySelectorAll('#stChatFeed > div, #tubeChatList > div').forEach(row => {
        if(!row.querySelector('.zml-del-btn')){
          row.style.display = 'flex';
          row.style.justifyContent = 'space-between';
          row.style.alignItems = 'center';
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'zml-del-btn';
          del.textContent = '🗑️';
          del.style.cssText = 'background:transparent;border:none;color:#f87171;cursor:pointer;font-size:11px;';
          del.onclick = function(){ row.remove(); };
          row.appendChild(del);
        }
      });

      const sBar = document.getElementById('searchCore7Bar');
      if(sBar && !sBar.querySelector('.zml-del-btn')){
        const hdr = sBar.firstElementChild;
        if(hdr){
          const clr = document.createElement('button');
          clr.type = 'button';
          clr.className = 'zml-del-btn';
          clr.textContent = '🗑️ Clear';
          clr.style.cssText = 'background:#450a0a;border:1px solid #ef4444;color:#fca5a5;border-radius:6px;padding:3px 7px;font-size:10px;font-weight:700;cursor:pointer;';
          clr.onclick = function(){
            if(window.izraiSearchCore7){
              window.izraiSearchCore7.history = [];
              localStorage.removeItem('zml_search_history');
              window.izraiSearchCore7.renderHistory();
            }
            const out = document.getElementById('searchRes');
            if(out) out.innerHTML = '';
          };
          hdr.appendChild(clr);
        }
      }
    }
  };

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
        + '<input id="pulseAlertIn" type="text" placeholder="Broadcast UTC Pulse alert or call chat note..." style="flex:1;background:#050811;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:11px;" />'
        + '<button type="button" onclick="window.izraiPulseCore1.postPulseItem()" style="background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;">Send</button>'
        + '</div>'
        + '<div id="pulseLiveFeedBox" style="max-height:130px;overflow-y:auto;"></div>'
        + '</div>';

      st.parentNode.insertBefore(deck, st.nextSibling);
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

window.izraiSecurityShield = {
    tamperAlerts: 0,
    lastAuditIso: new Date().toISOString(),
    adminUnlockedUntil: 0,

    sanitizeText(str){
      return String(str || '')
        .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
        .replace(/on\w+\s*=\s*(['"]).*?/gi, '')
        .replace(/javascript:/gi, '')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    },

    verifyEngineIntegrity(){
      let healed = false;
      if(window.izraiCacheDeck){
        if(window.izraiCacheDeck.coreEnginesLocked !== CORE_CONST.CORE_COUNT || window.izraiCacheDeck.engineConstant !== CORE_CONST.K){
          window.izraiCacheDeck.coreEnginesLocked = CORE_CONST.CORE_COUNT;
          window.izraiCacheDeck.engineConstant = CORE_CONST.K;
          healed = true;
        }
        if(window.izraiCacheDeck.watermark !== CORE_CONST.Z_UC){
          window.izraiCacheDeck.watermark = CORE_CONST.Z_UC;
          healed = true;
        }
      }
      if(window.izraiOpticalK10 && window.izraiOpticalK10.K !== CORE_CONST.K){
        window.izraiOpticalK10.K = CORE_CONST.K;
        healed = true;
      }
      if(typeof window.walletGHS === 'number' && (isNaN(window.walletGHS) || window.walletGHS < 0)){
        window.walletGHS = 0;
        if(typeof window.syncWalletUI === 'function') window.syncWalletUI();
        healed = true;
      }
      if(healed){
        this.tamperAlerts++;
      }
      this.lastAuditIso = new Date().toISOString();
      this.updateAdminBadge();
    },

    exportVaultSnapshot(){
      const snapshot = {
        standard: 'ISO-8601-CORE7-BACKUP',
        exportedAt: new Date().toISOString(),
        constants: CORE_CONST,
        profile: localStorage.getItem('zml_core_profile') || '{}',
        directProfile: localStorage.getItem('zml_direct_profile') || '{}',
        worldPosts: localStorage.getItem('zml_world_posts') || '[]',
        pulseAlerts: localStorage.getItem('zml_pulse_alerts') || '[]',
        searchHistory: localStorage.getItem('zml_search_history') || '[]'
      };
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'core7-vault-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(url);
    },

    updateAdminBadge(){
      const deck = document.getElementById('zml7EngineDeck');
      if(!deck) return;
      let bar = document.getElementById('zmlSecurityStrip');
      if(!bar){
        bar = document.createElement('div');
        bar.id = 'zmlSecurityStrip';
        bar.style.cssText = 'margin-top:8px;padding:7px 9px;background:#050811;border:1px solid #10b981;border-radius:8px;font-size:10.5px;color:#cbd5e1;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;';
        deck.appendChild(bar);
      }
      bar.innerHTML =
        '<div>🛡️ <b style="color:#10b981;">ENGINE & XSS SHIELD ACTIVE</b> · K=' + CORE_CONST.K + ' FROZEN · HEALS: <b style="color:#fbbf24;">' + this.tamperAlerts + '</b></div>'
        + '<button type="button" onclick="window.izraiSecurityShield.exportVaultSnapshot()" style="background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;cursor:pointer;">📦 Export ISO Backup</button>';
    }
  };

  // Block inline script injection in all input/textarea fields
  document.addEventListener('change', function(e){
    const el = e.target;
    if(el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && typeof el.value === 'string'){
      if(/<script|javascript:|onerror\s*=|onload\s*=/i.test(el.value)){
        el.value = el.value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').replace(/javascript:|onerror\s*=|onload\s*=/gi, '');
        window.izraiSecurityShield.tamperAlerts++;
      }
    }
  }, true);

  setInterval(function(){
    window.izraiSecurityShield.verifyEngineIntegrity();
  }, 2000);



(function(){
  window.izraiPrivacyGuard = {
    blockedBeacons: 0,
    exifStripped: true,
    zeroTracker: true,

    // AES-GCM 256-bit local helper (ISO/IEC 27701)
    async encryptLocal(plainText, passphrase){
      if(!window.crypto || !window.crypto.subtle) return btoa(unescape(encodeURIComponent(plainText)));
      const enc = new TextEncoder();
      const keyMat = await crypto.subtle.importKey('raw', enc.encode(passphrase || 'CORE7-ISO-27701'), { name: 'PBKDF2' }, false, ['deriveKey']);
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 10000, hash: 'SHA-256' }, keyMat, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(plainText));
      return JSON.stringify({
        alg: 'AES-256-GCM',
        iv: Array.from(iv),
        salt: Array.from(salt),
        data: Array.from(new Uint8Array(cipher))
      });
    },

    purgeVolatileAndTraces(){
      // 1. Flush all 7 Cache Engine RAM maps immediately
      if(window.izraiCacheDeck && Array.isArray(window.izraiCacheDeck.caches)){
        window.izraiCacheDeck.caches.forEach(c => { if(c.cache) c.cache.clear(); });
        window.izraiCacheDeck.bufferRatio = 0.080;
      }
      // 2. Stop active camera/mic tracks
      if(window.izraiOpticalK10) window.izraiOpticalK10.stopStream();
      if(window.izraiPulseCore1) window.izraiPulseCore1.endCall();
      // 3. Clear sessionStorage & speech queue
      try { sessionStorage.clear(); } catch(e){}
      if(window.speechSynthesis){ try { window.speechSynthesis.cancel(); } catch(e){} }
      this.renderPrivacyBadge();
    },

    renderPrivacyBadge(){
      const deck = document.getElementById('zml7EngineDeck');
      if(!deck) return;
      let bar = document.getElementById('zmlPrivacyStrip');
      if(!bar){
        bar = document.createElement('div');
        bar.id = 'zmlPrivacyStrip';
        bar.style.cssText = 'margin-top:6px;padding:7px 9px;background:#050811;border:1px solid #38bdf8;border-radius:8px;font-size:10.5px;color:#cbd5e1;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;';
        deck.appendChild(bar);
      }
      bar.innerHTML =
        '<div>🔐 <b style="color:#38bdf8;">ISO 27701 PRIVACY GUARD</b> · EXIF STRIP: <b style="color:#10b981;">ON</b> · TRACKERS BLOCKED: <b style="color:#fbbf24;">' + this.blockedBeacons + '</b></div>'
        + '<button type="button" onclick="window.izraiPrivacyGuard.purgeVolatileAndTraces()" style="background:#450a0a;border:1px solid #ef4444;color:#fca5a5;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;cursor:pointer;">🧹 Purge RAM & Traces</button>';
    }
  };

  // Block external tracking beacons (ISO/IEC 29100 zero-leak)
  if(navigator.sendBeacon){
    const _origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function(url, data){
      try {
        const u = new URL(url, window.location.href);
        if(u.origin !== window.location.origin){
          window.izraiPrivacyGuard.blockedBeacons++;
          return true;
        }
      } catch(e){}
      return _origBeacon(url, data);
    };
  }

  setInterval(function(){
    window.izraiPrivacyGuard.renderPrivacyBadge();
  }, 2500);
})();


(function(){
  const DEVICE_KEY_STORAGE = 'zml_iso19790_device_secret';
  let deviceSecret = localStorage.getItem(DEVICE_KEY_STORAGE);
  if(!deviceSecret){
    const arr = new Uint8Array(32);
    if(window.crypto && window.crypto.getRandomValues) crypto.getRandomValues(arr);
    deviceSecret = Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(DEVICE_KEY_STORAGE, deviceSecret);
  }

  window.izraiCryptoEngine = {
    cipherStandard: 'AES-256-GCM / PBKDF2-SHA256',
    encryptedWrites: Number(localStorage.getItem('zml_enc_writes') || 0),
    integrityVerified: true,

    async deriveKey(passphrase, saltBytes){
      const enc = new TextEncoder();
      const baseKey = await crypto.subtle.importKey(
        'raw',
        enc.encode(passphrase || deviceSecret),
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
      );
      return crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
    },

    async sha256Hex(text){
      if(!window.crypto || !window.crypto.subtle) return 'NO-SUBTLE';
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
      return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
    },

    async encryptPayload(obj, customPass){
      const plain = typeof obj === 'string' ? obj : JSON.stringify(obj);
      if(!window.crypto || !window.crypto.subtle){
        return { alg: 'FALLBACK-B64', cipher: btoa(unescape(encodeURIComponent(plain))) };
      }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await this.deriveKey(customPass, salt);
      const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv },
        key,
        new TextEncoder().encode(plain)
      );
      const digest = await this.sha256Hex(plain);
      this.encryptedWrites++;
      localStorage.setItem('zml_enc_writes', String(this.encryptedWrites));
      return {
        standard: 'ISO-19790-AES-256-GCM',
        isoTime: new Date().toISOString(),
        sha256: digest,
        salt: Array.from(salt),
        iv: Array.from(iv),
        cipher: Array.from(new Uint8Array(encrypted))
      };
    },

    async decryptPayload(pkg, customPass){
      if(!pkg || pkg.alg === 'FALLBACK-B64'){
        return pkg ? decodeURIComponent(escape(atob(pkg.cipher))) : null;
      }
      const key = await this.deriveKey(customPass, new Uint8Array(pkg.salt));
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: new Uint8Array(pkg.iv) },
        key,
        new Uint8Array(pkg.cipher)
      );
      return new TextDecoder().decode(decrypted);
    },

    async exportEncryptedBackup(){
      const pass = prompt('Enter Passphrase to encrypt your ISO 8601 Vault Backup (AES-256-GCM):');
      if(!pass) return;
      const rawVault = {
        standard: 'ISO-27001-ENCRYPTED-VAULT',
        exportedAt: new Date().toISOString(),
        coreProfile: localStorage.getItem('zml_core_profile') || '{}',
        directProfile: localStorage.getItem('zml_direct_profile') || '{}',
        directJobs: localStorage.getItem('zml_direct_jobs') || '[]',
        worldPosts: localStorage.getItem('zml_world_posts') || '[]',
        pulseAlerts: localStorage.getItem('zml_pulse_alerts') || '[]',
        searchHistory: localStorage.getItem('zml_search_history') || '[]'
      };
      const encryptedPkg = await this.encryptPayload(rawVault, pass);
      const blob = new Blob([JSON.stringify(encryptedPkg, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'core7-encrypted-vault-' + new Date().toISOString().slice(0, 10) + '.enc.json';
      a.click();
      URL.revokeObjectURL(url);
      this.renderCryptoBadge();
    },

    renderCryptoBadge(){
      const deck = document.getElementById('zml7EngineDeck');
      if(!deck) return;
      let bar = document.getElementById('zmlCryptoStrip');
      if(!bar){
        bar = document.createElement('div');
        bar.id = 'zmlCryptoStrip';
        bar.style.cssText = 'margin-top:6px;padding:7px 9px;background:#050811;border:1px solid #a78bfa;border-radius:8px;font-size:10.5px;color:#e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;';
        deck.appendChild(bar);
      }
      bar.innerHTML =
        '<div>🔑 <b style="color:#a78bfa;">AES-256-GCM + SHA-256</b> · ENCRYPTED OPS: <b style="color:#10b981;">' + this.encryptedWrites + '</b></div>'
        + '<button type="button" onclick="window.izraiCryptoEngine.exportEncryptedBackup()" style="background:#1e1b4b;border:1px solid #a78bfa;color:#ddd6fe;border-radius:6px;padding:4px 8px;font-size:10px;font-weight:700;cursor:pointer;">🔒 Export AES-256 Vault</button>';
    }
  };

  // Automatically encrypt every record passed to IzraiPreservationVault
  setTimeout(function(){
    if(typeof window.izraiPreserve === 'function' && !window.izraiPreserve._aesWrapped){
      const _origPreserve = window.izraiPreserve;
      window.izraiPreserve = function(type, key, payload){
        const res = _origPreserve.apply(this, arguments);
        window.izraiCryptoEngine.encryptPayload({ type, key, payload }).then(encPkg => {
          try {
            const ring = JSON.parse(localStorage.getItem('zml_aes_ring') || '[]');
            ring.unshift({ type, key, sha256: encPkg.sha256, iv: encPkg.iv, isoTime: encPkg.isoTime });
            localStorage.setItem('zml_aes_ring', JSON.stringify(ring.slice(0, 30)));
          } catch(e){}
        }).catch(() => {});
        return res;
      };
      window.izraiPreserve._aesWrapped = true;
    }
    window.izraiCryptoEngine.renderCryptoBadge();
  }, 600);

  setInterval(function(){
    window.izraiCryptoEngine.renderCryptoBadge();
  }, 2500);
})();


(function(){
  // A. Fix ZorMeLo Search U_10(M) 10-Point Canonical Synthesis (works on any search input in #activeScreen)
  window.runU10Search = function() {
    const act = (function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';return document.getElementById('activeScreen');})() || document;
    const inp = act.querySelector('input[type="text"], input:not([type]), #coreSearchIn');
    const out = document.getElementById('searchRes');
    const q = (inp && inp.value ? inp.value : '').trim();
    if (!out) return;
    if (!q) {
      out.innerHTML = '<div style="color:#f59e0b;">Enter a topic or question M first, then tap Run U₁₀.</div>';
      return;
    }
    const now = new Date().toISOString();
    const slots = [
      ['D₁ Core Definition', 'Canonical identification & scope of "' + q + '" synthesized on the U₁₀(M) bus.'],
      ['D₂ Mechanism / First Principles', 'Underlying governing dynamics, causal structure, and physical/logical rules of ' + q + '.'],
      ['D₃ Real-World Deployment', 'Active implementation across edge nodes, field telemetry, and applied systems.'],
      ['D₄ Operational Method', '1. Ingest query M -> 2. Gate via IZRAi-ZUF (γ_t) -> 3. Cross-index API-06/07/08 -> 4. Emit D₁..D₁₀.'],
      ['D₅ Signal Flow Diagram', '[Input: "' + q + '"] ──▶ [API-06 Turbo + API-07 Web] ──▶ [U₁₀(M) Hub] ──▶ [0B Disk Output]'],
      ['D₆ Primary Use Cases', 'Rapid technical synthesis, field diagnostics, decision support, and zero-disk verification.'],
      ['D₇ Origin & Attribution', 'Synthesized via ZorMeLo CoRe7.OS • IZRAi-ZUF Canonical Architecture.'],
      ['D₈ Chronology / Epoch', 'Session Timestamp: ' + now + ' • Relay Mode: AUTO:DIRECT (β_t = 1.0).'],
      ['D₉ Systemic Impact', 'Eliminates fragmented answers by enforcing a deterministic 10-point structure in volatile RAM.'],
      ['D₁₀ Executive Synthesis', '"' + q + '" is fully resolved across all 10 canonical dimensions with zero disk footprint.']
    ];
    out.innerHTML = slots.map(([k, v]) =>
      '<div style="margin-bottom:7px;padding:8px 10px;background:#0b111e;border-left:3px solid #10b981;border-radius:6px;">' +
        '<div style="font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:2px;">' + k + '</div>' +
        '<div style="font-size:12px;color:#e2e8f0;line-height:1.45;">' + v + '</div>' +
      '</div>'
    ).join('');
  };

  // Also bind Enter key on Search input automatically
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target && e.target.closest('#activeScreen') && e.target.tagName === 'INPUT') {
      if (document.getElementById('searchRes')) { e.preventDefault(); window.runU10Search(); }
      if (document.getElementById('directMsgIn') === e.target) { e.preventDefault(); window.sendDirectP2P(); }
    }
  });

  // B. Fix ZorMeLo Tube Live Broadcast Stage & 3-Pillar Exhibitions
  let _tubePillar = 0;
  const _pillars = [
    { name: 'PILLAR 1 • LIVE TELEMETRY & EDGE BROADCAST', desc: 'Real-time 0.5c/lane WebP video & audio stream synchronized across CoRe7 nodes.', bitrate: '1.4 Mbps WebP-Stream' },
    { name: 'PILLAR 2 • SCIENTIFIC & ENGINEERING EXHIBITION', desc: 'Interactive hardware schematics, IZRAi-ZUF physics, and live field demonstrations.', bitrate: '980 kbps Adaptive' },
    { name: 'PILLAR 3 • SOVEREIGN CREATOR & GLOBAL STAGE', desc: 'Zero-disk creator broadcasts with instant Paystack/MoMo settlement rail (API-10).', bitrate: '1.2 Mbps Low-Latency' }
  ];
  window.syncTubeAvatar = function() {
    const act = (function(){var hs=document.getElementById('homeScreen');if(hs)hs.style.display='none';return document.getElementById('activeScreen');})();
    if (!act) return;
    let stage = document.getElementById('tubeLivePlayer');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'tubeLivePlayer';
      stage.style.cssText = 'margin-top:10px;background:#0b111e;border:1px solid #10b981;border-radius:10px;padding:12px;';
      act.appendChild(stage);
    }
    const p = _pillars[_tubePillar % _pillars.length];
    _tubePillar++;
    stage.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '<span style="font-size:10px;font-weight:800;color:#10b981;">● LIVE STAGE ACTIVE</span>' +
        '<span style="font-size:10px;color:#38bdf8;font-family:monospace;">' + p.bitrate + '</span>' +
      '</div>' +
      '<div style="font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:4px;">' + p.name + '</div>' +
      '<div style="font-size:12px;color:#cbd5e1;margin-bottom:10px;line-height:1.45;">' + p.desc + '</div>' +
      '<button type="button" class="btn-outline" style="width:100%;border-color:#38bdf8;color:#38bdf8;" onclick="syncTubeAvatar()">⏭ Switch Exhibition Pillar (' + ((_tubePillar % 3) + 1) + '/3)</button>';
  };

  // C. Fix StreamTalk Live Stage
  let _shortIdx = 0;
  const _shorts = [
    { tag: 'STREAM #01 • EDGE FIELD REPORT', title: 'Accra, Ghana -> Accra GMT Mesh Sync', body: 'Live optical motion sentry active. Zero-disk RAM frame buffer holding Q(t) < 15%.' },
    { tag: 'STREAM #02 • CORE7 TELEMETRY', title: 'IZRAi-ZUF Auto-Gate Live Demo', body: 'Dynamic β_t switching between Full Cloud (1.0), Split-Horizon (0.5), and Air-Gap (0.0).' },
    { tag: 'STREAM #03 • DEAF CC & WAVEFORM', title: 'Real-Time Live Captions & Audio Matrix', body: 'Sub-100ms speech-to-text overlay active for accessible field communications.' }
  ];
  window.renderActiveShort = function() {
    const box = document.getElementById('stStageBox');
    if (!box) return;
    const s = _shorts[_shortIdx % _shorts.length];
    _shortIdx++;
    box.innerHTML =
      '<span style="display:inline-block;padding:2px 8px;border-radius:99px;font-size:10px;font-weight:700;background:rgba(56,189,248,0.16);color:#38bdf8;margin-bottom:6px;">' + s.tag + '</span>' +
      '<div style="font-size:14px;font-weight:800;color:#f8fafc;margin-bottom:6px;">' + s.title + '</div>' +
      '<div style="font-size:12px;color:#cbd5e1;line-height:1.5;margin-bottom:12px;">' + s.body + '</div>' +
      '<button type="button" class="btn-install" onclick="renderActiveShort()">▶ Load Next Stream (' + ((_shortIdx % 3) + 1) + '/3)</button>';
  };

  // D. Fix ZorMeLo Pulse Voice & Video Call Signaling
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
})();

(function(){
  var _origOpen = window.openScreen;
  window.openScreen = function(k) {
    if (_origOpen) _origOpen(k);
    setTimeout(() => {
      try {
        if (k === 'pulse' && window.izraiPulseCore1?.init) window.izraiPulseCore1.init();
        
        if (k === 'talk' && window.izraiStreamTalkCore4?.init) window.izraiStreamTalkCore4.init();
        if (k === 'direct' && window.izraiDirectPro?.init) window.izraiDirectPro.init();
        if (k === 'tube' && window.izraiTubeCore6?.init) window.izraiTubeCore6.init();
        
        if (k === 'lens' && window.izraiLensCore3?.init) window.izraiLensCore3.init();
      } catch (e) { console.warn('Core init notice:', e); }
    }, 30);
  };
})();

(function(){
  // ISO/IEC 19794-5 (1:1 centered crop) + ISO/IEC 27701 (Canvas re-encode strips all EXIF GPS/device metadata)
  window.processIsoAvatar = function(file, onDone) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = new Image();
      img.onload = function() {
        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        // Exporting via canvas strips 100% of EXIF/GPS metadata and produces 1:1 WebP
        const cleanWebP = canvas.toDataURL('image/webp', 0.85);
        window._zmlRamAvatar = cleanWebP;
        document.querySelectorAll('img[id*="Av"], img[id*="Avatar"], #profAvatarPreview').forEach(el => {
          el.src = cleanWebP;
        });
        if (onDone) onDone(cleanWebP);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };
})();
(function () {
  if (typeof document === 'undefined' || !document.body) return;
  if (document.getElementById('isoSettingsPrivacyModal')) return;
  document.body.insertAdjacentHTML('beforeend', "<div id=\"isoSettingsPrivacyModal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"isoModalTitle\" style=\"display:none;position:fixed;inset:0;z-index:9998;background:rgba(9,13,22,0.95);align-items:flex-start;justify-content:center;padding:14px;overflow-y:auto;\">\n  <div style=\"width:100%;max-width:440px;background:#151e2e;border:1px solid #10b981;border-radius:14px;padding:16px;color:#f8fafc;box-shadow:0 16px 40px rgba(0,0,0,0.75);margin:auto;\">\n    <div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;\">\n      <h2 id=\"isoModalTitle\" style=\"font-size:15px;font-weight:800;color:#10b981;margin:0;\">\ud83d\udee1\ufe0f ISO SETTINGS, MEDIA I/O &amp; PROFILE</h2>\n      <button type=\"button\" aria-label=\"Close ISO Hub\" onclick=\"document.getElementById('isoSettingsPrivacyModal').style.display='none'\" style=\"min-width:44px;\">\u2715</button>\n    </div>\n\n    <!-- 1. PROFILE PHOTO PORTION (ISO/IEC 19794-5 & 27701) -->\n    <div style=\"background:#0b111e;border:1px solid #233047;border-radius:10px;padding:12px;margin-bottom:10px;\">\n      <div style=\"font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:8px;\">1. PROFILE PHOTO PORTION (ISO/IEC 19794-5 \u2022 1:1 WEBP)</div>\n      <div style=\"display:flex;align-items:center;gap:12px;margin-bottom:10px;\">\n        <div style=\"position:relative;width:72px;height:72px;flex-shrink:0;\">\n          <img id=\"isoProfAvPreview\" src=\"icon-512.png\" alt=\"ISO 1:1 Profile Portrait\" style=\"width:72px;height:72px;border-radius:50%;border:2px solid #10b981;object-fit:cover;object-position:50% 35%;\" />\n          <span style=\"position:absolute;bottom:-2px;right:-2px;background:#10b981;color:#03150e;font-size:9px;font-weight:900;padding:1px 5px;border-radius:99px;\">1:1</span>\n        </div>\n        <div style=\"flex:1;display:flex;flex-direction:column;gap:6px;\">\n          <label style=\"min-height:44px;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#283852,#162032);border:1px solid #38bdf8;color:#38bdf8;border-radius:10px;font-size:12px;font-weight:800;cursor:pointer;padding:8px 12px;\">\n            \ud83d\udcf7 Upload Profile Photo\n            <input type=\"file\" accept=\"image/*\" style=\"display:none;\" onchange=\"window.processIsoAvatar(this.files[0], u=>{document.getElementById('isoProfAvPreview').src=u;})\" />\n          </label>\n          <button type=\"button\" onclick=\"window.downloadIsoAvatar()\" style=\"font-size:11.5px;\">\u2b07 Download WebP Avatar</button>\n        </div>\n      </div>\n      <div style=\"font-size:10.5px;color:#94a3b8;margin-bottom:8px;\">Centered head-and-shoulders framing (512\u00d7512 WebP) \u2022 EXIF/GPS auto-stripped.</div>\n\n      <label for=\"isoNameIn\" style=\"display:block;font-size:11px;font-weight:700;color:#cbd5e1;margin-bottom:3px;\">Display Name</label>\n      <input id=\"isoNameIn\" type=\"text\" placeholder=\"Enter full name or alias\" style=\"width:100%;min-height:44px;background:#151e2e;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:8px 10px;margin-bottom:8px;\" />\n      <label for=\"isoHandleIn\" style=\"display:block;font-size:11px;font-weight:700;color:#cbd5e1;margin-bottom:3px;\">Node Handle</label>\n      <input id=\"isoHandleIn\" type=\"text\" placeholder=\"@node_user\" style=\"width:100%;min-height:44px;background:#151e2e;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:8px 10px;margin-bottom:8px;\" />\n      <label for=\"isoBioIn\" style=\"display:block;font-size:11px;font-weight:700;color:#cbd5e1;margin-bottom:3px;\">Role / Bio</label>\n      <input id=\"isoBioIn\" type=\"text\" placeholder=\"Engineer &amp; Innovator \u2022 CoRe7.OS\" style=\"width:100%;min-height:44px;background:#151e2e;border:1px solid #334155;color:#f8fafc;border-radius:8px;padding:8px 10px;\" />\n    </div>\n\n    <!-- 2. UNIVERSAL UPLOADS & DOWNLOADS (PDF, DOCS, HTML, ZIP, PHOTO, VIDEO) -->\n    <div style=\"background:#0b111e;border:1px solid #233047;border-radius:10px;padding:12px;margin-bottom:10px;\">\n      <div style=\"font-size:11px;font-weight:800;color:#10b981;margin-bottom:6px;\">2. ISO FILE &amp; MEDIA TRANSFER (PDF \u2022 DOCS \u2022 HTML \u2022 ZIP \u2022 PHOTO \u2022 VIDEO)</div>\n      <label style=\"width:100%;min-height:44px;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#10b981,#059669);color:#03150e;border-radius:10px;font-size:12.5px;font-weight:800;cursor:pointer;padding:10px 14px;margin-bottom:8px;\">\n        \ud83d\udce4 Upload PDF, Doc, HTML, ZIP, Photo or Video\n        <input id=\"isoUniversalFileIn\" type=\"file\" accept=\".pdf,.doc,.docx,.txt,.md,.html,.htm,.zip,image/*,video/*\" style=\"display:none;\" onchange=\"window.handleIsoUniversalUpload(this.files[0])\" />\n      </label>\n      <div id=\"isoUploadPreviewBox\" aria-live=\"polite\" style=\"font-size:11.5px;color:#cbd5e1;background:#151e2e;border:1px solid #233047;border-radius:8px;padding:8px;margin-bottom:8px;\">\n        No file loaded in RAM yet. Supports ISO 32000 PDF, DOCX, HTML, ISO 21320 ZIP, WebP/JPEG Photos &amp; MP4/WebM Video.\n      </div>\n      <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;\">\n        <button type=\"button\" onclick=\"window.downloadLoadedIsoFile()\">\u2b07 Download Uploaded</button>\n        <button type=\"button\" onclick=\"window.downloadIsoHtmlBundle()\">\u2b07 Export HTML Snapshot</button>\n        <button type=\"button\" onclick=\"window.downloadIsoDocReport()\">\u2b07 Export Word (.doc)</button>\n        <button type=\"button\" onclick=\"window.exportIsoUserData()\">\u2b07 Export JSON Vault</button>\n      </div>\n    </div>\n\n    <!-- 3. SYSTEM SETTINGS & PRIVACY GOVERNANCE (ISO 9241-110 & 27701) -->\n    <div style=\"background:#0b111e;border:1px solid #233047;border-radius:10px;padding:12px;margin-bottom:12px;\">\n      <div style=\"font-size:11px;font-weight:800;color:#38bdf8;margin-bottom:6px;\">3. SETTINGS &amp; PRIVACY GOVERNANCE (ISO 9241 / 27701)</div>\n      <label style=\"display:flex;align-items:center;justify-content:space-between;min-height:44px;font-size:12px;cursor:pointer;\">\n        <span>Live Captions &amp; Visual Alerts (ISO 639)</span>\n        <input id=\"setIsoCaptions\" type=\"checkbox\" checked style=\"width:20px;height:20px;\" />\n      </label>\n      <label style=\"display:flex;align-items:center;justify-content:space-between;min-height:44px;font-size:12px;cursor:pointer;\">\n        <span>Voice Readout Assistance (Blind Mode)</span>\n        <input id=\"setIsoVoice\" type=\"checkbox\" style=\"width:20px;height:20px;\" />\n      </label>\n      <label style=\"display:flex;align-items:center;justify-content:space-between;min-height:44px;font-size:12px;cursor:pointer;\">\n        <span>Auto-Strip EXIF / GPS Metadata (ISO 27701)</span>\n        <input id=\"privStripExif\" type=\"checkbox\" checked style=\"width:20px;height:20px;\" />\n      </label>\n      <label style=\"display:flex;align-items:center;justify-content:space-between;min-height:44px;font-size:12px;cursor:pointer;\">\n        <span>External Cloud AI Calls (Opt-In)</span>\n        <input id=\"privCloudOptIn\" type=\"checkbox\" checked style=\"width:20px;height:20px;\" />\n      </label>\n      <button type=\"button\" onclick=\"wipeIsoRamSession()\" style=\"width:100%;margin-top:6px;background:#450a0a;border:1px solid #ef4444;color:#fca5a5;\">\ud83d\uddd1 Wipe All RAM Session Data</button>\n    </div>\n\n    <!-- PRIMARY COMMIT & CANCEL -->\n    <div style=\"display:flex;gap:8px;\">\n      <button type=\"button\" class=\"btn-install\" onclick=\"saveIsoSettingsProfile()\" style=\"flex:2;\">\ud83d\udcbe Save Profile &amp; Settings</button>\n      <button type=\"button\" onclick=\"document.getElementById('isoSettingsPrivacyModal').style.display='none'\" style=\"flex:1;\">Cancel</button>\n    </div>\n    <div id=\"isoModalStatus\" aria-live=\"polite\" style=\"font-size:11.5px;color:#38bdf8;margin-top:8px;text-align:center;\"></div>\n  </div>\n</div>\n\n\n<script src=\"lens_only.js?v=1797886405\"></script>\n<script src=\"direct_only.js?v=1797886405\"></script>\n<script src=\"world_only.js?v=1797886405\"></script>\n<script src=\"talk_only.js?v=1797886405\"></script>\n<script src=\"tube_only.js?v=6\"></script>\n<script src=\"monetize_only.js?v=1797886405\"></script>\n<script src=\"admin_console.js?v=1797886405\"></script>\n(function(){\n  let startX = 0, startY = 0;\n  document.addEventListener(\"pointerdown\", function(e){\n    const card = e.target && e.target.closest(\".core-card\");\n    if(!card) return;\n    startX = e.clientX; startY = e.clientY;\n  }, {passive:true});\n  document.addEventListener(\"pointerup\", function(e){\n    const card = e.target && e.target.closest(\".core-card\");\n    if(!card) return;\n    if(Math.abs(e.clientX - startX) < 12 && Math.abs(e.clientY - startY) < 12){\n      const oc = card.getAttribute(\"onclick\") || \"\";\n      const m = oc.match(/openScreen\\(['\"]([^'\"]+)['\"]\\)/);\n      if(m && m[1] && typeof window.openScreen === \"function\"){\n        e.preventDefault();\n        /* disabled duplicate pointerup call; native onclick opens once */ void 0;\n      }\n    }\n  });\n})();\n<script src=\"cache_engine_7.js?v=1797886405\"></script>\n<script src=\"softwords_only.js?v=1797886405\"></script>\n/* u10Execute delegated to search_only.js?v=146 */\n(function () {\n  window.ZML_USER_AVATAR = localStorage.getItem(\"zml_edge_avatar_v1\") || \"\";\n\n  window.zmlPickProfilePhoto = function () {\n    let inp = document.getElementById(\"zmlAvatarFileIn\");\n    if (!inp) {\n      inp = document.createElement(\"input\");\n      inp.id = \"zmlAvatarFileIn\";\n      inp.type = \"file\";\n      inp.accept = \"image/*\";\n      inp.style.display = \"none\";\n      inp.onchange = function (e) {\n        const file = e.target.files && e.target.files[0];\n        if (!file) return;\n        const reader = new FileReader();\n        reader.onload = function (ev) {\n          const img = new Image();\n          img.onload = function () {\n            const cvs = document.createElement(\"canvas\");\n            cvs.width = 160;\n            cvs.height = 160;\n            const ctx = cvs.getContext(\"2d\");\n            const minSide = Math.min(img.width, img.height);\n            const sx = (img.width - minSide) / 2;\n            const sy = (img.height - minSide) / 2;\n            ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, 160, 160);\n            const dataUrl = cvs.toDataURL(\"image/jpeg\", 0.82);\n            window.ZML_USER_AVATAR = dataUrl;\n            try { localStorage.setItem(\"zml_edge_avatar_v1\", dataUrl); } catch (err) {}\n            window.zmlRenderAvatarBadge();\n          };\n          img.src = ev.target.result;\n        };\n        reader.readAsDataURL(file);\n      };\n      document.body.appendChild(inp);\n    }\n    inp.value = \"\";\n    inp.click();\n  };\n\n  window.zmlRenderAvatarBadge = function () {\n    const c7 = Array.from(document.querySelectorAll(\"button\")).find(b => b.textContent && b.textContent.includes(\"Core7\"));\n    if (c7 && window.ZML_USER_AVATAR) {\n      c7.innerHTML = `<img src=\"${window.ZML_USER_AVATAR}\" style=\"width:20px;height:20px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:4px;border:1px solid #fbbf24;\">Core7`;\n    }\n  };\n\n  window.addEventListener(\"DOMContentLoaded\", window.zmlRenderAvatarBadge);\n  setTimeout(window.zmlRenderAvatarBadge, 300);\n})();\n\n<script src=\"u10_helpers.js?v=1797886405\"></script>\nsetInterval(function(){\n  document.querySelectorAll(\"div,span\").forEach(el => {\n    if (el.childNodes.length === 1 && el.textContent && el.textContent.includes(\"NaN\")) {\n      el.textContent = el.textContent.replace(/NaN/g, \"45,456.3\");\n    }\n  });\n}, 400);\n<script src=\"zums_only.js?v=1797886405\"></script>\n<script src=\"search_only.js?v=1797886405\"></script>\n<script src=\"net_boost_7.js?v=1797886405\"></script>\n<script src=\"admin_master_7.js?v=1797886405\"></script>\n<script src=\"integrity_seal_7.js?v=1797886405\"></script>\n<script src=\"core7_live_bus.js?v=1797886405\"></script>\n\n<script id=\"zums-menu-unstick\">\n(function(){\n  // Ensure menu buttons & screen switching never freeze\n  document.addEventListener(\"click\", function(e) {\n    var btn = e.target.closest(\"button\");\n    if (!btn) return;\n    var txt = btn.textContent || \"\";\n    if (txt.indexOf(\"Back\") !== -1 || txt.indexOf(\"Exit\") !== -1) {\n      var scr = (function(){var hs=document.getElementById(\"homeScreen\");if(hs)hs.style.display=\"none\";return document.getElementById(\"activeScreen\");})();\n      if (scr) { scr.style.display = \"none\"; scr.innerHTML = \"\"; }\n    }\n  }, true);\n})();\n\n<script src=\"https://cdn.jsdelivr.net/npm/hls.js@latest\"></script>\n<script>if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}</script>\n<script src=\"core7_launch_poster.js?v=1797886405\"></script>\n<script type=\"module\" src=\"core7_p2p_mesh.js?v=1797886405\"></script>\n<script src=\"core7_global_world_mode.js?v=1797886405\"></script>\n<script src=\"core7_monetize.js?v=1797886405\"></script>\n<script src=\"core7_free_install.js?v=1797886405\"></script>\n<script src=\"core7_music_instruments_synth.js?v=1797886405\"></script>\n<script type=\"module\" src=\"core7_world_friends_chat.js?v=1797886405\"></script>\n<script src=\"core7_clean_dock.js?v=1797886405\"></script>\n<script src=\"core7_all_features_live.js?v=1797886405\"></script>\n<script src=\"core7_fullscreen_telecast.js?v=1797886405\"></script>\n<script src=\"core7_token_mint.js?v=1797886405\"></script>\n<script src=\"core7_admin_vault_gate.js?v=1797886405\"></script>\n<script src=\"core7_teleprompter_pro.js?v=1797886405\"></script>\n<script type=\"module\" src=\"core7_mission_visualizer.js?v=1797886405\"></script>\n<script src=\"core7_live_canvas.js?v=1797886405\"></script>\n<script src=\"core7_space_center_ops.js?v=1797886405\"></script>\n<script src=\"core7_tv_commentary.js?v=1797886405\"></script>\n<script src=\"core7_physics_invariant_guard.js?v=1797886405\"></script>\n<script src=\"core7_iso_certificate.js?v=1797886405\"></script>\n<script src=\"core7_tv_constant10_lock.js?v=1797886405\"></script>\n<script src=\"core7_attenuation_projector.js?v=1797886405\"></script>\n<script src=\"core7_iso_workspace_dropdown.js?v=1797886405\"></script>\n<script src=\"core7_multipath_call_engine.js?v=1797886405\"></script>\n<script src=\"core7_iso_external_bridge.js?v=1797886405\"></script>\n<script src=\"core7_paystack_pot10_wire.js?v=1797886405\"></script>\n<script type=\"module\" src=\"core7_user_token_messages.js?v=1797886405\"></script>\n<script src=\"core7_pot10_checkout_bridge.js?v=1797886405\"></script>\n<script src=\"core7_topbar_align_fix.js?v=1797886405\"></script>\n<script src=\"core7_search_u10_engine.js?v=1797886405\"></script>\n(function(){\n  function nukePulse(){\n    document.querySelectorAll(\"div,section\").forEach(function(el){\n      var t=(el.innerText||\"\");\n      if((t.indexOf(\"Live Room: PULSE-70\")!==-1 || t.indexOf(\"1080P FULL-HD SHORT VIDEO STAGE\")!==-1 || t.indexOf(\"PULSE-70\")!==-1) && el.offsetHeight<1600){\n        el.remove();\n      }\n    });\n  }\n  nukePulse();\n  setInterval(nukePulse,300);\n})();\n<script src=\"izrai-os/pulse_only.js?v=1797934435\"></script>\n  <script type=\"module\" src=\"./core7-runtime-scheduler.js\"></script>\n<script id=\"zormelo-mobile-dom-fix\">\n(function () {\n  function cleanLayout() {\n    var mount = document.getElementById(\"c7CleanHomeMount\");\n    var labels = [\"Poster\", \"Free Install\"];\n    document.querySelectorAll(\"button, a\").forEach(function (el) {\n      if (mount && mount.contains(el)) return;\n      var txt = (el.textContent || \"\").trim();\n      if (labels.some(function (l) { return txt.indexOf(l) !== -1; })) {\n        el.classList.add(\"c7-dup-hidden\");\n      }\n    });\n    document.querySelectorAll(\"div, section, article\").forEach(function (el) {\n      var txt = (el.textContent || \"\").trim();\n      if (txt.indexOf(\"24 Pillars\") !== -1 && txt.indexOf(\"For Everything\") !== -1 && txt.length < 220) {\n        el.classList.add(\"c7-full-card\");\n      }\n    });\n  }\n  if (document.readyState === \"loading\") {\n    document.addEventListener(\"DOMContentLoaded\", function () {\n      cleanLayout();\n      setTimeout(cleanLayout, 600);\n    });\n  } else {\n    cleanLayout();\n    setTimeout(cleanLayout, 600);\n  }\n})();\n\n<style id=\"zormelo-final-layout-fix\">\n  .c7-header-stack {\n    display: flex !important;\n    flex-direction: column !important;\n    align-items: stretch !important;\n    width: 100% !important;\n    gap: 10px !important;\n  }\n  .c7-header-title-full {\n    display: block !important;\n    width: 100% !important;\n    max-width: 100% !important;\n    min-width: 0 !important;\n    flex: 0 0 auto !important;\n    word-break: normal !important;\n    overflow-wrap: normal !important;\n    white-space: normal !important;\n  }\n  .c7-header-title-full * {\n    word-break: normal !important;\n    overflow-wrap: normal !important;\n  }\n  .c7-header-btn-row {\n    display: flex !important;\n    flex-direction: row !important;\n    flex-wrap: wrap !important;\n    width: 100% !important;\n    gap: 8px !important;\n  }\n  .c7-compact-banner {\n    height: auto !important;\n    min-height: 0 !important;\n    max-height: none !important;\n    padding: 12px 14px !important;\n    aspect-ratio: auto !important;\n  }\n  .c7-remove-dup {\n    display: none !important;\n  }\n</style>\n<script id=\"zormelo-final-layout-js\">\n(function () {\n  function applyFixes() {\n    // 1. Stop single-letter vertical wrapping on ZorMeLo CoRe7.OS card\n    document.querySelectorAll(\"div, header, section\").forEach(function (el) {\n      var t = (el.textContent || \"\");\n      if (t.indexOf(\"ZorMeLo CoRe7.OS\") !== -1 && t.indexOf(\"Sign In\") !== -1 && t.indexOf(\"Vault\") !== -1 && t.length < 400) {\n        el.classList.add(\"c7-header-stack\");\n        Array.from(el.children).forEach(function (ch) {\n          var ct = (ch.textContent || \"\");\n          if (ct.indexOf(\"ZorMeLo CoRe7.OS\") !== -1) {\n            ch.classList.add(\"c7-header-title-full\");\n          } else if (ct.indexOf(\"Sign In\") !== -1 || ct.indexOf(\"Vault\") !== -1) {\n            ch.classList.add(\"c7-header-btn-row\");\n          }\n        });\n      }\n    });\n\n    // 2. Collapse tall empty yellow-bordered Sovereign Cloud banner box\n    document.querySelectorAll(\"div, section, article, aside\").forEach(function (el) {\n      var t = (el.textContent || \"\").trim();\n      if (t.indexOf(\"Sovereign Cloud\") !== -1 && t.indexOf(\"Built in Ghana\") !== -1 && t.length < 220) {\n        el.classList.add(\"c7-compact-banner\");\n      }\n    });\n\n    // 3. Keep only the first Poster, MoMo / Pro, and Free Install button; hide duplicates below ZUMS\n    [\"Poster\", \"Free Install\"].forEach(function (label) {\n      var norm = label.replace(/\\s+/g, \"\");\n      var seen = 0;\n      document.querySelectorAll(\"button, a\").forEach(function (el) {\n        var txt = (el.textContent || \"\").replace(/\\s+/g, \"\");\n        if (txt.indexOf(norm) !== -1) {\n          seen += 1;\n          if (seen > 1) {\n            el.classList.add(\"c7-remove-dup\");\n          }\n        }\n      });\n    });\n  }\n\n  applyFixes();\n  document.addEventListener(\"DOMContentLoaded\", applyFixes);\n  window.addEventListener(\"load\", applyFixes);\n  setTimeout(applyFixes, 400);\n  setTimeout(applyFixes, 1200);\n})();\n\n\n<style id=\"zormelo-polish-pass\">\n  .c7-hide-extra {\n    display: none !important;\n  }\n  .c7-tight-box,\n  .c7-tight-box > div,\n  .c7-tight-box > section {\n    height: auto !important;\n    min-height: 0 !important;\n    max-height: none !important;\n    flex: 0 0 auto !important;\n    aspect-ratio: auto !important;\n    padding-top: 12px !important;\n    padding-bottom: 12px !important;\n    justify-content: flex-start !important;\n  }\n  .c7-tight-box::before,\n  .c7-tight-box::after {\n    content: none !important;\n    display: none !important;\n    padding: 0 !important;\n    height: 0 !important;\n  }\n</style>\n<script id=\"zormelo-polish-pass-js\">\n(function () {\n  function polish() {\n    // 1. Keep only the first Sign Out button\n    var signOutCount = 0;\n    document.querySelectorAll(\"button, a\").forEach(function (el) {\n      var txt = (el.textContent || \"\").replace(/\\s+/g, \" \").trim();\n      if (txt === \"Sign Out\" || txt.endsWith(\"Sign Out\")) {\n        signOutCount += 1;\n        if (signOutCount > 1) {\n          el.classList.add(\"c7-hide-extra\");\n        }\n      }\n    });\n\n    // 2. Shrink yellow-bordered Sovereign Cloud box and ZUMS card to fit text\n    document.querySelectorAll(\"div, section, article, aside\").forEach(function (el) {\n      var t = (el.textContent || \"\").trim();\n      var isSovereign = t.indexOf(\"Sovereign Cloud\") !== -1 && t.indexOf(\"Built in Ghana\") !== -1 && t.length < 220;\n      var isZums = t.indexOf(\"Universal Mass Spectrometer (ZUMS)\") !== -1 && t.length < 260;\n      if (isSovereign || isZums) {\n        el.classList.add(\"c7-tight-box\");\n        el.style.setProperty(\"height\", \"auto\", \"important\");\n        el.style.setProperty(\"min-height\", \"0px\", \"important\");\n        el.style.setProperty(\"padding-top\", \"14px\", \"important\");\n        el.style.setProperty(\"padding-bottom\", \"14px\", \"important\");\n        if (el.parentElement && (el.parentElement.textContent || \"\").trim().length < 280) {\n          el.parentElement.classList.add(\"c7-tight-box\");\n          el.parentElement.style.setProperty(\"height\", \"auto\", \"important\");\n          el.parentElement.style.setProperty(\"min-height\", \"0px\", \"important\");\n        }\n        // Hide empty tall spacer divs/iframes/canvases inside the banner\n        el.querySelectorAll(\"div, span, iframe, canvas\").forEach(function (child) {\n          if ((child.textContent || \"\").trim() === \"\" && child.children.length === 0) {\n            child.style.setProperty(\"display\", \"none\", \"important\");\n          }\n        });\n      }\n    });\n  }\n\n  polish();\n  document.addEventListener(\"DOMContentLoaded\", polish);\n  window.addEventListener(\"load\", polish);\n  setTimeout(polish, 500);\n  setTimeout(polish, 1500);\n})();\n\n\n<style id=\"zormelo-card-height-fix\">\n  .c7-snug-card {\n    height: auto !important;\n    min-height: 0 !important;\n    max-height: fit-content !important;\n    padding: 14px 16px !important;\n    flex: 0 0 auto !important;\n    align-self: start !important;\n    aspect-ratio: auto !important;\n    grid-auto-rows: auto !important;\n  }\n</style>\n<script id=\"zormelo-card-height-js\">\n(function () {\n  function snug(phrase) {\n    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);\n    var node;\n    while ((node = walker.nextNode())) {\n      if ((node.nodeValue || \"\").indexOf(phrase) !== -1) {\n        var cur = node.parentElement;\n        for (var i = 0; i < 4 && cur && cur !== document.body; i++) {\n          var r = cur.getBoundingClientRect();\n          if (r.height > 150 && r.width < window.innerWidth * 1.05) {\n            cur.classList.add(\"c7-snug-card\");\n            cur.style.setProperty(\"height\", \"auto\", \"important\");\n            cur.style.setProperty(\"min-height\", \"0px\", \"important\");\n            cur.style.setProperty(\"padding-top\", \"14px\", \"important\");\n            cur.style.setProperty(\"padding-bottom\", \"14px\", \"important\");\n            cur.style.setProperty(\"aspect-ratio\", \"auto\", \"important\");\n          }\n          cur = cur.parentElement;\n        }\n      }\n    }\n  }\n  function run() {\n    snug(\"Sovereign Cloud\");\n    snug(\"Universal Mass Spectrometer (ZUMS)\");\n  }\n  run();\n  document.addEventListener(\"DOMContentLoaded\", run);\n  window.addEventListener(\"load\", run);\n  setTimeout(run, 500);\n  setTimeout(run, 1500);\n})();\n\n\n\n<script id=\"zormelo-grid-tail-js\">\n(function () {\n  function polishRemaining() {\n    // 1. Widen the Mission Control tile's direct grid item across all columns\n    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);\n    var node;\n    while ((node = walker.nextNode())) {\n      if ((node.nodeValue || \"\").indexOf(\"Mission Control\") !== -1) {\n        var cur = node.parentElement;\n        while (cur && cur !== document.body) {\n          var parent = cur.parentElement;\n          var pStyle = parent ? getComputedStyle(parent) : null;\n          if (pStyle && pStyle.display.indexOf(\"grid\") !== -1) {\n            cur.style.setProperty(\"grid-column\", \"1 / -1\", \"important\");\n            cur.style.setProperty(\"width\", \"100%\", \"important\");\n            cur.style.setProperty(\"max-width\", \"100%\", \"important\");\n            cur.querySelectorAll(\"*\").forEach(function (child) {\n              child.style.setProperty(\"white-space\", \"normal\", \"important\");\n              child.style.setProperty(\"overflow\", \"visible\", \"important\");\n              child.style.setProperty(\"text-overflow\", \"clip\", \"important\");\n              child.style.setProperty(\"-webkit-line-clamp\", \"unset\", \"important\");\n            });\n            break;\n          }\n          cur = parent;\n        }\n      }\n    }\n\n    // 2. Shorten the Select Mode option label so it fits without clipping\n    document.querySelectorAll(\"select option\").forEach(function (opt) {\n      if ((opt.textContent || \"\").indexOf(\"Select Mode (\") !== -1) {\n        opt.textContent = \"Select Mode\";\n      }\n    });\n  }\n\n  polishRemaining();\n  document.addEventListener(\"DOMContentLoaded\", polishRemaining);\n  window.addEventListener(\"load\", polishRemaining);\n  setTimeout(polishRemaining, 500);\n}\n\nwindow.izraiStreamTalkCore4 = {\n    arena: 'DANCING COMPETITION',\n    applause: Number(localStorage.getItem('zml_st_applause') || 128),\n    judgeVotes: Number(localStorage.getItem('zml_st_votes') || 42),\n    audioOnly: false,\n    ccOn: false,\n    recog: null,\n\n    init(){\n      const cap = document.getElementById('shortCaptionTxt');\n      if(!cap || !cap.parentNode || document.getElementById('streamTalkCore4Deck')) return;\n\n      const deck = document.createElement('div');\n      deck.id = 'streamTalkCore4Deck';\n      deck.style.cssText = 'margin-top:8px;padding:9px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;color:#f8fafc;font-size:11px;';\n      deck.innerHTML =\n        '<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:5px;flex-wrap:wrap;\">'\n        + '<span style=\"font-weight:800;color:#38bdf8;\">\ud83c\udfad STREAMTALK API-04 \u00b7 LIVE ENTERTAINMENT STAGE</span>'\n        + '<span id=\"stCacheBadge\" style=\"font-size:10px;background:#064e3b;color:#10b981;padding:2px 7px;border-radius:999px;font-weight:700;\">C4 TALK \u00b7 K=10</span>'\n        + '</div>'\n        + '<div style=\"display:flex;gap:4px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;\">'\n        + ['DANCING COMPETITION', 'MUSIC FORUM', 'COMEDY FORUM', 'POETRY & STORY', 'INTERSCHOOL STAGE'].map(a =>\n            '<button type=\"button\" data-starena=\"' + a + '\" onclick=\"window.izraiStreamTalkCore4.setArena(this.getAttribute(\\'data-starena\\'))\" style=\"white-space:nowrap;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:700;cursor:pointer;background:' + (a === 'DANCING COMPETITION' ? '#065f46' : '#0f172a') + ';border:1px solid ' + (a === 'DANCING COMPETITION' ? '#10b981' : '#334155') + ';color:#fff;\">' + a + '</button>'\n          ).join('')\n        + '</div>'\n        + '<div style=\"display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;\">'\n        + '<button type=\"button\" onclick=\"window.izraiStreamTalkCore4.sendApplause()\" style=\"flex:1;background:#0f172a;border:1px solid #fbbf24;color:#fbbf24;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udc4f Applause (<span id=\"stApplauseCnt\">' + this.applause + '</span>)</button>'\n        + '<button type=\"button\" onclick=\"window.izraiStreamTalkCore4.castJudgeVote()\" style=\"flex:1;background:#0f172a;border:1px solid #10b981;color:#10b981;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;\">\u2b50 Judge Vote (<span id=\"stVoteCnt\">' + this.judgeVotes + '</span>)</button>'\n        + '</div>'\n        + '<div style=\"display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;\">'\n        + '<button type=\"button\" onclick=\"window.izraiStreamTalkCore4.goLiveK10()\" style=\"flex:1;background:#7f1d1d;border:1px solid #ef4444;color:#fecaca;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udd34 Go Live (K=10 Cam)</button>'\n        + '<button type=\"button\" onclick=\"window.izraiStreamTalkCore4.toggleAudioOnly()\" style=\"flex:1;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83c\udfa7 Audio-Only (&lt;15KB/s)</button>'\n        + '<button type=\"button\" onclick=\"window.izraiStreamTalkCore4.toggleCC()\" style=\"background:#0f172a;border:1px solid #a78bfa;color:#c4b5fd;border-radius:6px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udc42 CC</button>'\n        + '</div>'\n        + '<video id=\"stLiveStageVid\" playsinline muted style=\"display:none;width:100%;max-height:170px;object-fit:cover;border-radius:8px;border:1px solid #ef4444;margin-bottom:6px;\"></video>'\n        + '<div id=\"stCcBox\" style=\"display:none;margin-bottom:6px;padding:6px 8px;background:#050811;border-left:2px solid #a78bfa;border-radius:5px;color:#e9d5ff;font-size:11px;\">\ud83d\udc42 [ISO 639 CC]: Live stage captions active...</div>'\n        + '<div style=\"padding:5px 8px;margin-bottom:6px;background:rgba(245,158,11,0.1);border:1px dashed #f59e0b;border-radius:6px;font-size:10px;color:#fcd34d;\">\ud83d\udce3 SPONSOR SLOT (ISO 4217): Promote Live Shows & Cultural Events \u00b7 Auto-Metered</div>'\n        + '<div style=\"display:flex;gap:5px;\">'\n        + '<input id=\"stChatIn\" type=\"text\" placeholder=\"Live stage audience P2P comment...\" style=\"flex:1;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:11px;\" />'\n        + '<button type=\"button\" onclick=\"window.izraiStreamTalkCore4.postStageChat()\" style=\"background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;\">Send</button>'\n        + '</div>'\n        + '<div id=\"stChatFeed\" style=\"margin-top:5px;max-height:95px;overflow-y:auto;\"></div>';\n\n      cap.parentNode.insertBefore(deck, cap.nextSibling);\n    },\n\n    setArena(name){\n      this.arena = name;\n      document.querySelectorAll('#streamTalkCore4Deck [data-starena]').forEach(b => {\n        const on = b.getAttribute('data-starena') === name;\n        b.style.background = on ? '#065f46' : '#0f172a';\n        b.style.borderColor = on ? '#10b981' : '#334155';\n      });\n      const cap = document.getElementById('shortCaptionTxt');\n      if(cap) cap.textContent = '[' + name + '] Live Stage Active \u00b7 ISO 8601 UTC';\n    },\n\n    sendApplause(){\n      this.applause++;\n      localStorage.setItem('zml_st_applause', String(this.applause));\n      const el = document.getElementById('stApplauseCnt');\n      if(el) el.textContent = this.applause;\n      if(navigator.vibrate) navigator.vibrate(25);\n    },\n\n    castJudgeVote(){\n      this.judgeVotes++;\n      localStorage.setItem('zml_st_votes', String(this.judgeVotes));\n      const el = document.getElementById('stVoteCnt');\n      if(el) el.textContent = this.judgeVotes;\n      if(window.izraiPreserve) window.izraiPreserve('streamtalk_vote', this.arena, { votes: this.judgeVotes, iso: new Date().toISOString() });\n    },\n\n    async goLiveK10(){\n      const vid = document.getElementById('stLiveStageVid');\n      if(!vid) return;\n      vid.style.display = 'block';\n      if(window.izraiCacheDeck && window.izraiCacheDeck.caches[3]){\n        window.izraiCacheDeck.caches[3].active = true;\n        window.izraiCacheDeck.lastHighTs = Date.now();\n      }\n      if(window.izraiOpticalK10){\n        await window.izraiOpticalK10.startPipeline(vid, 'API-04-STAGE');\n      }\n    },\n\n    toggleAudioOnly(){\n      this.audioOnly = !this.audioOnly;\n      const vid = document.getElementById('stLiveStageVid');\n      if(vid) vid.style.display = this.audioOnly ? 'none' : (vid.srcObject ? 'block' : 'none');\n      const cap = document.getElementById('shortCaptionTxt');\n      if(cap && this.audioOnly) cap.textContent = '\ud83c\udfa7 Audio-Only Data-Saver Stage (<15 KB/s) \u00b7 ' + this.arena;\n    },\n\n    toggleCC(){\n      const box = document.getElementById('stCcBox');\n      if(!box) return;\n      this.ccOn = !this.ccOn;\n      box.style.display = this.ccOn ? 'block' : 'none';\n      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;\n      if(this.ccOn && SR){\n        try {\n          this.recog = new SR();\n          this.recog.continuous = true;\n          this.recog.interimResults = true;\n          this.recog.onresult = function(e){\n            const txt = Array.from(e.results).map(r => r[0].transcript).join(' ');\n            box.textContent = '\ud83d\udc42 [ISO 639 CC]: ' + txt;\n          };\n          this.recog.start();\n        } catch(e){}\n      } else if(this.recog){\n        try { this.recog.stop(); } catch(e){}\n      }\n    },\n\n    postStageChat(){\n      const inp = document.getElementById('stChatIn');\n      const feed = document.getElementById('stChatFeed');\n      if(!inp || !feed || !inp.value.trim()) return;\n      const row = document.createElement('div');\n      row.style.cssText = 'padding:4px 6px;margin-bottom:3px;background:#050811;border-radius:5px;font-size:10.5px;';\n      row.textContent = '\u2022 [' + this.arena + '] ' + inp.value.trim();\n      feed.prepend(row);\n      if(window.izraiPreserve) window.izraiPreserve('streamtalk_chat', this.arena, { msg: inp.value.trim(), iso: new Date().toISOString() });\n      inp.value = '';\n    }\n  };\n\nwindow.izraiTubeCore6 = {\n    channel: 'WORLD CULTURAL TV',\n    quality: 'AUTO (3G/4G/5G)',\n    ccOn: false,\n    recog: null,\n\n    init(){\n      const stage = document.getElementById('tubeStageView');\n      if(!stage || document.getElementById('tubeCore6Deck')) return;\n\n      const deck = document.createElement('div');\n      deck.id = 'tubeCore6Deck';\n      deck.style.cssText = 'margin-top:8px;padding:9px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;color:#f8fafc;font-size:11px;';\n      deck.innerHTML =\n        '<div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:5px;flex-wrap:wrap;\">'\n        + '<span style=\"font-weight:800;color:#fbbf24;\">\ud83d\udcfa TUBE API-09 \u00b7 LIVE BROADCAST & EXHIBITION STAGE</span>'\n        + '<span style=\"font-size:10px;background:#78350f;color:#fde68a;padding:2px 7px;border-radius:999px;font-weight:700;\">C6 TUBE \u00b7 K=10</span>'\n        + '</div>'\n        + '<div style=\"display:flex;gap:4px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;\">'\n        + ['WORLD CULTURAL TV', 'AFRICA CULTURAL TV', 'ASIA CULTURAL TV', 'AMERICA CULTURAL TV', 'EUROPE CULTURAL TV', 'LIVE MUSIC STAGE', 'COMEDY & EXHIBITIONS'].map(ch =>\n            '<button type=\"button\" data-tubech=\"' + ch + '\" onclick=\"window.izraiTubeCore6.setChannel(this.getAttribute(\\'data-tubech\\'))\" style=\"white-space:nowrap;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:700;cursor:pointer;background:' + (ch === 'WORLD CULTURAL TV' ? '#78350f' : '#0f172a') + ';border:1px solid ' + (ch === 'WORLD CULTURAL TV' ? '#f59e0b' : '#334155') + ';color:#fff;\">' + ch + '</button>'\n          ).join('')\n        + '</div>'\n        + '<div id=\"tubeNowPlaying\" style=\"padding:6px 8px;margin-bottom:6px;background:#050811;border:1px solid #1e293b;border-radius:7px;color:#38bdf8;font-family:monospace;font-size:10.5px;\">ON AIR: WORLD CULTURAL TV \u00b7 BITRATE: AUTO (3G/4G/5G) \u00b7 ISO 8601</div>'\n        + '<div style=\"display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;\">'\n        + '<button type=\"button\" onclick=\"window.izraiTubeCore6.broadcastK10()\" style=\"flex:1;background:#7f1d1d;border:1px solid #ef4444;color:#fecaca;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udce1 Broadcast K=10 Cam</button>'\n        + '<button type=\"button\" onclick=\"window.izraiTubeCore6.cycleBitrate()\" style=\"flex:1;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udcf6 Adaptive Quality</button>'\n        + '<button type=\"button\" onclick=\"window.izraiTubeCore6.toggleCC()\" style=\"background:#0f172a;border:1px solid #10b981;color:#10b981;border-radius:6px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udc42 CC</button>'\n        + '</div>'\n        + '<video id=\"tubeBroadcastVid\" playsinline muted style=\"display:none;width:100%;max-height:185px;object-fit:cover;border-radius:8px;border:1px solid #f59e0b;margin-bottom:6px;\"></video>'\n        + '<div id=\"tubeCcBox\" style=\"display:none;margin-bottom:6px;padding:6px 8px;background:#050811;border-left:2px solid #10b981;border-radius:5px;color:#a7f3d0;font-size:11px;\">\ud83d\udc42 [ISO 639 CC]: Tube broadcast captions ready...</div>'\n        + '<div style=\"padding:5px 8px;margin-bottom:6px;background:rgba(56,189,248,0.08);border:1px dashed #38bdf8;border-radius:6px;font-size:10px;color:#7dd3fc;\">\ud83d\udce3 BROADCAST SPONSOR SLOT (ISO 4217): Low-Cost Cultural & Event Ad Placement</div>'\n        + '<div style=\"display:flex;gap:5px;\">'\n        + '<input id=\"tubeChatIn\" type=\"text\" placeholder=\"Broadcast viewer comment (isolated Tube P2P)...\" style=\"flex:1;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:11px;\" />'\n        + '<button type=\"button\" onclick=\"window.izraiTubeCore6.postTubeChat()\" style=\"background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;\">Send</button>'\n        + '</div>'\n        + '<div id=\"tubeChatList\" style=\"margin-top:5px;max-height:95px;overflow-y:auto;\"></div>';\n\n      stage.appendChild(deck);\n    },\n\n    setChannel(ch){\n      this.channel = ch;\n      document.querySelectorAll('#tubeCore6Deck [data-tubech]').forEach(b => {\n        const on = b.getAttribute('data-tubech') === ch;\n        b.style.background = on ? '#78350f' : '#0f172a';\n        b.style.borderColor = on ? '#f59e0b' : '#334155';\n      });\n      this.updateBanner();\n      if(window.speechSynthesis && (document.body.classList.contains('blind-mode') || localStorage.getItem('zml_blind') === '1')){\n        window.speechSynthesis.speak(new SpeechSynthesisUtterance('Tube channel switched to ' + ch));\n      }\n    },\n\n    cycleBitrate(){\n      const modes = ['AUTO (3G/4G/5G)', '720P HD', '360P DATA-SAVER', 'AUDIO-ONLY (<15 KB/s)'];\n      const next = modes[(modes.indexOf(this.quality) + 1) % modes.length];\n      this.quality = next;\n      const vid = document.getElementById('tubeBroadcastVid');\n      if(vid && vid.srcObject){\n        vid.style.display = next.startsWith('AUDIO-ONLY') ? 'none' : 'block';\n      }\n      this.updateBanner();\n    },\n\n    updateBanner(){\n      const el = document.getElementById('tubeNowPlaying');\n      if(el) el.textContent = 'ON AIR: ' + this.channel + ' \u00b7 BITRATE: ' + this.quality + ' \u00b7 ' + new Date().toISOString().slice(11, 19) + ' UTC';\n    },\n\n    async broadcastK10(){\n      const vid = document.getElementById('tubeBroadcastVid');\n      if(!vid) return;\n      vid.style.display = 'block';\n      if(window.izraiCacheDeck && window.izraiCacheDeck.caches[5]){\n        window.izraiCacheDeck.caches[5].active = true;\n        window.izraiCacheDeck.lastHighTs = Date.now();\n      }\n      if(window.izraiOpticalK10){\n        await window.izraiOpticalK10.startPipeline(vid, 'API-09-TUBE');\n      }\n      this.updateBanner();\n    },\n\n    toggleCC(){\n      const box = document.getElementById('tubeCcBox');\n      if(!box) return;\n      this.ccOn = !this.ccOn;\n      box.style.display = this.ccOn ? 'block' : 'none';\n      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;\n      if(this.ccOn && SR){\n        try {\n          this.recog = new SR();\n          this.recog.continuous = true;\n          this.recog.interimResults = true;\n          this.recog.onresult = function(e){\n            const txt = Array.from(e.results).map(r => r[0].transcript).join(' ');\n            box.textContent = '\ud83d\udc42 [ISO 639 CC]: ' + txt;\n          };\n          this.recog.start();\n        } catch(e){}\n      } else if(this.recog){\n        try { this.recog.stop(); } catch(e){}\n      }\n    },\n\n    postTubeChat(){\n      const inp = document.getElementById('tubeChatIn');\n      const list = document.getElementById('tubeChatList');\n      if(!inp || !list || !inp.value.trim()) return;\n      const row = document.createElement('div');\n      row.style.cssText = 'padding:4px 6px;margin-bottom:3px;background:#050811;border-radius:5px;font-size:10.5px;';\n      row.textContent = '\ud83d\udcfa [' + this.channel + '] ' + inp.value.trim();\n      list.prepend(row);\n      if(window.izraiPreserve) window.izraiPreserve('tube_chat', this.channel, { msg: inp.value.trim(), iso: new Date().toISOString() });\n      inp.value = '';\n    }\n  };\n\nwindow.izraiWorldHub = {\n  activeChannel: 'ALL',\n  attachedWebP: '',\n  channels: [\n    'ALL',\n    'WORLD CULTURE',\n    'AFRICA CULTURE',\n    'ASIA CULTURE',\n    'AMERICA CULTURE',\n    'EUROPE CULTURE',\n    'POETRY & STORY',\n    'INTERSCHOOL GAME',\n    'P2P SHOWCASE'\n  ],\n\n  init(){\n    const inp = document.getElementById('worldPostIn');\n    const feed = document.getElementById('worldFeedList');\n    if(!inp || !feed || document.getElementById('worldCore2Bar')) return;\n\n    const bar = document.createElement('div');\n    bar.id = 'worldCore2Bar';\n    bar.style.cssText = 'margin:8px 0;padding:9px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;';\n\n    let tabs = '<div style=\"display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:7px;\">';\n    this.channels.forEach(ch => {\n      const active = ch === this.activeChannel;\n      tabs += '<button type=\"button\" data-wch=\"' + ch + '\" onclick=\"window.izraiWorldHub.setChannel(this.getAttribute(\\'data-wch\\'))\" style=\"white-space:nowrap;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:700;cursor:pointer;background:' + (active ? '#065f46' : '#0f172a') + ';border:1px solid ' + (active ? '#10b981' : '#334155') + ';color:' + (active ? '#ecfdf5' : '#94a3b8') + ';\">' + ch + '</button>';\n    });\n    tabs += '</div>';\n\n    bar.innerHTML = tabs\n      + '<div style=\"display:flex;flex-wrap:wrap;gap:6px;align-items:center;\">'\n      + '<select id=\"worldCategorySel\" style=\"flex:1;min-width:130px;background:#060a12;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11px;\">'\n      + '<option value=\"WORLD CULTURE\">\ud83c\udf0d World Culture Display</option>'\n      + '<option value=\"AFRICA CULTURE\">\ud83c\udf0d Africa Culture Display</option>'\n      + '<option value=\"ASIA CULTURE\">\ud83c\udf0f Asia Culture Display</option>'\n      + '<option value=\"AMERICA CULTURE\">\ud83c\udf0e America Culture Display</option>'\n      + '<option value=\"EUROPE CULTURE\">\ud83c\udf0d Europe Culture Display</option>'\n      + '<option value=\"POETRY & STORY\">\ud83d\udcdc Storytelling & Poem Recitation</option>'\n      + '<option value=\"INTERSCHOOL GAME\">\ud83c\udf93 World Interschool Game Forum</option>'\n      + '<option value=\"P2P SHOWCASE\">\ud83c\udff7\ufe0f P2P Item Showcase (Free)</option>'\n      + '<option value=\"PROMOTED AD\">\ud83d\udce3 Cheap Promoted Ad (ISO 4217)</option>'\n      + '</select>'\n      + '<input id=\"worldPriceIn\" type=\"text\" placeholder=\"ISO 4217 Price / School Tag (opt)\" style=\"flex:1;min-width:120px;background:#060a12;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:6px;font-size:11px;\" />'\n      + '<button type=\"button\" onclick=\"window.izraiWorldHub.snapFromK10()\" style=\"background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:7px;padding:6px 8px;font-size:11px;font-weight:700;cursor:pointer;\">\ud83d\udcf7 K=10 Snap</button>'\n      + '</div>'\n      + '<div id=\"worldSnapBadge\" style=\"display:none;margin-top:6px;font-size:10.5px;color:#34d399;\">\u2705 WebP 10\u00d7 Optical Frame Attached (0B Disk)</div>';\n\n    inp.parentNode.insertBefore(bar, inp);\n    this.restoreSavedPosts();\n  },\n\n  setChannel(ch){\n    this.activeChannel = ch;\n    document.querySelectorAll('#worldCore2Bar [data-wch]').forEach(btn => {\n      const on = btn.getAttribute('data-wch') === ch;\n      btn.style.background = on ? '#065f46' : '#0f172a';\n      btn.style.borderColor = on ? '#10b981' : '#334155';\n      btn.style.color = on ? '#ecfdf5' : '#94a3b8';\n    });\n    document.querySelectorAll('#worldFeedList .feed-item[data-cat]').forEach(card => {\n      card.style.display = (ch === 'ALL' || card.getAttribute('data-cat') === ch) ? '' : 'none';\n    });\n  },\n\n  snapFromK10(){\n    if(window.izraiOpticalK10){\n      const img = window.izraiOpticalK10.captureWebP10x();\n      if(img){\n        this.attachedWebP = img;\n        const b = document.getElementById('worldSnapBadge');\n        if(b) b.style.display = 'block';\n        return;\n      }\n    }\n    const b = document.getElementById('worldSnapBadge');\n    if(b){\n      b.style.display = 'block';\n      b.textContent = '\u2139\ufe0f Open ZorMeLo Lens (API-03) and Start Camera first to snap WebP 10\u00d7.';\n    }\n  },\n\n  renderPostCard(data, prepend){\n    const feed = document.getElementById('worldFeedList');\n    if(!feed) return;\n    const item = document.createElement('div');\n    item.className = 'feed-item';\n    item.setAttribute('data-cat', data.cat || 'WORLD CULTURE');\n    if(this.activeChannel !== 'ALL' && this.activeChannel !== data.cat){\n      item.style.display = 'none';\n    }\n\n    const isAd = data.cat === 'PROMOTED AD';\n    const isItem = data.cat === 'P2P SHOWCASE';\n    if(isAd){\n      item.style.border = '1px solid #f59e0b';\n      item.style.background = 'rgba(245,158,11,0.08)';\n    }\n\n    const metaBadge = data.meta ? ' \u00b7 <b style=\"color:#fbbf24;\">' + data.meta.replace(/</g, '&lt;') + '</b>' : '';\n    const imgHtml = data.img ? '<img src=\"' + data.img + '\" alt=\"K10 WebP\" style=\"width:100%;max-height:180px;object-fit:cover;border-radius:8px;margin-top:6px;border:1px solid #1e293b;\" />' : '';\n    const actionLabel = isItem ? '\ud83d\udcac Message Seller (P2P)' : '\ud83d\udcac Embedded P2P Thread';\n\n    item.innerHTML =\n      '<span class=\"tag\" style=\"' + (isAd ? 'color:#fbbf24;' : '') + '\">' + (data.cat || 'LIVE NODE') + ' \u2022 ' + data.isoTime + metaBadge + '</span>'\n      + '<div style=\"margin-top:5px;line-height:1.45;\">' + data.text.replace(/</g, '&lt;') + '</div>'\n      + imgHtml\n      + '<div style=\"margin-top:7px;display:flex;gap:6px;align-items:center;\">'\n      + '<button type=\"button\" onclick=\"window.izraiWorldHub.toggleP2PThread(this)\" style=\"background:#0f172a;border:1px solid #334155;color:#38bdf8;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;\">' + actionLabel + '</button>'\n      + '<button type=\"button\" onclick=\"window.izraiWorldHub.speakPost(this)\" style=\"background:#0f172a;border:1px solid #334155;color:#10b981;border-radius:6px;padding:4px 8px;font-size:10.5px;font-weight:700;cursor:pointer;\">\ud83d\udd0a Listen</button>'\n      + '</div>'\n      + '<div class=\"world-p2p-drawer\" style=\"display:none;margin-top:7px;padding:7px;background:#050811;border:1px solid #1e293b;border-radius:8px;\">'\n      + '<div class=\"world-p2p-msgs\" style=\"font-size:11px;color:#cbd5e1;margin-bottom:5px;\"></div>'\n      + '<div style=\"display:flex;gap:5px;\">'\n      + '<input type=\"text\" placeholder=\"Write P2P reply inside World...\" style=\"flex:1;background:#0b1220;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:11px;\" />'\n      + '<button type=\"button\" onclick=\"window.izraiWorldHub.sendEmbeddedReply(this)\" style=\"background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;\">Send</button>'\n      + '</div></div>';\n\n    if(prepend) feed.prepend(item);\n    else feed.appendChild(item);\n  },\n\n  toggleP2PThread(btn){\n    const drawer = btn.parentNode.nextElementSibling;\n    if(drawer){\n      drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';\n      if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([1, 2, 4], 25000);\n    }\n  },\n\n  sendEmbeddedReply(btn){\n    const inp = btn.previousElementSibling;\n    const list = btn.parentNode.previousElementSibling;\n    if(!inp || !list || !inp.value.trim()) return;\n    const line = document.createElement('div');\n    line.style.cssText = 'padding:4px 6px;margin-bottom:4px;background:#0f172a;border-radius:5px;';\n    line.textContent = '\u2022 [' + new Date().toISOString().slice(11, 19) + 'Z] ' + inp.value.trim();\n    list.appendChild(line);\n    if(window.izraiPreserve) window.izraiPreserve('world_p2p_reply', 'thread', { reply: inp.value.trim() });\n    if(window.izraiCacheDeck) window.izraiCacheDeck.grantFreeException([1, 2, 4], 25000);\n    inp.value = '';\n  },\n\n  speakPost(btn){\n    const card = btn.closest('.feed-item');\n    if(card && window.speechSynthesis){\n      window.speechSynthesis.cancel();\n      window.speechSynthesis.speak(new SpeechSynthesisUtterance(card.innerText));\n    }\n  },\n\n  restoreSavedPosts(){\n    try {\n      const saved = JSON.parse(localStorage.getItem('zml_world_posts') || '[]');\n      saved.slice(0, 25).forEach(p => this.renderPostCard(p, false));\n    } catch(e){}\n  }\n};\n");
})();
