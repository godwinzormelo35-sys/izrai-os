export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const key = url.pathname === "/feed.json" ? "feed" : "latest";
    const cached = await env.TELEMETRY_KV.get(key);

    if (cached) {
      return new Response(cached, {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    return new Response(JSON.stringify({ status: "warming_up" }), {
      status: 503,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    });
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

  await Promise.all(
    targets.map(async ([key, targetUrl]) => {
      const res = await fetch(targetUrl, { cf: { cacheTtl: 60 } });
      if (!res.ok) return;
      const text = await res.text();
      JSON.parse(text);
      await env.TELEMETRY_KV.put(key, text);
    })
  );
}
