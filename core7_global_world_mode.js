/* Core7.OS Borderless Global Multi-Region, Multi-Language & Universal Country-Code Engine (0B Server Disk) */
(function () {
  var REGIONS = {
    AUTO:     { label: "🌍 Auto-Detect (Global)", tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC", code: "+233", cur: "USD", rate: 1.0, sym: "$", tvCat: "ALL" },
    GHANA:    { label: "🇬🇭 Accra, Ghana (HQ)",   tz: "Africa/Accra",        code: "+233", cur: "GHS", rate: 15.8, sym: "₵", tvCat: "AFRICA" },
    AFRICA:   { label: "🌍 Pan-Africa Hub",       tz: "Africa/Lagos",        code: "+234", cur: "USD", rate: 1.0,  sym: "$", tvCat: "AFRICA" },
    EUROPE:   { label: "🇪🇺 Europe & UK",         tz: "Europe/London",       code: "+44",  cur: "EUR", rate: 0.92, sym: "€", tvCat: "EUROPE" },
    AMERICAS: { label: "🌎 North & South America",tz: "America/New_York",    code: "+1",   cur: "USD", rate: 1.0,  sym: "$", tvCat: "AMERICAS" },
    ASIA:     { label: "🌏 Asia-Pacific",         tz: "Asia/Tokyo",          code: "+81",  cur: "USD", rate: 1.0,  sym: "$", tvCat: "ASIA" }
  };

  var LANGS = [
    { code: "en-US", label: "English" },
    { code: "fr-FR", label: "Français" },
    { code: "es-ES", label: "Español" },
    { code: "pt-BR", label: "Português" },
    { code: "ar-SA", label: "العربية" },
    { code: "hi-IN", label: "हिन्दी" },
    { code: "zh-CN", label: "中文" }
  ];

  var curRegion = localStorage.getItem("core7_world_region") || "AUTO";
  var curLang = localStorage.getItem("core7_world_lang") || "en-US";

  window.ZUMS_WORLD_CONFIG = {
    region: curRegion,
    lang: curLang,
    info: REGIONS[curRegion] || REGIONS.AUTO
  };

  window.zmlSetWorldRegion = function (rKey) {
    if (!REGIONS[rKey]) return;
    curRegion = rKey;
    localStorage.setItem("core7_world_region", rKey);
    window.ZUMS_WORLD_CONFIG.region = rKey;
    window.ZUMS_WORLD_CONFIG.info = REGIONS[rKey];

    // Sync default country dialing code in PULSE-70 if user still has placeholder
    try {
      var p = JSON.parse(localStorage.getItem("core7_user_profile") || "null");
      if (p && (!p.phone || p.phone.indexOf("000 0070") !== -1)) {
        p.phone = REGIONS[rKey].code + " 70 000 0070";
        localStorage.setItem("core7_user_profile", JSON.stringify(p));
      }
    } catch (e) {}

    updateWorldBar();
  };

  window.zmlSetWorldLang = function (lCode) {
    curLang = lCode;
    localStorage.setItem("core7_world_lang", lCode);
    window.ZUMS_WORLD_CONFIG.lang = lCode;
    updateWorldBar();
  };

  function updateWorldBar() {
    var bar = document.getElementById("core7GlobalWorldBar");
    if (!bar) return;
    var info = REGIONS[curRegion] || REGIONS.AUTO;
    var localTime = "";
    try {
      localTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", timeZone: info.tz });
    } catch (e) {
      localTime = new Date().toISOString().slice(11, 16) + " UTC";
    }

    bar.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;background:#041318;border:1px solid #0284c7;border-radius:8px;padding:6px 9px;margin:6px auto;max-width:760px;font-family:sans-serif;color:#f8fafc;">' +
        '<div style="font-size:10px;font-weight:800;color:#38bdf8;">' +
          '<span class=\"c7-pulse-node-only\">' + '🌐 PULSE NODE: <span style="color:#34d399;">' + info.tz + ' (' + localTime + ')</span> • HQ: Accra, Ghana' + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:5px;align-items:center;">' +
          '<select onchange="window.zmlSetWorldRegion(this.value)" style="padding:4px 6px;border-radius:5px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:10px;font-weight:700;">' +
            Object.keys(REGIONS).map(function (k) {
              return '<option value="' + k + '"' + (curRegion === k ? " selected" : "") + '>' + REGIONS[k].label + '</option>';
            }).join("") +
          '</select>' +
          '<select onchange="window.zmlSetWorldLang(this.value)" style="padding:4px 6px;border-radius:5px;border:1px solid #334155;background:#0f172a;color:#7ce8ff;font-size:10px;font-weight:700;">' +
            LANGS.map(function (l) {
              return '<option value="' + l.code + '"' + (curLang === l.code ? " selected" : "") + '>' + l.label + '</option>';
            }).join("") +
          '</select>' +
        '</div>' +
      '</div>';
  }

  setInterval(function () {
    if (!document.getElementById("core7GlobalWorldBar") && document.body) {
      var bar = document.createElement("div");
      bar.id = "core7GlobalWorldBar";
      ((document.getElementById("pulseList") || document.querySelector("#screenBody") || document.body).appendChild(bar));
    }
    updateWorldBar();
  }, 1500);
})();
