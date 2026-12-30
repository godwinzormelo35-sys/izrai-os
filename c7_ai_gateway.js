(function () {
  if (window._c7AiGatewayLoaded) return;
  window._c7AiGatewayLoaded = true;

  var KEY_SLOT = "zml_ai_key";
  var URL_SLOT = "zml_api_url";

  function getEndpoint() {
    try {
      var custom = (localStorage.getItem(URL_SLOT) || sessionStorage.getItem(URL_SLOT) || "").trim();
      if (custom) return custom;
    } catch (_) {}
    return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
  }

  function setSessionKey(rawKey) {
    var k = String(rawKey || "").trim();
    try {
      if (k) sessionStorage.setItem(KEY_SLOT, k);
      else sessionStorage.removeItem(KEY_SLOT);
    } catch (_) {}
    return Boolean(k);
  }

  function hasKey() {
    try {
      return Boolean((sessionStorage.getItem(KEY_SLOT) || "").trim());
    } catch (_) {
      return false;
    }
  }

  async function generate(prompt, inlinePart) {
    var key = "";
    try { key = (sessionStorage.getItem(KEY_SLOT) || "").trim(); } catch (_) {}
    var endpoint = getEndpoint();
    var isCustomProxy = endpoint.indexOf("googleapis.com") === -1;
    if (!key && !isCustomProxy) {
      throw new Error("Set session key (zml_ai_key) or proxy URL (zml_api_url) first");
    }
    var parts = [{ text: String(prompt || "") }];
    if (inlinePart && inlinePart.mimeType && inlinePart.data) {
      parts.push({ inline_data: { mime_type: inlinePart.mimeType, data: inlinePart.data } });
    }
    var url = (!isCustomProxy && key)
      ? (endpoint + (endpoint.indexOf("?") === -1 ? "?" : "&") + "key=" + encodeURIComponent(key))
      : endpoint;
    var res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: parts }] })
    });
    if (!res.ok) throw new Error("Gateway HTTP " + res.status);
    return res.json();
  }

  var SLOTS_16 = Array.from({ length: 16 }, function (_, idx) {
    return "zml_api_" + String(idx + 1).padStart(2, "0");
  });

  function normalizeSlot(num) {
    var n = Math.floor(Number(num));
    if (!isFinite(n) || n < 1 || n > 16) {
      throw new Error("API slot must be between 1 and 16");
    }
    return SLOTS_16[n - 1];
  }

  function setSlotKey(num, rawKey) {
    var slot = normalizeSlot(num);
    var val = String(rawKey || "").trim();
    try {
      if (val) sessionStorage.setItem(slot, val);
      else sessionStorage.removeItem(slot);
    } catch (_) {}
    return Boolean(val);
  }

  function activeSlots() {
    return SLOTS_16.map(function (slot, idx) {
      var ok = false;
      try { ok = Boolean((sessionStorage.getItem(slot) || "").trim()); } catch (_) {}
      return { id: "API-" + String(idx + 1).padStart(2, "0"), slot: slot, loaded: ok };
    });
  }

  function resolveSlotKey(num) {
    var slot = normalizeSlot(num);
    try {
      var k = (sessionStorage.getItem(slot) || sessionStorage.getItem(KEY_SLOT) || "").trim();
      return k;
    } catch (_) {
      return "";
    }
  }

  async function generateForSlot(num, prompt, inlinePart) {
    var key = resolveSlotKey(num);
    var endpoint = getEndpoint();
    var isCustomProxy = endpoint.indexOf("googleapis.com") === -1;
    if (!key && !isCustomProxy) {
      throw new Error("Load API-" + String(num).padStart(2, "0") + " in sessionStorage or set zml_api_url");
    }
    var parts = [{ text: String(prompt || "") }];
    if (inlinePart && inlinePart.mimeType && inlinePart.data) {
      parts.push({ inline_data: { mime_type: inlinePart.mimeType, data: inlinePart.data } });
    }
    var url = (!isCustomProxy && key)
      ? (endpoint + (endpoint.indexOf("?") === -1 ? "?" : "&") + "key=" + encodeURIComponent(key))
      : endpoint;
    var res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: parts }] })
    });
    if (!res.ok) throw new Error("Gateway HTTP " + res.status);
    return res.json();
  }

  window.c7AiGateway = Object.freeze({
    resolveSlotKey: resolveSlotKey,
    generateForSlot: generateForSlot,
    slotCount: 16,
    slots: Object.freeze(SLOTS_16.slice()),
    setSlotKey: setSlotKey,
    activeSlots: activeSlots,
    keySlot: KEY_SLOT,
    urlSlot: URL_SLOT,
    getEndpoint: getEndpoint,
    setSessionKey: setSessionKey,
    hasKey: hasKey,
    generate: generate
  });
})();
