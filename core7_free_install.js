/* Core7.OS 100% Free Open Access & One-Tap Home-Screen PWA Installer (0B Server Disk) */
(function () {
  var deferredPrompt = null;

  try {
    localStorage.setItem("core7_gate_unlocked", "true");
    
  // Guarantee 100% Free Entrance & Instant Free Downloads (ZML-TK-*, WebP, HTML, ISO TXT) for every user
  try {
    localStorage.setItem("core7_gate_unlocked", "true");
    localStorage.setItem("core7_free_access", "100%");
    localStorage.setItem("zml_free_protected", "true");
    if (!localStorage.getItem("zml_active_license_token")) {
      localStorage.setItem("zml_active_license_token", JSON.stringify({
        token: "ZML-TK-FREE-OPEN-ACCESS",
        tier: "100% Free Public Entrance & Downloads",
        amountGhs: 0,
        seal: "ZML-IP-58E85C90"
      }));
    }
  } catch (e) {}

  } catch (e) {}

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var btn = document.getElementById("zmlInstallFreeBtn");
    if (btn) btn.textContent = "📲 Install Free App";
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    var btn = document.getElementById("zmlInstallFreeBtn");
    if (btn) btn.textContent = "✅ Installed (Free)";
  });

  window.zmlTriggerFreeInstall = function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.finally(function () {
        deferredPrompt = null;
      });
      return;
    }
    var modal = document.getElementById("zmlInstallGuideModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zmlInstallGuideModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.95);display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;";
      modal.innerHTML =
        '<div style="width:100%;max-width:400px;background:#050912;border:1px solid #38bdf8;border-radius:12px;padding:14px;color:#f8fafc;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
            '<strong style="color:#34d399;font-size:13px;">🆓 100% FREE ACCESS & HOME-SCREEN INSTALL</strong>' +
            '<button type="button" onclick="document.getElementById(\'zmlInstallGuideModal\').style.display=\'none\'" style="padding:4px 8px;border-radius:5px;background:#1e293b;color:#fff;border:1px solid #334155;">✕</button>' +
          '</div>' +
          '<div style="font-size:11px;color:#cbd5e1;line-height:1.45;margin-bottom:8px;">' +
            '<strong>Android (Chrome / Edge / Brave):</strong><br>' +
            '1. Tap the <strong>⋮ (3 dots)</strong> menu in the top-right corner of Chrome.<br>' +
            '2. Tap <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong>.<br><br>' +
            '<strong>iPhone / iPad (Safari):</strong><br>' +
            '1. Tap the <strong>Share (□↑)</strong> button at the bottom.<br>' +
            '2. Tap <strong>"Add to Home Screen"</strong>.' +
          '</div>' +
          '<div style="font-size:10px;color:#38bdf8;background:#041318;padding:7px;border-radius:6px;border:1px solid #0284c7;">' +
            '✅ Gate Lock Removed • 100% Free Open Access • 0.0 KB Offline Repeat Load' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";
  };

  setInterval(function () {
    if (!document.getElementById("zmlInstallFreeBtn") && document.body) {
      var btn = document.createElement("button");
      btn.id = "zmlInstallFreeBtn";
      btn.type = "button";
      btn.textContent = "📲 Free Install";
      btn.onclick = window.zmlTriggerFreeInstall;
      btn.style.cssText = "position:fixed;bottom:10px;right:10px;z-index:99997;padding:8px 12px;border-radius:20px;background:#0284c7;color:#ffffff;border:1px solid #38bdf8;font-size:11px;font-weight:900;box-shadow:0 4px 14px rgba(0,0,0,0.65);";
      document.body.appendChild(btn);
    }
  }, 1000);
})();
