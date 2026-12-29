/* Extracted from 24d9f03:index.html (10152..10193) */
  function openStudioOnly() {
    document.documentElement.setAttribute("data-core7-view", "studio");
    var host = (function(){var hs=document.getElementById("homeScreen");if(hs)hs.style.display="none";return document.getElementById("activeScreen");})();
    if (host) {
      if (
        window.SCREENS &&
        window.SCREENS.studio &&
        typeof window.SCREENS.studio.html === "string" &&
        window.SCREENS.studio.html.trim()
      ) {
        /* disabled window.SCREENS overwrite so activeScreen stays intact */ void 0;
      }
      host.style.display = "block";
      host.style.visibility = "visible";
      host.style.opacity = "1";
    }
    document
      .querySelectorAll('[id*="studio" i], [data-screen*="studio" i]')
      .forEach(function (el) {
        if (el.tagName === "SCRIPT" || el.tagName === "STYLE") return;
        el.style.display = "block";
        el.style.visibility = "visible";
        el.style.opacity = "1";
      });
    try {
      if (typeof window.renderStudioConsole === "function") {
        window.renderStudioConsole();
      } else if (
        (!window.SCREENS || !window.SCREENS.studio) &&
        typeof window.renderTubeConsole === "function"
      ) {
        window.renderTubeConsole();
      }
    } catch (err) {
      if (host) {
        host.innerHTML =
          '<div style="padding:14px;color:#fca5a5;">Studio error: ' +
          String((err && err.message) || err) +
          "</div>";
      }
    }
  }

window.openStudioOnly = openStudioOnly;
window.openZmStudio = openStudioOnly;

/* STUDIO_EXT_START */
(function () {
  var tracks = [];
  var markers = [];

  async function sha256Hex(value) {
    var bytes = new TextEncoder().encode(String(value || ""));
    var buf = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  function addClip(opts) {
    var o = opts || {};
    var startS = Math.max(0, Number(o.startS) || 0);
    var endS = Math.max(startS, Number(o.endS) || (startS + 10));
    var clip = {
      id: "clip-" + (tracks.length + 1) + "-" + Date.now(),
      lane: o.lane === "audio" ? "audio" : (o.lane === "caption" ? "caption" : "video"),
      name: String(o.name || "Untitled clip").trim(),
      startS: Number(startS.toFixed(3)),
      endS: Number(endS.toFixed(3)),
      gainDb: Number.isFinite(Number(o.gainDb)) ? Number(o.gainDb) : 0,
      sizeB: Number.isFinite(Number(o.sizeB)) ? Math.max(0, Number(o.sizeB)) : 0
    };
    tracks.push(clip);
    return clip;
  }

  function trimClip(id, startS, endS) {
    var c = tracks.find(function (t) { return t.id === id; });
    if (!c) return null;
    var s = Math.max(0, Number(startS) || 0);
    var e = Math.max(s, Number(endS) || s);
    c.startS = Number(s.toFixed(3));
    c.endS = Number(e.toFixed(3));
    return c;
  }

  function splitClip(id, atS) {
    var idx = tracks.findIndex(function (t) { return t.id === id; });
    if (idx === -1) return null;
    var c = tracks[idx];
    var cut = Number(atS);
    if (!Number.isFinite(cut) || cut <= c.startS || cut >= c.endS) return null;
    var tail = {
      id: "clip-" + (tracks.length + 1) + "-" + Date.now(),
      lane: c.lane,
      name: c.name + " (part 2)",
      startS: Number(cut.toFixed(3)),
      endS: c.endS,
      gainDb: c.gainDb,
      sizeB: c.sizeB
    };
    c.endS = Number(cut.toFixed(3));
    tracks.splice(idx + 1, 0, tail);
    return [c, tail];
  }

  function addMarker(timeS, label) {
    var m = {
      timeS: Number(Math.max(0, Number(timeS) || 0).toFixed(3)),
      label: String(label || "").trim()
    };
    markers.push(m);
    return m;
  }

  function formatVttTime(seconds) {
    var totalMs = Math.max(0, Math.round((Number(seconds) || 0) * 1000));
    var h = String(Math.floor(totalMs / 3600000)).padStart(2, "0");
    var m = String(Math.floor((totalMs % 3600000) / 60000)).padStart(2, "0");
    var s = String(Math.floor((totalMs % 60000) / 1000)).padStart(2, "0");
    var ms = String(totalMs % 1000).padStart(3, "0");
    return h + ":" + m + ":" + s + "." + ms;
  }

  function exportVtt() {
    var cues = tracks.map(function (c) {
      return {
        start: formatVttTime(c.startS),
        end: formatVttTime(c.endS),
        text: c.name
      };
    });
    if (window.CORE7_I18N && typeof window.CORE7_I18N.buildWebVtt === "function") {
      return window.CORE7_I18N.buildWebVtt(cues);
    }
    var lines = ["WEBVTT", ""];
    cues.forEach(function (cue, i) {
      lines.push(String(i + 1));
      lines.push(cue.start + " --> " + cue.end);
      lines.push(cue.text);
      lines.push("");
    });
    return lines.join("\n");
  }

  async function buildProjectManifest(title) {
    var payload = {
      title: String(title || "Studio Project").trim(),
      exportedAt: new Date().toISOString(),
      tracks: tracks.slice(),
      markers: markers.slice()
    };
    payload.sha256 = await sha256Hex(JSON.stringify(payload));
    return payload;
  }

  function saveProjectOffline(title) {
    return buildProjectManifest(title).then(function (manifest) {
      return new Promise(function (resolve, reject) {
        if (typeof indexedDB === "undefined") {
          resolve({ stored: false, reason: "no-indexedDB", manifest: manifest });
          return;
        }
        var req = indexedDB.open("c7_studio_projects", 1);
        req.onupgradeneeded = function () {
          if (!req.result.objectStoreNames.contains("projects")) {
            req.result.createObjectStore("projects", { keyPath: "sha256" });
          }
        };
        req.onerror = function () { reject(req.error); };
        req.onsuccess = function () {
          var db = req.result;
          var tx = db.transaction("projects", "readwrite");
          tx.objectStore("projects").put(manifest);
          tx.oncomplete = function () { db.close(); resolve({ stored: true, sha256: manifest.sha256, clips: tracks.length }); };
          tx.onerror = function () { db.close(); reject(tx.error); };
        };
      });
    });
  }

  window.STUDIO_PRO = Object.freeze({
    addClip: addClip,
    trimClip: trimClip,
    splitClip: splitClip,
    addMarker: addMarker,
    exportVtt: exportVtt,
    buildProjectManifest: buildProjectManifest,
    saveProjectOffline: saveProjectOffline,
    listTracks: function () { return tracks.slice(); },
    listMarkers: function () { return markers.slice(); }
  });
})();
/* STUDIO_EXT_END */
