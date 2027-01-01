(function () {
  "use strict";

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    var swPath = (location.pathname.indexOf("/screens/") !== -1 ? "../" : "./") + "sw.js";
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(swPath).catch(function () {});
    });
  }


  var INSTALL_KEY = "zml_permanent_install_v1";
  var DEVICE_KEY = "zml_install_device_id_v1";
  var deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    deferredPrompt = ev;
  });

  function apiBase() {
    var raw = String(localStorage.getItem("zml_core_api_base") || localStorage.getItem("zml_pulse_wss_url") || "").trim();
    return raw.replace(/^wss:\/\//i, "https://").replace(/^ws:\/\//i, "http://").replace(/\/+$/, "");
  }

  function getDeviceId() {
    var id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      var arr = new Uint8Array(12);
      crypto.getRandomValues(arr);
      id = "DEV-" + Array.from(arr, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  }

  function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.catch(function () {});
      deferredPrompt = null;
      return;
    }
    alert("Permanent install active. Use browser menu -> Install app / Add to Home screen.");
  }

  function openGateModal() {
    var existing = document.getElementById("zmlInstallGateModal");
    if (existing) { existing.style.display = "flex"; return; }

    var modal = document.createElement("div");
    modal.id = "zmlInstallGateModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:10000;background:rgba(2,6,23,0.82);" +
      "display:flex;align-items:center;justify-content:center;padding:14px;font-family:system-ui,sans-serif;";
    modal.innerHTML =
      '<div style="width:100%;max-width:400px;background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:14px;color:#f8fafc;display:flex;flex-direction:column;gap:8px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<strong style="font-size:14px;color:#38bdf8;">Permanent Install Signup (7 Codes)</strong>' +
          '<button id="zmlGateClose" type="button" style="background:none;border:none;color:#cbd5e1;font-size:18px;cursor:pointer;">x</button>' +
        '</div>' +
        '<div id="zmlGateStatus" style="font:11.5px monospace;color:#cbd5e1;">Sign up with a Master Token to receive 7 permanent codes.</div>' +
        '<input id="zmlGateName" type="text" placeholder="Full name" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<input id="zmlGateEmail" type="email" placeholder="Your Gmail / email" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<input id="zmlGateMasterTok" type="text" placeholder="Master Token (MTK-...)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<button id="zmlGateSignupBtn" type="button" style="min-height:38px;border-radius:8px;border:1px solid #34d399;background:#065f46;color:#ecfdf5;font-weight:700;">Sign Up &amp; Generate 7 Codes</button>' +
        '<pre id="zmlGateCodesOut" style="display:none;margin:0;padding:8px;border-radius:8px;background:#020617;border:1px solid #334155;color:#fde68a;font:12px/1.45 monospace;white-space:pre-wrap;"></pre>' +
        '<input id="zmlGateCodeIn" type="text" placeholder="Enter 1 of your 7 codes (XXXX-XXXX-XXXX)" style="min-height:38px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#020617;color:#f8fafc;" />' +
        '<button id="zmlGateActivateBtn" type="button" style="min-height:38px;border-radius:8px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:700;">Activate Permanent Install</button>' +
      '</div>';
    document.body.appendChild(modal);

    var st = document.getElementById("zmlGateStatus");
    var out = document.getElementById("zmlGateCodesOut");
    document.getElementById("zmlGateClose").onclick = function () { modal.style.display = "none"; };

    document.getElementById("zmlGateSignupBtn").onclick = async function () {
      var base = apiBase();
      var fullName = String(document.getElementById("zmlGateName").value || "").trim();
      var email = String(document.getElementById("zmlGateEmail").value || "").trim().toLowerCase();
      var mtok = String(document.getElementById("zmlGateMasterTok").value || "").trim();
      if (!base) { st.textContent = "Server API URL not configured."; return; }
      try {
        var res = await fetch(base + "/auth/signup-install", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: fullName, email: email, masterToken: mtok })
        });
        var data = await res.json();
        if (!data.ok || !Array.isArray(data.codes)) {
          st.textContent = "Signup failed: " + (data.error || res.status);
          return;
        }
        out.style.display = "block";
        out.textContent = data.codes.join("\n");
        document.getElementById("zmlGateCodeIn").value = data.codes[0] || "";
        st.textContent = "Save these 7 permanent codes now (shown once).";
      } catch (_) {
        st.textContent = "Network error during signup.";
      }
    };

    document.getElementById("zmlGateActivateBtn").onclick = async function () {
      var base = apiBase();
      var email = String(document.getElementById("zmlGateEmail").value || "").trim().toLowerCase();
      var code = String(document.getElementById("zmlGateCodeIn").value || "").trim();
      if (!base) { st.textContent = "Server API URL not configured."; return; }
      try {
        var res = await fetch(base + "/auth/activate-install", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email, code: code, deviceId: getDeviceId() })
        });
        var data = await res.json();
        if (!data.ok) {
          st.textContent = "Activation failed: " + (data.error || res.status);
          return;
        }
        localStorage.setItem(INSTALL_KEY, JSON.stringify({ email: email, deviceId: getDeviceId(), permanent: true }));
        modal.style.display = "none";
        triggerInstall();
      } catch (_) {
        st.textContent = "Network error during activation.";
      }
    };
  }

  function mount() {
    if (document.getElementById("zmlDownloadIconBtn")) return;
    var btn = document.createElement("button");
    btn.id = "zmlDownloadIconBtn";
    btn.type = "button";
    btn.title = "Download App";
    btn.setAttribute("aria-label", "Download App");
    btn.style.cssText =
      "position:fixed;right:14px;bottom:92px;z-index:9999;width:44px;height:44px;" +
      "border-radius:999px;border:1px solid #38bdf8;background:#0f172a;color:#38bdf8;" +
      "display:flex;align-items:center;justify-content:center;cursor:pointer;" +
      "box-shadow:0 6px 18px rgba(2,6,23,0.45);padding:0;";
    var iconSrc = (location.pathname.indexOf("/screens/") !== -1 ? "../" : "./") + "assets/zml_app_icon.jpg";
    btn.innerHTML = '<img src="' + iconSrc + '" alt="ZorMeLoCoRe7.OS" style="width:100%;height:100%;object-fit:cover;border-radius:999px;display:block;"/>';

    btn.addEventListener("click", function () {
      if (localStorage.getItem(INSTALL_KEY)) {
        triggerInstall();
      } else {
        openGateModal();
      }
    });
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
