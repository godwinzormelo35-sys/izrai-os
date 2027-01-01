(function () {
  "use strict";

  function evalMath(expr) {
    var clean = String(expr || "")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/\^/g, "**")
      .replace(/\bpi\b/gi, "Math.PI")
      .replace(/\bsqrt\s*\(/gi, "Math.sqrt(")
      .replace(/\bsin\s*\(/gi, "Math.sin(")
      .replace(/\bcos\s*\(/gi, "Math.cos(")
      .replace(/\btan\s*\(/gi, "Math.tan(")
      .replace(/\blog\s*\(/gi, "Math.log10(")
      .replace(/\bln\s*\(/gi, "Math.log(")
      .replace(/\babs\s*\(/gi, "Math.abs(");

    var stripped = clean.replace(/Math\.(PI|sqrt|sin|cos|tan|log10|log|abs)/g, "");
    if (!clean.trim() || /[^0-9+\-*/().,%\s]/.test(stripped)) {
      throw new Error("Invalid expression");
    }
    var out = Function('"use strict"; return (' + clean + ");")();
    if (typeof out !== "number" || !Number.isFinite(out)) {
      throw new Error("Math error");
    }
    return Number(out.toPrecision(12));
  }

  function openModal() {
    var existing = document.getElementById("zmlMathsModal");
    if (existing) {
      existing.style.display = "flex";
      var focusIn = document.getElementById("zmlMathsInput");
      if (focusIn) focusIn.focus();
      return;
    }

    var modal = document.createElement("div");
    modal.id = "zmlMathsModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:10001;background:rgba(2,6,23,0.82);" +
      "display:flex;align-items:center;justify-content:center;padding:14px;font-family:system-ui,sans-serif;";
    modal.innerHTML =
      '<div style="width:100%;max-width:360px;background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:14px;color:#f8fafc;display:flex;flex-direction:column;gap:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<strong style="font-size:14px;color:#38bdf8;">Quick Maths</strong>' +
          '<button id="zmlMathsClose" type="button" style="background:none;border:none;color:#cbd5e1;font-size:18px;cursor:pointer;">×</button>' +
        '</div>' +
        '<input id="zmlMathsInput" type="text" placeholder="e.g. (25 * 4) + sqrt(81)" style="min-height:40px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font:16px monospace;" />' +
        '<div id="zmlMathsResult" style="min-height:28px;padding:6px 10px;border-radius:8px;background:#020617;border:1px solid #334155;color:#fde68a;font:700 14px monospace;">= 0</div>' +
        '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">' +
          ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "(", ")", "sqrt(", "pi", "^", "+"].map(function (k) {
            return '<button type="button" data-mk="' + k + '" style="min-height:36px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#f8fafc;font:600 13px monospace;cursor:pointer;">' + k + "</button>";
          }).join("") +
        '</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button id="zmlMathsClear" type="button" style="flex:1;min-height:38px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-weight:700;cursor:pointer;">Clear</button>' +
          '<button id="zmlMathsSolve" type="button" style="flex:2;min-height:38px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;cursor:pointer;">Calculate</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    var inp = document.getElementById("zmlMathsInput");
    var res = document.getElementById("zmlMathsResult");

    function runCalc() {
      try {
        res.textContent = "= " + evalMath(inp.value);
      } catch (e) {
        res.textContent = (e && e.message) || "Error";
      }
    }

    document.getElementById("zmlMathsClose").onclick = function () { modal.style.display = "none"; };
    document.getElementById("zmlMathsClear").onclick = function () { inp.value = ""; res.textContent = "= 0"; inp.focus(); };
    document.getElementById("zmlMathsSolve").onclick = runCalc;
    inp.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") runCalc();
    });
    modal.querySelectorAll("[data-mk]").forEach(function (b) {
      b.addEventListener("click", function () {
        inp.value += b.getAttribute("data-mk") || "";
        inp.focus();
      });
    });
  }

  function mount() {
    if (document.getElementById("zmlMathsFloatBtn")) return;
    var btn = document.createElement("button");
    btn.id = "zmlMathsFloatBtn";
    btn.type = "button";
    btn.title = "Maths Calculator";
    btn.setAttribute("aria-label", "Maths Calculator");
    btn.style.cssText =
      "position:fixed;left:14px;bottom:calc(92px + env(safe-area-inset-bottom, 0px));z-index:9999;width:44px;height:44px;" +
      "border-radius:999px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;" +
      "display:flex;align-items:center;justify-content:center;cursor:pointer;" +
      "font:800 18px/1 system-ui,sans-serif;box-shadow:0 6px 18px rgba(2,6,23,0.45);padding:0;";
    btn.textContent = "∑";
    btn.addEventListener("click", openModal);
    document.body.appendChild(btn);
  }

  window.zmlMathsFloat = { evalMath: evalMath, openModal: openModal };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
