

/* CULTURE_EXT_START */
(function () {
  var entries = [];

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  async function addRecord(opts) {
    var o = opts || {};
    var text = String(o.originalText || "").trim();
    var rec = {
      id: "cul-" + (entries.length + 1),
      category: String(o.category || "oral-history"),
      region: String(o.region || "").trim(),
      language: String(o.language || "en").trim(),
      custodian: String(o.custodian || "").trim(),
      license: String(o.license || "").trim(),
      originalText: text,
      translation: String(o.translation || "").trim(),
      sampleRateHz: Number.isFinite(o.sampleRateHz) ? o.sampleRateHz : null,
      sha256: await sha256Hex(text + "|" + (o.region || "")),
      revisions: [{ text: text, at: new Date().toISOString() }],
      createdAt: new Date().toISOString()
    };
    entries.push(rec);
    return rec;
  }

  function listRecords(region) {
    var r = String(region || "").trim().toLowerCase();
    return entries.filter(function (e) {
      return !r || e.region.toLowerCase().indexOf(r) !== -1;
    });
  }

  window.CULTURE_PRO = Object.freeze({
    addRecord: addRecord,
    listRecords: listRecords
  });
})();
/* CULTURE_EXT_END */
