// ZAI-UNIFIED-001 (K=10) Supabase Cloud Connection & Auto-Detector (v45)
window.ZAISupabase = {
  getConfig() {
    let url = localStorage.getItem("izrai_sb_url") || "";
    let key = localStorage.getItem("izrai_sb_key") || "";
    const scan = (st) => {
      for (let i = 0; i < st.length; i++) {
        const raw = st.getItem(st.key(i)) || "";
        const uM = raw.match(/https:\/\/[a-z0-9-]+\.supabase\.co/i);
        const kM = raw.match(/eyJ[A-Za-z0-9_-]{30,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/);
        if (uM && !url) url = uM[0];
        if (kM && !key) key = kM[0];
      }
    };
    scan(localStorage);
    scan(sessionStorage);
    if (url) localStorage.setItem("izrai_sb_url", url);
    if (key) localStorage.setItem("izrai_sb_key", key);
    return { url: url.trim().replace(/\/$/, ""), key: key.trim() };
  },
  async ping() {
    const { url, key } = this.getConfig();
    if (!url || !key) return { ok: false, msg: "🟡 Supabase URL or Anon Key missing" };
    try {
      const r = await fetch(`${url}/rest/v1/`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` }
      });
      return r.ok || r.status === 404
        ? { ok: true, msg: `🟢 Supabase Live (${url.replace("https://", "")})` }
        : { ok: false, msg: `🔴 Supabase HTTP ${r.status} — Check Anon Key` };
    } catch {
      return { ok: false, msg: "🔴 Network Unreachable (β=0)" };
    }
  },
  async pushBatch(packets) {
    const { url, key } = this.getConfig();
    if (!url || !key || !packets?.length) return false;
    try {
      const r = await fetch(`${url}/rest/v1/zai_q_events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: key,
          Authorization: `Bearer ${key}`,
          Prefer: "return=minimal"
        },
        body: JSON.stringify(packets.map(p => ({
          event_id: String(p.id), core: p.core, action: p.act, k_const: p.K || 10
        })))
      });
      return r.ok;
    } catch { return false; }
  }
};

window.addEventListener("DOMContentLoaded", () => {
  ZAISupabase.getConfig();
  if (window.ZAI && window.ZAI.on) {
    window.ZAI.on("NET_RECOVERED", () => {
      const q = JSON.parse(localStorage.getItem("zai_q_buffer") || "[]");
      if (q.length) ZAISupabase.pushBatch(q.slice(0, 10));
    });
  }
});
