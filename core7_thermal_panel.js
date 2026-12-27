(function () {
  if (window.__c7ThermalPanelLoaded) return;
  window.__c7ThermalPanelLoaded = true;

  var STORAGE_KEY = "c7_hw_temp_c";

  function readSavedTemp() {
    try {
      var v = parseFloat(localStorage.getItem(STORAGE_KEY) || "");
      if (isFinite(v) && v > -20 && v < 120) return v;
    } catch (e) {}
    return null;
  }

  function scrapeBarTemp() {
    var txt = (document.body && document.body.innerText) || "";
    var m = txt.match(/(-?\d+(?:\.\d+)?)\s*°\s*C/);
    return m ? parseFloat(m[1]) : null;
  }

  function stateLabel(tempC, lagMs) {
    if ((tempC !== null && tempC >= 43) || lagMs >= 45) return ["THROTTLE GUARD", "#f87171"];
    if ((tempC !== null && tempC >= 39) || lagMs >= 20) return ["WARM / ELEVATED", "#fbbf24"];
    return ["NOMINAL", "#34d399"];
  }

  function mount() {
    var host = document.getElementById("c7IsoCodataBox") || document.getElementById("c7HomepageAccessCard");
    if (!host || document.getElementById("c7ThermalBox")) return;

    var box = document.createElement("div");
    box.id = "c7ThermalBox";
    box.style.cssText =
      "margin-top:8px;padding-top:8px;border-top:1px solid #1e3a5f;" +
      "font-family:ui-monospace,monospace;font-size:11px;color:#cbd5e1;";

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
      '<span style="color:#94a3b8;font-size:10px;">AUTO THERMAL ENGINE (SI: K / °C)</span>' +
      '<strong id="c7ThState" style="font-size:10px;color:#34d399;">NOMINAL</strong>' +
      "</div>" +
      '<div id="c7ThRows" style="display:flex;flex-direction:column;gap:2px;"></div>' +
      '<div style="display:flex;gap:6px;align-items:center;margin-top:6px;">' +
      '<input id="c7ThInput" type="number" step="0.1" min="-10" max="100" placeholder="Battery °C" ' +
      'aria-label="Measured battery temperature in Celsius" ' +
      'style="width:105px;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:6px;padding:3px 6px;font-size:11px;" />' +
      '<button id="c7ThSave" type="button" style="padding:4px 8px;border-radius:6px;border:1px solid #38bdf8;background:#0c4a6e;color:#e0f2fe;font-size:10px;font-weight:700;cursor:pointer;">Set °C</button>' +
      "</div>";

    host.appendChild(box);

    var rowsEl = box.querySelector("#c7ThRows");
    var stateEl = box.querySelector("#c7ThState");
    var inp = box.querySelector("#c7ThInput");
    var saveBtn = box.querySelector("#c7ThSave");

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

    function rafLoop(now) {
      frames += 1;
      if (now - lastFpsTs >= 1000) {
        fps = Math.round((frames * 1000) / (now - lastFpsTs));
        frames = 0;
        lastFpsTs = now;
      }
      requestAnimationFrame(rafLoop);
    }
    requestAnimationFrame(rafLoop);

    setInterval(function () {
      var now = performance.now();
      lagMs = Math.max(0, now - lastTick - 1000);
      lastTick = now;
      render();
    }, 1000);

    function addRow(k, v) {
      var row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px solid #0f223d;";
      var left = document.createElement("span");
      left.style.color = "#38bdf8";
      left.textContent = k;
      var right = document.createElement("span");
      right.textContent = v;
      row.appendChild(left);
      row.appendChild(right);
      rowsEl.appendChild(row);
    }

    function render() {
      rowsEl.textContent = "";
      var manualC = readSavedTemp();
      var barC = scrapeBarTemp();
      var activeC = manualC !== null ? manualC : barC;
      var sourceTag = manualC !== null ? "sensor input" : (barC !== null ? "telemetry bar" : "proxy only");

      if (activeC !== null) {
        addRow("Temp (°C)", activeC.toFixed(1) + " °C (" + sourceTag + ")");
        addRow("Temp (SI K)", (activeC + 273.15).toFixed(2) + " K");
      } else {
        addRow("Temp (°C / K)", "Enter Termux battery °C");
      }

      addRow("Frame rate", fps + " fps");
      addRow("Loop lag", lagMs.toFixed(1) + " ms");
      addRow("CPU threads", String(navigator.hardwareConcurrency || "n/a"));

      if (performance && performance.memory && performance.memory.usedJSHeapSize) {
        var usedMb = (performance.memory.usedJSHeapSize / 1048576).toFixed(1);
        var limMb = (performance.memory.jsHeapSizeLimit / 1048576).toFixed(0);
        addRow("JS heap", usedMb + " / " + limMb + " MB");
      }

      var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn) {
        addRow("Radio / RTT", (conn.effectiveType || "n/a") + " • " + (conn.rtt || 0) + " ms");
      }

      var st = stateLabel(activeC, lagMs);
      stateEl.textContent = st[0];
      stateEl.style.color = st[1];
    }

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mount, 500); });
  } else {
    setTimeout(mount, 500);
  }
  setTimeout(mount, 1400);
})();
