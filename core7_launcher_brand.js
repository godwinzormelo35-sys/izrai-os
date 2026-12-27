(function () {
  function injectStyles() {
    var old = document.getElementById("c7LauncherBrandCss");
    if (old) old.remove();
    var st = document.createElement("style");
    st.id = "c7LauncherBrandCss";
    st.textContent =
      ".c7-wrap-fix{flex-wrap:wrap !important;overflow:visible !important;align-items:flex-start !important;align-content:flex-start !important;}" +
      ".c7-compact-card{height:auto !important;min-height:0 !important;max-height:none !important;align-self:start !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;}" +
      "#c7HomepageAccessCard{display:block !important;width:calc(100% - 16px) !important;max-width:680px !important;margin:10px auto !important;padding:14px !important;border-radius:14px;background:linear-gradient(135deg,#071426,#102a4c);border:1px solid #38bdf8;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box !important;float:none !important;clear:both !important;}" +
      "#c7HomepageAccessCard .c7-ha-title{font-size:15px;font-weight:800;color:#f8fafc;margin:0;line-height:1.25;}" +
      "#c7HomepageAccessCard .c7-ha-sub{font-size:11px;color:#94a3b8;margin:2px 0 0;}" +
      "#c7HomepageAccessCard .c7-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px;}" +
      "#c7HomepageAccessCard a,#c7HomepageAccessCard button{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;box-sizing:border-box;padding:8px 10px;border-radius:10px;border:1px solid #335584;background:#0d1f3a;color:#f8fafc;font-size:12px;font-weight:700;text-align:center;text-decoration:none;word-break:normal;overflow-wrap:normal;white-space:normal;line-height:1.2;cursor:pointer;}" +
      "#c7HomepageAccessCard .c7-main{background:#10b981;color:#032117;border-color:#10b981;}" +
      "#c7MoreScreens{display:none;margin-top:8px;}";
    document.head.appendChild(st);
  }

  function mountAccessCard() {
    var existing = document.getElementById("c7HomepageAccessCard");
    if (existing) existing.remove();

    var card = document.createElement("section");
    card.id = "c7HomepageAccessCard";
    card.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">' +
      '<img src="./assets/zormelocore7_os_logo.jpg" alt="ZorMeLoCoRe7.OS" ' +
      'style="width:44px;height:44px;border-radius:10px;object-fit:cover;border:1px solid #f59e0b;flex-shrink:0;" />' +
      '<div>' +
      '<div class="c7-ha-title">ZorMeLoCoRe7.OS — Homepage Access</div>' +
      '<div class="c7-ha-sub">Accra, Ghana • Direct launcher entry</div>' +
      '</div></div>' +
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

    var topAnchor = Array.from(document.body.children).find(function (el) {
      return (el.innerText || "").indexOf("Sovereign Cloud") >= 0;
    });
    if (topAnchor) {
      document.body.insertBefore(card, topAnchor);
    } else {
      document.body.insertBefore(card, document.body.firstChild);
    }

    card.querySelector("#c7ToggleMore").addEventListener("click", function () {
      var box = card.querySelector("#c7MoreScreens");
      box.style.display = box.style.display === "grid" ? "none" : "grid";
    });
  }

  function fixStretchedCards() {
    document.querySelectorAll("button").forEach(function (btn) {
      var t = (btn.innerText || "").trim();
      if (t.indexOf("Sign Out") >= 0 && btn.parentElement) {
        btn.parentElement.classList.add("c7-wrap-fix");
      }
    });

    document.querySelectorAll("div, section").forEach(function (el) {
      if (el === document.body || el === document.documentElement || el.id === "c7HomepageAccessCard") return;
      var t = (el.innerText || "").trim();
      var isTargetCard =
        (t.indexOf("Sovereign Cloud") >= 0 && t.length < 220) ||
        (t.indexOf("Universal Mass Spectrometer") >= 0 && t.length < 260) ||
        (t.indexOf("24 Pillars") >= 0 && t.length < 160);
      if (isTargetCard) {
        el.classList.add("c7-compact-card");
        if (el.parentElement && el.parentElement !== document.body) {
          el.parentElement.classList.add("c7-wrap-fix");
        }
      }
    });
  }

  function init() {
    injectStyles();
    mountAccessCard();
    fixStretchedCards();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  setTimeout(init, 600);
})();

/* c7-clean-architecture-v1 */
(function () {
  var SCREENS = [
    ["zai.html", "ZAi"],
    ["zums.html", "ZUMS"],
    ["scanner.html", "Scanner"],
    ["search.html", "Search"],
    ["lens.html", "Lens"],
    ["world.html", "World"],
    ["pulse.html", "Pulse"],
    ["culture.html", "Culture"],
    ["talk.html", "Talk"],
    ["streamtalk.html", "StreamTalk"],
    ["direct.html", "Direct"],
    ["softwords.html", "Softwords"],
    ["telenographer.html", "Telenographer"],
    ["telereader.html", "Telereader"],
    ["tube.html", "Tube"],
    ["tvradio.html", "TV / Radio"],
    ["studio.html", "Studio"],
    ["control.html", "Control"],
    ["monetize.html", "MoMo / Pro"]
  ];

  function injectCss() {
    var st = document.getElementById("c7CleanArchCss") || document.createElement("style");
    st.id = "c7CleanArchCss";
    st.textContent =
      ":root{--c7-w:calc(100% - 16px);--c7-max:600px;--c7-rad:12px;--c7-bd:#1e3a5f;--c7-bg:#071426;}" +
      "body{background:#040b16 !important;padding:6px 0 24px !important;margin:0 !important;}" +
      "#c7HomepageAccessCard{display:flex !important;flex-direction:row !important;align-items:center !important;justify-content:space-between !important;height:auto !important;min-height:0 !important;width:var(--c7-w) !important;max-width:var(--c7-max) !important;margin:0 auto 6px !important;padding:6px 10px !important;border-radius:var(--c7-rad) !important;border:1px solid var(--c7-bd) !important;background:var(--c7-bg) !important;overflow:hidden !important;box-sizing:border-box !important;}" +
      "#c7HomepageAccessCard img{width:24px !important;height:24px !important;border-radius:6px !important;flex:0 0 auto !important;}" +
      "#c7HomepageAccessCard .c7-ha-title{display:inline-block !important;font:700 12px/1.2 system-ui,-apple-system,sans-serif !important;color:#e2e8f0 !important;margin-left:6px !important;}" +
      "#c7HomepageAccessCard .c7-ha-sub,#c7DrawerBar,#c7ToggleMore,#c7MoreScreens{display:none !important;}" +
      "#c7HomepageAccessCard .c7-home-grid{display:inline-flex !important;gap:6px !important;margin:0 !important;}" +
      "#c7HomepageAccessCard .c7-home-grid a{display:inline-flex !important;align-items:center !important;min-height:28px !important;padding:4px 10px !important;border-radius:8px !important;font:700 11px/1 system-ui,sans-serif !important;text-decoration:none !important;}" +
      "#c7HomepageAccessCard .c7-home-grid a:not(:first-child){display:none !important;}" +
      "#c7CoreScreensGrid{width:var(--c7-w) !important;max-width:var(--c7-max) !important;margin:14px auto 0 !important;padding:12px !important;border-radius:var(--c7-rad) !important;border:1px solid var(--c7-bd) !important;background:var(--c7-bg) !important;box-sizing:border-box !important;}" +
      "#c7CoreScreensGrid .c7-dir-head{font:700 12px/1.2 system-ui,sans-serif !important;color:#93c5fd !important;margin:0 0 8px !important;letter-spacing:0.02em !important;}" +
      "#c7CoreScreensGrid .c7-dir-list{display:grid !important;grid-template-columns:repeat(2,minmax(0,1fr)) !important;gap:6px !important;}" +
      "#c7CoreScreensGrid .c7-dir-list a{display:flex !important;align-items:center !important;justify-content:center !important;min-height:38px !important;padding:6px 8px !important;border-radius:9px !important;border:1px solid #26436e !important;background:#0b1d36 !important;color:#e2e8f0 !important;font:600 12px/1.2 system-ui,sans-serif !important;text-decoration:none !important;text-align:center !important;box-sizing:border-box !important;}" +
      "#c7CoreScreensGrid .c7-dir-list a:last-child{grid-column:1 / -1 !important;}";
    (document.head || document.documentElement).appendChild(st);
  }

  function build() {
    injectCss();
    var bar = document.getElementById("c7HomepageAccessCard");
    if (bar) {
      var grid = bar.querySelector(".c7-home-grid");
      if (grid) {
        grid.textContent = "";
        var home = document.createElement("a");
        home.href = "./index.html";
        home.textContent = "Home";
        home.style.background = "#0e7490";
        home.style.color = "#ffffff";
        grid.appendChild(home);
      }
      if (bar.parentElement === document.body && document.body.firstChild !== bar) {
        document.body.insertBefore(bar, document.body.firstChild);
      }
    }

    var thermal = document.getElementById("c7ThermalBox");
    if (bar && thermal && thermal.parentElement === document.body && bar.nextSibling !== thermal) {
      document.body.insertBefore(thermal, bar.nextSibling);
    }

    document.querySelectorAll("div, section, button, a").forEach(function (el) {
      if (el.closest("#c7HomepageAccessCard") || el.closest("#c7CoreScreensGrid") || el === document.body) return;
      var t = (el.innerText || "").replace(/\s+/g, " ").trim();
      if (t.indexOf("ZAi UNIVERSAL") >= 0 && t.indexOf("24 Pillars") >= 0 && t.length < 140) {
        el.style.setProperty("grid-column", "1 / -1", "important");
        el.style.setProperty("width", "100%", "important");
        el.style.setProperty("max-width", "100%", "important");
        el.style.setProperty("text-align", "center", "important");
        el.style.setProperty("align-items", "center", "important");
      }
    });

    if (!document.getElementById("c7CoreScreensGrid") && document.body) {
      var sec = document.createElement("section");
      sec.id = "c7CoreScreensGrid";
      var head = document.createElement("div");
      head.className = "c7-dir-head";
      head.textContent = "Core7 Screens (19)";
      var list = document.createElement("div");
      list.className = "c7-dir-list";
      SCREENS.forEach(function (pair) {
        var a = document.createElement("a");
        a.href = "./screens/" + pair[0];
        a.textContent = pair[1];
        list.appendChild(a);
      });
      sec.appendChild(head);
      sec.appendChild(list);
      document.body.appendChild(sec);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
  window.addEventListener("load", build);
})();
