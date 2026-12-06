cat << 'EOF' > zai_kernel.js
class ZAIKernel {
  constructor() {
    this.K = 10;
    this.lambda = 0.8;
    this.tSafe = 36.0;
    this.tempC = 36.0;
    this.theta = 1.0;
    this.gamma = 0.85;
    this.beta = 1;
    this.R = 680;
    this.activeCore = "pulse";
    this.modules = {};
    this.queue = JSON.parse(localStorage.getItem("zai_q_buffer") || "[]");
  }

  registerCore(id, moduleInstance) {
    this.modules[id] = moduleInstance;
    moduleInstance.init?.(this);
  }

  switchCore(id) {
    if (!this.modules[id]) return;
    this.activeCore = id;
    document.querySelectorAll("[data-iz-dock]").forEach(btn => {
      const isMatch = btn.getAttribute("data-iz-dock") === id;
      btn.style.color = isMatch ? "#10b981" : "#94a3b8";
      btn.style.fontWeight = isMatch ? "700" : "500";
    });
    this.modules[id].onActivate?.(this);
  }

  async updateState() {
    const t0 = performance.now();
    await new Promise(r => setTimeout(r, 40));
    const jitter = Math.max(0, (performance.now() - t0) - 40);

    const instantTemp = this.tSafe + Math.min(12.0, jitter * 0.30);
    this.tempC = (this.tempC * 0.85) + (instantTemp * 0.15);
    this.theta = Math.exp(-(this.K / 100) * Math.max(0, this.tempC - this.tSafe));

    const pingStart = performance.now();
    try {
      await fetch("index.html", { method: "HEAD", cache: "no-store" });
      const tau = (performance.now() - pingStart) / 1000;
      this.gamma = Math.exp(-this.lambda * tau);
    } catch {
      this.gamma = 0.0;
    }

    const gammaEff = this.gamma * this.theta;
    const override = localStorage.getItem("izrai_beta_override");
    this.beta = (override !== null && override !== "")
      ? parseFloat(override)
      : (gammaEff >= 0.60 ? 1 : gammaEff >= 0.25 ? 0.5 : 0);

    const baseR = this.beta * (800 * this.gamma) + (1 - this.beta) * 220;
    this.R = Math.round(this.theta * baseR + (1 - this.theta) * 120);

    const hud = Array.from(document.querySelectorAll("div, span"))
      .find(el => el.textContent.includes("ZAI-001"));
    if (hud) {
      hud.textContent = `ZAI-001 γ:${this.gamma.toFixed(3)} θ:${this.theta.toFixed(2)} ${this.tempC.toFixed(1)}°C R:${this.R} K:${this.K}`;
    }

    Object.values(this.modules).forEach(mod => mod.onKernelTick?.(this));
  }

  dispatch(coreName, actionType, payload) {
    const packet = {
      id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
      core: coreName,
      action: actionType,
      payload,
      kFactor: this.K,
      timestamp: Date.now()
    };
    this.queue.push(packet);
    localStorage.setItem("zai_q_buffer", JSON.stringify(this.queue));
    return packet;
  }
}

window.ZAI = new ZAIKernel();

const IZ_CORES = [
  { id: "pulse",  label: "Pulse",  title: "IZRAi Pulse",  role: "Social Timeline & Groups" },
  { id: "lens",   label: "Lens",   title: "IZRAi Lens",   role: "Photo & 90% WebP Studio" },
  { id: "stream", label: "Stream", title: "IZRAi Stream", role: "Short Vertical Video Reels" },
  { id: "worlds", label: "Worlds", title: "IZRAi Worlds", role: "Broadcast Channels & Files" },
  { id: "link",   label: "Link",   title: "IZRAi Link",   role: "AES-256 Private Chats" },
  { id: "tube",   label: "Tube",   title: "IZRAi Tube",   role: "Long-Form Video & R2 Stream" },
  { id: "search", label: "Search", title: "IZRAi Search", role: "Hybrid Web & OmniCore AI" }
];

IZ_CORES.forEach(cfg => {
  window.ZAI.registerCore(cfg.id, {
    config: cfg,
    init(kernel) { console.log(`[${cfg.title}] mounted on ZAI K=${kernel.K}`); },
    onKernelTick(kernel) {}
  });
});

window.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("iz-7core-dock")) {
    const dock = document.createElement("nav");
    dock.id = "iz-7core-dock";
    dock.style.cssText = "position:fixed;bottom:0;left:0;right:0;height:60px;background:#0f172a;border-top:1px solid #1e293b;display:grid;grid-template-columns:repeat(7,1fr);align-items:center;z-index:9999;padding:4px 2px;";
    IZ_CORES.forEach(cfg => {
      const btn = document.createElement("button");
      btn.setAttribute("data-iz-dock", cfg.id);
      btn.textContent = cfg.label;
      btn.style.cssText = "background:none;border:none;color:#94a3b8;font-size:12px;min-height:44px;cursor:pointer;";
      btn.onclick = () => window.ZAI.switchCore(cfg.id);
      dock.appendChild(btn);
    });
    document.body.style.paddingBottom = "72px";
    document.body.appendChild(dock);
  }
  window.ZAI.switchCore("pulse");
  window.ZAI.updateState();
});

setInterval(() => window.ZAI.updateState(), 5000);
