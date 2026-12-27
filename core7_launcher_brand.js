(function () {
  function injectStyles() {
    var old = document.getElementById("c7LauncherBrandCss");
    if (old) old.remove();
    var st = document.createElement("style");
    st.id = "c7LauncherBrandCss";
    st.textContent =
      ".c7-wrap-fix{flex-wrap:wrap !important;overflow:visible !important;align-items:flex-start !important;align-content:flex-start !important;}" +
      ".c7-compact-card{height:auto !important;min-height:0 !important;max-height:none !important;align-self:start !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;}" +
      "#c7HomepageAccessCard{display:block !important;width:calc(100% - 16px) !important;max-width:680px !important;margin:10px auto !important;padding:14px !important;border-radius:14px;background:linear-gradient(135deg,#071426,#102a4c);border:1px solid #38bdf8;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box !important;float:none !important;clear:both !important;}" +
      "#c7HomepageAccessCard .c7-ha-title{font-size:15px;font-weight:800;color:#f8fafc;margin:0;line-height:1.25;}" +
      "#c7HomepageAccessCard .c7-ha-sub{font-size:11px;color:#94a3b8;margin:2px 0 0;}" +
      "#c7HomepageAccessCard .c7-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px;}" +
      "#c7HomepageAccessCard a,#c7HomepageAccessCard button{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #335584;background:#0d1f3a;color:#f8fafc;font-size:12px;font-weight:700;text-align:center;text-decoration:none;word-break:normal;overflow-wrap:normal;white-space:normal;line-height:1.2;cursor:pointer;}" +
      "#c7HomepageAccessCard .c7-main{background:#10b981;color:#032117;border-color:#10b981;}" +
      "#c7MoreScreens{display:none;margin-top:8px;}";
    document.head.appendChild(st);
  }

  function mountAccessCard() {
    var existing = document.getElementById("c7HomepageAccessCard");
    if (existing) existing.remove();

    var card = document.createElement("section");
    card.id = "c7HomepageAccessCard";
    card.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">' +
      '<img src="./assets/zormelocore7_os_logo.jpg" alt="ZorMeLoCoRe7.OS" ' +
      'style="width:44px;height:44px;border-radius:10px;object-fit:cover;border:1px solid #f59e0b;flex-shrink:0;" />' +
      '<div>' +
      '<div class="c7-ha-title">ZorMeLoCoRe7.OS — Homepage Access</div>' +
      '<div class="c7-ha-sub">Accra, Ghana • Direct launcher entry</div>' +
      '</div></div>' +
      '<div class="c7-home-grid">' +
      '<a class="c7-main" href="./index.html">Open Homepage</a>' +
      '<a href="./screens/zai.html">ZAi Universal</a>' +
      '<a href="./screens/zums.html">ZUMS Assay</a>' +
      '<a href="./screens/monetize.html">MoMo / Pro</a>' +
      '<a href="./screens/studio.html">Z_M Studio</a>' +
      '<a href="./screens/tvradio.html">TV &amp; Radio</a>' +
      "</div>" +
      '<button id="c7ToggleMore" type="button" style="margin-top:8px;">All Screens (19)</button>' +
      '<div id="c7MoreScreens" class="c7-home-grid"><a href="./screens/control.html">Control</a><a href="./screens/culture.html">Culture</a><a href="./screens/direct.html">Direct</a><a href="./screens/lens.html">Lens</a><a href="./screens/pulse.html">Pulse</a><a href="./screens/scanner.html">Scanner</a><a href="./screens/search.html">Search</a><a href="./screens/softwords.html">Softwords</a><a href="./screens/streamtalk.html">Streamtalk</a><a href="./screens/talk.html">Talk</a><a href="./screens/telenographer.html">Telenographer</a><a href="./screens/telereader.html">Telereader</a><a href="./screens/tube.html">Tube</a><a href="./screens/world.html">World</a></div>';

    var topAnchor = Array.from(document.body.children).find(function (el) {
      return (el.innerText || "").indexOf("Sovereign Cloud") >= 0;
    });
    if (topAnchor) {
      document.body.insertBefore(card, topAnchor);
    } else {
      document.body.insertBefore(card, document.body.firstChild);
    }

    card.querySelector("#c7ToggleMore").addEventListener("click", function () {
      var box = card.querySelector("#c7MoreScreens");
      box.style.display = box.style.display === "grid" ? "none" : "grid";
    });
  }

  function fixStretchedCards() {
    document.querySelectorAll("button").forEach(function (btn) {
      var t = (btn.innerText || "").trim();
      if (t.indexOf("Sign Out") >= 0 && btn.parentElement) {
        btn.parentElement.classList.add("c7-wrap-fix");
      }
    });

    document.querySelectorAll("div, section").forEach(function (el) {
      if (el === document.body || el === document.documentElement || el.id === "c7HomepageAccessCard") return;
      var t = (el.innerText || "").trim();
      var isTargetCard =
        (t.indexOf("Sovereign Cloud") >= 0 && t.length < 220) ||
        (t.indexOf("Universal Mass Spectrometer") >= 0 && t.length < 260) ||
        (t.indexOf("24 Pillars") >= 0 && t.length < 160);
      if (isTargetCard) {
        el.classList.add("c7-compact-card");
        if (el.parentElement && el.parentElement !== document.body) {
          el.parentElement.classList.add("c7-wrap-fix");
        }
      }
    });
  }

  function init() {
    injectStyles();
    mountAccessCard();
    fixStretchedCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  setTimeout(init, 600);
})();

/* c7-iso-global-panel-v2 */
(function () {
  var ALPHA2 = (
    "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ " +
    "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
    "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP " +
    "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ " +
    "NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW " +
    "SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ " +
    "UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW"
  ).split(" ");

  var CURRENCY_BY_COUNTRY = {
    GH: "GHS", NG: "NGN", KE: "KES", ZA: "ZAR", EG: "EGP", MA: "MAD",
    US: "USD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS",
    GB: "GBP", DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", IE: "EUR", PT: "EUR",
    CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN",
    AE: "AED", SA: "SAR", IN: "INR", CN: "CNY", JP: "JPY", KR: "KRW", SG: "SGD", AU: "AUD", NZ: "NZD"
  };

  var CODATA = [
    ["c", "299 792 458 m s^-1"],
    ["h", "6.626 070 15e-34 J Hz^-1"],
    ["e", "1.602 176 634e-19 C"],
    ["k", "1.380 649e-23 J K^-1"],
    ["NA", "6.022 140 76e23 mol^-1"],
    ["dvCs", "9 192 631 770 Hz"],
    ["Kcd", "683 lm W^-1"]
  ];

  function detectCountry() {
    try {
      var saved = localStorage.getItem("c7_iso_country");
      if (saved && ALPHA2.indexOf(saved) >= 0) return saved;
      var parts = String(navigator.language || "en-GH").split("-");
      if (parts.length > 1) {
        var cc = parts[1].toUpperCase();
        if (ALPHA2.indexOf(cc) >= 0) return cc;
      }
    } catch (e) {}
    return "GH";
  }

  function attachGlobalIso() {
    var card = document.getElementById("c7HomepageAccessCard");
    if (!card || document.getElementById("c7IsoCodataBox")) return;

    var regionNames = null;
    try {
      if (typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
        regionNames = new Intl.DisplayNames([navigator.language || "en"], { type: "region" });
      }
    } catch (e) {}

    var current = detectCountry();
    var opts = ALPHA2.map(function (cc) {
      var label = cc;
      try {
        if (regionNames) label = cc + " — " + (regionNames.of(cc) || cc);
      } catch (e) {}
      return '<option value="' + cc + '"' + (cc === current ? " selected" : "") + ">" + label + "</option>";
    }).join("");

    var lang = String(navigator.language || "en").slice(0, 8);
    var tz = "UTC";
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch (e) {}

    var rows = CODATA.map(function (c) {
      return '<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px solid #0f223d;">' +
        '<span style="color:#38bdf8;font-weight:700;">' + c[0] + "</span>" +
        "<span>" + c[1] + "</span></div>";
    }).join("");

    var box = document.createElement("div");
    box.id = "c7IsoCodataBox";
    box.style.cssText =
      "margin-top:10px;padding:10px;border-radius:10px;background:#071120;" +
      "border:1px solid #1e3a5f;font-family:ui-monospace,monospace;color:#cbd5e1;font-size:11px;box-sizing:border-box;";
    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">' +
      '<strong id="c7IsoSummary" style="color:#34d399;"></strong>' +
      '<select id="c7IsoCountry" aria-label="ISO 3166-1 country" style="max-width:100%;background:#0d1f3a;color:#f8fafc;border:1px solid #335584;border-radius:6px;padding:4px 6px;font-size:11px;">' +
      opts + "</select></div>" +
      '<div id="c7IsoClock" style="color:#94a3b8;font-size:10px;margin-bottom:6px;"></div>' +
      '<div style="color:#94a3b8;font-size:10px;margin-bottom:3px;">CODATA 2022 SI DEFINING CONSTANTS</div>' +
      rows;

    card.appendChild(box);

    var sel = box.querySelector("#c7IsoCountry");
    var sum = box.querySelector("#c7IsoSummary");
    var clk = box.querySelector("#c7IsoClock");

    function updateMeta() {
      var cc = sel.value || "GH";
      var cur = CURRENCY_BY_COUNTRY[cc] || "USD";
      sum.textContent = "ISO 3166-1: " + cc + " • " + cur + " • " + lang;
      try { localStorage.setItem("c7_iso_country", cc); } catch (e) {}
    }

    function updateClock() {
      clk.textContent = "ISO 8601: " + new Date().toISOString().slice(0, 19) + "Z • " + tz;
    }

    sel.addEventListener("change", updateMeta);
    updateMeta();
    updateClock();
    setInterval(updateClock, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(attachGlobalIso, 150); });
  } else {
    setTimeout(attachGlobalIso, 150);
  }
  setTimeout(attachGlobalIso, 800);
})();

