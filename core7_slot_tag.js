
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
