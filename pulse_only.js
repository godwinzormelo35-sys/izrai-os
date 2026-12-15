(function () {
  let pulseRec = null;
  let pulseActiveRoom = 'PULSE-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  function triggerPulseHaptic(pattern) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern || [120, 60, 240, 60, 120]); } catch (e) {}
    }
  }

  function speakIfBlind(text) {
    const blindActive = document.body.innerText.includes('Blind') &&
      Array.from(document.querySelectorAll('button')).some(b => /Blind/i.test(b.textContent) && /active|on|38bdf8|10b981/i.test(b.className + b.style.cssText));
    if (blindActive && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
      } catch (e) {}
    }
  }

  function startIso639Speech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const ccBox = Array.from(document.querySelectorAll('*')).find(
      el => el.children.length === 0 && el.textContent.includes('[ISO 639 CC]')
    );
    if (!SR) {
      if (ccBox) ccBox.textContent = '[ISO 639 CC] Browser speech engine standby (manual/dispatch active).';
      return;
    }
    if (pulseRec) { try { pulseRec.stop(); } catch (e) {} }
    pulseRec = new SR();
    pulseRec.continuous = true;
    pulseRec.interimResults = true;
    pulseRec.lang = 'en-US';
    pulseRec.onresult = (ev) => {
      let transcript = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript;
      }
      if (ccBox && transcript.trim()) {
        ccBox.textContent = `[ISO 639 LIVE] ${transcript.trim()}`;
      }
    };
    pulseRec.onerror = () => {};
    try { pulseRec.start(); } catch (e) {}
  }

  function enhancePulseUI() {
    const copyBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Copy Room Token')
    );
    if (!copyBtn || document.getElementById('pulseShareJoinRow')) return;

    // 1. Add Share Room + Join Token controls right below Copy Room Token
    const row = document.createElement('div');
    row.id = 'pulseShareJoinRow';
    row.style.cssText = 'display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;';
    row.innerHTML = `
      <button type="button" id="pulseShareBtn" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px;font-weight:700;font-size:12px;">📤 Share Room</button>
      <input id="pulseJoinInput" placeholder="Paste Room Token..." style="flex:1.4;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:9px;font-size:12px;" />
      <button type="button" id="pulseJoinBtn" style="background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:10px 12px;font-weight:700;font-size:12px;">Join</button>
    `;
    copyBtn.parentElement.appendChild(row);

    document.getElementById('pulseShareBtn').onclick = async () => {
      triggerPulseHaptic([80, 40, 80]);
      const shareUrl = `${location.origin}${location.pathname}#pulse=${pulseActiveRoom}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: 'ZorMeLo Pulse Room', text: `Join CoRe7 Pulse Room: ${pulseActiveRoom}`, url: shareUrl });
          return;
        } catch (e) {}
      }
      if (navigator.clipboard) await navigator.clipboard.writeText(shareUrl);
      alert('Pulse Room Link copied: ' + shareUrl);
    };

    document.getElementById('pulseJoinBtn').onclick = () => {
      const val = document.getElementById('pulseJoinInput').value.trim();
      if (!val) return;
      pulseActiveRoom = val.replace(/^.*#pulse=/, '');
      triggerPulseHaptic([100, 50, 200]);
      const ccBox = Array.from(document.querySelectorAll('*')).find(
        el => el.children.length === 0 && el.textContent.includes('[ISO 639')
      );
      if (ccBox) ccBox.textContent = `[ISO 639 CC] Linked to Room ${pulseActiveRoom} • Haptic & Live Captions Armed.`;
      speakIfBlind(`Linked to Pulse room ${pulseActiveRoom}`);
    };

    // 2. Hook Voice/Video/Ping buttons for Haptic + Live Speech Recognition
    document.querySelectorAll('button').forEach(btn => {
      if (btn.dataset.pulseEnhanced) return;
      if (/Voice Call|Video Call/i.test(btn.textContent)) {
        btn.dataset.pulseEnhanced = '1';
        btn.addEventListener('click', () => {
          triggerPulseHaptic([150, 70, 150]);
          startIso639Speech();
          speakIfBlind('Pulse live call and ISO 639 captioning started');
        });
      } else if (/Ping/i.test(btn.textContent)) {
        btn.dataset.pulseEnhanced = '1';
        btn.addEventListener('click', () => {
          triggerPulseHaptic([120, 60, 240, 60, 120]);
          const inp = btn.parentElement ? btn.parentElement.querySelector('input') : null;
          if (inp && inp.value.trim()) speakIfBlind('UTC pulse alert: ' + inp.value.trim());
        });
      }
    });
  }

  const obs = new MutationObserver(enhancePulseUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();
