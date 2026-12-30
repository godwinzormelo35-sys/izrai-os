(function () {
  if (window._c7GlobalTranslatorLoaded) return;
  window._c7GlobalTranslatorLoaded = true;

  var RHO_REF_G_PER_L = 1000.0;
  var V_REF_L = 1.0;
  if (!window.c7EngineConst) {
    window.c7EngineConst = {
      rhoRefGPerL: RHO_REF_G_PER_L,
      volumeL: V_REF_L,
      massFromSg: function (sg) {
        return (Number(sg) || 1.0) * (RHO_REF_G_PER_L / V_REF_L) * V_REF_L;
      }
    };
  }

  var LANGS = {
    en: "English",
    fr: "French",
    es: "Spanish",
    pt: "Portuguese",
    tw: "Twi",
    ee: "Ewe",
    gaa: "Ga",
    ha: "Hausa",
    yo: "Yoruba",
    ig: "Igbo",
    sw: "Swahili",
    zu: "Zulu",
    am: "Amharic",
    ar: "Arabic",
    de: "German",
    it: "Italian",
    nl: "Dutch",
    ru: "Russian",
    tr: "Turkish",
    hi: "Hindi",
    bn: "Bengali",
    zh: "Chinese",
    ja: "Japanese",
    ko: "Korean"
  };

  var ORDER = [
    "en", "fr", "es", "pt", "tw", "ee", "gaa", "ha",
    "yo", "ig", "sw", "zu", "am", "ar", "de", "it",
    "nl", "ru", "tr", "hi", "bn", "zh", "ja", "ko"
  ];

  var ROWS = [
    ["hello", "bonjour", "hola", "olá", "maakye", "wɔezɔ", "ojekoo", "sannu", "bawo", "ndewo", "habari", "sawubona", "ሰላም", "مرحبا", "hallo", "ciao", "hallo", "привет", "merhaba", "नमस्ते", "হ্যালো", "你好", "こんにちは", "안녕하세요"],
    ["welcome", "bienvenue", "bienvenido", "bem-vindo", "akwaaba", "wɔezɔ", "atuu", "barka da zuwa", "kaabo", "nnọọ", "karibu", "wamkelekile", "እንኳን ደህና መጡ", "أهلا وسهلا", "willkommen", "benvenuto", "welkom", "добро пожаловать", "hoş geldiniz", "स्वागत है", "স্বাগতম", "欢迎", "ようこそ", "환영합니다"],
    ["thank you", "merci", "gracias", "obrigado", "medaase", "akpe", "oyiwaladɔŋŋ", "na gode", "e se", "daalụ", "asante", "ngiyabonga", "አመሰግናለሁ", "شكرا", "danke", "grazie", "dank je", "спасибо", "teşekkür ederim", "धन्यवाद", "ধন্যবাদ", "谢谢", "ありがとう", "감사합니다"],
    ["good morning", "bonjour", "buenos días", "bom dia", "maakye", "ŋdi", "ojekoo", "ina kwana", "e kaaro", "ụtụtụ ọma", "habari za asubuhi", "sawubona ekuseni", "እንደምን አደሩ", "صباح الخير", "guten morgen", "buongiorno", "goedemorgen", "доброе утро", "günaydın", "सुप्रभात", "সুপ্রভাত", "早上好", "おはようございます", "좋은 아침입니다"],
    ["good evening", "bonsoir", "buenas noches", "boa noite", "maadwo", "fiɛyi", "oshwiee", "ina yini", "e kaale", "mgbede ọma", "habari za jioni", "sawubona kusihlwa", "እንደምን አመሹ", "مساء الخير", "guten abend", "buonasera", "goedenavond", "добрый вечер", "iyi akşamlar", "शुभ संध्या", "শুভ সন্ধ্যা", "晚上好", "こんばんは", "좋은 저녁입니다"],
    ["music", "musique", "música", "música", "nnwom", "hawo", "lala", "kiɗa", "orin", "egwu", "muziki", "umculo", "ሙዚቃ", "موسيقى", "musik", "musica", "muziek", "музыка", "müzik", "संगीत", "সঙ্গীত", "音乐", "音楽", "음악"],
    ["song", "chanson", "canción", "canção", "dwom", "ha", "lala", "waƙa", "orin", "abụ", "wimbo", "ingoma", "ዘፈን", "أغنية", "lied", "canzone", "lied", "песня", "şarkı", "गीत", "গান", "歌曲", "歌", "노래"],
    ["voice", "voix", "voz", "voz", "nne", "gbe", "gbee", "murya", "ohun", "olu", "sauti", "izwi", "ድምፅ", "صوت", "stimme", "voce", "stem", "голос", "ses", "आवाज़", "কণ্ঠস্বর", "声音", "声", "목소리"],
    ["sound", "son", "sonido", "som", "nnyegyeɛ", "ɖiɖi", "gbɛɛmɔ", "sauti", "iro", "ụda", "sauti", "umsindo", "ድምጽ", "صوت", "klang", "suono", "geluid", "звук", "ses", "ध्वनि", "শব্দ", "音效", "音", "소리"],
    ["listen", "écouter", "escuchar", "ouvir", "tie", "ɖo to", "bo toi", "saurara", "teti", "gee ntị", "sikiliza", "lalela", "አዳምጥ", "استمع", "zuhören", "ascoltare", "luisteren", "слушать", "dinle", "सुनो", "শুনুন", "听", "聴く", "듣기"],
    ["speak", "parler", "hablar", "falar", "kasa", "ƒo nu", "wie", "yi magana", "sọrọ", "kwuo okwu", "sema", "khuluma", "ተናገር", "تحدث", "sprechen", "parlare", "spreken", "говорить", "konuş", "बोलो", "বলুন", "说", "話す", "말하기"],
    ["read", "lire", "leer", "ler", "kenkan", "xlẽ", "kane", "karanta", "ka", "gụọ", "soma", "funda", "አንብብ", "اقرأ", "lesen", "leggere", "lezen", "читать", "oku", "पढ़ो", "পড়ুন", "阅读", "読む", "읽기"],
    ["write", "écrire", "escribir", "escrever", "twerɛ", "ŋlɔ", "ŋma", "rubuta", "kọ", "dee", "andika", "bhala", "ጻፍ", "اكتب", "schreiben", "scrivere", "schrijven", "писать", "yaz", "लिखो", "লিখুন", "写", "書く", "쓰기"],
    ["save", "enregistrer", "guardar", "salvar", "sie", "dzra ɖo", "baa yi", "ajiye", "fipamọ", "chekwaa", "hifadhi", "londoloza", "አስቀምጥ", "حفظ", "speichern", "salvare", "opslaan", "сохранить", "kaydet", "सहेजें", "সংরক্ষণ করুন", "保存", "保存", "저장"],
    ["start", "démarrer", "iniciar", "iniciar", "hyɛ ase", "dze egɔme", "je shishi", "fara", "bẹrẹ", "malite", "anza", "qala", "ጀምር", "ابدأ", "starten", "avvia", "starten", "начать", "başlat", "शुरू करें", "শুরু করুন", "开始", "開始", "시작"],
    ["stop", "arrêter", "detener", "parar", "gyae", "tɔ", "kpa", "tsaya", "duro", "kwụsị", "simama", "yima", "አቁም", "توقف", "stoppen", "ferma", "stoppen", "стоп", "durdur", "रोकें", "থামুন", "停止", "停止", "중지"],
    ["play", "jouer", "reproducir", "tocar", "bɔ", "ƒo", "tswa", "kunna", "ṣere", "kpọọ", "cheza", "dlala", "አጫውት", "تشغيل", "abspielen", "riproduci", "afspelen", "играть", "oynat", "चलाएं", "চালান", "播放", "再生", "재생"],
    ["pause", "pause", "pausa", "pausa", "gyina", "tɔ vie", "wa fioo", "dakata", "duro die", "kwụsịtụ", "pumzisha", "misa kancane", "ለአፍታ አቁም", "إيقاف مؤقت", "pause", "pausa", "pauze", "пауза", "duraklat", "विराम", "বিরতি", "暂停", "一時停止", "일시정지"],
    ["record", "enregistrer", "grabar", "gravar", "kyere", "lé ɖe mɔ dzi", "mɔ gbee", "naɗa", "gba silẹ", "dekọọ", "rekodi", "rekhoda", "ቅዳ", "تسجيل", "aufnehmen", "registra", "opnemen", "запись", "kaydet", "रिकॉर्ड करें", "রেকর্ড করুন", "录制", "録音", "녹음"],
    ["export", "exporter", "exportar", "exportar", "yi kɔ", "ɖe go", "kpa kɛya", "fitar", "gbe jade", "zipụ", "hamisha", "khipha", "ላክ", "تصدير", "exportieren", "esporta", "exporteren", "экспорт", "dışa aktar", "निर्यात करें", "রপ্তানি করুন", "导出", "書き出し", "내보내기"],
    ["import", "importer", "importar", "importar", "fa bra", "tsɔ va", "kɛba", "shigo da", "gbe wọle", "bubata", "leta", "ngenisa", "አስገባ", "استيراد", "importieren", "importa", "importeren", "импорт", "içe aktar", "आयात करें", "আমদানি করুন", "导入", "読み込み", "가져오기"],
    ["video", "vidéo", "vídeo", "vídeo", "sinima", "video", "sinii", "bidiyo", "fidio", "vidiyo", "video", "ividiyo", "ቪዲዮ", "فيديو", "video", "video", "video", "видео", "video", "वीडियो", "ভিডিও", "视频", "動画", "비디오"],
    ["camera", "caméra", "cámara", "câmera", "mfoni afidie", "kamera", "mfoniri tsɔne", "kyamara", "kẹmẹra", "igwefoto", "kamera", "ikhamera", "ካሜራ", "كاميرا", "kamera", "fotocamera", "camera", "камера", "kamera", "कैमरा", "ক্যামেরা", "相机", "カメラ", "카메라"],
    ["volume", "volume", "volumen", "volume", "nne kɛse", "gbe ƒe sesẽ", "gbɛɛmɔ hewalɛ", "ƙarar sauti", "iwọn ohun", "olu ụda", "sauti", "ivolumu", "ድምጽ መጠን", "مستوى الصوت", "lautstärke", "volume", "volume", "громкость", "ses düzeyi", "आवाज़ स्तर", "শব্দের মাত্রা", "音量", "音量", "볼륨"],
    ["peace", "paix", "paz", "paz", "asomdwoe", "ŋutifafa", "toiŋjɔlɛ", "zaman lafiya", "alaafia", "udo", "amani", "ukuthula", "ሰላም", "سلام", "frieden", "pace", "vrede", "мир", "barış", "शांति", "শান্তি", "和平", "平和", "평화"],
    ["love", "amour", "amor", "amor", "ɔdɔ", "lɔlɔ̃", "suɔmɔ", "ƙauna", "ifẹ", "ịhụnanya", "upendo", "uthando", "ፍቅር", "حب", "liebe", "amore", "liefde", "любовь", "sevgi", "प्रेम", "ভালোবাসা", "爱", "愛", "사랑"],
    ["light", "lumière", "luz", "luz", "hann", "kekeli", "la", "haske", "imọlẹ", "ìhè", "mwanga", "ukukhanya", "ብርሃን", "نور", "licht", "luce", "licht", "свет", "ışık", "प्रकाश", "আলো", "光", "光", "빛"],
    ["water", "eau", "agua", "água", "nsuo", "tsi", "nu", "ruwa", "omi", "mmiri", "maji", "amanzi", "ውሃ", "ماء", "wasser", "acqua", "water", "вода", "su", "पानी", "জল", "水", "水", "물"],
    ["world", "monde", "mundo", "mundo", "wiase", "xexeame", "jeŋ", "duniya", "agbaye", "ụwa", "dunia", "umhlaba", "ዓለም", "عالم", "welt", "mondo", "wereld", "мир", "dünya", "दुनिया", "বিশ্ব", "世界", "世界", "세계"],
    ["ready", "prêt", "listo", "pronto", "asiesie", "dzra ɖo vɔ", "esaa ehe", "shirye", "ṣetan", "dị njikere", "tayari", "kulungile", "ዝግጁ", "جاهز", "bereit", "pronto", "klaar", "готов", "hazır", "तैयार", "প্রস্তুত", "就绪", "準備完了", "준비됨"]
  ];

  var LOOKUP = {};
  for (var ci = 0; ci < ORDER.length; ci++) LOOKUP[ORDER[ci]] = {};
  for (var ri = 0; ri < ROWS.length; ri++) {
    for (var fi = 0; fi < ORDER.length; fi++) {
      var key = ROWS[ri][fi].toLowerCase();
      if (!LOOKUP[ORDER[fi]][key]) LOOKUP[ORDER[fi]][key] = ROWS[ri];
    }
  }

  function engineFactor() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || RHO_REF_G_PER_L;
    var raw = (ec && typeof ec.massFromSg === "function")
      ? (ec.massFromSg(1.0) / rho)
      : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function escReg(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function translateText(text, fromCode, toCode) {
    var src = String(text || "");
    var f = ORDER.indexOf(fromCode) !== -1 ? fromCode : "en";
    var tIdx = ORDER.indexOf(toCode);
    if (tIdx === -1) tIdx = 1;
    if (f === ORDER[tIdx] || !src.trim()) return src;

    if (!translateText._c) translateText._c = {};
    var comp = translateText._c[f];
    if (!comp) {
      var dict = LOOKUP[f];
      var keys = Object.keys(dict).sort(function (a, b) { return b.length - a.length; });
      comp = keys.map(function (ck) {
        return { rx: new RegExp("(^|[^\\p{L}\\p{N}])(" + escReg(ck) + ")(?=$|[^\\p{L}\\p{N}])", "giu"), row: dict[ck] };
      });
      translateText._c[f] = comp;
    }
    var out = src;
    var kScale = engineFactor();
    var maxRules = Math.max(1, Math.min(comp.length, Math.round(comp.length * kScale)));
    var maxChars = Math.max(256, Math.round(4096 * kScale));
    if (out.length > maxChars) out = out.slice(0, maxChars);
    for (var i = 0; i < maxRules; i++) {
      var e = comp[i];
      e.rx.lastIndex = 0;
      out = out.replace(e.rx, function (_, lead) { return lead + e.row[tIdx]; });
    }
    return out;
  }

  window.zai = window.zai || {};
  window.zai.langs = LANGS;
  window.zai.langCount = ORDER.length;
  window.zai.getDir = function (code) { return String(code || "").toLowerCase() === "ar" ? "rtl" : "ltr"; };
  window.zai.getCentral = function () { return window.c7Central || null; };
  window.zai.phraseCount = ROWS.length;
  window.zai.engineLink = function () {
    return {
      k: engineFactor(),
      rhoRefGPerL: (window.c7EngineConst && window.c7EngineConst.rhoRefGPerL) || RHO_REF_G_PER_L,
      volumeL: (window.c7EngineConst && window.c7EngineConst.volumeL) || V_REF_L
    };
  };
  window.zai.translate = function (text, fromCode, toCode) {
    var kNow = engineFactor();
    var res = translateText(text, fromCode || "en", toCode || "fr");
    window.zai.lastRun = { k: kNow, from: fromCode || "en", to: toCode || "fr", chars: res.length };
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(
        "Zai " + (fromCode || "en").toUpperCase() + "->" + (toCode || "fr").toUpperCase() +
        " (" + ORDER.length + " langs, k=" + kNow.toFixed(2) + ")"
      );
    }
    return res;
  };

  function mountUi() {
    var p = location.pathname.toLowerCase();
    if (p.indexOf("softwords") === -1 && p.indexOf("telenographer") === -1) return;
    var host = document.getElementById("c7TelenographerPro") || document.getElementById("c7SuiteNavBar");
    if (!host || document.getElementById("c7ZaiTranslatorRow")) return;

    var row = document.createElement("div");
    row.id = "c7ZaiTranslatorRow";
    row.style.cssText = "box-sizing:border-box;display:grid;grid-template-columns:1fr 1fr auto;gap:4px;align-items:center;";

    function mkSel(defaultCode, label) {
      var sel = document.createElement("select");
      sel.setAttribute("aria-label", label);
      sel.style.cssText = "box-sizing:border-box;min-height:44px;font-size:11px;border-radius:6px;background:#0f172a;color:#f8fafc;border:1px solid #334155;padding:0 4px;";
      ORDER.forEach(function (code) {
        var o = document.createElement("option");
        o.value = code;
        o.textContent = LANGS[code];
        if (code === defaultCode) o.selected = true;
        sel.appendChild(o);
      });
      return sel;
    }

    var fromSel = mkSel("en", "Source language");
    var toSel = mkSel("ee", "Target language");

    var goBtn = document.createElement("button");
    goBtn.type = "button";
    goBtn.textContent = "Zai Tr";
    goBtn.style.cssText = "box-sizing:border-box;min-height:44px;min-width:68px;font-size:11px;font-weight:600;border-radius:6px;background:#0284c7;color:#f8fafc;border:1px solid #38bdf8;padding:0 8px;";
    goBtn.addEventListener("click", function () {
      var field = document.querySelector("#c7LyricsInput, textarea, input[type='text']");
      if (!field) return;
      field.value = window.zai.translate(field.value, fromSel.value, toSel.value);
      field.setAttribute("dir", window.zai.getDir(toSel.value));
      field.setAttribute("lang", toSel.value);
      field.dispatchEvent(new Event("input", { bubbles: true }));
    });

    row.appendChild(fromSel);
    row.appendChild(toSel);
    row.appendChild(goBtn);

    var statusEl = document.getElementById("c7SuiteStatusBar");
    if (host.id === "c7SuiteNavBar" && statusEl) host.insertBefore(row, statusEl);
    else host.appendChild(row);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mountUi, 200); });
  } else {
    setTimeout(mountUi, 200);
  }
})();
