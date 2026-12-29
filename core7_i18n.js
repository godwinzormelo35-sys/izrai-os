(function () {
  var RTL_TAGS = new Set(["ar", "arc", "dv", "fa", "ha", "he", "ks", "ku", "ps", "sd", "ug", "ur", "yi"]);
  var COMMON_LANGS = [
    ["en", "English"], ["tw", "Twi"], ["ee", "Ewe"], ["gaa", "Ga"], ["dag", "Dagbani"],
    ["ha", "Hausa"], ["yo", "Yoruba"], ["ig", "Igbo"], ["sw", "Swahili"], ["am", "Amharic"],
    ["zu", "Zulu"], ["wo", "Wolof"], ["fr", "French"], ["ar", "Arabic"], ["pt", "Portuguese"],
    ["es", "Spanish"], ["de", "German"], ["it", "Italian"], ["nl", "Dutch"], ["ru", "Russian"],
    ["zh", "Chinese"], ["ja", "Japanese"], ["ko", "Korean"], ["hi", "Hindi"], ["bn", "Bengali"],
    ["ur", "Urdu"], ["fa", "Persian"], ["tr", "Turkish"], ["vi", "Vietnamese"], ["th", "Thai"],
    ["id", "Indonesian"], ["ms", "Malay"], ["tl", "Tagalog"], ["uk", "Ukrainian"], ["pl", "Polish"],
    ["ro", "Romanian"], ["el", "Greek"], ["he", "Hebrew"], ["sv", "Swedish"], ["no", "Norwegian"],
    ["da", "Danish"], ["fi", "Finnish"], ["cs", "Czech"], ["hu", "Hungarian"]
  ];

  function normalizeTag(tag) {
    var raw = String(tag || "en").trim();
    try {
      return Intl.getCanonicalLocales(raw)[0] || "en";
    } catch (_) {
      return "en";
    }
  }

  function directionFor(tag) {
    var norm = normalizeTag(tag);
    var base = norm.split("-")[0].toLowerCase();
    try {
      if (typeof Intl.Locale === "function") {
        var loc = new Intl.Locale(norm);
        if (loc.textInfo && loc.textInfo.direction) return loc.textInfo.direction;
        if (typeof loc.getTextInfo === "function") return loc.getTextInfo().direction;
      }
    } catch (_) {}
    return RTL_TAGS.has(base) ? "rtl" : "ltr";
  }

  function listLanguages(displayLocale) {
    var dn = null;
    try {
      dn = new Intl.DisplayNames([normalizeTag(displayLocale || navigator.language || "en")], { type: "language" });
    } catch (_) {}
    return COMMON_LANGS.map(function (pair) {
      var code = pair[0];
      return { code: code, name: (dn && dn.of(code)) || pair[1], dir: directionFor(code) };
    });
  }

  function openDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve(null);
        return;
      }
      var req = indexedDB.open("c7_i18n_cache", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("entries")) {
          req.result.createObjectStore("entries", { keyPath: "key" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () { resolve(req.result); };
    });
  }

  async function readCache(key) {
    var db = await openDb().catch(function () { return null; });
    if (!db) return null;
    return new Promise(function (resolve) {
      var tx = db.transaction("entries", "readonly");
      var req = tx.objectStore("entries").get(key);
      req.onsuccess = function () { db.close(); resolve(req.result ? req.result.value : null); };
      req.onerror = function () { db.close(); resolve(null); };
    });
  }

  async function writeCache(key, value) {
    var db = await openDb().catch(function () { return null; });
    if (!db) return;
    await new Promise(function (resolve) {
      var tx = db.transaction("entries", "readwrite");
      tx.objectStore("entries").put({ key: key, value: value, savedAt: new Date().toISOString() });
      tx.oncomplete = function () { db.close(); resolve(); };
      tx.onerror = function () { db.close(); resolve(); };
    });
  }

  async function translateText(text, sourceTag, targetTag, endpointUrl) {
    var src = normalizeTag(sourceTag || "en");
    var dst = normalizeTag(targetTag || "en");
    var input = String(text || "");
    if (!input || src === dst) {
      return { text: input, source: src, target: dst, dir: directionFor(dst), engine: "identity" };
    }
    var key = src + "->" + dst + "::" + input;
    var cached = await readCache(key);
    if (cached !== null) {
      return { text: cached, source: src, target: dst, dir: directionFor(dst), engine: "indexedDB-cache" };
    }
    if (typeof self.Translator === "object" && typeof self.Translator.create === "function") {
      try {
        var tr = await self.Translator.create({ sourceLanguage: src, targetLanguage: dst });
        var out = await tr.translate(input);
        await writeCache(key, out);
        return { text: out, source: src, target: dst, dir: directionFor(dst), engine: "browser-translator" };
      } catch (_) {}
    }
    var url = endpointUrl || window.CORE7_TRANSLATE_ENDPOINT || "";
    if (url) {
      var resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: input, source: src, target: dst, format: "text" })
      });
      if (!resp.ok) throw new Error("Translator HTTP " + resp.status);
      var data = await resp.json();
      var translated = String(data.translatedText || data.translation || input);
      await writeCache(key, translated);
      return { text: translated, source: src, target: dst, dir: directionFor(dst), engine: "endpoint" };
    }
    return { text: input, source: src, target: dst, dir: directionFor(dst), engine: "unconfigured" };
  }

  function buildWebVtt(cues) {
    var lines = ["WEBVTT", ""];
    (Array.isArray(cues) ? cues : []).forEach(function (c, i) {
      lines.push(String(i + 1));
      lines.push(String(c.start || "00:00:00.000") + " --> " + String(c.end || "00:00:03.000"));
      lines.push(String(c.text || ""));
      lines.push("");
    });
    return lines.join("\n");
  }

  function applyDocumentLanguage(tag) {
    var norm = normalizeTag(tag);
    document.documentElement.lang = norm;
    document.documentElement.dir = directionFor(norm);
    return { lang: norm, dir: document.documentElement.dir };
  }

  window.CORE7_I18N = Object.freeze({
    normalizeTag: normalizeTag,
    directionFor: directionFor,
    listLanguages: listLanguages,
    translateText: translateText,
    buildWebVtt: buildWebVtt,
    applyDocumentLanguage: applyDocumentLanguage
  });
})();
