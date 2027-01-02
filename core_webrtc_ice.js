(function () {
  "use strict";

  var TURN_STORE_KEY = "zml_turn_ice_config_v1";
  var DEFAULT_STUN = [
    { urls: "stun:google.com" },
    { urls: "stun:google.com" }
  ];

  function readTurnConfig() {
    try {
      var raw = JSON.parse(localStorage.getItem(TURN_STORE_KEY) || "null");
      if (!raw || !raw.url || !raw.username || !raw.credential) return null;
      return {
        urls: Array.isArray(raw.url) ? raw.url : [String(raw.url).trim()],
        username: String(raw.username).trim(),
        credential: String(raw.credential).trim()
      };
    } catch (_) {
      return null;
    }
  }

  function setTurnConfig(cfg) {
    if (!cfg || !cfg.url || !cfg.username || !cfg.credential) {
      localStorage.removeItem(TURN_STORE_KEY);
      return false;
    }
    localStorage.setItem(TURN_STORE_KEY, JSON.stringify({
      url: cfg.url,
      username: String(cfg.username).trim(),
      credential: String(cfg.credential).trim()
    }));
    return true;
  }

  function getIceServers() {
    var servers = DEFAULT_STUN.slice();
    var turn = readTurnConfig();
    if (turn) servers.push(turn);
    return servers;
  }

  function createPeerConnection(extraConfig) {
    var cfg = Object.assign({
      iceServers: getIceServers(),
      iceCandidatePoolSize: 4
    }, extraConfig || {});
    return new RTCPeerConnection(cfg);
  }

  window.zmlWebRtcIce = {
    getIceServers: getIceServers,
    setTurnConfig: setTurnConfig,
    hasTurn: function () { return Boolean(readTurnConfig()); },
    createPeerConnection: createPeerConnection
  };
})();
