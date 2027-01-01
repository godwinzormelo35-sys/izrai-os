/* === ZUMS / MISSION CONTROL AUTONOMOUS RADIO & LIVE TELEMETRY BROADCAST === */
(function () {
  if (window.__ZUMC_AUTO_BROADCAST_ACTIVE__) return;
  window.__ZUMC_AUTO_BROADCAST_ACTIVE__ = true;

  const FALLBACK_CATALOG = [
    { order: 1, stop: "Stop 1/6: Classical Bulk Phases", category: "Classical States", name: "Solid", symbol_or_scope: "Crystalline & Amorphous", definition: "Fixed volume and shape from strong interparticle binding.", interpretation: "Baseline reference phase for specific gravity (SG)." },
    { order: 2, stop: "Stop 1/6: Classical Bulk Phases", category: "Classical States", name: "Liquid", symbol_or_scope: "Incompressible Fluid", definition: "Fixed volume that flows to match its container.", interpretation: "Links SG relative to water (1000 kg/m^3) to transport." },
    { order: 3, stop: "Stop 1/6: Classical Bulk Phases", category: "Classical States", name: "Gas", symbol_or_scope: "Compressible Fluid", definition: "Expands to fill available volume with no fixed shape.", interpretation: "Governs ATMO and low-density SG benchmarks." },
    { order: 4, stop: "Stop 2/6: Ionized & High-Energy Media", category: "Ionized States", name: "Plasma", symbol_or_scope: "Quasi-neutral Ionized Gas", definition: "Unbound electrons and positive ions shaped by EM fields.", interpretation: "Dominates stellar envelopes and space weather telemetry." },
    { order: 5, stop: "Stop 2/6: Ionized & High-Energy Media", category: "Ionized States", name: "Ions & Free Radicals", symbol_or_scope: "Charged & Unpaired Species", definition: "Atoms or molecules with net charge or unpaired electrons.", interpretation: "Primary targets for mass-to-charge (m/z) separation." },
    { order: 6, stop: "Stop 3/6: Quantum & Ultracold Phases", category: "Quantum States", name: "Bose-Einstein Condensate", symbol_or_scope: "BEC (Integer Spin)", definition: "Ultracold bosons occupying one macroscopic quantum state.", interpretation: "Shows wave-matter coherence at nanokelvin scales." },
    { order: 7, stop: "Stop 3/6: Quantum & Ultracold Phases", category: "Quantum States", name: "Fermionic Condensate & Superfluid", symbol_or_scope: "Zero-Viscosity Fluid", definition: "Flows without viscous loss below critical temperature.", interpretation: "Tests frictionless macroscopic quantum momentum." },
    { order: 8, stop: "Stop 3/6: Quantum & Ultracold Phases", category: "Quantum States", name: "Superconductor", symbol_or_scope: "Zero DC Resistance", definition: "Conducts DC without resistance and expels magnetic flux.", interpretation: "Anchors high-field spectrometer magnets." },
    { order: 9, stop: "Stop 4/6: Deep-Space Mass Spectrometry (m/z)", category: "Atomic & Molecular Species", name: "Elements & Isotopes", symbol_or_scope: "Z = 1 (H) to Z = 118 (Og)", definition: "Nuclides defined by proton (Z) and neutron (N) counts.", interpretation: "Resolves origins and fractionation via m/z." },
    { order: 10, stop: "Stop 4/6: Deep-Space Mass Spectrometry (m/z)", category: "Atomic & Molecular Species", name: "Hydrocarbons, Organics & Bio-Water", symbol_or_scope: "C-H & H2O Phases", definition: "Carbon frameworks and aqueous media for prebiotic chemistry.", interpretation: "Connects interstellar clouds to BIO_WATER metrics." },
    { order: 11, stop: "Stop 5/6: Condensed Materials & Earth Shells", category: "Condensed & Planetary", name: "Metals, Alloys, Minerals & Polymers", symbol_or_scope: "Lithosphere & Hardware", definition: "Metallic, ionic, covalent, and macromolecular solids.", interpretation: "Maps into EARTH, SHELLS, and MASTER_SG_DB." },
    { order: 12, stop: "Stop 5/6: Condensed Materials & Earth Shells", category: "Condensed & Planetary", name: "Colloids & Amorphous Glasses", symbol_or_scope: "Dispersed & Disordered", definition: "Multi-phase dispersions and non-crystalline solids.", interpretation: "Bridges aerosols, gels, magmas, and silicate glasses." },
    { order: 13, stop: "Stop 6/6: Extreme & Cosmic Matter", category: "Extreme & Cosmological", name: "Degenerate Matter & Quark-Gluon Plasma", symbol_or_scope: "Compact & Deconfined QCD", definition: "Supported by degeneracy pressure or deconfined quarks/gluons.", interpretation: "High-density frontier beyond atomic compression." },
    { order: 14, stop: "Stop 6/6: Extreme & Cosmic Matter", category: "Extreme & Cosmological", name: "Antimatter & Dark Matter", symbol_or_scope: "Reversed-Charge & Non-Baryonic", definition: "Antiparticles alongside gravitationally inferred dark matter.", interpretation: "Completes the inventory from traps to galactic halos." }
  ];

  const INTERVAL_MS = 8000;
  let idx = 0;
  let cycle = 1;
  let timer = null;
  let voiceEnabled = true;

  function getCatalog() {
    const list = window.ZUMS_MATTER_CATALOG;
    return Array.isArray(list) && list.length ? list : FALLBACK_CATALOG;
  }

  let activeUtterances = [];
  let watchdog = null;

  function pickVoice() {
    if (typeof window.speechSynthesis === "undefined") return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang === "en-GB" && v.localService) ||
      voices.find((v) => v.lang && v.lang.startsWith("en") && v.localService) ||
      voices.find((v) => v.lang && v.lang.startsWith("en")) ||
      null
    );
  }

  function scheduleNext(delayMs) {
    if (timer) clearTimeout(timer);
    if (watchdog) clearTimeout(watchdog);
    timer = setTimeout(tick, delayMs);
  }

  function speakChunks(chunks, onDone) {
    if (!voiceEnabled || typeof window.speechSynthesis === "undefined") {
      onDone(false);
      return;
    }
    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      activeUtterances = [];
      const voice = pickVoice();
      let pos = 0;
      let started = false;

      if (watchdog) clearTimeout(watchdog);
      watchdog = setTimeout(function () {
        if (!started) onDone(false);
      }, 2200);

      function nextChunk() {
        if (!voiceEnabled) {
          onDone(false);
          return;
        }
        if (pos >= chunks.length) {
          onDone(true);
          return;
        }
        const u = new SpeechSynthesisUtterance(chunks[pos++]);
        u.lang = (voice && voice.lang) || "en-GB";
        if (voice) u.voice = voice;
        u.rate = 0.96;
        u.pitch = 1.0;
        u.onstart = function () {
          started = true;
          if (watchdog) clearTimeout(watchdog);
        };
        u.onend = function () {
          setTimeout(nextChunk, 220);
        };
        u.onerror = function () {
          onDone(false);
        };
        activeUtterances.push(u);
        synth.speak(u);
      }

      nextChunk();
    } catch (_) {
      onDone(false);
    }
  }

  function buildPacket() {
    const catalog = getCatalog();
    const item = catalog[idx % catalog.length];
    const ts = new Date().toISOString();
    const packet = {
      timestamp_iso: ts,
      cycle: cycle,
      sequence: `${item.order}/${catalog.length}`,
      stop: item.stop,
      category: item.category,
      name: item.name,
      scope: item.symbol_or_scope,
      definition: item.definition,
      interpretation: item.interpretation,
      formula: window.zmFormula || "Z_M = k(SG * PP * R)(D / (L * f)) * G^n"
    };
    window.ZUMC_LAST_TELEMETRY = packet;
    window.dispatchEvent(new CustomEvent("zumc:telemetry", { detail: packet }));
    if (typeof window.zumsLogResult === "function") {
      window.zumsLogResult("AUTO RADIO TELEMETRY", `[${ts}] ${packet.sequence} ${packet.name} (${packet.stop})`);
    }
    return packet;
  }

  function mount() {
    let card = document.getElementById("zumcAutoBroadcastCard");
    if (!card) {
      card = document.createElement("section");
      card.id = "zumcAutoBroadcastCard";
      card.setAttribute("aria-live", "polite");
      card.style.cssText =
        "margin:12px auto;padding:12px;max-width:100%;border:1px solid #38bdf8;border-radius:8px;background:#020617;color:#e2e8f0;font-family:monospace;font-size:12px;line-height:1.45;box-sizing:border-box;";
      document.body.appendChild(card);
    }

    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
      '<strong style="color:#38bdf8;">AUTONOMOUS RADIO & LIVE TELEMETRY [SMOOTH VOICE]</strong>' +
      '<button id="zumcVoiceToggleBtn" type="button" style="background:#0f172a;color:#7dd3fc;border:1px solid #38bdf8;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">Voice: AUTO</button>' +
      "</div>" +
      '<div id="zumcAutoBroadcastBody" style="overflow-wrap:break-word;"></div>';

    const btn = document.getElementById("zumcVoiceToggleBtn");
    const out = document.getElementById("zumcAutoBroadcastBody");

    btn.addEventListener("click", function () {
      voiceEnabled = !voiceEnabled;
      btn.textContent = voiceEnabled ? "Voice: AUTO" : "Voice: MUTED";
      if (!voiceEnabled && typeof window.speechSynthesis !== "undefined") {
        window.speechSynthesis.cancel();
      } else {
        scheduleNext(150);
      }
    });

    function tick() {
      const p = buildPacket();
      out.innerHTML =
        `<div><b>UTC ISO 8601:</b> ${p.timestamp_iso} | <b>Cycle:</b> ${p.cycle} | <b>Item:</b> ${p.sequence}</div>` +
        `<div><b>Tour Stop:</b> ${p.stop} (${p.category})</div>` +
        `<div><b>Matter:</b> ${p.name} — ${p.scope}</div>` +
        `<div><b>Definition:</b> ${p.definition}</div>` +
        `<div><b>Interpretation:</b> ${p.interpretation}</div>` +
        `<div><b>Formula Lock:</b> ${p.formula}</div>`;

      idx += 1;
      if (idx % getCatalog().length === 0) {
        cycle += 1;
      }

      speakChunks([p.stop, p.name, p.definition, p.interpretation], function (spokeCleanly) {
        scheduleNext(spokeCleanly ? 1200 : INTERVAL_MS);
      });
    }

    tick();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
/* === ZUMS PUBLIC ORBITAL TELEMETRY FEED === */
(function () {
  const PUBLIC_FEEDS = [
    {
      id: "ISS-25544",
      label: "International Space Station (NORAD 25544)",
      url: "https://api.wheretheiss.at/v1/satellites/25544"
    }
  ];

  window.ZUMC_ORBITAL_STATUS = {
    source: "pending",
    updated_iso: null,
    satellites: []
  };

  async function pollPublicOrbitalFeeds() {
    const results = [];
    for (const feed of PUBLIC_FEEDS) {
      try {
        const res = await fetch(feed.url, { cache: "no-store" });
        if (!res.ok) continue;
        const d = await res.json();
        results.push({
          id: feed.id,
          label: feed.label,
          lat: Number(d.latitude).toFixed(4),
          lon: Number(d.longitude).toFixed(4),
          altitude_km: Number(d.altitude).toFixed(2),
          velocity_kmh: Number(d.velocity).toFixed(1),
          visibility: d.visibility || "unknown"
        });
      } catch (_) {
        // Keep last valid state when offline or rate-limited
      }
    }

    window.ZUMC_ORBITAL_STATUS = {
      source: results.length ? "live-public-api" : "offline-fallback",
      updated_iso: new Date().toISOString(),
      satellites: results
    };

    const body = document.getElementById("zumcAutoBroadcastBody");
    if (body) {
      let row = document.getElementById("zumcOrbitalRow");
      if (!row) {
        row = document.createElement("div");
        row.id = "zumcOrbitalRow";
        row.style.marginTop = "4px";
        body.parentNode.appendChild(row);
      }
      if (results.length) {
        const s = results[0];
        row.innerHTML =
          `<b>Public Orbital Feed:</b> ${s.label} | ` +
          `Lat ${s.lat}°, Lon ${s.lon}° | Alt ${s.altitude_km} km | ` +
          `${s.velocity_kmh} km/h (${s.visibility})`;
      } else {
        row.innerHTML =
          "<b>Public Orbital Feed:</b> Offline / unreachable (showing local ZUMS catalog only)";
      }
    }
  }

  pollPublicOrbitalFeeds();
  setInterval(pollPublicOrbitalFeeds, 30000);
})();
/* === ZUMS CELESTRAK PUBLIC GROUP SUMMARY === */
(function () {
  const GROUPS = [
    { key: "stations", label: "Space Stations" },
    { key: "weather", label: "Weather Satellites" },
    { key: "resource", label: "Earth Resources" }
  ];

  async function pollCelestrakGroups() {
    const summary = [];
    for (const g of GROUPS) {
      const url = `https://celestrak.org/NORAD/elements/gp.php?GROUP=${g.key}&FORMAT=json`;
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) continue;
        const rows = await res.json();
        if (Array.isArray(rows)) {
          summary.push({
            group: g.key,
            label: g.label,
            count: rows.length,
            sample: rows.slice(0, 3).map((r) => `${r.OBJECT_NAME} (${r.NORAD_CAT_ID})`)
          });
        }
      } catch (_) {
        // Skip unreachable group while keeping ISS feed active
      }
    }
    window.ZUMC_CELESTRAK_GROUPS = {
      updated_iso: new Date().toISOString(),
      groups: summary
    };
    const row = document.getElementById("zumcOrbitalRow");
    if (row && summary.length) {
      let extra = document.getElementById("zumcCelestrakRow");
      if (!extra) {
        extra = document.createElement("div");
        extra.id = "zumcCelestrakRow";
        extra.style.marginTop = "2px";
        row.parentNode.appendChild(extra);
      }
      extra.innerHTML =
        "<b>CelesTrak Public Groups:</b> " +
        summary.map((x) => `${x.label}: ${x.count}`).join(" | ");
    }
  }

  pollCelestrakGroups();
  setInterval(pollCelestrakGroups, 1800000);
})();
