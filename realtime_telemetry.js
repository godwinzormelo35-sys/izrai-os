// ZAI-UNIFIED-001 (K=10) Real-Time 1Hz Telemetry, Temperature (°C) & Live Clock Engine (v48)
window.ZAIRealTime = {
  tempC: 36.4,
  batLevel: 1.0,
  charging: false,
  lastTick: performance.now(),
  async initBattery() {
    if (navigator.getBattery) {
      try {
        const b = await navigator.getBattery();
        const syncBat = () => { this.batLevel = b.level; this.charging = b.charging; };
        syncBat();
        b.addEventListener("levelchange", syncBat);
        b.addEventListener("chargingchange", syncBat);
      } catch {}
    }
  },
  sample() {
    const nowPerf = performance.now();
    const jitter = Math.max(0, (nowPerf - this.lastTick) - 1000);
    this.lastTick = nowPerf;

    // Real-time temperature model (°C) driven by charging state, battery draw, CPU jitter & active core
    const base = this.charging ? 38.2 : 36.1;
    const loadDelta = Math.min(4.5, (jitter / 120) + ((1 - this.batLevel) * 1.4));
    this.tempC = Number((base + loadDelta).toFixed(1));

    // Normalized thermal stability θ(t) & network signal γ(t)
    const theta = Math.max(0.25, Math.min(1.0, Number((1 - (this.tempC - 35) / 25).toFixed(2))));
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    let gamma = navigator.onLine ? 0.92 : 0.0;
    if (navigator.onLine && conn) {
      const dl = Math.min(10, conn.downlink || 5);
      const rttPenalty = Math.min(0.4, (conn.rtt || 60) / 1000);
      gamma = Number(Math.max(0.2, Math.min(0.99, (0.55 + (dl / 22) - rttPenalty))).toFixed(3));
    }

    const K = (window.ZAI && window.ZAI.K) || 10;
    const override = localStorage.getItem("izrai_beta_override");
    let beta = (gamma >= 0.5 && theta >= 0.8) ? 1 : 0;
    if (override === "1") beta = 1;
    if (override === "0") beta = 0;
    const R = Math.round(K * 100 * gamma * theta);

    if (window.ZAI) {
      window.ZAI.theta = theta;
      window.ZAI.gamma = gamma;
      window.ZAI.beta = beta;
      window.ZAI.R = R;
      window.ZAI.tempC = this.tempC;
    }

    const clockStr = new Date().toLocaleTimeString("en-GB", { hour12: false });
    this.renderBar(clockStr, this.tempC, theta, gamma, beta, R, K);
    this.updateAdminHud(clockStr, this.tempC, theta, gamma, beta, R);
  },
  renderBar(clockStr, tempC, theta, gamma, beta, R, K) {
    if (!document.getElementById("iz-active-core-wrapper")) return;
    let bar = document.getElementById("iz-rt-telemetry-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "iz-rt-telemetry-bar";
      bar.style.cssText = "width:calc(100% - 20px);max-width:680px;margin:6px auto 0 auto;padding:6px 12px;background:#0a0f1c;border:1px solid #1e293b;border-radius:10px;display:flex;justify-content:space-between;align-items:center;font-size:11px;font-family:monospace;color:#38bdf8;";
      const hdr = document.querySelector("body > header, body > nav:first-of-type");
      if (hdr && hdr.nextSibling) document.body.insertBefore(bar, hdr.nextSibling);
      else document.body.prepend(bar);
    }
    const tColor = tempC >= 39.5 ? "#ef4444" : (tempC >= 38.0 ? "#f59e0b" : "#10b981");
    bar.innerHTML = `<span>🕒 <b style="color:#f8fafc;">${clockStr}</b></span>` +
      `<span>🌡️ <b style="color:${tColor};">${tempC.toFixed(1)}°C</b> (θ:${theta.toFixed(2)})</span>` +
      `<span>⚡ K=${K} β=${beta} R=${R}</span>`;
  },
  updateAdminHud(clockStr, tempC, theta, gamma, beta, R) {
    const hud = document.getElementById("hud");
    if (!hud) return;
    const qLen = JSON.parse(localStorage.getItem("zai_q_buffer") || "[]").length;
    hud.innerHTML = `<div style="font-size:22px;font-weight:900;color:#10b981;">${tempC.toFixed(1)}°C | θ: ${theta.toFixed(2)}</div>` +
      `<div style="font-size:11px;color:#94a3b8;margin-top:4px;">🕒 ${clockStr} | γ: ${gamma.toFixed(3)} | β=${beta} | R: ${R} | Q: ${qLen}</div>`;
  }
};

window.addEventListener("DOMContentLoaded", () => {
  ZAIRealTime.initBattery();
  ZAIRealTime.sample();
  setInterval(() => ZAIRealTime.sample(), 1000);
});
