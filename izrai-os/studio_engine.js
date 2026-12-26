/* Pure Z_M Studio logic extracted from 24d9f03:index.html */
(() => {
  const APPS = [
    { icon: "📡", title: "ZorMeLo Pulse", match: "ZorMeLo Pulse" },
    { icon: "🌍", title: "ZorMeLo World", match: "ZorMeLo World" },
    { icon: "📷", title: "ZorMeLo Lens", match: "ZorMeLo Lens" },
    { icon: "🎙️", title: "ZorMeLo StreamTalk", match: "ZorMeLo StreamTalk" },
    { icon: "🔗", title: "ZorMeLo Direct", match: "ZorMeLo Direct" },
    { icon: "🎛️", title: "ZorMeLo Z_M Studio", match: "ZorMeLo Z_M Studio" },
    { icon: "🔎", title: "ZorMeLo Search", match: "ZorMeLo Search" },
    { icon: "📺", title: "ZorMeLo TV & Radio", match: "ZorMeLo TV & Radio" },
    { icon: "🌐", title: "ZorMeLo Culture", match: "ZorMeLo Culture" },
    { icon: "📝", title: "ZorMeLoSoftwords", match: "ZorMeLoSoftwords" },
    { icon: "📜", title: "Tele Reader", match: "Tele Reader" },
    { icon: "▶️", title: "ZorMeLo Tube", match: "ZorMeLo Tube" },
    { icon: "🛰️", title: "Mission Control Room", match: "Space" },
  ];

  const ACTIONS = [
    { icon: "📣", title: "Poster", match: "Poster" },
    { icon: "📲", title: "Free Install", match: "Free Install" },
  ];

  const isBanner = (t) =>
    /Sovereign Cloud|Universal Mass Spectrometer|Global Super-OS/i.test(t);

  function findOriginalCard(label) {
    let best = null;
    for (const el of document.querySelectorAll("button, a, div, article, section")) {
      if (el.closest("#c7CleanHomeMount")) continue;
      const t = (el.textContent || "").trim();
      if (!t || t.length > 180 || isBanner(t)) continue;
      if (t.includes(label)) {
        if (!best || t.length < (best.textContent || "").trim().length) {
          best = el;
        }
      }
    }
    return best;
  }

  function buildAndSync() {
    const pulseEl = findOriginalCard("ZorMeLo Pulse");
    const worldEl = findOriginalCard("ZorMeLo World");
    const homeVisible =
      pulseEl &&
      worldEl &&
      pulseEl.getBoundingClientRect().width > 0 &&
      worldEl.getBoundingClientRect().width > 0;

    if (!homeVisible) {
      document.documentElement.dataset.core7View = "other";
      return;
    }

    document.documentElement.dataset.core7View = "home";
    var _mTop = document.getElementById("c7CleanHomeMount");
    var _lgTop = document.getElementById("launcherGrid");
    if (_mTop && _lgTop && _lgTop.parentNode && _mTop.nextElementSibling !== _lgTop) { _lgTop.parentNode.insertBefore(_mTop, _lgTop); }

    // Hide all old stacked Poster / MoMo / Pro / Free Install buttons outside #c7CleanHomeMount
    for (const btn of document.querySelectorAll("button, a, div[role='button']")) {
      if (btn.closest("#c7CleanHomeMount")) continue;
      const t = (btn.textContent || "").trim();
      if (/^(📣\s*)?Poster$|^(💳\s*)?MoMo\s*\/\s*Pro$|^(📲\s*)?Free Install$/i.test(t)) {
        btn.classList.add("c7-old-hidden");
      }
    }
    // Keep only the first Sovereign Cloud and first ZUMS banner and slim their height
    for (const pattern of [/Sovereign Cloud/i, /Universal Mass Spectrometer/i]) {
      const seen = [];
      for (const el of document.querySelectorAll("section, article, div")) {
        if (el.closest("#c7CleanHomeMount")) continue;
        const t = (el.textContent || "").trim();
        if (!t || t.length > 260 || !pattern.test(t)) continue;
        const childMatches = [...el.children].some((c) => pattern.test((c.textContent || "").trim()));
        if (!childMatches) seen.push(el);
      }
      seen.forEach((el, idx) => {
        if (idx === 0) el.classList.add("c7-slim-banner");
        else el.classList.add("c7-old-hidden");
      });
    }

    const targets = new Map();

    for (const item of [...APPS, ...ACTIONS]) {
      const orig = findOriginalCard(item.match);
      if (orig) {
        targets.set(item.title, orig);
        orig.classList.add("c7-old-hidden");
      }
    }

    // Hide any emptied row wrappers that only held hidden Home cards
    for (const orig of targets.values()) {
      const p = orig.parentElement;
      if (!p || p.id === "c7CleanHomeMount" || p === document.body) continue;
      const kids = [...p.children];
      if (kids.length > 0 && kids.every((k) => k.classList.contains("c7-old-hidden"))) {
        p.classList.add("c7-old-hidden");
      }
    }

    let mount = document.getElementById("c7CleanHomeMount");
    if (!mount) {
      mount = document.createElement("section");
      mount.id = "c7CleanHomeMount";
      const grid = document.createElement("div");
      grid.id = "c7CleanHomeGrid";
      for (const app of APPS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "c7-clean-tile";
        btn.innerHTML = `<span class="c7-clean-badge">${app.icon}</span><span class="c7-clean-title">${app.title}</span>`;
        btn.addEventListener("click", () => {
          const orig = targets.get(app.title);
          if (orig) {
            orig.click();
          } else {
            window.dispatchEvent(new CustomEvent("core7:open-module", { detail: app.title }));
          }
        });
        grid.appendChild(btn);
      }

      const actions = document.createElement("div");
      actions.id = "c7CleanActions";
      for (const act of ACTIONS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "c7-clean-action";
        btn.innerHTML = `<span class="c7-clean-action-icon">${act.icon}</span><span>${act.title}</span>`;
        btn.addEventListener("click", () => {
          const orig = targets.get(act.title);
          if (orig) orig.click();
        });
        actions.appendChild(btn);
      }

      mount.append(grid, actions);
      const anchor = pulseEl.closest("section, div")?.parentElement || document.body;
      anchor.insertBefore(mount, pulseEl.closest("section, div") || null);
    }
  }

  addEventListener("DOMContentLoaded", () => setTimeout(buildAndSync, 80));
  addEventListener("hashchange", () => setTimeout(buildAndSync, 80));
  addEventListener("click", (e) => {
    if (!e.target.closest("#c7CleanHomeMount")) {
      setTimeout(buildAndSync, 100);
    }
  });
})();

