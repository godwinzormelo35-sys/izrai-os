/* Core7.OS Built-In High-Resolution Launch Poster Generator & Offline Share Card (0B Server Disk) */
(function () {
  window.zmlOpenLaunchPoster = function () {
    var modal = document.getElementById("zmlPosterModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "zmlPosterModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(2,6,23,0.95);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;font-family:sans-serif;";
      modal.innerHTML =
        '<div style="width:100%;max-width:420px;background:#050912;border:1px solid #0284c7;border-radius:12px;padding:10px;text-align:center;">' +
          '<canvas id="zmlPosterCanvas" width="720" height="960" style="width:100%;height:auto;border-radius:8px;border:1px solid #38bdf8;margin-bottom:8px;"></canvas>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
            '<button type="button" onclick="window.zmlDownloadPosterPng()" style="padding:10px;border-radius:7px;background:#10b981;color:#020617;border:none;font-weight:900;font-size:12px;">💾 Save Poster PNG</button>' +
            '<button type="button" onclick="document.getElementById(\'zmlPosterModal\').style.display=\'none\'" style="padding:10px;border-radius:7px;background:#1e293b;color:#fff;border:1px solid #334155;font-weight:800;font-size:12px;">✕ Close</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);
    }
    modal.style.display = "flex";

    var cv = document.getElementById("zmlPosterCanvas");
    var ctx = cv.getContext("2d");
    var bg = ctx.createLinearGradient(0, 0, 720, 960);
    bg.addColorStop(0, "#020617");
    bg.addColorStop(0.5, "#08142b");
    bg.addColorStop(1, "#020617");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 960);

    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 684, 924);

    // Top Badge
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(150, 44, 420, 38);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("OFFICIAL GLOBAL LAUNCH • ACCRA, GHANA", 360, 69);

    // Main Title
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 52px sans-serif";
    ctx.fillText("ZUMS • CORE7.OS", 360, 146);

    ctx.fillStyle = "#eab308";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("UNIFIED KERNEL: 7(6.85 + 3.15) = 70 • Z_uc = 0.497", 360, 186);

    // 94%-100% Data Savings Highlight Box
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.fillRect(48, 215, 624, 128);
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 215, 624, 128);

    ctx.fillStyle = "#34d399";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText("94% – 100% LESS DATA", 360, 274);
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("Saves ~1,410 MB/Hour • 0.0 KB Offline App Shell", 360, 316);

    // Feature Cards
    var feats = [
      ["📺 268+ GLOBAL TV, SPORTS & RADIO", "Live Football, News & 🔋 ECO Mode (-94% Data)"],
      ["🛰️ MULTI-FEED SPACE & COSMIC TELECAST", "Live NASA Planetary, Deep-Space & Pulsating Finds"],
      ["📻 5-STAGE SI-ORDERED TELEMETRY RADIO", "Ascending Scale: 10⁻¹⁸ m → 4.40 × 10²⁶ m (ISO 80000)"],
      ["📝 ZORMELOSOFTWORDS & 6 TOUR ROOMS", "ISO 8601 Self-Healing Docs, Assaycut & PULSE-70 Chat"],
      ["🌍 UNLIMITED GLOBAL SCALE (0B DISK)", "100% Offline PWA Ready • Constant-10 Shield"]
    ];
    feats.forEach(function (item, idx) {
      var y = 372 + idx * 88;
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(48, y, 624, 74);
      ctx.strokeStyle = "#1e3a8a";
      ctx.lineWidth = 2;
      ctx.strokeRect(48, y, 624, 74);
      ctx.textAlign = "left";
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(item[0], 68, y + 31);
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "17px sans-serif";
      ctx.fillText(item[1], 68, y + 58);
    });

    // Footer Link
    ctx.textAlign = "center";
    ctx.fillStyle = "#eab308";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("OPEN FREE & INSTALL TO HOME SCREEN:", 360, 845);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 21px sans-serif";
    ctx.fillText("godwinzormelo35-sys.github.io/izrai-os", 360, 882);
    ctx.fillStyle = "#34d399";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("Engineered by Ing. Prof. Godwin ZorMeLo • Accra, Ghana", 360, 918);
  };

  window.zmlDownloadPosterPng = function () {
    var cv = document.getElementById("zmlPosterCanvas");
    if (!cv) return;
    var a = document.createElement("a");
    a.href = cv.toDataURL("image/png");
    a.download = "ZUMS_Core7_Launch_Poster.png";
    a.click();
  };

  // Add compact "📢 Poster" button to top-right header bar
  setInterval(function () {
    if (!document.getElementById("zmlPosterTriggerBtn") && document.body) {
      var btn = document.createElement("button");
      btn.id = "zmlPosterTriggerBtn";
      btn.type = "button";
      btn.textContent = "📢 Poster";
      btn.onclick = window.zmlOpenLaunchPoster;
      btn.style.cssText = "position:fixed;top:8px;right:8px;z-index:99998;padding:6px 10px;border-radius:20px;background:#0284c7;color:#fff;border:1px solid #38bdf8;font-size:11px;font-weight:800;box-shadow:0 4px 12px rgba(0,0,0,0.5);";
      document.body.appendChild(btn);
    }
  }, 1000);
})();
