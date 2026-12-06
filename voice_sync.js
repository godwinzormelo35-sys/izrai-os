window.ZAIVoiceSync = {
  dictate(coreId) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return alert("Voice recognition not supported in this browser.");
    const rec = new SR();
    rec.lang = "en-GH";
    rec.onresult = e => {
      const box = document.getElementById("iz-write-" + coreId);
      if (box) box.value = (box.value + " " + e.results[0][0].transcript).trim();
    };
    rec.start();
  },
  async autoDrain() {
    if (!window.ZAI || window.ZAI.beta < 0.5 || !window.ZAI.queue.length) return;
    const api = localStorage.getItem("izrai_fastapi_url");
    if (!api) return;
    const batch = window.ZAI.queue.slice(0, window.ZAI.K);
    try {
      const r = await fetch(api + "/api/drain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(batch.map(p => ({ core: p.core, action: p.act, cipher_payload: btoa(unescape(encodeURIComponent(p.text || ""))), k_factor: window.ZAI.K })))
      });
      if (r.ok) {
        window.ZAI.queue = window.ZAI.queue.slice(batch.length);
        localStorage.setItem("zai_q_buffer", JSON.stringify(window.ZAI.queue));
      }
    } catch {}
  }
};

if (window.ZAI) {
  const origComp = window.ZAI.renderComposer.bind(window.ZAI);
  window.ZAI.renderComposer = function(id) {
    return origComp(id) + `<button onclick="ZAIVoiceSync.dictate('${id}')" style="margin-top:6px;width:100%;min-height:40px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎙️ Voice Input (Speak to Write)</button>`;
  };
  window.ZAI.switchCore(window.ZAI.activeCore);
  setInterval(() => ZAIVoiceSync.autoDrain(), 10000);
}
