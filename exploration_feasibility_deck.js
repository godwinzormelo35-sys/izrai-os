/* === ZORMELO EXPLORATION, DOWN-WELL LOGGING, FEASIBILITY & $/TON OR $/BARREL VALUATION DECK (v124 • 0B DISK) === */
(function(){
  const DEPOSITS = [
    { name: "Volta / Birimian Auriferous Quartz (Au)", unit: "ton", sg: 3.42, rate: 185.00, rec: 91, method: "Diamond Core Drilling + IP + Down-Well Gamma/Density", depth: 320, len: 450, wid: 18, stage: "Pre-Feasibility (Indicated)" },
    { name: "Voltaian Basin Light Crude Oil (Hydrocarbon)", unit: "barrel", sg: 0.84, rate: 76.50, rec: 42, method: "3D Seismic + Wireline Resistivity / Neutron Down-Well Log", depth: 2450, len: 1800, wid: 35, stage: "Appraisal Well (2C Contingent)" },
    { name: "Awaso / Kibi High-Grade Bauxite (Al₂O₃)", unit: "ton", sg: 2.42, rate: 68.00, rec: 94, method: "Reverse Circulation (RC) Grid + Down-Well XRF", depth: 45, len: 900, wid: 22, stage: "Bankable Feasibility (Proven)" },
    { name: "Ewoyaa Lithium Pegmatite (Spodumene SC6)", unit: "ton", sg: 3.15, rate: 920.00, rec: 86, method: "RC + Diamond Core + Borehole Acoustic Televiewer", depth: 210, len: 620, wid: 24, stage: "Definitive Feasibility (Measured)" },
    { name: "Nsuta Manganese Carbonate / Oxide", unit: "ton", sg: 4.10, rate: 215.00, rec: 89, method: "Rotary Air Blast + Down-Well Magnetic Susceptibility", depth: 140, len: 520, wid: 20, stage: "Feasibility Study (Indicated)" }
  ];

  let selIdx = 0;
  let state = { ...DEPOSITS[0], ghsRate: 15.80 };

  window.zmlSelectDeposit = function(i){
    selIdx = +i;
    state = { ...DEPOSITS[selIdx], ghsRate: 15.80 };
    renderFeasibilityUI();
  };

  window.zmlUpdateFeasParam = function(key, val){
    const num = parseFloat(val);
    if(!isNaN(num) && num >= 0){ state[key] = num; renderFeasibilityUI(); }
  };

  function computeFeasibility(){
    // Volume in m³ = Strike Length × Width × Down-Well Thickness/Depth
    const volM3 = state.len * state.wid * state.depth;
    // Apply ZUMS Z_uc (0.497) geological continuity factor for net pay zone
    const netPayM3 = volM3 * 0.497;
    let grossUnits = 0, recoverableUnits = 0;
    if(state.unit === "barrel"){
      // 1 m³ = 6.28981 barrels; adjusted by SG factor
      grossUnits = netPayM3 * 6.28981 * (state.sg / 0.85);
    } else {
      // Metric tons = m³ × Specific Gravity (t/m³)
      grossUnits = netPayM3 * state.sg;
    }
    recoverableUnits = grossUnits * (state.rec / 100);
    const grossUsd = recoverableUnits * state.rate;
    const grossGhs = grossUsd * state.ghsRate;
    const drillCostUsd = state.depth * (state.unit === "barrel" ? 1450 : 210);
    const netValueUsd = Math.max(0, grossUsd - drillCostUsd);
    const irrEst = Math.min(68.5, Math.max(12.4, (netValueUsd / Math.max(1, drillCostUsd)) * 0.35)).toFixed(1);
    return { volM3, netPayM3, grossUnits, recoverableUnits, grossUsd, grossGhs, drillCostUsd, netValueUsd, irrEst };
  }

  function fmtNum(n){
    if(n >= 1e9) return (n/1e9).toFixed(2) + "B";
    if(n >= 1e6) return (n/1e6).toFixed(2) + "M";
    if(n >= 1e3) return (n/1e3).toFixed(1) + "K";
    return n.toFixed(2);
  }

  function renderFeasibilityUI(){
    const box = document.getElementById("zmlFeasBody");
    if(!box) return;
    const f = computeFeasibility();
    const uLabel = state.unit === "barrel" ? "bbl" : "t";
    const rateLabel = state.unit === "barrel" ? "$/bbl" : "$/ton";

    box.innerHTML = `
      <div style="margin-bottom:6px;">
        <select onchange="window.zmlSelectDeposit(this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:6px;font-size:9px;font-weight:800;">
          ${DEPOSITS.map((d,i)=>`<option value="${i}" ${i===selIdx?"selected":""}>⛏ ${d.name} (${d.unit==="barrel"?"$/bbl":"$/ton"})</option>`).join("")}
        </select>
      </div>

      <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:5px 7px;margin-bottom:6px;font-size:8.5px;">
        <span style="color:#94a3b8;">🔬 Exploration &amp; Down-Well Method:</span> <b style="color:#38bdf8;">${state.method}</b><br>
        <span style="color:#94a3b8;">📋 JORC / NI 43-101 / SPE-PRMS Stage:</span> <b style="color:#34d399;">${state.stage}</b>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-bottom:6px;">
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:4px;">
          <div style="font-size:7px;color:#94a3b8;">DOWN-WELL (m)</div>
          <input type="number" value="${state.depth}" onchange="window.zmlUpdateFeasParam('depth',this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:4px;padding:2px 4px;font-size:9px;font-weight:900;">
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:4px;">
          <div style="font-size:7px;color:#94a3b8;">SG (g/cm³)</div>
          <input type="number" step="0.01" value="${state.sg}" onchange="window.zmlUpdateFeasParam('sg',this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#eab308;border:1px solid #334155;border-radius:4px;padding:2px 4px;font-size:9px;font-weight:900;">
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:4px;">
          <div style="font-size:7px;color:#94a3b8;">RATE (${rateLabel})</div>
          <input type="number" step="0.5" value="${state.rate}" onchange="window.zmlUpdateFeasParam('rate',this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#34d399;border:1px solid #334155;border-radius:4px;padding:2px 4px;font-size:9px;font-weight:900;">
        </div>
        <div style="background:#0f172a;border:1px solid #1e293b;border-radius:6px;padding:4px;">
          <div style="font-size:7px;color:#94a3b8;">RECOVERY (%)</div>
          <input type="number" max="100" value="${state.rec}" onchange="window.zmlUpdateFeasParam('rec',this.value)" style="width:100%;min-width:0;box-sizing:border-box;background:#020617;color:#f97316;border:1px solid #334155;border-radius:4px;padding:2px 4px;font-size:9px;font-weight:900;">
        </div>
      </div>

      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:8.5px;text-align:left;color:#e2e8f0;">
          <thead><tr style="background:#1e293b;color:#eab308;">
            <th style="padding:4px 5px;">Feasibility &amp; Down-Well Metric</th>
            <th style="padding:4px 5px;">Calculated Output</th>
            <th style="padding:4px 5px;">Basis / Standard</th>
          </tr></thead>
          <tbody>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Net Pay Volume (Z_uc=0.497)</td><td style="padding:4px 5px;"><b>${fmtNum(f.netPayM3)} m³</b></td><td style="padding:4px 5px;color:#94a3b8;">${state.len}m×${state.wid}m×${state.depth}m</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Recoverable Resource</td><td style="padding:4px 5px;color:#38bdf8;"><b>${fmtNum(f.recoverableUnits)} ${uLabel}</b></td><td style="padding:4px 5px;color:#94a3b8;">SG ${state.sg} • ${state.rec}% Rec</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Unit Benchmark Price</td><td style="padding:4px 5px;color:#eab308;"><b>$${state.rate.toFixed(2)} ${rateLabel}</b></td><td style="padding:4px 5px;color:#94a3b8;">₵${(state.rate*state.ghsRate).toFixed(0)}/${uLabel}</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Est. Gross Valuation</td><td style="padding:4px 5px;color:#34d399;"><b>$${fmtNum(f.grossUsd)} (₵${fmtNum(f.grossGhs)})</b></td><td style="padding:4px 5px;color:#94a3b8;">In-Situ Recoverable</td></tr>
            <tr style="border-bottom:1px solid #1e293b;"><td style="padding:4px 5px;">Down-Well Drilling CAPEX</td><td style="padding:4px 5px;color:#f97316;"><b>$${fmtNum(f.drillCostUsd)}</b></td><td style="padding:4px 5px;color:#94a3b8;">${state.depth}m Borehole Log</td></tr>
            <tr><td style="padding:4px 5px;">Feasibility Verdict &amp; Est. IRR</td><td style="padding:4px 5px;color:#34d399;"><b>VIABLE (~${f.irrEst}% IRR)</b></td><td style="padding:4px 5px;color:#38bdf8;">7(6.85+3.15)=70</td></tr>
          </tbody>
        </table>
      </div>`;
  }

  setInterval(()=>{
    const ts=document.getElementById("zumsTourSelect");const scr=(ts&&ts.parentElement&&ts.parentElement.parentElement&&ts.parentElement.parentElement.parentElement)||document.getElementById("activeScreen");
    if(!scr || document.getElementById("zmlFeasDeck")) return;
    const html = scr.innerHTML.toLowerCase();
    if(!html.includes("zums") && !html.includes("search")) return;
    const deck = document.createElement("div");
    deck.id = "zmlFeasDeck";
    deck.style.cssText = "background:#090d16;border:1.5px solid #eab308;border-radius:10px;padding:9px;margin:8px;color:#f8fafc;font-family:sans-serif;max-width:100%;box-sizing:border-box;";
    deck.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;">
        <span style="font-size:10px;font-weight:900;color:#eab308;">⛏ EXPLORATION, DOWN-WELL &amp; FEASIBILITY VALUATION ($/TON &amp; $/BBL)</span>
        <span style="font-size:8px;color:#94a3b8;">0B Disk • Global Earth & Planetary</span>
      </div>
      <div id="zmlFeasBody"></div>`;
    scr.appendChild(deck);
    renderFeasibilityUI();
  }, 700);
})();
