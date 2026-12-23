(function () {
  function fixHomeScreen() {
    var btns = Array.prototype.slice.call(document.querySelectorAll("button, a"));
    var authBtns = btns.filter(function (el) {
      var t = (el.textContent || "").trim().replace(/\s+/g, " ");
      return /(Sign In|Sign Out|Vault|Install)$/i.test(t) && t.length <= 20;
    });

    if (authBtns.length) {
      var row = authBtns[0].parentElement;
      if (row) {
        var seen = {};
        var rowBtns = Array.prototype.slice.call(row.querySelectorAll("button, a"));
        for (var i = 0; i < rowBtns.length; i++) {
          var b = rowBtns[i];
          var key = (b.textContent || "").trim().replace(/\s+/g, " ").toLowerCase();
          if (!key) continue;
          if (seen[key]) {
            b.style.display = "none";
          } else {
            seen[key] = true;
            b.style.flex = "1 1 calc(50% - 6px)";
            b.style.minWidth = "0";
            b.style.maxWidth = "100%";
            b.style.whiteSpace = "nowrap";
            b.style.overflow = "hidden";
            b.style.textOverflow = "ellipsis";
          }
        }
        row.style.setProperty("display", "flex", "important");
        row.style.setProperty("flex-wrap", "wrap", "important");
        row.style.setProperty("gap", "6px", "important");
        row.style.setProperty("width", "100%", "important");
        row.style.setProperty("max-width", "100%", "important");

        var card = row.parentElement;
        if (card && card !== document.body) {
          card.style.setProperty("display", "flex", "important");
          card.style.setProperty("flex-direction", "column", "important");
          card.style.setProperty("align-items", "stretch", "important");
          card.style.setProperty("gap", "8px", "important");
        }
      }
    }

    var modeBtns = btns.filter(function (el) {
      var t = (el.textContent || "").trim();
      return /^(Core7|Admin|Blind|Deaf)$/.test(t);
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
