/* Core7.OS Polyphonic Multi-Key Ensemble Engine Linked to Touch Keyboard (C4-E5) & Ghana Beat Sequencer (0B Disk) */
(function () {
  var NOTE_FREQS = {
    "C4": 261.63,
    "D4": 293.66,
    "E4": 329.63,
    "G4": 392.00,
    "A4": 440.00,
    "C5": 523.25,
    "D5": 587.33,
    "E5": 659.25
  };

  var PROFILES = {
    "ORGAN":      { type: "sawtooth", mult: [0.5, 1.0, 1.5], dur: 0.95, gain: 0.06 },
    "TRUMPET":    { type: "sawtooth", mult: [1.0, 1.25, 1.5], dur: 0.70, gain: 0.07 },
    "GUITAR":     { type: "triangle", mult: [0.5, 1.0],       dur: 0.75, gain: 0.09 },
    "BRASS BAND": { type: "sawtooth", mult: [0.5, 1.0, 1.25], dur: 0.85, gain: 0.07 },
    "KORA":       { type: "sine",     mult: [1.0, 2.0],       dur: 0.85, gain: 0.10 },
    "HARP":       { type: "sine",     mult: [1.0, 1.5, 2.0],  dur: 1.10, gain: 0.08 },
    "FLUTE":      { type: "sine",     mult: [1.0, 2.0],       dur: 0.80, gain: 0.08 },
    "SAX":        { type: "square",   mult: [0.5, 1.0],       dur: 0.75, gain: 0.05 },
    "CHOIR":      { type: "sine",     mult: [0.5, 1.0, 1.25, 1.5], dur: 1.25, gain: 0.07 },
    "VIOLIN":     { type: "sawtooth", mult: [1.0, 1.5],       dur: 0.90, gain: 0.06 },
    "GYIL":       { type: "triangle", mult: [1.0, 2.0, 3.0],  dur: 0.45, gain: 0.12 },
    "DRUM":       { type: "sine",     mult: [0.35, 0.25],     dur: 0.35, gain: 0.15 },
    "GONG":       { type: "sine",     mult: [0.5, 0.75, 1.0], dur: 1.60, gain: 0.09 }
  };


  var TOTAL_STUDIOS = 20;
  var TUBES_PER_STUDIO = 50;
  var TOTAL_TUBES = TOTAL_STUDIOS * TUBES_PER_STUDIO; // 1,000 Tubes

  var STUDIO_MATERIALS = [
    { name: "Local Bamboo", sg: 0.72, type: "triangle" },
    { name: "Odum/Mahogany", sg: 0.85, type: "sine" },
    { name: "Extruded Aluminium", sg: 2.70, type: "sine" },
    { name: "Galvanized Mild Steel", sg: 7.85, type: "sawtooth" },
    { name: "Stainless Steel 304", sg: 8.00, type: "sine" },
    { name: "Plumbing Brass", sg: 8.50, type: "sawtooth" },
    { name: "Type K Copper", sg: 8.96, type: "triangle" },
    { name: "Bell Bronze & Calabash", sg: 8.80, type: "sine" }
  ];

  window.zmlStrike1000TubeArray = function () {
    var ctx = getCtx();
    if (!ctx) return;
    // Sweeps across all 20 Studios (50 tubes/studio = 1,000 tubes total)
    for (var s = 0; s < TOTAL_STUDIOS; s++) {
      var mat = STUDIO_MATERIALS[s % STUDIO_MATERIALS.length];
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = mat.type;
      var st = ctx.currentTime + s * 0.065;
      // Harmonic progression across 20 studios anchored at 479.5 Hz
      var freq = 239.75 * Math.pow(2, s / 10);
      osc.frequency.setValueAtTime(freq, st);
      g.gain.setValueAtTime(0.08, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.45);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(st);
      osc.stop(st + 0.45);
    }
  };

  var selectedInstruments = new Set(["GYIL", "KORA", "TRUMPET"]);

  function getCtx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!window._zmlEnsembleCtx) window._zmlEnsembleCtx = new AC();
    if (window._zmlEnsembleCtx.state === "suspended") window._zmlEnsembleCtx.resume();
    return window._zmlEnsembleCtx;
  }

  window.zmlPlayEnsembleAtPitch = function (baseHz) {
    var ctx = getCtx();
    if (!ctx) return;
    var root = baseHz || 479.5;
    var list = Array.from(selectedInstruments);
    if (!list.length) list = ["TRUMPET"];
    var scale = 1 / Math.max(1, Math.sqrt(list.length));

    list.forEach(function (inst, i) {
      var p = PROFILES[inst];
      if (!p) return;
      p.mult.forEach(function (m, idx) {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = p.type;
        var startT = ctx.currentTime + i * 0.015 + idx * 0.02;
        var freq = root * m;
        osc.frequency.setValueAtTime(freq, startT);
        if (inst === "DRUM") {
          osc.frequency.exponentialRampToValueAtTime(42, startT + p.dur);
        }
        g.gain.setValueAtTime(p.gain * scale, startT);
        g.gain.exponentialRampToValueAtTime(0.001, startT + p.dur);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(startT);
        osc.stop(startT + p.dur);
      });
    });
  };

  window.zmlPlayEnsembleMix = function () {
    window.zmlPlayEnsembleAtPitch(479.5);
  };

  window.zmlClearEnsembleMix = function () {
    selectedInstruments.clear();
    document.querySelectorAll('input[data-zml-inst]').forEach(function (cb) { cb.checked = false; });
    updateEnsembleBar();
  };

  function updateEnsembleBar() {
    var bar = document.getElementById("zmlEnsembleMixerBar");
    var anyInst = document.querySelector('input[data-zml-inst]');
    if (!anyInst) {
      if (bar) bar.style.display = "none";
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "zmlEnsembleMixerBar";
      bar.style.cssText = "position:fixed;bottom:52px;left:50%;transform:translateX(-50%);width:94%;max-width:460px;z-index:99998;background:rgba(4,19,24,0.97);border:1px solid #10b981;border-radius:10px;padding:8px 10px;color:#f8fafc;font-family:sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.85);";
      document.body.appendChild(bar);
    }
    bar.style.display = "block";
    var list = Array.from(selectedInstruments);
    bar.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:10px;font-weight:900;color:#34d399;">🎶 ACTIVE ENSEMBLE KEYS (' + list.length + ' LAYERED)</div>' +
          '<div style="font-size:10px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (list.length ? list.join(" + ") : "Select any keys above") + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:4px;">' +
          '<button type="button" onclick="window.zmlPlayEnsembleMix()" style="padding:7px 11px;border-radius:6px;background:#10b981;color:#020617;border:none;font-size:11px;font-weight:900;">▶ Play Mix</button>' +
          '<button type="button" onclick="window.zmlStrike1000TubeArray()" style="padding:7px 8px;border-radius:6px;background:#eab308;color:#020617;border:none;font-size:10px;font-weight:900;">🔔 20S•1000T</button>' +
          '<button type="button" onclick="window.zmlClearEnsembleMix()" style="padding:7px 8px;border-radius:6px;background:#1e293b;color:#fff;border:1px solid #334155;font-size:10px;font-weight:800;">Clear</button>' +
        '</div>' +
      '</div>';
  }

  // Bind Touch Keyboard Keys (C4 Do -> E5 Mi) + Convert Instrument Radios to Multi-Checkboxes
  setInterval(function () {
    document.querySelectorAll("button").forEach(function (btn) {
      if (btn.dataset.zmlKeyBound) return;
      var t = (btn.innerText || "").trim().toUpperCase();
      Object.keys(NOTE_FREQS).forEach(function (note) {
        if (t.indexOf(note) === 0) {
          btn.dataset.zmlKeyBound = note;
          btn.addEventListener("click", function () {
            window.zmlPlayEnsembleAtPitch(NOTE_FREQS[note]);
          });
        }
      });
    });

    var upgraded = false;
    document.querySelectorAll('input[type="radio"], input[data-zml-inst]').forEach(function (inp) {
      var row = inp.closest("label, div, li");
      var txt = (row ? row.innerText : inp.value || "").toUpperCase().trim();
      var matched = Object.keys(PROFILES).find(function (k) { return txt.indexOf(k) !== -1; });
      if (!matched) return;

      if (inp.type === "radio") {
        if (inp.checked) selectedInstruments.add(matched);
        inp.type = "checkbox";
        inp.removeAttribute("name");
        inp.dataset.zmlInst = matched;
        inp.checked = selectedInstruments.has(matched);
        inp.style.accentColor = "#10b981";
        inp.style.width = "18px";
        inp.style.height = "18px";
        inp.onchange = function () {
          if (inp.checked) selectedInstruments.add(matched);
          else selectedInstruments.delete(matched);
          updateEnsembleBar();
          window.zmlPlayEnsembleMix();
        };
        upgraded = true;
      }
    });
    if (upgraded) updateEnsembleBar();
  }, 500);
})();
