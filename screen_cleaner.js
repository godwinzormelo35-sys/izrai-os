// ZAI Screen Cleaner & Legacy Broadcast Remover (v35)
window.addEventListener("DOMContentLoaded", () => {
  const cleanOld = () => {
    const keep = new Set(["iz-active-core-wrapper", "iz-cedi-checkout-card", "iz-7core-dock"]);
    Array.from(document.body.children).forEach((el, idx) => {
      if (idx === 0 || el.tagName === "SCRIPT" || el.tagName === "STYLE" || keep.has(el.id)) return;
      const t = el.textContent || "";
      if (t.includes("Unified Broadcast") || t.includes("ISO Grid") || t.includes("ZAI-001") || t.includes("IZRAi Omni") || t.includes("Groq/Gemini")) {
        el.remove();
      }
    });
  };
  cleanOld();
  setInterval(cleanOld, 800);
});

// Compact Single-Screen Fit & Collapsible Vault Polish (v38)
window.addEventListener("DOMContentLoaded", () => {
  const refineFit = () => {
    // 1. Hide redundant full-width 'Voice Dictate Post' button & keep compact 3-button studio bar
    document.querySelectorAll("#iz-core-workspace-slot button").forEach(b => {
      if ((b.textContent || "").includes("Voice Dictate Post") || (b.textContent || "").includes("Voice Desc")) b.style.display = "none";
    });
    const bar = document.getElementById("iz-ergo-bar");
    if (bar && !bar.dataset.upgraded) {
      bar.dataset.upgraded = "1";
      bar.style.gridTemplateColumns = "1fr 1fr 1fr";
      const core = window.ZAI?.activeCore || "pulse";
      bar.innerHTML = `
        <button onclick="ZAIMediaStudio.toggleLiveCam('${core}')" style="min-height:40px;background:#1e1b4b;color:#f87171;border:1px solid #ef4444;border-radius:8px;font-size:11px;font-weight:800;">📡 Live</button>
        <button onclick="ZAIMediaStudio.toggleVoiceNote('${core}')" style="min-height:40px;background:#1e1b4b;color:#c084fc;border:1px solid #7c3aed;border-radius:8px;font-size:11px;font-weight:800;">🎙️ Voice Note</button>
        <button onclick="ZAIVoiceSync.dictate('${core}')" style="min-height:40px;background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;font-size:11px;font-weight:700;">🗣️ Dictate</button>`;
    }

    // 2. Make Global Vault compact with a 1-tap Top-Up Drawer so feed gets maximum screen space
    const vCard = document.getElementById("iz-cedi-checkout-card");
    if (vCard && !vCard.dataset.compactReady) {
      vCard.dataset.compactReady = "1";
      const rows = Array.from(vCard.children);
      if (rows.length >= 4) {
        const bodyWrap = document.createElement("div");
        bodyWrap.id = "iz-vault-drawer";
        bodyWrap.style.display = "none";
        bodyWrap.style.marginTop = "10px";
        rows.slice(1).forEach(r => bodyWrap.appendChild(r));
        vCard.appendChild(bodyWrap);

        const topRight = rows[0].querySelector("div:last-child");
        if (topRight) {
          const tog = document.createElement("button");
          tog.textContent = "+ Top Up";
          tog.style.cssText = "min-height:34px;padding:4px 10px;background:#10b981;color:#022c22;border:none;border-radius:8px;font-size:11px;font-weight:800;";
          tog.onclick = () => { bodyWrap.style.display = bodyWrap.style.display === "none" ? "block" : "none"; };
          topRight.prepend(tog);
        }
      }
    }
  };
  refineFit();
  setInterval(refineFit, 500);
});
