(function () {
  if (window._c7RealSensorInstalled) return;
  window._c7RealSensorInstalled = true;
  window._c7RealOnline = typeof navigator !== "undefined" ? navigator.onLine !== false : true;
  var probing = false;

  function syncSearchStatusBadge() {
    var st = document.getElementById("c7SearchStatus");
    if (!st) return;
    var ok = typeof navigator !== "undefined" && navigator.onLine !== false && window._c7RealOnline !== false;
    st.textContent = ok ? "ZormeloSearch ready (ONLINE)" : "ZormeloSearch ready (OFFLINE)";
  }

  async function probeOnline() {
    if (probing) return window._c7RealOnline;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      window._c7RealOnline = false;
      syncSearchStatusBadge();
      return false;
    }
    if (typeof fetch !== "function" || (window.location && window.location.protocol === "file:")) {
      window._c7RealOnline = true;
      syncSearchStatusBadge();
      return true;
    }
    probing = true;
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
    var probeUrl = (window.location && window.location.pathname.indexOf("/screens/") !== -1 ? "../" : "./") + "manifest.json?ping=" + Date.now();
    try {
      await fetch(probeUrl, {
        method: "HEAD",
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined
      });
      window._c7RealOnline = true;
    } catch (_) {
      window._c7RealOnline = false;
    } finally {
      if (timer) clearTimeout(timer);
      probing = false;
      syncSearchStatusBadge();
    }
    return window._c7RealOnline;
  }

  window.addEventListener("online", function () { probeOnline(); });
  window.addEventListener("offline", function () {
    window._c7RealOnline = false;
    syncSearchStatusBadge();
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", probeOnline);
  } else {
    probeOnline();
  }
  setInterval(probeOnline, 30000);
})();

