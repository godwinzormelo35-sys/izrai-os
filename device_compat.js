// ZAI-UNIFIED-001 (K=10) Universal Phone & Cross-OS Compatibility Layer (v53)
window.ZAIDeviceCompat = {
  profile: { os: "Android/Web", lowRam: false, ios: false, audioMime: "audio/webm" },
  detect() {
    const ua = navigator.userAgent || "";
    const ios = /iPhone|iPad|iPod/i.test(ua);
    const ram = navigator.deviceMemory || 4;
    const lowRam = ram <= 2;
    let audioMime = "audio/webm";
    if (window.MediaRecorder && MediaRecorder.isTypeSupported) {
      if (MediaRecorder.isTypeSupported("audio/webm")) audioMime = "audio/webm";
      else if (MediaRecorder.isTypeSupported("audio/mp4")) audioMime = "audio/mp4";
    }
    this.profile = { os: ios ? "iOS" : (/Android/i.test(ua) ? "Android" : "Desktop/Web"), lowRam, ios, ram, audioMime };

    // Apply low-RAM lightweight mode for entry-level phones (1GB-2GB RAM)
    if (lowRam) {
      document.documentElement.classList.add("zai-lite-mode");
      const st = document.createElement("style");
      st.textContent = ".zai-lite-mode * { backdrop-filter: none !important; transition: none !important; animation: none !important; }";
      document.head.appendChild(st);
    }
  }
};

window.addEventListener("DOMContentLoaded", () => {
  ZAIDeviceCompat.detect();
  // Patch MediaRecorder MIME type in ZAIMediaStudio for universal Android + iOS support
  if (window.ZAIMediaStudio) {
    const origVoice = window.ZAIMediaStudio.toggleVoiceNote.bind(window.ZAIMediaStudio);
    window.ZAIMediaStudio.toggleVoiceNote = async function(coreId) {
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        if (window.ZAIVoiceSync) return window.ZAIVoiceSync.dictate(coreId);
        return alert("Voice recording not supported on this browser—use the text box.");
      }
      return origVoice(coreId);
    };
  }
});
