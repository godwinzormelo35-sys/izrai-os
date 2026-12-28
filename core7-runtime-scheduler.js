import { loadCore7PublicSnapshot } from "./core7_mission_visualizer.js";

export const MODULE_MAP = {
  "ZorMeLo Pulse": "./core7_live_bus.js",
  "ZorMeLo World": "./core7_global_world_mode.js",
  "ZorMeLo Lens": "./core7_live_canvas.js",
  "ZorMeLo StreamTalk": "./core7_multipath_call_engine.js",
  "ZorMeLo Direct": "./core7_p2p_mesh.js",
  "ZorMeLo Z_M Studio": "./core7_attenuation_projector.js",
  "ZorMeLo Search": "./core7_search_u10_engine.js",
  "ZorMeLo TV & Radio": "./core7_tv_commentary.js",
  "ZorMeLo Culture": "./core7_music_instruments_synth.js",
  "ZorMeLoSoftwords": "./core7_all_features_live.js",
  "Tele Reader": "./core7_teleprompter_pro.js",
  "ZorMeLo Tube": "./core7_tube_bus_bridge.js",
  "ZorMeLo Space Ops": "./core7_space_center_ops.js",
};

// CORE7_ROOM_COMMS_BUS
export const ROOM_MAP = {
  "ZorMeLo Pulse": "room:pulse",
  "ZorMeLo World": "room:world",
  "ZorMeLo Lens": "room:lens",
  "ZorMeLo StreamTalk": "room:streamtalk",
  "ZorMeLo Direct": "room:direct",
  "ZorMeLo Z_M Studio": "room:zm-studio",
  "ZorMeLo Search": "room:search",
  "ZorMeLo TV & Radio": "room:tv-radio",
  "ZorMeLo Culture": "room:culture",
  "ZorMeLoSoftwords": "room:softwords",
  "Tele Reader": "room:tele-reader",
  "ZorMeLo Tube": "room:tube",
  "ZorMeLo Space Ops": "room:space-ops",
};

const loadedModules = new Map();
const subscribers = new Set();
const channel =
  typeof BroadcastChannel !== "undefined"
    ? new BroadcastChannel("core7-telemetry-bus")
    : null;

const VALID_KINDS = new Set(["chat", "share", "post"]);
const roomHistory = new Map();
const roomListeners = new Map();
const seenEventIds = new Set();
const commsChannel =
  typeof BroadcastChannel !== "undefined"
    ? new BroadcastChannel("core7-room-comms-bus")
    : null;

let latestSnapshot = null;
let pollTimer = null;

function createComputeWorker() {
  if (typeof Worker === "undefined" || typeof Blob === "undefined") return null;
  const code = `
    self.onmessage = ({ data }) => {
      const snap = data || {};
      const sources = snap.sourceStatus || {};
      const okCount = Object.values(sources).filter((s) => s === "ok" || s === "cached").length;
      const totalCount = Object.keys(sources).length;
      self.postMessage({
        fetchedAt: snap.fetchedAt || null,
        isStale: Boolean(snap.isStale),
        okCount,
        totalCount,
        announcementCount: Array.isArray(snap.announcements) ? snap.announcements.length : 0,
      });
    };
  `;
  return new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
}

const worker = createComputeWorker();

function notify(snapshot, summary = null) {
  latestSnapshot = snapshot;
  for (const fn of subscribers) {
    try {
      fn(snapshot, summary);
    } catch {
      // Isolate subscriber errors.
    }
  }
}

if (worker) {
  worker.onmessage = ({ data }) => {
    if (latestSnapshot) notify(latestSnapshot, data);
  };
}

if (channel) {
  channel.onmessage = ({ data }) => {
    if (data && data.fetchedAt !== latestSnapshot?.fetchedAt) {
      notify(data, null);
    }
  };
}

function resolveRoomId(target) {
  return ROOM_MAP[target] || String(target || "room:world");
}

function recordAndEmit(envelope) {
  if (!envelope || !envelope.id || seenEventIds.has(envelope.id)) return;
  seenEventIds.add(envelope.id);

  const list = roomHistory.get(envelope.roomId) || [];
  list.push(envelope);
  if (list.length > 200) list.shift();
  roomHistory.set(envelope.roomId, list);

  for (const fn of roomListeners.get(envelope.roomId) || []) {
    try {
      fn(envelope);
    } catch {
      // Keep sibling listeners isolated.
    }
  }
  for (const fn of roomListeners.get("*") || []) {
    try {
      fn(envelope);
    } catch {
      // Keep wildcard listeners isolated.
    }
  }
}

// CORE7_CACHED_OUTBOX_ADAPTER
const OUTBOX_KEY = "core7_room_outbox_v1";
const FLUSH_BATCH_SIZE = 20;
const BRIDGE_PATHS = [
  "./core7_universal_bus.js",
  "./core7_p2p_mesh.js",
  "./core7_world_friends_chat.js",
  "./core7_user_token_messages.js",
];

