(function () {
  "use strict";

  var WSS_KEY = "zml_pulse_wss_url";
  var API_KEY = "zml_core_api_base";

  function normalizeWss(raw) {
    var val = String(raw || "").trim().replace(/\/+$/, "");
    if (!val) return "";
    if (/^https:\/\//i.test(val)) val = val.replace(/^https:\/\//i, "wss://");
    if (/^http:\/\//i.test(val)) val = val.replace(/^http:\/\//i, "ws://");
    return /^wss?:\/\//i.test(val) ? val : "";
  }

  function toHttpBase(wssUrl) {
    var clean = normalizeWss(wssUrl);
    if (!clean) return "";
    return clean.replace(/^wss:\/\//i, "https://").replace(/^ws:\/\//i, "http://");
  }

  function getConfig() {
    var wssUrl = normalizeWss(localStorage.getItem(WSS_KEY) || "");
    var apiBase = String(localStorage.getItem(API_KEY) || "").trim().replace(/\/+$/, "") || toHttpBase(wssUrl);
    return {
      wssUrl: wssUrl,
      apiBase: apiBase,
      healthUrl: apiBase ? apiBase + "/health" : "",
      historyUrl: function (room) {
        return apiBase ? apiBase + "/history?room=" + encodeURIComponent(String(room || "pulse-room-1")) : "";
      }
    };
  }

  function setEndpoint(rawUrl) {
    var wss = normalizeWss(rawUrl);
    if (!wss) return getConfig();
    localStorage.setItem(WSS_KEY, wss);
    localStorage.setItem(API_KEY, toHttpBase(wss));
    return getConfig();
  }

  async function checkHealth() {
    var cfg = getConfig();
    if (!cfg.healthUrl) return { ok: false, reason: "missing-endpoint" };
    try {
      var res = await fetch(cfg.healthUrl);
      return await res.json();
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || "network-error") };
    }
  }

  window.zmlCoreCloud = {
    WSS_KEY: WSS_KEY,
    API_KEY: API_KEY,
    getConfig: getConfig,
    setEndpoint: setEndpoint,
    checkHealth: checkHealth
  };
})();
