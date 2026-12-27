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
      '<img src="./assets/zormelocore7_os_logo.png" alt="ZorMeLoCoRe7.OS" ' +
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
