(function () {
  function getBox() {
    return Array.from(document.querySelectorAll("#activeScreen div")).find(d => d.textContent && (d.textContent.includes("D1 (") || d.textContent.includes("Ready for 10-Point"))) || document.getElementById("u10OutputBox");
  }
  window.ZAI_ACTIVE_DOMAIN = "All Domains";
  window.zmlSetUaiDomain = function (dom) {
    window.ZAI_ACTIVE_DOMAIN = dom || "All Domains";
    document.querySelectorAll(".zml-dom-pill").forEach(btn => {
      const active = btn.getAttribute("data-dom") === window.ZAI_ACTIVE_DOMAIN;
      btn.style.background = active ? "#eab308" : "#0f172a";
      btn.style.color = active ? "#0f172a" : "#38bdf8";
      btn.style.borderColor = active ? "#fbbf24" : "#334155";
    });
  };
  window.u10SendToSoftwords = function () {
    const inp = document.querySelector("#activeScreen input, #zmlSearchQueryIn");
    const q = (inp && inp.value ? inp.value : "U10 Canonical Synthesis").trim();
    const b = getBox();
    const body = b ? b.innerText : "10-Point Canonical Synthesis (D1 ... D10)";
    if (typeof window.openScreen === "function") window.openScreen("softwords");
    setTimeout(() => {
      if (typeof window.swUpdateDoc === "function") {
        window.swUpdateDoc(`U10 Report: ${q} [${window.ZAI_ACTIVE_DOMAIN}]`, body);
        if (typeof window.renderSoftwordsConsole === "function") window.renderSoftwordsConsole();
      }
    }, 120);
  };
  window.u10Export = function (fmt) {
    const inp = document.querySelector("#activeScreen input, #zmlSearchQueryIn");
    const q = (inp && inp.value ? inp.value : "ZorMeLo_U10").trim();
    const b = getBox();
    const body = b ? b.innerText : "10-Point Canonical Synthesis (D1 ... D10)";
    const f = String(fmt || "html").toLowerCase();
    const ext = f.includes("json") ? "json" : (f.includes("word") || f.includes("doc") ? "doc" : "html");
    const out = ext === "json"
      ? JSON.stringify({ query: q, domain: window.ZAI_ACTIVE_DOMAIN, origin: "Accra, Ghana", invariant: "7(6.85+3.15)=70", iso8601: new Date().toISOString(), synthesis: body }, null, 2)
      : "<!doctype html><html><head><meta charset='utf-8'><title>" + q + "</title></head><body style='font-family:system-ui,sans-serif;padding:24px;'><h2>" + q + "</h2><pre style='white-space:pre-wrap;font-family:inherit;'>" + body + "</pre><hr><small>ZorMeLo.7OS • Accra, Ghana • 0B Server Disk</small></body></html>";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/plain;charset=utf-8" }));
    a.download = "ZorMeLo_U10_" + Date.now() + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
  };
  window.u10Voice = function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Voice input not supported in this browser."); return; }
    const r = new SR(); r.lang = "en-GH";
    r.onresult = e => {
      const inp = document.querySelector("#activeScreen input, #zmlSearchQueryIn");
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
    const inp = document.querySelector("#activeScreen input, #zmlSearchQueryIn");
    if (inp) inp.value = "";
    const b = getBox();
    if (b) b.textContent = "Ready for 10-Point Canonical Synthesis (D₁ ... D₁₀).";
  };
  setInterval(function () {
    const scr = document.getElementById("activeScreen");
    if (!scr || !scr.textContent.includes("ZorMeLo Search")) return;
    if (!document.getElementById("zmlUaiDomainBar")) {
      const inp = scr.querySelector("input");
      if (inp && inp.parentElement) {
        const doms = ["All Domains", "All Sciences", "Agriculture", "Health", "Energy", "Space", "Law & Security", "Music & Art", "Business & Trade"];
        const bar = document.createElement("div");
        bar.id = "zmlUaiDomainBar";
        bar.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;";
        bar.innerHTML = doms.map(d => `<button type="button" class="zml-dom-pill" data-dom="${d}" onclick="window.zmlSetUaiDomain('${d}')" style="background:${d==='All Domains'?'#eab308':'#0f172a'};color:${d==='All Domains'?'#0f172a':'#38bdf8'};border:1px solid ${d==='All Domains'?'#fbbf24':'#334155'};border-radius:999px;padding:3px 8px;font-size:9.5px;font-weight:800;">${d}</button>`).join("");
        inp.parentElement.parentElement.insertBefore(bar, inp.parentElement);
      }
    }
    if (!document.getElementById("zmlSendSwBtn")) {
      const jsonBtn = Array.from(scr.querySelectorAll("button")).find(b => b.textContent && b.textContent.includes("JSON"));
      if (jsonBtn && jsonBtn.parentElement) {
        const swBtn = document.createElement("button");
        swBtn.id = "zmlSendSwBtn";
        swBtn.type = "button";
        swBtn.onclick = window.u10SendToSoftwords;
        swBtn.style.cssText = "grid-column:1/-1;margin-top:4px;background:#1e1b4b;color:#e9d5ff;border:1px solid #a855f7;border-radius:8px;padding:7px;font-size:11px;font-weight:800;";
        swBtn.textContent = "📄 Send K=10 Synthesis to ZorMeLoSoftwords Pro";
        jsonBtn.parentElement.appendChild(swBtn);
      }
    }
  }, 500);
})();
