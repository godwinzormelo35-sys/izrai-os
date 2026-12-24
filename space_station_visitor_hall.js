(function () {
  var BAYS = [
    {
      id: "cupola",
      name: "1. Cupola & Orbit Deck",
      summary: "At 408 km altitude (r = 6,779 km), gravity is still 8.66 m/s² (88.3% of surface g_n). The station stays in orbit because it moves sideways at 7,668.1 m/s (27,605 km/h), completing one orbit every 5,554.7 s (92.58 min).",
      fact: "Reference station point: Accra, Ghana (5.6037° N, -0.1870° E, GMT)."
    },
    {
      id: "lab",
      name: "2. CODATA & Spectroscopy Lab",
      summary: "Instruments compare measurements against SI / CODATA 2022 constants loaded from window.ZML_CODATA_2022 and whole-number sample purity pp (0 to 100).",
      fact: "Whole-number pp = 100 represents 100% pure sample (fraction 1.00)."
    },
    {
      id: "power",
      name: "3. Solar Power & Life Support Bay",
      summary: "Large photovoltaic wings convert sunlight into electricity to run oxygen generation, CO₂ scrubbing, thermal radiators, and communications.",
      fact: "Warm humid Accra surface air is ~1.16 kg/m³ (SG ≈ 0.00116 vs. water)."
    },
    {
      id: "comms",
      name: "4. Radio & Cast TV Gallery",
      summary: "Mission Control Cast TV (#mcCastPanel) runs independently from ZorMeLo TV & Radio so live station feeds and student tours never interrupt broadcast channels.",
      fact: "Radio signals travel in vacuum at c = 299,792,458 m/s (~1.36 ms per 408 km vertical path)."
    }
  ];

  var activeBay = "cupola";

  function formatConstants() {
    var k = window.ZML_CODATA_2022 || {
      c_m_s: 299792458,
      G_m3_kg_s2: 6.67430e-11,
      h_J_Hz: 6.62607015e-34,
      kB_J_K: 1.380649e-23,
      g_n_m_s2: 9.80665,
      au_m: 149597870700
    };
    return [
      ["c (vacuum)", k.c_m_s.toLocaleString() + " m/s"],
      ["g_n (std gravity)", k.g_n_m_s2 + " m/s²"],
      ["G (gravitation)", k.G_m3_kg_s2.toExponential(5) + " m³·kg⁻¹·s⁻²"],
      ["h (Planck)", k.h_J_Hz.toExponential(8) + " J·Hz⁻¹"],
      ["k_B (Boltzmann)", k.kB_J_K.toExponential(6) + " J·K⁻¹"],
      ["1 AU (IAU 2012)", k.au_m.toLocaleString() + " m"]
    ];
  }

  function renderHall() {
    var view = document.documentElement.getAttribute("data-core7-view") || "";
    var existing = document.getElementById("stationTourHall");
    if (!/space|mission/i.test(view)) {
      if (existing) existing.style.display = "none";
      return;
    }
    if (!existing) {
      existing = document.createElement("section");
      existing.id = "stationTourHall";
      existing.style.cssText =
        "width:100%;max-width:100%;margin:12px 0;padding:14px;border-radius:12px;" +
        "border:1px solid rgba(56,189,248,0.5);background:linear-gradient(180deg,#061124,#0b1930);" +
        "color:#e2e8f0;font:500 13px/1.45 system-ui,sans-serif;box-sizing:border-box;";
      var anchor = document.getElementById("mcCastPanel");
      if (anchor && anchor.parentNode) {
        anchor.parentNode.insertBefore(existing, anchor.nextSibling);
      } else {
        document.body.insertBefore(existing, document.body.firstChild);
      }
    }
    existing.style.display = "block";

    var bay = BAYS.find(function (b) { return b.id === activeBay; }) || BAYS[0];
    var tabsHtml = BAYS.map(function (b) {
      var on = b.id === bay.id;
      return (
        '<button type="button" data-bay="' + b.id + '" style="' +
        "padding:8px;border-radius:8px;text-align:left;font:700 11px/1.25 system-ui,sans-serif;" +
        "border:1px solid " + (on ? "#38bdf8" : "#334155") + ";" +
        "background:" + (on ? "#0c4a6e" : "#0f172a") + ";" +
        "color:" + (on ? "#f0f9ff" : "#cbd5e1") + ';">' +
        b.name +
        "</button>"
      );
    }).join("");

    var constRows = formatConstants().map(function (pair) {
      return (
        '<div style="padding:7px 8px;border-radius:7px;background:#020617;border:1px solid #1e293b;">' +
        '<div style="font-size:10px;color:#7dd3fc;font-weight:700;">' + pair[0] + "</div>" +
        '<div style="font-size:11px;color:#f8fafc;font-family:monospace;word-break:break-word;">' + pair[1] + "</div>" +
        "</div>"
      );
    }).join("");

    existing.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">' +
        '<div style="font-size:15px;font-weight:800;color:#38bdf8;">SPACE STATION GRAND VISITOR &amp; STUDENT HALL</div>' +
        '<span style="font-size:10px;padding:3px 7px;border-radius:999px;background:#082f49;color:#7dd3fc;font-weight:700;">TOUR + LAB</span>' +
      "</div>" +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px;">' +
        tabsHtml +
      "</div>" +
      '<div style="padding:11px;border-radius:9px;background:#071426;border:1px solid #1e3a5f;margin-bottom:10px;">' +
        '<div style="font-weight:800;color:#f8fafc;margin-bottom:4px;">' + bay.name + "</div>" +
        '<p style="margin:0 0 6px;color:#cbd5e1;font-size:12px;">' + bay.summary + "</p>" +
        '<div style="font-size:11px;color:#38bdf8;font-weight:600;">' + bay.fact + "</div>" +
      "</div>" +
      '<div style="padding:10px;border-radius:9px;background:#071426;border:1px solid #1e3a5f;margin-bottom:10px;">' +
        '<label for="hallPpSlider" style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:#e0f2fe;margin-bottom:5px;">' +
          '<span>Interactive Sample Purity (whole number pp: 0–100)</span>' +
          '<span id="hallPpReadout">pp = 100 (1.00)</span>' +
        "</label>" +
        '<input id="hallPpSlider" type="range" min="0" max="100" step="1" value="100" style="width:100%;" />' +
      "</div>" +
      '<div style="font-size:11px;font-weight:800;color:#93c5fd;margin-bottom:6px;">EXHIBITED CODATA 2022 &amp; IAU 2012 CONSTANTS</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px;">' +
        constRows +
      "</div>" +
      '<div style="padding:10px;border-radius:9px;background:#020617;border:1px solid #1e293b;">' +
        '<div style="font-size:11px;font-weight:800;color:#fde68a;margin-bottom:6px;">STUDENT QUICK CHECK</div>' +
        '<div style="font-size:12px;color:#e2e8f0;margin-bottom:6px;">Why do astronauts float inside a station orbiting at 408 km?</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          '<button type="button" data-quiz="wrong" style="padding:6px 9px;border-radius:6px;border:1px solid #475569;background:#0f172a;color:#e2e8f0;font-size:11px;">Zero gravity at 408 km</button>' +
          '<button type="button" data-quiz="right" style="padding:6px 9px;border-radius:6px;border:1px solid #38bdf8;background:#0f172a;color:#e0f2fe;font-size:11px;">Continuous free fall around Earth</button>' +
        "</div>" +
        '<div id="hallQuizMsg" style="margin-top:6px;font-size:11px;color:#94a3b8;">Pick an answer to check.</div>' +
      "</div>";

    existing.querySelectorAll("[data-bay]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeBay = btn.getAttribute("data-bay");
        renderHall();
      });
    });

    var slider = document.getElementById("hallPpSlider");
    var readout = document.getElementById("hallPpReadout");
    if (slider && readout) {
      slider.addEventListener("input", function () {
        var ppWhole = Math.min(100, Math.max(0, Math.round(Number(slider.value))));
        readout.textContent = "pp = " + ppWhole + " (" + (ppWhole / 100).toFixed(2) + ")";
      });
    }

    existing.querySelectorAll("[data-quiz]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var msg = document.getElementById("hallQuizMsg");
        if (!msg) return;
        if (btn.getAttribute("data-quiz") === "right") {
          msg.style.color = "#4ade80";
          msg.textContent = "Correct: gravity at 408 km is still 8.66 m/s² (~88.3% of g_n), and orbital speed keeps the station falling around Earth's curve.";
        } else {
          msg.style.color = "#fca5a5";
          msg.textContent = "Not quite: gravity at 408 km is 8.66 m/s²—astronauts float because the station and crew fall together around Earth.";
        }
      });
    });
  }

  window.stationVisitorHall = { render: renderHall };
  new MutationObserver(renderHall).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-core7-view"]
  });
  document.addEventListener("DOMContentLoaded", renderHall);
})();
