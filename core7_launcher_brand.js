(function () {
  function injectStyles() {
    if (document.getElementById("c7LauncherBrandCss")) return;
    var st = document.createElement("style");
    st.id = "c7LauncherBrandCss";
    st.textContent =
      "#c7HomeAccessBar{position:sticky;top:0;z-index:9990;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;margin:0 0 10px;background:linear-gradient(135deg,#071120,#0f2342);border-bottom:1px solid #26436e;font-family:system-ui,-apple-system,sans-serif;}" +
      "#c7HomeAccessBar .c7-brand{display:flex;flex-direction:column;line-height:1.15;}" +
      "#c7HomeAccessBar .c7-brand strong{font-size:14px;color:#f8fafc;letter-spacing:0.3px;}" +
      "#c7HomeAccessBar .c7-brand span{font-size:10px;color:#7dd3fc;}" +
      "#c7HomeAccessBar .c7-nav{display:flex;flex-wrap:wrap;gap:6px;}" +
      "#c7HomeAccessBar button{padding:6px 10px;border-radius:9px;border:1px solid #335584;background:#102544;color:#e2e8f0;font-size:11px;font-weight:700;cursor:pointer;}" +
      "#c7HomeAccessBar button.c7-primary{background:#10b981;color:#032117;border-color:#10b981;}" +
      ".c7-wrap-fix{flex-wrap:wrap !important;overflow:visible !important;}" +
      ".c7-full-card{width:100% !important;max-width:100% !important;grid-column:1 / -1 !important;box-sizing:border-box !important;}";
    document.head.appendChild(st);
  }

  function goHome() {
    document.querySelectorAll('[id*="Modal"], [id*="Overlay"], #core7TokenInstallGate').forEach(function (el) {
      if (el && el.style && el.style.display && el.style.display !== "none") {
        el.style.display = "none";
      }
    });
    var backBtns = document.querySelectorAll("button, a");
    for (var i = 0; i < backBtns.length; i++) {
      var tx = (backBtns[i].innerText || "").trim().toLowerCase();
      if (tx === "◀ back" || tx === "back") {
        backBtns[i].click();
        break;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function mountHomeBar() {
    if (document.getElementById("c7HomeAccessBar")) return;
    var bar = document.createElement("header");
    bar.id = "c7HomeAccessBar";
    bar.innerHTML =
      '<div class="c7-brand">' +
      "<strong>ZorMeLo CoRe7.OS</strong>" +
      "<span>Homepage Access • Accra HQ</span>" +
      "</div>" +
      '<nav class="c7-nav" aria-label="Homepage navigation">' +
      '<button type="button" class="c7-primary" data-c7-nav="home">Home</button>' +
      '<button type="button" data-c7-nav="modules">Modules</button>' +
      '<button type="button" data-c7-nav="momo">MoMo / Pro</button>' +
      '<button type="button" data-c7-nav="otp">OTP Unlock</button>' +
      "</nav>";
    document.body.insertBefore(bar, document.body.firstChild);

    bar.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button[data-c7-nav]") : null;
      if (!btn) return;
      var act = btn.getAttribute("data-c7-nav");
      if (act === "home") {
        goHome();
      } else if (act === "modules") {
        var target = Array.from(document.querySelectorAll("div, section")).find(function (el) {
          return (el.innerText || "").indexOf("ZUMS") >= 0 && el.children.length < 8;
        });
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      } else if (act === "momo") {
        var momoBtn = Array.from(document.querySelectorAll("button, a")).find(function (el) {
          return (el.innerText || "").indexOf("MoMo / Pro") >= 0 && !el.closest("#c7HomeAccessBar");
        });
        if (momoBtn) momoBtn.click();
      } else if (act === "otp") {
        if (typeof window.core7OpenInstallTokenGate === "function") {
          window.core7OpenInstallTokenGate();
        }
      }
    });
  }

  function polishCards() {
    document.querySelectorAll("button").forEach(function (btn) {
      var t = (btn.innerText || "").trim();
      if (t.indexOf("Sign Out") >= 0 && btn.parentElement) {
        btn.parentElement.classList.add("c7-wrap-fix");
      }
    });

    document.querySelectorAll("div, section").forEach(function (el) {
      if (el === document.body || el === document.documentElement) return;
      var t = (el.innerText || "").trim();
      if (
        t.indexOf("ZorMeLo CoRe7 Sovereign Cloud") >= 0 &&
        t.length < 160 &&
        !el.querySelector(".c7-hero-fill")
      ) {
        var fill = document.createElement("div");
        fill.className = "c7-hero-fill";
        fill.style.cssText =
          "margin-top:10px;padding:12px;border-radius:12px;" +
          "background:linear-gradient(135deg,rgba(16,185,129,0.16),rgba(56,189,248,0.14));" +
          "border:1px solid rgba(56,189,248,0.32);font-family:system-ui,sans-serif;";
        fill.innerHTML =
          '<div style="font-size:13px;font-weight:700;color:#f8fafc;margin-bottom:4px;">' +
          "Unified Global Launcher • Edge Verified" +
          "</div>" +
          '<div style="font-size:11px;color:#cbd5e1;line-height:1.45;">' +
          "Direct Homepage Access to ZUMS Assay, ZAi Universal (24 Pillars), Music Studio, and MoMo / Paystack OTP Unlock." +
          "</div>";
        el.appendChild(fill);
      }
      if (
        t.indexOf("ZAi") >= 0 &&
        t.indexOf("24 Pillars") >= 0 &&
        t.length < 130
      ) {
        el.classList.add("c7-full-card");
      }
    });
  }

  function init() {
    injectStyles();
    mountHomeBar();
    polishCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  setTimeout(polishCards, 800);
})();
