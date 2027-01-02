(function () {
 const CORE_COUNT = 7;
 const STAGE_WEIGHT = 0.45;
 const TOTAL_CACHE_C = +(CORE_COUNT * STAGE_WEIGHT).toFixed(2); // 3.15
 const REALIGN_WEIGHT = 6.85; // STRICTLY CONSTANT INVARIANT (LOCKED)
 const ENGINE_7K = Math.round(CORE_COUNT * (REALIGN_WEIGHT + TOTAL_CACHE_C)); // 70
 const STORAGE_KEY = 'zml_cache_engine_7_v1';

 const STAGES = [
 { id: 1, name: 'Stage 1 • Live RAM Ring', cap: '0.45c', ttlDays: 0.04, desc: 'Volatile RAM stream & active frames (0B Disk)' },
 { id: 2, name: 'Stage 2 • 24h Hot Feed', cap: '0.90c', ttlDays: 1, desc: 'Recent World posts & StreamTalk clips' },
 { id: 3, name: 'Stage 3 • 7d Channel', cap: '1.35c', ttlDays: 7, desc: 'Weekly Tube broadcasts & artist audio' },
 { id: 4, name: 'Stage 4 • 30d Hub Mesh', cap: '1.80c', ttlDays: 30, desc: 'Monthly regional & continental hub cache' },
 { id: 5, name: 'Stage 5 • 90d Vault', cap: '2.25c', ttlDays: 90, desc: 'Quarterly marketplace & verified CV records' },
 { id: 6, name: 'Stage 6 • 180d Manifest', cap: '2.70c', ttlDays: 180, desc: 'Semi-annual C_WebP 0.90 media manifests' },
 { id: 7, name: 'Stage 7 • 365d Sovereign', cap: '3.15c', ttlDays: 365, desc: '1-Year profile, avatar, settings & pinned posts' }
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
 state.items = (state.items || []).filter(it => /^(post|msg|message|chat|share|draft)$/i.test(String(it.type || '')) || /(post|msg|message|chat|share|draft)/i.test(String(it.key || '')) || !it.expiresAt || it.expiresAt > now).slice(0, 140);
 localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
 } catch (e) {}
 }

 window.ZML_CACHE_ENGINE = {
 constants: Object.freeze({ CORE_COUNT, STAGE_WEIGHT, TOTAL_CACHE_C, REALIGN_WEIGHT, ENGINE_7K, REALIGN_LOCKED: true }),
 stages: STAGES,

 put: function (type, key, payload, requestedStage) {
 let stage = requestedStage || state.activeStage;
 if (state.autoSwitch) {
 if (type === 'PROFILE') stage = 7; // 365 days (1 Year)
 else if (type === 'POST') stage = 5; // 90 days (promotes to 7 on pin/like)
 else if (type === 'STREAM') stage = 3; // 7 days manifest + RAM stream
 else stage = 1; // Stage 1 volatile RAM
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

/* === ZORMELO 1-7 STAGE FILE & POST VAULT BRIDGE (0B SERVER DISK) === */
(function(){
 if(!window.ZML_CACHE_ENGINE) return;

 window.zmlSaveToStage17 = function(){
 const stg = +(document.getElementById("c7StageSel")?.value || 5);
 const kind = document.getElementById("c7KindSel")?.value || "POST";
 const title = (document.getElementById("c7TitleIn")?.value || "").trim() || `${kind}_${Date.now()}`;
 const body = (document.getElementById("c7BodyIn")?.value || "").trim();
 const fIn = document.getElementById("c7FileIn");
 if(fIn && fIn.files && fIn.files[0]){
 const f = fIn.files[0];
 const rd = new FileReader();
 rd.onload = ()=>{
 window.ZML_CACHE_ENGINE.put("FILE", f.name, {name:f.name, size:f.size, type:f.type, dataUrl:rd.result, note:body}, stg);
 if(window.renderCache7Modal) window.renderCache7Modal();
 };
 rd.readAsDataURL(f);
 return;
 }
 if(!body){ alert("Enter post/document text or select a file to save into Stage 1-7."); return; }
 window.ZML_CACHE_ENGINE.put(kind, title, {title, text:body}, stg);
 if(window.renderCache7Modal) window.renderCache7Modal();
 };

 // Enhance C1-7 Modal to show Save File/Post form + live Stage 1-7 stored items
 const origModal = window.renderCache7Modal;
 window.renderCache7Modal = function(){
 if(origModal) origModal();
 const modal = document.getElementById("zmlCache7Modal");
 const card = modal && modal.firstElementChild;
 if(!card || document.getElementById("c7VaultBox")) return;

 const raw = window.__ZML_VOLATILE_RAM__ && window.__ZML_VOLATILE_RAM__["ZML_CACHE_ENGINE_7_STATE"];
 let items = [], activeStg = 7;
 try{ const p = JSON.parse(raw || "{}"); items = p.items || []; activeStg = p.activeStage || 7; }catch(e){}
 const stgItems = items.filter(x=>x.stage === activeStg);

 const box = document.createElement("div");
 box.id = "c7VaultBox";
 box.style.cssText = "margin-top:8px;padding-top:8px;border-top:1px solid #1e293b;";
 box.innerHTML = `
 <div style="font-size:10.5px;font-weight:900;color:#fbbf24;margin-bottom:5px;">📥 SAVE FILE OR POST INTO STAGE (1–7)</div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:5px;">
 <select id="c7StageSel" style="background:#020617;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px;font-size:10px;font-weight:800;">
 ${[1,2,3,4,5,6,7].map(n=>`<option value="${n}" ${n===activeStg?"selected":""}>Stage ${n} ${n===7?"(365d Sovereign)":n===5?"(90d Post)":n===1?"(Volatile RAM)":""}</option>`).join("")}
 </select>
 <select id="c7KindSel" style="background:#020617;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:5px;font-size:10px;font-weight:800;">
 <option value="POST">POST (Social/Feed)</option>
 <option value="FILE">FILE / MEDIA</option>
 <option value="PROFILE">PROFILE (365d)</option>
 </select>
 </div>
 <input id="c7TitleIn" type="text" placeholder="Post / File Title..." style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10.5px;margin-bottom:4px;">
 <textarea id="c7BodyIn" rows="2" placeholder="Write post content, lyrics, or notes..." style="width:100%;box-sizing:border-box;background:#020617;color:#fff;border:1px solid #334155;border-radius:6px;padding:6px;font-size:10.5px;margin-bottom:4px;"></textarea>
 <input id="c7FileIn" type="file" style="width:100%;font-size:10px;color:#94a3b8;margin-bottom:6px;">
 <button type="button" onclick="window.zmlSaveToStage17()" style="width:100%;background:#059669;color:#fff;border:none;border-radius:7px;padding:7px;font-weight:900;font-size:10.5px;margin-bottom:8px;">💾 Save to Selected Stage (1–7)</button>
 <div style="font-size:10px;font-weight:800;color:#38bdf8;margin-bottom:4px;">📂 SAVED IN STAGE ${activeStg} (${stgItems.length} items • 0B Disk)</div>
 <div style="max-height:130px;overflow-y:auto;">
 ${stgItems.length ? stgItems.map(it=>`<div style="padding:5px 7px;background:#020617;border:1px solid #1e293b;border-radius:6px;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;gap:4px;">
 <div style="font-size:10px;"><b style="color:#fbbf24;">[${it.type}] ${it.key}</b><div style="font-size:8.5px;color:#94a3b8;">Stage ${it.stage} • ${it.updatedAt.slice(0,19)}</div></div>
 ${it.payload && it.payload.dataUrl ? `<a href="${it.payload.dataUrl}" download="${it.key}" style="background:#0284c7;color:#fff;padding:3px 7px;border-radius:5px;font-size:9px;font-weight:800;text-decoration:none;">⬇ File</a>` : `<button type="button" onclick="alert(JSON.stringify(window.ZML_CACHE_ENGINE.get('${it.key.replace(/'/g,"")}'),null,2))" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:5px;padding:3px 7px;font-size:9px;font-weight:800;">Open</button>`}
 </div>`).join("") : `<div style="font-size:9.5px;color:#64748b;">No files or posts saved in Stage ${activeStg} yet.</div>`}
 </div>
 `;
 card.appendChild(box);
 };

 if (typeof window !== 'undefined' && !window.__core7CachePruneTimer) {
 window.__core7CachePruneTimer = setInterval(function () {
 try { saveState(); } catch (_) {}
 }, 300000);
 }
})();

/* core7-idb-overflow */
(function () {
 var DB_NAME = "core7_cache_overflow";
 var STORE = "kv";
 function openDb() {
 return new Promise(function (resolve, reject) {
 if (typeof indexedDB === "undefined") return reject(new Error("no-idb"));
 var req = indexedDB.open(DB_NAME, 1);
 req.onupgradeneeded = function () {
 if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE);
 };
 req.onsuccess = function () { resolve(req.result); };
 req.onerror = function () { reject(req.error); };
 });
 }
 window.ZML_CACHE_OVERFLOW = {
 put: async function (key, val, ttlMs) {
 var db = await openDb();
 var rec = { v: val, exp: ttlMs ? Date.now() + ttlMs : 0 };
 return new Promise(function (resolve, reject) {
 var tx = db.transaction(STORE, "readwrite");
 tx.objectStore(STORE).put(rec, String(key));
 tx.oncomplete = function () { db.close(); resolve(true); };
 tx.onerror = function () { db.close(); reject(tx.error); };
 });
 },
 get: async function (key) {
 var db = await openDb();
 return new Promise(function (resolve) {
 var tx = db.transaction(STORE, "readonly");
 var req = tx.objectStore(STORE).get(String(key));
 req.onsuccess = function () {
 db.close();
 var r = req.result;
 if (!r || (r.exp && Date.now() > r.exp)) return resolve(null);
 resolve(r.v);
 };
 req.onerror = function () { db.close(); resolve(null); };
 });
 }
 };
})();
/* c7GlobalCacheGuard:start */
(function () {
  if (window._c7GlobalCacheGuard) return;
  window._c7GlobalCacheGuard = true;
  var memFallback = {};

  function utf8Bytes(val) {
    var str = typeof val === "string" ? val : JSON.stringify(val || "");
    if (window.TextEncoder) return new TextEncoder().encode(str).length;
    return new Blob([str]).size;
  }

  function safeSetWithQuota(key, val) {
    var s = typeof val === "string" ? val : JSON.stringify(val);
    try {
      localStorage.setItem(key, s);
      return { ok: true, bytes: utf8Bytes(s), mode: "localStorage" };
    } catch (err) {
      var isQuota = err && (err.name === "QuotaExceededError" || err.code === 22 || err.code === 1014);
      if (isQuota) {
        try {
          if (localStorage.length > 0) localStorage.removeItem(localStorage.key(0));
          localStorage.setItem(key, s);
          return { ok: true, bytes: utf8Bytes(s), mode: "evicted-oldest" };
        } catch (_) {}
      }
      memFallback[key] = s;
      return { ok: true, bytes: utf8Bytes(s), mode: "memory" };
    }
  }

  function safeGet(key) {
    try {
      var v = localStorage.getItem(key);
      if (v !== null) return v;
    } catch (_) {}
    return Object.prototype.hasOwnProperty.call(memFallback, key) ? memFallback[key] : null;
  }

  window.c7GlobalCache = {
    byteLength: utf8Bytes,
    set: safeSetWithQuota,
    get: safeGet,
    estimate: function () {
      return (navigator.storage && navigator.storage.estimate)
        ? navigator.storage.estimate()
        : Promise.resolve({ usage: 0, quota: 0 });
    }
  };
})();
/* c7GlobalCacheGuard:end */

;(function () {
  "use strict";
  if (typeof window === "undefined" || window.zmlCacheBridge) return;
  window.zmlCacheBridge = {
    swShellCache: "zml-core7-shell-v5",
    swAssetCache: "zml-core7-assets-v5",
    maxAssets: 60,
    async stats() {
      var out = { shellEntries: 0, assetEntries: 0 };
      if (!("caches" in window)) return out;
      var sh = await caches.open("zml-core7-shell-v5");
      var as = await caches.open("zml-core7-assets-v5");
      out.shellEntries = (await sh.keys()).length;
      out.assetEntries = (await as.keys()).length;
      return out;
    },
    flushAssets() {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "ZML_CACHE_FLUSH_ASSETS" });
        return true;
      }
      return false;
    }
  };
})();
