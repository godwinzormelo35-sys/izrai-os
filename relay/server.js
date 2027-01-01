const http = require("http");
const { WebSocketServer } = require("ws");

const PAYSTACK_SECRET_KEY = String(process.env.PAYSTACK_SECRET_KEY || "").trim();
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


const memBlockedUsers = new Map();
const memSignupProfiles = new Map();
const persistedAdminAttempts = new Map();
async function loadAttemptCount(key) {
  if (persistedAdminAttempts.has(key)) return persistedAdminAttempts.get(key);
  if (!SUPABASE_URL || !SUPABASE_KEY) return 0;
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/admin_attempts?attempt_key=eq.${encodeURIComponent(key)}&limit=1`, { headers: sbHeaders() });
    if (!r.ok) return 0;
    const rows = await r.json();
    const cnt = Array.isArray(rows) && rows[0] ? Number(rows[0].count || 0) : 0;
    persistedAdminAttempts.set(key, cnt);
    return cnt;
  } catch {
    return 0;
  }
}
async function saveAttemptCount(key, count) {
  persistedAdminAttempts.set(key, count);
  if (!SUPABASE_URL || !SUPABASE_KEY) return;
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/admin_attempts?on_conflict=attempt_key`, {
      method: "POST",
      headers: sbHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
      body: JSON.stringify({ attempt_key: key, count, updated_at: new Date().toISOString() })
    });
  } catch {}
}
const RESEND_API_KEY = String(process.env.RESEND_API_KEY || "");
const ALERT_FROM_EMAIL = String(process.env.ALERT_FROM_EMAIL || "security@localhost");

async function notifyMasterGmail(record) {
  if (!RESEND_API_KEY || !ADMIN_EMAIL) return;
  try {
    await fetch("https://resend.com", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: ALERT_FROM_EMAIL,
        to: [ADMIN_EMAIL],
        subject: `Blocked after 7 admin attempts: ${record.full_name} (${record.email})`,
        text: `Name: ${record.full_name}\nEmail: ${record.email}\nAttempts: ${record.attempts}\nBlocked at: ${record.blocked_at}`
      })
    });
  } catch {}
}

async function isUserBlocked(email) {
  const clean = String(email || "").trim().toLowerCase();
  if (!clean) return false;
  if (memBlockedUsers.has(clean)) return true;
  if (!SUPABASE_URL || !SUPABASE_KEY) return false;
  try {
    const r = await fetch(
      `${SUPABASE_URL}/rest/v1/blocked_users?email=eq.${encodeURIComponent(clean)}&limit=1`,
      { headers: sbHeaders() }
    );
    if (!r.ok) return false;
    const rows = await r.json();
    if (Array.isArray(rows) && rows[0]) {
      memBlockedUsers.set(clean, rows[0]);
      return true;
    }
  } catch {}
  return false;
}

async function permanentlyBlockUser(email, rawName, attempts) {
  const clean = String(email || "unknown").trim().toLowerCase();
  if (ADMIN_EMAIL && clean === ADMIN_EMAIL) return null;
  const fullName = String(rawName || memSignupProfiles.get(clean) || "Unlabelled User").trim().slice(0, 120);
  const rec = {
    email: clean,
    full_name: fullName,
    attempts: Number(attempts || 7),
    reason: "Tried Seven attempts to open unauthorized administration",
    blocked_at: new Date().toISOString()
  };
  memBlockedUsers.set(clean, rec);

  for (const [k, v] of memInstallCodes.entries()) {
    if (v && v.user_email === clean) memInstallCodes.delete(k);
  }
  memMasterTokens.clear();

  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/blocked_users?on_conflict=email`, {
        method: "POST",
        headers: sbHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify(rec)
      });
      await fetch(`${SUPABASE_URL}/rest/v1/install_codes?user_email=eq.${encodeURIComponent(clean)}`, {
        method: "DELETE",
        headers: sbHeaders({ Prefer: "return=minimal" })
      });
      await fetch(`${SUPABASE_URL}/rest/v1/master_tokens`, {
        method: "DELETE",
        headers: sbHeaders({ Prefer: "return=minimal" })
      });
    } catch {}
  }

  await notifyMasterGmail(rec);
  return rec;
}

async function recordFailedAdminAttempt(req, emailHint, nameHint) {
  const key = String(emailHint || req.socket.remoteAddress || "unknown").trim().toLowerCase();
  if (ADMIN_EMAIL && key === ADMIN_EMAIL) return { blocked: false, count: 0 };
  if (await isUserBlocked(key)) return { blocked: true, count: 7 };
  const next = (await loadAttemptCount(key)) + 1;
  await saveAttemptCount(key, next);
  if (next >= 7) {
    const rec = await permanentlyBlockUser(key, nameHint, next);
    return { blocked: Boolean(rec), count: next, record: rec };
  }
  return { blocked: false, count: next };
}


let memShiaCode = null;

function hashShiaCode(code, saltHex) {
  const salt = saltHex || authCrypto.randomBytes(16).toString("hex");
  const digest = authCrypto.createHash("sha256")
    .update(salt + ":" + String(code || "").trim())
    .digest("hex");
  return { salt, digest };
}

async function saveShiaCode(rawCode, updatedBy) {
  const { salt, digest } = hashShiaCode(rawCode);
  const rec = {
    id: "primary",
    code_salt: salt,
    code_sha256: digest,
    updated_by: updatedBy,
    updated_at: new Date().toISOString()
  };
  memShiaCode = rec;
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/shia_codes?on_conflict=id`, {
        method: "POST",
        headers: sbHeaders({ Prefer: "resolution=merge-duplicates,return=minimal" }),
        body: JSON.stringify(rec)
      });
    } catch {}
  }
  return { salt, digest, updated_at: rec.updated_at };
}

