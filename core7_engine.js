(function () {
  var CODATA_2022 = Object.freeze({
    c: 299792458,
    h: 6.62607015e-34,
    e: 1.602176634e-19,
    k_B: 1.380649e-23,
    N_A: 6.02214076e23
  });

  function screenId() {
    var attr = document.documentElement.getAttribute("data-c7-screen");
    if (attr) return attr;
    var leaf = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/i, "");
    return leaf || "index";
  }

  function enforceInputs() {
    document.querySelectorAll('input[type="file"]').forEach(function (inp) {
      inp.setAttribute("accept", "*/*");
      inp.setAttribute("multiple", "multiple");
      inp.removeAttribute("capture");
    });
  }

  function status() {
    return {
      screen: screenId(),
      codata: CODATA_2022,
      i18n: Boolean(window.CORE7_I18N),
      zai: Boolean(window.ZAI_PRO),
      postPipe: Boolean(window.CORE7_POST),
      direct: Boolean(window.DIRECT_PRO),
      zums: Boolean(window.ZML_CACHE_ENGINE || window.ZORMELO_SEALED_FORMULA),
      gmt: new Date().toISOString().replace("T", " ").slice(0, 19) + " GMT"
    };
  }

  async function publish(opts) {
    var o = opts || {};
    var id = screenId();
    if (window.CORE7_POST && typeof window.CORE7_POST.buildPost === "function") {
      var rec = await window.CORE7_POST.buildPost({
        screen: id + ".html",
        text: o.text || "",
        files: o.files || []
      });
      return window.CORE7_POST.savePost(rec);
    }
    return {
      stored: false,
      record: {
        screen: id + ".html",
        text: String(o.text || "").trim(),
        createdAt: new Date().toISOString()
      }
    };
  }


  var RTL_LANGS = Object.freeze(["ar", "he", "fa", "ur"]);

  function applyLocale(langCode, regionCode) {
    var lang = String(langCode || "en").trim().toLowerCase();
    var region = regionCode ? "-" + String(regionCode).trim().toUpperCase() : "";
    var tag = lang + region;
    document.documentElement.setAttribute("lang", tag);
    var base = lang.split("-")[0];
    document.documentElement.setAttribute("dir", RTL_LANGS.indexOf(base) !== -1 ? "rtl" : "ltr");
    return tag;
  }

  function isoTimestamp(dateInput) {
    var d = dateInput ? new Date(dateInput) : new Date();
    return Number.isNaN(d.getTime()) ? "" : d.toISOString();
  }

  function formatCurrency(amount, currencyCode, localeTag) {
    var num = Number(amount);
    if (!Number.isFinite(num)) return "";
    var cur = String(currencyCode || "GHS").trim().toUpperCase();
    var loc = String(localeTag || document.documentElement.lang || "en-GH");
    return new Intl.NumberFormat(loc, { style: "currency", currency: cur }).format(num);
  }

  function boot() {
    applyLocale(document.documentElement.lang || navigator.language || 'en');
    var id = screenId();
    document.documentElement.setAttribute("data-c7-screen", id);
    window.C7_SCREEN_ID = id;
    window.C7_CODATA_2022 = CODATA_2022;
    enforceInputs();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }


  var modules = {};

  function syncModules() {
    var known = {
      direct: window.DIRECT_PRO || null,
      streamtalk: window.STREAMTALK_PRO || null,
      streamtalkStage: window.izraiStreamTalkCore4 || null,
      i18n: window.CORE7_I18N || null,
      zai: window.ZAI_PRO || null,
      postPipe: window.CORE7_POST || null,
      zums: window.ZML_CACHE_ENGINE || window.ZORMELO_SEALED_FORMULA || null
    };
    Object.keys(known).forEach(function (k) {
      if (known[k]) modules[k] = known[k];
    });
    Object.keys(window).forEach(function (key) {
      if (/_PRO$/.test(key) && window[key]) {
        var slug = key.replace(/_PRO$/, "").toLowerCase();
        if (!modules[slug]) modules[slug] = window[key];
      }
    });
    return modules;
  }

  function bindLocaleSelects() {
    document.querySelectorAll("select").forEach(function (sel) {
      if (sel.getAttribute("data-c7-iso-bound") === "1") return;
      if (!/lang|locale/i.test(sel.id + " " + (sel.getAttribute("aria-label") || ""))) return;
      sel.setAttribute("data-c7-iso-bound", "1");
      sel.addEventListener("change", function () {
        if (typeof applyLocale === "function" && sel.value) {
          applyLocale(sel.value);
        }
      });
    });
  }

  function unifyAll() {
    syncModules();
    if (typeof enforceInputs === "function") enforceInputs();
    bindLocaleSelects();
    return syncModules();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      unifyAll();
      setTimeout(unifyAll, 250);
    });
  } else {
    unifyAll();
    setTimeout(unifyAll, 250);
  }






  /* c7LangCatalog:start */
  var LANG_CATALOG = Object.freeze([
    ["en", "English"],
    ["ak", "Akan / Twi"],
    ["ee", "Ewe"],
    ["gaa", "Ga"],
    ["dag", "Dagbani"],
    ["ha", "Hausa"],
    ["yo", "Yoruba"],
    ["ig", "Igbo"],
    ["sw", "Swahili"],
    ["am", "Amharic"],
    ["zu", "Zulu"],
    ["wo", "Wolof"],
    ["fr", "French"],
    ["ar", "Arabic"],
    ["pt", "Portuguese"],
    ["es", "Spanish"],
    ["de", "German"],
    ["it", "Italian"],
    ["nl", "Dutch"],
    ["ru", "Russian"],
    ["zh", "Chinese"],
    ["ja", "Japanese"],
    ["ko", "Korean"],
    ["hi", "Hindi"],
    ["bn", "Bangla"],
    ["ur", "Urdu"],
    ["fa", "Persian"],
    ["tr", "Turkish"],
    ["vi", "Vietnamese"],
    ["th", "Thai"],
    ["id", "Indonesian"],
    ["ms", "Malay"],
    ["fil", "Filipino"],
    ["uk", "Ukrainian"],
    ["pl", "Polish"],
    ["ro", "Romanian"],
    ["el", "Greek"],
    ["he", "Hebrew"],
    ["sv", "Swedish"],
    ["nb", "Norwegian"],
    ["da", "Danish"],
    ["fi", "Finnish"],
    ["cs", "Czech"],
    ["hu", "Hungarian"]
  ]);

  function rebuildLanguageSelect(sel) {
    if (!sel) return;
    var current = (sel.value || document.documentElement.lang || "en").split("-")[0].toLowerCase();
    sel.innerHTML = "";
    LANG_CATALOG.forEach(function (pair) {
      var opt = document.createElement("option");
      opt.value = pair[0];
      opt.textContent = pair[1];
      sel.appendChild(opt);
    });
    var hasCurrent = LANG_CATALOG.some(function (pair) { return pair[0] === current; });
    sel.value = hasCurrent ? current : "en";
    if (sel.getAttribute("data-c7-iso-bound") !== "1") {
      sel.setAttribute("data-c7-iso-bound", "1");
      sel.addEventListener("change", function () {
        if (typeof applyLocale === "function") applyLocale(sel.value);
      });
    }
  }

  function rebuildAllLanguageSelects() {
    document.querySelectorAll('#langTarget, select[data-c7-lang]').forEach(rebuildLanguageSelect);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      rebuildAllLanguageSelects();
      setTimeout(rebuildAllLanguageSelects, 400);
    });
  } else {
    rebuildAllLanguageSelects();
    setTimeout(rebuildAllLanguageSelects, 400);
  }
  /* c7LangCatalog:end */


  /* c7GlobalHint:start */
  var CONTROL_HELP = Object.freeze({
    btnOpenInbox: "InMail — open direct messages and drafts",
    btnQuickPost: "New post — start a post or attach files",
    feedForYou: "For you — view recommended posts",
    feedNetwork: "Network feed — view posts from your connections",
    btnAttachAll: "Attach files — pick any file type without opening camera",
    btnPost: "Publish post — post text and files to the feed",
    btnDetectBd: "Hiring intent — scan post text for hiring signals",
    btnCloseDrawer: "Close — dismiss open drawer",
    btnCloseShare: "Close — dismiss share dialog",
    btnCloseInboxMenu: "Close — dismiss inbox menu",
    btnInboxMenu: "Options — open inbox actions",
    btnClearNotif: "Clear alerts — remove current notifications",
    btnShareNative: "Share via — send using device share sheet",
    btnCopyPost: "Copy link — copy post reference to clipboard",
    btnShareInmail: "Send via InMail — forward post in a direct message",
    btnSendMail: "Send message — deliver InMail with TTL timer",
    btnSaveDraft: "Save draft — keep message offline on this device",
    btnTranslate: "Translate — translate text into selected ISO language",
    btnAddSkill: "Add skill — save skill to your profile",
    btnSignDossier: "Sign SHA-256 — seal record with SHA-256 digest",
    btnSettings: "Settings — configure screen preferences",
    btnMatchRole: "Match role — compare candidate skills and pay range",
    btnBoost: "14-day featured — mark listing as featured for 14 days",
    btnUpsertCand: "Save to pipeline — add or update candidate stage",
    btnSavedPosts: "Saved posts — open bookmarked items",
    btnPortalHome: "Launcher — return to main app screen",
    tabFollowing: "Following — show clips from followed creators",
    tabForYou: "Feed — show main clip stream",
    btnBack: "Launcher — return to main app screen",
    btnPrev: "Previous clip — step back one item",
    btnNext: "Next clip — advance one item",
    btnVote: "Vote — upvote current clip",
    btnSave: "Save clip — bookmark clip offline",
    btnRate: "Playback speed — cycle playback rate",
    btnLoad: "Choose file — load local video, audio, or image",
    btnPlaylist: "Add to playlist — append clip to active playlist",
    btnRemix: "Create remix — build duet or remix metadata record",
    btnPin: "Pin card (15 s) — pin caption banner for 15 seconds",
    btnLive: "Live event — schedule ISO 8601 UTC live session",
    btnAuction: "Auction — create group deal or auction entry",
    btnDraft: "Save draft — store clip draft offline",
    langTarget: "Language — switch ISO 639 language and LTR/RTL direction",
    searchBox: "Search — filter items on this screen",
    postInput: "Post text — write message or caption",
    inmailInput: "InMail message — write private message",
    captionBox: "Caption — edit clip caption or voice-comment text",
    stChatIn: "Stage comment — post audience comment to active arena"
  });

  var SYMBOL_HELP = Object.freeze({
    "\ud83d\udcec": "InMail — open direct messages",
    "\uff0b": "New — create item",
    "\u2728": "For you — main feed view",
    "\ud83d\udc65": "Network — connections and following",
    "\ud83d\udce4": "Publish — submit post to feed",
    "\ud83d\udd0e": "Inspect — check text or intent",
    "\ud83d\udd0d": "Search — filter items",
    "\u2715": "Close — dismiss current panel",
    "\u22ef": "Options — open more actions",
    "\ud83d\uddd1": "Clear — remove alerts",
    "\u2197": "Share — share item externally",
    "\ud83d\udccb": "Copy — copy text or link",
    "\u2709": "Message — send via InMail",
    "\u27a4": "Send — submit message or comment",
    "\ud83d\udcdd": "Save draft — store draft offline",
    "\u21c4": "Translate — convert text to selected language",
    "\u2795": "Add — add new entry",
    "#": "SHA-256 — compute or sign digest",
    "\u2699": "Settings — open preferences",
    "\u2696": "Evaluate — match role or cast judge vote",
    "\ud83d\ude80": "Boost — feature item for 14 days",
    "\ud83d\udccc": "Pin — save to pipeline or pin card",
    "\ud83d\udd16": "Bookmark — save or view saved items",
    "\ud83d\udcce": "Attach — select any file type (*/*)",
    "\ud83d\udcc2": "Open file — load local media file",
    "\ud83d\uddc2": "Playlist — add item to playlist",
    "\ud83d\udd01": "Remix — create remix from current clip",
    "\ud83d\udce1": "Live event — create scheduled event",
    "\ud83c\udff7": "Auction — open auction or deal action",
    "\ud83c\udfe0": "Home — main feed tab",
    "\ud83d\udcbc": "Jobs — roles and pipeline tab",
    "\ud83c\udf10": "Network — connections tab",
    "\ud83d\udd14": "Alerts — notifications tab",
    "\u2630": "More — extra tools and hubs",
    "\u2302": "Launcher — return to main launcher",
    "\ud83d\udc4f": "Applause — send reaction to stage",
    "\ud83c\udfa7": "Audio-only — toggle data-saver mode (<15 KB/s)",
    "\ud83d\uddbc": "Scenery — switch carousel or collage layout",
    "CC": "Captions — toggle live captions"
  });

  function baseDescribeControl(el) {
    if (!el) return "";
    if (el.id && CONTROL_HELP[el.id]) return CONTROL_HELP[el.id];
    var aria = (el.getAttribute("aria-label") || el.getAttribute("title") || "").trim();
    var raw = (el.textContent || el.value || el.getAttribute("placeholder") || "").trim();
    var symKey = raw.replace(/\s+\d+$/, "");
    if (SYMBOL_HELP[symKey]) {
      return aria && aria.toLowerCase() !== symKey.toLowerCase()
        ? aria + " — " + SYMBOL_HELP[symKey].split(" — ").slice(-1)[0]
        : SYMBOL_HELP[symKey];
    }
    if (aria && raw && aria.toLowerCase() !== raw.toLowerCase()) {
      return aria + " — runs " + raw;
    }
    if (aria) return aria + " — activates " + aria.toLowerCase();
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") {
      return (el.placeholder || "Input field") + " — type or pick value";
    }
    if (el.tagName === "SELECT") {
      return "Selector — choose an option";
    }
    return raw ? raw + " — runs this control" : "";
  }

  function describeControl(el) {
    if (!el) return "";
    var base = baseDescribeControl(el);
    var lang = (document.documentElement.lang || "en").split("-")[0].toLowerCase();
    var zai = window.ZAI_PRO || (typeof modules === "object" && modules.zai) || null;
    try {
      if (zai && typeof zai.explainControl === "function") {
        var custom = zai.explainControl({
          id: el.id || "",
          tag: (el.tagName || "").toLowerCase(),
          label: (el.getAttribute("aria-label") || el.getAttribute("title") || "").trim(),
          text: (el.textContent || el.value || el.getAttribute("placeholder") || "").trim(),
          screen: typeof screenId === "function" ? screenId() : "",
          lang: lang,
          fallback: base
        });
        if (typeof custom === "string" && custom.trim()) return custom.trim();
      }
      if (lang !== "en" && zai && typeof zai.translate === "function" && base) {
        var tr = zai.translate(base, lang);
        if (typeof tr === "string" && tr.trim()) return tr.trim();
      }
      if (lang !== "en" && window.CORE7_I18N && typeof window.CORE7_I18N.t === "function" && base) {
        var i18nHit = window.CORE7_I18N.t(base, lang);
        if (typeof i18nHit === "string" && i18nHit.trim()) return i18nHit.trim();
      }
    } catch (_) {}
    return base;
  }

  function attachZaiHintController() {
    var zai = window.ZAI_PRO || null;
    if (!zai || typeof zai !== "object") return;
    try {
      if (typeof zai.explainControl !== "function" && !Object.isFrozen(zai)) {
        zai.explainControl = function (info) {
          return info && info.fallback ? info.fallback : "";
        };
      }
    } catch (_) {}
  }

  function bindGlobalHints() {
    if (!document.getElementById("c7GlobalHintCss")) {
      var st = document.createElement("style");
      st.id = "c7GlobalHintCss";
      st.textContent =
        "#c7GlobalHintPill{position:fixed;inset-inline:12px;inset-block-end:74px;margin-inline:auto;width:fit-content;max-width:min(92vw,440px);z-index:9999;background:#020617;color:#f8fafc;border:1px solid #38bdf8;border-radius:12px;padding:8px 14px;font:700 13px/1.3 system-ui,-apple-system,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(2,6,23,.5);opacity:0;pointer-events:none;transition:opacity .12s ease}" +
        "#c7GlobalHintPill.show{opacity:1}";
      (document.head || document.documentElement).appendChild(st);
    }
    var pill = document.getElementById("c7GlobalHintPill");
    if (!pill) {
      pill = document.createElement("div");
      pill.id = "c7GlobalHintPill";
      pill.setAttribute("role", "status");
      pill.setAttribute("aria-live", "polite");
      (document.body || document.documentElement).appendChild(pill);
    }
    var timer = null;
    function showFromEvent(ev) {
      var node = ev.target && ev.target.closest
        ? ev.target.closest("button, [role='button'], a, input, textarea, select, [data-hub], [data-tab]")
        : null;
      if (!node) return;
      var msg = describeControl(node);
      if (!msg) return;
      pill.textContent = msg;
      pill.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(function () { pill.classList.remove("show"); }, 2400);
    }
    ["pointerdown", "pointerover", "focusin", "click"].forEach(function (evt) {
      document.addEventListener(evt, showFromEvent, true);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      attachZaiHintController();
      bindGlobalHints();
      setTimeout(attachZaiHintController, 250);
    });
  } else {
    attachZaiHintController();
    bindGlobalHints();
    setTimeout(attachZaiHintController, 250);
  }
  /* c7GlobalHint:end */


  /* c7SerifFont:start */
  (function () {
    if (document.getElementById('c7TimesFontCss')) return;
    var st = document.createElement('style');
    st.id = 'c7TimesFontCss';
    st.textContent = 'html,body,button,input,select,textarea,pre{font-family:"Times New Roman",Times,Georgia,serif!important;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility;}';
    (document.head || document.documentElement).appendChild(st);
  })();
  /* c7SerifFont:end */


  /* c7IsoMobileGap:start */
  function normalizeCountry(code) {
    var clean = String(code || "GH").trim().toUpperCase();
    return /^[A-Z]{2}(?:-[A-Z0-9]{1,3})?$/.test(clean) ? clean : "";
  }

  function normalizeE164(rawPhone, defaultDialCode) {
    var dial = String(defaultDialCode || "233").replace(/\D/g, "");
    var s = String(rawPhone || "").trim().replace(/[^\d+]/g, "");
    if (!s) return "";
    if (s.indexOf("00") === 0) s = "+" + s.slice(2);
    if (s.indexOf("+") !== 0) {
      s = s.indexOf("0") === 0 ? "+" + dial + s.slice(1) : "+" + dial + s;
    }
    return /^\+[1-9]\d{6,14}$/.test(s) ? s : "";
  }

  function applyMobileIsoGuards() {
    if (!document.getElementById("c7IsoMobileCss")) {
      var st = document.createElement("style");
      st.id = "c7IsoMobileCss";
      st.textContent =
        "button,a,input,select,textarea,[tabindex]{scroll-margin-block:96px}" +
        "@media (prefers-reduced-motion:reduce){#c7ScnFxCanvas{display:none!important}*{transition-duration:.01ms!important;animation-duration:.01ms!important}}";
      (document.head || document.documentElement).appendChild(st);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyMobileIsoGuards);
  } else {
    applyMobileIsoGuards();
  }
  /* c7IsoMobileGap:end */


  /* c7IsoCodataSnap:start */
  function isoCodataSnapshot(opts) {
    var o = opts || {};
    var lang = (document.documentElement.lang || "en").toLowerCase();
    var dir = document.documentElement.dir || "ltr";
    var region = typeof normalizeCountry === "function" ? normalizeCountry(o.region || "GH") : "GH";
    var phone = typeof normalizeE164 === "function" ? normalizeE164(o.phone || "0240000000", o.dial || "233") : "+233240000000";
    var utc = typeof isoTimestamp === "function" ? isoTimestamp() : new Date().toISOString();
    var amount = typeof formatCurrency === "function"
      ? formatCurrency(o.amount != null ? o.amount : 100, o.currency || "GHS", lang || "en-GH")
      : "GHS 100.00";
    return Object.freeze({
      encoding: "UTF-8",
      lang: lang,
      dir: dir,
      region: region,
      e164: phone,
      utc: utc,
      currency: amount,
      codata: CODATA_2022
    });
  }
  /* c7IsoCodataSnap:end */


  /* c7DualWire:start */
  var DUAL_QUEUE_KEY = "c7_dual_wire_backup_v1";
  var dualChan = typeof BroadcastChannel === "function" ? new BroadcastChannel("c7_dual_wire") : null;

  function readDualQueue() {
    try {
      var arr = JSON.parse(localStorage.getItem(DUAL_QUEUE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function writeDualQueue(arr) {
    try { localStorage.setItem(DUAL_QUEUE_KEY, JSON.stringify(arr.slice(-200))); } catch (_) {}
  }

  function dispatchDual(channel, payload, primaryFn, secondaryFn) {
    var env = {
      id: "dw-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      channel: String(channel || "pulse"),
      at: typeof isoTimestamp === "function" ? isoTimestamp() : new Date().toISOString(),
      payload: payload || {}
    };
    var primaryOk = false;
    var secondaryOk = false;

    try {
      if (typeof primaryFn === "function") {
        primaryFn(env);
        primaryOk = true;
      }
    } catch (_) {}

    try {
      if (typeof secondaryFn === "function") {
        secondaryFn(env);
        secondaryOk = true;
      }
    } catch (_) {}

    try {
      if (dualChan) dualChan.postMessage(env);
    } catch (_) {}

    var q = readDualQueue();
    if (!primaryOk || !secondaryOk || !navigator.onLine) {
      q.push(env);
      writeDualQueue(q);
    }
    return { id: env.id, primaryOk: primaryOk, secondaryOk: secondaryOk, queued: q.length };
  }

  function replayDualQueue(handler) {
    var q = readDualQueue();
    if (!q.length || !navigator.onLine) return 0;
    var remaining = [];
    var sent = 0;
    q.forEach(function (env) {
      try {
        if (typeof handler === "function") handler(env);
        sent += 1;
      } catch (_) {
        remaining.push(env);
      }
    });
    writeDualQueue(remaining);
    return sent;
  }
  /* c7DualWire:end */


  /* c7CamFreeStream:start */
  function planCallBudget(opts) {
    var o = opts || {};
    var distKm = Number(o.distKm) > 0 ? Number(o.distKm) : 400;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
    var defaultBw = conn && typeof conn.downlink === "number" ? Math.max(80e3, conn.downlink * 250e3) : 500e3;
    var bwHz = Number(o.bwHz) > 0 ? Number(o.bwHz) : defaultBw;
    var snrDb = typeof o.snrDb === "number" ? o.snrDb : 8;
    var tempK = Number(o.tempK) > 0 ? Number(o.tempK) : 300;
    var rttFloorMs = (2 * distKm * 1000 / CODATA_2022.c) * 1000;
    var noiseW = CODATA_2022.k_B * tempK * bwHz;
    var capKbps = (bwHz * Math.log2(1 + Math.pow(10, snrDb / 10))) / 1000;
    var videoOk = capKbps >= 350;
    return Object.freeze({
      mode: videoOk ? "CANVAS_VIDEO" : "AUDIO_ONLY",
      fps: videoOk ? (capKbps >= 1000 ? 15 : 10) : 0,
      rttFloorMs: Number(rttFloorMs.toFixed(2)),
      noiseW: noiseW,
      capKbps: Math.round(capKbps),
      iceTimeoutMs: Math.max(1500, Math.round(rttFloorMs * 80))
    });
  }

  function createCameraFreeStream(opts) {
    var o = opts || {};
    var budget = planCallBudget(o);
    var cv = document.createElement("canvas");
    cv.width = 320;
    cv.height = 240;
    var ctx = cv.getContext("2d");
    var label = String(o.label || screenId());
    var timer = null;

    function drawFrame() {
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, cv.width, cv.height);
      if (o.mediaEl && (o.mediaEl.readyState >= 2 || o.mediaEl.complete)) {
        try { ctx.drawImage(o.mediaEl, 0, 0, cv.width, cv.height); } catch (_) {}
      }
      ctx.fillStyle = "#f8fafc";
      ctx.font = 'bold 16px "Times New Roman", serif';
      ctx.fillText(label, 14, 30);
      ctx.fillStyle = "#94a3b8";
      ctx.font = '12px "Times New Roman", serif';
      ctx.fillText(typeof isoTimestamp === "function" ? isoTimestamp() : new Date().toISOString(), 14, 212);
      ctx.fillText(budget.mode + " | " + budget.capKbps + " kbps", 14, 228);
    }

    drawFrame();
    if (budget.fps > 0) {
      timer = setInterval(drawFrame, Math.round(1000 / budget.fps));
    }
    var stream = typeof cv.captureStream === "function" ? cv.captureStream(budget.fps || 1) : null;
    return Object.freeze({
      budget: budget,
      canvas: cv,
      stream: stream,
      stop: function () {
        if (timer) clearInterval(timer);
        if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      }
    });
  }
  /* c7CamFreeStream:end */


  /* c7UniversalPhysicsCam:start */
  async function openPhysicsCamera(opts) {
    var o = opts || {};
    var budget = planCallBudget(o);
    var facing = o.facing === "environment" ? "environment" : "user";
    var width = budget.capKbps >= 1000 ? 640 : 320;
    var height = budget.capKbps >= 1000 ? 480 : 240;

    if (o.useHardware && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function") {
      try {
        var constraints = budget.mode === "AUDIO_ONLY"
          ? { audio: true, video: false }
          : {
              audio: true,
              video: {
                facingMode: facing,
                width: { ideal: width },
                height: { ideal: height },
                frameRate: { ideal: budget.fps, max: budget.fps }
              }
            };
        var hwStream = await navigator.mediaDevices.getUserMedia(constraints);
        return Object.freeze({
          source: budget.mode === "AUDIO_ONLY" ? "hardware-audio" : "hardware-camera",
          budget: budget,
          stream: hwStream,
          stop: function () {
            hwStream.getTracks().forEach(function (t) { t.stop(); });
          }
        });
      } catch (_) {}
    }

    var fallback = createCameraFreeStream(o);
    return Object.freeze({
      source: "canvas-fallback",
      budget: fallback.budget,
      canvas: fallback.canvas,
      stream: fallback.stream,
      stop: fallback.stop
    });
  }
  /* c7UniversalPhysicsCam:end */


  /* c7VoiceWave:start */
  function planVoiceWave(opts) {
    var o = opts || {};
    var freqHz = Number(o.freqHz) > 0 ? Number(o.freqHz) : 900e6;
    var distM = Number(o.distM) > 0 ? Number(o.distM) : 1200;
    var txDbm = typeof o.txDbm === "number" ? o.txDbm : 23;
    var envDbPerKm = typeof o.envDbPerKm === "number" ? o.envDbPerKm : 8;
    var wallLossDb = typeof o.wallLossDb === "number" ? o.wallLossDb : 12;
    var bwHz = Number(o.bwHz) > 0 ? Number(o.bwHz) : 180e3;
    var noiseFigDb = typeof o.noiseFigDb === "number" ? o.noiseFigDb : 7;
    var tempK = Number(o.tempK) > 0 ? Number(o.tempK) : 300;

    var wavelengthM = CODATA_2022.c / freqHz;
    var fsplDb = 20 * Math.log10((4 * Math.PI * distM) / wavelengthM);
    var totalLossDb = fsplDb + (envDbPerKm * (distM / 1000)) + wallLossDb;
    var rxDbm = txDbm - totalLossDb;
    var noiseW = CODATA_2022.k_B * tempK * bwHz;
    var noiseDbm = 10 * Math.log10(noiseW) + 30 + noiseFigDb;
    var snrDb = rxDbm - noiseDbm;

    var profile = snrDb >= 14
      ? { tier: "CLEAR_VOICE", opusKbps: 24, ptimeMs: 20, fec: false }
      : snrDb >= 5
        ? { tier: "ATTEN_GUARD", opusKbps: 12, ptimeMs: 40, fec: true }
        : { tier: "DEEP_COVERAGE", opusKbps: 6, ptimeMs: 60, fec: true };

    return Object.freeze({
      wavelengthM: Number(wavelengthM.toFixed(4)),
      fsplDb: Number(fsplDb.toFixed(2)),
      totalLossDb: Number(totalLossDb.toFixed(2)),
      rxDbm: Number(rxDbm.toFixed(2)),
      noiseDbm: Number(noiseDbm.toFixed(2)),
      snrDb: Number(snrDb.toFixed(2)),
      tier: profile.tier,
      opusKbps: profile.opusKbps,
      ptimeMs: profile.ptimeMs,
      fec: profile.fec,
      rttFloorMs: Number((((2 * distM) / CODATA_2022.c) * 1000).toFixed(3))
    });
  }
  /* c7VoiceWave:end */


  /* c7RelayHop:start */
  var RELAY_KEY = "c7_relay_hop_queue_v1";

  function queueRelayPacket(packet) {
    var p = packet || {};
    var wave = typeof planVoiceWave === "function" ? planVoiceWave(p.waveOpts || {}) : null;
    var env = {
      id: "rh-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      to: String(p.to || "broadcast"),
      hops: Math.max(0, Number(p.hops) || 0),
      maxHops: Math.max(1, Number(p.maxHops) || 6),
      at: typeof isoTimestamp === "function" ? isoTimestamp() : new Date().toISOString(),
      tier: wave ? wave.tier : "DEEP_COVERAGE",
      opusKbps: wave ? wave.opusKbps : 6,
      payload: p.payload || ""
    };
    var list = [];
    try { list = JSON.parse(localStorage.getItem(RELAY_KEY) || "[]"); } catch (_) {}
    if (!Array.isArray(list)) list = [];
    list.push(env);
    try { localStorage.setItem(RELAY_KEY, JSON.stringify(list.slice(-100))); } catch (_) {}
    return env;
  }

  function forwardRelayQueue(sendFn) {
    if (!navigator.onLine || typeof sendFn !== "function") return 0;
    var list = [];
    try { list = JSON.parse(localStorage.getItem(RELAY_KEY) || "[]"); } catch (_) {}
    if (!Array.isArray(list) || !list.length) return 0;
    var keep = [];
    var sent = 0;
    list.forEach(function (env) {
      if (env.hops >= env.maxHops) return;
      try {
        sendFn(Object.assign({}, env, { hops: env.hops + 1 }));
        sent += 1;
      } catch (_) {
        keep.push(env);
      }
    });
    try { localStorage.setItem(RELAY_KEY, JSON.stringify(keep)); } catch (_) {}
    return sent;
  }
  /* c7RelayHop:end */


  /* c7TransportPaths:start */
  var TRANSPORT_PATHS = Object.freeze({
    subsea_fiber: Object.freeze({ label: "Accra -> London subsea fiber", oneWayM: 5100e3, index: 1.468, freqHz: 193.4e12, distM: 5100e3 }),
    leo_550: Object.freeze({ label: "LEO sat up+down (550 km)", oneWayM: 2 * 550e3, index: 1, freqHz: 1.5e9, distM: 550e3 }),
    meo_8000: Object.freeze({ label: "MEO sat up+down (8,000 km)", oneWayM: 2 * 8000e3, index: 1, freqHz: 12e9, distM: 8000e3 }),
    geo_35786: Object.freeze({ label: "GEO sat up+down (35,786 km)", oneWayM: 2 * 35786e3, index: 1, freqHz: 12e9, distM: 35786e3 })
  });

  function planTransportPath(kind) {
    var spec = TRANSPORT_PATHS[kind] || TRANSPORT_PATHS.subsea_fiber;
    var speed = CODATA_2022.c / spec.index;
    var oneWayMs = (spec.oneWayM / speed) * 1000;
    var rttMs = oneWayMs * 2;
    var iceTimeoutMs = Math.max(1500, Math.round(rttMs * 12));
    var wave = spec.index === 1 && typeof planVoiceWave === "function"
      ? planVoiceWave({ freqHz: spec.freqHz, distM: spec.distM, wallLossDb: 0, envDbPerKm: 0 })
      : null;
    if (window.SAT_FEED_BRIDGE && typeof modules === "object") {
      modules.satBridge = window.SAT_FEED_BRIDGE;
    }
    return Object.freeze({
      path: kind in TRANSPORT_PATHS ? kind : "subsea_fiber",
      label: spec.label,
      oneWayMs: Number(oneWayMs.toFixed(2)),
      rttMs: Number(rttMs.toFixed(2)),
      iceTimeoutMs: iceTimeoutMs,
      fsplDb: wave ? wave.fsplDb : 0
    });
  }
  /* c7TransportPaths:end */

  window.CORE7_ENGINE = Object.freeze({
    TRANSPORT_PATHS: TRANSPORT_PATHS,
    planTransportPath: planTransportPath,
    queueRelayPacket: queueRelayPacket,
    forwardRelayQueue: forwardRelayQueue,
    planVoiceWave: planVoiceWave,
    openPhysicsCamera: openPhysicsCamera,
    planCallBudget: planCallBudget,
    createCameraFreeStream: createCameraFreeStream,
    dispatchDual: dispatchDual,
    replayDualQueue: replayDualQueue,
    isoCodataSnapshot: isoCodataSnapshot,
    normalizeCountry: normalizeCountry,
    normalizeE164: normalizeE164,
    applyMobileIsoGuards: applyMobileIsoGuards,
    describeControl: describeControl,
    bindGlobalHints: bindGlobalHints,
    LANG_CATALOG: LANG_CATALOG,
    rebuildLanguageSelect: rebuildLanguageSelect,
    rebuildAllLanguageSelects: rebuildAllLanguageSelects,
    LANG_CATALOG: LANG_CATALOG,
    rebuildLanguageSelect: rebuildLanguageSelect,
    rebuildAllLanguageSelects: rebuildAllLanguageSelects,
    LANG_CATALOG: LANG_CATALOG,
    rebuildLanguageSelect: rebuildLanguageSelect,
    rebuildAllLanguageSelects: rebuildAllLanguageSelects,
    modules: modules,
    syncModules: syncModules,
    unifyAll: unifyAll,
    CODATA_2022: CODATA_2022,
    screenId: screenId,
    enforceInputs: enforceInputs,
    publish: publish,
    applyLocale: applyLocale,
    isoTimestamp: isoTimestamp,
    formatCurrency: formatCurrency,
    status: status
  });
})();
