// The free server sleeps when nobody uses it and needs about a minute to start again.
const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1";
const GIVE_UP_MS = 3 * 60 * 1000;
const ONE_TRY_MS = 30000;
const PAUSE_MS = 2000;
const SLOW_AFTER_MS = 2500; // an awake server answers faster: don't show a message for that

// checking | starting | ready | failed
let state = "checking";
const listeners = new Set();
const set = (next) => {
  state = next;
  listeners.forEach((l) => l());
};
export const subscribeServer = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const serverState = () => state;

// Only a real answer of the API counts (a starting server may send an HTML page)
const answers = async () => {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), ONE_TRY_MS);
  try {
    const res = await fetch(`${BASE}/settings`, { headers: { Accept: "application/json" }, signal: abort.signal });
    return res.ok && (await res.json())?.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};

let running = null;

// true once the server answers, false when it did not within 3 minutes. Everyone shares one wait.
export const waitForServer = () => {
  running ??= (async () => {
    const slow = setTimeout(() => set("starting"), SLOW_AFTER_MS);
    const end = Date.now() + GIVE_UP_MS;
    let ok = await answers();
    while (!ok && Date.now() < end) {
      await new Promise((r) => setTimeout(r, PAUSE_MS));
      ok = await answers();
    }
    clearTimeout(slow);
    running = null;
    set(ok ? "ready" : "failed");
    return ok;
  })();
  return running;
};
