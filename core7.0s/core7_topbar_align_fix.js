/* Core7.OS Single Dropdown Menu Replacement for Top Navigation Bar (Eliminates Multi-Button Clutter) */
(function () {
  function replaceTopBarWithDropdown() {
    document.querySelectorAll("header, nav, div").forEach(function (bar) {
      if (bar.dataset.zmlTopDropdownDone === "1") return;
      var txt = bar.innerText || "";
      if (txt.indexOf("Core7") !== -1 && txt.indexOf("Admin") !== -1 && txt.indexOf("Blind") !== -1 && txt.indexOf("Deaf") !== -1 && bar.offsetHeight < 95) {
        bar.dataset.zmlTopDropdownDone = "1";

        var items = [];
        bar.querySelectorAll("button, a").forEach(function (btn, idx) {
          var label = (btn.innerText || "").replace(/\s+/g, " ").trim();
          if (label && label.length < 22) {
            btn.dataset.zmlTopMenuIdx = String(idx);
            items.push({ idx: String(idx), label: label });
          }
          btn.style.display = "none";
        });

        // Also hide any stray non-button badge spans inside that bar
        Array.from(bar.children).forEach(function (ch) {
          if (ch.id !== "zmlTopMasterDropdownWrap") { /* keep sibling layout stable */ }
        });

        bar.style.display = "block";
        bar.style.padding = "6px 8px";
        bar.style.height = "auto";
        bar.style.overflow = "visible";

        var wrap = document.createElement("div");
        wrap.id = "zmlTopMasterDropdownWrap";
        wrap.style.cssText = "display:flex;align-items:center;gap:8px;width:100%;font-family:sans-serif;";
        wrap.innerHTML =
          '<span style="font-size:11px;font-weight:900;color:#38bdf8;white-space:nowrap;">☰ SYSTEM MENU:</span>' +
          '<select id="zmlTopMasterSelect" style="flex:1;padding:8px 10px;border-radius:8px;background:#0f172a;color:#f8fafc;border:1px solid #10b981;font-size:12px;font-weight:800;">' +
            '<option value="">Select Mode (Core7, Admin, Blind, Deaf, ISO, ZorMeLo)...</option>' +
            items.map(function (it) { return '<option value="' + it.idx + '">' + it.label + '</option>'; }).join("") +
          '</select>';

        bar.appendChild(wrap);
        var sel = document.getElementById("zmlTopMasterSelect");
        if (sel) {
          sel.addEventListener("change", function () {
            var target = bar.querySelector('[data-zml-top-menu-idx="' + this.value + '"]');
            if (target) target.click();
          });
        }
      }
    });
  }
  setTimeout(replaceTopBarWithDropdown, 400);
})();
