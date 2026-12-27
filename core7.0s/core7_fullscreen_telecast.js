/* Core7.OS True Full-Page Edge-to-Edge Real-Time Telecasting & Zero-Break Stream Recovery (0B Server Disk) */
(function () {
  var isFullPage = false;

  window.zmlToggleFullScreenTelecast = function () {
    var stage = document.getElementById("zmlCosmicMultiStage") ||
                document.querySelector('video[id*="tv"], video[id*="Tv"], canvas[id*="cosmic"]')?.parentElement;
    if (!stage) return;

    isFullPage = !isFullPage;
    var btn = document.getElementById("zmlFsTelecastBtn");

    if (isFullPage) {
      stage.dataset.origStyle = stage.getAttribute("style") || "";
      document.body.style.overflow = "hidden";
      stage.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;margin:0;padding:0;border:none;border-radius:0;z-index:999999;background:#020617;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;";

      // Stretch inner grids, canvases & videos to occupy the full page cleanly
      stage.querySelectorAll("canvas, video").forEach(function (el) {
        el.dataset.origMediaStyle = el.getAttribute("style") || "";
        el.style.width = "100%";
        el.style.height = "100%";
        el.style.maxHeight = "none";
        el.style.objectFit = "cover";
        el.style.borderRadius = "0";
      });

      if (btn) {
        btn.textContent = "↙ Exit Full Page";
        btn.style.cssText = "position:fixed;top:8px;right:8px;z-index:1000000;padding:6px 10px;border-radius:6px;background:rgba(220,38,38,0.92);color:#fff;border:1px solid #fca5a5;font-size:11px;font-weight:900;";
      }
      if (stage.requestFullscreen) {
        stage.requestFullscreen().catch(function () {});
      }
    } else {
      document.body.style.overflow = "";
      stage.setAttribute("style", stage.dataset.origStyle || "");
      stage.querySelectorAll("canvas, video").forEach(function (el) {
        if (el.dataset.origMediaStyle !== undefined) {
          el.setAttribute("style", el.dataset.origMediaStyle);
        }
      });
      if (btn) {
        btn.textContent = "⛶ Full Page";
        btn.style.cssText = "padding:4px 8px;border-radius:5px;background:#0284c7;color:#fff;border:1px solid #38bdf8;font-size:10px;font-weight:900;margin-left:auto;";
      }
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }
  };

  function hardenMediaPlayers() {
    document.querySelectorAll("video").forEach(function (v) {
      if (v.dataset.zmlHardened) return;
      v.dataset.zmlHardened = "1";
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
      v.style.background = "radial-gradient(circle at center, #041e2e 0%, #020617 100%)";

      if (!v.poster) {
        var c = document.createElement("canvas");
        c.width = 640; c.height = 360;
        var ctx = c.getContext("2d");
        ctx.fillStyle = "#020617";
        ctx.fillRect(0, 0, 640, 360);
        ctx.strokeStyle = "#0284c7";
        ctx.lineWidth = 3;
        ctx.strokeRect(12, 12, 616, 336);
        ctx.fillStyle = "#38bdf8";
        ctx.font = "bold 22px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("ZUMS CORE7.OS • LIVE TELECAST READY", 320, 165);
        ctx.fillStyle = "#34d399";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText("94% ECO DATA-SAVER • SELECT STATION OR QUAD TELECAST", 320, 198);
        v.poster = c.toDataURL("image/png");
      }

      v.addEventListener("error", function () {
        var src = v.currentSrc || v.src || "";
        if (src.indexOf("http://") === 0) {
          v.src = src.replace("http://", "https://");
          v.load();
          v.play().catch(function () {});
        }
      });
    });

    var stage = document.getElementById("zmlCosmicMultiStage");
    if (stage && !document.getElementById("zmlFsTelecastBtn")) {
      var header = stage.firstElementChild;
      if (header) {
        var fsBtn = document.createElement("button");
        fsBtn.id = "zmlFsTelecastBtn";
        fsBtn.type = "button";
        fsBtn.textContent = "⛶ Full Page";
        fsBtn.onclick = window.zmlToggleFullScreenTelecast;
        fsBtn.style.cssText = "padding:4px 8px;border-radius:5px;background:#0284c7;color:#fff;border:1px solid #38bdf8;font-size:10px;font-weight:900;margin-left:auto;";
        header.style.display = "flex";
        header.style.alignItems = "center";
        header.style.gap = "6px";
        header.appendChild(fsBtn);
      }
    }
  }

  setInterval(hardenMediaPlayers, 700);
})();
