// IZRAi 7-in-1 OS Unified Sign In, Founder Auth & Clean Sign Out Engine (v92)
window.ZAIAuth = {
  open: false,
  getUser() {
    try { return JSON.parse(localStorage.getItem("izrai_user") || "null"); } catch { return null; }
  },
  isOwner() {
    return localStorage.getItem("izrai_owner_mode") === "1";
  },
  toggle(force) {
    this.open = typeof force === "boolean" ? force : !this.open;
    let m = document.getElementById("iz-auth-modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "iz-auth-modal";
      m.style.cssText = "display:none;position:fixed;inset:0;background:rgba(2,6,23,0.82);z-index:10001;align-items:center;justify-content:center;padding:14px;";
      m.onclick = (e) => { if (e.target === m) this.toggle(false); };
      m.innerHTML = `<div id="iz-auth-card" style="width:100%;max-width:400px;background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:16px;box-shadow:0 24px 60px rgba(0,0,0,0.9);"></div>`;
      document.body.appendChild(m);
    }
    m.style.display = this.open ? "flex" : "none";
    if (this.open) this.render();
  },
  signIn() {
    const name = (document.getElementById("iz-auth-name")?.value || "").trim();
    const contact = (document.getElementById("iz-auth-contact")?.value || "").trim();
    if (!name) return alert("Enter your display name to Sign In.");
    localStorage.setItem("izrai_user", JSON.stringify({ name, contact, signedInAt: Date.now() }));
    this.syncBadge();
    this.toggle(false);
    alert(`✅ Signed in as ${name}`);
  },
  signOut() {
    localStorage.removeItem("izrai_user");
    localStorage.removeItem("izrai_owner_mode");
    this.syncBadge();
    this.toggle(false);
    alert("🔒 Signed Out cleanly. Session reset to Guest User.");
  },
  render() {
    const card = document.getElementById("iz-auth-card");
    if (!card) return;
    const u = this.getUser();
    const owner = this.isOwner();
    if (u || owner) {
      const label = owner ? "👑 Founder Administrator" : `👤 ${u.name}`;
      const sub = owner ? "Full Founder Privileges • Zero-Fee Vault Active" : (u.contact || "Standard Member Session");
      card.innerHTML = `
        <div style="font-size:15px;font-weight:900;color:#f8fafc;margin-bottom:4px;">${label}</div>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:14px;">${sub}</div>
        <div style="display:grid;gap:8px;">
          <button onclick="ZAIAuth.signOut()" style="min-height:42px;background:#ef4444;color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:900;">🚪 Sign Out & Lock Session</button>
          <button onclick="ZAIAuth.toggle(false)" style="min-height:38px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:10px;font-size:12px;font-weight:700;">✕ Close</button>
        </div>`;
    } else {
      card.innerHTML = `
        <div style="font-size:15px;font-weight:900;color:#f8fafc;margin-bottom:4px;">🔐 Sign In to IZRAi 7-in-1 OS</div>
        <div style="font-size:11px;color:#94a3b8;margin-bottom:12px;">Zero-Knowledge Local & Cloud Session</div>
        <div style="display:grid;gap:8px;margin-bottom:12px;">
          <input id="iz-auth-name" placeholder="Full Name or Handle" style="padding:10px;background:#090d16;color:#fff;border:1px solid #334155;border-radius:8px;font-size:13px;">
          <input id="iz-auth-contact" placeholder="Phone or Email (Optional)" style="padding:10px;background:#090d16;color:#fff;border:1px solid #334155;border-radius:8px;font-size:13px;">
        </div>
        <div style="display:grid;gap:8px;">
          <button onclick="ZAIAuth.signIn()" style="min-height:42px;background:#38bdf8;color:#082f49;border:none;border-radius:10px;font-size:13px;font-weight:900;">✅ Sign In</button>
          <button onclick="ZAIAuth.toggle(false)" style="min-height:38px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:10px;font-size:12px;font-weight:700;">Continue as Guest User</button>
        </div>`;
    }
  },
  syncBadge() {
    const u = this.getUser();
    const owner = this.isOwner();
    const btn = Array.from(document.querySelectorAll("button,span,div")).find(el =>
      el.children.length === 0 && /Guest User|Founder|Signed in:/i.test(el.textContent || "")
    );
    if (btn) {
      btn.style.cursor = "pointer";
      btn.onclick = () => this.toggle(true);
      btn.textContent = owner ? "👑 Founder (Sign Out)" : u ? `👤 ${u.name} (Sign Out)` : "👤 Guest User • Sign In";
    }
  }
};
window.addEventListener("DOMContentLoaded", () => setInterval(() => ZAIAuth.syncBadge(), 500));
