(function () {
  function injectStyles() {
    if (document.getElementById("c7LauncherBrandCss")) return;
    var st = document.createElement("style");
    st.id = "c7LauncherBrandCss";
    st.textContent =
      ".c7-wrap-fix{flex-wrap:wrap !important;overflow:visible !important;}" +
      ".c7-full-card{width:100% !important;max-width:100% !important;grid-column:1 / -1 !important;box-sizing:border-box !important;}" +
      "#c7HomepageAccessCard{margin:10px 8px;padding:14px;border-radius:14px;background:linear-gradient(135deg,#071426,#102a4c);border:1px solid #38bdf8;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;}" +
      "#c7HomepageAccessCard .c7-ha-title{font-size:15px;font-weight:800;color:#f8fafc;margin:0 0 4px;}" +
      "#c7HomepageAccessCard .c7-ha-sub{font-size:11px;color:#94a3b8;margin:0 0 10px;}" +
      "#c7HomepageAccessCard .c7-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}" +
      "#c7HomepageAccessCard a,#c7HomepageAccessCard button{display:block;width:100%;box-sizing:border-box;padding:10px 8px;border-radius:10px;border:1px solid #335584;background:#0d1f3a;color:#f8fafc;font-size:12px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer;}" +
      "#c7HomepageAccessCard .c7-main{background:#10b981;color:#032117;border-color:#10b981;}";
    document.head.appendChild(st);
  }

  function clickMatch(words) {
    var all = document.querySelectorAll("button, a, [role='button'], div");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest("#c7HomepageAccessCard") || el.children.length > 3) continue;
      var t = (el.innerText || "").trim().toLowerCase();
      if (!t || t.length > 65) continue;
      for (var w = 0; w < words.length; w++) {
        if (t.indexOf(words[w]) >= 0) {
          el.click();
          return true;
        }
      }
    }
    return false;
  }

  function mountAccessCard() {
    var oldBar = document.getElementById("c7HomeAccessBar");
    if (oldBar) oldBar.remove();
    if (document.getElementById("c7HomepageAccessCard")) return;

    var card = document.createElement("section");
    card.id = "c7HomepageAccessCard";
    card.innerHTML =
      '<div class="c7-ha-title">ZorMeLo CoRe7.OS — Homepage Access</div>' +
      '<div class="c7-ha-sub">Accra, Ghana • Direct launcher entry</div>' +
      '<div class="c7-home-grid">' +
      '<a class="c7-main" href="./index.html">Open Homepage</a>' +
      '<button type="button" data-go="zai">ZAi Universal</button>' +
      '<button type="button" data-go="zums">ZUMS Assay</button>' +
      '<button type="button" data-go="momo">MoMo / Pro</button>' +
      '<a href="./screens/studio.html">Z_M Studio</a>' +
      '<a href="./screens/tvradio.html">TV &amp; Radio</a>' +
      "</div>";

    var anchor = Array.from(document.querySelectorAll("div, section")).find(function (el) {
      return el !== document.body && (el.innerText || "").indexOf("Sovereign Cloud") >= 0 && el.querySelectorAll("div").length <= 3;
    });
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(card, anchor.nextSibling);
    } else {
      document.body.insertBefore(card, document.body.firstChild);
    }

    card.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest("button[data-go]") : null;
      if (!b) return;
      var go = b.getAttribute("data-go");
      if (go === "zai") clickMatch(["zai universal", "24 pillars"]);
      else if (go === "zums") clickMatch(["mass spectrometer", "zums"]);
      else if (go === "momo") clickMatch(["momo / pro"]);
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
      if (t.indexOf("ZAi") >= 0 && t.indexOf("24 Pillars") >= 0 && t.length < 130) {
        el.classList.add("c7-full-card");
      }
    });
  }

  function init() {
    injectStyles();
    mountAccessCard();
    polishCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  setTimeout(init, 600);
})();
