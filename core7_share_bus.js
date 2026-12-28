(function () {
  var KEY = "c7_shared_items_v1";
  var MAX = 40;
  var bc = typeof BroadcastChannel === "function" ? new BroadcastChannel("core7_share_bus") : null;

  function readAll() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function writeAll(items) {
    try {
      localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX)));
    } catch (_) {}
  }

  function emit(item) {
    window.dispatchEvent(new CustomEvent("core7:share", { detail: item }));
    if (bc) {
      try { bc.postMessage(item); } catch (_) {}
    }
  }

  if (bc) {
    bc.onmessage = function (ev) {
      if (ev && ev.data) {
        window.dispatchEvent(new CustomEvent("core7:share", { detail: ev.data }));
      }
    };
  }

  window.CORE7_SHARE_BUS = {
    send: function (payload) {
      var p = payload || {};
      var item = {
        id: "c7_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
        kind: p.kind || "post",
        from: p.from || "core7",
        to: p.to || "all",
        text: String(p.text || ""),
        mediaUrl: String(p.mediaUrl || ""),
        ts: new Date().toISOString()
      };
      var list = readAll();
      list.unshift(item);
      writeAll(list);
      emit(item);

      var ep = window.CORE7_ENDPOINTS || {};
      var remote = ep.cloudflareWorker || ep.renderApi || "";
      if (remote && typeof fetch === "function") {
        fetch(remote.replace(/\/$/, "") + "/api/share", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item)
        }).catch(function () {});
      }
      return item;
    },
    list: function (kind, target) {
      return readAll().filter(function (x) {
        if (kind && x.kind !== kind) return false;
        if (target && x.to !== "all" && x.to !== target) return false;
        return true;
      });
    },
    nativeShare: async function (title, text, url) {
      if (navigator.share) {
        await navigator.share({ title: title || "Core7", text: text || "", url: url || location.href });
        return "shared";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText([title, text, url].filter(Boolean).join(" — "));
        return "copied";
      }
      return "local";
    }
  };
})();
