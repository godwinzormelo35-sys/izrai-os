(function () {
  var DB_NAME = "c7_post_pipe";
  var STORE = "posts";

  async function sha256File(file) {
    if (!file || typeof crypto === "undefined" || !crypto.subtle) return "";
    var buf = await file.arrayBuffer();
    var digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function openDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        resolve(null);
        return;
      }
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(STORE)) {
          req.result.createObjectStore(STORE, { keyPath: "id" });
        }
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () { resolve(req.result); };
    });
  }

  async function buildPost(opts) {
    var o = opts || {};
    var files = Array.prototype.slice.call(o.files || []);
    var attachments = [];
    for (var i = 0; i < files.length; i += 1) {
      var f = files[i];
      attachments.push({
        name: String(f.name || "file"),
        sizeB: Number(f.size) || 0,
        type: String(f.type || "application/octet-stream"),
        sha256: await sha256File(f)
      });
    }
    var now = new Date().toISOString();
    return {
      id: "post-" + Date.now() + "-" + Math.random().toString(16).slice(2, 8),
      screen: String(o.screen || location.pathname.split("/").pop() || "app"),
      text: String(o.text || "").trim(),
      attachments: attachments,
      createdAt: now
    };
  }

  async function savePost(record) {
    var db = await openDb().catch(function () { return null; });
    if (!db || !record) return { stored: false, record: record };
    return new Promise(function (resolve) {
      var tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(record);
      tx.oncomplete = function () { db.close(); resolve({ stored: true, record: record }); };
      tx.onerror = function () { db.close(); resolve({ stored: false, record: record }); };
    });
  }

  async function listPosts(screenFilter) {
    var db = await openDb().catch(function () { return null; });
    if (!db) return [];
    return new Promise(function (resolve) {
      var tx = db.transaction(STORE, "readonly");
      var req = tx.objectStore(STORE).getAll();
      req.onsuccess = function () {
        db.close();
        var rows = req.result || [];
        if (screenFilter) {
          rows = rows.filter(function (r) { return r.screen === screenFilter; });
        }
        resolve(rows);
      };
      req.onerror = function () { db.close(); resolve([]); };
    });
  }

  function upgradeFileInputs() {
    document.querySelectorAll('input[type="file"]').forEach(function (inp) {
      inp.setAttribute("accept", "*/*");
      inp.setAttribute("multiple", "multiple");
      inp.removeAttribute("capture");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", upgradeFileInputs);
  } else {
    upgradeFileInputs();
  }

  window.CORE7_POST = Object.freeze({
    sha256File: sha256File,
    buildPost: buildPost,
    savePost: savePost,
    listPosts: listPosts,
    upgradeFileInputs: upgradeFileInputs
  });
})();
