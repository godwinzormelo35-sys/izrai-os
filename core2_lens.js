// CORE 2: IZRAi Lens — Photo Studio, Live Filters, EXIF Strip & 90% WebP Engine (K=10)
window.ZAILensCore = {
  filter: "none",
  rawImg: null,
  fileName: "izrai_lens.webp",
  setFilter(f) {
    this.filter = f;
    const prev = document.getElementById("lens-preview-img");
    if (prev) prev.style.filter = f;
  },
  loadPhoto(inp) {
    const file = inp.files?.[0]; if (!file) return;
    this.fileName = file.name.replace(/\.[^.]+$/, "") + ".webp";
    const r = new FileReader();
    r.onload = e => {
      this.rawImg = e.target.result;
      const box = document.getElementById("lens-studio-preview");
      const prev = document.getElementById("lens-preview-img");
      if (box && prev) { prev.src = this.rawImg; prev.style.filter = this.filter; box.style.display = "block"; }
    };
    r.readAsDataURL(file);
  },
  publishLens() {
    if (!this.rawImg) return alert("Select or capture a photo first.");
    const cap = (document.getElementById("iz-write-lens")?.value || "").trim() || this.fileName;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      const sc = Math.min(1, 1080 / img.width);
      c.width = Math.round(img.width * sc);
      c.height = Math.round(img.height * sc);
      const ctx = c.getContext("2d");
      ctx.filter = this.filter || "none";
      ctx.drawImage(img, 0, 0, c.width, c.height);
      const webpData = c.toDataURL("image/webp", 0.75); // 90% data savings + EXIF stripped
      const id = Date.now(), items = window.ZAI.getItems("lens");
      items.unshift({ id, act: "LENS_PHOTO", text: cap, img: webpData, likes: 0, liked: false, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
      window.ZAI.saveItems("lens", items);
      window.ZAI.queue.push({ id, core: "lens", act: "LENS_PHOTO", text: cap, K: window.ZAI.K });
      localStorage.setItem("zai_q_buffer", JSON.stringify(window.ZAI.queue));
      this.rawImg = null; this.filter = "none";
      window.ZAI.switchCore("lens");
    };
    img.src = this.rawImg;
  },
  toggleHeart(itemId) {
    window.ZAI.saveItems("lens", window.ZAI.getItems("lens").map(it => it.id !== itemId ? it : { ...it, liked: !it.liked, likes: Math.max(0, (it.likes || 0) + (!it.liked ? 1 : -1)) }));
    window.ZAI.switchCore("lens");
  },
  renderComposer() {
    const filters = [
      ["Original", "none"],
      ["Accra Gold", "sepia(0.35) saturate(1.4) brightness(1.05)"],
      ["Volta Cool", "hue-rotate(185deg) saturate(1.25)"],
      ["Noir B&W", "grayscale(1) contrast(1.25)"],
      ["Vivid Pop", "contrast(1.2) saturate(1.6)"]
    ];
    const fBtns = filters.map(([name, css]) => `<button onclick="ZAILensCore.setFilter('${css}')" style="padding:6px 8px;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;font-size:11px;font-weight:700;">${name}</button>`).join("");
    return `
      <input type="file" id="iz-pic-lens" accept="image/*" style="display:none;" onchange="ZAILensCore.loadPhoto(this)">
      <button onclick="document.getElementById('iz-pic-lens').click()" style="width:100%;min-height:46px;background:#1e293b;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;font-weight:800;font-size:13px;">📸 Choose / Capture Photo (90% WebP + EXIF Strip)</button>
      <div id="lens-studio-preview" style="display:none;margin-top:8px;padding:8px;background:#0a0f1c;border:1px solid #334155;border-radius:8px;">
        <img id="lens-preview-img" style="width:100%;max-height:220px;object-fit:contain;border-radius:6px;margin-bottom:8px;">
        <div style="display:flex;flex-wrap:wrap;gap:4px;">${fBtns}</div>
      </div>
      <textarea id="iz-write-lens" rows="2" placeholder="Write a photo caption or story..." style="margin-top:8px;width:100%;padding:10px;background:#0a0f1c;color:#fff;border:1px solid #334155;border-radius:8px;font-size:14px;"></textarea>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">
        <button onclick="ZAIVoiceSync.dictate('lens')" style="min-height:44px;background:#0f172a;color:#a78bfa;border:1px solid #334155;border-radius:8px;font-weight:700;font-size:12px;">🎙️ Voice Caption</button>
        <button onclick="ZAILensCore.publishLens()" style="min-height:44px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-weight:800;font-size:12px;">✨ Publish to Lens</button>
      </div>`;
  },
  renderFeed() {
    const items = window.ZAI.getItems("lens");
    if (!items.length) return `<p style="color:#64748b;font-size:12px;margin-top:10px;">No photos in IZRAi Lens yet. Tap above to shoot or upload!</p>`;
    const dl = window.ZAICediVault ? ZAICediVault.sym() + ZAICediVault.rates().dl.toFixed(2) : "$1.00";
    const ad = window.ZAICediVault ? ZAICediVault.sym() + ZAICediVault.rates().boost.toFixed(2) : "$5.00";
    return `<div style="margin-top:12px;display:flex;flex-direction:column;gap:12px;">` + items.map(it => `
      <div style="background:#0a0f1c;border:1px solid ${it.boosted ? '#f59e0b' : '#1e293b'};border-radius:10px;padding:10px;">
        ${it.img ? `<img src="${it.img}" ondblclick="ZAILensCore.toggleHeart(${it.id})" style="width:100%;max-height:300px;object-fit:contain;border-radius:8px;margin-bottom:8px;">` : ""}
        <div style="font-size:13px;color:#f8fafc;margin-bottom:6px;">${it.text} ${it.boosted ? "• 📢 SPONSORED" : ""}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
          <span style="font-size:10px;color:#64748b;">WebP • EXIF Stripped • ${it.time}</span>
          <div style="display:flex;gap:6px;">
            <button onclick="ZAILensCore.toggleHeart(${it.id})" style="background:${it.liked ? '#881337' : '#1e293b'};color:#fb7185;border:1px solid #334155;border-radius:6px;padding:6px 10px;min-height:36px;font-size:12px;font-weight:700;">❤️ ${it.likes || 0}</button>
            <button onclick="ZAI.boostItem('lens',${it.id})" style="background:#f59e0b;color:#111827;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:800;">📢 ${ad}</button>
            <button onclick="ZAI.downloadItem('lens',${it.id})" style="background:#3b82f6;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">⬇ ${dl}</button>
            <button onclick="ZAI.deleteItem('lens',${it.id})" style="background:#ef4444;color:#fff;border:none;border-radius:6px;padding:6px 8px;min-height:36px;font-size:11px;font-weight:700;">🗑</button>
          </div>
        </div>
      </div>`).join("") + `</div>`;
  }
};
if (window.ZAI) {
  const pc = window.ZAI.renderComposer.bind(window.ZAI), pf = window.ZAI.renderFeed.bind(window.ZAI);
  window.ZAI.renderComposer = id => id === "lens" ? ZAILensCore.renderComposer() : pc(id);
  window.ZAI.renderFeed = id => id === "lens" ? ZAILensCore.renderFeed() : pf(id);
  if (window.ZAI.activeCore === "lens") window.ZAI.switchCore("lens");
}