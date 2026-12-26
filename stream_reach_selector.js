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

window.C7_STATION_ENGINE = (function () {
  var eng = window.C7_TV_ENGINE || { K: 10, kernel: 70, Z_uc: 0.497 };
  function scoreStation(st) {
    var kbps = (window.ZML_STREAM_REACH && typeof window.ZML_STREAM_REACH.inferStreamBitrate === "function")
      ? Number(window.ZML_STREAM_REACH.inferStreamBitrate(st) || 0)
      : Number((st && st.bitrate) || 0);
    var logo = String((st && (st.favicon || st.logo)) || "").trim();
    var hasHttpsLogo = /^https:\/\//i.test(logo);
    var votes = Number((st && st.votes) || 0);
    var raw = (Math.min(kbps, 320) / 320) * (eng.K * eng.Z_uc)
      + (hasHttpsLogo ? 2.5 : 0)
      + Math.min(2.53, Math.log10(votes + 1));
    return Number(Math.min(eng.K, Math.max(0, raw)).toFixed(2));
  }
  function fetchByCountry(iso2, limit) {
    var code = String(iso2 || "GH").trim().toUpperCase().slice(0, 2);
    var lim = Math.min(200, Math.max(10, Number(limit || 60)));
    var url = "https://de1.api.radio-browser.info/json/stations/bycountrycodeexact/" + encodeURIComponent(code)
      + "?hidebroken=true&order=bitrate&reverse=true&limit=" + lim;
    return fetch(url)
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        return (Array.isArray(list) ? list : [])
          .filter(function (st) { return st && (st.url_resolved || st.url); })
          .map(function (st) {
            var logo = String(st.favicon || "").trim();
            return {
              id: st.stationuuid || st.name,
              name: st.name || "Live Station",
              country: st.countrycode || code,
              language: st.languagecodes || st.language || "",
              streamUrl: st.url_resolved || st.url,
              poster: /^https:\/\//i.test(logo) ? logo : "",
              bitrate: Number(st.bitrate || 0),
              qualityScore: scoreStation(st)
            };
          })
          .sort(function (a, b) { return b.qualityScore - a.qualityScore; });
      })
      .catch(function () { return []; });
  }
  return Object.freeze({ engine: eng, scoreStation: scoreStation, fetchByCountry: fetchByCountry });
})();

window.C7_STATION_MULTI = (function () {
  var eng = window.C7_TV_ENGINE || { K: 10, kernel: 70, Z_uc: 0.497 };
  var RB_BASE = "https://de1.api.radio-browser.info/json/stations/bycountrycodeexact/";
  var TV_BASE = "https://iptv-org.github.io/iptv/countries/";
  var CACHE_PREFIX = "c7_stations_iso2_v1_";
  function normStreamKey(u) {
    return String(u || "").trim().toLowerCase().replace(/^https?:\/\//, "").split("?")[0].replace(/\/+$/, "");
  }
  function parseM3u(text, iso2) {
    var lines = String(text || "").split(/\r?\n/), out = [], meta = null;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.indexOf("#EXTINF:") === 0) {
        var lm = line.match(/tvg-logo="([^"]+)"/i);
        var comma = line.lastIndexOf(",");
        var logo = lm ? lm[1].trim() : "";
        meta = { name: (comma >= 0 ? line.slice(comma + 1).trim() : "") || "Live TV", poster: /^https:\/\//i.test(logo) ? logo : "", country: iso2 };
      } else if (line.indexOf("#") !== 0 && meta) {
        out.push({
          id: "tv_" + normStreamKey(line).slice(0, 48),
          name: meta.name, country: iso2, kind: "tv", language: "",
          streamUrl: line, poster: meta.poster, bitrate: 1200,
          qualityScore: (window.C7_STATION_ENGINE && typeof window.C7_STATION_ENGINE.scoreStation === "function")
            ? window.C7_STATION_ENGINE.scoreStation({ bitrate: 320, favicon: meta.poster, votes: 25 })
            : Number(Math.min(eng.K, eng.K * eng.Z_uc + (meta.poster ? 2.5 : 0)).toFixed(2))
        });
        meta = null;
      }
    }
    return out;
  }
  function fetchAllByCountry(iso2, limit) {
    var code = String(iso2 || "GH").trim().toUpperCase().slice(0, 2);
    var lim = Math.min(300, Math.max(20, Number(limit || 120)));
    var rbReq = fetch(RB_BASE + encodeURIComponent(code) + "?hidebroken=true&order=bitrate&reverse=true&limit=" + lim)
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        return (Array.isArray(list) ? list : []).filter(function (st) { return st && (st.url_resolved || st.url); }).map(function (st) {
          var logo = String(st.favicon || "").trim();
          return {
            id: st.stationuuid || st.name, name: st.name || "Live Radio",
            country: st.countrycode || code, kind: "radio",
            language: st.languagecodes || st.language || "",
            streamUrl: st.url_resolved || st.url,
            poster: /^https:\/\//i.test(logo) ? logo : "",
            bitrate: Number(st.bitrate || 0),
            qualityScore: (window.C7_STATION_ENGINE && typeof window.C7_STATION_ENGINE.scoreStation === "function")
              ? window.C7_STATION_ENGINE.scoreStation(st) : 0
          };
        });
      }).catch(function () { return []; });
    var tvReq = fetch(TV_BASE + encodeURIComponent(code.toLowerCase()) + ".m3u")
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (txt) { return parseM3u(txt, code); })
      .catch(function () { return []; });
    return Promise.all([rbReq, tvReq]).then(function (parts) {
      var seen = {}, merged = [];
      parts[0].concat(parts[1]).forEach(function (item) {
        var key = normStreamKey(item.streamUrl);
        if (!key || seen[key]) return;
        seen[key] = true;
        merged.push(item);
      });
      merged.sort(function (a, b) { return b.qualityScore - a.qualityScore; });
      var sliced = merged.slice(0, lim);
      try {
        if (sliced.length && typeof localStorage !== "undefined") {
          localStorage.setItem(CACHE_PREFIX + code, JSON.stringify({ country: code, rulerK: eng.K, updatedAt: new Date().toISOString(), stations: sliced }));
        }
      } catch (e) {}
      return sliced;
    });
  }
  return Object.freeze({ engine: eng, normStreamKey: normStreamKey, parseM3u: parseM3u, fetchAllByCountry: fetchAllByCountry });
})();

