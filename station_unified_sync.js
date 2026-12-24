(function () {
  var listeners = [];
  var snapshot = {
    updatedUtc: new Date().toISOString().slice(11, 19) + " UTC",
    earth: "Waiting for Earth scan",
    atmos: "Waiting for Accra scan",
    space: "Waiting for Space scan",
    ppWhole: 100,
    cosmic: "LEO Station (408 km)",
    specimen: "None selected"
  };

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(snapshot);
      } catch (_) {}
    });
  }

  function publish(patch) {
    if (!patch || typeof patch !== "object") return;
    Object.keys(patch).forEach(function (k) {
      snapshot[k] = patch[k];
    });
    snapshot.updatedUtc = new Date().toISOString().slice(11, 19) + " UTC";
    notify();
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return;
    listeners.push(fn);
    fn(snapshot);
  }

  function pullDomIntoBus() {
    var eEl = document.getElementById("hallEarthScan");
    var aEl = document.getElementById("hallAtmosScan");
    var sEl = document.getElementById("hallSpaceScan");
    var cEl = document.getElementById("hallCosmicReadout");
    var ppEl = document.getElementById("hallPpSlider");
    publish({
      earth: eEl ? eEl.textContent : snapshot.earth,
      atmos: aEl ? aEl.textContent : snapshot.atmos,
      space: sEl ? sEl.textContent : snapshot.space,
      cosmic: cEl && cEl.textContent ? cEl.textContent : snapshot.cosmic,
      ppWhole: ppEl ? Math.min(100, Math.max(0, Math.round(Number(ppEl.value)))) : snapshot.ppWhole
    });
  }

  function mountUnifiedBar() {
    var hall = document.getElementById("stationTourHall");
    if (!hall || document.getElementById("hallUnifiedFeed")) return;

    var bar = document.createElement("div");
    bar.id = "hallUnifiedFeed";
    bar.style.cssText =
      "margin-top:8px;padding:8px;border-radius:8px;background:#04101f;" +
      "border:1px solid #38bdf8;font:600 11px/1.4 monospace;color:#bae6fd;";
    hall.appendChild(bar);

    subscribe(function (snap) {
      var line =
        "[" + snap.updatedUtc + "] " +
        "EARTH: " + snap.earth + " || " +
        "ATMOS: " + snap.atmos + " || " +
        "SPACE: " + snap.space + " || " +
        "SCALE: " + snap.cosmic + " || " +
        "SPECIMEN: " + snap.specimen + " || " +
        "pp=" + snap.ppWhole;
      bar.textContent = line;

      var comm = document.getElementById("hallAutoCommentary");
      if (comm) comm.textContent = line;
    });

    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      if (t.closest && (t.closest("[data-cosmic-idx]") || t.closest("#hallRefreshScan") || t.closest("#hallCalZero") || t.closest("#hallCalStep"))) {
        setTimeout(pullDomIntoBus, 80);
      }
      var card = t.closest && t.closest("#hallSpecimenDeck div");
      if (card && card.textContent && card.textContent.indexOf("•") !== -1) {
        var firstLine = card.textContent.trim().split("\n")[0].slice(0, 80);
        publish({ specimen: firstLine });
      }
    });

    document.addEventListener("input", function (ev) {
      if (ev.target && ev.target.id === "hallPpSlider") {
        pullDomIntoBus();
      }
    });

    pullDomIntoBus();
    setInterval(pullDomIntoBus, 15000);
  }

  window.ZML_UNIFIED_BUS = {
    publish: publish,
    subscribe: subscribe,
    getSnapshot: function () { return Object.assign({}, snapshot); }
  };

  mountUnifiedBar();
  new MutationObserver(mountUnifiedBar).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