let cachedAdaptersPromise = null;
let flushingOutbox = false;

function readOutbox() {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(OUTBOX_KEY) : null;
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOutbox(items) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(items.slice(-200)));
    }
  } catch {
    // Ignore storage quota errors on constrained devices.
  }
}

function resolveAdaptersOnce() {
  if (cachedAdaptersPromise) return cachedAdaptersPromise;
  cachedAdaptersPromise = Promise.allSettled(
    BRIDGE_PATHS.map(async (modPath) => {
      const mod = await import(modPath);
      if (typeof mod.publish === "function") return (env) => mod.publish(env.roomId, env);
      if (typeof mod.broadcast === "function") return (env) => mod.broadcast(env);
      if (typeof mod.sendMessage === "function") return (env) => mod.sendMessage(env);
      return null;
    })
  ).then((results) =>
    results
      .filter((r) => r.status === "fulfilled" && typeof r.value === "function")
      .map((r) => r.value)
  );
  return cachedAdaptersPromise;
}

export async function flushRoomOutbox() {
  if (flushingOutbox) return 0;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return 0;
  flushingOutbox = true;
  let sentCount = 0;
  try {
    const queue = readOutbox();
    if (queue.length === 0) return 0;
    const adapters = await resolveAdaptersOnce();
    if (adapters.length === 0) return 0;

    const batch = queue.slice(0, FLUSH_BATCH_SIZE);
    const remaining = queue.slice(FLUSH_BATCH_SIZE);
    const retry = [];

    for (const env of batch) {
      const outcomes = await Promise.allSettled(adapters.map((send) => send(env)));
      if (outcomes.some((o) => o.status === "fulfilled")) {
        sentCount++;
      } else {
        retry.push(env);
      }
    }

    writeOutbox([...retry, ...remaining]);
    return sentCount;
  } finally {
    flushingOutbox = false;
  }
}

async function forwardToTransport(envelope) {
  const queue = readOutbox();
  if (!queue.some((item) => item.id === envelope.id)) {
    queue.push(envelope);
    writeOutbox(queue);
  }
  await flushRoomOutbox();
}

if (typeof window !== "undefined") {
  window.addEventListener?.("online", () => {
    flushRoomOutbox();
  });
  if (window.CORE7_RUNTIME) {
    window.CORE7_RUNTIME.flushRoomOutbox = flushRoomOutbox;
  }
}

export function subscribeCore7Telemetry(listener) {
  subscribers.add(listener);
  if (latestSnapshot) listener(latestSnapshot, null);
  return () => subscribers.delete(listener);
}

export function subscribeRoomEvents(roomOrTitle, listener) {
  const key = roomOrTitle === "*" ? "*" : resolveRoomId(roomOrTitle);
  const set = roomListeners.get(key) || new Set();
  set.add(listener);
  roomListeners.set(key, set);
  return () => set.delete(listener);
}

export function getRoomHistory(roomOrTitle) {
  return [...(roomHistory.get(resolveRoomId(roomOrTitle)) || [])];
}

export async function publishRoomEvent(roomOrTitle, kind, payload, meta = {}) {
  const safeKind = VALID_KINDS.has(kind) ? kind : "chat";
  const envelope = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    roomId: resolveRoomId(roomOrTitle),
    kind: safeKind,
    payload,
    sender: meta.sender || "local-node",
    createdAt: new Date().toISOString(),
  };
  recordAndEmit(envelope);
  if (commsChannel) commsChannel.postMessage(envelope);
  await forwardToTransport(envelope);
  return envelope;
}

if (commsChannel) {
  commsChannel.onmessage = ({ data }) => recordAndEmit(data);
}

export async function refreshSharedSnapshot() {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") {
    return latestSnapshot;
  }
  try {
    const snap = await loadCore7PublicSnapshot();
    notify(snap, null);
    if (worker) worker.postMessage(snap);
    if (channel) channel.postMessage(snap);
    return snap;
  } catch {
    return latestSnapshot;
  }
}

export async function openCore7Module(title) {
  const modPath = MODULE_MAP[title];
  if (!modPath) return null;
  if (loadedModules.has(title)) return loadedModules.get(title);

  const pending = import(modPath)
    .then((mod) => {
      if (typeof mod.mount === "function") {
        mod.mount({
          snapshot: latestSnapshot,
          roomId: resolveRoomId(title),
          publish: (kind, payload, meta) => publishRoomEvent(title, kind, payload, meta),
          subscribe: (fn) => subscribeRoomEvents(title, fn),
        });
      }
      return mod;
    })
    .catch((err) => {
      loadedModules.delete(title);
      console.warn(`[Core7] Module load failed (${title}):`, err?.message || err);
      return null;
    });

  loadedModules.set(title, pending);
  return pending;
}