async function loadShiaCode() {
  if (memShiaCode) return memShiaCode;
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  try {
    const r = await fetch(
      `${SUPABASE_URL}/rest/v1/shia_codes?id=eq.primary&limit=1`,
      { headers: sbHeaders() }
    );
    if (!r.ok) return null;
    const rows = await r.json();
    if (Array.isArray(rows) && rows[0]) {
      memShiaCode = rows[0];
      return memShiaCode;
    }
  } catch {}
  return null;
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

const relayIpHits = new Map();
function relayRateLimit(req, limit = 20, windowMs = 60000) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
  const now = Date.now();
  const rec = relayIpHits.get(ip);
  if (!rec || now - rec.start > windowMs) {
    relayIpHits.set(ip, { start: now, count: 1 });
    return true;
  }
  rec.count += 1;
  return rec.count <= limit;
}

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", "http://localhost");
  const allowedOrigin = String(process.env.ALLOWED_ORIGIN || "https://github.io");
  const reqOrigin = String(req.headers.origin || "");
  if (reqOrigin === allowedOrigin) res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Vary", "Origin");

  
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

  const isPublic = parsed.pathname === "/health" || parsed.pathname.startsWith("/auth/") || parsed.pathname.startsWith("/admin/") || parsed.pathname.startsWith("/payments/paystack/");
  if (!isPublic) {
    const masterGate = verifyMasterSession(req);
    if (!masterGate.ok) {
      res.writeHead(masterGate.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: masterGate.error }));
      return;
    }
  }

    if (parsed.pathname.startsWith("/admin/")) {
    const adminCheck = verifyMasterSession(req);
    if (!adminCheck.ok) {
      const attemptEmail = String(req.headers["x-user-email"] || parsed.searchParams.get("email") || "");
      const attemptName = String(req.headers["x-user-name"] || parsed.searchParams.get("name") || "");
      const strike = await recordFailedAdminAttempt(req, attemptEmail, attemptName);
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: false,
        error: strike.blocked ? "permanently-blocked" : adminCheck.error,
        reason: strike.blocked ? "Tried Seven attempts to open unauthorized administration" : undefined,
        attempts: strike.count
      }));
      return;
    }
  }

  if (parsed.pathname === "/admin/blocked" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, blocked: Array.from(memBlockedUsers.values()) }));
    return;
  }

  
  
  if (parsed.pathname === "/admin/app-modify" && (req.method === "POST" || req.method === "PUT" || req.method === "PATCH" || req.method === "DELETE")) {
    const gate = verifyMasterSession(req);
    if (!gate.ok) {
      const attemptEmail = String(req.headers["x-user-email"] || "");
      const attemptName = String(req.headers["x-user-name"] || "");
      const strike = await recordFailedAdminAttempt(req, attemptEmail, attemptName);
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: false,
        error: strike.blocked ? "permanently-blocked" : "administrator-only",
        attempts: strike.count
      }));
      return;
    }
    const body = await readJsonBody(req);
    const stored = await loadShiaCode();
    if (!stored) {
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "shia-code-not-set" }));
      return;
    }
    const candidate = hashShiaCode(body.shiaCode, stored.code_salt).digest;
    const a = Buffer.from(candidate, "hex");
    const b = Buffer.from(String(stored.code_sha256 || ""), "hex");
    if (a.length !== b.length || !authCrypto.timingSafeEqual(a, b)) {
      const strike = await recordFailedAdminAttempt(req, gate.sub, "Admin Shia Check");
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: false,
        error: strike.blocked ? "permanently-blocked" : "invalid-shia-code",
        attempts: strike.count
      }));
      return;
    }
    const target = String(body.target || "app-config").slice(0, 120);
    await saveMessage("admin-modifications", {
      kind: "text",
      from: gate.sub,
      text: JSON.stringify({ target, patch: body.patch || {}, at: new Date().toISOString() })
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, modifiedBy: gate.sub, target }));
    return;
  }

  if (parsed.pathname === "/admin/set-shia-code" && req.method === "POST") {
    const gate = verifyMasterSession(req);
    if (!gate.ok) {
      res.writeHead(gate.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: gate.error }));
      return;
    }
    const body = await readJsonBody(req);
    const rawCode = String(body.shiaCode || "").trim();
    if (rawCode.length < 6) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "shia-code-too-short" }));
      return;
    }
    const saved = await saveShiaCode(rawCode, gate.sub);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, algo: "SHA-256", sha256: saved.digest, updatedAt: saved.updated_at }));
    return;
  }

  if (parsed.pathname === "/auth/verify-shia-code" && req.method === "POST") {
    const body = await readJsonBody(req);
    const stored = await loadShiaCode();
    const email = String(body.email || "").trim().toLowerCase();
    const fullName = String(body.name || "").trim();
    if (!stored) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "shia-code-not-set" }));
      return;
    }
    const candidate = hashShiaCode(body.shiaCode, stored.code_salt).digest;
    const a = Buffer.from(candidate, "hex");
    const b = Buffer.from(String(stored.code_sha256 || ""), "hex");
    const valid = a.length === b.length && authCrypto.timingSafeEqual(a, b);
    if (!valid) {
      const strike = await recordFailedAdminAttempt(req, email, fullName);
      res.writeHead(403, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: false,
        error: strike.blocked ? "permanently-blocked" : "invalid-shia-code",
        attempts: strike.count
      }));
      return;
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true, algo: "SHA-256", verified: true }));
    return;
  }

  
  if (parsed.pathname === "/payments/paystack/init" && req.method === "POST") {
    if (!PAYSTACK_SECRET_KEY) {
      res.writeHead(503, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-secret-missing" }));
      return;
    }
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const amountGhs = Number(body.amountGhs || 0);
    const amountPesewas = Math.round(amountGhs * 100);
    if (!email || !email.includes("@") || !Number.isFinite(amountPesewas) || amountPesewas < 100) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "invalid-email-or-amount" }));
      return;
    }
    const mode = String(body.method || "both").toLowerCase();
    const channels = mode === "momo" ? ["mobile_money"] : mode === "card" ? ["card"] : ["mobile_money", "card"];
    const initUrl = ["https://api", "paystack.co/transaction/initialize"].join(".");
    try {
      const psRes = await fetch(initUrl, {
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
      const psData = await psRes.json();
      if (!psRes.ok || !psData || !psData.status || !psData.data) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false, error: (psData && psData.message) || "paystack-init-failed" }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: true,
        authorization_url: psData.data.authorization_url,
        access_code: psData.data.access_code,
        reference: psData.data.reference,
        channels,
        assignedFeeGhs: 0
      }));
    } catch {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-network-error" }));
    }
    return;
  }

  if (parsed.pathname.startsWith("/payments/paystack/verify/") && req.method === "GET") {
    if (!PAYSTACK_SECRET_KEY) {
      res.writeHead(503, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "paystack-secret-missing" }));
      return;
    }
    const ref = encodeURIComponent(parsed.pathname.slice("/payments/paystack/verify/".length).trim());
    if (!ref) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "missing-reference" }));
      return;
    }
    const verifyUrl = ["https://api", "paystack.co/transaction/verify/"].join(".") + ref;
    try {
      const vRes = await fetch(verifyUrl, {
        headers: { Authorization: "Bearer " + PAYSTACK_SECRET_KEY }
      });
      const vData = await vRes.json();
      const d = (vData && vData.data) || {};
      res.writeHead(vRes.ok ? 200 : 400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        ok: Boolean(vData && vData.status && d.status === "success"),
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

  if ((parsed.pathname.startsWith("/auth/") || parsed.pathname.startsWith("/admin/")) && !relayRateLimit(req, 20, 60000)) {
    res.writeHead(429, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "rate-limit-exceeded" }));
    return;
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
