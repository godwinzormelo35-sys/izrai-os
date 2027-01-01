/* c7HideKbOnEnterAndResult */
/* c7AutoCollapseKbOnSearch */
(function () {
  if (window.c7MathKeyboard) return;

  var ROWS = [
    ["7", "8", "9", "/", "(", ")", "^"],
    ["4", "5", "6", "*", "x", "pi", "e"],
    ["1", "2", "3", "-", "sqrt(", "sin(", "cos("],
    ["0", ".", ",", "+", "tan(", "log(", "exp("],
    ["sinh(", "cosh(", "tanh(", "factorial(", "nCr(", "nPr(", "gamma("],
    ["deriv(", "simpson(", "mean(", "std(", "DEL", "CLR", "="]
  ];

  var lastTarget = null;
  document.addEventListener("focusin", function (ev) {
    var el = ev.target;
    if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
      lastTarget = el;
    }
  }, true);

  function getTarget() {
    return lastTarget || document.getElementById("c7SearchInput");
  }

  function insertToken(tok) {
    var el = getTarget();
    if (!el) return;
    var val = String(el.value || "");
    var start = typeof el.selectionStart === "number" ? el.selectionStart : val.length;
    var end = typeof el.selectionEnd === "number" ? el.selectionEnd : val.length;

    if (tok === "DEL") {
      if (start !== end) {
        el.value = val.slice(0, start) + val.slice(end);
        if (el.setSelectionRange) el.setSelectionRange(start, start);
      } else if (start > 0) {
        el.value = val.slice(0, start - 1) + val.slice(end);
        if (el.setSelectionRange) el.setSelectionRange(start - 1, start - 1);
      }
      return;
    }

    if (tok === "CLR") {
      el.value = "";
      if (el.setSelectionRange) el.setSelectionRange(0, 0);
      return;
    }

    el.value = val.slice(0, start) + tok + val.slice(end);
    var nextPos = start + tok.length;
    if (el.setSelectionRange) el.setSelectionRange(nextPos, nextPos);
    if (el.focus) el.focus();
  }


  function buildSvgGraph(rawExpr, xMin, xMax) {
    var expr = String(rawExpr || "")
      .trim()
      .replace(/^y\s*=\s*/i, "")
      .replace(/\^/g, "**")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/√\(/g, "sqrt(")
      .replace(/π/g, "pi")
      .replace(/(\d)\s*([xX(])/g, "$1*$2")
      .replace(/([xX)])\s*(\d|\()/g, "$1*$2")
      .replace(/\bX\b/g, "x");
    if (!expr || !/[x]/.test(expr) || !/^[0-9a-zA-Z_+\-*/().,\s]+$/.test(expr)) {
      return "";
    }
    var suite = window.c7MathSuite || {};
    var scope = {
      pi: Math.PI, e: Math.E, abs: Math.abs, sqrt: Math.sqrt,
      sin: Math.sin, cos: Math.cos, tan: Math.tan,
      asin: Math.asin, acos: Math.acos, atan: Math.atan,
      log: Math.log, exp: Math.exp,
      sinh: suite.sinh || Math.sinh,
      cosh: suite.cosh || Math.cosh,
      tanh: suite.tanh || Math.tanh
    };
    var names = Object.keys(scope).concat(["x"]);
    var baseVals = Object.keys(scope).map(function (key) { return scope[key]; });
    var fn;
    try {
      fn = Function.apply(null, names.concat(["return (" + expr + ");"]));
    } catch (_) {
      return "";
    }

    var lo = typeof xMin === "number" ? xMin : -10;
    var hi = typeof xMax === "number" ? xMax : 10;
    var steps = 160;
    var pts = [];
    var yMin = Infinity;
    var yMax = -Infinity;
    for (var i = 0; i <= steps; i++) {
      var x = lo + ((hi - lo) * i) / steps;
      var y;
      try {
        y = Number(fn.apply(null, baseVals.concat([x])));
      } catch (_) {
        y = NaN;
      }
      if (isFinite(y) && Math.abs(y) < 1e4) {
        pts.push([x, y]);
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      } else {
        pts.push(null);
      }
    }
    if (!isFinite(yMin) || !isFinite(yMax)) return "";
    if (Math.abs(yMax - yMin) < 1e-6) {
      yMin -= 1;
      yMax += 1;
    }

    var W = 320, H = 190, P = 18;
    var sx = function (x) { return P + ((x - lo) / (hi - lo)) * (W - 2 * P); };
    var sy = function (y) { return H - P - ((y - yMin) / (yMax - yMin)) * (H - 2 * P); };
    var d = "";
    var open = false;
    pts.forEach(function (pt) {
      if (!pt) { open = false; return; }
      d += (open ? "L" : "M") + sx(pt[0]).toFixed(1) + "," + sy(pt[1]).toFixed(1) + " ";
      open = true;
    });
    var xAxisY = (yMin <= 0 && yMax >= 0) ? sy(0).toFixed(1) : (H - P);
    var yAxisX = (lo <= 0 && hi >= 0) ? sx(0).toFixed(1) : P;

    return '<svg xmlns="http://w3.org" viewBox="0 0 ' + W + ' ' + H + '" ' +
      'style="display:block;width:100%;max-width:360px;height:auto;background:#fff;border:1px solid #cbd5e1;border-radius:8px;margin-top:8px;">' +
      '<line x1="' + P + '" y1="' + xAxisY + '" x2="' + (W - P) + '" y2="' + xAxisY + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<line x1="' + yAxisX + '" y1="' + P + '" x2="' + yAxisX + '" y2="' + (H - P) + '" stroke="#94a3b8" stroke-width="1"/>' +
      '<path d="' + d.trim() + '" fill="none" stroke="#0369a1" stroke-width="2.2"/></svg>';
  }


  function getEngineSuite() {
    var central = window.c7Central || {};
    return window.c7MathSuite || central.mathSuite || window.c7SciCalc || central.sciCalc || {};
  }

  function evaluateViaEngine(rawExpr) {
    var expr = String(rawExpr || "")
      .trim()
      .replace(/^y\s*=\s*/i, "")
      .replace(/[?=]+$/g, "")
      .replace(/\^/g, "**")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/√\(/g, "sqrt(")
      .replace(/π/g, "pi")
      .replace(/(\d)\s*([xX(])/g, "$1*$2")
      .replace(/([xX)])\s*(\d|\()/g, "$1*$2");
    if (!expr || !/^[0-9a-zA-Z_+\-*/().,\s]+$/.test(expr)) return null;
    var s = getEngineSuite();
    var scope = {
      pi: Math.PI,
      e: Math.E,
      abs: Math.abs,
      sqrt: s.sqrt || Math.sqrt,
      sin: s.sin || Math.sin,
      cos: s.cos || Math.cos,
      tan: s.tan || Math.tan,
      asin: s.asin || Math.asin,
      acos: s.acos || Math.acos,
      atan: s.atan || Math.atan,
      log: s.log || Math.log,
      exp: s.exp || Math.exp,
      sinh: s.sinh || Math.sinh,
      cosh: s.cosh || Math.cosh,
      tanh: s.tanh || Math.tanh,
      factorial: s.factorial,
      nCr: s.nCr,
      nPr: s.nPr,
      gamma: s.gamma,
      deriv: s.deriv,
      simpson: s.simpson,
      rk4: s.rk4,
      newton: s.newton,
      mean: s.mean,
      std: s.std
    };
    try {
      var names = Object.keys(scope);
      var vals = names.map(function (key) { return scope[key]; });
      var out = Function.apply(null, names.concat(["return (" + expr + ");"])).apply(null, vals);
      if (typeof out === "bigint") return out.toString();
      if (typeof out === "number" && isFinite(out)) return String(Number(out.toPrecision(12)));
      return null;
    } catch (_) {
      return null;
    }
  }

  function triggerSearchRun() {
    var go = document.getElementById("c7SearchGoBtn");
    if (go && typeof go.click === "function") {
      go.click();
      return;
    }
    var buttons = document.querySelectorAll("button");
    for (var i = 0; i < buttons.length; i++) {
      if (String(buttons[i].textContent || "").trim() === "Search") {
        buttons[i].click();
        return;
      }
    }
  }

  function placeNearSearch(wrap) {
    var goBtn = document.getElementById("c7SearchGoBtn");
    var grid = goBtn && goBtn.parentNode ? goBtn.parentNode : null;
    var card = grid && grid.parentNode ? grid.parentNode : null;
    var toggle = wrap.querySelector("#c7MathKbToggle");
    var voice = wrap.querySelector("#c7MathVoiceBtn");
    var panel = wrap.querySelector("#c7MathKbPanel");

    if (grid && card && toggle) {
      toggle.style.marginLeft = "0";
      grid.appendChild(toggle);
      if (voice) {
        voice.style.marginLeft = "0";
        grid.appendChild(voice);
      }
      if (panel) {
        panel.style.display = "none";
        panel.style.width = "100%";
        panel.style.boxSizing = "border-box";
        card.appendChild(panel);
      }
      return;
    }
    document.body.appendChild(wrap);
  }


  function readEngineAttenuation() {
    var src = window.c7EngineConst || (window.c7Central && window.c7Central.engineConst);
    var raw = NaN;
    if (typeof src === "number") {
      raw = src;
    } else if (src && typeof src === "object") {
      raw = Number(
        src.audioAttenuation !== undefined ? src.audioAttenuation :
        src.attenuation !== undefined ? src.attenuation :
        src.gain !== undefined ? src.gain :
        src.k !== undefined ? src.k :
        src.value
      );
    }
    if (!isFinite(raw) || raw <= 0) return 1;
    return Math.min(2, Math.max(0.05, raw));
  }

  function spokenToMath(transcript) {
    var words = {
      zero: "0", one: "1", two: "2", three: "3", four: "4",
      five: "5", six: "6", seven: "7", eight: "8", nine: "9"
    };
    return String(transcript || "")
      .toLowerCase()
      .replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine)\b/g, function (w) { return words[w]; })
      .replace(/\bsquare root of\s+([a-z0-9.]+)/g, "sqrt($1)")
      .replace(/\bsine of\s+([a-z0-9.]+)/g, "sin($1)")
      .replace(/\bcosine of\s+([a-z0-9.]+)/g, "cos($1)")
      .replace(/\btangent of\s+([a-z0-9.]+)/g, "tan($1)")
      .replace(/\blog of\s+([a-z0-9.]+)/g, "log($1)")
      .replace(/\b([a-z0-9.)]+)\s+squared\b/g, "($1)^2")
      .replace(/\b([a-z0-9.)]+)\s+cubed\b/g, "($1)^3")
      .replace(/\bto the power of\b|\braised to\b|\bpower\b/g, "^")
      .replace(/\bmultiplied by\b|\btimes\b/g, "*")
      .replace(/\bdivided by\b|\bover\b/g, "/")
      .replace(/\bplus\b|\badd\b/g, "+")
      .replace(/\bminus\b|\bsubtract\b/g, "-")
      .replace(/\bequals\b|\bequal to\b/g, "=")
      .replace(/\bopen bracket\b|\bopen parenthesis\b/g, "(")
      .replace(/\bclose bracket\b|\bclose parenthesis\b/g, ")")
      .replace(/\bpi\b/g, "pi")
      .replace(/\bex\b/g, "x")
      .replace(/\s+/g, " ")
      .trim();
  }

  function startAttenuatedVoice(statusBtn) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (statusBtn) statusBtn.textContent = "Voice N/A";
      return;
    }
    var att = readEngineAttenuation();
    var gateThreshold = Math.min(0.25, Math.max(0.005, 0.015 / att));
    var audioCtx = null;
    var streamRef = null;
    var peakRms = 0;

    function stopAudio() {
      try {
        if (streamRef) streamRef.getTracks().forEach(function (t) { t.stop(); });
        if (audioCtx && audioCtx.close) audioCtx.close();
      } catch (_) {}
      streamRef = null;
      audioCtx = null;
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        streamRef = stream;
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
        var srcNode = audioCtx.createMediaStreamSource(stream);
        var gainNode = audioCtx.createGain();
        gainNode.gain.value = att;
        var analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        srcNode.connect(gainNode);
        gainNode.connect(analyser);
        var buf = new Float32Array(analyser.fftSize);
        var timer = setInterval(function () {
          if (!audioCtx) { clearInterval(timer); return; }
          analyser.getFloatTimeDomainData(buf);
          var sum = 0;
          for (var i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          var rms = Math.sqrt(sum / buf.length);
          if (rms > peakRms) peakRms = rms;
        }, 60);
      }).catch(function () {});
    }

    var rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    if (statusBtn) statusBtn.textContent = "Listening...";

    rec.onresult = function (ev) {
      stopAudio();
      if (statusBtn) statusBtn.textContent = "Voice Math";
      if (streamRef && peakRms > 0 && peakRms < gateThreshold) return;
      var spoken = ev && ev.results && ev.results[0] && ev.results[0][0]
        ? ev.results[0][0].transcript
        : "";
      var converted = spokenToMath(spoken);
      var el = getTarget();
      if (el && converted) {
        el.value = converted;
        triggerSearchRun();
      }
    };
    rec.onerror = function () {
      stopAudio();
      if (statusBtn) statusBtn.textContent = "Voice Math";
    };
    rec.onend = function () {
      stopAudio();
      if (statusBtn) statusBtn.textContent = "Voice Math";
    };
    try {
      rec.start();
    } catch (_) {
      stopAudio();
      if (statusBtn) statusBtn.textContent = "Voice Math";
    }
  }

  function mount() {
    if (!document.body || document.getElementById("c7MathKbWrap")) return;

    var wrap = document.createElement("div");
    wrap.id = "c7MathKbWrap";
    wrap.style.cssText = "margin:8px 0;";

    var toggle = document.createElement("button");
    toggle.id = "c7MathKbToggle";
    toggle.type = "button";
    toggle.className = "c7-btn";
    toggle.textContent = "Math Keys";

    var panel = document.createElement("div");
    panel.id = "c7MathKbPanel";
    panel.style.cssText = "display:none;margin-top:8px;padding:8px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;";

    ROWS.forEach(function (row) {
      var line = document.createElement("div");
      line.style.cssText = "display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-bottom:4px;";
      row.forEach(function (tok) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = tok;
        b.style.cssText = "padding:8px 1px;font-size:10px;white-space:nowrap;overflow:hidden;border:1px solid #94a3b8;border-radius:6px;background:#fff;color:#0f172a;";
        b.addEventListener("click", function () {
          if (tok === "=") {
            panel.style.display = "none";
            triggerSearchRun();
            return;
          }
          insertToken(tok);
        });
        line.appendChild(b);
      });
      panel.appendChild(line);
    });

    toggle.addEventListener("click", function () {
      panel.style.display = (panel.style.display === "block") ? "none" : "block";
    });

    var voiceBtn = document.createElement("button");
    voiceBtn.id = "c7MathVoiceBtn";
    voiceBtn.type = "button";
    voiceBtn.className = "c7-btn";
    voiceBtn.style.marginLeft = "6px";
    voiceBtn.textContent = "Voice Math";
    voiceBtn.addEventListener("click", function () { startAttenuatedVoice(voiceBtn); });
    wrap.appendChild(toggle);
    wrap.appendChild(voiceBtn);
    wrap.appendChild(panel);
    placeNearSearch(wrap);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && ev.target && ev.target.id === "c7SearchInput") {
        panel.style.display = "none";
      }
    }, true);
    var resBox = document.getElementById("searchRes");
    if (resBox && typeof MutationObserver === "function") {
      new MutationObserver(function () {
        if ((resBox.children && resBox.children.length > 0) || String(resBox.textContent || "").trim()) {
          panel.style.display = "none";
        }
      }).observe(resBox, { childList: true, subtree: true, characterData: true });
    }

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (!btn) return;
      var label = String(btn.textContent || "").trim();
      if (btn.id === "c7SearchGoBtn" || label === "Search") {
        panel.style.display = "none";
      }
    }, true);

  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }

  window.c7MathKeyboard = Object.freeze({
    rows: ROWS,
    insertToken: insertToken,
    buildSvgGraph: buildSvgGraph,
    readEngineAttenuation: readEngineAttenuation,
    spokenToMath: spokenToMath,
    startAttenuatedVoice: startAttenuatedVoice,
    getEngineSuite: getEngineSuite,
    evaluateViaEngine: evaluateViaEngine,
    mount: mount
  });
  if (window.c7Central && typeof window.c7Central === "object") {
    window.c7Central.mathKeyboard = window.c7MathKeyboard;
  }
})();
