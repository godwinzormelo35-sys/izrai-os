(function () {
  "use strict";

  window.dialPulseNumber = async function () {
    var input = document.getElementById("zmlPulseCallPhone");
    var status = document.getElementById("zmlCallStatus");
    var num = String((input && input.value) || "").replace(/[^\d+]/g, "");
    if (!/^\+\d{8,15}$/.test(num)) {
      if (status) status.textContent = "Enter a valid E.164 number (e.g. +233XXXXXXXXX).";
      return;
    }
    var apiUrl = localStorage.getItem("zml_pulse_voice_api") || "";
    if (!apiUrl) {
      if (status) status.textContent = "Opening device dialer for " + num;
      window.location.href = "tel:" + num;
      return;
    }
    if (status) status.textContent = "Connecting " + num + " via VoIP gateway...";
    try {
      var res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: num })
      });
      if (status) {
        status.textContent = res.ok
          ? "Gateway accepted call to " + num
          : "Gateway error (HTTP " + res.status + ")";
      }
    } catch (err) {
      if (status) status.textContent = "Gateway unreachable: " + (err && err.message ? err.message : "network error");
    }
  };

  document.addEventListener("click", function (ev) {
    var btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn || String(btn.textContent || "").trim() !== "Dial #") return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    window.dialPulseNumber();
  }, true);
})();
