(function () {
  if (window._c7ZumsIndependentLoaded) return;
  window._c7ZumsIndependentLoaded = true;

  var SESSION_SLOT = "zml_zums_session_key";

  function engineK() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
    var raw = (ec && typeof ec.massFromSg === "function") ? (ec.massFromSg(1.0) / rho) : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function setSessionKey(rawKey) {
    var val = String(rawKey || "").trim();
    try {
      if (val) sessionStorage.setItem(SESSION_SLOT, val);
      else sessionStorage.removeItem(SESSION_SLOT);
    } catch (_) {}
    return Boolean(val);
  }

  function hasSessionKey() {
    try {
      return Boolean((sessionStorage.getItem(SESSION_SLOT) || "").trim());
    } catch (_) {
      return false;
    }
  }

  function status() {
    var k = engineK();
    return Object.freeze({
      module: "ZUMS",
      independent: true,
      sessionSlot: SESSION_SLOT,
      keyLoaded: hasSessionKey(),
      k: k,
      kConstant: Math.round(10 * k),
      isoUtc: new Date().toISOString().replace(/\.\d{3}Z$/, "Z")
    });
  }

  Object.defineProperty(window, "c7Zums", {
    value: Object.freeze({
      independent: true,
      sessionSlot: SESSION_SLOT,
      engineK: engineK,
      setSessionKey: setSessionKey,
      hasSessionKey: hasSessionKey,
      status: status
    }),
    writable: false,
    configurable: false,
    enumerable: true
  });
})();
