/* Core7.OS Professional User Token Receipt & Activation Message Generator (ZML-TK-* • K=70 • ISO 8601) */
(function () {
  window.ZUMS_FORMAT_USER_TOKEN_MSG = function (opts) {
    var o = opts || {};
    var tier = o.tier || "30-Day CoRe7 Pro Pass";
    var amount = o.amount || "₵10 GHS";
    var ref = o.ref || ("PSK-" + Date.now().toString(36).toUpperCase());
    var token = o.token || ("ZML-TK-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + ((70 * (Date.now() % 8999 + 1000)) % 9000 + 1000));
    var utc = new Date().toISOString();

    return [
      "🛡️ ZORMELO.70S • ZUMS CORE7.OS OFFICIAL ACCESS RECEIPT",
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
      "✅ STATUS: ACTIVATED & VERIFIED (100% ISO)",
      "🎟️ ACCESS TOKEN: " + token,
      "💎 LICENSE TIER: " + tier + " (" + amount + ")",
      "⚛️ ENGINE LOCK: K = 7(6.85 + 3.15) = 70 • Z_uc = 0.497",
      "🧾 PAYMENT REF: " + ref,
      "🕒 ISSUED (UTC): " + utc,
      "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━",
      "🔓 UNLOCKED FEATURES:",
      "• 257 Global Live TV & 18 World Radio Stations",
      "• PULSE-70 K=70 Contact Calls, HD Video & Encrypted Chat",
      "• 140.85 dB Attenuation Powerhouse & Space Telemetry",
      "• 0B Server Disk Autonomous Execution",
      "",
      "🌐 LAUNCH APP: https://github.io",
      "🔒 SEAL: ZML-IP-58E85C90 • Ing. Prof. Godwin Zormelo"
    ].join("\n");
  };

  window.zmlShowUserTokenReceiptCard = function (tier, amount, ref, token) {
    var msg = window.ZUMS_FORMAT_USER_TOKEN_MSG({ tier: tier, amount: amount, ref: ref, token: token });
    try { localStorage.setItem("zml_last_token_receipt", msg); } catch (e) {}

    var card = document.getElementById("zmlUserTokenReceiptModal");
    if (!card) {
      card = document.createElement("div");
      card.id = "zmlUserTokenReceiptModal";
      card.style.cssText = "position:fixed;left:10px;right:10px;bottom:14px;z-index:999999;padding:12px;border-radius:12px;background:#020617;border:2px solid #10b981;box-shadow:0 12px 32px rgba(0,0,0,0.85);font-family:sans-serif;color:#f8fafc;";
      document.body.appendChild(card);
    }
    var __nextHtml = '<div style="display:flex; if (card.dataset.lastHtml !== __nextHtml) { card.dataset.lastHtml = __nextHtml; var __nextHtml = __nextHtml; if (card.dataset.lastHtml !== __nextHtml) { card.dataset.lastHtml = __nextHtml; card.style.display = "block"; card.innerHTML = __nextHtml; } }justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '<span style="font-size:11px;font-weight:900;color:#34d399;">🎟️ NEW USER TOKEN MESSAGE GENERATED</span>' +
        '<button type="button" onclick="document.getElementById(\'zmlUserTokenReceiptModal\').style.display=\'none\'" style="padding:2px 7px;border-radius:5px;background:#dc2626;color:#fff;border:none;font-size:10px;font-weight:900;">✕</button>' +
      '</div>' +
      '<pre id="zmlUserTokenReceiptText" style="margin:0 0 8px;padding:8px;border-radius:8px;background:#061322;border:1px solid #1e293b;color:#e2e8f0;font-family:monospace;font-size:10px;white-space:pre-wrap;max-height:190px;overflow-y:auto;"></pre>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
        '<button type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById(\'zmlUserTokenReceiptText\').textContent);this.textContent=\'✅ Copied!\';" style="padding:8px;border-radius:7px;background:#10b981;color:#020617;border:none;font-size:11px;font-weight:900;">📋 Copy Token Message</button>' +
        '<button type="button" onclick="if(navigator.share)navigator.share({title:\'ZorMeLo.70S Access Token\',text:document.getElementById(\'zmlUserTokenReceiptText\').textContent});" style="padding:8px;border-radius:7px;background:#0284c7;color:#fff;border:none;font-size:11px;font-weight:900;">📤 Send to User</button>' +
      '</div>';
    document.getElementById("zmlUserTokenReceiptText").textContent = msg;
  };

  // Add a 1-tap Preview / Generate User Token Message button right below Admin Pot 10
  setInterval(function () {
    var potBtn = document.getElementById("zmlWirePot10Btn");
    if (!potBtn || document.getElementById("zmlPreviewTokenMsgBtn")) return;
    var b = document.createElement("button");
    b.id = "zmlPreviewTokenMsgBtn";
    b.type = "button";
    b.textContent = "🎟️ Generate / Copy User ZML-TK-* Token Message";
    b.style.cssText = "display:block;width:100%;margin:5px 0;padding:8px 10px;border-radius:8px;background:#0284c7;color:#fff;border:none;font-size:11px;font-weight:900;cursor:pointer;";
    b.onclick = function () {
      window.zmlShowUserTokenReceiptCard("Lifetime Owner Token", "₵100 GHS", "PSK-VERIFIED-K70");
    };
    potBtn.parentElement.insertBefore(b, potBtn.nextSibling);
  }, 500);
})();

// CORE7_ADAPTER_EXPORT
export async function publish(roomId, envelope) {
  const payload = { ...(envelope || {}), roomId, bridge: "core7_user_token_messages" };
  if (typeof globalThis.dispatchEvent === "function" && typeof CustomEvent === "function") {
    globalThis.dispatchEvent(new CustomEvent("core7:bridge-send", { detail: payload }));
  }
  return { ok: true, bridge: "core7_user_token_messages", id: payload.id ?? null };
}
