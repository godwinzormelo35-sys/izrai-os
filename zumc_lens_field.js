/* === UNIVERSAL SCANNER: REAL-TIME FIELD DEPLOYMENT & SAMPLE PROVENANCE === */
(function () {
  if (window.__ZUMC_LENS_FIELD_ACTIVE__) return;
  window.__ZUMC_LENS_FIELD_ACTIVE__ = true;

  const QUEUE_KEY = "zums_field_queue_v1";
  let lastGps = null;
  let lastCode = null;
  let wakeLock = null;

  function loadQueue() {
    try {
      const raw = localStorage.getItem(QUEUE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveQueue(rows) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(rows.slice(-200)));
    } catch (_) {}
  }

  async function sha256Full(buffer) {
    if (!window.crypto || !window.crypto.subtle) return "unavailable";
    const digest = await window.crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function analyzeFrame(video) {
    const w = 160;
    const h = 120;
    const probe = document.createElement("canvas");
    probe.width = w;
    probe.height = h;
    const ctx = probe.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(video, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;

    let lumaSum = 0;
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    let edgeSum = 0;
    const gray = new Float32Array(w * h);

    for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      gray[p] = y;
      lumaSum += y;
      rSum += r;
      gSum += g;
      bSum += b;
    }

    for (let y = 1; y < h; y += 1) {
      for (let x = 1; x < w; x += 1) {
        const idx = y * w + x;
        edgeSum += Math.abs(gray[idx] - gray[idx - 1]) + Math.abs(gray[idx] - gray[idx - w]);
      }
    }

    const px = w * h;
    const luma = lumaSum / px;
    const sharpness = edgeSum / ((w - 1) * (h - 1));
    const quality =
      luma < 35 ? "UNDEREXPOSED" :
      luma > 225 ? "OVEREXPOSED" :
      sharpness < 8 ? "SOFT/BLUR" : "SHARP";

    return {
      luma: Number(luma.toFixed(1)),
      sharpness: Number(sharpness.toFixed(1)),
      rgb_mean: [
        Math.round(rSum / px),
        Math.round(gSum / px),
        Math.round(bSum / px)
      ],
      quality
    };
  }

  function mount() {
    const wrap = document.querySelector(".wrap") || document.body;
    const panel = document.createElement("div");
    panel.id = "zumcFieldPanel";
    panel.className = "panel";
    panel.style.cssText =
      "font-family:monospace;font-size:11px;line-height:1.45;color:#e2e8f0;display:flex;flex-direction:column;gap:8px;";
    panel.innerHTML =
      '<div style="color:#34d399;font-weight:bold;">FIELD DEPLOYMENT &amp; SAMPLE PROVENANCE</div>' +
      '<div id="fldMetrics">Luma: -- | Sharpness: -- | RGB: -- | Gate: STANDBY</div>' +
      '<div id="fldGps">GPS (WGS84): Waiting | Sample Code: none | Queue: 0</div>' +
      '<input id="fldSampleLabel" type="text" placeholder="Sample ID / site note (e.g. ACC-SOIL-01)" />' +
      '<div class="row cols-3">' +
      '  <button type="button" class="blue" id="btnFldGps">GPS LOCK</button>' +
      '  <button type="button" class="green" id="btnFldLog">SEAL SAMPLE</button>' +
      '  <button type="button" id="btnFldExport">EXPORT QUEUE</button>' +
      "</div>";
    wrap.appendChild(panel);

    const metricsEl = document.getElementById("fldMetrics");
    const gpsEl = document.getElementById("fldGps");
    const labelEl = document.getElementById("fldSampleLabel");
    const video = document.getElementById("scanVideo");
    const detector =
      typeof window.BarcodeDetector === "function"
        ? new window.BarcodeDetector({ formats: ["qr_code", "code_128", "ean_13"] })
        : null;

    function updateGpsLine() {
      const q = loadQueue().length;
      const gpsTxt = lastGps
        ? `${lastGps.lat.toFixed(5)}, ${lastGps.lon.toFixed(5)} (±${Math.round(lastGps.acc_m)}m)`
        : "Waiting";
      gpsEl.textContent = `GPS (WGS84): ${gpsTxt} | Code: ${lastCode || "none"} | Queue: ${q}`;
    }

    document.getElementById("btnFldGps").addEventListener("click", async () => {
      if (navigator.geolocation) {
        navigator.geolocation.watchPosition(
          (pos) => {
            lastGps = {
              lat: pos.coords.latitude,
              lon: pos.coords.longitude,
              acc_m: pos.coords.accuracy,
              alt_m: pos.coords.altitude
            };
            updateGpsLine();
          },
          () => {
            gpsEl.textContent = "GPS permission denied or unavailable • Queue: " + loadQueue().length;
          },
          { enableHighAccuracy: true, maximumAge: 5000, timeout: 12000 }
        );
      }
      if (navigator.wakeLock && !wakeLock) {
        try {
          wakeLock = await navigator.wakeLock.request("screen");
        } catch (_) {}
      }
    });

    document.getElementById("btnFldLog").addEventListener("click", async () => {
      if (!video || !video.videoWidth) {
        metricsEl.textContent = "Turn camera ON before sealing a sample frame.";
        return;
      }
      const cap = document.createElement("canvas");
      cap.width = video.videoWidth;
      cap.height = video.videoHeight;
      cap.getContext("2d").drawImage(video, 0, 0, cap.width, cap.height);
      const qStats = analyzeFrame(video);

      cap.toBlob(async (blob) => {
        if (!blob) return;
        const hash = await sha256Full(await blob.arrayBuffer());
        const record = {
          timestamp_iso: new Date().toISOString(),
          sample_id: labelEl.value.trim() || lastCode || ("SAMPLE-" + Date.now()),
          barcode: lastCode,
          gps_wgs84: lastGps,
          frame_stats: qStats,
          image_bytes: blob.size,
          sha256: hash
        };
        const queue = loadQueue();
        queue.push(record);
        saveQueue(queue);
        updateGpsLine();
        const out = document.getElementById("scanOutput");
        if (out) out.value = `Sealed ${record.sample_id} • ${qStats.quality} • SHA256 ${hash.slice(0, 12)}`;
      }, "image/webp", 0.92);
    });

    document.getElementById("btnFldExport").addEventListener("click", () => {
      const queue = loadQueue();
      const blob = new Blob([JSON.stringify(queue, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zums-field-samples-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    setInterval(async () => {
      if (!video || !video.videoWidth) return;
      const st = analyzeFrame(video);
      metricsEl.textContent =
        `Luma: ${st.luma} | Sharpness: ${st.sharpness} | RGB(${st.rgb_mean.join(",")}) | Gate: ${st.quality}`;
      if (detector) {
        try {
          const codes = await detector.detect(video);
          if (codes && codes.length && codes[0].rawValue) {
            lastCode = codes[0].rawValue;
            if (!labelEl.value.trim()) labelEl.value = lastCode;
            updateGpsLine();
          }
        } catch (_) {}
      }
    }, 1000);

    updateGpsLine();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
