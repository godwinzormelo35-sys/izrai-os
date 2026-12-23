/* Core7.OS ISO-Standard Modular Dropdown Workspace Switcher — Maximizes Mobile Screen Space (0B Disk) */
(function () {
  var MODULES = [
    { id: "ALL", label: "🌐 ISO ALL MODULES (Full Stack View)" },
    { id: "PULSE", label: "📡 1. PULSE-70 Comms, Calls, Contacts & Chat" },
    { id: "POWERHOUSE", label: "⚡ 2. Attenuation Powerhouse (140.85 dB Audio + Image)" },
    { id: "LENS", label: "📷 3. ZorMeLo Lens 1080p & K=10 Optical Scanner" },
    { id: "SPACE", label: "🛰️ 4. Space & Earth Mission Control + 4-Ch Visualizer" },
    { id: "TV", label: "📺 5. 257 Global TV Stations & 18 World Radio" }
  ];

  function getSectionBuckets() {
    var buckets = { PULSE: [], POWERHOUSE: [], LENS: [], SPACE: [], TV: [] };

    // Direct IDs we created
    ["zmlPulseContactBook", "zmlPulseContactBar", "zmlPulseDirectCamBox", "zmlPulseSuperHubTabs"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) buckets.PULSE.push(el);
    });
    var ph = document.getElementById("zmlPowerhouseProjectionDeck");
    if (ph) buckets.POWERHOUSE.push(ph);

    ["zmlMissionVisWrap", "zmlSpaceCenterOpsPanel", "zmlPhysicsInvariantBanner"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) buckets.SPACE.push(el);
    });
    var lc = document.getElementById("zmlRealtimeLiveCanvas");
    if (lc && lc.parentElement) buckets.SPACE.push(lc.parentElement);

    // Match major built-in cards in index.html by header text
    document.querySelectorAll("div, section").forEach(function (box) {
      if (box.offsetHeight < 90 || box.offsetHeight > 1600) return;
      var txt = (box.innerText || "").slice(0, 220);
      if (txt.indexOf("Live Room:") !== -1 && box.querySelector("input")) {
        if (buckets.PULSE.indexOf(box) === -1) buckets.PULSE.push(box);
      } else if (txt.indexOf("ZORMELO LENS") !== -1 || txt.indexOf("1080P FULL-HD SHORT VIDEO") !== -1) {
        if (buckets.LENS.indexOf(box) === -1) buckets.LENS.push(box);
      } else if (txt.indexOf("ZorMeLo Universal Mission Control") !== -1 || txt.indexOf("ZUMS MULTI-FEED TELECAST") !== -1) {
        if (buckets.SPACE.indexOf(box) === -1) buckets.SPACE.push(box);
      } else if (txt.indexOf("WORLD TV") !== -1 || txt.indexOf("France 24") !== -1 || txt.indexOf("257") !== -1 && txt.indexOf("RADIO") !== -1) {
        if (buckets.TV.indexOf(box) === -1) buckets.TV.push(box);
      }
    });
    return buckets;
  }

  window.zmlSelectIsoWorkspace = function (selectedId) {
    try { localStorage.setItem("zml_iso_active_workspace", selectedId); } catch (e) {}
    var buckets = getSectionBuckets();
    Object.keys(buckets).forEach(function (key) {
      var show = (selectedId === "ALL" || selectedId === key);
      buckets[key].forEach(function (el) {
        if (!el || el.id === "zmlIsoWorkspaceBar") return;
        if (show) {
          if (el.dataset.zmlOrigDisplay !== undefined) el.style.display = el.dataset.zmlOrigDisplay;
        } else {
          if (el.dataset.zmlOrigDisplay === undefined) el.dataset.zmlOrigDisplay = el.style.display || "";
          el.style.display = "none";
        }
      });
    });
  };

  function mountIsoDropdownBar() {
    if (document.getElementById("zmlIsoWorkspaceBar")) return;
    var bar = document.createElement("div");
    bar.id = "zmlIsoWorkspaceBar";
    bar.style.cssText = "position:relative;top:0;z-index:99998;padding:6px 8px;background:#020617;border-bottom:2px solid #38bdf8;display:flex;gap:6px;align-items:center;font-family:sans-serif;box-shadow:0 4px 12px rgba(0,0,0,0.6);";
    bar.innerHTML =
      '<span style="font-size:10px;font-weight:900;color:#38bdf8;white-space:nowrap;">📐 ISO VIEW:</span>' +
      '<select id="zmlIsoWorkspaceSelect" onchange="window.zmlSelectIsoWorkspace(this.value)" style="flex:1;padding:7px 8px;border-radius:7px;background:#0f172a;color:#f8fafc;border:1px solid #10b981;font-size:12px;font-weight:800;">' +
        MODULES.map(function (m) { return '<option value="' + m.id + '">' + m.label + '</option>'; }).join("") +
      '</select>';
    document.body.insertBefore(bar, document.body.firstChild);

    var saved = localStorage.getItem("zml_iso_active_workspace") || "PULSE";
    var sel = document.getElementById("zmlIsoWorkspaceSelect");
    if (sel) sel.value = saved;
    setTimeout(function () { window.zmlSelectIsoWorkspace(saved); }, 600);
  }

  setTimeout(mountIsoDropdownBar, 500);
})();
