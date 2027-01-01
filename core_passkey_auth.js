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
        recoveryToken: ""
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


  (function attachMtkButton() {
    function add() {
      var drawer = document.getElementById("zmlMasterDrawer") || document.body;
      if (!drawer || document.getElementById("zmlIssueMtkBtn")) return;
      var box = document.createElement("div");
      box.style.cssText = "max-width:680px;margin:8px auto;display:flex;flex-direction:column;gap:6px;";
      var btn = document.createElement("button");
      btn.id = "zmlIssueMtkBtn";
      btn.type = "button";
      btn.textContent = "Generate Master Token (MTK)";
      btn.style.cssText = "min-height:38px;border-radius:8px;border:1px solid #a855f7;background:#581c87;color:#f3e8ff;font:700 12px/1 system-ui,sans-serif;";
      var out = document.createElement("pre");
      out.id = "zmlMtkOut";
      out.style.cssText = "display:none;margin:0;padding:8px;border-radius:8px;background:#020617;border:1px solid #6b21a8;color:#e9d5ff;font:11.5px monospace;white-space:pre-wrap;word-break:break-all;";
      btn.addEventListener("click", async function () {
        try {
          var res = await window.zmlPasskeyAuth.fetchMaster("/admin/issue-master-token", { method: "POST" });
          var data = await res.json();
          out.style.display = "block";
          out.textContent = data && data.ok && data.masterToken ? data.masterToken : "Blocked: " + ((data && data.error) || res.status);
        } catch (e) {
          out.style.display = "block";
          out.textContent = "Network error: " + ((e && e.message) || "failed");
        }
      });
      box.appendChild(btn);
      box.appendChild(out);
      drawer.appendChild(box);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add);
    else add();
  })();


  (function attachShiaCodeControl() {
    function mount() {
      var drawer = document.getElementById("zmlMasterDrawer") || document.body;
      if (!drawer || document.getElementById("zmlSetShiaBtn")) return;
      var box = document.createElement("div");
      box.style.cssText = "max-width:680px;margin:8px auto;display:flex;flex-direction:column;gap:6px;";
      var inp = document.createElement("input");
      inp.id = "zmlShiaCodeInput";
      inp.type = "password";
      inp.placeholder = "New Shia Code (min 6 chars, hashed via SHA-256)";
      inp.style.cssText = "width:100%;box-sizing:border-box;min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;font-size:12.5px;";
      var btn = document.createElement("button");
      btn.id = "zmlSetShiaBtn";
      btn.type = "button";
      btn.textContent = "Set Shia Code (SHA-256)";
      btn.style.cssText = "min-height:38px;border-radius:8px;border:1px solid #14b8a6;background:#115e59;color:#ccfbf1;font:700 12px/1 system-ui,sans-serif;";
      var out = document.createElement("pre");
      out.id = "zmlShiaHashOut";
      out.style.cssText = "display:none;margin:0;padding:8px;border-radius:8px;background:#020617;border:1px solid #0f766e;color:#99f6e4;font:11px monospace;white-space:pre-wrap;word-break:break-all;";
      btn.addEventListener("click", async function () {
        var val = String(inp.value || "").trim();
        if (val.length < 6) {
          out.style.display = "block";
          out.textContent = "Enter at least 6 characters.";
          return;
        }
        try {
          var res = await window.zmlPasskeyAuth.fetchMaster("/admin/set-shia-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ shiaCode: val })
          });
          var data = await res.json();
          inp.value = "";
          out.style.display = "block";
          out.textContent = data && data.ok && data.sha256
            ? "SHA-256 saved: " + data.sha256
            : "Blocked: " + ((data && data.error) || res.status);
        } catch (e) {
          out.style.display = "block";
          out.textContent = "Network error: " + ((e && e.message) || "failed");
        }
      });
      box.appendChild(inp);
      box.appendChild(btn);
      box.appendChild(out);
      drawer.appendChild(box);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
    else mount();
  })();
