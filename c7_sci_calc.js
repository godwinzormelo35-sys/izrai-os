(function () {
  if (window._c7SciCalcLoaded) return;
  window._c7SciCalcLoaded = true;

  var ALLOWED = /^[0-9+\-*/().,\s%^a-zA-Z_]+$/;
  var FUNCS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    asin: Math.asin,
    acos: Math.acos,
    atan: Math.atan,
    sqrt: Math.sqrt,
    cbrt: Math.cbrt,
    abs: Math.abs,
    log: Math.log10,
    ln: Math.log,
    exp: Math.exp,
    pow: Math.pow,
    round: Math.round,
    floor: Math.floor,
    ceil: Math.ceil,
    pi: Math.PI,
    e: Math.E
  };

  function evaluate(expr) {
    var raw = String(expr || "").trim();
    if (!raw || !ALLOWED.test(raw)) {
      throw new Error("Unsupported expression characters");
    }
    var normalized = raw.replace(/\^/g, "**");
    var tokens = normalized.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
    for (var i = 0; i < tokens.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(FUNCS, tokens[i])) {
        throw new Error("Unknown symbol: " + tokens[i]);
      }
    }
    var keys = Object.keys(FUNCS);
    var vals = keys.map(function (k) { return FUNCS[k]; });
    var fn = Function.apply(null, keys.concat(["return (" + normalized + ");"]));
    var out = fn.apply(null, vals);
    if (typeof out !== "number" || !isFinite(out)) {
      throw new Error("Non-finite result");
    }
    return out;
  }

  function massFromSg(sg) {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
    if (ec && typeof ec.massFromSg === "function") {
      return Number(ec.massFromSg(sg));
    }
    return Number(sg) * rho;
  }

  window.c7SciCalc = Object.freeze({
    evaluate: evaluate,
    massFromSg: massFromSg
  });
})();
