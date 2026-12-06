// IZRAi Public Customer PWA Installer & Safe Public Config (v50)
window.ZAIInstaller = {
  deferredPrompt: null,
  // Public-safe endpoints only (NO secret keys ever stored in frontend code)
  PUBLIC_CONFIG: {
    paystackPk: "",   // Optional: paste your public pk_live_... here so customers can checkout immediately
    supabaseUrl: "",  // Optional: paste your https://supabase.co URL here
    supabaseAnon: "", // Optional: paste your public anon key here
    backendUrl: ""    // Optional: paste your https://onrender.com URL here
  },
  applyPublicDefaults() {
    const c = this.PUBLIC_CONFIG;
    if (c.paystackPk && !localStorage.getItem("izrai_paystack_pk")) localStorage.setItem("izrai_paystack_pk", c.paystackPk);
    if (c.supabaseUrl && !localStorage.getItem("izrai_sb_url")) localStorage.setItem("izrai_sb_url", c.supabaseUrl);
    if (c.supabaseAnon && !localStorage.getItem("izrai_sb_key")) localStorage.setItem("izrai_sb_key", c.supabaseAnon);
    if (c.backendUrl && !localStorage.getItem("izrai_fastapi_url")) localStorage.setItem("izrai_fastapi_url", c.backendUrl);
  },
  async installApp() {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      await this.deferredPrompt.userChoice;
      this.deferredPrompt = null;
    } else {
      alert("📲 To install IZRAi 7-in-1 OS:\n• Android Chrome: Tap ⋮ (top right) → 'Install app' or 'Add to Home screen'\n• iPhone Safari: Tap Share (↑) → 'Add to Home Screen'");
    }
  },
  async shareApp() {
    const url = window.location.origin + "/izrai-os/";
    if (navigator.share) {
      try { await navigator.share({ title: "IZRAi 7-in-1 OS", text: "Download IZRAi 7-in-1 OS (Pulse, Lens, Stream, Worlds, Link, Tube & Universal Search):", url }); return; } catch {}
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      alert("🔗 App Link Copied! Paste on WhatsApp to share: " + url);
    }
  }
};

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  ZAIInstaller.deferredPrompt = e;
});

window.addEventListener("DOMContentLoaded", () => {
  ZAIInstaller.applyPublicDefaults();
  const bar = document.getElementById("iz-rt-telemetry-bar");
  if (bar && !document.getElementById("iz-install-pill")) {
    const wrap = document.createElement("div");
    wrap.id = "iz-install-pill";
    wrap.style.cssText = "width:calc(100% - 20px);max-width:680px;margin:6px auto 0 auto;display:grid;grid-template-columns:1fr 1fr;gap:6px;";
    wrap.innerHTML = `<button onclick="ZAIInstaller.installApp()" style="min-height:36px;background:#065f46;color:#34d399;border:1px solid #10b981;border-radius:8px;font-size:11px;font-weight:800;">📲 Install App</button>
      <button onclick="ZAIInstaller.shareApp()" style="min-height:36px;background:#0f172a;color:#38bdf8;border:1px solid #1e293b;border-radius:8px;font-size:11px;font-weight:800;">📤 Share Link</button>`;
    bar.parentNode.insertBefore(wrap, bar.nextSibling);
  }
});
