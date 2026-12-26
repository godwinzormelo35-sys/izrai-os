(function () {
  var INSTALL_ID_KEY = "zml_install_id";
  var PRIMARY_KEY = "zml_pulse_wss_url";
  var BACKUP_KEY = "zml_pulse_backup_wss_url";
  var ROOM_KEY = "zml_pulse_room";

  function getOrCreateInstallId() {
    try {
      var existing = localStorage.getItem(INSTALL_ID_KEY);
      if (existing) return existing;
      var bytes = new Uint8Array(8);
      if (window.crypto && typeof window.crypto.getRandomValues === "function") {
        window.crypto.getRandomValues(bytes);
      } else {
        for (var i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
      }
      var id = "inst-" + Array.from(bytes, function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
      localStorage.setItem(INSTALL_ID_KEY, id);
      return id;
    } catch (_) {
      return "inst-session";
    }
  }

  function getConfig() {
    try {
      return {
        installId: getOrCreateInstallId(),
        primaryWss: localStorage.getItem(PRIMARY_KEY) || "",
        backupWss: localStorage.getItem(BACKUP_KEY) || "",
        room: localStorage.getItem(ROOM_KEY) || "core7-global"
      };
    } catch (_) {
      return {
        installId: "inst-session",
        primaryWss: "",
        backupWss: "",
        room: "core7-global"
      };
    }
  }

  async function setupApp(opts) {
    var o = opts || {};
    var cfg = getConfig();
    var primary = String(o.primaryWss || cfg.primaryWss || "").trim();
    var backup = String(o.backupWss || cfg.backupWss || "").trim();
    var room = String(o.room || cfg.room || "core7-global").trim();

    var transportRes = null;
    if (primary && window.ZML_PULSE_TRANSPORT && typeof window.ZML_PULSE_TRANSPORT.saveEndpoint === "function") {
      transportRes = window.ZML_PULSE_TRANSPORT.saveEndpoint(primary, room, backup);
    }

    var notifyRes = null;
    if (o.enableAlerts && window.ZML_PULSE_TRANSPORT && typeof window.ZML_PULSE_TRANSPORT.enableNotifications === "function") {
      notifyRes = await window.ZML_PULSE_TRANSPORT.enableNotifications(o.vapidPublicKey);
    }

    if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
      window.ZML_UNIFIED_BUS.publish({
        installId: cfg.installId,
        installRoom: room
      });
    }

    return {
      ok: true,
      config: getConfig(),
      transport: transportRes,
      notifications: notifyRes
    };
  }

  function autoBoot() {
    var cfg = getConfig();
    if (cfg.primaryWss && window.ZML_PULSE_TRANSPORT && typeof window.ZML_PULSE_TRANSPORT.connectSignal === "function") {
      window.ZML_PULSE_TRANSPORT.connectSignal(cfg.primaryWss, null, cfg.room, cfg.backupWss);
    }
  }

  document.addEventListener("DOMContentLoaded", autoBoot);

  window.ZML_APP_INSTALL = Object.freeze({
    getConfig: getConfig,
    setupApp: setupApp
  });
})();
(function () {
  var SETTINGS_KEY = "zml_settings";
  var CONTACTS_KEY = "zml_contacts";

  function getSettings() {
    try {
      var raw = localStorage.getItem(SETTINGS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveSettings(patch) {
    var next = Object.assign({}, getSettings(), patch || {});
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch (_) {}
    return next;
  }

  async function pickContacts() {
    if (navigator.contacts && typeof navigator.contacts.select === "function") {
      try {
        var chosen = await navigator.contacts.select(["name", "tel"], { multiple: true });
        localStorage.setItem(CONTACTS_KEY, JSON.stringify(chosen));
        return { ok: true, source: "device-picker", contacts: chosen };
      } catch (err) {
        return { ok: false, error: String((err && err.message) || err) };
      }
    }
    try {
      var saved = JSON.parse(localStorage.getItem(CONTACTS_KEY) || "[]");
      return { ok: true, source: "local-cache", contacts: Array.isArray(saved) ? saved : [] };
    } catch (_) {
      return { ok: true, source: "local-cache", contacts: [] };
    }
  }

  function pickMedia(opts) {
    var o = opts || {};
    return new Promise(function (resolve) {
      var inp = document.createElement("input");
      inp.type = "file";
      inp.accept = o.accept || (o.camera ? "image/*,video/*" : "*/*");
      if (o.camera) inp.setAttribute("capture", o.facing || "environment");
      if (o.multiple) inp.multiple = true;
      inp.addEventListener("change", function () {
        resolve(Array.from(inp.files || []));
      });
      inp.click();
    });
  }

  function downloadFile(filename, content, mimeType) {
    var blob = content instanceof Blob
      ? content
      : new Blob([String(content ?? "")], { type: mimeType || "application/octet-stream" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename || "core7-export.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    return { ok: true, filename: a.download, bytes: blob.size };
  }

  window.ZML_DEVICE_TOOLS = Object.freeze({
    getSettings: getSettings,
    saveSettings: saveSettings,
    pickContacts: pickContacts,
    pickMedia: pickMedia,
    downloadFile: downloadFile
  });
})();
(function () {
  var AVATAR_KEY = "zml_profile_avatar";

  function getAvatar() {
    try {
      return localStorage.getItem(AVATAR_KEY) || "";
    } catch (_) {
      return "";
    }
  }

  function clearAvatar() {
    try {
      localStorage.removeItem(AVATAR_KEY);
    } catch (_) {}
    if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
      window.ZML_UNIFIED_BUS.publish({ avatarUpdated: Date.now() });
    }
    return { ok: true };
  }

  function resizeToDataUrl(file, size) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error("Could not read image file")); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error("Unsupported image format")); };
        img.onload = function () {
          var side = Math.min(img.width, img.height);
          var sx = Math.floor((img.width - side) / 2);
          var sy = Math.floor((img.height - side) / 2);
          var cv = document.createElement("canvas");
          cv.width = size;
          cv.height = size;
          var ctx = cv.getContext("2d");
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          resolve(cv.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function pickAvatar(useCamera) {
    if (!window.ZML_DEVICE_TOOLS || typeof window.ZML_DEVICE_TOOLS.pickMedia !== "function") {
      return { ok: false, error: "ZML_DEVICE_TOOLS missing" };
    }
    var files = await window.ZML_DEVICE_TOOLS.pickMedia({
      accept: "image/*",
      camera: Boolean(useCamera),
      facing: "user"
    });
    if (!files || !files.length) return { ok: false, cancelled: true };
    try {
      var dataUrl = await resizeToDataUrl(files[0], 160);
      localStorage.setItem(AVATAR_KEY, dataUrl);
      if (window.ZML_UNIFIED_BUS && typeof window.ZML_UNIFIED_BUS.publish === "function") {
        window.ZML_UNIFIED_BUS.publish({ avatarUpdated: Date.now() });
      }
      return { ok: true, dataUrl: dataUrl, bytes: dataUrl.length };
    } catch (err) {
      return { ok: false, error: String((err && err.message) || err) };
    }
  }

  window.ZML_PROFILE_MEDIA = Object.freeze({
    getAvatar: getAvatar,
    pickAvatar: pickAvatar,
    clearAvatar: clearAvatar
  });
})();
