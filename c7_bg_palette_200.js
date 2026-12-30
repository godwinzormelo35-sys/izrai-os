(function () {
  if (window._c7BgPalette200Loaded) return;
  window._c7BgPalette200Loaded = true;

  var STORE_KEY = "c7_bg_idx_200";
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
    var list = [{ id: 1, hex: "#ffffff", darkText: true }];
    var k = engineK();
    list[0].tempC = Number((20.0 * k).toFixed(1));
    for (var i = 1; i < COUNT; i++) {
      var tNorm = Math.min(1, (i / (COUNT - 1)) * k);
      var tempC = Number((tNorm * 100.0).toFixed(1));
      var hue = Number((240.0 * (1.0 - tNorm)).toFixed(2));
      var isLight = i <= 140;
      var sat = isLight ? Math.round(28 + tNorm * 38) : Math.round(42 + tNorm * 34);
      var lig = isLight ? Math.round(96 - (i % 5) * 3) : Math.round(10 + (i % 4) * 3);
      list.push({ id: i + 1, hex: hslToHex(hue, sat, lig), darkText: isLight, tempC: tempC });
    }
    return list;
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
    var lbl = document.getElementById("c7Bg200Label");
    if (lbl) lbl.textContent = "BG #" + c.id + "/200 " + c.hex;
    try { localStorage.setItem(STORE_KEY, String(safe)); } catch (_) {}
  }

  window.c7BgPalette200 = {
    count: COUNT,
    colors: PALETTE,
    apply: applyColor
  };

  function mount() {
    if (!document.body || document.getElementById("c7Bg200Bar")) return;
    var bar = document.createElement("section");
    bar.id = "c7Bg200Bar";
    bar.className = "c7-card";
    bar.style.cssText = "display:grid;grid-template-columns:64px 1fr 64px;gap:6px;align-items:center;";

    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "c7-btn";
    prev.textContent = "Prev";

    var sel = document.createElement("select");
    sel.id = "c7Bg200Select";
    sel.className = "c7-btn";
    sel.setAttribute("aria-label", "Screen background color 1 to 200");
    PALETTE.forEach(function (c, i) {
      var o = document.createElement("option");
      o.value = String(i);
      o.textContent = "#" + c.id + " " + c.tempC + "C " + c.hex;
      sel.appendChild(o);
    });

    var next = document.createElement("button");
    next.type = "button";
    next.className = "c7-btn";
    next.textContent = "Next";

    var saved = 0;
    try { saved = Math.max(0, Math.min(COUNT - 1, parseInt(localStorage.getItem(STORE_KEY) || "0", 10) || 0)); } catch (_) {}
    sel.value = String(saved);

    prev.addEventListener("click", function () {
      var n = (parseInt(sel.value, 10) - 1 + COUNT) % COUNT;
      sel.value = String(n);
      applyColor(n);
    });
    next.addEventListener("click", function () {
      var n = (parseInt(sel.value, 10) + 1) % COUNT;
      sel.value = String(n);
      applyColor(n);
    });
    sel.addEventListener("change", function () {
      applyColor(parseInt(sel.value, 10) || 0);
    });

    bar.appendChild(prev);
    bar.appendChild(sel);
    bar.appendChild(next);
    document.body.insertBefore(bar, document.body.firstChild);
    applyColor(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
