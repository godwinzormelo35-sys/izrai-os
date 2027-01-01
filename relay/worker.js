export class PulseRoom {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  async fetch(request) {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected WebSocket upgrade", { status: 426 });
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, raw) {
    let data;
    try {
      data = JSON.parse(typeof raw === "string" ? raw : new TextDecoder().decode(raw));
    } catch {
      return;
    }
    if (data && data.type === "join" && data.room) {
      ws.serializeAttachment({ room: String(data.room) });
      return;
    }
    const meta = ws.deserializeAttachment() || {};
    const room = String((data && data.room) || meta.room || "pulse-room-1");

    if (this.env.SUPABASE_URL && this.env.SUPABASE_SERVICE_ROLE_KEY && (data.kind === "text" || data.kind === "voice")) {
      const base = String(this.env.SUPABASE_URL).replace(/\/+$/, "");
      fetch(`${base}/rest/v1/pulse_messages`, {
        method: "POST",
        headers: {
          apikey: this.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${this.env.SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          room,
          kind: data.kind,
          sender: String(data.from || "PulseUser").slice(0, 64),
          body: data.kind === "text" ? String(data.text || "").slice(0, 4000) : null,
          audio_url: data.kind === "voice" ? String(data.dataUrl || "") : null
        })
      }).catch(() => {});
    }

    const out = JSON.stringify(data);
    for (const peer of this.state.getWebSockets()) {
      if (peer === ws) continue;
      const peerMeta = peer.deserializeAttachment() || {};
      if (!peerMeta.room || peerMeta.room === room) {
        try {
          peer.send(out);
        } catch {}
      }
    }
  }

  webSocketClose(ws, code, reason) {
    try {
      ws.close(code, reason);
    } catch {}
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return new Response(JSON.stringify({
        ok: true,
        service: "pulse-cf-relay",
        supabase: Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY)
      }), { headers: { "Content-Type": "application/json" } });
    }
    if (request.headers.get("Upgrade") === "websocket") {
      const room = url.searchParams.get("room") || "pulse-room-1";
      const id = env.PULSE_ROOM.idFromName(room);
      return env.PULSE_ROOM.get(id).fetch(request);
    }
    return new Response("Pulse Cloudflare WS Relay ready", { status: 200 });
  }
};
