(function () {
  "use strict";

  var batteryRef = null;

  function countSetSlots() {
    var gw = window.c7AiGateway;
    var setCount = 0;
    for (var n = 1; n <= 16; n++) {
      try {
        var v = gw && typeof gw.resolveSlotKey === "function" ? gw.resolveSlotKey(n) : "";
        if (String(v || "").trim()) setCount++;
      } catch (_) {}
    }
    return setCount + "/16";
  }

  function readNet() {
    var online = navigator.onLine ? "ONLINE" : "OFFLINE";
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return online;
    var parts = [online];
    if (conn.effectiveType) parts.push(String(conn.effectiveType).toUpperCase());
    if (typeof conn.rtt === "number" && conn.rtt > 0) parts.push(conn.rtt + "ms");
    return parts.join(" ");
  }

  function readBattery() {
    if (!batteryRef || typeof batteryRef.level !== "number") return "N/A";
    var pct = Math.round(batteryRef.level * 100) + "%";
    return batteryRef.charging ? pct + " CHG" : pct;
  }

  function render() {
    document.querySelectorAll('div,span,p,section').forEach(function(el){
      var t = String(el.textContent || '');
      if (t.indexOf('Thermo') !== -1 && t.indexOf('308.15 K') !== -1 && el.children.length <= 2) {
        el.style.whiteSpace = 'normal';
        el.style.wordBreak = 'break-word';
        el.style.maxWidth = '100%';
        el.style.borderRadius = '12px';
      }
      if (el.id !== 'c7LiveSensors' && !t.trim() && !el.querySelector('input,textarea,select,button,img,video,canvas,a')) {
        var h = el.getBoundingClientRect ? el.getBoundingClientRect().height : 0;
        if (h >= 20 && h <= 80) el.style.display = 'none';
      }
    });
    document.querySelectorAll('button,a').forEach(function(b){
      if (b.textContent === 'ZorMeLo Scannr') b.textContent = 'ZorMeLo Scanner';
      if (b.textContent === 'ZorMeLo Universal Steodio') b.textContent = 'ZorMeLo Universal Studio';
    });

    document.querySelectorAll('div,section').forEach(function(b){
      if(b.id==='c7LiveSensors'||b.querySelector('input,textarea,select,button,img,video,canvas,a'))return;
      if(!String(b.textContent||'').trim()&&b.offsetHeight>=24&&b.offsetHeight<=64)b.style.display='none';
    });

    var bar = document.getElementById("c7LiveSensors");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "c7LiveSensors";
      bar.setAttribute("role", "status");
      bar.setAttribute("aria-live", "polite");
      bar.style.cssText =
        "max-width:920px;margin:8px auto;padding:8px 12px;border:1px solid #334155;" +
        "border-radius:10px;background:#0f172a;color:#e2e8f0;font:600 12px/1.4 monospace;" +
        "display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;";
      if (document.body.firstChild) {
        document.body.insertBefore(bar, document.body.firstChild);
      } else {
        document.body.appendChild(bar);
      }
    }
    var cacheState = window.ZML_CACHE_ENGINE ? "READY" : "NONE";
    var now = new Date().toISOString().slice(11, 19) + " GMT";
    bar.textContent =
      "NET: " + readNet() +
      " | BAT: " + readBattery() +
      " | SLOTS: " + countSetSlots() +
      " | CACHE: " + cacheState +
      " | " + now;
  }

  function start() {
    render();
    window.addEventListener("online", render);
    window.addEventListener("offline", render);
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && typeof conn.addEventListener === "function") {
      conn.addEventListener("change", render);
    }
    if (navigator.getBattery) {
      navigator.getBattery().then(function (bat) {
        batteryRef = bat;
        bat.addEventListener("levelchange", render);
        bat.addEventListener("chargingchange", render);
        render();
      }).catch(function () {});
    }
    setInterval(render, 5000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