window.C7_GLOBAL_TV_RADIO = (function () {
  var eng = window.C7_TV_ENGINE || { K: 10, kernel: 70, Z_uc: 0.497 };
  var RB_TOP = "https://de1.api.radio-browser.info/json/stations/topvote/";
  var TV_WORLD = "https://iptv-org.github.io/iptv/index.m3u";

  function formatGlobalLabel(name, isoCountry, isoLang, kind) {
    var c = String(isoCountry || "INT").trim().toUpperCase();
    var l = String(isoLang || "MUL").split(",")[0].trim().toUpperCase() || "MUL";
    var k = String(kind || "TV").toUpperCase();
    return "[WORLD • " + c + " • " + l + " • " + k + "] " + String(name || "International Station").trim();
  }

  function fetchGlobal(limit) {
    var lim = Math.min(400, Math.max(40, Number(limit || 200)));
    var rbReq = fetch(RB_TOP + lim + "?hidebroken=true")
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        return (Array.isArray(list) ? list : [])
          .filter(function (st) { return st && (st.url_resolved || st.url); })
          .map(function (st) {
            var cc = String(st.countrycode || "INT").toUpperCase();
            var lg = String(st.languagecodes || st.language || "MUL").split(",")[0].toUpperCase() || "MUL";
            var logo = String(st.favicon || "").trim();
            var score = (window.C7_STATION_ENGINE && typeof window.C7_STATION_ENGINE.scoreStation === "function")
              ? window.C7_STATION_ENGINE.scoreStation(st)
              : Number(Math.min(eng.K, eng.K * eng.Z_uc).toFixed(2));
            return {
              id: st.stationuuid || st.name,
              scope: "WORLD",
              country: cc,
              language: lg,
              kind: "radio",
              name: st.name || "International Radio",
              displayLabel: formatGlobalLabel(st.name, cc, lg, "RADIO"),
              streamUrl: st.url_resolved || st.url,
              poster: /^https:\/\//i.test(logo) ? logo : "",
              qualityScore: score
            };
          });
      })
      .catch(function () { return []; });

    var tvReq = fetch(TV_WORLD)
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (txt) {
        var lines = String(txt || "").split(/\r?\n/), out = [], meta = null;
        for (var i = 0; i < lines.length && out.length < lim; i++) {
          var line = lines[i].trim();
          if (line.indexOf("#EXTINF:") === 0) {
            var lm = line.match(/tvg-logo="([^"]+)"/i);
            var cm = line.match(/tvg-country="([^"]+)"/i);
            var lgm = line.match(/tvg-language="([^"]+)"/i);
            var comma = line.lastIndexOf(",");
            var rawName = comma >= 0 ? line.slice(comma + 1).trim() : "International TV";
            var cc = (cm ? cm[1].split(";")[0] : "INT").trim().toUpperCase() || "INT";
            var lg = (lgm ? lgm[1].split(";")[0] : "MUL").trim().toUpperCase() || "MUL";
            var logo = lm ? lm[1].trim() : "";
            meta = { rawName: rawName, cc: cc, lg: lg, logo: /^https:\/\//i.test(logo) ? logo : "" };
          } else if (line && line.indexOf("#") !== 0 && meta) {
            out.push({
              id: "world_tv_" + out.length,
              scope: "WORLD",
              country: meta.cc,
              language: meta.lg,
              kind: "tv",
              name: meta.rawName,
              displayLabel: formatGlobalLabel(meta.rawName, meta.cc, meta.lg, "TV"),
              streamUrl: line,
              poster: meta.logo,
              qualityScore: Number(Math.min(eng.K, eng.K * eng.Z_uc + (meta.logo ? 2.5 : 0) + 1.41).toFixed(2))
            });
            meta = null;
          }
        }
        return out;
      })
      .catch(function () { return []; });

    return Promise.all([rbReq, tvReq]).then(function (parts) {
      var seen = {}, merged = [];
      parts[0].concat(parts[1]).forEach(function (it) {
        var key = String(it.streamUrl || "").toLowerCase().replace(/^https?:\/\//, "").split("?")[0];
        if (!key || seen[key]) return;
        seen[key] = true;
        merged.push(it);
      });
      merged.sort(function (a, b) { return b.qualityScore - a.qualityScore; });
      return merged;
    });
  }

  return Object.freeze({ engine: eng, formatGlobalLabel: formatGlobalLabel, fetchGlobal: fetchGlobal });
})();

