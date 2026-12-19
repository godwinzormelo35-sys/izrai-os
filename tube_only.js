(function(){
  const INSTS = ["PIANO","GUITAR","KORA","HARP","FLUTE","SAX","CHOIR","VIOLIN","ORGAN","GYIL","DRUM","GONG"];
  const BASE = [
    ["Hydrogen Gas",0.00009],["Helium Gas",0.00018],["Aerogel Silica",0.002],["Air (Accra 28°C)",0.0012],["Methane Gas",0.00066],
    ["Neon Gas",0.0009],["Nitrogen Gas",0.00116],["Oxygen Gas",0.00133],["Argon Gas",0.00166],["CO2 Gas",0.00184],
    ["Cork Bark",0.24],["Balsa Wood",0.16],["Ghana Wawa Wood",0.38],["Bamboo Culm",0.42],["Cedar Wood",0.48],
    ["Spruce Soundboard",0.45],["Pine Heartwood",0.52],["Mahogany (Ghana)",0.62],["Odum Hardwood",0.68],["Teak Wood",0.72],
    ["Rosewood (Acoustic)",0.85],["Ebony Heartwood",1.12],["Lignum Vitae",1.28],["Pure Ethanol",0.789],["Distilled Water",1.00],
    ["Volta Lake Water",1.002],["Seawater (Gulf)",1.025],["Glycerin Pure",1.26],["Nylon Polymer",1.15],["Acrylic Glass",1.18],
    ["Polycarbonate",1.20],["Epoxy Resin",1.25],["Carbon Fiber",1.75],["PTFE Teflon",2.20],["Graphite Pure",2.26],
    ["Boron Crystal",2.34],["Silicon Wafer",2.33],["Fused Silica",2.20],["Borosilicate Glass",2.23],["Kpeve Ceramic Clay",2.45],
    ["Porcelain Acoustic",2.40],["Obsidian Glass",2.55],["Feldspar Crystal",2.56],["Volta Quartz (SiO2)",2.65],["Calcite Crystal",2.71],
    ["Togo Quartzite",2.68],["Granite (Shai Hills)",2.75],["Marble Pure",2.71],["Mica Muscovite",2.82],["Talc Mineral",2.75],
    ["Aluminum 1100",2.70],["Awaso Bauxite Ore",2.55],["Duralumin Alloy",2.79],["Beryllium Metal",1.85],["Magnesium Pure",1.74],
    ["Scandium Metal",2.99],["Fluorite Crystal",3.18],["Apatite Mineral",3.20],["Silicon Carbide",3.21],["Olivine Peridot",3.32],
    ["Jadeite Stone",3.34],["Diamond (Akwatia)",3.52],["Topaz Crystal",3.55],["Spinel Crystal",3.60],["Corundum Ruby",4.00],
    ["Sapphire Waveguide",3.98],["Garnet Almandine",4.15],["Rutile TiO2",4.23],["Barium Sulfate",4.50],["Titanium Grade 1",4.51],
    ["Ti-6Al-4V Alloy",4.43],["Zircon Crystal",4.65],["Yttrium Metal",4.47],["Selenium Pure",4.81],["Pyrite Crystal",5.01],
    ["Magnetite Ore",5.18],["Hematite Iron Ore",5.26],["Gallium Metal",5.91],["Vanadium Pure",6.11],["Zirconium Pure",6.51],
    ["Antimony Pure",6.69],["Zinc Pure",7.14],["Chromium Pure",7.19],["Tin Pure",7.29],["Nsuta Manganese",7.44],
    ["Indium Pure",7.31],["Cast Iron",7.20],["Carbon Steel 1045",7.85],["Pure Iron (Fe)",7.87],["Stainless 304",8.00],
    ["Stainless 316L",8.02],["Invar 36 Alloy",8.05],["Cobalt Pure",8.90],["Nickel 200 Pure",8.91],["Monel 400",8.80],
    ["Constantan Alloy",8.86],["Nichrome 80/20",8.40],["Yellow Brass",8.50],["Naval Brass",8.41],["Phosphor Bronze",8.80],
    ["Bell Bronze (B20)",8.85],["Aluminum Bronze",7.60],["Beryllium Copper",8.25],["Pure Copper (Cu)",8.96],["OFC Copper 6N",8.96],
    ["Bismuth Crystal",9.78],["Molybdenum Pure",10.28],["Pure Silver (Ag)",10.49],["Sterling Silver",10.36],["Lead Pure (Pb)",11.34],
    ["Thallium Metal",11.85],["Palladium Pure",12.02],["Rhodium Pure",12.41],["Ruthenium Pure",12.45],["Mercury Liquid",13.53],
    ["Tantalum Pure",16.69],["Uranium-238",19.05],["Tungsten Pure (W)",19.25],["Birimian Gold (24K)",19.32],["Obuasi Reef Gold",19.30],
    ["Tarkwa Banket Gold",19.28],["22K Ghana Gold",17.80],["18K Gold Alloy",15.58],["Plutonium-239",19.84],["Rhenium Pure",21.02],
    ["Platinum Pure (Pt)",21.45],["Iridium Pure (Ir)",22.56],["Osmium Pure (Os)",22.59]
  ];
  const MATS = [];
  for(let i=0;i<200;i++){
    if(i < BASE.length){ MATS.push({ id: i+1, name: BASE[i][0], sg: BASE[i][1] }); }
    else {
      const a = BASE[(i*3) % BASE.length], b = BASE[(i*7+5) % BASE.length];
      const sg = +((a[1]*0.65 + b[1]*0.35)).toFixed(3);
      MATS.push({ id: i+1, name: `${a[0].split(" ")[0]}-${b[0].split(" ")[0]} Composite #${i+1}`, sg });
    }
  }
  const NOTES = [["C4",261.63],["D4",293.66],["E4",329.63],["F4",349.23],["G4",392.00],["A4",440.00],["B4",493.88],["C5",523.25]];
  let matIdx = 118, purity = 99.99, tubes = 1000, oct = 1, inst = "PIANO", actx = null, bandTimer = null;

  function ensureAudio(){ if(!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if(actx.state==="suspended") actx.resume(); }

  window.zmlPlayNote = function(freq, label){
    ensureAudio();
    const m = MATS[matIdx] || MATS[0];
    const pFactor = purity / 100;
    const attenDb = +(tubes * (0.018 / Math.sqrt(Math.max(0.05, m.sg))) * (1.15 - pFactor)).toFixed(2);
    const gainVal = Math.max(0.04, Math.min(0.45, 0.36 * pFactor * Math.exp(-attenDb / 45)));
    const f = freq * oct * (0.98 + (Math.log10(m.sg + 1.1) * 0.04));
    const now = actx.currentTime;
    const osc = actx.createOscillator(), osc2 = actx.createOscillator(), g = actx.createGain();
    osc.type = (m.sg > 10) ? "triangle" : (m.sg < 1 ? "sine" : "sawtooth");
    osc2.type = "sine";
    osc.frequency.setValueAtTime(f, now);
    osc2.frequency.setValueAtTime(f * (1 + pFactor), now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.45 + (pFactor * 0.45));
    osc.connect(g); osc2.connect(g); g.connect(actx.destination);
    osc.start(now); osc2.start(now); osc.stop(now + 0.95); osc2.stop(now + 0.95);
    const zm = ((m.sg * pFactor * 70) / (1 + tubes * 0.001)).toFixed(2);
    const st = document.getElementById("zmlStudioStatus");
    if(st) st.textContent = `${label} • #${m.id} ${m.name} (S.G. ${m.sg}) • Purity ${purity}% • ${tubes}/1000 Tubes • Atten -${attenDb} dB • Z_M ${zm} ZU/s`;
  };

  window.zmlStudioCascade = function(){
    NOTES.forEach((n, idx)=>setTimeout(()=>window.zmlPlayNote(n[1], n[0]), idx * 95));
  };

  window.zmlToggleBand = function(btn){
    if(bandTimer){ clearInterval(bandTimer); bandTimer = null; if(btn) btn.textContent = "▶ START BAND"; return; }
    if(btn) btn.textContent = "⏹ STOP BAND";
    let step = 0;
    bandTimer = setInterval(()=>{ const n = NOTES[step % NOTES.length]; window.zmlPlayNote(n[1], n[0]); step++; }, 260);
  };
  window.renderTubeConsole = function(){
    const scr = document.getElementById("activeScreen"); if(!scr) return;
    scr.style.display = "block";
    const opts = MATS.map((m,i)=>`<option value="${i}" ${i===matIdx?"selected":""}>#${String(m.id).padStart(3,"0")} ${m.name} (S.G. ${m.sg})</option>`).join("");
    const iOpts = INSTS.map(x=>`<option value="${x}" ${x===inst?"selected":""}>${x}</option>`).join("");
    const m = MATS[matIdx];
    const zm = ((m.sg * (purity/100) * 70) / (1 + tubes * 0.001)).toFixed(2);
    scr.innerHTML = `<div style="min-height:90vh;padding:10px;background:#050912;color:#f8fafc;font-family:sans-serif;border-radius:12px;border:1.5px solid #34d399;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <div><div style="font-size:13px;font-weight:900;color:#34d399;">🎹 ZORMELO Z_M PHYSICS ACOUSTIC STUDIO</div><div style="font-size:8.5px;color:#38bdf8;">200 Pure Materials • 1,000 Attenuation Tubes • 7(6.85+3.15)=70 • 0B Disk</div></div>
        <button type="button" onclick="if(bandTimer){clearInterval(bandTimer);bandTimer=null;}if(window.goHome)goHome();" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:7px;padding:6px 10px;font-size:10px;font-weight:800;">◀ Back</button>
      </div>
      <div id="zmlStudioStatus" style="background:#0f172a;border:1px solid #1e293b;border-radius:7px;padding:6px 8px;font-size:9px;color:#fcd116;margin-bottom:8px;">Ready • #${m.id} ${m.name} (S.G. ${m.sg}) • Purity ${purity}% • ${tubes}/1000 Tubes • Z_M ${zm} ZU/s</div>
      <div style="margin-bottom:7px;">
        <div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">Pure Material (1–200) &amp; Specific Gravity (S.G.)</div>
        <select onchange="matIdx=+this.value;window.renderTubeConsole();" style="width:100%;background:#0f172a;color:#34d399;border:1px solid #334155;border-radius:7px;padding:8px;font-size:10.5px;font-weight:800;">${opts}</select>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:7px;">
        <div><div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">Material Purity (%)</div><input type="number" step="0.01" min="50" max="100" value="${purity}" onchange="purity=Math.max(50,Math.min(100,+this.value||99.99));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#0f172a;color:#fcd116;border:1px solid #334155;border-radius:7px;padding:7px;font-size:11px;font-weight:900;"></div>
        <div><div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">Attenuation Tubes (1–1,000)</div><input type="number" min="1" max="1000" value="${tubes}" onchange="tubes=Math.max(1,Math.min(1000,+this.value||1000));window.renderTubeConsole();" style="width:100%;box-sizing:border-box;background:#0f172a;color:#38bdf8;border:1px solid #334155;border-radius:7px;padding:7px;font-size:11px;font-weight:900;"></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:9px;">
        <div><div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">Instrument (12 Voices)</div><select onchange="inst=this.value;" style="width:100%;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:10.5px;font-weight:800;">${iOpts}</select></div>
        <div><div style="font-size:9px;color:#94a3b8;margin-bottom:2px;">Octave Shift</div><button type="button" onclick="oct=(oct===1?2:oct===2?0.5:1);window.renderTubeConsole();" style="width:100%;background:#1e293b;color:#fff;border:1px solid #334155;border-radius:7px;padding:7px;font-size:10.5px;font-weight:800;">Octave: ${oct}x</button></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:9px;">
        ${NOTES.map(n=>`<button type="button" onclick="window.zmlPlayNote(${n[1]},'${n[0]}')" style="background:#1e293b;color:#fff;border:1px solid #334155;border-radius:8px;padding:13px 0;font-size:12px;font-weight:900;">${n[0]}</button>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
        <button type="button" onclick="window.zmlStudioCascade()" style="background:#1e293b;color:#fcd116;border:1px solid #334155;border-radius:8px;padding:11px;font-size:11px;font-weight:900;">⚡ 1,000-TUBE CASCADE</button>
        <button type="button" onclick="window.zmlToggleBand(this)" style="background:#059669;color:#fff;border:none;border-radius:8px;padding:11px;font-size:11px;font-weight:900;">▶ START BAND</button>
      </div>
    </div>`;
  };

  window.SCREENS = window.SCREENS || {};
  window.SCREENS.tube = { title: "ZorMeLo Z_M Physics Acoustic Studio", html: "" };
  const prevOpen = window.openScreen;
  window.openScreen = function(k){
    if(typeof prevOpen === "function") prevOpen.apply(this, arguments);
    if(k === "tube") setTimeout(window.renderTubeConsole, 10);
  };
})();
