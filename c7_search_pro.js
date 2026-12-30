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

  function formatTenPoints(rawText) {
    var cleaned = String(rawText || "").replace(/\r/g, "").trim();
    if (!cleaned) return "";

    var rawLines = cleaned
      .split(/\n+/)
      .map(function (ln) {
        return ln.replace(/^\s*(?:\d+[.)]|[-*•])\s*/, "").trim();
      })
      .filter(Boolean);

    var items = rawLines.length >= 6
      ? rawLines.slice(0, 10)
      : (cleaned.replace(/\n+/g, " ").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [])
          .map(function (s) { return s.trim(); })
          .filter(Boolean)
          .slice(0, 10);

    if (!items.length) return "";
    return items.map(function (line, idx) {
      return (idx + 1) + ". " + line;
    }).join("\n\n");
  }

  function writeAnswer(text) {
    clearOtherBoxes();
    var out = document.getElementById("searchRes");
    if (!out) return;
    out.style.whiteSpace = "pre-wrap";
    out.textContent = String(text || "").trim();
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
    if (!key) return { answer: "", context: "" };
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
          max_results: 3
        })
      });
      if (!res.ok) return { answer: "", context: "" };
      var data = await res.json();
      var snippets = (data && Array.isArray(data.results) ? data.results : [])
        .map(function (r) { return String((r && r.content) || "").trim(); })
        .filter(Boolean)
        .join("\n");
      return {
        answer: String((data && data.answer) || "").trim(),
        context: snippets
      };
    } catch (_) {
      return { answer: "", context: "" };
    }
  }

  async function askGroq(q, context, key) {
    if (!key) return "";
    try {
      var userMsg = context ? ("Context:\n" + context + "\n\nQuestion: " + q) : q;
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
            { role: "user", content: userMsg }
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

  async function askGemini(q, context) {
    var gw = window.c7AiGateway || (window.c7Central && window.c7Central.aiGateway);
    if (!gw || typeof gw.generateForSlot !== "function") return "";
    if (!readSlot(1)) return "";
    try {
      var prompt = "Answer strictly as 10 numbered clear points (1. through 10.), one concise sentence per point, plain text only.\n" +
        (context ? ("Context:\n" + context + "\n\n") : "") +
        "Question: " + q;
      var payload = await gw.generateForSlot(1, prompt);
      var cand = payload && payload.candidates && payload.candidates[0];
      var part = cand && cand.content && cand.content.parts && cand.content.parts[0];
      return String((part && part.text) || "").trim();
    } catch (_) {
      return "";
    }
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

    var web = await askTavily(rawQ, readSlot(7));

    var groqReply = await askGroq(rawQ, web.context || web.answer, readSlot(6));
    if (groqReply) {
      writeAnswer(formatTenPoints(groqReply));
      return;
    }

    var geminiReply = await askGemini(rawQ, web.context || web.answer);
    if (geminiReply) {
      writeAnswer(formatTenPoints(geminiReply));
      return;
    }

    if (web.answer || web.context) {
      writeAnswer(formatTenPoints((web.answer ? web.answer + " " : "") + (web.context || "")));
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
      writeAnswer(page && page.extract ? formatTenPoints(page.extract) : "No answer found.");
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
