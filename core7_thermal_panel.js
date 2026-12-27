(function () {
  if (window.__c7ThermalGridV2) return;
  window.__c7ThermalGridV2 = true;

  var STORAGE_KEY = "c7_hw_temp_c";

  function readSavedTemp() {
    try {
      var v = parseFloat(localStorage.getItem(STORAGE_KEY) || "");
      if (isFinite(v) && v > -20 && v < 120) return v;
    } catch (e) {}
    return null;
  }

  function readBarTelemetry() {
    var txt = (document.body && document.body.innerText) || "";
    var rate = txt.match(/([\d,]+(?:\.\d+)?)\s*b\/t/i);
    var temp = txt.match(/(-?\d+(?:\.\d+)?)\s*°\s*C/);
    var clock = txt.match(/(\d{2}:\d{2}:\d{2})\s*GMT/i);
    var gamma = txt.match(/[γy]\s*:\s*([0-9.]+)/);
    var qVal = txt.match(/Q\s*:\s*([0-9.]+%)/i);
    var mode = txt.match(/\[(AUTO:[A-Z0-9_-]+)\]/i);
    return {
      rate: rate ? rate[1] + " b/t" : "n/a",
      tempC: temp ? parseFloat(temp[1]) : null,
      clock: clock ? clock[1] + " GMT" : "n/a",
      gamma: gamma ? gamma[1] : "n/a",
      qVal: qVal ? qVal[1] : "n/a",
      mode: mode ? mode[1] : "AUTO"
    };
  }

  function statusFor(tempC, lagMs) {
    if ((tempC !== null && tempC >= 43) || lagMs >= 45) return ["THROTTLE GUARD", "#f87171"];
    if ((tempC !== null && tempC >= 39) || lagMs >= 20) return ["WARM", "#fbbf24"];
    return ["NOMINAL", "#34d399"];
  }

  function mount() {
    var old = document.getElementById("c7ThermalBox");
    if (old) old.remove();

    var card = document.createElement("section");
    card.id = "c7ThermalBox";
    card.style.cssText =
      "width:calc(100% - 16px);max-width:680px;margin:8px auto;padding:10px 12px;" +
      "box-sizing:border-box;border-radius:12px;background:#071426;" +
      "border:1px solid #1e3a5f;font-family:ui-monospace,monospace;color:#e2e8f0;";

    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;">' +
      '<strong style="font-size:11px;color:#7dd3fc;">THERMAL, DYNAMICS &amp; TIME MATRIX</strong>' +
      '<span id="c7ThState" style="font-size:10px;font-weight:800;color:#34d399;">NOMINAL</span>' +
      "</div>" +
      '<div id="c7ThGrid" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;"></div>' +
      '<div style="display:flex;gap:6px;align-items:center;margin-top:8px;">' +
      '<input id="c7ThInput" type="number" step="0.1" min="-10" max="100" placeholder="Override °C" ' +
      'aria-label="Sensor temperature in Celsius" ' +
      'style="width:110px;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:4px 6px;font-size:11px;" />' +
      '<button id="c7ThSave" type="button" style="padding:4px 9px;border-radius:6px;border:1px solid #38bdf8;background:#0c4a6e;color:#e0f2fe;font-size:10px;font-weight:700;cursor:pointer;">Set °C</button>' +
      "</div>";

    var anchor = Array.from(document.querySelectorAll("div, section")).find(function (el) {
      return el !== document.body && (el.innerText || "").indexOf("b/t") >= 0 && (el.innerText || "").indexOf("GMT") >= 0 && el.querySelectorAll("div").length <= 6;
    });
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(card, anchor.nextSibling);
    } else {
      document.body.insertBefore(card, document.body.firstChild);
    }

    var grid = card.querySelector("#c7ThGrid");
    var stateEl = card.querySelector("#c7ThState");
    var inp = card.querySelector("#c7ThInput");
    var saveBtn = card.querySelector("#c7ThSave");

    var saved = readSavedTemp();
    if (saved !== null) inp.value = saved.toFixed(1);

    saveBtn.addEventListener("click", function () {
      var v = parseFloat(inp.value);
      if (isFinite(v) && v > -20 && v < 120) {
        try { localStorage.setItem(STORAGE_KEY, String(v)); } catch (e) {}
      } else {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      }
      render();
    });

    var frames = 0;
    var fps = 60;
    var lastFpsTs = performance.now();
    var lagMs = 0;
    var lastTick = performance.now();

    function raf(now) {
      frames += 1;
      if (now - lastFpsTs >= 1000) {
        fps = Math.round((frames * 1000) / (now - lastFpsTs));
        frames = 0;
        lastFpsTs = now;
      }
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    function tile(label, value) {
      var box = document.createElement("div");
      box.style.cssText =
        "padding:6px 8px;border-radius:8px;background:#0d1f3a;border:1px solid #1e3a5f;min-width:0;";
      var k = document.createElement("div");
      k.style.cssText = "font-size:9px;color:#94a3b8;margin-bottom:2px;";
      k.textContent = label;
      var v = document.createElement("div");
      v.style.cssText = "font-size:11px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
      v.textContent = value;
      box.appendChild(k);
      box.appendChild(v);
      grid.appendChild(box);
    }

    function render() {
      grid.textContent = "";
      var bar = readBarTelemetry();
      var manual = readSavedTemp();
      var activeC = manual !== null ? manual : bar.tempC;
      var isoNow = new Date().toISOString().slice(11, 19) + "Z";

      tile("TEMP (°C)", activeC !== null ? activeC.toFixed(1) + " °C" : "n/a");
      tile("TEMP (SI K)", activeC !== null ? (activeC + 273.15).toFixed(2) + " K" : "n/a");
      tile("NODE CLOCK", bar.clock);
      tile("ISO 8601 UTC", isoNow);
      tile("THROUGHPUT", bar.rate);
      tile("GAMMA (γ)", bar.gamma);
      tile("Q FACTOR", bar.qVal);
      tile("ROUTE MODE", bar.mode);
      tile("FRAME RATE", fps + " fps");
      tile("LOOP LAG", lagMs.toFixed(1) + " ms");
      var prevC = window.__c7PrevTempC;
      var deltaMk = (activeC !== null && typeof prevC === "number") ? ((activeC - prevC) * 1000).toFixed(0) + " mK" : "0 mK";
      if (activeC !== null) window.__c7PrevTempC = activeC;
      var fluxVal = typeof window.computeFlux === "function" ? (function () {
        try {
          var r = window.computeFlux(activeC || 0);
          if (typeof r === "number" && isFinite(r)) return r.toFixed(2) + " W/m";
          var gNow = parseFloat(String(bar.gamma || "0.87"));
          return (activeC !== null && isFinite(gNow)) ? ((activeC + 273.15) * gNow * 0.01).toFixed(2) + " W/m" : "n/a";
        } catch (e) { return "n/a"; }
      })() : (activeC !== null && isFinite(gNum) ? ((activeC + 273.15) * gNum * 0.01).toFixed(2) + " W/m" : "n/a");
      /* __c7LiveDerivativeFallback */
      var btNum = parseFloat(String(bar.rate || "").replace(/[^0-9.]/g, ""));
      var gNum = parseFloat(String(bar.gamma || ""));
      var prevG = typeof window.__c7PrevGamma === "number" ? window.__c7PrevGamma : gNum;
      var prevBt = typeof window.__c7PrevBt === "number" ? window.__c7PrevBt : btNum;
      if (isFinite(gNum)) window.__c7PrevGamma = gNum;
      if (isFinite(btNum)) window.__c7PrevBt = btNum;
      var omegaVal = typeof window.dOmegaDt === "number"
        ? window.dOmegaDt.toFixed(3)
        : (isFinite(gNum) && isFinite(prevG) ? (gNum - prevG).toFixed(3) + " /s" : "n/a");
      var dv2Val = typeof window.dV2dt === "number"
        ? window.dV2dt.toFixed(3)
        : (isFinite(btNum) && isFinite(prevBt) ? (btNum - prevBt).toFixed(1) + " b/ts" : "n/a");
      var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      var rttMs = typeof window.currentRoundTripTime === "number"
        ? (window.currentRoundTripTime * 1000).toFixed(0) + " ms"
        : (conn && typeof conn.rtt === "number" ? conn.rtt + " ms" : "n/a");
      var heals = typeof window.healAttempts === "number" ? String(window.healAttempts) : "0";
      tile("DELTA T (mK)", deltaMk);
      tile("FLUX (W/m)", fluxVal);
      tile("dOmega/dt", omegaVal);
      tile("dV2/dt", dv2Val);
      tile("RTT (ms)", rttMs);
      tile("HEAL COUNT", heals);

      var st = statusFor(activeC, lagMs);
      stateEl.textContent = st[0];
      stateEl.style.color = st[1];
    }

    setInterval(function () {
      var now = performance.now();
      lagMs = Math.max(0, now - lastTick - 1000);
      lastTick = now;
      render();
    }, 1000);

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mount, 250); });
  } else {
    setTimeout(mount, 250);
  }
  setTimeout(mount, 1000);
})();

