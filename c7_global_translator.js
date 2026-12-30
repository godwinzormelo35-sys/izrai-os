(function () {
  if (window._c7GlobalTranslatorLoaded) return;
  window._c7GlobalTranslatorLoaded = true;

  var LANGS = {
    en: "English",
    fr: "French",
    es: "Spanish",
    pt: "Portuguese",
    tw: "Twi",
    sw: "Swahili",
    ar: "Arabic",
    de: "German"
  };

  /* Parallel hardcoded phrase rows: [en, fr, es, pt, tw, sw, ar, de] */
  var ROWS = [
    ["hello", "bonjour", "hola", "olá", "maakye", "habari", "مرحبا", "hallo"],
    ["welcome", "bienvenue", "bienvenido", "bem-vindo", "akwaaba", "karibu", "أهلا وسهلا", "willkommen"],
    ["thank you", "merci", "gracias", "obrigado", "medaase", "asante", "شكرا", "danke"],
    ["good morning", "bonjour", "buenos días", "bom dia", "maakye", "habari za asubuhi", "صباح الخير", "guten morgen"],
    ["good evening", "bonsoir", "buenas noches", "boa noite", "maadwo", "habari za jioni", "مساء الخير", "guten abend"],
    ["music", "musique", "música", "música", "nnwom", "muziki", "موسيقى", "musik"],
    ["song", "chanson", "canción", "canção", "dwom", "wimbo", "أغنية", "lied"],
    ["voice", "voix", "voz", "voz", "nne", "sauti", "صوت", "stimme"],
    ["sound", "son", "sonido", "som", "nnyegyeɛ", "sauti", "صوت", "klang"],
    ["listen", "écouter", "escuchar", "ouvir", "tie", "sikiliza", "استمع", "zuhören"],
    ["speak", "parler", "hablar", "falar", "kasa", "sema", "تحدث", "sprechen"],
    ["read", "lire", "leer", "ler", "kenkan", "soma", "اقرأ", "lesen"],
    ["write", "écrire", "escribir", "escrever", "twerɛ", "andika", "اكتب", "schreiben"],
    ["save", "enregistrer", "guardar", "salvar", "sie", "hifadhi", "حفظ", "speichern"],
    ["start", "démarrer", "iniciar", "iniciar", "hyɛ ase", "anza", "ابدأ", "starten"],
    ["stop", "arrêter", "detener", "parar", "gyae", "simama", "توقف", "stoppen"],
    ["play", "jouer", "reproducir", "tocar", "bɔ", "cheza", "تشغيل", "abspielen"],
    ["pause", "pause", "pausa", "pausa", "gyina", "pumzisha", "إيقاف مؤقت", "pause"],
    ["record", "enregistrer", "grabar", "gravar", "kyere", "rekodi", "تسجيل", "aufnehmen"],
    ["export", "exporter", "exportar", "exportar", "yi kɔ", "hamisha", "تصدير", "exportieren"],
    ["import", "importer", "importar", "importar", "fa bra", "leta", "استيراد", "importieren"],
    ["video", "vidéo", "vídeo", "vídeo", "sinima", "video", "فيديو", "video"],
    ["camera", "caméra", "cámara", "câmera", "mfoni afidie", "kamera", "كاميرا", "kamera"],
    ["volume", "volume", "volumen", "volume", "nne kɛse", "sauti", "مستوى الصوت", "lautstärke"],
    ["peace", "paix", "paz", "paz", "asomdwoe", "amani", "سلام", "frieden"],
    ["love", "amour", "amor", "amor", "ɔdɔ", "upendo", "حب", "liebe"],
    ["light", "lumière", "luz", "luz", "hann", "mwanga", "نور", "licht"],
    ["water", "eau", "agua", "água", "nsuo", "maji", "ماء", "wasser"],
    ["world", "monde", "mundo", "mundo", "wiase", "dunia", "عالم", "welt"],
    ["ready", "prêt", "listo", "pronto", "asiesie", "tayari", "جاهز", "bereit"]
  ];

  var ORDER = ["en", "fr", "es", "pt", "tw", "sw", "ar", "de"];
  var LOOKUP = {};
  for (var ci = 0; ci < ORDER.length; ci++) LOOKUP[ORDER[ci]] = {};
  for (var ri = 0; ri < ROWS.length; ri++) {
    for (var fi = 0; fi < ORDER.length; fi++) {
      var key = ROWS[ri][fi].toLowerCase();
      if (!LOOKUP[ORDER[fi]][key]) LOOKUP[ORDER[fi]][key] = ROWS[ri];
    }
  }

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

    var dict = LOOKUP[f];
    var keys = Object.keys(dict).sort(function (a, b) { return b.length - a.length; });
    var out = src;
    var kScale = engineFactor();
    var maxRules = Math.max(1, Math.min(keys.length, Math.round(keys.length * kScale)));
    var maxChars = Math.max(256, Math.round(4096 * kScale));
    if (out.length > maxChars) out = out.slice(0, maxChars);
    for (var i = 0; i < maxRules; i++) {
      var k = keys[i];
      var target = dict[k][tIdx];
      var rx = new RegExp("(^|[^\\p{L}\\p{N}])(" + escReg(k) + ")(?=$|[^\\p{L}\\p{N}])", "giu");
      out = out.replace(rx, function (_, lead) {
        return lead + target;
      });
    }
    return out;
  }

  window.zai = window.zai || {};
  window.zai.langs = LANGS;
  window.zai.phraseCount = ROWS.length;
  window.zai.engineLink = function () {
    return {
      k: engineFactor(),
      rhoRefGPerL: (window.c7EngineConst && window.c7EngineConst.rhoRefGPerL) || 1000.0,
      volumeL: (window.c7EngineConst && window.c7EngineConst.volumeL) || 1.0
    };
  };
  window.zai.translate = function (text, fromCode, toCode) {
    var kNow = engineFactor();
    var res = translateText(text, fromCode || "en", toCode || "fr");
    window.zai.lastRun = { k: kNow, from: fromCode || "en", to: toCode || "fr", chars: res.length };
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(
        "Zai " + (fromCode || "en").toUpperCase() + "->" + (toCode || "fr").toUpperCase() +
        " (k=" + engineFactor().toFixed(2) + ")"
      );
    }
    return res;
  };

  function mountUi() {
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
    var toSel = mkSel("tw", "Target language");

    var goBtn = document.createElement("button");
    goBtn.type = "button";
    goBtn.textContent = "Zai Tr";
    goBtn.style.cssText = "box-sizing:border-box;min-height:44px;min-width:68px;font-size:11px;font-weight:600;border-radius:6px;background:#0284c7;color:#f8fafc;border:1px solid #38bdf8;padding:0 8px;";
    goBtn.addEventListener("click", function () {
      var field = document.querySelector("#c7LyricsInput, textarea, input[type='text']");
      if (!field) return;
      field.value = window.zai.translate(field.value, fromSel.value, toSel.value);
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
