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

  window.c7AiGateway = Object.freeze({
    keySlot: KEY_SLOT,
    urlSlot: URL_SLOT,
    getEndpoint: getEndpoint,
    setSessionKey: setSessionKey,
    hasKey: hasKey,
    generate: generate
  });
})();
