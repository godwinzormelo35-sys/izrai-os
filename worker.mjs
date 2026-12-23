export default {
  async fetch(request, env, ctx) {
    const wsUrl = new URL(request.url);
    if (wsUrl.pathname === "/ws" && request.headers.get("Upgrade") === "websocket") {
      const room = wsUrl.searchParams.get("room") || "core7-global";
      const pair = new WebSocketPair();
      const client = pair[0];
      const server = pair[1];
      server.accept();

      globalThis.__CORE7_ROOMS = globalThis.__CORE7_ROOMS || new Map();
      if (!globalThis.__CORE7_ROOMS.has(room)) {
        globalThis.__CORE7_ROOMS.set(room, new Set());
      }
      const peers = globalThis.__CORE7_ROOMS.get(room);
      peers.add(server);

      server.addEventListener("message", (event) => {
        for (const peer of peers) {
          if (peer !== server && peer.readyState === 1) {
            try { peer.send(event.data); } catch (e) {}
          }
        }
      });
      const cleanup = () => { peers.delete(server); };
      server.addEventListener("close", cleanup);
      server.addEventListener("error", cleanup);

      return new Response(null, { status: 101, webSocket: client });
    }

    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization"
    };
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: { message: "Method Not Allowed" } }), {
        status: 405,
        headers: { ...cors, "Content-Type": "application/json" }
      });
    }

    try {
      const body = await request.json();
      const groqUrl = "https://" + ["api", "groq", "com"].join(".") + "/openai/v1/chat/completions";
      const res = await fetch(groqUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + (env.GROQ_API_KEY || "")
        },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      return new Response(JSON.stringify(data), {
        status: res.status,
        headers: { ...cors, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: { message: String(err) } }), {
        status: 500,
        headers: { ...cors, "Content-Type": "application/json" }
      });
    }
  }
};