/* c7-i18n-switcher-v1 */
(function () {
  var LANGS = [
    ["en", "English", "ltr"],
    ["fr", "Français", "ltr"],
    ["es", "Español", "ltr"],
    ["pt", "Português", "ltr"],
    ["ar", "العربية", "rtl"],
    ["sw", "Kiswahili", "ltr"],
    ["ha", "Hausa", "ltr"],
    ["ak", "Akan (Twi)", "ltr"],
    ["de", "Deutsch", "ltr"],
    ["it", "Italiano", "ltr"],
    ["ru", "Русский", "ltr"],
    ["tr", "Türkçe", "ltr"],
    ["hi", "हिन्दी", "ltr"],
    ["zh", "中文", "ltr"],
    ["ja", "日本語", "ltr"],
    ["ko", "한국어", "ltr"]
  ];

  var COPY = {
    en: { sub: "Global Community • Direct launcher entry", home: "Open Homepage", zai: "ZAi Universal", zums: "ZUMS Assay", momo: "MoMo / Pro", studio: "Z_M Studio", tv: "TV & Radio", all: "All Screens", codata: "CODATA 2022 SI DEFINING CONSTANTS" },
    fr: { sub: "Communauté mondiale • Accès direct", home: "Accueil", zai: "ZAi Universel", zums: "Analyse ZUMS", momo: "MoMo / Pro", studio: "Studio Z_M", tv: "TV et Radio", all: "Tous les écrans", codata: "CONSTANTES SI CODATA 2022" },
    es: { sub: "Comunidad global • Acceso directo", home: "Inicio", zai: "ZAi Universal", zums: "Ensayo ZUMS", momo: "MoMo / Pro", studio: "Estudio Z_M", tv: "TV y Radio", all: "Todas las pantallas", codata: "CONSTANTES SI CODATA 2022" },
    pt: { sub: "Comunidade global • Acesso direto", home: "Início", zai: "ZAi Universal", zums: "Ensaio ZUMS", momo: "MoMo / Pro", studio: "Estúdio Z_M", tv: "TV e Rádio", all: "Todas as telas", codata: "CONSTANTES SI CODATA 2022" },
    ar: { sub: "المجتمع العالمي • وصول مباشر", home: "الصفحة الرئيسية", zai: "ZAi الشامل", zums: "تحليل ZUMS", momo: "الدفع / Pro", studio: "استوديو Z_M", tv: "التلفاز والراديو", all: "جميع الشاشات", codata: "ثوابت النظام الدولي CODATA 2022" },
    sw: { sub: "Jumuiya ya Kimataifa • Ufikiaji wa moja kwa moja", home: "Ukurasa Mkuu", zai: "ZAi ya Kimataifa", zums: "Uchambuzi ZUMS", momo: "MoMo / Pro", studio: "Studio Z_M", tv: "TV na Redio", all: "Skrini Zote", codata: "THABITI ZA SI CODATA 2022" },
    ha: { sub: "Al'ummar Duniya • Shiga kai tsaye", home: "Babban Shafi", zai: "ZAi na Duniya", zums: "Gwajin ZUMS", momo: "MoMo / Pro", studio: "Sitidiyo Z_M", tv: "TV da Rediyo", all: "Duk Alluna", codata: "MA'AUNAN SI CODATA 2022" },
    ak: { sub: "Wiase Nyinaa • Kwan tee", home: "Fie Kratafa", zai: "ZAi Wiase", zums: "ZUMS Nhwehwɛmu", momo: "MoMo / Pro", studio: "Z_M Studio", tv: "TV ne Radio", all: "Akratafa Nyinaa", codata: "CODATA 2022 SI NHYEHYƐE" },
    de: { sub: "Globale Gemeinschaft • Direkter Start", home: "Startseite", zai: "ZAi Universal", zums: "ZUMS Analyse", momo: "MoMo / Pro", studio: "Z_M Studio", tv: "TV & Radio", all: "Alle Ansichten", codata: "CODATA 2022 SI-KONSTANTEN" },
    it: { sub: "Comunità globale • Accesso diretto", home: "Pagina iniziale", zai: "ZAi Universale", zums: "Analisi ZUMS", momo: "MoMo / Pro", studio: "Studio Z_M", tv: "TV e Radio", all: "Tutte le schermate", codata: "COSTANTI SI CODATA 2022" },
    ru: { sub: "Мировое сообщество • Прямой запуск", home: "Главная", zai: "ZAi Универсал", zums: "Анализ ZUMS", momo: "MoMo / Pro", studio: "Студия Z_M", tv: "ТВ и Радио", all: "Все экраны", codata: "КОНСТАНТЫ СИ CODATA 2022" },
    tr: { sub: "Küresel Topluluk • Doğrudan erişim", home: "Ana Sayfa", zai: "ZAi Evrensel", zums: "ZUMS Analiz", momo: "MoMo / Pro", studio: "Z_M Stüdyo", tv: "TV ve Radyo", all: "Tüm Ekranlar", codata: "CODATA 2022 SI SABİTLERİ" },
    hi: { sub: "वैश्विक समुदाय • सीधा प्रवेश", home: "मुख्य पृष्ठ", zai: "ZAi यूनिवर्सल", zums: "ZUMS विश्लेषण", momo: "MoMo / Pro", studio: "Z_M स्टूडियो", tv: "टीवी और रेडियो", all: "सभी स्क्रीन", codata: "CODATA 2022 SI स्थिरांक" },
    zh: { sub: "全球社区 • 快速入口", home: "打开主页", zai: "ZAi 通用版", zums: "ZUMS 检测", momo: "MoMo / Pro", studio: "Z_M 工作室", tv: "电视与广播", all: "全部界面", codata: "CODATA 2022 SI 基本常数" },
    ja: { sub: "グローバルコミュニティ • 直接アクセス", home: "ホームを開く", zai: "ZAi ユニバーサル", zums: "ZUMS 分析", momo: "MoMo / Pro", studio: "Z_M スタジオ", tv: "TV・ラジオ", all: "全画面", codata: "CODATA 2022 SI 定義定数" },
    ko: { sub: "글로벌 커뮤니티 • 바로가기", home: "홈 열기", zai: "ZAi 유니버설", zums: "ZUMS 분석", momo: "MoMo / Pro", studio: "Z_M 스튜디오", tv: "TV 및 라디오", all: "전체 화면", codata: "CODATA 2022 SI 정의 상수" }
  };

  function detectLang() {
    try {
      var saved = localStorage.getItem("c7_iso_lang");
      if (saved && COPY[saved]) return saved;
      var nav = String(navigator.language || "en").split("-")[0].toLowerCase();
      if (COPY[nav]) return nav;
    } catch (e) {}
    return "en";
  }

  function applyLang(code) {
    var lang = COPY[code] ? code : "en";
    var meta = LANGS.find(function (l) { return l[0] === lang; }) || LANGS[0];
    var pack = COPY[lang];
    document.documentElement.lang = lang;

    var card = document.getElementById("c7HomepageAccessCard");
    if (!card) return;
    card.setAttribute("dir", meta[2]);

    var sub = card.querySelector(".c7-ha-sub");
    if (sub) sub.textContent = pack.sub;

    var linkMap = {
      "./index.html": pack.home,
      "./screens/zai.html": pack.zai,
      "./screens/zums.html": pack.zums,
      "./screens/monetize.html": pack.momo,
      "./screens/studio.html": pack.studio,
      "./screens/tvradio.html": pack.tv
    };
    card.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (linkMap[h]) a.textContent = linkMap[h];
    });

    var moreBtn = card.querySelector("#c7ToggleMore");
    if (moreBtn) {
      var countMatch = moreBtn.textContent.match(/\(\d+\)/);
      moreBtn.textContent = pack.all + (countMatch ? " " + countMatch[0] : "");
    }

    var countrySel = document.getElementById("c7IsoCountry");
    if (countrySel && typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
      try {
        var dn = new Intl.DisplayNames([lang], { type: "region" });
        Array.from(countrySel.options).forEach(function (opt) {
          opt.textContent = opt.value + " — " + (dn.of(opt.value) || opt.value);
        });
      } catch (e) {}
    }

    var sum = document.getElementById("c7IsoSummary");
    if (sum && countrySel) {
      sum.textContent = sum.textContent.replace(/•\s*[^•]+$/, "• " + lang);
    }

    var box = document.getElementById("c7IsoCodataBox");
    if (box) {
      Array.from(box.querySelectorAll("div")).forEach(function (d) {
        if (d.children.length === 0 && d.textContent.indexOf("CODATA 2022") >= 0) {
          d.textContent = pack.codata;
        }
      });
    }

    try { localStorage.setItem("c7_iso_lang", lang); } catch (e) {}
  }

  function mountLangSelector() {
    var box = document.getElementById("c7IsoCodataBox");
    if (!box || document.getElementById("c7IsoLang")) return;
    var current = detectLang();
    var sel = document.createElement("select");
    sel.id = "c7IsoLang";
    sel.setAttribute("aria-label", "ISO 639-1 language");
    sel.style.cssText =
      "width:100%;margin-bottom:6px;background:#0d1f3a;color:#f8fafc;" +
      "border:1px solid #335584;border-radius:6px;padding:4px 6px;font-size:11px;";
    sel.innerHTML = LANGS.map(function (l) {
      return '<option value="' + l[0] + '"' + (l[0] === current ? " selected" : "") + ">" +
        l[0].toUpperCase() + " — " + l[1] + "</option>";
    }).join("");
    box.insertBefore(sel, box.firstChild);
    sel.addEventListener("change", function () { applyLang(sel.value); });
    applyLang(current);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mountLangSelector, 250); });
  } else {
    setTimeout(mountLangSelector, 250);
  }
  setTimeout(mountLangSelector, 950);
})();

