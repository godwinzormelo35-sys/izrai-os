(function () {
  "use strict";
  var RTL_SCRIPTS = { Arab: 1, Hebr: 1, Syrc: 1, Thaa: 1, Nkoo: 1, Adlm: 1 };

  function safeList(kind) {
    if (typeof Intl.supportedValuesOf === "function") {
      try {
        return Intl.supportedValuesOf(kind);
      } catch (e) {}
    }
    return [];
  }

  function detectDir(tag) {
    try {
      if (typeof Intl.Locale === "function" && tag) {
        var loc = new Intl.Locale(tag).maximize();
        if (typeof loc.getTextInfo === "function") {
          var info = loc.getTextInfo();
          if (info && info.direction) return info.direction;
        }
        if (loc.script && RTL_SCRIPTS[loc.script]) return "rtl";
      }
    } catch (e) {}
    return "ltr";
  }

  function applyLocale(tag) {
    var active = tag || navigator.language || "en";
    document.documentElement.lang = active;
    document.documentElement.dir = detectDir(active);
    return { lang: active, dir: document.documentElement.dir };
  }

  function formatCurrency(amount, iso4217, locale) {
    if (!Number.isFinite(amount) || !iso4217) return "";
    return new Intl.NumberFormat(locale || undefined, {
      style: "currency",
      currency: String(iso4217).toUpperCase()
    }).format(amount);
  }

  function formatUnit(value, unit, locale) {
    if (!Number.isFinite(value) || !unit) return "";
    return new Intl.NumberFormat(locale || undefined, {
      style: "unit",
      unit: unit
    }).format(value);
  }

  async function sha256Hex(text) {
    if (!window.crypto || !crypto.subtle) return "";
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(text)));
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }

  window.core7IsoIntl = {
    currencies: function () { return safeList("currency"); },
    timeZones: function () { return safeList("timeZone"); },
    calendars: function () { return safeList("calendar"); },
    detectDir: detectDir,
    applyLocale: applyLocale,
    formatCurrency: formatCurrency,
    formatUnit: formatUnit,
    utcNow: function () { return new Date().toISOString(); },
    sha256Hex: sha256Hex
  };

  applyLocale(navigator.language);
})();
