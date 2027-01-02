(function () {
  "use strict";

  var FREE_START_MS = Date.parse("2027-01-01T23:56:00Z");
  var FREE_END_MS = FREE_START_MS + 7 * 24 * 60 * 60 * 1000;
  var REF_KEY = "zml_last_paystack_ref";

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    var swPath = (location.pathname.indexOf("/screens/") !== -1 ? "../" : "./") + "sw.js";
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(swPath).catch(function () {});
    });
  }

  var deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    deferredPrompt = ev;
  });

  function isFreeWeek(nowMs) {
    var t = typeof nowMs === "number" ? nowMs : Date.now();
    return t >= FREE_START_MS && t < FREE_END_MS;
  }

  function hasPaidRef() {
    return Boolean(String(localStorage.getItem(REF_KEY) || "").trim());
  }

  function triggerInstall() {
    if (!isFreeWeek() && !hasPaidRef()) {
      var drawer = document.getElementById("zmlPaystackDrawer");
      if (drawer) {
        drawer.open = true;
        drawer.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      alert("The first-week free installation period ended on 8 Jan 2027 (23:56 GMT). Complete payment in the checkout drawer to install ZorMeLoCoRe7.OS.");
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.catch(function () {});
      deferredPrompt = null;
      return;
    }
    alert("Use browser menu -> Install app / Add to Home screen to install ZorMeLoCoRe7.OS.");
  }

  function mount() {
    if (document.getElementById("zmlDownloadIconBtn")) return;
    var btn = document.createElement("button");
    btn.id = "zmlDownloadIconBtn";
    btn.type = "button";
    btn.title = isFreeWeek() ? "Free Install (Week 1)" : "Download App";
    btn.setAttribute("aria-label", btn.title);
    btn.style.cssText =
      "position:fixed;right:14px;bottom:calc(92px + env(safe-area-inset-bottom, 0px));z-index:9999;width:44px;height:44px;" +
      "border-radius:999px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;" +
      "display:flex;align-items:center;justify-content:center;cursor:pointer;" +
      "box-shadow:0 6px 18px rgba(2,6,23,0.45);padding:0;";
    var iconSrc = (location.pathname.indexOf("/screens/") !== -1 ? "../" : "./") + "assets/zml_app_icon.jpg";
    btn.innerHTML = '<img src="' + iconSrc + '" alt="ZorMeLoCoRe7.OS" style="width:100%;height:100%;object-fit:cover;border-radius:999px;display:block;" onerror="this.style.display='none'"/>';
    btn.addEventListener("click", triggerInstall);
    document.body.appendChild(btn);
  }

  window.zmlInstallWindow = {
    freeStartIso: new Date(FREE_START_MS).toISOString(),
    freeEndIso: new Date(FREE_END_MS).toISOString(),
    isFreeWeek: isFreeWeek
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
