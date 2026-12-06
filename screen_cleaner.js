// Remove legacy duplicate dashboard & keep unified K=10 7-Core OS
window.addEventListener("DOMContentLoaded", () => {
  const purgeLegacy = () => {
    const keepIds = new Set(["iz-active-core-wrapper", "iz-cedi-checkout-card", "iz-7core-dock"]);
    Array.from(document.body.children).forEach((el, idx) => {
      if (idx === 0 || el.tagName === "SCRIPT" || el.tagName === "STYLE" || keepIds.has(el.id)) return;
      const txt = el.textContent || "";
      if (txt.includes("ZAI-001") || txt.includes("IZRAi Omni") || txt.includes("Groq/Gemini") || txt.includes("Sync")) {
        el.remove();
      }
    });
  };
  purgeLegacy();
  setTimeout(purgeLegacy, 400);
});
