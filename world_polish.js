(function () {
  "use strict";

  function polish() {
    var attach = document.querySelectorAll('label, button');
    attach.forEach(function (el) {
      var txt = String(el.textContent || "").trim();
      var oc = String(el.getAttribute("onclick") || "");
      var hf = String(el.getAttribute("for") || "");
      if (!txt && (oc.indexOf("worldDeletePost") !== -1 || /#450a0a|#7f1d1d|rgb\(69,\s*10,\s*10\)/i.test(el.style.background || ""))) {
        el.textContent = "Delete";
        el.style.padding = "4px 10px";
        el.style.fontSize = "11px";
        el.style.fontWeight = "700";
        el.style.color = "#fecaca";
        el.style.whiteSpace = "nowrap";
      } else if (!txt && (oc.indexOf("worldAttachPhoto") !== -1 || hf.toLowerCase().indexOf("photo") !== -1)) {
        el.textContent = "Photo";
        el.style.padding = "6px 10px";
        el.style.fontSize = "11.5px";
        el.style.fontWeight = "700";
        el.style.color = "#e2e8f0";
      } else if (!txt && (oc.indexOf("worldAttachVideo") !== -1 || hf.toLowerCase().indexOf("video") !== -1)) {
        el.textContent = "Video";
        el.style.padding = "6px 10px";
        el.style.fontSize = "11.5px";
        el.style.fontWeight = "700";
        el.style.color = "#e2e8f0";
      }
    });

    var mediaInputs = document.querySelectorAll('#worldOnlyBridge input[type="file"]');
    mediaInputs.forEach(function (inp, idx) {
      var lbl = inp.closest("label");
      if (lbl && !String(lbl.textContent || "").trim()) {
        lbl.appendChild(document.createTextNode(idx === 0 ? "Photo" : "Video"));
        lbl.style.padding = "6px 10px";
        lbl.style.fontSize = "11.5px";
        lbl.style.fontWeight = "700";
        lbl.style.color = "#e2e8f0";
      }
    });

    document.querySelectorAll("div, section").forEach(function (box) {
      if (
        box.id !== "c7LiveSensors" &&
        box.children.length === 0 &&
        !String(box.textContent || "").trim() &&
        box.offsetHeight >= 22 &&
        box.offsetHeight <= 48
      ) {
        box.style.display = "none";
      }
    });

    var cards = document.querySelectorAll("#worldFeedList button[onclick*='worldToggleLike']").length;
    if (cards > 0) {
      var meta = document.getElementById("worldMeta");
      if (meta && /0\s*posts?/i.test(meta.textContent || "")) {
        meta.textContent = meta.textContent.replace(/0\s*posts?/i, cards + (cards === 1 ? " post" : " posts"));
      }
    }
  }

  function start() {
    polish();
    var feed = document.getElementById("worldFeedList");
    if (feed && window.MutationObserver) {
      new MutationObserver(polish).observe(feed, { childList: true, subtree: true });
    }
    setTimeout(polish, 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
