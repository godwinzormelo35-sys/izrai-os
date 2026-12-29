/* Self-contained bundle extracted from 24d9f03:index.html (7970..8112) */
(function(){
  window.izraiStreamTalkCore4 = {
    arena: 'DANCING COMPETITION',
    applause: Number(localStorage.getItem('zml_st_applause') || 128),
    judgeVotes: Number(localStorage.getItem('zml_st_votes') || 42),
    audioOnly: false,
    ccOn: false,
    recog: null,

    init(){
      const cap = document.getElementById('shortCaptionTxt');
      if(!cap || !cap.parentNode || document.getElementById('streamTalkCore4Deck')) return;

      const deck = document.createElement('div');
      deck.id = 'streamTalkCore4Deck';
      deck.style.cssText = 'margin-top:8px;padding:9px;background:#0b1220;border:1px solid #1e293b;border-radius:10px;color:#f8fafc;font-size:11px;';
      deck.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:5px;flex-wrap:wrap;">'
        + '<span style="font-weight:800;color:#38bdf8;">🎭 STREAMTALK API-04 · LIVE ENTERTAINMENT STAGE</span>'
        + '<span id="stCacheBadge" style="font-size:10px;background:#064e3b;color:#10b981;padding:2px 7px;border-radius:999px;font-weight:700;">C4 TALK · K=10</span>'
        + '</div>'
        + '<div style="display:flex;gap:4px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;">'
        + ['DANCING COMPETITION', 'MUSIC FORUM', 'COMEDY FORUM', 'POETRY & STORY', 'INTERSCHOOL STAGE'].map(a =>
            '<button type="button" data-starena="' + a + '" onclick="window.izraiStreamTalkCore4.setArena(this.getAttribute(\'data-starena\'))" style="white-space:nowrap;padding:4px 8px;border-radius:999px;font-size:10px;font-weight:700;cursor:pointer;background:' + (a === 'DANCING COMPETITION' ? '#065f46' : '#0f172a') + ';border:1px solid ' + (a === 'DANCING COMPETITION' ? '#10b981' : '#334155') + ';color:#fff;">' + a + '</button>'
          ).join('')
        + '</div>'
        + '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;">'
        + '<button type="button" onclick="window.izraiStreamTalkCore4.sendApplause()" style="flex:1;background:#0f172a;border:1px solid #fbbf24;color:#fbbf24;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;">👏 Applause (<span id="stApplauseCnt">' + this.applause + '</span>)</button>'
        + '<button type="button" onclick="window.izraiStreamTalkCore4.castJudgeVote()" style="flex:1;background:#0f172a;border:1px solid #10b981;color:#10b981;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;">⭐ Judge Vote (<span id="stVoteCnt">' + this.judgeVotes + '</span>)</button>'
        + '</div>'
        + '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px;">'
        + '<button type="button" onclick="window.izraiStreamTalkCore4.goLiveK10()" style="flex:1;background:#7f1d1d;border:1px solid #ef4444;color:#fecaca;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;">🔴 Go Live (K=10 Cam)</button>'
        + '<button type="button" onclick="window.izraiStreamTalkCore4.toggleAudioOnly()" style="flex:1;background:#0f172a;border:1px solid #38bdf8;color:#38bdf8;border-radius:6px;padding:5px 7px;font-size:10.5px;font-weight:700;cursor:pointer;">🎧 Audio-Only (&lt;15KB/s)</button>'
        + '<button type="button" onclick="window.izraiStreamTalkCore4.toggleCC()" style="background:#0f172a;border:1px solid #a78bfa;color:#c4b5fd;border-radius:6px;padding:5px 8px;font-size:10.5px;font-weight:700;cursor:pointer;">👂 CC</button>'
        + '</div>'
        + '<video id="stLiveStageVid" playsinline muted style="display:none;width:100%;max-height:170px;object-fit:cover;border-radius:8px;border:1px solid #ef4444;margin-bottom:6px;"></video>'
        + '<div id="stCcBox" style="display:none;margin-bottom:6px;padding:6px 8px;background:#050811;border-left:2px solid #a78bfa;border-radius:5px;color:#e9d5ff;font-size:11px;">👂 [ISO 639 CC]: Live stage captions active...</div>'
        + '<div style="padding:5px 8px;margin-bottom:6px;background:rgba(245,158,11,0.1);border:1px dashed #f59e0b;border-radius:6px;font-size:10px;color:#fcd34d;">📣 SPONSOR SLOT (ISO 4217): Promote Live Shows & Cultural Events · Auto-Metered</div>'
        + '<div style="display:flex;gap:5px;">'
        + '<input id="stChatIn" type="text" placeholder="Live stage audience P2P comment..." style="flex:1;background:#050811;color:#fff;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:11px;" />'
        + '<button type="button" onclick="window.izraiStreamTalkCore4.postStageChat()" style="background:#065f46;border:1px solid #10b981;color:#fff;border-radius:6px;padding:5px 9px;font-size:11px;font-weight:700;cursor:pointer;">Send</button>'
        + '</div>'
        + '<div id="stChatFeed" style="margin-top:5px;max-height:95px;overflow-y:auto;"></div>';

      cap.parentNode.insertBefore(deck, cap.nextSibling);
    },

    setArena(name){
      this.arena = name;
      document.querySelectorAll('#streamTalkCore4Deck [data-starena]').forEach(b => {
        const on = b.getAttribute('data-starena') === name;
        b.style.background = on ? '#065f46' : '#0f172a';
        b.style.borderColor = on ? '#10b981' : '#334155';
      });
      const cap = document.getElementById('shortCaptionTxt');
      if(cap) cap.textContent = '[' + name + '] Live Stage Active · ISO 8601 UTC';
    },

    sendApplause(){
      this.applause++;
      localStorage.setItem('zml_st_applause', String(this.applause));
      const el = document.getElementById('stApplauseCnt');
      if(el) el.textContent = this.applause;
      if(navigator.vibrate) navigator.vibrate(25);
    },

    castJudgeVote(){
      this.judgeVotes++;
      localStorage.setItem('zml_st_votes', String(this.judgeVotes));
      const el = document.getElementById('stVoteCnt');
      if(el) el.textContent = this.judgeVotes;
      if(window.izraiPreserve) window.izraiPreserve('streamtalk_vote', this.arena, { votes: this.judgeVotes, iso: new Date().toISOString() });
    },

    async goLiveK10(){
      const vid = document.getElementById('stLiveStageVid');
      if(!vid) return;
      vid.style.display = 'block';
      if(window.izraiCacheDeck && window.izraiCacheDeck.caches[3]){
        window.izraiCacheDeck.caches[3].active = true;
        window.izraiCacheDeck.lastHighTs = Date.now();
      }
      if(window.izraiOpticalK10){
        await window.izraiOpticalK10.startPipeline(vid, 'API-04-STAGE');
      }
    },

    toggleAudioOnly(){
      this.audioOnly = !this.audioOnly;
      const vid = document.getElementById('stLiveStageVid');
      if(vid) vid.style.display = this.audioOnly ? 'none' : (vid.srcObject ? 'block' : 'none');
      const cap = document.getElementById('shortCaptionTxt');
      if(cap && this.audioOnly) cap.textContent = '🎧 Audio-Only Data-Saver Stage (<15 KB/s) · ' + this.arena;
    },

    toggleCC(){
      const box = document.getElementById('stCcBox');
      if(!box) return;
      this.ccOn = !this.ccOn;
      box.style.display = this.ccOn ? 'block' : 'none';
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if(this.ccOn && SR){
        try {
          this.recog = new SR();
          this.recog.continuous = true;
          this.recog.interimResults = true;
          this.recog.onresult = function(e){
            const txt = Array.from(e.results).map(r => r[0].transcript).join(' ');
            box.textContent = '👂 [ISO 639 CC]: ' + txt;
          };
          this.recog.start();
        } catch(e){}
      } else if(this.recog){
        try { this.recog.stop(); } catch(e){}
      }
    },

    postStageChat(){
      const inp = document.getElementById('stChatIn');
      const feed = document.getElementById('stChatFeed');
      if(!inp || !feed || !inp.value.trim()) return;
      const row = document.createElement('div');
      row.style.cssText = 'padding:4px 6px;margin-bottom:3px;background:#050811;border-radius:5px;font-size:10.5px;';
      row.textContent = '• [' + this.arena + '] ' + inp.value.trim();
      feed.prepend(row);
      if(window.izraiPreserve) window.izraiPreserve('streamtalk_chat', this.arena, { msg: inp.value.trim(), iso: new Date().toISOString() });
      inp.value = '';
    }
  };

  setTimeout(function(){
    if(typeof window.renderActiveShort === 'function' && !window.renderActiveShort._c4Wrapped){
      const _origShort = window.renderActiveShort;
      window.renderActiveShort = function(){
        const res = _origShort.apply(this, arguments);
        window.izraiStreamTalkCore4.init();
        return res;
      };
      window.renderActiveShort._c4Wrapped = true;
    }
    window.izraiStreamTalkCore4.init();
  }, 450);
})();

