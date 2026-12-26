import { DurableObject } from "cloudflare:workers";

export class Core7Room extends DurableObject {
  async fetch(request) {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected websocket", { status: 426 });
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, message) {
    const sockets = this.ctx.getWebSockets();
    for (const peer of sockets) {
      if (peer !== ws) {
        try { peer.send(message); } catch (e) {}
      }
    }
  }

  webSocketClose(ws) {
    try { ws.close(); } catch (e) {}
  }
}

export default {
  async fetch(request, env) {
    const wsUrl = new URL(request.url);
    if (wsUrl.pathname === "/ws" && request.headers.get("Upgrade") === "websocket") {
      const room = wsUrl.searchParams.get("room") || "core7-global";
      const id = env.CORE7_ROOM.idFromName(room);
      return env.CORE7_ROOM.get(id).fetch(request);
    }
    if (wsUrl.pathname === "/turn-credentials" && request.method === "POST") {
      const rtcHost = ["rtc", "live", "cloudflare", "com"].join(".");
      const turnUrl = "https://" + rtcHost + "/v1/turn/keys/" + (env.TURN_KEY_ID || "") + "/credentials/generate-ice-servers";
      const r = await fetch(turnUrl, {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + (env.TURN_API_TOKEN || ""),
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ ttl: 86400 })
      });
      return new Response(await r.text(), {
        status: r.status,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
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
