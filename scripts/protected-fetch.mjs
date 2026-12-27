const RETRYABLE_STATUS = new Set([408, 429, 500, 502, 503, 504]);
const CIRCUIT_THRESHOLD = 3;
const CIRCUIT_COOLDOWN_MS = 15 * 60 * 1000;

export async function fetchProtectedJson(
  url,
  {
    previous = null,
    validate = (data) => data !== null && typeof data === "object",
    timeoutMs = 12_000,
    retries = 2,
  } = {}
) {
  const now = Date.now();
  if (previous?.retryAfter && now < Date.parse(previous.retryAfter)) {
    return {
      status: previous.data ? "cached" : "error",
      data: previous.data ?? null,
      failCount: Number(previous.failCount || 0),
      retryAfter: previous.retryAfter,
      lastError: previous.lastError || "circuit-open",
    };
  }

  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "core7-telemetry/1.0",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!res.ok) {
        lastError = `HTTP ${res.status}`;
        if (!RETRYABLE_STATUS.has(res.status) || attempt === retries) break;
      } else {
        const data = await res.json();
        if (!validate(data)) {
          lastError = "invalid-schema";
          break;
        }
        return {
          status: "ok",
          data,
          failCount: 0,
          retryAfter: null,
          lastError: null,
        };
      }
    } catch (err) {
      lastError = err?.cause?.code || err?.message || "fetch-error";
      if (attempt === retries) break;
    }

    const backoffMs = 500 * 2 ** attempt + Math.floor(Math.random() * 400);
    await new Promise((r) => setTimeout(r, backoffMs));
  }

  const failCount = Number(previous?.failCount || 0) + 1;
  const retryAfter =
    failCount >= CIRCUIT_THRESHOLD
      ? new Date(Date.now() + CIRCUIT_COOLDOWN_MS).toISOString()
      : null;

  return {
    status: previous?.data ? "cached" : "error",
    data: previous?.data ?? null,
    failCount,
    retryAfter,
    lastError,
  };
}