function openStreamTalkOnly() {
    document.documentElement.setAttribute("data-core7-view", "streamtalk");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.streamtalk &&
        typeof window.SCREENS.streamtalk.html === "string" &&
        window.SCREENS.streamtalk.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="streamtalk" i], [data-screen*="streamtalk" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderStreamTalk === "function") {
        window.renderStreamTalk();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">StreamTalk error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

function openStreamtalkOnly() {
  document.documentElement.setAttribute("data-core7-view", "streamtalk");
  var hs = document.getElementById("homeScreen");
  if (hs) hs.style.display = "none";
  var host = document.getElementById("activeScreen");
  if (host) {
    host.style.display = "block";
    host.style.visibility = "visible";
    host.style.opacity = "1";
  }
  if (window.izraiStreamTalkCore4 && typeof window.izraiStreamTalkCore4.init === "function" && host) {
    try { window.izraiStreamTalkCore4.init(host); } catch (e) { console.error("izraiStreamTalkCore4 init:", e); }
  }
}
window.openStreamtalkOnly = openStreamtalkOnly;

/* STREAMTALK_EXT_START */
(function () {
  function createRemix(kind, parentHash, clipId, startS, endS) {
    var allowed = ["duet", "stitch", "remix"];
    if (allowed.indexOf(kind) === -1) throw new Error("Unsupported remix kind: " + kind);
    return {
      kind: kind,
      parentHash: String(parentHash || ""),
      clipId: String(clipId || ""),
      startS: Number.isFinite(startS) ? startS : 0,
      endS: Number.isFinite(endS) ? endS : 0,
      createdAt: new Date().toISOString()
    };
  }

  function createCarouselCollage(items, layout) {
    var list = Array.isArray(items) ? items.slice(0, 35) : [];
    return {
      type: layout === "collage" ? "collage" : "carousel",
      count: list.length,
      items: list
    };
  }

  function createPlaylist(title, clipIds) {
    var seen = new Set();
    var unique = (Array.isArray(clipIds) ? clipIds : []).filter(function (id) {
      var k = String(id);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    return { title: String(title || ""), clipIds: unique };
  }

  function copyrightAudioCheck(track) {
    var t = track || {};
    var cleared = Boolean(t.license && String(t.license).trim());
    return {
      cleared: cleared,
      license: cleared ? String(t.license) : null,
      sha256: t.sha256 ? String(t.sha256) : null
    };
  }

  function createLiveEvent(title, startsAtIso) {
    var reservations = new Set();
    var recordings = [];
    return {
      title: String(title || ""),
      startsAt: startsAtIso || new Date().toISOString(),
      reserve: function (userId) { reservations.add(String(userId)); return reservations.size; },
      addReplay: function (clipId, durationS) {
        var entry = { clipId: String(clipId), durationS: Number.isFinite(durationS) ? durationS : 0 };
        recordings.push(entry);
        return entry;
      },
      getReplays: function () { return recordings.slice(); }
    };
  }

  function createPinBillboard(itemId, durationS, bannerText) {
    var clampedS = Math.max(15, Math.min(30, Number.isFinite(durationS) ? durationS : 15));
    return {
      pinCardId: String(itemId || ""),
      durationS: clampedS,
      billboard: String(bannerText || ""),
      countdownS: clampedS
    };
  }

  function createAuctionGroupDeal(mode, basePrice, currency, endsAtMs) {
    return {
      mode: mode === "groupDeal" ? "groupDeal" : (mode === "priceCut" ? "priceCut" : "auction"),
      basePrice: Number.isFinite(basePrice) ? basePrice : 0,
      currency: String(currency || ""),
      endsAt: new Date(Number.isFinite(endsAtMs) ? endsAtMs : Date.now()).toISOString()
    };
  }

  function saveOfflineDraft(draft) {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve({ stored: false, reason: "no-indexedDB", draft: draft });
        return;
      }
      var req = indexedDB.open("c7_streamtalk_drafts", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("drafts")) {
          req.result.createObjectStore("drafts", { keyPath: "id" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction("drafts", "readwrite");
        var rec = Object.assign({ id: String(Date.now()), savedAt: new Date().toISOString() }, draft || {});
        tx.objectStore("drafts").put(rec);
        tx.oncomplete = function () { db.close(); resolve({ stored: true, record: rec }); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      };
    });
  }

  window.STREAMTALK_PRO = Object.freeze({
    createRemix: createRemix,
    createCarouselCollage: createCarouselCollage,
    createPlaylist: createPlaylist,
    copyrightAudioCheck: copyrightAudioCheck,
    createLiveEvent: createLiveEvent,
    createPinBillboard: createPinBillboard,
    createAuctionGroupDeal: createAuctionGroupDeal,
    saveOfflineDraft: saveOfflineDraft
  });
})();
/* STREAMTALK_EXT_END */
