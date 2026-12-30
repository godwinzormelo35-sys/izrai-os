(function () {
  if (window._c7AccessNewsLoaded) return;
  window._c7AccessNewsLoaded = true;

  function engineK() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
    var raw = (ec && typeof ec.massFromSg === "function") ? (ec.massFromSg(1.0) / rho) : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function isoNow() {
    return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  }

  function announce(msg, flash) {
    var text = String(msg || "").trim();
    if (!text) return;
    var sr = document.getElementById("c7SrAnnouncer");
    if (sr) {
      sr.textContent = "";
      setTimeout(function () { sr.textContent = text; }, 20);
    }
    var cap = document.getElementById("c7LiveCaptionBox");
    if (cap) {
      cap.textContent = "[" + isoNow() + "] " + text;
      if (flash) {
        cap.style.borderColor = "#f59e0b";
        setTimeout(function () { cap.style.borderColor = "#0284c7"; }, 600);
      }
    }
    if (flash && navigator.vibrate) {
      try { navigator.vibrate(40); } catch (_) {}
    }
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(text);
    }
  }

  function startVoiceInput(targetSelector) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      announce("Voice input unavailable in this browser", true);
      return false;
    }
    var rec = new SR();
    var field = document.querySelector(targetSelector || "#c7SearchInput, #c7LyricsInput, textarea, input[type='search'], input[type='text']");
    rec.lang = (field && field.getAttribute("lang")) || navigator.language || "en-GH";
    rec.interimResults = true;
    rec.onstart = function () { announce("Listening for voice input...", true); };
    rec.onresult = function (ev) {
      var transcript = "";
      for (var i = 0; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript;
      }
      if (field) {
        field.value = transcript.trim();
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
      announce("Caption: " + transcript.trim(), false);
    };
    rec.onerror = function (ev) {
      announce("Voice error: " + (ev && ev.error ? ev.error : "stopped"), true);
    };
    rec.start();
    return true;
  }

  function readAloud(textOrSelector) {
    var text = String(textOrSelector || "").trim();
    if (!text || text.charAt(0) === "#" || text.charAt(0) === ".") {
      var sels = text ? [text] : ["#searchRes", "#zmlU10SearchResultBox", "#c7SearchResults", "#c7LiveNewsList", "#c7LyricsInput", "main"];
      text = "";
      for (var si = 0; si < sels.length; si++) {
        var el = document.querySelector(sels[si]);
        var cand = el ? String(el.value || el.innerText || "").trim() : "";
        if (cand) { text = cand; break; }
      }
    }
    if (!text) {
      announce("Nothing to read aloud yet", true);
      return false;
    }
    var clipped = text.slice(0, Math.round(1600 * engineK()));
    announce("Reading: " + clipped.slice(0, 140), true);
    if (!("speechSynthesis" in window)) return false;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(clipped);
    u.rate = Math.max(0.6, Math.min(1.8, Number((1.0 * engineK()).toFixed(2))));
    window.speechSynthesis.speak(u);
    return true;
  }

  function stopReading() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    announce("Reading stopped", false);
  }

  function toggleHighContrast() {
    var on = document.body.getAttribute("data-c7-hc") !== "1";
    document.body.setAttribute("data-c7-hc", on ? "1" : "0");
    document.body.style.background = on ? "#000000" : "#ffffff";
    document.body.style.color = on ? "#ffff00" : "#0f172a";
    document.querySelectorAll(".c7-card, .c7-btn, .c7-res, #c7SearchInput").forEach(function (el) {
      el.style.background = on ? "#000000" : "";
      el.style.color = on ? "#ffff00" : "";
      el.style.borderColor = on ? "#ffff00" : "";
    });
    announce(on ? "Blind high-contrast mode ON" : "Blind high-contrast mode OFF", true);
    return on;
  }

  async function fetchLiveNews(topic) {
    var rawTopic = String(topic || "Ghana world news").trim();
    var q = rawTopic.replace(/^(?:what|who|where|when|why|how)\s+(?:is|are|was|were|do|does|did)\s+(?:a|an|the\s+)?/i, "").replace(/^define\s+/i, "").replace(/[?.!]+$/, "").trim() || rawTopic;
    var limit = Math.max(1, Math.min(10, Math.round(6 * engineK())));
    var outBox = document.getElementById("c7LiveNewsList");
    announce("Fetching news updates for: " + q, false);
    try {
      var url = "https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=" +
        limit + "&srsearch=" + encodeURIComponent(q);
      var res = await fetch(url);
      var data = await res.json();
      var rows = (data && data.query && data.query.search) ? data.query.search : [];
      if (outBox) {
        outBox.innerHTML = "";
        rows.forEach(function (item) {
          var a = document.createElement("a");
          a.className = "c7-res";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.href = "https://en.wikipedia.org/?curid=" + item.pageid;
          var title = document.createElement("div");
          title.className = "c7-res-title";
          title.textContent = item.title;
          var meta = document.createElement("div");
          meta.className = "c7-muted";
          meta.textContent = "Updated " + String(item.timestamp || isoNow());
          a.appendChild(title);
          a.appendChild(meta);
          outBox.appendChild(a);
        });
      }
      announce("Loaded " + rows.length + " live update(s) for " + q, true);
      return rows;
    } catch (err) {
      announce("Offline or news fetch failed: " + (err && err.message ? err.message : err), true);
      return [];
    }
  }

  window.c7AccessNews = Object.freeze({
    startVoiceInput: startVoiceInput,
    readAloud: readAloud,
    stopReading: stopReading,
    toggleHighContrast: toggleHighContrast,
    fetchLiveNews: fetchLiveNews,
    announce: announce
  });

  function mount() {
    if (!document.body || document.getElementById("c7AccessNewsPanel")) return;

    var sr = document.createElement("div");
    sr.id = "c7SrAnnouncer";
    sr.setAttribute("role", "alert");
    sr.setAttribute("aria-live", "assertive");
    sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;";
    document.body.appendChild(sr);

    var panel = document.createElement("section");
    panel.id = "c7AccessNewsPanel";
    panel.className = "c7-card";
    panel.setAttribute("aria-label", "Voice, Reading, Deaf, Blind, and Live News Controls");

    var grid = document.createElement("div");
    grid.style.cssText = "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;";

    function mkBtn(label, aria, onClick) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "c7-btn";
      b.textContent = label;
      b.setAttribute("aria-label", aria);
      b.addEventListener("click", onClick);
      return b;
    }

    grid.appendChild(mkBtn("Voice In", "Start voice dictation (Alt+V)", function () { startVoiceInput(); }));
    grid.appendChild(mkBtn("Read Page", "Read results aloud (Alt+R)", function () { readAloud(); }));
    grid.appendChild(mkBtn("Stop Read", "Stop read aloud", stopReading));
    grid.appendChild(mkBtn("Captions", "Test deaf caption banner and alert flash", function () { announce("Live captions and visual/vibration alerts active", true); }));
    grid.appendChild(mkBtn("Blind HC", "Toggle high-contrast screen-reader mode", toggleHighContrast));
    grid.appendChild(mkBtn("Live News", "Fetch latest news updates (Alt+N)", function () {
      var qEl = document.getElementById("c7SearchInput");
      fetchLiveNews(qEl && qEl.value.trim() ? qEl.value.trim() : "Ghana world news");
    }));

    var cap = document.createElement("div");
    cap.id = "c7LiveCaptionBox";
    cap.setAttribute("role", "status");
    cap.setAttribute("aria-live", "polite");
    cap.style.cssText = "padding:8px;border:2px solid #0284c7;border-radius:8px;font-size:14px;font-weight:600;min-height:40px;";
    cap.textContent = "Live captions ready (Alt+V Voice, Alt+R Read, Alt+N News)";

    var newsList = document.createElement("div");
    newsList.id = "c7LiveNewsList";
    newsList.style.cssText = "display:grid;gap:6px;";

    panel.appendChild(grid);
    panel.appendChild(cap);
    panel.appendChild(newsList);
    document.body.appendChild(panel);

    document.addEventListener("keydown", function (ev) {
      if (!ev.altKey) return;
      var k = String(ev.key || "").toLowerCase();
      if (k === "v") { ev.preventDefault(); startVoiceInput(); }
      else if (k === "r") { ev.preventDefault(); readAloud(); }
      else if (k === "n") { ev.preventDefault(); fetchLiveNews("Ghana world news"); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
