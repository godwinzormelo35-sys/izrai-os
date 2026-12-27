(function () {
  function injectStyles() {
    if (document.getElementById("c7LauncherBrandCss")) return;
    var st = document.createElement("style");
    st.id = "c7LauncherBrandCss";
    st.textContent =
      ".c7-wrap-fix{flex-wrap:wrap !important;overflow:visible !important;}" +
      ".c7-full-card{width:100% !important;max-width:100% !important;grid-column:1 / -1 !important;box-sizing:border-box !important;}" +
      ".c7-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px;}" +
      ".c7-home-grid button{padding:9px 10px;border-radius:10px;border:1px solid #335584;background:#0d1f3a;color:#f8fafc;font-size:12px;font-weight:700;cursor:pointer;text-align:center;}" +
      ".c7-home-grid button.c7-main{background:#10b981;color:#032117;border-color:#10b981;}";
    document.head.appendChild(st);
  }

  function clickByText(needle) {
    var items = document.querySelectorAll("button, a, [role='button']");
    for (var i = 0; i < items.length; i++) {
      if (items[i].closest(".c7-hero-fill")) continue;
      if ((items[i].innerText || "").toLowerCase().indexOf(needle) >= 0) {
        items[i].click();
        return true;
      }
    }
    return false;
  }

  function polishCards() {
    var oldBar = document.getElementById("c7HomeAccessBar");
    if (oldBar) oldBar.remove();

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
        t.length < 180 &&
        !el.querySelector(".c7-hero-fill")
      ) {
        var fill = document.createElement("div");
        fill.className = "c7-hero-fill";
        fill.style.cssText =
          "margin-top:10px;padding:12px;border-radius:12px;" +
          "background:linear-gradient(135deg,#081529,#102a4c);" +
          "border:1px solid rgba(56,189,248,0.35);font-family:system-ui,sans-serif;";
        fill.innerHTML =
          '<div style="font-size:14px;font-weight:800;color:#f8fafc;">ZorMeLo CoRe7.OS — Homepage Access</div>' +
          '<div style="font-size:11px;color:#94a3b8;margin-top:3px;">Accra, Ghana • Direct entry to core apps and unlock</div>' +
          '<div class="c7-home-grid">' +
          '<button type="button" class="c7-main" data-go="zai">ZAi Universal</button>' +
          '<button type="button" data-go="zums">ZUMS Assay</button>' +
          '<button type="button" data-go="momo">MoMo / Pro</button>' +
          '<button type="button" data-go="otp">Enter OTP</button>' +
          "</div>";
        el.appendChild(fill);

        fill.addEventListener("click", function (ev) {
          var b = ev.target && ev.target.closest ? ev.target.closest("button[data-go]") : null;
          if (!b) return;
          var go = b.getAttribute("data-go");
          if (go === "zai") clickByText("zai");
          else if (go === "zums") clickByText("mass spectrometer");
          else if (go === "momo") clickByText("momo / pro");
          else if (go === "otp" && typeof window.core7OpenInstallTokenGate === "function") {
            window.core7OpenInstallTokenGate();
          }
        });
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
    polishCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  setTimeout(polishCards, 700);
})();