(function () {
 "use strict";
 var running = true;
 var cycles = 0;

 function zumc() {
 return window.ZUMC || window.ZUMS || window.zmlZumc || null;
 }

 function queryZumc(topic, payload) {
 var z = zumc();
 if (!z) return null;
 if (typeof z === "function") return z(topic, payload);
 if (typeof z.compute === "function") return z.compute(topic, payload);
 if (typeof z.evaluate === "function") return z.evaluate(topic, payload);
 if (typeof z.run === "function") return z.run(topic, payload);
 if (z[topic] !== undefined) return z[topic];
 return null;
 }

 function fmt(v) {
 if (v === null || v === undefined) return "";
 if (typeof v === "string" || typeof v === "number") return String(v);
 try { return JSON.stringify(v); } catch (e) { return String(v); }
 }

 window.goHome = function () {
 if (window.parent && window.parent !== window) {
 window.parent.postMessage({ type: "ZML_HOME" }, "*");
 }
 };
 document.addEventListener("keydown", function (ev) {
 if (ev.key === "Escape") window.goHome();
 });

 function fillChips(id, items) {
 var host = document.getElementById(id);
 if (!host || host.children.length) return;
 items.forEach(function (it) {
 var el = document.createElement("span");
 el.className = it[3] ? "zchip zchip-new" : "zchip";
 el.textContent = it[0];
 if (!it[3]) {
 el.style.background = it[1];
 el.style.borderColor = it[2];
 }
 host.appendChild(el);
 });
 }

 fillChips("zoneElements", [
 ["H · 1", "#1e3a5f", "#3b82f6", false],
 ["C · 6", "#1f2937", "#94a3b8", false],
 ["O · 8", "#14532d", "#22c55e", false],
 ["Si · 14", "#422006", "#f59e0b", false],
 ["Fe · 26", "#450a0a", "#ef4444", false],
 ["Cu · 29", "#431407", "#fb923c", false],
 ["Au · 79", "#422006", "#facc15", false],
 ["U · 92", "#2e1065", "#a855f7", false],
 ["NEW ELEMENT", "", "", true]
 ]);
 fillChips("zoneMinerals", [
 ["Quartz · SiO2", "#1e293b", "#64748b", false],
 ["Hematite · Fe2O3", "#3f1d1d", "#dc2626", false],
 ["Chalcopyrite · CuFeS2", "#3b2308", "#f59e0b", false],
 ["Bauxite · Al(OH)3", "#1e293b", "#94a3b8", false],
 ["NEW MINERAL", "", "", true]
 ]);
 fillChips("zoneHydrocarbons", [
 ["CH4 · Alkane", "#0f2922", "#10b981", false],
 ["C2H6 · Alkane", "#0f2922", "#10b981", false],
 ["C2H4 · Alkene", "#172554", "#60a5fa", false],
 ["C6H6 · Aromatic", "#31102f", "#e879f9", false],
 ["NEW HYDROCARBON", "", "", true]
 ]);
 fillChips("zoneAtmoGases", [
 ["N2", "#1e3a5f", "#3b82f6", false],
 ["O2", "#14532d", "#22c55e", false],
 ["Ar", "#2e1065", "#a855f7", false],
 ["CO2", "#422006", "#f59e0b", false],
 ["O3", "#172554", "#60a5fa", false],
 ["H2O", "#083344", "#06b6d4", false],
 ["NEW ATMOSPHERIC GAS", "", "", true]
 ]);
 fillChips("zoneAtmoAerosols", [
 ["NaCl", "#083344", "#06b6d4", false],
 ["SiO2", "#422006", "#f59e0b", false],
 ["SO4", "#3b2308", "#facc15", false],
 ["Cirrus Ice", "#1e293b", "#94a3b8", false],
 ["NEW AEROSOL / CLOUD", "", "", true]
 ]);
 fillChips("zoneAtmoPlasma", [
 ["D-Layer", "#1e293b", "#64748b", false],
 ["E-Layer", "#172554", "#60a5fa", false],
 ["F1 / F2", "#2e1065", "#a855f7", false],
 ["O+ / NO+", "#31102f", "#e879f9", false],
 ["NEW ION / LAYER", "", "", true]
 ]);
 fillChips("zoneSpaceOrbital", [
 ["LEO", "#1e3a5f", "#3b82f6", false],
 ["MEO", "#172554", "#60a5fa", false],
 ["GEO", "#2e1065", "#a855f7", false],
 ["L1 / L2", "#083344", "#06b6d4", false],
 ["NEW ORBIT / SAT", "", "", true]
 ]);
 fillChips("zoneSpacePlanetary", [
 ["Sol", "#422006", "#facc15", false],
 ["Inner Planets", "#431407", "#fb923c", false],
 ["Gas Giants", "#3b2308", "#f59e0b", false],
 ["Ice Giants", "#083344", "#06b6d4", false],
 ["NEW EXOPLANET", "", "", true]
 ]);
 fillChips("zoneSpaceCosmic", [
 ["CMB", "#1e293b", "#94a3b8", false],
 ["Milky Way", "#2e1065", "#a855f7", false],
 ["Pulsars / FRB", "#31102f", "#e879f9", false],
 ["Hubble Flow", "#14532d", "#22c55e", false],
 ["NEW COSMIC SOURCE", "", "", true]
 ]);

 var SYMS = (
 "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar " +
 "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr " +
 "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe " +
 "Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn " +
 "Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og"
 ).split(" ");

 function ptPos(z) {
 if (z === 1) return [1, 1];
 if (z === 2) return [1, 18];
 if (z >= 3 && z <= 4) return [2, z - 2];
 if (z >= 5 && z <= 10) return [2, z + 8];
 if (z >= 11 && z <= 12) return [3, z - 10];
 if (z >= 13 && z <= 18) return [3, z];
 if (z >= 19 && z <= 36) return [4, z - 18];
 if (z >= 37 && z <= 54) return [5, z - 36];
 if (z >= 55 && z <= 56) return [6, z - 54];
 if (z >= 57 && z <= 71) return [8, z - 53];
 if (z >= 72 && z <= 86) return [6, z - 68];
 if (z >= 87 && z <= 88) return [7, z - 86];
 if (z >= 89 && z <= 103) return [9, z - 85];
 return [7, z - 100];
 }

 var pt1 = document.getElementById("aim1Ptable");
 if (pt1 && !pt1.children.length) {
 SYMS.forEach(function (sym, i) {
 var z = i + 1;
 var pos = ptPos(z);
 var c = document.createElement("div");
 c.className = "pt-cell";
 c.style.gridRow = String(pos[0]);
 c.style.gridColumn = String(pos[1]);
 c.style.background = z % 2 === 0 ? "#1e3a5f" : "#14532d";
 c.style.borderColor = z % 2 === 0 ? "#38bdf8" : "#22c55e";
 c.innerHTML = z + "<b>" + sym + "</b>";
 pt1.appendChild(c);
 });
 [[119, "Uue", 10, 1], [120, "Ubn", 10, 2]].forEach(function (nw) {
 var c = document.createElement("div");
 c.className = "pt-cell pt-new";
 c.style.gridRow = String(nw[2]);
 c.style.gridColumn = String(nw[3]);
 c.innerHTML = nw[0] + "<b>" + nw[1] + "</b>";
 pt1.appendChild(c);
 });
 }

 function fillCatalog(id, rows) {
 var host = document.getElementById(id);
 if (!host || host.children.length) return;
 rows.forEach(function (it) {
 var c = document.createElement("div");
 c.className = it[4] ? "pt-cell pt-new" : "pt-cell";
 c.style.gridRow = String(it[2]);
 c.style.gridColumn = String(it[3]);
 c.innerHTML = it[0] + "<b>" + it[1] + "</b>";
 host.appendChild(c);
 });
 }
 fillCatalog("aim2Ptable", [
 [1, "N2", 1, 1, false], [2, "O2", 1, 2, false], [3, "Ar", 1, 18, false],
 [4, "H2O", 2, 1, false], [5, "CO2", 2, 2, false], [6, "O3", 2, 18, false],
 [7, "NEW", 3, 1, true], [8, "ION+", 3, 2, true]
 ]);
 fillCatalog("aim3Ptable", [
 [1, "Sol", 1, 1, false], [2, "Ear", 1, 4, false], [3, "Jup", 1, 8, false],
 [4, "LEO", 2, 1, false], [5, "GEO", 2, 3, false], [6, "CMB", 2, 18, false],
 [7, "EXO", 3, 1, true], [8, "COS", 3, 2, true]
 ]);

 var framesEl = document.getElementById("mcFrames");
 if (framesEl) {
 framesEl.textContent = "ISO 6709 / WGS84 · UN M49 / ISO 3166-1 · IAU au / pc / ly · ICRS (alpha, delta, d)";
 }
 var namingEl = document.getElementById("mcNaming");
 if (namingEl) {
 namingEl.textContent = "Elements: IUPAC Z (119 Uue, 120 Ubn CANDIDATE) · Minerals: IMA CNMNC · Hydrocarbons: IUPAC Blue Book · Cosmos: IAU J2000/ICRS";
 }

 var canvasIds = [
 "cvAim1Sim", "cvAim2Sim", "cvAim3Sim",
 "cvSpace", "cvAtmo", "cvEarth",
 "mcTvDisplay", "mcRadioLive", "cvEmSpec", "cvPlanck", "cvFft", "cvCalib"
 ];

 function paintCanvases(utc, seriesMap) {
 canvasIds.forEach(function (id) {
 var cv = document.getElementById(id);
 if (!cv || !cv.getContext) return;
 var ctx = cv.getContext("2d");
 var w = cv.width;
 var h = cv.height;
 ctx.fillStyle = "#040810";
 ctx.fillRect(0, 0, w, h);
 ctx.strokeStyle = "#162640";
 ctx.lineWidth = 1;
 ctx.beginPath();
 ctx.moveTo(0, h / 2);
 ctx.lineTo(w, h / 2);
 ctx.stroke();

 var pts = seriesMap[id];
 if (Array.isArray(pts) && pts.length > 1) {
 var minV = Math.min.apply(null, pts);
 var maxV = Math.max.apply(null, pts);
 var span = (maxV - minV) || 1;
 ctx.strokeStyle = "#38bdf8";
 ctx.lineWidth = 2;
 ctx.beginPath();
 pts.forEach(function (v, idx) {
 var x = 6 + ((w - 12) * idx) / (pts.length - 1);
 var y = h - 14 - ((h - 24) * (v - minV)) / span;
 if (idx === 0) ctx.moveTo(x, y);
 else ctx.lineTo(x, y);
 });
 ctx.stroke();
 }
 ctx.fillStyle = "#7dd3fc";
 ctx.font = "bold 9px monospace";
 ctx.fillText("ZUMC · " + id + " · " + utc, 6, h - 4);
 });
 }

 var channels = {};
 if (typeof BroadcastChannel === "function") {
 channels.AIM1 = new BroadcastChannel("zml_aim1_telemetry");
 channels.AIM2 = new BroadcastChannel("zml_aim2_telemetry");
 channels.AIM3 = new BroadcastChannel("zml_aim3_telemetry");
 }

 function syncCycle() {
 if (!running) return;
 cycles += 1;
 var utc = new Date().toISOString();
 var tz = (typeof Intl.DateTimeFormat === "function" && Intl.DateTimeFormat().resolvedOptions().timeZone) || "UTC";

 var tzEl = document.getElementById("ctlTz");
 var utcEl = document.getElementById("ctlUtc");
 var shaEl = document.getElementById("ctlSha");
 var telEl = document.getElementById("mcTelemetry");
 var radEl = document.getElementById("mcRadios");
 var repEl = document.getElementById("mcReport");

 if (tzEl) tzEl.textContent = tz;
 if (utcEl) utcEl.textContent = utc;
 if (telEl) {
 var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
 telEl.textContent = "UTC " + utc + " · " + ((typeof navigator !== "undefined" && navigator.onLine !== false && window._c7RealOnline !== false) ? "ONLINE" : "OFFLINE") + (c && c.effectiveType ? " · " + String(c.effectiveType).toUpperCase() : "");
 }

 var textSlots = [
 ["domSpace", "SPACE"],
 ["domAtmo", "ATMOSPHERE"],
 ["domEarth", "EARTH"],
 ["domPlanetary", "PLANETARY"],
 ["domCosmic", "COSMIC"],
 ["aim1Broadcast", "AIM1"],
 ["aim2Broadcast", "AIM2"],
 ["aim3Broadcast", "AIM3"],
 ["mcCommentary", "RADIO"]
 ];
 var snap = { utc: utc, tz: tz, cycle: cycles, source: "ZUMC", data: {} };
 textSlots.forEach(function (pair) {
 var res = queryZumc(pair[1], { utc: utc, cycle: cycles });
 snap.data[pair[1]] = res;
 var el = document.getElementById(pair[0]);
 if (el) {
 var s = fmt(res);
 el.textContent = s ? (utc + " · " + s) : (utc + " · ZUMC:" + pair[1]);
 }
 if (channels[pair[1]]) {
 try { channels[pair[1]].postMessage({ utc: utc, domain: pair[1], data: res }); } catch (e) {}
 }
 });

 if (radEl) {
 var rb = queryZumc("RADIO_BANDS", { utc: utc, cycle: cycles });
 radEl.textContent = fmt(rb) || ("ZUMC:RADIO_BANDS · " + utc);
 }

 var seriesMap = {};
 canvasIds.forEach(function (id) {
 var out = queryZumc(id, { utc: utc, cycle: cycles });
 if (Array.isArray(out)) seriesMap[id] = out;
 else if (out && Array.isArray(out.series)) seriesMap[id] = out.series;
 });
 paintCanvases(utc, seriesMap);

 if (repEl) {
 var sh = (window.ZUF && typeof window.ZUF.layeredSelfHeal === "function") ? window.ZUF.layeredSelfHeal(null) : null;
 repEl.textContent = utc + " · ZUMC #" + cycles + (sh ? " · " + sh.cycle : " ACTIVE");
 }
 if (shaEl && window.crypto && crypto.subtle) {
 crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(snap))).then(function (buf) {
 shaEl.textContent = "SHA-256:" + Array.prototype.map.call(new Uint8Array(buf), function (b) {
 return ("0" + b.toString(16)).slice(-2);
 }).join("").slice(0, 12);
 }).catch(function () {});
 }
 }

 var calBtn = document.getElementById("ballCal");
 if (calBtn) {
 calBtn.addEventListener("click", function () {
 running = !running;
 calBtn.setAttribute("aria-pressed", String(running));
 if (running) syncCycle();
 });
 }
 var voxBtn = document.getElementById("ballVox");
 if (voxBtn) {
 voxBtn.addEventListener("click", function () {
 var comm = document.getElementById("mcCommentary");
 var text = (comm && comm.textContent) || new Date().toISOString();
 if (window.speechSynthesis && typeof SpeechSynthesisUtterance === "function") {
 window.speechSynthesis.cancel();
 var u = new SpeechSynthesisUtterance(text);
 u.onend = function () { voxBtn.setAttribute("aria-pressed", "false"); };
 voxBtn.setAttribute("aria-pressed", "true");
 window.speechSynthesis.speak(u);
 }
 });
 }
 var topBtn = document.getElementById("ballTop");
 if (topBtn) {
 topBtn.addEventListener("click", function () {
 window.scrollTo({ top: 0, behavior: "smooth" });
 });
 }

 window.zmlControlEngine = { sync: syncCycle, queryZumc: queryZumc };
 syncCycle();
 setInterval(syncCycle, 500);
})();

 (function () {
 var CLASSES = [
 ["Elements", "Fe (Z=26)", "#450a0a", "#ef4444", "Z=119 Uue · Zormelo Godwin (PROVISIONAL)"],
 ["Minerals", "Hematite · Fe2O3", "#3f1d1d", "#dc2626", "Candidate Oxide · Zormelo Godwin (PROVISIONAL)"],
 ["Hydrocarbons", "Methane · CH4", "#0f2922", "#10b981", "Candidate Alkane · Zormelo Godwin (PROVISIONAL)"],
 ["Radicals", "Hydroxyl · OH•", "#31102f", "#e879f9", "Candidate Radical · Zormelo Godwin (PROVISIONAL)"],
 ["Atoms", "H I (neutral)", "#14532d", "#22c55e", "Candidate Atomic State · Zormelo Godwin (PROVISIONAL)"],
 ["Isotopes", "2H (Deuterium)", "#1e3a5f", "#3b82f6", "Candidate Nuclide · Zormelo Godwin (PROVISIONAL)"],
 ["Quartz", "alpha-Quartz · SiO2", "#1e293b", "#94a3b8", "Candidate SiO2 Polymorph · Zormelo Godwin (PROVISIONAL)"],
 ["Molecules", "H2O (neutral)", "#083344", "#06b6d4", "Candidate Molecule · Zormelo Godwin (PROVISIONAL)"],
 ["Ions", "O2- (anion)", "#172554", "#60a5fa", "Candidate Ion · Zormelo Godwin (PROVISIONAL)"],
 ["Cations", "Fe2+ / Na+ (cation)", "#431407", "#fb923c", "Candidate Cation · Zormelo Godwin (PROVISIONAL)"],
 ["Compounds", "Chalcopyrite · CuFeS2", "#422006", "#f59e0b", "Candidate Compound · Zormelo Godwin (PROVISIONAL)"],
 ["Matter", "Baryonic Solid / Gas / Plasma", "#2e1065", "#a855f7", "Candidate Phase · Zormelo Godwin (PROVISIONAL)"]
 ];

 var KNOWN_BY_DOMAIN = {
 EARTH: [
 "Fe (Z=26)", "Hematite · Fe2O3", "Methane · CH4", "Hydroxyl · OH•",
 "H I (neutral)", "2H (Deuterium)", "alpha-Quartz · SiO2", "H2O (liquid/ice)",
 "O2- (anion)", "Fe2+ / Na+ (cation)", "Chalcopyrite · CuFeS2", "Crustal Silicate / Ore"
 ],
 ATMOSPHERE: [
 "N (Z=7) / O (Z=8)", "Mineral Dust · SiO2", "CH4 (tropospheric)", "Hydroxyl · OH•",
 "O I (thermospheric)", "14C (cosmogenic)", "Aeolian Quartz · SiO2", "N2 / O2 / O3",
 "NO3- / SO4^2- (aerosol)", "NO+ / O2+ (ionosphere)", "CO2 / N2O", "Neutral Gas / Plasma"
 ],
 SPACE: [
 "H (Z=1) / He (Z=2)", "Olivine · (Mg,Fe)2SiO4", "PAH / CH4 (Titan/ISM)", "CH• / CN• (ISM)",
 "H I (21 cm line)", "3He (solar wind)", "Cometary Quartz · SiO2", "H2 / CO (molecular cloud)",
 "H- (solar photosphere)", "H+ / He2+ (solar wind)", "NH3 / H2O ice", "Interstellar Plasma / Dust"
 ]
 };

 var DOMAINS = [
 {
 hostId: "aim1TaxSlot",
 label: "EARTH",
 distance: "1.20e3 m (EST)",
 depth: "1.20e3 m (EST)",
 usdPerTon: "120 USD/t (EST)",
 feasibility: "MOD · model est.",
 extraction: "Core drilling & froth flotation"
 },
 {
 hostId: "aim2TaxSlot",
 label: "ATMOSPHERE",
 distance: "1.80e4 m (EST)",
 depth: "1.80e4 m alt (EST)",
 usdPerTon: "85 USD/t (EST)",
 feasibility: "LOW-MOD · model est.",
 extraction: "Cryogenic air separation & membrane capture"
 },
 {
 hostId: "aim3TaxSlot",
 label: "SPACE",
 distance: "1.495978707e11 m / 1 au (EST)",
 depth: "2.00e0 m regolith (EST)",
 usdPerTon: "45000 USD/t (EST)",
 feasibility: "LOW · high delta-v est.",
 extraction: "Autonomous regolith sintering & carbonyl refining"
 }
 ];

 DOMAINS.forEach(function (dom) {
 var host = document.getElementById(dom.hostId);
 if (!host || host.children.length) return;
 var wrap = document.createElement("div");
 wrap.className = "zml-tax-wrap";
 var tbl = document.createElement("table");
 tbl.className = "zml-tax-table";
 tbl.innerHTML =
 "<thead><tr>" +
 "<th>Class (" + dom.label + ")</th>" +
 "<th>Known (Periodic Color)</th>" +
 "<th>New Discovery (SI Provisional)</th>" +
 "<th>Distance / m</th>" +
 "<th>Depth / m</th>" +
 "<th>Value / (USD/t)</th>" +
 "<th>Feasibility</th>" +
 "<th>Extraction Method</th>" +
 "</tr></thead>";
 var tbody = document.createElement("tbody");
 var domKnown = KNOWN_BY_DOMAIN[dom.label] || [];
 CLASSES.forEach(function (row, rIdx) {
 var tr = document.createElement("tr");
 tr.innerHTML =
 "<td><b>" + row[0] + "</b></td>" +
 '<td><span class="zml-pill" style="background:' + row[2] + ";border-color:" + row[3] + ';">' + (domKnown[rIdx] || row[1]) + "</span></td>" +
 '<td><span class="zml-pill zml-pill-new">' + row[4] + "</span></td>" +
 "<td>" + dom.distance + "</td>" +
 "<td>" + dom.depth + "</td>" +
 "<td>" + dom.usdPerTon + "</td>" +
 "<td>" + dom.feasibility + "</td>" +
 "<td>" + dom.extraction + "</td>";
 tbody.appendChild(tr);
 });
 tbl.appendChild(tbody);
 wrap.appendChild(tbl);
 host.appendChild(wrap);
 });
 })();

 (function () {
 var host = document.getElementById("aim3DeepSpaceSlot");
 if (!host || host.children.length) return;
 var LY_M = 299792458 * 365.25 * 86400;
 var ROWS = [
 ["JADES-GS-z14-0 (Galaxy)", "14.18", 13.5, 33.8, "03h 32m 19.91s", "-27d 51m 20.27s", "Fornax (GOODS-S)", false],
 ["JADES-GS-z13-0 (Galaxy)", "13.20", 13.4, 33.2, "03h 32m 10.01s", "-27d 48m 07.0s", "Fornax (GOODS-S)", false],
 ["GN-z11 (Galaxy)", "10.60", 13.3, 32.0, "12h 36m 25.46s", "+62d 14m 31.4s", "Ursa Major (GOODS-N)", false],
 ["WHL0137-LS / Earendel (Star)", "6.2", 12.9, 28.0, "01h 37m 23.23s", "-08d 27m 52.2s", "Cetus", false],
 ["Sgr A* (SMBH, Galactic Center)", "0.00006", 0.0000267, 0.0000267, "17h 45m 40.04s", "-29d 00m 28.1s", "Sagittarius", false],
 ["Candidate Deep Source · Zormelo Godwin (PROVISIONAL)", "pending", null, null, "ICRS pending", "ICRS pending", "Unassigned", true]
 ];

 var wrap = document.createElement("div");
 wrap.className = "zml-tax-wrap";
 var tbl = document.createElement("table");
 tbl.className = "zml-tax-table";
 tbl.innerHTML =
 "<thead><tr>" +
 "<th>Deep-Space Discovery</th>" +
 "<th>Redshift z</th>" +
 "<th>Light-Travel / m</th>" +
 "<th>Comoving Dist / m</th>" +
 "<th>RA (ICRS J2000)</th>" +
 "<th>Dec (ICRS J2000)</th>" +
 "<th>Field / Constellation</th>" +
 "</tr></thead>";
 var tbody = document.createElement("tbody");
 ROWS.forEach(function (r) {
 var ltM = r[2] !== null ? (r[2] * 1e9 * LY_M).toExponential(3) + " m" : "pending";
 var cmM = r[3] !== null ? (r[3] * 1e9 * LY_M).toExponential(3) + " m" : "pending";
 var pillClass = r[7] ? "zml-pill zml-pill-new" : "zml-pill";
 var pillStyle = r[7] ? "" : ' style="background:#172554;border-color:#38bdf8;"';
 var tr = document.createElement("tr");
 tr.innerHTML =
 '<td><span class="' + pillClass + '"' + pillStyle + ">" + r[0] + "</span></td>" +
 "<td>" + r[1] + "</td>" +
 "<td>" + ltM + "</td>" +
 "<td>" + cmM + "</td>" +
 "<td>" + r[4] + "</td>" +
 "<td>" + r[5] + "</td>" +
 "<td>" + r[6] + "</td>";
 tbody.appendChild(tr);
 });
 tbl.appendChild(tbody);
 wrap.appendChild(tbl);
 host.appendChild(wrap);
 })();

 (function () {
 var z = window.ZUMS || (window.ZUMC && window.ZUMC.seer) || null;
 if (!z || typeof z.mirrorFormula !== "function") return;
 [
 ["aim1DnaMirror", "CuFeS2"],
 ["aim2DnaMirror", "O3"],
 ["aim3DnaMirror", "H2O"]
 ].forEach(function (pair) {
 var el = document.getElementById(pair[0]);
 if (!el) return;
 var m = z.mirrorFormula(pair[1]);
 if (m) {
 el.textContent = "DNA MIRROR (" + m.elements_count + " frozen) · " + m.formula + " · M_m=" + m.M_m + " g/mol · " + m.signature;
 }
 });
 })();
