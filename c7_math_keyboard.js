(function () {
  if (window.c7MathKeyboard) return;

  var ROWS = [
    ["7", "8", "9", "/", "(", ")", "^"],
    ["4", "5", "6", "*", "x", "pi", "e"],
    ["1", "2", "3", "-", "sqrt(", "sin(", "cos("],
    ["0", ".", ",", "+", "tan(", "log(", "exp("],
    ["sinh(", "cosh(", "tanh(", "factorial(", "nCr(", "nPr(", "gamma("],
    ["deriv(", "simpson(", "mean(", "std(", "DEL", "CLR", "="]
  ];

  var lastTarget = null;
  document.addEventListener("focusin", function (ev) {
    var el = ev.target;
    if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
      lastTarget = el;
    }
  }, true);

  function getTarget() {
    return lastTarget || document.getElementById("c7SearchInput");
  }

  function insertToken(tok) {
    var el = getTarget();
    if (!el) return;
    var val = String(el.value || "");
    var start = typeof el.selectionStart === "number" ? el.selectionStart : val.length;
    var end = typeof el.selectionEnd === "number" ? el.selectionEnd : val.length;

    if (tok === "DEL") {
      if (start !== end) {
        el.value = val.slice(0, start) + val.slice(end);
        if (el.setSelectionRange) el.setSelectionRange(start, start);
      } else if (start > 0) {
        el.value = val.slice(0, start - 1) + val.slice(end);
        if (el.setSelectionRange) el.setSelectionRange(start - 1, start - 1);
      }
      return;
    }

    if (tok === "CLR") {
      el.value = "";
      if (el.setSelectionRange) el.setSelectionRange(0, 0);
      return;
    }

    el.value = val.slice(0, start) + tok + val.slice(end);
    var nextPos = start + tok.length;
    if (el.setSelectionRange) el.setSelectionRange(nextPos, nextPos);
    if (el.focus) el.focus();
  }

  function triggerSearchRun() {
    var go = document.getElementById("c7SearchGoBtn");
    if (go && typeof go.click === "function") {
      go.click();
      return;
    }
    var buttons = document.querySelectorAll("button");
    for (var i = 0; i < buttons.length; i++) {
      if (String(buttons[i].textContent || "").trim() === "Search") {
        buttons[i].click();
        return;
      }
    }
  }

  function placeNearSearch(wrap) {
    var inp = document.getElementById("c7SearchInput");
    if (inp && inp.parentNode) {
      var anchor = inp.parentNode;
      if (anchor.nextSibling) {
        anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
      } else {
        anchor.parentNode.appendChild(wrap);
      }
      return;
    }
    document.body.appendChild(wrap);
  }

  function mount() {
    if (!document.body || document.getElementById("c7MathKbWrap")) return;

    var wrap = document.createElement("div");
    wrap.id = "c7MathKbWrap";
    wrap.style.cssText = "margin:8px 0;";

    var toggle = document.createElement("button");
    toggle.id = "c7MathKbToggle";
    toggle.type = "button";
    toggle.className = "c7-btn";
    toggle.textContent = "Math Keys";

    var panel = document.createElement("div");
    panel.id = "c7MathKbPanel";
    panel.style.cssText = "display:none;margin-top:8px;padding:8px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc;";

    ROWS.forEach(function (row) {
      var line = document.createElement("div");
      line.style.cssText = "display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-bottom:4px;";
      row.forEach(function (tok) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = tok;
        b.style.cssText = "padding:8px 2px;font-size:12px;border:1px solid #94a3b8;border-radius:6px;background:#fff;color:#0f172a;";
        b.addEventListener("click", function () {
          if (tok === "=") {
            triggerSearchRun();
            return;
          }
          insertToken(tok);
        });
        line.appendChild(b);
      });
      panel.appendChild(line);
    });

    toggle.addEventListener("click", function () {
      panel.style.display = panel.style.display === "none" ? "block" : "none";
    });

    wrap.appendChild(toggle);
    wrap.appendChild(panel);
    placeNearSearch(wrap);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }

  window.c7MathKeyboard = Object.freeze({
    rows: ROWS,
    insertToken: insertToken,
    mount: mount
  });
})();
