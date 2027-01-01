(function () {
  "use strict";

  var deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    deferredPrompt = ev;
  });

  function mount() {
    if (document.getElementById("zmlDownloadIconBtn")) return;
    var btn = document.createElement("button");
    btn.id = "zmlDownloadIconBtn";
    btn.type = "button";
    btn.title = "Download App";
    btn.setAttribute("aria-label", "Download App");
    btn.style.cssText =
      "position:fixed;right:14px;bottom:14px;z-index:9999;width:44px;height:44px;" +
      "border-radius:999px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;" +
      "display:flex;align-items:center;justify-content:center;cursor:pointer;" +
      "box-shadow:0 6px 18px rgba(2,6,23,0.45);padding:0;";
    btn.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3v12"/>' +
      '<path d="m7 10 5 5 5-5"/>' +
      '<path d="M5 21h14"/>' +
      "</svg>";

    btn.addEventListener("click", async function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          await deferredPrompt.userChoice;
        } catch (_) {}
        deferredPrompt = null;
        return;
      }
      var toast = document.getElementById("zmlDownloadToast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "zmlDownloadToast";
        toast.style.cssText =
          "position:fixed;right:14px;bottom:66px;z-index:9999;padding:8px 12px;" +
          "border-radius:8px;background:#0f172a;border:1px solid #38bdf8;color:#f8fafc;" +
          "font:12px/1.35 system-ui,sans-serif;max-width:240px;";
        document.body.appendChild(toast);
      }
      toast.textContent = "Use browser menu -> Install app / Add to Home screen.";
      toast.style.display = "block";
      setTimeout(function () {
        if (toast) toast.style.display = "none";
      }, 3200);
    });

    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