/* c7-fx-autoconvert-v1 */
(function () {
  var CACHE_KEY = "c7_fx_ghs_rates_v1";
  var FX_URL = "https://" + "open.er-api.com" + "/v6/latest/GHS";
  var ATTR_URL = "https://" + "www.exchangerate-api.com";
  var CC_TO_CUR = {
    GH: "GHS", NG: "NGN", KE: "KES", ZA: "ZAR", EG: "EGP", MA: "MAD",
    UG: "UGX", TZ: "TZS", RW: "RWF", CI: "XOF", SN: "XOF", CM: "XAF",
    US: "USD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS",
    GB: "GBP", DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", IE: "EUR", PT: "EUR",
    CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", TR: "TRY", RU: "RUB",
    AE: "AED", SA: "SAR", IN: "INR", CN: "CNY", JP: "JPY", KR: "KRW", SG: "SGD", AU: "AUD", NZ: "NZD"
  };

  function readCachedRates() {
    try {
      var parsed = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
      if (parsed && parsed.rates && typeof parsed.rates === "object") return parsed;
    } catch (e) {}
    return null;
  }

  async function loadRates() {
    var cached = readCachedRates();
    if (cached && Date.now() - (cached.ts || 0) < 21600000) return cached.rates;
    try {
      var res = await fetch(FX_URL);
      if (res && res.ok) {
        var data = await res.json();
        if (data && data.result === "success" && data.rates) {
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), rates: data.rates }));
          } catch (e) {}
          return data.rates;
        }
      }
    } catch (e) {}
    return cached ? cached.rates : { GHS: 1 };
  }

  function formatMoney(amount, currency) {
    var lang = document.documentElement.lang || navigator.language || "en";
    try {
      return new Intl.NumberFormat(lang, {
        style: "currency",
        currency: currency,
        maximumFractionDigits: currency === "JPY" || currency === "KRW" ? 0 : 2
      }).format(amount);
    } catch (e) {
      return amount.toFixed(2) + " " + currency;
    }
  }

  async function mountFxConverter() {
    var box = document.getElementById("c7IsoCodataBox");
    if (!box || document.getElementById("c7FxBox")) return;

    var fx = document.createElement("div");
    fx.id = "c7FxBox";
    fx.style.cssText =
      "margin-top:8px;padding-top:8px;border-top:1px solid #1e3a5f;" +
      "display:flex;flex-direction:column;gap:5px;";
    fx.innerHTML =
      '<div style="color:#94a3b8;font-size:10px;">AUTO FX CONVERTER (BASE: GHS)</div>' +
      '<div style="display:flex;gap:6px;align-items:center;">' +
      '<input id="c7FxAmount" type="number" min="0" step="any" value="100" aria-label="Amount in GHS" ' +
      'style="width:92px;background:#0d1f3a;color:#f8fafc;border:1px solid #335584;border-radius:6px;padding:4px 6px;font-size:11px;" />' +
      '<span id="c7FxOut" style="color:#34d399;font-weight:700;font-size:11px;flex:1;">Loading rate...</span>' +
      "</div>" +
      '<a href="' + ATTR_URL + '" target="_blank" rel="noopener noreferrer" ' +
      'style="color:#64748b;font-size:9px;text-decoration:none;">Rates By Exchange Rate API</a>';

    box.appendChild(fx);

    var rates = await loadRates();
    var inp = fx.querySelector("#c7FxAmount");
    var out = fx.querySelector("#c7FxOut");
    var countrySel = document.getElementById("c7IsoCountry");
    var langSel = document.getElementById("c7IsoLang");

    function renderFx() {
      var cc = (countrySel && countrySel.value) || "GH";
      var cur = CC_TO_CUR[cc] || "USD";
      var amt = parseFloat(inp.value);
      if (!isFinite(amt) || amt < 0) amt = 0;
      var rate = typeof rates[cur] === "number" ? rates[cur] : (rates.USD || 1);
      var targetCur = typeof rates[cur] === "number" ? cur : "USD";
      out.textContent = formatMoney(amt * rate, targetCur) + " (1 GHS = " + rate.toFixed(4) + " " + targetCur + ")";
    }

    inp.addEventListener("input", renderFx);
    if (countrySel) countrySel.addEventListener("change", renderFx);
    if (langSel) langSel.addEventListener("change", renderFx);
    renderFx();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mountFxConverter, 350); });
  } else {
    setTimeout(mountFxConverter, 350);
  }
  setTimeout(mountFxConverter, 1100);
})();

