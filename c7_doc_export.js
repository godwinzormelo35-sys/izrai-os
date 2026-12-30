(function () {
  if (window._c7DocExportLoaded) return;
  window._c7DocExportLoaded = true;

  var CRC_TABLE = new Uint32Array(256);
  for (var i = 0; i < 256; i++) {
    var c = i;
    for (var j = 0; j < 8; j++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    CRC_TABLE[i] = c >>> 0;
  }

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function utf8(str) {
    return new TextEncoder().encode(String(str || ""));
  }

  function xmlEsc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function u16(arr, off, val) {
    arr[off] = val & 0xff;
    arr[off + 1] = (val >>> 8) & 0xff;
  }

  function u32(arr, off, val) {
    arr[off] = val & 0xff;
    arr[off + 1] = (val >>> 8) & 0xff;
    arr[off + 2] = (val >>> 16) & 0xff;
    arr[off + 3] = (val >>> 24) & 0xff;
  }

  function buildZip(entries) {
    var locals = [];
    var centrals = [];
    var offset = 0;
    for (var i = 0; i < entries.length; i++) {
      var nameBytes = utf8(entries[i].name);
      var dataBytes = (entries[i].data instanceof Uint8Array) ? entries[i].data : utf8(entries[i].data);
      var crc = crc32(dataBytes);
      var lh = new Uint8Array(30 + nameBytes.length);
      u32(lh, 0, 0x04034b50);
      u16(lh, 4, 20);
      u32(lh, 14, crc);
      u32(lh, 18, dataBytes.length);
      u32(lh, 22, dataBytes.length);
      u16(lh, 26, nameBytes.length);
      lh.set(nameBytes, 30);
      locals.push(lh, dataBytes);

      var ch = new Uint8Array(46 + nameBytes.length);
      u32(ch, 0, 0x02014b50);
      u16(ch, 4, 20);
      u16(ch, 6, 20);
      u32(ch, 16, crc);
      u32(ch, 20, dataBytes.length);
      u32(ch, 24, dataBytes.length);
      u16(ch, 28, nameBytes.length);
      u32(ch, 42, offset);
      ch.set(nameBytes, 46);
      centrals.push(ch);
      offset += lh.length + dataBytes.length;
    }
    var cdSize = 0;
    for (var k = 0; k < centrals.length; k++) cdSize += centrals[k].length;
    var end = new Uint8Array(22);
    u32(end, 0, 0x06054b50);
    u16(end, 8, entries.length);
    u16(end, 10, entries.length);
    u32(end, 12, cdSize);
    u32(end, 16, offset);
    return new Blob(locals.concat(centrals, [end]), { type: "application/zip" });
  }

  function readWords() {
    var field = document.querySelector("#c7LyricsInput, textarea, input[type='text']");
    var raw = field ? String(field.value || "").trim() : "";
    return raw || "ZormeLo CoRe7 Document";
  }

  function saveBlob(blob, filename) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus("Saved " + filename);
    }
  }

  function exportTxt() {
    saveBlob(new Blob([readWords() + "\n"], { type: "text/plain;charset=utf-8" }), "c7-words.txt");
  }

  async function exportZip() {
    var text = readWords();
    var bytes = utf8(text);
    var sha256 = "unavailable";
    if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === "function") {
      var digest = await window.crypto.subtle.digest("SHA-256", bytes);
      sha256 = Array.from(new Uint8Array(digest)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    var utc = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    var meta = {
      isoTimestamp: utc,
      units: { rho: "g/L", volume: "L", temp: "Cel" },
      chars: text.length,
      bytes: bytes.length,
      sha256: sha256
    };
    var zip = buildZip([
      { name: "words.txt", data: text + "\n" },
      { name: "meta.json", data: JSON.stringify(meta, null, 2) }
    ]);
    saveBlob(zip, "c7-words.zip");
  }

  function slideXml(lines) {
    var body = lines.map(function (ln, idx) {
      var sz = idx === 0 ? "2800" : "2000";
      return "<a:p><a:r><a:rPr lang=\"en-US\" sz=\"" + sz + "\"/><a:t>" + xmlEsc(ln) + "</a:t></a:r></a:p>";
    }).join("");
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<p:sld xmlns:a="http://openxmlformats.org" ' +
      'xmlns:r="http://openxmlformats.org" ' +
      'xmlns:p="http://openxmlformats.org">' +
      '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>' +
      '<p:grpSpPr/><p:sp><p:nvSpPr><p:cNvPr id="2" name="Text"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>' +
      '<p:spPr><a:xfrm><a:off x="685800" y="685800"/><a:ext cx="7772400" cy="5486400"/></a:xfrm>' +
      '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>' +
      '<p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>' + body + '</p:txBody>' +
      '</p:sp></p:spTree></p:cSld></p:sld>';
  }

  function exportPptx() {
    var blocks = readWords().split(/\n\s*\n/).map(function (b) {
      return b.split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    }).filter(function (b) { return b.length > 0; });
    if (!blocks.length) blocks = [["ZormeLo CoRe7"]];

    var entries = [
      {
        name: "_rels/.rels",
        data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://openxmlformats.org">' +
          '<Relationship Id="rId1" Type="http://openxmlformats.org" Target="ppt/presentation.xml"/>' +
          '</Relationships>'
      }
    ];
    var overrides = ['<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>'];
    var sldIds = [];
    var presRels = [];
    for (var i = 0; i < blocks.length; i++) {
      var n = i + 1;
      var rid = "rId" + n;
      overrides.push('<Override PartName="/ppt/slides/slide' + n + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>');
      sldIds.push('<p:sldId id="' + (256 + i) + '" r:id="' + rid + '"/>');
      presRels.push('<Relationship Id="' + rid + '" Type="http://openxmlformats.org" Target="slides/slide' + n + '.xml"/>');
      entries.push({ name: "ppt/slides/slide" + n + ".xml", data: slideXml(blocks[i]) });
    }
    entries.push({
      name: "[Content_Types].xml",
      data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Types xmlns="http://openxmlformats.org">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        overrides.join("") + '</Types>'
    });
    entries.push({
      name: "ppt/presentation.xml",
      data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<p:presentation xmlns:a="http://openxmlformats.org" ' +
        'xmlns:r="http://openxmlformats.org" ' +
        'xmlns:p="http://openxmlformats.org">' +
        '<p:sldIdLst>' + sldIds.join("") + '</p:sldIdLst>' +
        '<p:sldSz cx="9144000" cy="6858000" type="screen4x3"/>' +
        '<p:notesSz cx="6858000" cy="9144000"/></p:presentation>'
    });
    entries.push({
      name: "ppt/_rels/presentation.xml.rels",
      data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://openxmlformats.org">' +
        presRels.join("") + '</Relationships>'
    });
    var blob = buildZip(entries);
    saveBlob(
      new Blob([blob], { type: "application/vnd.openxmlformats-officedocument.presentationml.presentation" }),
      "c7-slides.pptx"
    );
  }

  window.c7DocExport = { txt: exportTxt, zip: exportZip, pptx: exportPptx };

  function onSoftwords() {
    return location.pathname.toLowerCase().indexOf("softwords") !== -1;
  }
  function ensureSoftwordsEditor() {
    if (!onSoftwords() || document.getElementById("c7LyricsInput")) return;
    var ta = document.createElement("textarea");
    ta.id = "c7LyricsInput";
    ta.rows = 6;
    ta.placeholder = "Write or paste words for TXT, ZIP, PPTX, Reader, Image PNG, or Zai Tr...";
    ta.style.cssText = "box-sizing:border-box;width:100%;margin:8px 0;padding:10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:15px;";
    var nav = document.getElementById("c7SuiteNavBar");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(ta, nav.nextSibling);
  }
  function mountDocRow() {
    if (!onSoftwords()) return;
    ensureSoftwordsEditor();
    var bar = document.getElementById("c7SuiteNavBar");
    if (!bar || document.getElementById("c7DocExportRow")) return;
    var row = document.createElement("div");
    row.id = "c7DocExportRow";
    row.style.cssText = "display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;";
    [["TXT", exportTxt], ["ZIP", exportZip], ["PPTX", exportPptx]].forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = pair[0];
      b.style.cssText = "box-sizing:border-box;min-height:44px;font-size:11px;color:#e2e8f0;background:#0f172a;border:1px solid #334155;border-radius:6px;";
      b.addEventListener("click", pair[1]);
      row.appendChild(b);
    });
    var status = document.getElementById("c7SuiteStatusBar");
    if (status) bar.insertBefore(row, status);
    else bar.appendChild(row);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mountDocRow, 80); });
  } else {
    setTimeout(mountDocRow, 80);
  }
})();
