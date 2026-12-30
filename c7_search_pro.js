(function () {
  if (window._c7AnswerOnlyLoaded) return;
  window._c7AnswerOnlyLoaded = true;

  var TAVILY_ENDPOINT = "https://api." + "tavily" + ".com/search";
  var GROQ_ENDPOINT = "https://api." + "groq" + ".com/openai/v1/chat/completions";
  var WIKI_ENDPOINT = "https://en." + "wikipedia" + ".org/w/api.php";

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

  function splitPoints(rawText) {
    var cleaned = String(rawText || "").replace(/\r/g, "").trim();
    if (!cleaned) return [];
    var flat = cleaned.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
    var sents = (flat.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [])
      .map(function (s) {
        return s.replace(/^\s*(?:\d+[.)]|[-*•])\s*/, "").trim();
      })
      .filter(function (s) { return s.length > 8; });
    return sents;
  }

  function mergeTenPoints(chunks) {
    var seen = Object.create(null);
    var out = [];
    for (var i = 0; i < chunks.length && out.length < 10; i++) {
      var parts = splitPoints(chunks[i]);
      for (var j = 0; j < parts.length && out.length < 10; j++) {
        var line = parts[j].replace(/\s+/g, " ").trim();
        var key = line.toLowerCase();
        if (!line || seen[key]) continue;
        seen[key] = true;
        out.push(line);
      }
    }
    return out.map(function (line, idx) {
      return (idx + 1) + ". " + line;
    }).join("\n\n");
  }

  function toggleBottomCard(hide) {
    document.querySelectorAll(".c7-card").forEach(function (card) {
      if (/Voice In|Read Page|Live News/.test(card.textContent || "")) {
        card.style.display = hide ? "none" : "";
      }
    });
  }

  function writeAnswer(text) {
    clearOtherBoxes();
    var val = String(text || "").trim();
    var out = document.getElementById("searchRes");
    if (!out) return;
    out.style.whiteSpace = "pre-wrap";
    out.textContent = val;
    toggleBottomCard(Boolean(val));
  }

  function readSlot(num) {
    var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
    if (!gw || typeof gw.resolveSlotKey !== "function") return "";
    try {
      return String(gw.resolveSlotKey(num) || "").trim();
    } catch (_) {
      return "";
    }
  }

  async function askTavily(q, key) {
    if (!key) return "";
    try {
      var res = await fetch(TAVILY_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + key
        },
        body: JSON.stringify({
          query: q,
          search_depth: "basic",
          include_answer: true,
          max_results: 4
        })
      });
      if (!res.ok) return "";
      var data = await res.json();
      var snippets = (data && Array.isArray(data.results) ? data.results : [])
        .map(function (r) { return String((r && r.content) || "").trim(); })
        .filter(Boolean);
      if (data && data.answer) snippets.unshift(String(data.answer).trim());
      return snippets.join("\n");
    } catch (_) {
      return "";
    }
  }

  async function askGroq(q, key) {
    if (!key) return "";
    try {
      var res = await fetch(GROQ_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + key
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.2,
          messages: [
            {
              role: "system",
              content: "Answer strictly as 10 numbered clear points (1. through 10.), one concise sentence per point, plain text only."
            },
            { role: "user", content: q }
          ]
        })
      });
      if (!res.ok) return "";
      var data = await res.json();
      var choice = data && data.choices && data.choices[0];
      return String((choice && choice.message && choice.message.content) || "").trim();
    } catch (_) {
      return "";
    }
  }

  async function askGemini(q) {
    var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
    if (!gw || typeof gw.generateForSlot !== "function" || !readSlot(1)) return "";
    try {
      var prompt = "Answer strictly as 10 numbered clear points (1. through 10.), one concise sentence per point, plain text only.\nQuestion: " + q;
      var payload = await gw.generateForSlot(1, prompt);
      var cand = payload && payload.candidates && payload.candidates[0];
      var part = cand && cand.content && cand.content.parts && cand.content.parts[0];
      return String((part && part.text) || "").trim();
    } catch (_) {
      return "";
    }
  }

  async function runTripleSearch(ev) {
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

    var settled = await Promise.allSettled([
      askGroq(rawQ, readSlot(6)),
      askGemini(rawQ),
      askTavily(rawQ, readSlot(7))
    ]);

    var chunks = settled.map(function (r) {
      return r.status === "fulfilled" ? String(r.value || "") : "";
    }).filter(Boolean);

    var merged = mergeTenPoints(chunks);
    if (merged) {
      writeAnswer(merged);
      return;
    }

    var topic = cleanQuery(rawQ);
    var url = WIKI_ENDPOINT +
      "?action=query&generator=search&gsrlimit=1&gsrsearch=" + encodeURIComponent(topic) +
      "&prop=extracts&exintro=1&explaintext=1&format=json&origin=*";
    try {
      var res = await fetch(url);
      var data = await res.json();
      var pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
      var page = pages[0];
      writeAnswer(page && page.extract ? mergeTenPoints([page.extract]) : "No answer found.");
    } catch (_) {
      writeAnswer("Unable to fetch an answer right now.");
    }
  }

  function tidySearchOnlyUi() {
    var inp = document.getElementById("c7SearchInput");
    if (inp) inp.placeholder = "Ask a question";
    document.querySelectorAll("button").forEach(function (b) {
      var t = String(b.textContent || "").trim();
      if (t === "U10" || t === "Zai") b.style.display = "none";
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tidySearchOnlyUi);
  else tidySearchOnlyUi();

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    var label = String(btn.textContent || "").trim();
    if (btn.id === "c7SearchGoBtn" || label === "Search") {
      runTripleSearch(ev);
    } else if (label === "Clear") {
      writeAnswer("");
    }
  }, true);

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "c7SearchInput") {
      runTripleSearch(ev);
    }
  }, true);
})();
