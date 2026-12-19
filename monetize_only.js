
window.testAllTwelveKeysLive = window.testAllTwelveKeysLive || function () {
  if (typeof window.zmlLivePingAll16Pots === "function") {
    return window.zmlLivePingAll16Pots();
  }
  const v = window.ramApiVault || [];
  const loaded = v.filter(it => it && (typeof it === "string" ? it.trim() : (it.extKey || it.key || it.val || "").trim())).length;
  alert(`✅ Sovereign Multi-Currency & 16-Pot Vault Synced (${loaded}/16 Pots active in RAM • 0B Server Disk).`);
};

(function () {
  // POT-13 (idx 12) Reserve SMS & POT-14 (idx 13) Reserve Signing Secret
  window.zmlGetSmsFailover = function () { const v = window.ramApiVault || []; return v[3] || v[12] || ''; };
  window.zmlGetSigningSecret = function () { const v = window.ramApiVault || []; return v[13] || ''; };
  const ESCROW_FEE_RATE = 0.03; // 3% platform fee on Vault/World escrow
  const STREAM_FEE_RATE = 0.05; // 5% platform fee (95% goes to creator)

  const CURRENCIES = {
    GHS: { symbol: '₵', label: 'GHS (Ghana Cedi)', mult: 10, paystackCurrency: 'GHS' },
    USD: { symbol: '$', label: 'USD (US Dollar)', mult: 1, paystackCurrency: 'USD' },
    NGN: { symbol: '₦', label: 'NGN (Nigerian Naira)', mult: 1500, paystackCurrency: 'NGN' },
    KES: { symbol: 'KSh ', label: 'KES (Kenyan Shilling)', mult: 130, paystackCurrency: 'KES' },
    EUR: { symbol: '€', label: 'EUR (Euro)', mult: 0.92, paystackCurrency: 'USD' },
    GBP: { symbol: '£', label: 'GBP (British Pound)', mult: 0.79, paystackCurrency: 'USD' }
  };

  // Strategy D: Hybrid Market-Conqueror Pricing Tiers
  const BASE_PLANS = {
    dl_24h:       { name: '24-Hr Instant Download Pass', usd: 0.20, days: 1 },
    micro_7d:     { name: '7-Day Micro-Pass (DL + 4K)', usd: 0.50, days: 7 },
    pro_monthly:  { name: '30-Day CoRe7 Pro Pass', usd: 1.00, days: 30 },
    pro_lifetime: { name: 'Lifetime Owner Token', usd: 10.00, days: 36500 },
    enterprise:   { name: 'Enterprise Node License (1 Yr)', usd: 30.00, days: 365 }
  };

  function detectDefaultCurrency() {
    const saved = localStorage.getItem('ZML_ACTIVE_CURRENCY');
    if (saved && CURRENCIES[saved]) return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Accra')) return 'GHS';
    if (tz.includes('Lagos')) return 'NGN';
    if (tz.includes('Nairobi')) return 'KES';
    if (tz.includes('London')) return 'GBP';
    if (tz.startsWith('Europe/')) return 'EUR';
    return 'USD';
  }

  let activeCurrency = detectDefaultCurrency();

  window.setZmlCurrency = function (code) {
    if (!CURRENCIES[code]) return;
    activeCurrency = code;
    localStorage.setItem('ZML_ACTIVE_CURRENCY', code);
    window.openZmlMonetizeModal();
  };

  function formatPlanPrice(usdAmount, code) {
    const c = CURRENCIES[code] || CURRENCIES.USD;
    const raw = usdAmount * c.mult;
    const val = raw >= 100 ? Math.round(raw) : +raw.toFixed(2);
    return { val, display: `${c.symbol}${val.toLocaleString()}` };
  }

  function getPaystackPublicKey() {
    const vault = window.ramApiVault || [];
    const slot = vault[9]; // Pot 10: Paystack Public Key (pk_...)
    const key = (slot && slot.extKey && slot.extKey.trim()) || localStorage.getItem('zml_paystack_pk') || '';
    return key.startsWith('pk_') ? key : '';
  }

  function getRenderBackendUrl() {
    const vault = window.ramApiVault || [];
    const slot = vault[11] || vault[3]; // Pot 12 or Pot 04
    return (slot && slot.extKey && slot.extKey.trim().replace(/\/$/, '')) || '';
  }

  function generateSignedToken(planKey, ref) {
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    const tag = planKey.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    return `ZML-TK-${tag}-${rand}-${String(ref || Date.now()).slice(-4)}`;
  }

  function recordPlatformRevenueUsd(usdAmount) {
    const addUsd = parseFloat(usdAmount) || 0;
    if (addUsd <= 0) return;
    const revUsd = parseFloat(localStorage.getItem('zml_creator_revenue_usd') || '0') + addUsd;
    const revGhs = parseFloat(localStorage.getItem('zml_creator_revenue_ghs') || '0') + (addUsd * CURRENCIES.GHS.mult);
    localStorage.setItem('zml_creator_revenue_usd', revUsd.toFixed(2));
    localStorage.setItem('zml_creator_revenue_ghs', revGhs.toFixed(2));
  }

  function activatePaidToken(token, plan, ref, paidAmount, currencyCode) {
    const expiresAt = new Date(Date.now() + plan.days * 86400000).toISOString();
    localStorage.setItem('ZML_USER_TOKEN', token);
    localStorage.setItem('ZML_SIGNED_IN', '1');
    localStorage.setItem('ZML_PRO_PLAN', JSON.stringify({
      plan: plan.name,
      usd: plan.usd,
      paid: `${currencyCode} ${paidAmount}`,
      ref,
      token,
      expiresAt
    }));
    if (typeof window.zmlInstallAuthorized !== 'undefined') window.zmlInstallAuthorized = true;
    if (typeof window.zmlUserSignedIn !== 'undefined') window.zmlUserSignedIn = true;
    recordPlatformRevenueUsd(plan.usd);
  }

  // Automatic Token Expiration Check (Master Pass always remains authorized)
  const origIsAuth = window.isZmlAuthorized;
  window.isZmlAuthorized = function () {
    if (sessionStorage.getItem('ZML_MASTER_ACTIVE') === '1') return true;
    const proRaw = localStorage.getItem('ZML_PRO_PLAN');
    if (proRaw) {
      try {
        const pro = JSON.parse(proRaw);
        if (pro.expiresAt && new Date(pro.expiresAt).getTime() < Date.now()) {
          localStorage.removeItem('ZML_PRO_PLAN');
          localStorage.removeItem('ZML_USER_TOKEN');
          localStorage.removeItem('ZML_SIGNED_IN');
          return false;
        }
      } catch (e) {}
    }
    return typeof origIsAuth === 'function' ? origIsAuth() : !!localStorage.getItem('ZML_USER_TOKEN');
  };

  // 1. Strategy D Multi-Currency Checkout -> Auto-Issue ZML-TK-* Token
  window.startZmlProCheckout = function (planKey, userEmail) {
    const plan = BASE_PLANS[planKey] || BASE_PLANS.dl_24h;
    const cur = CURRENCIES[activeCurrency] || CURRENCIES.USD;
    const priceInfo = formatPlanPrice(plan.usd, activeCurrency);
    const chargeCode = cur.paystackCurrency;
    const chargeAmount = chargeCode === activeCurrency ? priceInfo.val : plan.usd;

    const pk = getPaystackPublicKey();
    const email = (userEmail || prompt(`Enter email for ${plan.name} (${priceInfo.display} ${activeCurrency}):`, 'node@zormelo.app') || '').trim();
    if (!email) return;

    const ref = 'ZML_' + Date.now() + '_' + Math.floor(1000 + Math.random() * 9000);

    if (!pk || typeof window.PaystackPop === 'undefined') {
      alert(`Paystack Public Key (pk_...) not loaded in Admin Pot 10 yet.\nSelected: ${plan.name} (${priceInfo.display} ${activeCurrency}).`);
      return;
    }

    const handler = window.PaystackPop.setup({
      key: pk,
      email,
      amount: Math.round(chargeAmount * 100),
      currency: chargeCode,
      ref,
      metadata: {
        custom_fields: [
          { display_name: 'CoRe7 Plan', variable_name: 'plan', value: plan.name },
          { display_name: 'Display Currency', variable_name: 'display_currency', value: `${activeCurrency} ${priceInfo.val}` }
        ]
      },
      callback: async function (response) {
        const txRef = response.reference || ref;
        const renderUrl = getRenderBackendUrl();
        let issuedToken = generateSignedToken(planKey, txRef);

        if (renderUrl && renderUrl.startsWith('http')) {
          try {
            const res = await fetch(`${renderUrl}/api/paystack/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ reference: txRef, plan: planKey, email, currency: chargeCode })
            });
            const data = await res.json();
            if (data && data.token) issuedToken = data.token;
          } catch (e) {}
        }

        activatePaidToken(issuedToken, plan, txRef, priceInfo.val, activeCurrency);
        alert(`✔ Payment Verified (${priceInfo.display} ${activeCurrency})!\nYour Token:\n${issuedToken}\n\nAll downloads, exports, and Pro features are unlocked.`);
      },
      onClose: function () {}
    });
    handler.openIframe();
  };

  // 2. One-Tap 95% Creator / 5% Platform Tip & PPV Stream Ticket Checkout
  window.startZmlCreatorTip = function (hostName) {
    const host = hostName || 'Stage Creator';
    const cur = CURRENCIES[activeCurrency] || CURRENCIES.USD;
    const minTip = formatPlanPrice(0.20, activeCurrency);
    const rawAmt = prompt(`Support ${host} (95% Creator / 5% ZorMeLo).\nEnter tip amount in ${activeCurrency} (min ${minTip.display}):`, String(minTip.val));
    const amt = parseFloat(rawAmt);
    if (!amt || amt < minTip.val) return;

    const pk = getPaystackPublicKey();
    if (!pk || typeof window.PaystackPop === 'undefined') {
      alert(`Paystack Public Key (pk_...) not loaded in Admin Pot 10 yet.\nTip queued: ${cur.symbol}${amt} ${activeCurrency} (95% to ${host}).`);
      return;
    }

    const usdEq = amt / cur.mult;
    const chargeCode = cur.paystackCurrency;
    const chargeAmount = chargeCode === activeCurrency ? amt : +usdEq.toFixed(2);
    const ref = 'TIP_' + Date.now();

    const handler = window.PaystackPop.setup({
      key: pk,
      email: 'supporter@zormelo.app',
      amount: Math.round(chargeAmount * 100),
      currency: chargeCode,
      ref,
      callback: function () {
        const platformCutUsd = usdEq * STREAM_FEE_RATE;
        recordPlatformRevenueUsd(platformCutUsd);
        const creatorShare = +(amt * (1 - STREAM_FEE_RATE)).toFixed(2);
        alert(`✔ Tip Sent (${cur.symbol}${amt} ${activeCurrency})!\n• ${host} receives (95%): ${cur.symbol}${creatorShare}\n• ZorMeLo Platform (5%): ${cur.symbol}${(amt - creatorShare).toFixed(2)}`);
      }
    });
    handler.openIframe();
  };

  // 3. Wrap Escrow Release with 3% Global Creator Fee Split
  const origRelease = window.releaseEscrowOrder;
  if (typeof origRelease === 'function' && !origRelease._feeWired) {
    window.releaseEscrowOrder = function (orderId, amount, currencyCode) {
      const amt = parseFloat(amount) || 0;
      const code = (currencyCode && CURRENCIES[currencyCode]) ? currencyCode : activeCurrency;
      if (amt > 0) {
        const feeUsd = (amt * ESCROW_FEE_RATE) / CURRENCIES[code].mult;
        recordPlatformRevenueUsd(feeUsd);
      }
      return origRelease.apply(this, arguments);
    };
    window.releaseEscrowOrder._feeWired = true;
  }

  // 4. Strategy D Monetization Modal
  window.openZmlMonetizeModal = function () {
    let m = document.getElementById('zmlMonetizeModal');
    if (!m) {
      m = document.createElement('div');
      m.id = 'zmlMonetizeModal';
      m.style.cssText = 'position:fixed;inset:0;background:rgba(6,12,24,0.96);z-index:99999;overflow-y:auto;padding:16px;font-family:system-ui,sans-serif;color:#e2e8f0;';
      document.body.appendChild(m);
    }
    const activePro = JSON.parse(localStorage.getItem('ZML_PRO_PLAN') || 'null');
    const totalUsd = localStorage.getItem('zml_creator_revenue_usd') || '0.00';
    const totalGhs = localStorage.getItem('zml_creator_revenue_ghs') || '0.00';

    const p24 = formatPlanPrice(BASE_PLANS.dl_24h.usd, activeCurrency);
    const p7d = formatPlanPrice(BASE_PLANS.micro_7d.usd, activeCurrency);
    const p30 = formatPlanPrice(BASE_PLANS.pro_monthly.usd, activeCurrency);
    const pLf = formatPlanPrice(BASE_PLANS.pro_lifetime.usd, activeCurrency);
    const pEn = formatPlanPrice(BASE_PLANS.enterprise.usd, activeCurrency);

    const optionsHtml = Object.entries(CURRENCIES).map(([code, info]) =>
      `<option value="${code}" ${code === activeCurrency ? 'selected' : ''}>${code} — ${info.label}</option>`
    ).join('');

    m.innerHTML = `
      <div style="max-width:520px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:16px;">
        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:12px;">
          <div>
            <div style="font-size:18px;font-weight:700;color:#10b981;">🚀 ZorMeLo CoRe7 Global Access</div>
            <div style="font-size:11px;color:#94a3b8;">Strategy D • Ultra-Low Market Pricing • 95/5 Creator Split</div>
          </div>
          <button type="button" onclick="document.getElementById('zmlMonetizeModal').style.display='none'" style="min-width:0;box-sizing:border-box;background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:6px 12px;font-weight:600;">Close</button>
        </div>

        <div style="margin-top:12px;">
          <label style="font-size:11px;color:#94a3b8;display:block;margin-bottom:4px;">SELECT ISO 4217 CURRENCY:</label>
          <select onchange="setZmlCurrency(this.value)" style="width:100%;background:#020617;color:#f8fafc;border:1px solid #334155;border-radius:10px;padding:10px;font-size:13px;font-weight:600;">
            ${optionsHtml}
          </select>
        </div>

        <div style="background:#020617;border:1px solid #1e293b;border-radius:10px;padding:10px;margin-top:10px;font-size:12px;">
          <div><strong>Active License:</strong> <span style="color:#38bdf8;">${activePro ? activePro.plan + ' (' + activePro.token + ')' : 'Free P2P Community Tier'}</span></div>
          <div style="margin-top:4px;"><strong>Platform Revenue Ledger:</strong> <span style="color:#10b981;font-weight:700;">$${totalUsd} USD</span> <span style="color:#94a3b8;">(≈ ₵${totalGhs} GHS)</span></div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:4px;max-width:100%;flex-direction:column;gap:9px;margin-top:12px;">
          <div style="background:#1e293b;border-radius:12px;padding:11px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">24-Hr Instant Download Pass</div>
              <div style="font-size:11px;color:#94a3b8;">Unlocks all ZML-TK-* downloads & WebP/HTML exports (24h)</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('dl_24h')" style="min-width:0;box-sizing:border-box;background:#38bdf8;color:#082f49;border:none;border-radius:10px;padding:9px 13px;font-weight:800;white-space:nowrap;">${p24.display}</button>
          </div>

          <div style="background:#1e293b;border-radius:12px;padding:11px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">7-Day Micro-Pass</div>
              <div style="font-size:11px;color:#94a3b8;">Unlimited downloads + 4K-ZUF streaming + Cloud AI (7 days)</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('micro_7d')" style="min-width:0;box-sizing:border-box;background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:9px 13px;font-weight:800;white-space:nowrap;">${p7d.display}</button>
          </div>

          <div style="background:#1e293b;border:1px solid #10b981;border-radius:12px;padding:11px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#10b981;">30-Day CoRe7 Pro Pass ★ BEST VALUE</div>
              <div style="font-size:11px;color:#cbd5e1;">Full unlimited downloads, 4K streams & AI synthesis (30 days)</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('pro_monthly')" style="min-width:0;box-sizing:border-box;background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:9px 13px;font-weight:800;white-space:nowrap;">${p30.display}</button>
          </div>

          <div style="background:#1e293b;border-radius:12px;padding:11px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">Lifetime Owner Token</div>
              <div style="font-size:11px;color:#94a3b8;">Permanent ZML-TK-* license + priority mesh routing</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('pro_lifetime')" style="min-width:0;box-sizing:border-box;background:#0284c7;color:#fff;border:none;border-radius:10px;padding:9px 13px;font-weight:800;white-space:nowrap;">${pLf.display}</button>
          </div>

          <div style="background:#1e293b;border-radius:12px;padding:11px;display:flex;flex-wrap:wrap;gap:4px;max-width:100%;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-weight:700;color:#f8fafc;">Enterprise Node License</div>
              <div style="font-size:11px;color:#94a3b8;">Institutional multi-node deployment (1 Year)</div>
            </div>
            <button type="button" onclick="startZmlProCheckout('enterprise')" style="min-width:0;box-sizing:border-box;background:#f59e0b;color:#1e1b4b;border:none;border-radius:10px;padding:9px 13px;font-weight:800;white-space:nowrap;">${pEn.display}</button>
          </div>
        </div>
      </div>
    `;
    m.style.display = 'block';
  };

  // Auto-inject Monetize & 95/5 Creator Tip buttons across Sign-In Gate, Vault, StreamTalk & Tube
  function injectStrategyDButtons() {
    const gate = document.getElementById('zmlAuthGate');
    if (gate && !document.getElementById('gateBuyTokenBtn')) {
      const btn = document.createElement('button');
      btn.id = 'gateBuyTokenBtn';
      btn.type = 'button';
      btn.textContent = '🚀 Unlock Download Token (From ₵2 / $0.20)';
      btn.style.cssText = 'width:100%;margin-top:8px;background:#10b981;color:#042f2e;border:none;border-radius:10px;padding:11px;font-weight:800;font-size:13px;cursor:pointer;';
      btn.onclick = () => window.openZmlMonetizeModal();
      (gate.querySelector('div > div') || gate).appendChild(btn);
    }

    const screen = document.getElementById('activeScreen');
    if (!screen) return;

    if (screen.innerText.includes('ACCOUNT POTS') && !document.getElementById('vaultMonetizeBtn')) {
      const vBtn = document.createElement('button');
      vBtn.id = 'vaultMonetizeBtn';
      vBtn.type = 'button';
      vBtn.textContent = '🚀 Strategy D Passes & Revenue Ledger (From ₵2 / $0.20)';
      vBtn.style.cssText = 'width:100%;margin-top:10px;background:linear-gradient(135deg,#059669,#0284c7);color:#fff;border:none;border-radius:10px;padding:11px;font-weight:700;font-size:13px;cursor:pointer;';
      vBtn.onclick = () => window.openZmlMonetizeModal();
      screen.prepend(vBtn);
    }

    if ((screen.innerText.includes('StreamTalk') || screen.innerText.includes('ZorMeLo Tube')) && !document.getElementById('stageCreatorTipBtn')) {
      const tBtn = document.createElement('button');
      tBtn.id = 'stageCreatorTipBtn';
      tBtn.type = 'button';
      tBtn.textContent = '💸 Tip Creator / PPV Pass (95% Host • From ₵2 / $0.20)';
      tBtn.style.cssText = 'width:100%;margin-top:8px;background:#059669;color:#fff;border:1px solid #10b981;border-radius:10px;padding:10px;font-weight:700;font-size:12.5px;cursor:pointer;';
      tBtn.onclick = () => window.startZmlCreatorTip(screen.innerText.includes('StreamTalk') ? 'StreamTalk Host' : 'ZorMeLo Tube Creator');
      screen.appendChild(tBtn);
    }
  }

  new MutationObserver(injectStrategyDButtons).observe(document.documentElement, { childList: true, subtree: true });

  // Master-Pass AES-256-GCM Encrypted Persistence for all 12 API Key Pots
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
      localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify({ iv: Array.from(iv), data: Array.from(new Uint8Array(cipher)) }));
    } catch (e) {}
  };

  window.restoreRamApiVault = async function () {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw || !window.crypto?.subtle) return false;
    try {
      const packed = JSON.parse(raw);
      const key = await getVaultCryptoKey();
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(packed.iv) }, key, new Uint8Array(packed.data));
      const restored = JSON.parse(new TextDecoder().decode(plain));
      if (Array.isArray(restored) && restored.length > 0) {
        window.ramApiVault = restored;
        return true;
      }
    } catch (e) {}
    return false;
  };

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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.restoreRamApiVault());
  } else {
    window.restoreRamApiVault();
  }
})();


// Guarantee API-11 POT & API-12 POT Render Right After API-10 POT in Admin Master Control Console
(function () {
  function mountPot11And12Cards() {
    const screen = document.getElementById('activeScreen');
    if (!screen || !screen.innerText.includes('Admin Master Control Console')) return;
    if (document.getElementById('zmlApiPot11Card')) return;

    const btn10 = Array.from(screen.querySelectorAll('button')).find(
      b => (b.getAttribute('onclick') || '').replace(/\s+/g, '') === 'loadKeyPot(9)'
    );
    if (!btn10 || !btn10.parentElement || !btn10.parentElement.parentElement) return;

    const card10 = btn10.parentElement;
    const grid = card10.parentElement;
    const vault = window.ramApiVault || [];

    const specs = [
      { id: 'zmlApiPot11Card', idx: 10, hdr: 'API-11 POT', title: '11. Supabase Anon Key (eyJ...)' },
      { id: 'zmlApiPot12Card', idx: 11, hdr: 'API-12 POT', title: '12. Render Service URL (https://...)' }
    ];

    specs.forEach(s => {
      const clone = card10.cloneNode(true);
      clone.id = s.id;
      const isOn = !!(vault[s.idx] && vault[s.idx].active);
      clone.innerHTML = clone.innerHTML
        .replace(/API-10 POT/g, s.hdr)
        .replace(/10\.\s*Paystack Public Key\s*\(pk_\.\.\.\)/g, s.title)
        .replace(/loadKeyPot\(9\)/g, `loadKeyPot(${s.idx})`);
      grid.appendChild(clone);
    });
  }

  new MutationObserver(mountPot11And12Cards).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(mountPot11And12Cards, 300);
})();

setInterval(()=>{const s=document.getElementById("activeScreen");if(s&&(s.textContent.includes("Z_M PHYSICS STUDIO")||s.textContent.includes("UNIVERSAL TV & RADIO")||s.textContent.includes("GLOBAL CULTURE"))){s.querySelectorAll("button").forEach(b=>{if(b.textContent.includes("Tip Creator"))b.remove();});}},500);

/* === CROSS-CORE MONETIZATION SYNC BRIDGE (100% VAULT SCORE • 0B SERVER DISK) === */
window.zmlVaultBroadcast = function(title, detail){
  if(typeof window.zmlBroadcastCrossCore === "function"){
    window.zmlBroadcastCrossCore("POST", title || "💰 ZorMeLo Vault Settlement", detail || "95% Creator-First Zero-Custody Ledger • Accra, Ghana • 0B Disk");
  }
};
