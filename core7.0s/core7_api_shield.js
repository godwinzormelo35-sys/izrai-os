(function () {
  const CACHE_PREFIX = "core7_l3_";
  const LOG_KEY = "core7_shield_log";
  const BREAKER_MS = 60000;
  const BREAKER_THRESHOLD = 3;
  const breakers = Object.create(null);

  function readCache(key) {
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function writeCache(key, data) {
    try {
      localStorage.setItem(
        CACHE_PREFIX + key,
        JSON.stringify({ savedAt: Date.now(), data: data })
      );
    } catch (_) {}
  }

  function recordEvent(entry) {
    try {
      const list = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
      list.unshift(Object.assign({ at: Date.now() }, entry));
      localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (_) {}
  }

  function isOpen(id) {
    const b = breakers[id];
    return !!(b && b.openUntil > Date.now());
  }

  function markFail(id) {
    const b = breakers[id] || { count: 0, openUntil: 0 };
    b.count += 1;
    if (b.count >= BREAKER_THRESHOLD) {
      b.openUntil = Date.now() + BREAKER_MS;
      b.count = 0;
    }
    breakers[id] = b;
  }

  function markOk(id) {
    delete breakers[id];
  }

  async function timedFetch(url, options, timeoutMs) {
    const ctrl = new AbortController();
    const timer = setTimeout(function () {
      ctrl.abort();
    }, timeoutMs || 8000);
    try {
      const res = await fetch(url, Object.assign({}, options || {}, { signal: ctrl.signal }));
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  window.core7TripleFetch = async function core7TripleFetch(config) {
    const cfg = config || {};
    const cacheKey = cfg.cacheKey || "default";
    const ttlMs = typeof cfg.ttlMs === "number" ? cfg.ttlMs : 300000;
    const timeoutMs = cfg.timeoutMs || 8000;
    const noRetry = !!cfg.noRetry;

    // L1: Fresh TTL cache-first (0 B over network)
    if (!noRetry && !cfg.forceRefresh && ttlMs > 0) {
      const fresh = readCache(cacheKey);
      if (fresh && Date.now() - fresh.savedAt <= ttlMs) {
        return { ok: true, layer: 1, cached: true, stale: false, status: 200, savedAt: fresh.savedAt, data: fresh.data };
      }
    }

    const candidates = noRetry
      ? [cfg.primary].filter(function (s) { return s && s.url; })
      : [cfg.primary, cfg.secondary].concat(Array.isArray(cfg.extras) ? cfg.extras : []).filter(function (s) { return s && s.url; });

    let lastError = null;
    const online = typeof navigator === "undefined" || navigator.onLine !== false;

    // L2 + L3: Circuit breaker + timed primary/failover attempts
    if (online) {
      for (let i = 0; i < candidates.length; i++) {
        const step = candidates[i];
        const id = step.id || step.url.split("?")[0];
        if (!noRetry && isOpen(id)) {
          lastError = "Circuit open: " + id;
          continue;
        }
        try {
          const res = await timedFetch(step.url, step.options, timeoutMs);
          if (res.status === 401 || res.status === 403) {
            recordEvent({ key: cacheKey, status: res.status, reason: "Auth error" });
            return { ok: false, layer: 3, status: res.status, error: "Check API key" };
          }
          if (!res.ok) {
            markFail(id);
            lastError = "HTTP " + res.status;
            continue;
          }
          const data = step.parse ? await step.parse(res) : await res.json();
          markOk(id);
          if (!noRetry) writeCache(cacheKey, data);
          return { ok: true, layer: 3, attempt: i + 1, status: res.status, data: data };
        } catch (err) {
          markFail(id);
          lastError = err && err.name === "AbortError" ? "Timeout" : String((err && err.message) || err);
        }
      }
    } else {
      lastError = "Offline";
    }

    // L4: Stale cache fallback
    if (!noRetry) {
      const stale = readCache(cacheKey);
      if (stale) {
        recordEvent({ key: cacheKey, layer: 4, reason: lastError });
        return { ok: true, layer: 4, cached: true, stale: true, status: 200, savedAt: stale.savedAt, data: stale.data };
      }
    }

    // L5: Safe structured fallback + local log
    recordEvent({ key: cacheKey, layer: 5, reason: lastError || "Fallback" });
    return {
      ok: false,
      layer: 5,
      status: 0,
      error: lastError || "Offline fallback active",
      data: cfg.offlineFallback !== undefined ? cfg.offlineFallback : null
    };
  };

  window.core7ShieldDiagnostics = function () {
    try {
      return {
        openBreakers: Object.keys(breakers).filter(isOpen),
        recentEvents: JSON.parse(localStorage.getItem(LOG_KEY) || "[]")
      };
    } catch (_) {
      return { openBreakers: [], recentEvents: [] };
    }
  };
})();

(function () {
  var LOG_KEY = 'core7_shield_log';
  function pushLog(kind, detail) {
    try {
      var list = JSON.parse(localStorage.getItem(LOG_KEY) || '[]');
      list.unshift({ at: Date.now(), kind: kind, reason: String(detail || '').slice(0, 160) });
      localStorage.setItem(LOG_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (_) {}
  }
  if (typeof window !== 'undefined' && !window.__core7GlobalShieldBound) {
    window.__core7GlobalShieldBound = true;
    window.addEventListener('error', function (ev) {
      pushLog('window_error', ev && ev.message);
    });
    window.addEventListener('unhandledrejection', function (ev) {
      var r = ev && ev.reason;
      pushLog('unhandled_rejection', (r && r.message) || r);
    });
  }
  window.core7Search = function (query, opts) {
    var o = opts || {};
    var q = String(query || '').trim();
    var key = o.tavilyKey || '';
    var primary = key ? {
      id: 'tavily',
      url: 'https://api.tavily.com/search',
      options: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ api_key: key, query: q, max_results: o.maxResults || 5 })
      }
    } : null;
    var secondary = {
      id: 'duckduckgo',
      url: 'https://api.duckduckgo.com/?q=' + encodeURIComponent(q) + '&format=json&no_html=1'
    };
    return window.core7TripleFetch({
      cacheKey: 'search_' + q.toLowerCase().slice(0, 64),
      ttlMs: typeof o.ttlMs === 'number' ? o.ttlMs : 600000,
      forceRefresh: !!o.forceRefresh,
      primary: primary || secondary,
      secondary: primary ? secondary : null,
      offlineFallback: { query: q, results: [], offline: true }
    });
  };
  window.core7AskAI = function (prompt, opts) {
    var o = opts || {};
    var text = String(prompt || '').trim();
    var groqKey = o.groqKey || '';
    var geminiKey = o.geminiKey || '';
    var primary = groqKey ? {
      id: 'groq',
      url: 'https://api.groq.com/openai/v1/chat/completions',
      options: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + groqKey },
        body: JSON.stringify({ model: o.groqModel || 'llama-3.1-8b-instant', messages: [{ role: 'user', content: text }] })
      }
    } : null;
    var secondary = geminiKey ? {
      id: 'gemini',
      url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(geminiKey),
      options: {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: text }] }] })
      }
    } : null;
    return window.core7TripleFetch({
      cacheKey: 'ai_' + text.toLowerCase().slice(0, 64),
      ttlMs: typeof o.ttlMs === 'number' ? o.ttlMs : 600000,
      forceRefresh: !!o.forceRefresh,
      primary: primary || secondary,
      secondary: primary ? secondary : null,
      offlineFallback: { prompt: text, reply: '', offline: true }
    });
  };
})();
