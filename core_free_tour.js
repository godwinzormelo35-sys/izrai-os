(function () {
  "use strict";

  var FREE_START_MS = Date.parse("2027-01-01T23:56:00Z");
  var FREE_END_MS = FREE_START_MS + 7 * 24 * 60 * 60 * 1000;
  var TOUR_DISMISS_KEY = "zml_free_tour_dismissed_v1";
  var ADMIN_ROUTE_RE = /(?:^|\/)(?:admin|administration)(?:[\/._-]|$)/i;

  var TOUR_STOPS = [
    { label: "Home", href: "index.html", note: "Main hub with free browsing across public ZorMeLoCoRe7.OS tools." },
    { label: "Studio", href: "screens/studio.html", note: "Create, split, and arrange video or audio clips." },
    { label: "Direct", href: "screens/direct.html", note: "Direct messaging and quick room access." },
    { label: "Pulse", href: "screens/pulse.html", note: "Voice notes and live call workspace." },
    { label: "StreamTalk", href: "screens/streamtalk.html", note: "Group talk rooms and live audio sessions." },
    { label: "Telenographer", href: "screens/telenographer.html", note: "Script, capture, and teleprompter studio." },
    { label: "TV / Radio", href: "screens/tvradio.html", note: "Broadcast streams and media channels." },
    { label: "World", href: "screens/world.html", note: "Explore public rooms and global updates." }
  ];

  function isAdminContext(pathname, search) {
    var p = String(pathname !== undefined ? pathname : location.pathname || "");
    var q = String(search !== undefined ? search : location.search || "");
    return ADMIN_ROUTE_RE.test(p) || /[?&](?:admin|administration)(?:=|$)/i.test(q);
  }

  function isFreeBrowsingAllowed(nowMs, pathname, search) {
    var t = typeof nowMs === "number" ? nowMs : Date.now();
    if (t < FREE_START_MS || t >= FREE_END_MS) return false;
    return !isAdminContext(pathname, search);
  }

  function resolveHref(rel) {
    var inScreens = location.pathname.indexOf("/screens/") !== -1;
    return (inScreens ? "../" : "./") + rel;
  }

  function currentStopIndex() {
    var p = String(location.pathname || "").toLowerCase();
    for (var i = 1; i < TOUR_STOPS.length; i++) {
      if (p.endsWith("/" + TOUR_STOPS[i].href.toLowerCase())) return i;
    }
    return 0;
  }

  function openTour() {
    if (isAdminContext()) return;
    var existing = document.getElementById("zmlFreeTourModal");
    if (existing) {
      existing.style.display = "flex";
      return;
    }

    var idx = currentStopIndex();
    var modal = document.createElement("div");
    modal.id = "zmlFreeTourModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:10002;background:rgba(2,6,23,0.84);" +
      "display:flex;align-items:center;justify-content:center;padding:14px;font-family:system-ui,sans-serif;";
    modal.innerHTML =
      '<div style="width:100%;max-width:390px;background:#0f172a;border:1px solid #34d399;border-radius:12px;padding:14px;color:#f8fafc;display:flex;flex-direction:column;gap:10px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<strong style="font-size:14px;color:#34d399;">Week 1 Free Browsing &amp; Tour</strong>' +
          '<button id="zmlTourClose" type="button" style="background:none;border:none;color:#cbd5e1;font-size:20px;line-height:1;cursor:pointer;">×</button>' +
        '</div>' +
        '<div id="zmlTourMeta" style="font:12px monospace;color:#94a3b8;"></div>' +
        '<div id="zmlTourTitle" style="font:700 16px/1.3 system-ui,sans-serif;color:#f8fafc;"></div>' +
        '<div id="zmlTourNote" style="font:13.5px/1.45 system-ui,sans-serif;color:#cbd5e1;"></div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button id="zmlTourPrev" type="button" style="flex:1;min-height:40px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font-weight:700;cursor:pointer;">Prev</button>' +
          '<button id="zmlTourOpen" type="button" style="flex:1.4;min-height:40px;border-radius:8px;border:1px solid #34d399;background:#065f46;color:#ecfdf5;font-weight:700;cursor:pointer;">Open Screen</button>' +
          '<button id="zmlTourNext" type="button" style="flex:1;min-height:40px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;cursor:pointer;">Next</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    function render() {
      var stop = TOUR_STOPS[idx];
      document.getElementById("zmlTourMeta").textContent =
        "Stop " + (idx + 1) + " of " + TOUR_STOPS.length + " • Public screens only (Admin excluded)";
      document.getElementById("zmlTourTitle").textContent = stop.label;
      document.getElementById("zmlTourNote").textContent = stop.note;
    }

    document.getElementById("zmlTourClose").onclick = function () {
      sessionStorage.setItem(TOUR_DISMISS_KEY, "1");
      modal.style.display = "none";
    };
    document.getElementById("zmlTourPrev").onclick = function () {
      idx = (idx - 1 + TOUR_STOPS.length) % TOUR_STOPS.length;
      render();
    };
    document.getElementById("zmlTourNext").onclick = function () {
      idx = (idx + 1) % TOUR_STOPS.length;
      render();
    };
    document.getElementById("zmlTourOpen").onclick = function () {
      location.href = resolveHref(TOUR_STOPS[idx].href);
    };
    render();
  }

  function mount() {
    if (!isFreeBrowsingAllowed()) {
      window.ZML_FREE_BROWSING_ACTIVE = false;
      return;
    }
    window.ZML_FREE_BROWSING_ACTIVE = true;
    if (document.getElementById("zmlFreeTourPill") || !document.body) return;
    var pill = document.createElement("button");
    pill.id = "zmlFreeTourPill";
    pill.type = "button";
    pill.textContent = "Free Tour";
    pill.setAttribute("aria-label", "Open Free Browsing Tour");
    pill.style.cssText =
      "position:fixed;left:66px;bottom:calc(96px + env(safe-area-inset-bottom, 0px));z-index:9999;" +
      "min-height:36px;padding:0 12px;border-radius:999px;border:1px solid #34d399;" +
      "background:#064e3b;color:#ecfdf5;font:700 12px/1 system-ui,sans-serif;" +
      "box-shadow:0 6px 18px rgba(2,6,23,0.45);cursor:pointer;";
    pill.addEventListener("click", openTour);
    document.body.appendChild(pill);
  }

  window.zmlFreeTour = {
    isFreeWeek: function (nowMs) { return isFreeBrowsingAllowed(nowMs); },
    isAdminContext: isAdminContext,
    openTour: openTour,
    stops: TOUR_STOPS.slice()
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
