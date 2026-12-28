window.CORE7_ENDPOINTS = window.CORE7_ENDPOINTS || {
  cloudflareWorker: "",
  renderApi: "",
  supabaseUrl: "",
  supabaseAnonKey: "",
  paystackPublicKey: "",
  momoVerifyPath: "/api/paystack/verify",
  gitPages: "https://godwinzormelo35-sys.github.io/izrai-os/public"
};

window.CORE7_MASTER_SHA256 = "f541141be90c6bab5733e15702c27537d7c464a2356eab6888a992407131f33e";
window.verifyCore7MasterKey = async function (candidate) {
  const clean = String(candidate || "").trim();
  if (!clean || !window.crypto || !window.crypto.subtle) return false;
  const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(clean));
  const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  return hex === window.CORE7_MASTER_SHA256;
};
/* core7-master-reset */
(function () {
  if (localStorage.getItem("c7_master_sha") === window.CORE7_MASTER_SHA256) return;
  ["core7_master_key", "masterKey", "adminKey", "zml_master_key"].forEach(k => {
    localStorage.removeItem(k);
    sessionStorage.removeItem(k);
  });
  localStorage.setItem("c7_master_sha", window.CORE7_MASTER_SHA256);
})();

/* core7-radio-cache */
(function () {
  var TTL = 15 * 60 * 1000;
  window.CORE7_RADIO_CACHE = {
    getJson: async function (url) {
      var key = "c7_rc_" + url;
      try {
        var hit = JSON.parse(localStorage.getItem(key) || "null");
        if (hit && (Date.now() - hit.t) < TTL) return hit.d;
      } catch (_) {}
      if (window.ZML_CACHE_OVERFLOW) {
        try {
          var ov = await window.ZML_CACHE_OVERFLOW.get(key);
          if (ov !== null) return ov;
        } catch (_) {}
      }
      var res = await fetch(url);
      var data = await res.json();
      try {
        localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data }));
      } catch (_) {
        if (window.ZML_CACHE_OVERFLOW) {
          window.ZML_CACHE_OVERFLOW.put(key, data, TTL).catch(function () {});
        }
      }
      return data;
    }
  };
})();
