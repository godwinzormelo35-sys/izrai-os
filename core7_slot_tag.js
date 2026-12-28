
document.addEventListener("error", function (ev) {
  var el = ev && ev.target;
  if (el && el.tagName === "IMG") {
    el.style.display = "none";
  }
}, true);
