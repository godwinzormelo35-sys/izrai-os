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
      "#c7HomepageAccessCard .c7-main{background:#10b981;color:#032117;border-color:#10b981;}" +
      "#c7MoreScreens{display:none;margin-top:8px;}";
    document.head.appendChild(st);
  }

  function mountAccessCard() {
    var oldBar = document.getElementById("c7HomeAccessBar");
    if (oldBar) oldBar.remove();
    if (document.getElementById("c7HomepageAccessCard")) return;

    var card = document.createElement("section");
    card.id = "c7HomepageAccessCard";
    card.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;"><img src="./assets/zormelocore7_os_logo.png" alt="ZorMeLoCoRe7.OS" style="width:44px;height:44px;border-radius:10px;object-fit:cover;border:1px solid #f59e0b;flex-shrink:0;" /><div><div class="c7-ha-title" style="margin:0;">ZorMeLoCoRe7.OS — Homepage Access</div><div class="c7-ha-sub" style="margin:2px 0 0;">Accra, Ghana • Direct launcher entry</div></div></div>' +
      '' +
      '<div class="c7-home-grid">' +
      '<a class="c7-main" href="./index.html">Open Homepage</a>' +
      '<a href="./screens/zai.html">ZAi Universal</a>' +
      '<a href="./screens/zums.html">ZUMS Assay</a>' +
      '<a href="./screens/monetize.html">MoMo / Pro</a>' +
      '<a href="./screens/studio.html">Z_M Studio</a>' +
      '<a href="./screens/tvradio.html">TV &amp; Radio</a>' +
      "</div>" +
      '<button id="c7ToggleMore" type="button" style="margin-top:8px;">All Screens (19)</button>' +
      '<div id="c7MoreScreens" class="c7-home-grid"><a href="./screens/control.html">Control</a><a href="./screens/culture.html">Culture</a><a href="./screens/direct.html">Direct</a><a href="./screens/lens.html">Lens</a><a href="./screens/pulse.html">Pulse</a><a href="./screens/scanner.html">Scanner</a><a href="./screens/search.html">Search</a><a href="./screens/softwords.html">Softwords</a><a href="./screens/streamtalk.html">Streamtalk</a><a href="./screens/talk.html">Talk</a><a href="./screens/telenographer.html">Telenographer</a><a href="./screens/telereader.html">Telereader</a><a href="./screens/tube.html">Tube</a><a href="./screens/world.html">World</a></div>';

    var anchor = Array.from(document.querySelectorAll("div, section")).find(function (el) {
      return el !== document.body && (el.innerText || "").indexOf("Sovereign Cloud") >= 0 && el.querySelectorAll("div").length <= 3;
    });
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(card, anchor.nextSibling);
    } else {
      document.body.insertBefore(card, document.body.firstChild);
    }

    card.querySelector("#c7ToggleMore").addEventListener("click", function () {
      var box = card.querySelector("#c7MoreScreens");
      box.style.display = box.style.display === "grid" ? "none" : "grid";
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
