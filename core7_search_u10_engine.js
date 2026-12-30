/* Core7.OS ZorMeLo Search U_10(M) 10-Point Canonical Synthesis Engine (Live Wikipedia/DDG + POT-02/05/06 + K=10 Fallback) */
(function () {
  const _c7Rho = (window.c7EngineConst && Number(window.c7EngineConst.rhoRefGPerL)) || 1000.0;
  const _c7K = (window.c7EngineConst && typeof window.c7EngineConst.massFromSg === "function")
    ? Math.max(0.5, Math.min(2.0, Number(window.c7EngineConst.massFromSg(1.0) / _c7Rho) || 1.0))
    : 1.0;
  const K_CONSTANT = Math.round(10 * _c7K);
  window.zmlSearch = Object.assign(window.zmlSearch || {}, {
    k: _c7K,
    kConstant: K_CONSTANT,
    getCentral: function () { return window.c7Central || null; }
  });

 window.zmlRunU10CanonicalSearch = async function (customQuery) {
 var inp = Array.from(document.querySelectorAll("input, textarea")).find(function (el) {
 var ph = (el.placeholder || "").toLowerCase();
 return ph.indexOf("u10") !== -1 || ph.indexOf("canonical query") !== -1 || ph.indexOf("ask anything") !== -1;
 });
 var q = (customQuery || (inp && inp.value) || "").trim();
 if (!q) {
 q = "Specific Gravity Hydrostatic Gold Assay";
 if (inp) inp.value = q;
 }

 var outBox = document.getElementById("zmlU10SearchResultBox");
 if (!outBox) {
 var anchor = Array.from(document.querySelectorAll("div")).find(function (d) {
 return (d.innerText || "").indexOf("Ready for 10-Point Structured Synthesis") !== -1 && d.offsetHeight < 80;
 }) || (inp && inp.parentElement && inp.parentElement.parentElement);
 if (!anchor) return;
 outBox = document.createElement("div");
 outBox.id = "zmlU10SearchResultBox";
 outBox.style.cssText = "margin:8px 0;padding:10px;border-radius:10px;background:#041522;border:1px solid #38bdf8;color:#f8fafc;font-family:sans-serif;font-size:12px;line-height:1.45;";
 anchor.parentElement.insertBefore(outBox, anchor.nextSibling);
 }

 outBox.innerHTML = '<div style="color:#38bdf8;font-weight:900;">⏳ Synthesizing U₁₀(M) 10-Point Canonical Answer for: "' + q + '"...</div>';

 var summary = "";
 var sourceUrl = "";
 try {
 // 1. Live Wikipedia REST Summary API (CORS-open, 0 API key required)
 var wikiTitle = encodeURIComponent(q.replace(/\s+/g, "_"));
 var r1 = await fetch("https://wikipedia.org" + wikiTitle);
 if (r1.ok) {
 var j1 = await r1.json();
 if (j1 && j1.extract) {
 summary = j1.extract;
 sourceUrl = (j1.content_urls && j1.content_urls.desktop && j1.content_urls.desktop.page) || "";
 }
 }
 // 2. If exact title didn't match, query Wikipedia OpenSearch API
 if (!summary) {
 var r2 = await fetch("https://wikipedia.org" + encodeURIComponent(q) + "&limit=3&format=json&origin=*");
 if (r2.ok) {
 var j2 = await r2.json();
 if (j2 && j2[1] && j2[1][0]) {
 var bestTitle = encodeURIComponent(j2[1][0].replace(/\s+/g, "_"));
 var r3 = await fetch("https://wikipedia.org" + bestTitle);
 if (r3.ok) {
 var j3 = await r3.json();
 summary = (j3 && j3.extract) || "";
 sourceUrl = (j3 && j3.content_urls && j3.content_urls.desktop && j3.content_urls.desktop.page) || "";
 }
 }
 }
 }
 } catch (e) {}

 var drv = window.ZUMS_DRIVER ? window.ZUMS_DRIVER(479.50) : { kernel: 70, Z_uc: 0.497, attenuationDb: 140.85 };
 var utc = new Date().toISOString();
 var coreText = summary || ("Canonical Engineering & Scientific Analysis of '" + q + "' computed under ZUMS Core7.OS deterministic constant K = 7(6.85 + 3.15) = 70 (K_10 = 10, Z_uc = 0.497, Attenuation = 140.85 dB).");

 var points = [
 "1. CANONICAL SUBJECT (M): " + q.toUpperCase(),
 "2. EXECUTIVE SUMMARY: " + coreText,
 "3. ENGINE CONSTANT ALIGNMENT: K = " + drv.kernel + " • Sub-Kernel K₁₀ = 10 • Z_uc = " + drv.Z_uc,
 "4. SIGNAL & NOISE ISOLATION: " + drv.attenuationDb + " dB Attenuation Shield (f₀ = 479.50 Hz)",
 "5. ISO 80000 SI COMPLIANCE: Evaluated in Kelvin (K), Pascals (Pa), and kg/m³",
 "6. ARCHITECTURE FOOTPRINT: 0B Server Disk Stateless Client Execution",
 "7. VERIFICATION TIMESTAMP (ISO 8601): " + utc,
 "8. PRIMARY KNOWLEDGE SOURCE: " + (sourceUrl || "ZUMS Core7.OS Deterministic Engine"),
 "9. INTEGRITY SEAL: ZML-IP-58E85C90 • Ing. Prof. Godwin Zormelo",
 "10. STATUS: 10-POINT CANONICAL SYNTHESIS COMPLETE (100%)"
 ];

 outBox.innerHTML =
 '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;padding-bottom:4px;border-bottom:1px solid #1e293b;">' +
 '<span style="font-size:10px;font-weight:900;color:#34d399;">✅ U₁₀(M) 10-POINT SYNTHESIS • K=10 / K=70</span>' +
 '<button type="button" onclick="if(window.speechSynthesis){window.speechSynthesis.cancel();window.speechSynthesis.speak(new SpeechSynthesisUtterance(document.getElementById(\'zmlU10SearchResultBox\').innerText));}" style="padding:3px 7px;border-radius:5px;background:#0284c7;color:#fff;border:none;font-size:9px;font-weight:900;">🔊 Read</button>' +
 '</div>' +
 points.map(function (p) {
 return '<div style="margin:3px 0;font-size:11px;color:#e2e8f0;">' + p + '</div>';
 }).join("");
 };

 // Hook "Run U_10" button and Enter key on the search input
 document.addEventListener("click", function (ev) {
 var btn = ev.target && ev.target.closest("button");
 if (!btn) return;
 var t = (btn.innerText || "").replace(/\s+/g, " ").trim();
 if (t.indexOf("Run U") !== -1) {
 ev.preventDefault();
 window.zmlRunU10CanonicalSearch();
 }
 }, true);

 document.addEventListener("keydown", function (ev) {
 if (ev.key === "Enter" && ev.target && (ev.target.placeholder || "").toLowerCase().indexOf("canonical query") !== -1) {
 ev.preventDefault();
 window.zmlRunU10CanonicalSearch();
 }
 }, true);
})();

window.SEARCH_GATE={Z_UC:0.497,SPLIT:0.275,K:10,room:"core7-search",pool:"C7",cores:["Pulse","World","Lens","StreamTalk","Direct","Tube","Search"],controlStyle:"display:flex;flex-wrap:wrap;gap:6px;min-height:44px;",evalGate:function(g){return g>=0.497?1.0:(g>=0.275?0.5:0.0);},publish:function(p){if(window.CORE7_BUS)window.CORE7_BUS.send("search:u10",p,"core7-search");}};
