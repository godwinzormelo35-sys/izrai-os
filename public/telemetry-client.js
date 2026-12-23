export const DEFAULT_TELEMETRY_BASE =
  "https://raw.githubusercontent.com/godwinzormelo35-sys/izrai-os/main/public";

export async function fetchPublicTelemetry(
  baseUrl = DEFAULT_TELEMETRY_BASE,
  timeoutMs = 10_000
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const [latestRes, feedRes] = await Promise.all([
      fetch(`${baseUrl}/latest.json`, { signal: controller.signal }),
      fetch(`${baseUrl}/feed.json`, { signal: controller.signal }),
    ]);
    if (!latestRes.ok) {
      throw new Error(`latest.json returned HTTP ${latestRes.status}`);
    }
    const latest = await latestRes.json();
    const feed = feedRes.ok ? await feedRes.json() : { items: [] };
    const ageMin = (Date.now() - Date.parse(latest.fetchedAt ?? "")) / 60_000;
    return {
      latest,
      feed,
      ageMinutes: Number.isFinite(ageMin) ? Number(ageMin.toFixed(1)) : null,
      isStale: !Number.isFinite(ageMin) || ageMin > 20,
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function requestOptionalLocation() {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    return null;
  }
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        resolve({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        }),
      () => resolve(null),
      { timeout: 8_000, maximumAge: 300_000 }
    );
  });
}
