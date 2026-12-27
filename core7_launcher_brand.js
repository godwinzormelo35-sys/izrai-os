/* single-pass DOM duplicate remover: creates zero new elements */
(function () {
  function norm(el) {
    return (el.innerText || "").replace(/^[^A-Za-z0-9]+/, "").replace(/\s+/g, " ").trim().toLowerCase();
  }

  function removeDuplicates() {
    ["c7HomepageAccessCard", "c7CoreScreensGrid", "c7LowerToggle", "c7LowerCollapsedBox"].forEach(function (id) {
      var n = document.getElementById(id);
      if (n) n.remove();
    });

    var seenSignIn = false;
    var seenInstall = false;
    var seenMomo = false;
    var seenZums = false;
    var seenZai = false;

    document.querySelectorAll("button, a, [role='button']").forEach(function (el) {
      var t = norm(el);
      if (!t) return;
      if (t === "sign in / sign up") {
        seenSignIn = true;
      } else if (t === "sign in") {
        if (seenSignIn) el.remove();
        else seenSignIn = true;
      } else if (t === "install" || t === "free install") {
        if (seenInstall) el.remove();
        else seenInstall = true;
      } else if (t === "momo / pro") {
        if (seenMomo) el.remove();
        else seenMomo = true;
      }
    });

    document.querySelectorAll("div, section").forEach(function (el) {
      if (el === document.body || el === document.documentElement || el.children.length > 6) return;
      var t = norm(el);
      if (!t || t.length > 260) return;
      if (t.indexOf("universal mass spectrometer") >= 0) {
        if (seenZums) el.remove();
        else seenZums = true;
      } else if (t.indexOf("zai universal") >= 0 && t.indexOf("24 pillars") >= 0) {
        if (seenZai) el.remove();
        else seenZai = true;
      }
    });

    var thermal = document.getElementById("c7ThermalBox");
    var miniTel = document.querySelector(".telemetry");
    if (thermal && miniTel) miniTel.remove();
  }

  window.addEventListener("load", function () {
    setTimeout(removeDuplicates, 350);
  });
})();

/* c7-lock-strays-v1 */
(function () {
  function hideStrays() {
    if (!document.body || !document.getElementById("c7Top3Bar")) return;
    Array.from(document.body.children).forEach(function (ch) {
      if (
        ch.id === "c7Top3Bar" ||
        ch.id === "c7ThermalBox" ||
        ch.tagName === "SCRIPT" ||
        ch.tagName === "STYLE"
      ) {
        return;
      }
      if (!ch.classList.contains("c7-t3-hidden")) {
        ch.classList.add("c7-t3-hidden");
      }
    });
  }

  if (document.body && typeof MutationObserver === "function") {
    new MutationObserver(hideStrays).observe(document.body, { childList: true });
  }
  window.addEventListener("load", function () {
    setTimeout(hideStrays, 500);
    setTimeout(hideStrays, 1500);
  });
})();
