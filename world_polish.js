(function () {
  "use strict";

  function purgeCachedSeeds() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || !/world|post|feed/i.test(k)) continue;
        var raw = localStorage.getItem(k) || "";
        if (raw.indexOf("core7_node") === -1 && raw.indexOf("volta_solar_supply") === -1) continue;
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          var cleaned = parsed.filter(function (p) {
            var auth = String((p && p.author) || "");
            return auth.indexOf("core7_node") === -1 && auth.indexOf("volta_solar_supply") === -1;
          });
          localStorage.setItem(k, JSON.stringify(cleaned));
        }
      }
    } catch (_) {}
  }

  function removeSeedDomCards() {
    document.querySelectorAll("#worldFeedList article, #worldFeedList > div").forEach(function (card) {
      var txt = String(card.textContent || "");
      if (txt.indexOf("@core7_node") !== -1 || txt.indexOf("@volta_solar_supply") !== -1) {
        card.remove();
      }
    });
  }

  function labelButtons() {
    document.querySelectorAll("button, label").forEach(function (el) {
      var txt = String(el.textContent || "").trim();
      if (txt) return;
      var oc = String(el.getAttribute("onclick") || "");
      var bg = String(el.style.background || "");
      if (oc.indexOf("worldDeletePost") !== -1 || /#450a0a|#7f1d1d|rgb\(69,\s*10,\s*10\)/i.test(bg)) {
        el.textContent = "Delete";
        el.style.cssText += ";padding:6px 12px;min-height:36px;font-size:12px;font-weight:700;color:#fecaca;white-space:nowrap;";
      } else if (oc.indexOf("worldAttachPhoto") !== -1) {
        el.textContent = "Photo";
        el.style.cssText += ";padding:10px 18px;min-height:44px;min-width:86px;font-size:14px;font-weight:800;color:#f8fafc;border-radius:10px;";
      } else if (oc.indexOf("worldAttachVideo") !== -1) {
        el.textContent = "Video";
        el.style.cssText += ";padding:10px 18px;min-height:44px;min-width:86px;font-size:14px;font-weight:800;color:#f8fafc;border-radius:10px;";
      }
    });
  }

  function hideEmptyBars() {
    document.querySelectorAll("div, section").forEach(function (box) {
      if (box.id === "c7LiveSensors" || box.id === "worldFeedList") return;
      if (box.querySelector("input, textarea, select, button, img, video, canvas, a")) return;
      if (String(box.textContent || "").trim()) return;
      if (box.offsetHeight >= 16 && box.offsetHeight <= 56) {
        box.style.display = "none";
      }
    });
  }

  function syncCount() {
    var count = document.querySelectorAll('#worldFeedList button[onclick*="worldToggleLike"]').length;
    var meta = document.getElementById("worldMeta");
    if (meta) {
      meta.textContent = "Friends • " + count + (count === 1 ? " post" : " posts");
    }
  }

  function hideHubDropdown() {
    document.querySelectorAll("select").forEach(function (sel) {
      var txt = String(sel.textContent || "");
      if (txt.indexOf("South Dayi") !== -1 || txt.indexOf("Volta Mesh") !== -1) {
        sel.style.display = "none";
      }
    });
  }

  function labelBlankMediaPills() {
    var priceIn = document.querySelector('input[placeholder*="Price"]');
    var row = priceIn && priceIn.parentElement;
    if (!row) return;
    var pills = Array.prototype.slice.call(row.querySelectorAll("label, button")).filter(function (el) {
      return !String(el.textContent || "").trim();
    });
    ["Photo", "Video"].forEach(function (name, idx) {
      var el = pills[idx];
      if (!el) return;
      el.appendChild(document.createTextNode(name));
      el.style.cssText += ";padding:10px 18px;min-height:44px;min-width:86px;font-size:14px;font-weight:800;color:#f8fafc;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;";
    });
  }

  function applyAll() {
    purgeCachedSeeds();
    removeSeedDomCards();
    labelButtons();
    labelBlankMediaPills();
    hideEmptyBars();
    hideHubDropdown();
    syncCount();
  }

  function init() {
    applyAll();
    var feed = document.getElementById("worldFeedList");
    if (feed && window.MutationObserver) {
      new MutationObserver(applyAll).observe(feed, { childList: true, subtree: true });
    }
    setTimeout(applyAll, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
