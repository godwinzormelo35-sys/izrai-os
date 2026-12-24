(function () {
  var eng = window.C7_TV_ENGINE || Object.freeze({ K: 10, kernel: 70, Z_uc: 0.497 });
  var TV_NEWS_URL = "https://iptv-org." + "github.io/iptv/categories/news.m3u";
  var RB_NEWS_MIRRORS = [
    "https://de1.api." + "radio-browser.info/json/stations/bytagexact/news?hidebroken=true&order=votes&reverse=true&limit=160",
    "https://nl1.api." + "radio-browser.info/json/stations/bytagexact/news?hidebroken=true&order=votes&reverse=true&limit=160",
    "https://at1.api." + "radio-browser.info/json/stations/bytagexact/news?hidebroken=true&order=votes&reverse=true&limit=160"
  ];
  var CACHE_KEY = "c7_world_news_auto_v1";
  var LOCAL_SKIP = /(\b(local|municipal|county|parish|township|community access|peg)\b|\[geo-blocked\]|geo-blocked)/i;

  var channels = [];
  var activeKind = "all";
  var activeLang = "ALL";
  var scanTimer = null;

  function esc(v) {
    return String(v || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normKey(url) {
    return String(url || "").trim().toLowerCase()
      .replace(/^https?:\/\//, "")
      .split("?")[0]
      .replace(/\/+$/, "");
  }

  function intlLabel(name, cc, lang, kind) {
    var c = String(cc || "INT").trim().toUpperCase() || "INT";
    var l = String(lang || "MUL").split(/[;,]/)[0].trim().toUpperCase() || "MUL";
    var k = kind === "tv" ? "NEWS TV" : "NEWS RADIO";
    return "[WORLD • " + c + " • " + l + " • " + k + "] " + String(name || "International News").trim();
  }

  function scoreChannel(kbps, hasHttpsLogo, votes, isHd) {
    var br = Math.min(Number(kbps || 0), 320) / 320;
    var raw = br * (eng.K * eng.Z_uc)
      + (hasHttpsLogo ? 2.2 : 0)
      + (isHd ? 0.6 : 0)
      + Math.min(2.23, Math.log10(Number(votes || 0) + 1));
    return Number(Math.min(eng.K, Math.max(0, raw)).toFixed(2));
  }

  function parseNewsM3u(text) {
    var lines = String(text || "").split(/\r?\n/);
    var out = [];
    var meta = null;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (line.indexOf("#EXTINF:") === 0) {
        var lm = line.match(/tvg-logo="([^"]+)"/i);
        var cm = line.match(/tvg-country="([^"]+)"/i);
        var lgm = line.match(/tvg-language="([^"]+)"/i);
        var comma = line.lastIndexOf(",");
        var rawName = comma >= 0 ? line.slice(comma + 1).trim() : "World News TV";
        if (LOCAL_SKIP.test(rawName)) {
          meta = null;
          continue;
        }
        var cc = (cm ? cm[1].split(";")[0] : "INT").trim().toUpperCase() || "INT";
        var lg = (lgm ? lgm[1].split(";")[0] : "MUL").trim().toUpperCase() || "MUL";
        var logo = lm ? lm[1].trim() : "";
        var isHd = /\b(1080p|720p|4k|uhd|hd)\b/i.test(rawName);
        meta = { rawName: rawName, cc: cc, lg: lg, logo: /^https:\/\//i.test(logo) ? logo : "", isHd: isHd };
      } else if (line.indexOf("#") !== 0 && meta) {
        out.push({
          id: "wn_tv_" + normKey(line).slice(0, 48),
          kind: "tv",
          country: meta.cc,
          language: meta.lg,
          name: meta.rawName,
          displayLabel: intlLabel(meta.rawName, meta.cc, meta.lg, "tv"),
          streamUrl: line,
          poster: meta.logo,
          score: scoreChannel(meta.isHd ? 320 : 220, !!meta.logo, 60, meta.isHd)
        });
        meta = null;
      }
    }
    return out;
  }

  function fetchRbMirror(idx) {
    if (idx >= RB_NEWS_MIRRORS.length) return Promise.resolve([]);
    return fetch(RB_NEWS_MIRRORS[idx])
      .then(function (r) { return r.ok ? r.json() : fetchRbMirror(idx + 1); })
      .catch(function () { return fetchRbMirror(idx + 1); });
  }

  function discoverGlobalNews() {
    var tvReq = fetch(TV_NEWS_URL)
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(parseNewsM3u)
      .catch(function () { return []; });

    var rbReq = fetchRbMirror(0)
      .then(function (list) {
        return (Array.isArray(list) ? list : [])
          .filter(function (st) {
            var nm = String((st && st.name) || "");
            return st && (st.url_resolved || st.url) && !LOCAL_SKIP.test(nm);
          })
          .map(function (st) {
            var cc = String(st.countrycode || "INT").toUpperCase();
            var lg = String(st.languagecodes || st.language || "MUL").split(",")[0].toUpperCase() || "MUL";
            var logo = String(st.favicon || "").trim();
            var httpsLogo = /^https:\/\//i.test(logo) ? logo : "";
            return {
              id: "wn_rb_" + (st.stationuuid || normKey(st.url_resolved || st.url).slice(0, 40)),
              kind: "radio",
              country: cc,
              language: lg,
              name: st.name || "World News Radio",
              displayLabel: intlLabel(st.name, cc, lg, "radio"),
              streamUrl: st.url_resolved || st.url,
              poster: httpsLogo,
              score: scoreChannel(st.bitrate || 0, !!httpsLogo, st.votes || 0, false)
            };
          });
      })
      .catch(function () { return []; });

    return Promise.all([tvReq, rbReq]).then(function (parts) {
      var seen = {};
      var tvList = parts[0].filter(function (it) {
        var k = normKey(it.streamUrl);
        if (!k || seen[k]) return false;
        seen[k] = true;
        return true;
      }).sort(function (a, b) { return b.score - a.score; }).slice(0, 180);
      var rbList = parts[1].filter(function (it) {
        var k = normKey(it.streamUrl);
        if (!k || seen[k]) return false;
        seen[k] = true;
        return true;
      }).sort(function (a, b) { return b.score - a.score; }).slice(0, 140);
      var merged = tvList.concat(rbList).sort(function (a, b) { return b.score - a.score; });
      try {
        if (merged.length && typeof localStorage !== "undefined") {
          localStorage.setItem(CACHE_KEY, JSON.stringify({
            scope: "WORLD",
            rulerK: eng.K,
            updatedAt: new Date().toISOString(),
            channels: merged.slice(0, 320)
          }));
        }
      } catch (e) {}
      if (!merged.length && typeof localStorage !== "undefined") {
        try {
          var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
          if (cached && Array.isArray(cached.channels)) return cached.channels;
        } catch (e) {}
      }
      return merged.slice(0, 320);
    });
  }

  function playNewsChannel(ch) {
    var stage = document.getElementById("c7WnStage");
    if (!stage || !ch) return;
    var url = esc(ch.streamUrl);
    var poster = ch.poster ? ' poster="' + esc(ch.poster) + '"' : "";
    var header = '<div style="font-size:11.5px;font-weight:800;color:#38bdf8;margin-bottom:6px;word-break:break-word;">'
      + esc(ch.displayLabel) + ' • ' + ch.score + '/' + eng.K + '</div>';
    if (ch.kind === "tv") {
      stage.innerHTML = header + '<video src="' + url + '"' + poster + ' controls playsinline autoplay style="width:100%;max-height:48vh;background:#000;border-radius:10px;display:block;"></video>';
    } else {
      stage.innerHTML = header + '<audio src="' + url + '" controls autoplay style="width:100%;display:block;"></audio>';
    }
  }

  function renderNewsList() {
    var rowsEl = document.getElementById("c7WnRows");
    if (!rowsEl) return;
    var filtered = channels.filter(function (ch) {
      var okKind = activeKind === "all" || ch.kind === activeKind;
      var okLang = activeLang === "ALL" || ch.language === activeLang;
      return okKind && okLang;
    });
    if (!filtered.length) {
      rowsEl.innerHTML = '<div style="padding:12px;color:#94a3b8;font-size:12px;">No international news channels match the active filter.</div>';
      return;
    }
    rowsEl.innerHTML = filtered.slice(0, 140).map(function (ch, idx) {
      var badge = ch.poster
        ? '<img src="' + esc(ch.poster) + '" alt="" style="width:32px;height:32px;object-fit:contain;border-radius:6px;background:#0f172a;flex-shrink:0;">'
        : '<div style="width:32px;height:32px;border-radius:6px;background:#1e293b;color:#38bdf8;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;flex-shrink:0;">' + (ch.kind === "tv" ? "TV" : "FM") + '</div>';
      return '<button type="button" data-wn-idx="' + idx + '" style="display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:8px 10px;color:#f8fafc;">'
        + badge
        + '<div style="flex:1;min-width:0;font-size:11.5px;font-weight:700;line-height:1.35;word-break:break-word;">' + esc(ch.displayLabel) + '</div>'
        + '<div style="font-size:11px;font-weight:800;color:#34d399;flex-shrink:0;">' + ch.score + '/' + eng.K + '</div>'
        + '</button>';
    }).join("");
    rowsEl.querySelectorAll("[data-wn-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        playNewsChannel(filtered[Number(btn.getAttribute("data-wn-idx"))]);
      });
    });
  }

  function runAutoScan() {
    var status = document.getElementById("c7WnStatus");
    if (status) status.textContent = "Auto-detecting international news channels worldwide...";
    return discoverGlobalNews().then(function (list) {
      channels = list;
      var langs = { ALL: true };
      channels.forEach(function (c) { if (c.language) langs[c.language] = true; });
      var sel = document.getElementById("c7WnLang");
      if (sel) {
        var prev = activeLang;
        sel.innerHTML = Object.keys(langs).sort().slice(0, 40).map(function (code) {
          return '<option value="' + esc(code) + '">' + (code === "ALL" ? "WORLD (All ISO Langs)" : esc(code)) + '</option>';
        }).join("");
        sel.value = langs[prev] ? prev : "ALL";
        activeLang = sel.value;
      }
      var tvCount = channels.filter(function (c) { return c.kind === "tv"; }).length;
      var rbCount = channels.filter(function (c) { return c.kind === "radio"; }).length;
      if (status) {
        status.textContent = "WORLD LIVE: " + channels.length + " detected (" + tvCount + " TV, " + rbCount + " Radio) • K = " + eng.K + " • " + new Date().toISOString().slice(11, 19) + "Z";
      }
      renderNewsList();
      if (channels.length && document.getElementById("c7WnStage") && !document.getElementById("c7WnStage").querySelector("video,audio")) {
        playNewsChannel(channels[0]);
      }
      return channels;
    });
  }

  function openWorldNewsAuto() {
    document.documentElement.setAttribute("data-core7-view", "worldnews");
    var hs = document.getElementById("homeScreen");
    if (hs) hs.style.display = "none";
    var host = document.getElementById("c7WorldNewsScreen");
    if (!host) {
      host = document.createElement("div");
      host.id = "c7WorldNewsScreen";
      document.body.appendChild(host);
    }
    host.style.display = "block";
    host.innerHTML = '<div style="padding:12px;background:#020617;color:#f8fafc;min-height:100vh;">'
      + '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">'
      + '<button type="button" id="c7WnBack" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px 11px;font-weight:800;">Back</button>'
      + '<div style="font-size:14.5px;font-weight:800;flex:1;">WORLD NEWS • AUTO-DETECT</div>'
      + '<button type="button" id="c7WnRescan" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:7px 10px;font-size:11.5px;font-weight:800;">Scan</button>'
      + '</div>'
      + '<div id="c7WnStage" style="background:#0b1220;border:1px solid #1e293b;border-radius:10px;padding:10px;margin-bottom:8px;font-size:12px;color:#94a3b8;">Scanning global news streams...</div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">'
      + '<button type="button" data-wn-kind="all" style="background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;">All</button>'
      + '<button type="button" data-wn-kind="tv" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;">News TV</button>'
      + '<button type="button" data-wn-kind="radio" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:11.5px;font-weight:800;">News Radio</button>'
      + '<select id="c7WnLang" style="flex:1;min-width:130px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11.5px;"><option value="ALL">WORLD (All ISO Langs)</option></select>'
      + '</div>'
      + '<div id="c7WnStatus" style="font-size:11px;color:#38bdf8;margin-bottom:8px;"></div>'
      + '<div id="c7WnRows" style="display:flex;flex-direction:column;gap:6px;"></div>'
      + '</div>';

    document.getElementById("c7WnBack").addEventListener("click", function () {
      if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
      host.style.display = "none";
      document.documentElement.setAttribute("data-core7-view", "home");
      if (hs) hs.style.display = "";
    });
    document.getElementById("c7WnRescan").addEventListener("click", runAutoScan);
    document.getElementById("c7WnLang").addEventListener("change", function (e) {
      activeLang = e.target.value;
      renderNewsList();
    });
    host.querySelectorAll("[data-wn-kind]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeKind = btn.getAttribute("data-wn-kind");
        renderNewsList();
      });
    });

    runAutoScan();
    if (scanTimer) clearInterval(scanTimer);
    scanTimer = setInterval(runAutoScan, 300000);
  }

  window.C7_WORLD_NEWS_AUTO = Object.freeze({
    engine: eng,
    discoverGlobalNews: discoverGlobalNews,
    open: openWorldNewsAuto
  });
  window.openWorldNewsAuto = openWorldNewsAuto;

  function mountWorldNewsTrigger() {
    if (document.getElementById("c7WnLaunchBtn")) return;
    var btn = document.createElement("button");
    btn.id = "c7WnLaunchBtn";
    btn.type = "button";
    btn.textContent = "World News";
    btn.style.cssText = "position:fixed;right:12px;bottom:14px;z-index:99990;background:#10b981;color:#042f2e;border:1px solid #34d399;border-radius:999px;padding:9px 14px;font-size:12px;font-weight:800;box-shadow:0 4px 14px rgba(0,0,0,0.45);";
    btn.addEventListener("click", openWorldNewsAuto);
    document.body.appendChild(btn);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountWorldNewsTrigger);
  } else {
    mountWorldNewsTrigger();
  }
})();
