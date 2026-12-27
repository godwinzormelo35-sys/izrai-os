(function () {
  if (window.core7TripleFetch) return;

  const CACHE_PREFIX = "core7_l3_";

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
    const cacheKey = config.cacheKey || "default";
    const timeoutMs = config.timeoutMs || 8000;
    const layers = [config.primary, config.secondary].filter(function (step) {
      return step && step.url;
    });

    let lastError = null;
    for (let i = 0; i < layers.length; i++) {
      const step = layers[i];
      try {
        const res = await timedFetch(step.url, step.options, timeoutMs);
        if (res.status === 401 || res.status === 403) {
          return { ok: false, layer: i + 1, status: res.status, error: "Check API key" };
        }
        if (!res.ok) {
          lastError = "HTTP " + res.status;
          continue;
        }
        const data = step.parse ? await step.parse(res) : await res.json();
        writeCache(cacheKey, data);
        return { ok: true, layer: i + 1, status: res.status, data: data };
      } catch (err) {
        lastError = err && err.name === "AbortError" ? "Timeout" : String(err && err.message || err);
      }
    }

    const cached = readCache(cacheKey);
    if (cached) {
      return { ok: true, layer: 3, status: 200, cached: true, savedAt: cached.savedAt, data: cached.data };
    }
    return {
      ok: false,
      layer: 3,
      status: 0,
      error: lastError || "Offline fallback active",
      data: config.offlineFallback !== undefined ? config.offlineFallback : null
    };
  };
})();
