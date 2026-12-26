async function callLayer(binding, request, timeoutMs = 4000) {
  if (!binding || typeof binding.fetch !== "function") {
    throw new Error("layer_binding_missing");
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error("layer_timeout")), timeoutMs);
  try {
    const targetReq = request.method === "GET" || request.method === "HEAD"
      ? request
      : request.clone();
    const res = await binding.fetch(targetReq, { signal: controller.signal });
    if (res.status >= 500) throw new Error(`layer_status_${res.status}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

async function readKvFallback(request, env) {
  if (!env.TELEMETRY_KV || request.method !== "GET") return null;
  try {
    const { pathname } = new URL(request.url);
    const key = pathname.includes("feed") ? "feed" : "latest";
    const cached = await env.TELEMETRY_KV.get(key);
    if (!cached) return null;
    return new Response(cached, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
        "Access-Control-Allow-Origin": "*",
        "x-core7-layer": "kv-fallback",
      },
    });
  } catch {
    return null;
  }
}

export async function routeWithFailover(request, env, ctx, timeoutMs = 4000) {
  try {
    return await callLayer(env.PRIMARY, request, timeoutMs);
  } catch (primaryErr) {
    if (env.TELEMETRY_KV && ctx?.waitUntil && Math.random() < 0.05) {
      ctx.waitUntil(
        Promise.resolve()
          .then(() => env.TELEMETRY_KV.put("last_primary_fail", `${Date.now()}:${primaryErr.message}`))
          .catch(() => {}),
      );
    }
    try {
      return await callLayer(env.BACKUP, request, timeoutMs);
    } catch {
      const kvRes = await readKvFallback(request, env);
      if (kvRes) return kvRes;
      return new Response(JSON.stringify({ status: "warming_up" }), {
        status: 503,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  }
}

export default {
  async fetch(request, env, ctx) {
    return routeWithFailover(request, env, ctx);
  },

  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(syncFromOrigin(env));
  },
};

async function syncFromOrigin(env) {
  const targets = [
    ["latest", `${env.ORIGIN_BASE_URL}/latest.json`],
    ["feed", `${env.ORIGIN_BASE_URL}/feed.json`],
  ];

  await Promise.allSettled(
    targets.map(async ([key, targetUrl]) => {
      const res = await fetch(targetUrl, { cf: { cacheTtl: 60 } });
      if (!res.ok) return;
      const text = await res.text();
      JSON.parse(text);
      await env.TELEMETRY_KV.put(key, text);
    }),
  );
}
