(function () {
  function cleanLabel(s) {
    return (s || "")
      .replace(/[^\x20-\x7E]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function fixHomeScreen() {
    var btns = Array.prototype.slice.call(document.querySelectorAll("button, a"));
    var authBtns = btns.filter(function (el) {
      var t = cleanLabel(el.textContent);
      return /^(sign in \/ sign up|safe sign out|sign in|sign out|vault|install)$/.test(t);
    });

    if (authBtns.length) {
      var row = authBtns[0].parentElement;
      if (row) {
        var seen = {};
        var rowBtns = Array.prototype.slice.call(row.querySelectorAll("button, a"));
        for (var i = 0; i < rowBtns.length; i++) {
          var b = rowBtns[i];
          var key = cleanLabel(b.textContent);
          if (!key) continue;
          if (seen[key]) {
            b.style.setProperty("display", "none", "important");
          } else {
            seen[key] = true;
            b.style.setProperty("flex", "1 1 calc(50% - 6px)", "important");
            b.style.setProperty("width", "auto", "important");
            b.style.setProperty("min-width", "0", "important");
            b.style.setProperty("max-width", "100%", "important");
            b.style.setProperty("white-space", "normal", "important");
            b.style.setProperty("text-align", "center", "important");
          }
        }
        row.style.setProperty("display", "flex", "important");
        row.style.setProperty("flex-wrap", "wrap", "important");
        row.style.setProperty("gap", "6px", "important");
        row.style.setProperty("width", "100%", "important");
        row.style.setProperty("max-width", "100%", "important");

        var cur = row.parentElement;
        for (var d = 0; d < 4 && cur && cur !== document.body; d++) {
          var ct = cur.textContent || "";
          if (ct.indexOf("0B Disk") !== -1 && ct.length < 500) {
            cur.style.setProperty("display", "flex", "important");
            cur.style.setProperty("flex-direction", "column", "important");
            cur.style.setProperty("align-items", "stretch", "important");
            cur.style.setProperty("gap", "10px", "important");
          }
          cur = cur.parentElement;
        }
      }
    }

    var modeBtns = btns.filter(function (el) {
      var t = cleanLabel(el.textContent);
      return /^(core7|admin|blind|deaf)$/.test(t);
    });
    if (modeBtns.length && modeBtns[0].parentElement) {
      var bar = modeBtns[0].parentElement;
      bar.style.setProperty("display", "flex", "important");
      bar.style.setProperty("flex-wrap", "nowrap", "important");
      bar.style.setProperty("overflow-x", "auto", "important");
      bar.style.setProperty("gap", "6px", "important");
      bar.style.setProperty("max-width", "100%", "important");
      bar.style.setProperty("-webkit-overflow-scrolling", "touch", "important");
    }
  }

  function boot() {
    fixHomeScreen();
    setTimeout(fixHomeScreen, 700);
    setTimeout(fixHomeScreen, 1800);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
