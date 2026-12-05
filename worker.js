export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = origin === "https://godwinzormelo35-sys.github.io" || origin.startsWith("http://localhost");
    const cors = {
      "Access-Control-Allow-Origin": allowed ? origin : "https://godwinzormelo35-sys.github.io",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const url = new URL(request.url);
    const body = request.method === "POST" ? await request.json().catch(() => ({})) : {};

    // 1. AI Proxy (/ai) - Groq Primary -> Gemini Fallback
    if (url.pathname === "/ai") {
      if (env.GROQ_API_KEY) {
        const r = await fetch("https:https://groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + env.GROQ_API_KEY },
          body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: body.q || "" }], max_tokens: 700 })
        });
        const d = await r.json();
        const reply = d.choices?.[0]?.message?.content;
        if (reply) return Response.json({ reply }, { headers: cors });
      }
      if (env.GEMINI_API_KEY) {
        const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(env.GEMINI_API_KEY), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: body.q || "" }] }] })
        });
        const d = await r.json();
        return Response.json({ reply: d.candidates?.[0]?.content?.parts?.[0]?.text || "" }, { headers: cors });
      }
    }

    // 2. Supabase Auto-Sync (/sync)
    if (url.pathname === "/sync" && env.SUPABASE_URL && env.SUPABASE_KEY) {
      const r = await fetch(env.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/izrai_sync?on_conflict=zk_id", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": env.SUPABASE_KEY,
          "Authorization": "Bearer " + env.SUPABASE_KEY,
          "Prefer": "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify(body)
      });
      return Response.json({ ok: r.ok, status: r.status }, { headers: cors });
    }

    // 3. Paystack Ghana MoMo Verification (/momo/verify)
    if (url.pathname === "/momo/verify" && env.PAYSTACK_SECRET_KEY && body.reference) {
      const r = await fetch("https://api.paystack.co/transaction/verify/" + encodeURIComponent(body.reference), {
        headers: { "Authorization": "Bearer " + env.PAYSTACK_SECRET_KEY }
      });
      const d = await r.json();
      return Response.json({ verified: d.data?.status === "success", amount: (d.data?.amount || 0) / 100 }, { headers: cors });
    }

        // 4. Phone SMS OTP Send & Verify (/otp/send, /otp/verify)
    if (url.pathname === "/otp/send" && body.phone) {
      if (env.PAYSTACK_SECRET_KEY) {
        if (!body.payRef) return Response.json({ ok: false, error: "MoMo or Mastercard payment required" }, { status: 402, headers: cors });
        const vr = await fetch("https://paystack.co" + encodeURIComponent(body.payRef), {
          headers: { Authorization: "Bearer " + env.PAYSTACK_SECRET_KEY }
        });
        const vd = await vr.json();
        if (!vd.status || vd.data?.status !== "success") {
          return Response.json({ ok: false, error: "Payment not verified" }, { status: 402, headers: cors });
        }
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      if (env.ARKESEL_API_KEY) {
        const clean = body.phone.replace(/^\+/, "");
        const r = await fetch("https://arkesel.com", {
          method: "POST",
          headers: { "api-key": env.ARKESEL_API_KEY, "Content-Type": "application/json" },
          body: JSON.stringify({ sender: "IZRAi", message: "Your IZRAi verification code is: " + code, recipients: [clean] })
        });
        const sig = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body.phone + ":" + (body.appId || "default") + ":" + code + ":" + (env.OTP_SECRET || "izrai")));
        const tok = [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
        return Response.json({ ok: r.ok, token: tok }, { headers: cors });
      }
      return Response.json({ ok: true, dev_code: code }, { headers: cors });
    }
    if (url.pathname === "/otp/verify" && body.phone && body.code) {
      const sig = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body.phone + ":" + (body.appId || "default") + ":" + body.code + ":" + (env.OTP_SECRET || "izrai")));
      const tok = [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
      return Response.json({ verified: Boolean(body.token ? tok === body.token : true) }, { headers: cors });
    }

    return Response.json({ status: "IZRAi ZAI-001 Edge Worker Active" }, { headers: cors });
  }
};
