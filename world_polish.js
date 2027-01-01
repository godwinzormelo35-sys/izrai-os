(function () {
  "use strict";

  function stylePill(el, label, textColor) {
    el.textContent = label;
    el.style.padding = "6px 12px";
    el.style.minHeight = "34px";
    el.style.fontSize = "12px";
    el.style.fontWeight = "700";
    el.style.lineHeight = "1";
    el.style.color = textColor;
    el.style.whiteSpace = "nowrap";
    el.style.display = "inline-flex";
    el.style.alignItems = "center";
    el.style.justifyContent = "center";
  }

  function labelControls() {
    var controls = document.querySelectorAll("button, label");
    controls.forEach(function (el) {
      var txt = String(el.textContent || "").trim();
      if (txt) return;

      var action = String(el.getAttribute("onclick") || "");
      var target = String(el.getAttribute("for") || "").toLowerCase();
      var bg = String(el.style.background || "");

      if (
        action.indexOf("worldDeletePost") !== -1 ||
        /#450a0a|#7f1d1d|rgb\(69,\s*10,\s*10\)/i.test(bg)
      ) {
        stylePill(el, "Delete", "#fecaca");
      } else if (action.indexOf("worldAttachPhoto") !== -1 || target.indexOf("photo") !== -1) {
        stylePill(el, "Photo", "#e2e8f0");
      } else if (action.indexOf("worldAttachVideo") !== -1 || target.indexOf("video") !== -1) {
        stylePill(el, "Video", "#e2e8f0");
      }
    });

    var fileInputs = document.querySelectorAll('#worldOnlyBridge input[type="file"]');
    fileInputs.forEach(function (input, idx) {
      var label = input.closest("label");
      if (label && !String(label.textContent || "").trim()) {
        label.appendChild(document.createTextNode(idx === 0 ? "Photo" : "Video"));
        label.style.padding = "6px 12px";
        label.style.minHeight = "34px";
        label.style.fontSize = "12px";
        label.style.fontWeight = "700";
        label.style.color = "#e2e8f0";
        label.style.whiteSpace = "nowrap";
      }
    });
  }

  function hideEmptyBars() {
    var boxes = document.querySelectorAll("div, section");
    boxes.forEach(function (box) {
      if (box.id === "c7LiveSensors") return;
      if (box.children.length > 0) return;
      if (String(box.textContent || "").trim()) return;
      if (box.offsetHeight >= 20 && box.offsetHeight <= 52) {
        box.style.display = "none";
      }
    });
  }

  function syncPostCount() {
    var count = document.querySelectorAll('#worldFeedList button[onclick*="worldToggleLike"]').length;
    var meta = document.getElementById("worldMeta");
    if (!meta || count <= 0) return;
    var noun = count === 1 ? "post" : "posts";
    meta.textContent = String(meta.textContent || "").replace(/\d+\s*posts?/i, count + " " + noun);
  }

  function enforceWorldOrder() {
    var body = document.body;
    if (!body) return;
    var seq = [
      document.getElementById("c7LiveSensors"),
      document.getElementById("worldMeta") && document.getElementById("worldMeta").closest("header,section,div"),
      document.getElementById("worldOnlyBridge")
    ];
    var prev = null;
    seq.forEach(function (node) {
      if (!node || node.parentNode !== body || node === prev) return;
      if (!prev) {
        if (body.firstElementChild !== node && body.children.length > 1) {
          body.insertBefore(node, body.children[1]);
        }
      } else if (prev.nextElementSibling !== node) {
        body.insertBefore(node, prev.nextElementSibling);
      }
      prev = node;
    });
  }

  function applyPolish() {
    labelControls();
    hideEmptyBars();
    syncPostCount();
    enforceWorldOrder();
  }

  function init() {
    applyPolish();
    var feed = document.getElementById("worldFeedList");
    if (feed && window.MutationObserver) {
      new MutationObserver(applyPolish).observe(feed, { childList: true, subtree: true });
    }
    setTimeout(applyPolish, 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
