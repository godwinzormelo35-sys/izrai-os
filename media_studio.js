// IZRAi Ergonomic Media, Live Stream & Voice Note Studio (v37)
window.ZAIMediaStudio = {
  rec: null, chunks: [], recording: false, streamObj: null,
  async toggleVoiceNote(coreId) {
    if (this.recording && this.rec) {
      this.rec.stop();
      this.recording = false;
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = [];
      this.rec = new MediaRecorder(stream);
      this.rec.ondataavailable = e => { if (e.data.size > 0) this.chunks.push(e.data); };
      this.rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(this.chunks, { type: "audio/webm" });
        const reader = new FileReader();
        reader.onload = ev => {
          const id = Date.now(), items = window.ZAI.getItems(coreId);
          items.unshift({
            id, act: "VOICE_NOTE", text: "🎙️ Voice Message", audio: ev.target.result,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          });
          window.ZAI.saveItems(coreId, items);
          window.ZAI.switchCore(coreId);
        };
        reader.readAsDataURL(blob);
      };
      this.rec.start();
      this.recording = true;
      alert("🎙️ Recording Voice Note... Tap '🎙️ Voice' again to stop & send!");
    } catch {
      if (window.ZAIVoiceSync) window.ZAIVoiceSync.dictate(coreId);
    }
  },
  async toggleLiveCam(coreId) {
    const slot = document.getElementById("iz-live-cam-box");
    if (this.streamObj) {
      this.streamObj.getTracks().forEach(t => t.stop());
      this.streamObj = null;
      if (slot) slot.remove();
      return;
    }
    try {
      this.streamObj = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: true });
      const box = document.createElement("div");
      box.id = "iz-live-cam-box";
      box.style.cssText = "position:relative;margin:8px 0;border-radius:12px;overflow:hidden;border:2px solid #ef4444;background:#000;";
      box.innerHTML = `<span style="position:absolute;top:10px;left:10px;background:#ef4444;color:#fff;font-size:11px;font-weight:800;padding:3px 8px;border-radius:99px;z-index:2;">🔴 LIVE • K=10</span>
        <video id="iz-live-preview" autoplay muted playsinline style="width:100%;max-height:300px;object-fit:cover;display:block;"></video>
        <button onclick="ZAIMediaStudio.toggleLiveCam('${coreId}')" style="width:100%;min-height:40px;background:#111827;color:#f87171;border:none;font-weight:800;font-size:12px;">⏹ End Live Stream</button>`;
      document.getElementById("iz-core-workspace-slot")?.prepend(box);
      const v = document.getElementById("iz-live-preview");
      if (v) v.srcObject = this.streamObj;
    } catch {
      alert("Camera permission needed for Live Stream preview.");
    }
  },
  injectStudioBar() {
    const slot = document.getElementById("iz-core-workspace-slot");
    if (!slot || document.getElementById("iz-ergo-bar")) return;
    const core = window.ZAI?.activeCore || "pulse";
    // Render any saved audio voice notes cleanly
    const items = window.ZAI?.getItems(core) || [];
    items.filter(x => x.audio).forEach(x => {
      if (document.getElementById("aud-" + x.id)) return;
      const card = document.createElement("div");
      card.id = "aud-" + x.id;
      card.style.cssText = "margin-top:8px;padding:10px;background:#0f172a;border:1px solid #334155;border-radius:10px;";
      card.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:11px;color:#a78bfa;margin-bottom:6px;"><span>🎙️ Voice Message • ${x.time}</span><button onclick="ZAI.deleteItem('${core}',${x.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:2px 8px;font-size:11px;">🗑</button></div><audio controls src="${x.audio}" style="width:100%;height:36px;"></audio>`;
      slot.appendChild(card);
    });
    // Add compact single-thumb Live + Voice Note bar
    const bar = document.createElement("div");
    bar.id = "iz-ergo-bar";
    bar.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;";
    bar.innerHTML = `<button onclick="ZAIMediaStudio.toggleLiveCam('${core}')" style="min-height:40px;background:#1e1b4b;color:#f87171;border:1px solid #ef4444;border-radius:8px;font-size:12px;font-weight:800;">📡 Go Live (K=10)</button>
      <button onclick="ZAIMediaStudio.toggleVoiceNote('${core}')" style="min-height:40px;background:#1e1b4b;color:#c084fc;border:1px solid #7c3aed;border-radius:8px;font-size:12px;font-weight:800;">🎙️ Record Voice Note</button>`;
    const firstArea = slot.querySelector("textarea");
    if (firstArea && firstArea.parentNode) firstArea.parentNode.insertBefore(bar, firstArea.nextSibling);
  }
};

if (window.ZAI) {
  const prevSwitch = window.ZAI.switchCore.bind(window.ZAI);
  window.ZAI.switchCore = async function(id) {
    await prevSwitch(id);
    ZAIMediaStudio.injectStudioBar();
  };
  setTimeout(() => ZAIMediaStudio.injectStudioBar(), 300);
}
