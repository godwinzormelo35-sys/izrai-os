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

  var LOCAL_INDEX = [];

  function renderResults(box, items, query) {
    box.innerHTML = "";
    if (!items.length) {
      var empty = document.createElement("div");
      empty.className = "c7-muted";
      empty.textContent = "";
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
      var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
      var slotSel = document.getElementById("c7SlotSelect");
      var slotNum = Math.min(16, Math.max(1, Number(slotSel && slotSel.value) || 1));
      var outRes = document.getElementById("searchRes");
      if (gw && typeof gw.resolveSlotKey === "function" && gw.resolveSlotKey(slotNum)) {
        try {
          status("Querying API-" + String(slotNum).padStart(2, "0") + "...");
          var payload = await gw.generateForSlot(slotNum, q);
          var reply = payload && payload.candidates && payload.candidates[0] && payload.candidates[0].content && payload.candidates[0].content.parts && payload.candidates[0].content.parts[0] && payload.candidates[0].content.parts[0].text;
          if (outRes) outRes.textContent = reply ? String(reply).trim() : JSON.stringify(payload);
          status("Answered via API-" + String(slotNum).padStart(2, "0"));
          return;
        } catch (gErr) {
          status("API-" + String(slotNum).padStart(2, "0") + " error: " + (gErr && gErr.message ? gErr.message : gErr));
          return;
        }
      }
      try {
        var legacyIn = document.getElementById("coreSearchIn");
        if (!legacyIn) {
          legacyIn = document.createElement("input");
          legacyIn.id = "coreSearchIn";
          legacyIn.type = "hidden";
          document.body.appendChild(legacyIn);
        }
        legacyIn.value = q;
        if (typeof window.u10Execute === "function") {
          await window.u10Execute(q);
        } else {
          status("search_only.js is not loaded");
        }
      } catch (err) {
        status("Search error: " + (err && err.message ? err.message : err));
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
    if (mode === "engine") {
      status("Search dispatched: " + q + " (k=" + k.toFixed(2) + ")");
    } else {
      if (mode === "engine") {
      status("Search dispatched: " + q + " (k=" + k.toFixed(2) + ")");
    } else {
      if (mode === "engine") {
      status("Search dispatched: " + q + " (k=" + k.toFixed(2) + ")");
    } else {
      status("Found " + Math.min(hits.length, limit) + " result(s) (k=" + k.toFixed(2) + ")");
    }
    }
    }
  }

  function init() {
    var input = document.getElementById("c7SearchInput");
    var goBtn = document.getElementById("c7SearchGoBtn");
    var engBtn = document.getElementById("c7SearchEngineBtn");
    var zaiBtn = document.getElementById("c7SearchZaiBtn");
    var clrBtn = document.getElementById("c7SearchClearBtn");
    var box = document.getElementById("c7SearchResults");
    if (!input || !box) return;

    goBtn.addEventListener("click", function () { runSearch(input.value, "engine", box); });
    engBtn.style.display = "none";
    zaiBtn.style.display = "none";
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

(function () {
  function addKeyBar() {
    if (!document.body || document.getElementById("c7SlotKeyBar")) return;
    var bar = document.createElement("div");
    bar.id = "c7SlotKeyBar";
    bar.className = "c7-card";
    bar.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;";
    var sel = document.createElement("select");
    sel.id = "c7SlotSelect";
    sel.className = "c7-btn";
    for (var i = 1; i <= 16; i++) {
      var opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = "API-" + String(i).padStart(2, "0");
      sel.appendChild(opt);
    }
    var keyIn = document.createElement("input");
    keyIn.id = "c7SlotKeyInput";
    keyIn.type = "password";
    keyIn.placeholder = "Paste session key (tab-only)";
    keyIn.style.cssText = "flex:1;min-width:140px;padding:8px;border:1px solid #94a3b8;border-radius:8px;";
    var saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "c7-btn";
    saveBtn.textContent = "Load Key";
    saveBtn.addEventListener("click", function () {
      var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
      if (!gw || !gw.setSlotKey) return;
      var n = Number(sel.value);
      var ok = gw.setSlotKey(n, keyIn.value);
      keyIn.value = "";
      keyIn.placeholder = ok ? ("API-" + String(n).padStart(2, "0") + " loaded in tab") : "Cleared";
    });
    bar.appendChild(sel);
    bar.appendChild(keyIn);
    bar.appendChild(saveBtn);
    document.body.appendChild(bar);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addKeyBar);
  else addKeyBar();
})();

(function () {
  if (window.c7DirectSearchCapture) return;
  window.c7DirectSearchCapture = true;
  async function fireSearch(ev) {
    var inp = document.getElementById("c7SearchInput");
    var q = inp ? String(inp.value || "").trim() : "";
    var out = document.getElementById("searchRes");
    if (ev) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
    if (!q) {
      if (out) out.textContent = "Type a question first.";
      return;
    }
    if (out) out.textContent = "Searching: " + q + "...";
    var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
    var sel = document.getElementById("c7SlotSelect");
    var slotNum = Math.min(16, Math.max(1, Number(sel && sel.value) || 1));
    if (gw && typeof gw.resolveSlotKey === "function" && gw.resolveSlotKey(slotNum)) {
      try {
        var payload = await gw.generateForSlot(slotNum, q);
        var cand = payload && payload.candidates && payload.candidates[0];
        var part = cand && cand.content && cand.content.parts && cand.content.parts[0];
        if (out) out.textContent = (part && part.text) ? String(part.text).trim() : JSON.stringify(payload);
        return;
      } catch (err) {
        if (out) out.textContent = "API-" + String(slotNum).padStart(2, "0") + " error: " + (err && err.message ? err.message : err);
        return;
      }
    }
    var legacyIn = document.getElementById("coreSearchIn");
    if (!legacyIn) {
      legacyIn = document.createElement("input");
      legacyIn.id = "coreSearchIn";
      legacyIn.type = "hidden";
      document.body.appendChild(legacyIn);
    }
    legacyIn.value = q;
    if (typeof window.u10Execute === "function") {
      await window.u10Execute(q);
    } else if (out) {
      out.textContent = "No session key loaded in API-" + String(slotNum).padStart(2, "0") + " and search_only.js is unavailable.";
    }
  }
  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    var label = String(btn.textContent || "").trim();
    if (btn.id === "c7SearchGoBtn" || label === "Search") {
      fireSearch(ev);
    }
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "c7SearchInput") {
      fireSearch(ev);
    }
  }, true);
})();
