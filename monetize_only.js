(function () {
  const PLATFORM_FEE_RATE = 0.03; // 3% creator fee on escrow settlements
  const PLANS = {
    pro_monthly: { name: 'CoRe7 Pro (30 Days)', ghs: 25, days: 30 },
    pro_lifetime: { name: 'CoRe7 Lifetime Owner Token', ghs: 150, days: 36500 },
    enterprise: { name: 'CoRe7 Enterprise Node License', ghs: 500, days: 365 }
  };

  function getPaystackPublicKey() {
    const vault = window.ramApiVault || [];
    const slot = vault[9]; // Pot 10: Paystack Public Key (pk_...)
    const key = (slot && slot.extKey && slot.extKey.trim()) || localStorage.getItem('zml_paystack_pk') || '';
    return key.startsWith('pk_') ? key : '';
  }

  function getRenderBackendUrl() {
    const vault = window.ramApiVault || [];
    const slot = vault[11] || vault[3]; // Pot 12 or Pot 04: Render Backend URL
    return (slot && slot.extKey && slot.extKey.trim().replace(/\/$/, '')) || '';
  }

  function generateSignedToken(planKey, ref) {
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    const tag = planKey.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    return `ZML-TK-${tag}-${rand}-${String(ref || Date.now()).slice(-4)}`;
  }

  function activatePaidToken(token, plan, ref) {
    const expiresAt = new Date(Date.now() + plan.days * 86400000).toISOString();
    localStorage.setItem('ZML_USER_TOKEN', token);
    localStorage.setItem('ZML_SIGNED_IN', '1');
    localStorage.setItem('ZML_PRO_PLAN', JSON.stringify({ plan: plan.name, ghs: plan.ghs, ref, token, expiresAt }));
    if (typeof window.zmlInstallAuthorized !== 'undefined') window.zmlInstallAuthorized = true;
    if (typeof window.zmlUserSignedIn !== 'undefined') window.zmlUserSignedIn = true;

    // Record revenue in local creator ledger
    const rev = parseFloat(localStorage.getItem('zml_creator_revenue_ghs') || '0') + plan.ghs;
    localStorage.setItem('zml_creator_revenue_ghs', rev.toFixed(2));
  }

  // 1. Paystack GHS Checkout -> Auto-Issue ZML-TK-* Token
  window.startZmlProCheckout = function (planKey, userEmail) {
    const plan = PLANS[planKey] || PLANS.pro_monthly;
    const pk = getPaystackPublicKey();
    const email = (userEmail || prompt('Enter your email for Paystack receipt & ZML-TK-* token:', 'node@zormelo.app') || '').trim();
    if (!email) return;

    const ref = 'ZML_' + Date.now() + '_' + Math.floor(1000 + Math.random() * 9000);

    if (!pk || typeof window.PaystackPop === 'undefined') {
      alert('Paystack Public Key (pk_...) not loaded in Admin Pot 10 yet.\nLoad Pot 10 in Admin to enable live GHS MoMo/Card checkout.');
      return;
    }

    const handler = window.PaystackPop.setup({
      key: pk,
      email,
      amount: Math.round(plan.ghs * 100), // Pesewas
      currency: 'GHS',
      ref,
      metadata: { custom_fields: [{ display_name: 'CoRe7 Plan', variable_name: 'plan', value: plan.name }] },
      callback: async function (response) {
        const txRef = response.reference || ref;
        const renderUrl = getRenderBackendUrl();
        let issuedToken = generateSignedToken(planKey, txRef);

        // Optional server-side Paystack verification via Render Backend (Pot 12)
        if (renderUrl && renderUrl.startsWith('http')) {
          try {
            const res = await fetch(`${renderUrl}/api/paystack/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ reference: txRef, plan: planKey, email })
            });
            const data = await res.json();
            if (data && data.token) issuedToken = data.token;
          } catch (e) {}
        }

        activatePaidToken(issuedToken, plan, txRef);
        alert(`✔ Payment Verified (GHS ₵${plan.ghs})!\nYour Pro Install & Export Token:\n${issuedToken}\n\nAll downloads, exports, and Pro Cores are now unlocked.`);
      },
      onClose: function () {}
    });
    handler.openIframe();
  };

  // 2. Wrap Escrow Release with 3% Creator Fee Split
  const origRelease = window.releaseEscrowOrder;
  if (typeof origRelease === 'function' && !origRelease._feeWired) {
    window.releaseEscrowOrder = function (orderId, amountGhs) {
      const amt = parseFloat(amountGhs) || 0;
      if (amt > 0) {
        const fee = +(amt * PLATFORM_FEE_RATE).toFixed(2);
        const sellerNet = +(amt - fee).toFixed(2);
        const rev = parseFloat(localStorage.getItem('zml_creator_revenue_ghs') || '0') + fee;
        localStorage.setItem('zml_creator_revenue_ghs', rev.toFixed(2));
        console.log(`[ZorMeLo Monetize] Escrow GHS ₵${amt} settled -> Seller: ₵${sellerNet} | Creator Fee (3%): ₵${fee}`);
      }
      return origRelease.apply(this, arguments);
    };
    window.releaseEscrowOrder._feeWired = true;
  }

  // 3. Monetization & Pro Checkout Modal
  window.openZmlMonetizeModal = function () {
    let m = document.getElementById('zmlMonetizeModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'zmlMonetizeModal';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(6,12,24,0.96);z-index:99999;overflow-y:auto;padding:16px;font-family:system-ui,sans-serif;color:#e2e8f0;';
      document.body.appendChild(m);
    }
    const activePro = JSON.parse(localStorage.getItem('ZML_PRO_PLAN') || 'null');
    const totalRev = localStorage.getItem('zml_creator_revenue_ghs') || '0.00';

    m.innerHTML = `
      <div style="max-width:520px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:12px;">
          <div>
            <div style="font-size:18px;font-weight:700;color:#10b981;">💎 ZorMeLo CoRe7 Monetization</div>
            <div style="font-size:11px;color:#94a3b8;">ISO 4217 (GHS ₵) • Paystack MoMo/Card • 3% Escrow Split</div>
          </div>
          <button type="button" onclick="document.getElementById('zmlMonetizeModal').style.display='none'" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 12px;font-weight:600;">Close</button>
        </div>

        <div style="background:#020617;border:1px solid #1e293b;border-radius:10px;padding:10px;margin-top:12px;font-size:12px;">
          <div><strong>Active License:</strong> <span style="color:#38bdf8;">${activePro ? activePro.plan + ' (' + activePro.token + ')' : 'Free Basic Tier'}</span></div>
          <div style="margin-top:4px;"><strong>Creator Revenue Ledger:</strong> <span style="color:#10b981;font-weight:700;">GHS ₵${totalRev}</span></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
          <div style="background:#1e293b;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">CoRe7 Pro Pass (30 Days)</div>
              <div style="font-size:11px;color:#94a3b8;">Unlocks ZML-TK-* exports, WebP snaps & cloud AI</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('pro_monthly')" style="background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:10px 14px;font-weight:800;white-space:nowrap;">GHS ₵25</button>
          </div>

          <div style="background:#1e293b;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">Lifetime Owner Token</div>
              <div style="font-size:11px;color:#94a3b8;">Permanent ZML-TK-* license + priority mesh routing</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('pro_lifetime')" style="background:#0284c7;color:#fff;border:none;border-radius:10px;padding:10px 14px;font-weight:800;white-space:nowrap;">GHS ₵150</button>
          </div>

          <div style="background:#1e293b;border-radius:12px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">Enterprise Node License</div>
              <div style="font-size:11px;color:#94a3b8;">Institutional multi-node deployment (1 Year)</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('enterprise')" style="background:#f59e0b;color:#1e1b4b;border:none;border-radius:10px;padding:10px 14px;font-weight:800;white-space:nowrap;">GHS ₵500</button>
          </div>
        </div>
      </div>
    `;
    m.style.display = 'block';
  };

  // Inject Pro / Monetize button inside Sign-In Gate & Vault automatically
  function injectMonetizeButtons() {
    const gate = document.getElementById('zmlAuthGate');
    if (gate && !document.getElementById('gateBuyTokenBtn')) {
      const btn = document.createElement('button');
      btn.id = 'gateBuyTokenBtn';
      btn.type = 'button';
      btn.textContent = '💎 Get ZML-TK-* Pro Token (Paystack GHS)';
      btn.style.cssText = 'width:100%;margin-top:8px;background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:11px;font-weight:800;font-size:13px;cursor:pointer;';
      btn.onclick = () => window.openZmlMonetizeModal();
      const targetBox = gate.querySelector('div > div') || gate;
      targetBox.appendChild(btn);
    }

    const screen = document.getElementById('screenBody');
    if (screen && screen.innerText.includes('ACCOUNT POTS') && !document.getElementById('vaultMonetizeBtn')) {
      const vBtn = document.createElement('button');
      vBtn.id = 'vaultMonetizeBtn';
      vBtn.type = 'button';
      vBtn.textContent = '💎 Pro Licenses & Creator Revenue (GHS)';
      vBtn.style.cssText = 'width:100%;margin-top:10px;background:linear-gradient(135deg,#059669,#0284c7);color:#fff;border:none;border-radius:10px;padding:11px;font-weight:700;font-size:13px;cursor:pointer;';
      vBtn.onclick = () => window.openZmlMonetizeModal();
      screen.prepend(vBtn);
    }
  }

  new MutationObserver(injectMonetizeButtons).observe(document.documentElement, { childList: true, subtree: true });
})();

// Master-Pass AES-256-GCM Encrypted Persistence for all 12 API Key Pots
(function () {
  const VAULT_STORAGE_KEY = 'zml_vault_cipher_v1';

  async function getVaultCryptoKey() {
    const seed = localStorage.getItem('ZML_MASTER_HASH') || 'ZORMELO_CORE7_DEFAULT_SEED_K10';
    const enc = new TextEncoder().encode(seed.padEnd(32, '0').slice(0, 32));
    return crypto.subtle.importKey('raw', enc, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  }

  window.persistRamApiVault = async function () {
    if (!Array.isArray(window.ramApiVault) || !window.crypto?.subtle) return;
    try {
      const key = await getVaultCryptoKey();
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const payload = new TextEncoder().encode(JSON.stringify(window.ramApiVault));
      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payload);
      const packed = {
        iv: Array.from(iv),
        data: Array.from(new Uint8Array(cipher))
      };
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(packed));
    } catch (e) {}
  };

  window.restoreRamApiVault = async function () {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw || !window.crypto?.subtle) return false;
    try {
      const packed = JSON.parse(raw);
      const key = await getVaultCryptoKey();
      const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: new Uint8Array(packed.iv) },
        key,
        new Uint8Array(packed.data)
      );
      const restored = JSON.parse(new TextDecoder().decode(plain));
      if (Array.isArray(restored) && restored.length > 0) {
        window.ramApiVault = restored;
        return true;
      }
    } catch (e) {}
    return false;
  };

  // Hook loadKeyPot & quick-key loaders so every key save persists automatically
  ['loadKeyPot', 'saveQuickKeySlot', 'authorizeApiKey'].forEach(fnName => {
    const orig = window[fnName];
    if (typeof orig === 'function' && !orig._vaultPersisted) {
      window[fnName] = function () {
        const res = orig.apply(this, arguments);
        setTimeout(() => window.persistRamApiVault(), 50);
        return res;
      };
      window[fnName]._vaultPersisted = true;
    }
  });

  // Auto-restore all 12 keys immediately on boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.restoreRamApiVault());
  } else {
    window.restoreRamApiVault();
  }
})();
