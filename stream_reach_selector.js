(function () {
  function pickStreamTier(opts) {
    var o = opts || {};
    var tauS = Math.max(0, Number(o.latencyMs || 120) / 1000);
    var lambda = Math.max(0, Number(o.lambda || 1.2));
    var sg = Math.max(1e-6, Number(o.sg || 0.00116));
    var ppWhole = Math.min(100, Math.max(0, Math.round(Number(o.pp ?? 100))));

    var gamma = Math.exp(-lambda * tauS);
    var sgRatio = sg / 0.00116;
    var score = gamma * (ppWhole / 100);

    var tier = {
      id: "audio-64k",
      label: "64 kbps AAC (Low-Bandwidth Global)",
      maxKbps: 64
    };
    if (score >= 0.72) {
      tier = {
        id: "tv-720p-hls",
        label: "720p HLS + 128 kbps AAC (High Reach)",
        maxKbps: 2500
      };
    } else if (score >= 0.42) {
      tier = {
        id: "audio-128k",
        label: "128 kbps AAC / 480p HLS (Balanced)",
        maxKbps: 900
      };
    }

    return {
      tier: tier,
      gamma: Number(gamma.toFixed(4)),
      sg: Number(sg.toFixed(5)),
      sgRatio: Number(sgRatio.toFixed(4)),
      ppWhole: ppWhole,
      score: Number(score.toFixed(4))
    };
  }

  window.ZML_STREAM_REACH = Object.freeze({ pickStreamTier: pickStreamTier });
})();
