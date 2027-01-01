const http = require("http");

const PORT = Number(process.env.PORT || 8790);
const PAYSTACK_SECRET_KEY = String(process.env.PAYSTACK_SECRET_KEY || "").trim();
const INIT_URL = ["https://api", "paystack.co/transaction/initialize"].join(".");
const VERIFY_URL = ["https://api", "paystack.co/transaction/verify/"].join(".");

function readJson(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => { if (raw.length < 65536) raw += c; });
    req.on("end", () => { try { resolve(JSON.parse(raw || "{}")); } catch { resolve({}); } });
  });
}

const ipHits = new Map();
function rateLimit(req, limit = 10, windowMs = 60000) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
  const now = Date.now();
  const rec = ipHits.get(ip);
  if (!rec || now - rec.start > windowMs) {
    ipHits.set(ip, { start: now, count: 1 });
    return true;
  }
  rec.count += 1;
  return rec.count <= limit;
}

http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", "http://localhost");
  const allowedOrigins = new Set([
    String(process.env.ALLOWED_ORIGIN || "https://godwinzormelo35-sys.github.io"),
    "http://" + ["127", "0", "0", "1"].join(".") + ":8790",
    "http://localhost:8790"
  ]);
  const reqOrigin = String(req.headers.origin || "");
  if (allowedOrigins.has(reqOrigin)) res.setHeader("Access-Control-Allow-Origin", reqOrigin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }

  if (parsed.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, service: "paystack-direct", configured: Boolean(PAYSTACK_SECRET_KEY) }));
    return;
  }

  if (parsed.pathname === "/init" && req.method === "POST") {
    if (!rateLimit(req, 10, 60000)) {
      res.writeHead(429, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "rate-limit-exceeded" }));
      return;
    }
    if (!PAYSTACK_SECRET_KEY) {
      res.writeHead(503, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-secret-missing" }));
      return;
    }
    const body = await readJson(req);
    const email = String(body.email || "").trim().toLowerCase();
    const amountPesewas = Math.round(Number(body.amountGhs || 0) * 100);
    if (!email || !email.includes("@") || !Number.isFinite(amountPesewas) || amountPesewas < 100) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "invalid-email-or-amount" }));
      return;
    }
    const mode = String(body.method || "both").toLowerCase();
    const channels = mode === "momo" ? ["mobile_money"] : mode === "card" ? ["card"] : ["mobile_money", "card"];
    try {
      const r = await fetch(INIT_URL, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + PAYSTACK_SECRET_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          amount: amountPesewas,
          currency: "GHS",
          channels,
          transaction_charge: 0,
          bearer: "account",
          callback_url: body.callbackUrl ? String(body.callbackUrl) : undefined
        })
      });
      const data = await r.json();
      if (!r.ok || !data || !data.status || !data.data) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: (data && data.message) || "paystack-init-failed" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: true,
        authorization_url: data.data.authorization_url,
        access_code: data.data.access_code,
        reference: data.data.reference,
        channels,
        assignedFeeGhs: 0
      }));
    } catch {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-network-error" }));
    }
    return;
  }

  if (parsed.pathname.startsWith("/verify/") && req.method === "GET") {
    if (!PAYSTACK_SECRET_KEY) {
      res.writeHead(503, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-secret-missing" }));
      return;
    }
    const ref = encodeURIComponent(parsed.pathname.slice("/verify/".length).trim());
    try {
      const r = await fetch(VERIFY_URL + ref, {
        headers: { Authorization: "Bearer " + PAYSTACK_SECRET_KEY }
      });
      const data = await r.json();
      const d = (data && data.data) || {};
      res.writeHead(r.ok ? 200 : 400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: Boolean(data && data.status && d.status === "success"),
        status: d.status || "unknown",
        channel: d.channel || "",
        amountGhs: Number(d.amount || 0) / 100,
        assignedFeeGhs: 0,
        currency: d.currency || "GHS",
        reference: d.reference || ref
      }));
    } catch {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-verify-error" }));
    }
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: false, error: "not-found" }));
}).listen(PORT, "0.0.0.0", () => {
  console.log("Paystack direct server listening on port", PORT);
});
