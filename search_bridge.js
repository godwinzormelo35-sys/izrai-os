// Live Gemini & Groq AI Bridge for IZRAi Search
window.ZAISearchAI = {
  getKeys() {
    for (const k of Object.keys(localStorage)) {
      try {
        const v = JSON.parse(localStorage.getItem(k));
        if (v && (v.gemini || v.groq)) return v;
      } catch {}
    }
    return {
      gemini: document.getElementById("iz-vk-gemini")?.value || document.getElementById("iz-v-gemini")?.value || "",
      groq: document.getElementById("iz-vk-groq")?.value || document.getElementById("iz-v-groq")?.value || ""
    };
  },
  async ask(query) {
    const { gemini, groq } = this.getKeys();
    if (groq) {
      const r = await fetch("https://groq.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + groq },
        body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: query }] })
      });
      const d = await r.json();
      return d.choices?.[0]?.message?.content || "No Groq response.";
    }
    if (gemini) {
      const r = await fetch(`https://googleapis.com{gemini}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: query }] }] })
      });
      const d = await r.json();
      return d.candidates?.[0]?.content?.parts?.[0]?.text || "No Gemini response.";
    }
    return "Offline / No API key set in Vault. Query saved in Q(t) buffer.";
  }
};

if (window.ZAI) {
  const origSubmit = window.ZAI.submitWrite.bind(window.ZAI);
  window.ZAI.submitWrite = async function(id) {
    if (id !== "search") return origSubmit(id);
    const q = (document.getElementById("iz-write-search")?.value || "").trim();
    if (!q) return;
    window.ZAI.dispatch("search", "QUERY", "🔍 " + q, "", false);
    const ans = await window.ZAISearchAI.ask(q);
    window.ZAI.dispatch("search", "AI_ANSWER", "🤖 " + ans, "", false);
  };
}
