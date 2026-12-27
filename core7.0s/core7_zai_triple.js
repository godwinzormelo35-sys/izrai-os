(function () {
  if (window.__c7ZaiTripleLoaded) return;
  window.__c7ZaiTripleLoaded = true;

  var CACHE_KEY = "c7_zai_cache_v1";
  var DEFAULT_EP = "https://zai-universal-proxya84b.godwinzormelo35.workers.dev";
  var WIKI_REST = "https://en.wikipedia.org/api/rest_v1/page/summary/";

  function readCache(k) {
    try {
      var map = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      return typeof map[k] === "string" ? map[k] : "";
    } catch (e) {
      return "";
    }
  }

  function writeCache(k, val) {
    try {
      var map = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      var keys = Object.keys(map);
      if (keys.length > 40) delete map[keys[0]];
      map[k] = val;
      localStorage.setItem(CACHE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  async function fetchWithTimeout(url, ms) {
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms) : null;
    try {
      return await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  window.core7ZaiLiveSummary = async function (q) {
    var clean = String(q || "").trim();
    if (!clean) return "";
    var cacheKey = clean.toLowerCase();
    var base = String(window.CORE7_OTP_ENDPOINT || DEFAULT_EP).replace(/\/+$/, "");

    for (var attempt = 0; attempt < 2; attempt++) {
      try {
        var r = await fetchWithTimeout(base + "/zai-search?q=" + encodeURIComponent(clean), 7000);
        if (r && r.ok) {
          var d = await r.json();
          if (d && d.ok && d.summary) {
            var out = (d.title ? d.title + ": " : "") + String(d.summary).trim();
            writeCache(cacheKey, out);
            return out;
          }
        }
      } catch (e) {}
    }

    try {
      var slug = clean.replace(/^(what\s+is|who\s+is|define|explain)\s+/i, "").replace(/\?+$/, "").trim() || clean;
      var r2 = await fetchWithTimeout(WIKI_REST + encodeURIComponent(slug.replace(/\s+/g, "_")), 7000);
      if (r2 && r2.ok) {
        var d2 = await r2.json();
        if (d2 && d2.extract) {
          var out2 = (d2.title ? d2.title + ": " : "") + String(d2.extract).trim();
          writeCache(cacheKey, out2);
          return out2;
        }
      }
    } catch (e) {}

    return readCache(cacheKey);
  };

  function paintResult(q, text) {
    var nodes = document.querySelectorAll("div, section, p");
    for (var i = nodes.length - 1; i >= 0; i--) {
      var el = nodes[i];
      var t = el.innerText || "";
      if (t.indexOf("OFFLINE UNIVERSAL NODE") >= 0 && t.length < 280) {
        el.textContent = "";
        var head = document.createElement("div");
        head.style.cssText = "font-size:12px;font-weight:800;color:#34d399;margin-bottom:4px;";
        head.textContent = "LIVE ZAi RESULT (" + q + ")";
        var body = document.createElement("div");
        body.style.cssText = "font-size:12px;color:#e2e8f0;line-height:1.45;";
        body.textContent = text;
        el.appendChild(head);
        el.appendChild(body);
        return true;
      }
    }
    return false;
  }

  document.addEventListener("click", async function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn || (btn.innerText || "").trim().toLowerCase() !== "explore") return;
    var inp = document.querySelector("input[type='text'], input:not([type])");
    var q = inp ? String(inp.value || "").trim() : "";
    if (!q) return;
    var text = await window.core7ZaiLiveSummary(q);
    if (!text || paintResult(q, text)) return;
    var obs = new MutationObserver(function () {
      if (paintResult(q, text)) obs.disconnect();
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(function () { obs.disconnect(); }, 4000);
  }, true);
})();
