(function () {
  "use strict";

  var STORE_KEY = "zml_tube_meta_v1";
  var activeCat = "All";
  var POSTER_URI =
    "data:image/svg+xml;charset=utf-8," +
    "%3Csvg xmlns='http://w3.org' viewBox='0 0 640 360'%3E" +
    "%3Crect width='640' height='360' fill='%23020617'/%3E" +
    "%3Cpolygon points='292,140 292,220 364,180' fill='%23ef4444'/%3E" +
    "%3Ctext x='320' y='262' text-anchor='middle' fill='%23cbd5e1' " +
    "font-family='monospace' font-size='16' font-weight='700'%3E" +
    "Tube - Tap + Add Videos to play%3C/text%3E%3C/svg%3E";

  function loadMeta() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};
    } catch (_) {
      return {};
    }
  }

  function saveMeta(obj) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(obj));
    } catch (_) {}
  }

  function hideEmptyFooterBox() {
    document.querySelectorAll("div, section").forEach(function (box) {
      if (box.querySelector("input, textarea, select, button, img, video, canvas, a")) return;
      if (String(box.textContent || "").trim()) return;
      if (box.offsetHeight >= 24 && box.offsetHeight <= 64) {
        box.style.display = "none";
      }
    });
  }

  function mount() {
    hideEmptyFooterBox();
    var video = document.querySelector("video");
    if (!video) return;
    video.poster = POSTER_URI;
    if (document.getElementById("zmlTubeYtBar")) return;

    var meta = loadMeta();
    var bar = document.createElement("section");
    bar.id = "zmlTubeYtBar";
    bar.style.cssText =
      "max-width:680px;margin:10px auto;padding:12px;border-radius:12px;" +
      "background:#0f172a;border:1px solid #334155;color:#f8fafc;font-family:system-ui,sans-serif;" +
      "display:flex;flex-direction:column;gap:10px;";

    var searchIn = document.createElement("input");
    searchIn.id = "zmlTubeSearchInput";
    searchIn.type = "search";
    searchIn.placeholder = "Search Queue & chapters...";
    searchIn.style.cssText =
      "width:100%;min-height:42px;padding:8px 12px;border-radius:10px;" +
      "border:1px solid #475569;background:#020617;color:#f8fafc;font-size:14px;";

    var chips = document.createElement("div");
    chips.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    ["All", "Music", "Science", "Live", "Saved"].forEach(function (cat) {
      var c = document.createElement("button");
      c.type = "button";
      c.textContent = cat;
      c.style.cssText =
        "min-height:36px;padding:6px 12px;border-radius:999px;font:700 12px/1 system-ui,sans-serif;cursor:pointer;" +
        "border:1px solid " + (cat === activeCat ? "#38bdf8" : "#334155") + ";" +
        "background:" + (cat === activeCat ? "#0369a1" : "#020617") + ";color:#f8fafc;";
      c.addEventListener("click", function () {
        activeCat = cat;
        Array.prototype.forEach.call(chips.children, function (b) {
          var on = b.textContent === activeCat;
          b.style.borderColor = on ? "#38bdf8" : "#334155";
          b.style.background = on ? "#0369a1" : "#020617";
        });
        filterItems();
      });
      chips.appendChild(c);
    });

    var actions = document.createElement("div");
    actions.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;";

    var likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.textContent = "Like (" + (meta.likes || 0) + ")";
    likeBtn.style.cssText = "min-height:40px;border-radius:10px;border:1px solid #334155;background:#020617;color:#f8fafc;font:700 12.5px/1 system-ui,sans-serif;cursor:pointer;";
    likeBtn.addEventListener("click", function () {
      meta.likes = (meta.likes || 0) + 1;
      saveMeta(meta);
      likeBtn.textContent = "Like (" + meta.likes + ")";
    });

    var subBtn = document.createElement("button");
    subBtn.type = "button";
    subBtn.textContent = meta.subscribed ? "Subscribed" : "Subscribe";
    subBtn.style.cssText =
      "min-height:40px;border-radius:10px;border:1px solid #ef4444;" +
      "background:" + (meta.subscribed ? "#334155" : "#b91c1c") + ";color:#fff;font:700 12.5px/1 system-ui,sans-serif;cursor:pointer;";
    subBtn.addEventListener("click", function () {
      meta.subscribed = !meta.subscribed;
      saveMeta(meta);
      subBtn.textContent = meta.subscribed ? "Subscribed" : "Subscribe";
      subBtn.style.background = meta.subscribed ? "#334155" : "#b91c1c";
    });

    var saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.textContent = meta.saved ? "Saved" : "Watch Later";
    saveBtn.style.cssText =
      "min-height:40px;border-radius:10px;border:1px solid #334155;" +
      "background:#020617;color:" + (meta.saved ? "#34d399" : "#f8fafc") + ";font:700 12.5px/1 system-ui,sans-serif;cursor:pointer;";
    saveBtn.addEventListener("click", function () {
      meta.saved = !meta.saved;
      saveMeta(meta);
      saveBtn.textContent = meta.saved ? "Saved" : "Watch Later";
      saveBtn.style.color = meta.saved ? "#34d399" : "#f8fafc";
    });

    function filterItems() {
      var q = String(searchIn.value || "").trim().toLowerCase();
      document.querySelectorAll("#queue li, #queue > div, .queue-item").forEach(function (item) {
        var t = String(item.textContent || "").toLowerCase();
        var matchText = !q || t.indexOf(q) !== -1;
        var matchCat = activeCat === "All" || (activeCat === "Saved" ? Boolean(meta.saved) : t.indexOf(activeCat.toLowerCase()) !== -1);
        item.style.display = matchText && matchCat ? "" : "none";
      });
    }
    searchIn.addEventListener("input", filterItems);

    actions.appendChild(likeBtn);
    actions.appendChild(subBtn);
    actions.appendChild(saveBtn);
    bar.appendChild(searchIn);
    bar.appendChild(chips);
    bar.appendChild(actions);

    var host = video.closest("section, article, div") || document.body;
    if (host.parentNode) {
      host.parentNode.insertBefore(bar, host.nextSibling);
    } else {
      document.body.appendChild(bar);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
