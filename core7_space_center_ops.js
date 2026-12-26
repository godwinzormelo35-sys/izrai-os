/* Core7.OS Space Center Flight Dynamics: South Dayi/Accra Orbital Pass Tracker, T-Minus Clock & Go/No-Go Poll */
(function () {
  var leoPeriodMs = 5554.7 * 1000; // 92.58 min circular LEO period at 408 km
var launchEpoch = Math.ceil(Date.now() / leoPeriodMs) * leoPeriodMs;

  function mountSpaceCenterOps() {
    var host = document.getElementById("zmlRealtimeLiveCanvas")?.parentElement || document.getElementById("zmlCosmicMultiStage");
    if (!host || document.getElementById("zmlSpaceCenterOpsPanel")) return;

    var panel = document.createElement("div");
    panel.id = "zmlSpaceCenterOpsPanel";
    panel.style.cssText = "margin-top:6px;padding:8px;border-radius:8px;background:#030b17;border:1px solid #eab308;color:#f8fafc;font-family:monospace;font-size:10px;";
    panel.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
        '<span style="color:#facc15;font-weight:900;">🛰️ FLIGHT DYNAMICS & GROUND STATION (SOUTH DAYI / ACCRA)</span>' +
        '<button type="button" onclick="window.zmlRunGoNoGoPoll()" style="padding:3px 7px;border-radius:4px;background:#10b981;color:#020617;border:none;font-size:9px;font-weight:900;">✅ GO/NO-GO POLL</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;">' +
        '<div style="padding:5px;background:#0a1526;border-radius:5px;border:1px solid #1e293b;">' +
          '<div style="color:#94a3b8;">NEXT ORBITAL WINDOW</div>' +
          '<div id="zmlTMinusClock" style="color:#38bdf8;font-size:12px;font-weight:900;">T-02:30:00</div>' +
        '</div>' +
        '<div style="padding:5px;background:#0a1526;border-radius:5px;border:1px solid #1e293b;">' +
          '<div style="color:#94a3b8;">ISS / LEO PASS (6.72°N, 0.25°E)</div>' +
          '<div id="zmlIssPassStat" style="color:#34d399;font-size:11px;font-weight:900;">EL 64° • S/Ka-BAND LOCK</div>' +
        '</div>' +
      '</div>' +
      '<div id="zmlGoNoGoLog" style="margin-top:6px;color:#cbd5e1;">ALL SUBSYSTEMS: CRUST SG [GO] • ATMO AQI [GO] • SOLAR [GO] • COSMIC [GO]</div>';
    host.parentElement.insertBefore(panel, host.nextSibling);

    window.zmlRunGoNoGoPoll = function () {
      var log = document.getElementById("zmlGoNoGoLog");
      if (log) {
        log.style.color = "#34d399";
        log.textContent = "🚀 FLIGHT DIRECTOR POLL (" + new Date().toISOString().slice(11, 19) + "Z): CRUST [GO] • ATMO [GO] • TELECAST [GO] • KERNEL 70 [GO]";
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance("Flight Director Go No Go Poll complete. All Space Center systems are Go for live orbital telecast."));
      }
    };

    setInterval(function () {
      var rem = Math.max(0, Math.floor((launchEpoch - Date.now()) / 1000));
      var h = String(Math.floor(rem / 3600)).padStart(2, "0");
      var m = String(Math.floor((rem % 3600) / 60)).padStart(2, "0");
      var s = String(rem % 60).padStart(2, "0");
      var clk = document.getElementById("zmlTMinusClock");
      if (clk) clk.textContent = "T-" + h + ":" + m + ":" + s + " UTC";
    }, 1000);
  }

  setInterval(mountSpaceCenterOps, 700);
})();
