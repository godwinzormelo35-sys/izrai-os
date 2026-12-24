(function () {
  var listeners = [];
  var radioVoice = false;
  var lastDigest = "";
  var lastSpoken = "";
  var snapshot = {
    updatedUtc: new Date().toISOString().slice(11, 19) + " UTC",
    earth: "Waiting for Earth scan",
    atmos: "Waiting for Accra scan",
    space: "Waiting for Space scan",
    ppWhole: 100,
    cosmic: "LEO Station (408 km)",
    specimen: "None selected"
  };

  function cleanText(raw) {
    return String(raw || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function contentDigest(s) {
    return [s.earth, s.atmos, s.space, s.ppWhole, s.cosmic, s.specimen].join("|");
  }

  function notify() {
    listeners.forEach(function (fn) {
      try {
        fn(snapshot);
      } catch (_) {}
    });
  }

  function publish(patch) {
    if (!patch || typeof patch !== "object") return;
    var next = Object.assign({}, snapshot);
    Object.keys(patch).forEach(function (k) {
      next[k] = k === "ppWhole" ? patch[k] : cleanText(patch[k]);
    });
    var digest = contentDigest(next);
    if (digest === lastDigest) return;
    lastDigest = digest;
    next.updatedUtc = new Date().toISOString().slice(11, 19) + " UTC";
    snapshot = next;
    notify();
  }

  function subscribe(fn) {
    if (typeof fn !== "function") return;
    listeners.push(fn);
    fn(snapshot);
  }

  function formatTvLine(snap) {
    return (
      "[TV " + snap.updatedUtc + "] " +
      "EARTH: " + snap.earth + " | " +
      "ATMOS: " + snap.atmos + " | " +
      "SPACE: " + snap.space + " | " +
      "SCALE: " + snap.cosmic + " | " +
      "SPECIMEN: " + snap.specimen + " | " +
      "pp=" + snap.ppWhole
    );
  }

  function formatRadioScript(snap) {
    return cleanText(
      "Radio update at " + snap.updatedUtc + ". " +
      "Earth: " + snap.earth + ". " +
      "Accra atmosphere: " + snap.atmos + ". " +
      "Space: " + snap.space + ". " +
      "Scale: " + snap.cosmic + ". " +
      "Specimen: " + snap.specimen + ", purity p p " + snap.ppWhole + "."
    );
  }

  function speakRadio(script, forceNow) {
    if (!radioVoice || !("speechSynthesis" in window)) return;
    if (!forceNow && (script === lastSpoken || window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      return;
    }
    lastSpoken = script;
    try {
      if (forceNow) window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(script);
      u.lang = "en-US";
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    } catch (_) {}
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

    var wrap = document.createElement("div");
    wrap.id = "hallUnifiedFeed";
    wrap.style.cssText =
      "margin-top:8px;padding:8px;border-radius:8px;background:#04101f;" +
      "border:1px solid #38bdf8;display:grid;gap:6px;font:600 11px/1.4 monospace;overflow-wrap:anywhere;";
    wrap.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
        '<span style="color:#7dd3fc;">UNIFIED TV + RADIO COMMENTARY</span>' +
        '<button type="button" id="hallUnifiedVoiceBtn" style="padding:4px 7px;border-radius:5px;border:1px solid #facc15;background:#0f172a;color:#fef08a;font:700 10px system-ui,sans-serif;">Radio Voice: OFF</button>' +
      "</div>" +
      '<div id="hallTvTicker" style="color:#bae6fd;"></div>' +
      '<div id="hallRadioFeed" style="color:#fde68a;"></div>';
    hall.appendChild(wrap);

    document.getElementById("hallUnifiedVoiceBtn").addEventListener("click", function (ev) {
      radioVoice = !radioVoice;
      ev.currentTarget.textContent = radioVoice ? "Radio Voice: ON" : "Radio Voice: OFF";
      if (radioVoice) {
        speakRadio(formatRadioScript(snapshot), true);
      } else if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
    });

    subscribe(function (snap) {
      var tvLine = formatTvLine(snap);
      var radioLine = formatRadioScript(snap);

      var tvEl = document.getElementById("hallTvTicker");
      var rEl = document.getElementById("hallRadioFeed");
      var comm = document.getElementById("hallAutoCommentary");
      var castStatus = document.getElementById("mcCastStatus");

      if (tvEl) tvEl.textContent = tvLine;
      if (rEl) rEl.textContent = "[RADIO " + snap.updatedUtc + "] " + radioLine;
      if (comm) comm.textContent = tvLine;
      if (castStatus) castStatus.textContent = "SYNC " + snap.updatedUtc + " | pp=" + snap.ppWhole + " | " + snap.specimen;

      speakRadio(radioLine, false);
    });

    document.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      if (t.closest && (t.closest("[data-cosmic-idx]") || t.closest("#hallRefreshScan") || t.closest("#hallCalZero") || t.closest("#hallCalStep"))) {
        setTimeout(pullDomIntoBus, 120);
      }
      var card = t.closest && t.closest("#hallSpecimenDeck div");
      if (card && card.textContent && card.textContent.indexOf("•") !== -1) {
        var firstLine = card.textContent.trim().split("\n")[0].slice(0, 80);
        publish({ specimen: firstLine });
      }
    });

    document.addEventListener("change", function (ev) {
      if (ev.target && ev.target.id === "hallPpSlider") {
        pullDomIntoBus();
      }
    });

    pullDomIntoBus();
    setInterval(pullDomIntoBus, 30000);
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
(function () {
  var wakeSentinel = null;
  var radioActive = false;

  async function acquireWakeLock() {
    if (!radioActive || !("wakeLock" in navigator)) return;
    try {
      wakeSentinel = await navigator.wakeLock.request("screen");
      wakeSentinel.addEventListener("release", function () {
        wakeSentinel = null;
      });
    } catch (_) {}
  }

  function releaseWakeLock() {
    if (!wakeSentinel) return;
    try {
      wakeSentinel.release();
    } catch (_) {}
    wakeSentinel = null;
  }

  function updateMediaSession(active) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.playbackState = active ? "playing" : "paused";
      if (active && typeof window.MediaMetadata === "function") {
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: "Mission Control Radio Commentary",
          artist: "ZorMeLo CoRe7.OS",
          album: "Accra GMT Telemetry"
        });
      }
    } catch (_) {}
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("#hallUnifiedVoiceBtn") : null;
    if (!btn) return;
    setTimeout(function () {
      radioActive = /ON/i.test(btn.textContent || "");
      updateMediaSession(radioActive);
      if (radioActive) acquireWakeLock();
      else releaseWakeLock();
    }, 30);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && radioActive) {
      acquireWakeLock();
    }
  });
})();
