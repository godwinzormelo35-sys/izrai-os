(function () {
  if (window._c7SearchProLoaded) return;
  window._c7SearchProLoaded = true;

  function status(msg) {
    var el = document.getElementById("c7SearchStatus");
    if (el) el.textContent = String(msg);
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(msg);
    }
  }

  function engineK() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
    var raw = (ec && typeof ec.massFromSg === "function") ? (ec.massFromSg(1.0) / rho) : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  var LOCAL_INDEX = [
    { title: "Studio", path: "./studio.html", tags: "audio synthesizer keys calabash rattle record export" },
    { title: "Softwords", path: "./softwords.html", tags: "txt zip pptx reader scan image png zai translate ewe" },
    { title: "Telenographer", path: "./telenographer.html", tags: "teleprompter scroll mirror voice dictate speak save" },
    { title: "Tube", path: "./tube.html", tags: "video queue speed ab loop png pip webvtt download" },
    { title: "Scanner", path: "./scanner.html", tags: "mass spectrometer scan endpoint" },
    { title: "Home", path: "../index.html", tags: "main hub apps health diagnostics" },
    { title: "Privacy Policy", path: "../privacy.html", tags: "privacy local storage camera mic permissions" },
    { title: "Terms of Service", path: "../terms.html", tags: "terms ownership backup license" }
  ];

  function renderResults(box, items, query) {
    box.innerHTML = "";
    if (!items.length) {
      var empty = document.createElement("div");
      empty.className = "c7-muted";
      empty.textContent = query ? ("No matches for: " + query) : "Type a keyword and tap Search.";
      box.appendChild(empty);
      return;
    }
    items.forEach(function (it) {
      var card = document.createElement("a");
      card.className = "c7-res";
      card.href = it.path || "#";
      var t = document.createElement("div");
      t.className = "c7-res-title";
      t.textContent = it.title;
      var sub = document.createElement("div");
      sub.className = "c7-muted";
      sub.textContent = it.detail || it.tags || it.path || "";
      card.appendChild(t);
      card.appendChild(sub);
      box.appendChild(card);
    });
  }

  async function runSearch(rawQuery, mode, box) {
    var q = String(rawQuery || "").trim();
    var k = engineK();
    var limit = Math.max(1, Math.round(10 * k));
    if (!q) {
      renderResults(box, LOCAL_INDEX.slice(0, limit), "");
      status("ZormeloSearch ready (k=" + k.toFixed(2) + ", limit=" + limit + ")");
      return;
    }

    var ql = q.toLowerCase();
    if (window.c7Central && typeof window.c7Central.synthesize10 === "function") {
      var syn = window.c7Central.synthesize10(q, "ee");
      status("10-pt K=" + syn.kConstant + " | " + syn.points.length + "/10 | " + mode);
    }
    var hits = LOCAL_INDEX.filter(function (row) {
      return row.title.toLowerCase().indexOf(ql) !== -1 || row.tags.toLowerCase().indexOf(ql) !== -1;
    }).slice(0, limit);

    if (mode === "engine") {
      try {
        var legacyIn = document.getElementById("coreSearchIn");
        if (!legacyIn) {
          legacyIn = document.createElement("input");
          legacyIn.id = "coreSearchIn";
          legacyIn.type = "hidden";
          document.body.appendChild(legacyIn);
        }
        legacyIn.value = q;
        var gate = window.SEARCH_GATE || { Z_UC: 0.497, SPLIT: 0.275, K: Math.round(10 * k) };
        status("Running 10-point U10 synthesis (K=" + gate.K + ", Z_UC=" + gate.Z_UC + ", SPLIT=" + gate.SPLIT + ")");
        var uBox = document.getElementById("zmlU10SearchResultBox");
        var direct = "";
        try {
          var resp = await fetch("https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=1&srsearch=" + encodeURIComponent(q));
          var data = await resp.json();
          var hit = data && data.query && data.query.search && data.query.search[0];
          if (hit && hit.snippet) direct = hit.snippet.replace(/<[^>]+>/g, "").trim();
        } catch (_) {}
        if (uBox) {
          uBox.textContent = direct || ("No direct answer found offline for: " + q);
        }
      } catch (err) {
        status("Engine hook notice: " + (err && err.message ? err.message : err));
      }
    }

    if (mode === "zai" && window.zai && typeof window.zai.translate === "function") {
      var ewe = window.zai.translate(q, "en", "ee");
      hits.unshift({
        title: "Zai Ewe Translation",
        path: "./softwords.html",
        detail: q + " -> " + ewe
      });
    }

    var u10Box = document.getElementById("zmlU10SearchResultBox");
    if (mode === "engine" && u10Box && u10Box.innerHTML.trim() && !hits.length) {
      box.innerHTML = "";
    } else {
      renderResults(box, hits.slice(0, limit), q);
    }
    status("Found " + Math.min(hits.length, limit) + " result(s) (k=" + k.toFixed(2) + ")");
  }

  function init() {
    var input = document.getElementById("c7SearchInput");
    var goBtn = document.getElementById("c7SearchGoBtn");
    var engBtn = document.getElementById("c7SearchEngineBtn");
    var zaiBtn = document.getElementById("c7SearchZaiBtn");
    var clrBtn = document.getElementById("c7SearchClearBtn");
    var box = document.getElementById("c7SearchResults");
    if (!input || !box) return;

    goBtn.addEventListener("click", function () { runSearch(input.value, "local", box); });
    engBtn.addEventListener("click", function () { runSearch(input.value, "engine", box); });
    zaiBtn.addEventListener("click", function () { runSearch(input.value, "zai", box); });
    clrBtn.addEventListener("click", function () {
      input.value = "";
      runSearch("", "local", box);
    });
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        runSearch(input.value, "engine", box);
      }
    });

    runSearch("", "local", box);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
