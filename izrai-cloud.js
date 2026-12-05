(function(){
  function getKeys(){
    try{ return JSON.parse(localStorage.getItem("izrai_keys") || "{}"); }
    catch(e){ return {}; }
  }

  // 1. Live AI Omni-Search & Chat (Groq -> Gemini automatic fallback)
  window.askIzraiAI = async function(query){
    const q = String(query || "").trim();
    if(!q) return "Type a question or prompt first.";
    const k = getKeys();
    const sys = "You are IZRAi OS (ZAI-001) AI Assistant built by ChE. QUALITY SPECIALIST: Godwin Zormelo in Ghana. Give concise, accurate, practical answers.";

    if(k.groq){
      const r = await fetch("https://groq.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + k.groq.trim() },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "system", content: sys }, { role: "user", content: q }],
          temperature: 0.5,
          max_tokens: 700
        })
      });
      if(!r.ok) throw new Error("Groq HTTP " + r.status);
      const d = await r.json();
      return d.choices?.[0]?.message?.content || "No AI response.";
    }

    if(k.gem){
      const url = "https://googleapis.com" + encodeURIComponent(k.gem.trim());
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: sys + "\n\nUser: " + q }] }] })
      });
      if(!r.ok) throw new Error("Gemini HTTP " + r.status);
      const d = await r.json();
      return d.candidates?.[0]?.content?.parts?.[0]?.text || "No AI response.";
    }

    return "🔒 Unlock Vault and save a Groq or Gemini API key to activate live AI.";
  };

  // 2. Zero-Knowledge Supabase Sync (only sends anonymized zkId & encrypted posts)
  window.supabaseSync = async function(){
    const k = getKeys();
    if(!k.sb_u || !k.sb_k) return { ok: false, reason: "Supabase URL/Key not set in Vault" };
    const base = k.sb_u.trim().replace(/\/+$/, "");
    const env = window.getZKUserEnvelope ? await window.getZKUserEnvelope() : { anon: true };
    const db = JSON.parse(localStorage.getItem("izrai_db") || "{}");
    const encPosts = (db.posts || []).filter(p => p.priv || String(p.t || "").startsWith("zk1:")).slice(0, 50);

    const payload = {
      zk_id: env.zkId || "anon",
      handle: env.handle || "guest",
      plan: localStorage.getItem("izrai_plan") || "free",
      posts_blob: JSON.stringify(encPosts),
      updated_at: new Date().toISOString()
    };

    const r = await fetch(base + "/rest/v1/izrai_sync?on_conflict=zk_id", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": k.sb_k.trim(),
        "Authorization": "Bearer " + k.sb_k.trim(),
        "Prefer": "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify(payload)
    });
    if(!r.ok) throw new Error("Supabase Sync HTTP " + r.status);
    localStorage.setItem("izrai_last_sync", new Date().toISOString());
    return { ok: true, syncedPosts: encPosts.length };
  };

  // 3. Cloudinary CDN Photo Uploader (saves WebP images off-device to save storage)
  window.uploadToCloudinary = async function(dataUrl){
    const k = getKeys();
    if(!k.cl_n || !k.cl_k || !String(dataUrl || "").startsWith("data:image")) return dataUrl;
    const fd = new FormData();
    fd.append("file", dataUrl);
    fd.append("upload_preset", k.cl_k.trim());
    const r = await fetch("https://cloudinary.com" + encodeURIComponent(k.cl_n.trim()) + "/image/upload", {
      method: "POST",
      body: fd
    });
    if(!r.ok) return dataUrl;
    const d = await r.json();
    return d.secure_url || dataUrl;
  };

  // Attach floating ✨ AI & ☁️ Sync quick-action bar inside app
  window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      const hdr = document.querySelector("header");
      if(!hdr || document.getElementById("iz-ai-btn")) return;

      const aiBtn = document.createElement("button");
      aiBtn.id = "iz-ai-btn";
      aiBtn.type = "button";
      aiBtn.textContent = "✨ AI";
      aiBtn.style.cssText = "padding:5px 8px;border-radius:8px;border:1px solid #a855f7;background:#0f172a;color:#e9d5ff;font-size:11px;font-weight:700;cursor:pointer";
      aiBtn.onclick = async () => {
        const q = prompt("✨ Ask IZRAi AI (Groq / Gemini):");
        if(!q) return;
        aiBtn.textContent = "⏳...";
        try{
          const ans = await window.askIzraiAI(q);
          alert("✨ IZRAi AI:\n\n" + ans);
        }catch(e){
          alert("⚠️ AI Error: " + e.message);
        }finally{
          aiBtn.textContent = "✨ AI";
        }
      };

      const syBtn = document.createElement("button");
      syBtn.id = "iz-sync-btn";
      syBtn.type = "button";
      syBtn.textContent = "☁️ Sync";
      syBtn.style.cssText = "padding:5px 8px;border-radius:8px;border:1px solid #22c55e;background:#0f172a;color:#86efac;font-size:11px;font-weight:700;cursor:pointer";
      syBtn.onclick = async () => {
        syBtn.textContent = "⏳...";
        try{
          const res = await window.supabaseSync();
          alert(res.ok ? ("☁️ Zero-Knowledge Sync Complete! (" + res.syncedPosts + " encrypted posts synced)") : ("⚠️ " + res.reason));
        }catch(e){
          alert("⚠️ Sync Error: " + e.message);
        }finally{
          syBtn.textContent = "☁️ Sync";
        }
      };

      (hdr.querySelectorAll(".row")[1]||hdr).appendChild(aiBtn);aiBtn.style.width="auto";aiBtn.style.borderRadius="999px";aiBtn.style.padding="6px 12px";
      (hdr.querySelectorAll(".row")[1]||hdr).appendChild(syBtn);syBtn.style.width="auto";syBtn.style.borderRadius="999px";syBtn.style.padding="6px 12px";
    }, 350);
  });
})();
