(function () {
  if (window._c7AnswerOnlyLoaded) return;
  window._c7AnswerOnlyLoaded = true;

  function cleanQuery(raw) {
    return String(raw || "")
      .trim()
      .replace(/^(?:what|who|where|when|why|how)\s+(?:is|are|was|were|do|does|did)\s+(?:a|an|the\s+)?/i, "")
      .replace(/^define\s+/i, "")
      .replace(/[?.!]+$/, "")
      .trim() || String(raw || "").trim();
  }

  function clearOtherBoxes() {
    ["c7SearchResults", "zmlU10SearchResultBox"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = "";
    });
  }

  function writeAnswer(text) {
    clearOtherBoxes();
    var out = document.getElementById("searchRes");
    if (!out) return;
    out.style.whiteSpace = "pre-wrap";
    out.textContent = String(text || "").trim();
  }

  async function runAnswerOnly(ev) {
    var inp = document.getElementById("c7SearchInput");
    var rawQ = inp ? String(inp.value || "").trim() : "";
    if (ev) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
    if (!rawQ) {
      writeAnswer("");
      return;
    }

    var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
    if (gw && typeof gw.resolveSlotKey === "function" && gw.resolveSlotKey(1)) {
      try {
        var payload = await gw.generateForSlot(1, "Give a direct, plain answer only: " + rawQ);
        var cand = payload && payload.candidates && payload.candidates[0];
        var part = cand && cand.content && cand.content.parts && cand.content.parts[0];
        if (part && part.text) {
          writeAnswer(part.text);
          return;
        }
      } catch (_) {}
    }

    var topic = cleanQuery(rawQ);
    var url = "https://en." + "wikipedia.org/w/api.php" +
      "?action=query&generator=search&gsrlimit=1&gsrsearch=" + encodeURIComponent(topic) +
      "&prop=extracts&exintro=1&explaintext=1&format=json&origin=*";

    try {
      var res = await fetch(url);
      var data = await res.json();
      var pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
      var page = pages[0];
      writeAnswer(page && page.extract ? page.extract : "No answer found.");
    } catch (_) {
      writeAnswer("Unable to fetch an answer right now.");
    }
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    var label = String(btn.textContent || "").trim();
    if (btn.id === "c7SearchGoBtn" || label === "Search") {
      runAnswerOnly(ev);
    } else if (label === "Clear") {
      writeAnswer("");
    }
  }, true);

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "c7SearchInput") {
      runAnswerOnly(ev);
    }
  }, true);
})();
