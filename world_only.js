(function () {
  let worldVoiceRec = null;
  let worldDraftPriceGHS = '';
  let worldDraftExpiry = 'NEVER';

  async function computeSha256Short(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        return Array.from(new Uint8Array(buf)).slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
      }
    } catch (e) {}
    return Math.random().toString(36).slice(2, 10).toUpperCase();
  }

  function downloadPostSnapshot(card) {
    const text = card.innerText.replace(/⬇️ Save|🔒 Vault Escrow|💬 Direct/g, '').trim();
    const img = card.querySelector('img');
    const payload = {
      standard: 'ZorMeLo-World-ISO8601',
      exportedAt: new Date().toISOString(),
      content: text,
      mediaDataUrl: img ? img.src : null
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `zormelo-world-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function startWorldVoiceComposer(textarea) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert('Voice dictation is not supported in this browser.');
      return;
    }
    if (worldVoiceRec) {
      try { worldVoiceRec.stop(); } catch (e) {}
      worldVoiceRec = null;
      return;
    }
    worldVoiceRec = new SR();
    worldVoiceRec.continuous = false;
    worldVoiceRec.interimResults = true;
    worldVoiceRec.lang = 'en-US';
    const baseText = textarea.value ? textarea.value.trim() + ' ' : '';
    worldVoiceRec.onresult = (ev) => {
      let transcript = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript;
      }
      textarea.value = baseText + transcript;
    };
    worldVoiceRec.onend = () => { worldVoiceRec = null; };
    try { worldVoiceRec.start(); } catch (e) {}
  }

  function enhanceWorldUI() {
    const broadcastBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Broadcast')
    );
    if (!broadcastBtn) return;

    const composerBox = broadcastBtn.closest('div[style*="border"]') || broadcastBtn.parentElement.parentElement;
    const textarea = composerBox ? composerBox.querySelector('textarea') : null;

    // 1. Inject Advanced Publishing Toolbar (Voice Dictation, GHS Escrow Price, TTL Expiry)
    if (textarea && !document.getElementById('worldProToolbar')) {
      const toolbar = document.createElement('div');
      toolbar.id = 'worldProToolbar';
      toolbar.style.cssText = 'display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center;';
      toolbar.innerHTML = `
        <button type="button" id="worldVoiceBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:6px 10px;font-size:11px;font-weight:700;">🎙️ Voice Input</button>
        <input id="worldGhsPrice" type="number" min="0" step="0.01" placeholder="GHS ₵ Price (Optional)" style="flex:1;min-width:120px;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11px;" />
        <select id="worldTtlSelect" style="background:#0b1324;color:#94a3b8;border:1px solid #334155;border-radius:8px;padding:6px 8px;font-size:11px;">
          <option value="NEVER">TTL: Permanent</option>
          <option value="1H">TTL: 1 Hour</option>
          <option value="24H">TTL: 24 Hours</option>
          <option value="7D">TTL: 7 Days</option>
        </select>
      `;
      textarea.parentElement.insertBefore(toolbar, textarea.nextSibling);

      document.getElementById('worldVoiceBtn').onclick = () => startWorldVoiceComposer(textarea);
      document.getElementById('worldGhsPrice').oninput = (e) => { worldDraftPriceGHS = e.target.value.trim(); };
      document.getElementById('worldTtlSelect').onchange = (e) => { worldDraftExpiry = e.target.value; };

      // Stamp SHA-256 Origin Hash, GHS Escrow Tag, and TTL before Broadcast fires
      if (!broadcastBtn.dataset.worldProHooked) {
        broadcastBtn.dataset.worldProHooked = '1';
        broadcastBtn.addEventListener('click', async () => {
          const raw = textarea.value.trim();
          if (!raw) return;
          const tags = [];
          if (worldDraftPriceGHS && Number(worldDraftPriceGHS) > 0) {
            tags.push(`[ISO 4217 ESCROW: GHS ${Number(worldDraftPriceGHS).toFixed(2)}]`);
          }
          if (worldDraftExpiry !== 'NEVER') {
            tags.push(`[TTL: ${worldDraftExpiry}]`);
          }
          const hash = await computeSha256Short(raw + Date.now());
          tags.push(`[SHA256:${hash}]`);
          textarea.value = `${raw}\n${tags.join(' • ')}`;
          setTimeout(() => {
            worldDraftPriceGHS = '';
            const priceInp = document.getElementById('worldGhsPrice');
            if (priceInp) priceInp.value = '';
          }, 150);
        }, true);
      }
    }

    // 2. Enhance Feed Cards with Clean Download/Export & Vault Escrow Actions
    document.querySelectorAll('.feed-item, div[style*="border-color:#10b981"], div[style*="border-radius"]').forEach(card => {
      if (card.dataset.worldCardEnhanced) return;
      const txt = card.textContent || '';
      if (!/(ISO 8601|ISO 4217|Global Edge Node|TELEMETRY|P2P SHOWCASE)/i.test(txt)) return;
      if (card.querySelector('textarea') || card.querySelector('input')) return;

      card.dataset.worldCardEnhanced = '1';
      const bar = document.createElement('div');
      bar.style.cssText = 'display:flex;gap:6px;margin-top:8px;padding-top:6px;border-top:1px solid rgba(148,163,184,0.18);flex-wrap:wrap;';

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.textContent = '⬇️ Save';
      dlBtn.style.cssText = 'background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;';
      dlBtn.onclick = () => downloadPostSnapshot(card);
      bar.appendChild(dlBtn);

      const priceMatch = txt.match(/GHS\s*([0-9]+(?:\.[0-9]+)?)/i);
      if (priceMatch || /ISO 4217|P2P SHOWCASE/i.test(txt)) {
        const escrowBtn = document.createElement('button');
        escrowBtn.type = 'button';
        escrowBtn.textContent = priceMatch ? `🔒 Vault Escrow (₵${priceMatch[1]})` : '🔒 Vault Escrow';
        escrowBtn.style.cssText = 'background:#065f46;color:#a7f3d0;border:1px solid #10b981;border-radius:7px;padding:4px 8px;font-size:10.5px;font-weight:700;';
        escrowBtn.onclick = () => {
          const amt = priceMatch ? priceMatch[1] : '0.00';
          alert(`[CoRe7 Vault Escrow] Ready to lock GHS ₵${amt} in Escrow Ledger until delivery confirmation.`);
        };
        bar.appendChild(escrowBtn);
      }

      card.appendChild(bar);
    });
  }

  const obs = new MutationObserver(enhanceWorldUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();

// Standardized Core 2 World Action Handlers
(function () {
  window.worldToggleProfileEdit = function () {
    const box = document.getElementById('worldProfileEditBox') || document.querySelector('#screenBody input')?.parentElement;
    if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
  };
  window.worldSetAvatar = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      localStorage.setItem('zml_world_avatar', e.target.result);
      const img = document.querySelector('#screenBody img');
      if (img) img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };
  let pendingWorldPhoto = '';
  window.worldAttachPhoto = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => { pendingWorldPhoto = e.target.result; alert('✔ Photo attached to World post.'); };
    reader.readAsDataURL(file);
  };
  window.worldPublish = function () {
    const inp = document.querySelector('#screenBody textarea, #screenBody input[type="text"]');
    const text = inp ? inp.value.trim() : '';
    if (!text && !pendingWorldPhoto) return alert('Enter a message or attach a photo first.');
    const posts = JSON.parse(localStorage.getItem('zml_world_posts') || '[]');
    posts.unshift({ id: Date.now(), author: localStorage.getItem('zml_world_identity') || 'CoRe7-Node', text, photo: pendingWorldPhoto, ts: new Date().toISOString() });
    localStorage.setItem('zml_world_posts', JSON.stringify(posts.slice(0, 50)));
    if (inp) inp.value = '';
    pendingWorldPhoto = '';
    alert('✔ Published to ZorMeLo World Mesh.');
  };
  window.worldFilter = function (tag) {
    document.querySelectorAll('#screenBody .feed-item').forEach(el => {
      el.style.display = (!tag || tag === 'all' || el.textContent.toLowerCase().includes(tag.toLowerCase())) ? '' : 'none';
    });
  };
})();
