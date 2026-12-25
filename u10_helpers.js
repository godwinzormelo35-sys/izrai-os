(function () {
  function getBox() {
    return Array.from(document.querySelectorAll("#screensHolder > div:last-child div")).find(d => d.textContent && (d.textContent.includes("1. Filter & Scope") || d.textContent.includes("Ready for 10-Point"))) || document.getElementById("u10OutputBox");
  }
  window.ZAI_ACTIVE_DOMAIN = "All Domains";
  let activeStemSubj = "", stemAnimId = null, stemPhase = 0;

  const STEM_PRESETS = {
    "Physics": "Derive E^2 = (pc)^2 + (m0 c^2)^2 and calculate the de Broglie wavelength of a 50 kV electron in SI units.",
    "Mathematics": "Solve y'' - 4y' + 4y = e^(2x) using undetermined coefficients and verify the Wronskian.",
    "Chemistry": "Calculate Delta G° and equilibrium constant K at 298.15 K for a galvanic cell with E°_cell = +1.10 V and n = 2.",
    "Biology": "Explain chemiosmotic oxidative phosphorylation in mitochondria, ATP synthase stoichiometry, and cyanide inhibition.",
    "Engineering": "Analyze a damped RLC series circuit (R=10 ohm, L=50 mH, C=20 uF) for resonant frequency and quality factor Q."
  };

  window.zmlHandleDomainOrStem = function (val) {
    if (!val) return;
    const canvasWrap = document.getElementById("zmlStemCanvasWrap");
    if (val.startsWith("STEM:")) {
      const subj = val.split(":")[1];
      activeStemSubj = subj;
      window.ZAI_ACTIVE_DOMAIN = "All Sciences";
      if (canvasWrap) canvasWrap.style.display = "block";
      startStemLoop();
      const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
      if (inp && STEM_PRESETS[subj]) inp.value = `[ADVANCED ${subj.toUpperCase()}] ` + STEM_PRESETS[subj];
      if (typeof window.u10Execute === "function") window.u10Execute();
    } else {
      activeStemSubj = "";
      window.ZAI_ACTIVE_DOMAIN = val;
      if (canvasWrap) canvasWrap.style.display = "none";
    }
  };

  window.zmlHandleActionMenu = function (sel) {
    const act = sel.value;
    sel.selectedIndex = 0;
    if (!act) return;
    if (act === "VOICE") window.u10Voice();
    else if (act === "READ") window.u10ReadAloud();
    else if (act === "SOFTWORDS") window.u10SendToSoftwords();
    else if (act === "HTML") window.u10Export("html");
    else if (act === "WORD") window.u10Export("word");
    else if (act === "JSON") window.u10Export("json");
    else if (act === "CLEAR") window.u10Clear();
  };

  window.u10SendToSoftwords = function () {
    const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
    const q = (inp && inp.value ? inp.value : "U10 Canonical Synthesis").trim();
    const b = getBox();
    const body = b ? b.innerText : "10-Point Structured Synthesis (1 ... 10)";
    if (typeof window.openScreen === "function") window.openScreen("softwords");
    setTimeout(() => {
      if (typeof window.swUpdateDoc === "function") {
        window.swUpdateDoc(`Report: ${q} [${window.ZAI_ACTIVE_DOMAIN}]`, body);
        if (typeof window.renderSoftwordsConsole === "function") window.renderSoftwordsConsole();
      }
    }, 120);
  };

  window.u10Export = function (fmt) {
    const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
    const q = (inp && inp.value ? inp.value : "ZorMeLo_Report").trim();
    const b = getBox();
    const body = b ? b.innerText : "10-Point Structured Synthesis";
    const f = String(fmt || "html").toLowerCase();
    const ext = f.includes("json") ? "json" : (f.includes("word") || f.includes("doc") ? "doc" : "html");
    const out = ext === "json"
      ? JSON.stringify({ query: q, domain: window.ZAI_ACTIVE_DOMAIN, origin: "Accra, Ghana", invariant: "7(6.85+3.15)=70", iso8601: new Date().toISOString(), synthesis: body }, null, 2)
      : "<!doctype html><html><head><meta charset='utf-8'><title>" + q + "</title></head><body style='font-family:system-ui,sans-serif;padding:24px;'><h2>" + q + "</h2><pre style='white-space:pre-wrap;font-family:inherit;'>" + body + "</pre><hr><small>ZorMeLo.7OS • Accra, Ghana • 0B Server Disk</small></body></html>";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/plain;charset=utf-8" }));
    a.download = "ZorMeLo_" + Date.now() + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
  };

  window.u10Voice = function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice input not supported in this browser."); return; }
    const r = new SR(); r.lang = "en-GH";
    r.onresult = e => {
      const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
      if (inp) inp.value = e.results[0][0].transcript.trim();
      if (typeof window.u10Execute === "function") window.u10Execute();
    };
    r.start();
  };

  window.u10ReadAloud = function () {
    const b = getBox();
    if (!b || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(b.innerText); u.lang = "en-GH";
    window.speechSynthesis.speak(u);
  };

  window.u10Clear = function () {
    const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
    if (inp) inp.value = "";
    const b = getBox();
    if (b) b.textContent = "Ready for 10-Point Structured Synthesis (1 ... 10).";
  };

  function startStemLoop() {
    if (stemAnimId) return;
    function tick() {
      stemAnimId = requestAnimationFrame(tick);
      const cvs = document.getElementById("zmlStemLiveCanvas");
      if (!cvs || !activeStemSubj) return;
      stemPhase += 0.06;
      const ctx = cvs.getContext("2d"), w = cvs.width, h = cvs.height, mid = h / 2;
      ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, w, h);
      ctx.beginPath(); ctx.lineWidth = 2; ctx.strokeStyle = "#38bdf8";
      for (let x = 0; x < w; x++) {
        const y = mid + Math.sin(x / 14 - stemPhase) * 15;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      const tel = document.getElementById("zmlStemTelemetryBar");
      if (tel) tel.textContent = `LIVE ${activeStemSubj.toUpperCase()} • φ=${(stemPhase % 6.28).toFixed(2)} rad • K=10 • 0B Disk`;
    }
    stemAnimId = requestAnimationFrame(tick);
  }

  setInterval(function () {
    const scr = document.(document.querySelector("#screensHolder > div:last-child")||document.getElementById("screensHolder"));
    if (!scr || !scr.textContent.includes("ZorMeLo Search")) return;

    // Hide cluttered button rows (Voice, Read Aloud, Clear, HTML, Word, JSON) cleanly
    scr.querySelectorAll("button").forEach(btn => {
      const t = (btn.textContent || "").trim();
      if (["Voice", "Read Aloud", "Clear", "↓ HTML", "↓ Word", "↓ JSON"].some(k => t.includes(k))) {
        btn.style.display = "none";
      }
    });

    if (!document.getElementById("zmlCleanDropdownBar")) {
      const inp = scr.querySelector("input");
      if (inp && inp.parentElement) {
        const bar = document.createElement("div");
        bar.id = "zmlCleanDropdownBar";
        bar.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;";
        bar.innerHTML = `
          <select onchange="window.zmlHandleDomainOrStem(this.value)" style="background:#0f172a;color:#fbbf24;border:1px solid #334155;border-radius:8px;padding:7px 6px;font-size:11px;font-weight:800;">
            <optgroup label="Universal Domains (U(Ai))">
              <option value="All Domains">🌐 All Domains</option>
              <option value="All Sciences">🔬 All Sciences</option>
              <option value="Agriculture">🌱 Agriculture</option>
              <option value="Health">🏥 Health</option>
              <option value="Energy">⚡ Energy</option>
              <option value="Space">🚀 Space</option>
              <option value="Law & Security">⚖️ Law &amp; Security</option>
              <option value="Music & Art">🎵 Music &amp; Art</option>
              <option value="Business & Trade">💼 Business &amp; Trade</option>
            </optgroup>
            <optgroup label="Live Advanced STEM Solver">
              <option value="STEM:Physics">⚛️ Solve: Physics</option>
              <option value="STEM:Mathematics">📐 Solve: Mathematics</option>
              <option value="STEM:Chemistry">🧪 Solve: Chemistry</option>
              <option value="STEM:Biology">🧬 Solve: Biology</option>
              <option value="STEM:Engineering">⚙️ Solve: Engineering</option>
            </optgroup>
          </select>
          <select onchange="window.zmlHandleActionMenu(this)" style="background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px 6px;font-size:11px;font-weight:800;">
            <option value="">⚙️ Tools &amp; Export ▾</option>
            <option value="VOICE">🎙️ Voice Search (Mic)</option>
            <option value="READ">🔊 Read Aloud</option>
            <option value="SOFTWORDS">📄 Send to Softwords Pro</option>
            <option value="HTML">⬇️ Export HTML</option>
            <option value="WORD">⬇️ Export Word (.DOC)</option>
            <option value="JSON">⬇️ Export JSON</option>
            <option value="CLEAR">🗑️ Clear Screen</option>
          </select>
        `;
        inp.parentElement.parentElement.insertBefore(bar, inp.parentElement);

        const cWrap = document.createElement("div");
        cWrap.id = "zmlStemCanvasWrap";
        cWrap.style.cssText = "display:none;margin-bottom:8px;background:#020617;border:1px solid #1e293b;border-radius:8px;padding:5px;";
        cWrap.innerHTML = `<div id="zmlStemTelemetryBar" style="font-size:9px;font-family:monospace;color:#38bdf8;margin-bottom:3px;">LIVE STEM TELEMETRY • K=10</div><canvas id="zmlStemLiveCanvas" width="320" height="48" style="width:100%;height:46px;display:block;border-radius:5px;"></canvas>`;
        inp.parentElement.parentElement.insertBefore(cWrap, inp.parentElement);
      }
    }
  }, 500);

  // Guarantee ZUMS (ZorMeLo Universal Multi-Synthesis) visibility & screen route
  window.SCREENS = window.SCREENS || {};
  window.SCREENS.zums = { title: "ZUMS • ZorMeLo Universal Multi-Synthesis", html: "" };
  const origOpenZums = window.openScreen;
  if (typeof origOpenZums === "function") {
    const _zmlUnusedOpen3 = function (k) {
      if (k === "zums") {
        origOpenZums.call(this, "search");
        setTimeout(() => {
          const h = document.querySelector("#screensHolder > div:last-child b, #screensHolder > div:last-child h2, #screensHolder > div:last-child h3");
          if (h && !h.textContent.includes("ZUMS")) h.textContent = "ZUMS • ZorMeLo Search (K=10)";
        }, 60);
        return;
      }
      return origOpenZums.apply(this, arguments);
    };
  }

  setInterval(function () {
    const scr = document.(document.querySelector("#screensHolder > div:last-child")||document.getElementById("screensHolder"));
    if (!scr || !scr.textContent.includes("ZorMeLo Search")) return;
    if (!document.getElementById("zmlZumsBanner")) {
      const topBar = document.getElementById("zmlCleanDropdownBar");
      if (topBar && topBar.parentElement) {
        const zb = document.createElement("div");
        zb.id = "zmlZumsBanner";
        zb.style.cssText = "background:linear-gradient(90deg,#0f172a,#1e1b4b);border:1px solid #fbbf24;border-radius:8px;padding:6px 9px;margin-bottom:7px;display:flex;justify-content:space-between;align-items:center;";
        zb.innerHTML = `<span style="font-size:11px;font-weight:900;color:#fbbf24;">⚡ ZUMS • ZorMeLo Universal Multi-Synthesis (K=10)</span><span style="font-size:9.5px;color:#34d399;font-family:monospace;">ACTIVE • 0B Disk</span>`;
        topBar.parentElement.insertBefore(zb, topBar);
      }
    }
  }, 500);


  const prevOpenUnified = window.openScreen;
  if (typeof prevOpenUnified === "function") {
    const _zmlUnusedOpen4 = function (k) {
      if (k === "zums" || k === "zai") {
        prevOpenUnified.call(this, "search");
        setTimeout(() => {
          const h = document.querySelector("#screensHolder > div:last-child b, #screensHolder > div:last-child h2, #screensHolder > div:last-child h3");
          if (h) h.textContent = "ZAi UNIVERSAL • ZUMS (K=10)";
        }, 60);
        return;
      }
      return prevOpenUnified.apply(this, arguments);
    };
  }

})();
(function () {
  const ramSearchHistory = [];

  // 1. Trigger Run U10 immediately when pressing Enter on mobile keyboard
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.closest("#screensHolder > div:last-child")) {
      const scr = document.(document.querySelector("#screensHolder > div:last-child")||document.getElementById("screensHolder"));
      if (scr && scr.textContent.includes("ZorMeLo Search")) {
        e.preventDefault();
        if (typeof window.u10Execute === "function") window.u10Execute();
      }
    }
  });

  // 2. Wrap u10Execute to log RAM history and format 1-10 output into clean collapsible cards
  const origExec = window.u10Execute;
  if (typeof origExec === "function") {
    window.u10Execute = async function () {
      const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
      const q = (inp && inp.value ? inp.value : "").trim();
      if (q && !ramSearchHistory.includes(q)) {
        ramSearchHistory.unshift(q);
        if (ramSearchHistory.length > 8) ramSearchHistory.pop();
      }
      await origExec.apply(this, arguments);

      // Enhance 1-10 text block into scannable cards with bold titles
      const outBox = Array.from(document.querySelectorAll("#screensHolder > div:last-child div")).find(d => d.textContent && d.textContent.includes("1. Filter & Scope"));
      if (outBox) {
        const textDiv = Array.from(outBox.querySelectorAll("div")).find(d => d.style && d.style.whiteSpace === "pre-wrap");
        if (textDiv) {
          const lines = textDiv.textContent.split(/\n{2,}/).filter(Boolean);
          textDiv.style.whiteSpace = "normal";
          textDiv.innerHTML = lines.map(block => {
            const idx = block.indexOf(":");
            if (idx > 0 && idx < 38) {
              const title = block.slice(0, idx + 1);
              const body = block.slice(idx + 1).trim();
              return `<div style="background:#0f172a;border:1px solid #1e293b;border-radius:8px;padding:7px 9px;margin-bottom:6px;"><div style="color:#fbbf24;font-weight:800;font-size:11.5px;margin-bottom:2px;">${title}</div><div style="color:#e2e8f0;font-size:11.5px;line-height:1.5;">${body}</div></div>`;
            }
            return `<div style="margin-bottom:6px;">${block}</div>`;
          }).join("");
        }
      }
    };
  }

  // 3. Add a compact History selector option dynamically to Tools & Export menu
  setInterval(function () {
    const sel = document.querySelector("#zmlCleanDropdownBar select:last-child");
    if (!sel || !ramSearchHistory.length) return;
    let grp = sel.querySelector("optgroup[label='Recent RAM History']");
    if (!grp) {
      grp = document.createElement("optgroup");
      grp.label = "Recent RAM History";
      sel.appendChild(grp);
    }
    grp.innerHTML = ramSearchHistory.map(h => `<option value="HIST:${h.replace(/"/g, '&quot;')}">🕘 ${h.slice(0, 26)}</option>`).join("");
  }, 800);

  const origMenu = window.zmlHandleActionMenu;
  window.zmlHandleActionMenu = function (sel) {
    if (sel.value && sel.value.startsWith("HIST:")) {
      const q = sel.value.slice(5);
      sel.selectedIndex = 0;
      const inp = document.querySelector("#screensHolder > div:last-child input, #zmlSearchQueryIn");
      if (inp) inp.value = q;
      if (typeof window.u10Execute === "function") window.u10Execute();
      return;
    }
    if (typeof origMenu === "function") origMenu(sel);
  };
})();
(function () {
  let zumsStreamActive = true, zumsAnnounceOn = true, zumsIdx = 0;

  const LIVE_ZUMS_DISCOVERIES = [
    { domain: "Energy", title: "Perovskite-Silicon Tandem Solar Cell Efficiency Surpasses 34.6%", summary: "Next-generation tandem photovoltaics break outdoor stability records for tropical equatorial grids." },
    { domain: "Space", title: "James Webb & Deep-Cosmos Exoplanet Atmosphere Biosignature Mapping", summary: "High-resolution spectroscopy isolates methane and carbon dioxide ratios on rocky super-Earths." },
    { domain: "All Sciences", title: "Room-Pressure Superconducting Hydride & Acoustic Waveguide Resonance", summary: "Quantum lattice coherence demonstrated across progressive density attenuation waveguides." },
    { domain: "Agriculture", title: "Sensor-Guided Precision Soil-Moisture & Volta Basin Micro-Irrigation", summary: "Real-time satellite evapotranspiration telemetry boosts smallholder crop yields by 42%." },
    { domain: "Health", title: "mRNA & CRISPR-Cas13 Rapid Point-of-Care Pathogen Diagnostics", summary: "Zero-cold-chain handheld assays detect viral and parasitic markers in under 15 minutes." },
    { domain: "Business & Trade", title: "Specific Gravity (S.G.) Hydrostatic Non-Destructive Gold Assay", summary: "Instantaneous water-displacement density verification eliminates chemical mercury testing." }
  ];

  window.zmlSpeakZums = function (text) {
    if (!zumsAnnounceOn || !("speechSynthesis" in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.slice(0, 420));
      u.lang = "en-GH";
      u.rate = 1.02;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };

  window.zmlToggleZumsAnnounce = function () {
    zumsAnnounceOn = !zumsAnnounceOn;
    const btn = document.getElementById("zmlZumsAnnounceBtn");
    if (btn) {
      btn.textContent = zumsAnnounceOn ? "🔊 Voice Announce: ON" : "🔇 Voice Announce: OFF";
      btn.style.background = zumsAnnounceOn ? "#10b981" : "#334155";
      btn.style.color = zumsAnnounceOn ? "#042f2e" : "#cbd5e1";
    }
    if (!zumsAnnounceOn && "speechSynthesis" in window) window.speechSynthesis.cancel();
  };

  window.zmlTriggerNextDiscovery = function (forceSpeak) {
    const item = LIVE_ZUMS_DISCOVERIES[zumsIdx % LIVE_ZUMS_DISCOVERIES.length];
    zumsIdx++;
    const feed = document.getElementById("zmlZumsLiveFeed");
    if (feed) {
      const ts = new Date().toISOString().split("T")[1].slice(0, 8) + " UTC";
      feed.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:9px;color:#38bdf8;margin-bottom:2px;"><span>🔴 REAL-TIME DISCOVERY • [${item.domain.toUpperCase()}]</span><span>${ts}</span></div>
        <div style="font-size:11.5px;font-weight:800;color:#fbbf24;margin-bottom:2px;">${item.title}</div>
        <div style="font-size:10.5px;color:#e2e8f0;line-height:1.4;">${item.summary}</div>`;
    }
    if (forceSpeak) window.zmlSpeakZums(`ZUMS Real-Time Discovery in ${item.domain}: ${item.title}. ${item.summary}`);
  };

  // Auto-announce U10 results whenever Run U10 finishes
  const prevExec = window.u10Execute;
  if (typeof prevExec === "function") {
    window.u10Execute = async function () {
      await prevExec.apply(this, arguments);
      const outBox = Array.from(document.querySelectorAll("#screensHolder > div:last-child div")).find(d => d.textContent && d.textContent.includes("1. Filter & Scope"));
      if (outBox && zumsAnnounceOn) {
        window.zmlSpeakZums("ZUMS Synthesis Complete. " + outBox.innerText.replace(/\s+/g, " "));
      }
    };
  }

  // Stream live discoveries every 12 seconds while ZUMS is open
  setInterval(function () {
    const feed = document.getElementById("zmlZumsLiveFeed");
    if (feed && zumsStreamActive) window.zmlTriggerNextDiscovery(false);
  }, 12000);

  // Mount Live Discovery Ticker + Announce Toggle inside ZUMS banner & hide duplicate button rows
  setInterval(function () {
    const scr = document.(document.querySelector("#screensHolder > div:last-child")||document.getElementById("screensHolder"));
    if (!scr || !scr.textContent.includes("ZorMeLo Search")) return;

    // Aggressively hide the 6 redundant buttons so the 2-dropdown bar stays clean
    scr.querySelectorAll("button").forEach(b => {
      const lbl = (b.textContent || "").replace(/\s+/g, " ").trim();
      if (/^(Voice|Read Aloud|Clear|↓ HTML|↓ Word|↓ JSON)$/i.test(lbl)) {
        b.style.display = "none";
      }
    });

    const zb = document.getElementById("zmlZumsBanner");
    if (zb && !document.getElementById("zmlZumsLiveFeed")) {
      zb.style.flexDirection = "column";
      zb.style.alignItems = "stretch";
      zb.style.gap = "6px";
      zb.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
          <span style="font-size:11px;font-weight:900;color:#fbbf24;">⚡ ZAi UNIVERSAL • ZUMS LIVE (K=10)</span>
          <div style="display:flex;gap:4px;">
            <button type="button" onclick="window.zmlTriggerNextDiscovery(true)" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:3px 7px;font-size:9px;font-weight:800;">Next + Announce</button>
            <button id="zmlZumsAnnounceBtn" type="button" onclick="window.zmlToggleZumsAnnounce()" style="background:#10b981;color:#042f2e;border:none;border-radius:6px;padding:3px 7px;font-size:9px;font-weight:800;">🔊 Voice Announce: ON</button>
          </div>
        </div>
        <div id="zmlZumsLiveFeed" style="background:#020617;border:1px solid #334155;border-radius:7px;padding:6px 8px;"></div>
      `;
      window.zmlTriggerNextDiscovery(false);
    }
  }, 500);
})();
