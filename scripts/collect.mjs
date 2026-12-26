import { fetchProtectedJson } from "./protected-fetch.mjs";
globalThis.core7FetchProtectedJson = fetchProtectedJson;
import fs from "node:fs/promises";
import path from "node:path";

const PUBLIC_DIR = path.resolve("public");
const LATEST_PATH = path.join(PUBLIC_DIR, "latest.json");
const FEED_PATH = path.join(PUBLIC_DIR, "feed.json");

const LAT = Number(process.env.REF_LAT ?? 5.6037);
const LON = Number(process.env.REF_LON ?? -0.1870);
const CONTACT = process.env.CONTACT_EMAIL ?? "ops@example.org";
const USER_AGENT = `core7-telemetry/1.0 (mailto:${CONTACT})`;
const WEBHOOK_URL = process.env.WEBHOOK_URL ?? "";

async function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

async function fetchJson(url, timeoutMs = 10_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function computeMoistAir(tempC, rhPct, pressureHpa) {
  const es = 6.112 * Math.exp((17.67 * tempC) / (tempC + 243.5));
  const e = (Math.max(0, Math.min(100, rhPct)) / 100) * es;
  const tK = tempC + 273.15;
  const q = (0.622 * e) / (pressureHpa - 0.378 * e);
  const tvK = tK * (1 + 0.608 * q);
  const rd = 287.058;
  const pPa = pressureHpa * 100;
  const rhoDry = pPa / (rd * tK);
  const rhoMoist = pPa / (rd * tvK);
  return {
    esHpa: Number(es.toFixed(2)),
    tvK: Number(tvK.toFixed(2)),
    rhoDry: Number(rhoDry.toFixed(4)),
    rhoMoist: Number(rhoMoist.toFixed(4)),
    diffPct: Number((((rhoDry - rhoMoist) / rhoDry) * 100).toFixed(2)),
  };
}

function kpToGScale(kp) {
  if (!Number.isFinite(kp) || kp < 5) return "G0";
  if (kp < 6) return "G1";
  if (kp < 7) return "G2";
  if (kp < 8) return "G3";
  if (kp < 9) return "G4";
  return "G5";
}

function ageMinutes(iso, nowMs) {
  const parsed = Date.parse(iso ?? "");
  return Number.isFinite(parsed) ? (nowMs - parsed) / 60_000 : Infinity;
}

function buildAnnouncements(prev, next, nowIso) {
  const items = [];
  const prevQuakeIds = new Set(
    (prev?.sources?.usgs?.data?.events ?? []).map((q) => q.id)
  );

  for (const q of next.sources.usgs.data?.events ?? []) {
    if (!prevQuakeIds.has(q.id) && (q.mag ?? 0) >= 4.5) {
      items.push({
        id: `usgs:${q.id}`,
        date_published: nowIso,
        title: `Automated calculation: M${q.mag.toFixed(1)} seismic record (${q.place})`,
        content_text: `Depth ${q.depthKm} km. Derived from public USGS GeoJSON feed.`,
        url: q.url,
      });
    }
  }

  const prevScale = prev?.sources?.noaa?.data?.gScale ?? "G0";
  const nextScale = next.sources.noaa.data?.gScale ?? "G0";
  if (nextScale !== prevScale && nextScale !== "G0") {
    items.push({
      id: `noaa:${nextScale}:${nowIso.slice(0, 13)}`,
      date_published: nowIso,
      title: `Automated calculation: NOAA Kp reached ${nextScale} (Kp ${next.sources.noaa.data.kp})`,
      content_text: "Derived from public NOAA SWPC 1-minute planetary K-index feed.",
      url: "https://services.swpc.noaa.gov/json/planetary_k_index_1m.json",
    });
  }

  return items;
}

async function run() {
  const now = new Date();
  const nowMs = now.getTime();
  const nowIso = now.toISOString();

  const bench = computeMoistAir(30, 80, 1010);
  if (!Object.values(bench).every(Number.isFinite)) {
    throw new Error("Thermodynamic benchmark check failed");
  }

  const prev = await readJsonSafe(LATEST_PATH, { sources: {} });
  const sources = { ...prev.sources };

  async function updateSource(key, minIntervalMin, loader) {
    const existing = prev.sources?.[key];
    if (existing && ageMinutes(existing.fetchedAt, nowMs) < minIntervalMin) {
      sources[key] = { ...existing, status: "cached" };
      return;
    }
    try {
      const data = await loader();
      sources[key] = { status: "ok", fetchedAt: nowIso, data };
    } catch (err) {
      sources[key] = existing
        ? { ...existing, status: "stale", lastError: String(err.message) }
        : { status: "error", fetchedAt: null, data: null, lastError: String(err.message) };
    }
  }

  await Promise.all([
    updateSource("usgs", 4, async () => {
      const raw = await fetchJson(
        "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson"
      );
      const events = (raw.features ?? []).map((f) => ({
        id: f.id,
        mag: f.properties?.mag ?? null,
        place: f.properties?.place ?? "Unknown location",
        depthKm: Number.isFinite(f.geometry?.coordinates?.[2])
          ? f.geometry.coordinates[2]
          : null,
        time: f.properties?.time ?? null,
        latencySec: Number.isFinite(f.properties?.time)
          ? Math.max(0, Math.round((nowMs - f.properties.time) / 1000))
          : null,
        url:
          f.properties?.url ??
          "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson",
      }));
      return { count: events.length, events };
    }),
    updateSource("noaa", 4, async () => {
      const rows = await fetchJson(
        "https://services.swpc.noaa.gov/json/planetary_k_index_1m.json"
      );
      const latest = Array.isArray(rows) ? rows.at(-1) : null;
      const kp = Number(latest?.kp_index ?? latest?.estimated_kp);
      return {
        kp: Number.isFinite(kp) ? kp : null,
        gScale: kpToGScale(kp),
        timeTag: latest?.time_tag ?? null,
      };
    }),
    updateSource("openMeteo", 15, async () => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,relative_humidity_2m,surface_pressure`;
      const raw = await fetchJson(url);
      const cur = raw.current ?? {};
      const derived =
        Number.isFinite(cur.temperature_2m) &&
        Number.isFinite(cur.relative_humidity_2m) &&
        Number.isFinite(cur.surface_pressure)
          ? computeMoistAir(
              cur.temperature_2m,
              cur.relative_humidity_2m,
              cur.surface_pressure
            )
          : null;
      return { current: cur, derived };
    }),
    updateSource("eonet", 15, async () => {
      const raw = await fetchJson("https://eonet.gsfc.nasa.gov/api/v3/events?limit=15&status=open");
      return {
        events: (raw.events ?? []).map((ev) => ({
          id: ev.id,
          title: ev.title,
          category: ev.categories?.[0]?.title ?? "Other",
          link: ev.link ?? "https://eonet.gsfc.nasa.gov/api/v3/events?limit=15&status=open",
        })),
      };
    }),
    updateSource("crossref", 1440, async () => {
      const raw = await fetchJson(
        "https://api.crossref.org/works?query=geomagnetic+seismology&rows=5&sort=published&order=desc"
      );
      return {
        works: (raw.message?.items ?? []).map((w) => ({
          doi: w.DOI,
          title: Array.isArray(w.title) ? w.title[0] : "Untitled",
          url: w.URL ?? `https://doi.org/${w.DOI}`,
        })),
      };
    }),
  ]);

  const snapshot = {
    schemaVersion: 1,
    notice:
      "Automated calculations from public feeds; not official hazard advisories.",
    fetchedAt: nowIso,
    referencePoint: { lat: LAT, lon: LON },
    sources,
  };

  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.writeFile(LATEST_PATH, JSON.stringify(snapshot, null, 2) + "\n");

  const prevFeed = await readJsonSafe(FEED_PATH, {
    version: "https://jsonfeed.org",
    title: "Core7 Public Telemetry Feed",
    items: [],
  });
  const freshItems = buildAnnouncements(prev, snapshot, nowIso);
  const seen = new Set(prevFeed.items.map((item) => item.id));
  const uniqueNew = freshItems.filter((item) => !seen.has(item.id));
  const mergedItems = [...uniqueNew, ...prevFeed.items].slice(0, 100);

  await fs.writeFile(
    FEED_PATH,
    JSON.stringify({ ...prevFeed, items: mergedItems }, null, 2) + "\n"
  );

  if (WEBHOOK_URL && uniqueNew.length > 0) {
    for (const item of uniqueNew) {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `${item.title}\n${item.content_text}\n${item.url}`,
        }),
      }).catch(() => {});
    }
  }
}

run();
