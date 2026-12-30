(function () {
  if (window._c7TubeFullLoaded) return;
  window._c7TubeFullLoaded = true;

  function status(msg) {
    var el = document.getElementById("c7TubeStatus");
    if (el) el.textContent = String(msg);
    if (window.c7SuiteBus && window.c7SuiteBus.setStatus) {
      window.c7SuiteBus.setStatus(msg);
    }
  }

  function engineK() {
    var ec = window.c7EngineConst;
    var rho = (ec && Number(ec.rhoRefGPerL)) || 1000.0;
    var raw = (ec && typeof ec.massFromSg === "function") ? (ec.massFromSg(1.0) / rho) : 1.0;
    return Math.max(0.5, Math.min(2.0, Number(raw) || 1.0));
  }

  function fmtTime(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function fmtVtt(sec) {
    var total = Math.max(0, Number(sec) || 0);
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = Math.floor(total % 60);
    var ms = Math.round((total - Math.floor(total)) * 1000);
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" +
      String(s).padStart(2, "0") + "." + String(ms).padStart(3, "0");
  }

  function init() {
    var vid = document.getElementById("c7TubeVideo");
    if (!vid) return;

    var fileIn = document.getElementById("c7TubeFileInput");
    var queueBox = document.getElementById("c7TubeQueueList");
    var chapBox = document.getElementById("c7TubeChaptersList");
    var noteIn = document.getElementById("c7TubeNoteInput");
    var setABtn = document.getElementById("c7TubeSetABtn");
    var setBBtn = document.getElementById("c7TubeSetBBtn");
    var abBtn = document.getElementById("c7TubeAbToggleBtn");
    var snapBtn = document.getElementById("c7TubeSnapBtn");
    var pipBtn = document.getElementById("c7TubePipBtn");
    var addChapBtn = document.getElementById("c7TubeAddChapBtn");
    var vttBtn = document.getElementById("c7TubeVttBtn");
    var dlBtn = document.getElementById("c7TubeDownloadBtn");
    var pracBtn = document.getElementById("c7TubePracticeBtn");

    var queue = [];
    var curIdx = -1;
    var chapters = [];
    var loopA = null;
    var loopB = null;
    var abOn = false;
    var practice = false;

    function fitFrame() {
      if (!vid.videoWidth || !vid.videoHeight) return;
      var k = engineK();
      vid.style.aspectRatio = (vid.videoWidth * k) + " / " + vid.videoHeight;
      vid.style.maxHeight = Math.max(45, Math.min(85, Math.round(70 * k))) + "vh";
    }
    vid.addEventListener("loadedmetadata", fitFrame);

    document.querySelectorAll("[data-c7-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var base = Number(btn.getAttribute("data-c7-speed")) || 1.0;
        var applied = Math.max(0.25, Math.min(3.0, +(base * engineK()).toFixed(2)));
        vid.playbackRate = applied;
        status("Speed " + applied.toFixed(2) + "x (k=" + engineK().toFixed(2) + ")");
      });
    });

    setABtn.addEventListener("click", function () {
      loopA = vid.currentTime || 0;
      setABtn.textContent = "A " + fmtTime(loopA);
      status("Loop A set at " + fmtTime(loopA));
    });

    setBBtn.addEventListener("click", function () {
      loopB = vid.currentTime || 0;
      setBBtn.textContent = "B " + fmtTime(loopB);
      status("Loop B set at " + fmtTime(loopB));
    });

    abBtn.addEventListener("click", function () {
      abOn = !abOn;
      abBtn.textContent = abOn ? "AB: ON" : "AB: OFF";
      status(abOn ? "A-B loop active" : "A-B loop off");
    });

    pracBtn.addEventListener("click", function () {
      practice = !practice;
      pracBtn.textContent = practice ? "Practice: ON" : "Practice: OFF";
      if (practice) {
        vid.playbackRate = Math.max(0.25, +(0.75 * engineK()).toFixed(2));
        status("Practice mode on (" + vid.playbackRate.toFixed(2) + "x)");
      } else {
        vid.playbackRate = Math.max(0.25, +(1.0 * engineK()).toFixed(2));
        status("Practice mode off");
      }
    });

    snapBtn.addEventListener("click", function () {
      if (!vid.videoWidth || !vid.videoHeight) {
        status("Load a video before capturing PNG");
        return;
      }
      var k = engineK();
      var c = document.createElement("canvas");
      c.width = Math.max(320, Math.round(vid.videoWidth * k));
      c.height = Math.max(180, Math.round(vid.videoHeight * k));
      c.getContext("2d").drawImage(vid, 0, 0, c.width, c.height);
      c.toBlob(function (blob) {
        if (!blob) return;
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "c7-tube-frame-" + fmtTime(vid.currentTime).replace(":", "m") + "s.png";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
        status("Saved frame PNG at " + fmtTime(vid.currentTime));
      }, "image/png");
    });

    pipBtn.addEventListener("click", function () {
      if (document.pictureInPictureElement && document.exitPictureInPicture) {
        document.exitPictureInPicture().catch(function () {});
        return;
      }
      if (!vid.readyState || vid.readyState < 1) {
        status("Load a video before opening PiP");
        return;
      }
      if (false) {
        document.exitPictureInPicture().catch(function () {});
        return;
      }
      if (vid.requestPictureInPicture) {
        vid.requestPictureInPicture().catch(function (err) {
          status("PiP unavailable: " + (err && err.message ? err.message : err));
        });
      } else {
        status("PiP unavailable on this browser");
      }
    });


    if (dlBtn) {
      dlBtn.addEventListener("click", function () {
        if (curIdx < 0 || !queue[curIdx]) {
          status("Load a video before downloading");
          return;
        }
        var item = queue[curIdx];
        var a = document.createElement("a");
        a.href = item.url;
        a.download = item.name || "c7-tube-video.mp4";
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 400);
        status("Downloaded " + a.download);
      });
    }

    function renderChapters() {
      chapBox.innerHTML = "";
      chapters.forEach(function (ch) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "c7-btn";
        b.textContent = fmtTime(ch.t) + " " + ch.label;
        b.addEventListener("click", function () {
          vid.currentTime = ch.t;
          status("Jumped to " + fmtTime(ch.t));
        });
        chapBox.appendChild(b);
      });
    }

    addChapBtn.addEventListener("click", function () {
      var t = vid.currentTime || 0;
      var label = noteIn.value.trim() ? noteIn.value.trim().slice(0, 28) : ("Mark " + (chapters.length + 1));
      chapters.push({ t: t, label: label });
      chapters.sort(function (a, b) { return a.t - b.t; });
      renderChapters();
      status("Chapter added at " + fmtTime(t));
    });

    vttBtn.addEventListener("click", function () {
      if (!chapters.length) {
        status("Add at least one chapter before exporting WebVTT");
        return;
      }
      var lines = ["WEBVTT", ""];
      for (var i = 0; i < chapters.length; i++) {
        var start = chapters[i].t;
        var end = (i + 1 < chapters.length) ? Math.max(start + 1, chapters[i + 1].t) : (start + 5);
        lines.push(String(i + 1));
        lines.push(fmtVtt(start) + " --> " + fmtVtt(end));
        lines.push(chapters[i].label);
        lines.push("");
      }
      var blob = new Blob([lines.join("\n")], { type: "text/vtt;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "c7-tube-chapters.vtt";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
      status("Exported " + chapters.length + " WebVTT chapter(s)");
    });

    function loadClip(i) {
      if (i < 0 || i >= queue.length) return;
      curIdx = i;
      vid.src = queue[i].url;
      vid.play().catch(function () {});
      if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
        navigator.mediaSession.metadata = new MediaMetadata({ title: queue[i].name });
      }
      renderQueue();
      status("Playing " + (i + 1) + "/" + queue.length + ": " + queue[i].name);
    }

    function renderQueue() {
      queueBox.innerHTML = "";
      queue.forEach(function (item, idx) {
        var row = document.createElement("div");
        row.className = "c7-qrow";
        var playB = document.createElement("button");
        playB.type = "button";
        playB.className = "c7-btn";
        playB.style.textAlign = "left";
        playB.textContent = (idx === curIdx ? "> " : "") + (idx + 1) + ". " + item.name.slice(0, 26);
        playB.addEventListener("click", function () { loadClip(idx); });

        var upB = document.createElement("button");
        upB.type = "button";
        upB.className = "c7-btn";
        upB.textContent = "Up";
        upB.addEventListener("click", function () {
          if (idx <= 0) return;
          var tmp = queue[idx - 1];
          queue[idx - 1] = queue[idx];
          queue[idx] = tmp;
          if (curIdx === idx) curIdx = idx - 1;
          else if (curIdx === idx - 1) curIdx = idx;
          renderQueue();
        });

        var delB = document.createElement("button");
        delB.type = "button";
        delB.className = "c7-btn";
        delB.textContent = "Del";
        delB.addEventListener("click", function () {
          URL.revokeObjectURL(queue[idx].url);
          queue.splice(idx, 1);
          if (curIdx >= queue.length) curIdx = queue.length - 1;
          renderQueue();
        });

        row.appendChild(playB);
        row.appendChild(upB);
        row.appendChild(delB);
        queueBox.appendChild(row);
      });
    }

    fileIn.addEventListener("change", function () {
      var list = fileIn.files;
      if (!list || !list.length) return;
      for (var i = 0; i < list.length; i++) {
        queue.push({ name: list[i].name, url: URL.createObjectURL(list[i]) });
      }
      renderQueue();
      if (curIdx === -1 && queue.length > 0) loadClip(0);
      fileIn.value = "";
    });

    vid.addEventListener("timeupdate", function () {
      if (abOn && loopA !== null && loopB !== null && loopB > loopA && vid.currentTime >= loopB) {
        vid.currentTime = loopA;
      }
    });

    vid.addEventListener("ended", function () {
      if (curIdx >= 0 && curIdx + 1 < queue.length) {
        loadClip(curIdx + 1);
      }
    });

    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.setActionHandler("play", function () { vid.play().catch(function () {}); });
        navigator.mediaSession.setActionHandler("pause", function () { vid.pause(); });
        navigator.mediaSession.setActionHandler("seekbackward", function () { vid.currentTime = Math.max(0, (vid.currentTime || 0) - 10); });
        navigator.mediaSession.setActionHandler("seekforward", function () { vid.currentTime = (vid.currentTime || 0) + 10; });
      } catch (_) {}
    }

    status("Tube ready (k=" + engineK().toFixed(2) + ")");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
