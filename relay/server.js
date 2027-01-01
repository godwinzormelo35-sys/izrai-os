const http = require("http");
const { WebSocketServer } = require("ws");

const PORT = Number(process.env.PORT || 8787);
const SUPABASE_URL = String(process.env.SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_KEY = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "");

function sbHeaders(extra = {}) {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    ...extra
  };
}

async function saveMessage(room, data) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  if (!data || (data.kind !== "text" && data.kind !== "voice")) return;
  const row = {
    room,
    kind: data.kind,
    sender: String(data.from || "PulseUser").slice(0, 64),
    body: data.kind === "text" ? String(data.text || "").slice(0, 4000) : null,
    audio_url: data.kind === "voice" ? String(data.dataUrl || "") : null
  };
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/pulse_messages`, {
      method: "POST",
      headers: sbHeaders({ Prefer: "return=minimal" }),
      body: JSON.stringify(row)
    });
  } catch {}
}

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", "http://localhost");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (parsed.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      ok: true,
      service: "pulse-ws-relay",
      supabase: Boolean(SUPABASE_URL && SUPABASE_KEY)
    }));
    return;
  }

  if (parsed.pathname === "/history") {
    if (!SUPABASE_URL || !SUPABASE_KEY) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("[]");
      return;
    }
    const room = encodeURIComponent(String(parsed.searchParams.get("room") || "pulse-room-1"));
    try {
      const r = await fetch(
        `${SUPABASE_URL}/rest/v1/pulse_messages?room=eq.${room}&order=created_at.desc&limit=50`,
        { headers: sbHeaders() }
      );
      const body = await r.text();
      res.writeHead(r.ok ? 200 : 502, { "Content-Type": "application/json" });
      res.end(body);
    } catch {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end("[]");
    }
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Pulse WS Relay ready\n");
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
  const parsed = new URL(req.url || "/", "http://localhost");
  ws.pulseRoom = String(parsed.searchParams.get("room") || "pulse-room-1");

  ws.on("message", (raw) => {
    let data;
    try {
      data = JSON.parse(raw.toString("utf8"));
    } catch {
      return;
    }
    if (data && data.type === "join" && data.room) {
      ws.pulseRoom = String(data.room);
      return;
    }
    const room = String((data && data.room) || ws.pulseRoom || "pulse-room-1");
    saveMessage(room, data);
    const out = JSON.stringify(data);
    for (const client of wss.clients) {
      if (client !== ws && client.readyState === 1 && client.pulseRoom === room) {
        client.send(out);
      }
    }
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Pulse WS relay listening on port", PORT);
});
