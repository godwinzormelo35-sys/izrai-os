(function () {
  if (window._c7BgPalette200Loaded) return;
  window._c7BgPalette200Loaded = true;

  var COUNT = 200;

  function engineK() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
    var raw = (ec && typeof ec.massFromSg === "function") ? (ec.massFromSg(1.0) / rho) : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    var k = function (n) { return (n + h / 30) % 12; };
    var a = s * Math.min(l, 1 - l);
    var f = function (n) {
      var val = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * val).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  }

  function build200() {
    var k = engineK();
    var list = [Object.freeze({ id: 1, hex: "#ffffff", darkText: true, tempC: Number((20.0 * k).toFixed(1)) })];
    for (var i = 1; i < COUNT; i++) {
      var tNorm = Math.min(1, (i / (COUNT - 1)) * k);
      var tempC = Number((tNorm * 100.0).toFixed(1));
      var hue = Number((240.0 * (1.0 - tNorm)).toFixed(2));
      var isLight = i <= 140;
      var sat = isLight ? Math.round(28 + tNorm * 38) : Math.round(42 + tNorm * 34);
      var lig = isLight ? Math.round(96 - (i % 5) * 3) : Math.round(10 + (i % 4) * 3);
      list.push(Object.freeze({ id: i + 1, hex: hslToHex(hue, sat, lig), darkText: isLight, tempC: tempC }));
    }
    return Object.freeze(list);
  }

  var PALETTE = build200();

  function applyColor(idx) {
    var safe = ((Number(idx) || 0) % COUNT + COUNT) % COUNT;
    var c = PALETTE[safe];
    document.body.style.background = c.hex;
    document.body.style.color = c.darkText ? "#0f172a" : "#f8fafc";
    document.querySelectorAll(".c7-card").forEach(function (card) {
      card.style.background = c.hex;
      card.style.borderColor = c.darkText ? "#cbd5e1" : "#334155";
    });
    document.querySelectorAll(".c7-btn, .c7-res, #c7SearchInput").forEach(function (el) {
      el.style.background = c.darkText ? "#f8fafc" : "#0f172a";
      el.style.color = c.darkText ? "#0f172a" : "#f8fafc";
      el.style.borderColor = c.darkText ? "#cbd5e1" : "#334155";
    });
    document.querySelectorAll(".c7-res-title").forEach(function (el) {
      el.style.color = c.darkText ? "#0f172a" : "#e2e8f0";
    });
    document.querySelectorAll(".c7-muted").forEach(function (el) {
      el.style.color = c.darkText ? "#475569" : "#94a3b8";
    });
    return c;
  }

  function applyFromTempC(tempC) {
    var t = Math.max(0, Math.min(100, Number(tempC)));
    if (!isFinite(t) || Math.abs(t - 20.0 * engineK()) < 0.05) {
      return applyColor(0);
    }
    var idx = Math.max(1, Math.min(COUNT - 1, Math.round((t / 100.0) * (COUNT - 1))));
    return applyColor(idx);
  }

  function syncFromEngine() {
    var ec = window.c7EngineConst;
    if (ec && typeof ec.tempC === "number") {
      return applyFromTempC(ec.tempC);
    }
    var k = engineK();
    if (Math.abs(k - 1.0) < 0.001) {
      return applyColor(0);
    }
    return applyFromTempC(Math.max(0, Math.min(100, k * 50.0)));
  }

  Object.defineProperty(window, "c7BgPalette200", {
    configurable: false,
    writable: false,
    value: Object.freeze({
      sealed: true,
      count: COUNT,
      colors: PALETTE,
      sync: syncFromEngine,
      setTempC: applyFromTempC
    })
  });

  window.addEventListener("c7:thermal", function (ev) {
    if (ev && ev.detail && typeof ev.detail.tempC === "number") {
      applyFromTempC(ev.detail.tempC);
    } else {
      syncFromEngine();
    }
  });

  function boot() {
    var oldBar = document.getElementById("c7Bg200Bar");
    if (oldBar) oldBar.remove();
    syncFromEngine();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
