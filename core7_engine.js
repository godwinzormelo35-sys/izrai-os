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

  window.CORE7_ENGINE = Object.freeze({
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
