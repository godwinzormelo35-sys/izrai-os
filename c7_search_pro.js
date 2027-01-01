(function () {
  if (window._c7AnswerOnlyLoaded) return;
  window._c7AnswerOnlyLoaded = true;

  var TAVILY_ENDPOINT = "https://api." + "tavily" + ".com/search";
  var GROQ_ENDPOINT = "https://api." + "groq" + ".com/openai/v1/chat/completions";
  var WIKI_ENDPOINT = "https://en." + "wikipedia" + ".org/w/api.php";

  var LABELS = [
    "Define",
    "Explain",
    "Examples",
    "Methods",
    "Diagrams and Images",
    "Important impacts",
    "Invention type",
    "Inventor(s)",
    "Year of invention",
    "Summary of all findings"
  ];

  var SYSTEM_RULE = [
    "Apply strict factual accuracy: never guess or invent dates, names, or facts; write 'Not confirmed from available sources.' when uncertain.",
    "Write rich, natural, flowing answers (2 to 4 full sentences each for Define, Explain, Examples, Methods, Important impacts, and Summary of all findings).",
    "Return strictly 10 numbered lines in plain text using these exact labels in order:"
  ].concat(LABELS.map(function (l, i) {
    return (i + 1) + ". " + l + ": ...";
  })).join("\n");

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

  function toggleBottomCard(hide) {
    document.querySelectorAll(".c7-card").forEach(function (card) {
      if (/Voice In|Read Page|Live News/.test(card.textContent || "")) {
        card.style.display = hide ? "none" : "";
      }
    });
  }

  function splitSentences(text) {
    var flat = String(text || "").replace(/\r/g, " ").replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
    if (!flat) return [];
    var protectedText = flat.replace(/\b(c|e\.g|i\.e|Dr|Mr|Mrs|Ms|St|vs|etc)\./gi, "$1\u0000");
    return (protectedText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [])
      .map(function (s) { return s.replace(/\u0000/g, ".").trim(); })
      .filter(function (s) { return s.length > 6; });
  }


  function polishGrammar(raw) {
    var s = String(raw || "")
      .replace(/\r/g, " ")
      .replace(/\n+/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;:?!])/g, "$1")
      .replace(/([,;:])([^\s\d"'.)\]])/g, "$1 $2")
      .replace(/\.{2,}/g, ".")
      .replace(/\b([a-zA-Z]+)\s+\1\b/gi, "$1")
      .replace(/\bi\b/g, "I")
      .trim();
    if (!s) return "Not confirmed from available sources.";
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (!/[.?!]$/.test(s)) s += ".";
    return s;
  }

  function renderStructured(lines, imageUrl, title) {
    clearOtherBoxes();
    var out = document.getElementById("searchRes");
    if (!out) return;
    out.innerHTML = "";
    out.style.whiteSpace = "pre-wrap";

    lines.forEach(function (entry, idx) {
      var row = document.createElement("div");
      row.style.cssText = "margin-bottom:14px;line-height:1.65;font-size:15px;";
      row.textContent = (idx + 1) + ". " + LABELS[idx] + ": " + polishGrammar(entry);
      if (idx === 4 && imageUrl) {
        var img = document.createElement("img");
        img.src = imageUrl;
        img.alt = title || "Topic diagram or image";
        img.style.cssText = "display:block;max-width:100%;height:auto;border-radius:8px;margin-top:8px;";
        row.appendChild(img);
      }
      out.appendChild(row);
    });

    toggleBottomCard(lines.length > 0);
  }

  function parseLabeledResponse(rawText) {
    var text = String(rawText || "").replace(/\r/g, "").trim();
    if (!text) return null;
    var parsed = new Array(10).fill("");
    var matched = 0;
    text.split(/\n+/).forEach(function (ln) {
      var m = ln.match(/^\s*(10|[1-9])[.)]\s*(?:[^:]{1,36}:\s*)?(.+)$/);
      if (!m) return;
      var idx = Number(m[1]) - 1;
      if (!parsed[idx]) {
        parsed[idx] = m[2].trim();
        matched += 1;
      }
    });
    if (matched < 8) return null;
    return parsed.map(function (v) { return v || "Not confirmed from available sources."; });
  }

  function buildFromVerifiedText(rawText, imageUrl) {
    var sents = splitSentences(rawText);
    var used = Object.create(null);

    function takeMulti(rx, limit, fallback) {
      var picked = [];
      for (var i = 0; i < sents.length && picked.length < limit; i++) {
        if (!used[i] && rx.test(sents[i])) {
          used[i] = true;
          picked.push(sents[i]);
        }
      }
      return picked.length ? picked.join(" ") : fallback;
    }

    var defParts = sents.slice(0, 2);
    if (sents[0]) used[0] = true;
    if (sents[1]) used[1] = true;
    var defSent = defParts.length ? defParts.join(" ") : "Not confirmed from available sources.";

    var expSent = takeMulti(
      /\b(driven by|works by|means|refers to|consists of|involves|cycle|divided into|history|spans|revived|transformed)\b/i,
      3,
      sents.slice(2, 4).join(" ") || "Not confirmed from available sources."
    );
    var exSent = takeMulti(
      /\b(such as|for example|for instance|including|e\.g\.|branches|applied)\b/i,
      3,
      "Not confirmed from available sources."
    );
    var methSent = takeMulti(
      /\b(method|technique|process|experiment|observ|hypothes|testing|deductive|procedure|research|collaborative)\b/i,
      3,
      "Not confirmed from available sources."
    );
    var impSent = takeMulti(
      /\b(impact|led to|emergence|health care|infrastructure|environment|society|industry|practical|transform|awards|polic)\b/i,
      3,
      "Not confirmed from available sources."
    );

    var invMatch = String(rawText || "").match(
      /\b(?:invented|discovered|developed|created|founded|introduced)\s+(?:in|around|c\.)\s*(\d{3,4}(?:\s*(?:BCE|CE))?)/i
    );
    var yearStr = invMatch ? invMatch[1].trim() : "Not confirmed from available sources.";

    var invByMatch = String(rawText || "").match(
      /\b(?:invented|discovered|created|founded|developed)\s+by\s+([A-Z][A-Za-z .'-]{2,45}?)(?=[,.;]|\s+in\b)/
    );
    var inventorStr = invByMatch
      ? invByMatch[1].trim()
      : "Not attributed to a single verified inventor in the returned extract.";

    var typeStr = /\b(discipline|branch|field|study)\b/i.test(defSent)
      ? "Knowledge discipline and systematic field of study."
      : (/\b(device|machine|instrument|tool|apparatus|system|software)\b/i.test(defSent)
        ? "Technological device or applied system."
        : "Not confirmed from available sources.");

    var summaryParts = [defSent];
    if (expSent !== "Not confirmed from available sources." && expSent !== defSent) {
      summaryParts.push(expSent);
    }
    if (impSent !== "Not confirmed from available sources." && impSent !== defSent) {
      summaryParts.push(impSent);
    }

    return [
      defSent,
      expSent,
      exSent,
      methSent,
      imageUrl ? "Verified reference visual attached below." : "No verified public image returned for this query.",
      impSent,
      typeStr,
      inventorStr,
      yearStr,
      summaryParts.join(" ")
    ];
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
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
        body: JSON.stringify({ query: q, search_depth: "basic", include_answer: true, max_results: 6 })
      });
      if (!res.ok) return "";
      var data = await res.json();
      var list = (data && Array.isArray(data.results) ? data.results : [])
        .map(function (r) { return String((r && r.content) || "").trim(); })
        .filter(Boolean);
      if (data && data.answer) list.unshift(String(data.answer).trim());
      return list.join("\n");
    } catch (_) {
      return "";
    }
  }

  async function askGroq(q, key) {
    if (!key) return "";
    try {
      var res = await fetch(GROQ_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.1,
          messages: [
            { role: "system", content: SYSTEM_RULE },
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
      var payload = await gw.generateForSlot(1, SYSTEM_RULE + "\n\nQuestion: " + q);
      var cand = payload && payload.candidates && payload.candidates[0];
      var part = cand && cand.content && cand.content.parts && cand.content.parts[0];
      return String((part && part.text) || "").trim();
    } catch (_) {
      return "";
    }
  }

  async function fetchWiki(topic) {
    var url = WIKI_ENDPOINT +
      "?action=query&generator=search&gsrlimit=1&gsrsearch=" + encodeURIComponent(topic) +
      "&prop=extracts|pageimages&exintro=1&explaintext=1&pithumbsize=640&format=json&origin=*";
    try {
      var res = await fetch(url);
      var data = await res.json();
      var pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
      var page = pages[0] || {};
      return {
        title: String(page.title || topic),
        extract: String(page.extract || "").trim(),
        image: page.thumbnail && page.thumbnail.source ? String(page.thumbnail.source) : ""
      };
    } catch (_) {
      return { title: topic, extract: "", image: "" };
    }
  }


  function tryEvaluateMathQuery(rawQ) {
    var q = String(rawQ || "")
      .trim()
      .replace(/^(?:calculate|compute|evaluate|solve|find\s+x\s+(?:for|in)|what\s+is)\s+/i, "")
      .replace(/[?]+$/g, "")
      .trim();
    if (!q) return null;

    function prepExpr(s) {
      return String(s || "")
        .replace(/\^/g, "**")
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/√\(/g, "sqrt(")
        .replace(/π/g, "pi")
        .replace(/(\d)\s*([xX(])/g, "$1*$2")
        .replace(/([xX)])\s*(\d|\()/g, "$1*$2")
        .replace(/\bX\b/g, "x");
    }

    if (q.indexOf("=") !== -1 && /[xX]/.test(q)) {
      var sides = q.split("=");
      if (sides.length === 2 && sides[0].trim() && sides[1].trim()) {
        var lhs = prepExpr(sides[0]);
        var rhs = prepExpr(sides[1]);
        if (/^[0-9x+\-*/().,\s]+$/.test(lhs) && /^[0-9x+\-*/().,\s]+$/.test(rhs)) {
          try {
            var f = Function("x", "return (" + lhs + ") - (" + rhs + ");");
            var f0 = f(0);
            var f1 = f(1);
            var f2 = f(2);
            var secondDiff = (f2 - f1) - (f1 - f0);
            var roots = [];
            if (Math.abs(secondDiff) < 1e-9 && Math.abs(f1 - f0) > 1e-12) {
              roots.push(-f0 / (f1 - f0));
            } else {
              var suite = window.c7MathSuite || {};
              [-10, -2, -0.5, 0.5, 2, 10].forEach(function (guess) {
                var r = typeof suite.newton === "function" ? suite.newton(f, guess, 1e-10, 80) : NaN;
                if (typeof r === "number" && isFinite(r) && Math.abs(f(r)) < 1e-6) {
                  if (!roots.some(function (prev) { return Math.abs(prev - r) < 1e-5; })) {
                    roots.push(r);
                  }
                }
              });
            }
            if (roots.length) {
              var fmtRoots = roots.map(function (r) {
                var rounded = Math.abs(r - Math.round(r)) < 1e-9 ? Math.round(r) : Number(r.toPrecision(10));
                return "x = " + rounded;
              }).join(", ");
              return [
                "Solving " + q + " for x gives " + fmtRoots + ".",
                "Rearranging " + q + " into f(x) = (" + sides[0].trim() + ") - (" + sides[1].trim() + ") = 0 finds the input value where both sides balance.",
                "Substituting " + fmtRoots + " back into " + q + " makes the left-hand side equal the right-hand side.",
                "Linear isolation when degree is 1, and Newton-Raphson root solving for higher-degree equations.",
                "On a coordinate graph, the solution is where y = " + sides[0].trim() + " intersects y = " + sides[1].trim() + ".",
                "Equation solving underpins algebra, physics, engineering design, finance, and computing.",
                "Single-variable algebraic equation.",
                "Developed across generations from al-Khwarizmi to modern symbolic and numerical analysts.",
                "Not attributed to a single year; systematic algebraic solving dates back to the 9th century.",
                "For the equation " + q + ", the verified solution is " + fmtRoots + "."
              ];
            }
          } catch (_) {}
        }
      }
    }

    q = q.replace(/=+$/g, "").trim();
    var looksMath =
      (/^[0-9+\-*/^().,\s×÷−√π]+$/.test(q) && /[+\-*/^×÷−√]/.test(q)) ||
      /^(?:sqrt|sin|cos|tan|asin|acos|atan|log|exp|abs|sinh|cosh|tanh|factorial|nCr|nPr|gamma|deriv|simpson|rk4|newton|mean|std)\s*\(/i.test(q);
    if (!looksMath) return null;

    var expr = prepExpr(q);
    if (!/^[0-9a-zA-Z_+\-*/().,\s]+$/.test(expr)) return null;

    var suite2 = window.c7MathSuite || {};
    var scope = {
      pi: Math.PI, e: Math.E, abs: Math.abs, sqrt: Math.sqrt,
      sin: Math.sin, cos: Math.cos, tan: Math.tan,
      asin: Math.asin, acos: Math.acos, atan: Math.atan,
      log: Math.log, exp: Math.exp,
      sinh: suite2.sinh || Math.sinh,
      cosh: suite2.cosh || Math.cosh,
      tanh: suite2.tanh || Math.tanh,
      factorial: suite2.factorial,
      nCr: suite2.nCr,
      nPr: suite2.nPr,
      gamma: suite2.gamma,
      deriv: suite2.deriv,
      simpson: suite2.simpson,
      rk4: suite2.rk4,
      newton: suite2.newton,
      mean: suite2.mean,
      std: suite2.std
    };
    try {
      var names = Object.keys(scope);
      var vals = names.map(function (k) { return scope[k]; });
      var val = Function.apply(null, names.concat(["return (" + expr + ");"])).apply(null, vals);
      if (typeof val === "bigint") val = val.toString();
      else if (typeof val === "number" && isFinite(val)) val = String(Number(val.toPrecision(12)));
      else return null;
      return [
        q + " evaluates directly to " + val + ".",
        "Applying the operations in " + q + " under standard order of operations yields " + val + ".",
        q + " = " + val + ".",
        "Direct expression parsing and local IEEE-754 / BigInt evaluation.",
        "Exact numeric expression; no external image needed.",
        "Instant deterministic calculation with zero network dependency.",
        "Mathematical expression evaluation.",
        "Standard arithmetic and algebraic notation developed across multiple centuries.",
        "Not attributed to a single year; modern operator symbols standardized between the 16th and 18th centuries.",
        q + " equals " + val + ", verified locally."
      ];
    } catch (_) {
      return null;
    }
  }

  /* c7RunSearchSafeCatch */
  async function runSearch(ev) {
    try {
    var inp = document.getElementById("c7SearchInput");
    var rawQ = inp ? String(inp.value || "").trim() : "";
    if (ev) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
    if (!rawQ) {
      clearOtherBoxes();
      var out = document.getElementById("searchRes");
      if (out) out.innerHTML = "";
      toggleBottomCard(false);
      refreshLiveNews();
      return;
    }
    var mathLines = tryEvaluateMathQuery(rawQ);
    if (mathLines) {
      renderStructured(mathLines, "", rawQ);
      return;
    }

    var settled = await Promise.allSettled([
      askGroq(rawQ, readSlot(6)),
      askGemini(rawQ),
      askTavily(rawQ, readSlot(7)),
      fetchWiki(cleanQuery(rawQ))
    ]);

    var groqText = settled[0].status === "fulfilled" ? settled[0].value : "";
    var geminiText = settled[1].status === "fulfilled" ? settled[1].value : "";
    var tavilyText = settled[2].status === "fulfilled" ? settled[2].value : "";
    var wiki = settled[3].status === "fulfilled" ? settled[3].value : { title: rawQ, extract: "", image: "" };

    var structured = parseLabeledResponse(groqText) || parseLabeledResponse(geminiText);
    if (structured) {
      renderStructured(structured, (wiki && wiki.image ? wiki.image : ""), (wiki && wiki.title ? wiki.title : rawQ));
      return;
    }

    var combined = [tavilyText, wiki.extract].filter(Boolean).join(" ");
    if (combined) {
      renderStructured(buildFromVerifiedText(combined, (wiki && wiki.image ? wiki.image : "")), (wiki && wiki.image ? wiki.image : ""), (wiki && wiki.title ? wiki.title : rawQ));
      return;
    }

    renderStructured(new Array(10).fill("Not confirmed from available sources."), "", (wiki && wiki.title ? wiki.title : rawQ));
    } catch (err) {
      renderStructured(new Array(10).fill("Not confirmed from available sources."), "", typeof rawQ === "string" ? rawQ : "");
    }
  }

  function tidyUi() {
    var inp = document.getElementById("c7SearchInput");
    if (inp) inp.placeholder = "Ask a question";
    document.querySelectorAll("button").forEach(function (b) {
      var t = String(b.textContent || "").trim();
      if (t === "U10" || t === "Zai") b.style.display = "none";
    });
  }


  var LIVE_NEWS_URL =
    "https://en." + "wikipedia" + ".org/w/api.php" +
    "?action=parse&page=Portal:Current_events&prop=text&format=json&origin=*";
  var liveNewsTimer = null;

  function ensureLiveNewsBox() {
    var box = document.getElementById("c7LiveNewsStrip");
    if (box) return box;
    var res = document.getElementById("searchRes");
    if (!res || !res.parentNode) return null;
    box = document.createElement("div");
    box.id = "c7LiveNewsStrip";
    box.style.cssText = "margin-top:10px;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;line-height:1.55;background:#f8fafc;";
    res.parentNode.appendChild(box);
    return box;
  }

  async function refreshLiveNews() {
    var res = document.getElementById("searchRes");
    var box = ensureLiveNewsBox();
    if (!box) return;
    if (res && res.children && res.children.length > 0) {
      box.style.display = "none";
      return;
    }
    box.style.display = "block";
    try {
      var resp = await fetch(LIVE_NEWS_URL);
      if (!resp.ok) return;
      var data = await resp.json();
      var html = data && data.parse && data.parse.text ? String(data.parse.text["*"] || "") : "";
      var doc = new DOMParser().parseFromString(html, "text/html");
      var items = Array.prototype.slice.call(doc.querySelectorAll(".current-events-content li"))
        .map(function (li) { return String(li.textContent || "").replace(/\s+/g, " ").trim(); })
        .filter(function (t) { return t.length > 25; })
        .slice(0, 5);
      if (!items.length) return;
      box.innerHTML = "";
      var head = document.createElement("div");
      head.style.cssText = "font-weight:600;margin-bottom:6px;";
      head.textContent = "Live News (auto-updates every 5 min)";
      box.appendChild(head);
      items.forEach(function (line, i) {
        var row = document.createElement("div");
        row.style.marginBottom = "4px";
        row.textContent = (i + 1) + ". " + line;
        box.appendChild(row);
      });
    } catch (_) {}
  }

  function startLiveNewsAuto() {
    if (liveNewsTimer) return;
    refreshLiveNews();
    liveNewsTimer = setInterval(refreshLiveNews, 300000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tidyUi);
  else tidyUi();
    startLiveNewsAuto();

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    var label = String(btn.textContent || "").trim();
    if (btn.id === "c7SearchGoBtn" || label === "Search") {
      runSearch(ev);
    } else if (label === "Clear") {
      clearOtherBoxes();
      var out = document.getElementById("searchRes");
      if (out) out.innerHTML = "";
      toggleBottomCard(false);
      refreshLiveNews();
    }
  }, true);

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "c7SearchInput") {
      runSearch(ev);
    }
  }, true);

  function syncC7OnlineBadge(isUp) {
    var st = document.getElementById("c7SearchStatus");
    if (!st) return;
    st.textContent = isUp ? "ZormeloSearch ready (ONLINE)" : "ZormeloSearch ready (OFFLINE)";
  }
  window.addEventListener("online", function () { syncC7OnlineBadge(true); });
  window.addEventListener("offline", function () { syncC7OnlineBadge(false); });
})();
