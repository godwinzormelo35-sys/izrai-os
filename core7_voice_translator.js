(function () {
  if (window.__c7VoiceTranslatorLoaded) return;
  window.__c7VoiceTranslatorLoaded = true;

  var CACHE_KEY = "c7_tr_cache_v1";
  var LANGS = [
    ["en", "English", "en-GH", "ltr"],
    ["fr", "Français", "fr-FR", "ltr"],
    ["es", "Español", "es-ES", "ltr"],
    ["pt", "Português", "pt-PT", "ltr"],
    ["ar", "العربية", "ar-EG", "rtl"],
    ["sw", "Kiswahili", "sw-KE", "ltr"],
    ["ha", "Hausa", "ha-NG", "ltr"],
    ["ak", "Akan (Twi)", "ak-GH", "ltr"],
    ["de", "Deutsch", "de-DE", "ltr"],
    ["it", "Italiano", "it-IT", "ltr"],
    ["ru", "Русский", "ru-RU", "ltr"],
    ["tr", "Türkçe", "tr-TR", "ltr"],
    ["hi", "हिन्दी", "hi-IN", "ltr"],
    ["zh", "中文", "zh-CN", "ltr"],
    ["ja", "日本語", "ja-JP", "ltr"],
    ["ko", "한국어", "ko-KR", "ltr"]
  ];

  function metaOf(code) {
    for (var i = 0; i < LANGS.length; i++) {
      if (LANGS[i][0] === code) return LANGS[i];
    }
    return LANGS[0];
  }

  function readCache(k) {
    try {
      var m = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      return typeof m[k] === "string" ? m[k] : "";
    } catch (e) {
      return "";
    }
  }

  function writeCache(k, val) {
    try {
      var m = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
      var keys = Object.keys(m);
      if (keys.length > 60) delete m[keys[0]];
      m[k] = val;
      localStorage.setItem(CACHE_KEY, JSON.stringify(m));
    } catch (e) {}
  }

  async function translateText(text, src, dst) {
    var clean = String(text || "").trim();
    if (!clean) return "";
    if (src === dst) return clean;
    var ck = src + "|" + dst + "|" + clean.toLowerCase();
    var hit = readCache(ck);
    if (hit) return hit;

    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 7000) : null;
    try {
      var api = "https://" + "api.mymemory.translated.net" + "/get?q=" +
        encodeURIComponent(clean) + "&langpair=" + encodeURIComponent(src + "|" + dst);
      var res = await fetch(api, ctrl ? { signal: ctrl.signal } : undefined);
      if (res && res.ok) {
        var data = await res.json();
        var tr = data && data.responseData && data.responseData.translatedText;
        if (tr && typeof tr === "string") {
          writeCache(ck, tr);
          return tr;
        }
      }
    } catch (e) {
    } finally {
      if (timer) clearTimeout(timer);
    }
    return "";
  }

  function speakText(text, langCode) {
    if (!text || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = metaOf(langCode)[2];
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function mount() {
    var host = document.getElementById("c7IsoCodataBox") || document.getElementById("c7HomepageAccessCard");
    if (!host || document.getElementById("c7LangStudio")) return;

    var wrap = document.createElement("div");
    wrap.id = "c7LangStudio";
    wrap.style.cssText =
      "margin-top:8px;padding-top:8px;border-top:1px solid #1e3a5f;" +
      "display:flex;flex-direction:column;gap:6px;font-family:system-ui,-apple-system,sans-serif;";

    var opts = LANGS.map(function (l) {
      return '<option value="' + l[0] + '">' + l[0].toUpperCase() + " — " + l[1] + "</option>";
    }).join("");

    wrap.innerHTML =
      '<div style="color:#94a3b8;font-size:10px;font-family:ui-monospace,monospace;">WRITER • TRANSLATOR • INTERPRETER • VOICE</div>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">' +
      '<select id="c7TrSrc" aria-label="Source language" style="background:#0d1f3a;color:#f8fafc;border:1px solid #335584;border-radius:6px;padding:4px 6px;font-size:11px;">' + opts + "</select>" +
      '<select id="c7TrDst" aria-label="Target language" style="background:#0d1f3a;color:#f8fafc;border:1px solid #335584;border-radius:6px;padding:4px 6px;font-size:11px;">' + opts + "</select>" +
      "</div>" +
      '<textarea id="c7TrIn" rows="2" placeholder="Write or dictate text..." ' +
      'style="width:100%;box-sizing:border-box;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px;font-size:12px;"></textarea>' +
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">' +
      '<button id="c7BtnMic" type="button" style="padding:7px;border-radius:8px;border:1px solid #38bdf8;background:#0c4a6e;color:#e0f2fe;font-size:11px;font-weight:700;cursor:pointer;">Voice Input</button>' +
      '<button id="c7BtnGo" type="button" style="padding:7px;border-radius:8px;border:1px solid #10b981;background:#10b981;color:#032117;font-size:11px;font-weight:700;cursor:pointer;">Translate</button>' +
      '<button id="c7BtnInterp" type="button" style="padding:7px;border-radius:8px;border:1px solid #f59e0b;background:#451a03;color:#fde68a;font-size:11px;font-weight:700;cursor:pointer;">Live Interpret</button>' +
      '<button id="c7BtnSpeak" type="button" style="padding:7px;border-radius:8px;border:1px solid #335584;background:#0d1f3a;color:#e2e8f0;font-size:11px;font-weight:700;cursor:pointer;">Speak Output</button>' +
      "</div>" +
      '<div id="c7TrOut" style="min-height:28px;padding:7px;border-radius:8px;background:#020617;border:1px solid #1e293b;color:#34d399;font-size:12px;line-height:1.4;"></div>';

    host.appendChild(wrap);

    var srcSel = wrap.querySelector("#c7TrSrc");
    var dstSel = wrap.querySelector("#c7TrDst");
    var inp = wrap.querySelector("#c7TrIn");
    var out = wrap.querySelector("#c7TrOut");
    srcSel.value = document.documentElement.lang && metaOf(document.documentElement.lang)[0] || "en";
    dstSel.value = srcSel.value === "fr" ? "en" : "fr";

    function syncDir() {
      inp.setAttribute("dir", metaOf(srcSel.value)[3]);
      out.setAttribute("dir", metaOf(dstSel.value)[3]);
    }
    srcSel.addEventListener("change", syncDir);
    dstSel.addEventListener("change", syncDir);
    syncDir();

    async function runTranslate(speakAfter) {
      var val = String(inp.value || "").trim();
      if (!val) {
        out.textContent = "Type or dictate a sentence first.";
        return;
      }
      out.textContent = "Translating...";
      var res = await translateText(val, srcSel.value, dstSel.value);
      if (!res) {
        out.textContent = "Translation unavailable offline — try again with signal.";
        return;
      }
      out.textContent = res;
      if (speakAfter) speakText(res, dstSel.value);
    }

    function startDictation(autoInterpret) {
      var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Rec) {
        out.textContent = "Voice recognition is not supported in this browser; use Chrome on Android.";
        return;
      }
      try {
        var rec = new Rec();
        rec.lang = metaOf(srcSel.value)[2];
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        out.textContent = "Listening (" + metaOf(srcSel.value)[1] + ")...";
        rec.onresult = function (ev) {
          var spoken = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
          if (spoken) {
            inp.value = spoken;
            if (autoInterpret) runTranslate(true);
            else out.textContent = "Captured voice input.";
          }
        };
        rec.onerror = function (ev) {
          out.textContent = "Mic status: " + (ev.error || "permission denied or unavailable");
        };
        rec.start();
      } catch (e) {
        out.textContent = "Could not start microphone.";
      }
    }

    wrap.querySelector("#c7BtnMic").addEventListener("click", function () { startDictation(false); });
    wrap.querySelector("#c7BtnGo").addEventListener("click", function () { runTranslate(false); });
    wrap.querySelector("#c7BtnInterp").addEventListener("click", function () { startDictation(true); });
    wrap.querySelector("#c7BtnSpeak").addEventListener("click", function () { speakText(out.textContent, dstSel.value); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mount, 450); });
  } else {
    setTimeout(mount, 450);
  }
  setTimeout(mount, 1300);
})();
