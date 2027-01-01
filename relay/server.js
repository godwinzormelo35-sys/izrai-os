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


const authCrypto = require("crypto");
const AUTH_SECRET = authCrypto.randomBytes(32).toString("hex");
const ADMIN_EMAIL = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const challenges = new Map();
const passkeys = new Map();

function signSession(subject) {
  const exp = Date.now() + 12 * 60 * 60 * 1000;
  const payload = Buffer.from(JSON.stringify({ sub: subject, exp })).toString("base64url");
  const sig = authCrypto.createHmac("sha256", AUTH_SECRET).update(payload).digest("base64url");
  return payload + "." + sig;
}

function readJsonBody(req) {
  return new Promise((resolve) => {
    let buf = "";
    req.on("data", (c) => { if (buf.length < 65536) buf += c; });
    req.on("end", () => { try { resolve(JSON.parse(buf || "{}")); } catch { resolve({}); } });
  });
}



function issueChallenge(email) {
  const id = authCrypto.randomBytes(16).toString("hex");
  const challenge = authCrypto.randomBytes(32).toString("base64url");
  challenges.set(id, { challenge, email: String(email || "").toLowerCase(), exp: Date.now() + 60000 });
  return { challengeId: id, challenge };
}

function consumeChallenge(id) {
  const rec = challenges.get(String(id || ""));
  challenges.delete(String(id || ""));
  return rec && rec.exp > Date.now() ? rec : null;
}

function verifyMasterSession(req) {
  const auth = String(req.headers.authorization || "");
  const u = new URL(req.url || "/", "http://localhost");
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : String(u.searchParams.get("token") || "").trim();
  const parts = token.split(".");
  if (parts.length !== 2) return { ok: false, status: 401, error: "missing-session" };
  const [payload, sig] = parts;
  const expected = authCrypto.createHmac("sha256", AUTH_SECRET).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !authCrypto.timingSafeEqual(a, b)) {
    return { ok: false, status: 401, error: "invalid-signature" };
  }
  let claims;
  try {
    claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return { ok: false, status: 401, error: "malformed-session" };
  }
  if (!claims || Number(claims.exp) <= Date.now()) {
    return { ok: false, status: 401, error: "expired-session" };
  }
  if (!ADMIN_EMAIL || String(claims.sub || "").toLowerCase() !== ADMIN_EMAIL) {
    return { ok: false, status: 403, error: "master-only" };
  }
  return { ok: true, sub: ADMIN_EMAIL };
}

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", "http://localhost");
  res.setHeader("Access-Control-Allow-Origin", "*");

  
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }

  if (parsed.pathname === "/auth/challenge" && req.method === "POST") {
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    if (!ADMIN_EMAIL || email !== ADMIN_EMAIL) {
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "unauthorized-email" }));
      return;
    }
    const key = email || ADMIN_EMAIL || "owner";
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, ...issueChallenge(key), registered: passkeys.has(key) }));
    return;
  }

  if (parsed.pathname === "/auth/register" && req.method === "POST") {
    const body = await readJsonBody(req);
    const rec = consumeChallenge(body.challengeId);
    if (!rec || !body.credentialId || !body.publicKeySpki) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "invalid-registration" }));
      return;
    }
    const key = rec.email || "owner";
    if (passkeys.has(key)) {
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "already-enrolled" }));
      return;
    }
    passkeys.set(key, { credentialId: String(body.credentialId), publicKeySpki: String(body.publicKeySpki) });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, token: signSession(key) }));
    return;
  }

  if (parsed.pathname === "/auth/verify" && req.method === "POST") {
    const body = await readJsonBody(req);
    const rec = consumeChallenge(body.challengeId);
    const stored = rec ? passkeys.get(rec.email || "owner") : null;
    if (!rec || !stored || stored.credentialId !== String(body.credentialId || "")) {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "passkey-mismatch" }));
      return;
    }
    try {
      const authBuf = Buffer.from(String(body.authenticatorData || ""), "base64url");
      const clientBuf = Buffer.from(String(body.clientDataJSON || ""), "base64url");
      const clientObj = JSON.parse(clientBuf.toString("utf8"));
      if (clientObj.challenge !== rec.challenge || (authBuf[32] & 0x04) === 0) throw new Error("uv");
      const signed = Buffer.concat([authBuf, authCrypto.createHash("sha256").update(clientBuf).digest()]);
      const pubKey = authCrypto.createPublicKey({ key: Buffer.from(stored.publicKeySpki, "base64url"), format: "der", type: "spki" });
      if (!authCrypto.verify("sha256", signed, pubKey, Buffer.from(String(body.signature || ""), "base64url"))) throw new Error("sig");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, token: signSession(rec.email || "owner") }));
    } catch {
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "invalid-assertion" }));
    }
    return;
  }

  const isPublic = parsed.pathname === "/health" || parsed.pathname.startsWith("/auth/");
  if (!isPublic) {
    const masterGate = verifyMasterSession(req);
    if (!masterGate.ok) {
      res.writeHead(masterGate.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: masterGate.error }));
      return;
    }
  }

  if (parsed.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      ok: true,
      service: "pulse-ws-relay",
      supabase: Boolean(SUPABASE_URL && SUPABASE_KEY)
    }));
    return;
  }

  if (parsed.pathname === "/history" || parsed.pathname.startsWith("/admin/") || parsed.pathname.startsWith("/private/")) {
    const gate = verifyMasterSession(req);
    if (!gate.ok) {
      res.writeHead(gate.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: gate.error }));
      return;
    }
  }

  
  if (parsed.pathname === "/private/save" && req.method === "POST") {
    const saveGate = verifyMasterSession(req);
    if (!saveGate.ok) {
      res.writeHead(saveGate.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: saveGate.error }));
      return;
    }
    const body = await readJsonBody(req);
    const room = String(body.room || "master-vault");
    await saveMessage(room, {
      kind: body.kind === "voice" ? "voice" : "text",
      from: saveGate.sub,
      text: body.text || JSON.stringify(body.data || {}),
      dataUrl: body.dataUrl || ""
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, savedBy: saveGate.sub, room }));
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
  const wsGate = verifyMasterSession(req);
  if (!wsGate.ok) {
    try { ws.close(1008, wsGate.error); } catch {}
    return;
  }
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
