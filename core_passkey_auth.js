(function () {
  "use strict";

  var SESSION_KEY = "zml_core_session_token";

  function b64uToBytes(str) {
    var pad = str.replace(/-/g, "+").replace(/_/g, "/");
    while (pad.length % 4) pad += "=";
    var bin = atob(pad);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToB64u(buf) {
    var bytes = new Uint8Array(buf);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function apiBase() {
    var raw = String(localStorage.getItem("zml_core_api_base") || localStorage.getItem("zml_pulse_wss_url") || "").trim();
    return raw.replace(/^wss:\/\//i, "https://").replace(/^ws:\/\//i, "http://").replace(/\/+$/, "");
  }

  async function registerPasskey(email, recoveryToken) {
    var base = apiBase();
    if (!base || !window.PublicKeyCredential) return { ok: false, error: "webauthn-or-api-missing" };
    var chRes = await fetch(base + "/auth/challenge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email })
    });
    var ch = await chRes.json();
    if (!ch.ok) return ch;
    var cred = await navigator.credentials.create({
      publicKey: {
        challenge: b64uToBytes(ch.challenge),
        rp: { name: "ZorMeLoCoRe7.OS", id: location.hostname },
        user: { id: new TextEncoder().encode(email), name: email, displayName: email },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }],
        authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required" },
        timeout: 60000
      }
    });
    var spki = cred.response.getPublicKey ? cred.response.getPublicKey() : null;
    if (!spki) return { ok: false, error: "spki-unsupported" };
    var regRes = await fetch(base + "/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        challengeId: ch.challengeId,
        credentialId: cred.id,
        publicKeySpki: bytesToB64u(spki),
        recoveryToken: recoveryToken || ""
      })
    });
    var out = await regRes.json();
    if (out.ok && out.token) sessionStorage.setItem(SESSION_KEY, out.token);
    return out;
  }

  async function unlockWithPasskey(email) {
    var base = apiBase();
    if (!base || !window.PublicKeyCredential) return { ok: false, error: "webauthn-or-api-missing" };
    var chRes = await fetch(base + "/auth/challenge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email })
    });
    var ch = await chRes.json();
    if (!ch.ok) return ch;
    var assertion = await navigator.credentials.get({
      publicKey: {
        challenge: b64uToBytes(ch.challenge),
        rpId: location.hostname,
        userVerification: "required",
        timeout: 60000
      }
    });
    var verRes = await fetch(base + "/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        challengeId: ch.challengeId,
        credentialId: assertion.id,
        authenticatorData: bytesToB64u(assertion.response.authenticatorData),
        clientDataJSON: bytesToB64u(assertion.response.clientDataJSON),
        signature: bytesToB64u(assertion.response.signature)
      })
    });
    var out = await verRes.json();
    if (out.ok && out.token) sessionStorage.setItem(SESSION_KEY, out.token);
    return out;
  }

  window.zmlPasskeyAuth = {
    registerPasskey: registerPasskey,
    unlockWithPasskey: unlockWithPasskey,
    getSessionToken: function () { return sessionStorage.getItem(SESSION_KEY) || ""; },
    lock: function () { sessionStorage.removeItem(SESSION_KEY); },
    authHeaders: function (extra) {
      var tok = sessionStorage.getItem(SESSION_KEY) || "";
      var h = Object.assign({}, extra || {});
      if (tok) h.Authorization = "Bearer " + tok;
      return h;
    },
    fetchMaster: function (path, opts) {
      var base = apiBase();
      var cfg = Object.assign({}, opts || {});
      cfg.headers = window.zmlPasskeyAuth.authHeaders(cfg.headers);
      return fetch(base + path, cfg);
    }
  };
})();
