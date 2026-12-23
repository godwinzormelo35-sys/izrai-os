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
