(function () {
  var registry = Object.create(null);
  var activeKey = null;
  var activeCleanup = null;

  function getHost() {
    var host = document.getElementById("activeScreen");
    if (!host) {
      host = document.createElement("main");
      host.id = "activeScreen";
      document.body.appendChild(host);
    }
    return host;
  }

  function register(key, mountFn, options) {
    if (!key || typeof mountFn !== "function") return;
    registry[key] = {
      mount: mountFn,
      shadow: Boolean(options && options.shadow)
    };
  }

  function open(key, params) {
    var entry = registry[key];
    if (!entry) return false;

    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (_) {}
      activeCleanup = null;
    }

    var host = getHost();
    host.replaceChildren();
    host.setAttribute("data-c7-screen", key);
    host.style.display = "";

    var target = host;
    if (entry.shadow && typeof host.attachShadow === "function") {
      var shell = document.createElement("div");
      shell.setAttribute("data-c7-shadow-host", key);
      host.appendChild(shell);
      target = shell.attachShadow({ mode: "open" });
    }

    var maybeCleanup = entry.mount(target, params || {}, host);
    if (typeof maybeCleanup === "function") {
      activeCleanup = maybeCleanup;
    }
    if (!entry.shadow && typeof window.CORE7_TAG_IN_PLACE === "function") {
      window.CORE7_TAG_IN_PLACE(host, key);
    }
    activeKey = key;
    return true;
  }

  function close() {
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (_) {}
      activeCleanup = null;
    }
    var host = document.getElementById("activeScreen");
    if (host) {
      host.replaceChildren();
      host.removeAttribute("data-c7-screen");
    }
    activeKey = null;
  }

  window.CORE7_HOST = {
    register: register,
    open: open,
    close: close,
    current: function () { return activeKey; },
    keys: function () { return Object.keys(registry); }
  };
})();