/* c7-auth-row-fix */
(function () {
  function fixAuthOverflow() {
    if (!document.getElementById("c7AuthOverflowCss")) {
      var st = document.createElement("style");
      st.id = "c7AuthOverflowCss";
      st.textContent =
        ".c7-auth-parent{display:flex !important;flex-wrap:wrap !important;gap:6px !important;max-width:100% !important;min-width:0 !important;overflow:visible !important;box-sizing:border-box !important;}" +
        ".c7-auth-btn{flex:1 1 auto !important;min-width:0 !important;max-width:100% !important;padding:8px 10px !important;font-size:12px !important;white-space:nowrap !important;box-sizing:border-box !important;}";
      document.head.appendChild(st);
    }
    document.querySelectorAll("button").forEach(function (btn) {
      var t = (btn.innerText || "").trim();
      if (t.indexOf("Sign In") >= 0 || t.indexOf("Sign Out") >= 0 || t.indexOf("Vault") >= 0) {
        btn.classList.add("c7-auth-btn");
        if (btn.parentElement) {
          btn.parentElement.classList.add("c7-auth-parent");
          if (btn.parentElement.parentElement && btn.parentElement.parentElement !== document.body) {
            btn.parentElement.parentElement.classList.add("c7-auth-parent");
          }
        }
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fixAuthOverflow);
  } else {
    fixAuthOverflow();
  }
  setTimeout(fixAuthOverflow, 500);
  setTimeout(fixAuthOverflow, 1400);
})();

/* c7-repackage-home-v1 */
(function () {
  function injectRepackCss() {
    var prev = document.getElementById("c7RepackHomeCss");
    if (prev) prev.remove();
    var st = document.createElement("style");
    st.id = "c7RepackHomeCss";
    st.textContent =
      "html,body{width:100% !important;max-width:100vw !important;overflow-x:hidden !important;margin:0 !important;padding:0 !important;box-sizing:border-box !important;}" +
      "*,*::before,*::after{box-sizing:border-box !important;}" +
      "body > div,body > section,body > main,body > header{max-width:100% !important;min-width:0 !important;}" +
      ".c7-repack-stack{display:flex !important;flex-direction:column !important;align-items:stretch !important;gap:10px !important;width:calc(100% - 16px) !important;max-width:680px !important;margin:8px auto !important;padding:12px !important;overflow:hidden !important;}" +
      ".c7-repack-auth-grid{display:grid !important;grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:6px !important;width:100% !important;margin:0 !important;padding:0 !important;}" +
      ".c7-repack-auth-grid button{width:100% !important;min-width:0 !important;padding:9px 4px !important;font-size:11px !important;font-weight:700 !important;white-space:normal !important;line-height:1.2 !important;margin:0 !important;}" +
      ".c7-repack-card{width:calc(100% - 16px) !important;max-width:680px !important;margin:8px auto !important;padding:12px !important;height:auto !important;min-height:0 !important;max-height:none !important;overflow:hidden !important;word-break:break-word !important;}";
    document.head.appendChild(st);
  }

  function repackLauncher() {
    injectRepackCss();

    var signInBtn = null;
    var signOutBtn = null;
    var vaultBtn = null;
    document.querySelectorAll("button").forEach(function (b) {
      var t = (b.innerText || "").trim();
      if (!signInBtn && t.indexOf("Sign In") >= 0) signInBtn = b;
      else if (!signOutBtn && t.indexOf("Sign Out") >= 0) signOutBtn = b;
      else if (!vaultBtn && (t.indexOf("Vault") >= 0 || t === "Va" || t === "Vau")) vaultBtn = b;
    });

    if (signInBtn && signOutBtn) {
      var btnRow = signInBtn.parentElement;
      if (btnRow) {
        btnRow.classList.add("c7-repack-auth-grid");
        if (vaultBtn && vaultBtn.parentElement !== btnRow) {
          btnRow.appendChild(vaultBtn);
        }
        var outerCard = btnRow.parentElement;
        if (outerCard && outerCard !== document.body) {
          outerCard.classList.add("c7-repack-stack");
        }
      }
    }

    document.querySelectorAll("div, section").forEach(function (el) {
      if (el === document.body || el === document.documentElement) return;
      if (el.id === "c7HomepageAccessCard" || el.id === "c7ThermalBox") return;
      var t = (el.innerText || "").trim();
      if (
        (t.indexOf("Sovereign Cloud") >= 0 && t.length < 220) ||
        (t.indexOf("Universal Mass Spectrometer") >= 0 && t.length < 260)
      ) {
        el.classList.add("c7-repack-card");
      }
    });

    var homeCard = document.getElementById("c7HomepageAccessCard");
    var thermalCard = document.getElementById("c7ThermalBox");
    if (homeCard && thermalCard && homeCard.parentElement === document.body && thermalCard.parentElement === document.body) {
      if (homeCard.compareDocumentPosition(thermalCard) & Node.DOCUMENT_POSITION_PRECEDING) {
        document.body.insertBefore(homeCard, thermalCard);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(repackLauncher, 200); });
  } else {
    setTimeout(repackLauncher, 200);
  }
  setTimeout(repackLauncher, 900);
  setTimeout(repackLauncher, 1600);
})();

/* c7-unified-shell-v1 */
(function () {
  function injectShellCss() {
    var prev = document.getElementById("c7UnifiedShellCss");
    if (prev) prev.remove();
    var st = document.createElement("style");
    st.id = "c7UnifiedShellCss";
    st.textContent =
      "#c7HomepageAccessCard{width:calc(100% - 16px) !important;max-width:560px !important;margin:10px auto !important;padding:14px !important;border-radius:16px !important;background:#071426 !important;border:1px solid #26436e !important;box-shadow:0 8px 24px rgba(0,0,0,0.35) !important;}" +
      "#c7DrawerBar{display:flex;flex-direction:column;gap:8px;margin-top:10px;}" +
      ".c7-drawer-btn{width:100%;display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;border:1px solid #26436e;background:#0b1d36;color:#e2e8f0;font:700 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;text-align:left;}" +
      ".c7-drawer-btn span.c7-chev{color:#7dd3fc;font-size:11px;}" +
      ".c7-drawer-body{display:none;margin-top:4px;}" +
      ".c7-drawer-body.c7-open{display:block !important;}" +
      "#c7ThermalBox{width:100% !important;max-width:100% !important;margin:0 !important;border:1px solid #1e3a5f !important;background:#050f1e !important;}" +
      "#c7IsoCodataBox{margin-top:0 !important;background:#050f1e !important;}" +
      ".c7-dup-hidden{display:none !important;}";
    document.head.appendChild(st);
  }

  function makeDrawer(id, label, contentEl) {
    var wrap = document.createElement("div");
    wrap.id = id;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "c7-drawer-btn";
    btn.innerHTML = "<span>" + label + '</span><span class="c7-chev">Show +</span>';
    var body = document.createElement("div");
    body.className = "c7-drawer-body";
    body.appendChild(contentEl);
    btn.addEventListener("click", function () {
      var open = body.classList.toggle("c7-open");
      btn.querySelector(".c7-chev").textContent = open ? "Hide −" : "Show +";
    });
    wrap.appendChild(btn);
    wrap.appendChild(body);
    return wrap;
  }

  function deduplicateAuthButtons() {
    var seen = {};
    document.querySelectorAll("button").forEach(function (btn) {
      if (btn.closest("#c7HomepageAccessCard")) return;
      var t = (btn.innerText || "").replace(/\s+/g, " ").trim();
      if (t === "Sign In" || t === "Sign Out" || t === "Safe Sign Out" || t === "Sign In / Sign Up") {
        if (seen[t]) {
          btn.classList.add("c7-dup-hidden");
        } else {
          seen[t] = true;
        }
      }
    });
  }

  function unify() {
    injectShellCss();
    deduplicateAuthButtons();

    var card = document.getElementById("c7HomepageAccessCard");
    if (!card) return;
    if (card.parentElement === document.body && document.body.firstChild !== card) {
      document.body.insertBefore(card, document.body.firstChild);
    }

    var drawerBar = document.getElementById("c7DrawerBar");
    if (!drawerBar) {
      drawerBar = document.createElement("div");
      drawerBar.id = "c7DrawerBar";
      card.appendChild(drawerBar);
    }

    var thermal = document.getElementById("c7ThermalBox");
    if (thermal && !document.getElementById("c7DrawerThermal")) {
      drawerBar.appendChild(makeDrawer("c7DrawerThermal", "Thermal, Dynamics & Time (16)", thermal));
    }

    var iso = document.getElementById("c7IsoCodataBox");
    if (iso && !document.getElementById("c7DrawerIso")) {
      drawerBar.appendChild(makeDrawer("c7DrawerIso", "Global ISO • CODATA • FX • Voice", iso));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(unify, 350); });
  } else {
    setTimeout(unify, 350);
  }
  setTimeout(unify, 1100);
  setTimeout(unify, 1900);
})();

/* c7-perm-hide-v2 */
(function () {
  var ALWAYS_HIDE = ["safe sign out", "c1-7"];
  var KEEP_ONE = ["sign in / sign up", "sign in", "sign out"];

  function cleanLabel(el) {
    return String(el.innerText || el.textContent || "")
      .replace(/[\u2010-\u2015]/g, "-").replace(/^[^A-Za-z0-9]+/, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function sweepDuplicates() {
    if (!document.getElementById("c7PermHideCss")) {
      var st = document.createElement("style");
      st.id = "c7PermHideCss";
      st.textContent = ".c7-perm-hide{display:none !important;}";
      document.head.appendChild(st);
    }
    var seen = {};
    document.querySelectorAll("button, a").forEach(function (el) {
      if (el.closest("#c7HomepageAccessCard")) return;
      var label = cleanLabel(el);
      if (!label) return;
      if (ALWAYS_HIDE.indexOf(label) >= 0) {
        el.classList.add("c7-perm-hide");
        return;
      }
      if (KEEP_ONE.indexOf(label) >= 0) {
        if (seen[label]) {
          el.classList.add("c7-perm-hide");
        } else {
          seen[label] = true;
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", sweepDuplicates);
  } else {
    sweepDuplicates();
  }
  setTimeout(sweepDuplicates, 400);
  setTimeout(sweepDuplicates, 1200);
  if (typeof MutationObserver === "function" && document.body) {
    var timer = null;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(sweepDuplicates, 120);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();

/* c7-zai-span-fix */
(function () {
  function stretchZai() {
    document.querySelectorAll("div, section, button, a").forEach(function (el) {
      if (el.closest("#c7HomepageAccessCard") || el === document.body) return;
      var t = (el.innerText || "").replace(/\s+/g, " ").trim();
      if (t.indexOf("ZAi UNIVERSAL") >= 0 && t.indexOf("24 Pillars") >= 0 && t.length < 140) {
        el.style.setProperty("display", "flex", "important");
        el.style.setProperty("flex-direction", "column", "important");
        el.style.setProperty("align-items", "center", "important");
        el.style.setProperty("text-align", "center", "important");
        el.style.setProperty("grid-column", "1 / -1", "important");
        el.style.setProperty("width", "100%", "important");
        el.style.setProperty("max-width", "100%", "important");
        el.style.setProperty("box-sizing", "border-box", "important");
        var p = el.parentElement;
        if (p && p !== document.body && (p.innerText || "").length < 220) {
          p.style.setProperty("display", "block", "important");
          p.style.setProperty("width", "calc(100% - 16px)", "important");
          p.style.setProperty("max-width", "680px", "important");
          p.style.setProperty("margin", "8px auto", "important");
        }
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(stretchZai, 300); });
  } else {
    setTimeout(stretchZai, 300);
  }
  setTimeout(stretchZai, 1000);
  setTimeout(stretchZai, 1800);
})();

/* c7-slim-top-strip-v2 */
(function () {
  function applyOneLineTop() {
    var old = document.getElementById("c7SlimTopCss");
    if (old) old.remove();
    var st = document.createElement("style");
    st.id = "c7SlimTopCss";
    st.textContent =
      "#c7HomepageAccessCard{display:flex !important;flex-direction:row !important;align-items:center !important;flex-wrap:nowrap !important;gap:4px !important;width:calc(100% - 8px) !important;max-width:100% !important;margin:4px auto !important;padding:4px 6px !important;border-radius:9px !important;overflow-x:auto !important;-webkit-overflow-scrolling:touch !important;scrollbar-width:none !important;}" +
      "#c7HomepageAccessCard::-webkit-scrollbar{display:none !important;}" +
      "#c7HomepageAccessCard > div:first-child{flex:0 0 auto !important;margin:0 !important;gap:4px !important;}" +
      "#c7HomepageAccessCard img{width:22px !important;height:22px !important;border-radius:5px !important;}" +
      "#c7HomepageAccessCard .c7-ha-title,#c7HomepageAccessCard .c7-ha-sub{display:none !important;}" +
      "#c7HomepageAccessCard .c7-home-grid{display:inline-flex !important;flex-direction:row !important;flex-wrap:nowrap !important;flex:0 0 auto !important;gap:4px !important;margin:0 !important;}" +
      "#c7HomepageAccessCard a,#c7HomepageAccessCard button{width:auto !important;flex:0 0 auto !important;min-height:24px !important;padding:3px 7px !important;font-size:10px !important;border-radius:6px !important;line-height:1.1 !important;white-space:nowrap !important;margin:0 !important;}" +
      "#c7ToggleMore{display:inline-flex !important;flex:0 0 auto !important;margin:0 !important;}" +
      "#c7DrawerBar{display:inline-flex !important;flex-direction:row !important;flex-wrap:nowrap !important;flex:0 0 auto !important;gap:4px !important;margin:0 !important;}" +
      "#c7DrawerBar > div{flex:0 0 auto !important;min-width:0 !important;}" +
      ".c7-drawer-btn{padding:3px 7px !important;font-size:10px !important;border-radius:6px !important;white-space:nowrap !important;}";
    document.head.appendChild(st);

    var card = document.getElementById("c7HomepageAccessCard");
    if (card && document.body.firstChild !== card) {
      document.body.insertBefore(card, document.body.firstChild);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(applyOneLineTop, 250); });
  } else {
    setTimeout(applyOneLineTop, 250);
  }
  setTimeout(applyOneLineTop, 1000);
  setTimeout(applyOneLineTop, 1800);
})();

/* c7-top-only-pin-v1 */
(function () {
  function pinTop() {
    var topBar = document.getElementById("c7HomepageAccessCard");
    var thermal = document.getElementById("c7ThermalBox");
    var toggle = document.getElementById("c7LowerToggle");
    var box = document.getElementById("c7LowerCollapsedBox");
    var anchor = thermal || topBar;
    if (!anchor || anchor.parentElement !== document.body || !toggle) return;
    if (anchor.nextSibling !== toggle) {
      document.body.insertBefore(toggle, anchor.nextSibling);
    }
    if (box && toggle.nextSibling !== box) {
      document.body.insertBefore(box, toggle.nextSibling);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(pinTop, 500); });
  } else {
    setTimeout(pinTop, 500);
  }
  setTimeout(pinTop, 1300);
})();

/* c7-core7os-lock-v2 */
(function () {
  function anchorToTopBar() {
    var topBar = document.querySelector(".top-bar");
    if (!topBar || !topBar.parentNode) return;
    var items = [
      document.getElementById("c7HomepageAccessCard"),
      document.getElementById("c7ThermalBox"),
      document.getElementById("c7LowerToggle"),
      document.getElementById("c7LowerCollapsedBox")
    ].filter(Boolean);
    items.forEach(function (el) {
      topBar.parentNode.insertBefore(el, topBar);
    });
  }
  window.addEventListener("load", function () { requestAnimationFrame(anchorToTopBar); });
  setTimeout(anchorToTopBar, 900);
})();

/* c7-hide-remaining-v1 */
(function () {
  var st = document.getElementById("c7HideRemainingCss") || document.createElement("style");
  st.id = "c7HideRemainingCss";
  st.textContent = "#c7LowerToggle,#c7LowerCollapsedBox{display:none !important;visibility:hidden !important;height:0 !important;overflow:hidden !important;margin:0 !important;padding:0 !important;}";
  (document.head || document.documentElement).appendChild(st);
})();

/* c7-ordered-software-v1 */
(function () {
  var ORDER = [
    ["zai.html", "ZAi"],
    ["zums.html", "ZUMS"],
    ["scanner.html", "Scanner"],
    ["search.html", "Search"],
    ["lens.html", "Lens"],
    ["world.html", "World"],
    ["pulse.html", "Pulse"],
    ["culture.html", "Culture"],
    ["talk.html", "Talk"],
    ["streamtalk.html", "StreamTalk"],
    ["direct.html", "Direct"],
    ["softwords.html", "Softwords"],
    ["telenographer.html", "Telenographer"],
    ["telereader.html", "Telereader"],
    ["tube.html", "Tube"],
    ["tvradio.html", "TV/Radio"],
    ["studio.html", "Studio"],
    ["control.html", "Control"],
    ["monetize.html", "MoMo/Pro"]
  ];

  function orderSoftware() {
    var grid = document.querySelector("#c7HomepageAccessCard .c7-home-grid");
    if (!grid || grid.getAttribute("data-c7-ordered") === "1") return;
    grid.setAttribute("data-c7-ordered", "1");
    grid.textContent = "";

    var home = document.createElement("a");
    home.className = "c7-main";
    home.href = "./index.html";
    home.textContent = "Home";
    grid.appendChild(home);

    ORDER.forEach(function (item) {
      var a = document.createElement("a");
      a.href = "./screens/" + item[0];
      a.textContent = item[1];
      grid.appendChild(a);
    });

    var moreBtn = document.getElementById("c7ToggleMore");
    var moreBox = document.getElementById("c7MoreScreens");
    if (moreBtn) moreBtn.style.display = "none";
    if (moreBox) moreBox.style.display = "none";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(orderSoftware, 250); });
  } else {
    setTimeout(orderSoftware, 250);
  }
  setTimeout(orderSoftware, 1000);
})();

/* c7-strict-allowlist-v1 */
(function () {
  var ALLOWED = {
    "./index.html": 1,
    "./screens/zai.html": 1,
    "./screens/zums.html": 1,
    "./screens/scanner.html": 1,
    "./screens/search.html": 1,
    "./screens/lens.html": 1,
    "./screens/world.html": 1,
    "./screens/pulse.html": 1,
    "./screens/culture.html": 1,
    "./screens/talk.html": 1,
    "./screens/streamtalk.html": 1,
    "./screens/direct.html": 1,
    "./screens/softwords.html": 1,
    "./screens/telenographer.html": 1,
    "./screens/telereader.html": 1,
    "./screens/tube.html": 1,
    "./screens/tvradio.html": 1,
    "./screens/studio.html": 1,
    "./screens/control.html": 1,
    "./screens/monetize.html": 1
  };

  function enforceCore7Only() {
    var card = document.getElementById("c7HomepageAccessCard");
    if (!card) return;
    card.querySelectorAll("a[href]").forEach(function (a) {
      var h = (a.getAttribute("href") || "").split("?")[0].split("#")[0];
      if (!ALLOWED[h]) a.remove();
    });
    var drawerBar = document.getElementById("c7DrawerBar");
    if (drawerBar) drawerBar.style.setProperty("display", "none", "important");
    var moreBtn = document.getElementById("c7ToggleMore");
    if (moreBtn) moreBtn.style.setProperty("display", "none", "important");
  }

  window.addEventListener("load", function () { setTimeout(enforceCore7Only, 400); });
  setTimeout(enforceCore7Only, 1200);
})();

/* c7-unified-tokens-v1 */
(function () {
  var st = document.getElementById("c7UnifiedTokensCss") || document.createElement("style");
  st.id = "c7UnifiedTokensCss";
  st.textContent =
    ":root{--c7-w:calc(100% - 12px);--c7-max:600px;--c7-gap:6px;--c7-rad:12px;--c7-bd:#1e3a5f;--c7-bg:#071426;}" +
    "body{background:#040b16 !important;padding:4px 0 18px !important;}" +
    "#c7HomepageAccessCard,#c7ThermalBox,.top-bar,#zmlAuthGate,body > section,body > div{" +
      "width:var(--c7-w) !important;max-width:var(--c7-max) !important;" +
      "margin:var(--c7-gap) auto !important;border-radius:var(--c7-rad) !important;" +
      "box-sizing:border-box !important;" +
    "}" +
    ".top-bar,#zmlAuthGate{border:1px solid var(--c7-bd) !important;background:var(--c7-bg) !important;padding:8px 10px !important;}" +
    "button,a{border-radius:10px !important;box-sizing:border-box !important;}";
  (document.head || document.documentElement).appendChild(st);
})();

/* c7-one-line-all-actions-v1 */
(function () {
  var TARGETS = [
    { key: "sign in / sign up", label: "Auth" },
    { key: "vault", label: "Vault" },
    { key: "sign in", label: "Sign In" },
    { key: "sign out", label: "Sign Out" },
    { key: "install", label: "Install" },
    { key: "universal mass spectrometer", label: "ZUMS Card" },
    { key: "zai universal", label: "ZAi Card" },
    { key: "poster", label: "Poster" },
    { key: "momo / pro", label: "MoMo" },
    { key: "free install", label: "Free App" }
  ];

  function collapseAllToOneLine() {
    var grid = document.querySelector("#c7HomepageAccessCard .c7-home-grid");
    if (!grid) return;

    var st = document.getElementById("c7OneLineAllCss") || document.createElement("style");
    st.id = "c7OneLineAllCss";
    st.textContent =
      "#c7HomepageAccessCard .c7-home-grid{display:inline-flex !important;flex-direction:row !important;flex-wrap:nowrap !important;align-items:center !important;gap:4px !important;white-space:nowrap !important;}" +
      "#c7HomepageAccessCard .c7-home-grid > button.c7-mini-proxy{flex:0 0 auto !important;width:auto !important;min-height:24px !important;padding:3px 7px !important;font-size:10px !important;font-weight:700 !important;border-radius:6px !important;border:1px solid #2b4c7e !important;background:#0c213d !important;color:#e2e8f0 !important;white-space:nowrap !important;cursor:pointer !important;margin:0 !important;}" +
      ".c7-collapsed-origin{display:none !important;}";
    (document.head || document.documentElement).appendChild(st);

    var found = {};
    document.querySelectorAll("button, a, div, section").forEach(function (el) {
      if (el.closest("#c7HomepageAccessCard") || el.closest("#c7ThermalBox") || el === document.body) return;
      if (el.children.length > 5) return;
      var t = (el.innerText || "").replace(/^[^A-Za-z0-9]+/, "").replace(/\s+/g, " ").trim().toLowerCase();
      if (!t || t.length > 220) return;

      for (var i = 0; i < TARGETS.length; i++) {
        var spec = TARGETS[i];
        if (found[spec.key]) continue;
        var exact = (spec.key.length <= 18 && t === spec.key);
        var cardHit = (spec.key.length > 12 && t.indexOf(spec.key) >= 0);
        if (exact || cardHit) {
          found[spec.key] = el;
          break;
        }
      }
    });

    TARGETS.forEach(function (spec) {
      var origin = found[spec.key];
      if (!origin) return;
      var proxyId = "c7Proxy_" + spec.label.replace(/[^A-Za-z0-9]/g, "");
      if (!document.getElementById(proxyId)) {
        var b = document.createElement("button");
        b.type = "button";
        b.id = proxyId;
        b.className = "c7-mini-proxy";
        b.textContent = spec.label;
        b.addEventListener("click", function () {
          var clickTarget = origin.matches("button, a, [role='button']")
            ? origin
            : (origin.querySelector("button, a, [role='button']") || origin);
          clickTarget.click();
        });
        grid.appendChild(b);
      }
      origin.classList.add("c7-collapsed-origin");
    });

    document.querySelectorAll("div, section").forEach(function (el) {
      if (el.closest("#c7HomepageAccessCard") || el.closest("#c7ThermalBox") || el === document.body) return;
      var t = (el.innerText || "").trim();
      if (t.indexOf("ZorMeLo CoRe7 Sovereign Cloud") >= 0 && t.length < 180) {
        el.classList.add("c7-collapsed-origin");
      }
    });
  }

  window.addEventListener("load", function () { setTimeout(collapseAllToOneLine, 450); });
  setTimeout(collapseAllToOneLine, 1200);
})();
