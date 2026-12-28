/* Core7.OS Spacious Mobile Layout — Declutters Top Telemetry Strip ONLY inside PULSE-70 */
(function () {
  var FLOATING_IDS = ["zmlProSupportBtn", "zmlPosterTriggerBtn", "zmlInstallFreeBtn", "zmlEnsembleMixerBar"];
  var showTopTelemetry = false;

  function applySpaciousLayout() {
    // 1. Suppress floating corner overlays so top header pills stay clean
    FLOATING_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.style.display = "none";
    });

    // 2. Tuck away the stacked telemetry strip (b/t | 35.0°C | GMT) ONLY inside PULSE-70
    var inPulseOnly = !!document.querySelector('input[value="PULSE-70"]') ||
                      ((document.body && document.body.innerText || "").indexOf("Live Room: PULSE-70") !== -1);

    document.querySelectorAll("div").forEach(function (d) {
      var t = (d.innerText || "");
      if (t.indexOf("b/t") !== -1 && t.indexOf("GMT") !== -1 && t.indexOf("[AUTO:") !== -1 && d.offsetHeight > 30 && d.offsetHeight < 95) {
        d.style.display = (!inPulseOnly || showTopTelemetry) ? "" : "none";
      }
    });
  }
  setInterval(applySpaciousLayout, 450);

  window.zmlToggleTopTelemetry = function () {
    showTopTelemetry = !showTopTelemetry;
    applySpaciousLayout();
  };

  window.zmlOpenCleanMoreSheet = function () {
    var sheet = document.getElementById("zmlCleanMoreSheet");
    if (!sheet) {
      sheet = document.createElement("div");
      sheet.id = "zmlCleanMoreSheet";
      sheet.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.95);display:flex;align-items:center;justify-content:center;padding:14px;font-family:sans-serif;";
      sheet.innerHTML =
        '<div style="width:100%;max-width:380px;background:#050912;border:1px solid #38bdf8;border-radius:12px;padding:12px;color:#f8fafc;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
            '<strong style="font-size:12px;color:#38bdf8;">⚡ CORE7.OS QUICK TOOLS</strong>' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\'" style="padding:4px 8px;border-radius:5px;background:#1e293b;color:#fff;border:1px solid #334155;">✕</button>' +
          '</div>' +
          '<div style="display:grid;gap:6px;">' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\';if(window.zmlImportPhoneContacts)window.zmlImportPhoneContacts();" style="padding:11px;border-radius:7px;background:linear-gradient(90deg,#10b981,#059669);border:1px solid #a7f3d0;color:#020617;font-size:12px;font-weight:900;text-align:left;">📇 IMPORT CONTACTS FROM PHONEBOOK</button>' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\';if(window.zmlToggleWorldSettings)window.zmlToggleWorldSettings();" style="padding:10px;border-radius:7px;background:#0f172a;border:1px solid #38bdf8;color:#fff;font-size:11px;font-weight:800;text-align:left;">📱 My Phone Number & World Settings</button>' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\';window.zmlToggleTopTelemetry();" style="padding:10px;border-radius:7px;background:#0f172a;border:1px solid #64748b;color:#cbd5e1;font-size:11px;font-weight:800;text-align:left;">📊 Show / Hide PULSE-70 Telemetry Strip</button>' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\';if(window.zmlOpenLaunchPoster)window.zmlOpenLaunchPoster();" style="padding:10px;border-radius:7px;background:#0f172a;border:1px solid #0284c7;color:#38bdf8;font-size:11px;font-weight:800;text-align:left;">📢 Official Launch Poster (Save PNG)</button>' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\';if(window.zmlOpenMonetizeModal)window.zmlOpenMonetizeModal();" style="padding:10px;border-radius:7px;background:#041318;border:1px solid #10b981;color:#34d399;font-size:11px;font-weight:800;text-align:left;">💳 Ghana MoMo (MTN/Telecel/AT) & Pro</button>' +
            '<button type="button" onclick="document.getElementById(\'zmlCleanMoreSheet\').style.display=\'none\';if(window.zmlTriggerFreeInstall)window.zmlTriggerFreeInstall();" style="padding:10px;border-radius:7px;background:#0f172a;border:1px solid #eab308;color:#facc15;font-size:11px;font-weight:800;text-align:left;">📲 Install Free App to Home Screen</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(sheet);
    }
    sheet.style.display = "flex";
  };
})();
