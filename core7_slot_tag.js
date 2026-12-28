
document.addEventListener("error", function (ev) {
  var el = ev && ev.target;
  if (el && el.tagName === "IMG") {
    el.style.display = "none";
  }
}, true);

(function hideAlreadyBrokenImages() {
  function sweep() {
    document.querySelectorAll("img").forEach(function (img) {
      if (img.complete && img.naturalWidth === 0) {
        img.style.display = "none";
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", sweep);
  } else {
    sweep();
  }
})();

(function applyAutoImageSizes() {
  function tagImages(root) {
    (root || document).querySelectorAll("img").forEach(function (img) {
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
      if (!img.hasAttribute("sizes")) img.setAttribute("sizes", "auto, 100vw");
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { tagImages(document); });
  } else {
    tagImages(document);
  }
  window.CORE7_AUTO_IMAGES = tagImages;
})();
