(function () {
  if (window._c7MathDrawerLoaded) return;
  window._c7MathDrawerLoaded = true;

  var ROWS = [
    ["7", "8", "9", "/", "(", ")", "^"],
    ["4", "5", "6", "*", "x", "pi", "e"],
    ["1", "2", "3", "-", "sqrt(", "sin(", "cos("],
    ["0", ".", ",", "+", "tan(", "log(", "exp("],
    ["sinh(", "cosh(", "tanh(", "factorial(", "nCr(", "nPr(", "gamma("],
    ["deriv(", "simpson(", "mean(", "std(", "DEL", "CLR", "="]
  ];

  function insertAtCursor(tok) {
    var inp = document.getElementById("c7SearchInput");
    if (!inp) return;
    var val = String(inp.value || "");
    var start = typeof inp.selectionStart === "number" ? inp.selectionStart : val.length;
    var end = typeof inp.selectionEnd === "number" ? inp.selectionEnd : val.length;

    if (tok === "DEL") {
      if (start !== end) {
        inp.value = val.slice(0, start) + val.slice(end);
        if (inp.setSelectionRange) inp.setSelectionRange(start, start);
      } else if (start > 0) {
        inp.value = val.slice(0, start - 1) + val.slice(end);
        if (inp.setSelectionRange) inp.setSelectionRange(start - 1, start - 1);
      }
      return;
    }

    if (tok === "CLR") {
      inp.value = "";
      if (inp.setSelectionRange) inp.setSelectionRange(0, 0);
      return;
    }

    inp.value = val.slice(0, start) + tok + val.slice(end);
    var next = start + tok.length;
    if (inp.setSelectionRange) inp.setSelectionRange(next, next);
    if (inp.focus) inp.focus();
  }

  function mount() {
    if (document.getElementById("c7MathDrawerToggle")) return;
    var clearBtn = document.getElementById("c7SearchClearBtn");
    var grid = clearBtn && clearBtn.parentNode ? clearBtn.parentNode : null;
    var card = grid && grid.parentNode ? grid.parentNode : null;
    if (!grid || !card) return;

    var toggle = document.createElement("button");
    toggle.id = "c7MathDrawerToggle";
    toggle.type = "button";
    toggle.className = "c7-btn";
    toggle.textContent = "Math Keys";
    grid.appendChild(toggle);

    var drawer = document.createElement("div");
    drawer.id = "c7MathDrawerPanel";
    drawer.hidden = true;
    drawer.style.cssText = "width:100%;box-sizing:border-box;display:grid;gap:4px;";

    function setOpen(open) {
      drawer.hidden = !open;
      drawer.style.display = open ? "grid" : "none";
    }
    setOpen(false);

    ROWS.forEach(function (row) {
      var line = document.createElement("div");
      line.style.cssText = "display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;";
      row.forEach(function (tok) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = tok;
        b.style.cssText = "padding:8px 1px;font-size:10px;white-space:nowrap;overflow:hidden;border:1px solid #94a3b8;border-radius:6px;background:#ffffff;color:#0f172a;cursor:pointer;";
        b.addEventListener("click", function () {
          if (tok === "=") {
            setOpen(false);
            var go = document.getElementById("c7SearchGoBtn");
            if (go && typeof go.click === "function") go.click();
            return;
          }
          insertAtCursor(tok);
        });
        line.appendChild(b);
      });
      drawer.appendChild(line);
    });

    card.appendChild(drawer);

    toggle.addEventListener("click", function () {
      setOpen(drawer.hidden);
    });

    document.addEventListener("click", function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
      if (btn && btn.id === "c7SearchGoBtn") setOpen(false);
    }, true);

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" && ev.target && ev.target.id === "c7SearchInput") {
        setOpen(false);
      }
    }, true);

    var res = document.getElementById("searchRes");
    if (res && typeof MutationObserver === "function") {
      new MutationObserver(function () {
        if ((res.children && res.children.length > 0) || String(res.textContent || "").trim()) {
          setOpen(false);
        }
      }).observe(res, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
