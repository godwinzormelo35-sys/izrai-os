(function () {
  // Immutable RealEngine Constant
  const REAL_ENGINE_CONSTANT = Object.freeze({
    K: 10,
    diskMode: '0B_RAM_LOCKED',
    laneSpeed: '0.5c/lane',
    attenuationLocked: true
  });

  const DB_NAME = "ZorMeLo_Business_Cache_7Store_DB";
  const STORE_NAME = 'core_records';

  const SEVEN_CORES = [
    { num: 1, id: 'pulse', name: 'Pulse', keys: ['zormelo_pulse_settings', 'zormelo_pulse_pending_dispatch'] },
    { num: 2, id: 'world', name: 'World', keys: ['zormelo_world_posts_v1'] },
    { num: 3, id: 'lens', name: 'Multi-Lens', keys: ['zormelo_lens_captures_v1'] },
    { num: 4, id: 'talk', name: 'StreamTalk', keys: ['zormelo_streamtalk_clips_v1'] },
    { num: 5, id: 'direct', name: 'Direct', keys: ['zormelo_direct_cv_profile', 'zormelo_direct_pioneers_cache_v2'] },
    { num: 6, id: 'tube', name: 'Tube', keys: ['zormelo_tube_chapters_v1'] },
    { num: 7, id: 'search', name: 'Search', keys: ['zormelo_u10_history_v1'] }
  ];

  let autoSweepRunning = false;
  let autoSweepTimer = null;
  let currentCoreStep = 0;
  let lastSavedCount = 0;

  function openBusinessDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        SEVEN_CORES.forEach(c => {
          const sName = "store_" + c.num + "_" + c.id;
          if (!db.objectStoreNames.contains(sName)) db.createObjectStore(sName, { keyPath: "coreId" });
        });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // Non-blocking read-only snapshot so RealEngine K=10 stays 100% constant
  async function mirrorCoreToCache(coreObj) {
    const profile = (() => { try { return JSON.parse(localStorage.getItem('zormelo_core7_universal_profile_v1') || '{}'); } catch (e) { return {}; } })();
    const inbox = (() => { try { return JSON.parse(localStorage.getItem('zormelo_core_inbox_v1') || '{}'); } catch (e) { return {}; } })();

    const coreStorage = {};
    coreObj.keys.forEach(k => {
      const v = localStorage.getItem(k);
      if (v !== null) coreStorage[k] = v;
    });

    const visiblePosts = Array.from(document.querySelectorAll('.feed-item, #pulseMessengerFeed > div, #streamTalkCommentList > div'))
      .slice(0, REAL_ENGINE_CONSTANT.K * 2)
      .map(el => el.innerText.replace(/📤 Share ▾|🗑️/g, '').trim())
      .filter(Boolean);

    const record = {
      coreId: coreObj.id,
      coreNum: coreObj.num,
      coreName: coreObj.name,
      realEngineConstant: REAL_ENGINE_CONSTANT.K,
      savedAt: new Date().toISOString(),
      profileSnapshot: profile,
      inboxItems: inbox[coreObj.id] || [],
      storageState: coreStorage,
      visiblePosts
    };

    try {
      const db = await openBusinessDB();
      const storeName = "store_" + coreObj.num + "_" + coreObj.id;
      await new Promise((res, rej) => {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(record);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
      lastSavedCount++;
    } catch (e) {}

    return record;
  }

  async function readAllPreservedRecords() {
    try {
      const db = await openBusinessDB();
      const all = [];
      for (const c of SEVEN_CORES) {
        const sName = "store_" + c.num + "_" + c.id;
        if (!db.objectStoreNames.contains(sName)) continue;
        const rows = await new Promise((res) => {
          const tx = db.transaction(sName, "readonly");
          const req = tx.objectStore(sName).getAll();
          req.onsuccess = () => res(req.result || []);
          req.onerror = () => res([]);
        });
        all.push(...rows);
      }
      return all;
    } catch (e) { return []; }
  }

  // Auto-heal profile picture from 7-store IndexedDB if localStorage was cleared
  (async function autoRecoverProfileFrom7Stores() {
    if (localStorage.getItem("zormelo_core7_universal_profile_v1")) return;
    const recs = await readAllPreservedRecords();
    const withAvatar = recs.find(r => r.profileSnapshot && (r.profileSnapshot.avatar || r.profileSnapshot.name));
    if (withAvatar) {
      localStorage.setItem("zormelo_core7_universal_profile_v1", JSON.stringify(withAvatar.profileSnapshot));
    }
  })();

  async function switchAndCacheCore(idx, switchScreen = true) {
    const coreObj = SEVEN_CORES[idx % SEVEN_CORES.length];
    if (switchScreen && typeof window.openScreen === 'function') {
      window.openScreen(coreObj.id);
    }
    await new Promise(r => setTimeout(r, 180));
    const rec = await mirrorCoreToCache(coreObj);

    const statusEl = document.getElementById('cacheCtrlStatusText');
    if (statusEl) {
      statusEl.textContent = `✔ [CORE ${coreObj.num}/7: ${coreObj.name.toUpperCase()}] Cache Sealed • RealEngine K=${REAL_ENGINE_CONSTANT.K} Constant (${rec.savedAt.slice(11, 19)}Z)`;
      statusEl.style.color = '#10b981';
    }
    document.querySelectorAll('.cache-core-pill').forEach(p => {
      const active = Number(p.dataset.num) === coreObj.num;
      p.style.background = active ? '#10b981' : '#1e293b';
      p.style.color = active ? '#042f2e' : '#cbd5e1';
    });
  }

  async function sweepAllSevenCores(switchScreens = true) {
    for (let i = 0; i < SEVEN_CORES.length; i++) {
      currentCoreStep = i;
      await switchAndCacheCore(i, switchScreens);
    }
    const statusEl = document.getElementById('cacheCtrlStatusText');
    if (statusEl) {
      statusEl.textContent = `✅ 7(RealEngine K=${REAL_ENGINE_CONSTANT.K} Constant + Cache) Synced (${lastSavedCount} records preserved)`;
    }
  }

  function toggleAutoSwitchLoop(btn) {
    if (autoSweepRunning) {
      autoSweepRunning = false;
      clearInterval(autoSweepTimer);
      if (btn) { btn.textContent = '▶ Auto-Switch Cache (1→7)'; btn.style.background = '#0284c7'; }
      return;
    }
    autoSweepRunning = true;
    if (btn) { btn.textContent = '⏹ Stop Auto-Switch (1→7)'; btn.style.background = '#dc2626'; }
    switchAndCacheCore(currentCoreStep, true);
    autoSweepTimer = setInterval(() => {
      if (!autoSweepRunning) return;
      currentCoreStep = (currentCoreStep + 1) % SEVEN_CORES.length;
      switchAndCacheCore(currentCoreStep, true);
    }, 3500);
  }

  async function exportFullBusinessArchive() {
    const records = await readAllPreservedRecords();
    const payload = {
      architecture: '7(RealEngine + Cache)',
      realEngineConstant: REAL_ENGINE_CONSTANT,
      exportedAt: new Date().toISOString(),
      totalCoresPreserved: records.length,
      records
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `zormelo-7-realengine-cache-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function openCacheControllerModal() {
    let modal = document.getElementById('core7CacheControllerModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'core7CacheControllerModal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.92);z-index:100002;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,sans-serif;';
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div style="width:100%;max-width:410px;background:#0f172a;border:1px solid #38bdf8;border-radius:16px;padding:14px;color:#f8fafc;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <div>
            <div style="font-size:13.5px;font-weight:800;color:#38bdf8;">⚙️ 7(RealEngine + Cache) Controller</div>
            <div style="font-size:10px;color:#10b981;font-weight:700;">🔒 RealEngine: K=${REAL_ENGINE_CONSTANT.K} CONSTANT (${REAL_ENGINE_CONSTANT.diskMode})</div>
          </div>
          <button type="button" id="closeCacheCtrlBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:7px;padding:4px 9px;font-size:11px;font-weight:700;">✕</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:10px;">
          ${SEVEN_CORES.map((c, idx) => `
            <button type="button" class="cache-core-pill" data-num="${c.num}" data-idx="${idx}" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:7px;padding:6px 2px;font-size:10px;font-weight:800;text-align:center;">
              ${c.num}<br><span style="font-size:8px;font-weight:600;">${c.name.slice(0, 5)}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button type="button" id="cacheAutoSwitchBtn" style="flex:1;background:${autoSweepRunning ? '#dc2626' : '#0284c7'};color:#fff;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">
            ${autoSweepRunning ? '⏹ Stop Auto-Switch (1→7)' : '▶ Auto-Switch Cache (1→7)'}
          </button>
          <button type="button" id="cacheSweepNowBtn" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">⚡ Sweep &amp; Save All 7</button>
        </div>

        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <button type="button" id="cacheExportBizBtn" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:10.5px;font-weight:700;">⬇️ Export Business Vault (.JSON)</button>
        </div>

        <div id="cacheCtrlStatusText" style="font-size:10.5px;color:#38bdf8;background:#0b1324;border:1px solid #1e293b;border-radius:8px;padding:7px;">
          RealEngine K=${REAL_ENGINE_CONSTANT.K} locked constant • Cache layer ready to mirror Cores 1→7.
        </div>
      </div>
    `;

    modal.style.display = 'flex';
    document.getElementById('closeCacheCtrlBtn').onclick = () => { modal.style.display = 'none'; };

    modal.querySelectorAll('.cache-core-pill').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        currentCoreStep = idx;
        switchAndCacheCore(idx, true);
      };
    });

    document.getElementById('cacheAutoSwitchBtn').onclick = (e) => toggleAutoSwitchLoop(e.currentTarget);
    document.getElementById('cacheSweepNowBtn').onclick = () => sweepAllSevenCores(true);
    document.getElementById('cacheExportBizBtn').onclick = exportFullBusinessArchive;
  }

  // Background silent cache mirror every 30s without touching RealEngine K=10 registers
  setInterval(() => {
    SEVEN_CORES.forEach(c => mirrorCoreToCache(c));
  }, 30000);

  
  function injectIntoAdminPanel() {
    const adminHeader = Array.from(document.querySelectorAll("*")).find(
      el => el.children.length === 0 && /Admin|System Control|Diagnostics/i.test(el.textContent) && el.offsetParent !== null
    );
    const adminBtn = Array.from(document.querySelectorAll("header button")).find(b => b.textContent.trim() === "Admin");
    if (!adminHeader || document.getElementById("adminEmbeddedCacheBox")) return;

    const container = adminHeader.closest("div[style*=\"border\"], section, div") || adminHeader.parentElement;
    if (!container || container.tagName === "HEADER") return;

    const box = document.createElement("div");
    box.id = "adminEmbeddedCacheBox";
    box.style.cssText = "margin-top:10px;padding:12px;background:#0b1324;border:1px solid #38bdf8;border-radius:12px;";
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:11px;font-weight:800;color:#38bdf8;">🛡️ ADMIN • 7(REALENGINE + CACHE) CONTROLLER</span>
        <span style="font-size:10px;color:#10b981;font-weight:700;">K=${REAL_ENGINE_CONSTANT.K} LOCKED</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" id="adminUnlockCacheBtn" style="flex:1;background:#0284c7;color:#fff;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">🔐 Unlock &amp; Open 7-Core Switcher</button>
        <button type="button" id="adminQuickSweepBtn" style="flex:1;background:#10b981;color:#042f2e;border:none;border-radius:8px;padding:8px;font-size:11px;font-weight:700;">⚡ Silent Cache Seal (1→7)</button>
      </div>
    `;
    container.appendChild(box);

    const verifyPin = () => {
      const saved = localStorage.getItem("zormelo_admin_pin_v1");
      if (!saved) {
        const created = prompt("Set a 4-digit Admin PIN to protect Cache Controls:");
        if (!created || created.trim().length < 4) return false;
        localStorage.setItem("zormelo_admin_pin_v1", created.trim());
        return true;
      }
      const entered = prompt("Enter Admin PIN:");
      if (entered !== saved) { alert("Incorrect Admin PIN."); return false; }
      return true;
    };

    document.getElementById("adminUnlockCacheBtn").onclick = () => {
      if (verifyPin()) openCacheControllerModal();
    };
    document.getElementById("adminQuickSweepBtn").onclick = () => {
      if (verifyPin()) sweepAllSevenCores(false);
    };
  }

  const adminObs = new MutationObserver(injectIntoAdminPanel);
  if (document.body) adminObs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener("DOMContentLoaded", () => adminObs.observe(document.body, { childList: true, subtree: true }));

  window.REAL_ENGINE_CONSTANT = REAL_ENGINE_CONSTANT;
  window.openCacheController = openCacheControllerModal;
  window.sweepAllSevenCores = sweepAllSevenCores;
})();
