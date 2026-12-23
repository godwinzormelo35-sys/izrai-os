(function () {
  function scanIsoHome() {
    var controls = Array.prototype.slice.call(
      document.querySelectorAll("button, a, select, input")
    ).filter(function (el) {
      var st = getComputedStyle(el);
      var r = el.getBoundingClientRect();
      return st.display !== "none" && st.visibility !== "hidden" && r.width > 0 && r.height > 0;
    });

    var under24 = [];
    var under44 = [];
    var unlabeled = [];
    var seen = {};
    var dupes = [];

    for (var i = 0; i < controls.length; i++) {
      var el = controls[i];
      var r = el.getBoundingClientRect();
      var txt = (el.textContent || el.getAttribute("aria-label") || el.getAttribute("placeholder") || "")
        .replace(/[^\x20-\x7E]/g, "")
        .replace(/\s+/g, " ")
        .trim();

      if (!txt) unlabeled.push(el.tagName.toLowerCase());
      if (r.width < 24 || r.height < 24) under24.push((txt || el.tagName).slice(0, 14));
      else if (r.width < 44 || r.height < 44) under44.push((txt || el.tagName).slice(0, 14));

      if (txt && (el.tagName === "BUTTON" || el.tagName === "A")) {
        var key = txt.toLowerCase();
        seen[key] = (seen[key] || 0) + 1;
        if (seen[key] === 2) dupes.push(txt);
      }
    }

    var landmarks = {
      header: !!document.querySelector("header, [role='banner']"),
      nav: !!document.querySelector("nav, [role='navigation']"),
      main: !!document.querySelector("main, [role='main']")
    };

    var report = {
      totalControls: controls.length,
      fail24px: under24.length,
      warnUnder44px: under44.length,
      unlabeledCount: unlabeled.length,
      duplicateLabels: dupes,
      landmarks: landmarks
    };
    window.CORE7_ISO_REPORT = report;

    var box = document.getElementById("core7IsoReport");
    if (!box) {
      box = document.createElement("pre");
      box.id = "core7IsoReport";
      box.style.cssText =
        "margin:8px auto;max-width:100%;box-sizing:border-box;padding:8px;" +
        "border:1px solid #475569;border-radius:8px;background:#020617;color:#e2e8f0;" +
        "font:11px/1.4 monospace;white-space:pre-wrap;word-break:break-word;";
      document.body.appendChild(box);
    }
    box.textContent =
      "ISO HOME AUDIT (" + controls.length + " controls)\n" +
      "<24px (SC 2.5.8 fail): " + under24.length + " " + under24.slice(0, 5).join(", ") + "\n" +
      "<44px (SC 2.5.5 warn): " + under44.length + " " + under44.slice(0, 5).join(", ") + "\n" +
      "unlabeled: " + unlabeled.length + " | dupes: " + (dupes.join(", ") || "none") + "\n" +
      "landmarks: header=" + landmarks.header + " nav=" + landmarks.nav + " main=" + landmarks.main;
    return report;
  }

  window.CORE7_SCAN_ISO = scanIsoHome;
  window.addEventListener("DOMContentLoaded", function () {
    setTimeout(scanIsoHome, 1400);
  });
})();
