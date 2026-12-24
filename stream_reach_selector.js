(function () {
  function hasExpiringToken(url) {
    return /[?&](token|Policy|Signature|Key-Pair-Id|expires|exp)=/i.test(String(url || ""));
  }

  function inferStreamBitrate(station) {
    var s = station || {};
    var reported = Number(s.bitrate || 0);
    if (reported > 0) return reported;
    var url = String(s.url_resolved || s.url || "");
    var match = url.match(/(?:^|[\/_\-.])(32|48|64|96|128|192|256|320)k(?:[\/_\-.?]|$)/i);
    if (match) return Number(match[1]);
    if (/format=aac/i.test(url)) return 64;
    return 0;
  }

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
      id: "audio-32k",
      label: "32 kbps Mono Audio Commentary (~14 MB/hr)",
      maxKbps: 32
    };
    if (score >= 0.72) {
      tier = {
        id: "tv-720p-hls",
        label: "720p HLS + 96 kbps AAC",
        maxKbps: 2200
      };
    } else if (score >= 0.48) {
      tier = {
        id: "tv-360p-hls",
        label: "360p Village HLS + 64 kbps AAC",
        maxKbps: 750
      };
    } else if (score >= 0.25) {
      tier = {
        id: "tv-240p-hls",
        label: "240p Ultra-Light HLS + 48 kbps AAC",
        maxKbps: 360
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

  function rankStreamsForReach(stations, opts) {
    var targetMax = pickStreamTier(opts).tier.maxKbps;
    return (Array.isArray(stations) ? stations.slice() : [])
      .map(function (st) {
        var url = String((st && (st.url_resolved || st.url)) || "");
        var kbps = inferStreamBitrate(st);
        var expiring = hasExpiringToken(url);
        return {
          station: st,
          url: url,
          inferredKbps: kbps,
          expiringToken: expiring,
          fitsBudget: kbps > 0 && kbps <= Math.max(64, targetMax)
        };
      })
      .sort(function (a, b) {
        if (a.expiringToken !== b.expiringToken) return a.expiringToken ? 1 : -1;
        if (a.fitsBudget !== b.fitsBudget) return a.fitsBudget ? -1 : 1;
        return (a.inferredKbps || 999) - (b.inferredKbps || 999);
      });
  }

  window.ZML_STREAM_REACH = Object.freeze({
    pickStreamTier: pickStreamTier,
    pickMatchMode: pickStreamTier,
    inferStreamBitrate: inferStreamBitrate,
    hasExpiringToken: hasExpiringToken,
    rankStreamsForReach: rankStreamsForReach
  });
})();
