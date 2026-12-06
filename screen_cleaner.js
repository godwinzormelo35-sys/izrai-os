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
