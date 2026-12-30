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

  function solve(expr, vars) {
    var raw = String(expr || "").trim();
    if (!raw || !ALLOWED.test(raw)) {
      throw new Error("Unsupported expression characters");
    }
    var scope = Object.assign({}, FUNCS);
    var bindings = (vars && typeof vars === "object") ? vars : {};
    Object.keys(bindings).forEach(function (name) {
      if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
        throw new Error("Invalid variable name: " + name);
      }
      var num = Number(bindings[name]);
      if (!isFinite(num)) {
        throw new Error("Non-numeric value for: " + name);
      }
      scope[name] = num;
      scope[name.toLowerCase()] = num;
      scope[name.toLowerCase()] = num;
      scope[name.toLowerCase()] = num;
    });
    var normalized = raw.replace(/\^/g, "**");
    var tokens = normalized.match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
    for (var i = 0; i < tokens.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(scope, tokens[i])) {
        throw new Error("Unbound symbol: " + tokens[i]);
      }
    }
    var keys = Object.keys(scope);
    var vals = keys.map(function (k) { return scope[k]; });
    var fn = Function.apply(null, keys.concat(["return (" + normalized + ");"]));
    var out = fn.apply(null, vals);
    if (typeof out !== "number" || !isFinite(out)) {
      throw new Error("Non-finite result");
    }
    return out;
  }

  window.c7SciCalc = Object.freeze({
    evaluate: function (expr) { return solve(expr, null); },
    solve: solve
  });
})();
