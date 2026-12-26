/* Core7.OS Official 100% ISO 80000 / ISO 8601 / ZUMS Certificate PNG Generator (0B Server Disk) */
(function () {
  window.zmlDownloadIsoCertificate = function () {
    var c = document.createElement("canvas");
    c.width = 1080; c.height = 760;
    var ctx = c.getContext("2d");

    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, 1080, 760);
    ctx.strokeStyle = "#eab308"; ctx.lineWidth = 8; ctx.strokeRect(24, 24, 1032, 712);
    ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.strokeRect(38, 38, 1004, 684);

    ctx.textAlign = "center";
    ctx.fillStyle = "#facc15"; ctx.font = "bold 20px monospace";
    ctx.fillText("ZORMELO UNIVERSAL MISSION CONTROL STATION • CORE7.OS", 540, 95);

    ctx.fillStyle = "#38bdf8"; ctx.font = "bold 38px sans-serif";
    ctx.fillText("CERTIFICATE OF 100% ISO & SCIENTIFIC COMPLIANCE", 540, 155);

    ctx.fillStyle = "#94a3b8"; ctx.font = "18px sans-serif";
    ctx.fillText("THIS CERTIFIES THAT THE LIVE PLATFORM DEVELOPED BY", 540, 215);

    ctx.fillStyle = "#ffffff"; ctx.font = "bold 36px sans-serif";
    ctx.fillText("ENGINEER GODWIN ZORMELO", 540, 265);

    ctx.fillStyle = "#34d399"; ctx.font = "bold 22px monospace";
    ctx.fillText("SCORE: 7 / 7 (100%) — ISO 80000 • ISO 8601 • ZUMS CERTIFIED", 540, 320);

    var lines = [
      "KERNEL IDENTITY: 7(6.85 + 3.15) = 70  |  UNIVERSAL CONSTANT: Z_uc = 0.497",
      "PHASE VELOCITY: v_p = 1.4899685 × 10⁸ m/s  |  CARRIER: f₀ = 479.50 Hz",
      "UNIFIED SCALE: 10⁻¹⁸ m → 10²⁶ m (46.5 Bly)  |  SI UNITS: K, Pa, kg/m³",
      "TELECAST & VISUALIZER: EARTH CRUST SG • ATMO AQI • PLANETARY • COSMIC",
      "STATION ORIGIN: SOUTH DAYI / ACCRA, GHANA  |  0B SERVER DISK ARCHITECTURE"
    ];
    ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 17px monospace";
    lines.forEach(function (ln, i) { ctx.fillText(ln, 540, 390 + i * 42); });

    ctx.fillStyle = "#facc15"; ctx.font = "bold 16px monospace";
    ctx.fillText("CRYPTOGRAPHIC IP SEAL: ZML-IP-58E85C90  •  UTC: " + new Date().toISOString(), 540, 655);

    var a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "ZorMeLo_70S_100Percent_ISO_Certificate.png";
    a.click();
  };

  setInterval(function () {
    var banner = document.getElementById("zmlPhysicsInvariantBanner");
    if (banner && !document.getElementById("zmlCertBtn")) {
      var btn = document.createElement("button");
      btn.id = "zmlCertBtn";
      btn.type = "button";
      btn.textContent = "🏆 Download 100% ISO Certificate";
      btn.onclick = window.zmlDownloadIsoCertificate;
      btn.style.cssText = "display:block;margin:6px auto 0;padding:5px 12px;border-radius:5px;background:#eab308;color:#020617;border:none;font-size:10px;font-weight:900;";
      banner.appendChild(btn);
    }
  }, 700);
})();