function startLoop() {
  if (pollTimer) return;
  pollTimer = setInterval(() => { if (!document.hidden && navigator.onLine) refreshSharedSnapshot(); }, 60_000);
}

function stopLoop() {
  if (!pollTimer) return;
  clearInterval(pollTimer);
  pollTimer = null;
}

if (typeof document !== "undefined") {
  document.addEventListener?.("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      stopLoop();
    } else {
      refreshSharedSnapshot();
      startLoop();
    }
  });

  document.addEventListener?.("click", (event) => {
    const tile = event.target.closest?.(".c7-clean-tile");
    if (!tile) return;
    const label = tile.querySelector(".c7-clean-title")?.textContent?.trim();
    if (label) openCore7Module(label);
  });
}

if (typeof window !== "undefined") {
  window.addEventListener?.("core7:open-module", (event) => {
    if (event?.detail) openCore7Module(String(event.detail));
  });

  window.CORE7_RUNTIME = {
    MODULE_MAP,
    ROOM_MAP,
    openCore7Module,
    refreshSharedSnapshot,
    subscribeCore7Telemetry,
    publishRoomEvent,
    subscribeRoomEvents,
    getRoomHistory,
  };

  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
  idle(() => {
    refreshSharedSnapshot();
  });
  startLoop();
}

// CORE7_SW_AUTO_WIRING
if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  window.addEventListener?.("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        if ("sync" in reg) {
          window.addEventListener?.("online", () => {
            reg.sync.register("core7-outbox-sync").catch(() => {});
          });
        }
      })
      .catch(() => {});
  });

  navigator.serviceWorker.addEventListener("message", ({ data }) => {
    if (data?.type === "core7:flush-outbox") {
      flushRoomOutbox();
      refreshSharedSnapshot();
    }
  });
}

// CORE7_SELF_HEAL_GUARD
const HEAL_COOLDOWN_MS = 15_000;
const STALE_TICK_MS = 180_000;
const MAX_HEAL_ATTEMPTS = 5;

let healAttempts = 0;
let lastHealAt = 0;
let lastHealthyAt = Date.now();
let externalGuardsPromise = null;

function loadExternalGuardsOnce() {
  if (externalGuardsPromise) return externalGuardsPromise;
  externalGuardsPromise = Promise.allSettled([
    import("./core7_watchdog_shield.js"),
    import("./core7_physics_invariant_guard.js"),
  ]).then((results) =>
    results
      .filter((r) => r.status === "fulfilled" && r.value)
      .map((r) => r.value)
  );
  return externalGuardsPromise;
}

export async function runSelfHeal(reason = "manual") {
  const now = Date.now();
  if (now - lastHealAt < HEAL_COOLDOWN_MS) return { healed: false, reason: "cooldown" };
  if (healAttempts >= MAX_HEAL_ATTEMPTS) return { healed: false, reason: "max-attempts" };

  lastHealAt = now;
  healAttempts += 1;

  // Reset cached bridge adapters and loaded module promises if a transport or module stalled
  if (typeof cachedAdaptersPromise !== "undefined") cachedAdaptersPromise = null;
  if (typeof flushingOutbox !== "undefined") flushingOutbox = false;

  const guards = await loadExternalGuardsOnce();
  for (const g of guards) {
    try {
      if (typeof g.heal === "function") await g.heal(reason);
      else if (typeof g.verify === "function") await g.verify();
    } catch {
      // Keep guard invocation isolated.
    }
  }

  try {
    const snap = await refreshSharedSnapshot();
    if (snap && !snap.isStale) {
      lastHealthyAt = Date.now();
      healAttempts = 0;
    }
  } catch {
    // Next heartbeat will retry within MAX_HEAL_ATTEMPTS.
  }

  try {
    if (typeof flushRoomOutbox === "function") await flushRoomOutbox();
  } catch {
    // Keep outbox intact for retry on next online tick.
  }

  if (typeof startLoop === "function") startLoop();
  return { healed: true, reason, attempt: healAttempts };
}

setInterval(() => {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
  if (Date.now() - lastHealthyAt > STALE_TICK_MS) {
    runSelfHeal("stale-heartbeat");
  }
}, 60_000);

if (typeof window !== "undefined") {
  window.addEventListener?.("error", () => {
    runSelfHeal("window-error");
  });
  window.addEventListener?.("unhandledrejection", () => {
    runSelfHeal("unhandled-rejection");
  });
  if (window.CORE7_RUNTIME) {
    window.CORE7_RUNTIME.runSelfHeal = runSelfHeal;
  }
}

// CORE7_SELF_HEAL_BOOT_ACTIVE
if (typeof window !== "undefined") {
  loadExternalGuardsOnce();
  runSelfHeal("system-activation");
}

