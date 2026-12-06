// ZAI-UNIFIED-001 (K=10) Turbo Performance & Memory Optimizer
window.ZAITurbo = {
  blobUrls: [],
  trackBlob(url) { this.blobUrls.push(url); return url; },
  flushBlobs() {
    while (this.blobUrls.length) URL.revokeObjectURL(this.blobUrls.pop());
  },
  boostDOM() {
    document.querySelectorAll("img").forEach(i => { i.loading = "lazy"; i.decoding = "async"; });
    document.querySelectorAll("#iz-core-workspace-slot > div > div").forEach(c => {
      c.style.contentVisibility = "auto";
      c.style.containIntrinsicSize = "120px";
    });
  }
};

// Hook into ZAIKernel to reclaim video RAM on tab switch & boost rendering
if (window.ZAI) {
  const origSwitch = window.ZAI.switchCore.bind(window.ZAI);
  window.ZAI.switchCore = async function(id) {
    ZAITurbo.flushBlobs();
    await origSwitch(id);
    ZAITurbo.boostDOM();
  };
  // Pause heavy network pings when app tab is hidden in background
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) window.ZAI.updateState();
  });
}