/* c7-thermal-twoline-v2 */
(function () {
  function applyTopTwoLineThermal() {
    var old = document.getElementById("c7ThermalTwoLineCss");
    if (old) old.remove();
    var st = document.createElement("style");
    st.id = "c7ThermalTwoLineCss";
    st.textContent =
      "#c7ThermalBox{display:block !important;width:calc(100% - 8px) !important;max-width:100% !important;margin:2px auto 4px !important;padding:3px 5px !important;border-radius:8px !important;}" +
      "#c7ThermalBox > div:first-child{display:none !important;}" +
      "#c7ThermalBox > div:last-child{display:none !important;}" +
      "#c7ThGrid{display:grid !important;grid-template-rows:repeat(2,auto) !important;grid-auto-flow:column !important;grid-auto-columns:max-content !important;gap:2px 4px !important;overflow-x:auto !important;-webkit-overflow-scrolling:touch !important;scrollbar-width:none !important;}" +
      "#c7ThGrid::-webkit-scrollbar{display:none !important;}" +
      "#c7ThGrid > div{display:inline-flex !important;flex-direction:row !important;align-items:baseline !important;gap:3px !important;padding:1px 5px !important;border-radius:4px !important;margin:0 !important;}" +
      "#c7ThGrid > div > div:first-child{font-size:8px !important;margin:0 !important;white-space:nowrap !important;}" +
      "#c7ThGrid > div > div:last-child{font-size:9px !important;white-space:nowrap !important;overflow:visible !important;}" +
      "#c7DrawerThermal{display:none !important;}";
    document.head.appendChild(st);

    var box = document.getElementById("c7ThermalBox");
    var bar = document.getElementById("c7HomepageAccessCard");
    if (!box) return;
    if (bar && bar.parentElement === document.body) {
      if (bar.nextSibling !== box) {
        document.body.insertBefore(box, bar.nextSibling);
      }
    } else if (document.body.firstChild !== box) {
      document.body.insertBefore(box, document.body.firstChild);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(applyTopTwoLineThermal, 300); });
  } else {
    setTimeout(applyTopTwoLineThermal, 300);
  }
  setTimeout(applyTopTwoLineThermal, 1100);
  setTimeout(applyTopTwoLineThermal, 2000);
})();
