

/* CULTURE_EXT_START */
(function () {
  var entries = [];
  var CULINARY_SI = new Set(["g", "kg", "mL", "L", "K", "s", "min", "h"]);

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function parseSiQuantities(text) {
    var rx = /\b(\d+(?:\.\d+)?)\s+([A-Za-z]+)\b/g;
    var list = [];
    var m;
    while ((m = rx.exec(String(text || ""))) !== null) {
      list.push({ value: Number(m[1]), unit: m[2], siValid: CULINARY_SI.has(m[2]) });
    }
    return list;
  }

  async function addRecord(opts) {
    var o = opts || {};
    var originalText = String(o.originalText || "").trim();
    var sampleRateHz = Number(o.sampleRateHz);
    var bitDepth = Number(o.bitDepth);
    var rec = {
      id: "cul-" + (entries.length + 1) + "-" + Date.now(),
      category: String(o.category || "oral-history"),
      region: String(o.region || "").trim(),
      language: String(o.language || "en").trim(),
      custodian: String(o.custodian || "").trim(),
      license: String(o.license || "").trim(),
      instrument: String(o.instrument || "").trim() || null,
      tuningHz: Number.isFinite(Number(o.tuningHz)) && o.tuningHz !== "" ? Number(o.tuningHz) : null,
      sampleRateHz: Number.isFinite(sampleRateHz) && sampleRateHz > 0 ? sampleRateHz : null,
      bitDepth: Number.isFinite(bitDepth) && bitDepth > 0 ? bitDepth : null,
      originalText: originalText,
      translation: String(o.translation || "").trim(),
      quantities: parseSiQuantities(originalText),
      sha256: await sha256Hex(originalText + "|" + (o.region || "") + "|" + (o.custodian || "")),
      revisions: [{ text: originalText, at: new Date().toISOString() }],
      createdAt: new Date().toISOString()
    };
    entries.push(rec);
    return rec;
  }

  function editRecord(id, nextText) {
    var rec = entries.find(function (e) { return e.id === id; });
    if (!rec) return null;
    rec.originalText = String(nextText || "").trim();
    rec.quantities = parseSiQuantities(rec.originalText);
    rec.revisions.push({ text: rec.originalText, at: new Date().toISOString() });
    return rec;
  }

  function exportTranscriptVtt(id) {
    var rec = entries.find(function (e) { return e.id === id; }) || entries[entries.length - 1];
    if (!rec) return "WEBVTT\n";
    var cueText = rec.translation ? rec.originalText + "\n" + rec.translation : rec.originalText;
    var cues = [{ start: "00:00:00.000", end: "00:00:15.000", text: cueText }];
    if (window.CORE7_I18N && typeof window.CORE7_I18N.buildWebVtt === "function") {
      return window.CORE7_I18N.buildWebVtt(cues);
    }
    return "WEBVTT\n\n1\n00:00:00.000 --> 00:00:15.000\n" + cueText + "\n";
  }

  function listRecords(region, category) {
    var r = String(region || "").trim().toLowerCase();
    var c = String(category || "").trim().toLowerCase();
    return entries.filter(function (e) {
      var okR = !r || e.region.toLowerCase().indexOf(r) !== -1;
      var okC = !c || e.category.toLowerCase() === c;
      return okR && okC;
    });
  }

  function saveArchiveOffline() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve({ stored: false, reason: "no-indexedDB", count: entries.length });
        return;
      }
      var req = indexedDB.open("c7_culture_archive", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("records")) {
          req.result.createObjectStore("records", { keyPath: "id" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction("records", "readwrite");
        var store = tx.objectStore("records");
        entries.forEach(function (item) { store.put(item); });
        tx.oncomplete = function () { db.close(); resolve({ stored: true, count: entries.length }); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      };
    });
  }

  window.CULTURE_PRO = Object.freeze({
    addRecord: addRecord,
    editRecord: editRecord,
    exportTranscriptVtt: exportTranscriptVtt,
    listRecords: listRecords,
    saveArchiveOffline: saveArchiveOffline
  });
})();
/* CULTURE_EXT_END */
