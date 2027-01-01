(function () {
  "use strict";

  var DOMAINS = [
    "All Countries", "All Sciences", "All Languages", "All Platforms",
    "All Knowledge", "All Life", "Technology", "Security", "Business",
    "Trade", "Money", "Jobs", "News", "Law", "Politics", "History",
    "Geography", "Weather", "Culture", "Art", "Music", "Design", "Media",
    "School", "Family", "Children", "Religion", "Forest", "Ocean",
    "Space", "Agriculture", "Transport", "Energy", "Renewables",
    "Health", "Food", "Sports", "Home", "Army"
  ];

  var SPOKES = [
    { name: "Global Scientific Journal", group: "Reference" },
    { name: "American Chemical Society", group: "Reference" },
    { name: "Google Scholar", group: "Reference" },
    { name: "Google", group: "Reference" },
    { name: "Yahoo.com", group: "Reference" },
    { name: "Library", group: "Reference" },
    { name: "Zonedor", group: "Reference" },
    { name: "Google Chrome", group: "Tools" },
    { name: "Google Docs", group: "Tools" },
    { name: "Google Drive", group: "Tools" },
    { name: "Google Play", group: "Tools" },
    { name: "Opera", group: "Tools" },
    { name: "Canva", group: "Creative" },
    { name: "Graphic Designer", group: "Creative" },
    { name: "Photo Video Maker", group: "Creative" },
    { name: "YouCam", group: "Creative" },
    { name: "Camera", group: "Creative" },
    { name: "Music Maker", group: "Creative" },
    { name: "Music Library", group: "Creative" },
    { name: "YouTube", group: "Media" },
    { name: "TikTok", group: "Media" },
    { name: "LinkedIn", group: "Media" },
    { name: "Facebook", group: "Media" }
  ];

    var SOFTWARE_13 = [
    { name: "Direct", file: "direct.html" },
    { name: "ZorMeLo StreamTalk", file: "streamtalk.html" },
    { name: "Zormelo Pulse", file: "pulse.html" },
    { name: "ZormeloWorld", file: "world.html" },
    { name: "ZorMeLo Universal Mass Spectrometer (ZUMS)", file: "zums.html" },
    { name: "ZorMeLo Scanner", file: "scanner.html" },
    { name: "Telenographer & ZorMeLoSoftwords", file: "telenographer.html" },
    { name: "Tube", file: "tube.html" },
    { name: "ZorMeLo Universal Studio", file: "studio.html" },
    { name: "ZorMeLo TV & Radio", file: "tvradio.html" },
    { name: "ZorMeLo Mission Control Station (MCSFEAS)", file: "control.html" },
    { name: "ZorMeLo Culture", file: "culture.html" },
    { name: "ZorMeLo Lens", file: "lens.html" },
  ];

  function getSlotSummary() {
    var gw = window.c7AiGateway;
    var setCount = 0;
    var rows = [];
    for (var n = 1; n <= 16; n++) {
      var val = "";
      try {
        val = gw && typeof gw.resolveSlotKey === "function" ? gw.resolveSlotKey(n) : "";
      } catch (_) {}
      var ok = Boolean(String(val || "").trim());
      if (ok) setCount++;
      rows.push("Slot " + n + ": " + (ok ? "SET" : "EMPTY"));
    }
    return { setCount: setCount, rows: rows };
  }

  function renderHub() {
    var params = new URLSearchParams(window.location.search || "");
    var q = String(params.get("q") || "").trim();
    var qLow = q.toLowerCase();

    var host = document.getElementById("zaiHubRoot");
    if (!host) {
      host = document.createElement("section");
      host.id = "zaiHubRoot";
      host.style.cssText = "max-width:920px;margin:12px auto;padding:12px;font-family:sans-serif;";
      document.body.appendChild(host);
    }
    host.innerHTML = "";

    var header = document.createElement("div");
    var status = getSlotSummary();
    header.textContent =
      "ZAi Universal U(Ai) Hub | Local API Slots: " + status.setCount + "/16 SET" +
      (q ? " | Query: " + q : "");
    header.style.cssText = "font-weight:700;margin-bottom:10px;";
    host.appendChild(header);

    var matchDomains = DOMAINS.filter(function (d) {
      return !qLow || d.toLowerCase().indexOf(qLow) !== -1;
    });
    var matchSpokes = SPOKES.filter(function (s) {
      return !qLow ||
        s.name.toLowerCase().indexOf(qLow) !== -1 ||
        s.group.toLowerCase().indexOf(qLow) !== -1;
    });

    var dTitle = document.createElement("div");
    dTitle.textContent = "Domains (" + matchDomains.length + ")";
    dTitle.style.cssText = "font-weight:600;margin:8px 0 4px;";
    host.appendChild(dTitle);

    var dWrap = document.createElement("div");
    dWrap.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;";
    (matchDomains.length ? matchDomains : DOMAINS).forEach(function (name) {
      var chip = document.createElement("a");
      chip.href = "./zai.html?q=" + encodeURIComponent(name);
      chip.textContent = name;
      chip.style.cssText = "padding:4px 8px;border:1px solid #888;border-radius:6px;text-decoration:none;color:inherit;";
      dWrap.appendChild(chip);
    });
    host.appendChild(dWrap);

    var sTitle = document.createElement("div");
    sTitle.textContent = "U(Ai) Spokes (" + matchSpokes.length + ")";
    sTitle.style.cssText = "font-weight:600;margin:8px 0 4px;";
    host.appendChild(sTitle);

    var sList = document.createElement("div");
    sList.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    (matchSpokes.length ? matchSpokes : SPOKES).forEach(function (sp) {
      var item = document.createElement("span");
      item.textContent = sp.name + " [" + sp.group + "]";
      item.style.cssText = "padding:4px 8px;border:1px solid #666;border-radius:6px;";
      sList.appendChild(item);
    });
    host.appendChild(sList);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderHub);
  } else {
    renderHub();
  }
})();
