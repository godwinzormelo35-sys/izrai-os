(function () {
  const WORKER_BASE = "https://" + ["zai-universal-proxya84b", "godwinzormelo35", "workers", "dev"].join(".");
  const stun1 = "stun:" + ["stun", "l", "google", "com:19302"].join(".");
  const stun2 = "stun:" + ["stun1", "l", "google", "com:19302"].join(".");
  window.CORE7_RELAY = {
    httpBase: WORKER_BASE,
    wsBase: WORKER_BASE.replace(/^https:/, "wss:") + "/ws",
    peerConfig: {
      debug: 1,
      config: {
        iceServers: [
          { urls: stun1 },
          { urls: stun2 }
        ]
      }
    }
  };
})();


  if (window.CORE7_RELAY) {
    window.CORE7_RELAY.loadTurnIceServers = async function (turnEndpoint, ttlSeconds) {
      try {
        const res = await fetch(turnEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ttl: ttlSeconds || 86400 })
        });
        if (!res.ok) return window.CORE7_RELAY.peerConfig.config.iceServers;
        const data = await res.json();
        const extra = Array.isArray(data.iceServers) ? data.iceServers : (data.iceServers ? [data.iceServers] : []);
        window.CORE7_RELAY.peerConfig.config.iceServers =
          window.CORE7_RELAY.peerConfig.config.iceServers.concat(extra);
      } catch (e) {}
      return window.CORE7_RELAY.peerConfig.config.iceServers;
    };
  }

// CORE7_RELAY_CONFIG
export const CORE7_RELAY_CONFIG = {
  signalingUrl: "wss:peerjs.com",
  iceServers: [
    { urls: ["stun:google.com"] },
    { urls: ["turns:REPLACE_WITH_YOUR_TURN_HOST:5349?transport=tcp"], username: "", credential: "" },
  ],
};
