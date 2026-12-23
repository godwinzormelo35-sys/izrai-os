(function () {
  var MODULE_ROOMS = [
    { key: "pulse", match: /pulse/i, room: "core7-pulse" },
    { key: "streamtalk", match: /streamtalk/i, room: "core7-streamtalk" },
    { key: "direct", match: /direct/i, room: "core7-direct" },
    { key: "world", match: /world/i, room: "core7-world" },
    { key: "tube", match: /tv|radio|tube/i, room: "core7-tube" }
  ];
  function arrangeLayout() {
    var buttons = document.querySelectorAll("button, a");
    for (var i = 0; i < buttons.length; i++) {
      var el = buttons[i];
      var txt = (el.textContent || "").trim();
      if (/^(Sign In|Sign Out|Vault)$/i.test(txt) && el.parentElement) {
        el.parentElement.style.display = "flex";
        el.parentElement.style.flexWrap = "wrap";
        el.parentElement.style.gap = "6px";
        el.parentElement.style.maxWidth = "100%";
      }
    }
  }
  function wireModules() {
    var bus = window.CORE7_BUS;
    if (!bus) return;
    bus.connect("core7-global");
    if (window.CORE7_TUBE && typeof window.CORE7_TUBE.connect === "function") {
      window.CORE7_TUBE.connect();
    }
    document.addEventListener("click", function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest("button, a, [role='button']") : null;
      if (!target) return;
      var label = (target.textContent || "").trim();
      if (!label || label.length > 60) return;
      for (var i = 0; i < MODULE_ROOMS.length; i++) {
        var m = MODULE_ROOMS[i];
        if (m.match.test(label)) {
          bus.connect(m.room);
          bus.send("module:active", { label: label, K: bus.K }, m.key);
          break;
        }
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { arrangeLayout(); wireModules(); });
  } else {
    arrangeLayout();
    wireModules();
  }
})();
