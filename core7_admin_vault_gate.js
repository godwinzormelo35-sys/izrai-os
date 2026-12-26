/* Core7.OS Admin Hand-Touch-Only Security Gate — Single-Touch Auto-Lock on Key Panel (SHA-256 PIN • 0B Disk) */
(function () {
  var VAULT_HASH_KEY = "zml_admin_vault_sha256";
  var keyPanelUnlocked = false;
  var pendingTrigger = null;
  var touchReleaseTimer = null;

  async function sha256Hex(str) {
    var buf = new TextEncoder().encode(String(str));
    var hashBuf = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(hashBuf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function enforceKeyPanelLock() {
    document.querySelectorAll("div, section, fieldset").forEach(function (el) {
      if (el.id === "zmlAdminSecurityGateModal" || el.closest("#zmlAdminSecurityGateModal")) return;
      var t = (el.innerText || "");
      var isKeyPanel = (t.indexOf("Pot 10") !== -1 || t.indexOf("POT 10") !== -1 || t.indexOf("Paystack Public Key") !== -1 || t.indexOf("Supabase") !== -1) &&
                       el.querySelector("input") && el.offsetHeight > 40 && el.offsetHeight < 520;
      if (isKeyPanel) {
        if (!keyPanelUnlocked) {
          el.dataset.zmlKeyPanelLocked = "1";
          el.style.filter = "blur(9px)";
          el.style.pointerEvents = "none";
          el.style.userSelect = "none";
        } else if (el.dataset.zmlKeyPanelLocked === "1") {
          el.style.filter = "";
          el.style.pointerEvents = "";
          el.style.userSelect = "";
        }
      }
    });
  }
  setInterval(enforceKeyPanelLock, 300);

  window.zmlAutoLockKeyPanel = function () {
    keyPanelUnlocked = false;
    if (touchReleaseTimer) { clearTimeout(touchReleaseTimer); touchReleaseTimer = null; }
    enforceKeyPanelLock();
  };

  // Auto-lock immediately when leaving tab, saving a key, or finishing a single hand touch
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) window.zmlAutoLockKeyPanel();
  });

  document.addEventListener("change", function (ev) {
    var inp = ev.target;
    if (keyPanelUnlocked && inp && inp.closest("[data-zml-key-panel-locked='1']")) {
      setTimeout(window.zmlAutoLockKeyPanel, 800);
    }
  }, true);

  window.zmlVerifyOrCreateKeyPin = async function () {
    var inp = document.getElementById("zmlAdminGatePinInput");
    var status = document.getElementById("zmlAdminGateStatus");
    var raw = (inp && inp.value || "").trim();
    if (raw.length < 4) {
      if (status) status.textContent = "⚠️ Enter at least 4 characters/digits.";
      return;
    }
    var hashed = await sha256Hex("CORE7-HANDTOUCH::" + raw);
    var savedHash = localStorage.getItem(VAULT_HASH_KEY);

    if (!savedHash || hashed === savedHash) {
      if (!savedHash) localStorage.setItem(VAULT_HASH_KEY, hashed);
      keyPanelUnlocked = true;
      enforceKeyPanelLock();
      document.getElementById("zmlAdminSecurityGateModal").style.display = "none";

      // Single-touch window: auto-locks right after your touch action completes (12s max window)
      if (touchReleaseTimer) clearTimeout(touchReleaseTimer);
      touchReleaseTimer = setTimeout(window.zmlAutoLockKeyPanel, 12000);

      if (pendingTrigger) {
        pendingTrigger.dataset.zmlGateBypass = "1";
        pendingTrigger.click();
        if (pendingTrigger.focus) pendingTrigger.focus();
        pendingTrigger = null;
      }
    } else {
      if (status) status.textContent = "⛔ ACCESS DENIED: Admin Hand-Touch PIN Required.";
      if (inp) inp.value = "";
    }
  };

  window.zmlShowKeyPanelGate = function (el) {
    pendingTrigger = el || null;
    var hasPin = Boolean(localStorage.getItem(VAULT_HASH_KEY));
    var modal = document.getElementById("zmlAdminSecurityGateModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zmlAdminSecurityGateModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:1000000;background:rgba(2,6,23,0.98);display:flex;align-items:center;justify-content:center;padding:16px;font-family:sans-serif;";
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
    modal.innerHTML =
      '<div style="width:100%;max-width:360px;background:#050912;border:2px solid #eab308;border-radius:14px;padding:16px;color:#f8fafc;text-align:center;box-shadow:0 0 30px rgba(234,179,8,0.28);">' +
        '<div style="font-size:24px;margin-bottom:4px;">🖐️🔐</div>' +
        '<div style="font-size:13px;font-weight:900;color:#facc15;letter-spacing:0.5px;">ADMIN HAND-TOUCH ONLY • KEY GATE</div>' +
        '<div style="font-size:11px;color:#94a3b8;margin:6px 0 12px;">' +
          (hasPin
            ? "Single-Touch Security • Enter Admin PIN to Touch Key Panel (Auto-Locks Immediately)"
            : "Set Your Private Admin Hand-Touch PIN (4+ chars) • Auto-Locks Immediately") +
        '</div>' +
        '<input id="zmlAdminGatePinInput" type="password" inputmode="numeric" placeholder="' + (hasPin ? "Enter Admin PIN..." : "Create Admin PIN...") + '" onkeydown="if(event.key===\'Enter\')window.zmlVerifyOrCreateKeyPin()" style="width:100%;padding:11px;border-radius:8px;border:1px solid #eab308;background:#0f172a;color:#facc15;font-size:15px;font-weight:900;text-align:center;letter-spacing:3px;margin-bottom:10px;">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
          '<button type="button" onclick="window.zmlVerifyOrCreateKeyPin()" style="padding:10px;border-radius:8px;background:#eab308;color:#020617;border:none;font-size:12px;font-weight:900;">' + (hasPin ? "🖐️ Unlock 1 Touch" : "🔒 Set & Lock") + '</button>' +
          '<button type="button" onclick="document.getElementById(\'zmlAdminSecurityGateModal\').style.display=\'none\'" style="padding:10px;border-radius:8px;background:#1e293b;color:#fff;border:1px solid #334155;font-size:12px;font-weight:800;">Cancel</button>' +
        '</div>' +
        '<div id="zmlAdminGateStatus" style="font-size:11px;color:#f87171;font-weight:800;margin-top:8px;"></div>' +
      '</div>';
    setTimeout(function () {
      var i = document.getElementById("zmlAdminGatePinInput");
      if (i) i.focus();
    }, 80);
  };

  // Intercept every touch/click on the Key Panel inside Admin
  document.addEventListener("click", function (ev) {
    var target = ev.target && ev.target.closest("button, input, [data-zml-key-panel-locked='1']");
    if (!target) return;
    if (target.dataset.zmlGateBypass === "1") {
      delete target.dataset.zmlGateBypass;
      return;
    }
    var txt = ((target.innerText || "") + " " + (target.placeholder || "")).toLowerCase();
    var isKeyAction = target.dataset.zmlKeyPanelLocked === "1" ||
                      txt.indexOf("pot 10") !== -1 ||
                      txt.indexOf("api key") !== -1 ||
                      txt.indexOf("paystack") !== -1 ||
                      txt.indexOf("supabase") !== -1;

    if (isKeyAction && !keyPanelUnlocked) {
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      window.zmlShowKeyPanelGate(target);
    } else if (keyPanelUnlocked && txt.indexOf("save") !== -1) {
      setTimeout(window.zmlAutoLockKeyPanel, 500);
    }
  }, true);
})();
