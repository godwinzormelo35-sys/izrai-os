(function () {
  const CORE_COUNT = 7;
  const STAGE_WEIGHT = 0.45;
  const TOTAL_CACHE_C = +(CORE_COUNT * STAGE_WEIGHT).toFixed(2); // 3.15
  const REALIGN_WEIGHT = 6.85; // STRICTLY CONSTANT INVARIANT (LOCKED)
  const ENGINE_7K = Math.round(CORE_COUNT * (REALIGN_WEIGHT + TOTAL_CACHE_C)); // 70
  const STORAGE_KEY = 'zml_cache_engine_7_v1';

  const STAGES = [
    { id: 1, name: 'Stage 1 • Live RAM Ring',   cap: '0.45c', ttlDays: 0.04, desc: 'Volatile RAM stream & active frames (0B Disk)' },
    { id: 2, name: 'Stage 2 • 24h Hot Feed',    cap: '0.90c', ttlDays: 1,    desc: 'Recent World posts & StreamTalk clips' },
    { id: 3, name: 'Stage 3 • 7d Channel',      cap: '1.35c', ttlDays: 7,    desc: 'Weekly Tube broadcasts & artist audio' },
    { id: 4, name: 'Stage 4 • 30d Hub Mesh',    cap: '1.80c', ttlDays: 30,   desc: 'Monthly regional & continental hub cache' },
    { id: 5, name: 'Stage 5 • 90d Vault',       cap: '2.25c', ttlDays: 90,   desc: 'Quarterly marketplace & verified CV records' },
    { id: 6, name: 'Stage 6 • 180d Manifest',   cap: '2.70c', ttlDays: 180,  desc: 'Semi-annual C_WebP 0.90 media manifests' },
    { id: 7, name: 'Stage 7 • 365d Sovereign',  cap: '3.15c', ttlDays: 365,  desc: '1-Year profile, avatar, settings & pinned posts' }
  ];

  let state = Object.assign({
    activeStage: 7,
    autoSwitch: true,
    items: []
  }, (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (e) { return {}; }
  })());

  function saveState() {
    try {
      // Prune expired items automatically before saving
      const now = Date.now();
      state.items = (state.items || []).filter(it => !it.expiresAt || it.expiresAt > now).slice(0, 140);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  window.ZML_CACHE_ENGINE = {
    constants: Object.freeze({ CORE_COUNT, STAGE_WEIGHT, TOTAL_CACHE_C, REALIGN_WEIGHT, ENGINE_7K, REALIGN_LOCKED: true }),
    stages: STAGES,

    put: function (type, key, payload, requestedStage) {
      let stage = requestedStage || state.activeStage;
      if (state.autoSwitch) {
        if (type === 'PROFILE') stage = 7;          // 365 days (1 Year)
        else if (type === 'POST') stage = 5;        // 90 days (promotes to 7 on pin/like)
        else if (type === 'STREAM') stage = 3;      // 7 days manifest + RAM stream
        else stage = 1;                             // Stage 1 volatile RAM
      }
      const stObj = STAGES.find(s => s.id === stage) || STAGES[0];
      const expiresAt = Date.now() + Math.round(stObj.ttlDays * 86400 * 1000);
      state.items = (state.items || []).filter(x => x.key !== key);
      state.items.unshift({ type, key, stage, payload, expiresAt, updatedAt: new Date().toISOString() });
      saveState();
      return { stage, ttlDays: stObj.ttlDays, cap: stObj.cap };
    },

    get: function (key) {
      const now = Date.now();
      const found = (state.items || []).find(x => x.key === key && (!x.expiresAt || x.expiresAt > now));
      if (!found) return null;
      // Rolling 365-day auto-renewal for Stage 7 Sovereign items (Infinite active lifecycle)
      if (found.stage === 7) {
        found.expiresAt = now + Math.round(365 * 86400 * 1000);
        saveState();
      }
      // Auto-Switch promotion on repeated access
      if (state.autoSwitch && found.stage < 7) {
        found.hits = (found.hits || 0) + 1;
        if (found.hits >= 3) {
          found.stage += 1;
          const nextSt = STAGES.find(s => s.id === found.stage);
          if (nextSt) found.expiresAt = now + Math.round(nextSt.ttlDays * 86400 * 1000);
        }
        saveState();
      }
      return found.payload;
    },

    setStage: function (stageNum) {
      state.activeStage = Math.min(7, Math.max(1, Number(stageNum) || 7));
      saveState();
      window.renderCache7Modal();
    },

    toggleAutoSwitch: function () {
      state.autoSwitch = !state.autoSwitch;
      saveState();
      window.renderCache7Modal();
    },

    purgeStage: function (stageNum) {
      state.items = (state.items || []).filter(x => x.stage !== stageNum);
      saveState();
      window.renderCache7Modal();
    }
  };

  window.renderCache7Modal = function () {
    let modal = document.getElementById('zmlCache7Modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'zmlCache7Modal';
      modal.style.cssText = 'position:fixed;inset:0;z-index:99998;background:rgba(2,6,23,0.92);display:flex;align-items:center;justify-content:center;padding:12px;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;';
      document.body.appendChild(modal);
    }
    modal.style.display = 'flex';
    const cur = STAGES.find(s => s.id === state.activeStage) || STAGES[6];

    modal.innerHTML = `
      <div style="width:100%;max-width:440px;max-height:86vh;overflow-y:auto;background:#0b1324;border:1px solid #38bdf8;border-radius:14px;padding:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px;">
          <div>
            <div style="font-size:13.5px;font-weight:800;color:#38bdf8;">⚙️ 7-Stage Cache Engine (1–7)</div>
            <div style="font-size:10px;color:#34d399;">7(${REALIGN_WEIGHT} CONSTANT + ${TOTAL_CACHE_C}) = ${ENGINE_7K} • Realign Locked</div>
          </div>
          <button type="button" onclick="document.getElementById('zmlCache7Modal').style.display='none'" style="background:#1e293b;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:4px 9px;min-height:28px;font-size:11px;font-weight:800;">✕</button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;background:#0f172a;border:1px solid #1e293b;border-radius:9px;padding:7px 10px;margin-bottom:8px;">
          <span style="font-size:11px;font-weight:700;color:#e2e8f0;">Auto-Switch Routing (Profiles→365d)</span>
          <button type="button" onclick="window.ZML_CACHE_ENGINE.toggleAutoSwitch()" style="background:${state.autoSwitch ? '#10b981' : '#334155'};color:${state.autoSwitch ? '#042f2e' : '#f8fafc'};border:none;border-radius:7px;padding:4px 10px;min-height:28px;font-size:10.5px;font-weight:800;">
            ${state.autoSwitch ? '🔄 AUTO: ON' : '🔒 MANUAL'}
          </button>
        </div>

        <!-- 1-2-3-4-5-6-7 Stage Selector Strip -->
        <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-bottom:8px;">
          ${STAGES.map(s => `
            <button type="button" onclick="window.ZML_CACHE_ENGINE.setStage(${s.id})"
              style="background:${s.id === state.activeStage ? '#0284c7' : '#162033'};color:#fff;border:1px solid ${s.id === state.activeStage ? '#38bdf8' : '#2d3b55'};border-radius:7px;padding:6px 0;min-height:32px;font-size:11.5px;font-weight:800;">
              ${s.id}
            </button>
          `).join('')}
        </div>

        <div style="background:#0f172a;border-left:3px solid #10b981;border-radius:8px;padding:8px 10px;margin-bottom:8px;">
          <div style="font-size:12px;font-weight:800;color:#34d399;">${cur.name} (${cur.cap})</div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">${cur.desc}</div>
          <div style="font-size:10px;color:#94a3b8;margin-top:4px;">Cached Entries: ${(state.items || []).length} • Storage Cost: $0.00 Edge</div>
        </div>
      </div>
    `;
  };

  // Add subtle Cache 1-7 trigger button to top OS header if present
  function mountCache7Btn() {
    const bar = document.querySelector('.os-actions');
    if (!bar || document.getElementById('zmlCache7Btn')) return;
    const btn = document.createElement('button');
    btn.id = 'zmlCache7Btn';
    btn.type = 'button';
    btn.className = 'btn-outline';
    btn.style.cssText = 'padding:5px 8px;font-size:10.5px;font-weight:800;border-color:#38bdf8;color:#38bdf8;white-space:nowrap;';
    btn.textContent = '🗄️ C1–7';
    btn.onclick = window.renderCache7Modal;
    bar.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCache7Btn);
  else mountCache7Btn();
})();
