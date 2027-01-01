const INIT_URL = ["https://api", "paystack.co/transaction/initialize"].join(".");
const VERIFY_URL = ["https://api", "paystack.co/transaction/verify/"].join(".");

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }

    const url = new URL(request.url);
    const secret = String((env && env.PAYSTACK_SECRET_KEY) || "").trim();

    if (url.pathname === "/health") {
      return json({ ok: true, service: "paystack-cf-worker", configured: Boolean(secret) });
    }

    if (url.pathname === "/init" && request.method === "POST") {
      if (!secret) return json({ ok: false, error: "paystack-secret-missing" }, 503);
      let body = {};
      try { body = await request.json(); } catch {}
      const email = String(body.email || "").trim().toLowerCase();
      const amountPesewas = Math.round(Number(body.amountGhs || 0) * 100);
      if (!email || !email.includes("@") || !Number.isFinite(amountPesewas) || amountPesewas < 100) {
        return json({ ok: false, error: "invalid-email-or-amount" }, 400);
      }
      const mode = String(body.method || "both").toLowerCase();
      const channels = mode === "momo" ? ["mobile_money"] : mode === "card" ? ["card"] : ["mobile_money", "card"];
      try {
        const r = await fetch(INIT_URL, {
          method: "POST",
          headers: {
            Authorization: "Bearer " + secret,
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
          return json({ ok: false, error: (data && data.message) || "paystack-init-failed" }, 400);
        }
        return json({
          ok: true,
          authorization_url: data.data.authorization_url,
          access_code: data.data.access_code,
          reference: data.data.reference,
          channels,
          assignedFeeGhs: 0
        });
      } catch {
        return json({ ok: false, error: "paystack-network-error" }, 502);
      }
    }

    if (url.pathname.startsWith("/verify/") && request.method === "GET") {
      if (!secret) return json({ ok: false, error: "paystack-secret-missing" }, 503);
      const ref = encodeURIComponent(url.pathname.slice("/verify/".length).trim());
      if (!ref) return json({ ok: false, error: "missing-reference" }, 400);
      try {
        const r = await fetch(VERIFY_URL + ref, {
          headers: { Authorization: "Bearer " + secret }
        });
        const data = await r.json();
        const d = (data && data.data) || {};
        return json({
          ok: Boolean(data && data.status && d.status === "success"),
          status: d.status || "unknown",
          channel: d.channel || "",
          amountGhs: Number(d.amount || 0) / 100,
          assignedFeeGhs: 0,
          currency: d.currency || "GHS",
          reference: d.reference || ref
        }, r.ok ? 200 : 400);
      } catch {
        return json({ ok: false, error: "paystack-verify-error" }, 502);
      }
    }

    return json({ ok: false, error: "not-found" }, 404);
  }
};
