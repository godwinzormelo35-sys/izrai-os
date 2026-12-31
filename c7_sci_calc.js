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

(function () {
  if (window.c7MathSuite) return;

  function sinh(x) { return Math.sinh(x); }
  function cosh(x) { return Math.cosh(x); }
  function tanh(x) { return Math.tanh(x); }

  function factorial(n) {
    var k = Math.floor(Number(n));
    if (!isFinite(k) || k < 0) return NaN;
    if (k <= 20) {
      var r = 1;
      for (var i = 2; i <= k; i++) r *= i;
      return r;
    }
    var b = 1n;
    for (var j = 2n; j <= BigInt(k); j++) b *= j;
    return b;
  }

  function nCr(n, r) {
    n = Math.floor(Number(n));
    r = Math.floor(Number(r));
    if (r < 0 || r > n) return 0;
    r = Math.min(r, n - r);
    var out = 1;
    for (var i = 1; i <= r; i++) out = (out * (n - r + i)) / i;
    return Math.round(out);
  }

  function nPr(n, r) {
    n = Math.floor(Number(n));
    r = Math.floor(Number(r));
    if (r < 0 || r > n) return 0;
    var out = 1;
    for (var i = 0; i < r; i++) out *= (n - i);
    return out;
  }

  function gamma(z) {
    var g = 7;
    var c = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    var x = c[0];
    for (var i = 1; i < g + 2; i++) x += c[i] / (z + i);
    var t = z + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }

  var complex = Object.freeze({
    add: function (a, b) { return { re: a.re + b.re, im: a.im + b.im }; },
    mul: function (a, b) { return { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }; },
    conj: function (a) { return { re: a.re, im: -a.im }; },
    abs: function (a) { return Math.hypot(a.re, a.im); }
  });

  function dot(a, b) {
    var sum = 0;
    for (var i = 0; i < a.length; i++) sum += a[i] * b[i];
    return sum;
  }

  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }

  function solveLinear(A, b) {
    var n = b.length;
    var M = A.map(function (row, i) { return row.slice().concat([b[i]]); });
    for (var col = 0; col < n; col++) {
      var pivot = col;
      for (var r = col + 1; r < n; r++) {
        if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
      }
      if (Math.abs(M[pivot][col]) < 1e-12) return null;
      var tmp = M[col]; M[col] = M[pivot]; M[pivot] = tmp;
      for (var r2 = col + 1; r2 < n; r2++) {
        var factor = M[r2][col] / M[col][col];
        for (var c = col; c <= n; c++) M[r2][c] -= factor * M[col][c];
      }
    }
    var x = new Array(n).fill(0);
    for (var i = n - 1; i >= 0; i--) {
      var s = M[i][n];
      for (var j = i + 1; j < n; j++) s -= M[i][j] * x[j];
      x[i] = s / M[i][i];
    }
    return x;
  }

  function deriv(f, x, h) {
    var step = h || 1e-6;
    return (f(x + step) - f(x - step)) / (2 * step);
  }

  function simpson(f, a, b, n) {
    var steps = Math.max(2, (n || 1000) + ((n || 1000) % 2));
    var h = (b - a) / steps;
    var sum = f(a) + f(b);
    for (var i = 1; i < steps; i++) sum += (i % 2 === 0 ? 2 : 4) * f(a + i * h);
    return (h / 3) * sum;
  }

  function rk4(df, x0, y0, xEnd, steps) {
    var count = steps || 500;
    var h = (xEnd - x0) / count;
    var x = x0, y = y0;
    for (var i = 0; i < count; i++) {
      var k1 = df(x, y);
      var k2 = df(x + h / 2, y + (h * k1) / 2);
      var k3 = df(x + h / 2, y + (h * k2) / 2);
      var k4 = df(x + h, y + h * k3);
      y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      x += h;
    }
    return y;
  }

  function newton(f, x0, tol, maxIter) {
    var x = x0;
    var eps = tol || 1e-10;
    var limit = maxIter || 60;
    for (var i = 0; i < limit; i++) {
      var fx = f(x);
      if (Math.abs(fx) < eps) return x;
      var dfx = deriv(f, x);
      if (Math.abs(dfx) < 1e-12) break;
      x -= fx / dfx;
    }
    return x;
  }

  function mean(arr) {
    return arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
  }

  function variance(arr, sample) {
    var m = mean(arr);
    var denom = sample ? arr.length - 1 : arr.length;
    return arr.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / denom;
  }

  function std(arr, sample) {
    return Math.sqrt(variance(arr, sample));
  }

  window.c7MathSuite = Object.freeze({
    sinh: sinh, cosh: cosh, tanh: tanh,
    factorial: factorial, nCr: nCr, nPr: nPr, gamma: gamma,
    complex: complex,
    dot: dot, cross: cross, solveLinear: solveLinear,
    deriv: deriv, simpson: simpson, rk4: rk4, newton: newton,
    mean: mean, variance: variance, std: std
  });
})();