(function () {
  function openStudioOnly() {
    document.documentElement.setAttribute("data-core7-view", "studio");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.studio &&
        typeof window.SCREENS.studio.html === "string" &&
        window.SCREENS.studio.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="studio" i], [data-screen*="studio" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderStudioConsole === "function") {
        window.renderStudioConsole();
      } else if (
        (!window.SCREENS || !window.SCREENS.studio) &&
        typeof window.renderTubeConsole === "function"
      ) {
        window.renderTubeConsole();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Studio error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

  document.addEventListener("click", function (ev) {
    var tile = ev.target && ev.target.closest
      ? ev.target.closest('[onclick*="studio" i], [data-screen*="studio" i], [id*="studioTile" i]')
      : null;
    if (!tile) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button, [onclick], div") : null;
      if (btn && /Z_M\s*Studio/i.test(btn.textContent || "") && (btn.textContent || "").length < 60) {
        tile = btn;
      }
    }
    if (!tile) return;
    setTimeout(openStudioOnly, 0);
  });
})();

(function () {
  var ROUTES = [
    { re: /^ZorMeLo\s+Pulse$/i, fns: ["openPulseOnly", "openPulse", "pulseStartSession"], ids: ["pulseScreen", "pulseModal"] },
    { re: /^ZorMeLo\s+World$/i, fns: ["openSearchOnly", "openWorldOnly", "openWorld"], ids: ["searchRes", "worldScreen"] },
    { re: /^ZorMeLo\s+Lens$/i, fns: ["openLensOnly", "openLens", "lensStartCam"], ids: ["lensScreen", "lensModal"] },
    { re: /^ZorMeLo\s+StreamTalk$/i, fns: ["openTalkOnly", "openStreamTalk"], screenKey: "talk", ids: ["talkScreen", "streamTalkScreen"] },
    { re: /^ZorMeLo\s+Direct$/i, fns: ["openDirectOnly", "openFriendsChat", "openDirect"], ids: ["directScreen", "friendsChatScreen"] },
    { re: /^ZorMeLo\s+Z_M\s+Studio$/i, fns: ["openStudioOnly", "openZmStudio"], ids: ["studioScreen"] },
    { re: /^ZorMeLo\s*Softwords$/i, fns: ["openSoftwordsOnly", "openSoftwords", "openZorMeLoSoftwords", "renderSoftwords", "u10SendToSoftwords", "renderSoftwordsConsole"], ids: ["softwordsScreen", "zormeloSoftwordsScreen"] },
    { re: /^(?:Tele\s+Reader|Telenographer)$/i, fns: ["openTeleReaderOnly", "openTeleReader", "openTelenographer"], ids: ["teleReaderScreen", "telenographerScreen"] },
    { re: /^ZorMeLo\s+Tube$/i, fns: ["openTubeOnly", "openTube"], ids: ["tubeScreen"] },
    { re: /^ZorMeLo\s+TV$/i, fns: ["openTvRadioOnly", "openTvOnly"], ids: ["activeScreen", "tvScreen"] },
    { re: /^Mission\s+Control\s+Room$/i, fns: ["openDedicatedMissionRoom", "openMissionControl"], ids: ["missionControlScreen"] }
  ];

  function triggerRoute(route, ev) {
    if (route.screenKey && typeof window.openScreen === "function") { window.openScreen(route.screenKey); return true; }
    for (var i = 0; i < route.fns.length; i++) {
      var fn = window[route.fns[i]];
      if (typeof fn === "function") {
        fn(ev);
        return true;
      }
    }
    for (var j = 0; j < route.ids.length; j++) {
      var el = document.getElementById(route.ids[j]);
      if (el) {
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
        if (el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return true;
      }
    }
    return false;
  }

  document.addEventListener("click", function (ev) {
    return; // disabled duplicate tile router
    var node = ev.target && ev.target.closest ? ev.target.closest("button, a, [role='button'], div") : null;
    if (!node) return;
    var label = (node.textContent || "").replace(/\s+/g, " ").trim();
    if (!label || label.length > 28) return;
    for (var i = 0; i < ROUTES.length; i++) {
      if (ROUTES[i].re.test(label)) {
        triggerRoute(ROUTES[i], ev);
        break;
      }
    }
  }, false);
})();
