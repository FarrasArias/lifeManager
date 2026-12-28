// Keeps one saved value in step between this device and the cloud. No React or Firebase in here,
// so the rules can be tested on their own (tests/data-safety.test.js).
//
//   1. A change is saved on this device first, so it survives a closed app or a gym with no signal.
//   2. A change is merged into the cloud copy, never written over it.
//   3. Changes the cloud has not confirmed are remembered and sent again later. An older cloud
//      copy can't replace them.

const SEND_AFTER_MS = 500; // waits for a pause, so typing a note is one write and not forty
const RETRY_MS = 20000;

const isMap = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// Lists of notes ({ id }) and of days ({ date }) can be merged item by item.
const itemKey = (item) => (isMap(item) ? item.id ?? item.date : undefined);
const isKeyedList = (v) => Array.isArray(v) && v.every((item) => itemKey(item) !== undefined);

export function equal(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => equal(v, b[i]));
  if (isMap(a) && isMap(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => k in b && equal(a[k], b[k]));
  }
  return false;
}

// base: what both sides started from · mine: this device · cloud: the other side
export function merge(base, mine, cloud) {
  if (equal(mine, cloud) || equal(mine, base)) return cloud;
  if (equal(cloud, base)) return mine;
  if (isMap(mine) && isMap(cloud)) {
    const entries = (v) => new Map(Object.entries(isMap(v) ? v : {}));
    return Object.fromEntries(mergeEntries(entries(base), entries(mine), entries(cloud)));
  }
  if (isKeyedList(mine) && isKeyedList(cloud)) {
    const entries = (v) => new Map((isKeyedList(v) ? v : []).map((item) => [itemKey(item), item]));
    return [...mergeEntries(entries(base), entries(mine), entries(cloud)).values()];
  }
  return mine; // the same value changed on both sides: the change made on this device wins
}

function mergeEntries(base, mine, cloud) {
  const out = new Map();
  for (const key of new Set([...mine.keys(), ...cloud.keys()])) {
    if (mine.has(key) && cloud.has(key)) {
      out.set(key, merge(base.get(key), mine.get(key), cloud.get(key)));
    } else {
      // Only one side has it. The other side deleted it only if both once had this same version.
      const value = mine.has(key) ? mine.get(key) : cloud.get(key);
      if (!(base.has(key) && equal(base.get(key), value))) out.set(key, value);
    }
  }
  return out;
}

// storage: { read(key), write(key, value), remove(key) } on this device
// cloud (given to connect): { read(), update(change) }, where update reads, changes and writes in one step
export function createSyncStore({ key, initial, storage }) {
  const unsentKey = `${key}::unsent`;
  let value = storage.read(key) ?? initial;
  let unsent = storage.read(unsentKey) ?? null; // { base } while the cloud has not confirmed a change
  let cloud = null;
  let sending = false;
  let edits = 0;
  let timer = null;
  const listeners = new Set();

  function show(next) {
    if (equal(next, value)) return;
    value = next;
    storage.write(key, value);
    listeners.forEach((listener) => listener());
  }

  function markUnsent(next) {
    unsent = next;
    if (next) storage.write(unsentKey, next);
    else storage.remove(unsentKey);
  }

  function sendIn(ms) {
    clearTimeout(timer);
    timer = setTimeout(send, ms);
  }

  function set(change) {
    const next = change instanceof Function ? change(value) : change;
    if (equal(next, value)) return;
    edits += 1;
    if (!unsent) markUnsent({ base: value });
    show(next);
    sendIn(SEND_AFTER_MS);
  }

  async function send() {
    if (!cloud || !unsent || sending) return;
    clearTimeout(timer);
    sending = true;
    const mine = value;
    const { base } = unsent;
    try {
      const merged = await cloud.update((theirs) => (theirs === undefined ? mine : merge(base, mine, theirs)));
      const changedMeanwhile = value !== mine;
      show(changedMeanwhile ? merge(mine, value, merged) : merged);
      markUnsent(changedMeanwhile ? { base: merged } : null);
      if (changedMeanwhile) sendIn(SEND_AFTER_MS);
    } catch (e) {
      console.warn(`${key}: saved on this device, will be sent later`, e?.code || e?.message || '');
      sendIn(RETRY_MS);
    } finally {
      sending = false;
    }
  }

  // Brings in what is new in the cloud, and sends what is new here.
  async function refresh() {
    if (!cloud) return;
    if (unsent) { await send(); return; } // sending also brings in what is new
    const before = edits;
    try {
      const theirs = await cloud.read();
      if (edits !== before) return; // something was changed here while reading: sending it merges both
      if (theirs !== undefined) show(theirs);
      else if (!equal(value, initial)) { markUnsent({ base: initial }); await send(); }
    } catch (e) {
      console.warn(`${key}: using the copy on this device`, e?.code || e?.message || '');
    }
  }

  return {
    get: () => value,
    set,
    send,
    refresh,
    connect(nextCloud) { cloud = nextCloud; return refresh(); },
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
  };
}
