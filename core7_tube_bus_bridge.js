(function () {
  var TUBE_ROOM = "core7-tube";
  var bus = window.CORE7_BUS;
  if (!bus) return;

  function broadcastChannel(stationName, streamUrl) {
    return bus.send(
      "tube:channel",
      {
        station: String(stationName || ""),
        streamUrl: String(streamUrl || ""),
        K: bus.K
      },
      "tube"
    );
  }

  function sendComment(text, sender) {
    if (!text) return false;
    return bus.send(
      "tube:comment",
      {
        text: String(text),
        sender: String(sender || "viewer"),
        K: bus.K
      },
      "tube"
    );
  }

  bus.on("tube:channel", function (packet) {
    var d = (packet && packet.data) || {};
    var vid = document.getElementById("tubeBroadcastVid");
    if (vid && d.streamUrl && vid.getAttribute("src") !== d.streamUrl) {
      vid.setAttribute("src", d.streamUrl);
      if (typeof vid.play === "function") {
        vid.play().catch(function () {});
      }
    }
    window.dispatchEvent(new CustomEvent("core7:tube:channel", { detail: d }));
  });

  bus.on("tube:comment", function (packet) {
    var d = (packet && packet.data) || {};
    window.dispatchEvent(new CustomEvent("core7:tube:comment", { detail: d }));
  });

  window.CORE7_TUBE = {
    room: TUBE_ROOM,
    K: bus.K,
    connect: function () { return bus.connect(TUBE_ROOM); },
    broadcastChannel: broadcastChannel,
    sendComment: sendComment
  };
})();
