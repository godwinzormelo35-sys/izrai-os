/* Extracted from 24d9f03:index.html (10315..10358) */
  function openControlStationOnly(keyHint) {
    var key = keyHint || "controlstation";
    document.documentElement.setAttribute("data-core7-view", key);
    var hs = document.getElementById("homeScreen");
    if (hs) hs.style.display = "none";
    var host = document.getElementById("activeScreen");
    if (host) {
      var entry =
        window.SCREENS &&
        (window.SCREENS[key] ||
          window.SCREENS.controlstation ||
          window.SCREENS.control_station ||
          window.SCREENS.control ||
          window.SCREENS.missionControl);
      if (entry && typeof entry.html === "string" && entry.html.trim()) {
        host.innerHTML = entry.html;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="controlStation" i], [id*="control_station" i], [id*="missionControl" i], [data-screen*="control" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderControlStation === "function") {
        window.renderControlStation();
      } else if (typeof window.openMissionControl === "function") {
        window.openMissionControl();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Control Station error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

window.openControlStationOnly = openControlStationOnly;

/* CONTROL_EXT_START */
(function () {
  var auditLog = [];
  var lastChainHash = "0".repeat(64);
  var armedCommand = null;

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function readTelemetry() {
    var ctl = typeof document !== "undefined" ? document.getElementById("ctlTempK") : null;
    var parsedK = ctl ? parseFloat(ctl.value) : NaN;
    var tC = Number.isFinite(parsedK) && parsedK >= 0
      ? Number((parsedK - 273.15).toFixed(2))
      : (typeof window.tempC === "number" && Number.isFinite(window.tempC) ? window.tempC : 35.0);
    var tK = Number((tC + 273.15).toFixed(2));
    var qLoad = typeof window.qLoad === "number" && Number.isFinite(window.qLoad) ? window.qLoad : 12.0;
    var pLoss = typeof window.pLoss === "number" && Number.isFinite(window.pLoss) ? window.pLoss : 0.35;
    var tau = typeof window.tau === "number" && Number.isFinite(window.tau) ? window.tau : 0.25;
    var gamma = window.ZML_LIVE_FEED && typeof window.ZML_LIVE_FEED.gamma === "number"
      ? window.ZML_LIVE_FEED.gamma
      : null;
    var beta = gamma === null ? null : (gamma >= 0.497 ? 1.0 : (gamma >= 0.275 ? 0.5 : 0.0));
    var relayMode = beta === null ? "local" : (beta === 1.0 ? "DIRECT" : (beta === 0.5 ? "SAVER" : "HOLD"));
    return {
      utc: new Date().toISOString(),
      tempC: tC,
      tempK: tK,
      qLoad: qLoad,
      qStep: 4.2,
      qWipeLimit: 49.7,
      qAlarm: qLoad >= 49.7,
      pLoss: pLoss,
      tau: tau,
      gamma: gamma,
      beta: beta,
      relayMode: relayMode
    };
  }

  function armInterlock(commandName) {
    var name = String(commandName || "").trim();
    if (!name) return { armed: false, command: null };
    armedCommand = { command: name, armedAt: new Date().toISOString() };
    return { armed: true, command: name, armedAt: armedCommand.armedAt };
  }

  async function executeInterlock(commandName) {
    var name = String(commandName || "").trim();
    if (!armedCommand || armedCommand.command !== name) {
      return { executed: false, reason: "interlock-not-armed" };
    }
    armedCommand = null;
    var entry = await recordSnapshot("cmd:" + name);
    return { executed: true, command: name, entry: entry };
  }

  async function recordSnapshot(eventLabel) {
    var snap = readTelemetry();
    var payload = {
      seq: auditLog.length + 1,
      event: String(eventLabel || "telemetry").trim(),
      prevHash: lastChainHash,
      telemetry: snap
    };
    var digest = await sha256Hex(JSON.stringify(payload));
    payload.sha256 = digest;
    lastChainHash = digest;
    auditLog.push(payload);
    return payload;
  }

  function saveAuditOffline() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve({ stored: false, reason: "no-indexedDB", count: auditLog.length });
        return;
      }
      var req = indexedDB.open("c7_mcsfeas_audit", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("snapshots")) {
          req.result.createObjectStore("snapshots", { keyPath: "sha256" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction("snapshots", "readwrite");
        var store = tx.objectStore("snapshots");
        auditLog.forEach(function (item) { store.put(item); });
        tx.oncomplete = function () { db.close(); resolve({ stored: true, count: auditLog.length }); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      };
    });
  }

  function exportAuditJson() {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      chainHead: lastChainHash,
      count: auditLog.length,
      snapshots: auditLog
    }, null, 2);
  }

  window.CONTROL_PRO = Object.freeze({
    readTelemetry: readTelemetry,
    armInterlock: armInterlock,
    executeInterlock: executeInterlock,
    recordSnapshot: recordSnapshot,
    saveAuditOffline: saveAuditOffline,
    exportAuditJson: exportAuditJson,
    listAudit: function () { return auditLog.slice(); }
  });
})();
/* CONTROL_EXT_END */
