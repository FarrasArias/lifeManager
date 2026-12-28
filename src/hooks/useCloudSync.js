import { useEffect, useSyncExternalStore } from 'react';
import { doc, getDocFromServer, runTransaction } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { SAVED_DATA } from '../constants/savedKeys';
import { ensureBackup } from './backup';
import { createSyncStore } from './syncStore';

const storage = {
  read(key) {
    try {
      const item = window.localStorage.getItem(key);
      return item === null ? undefined : JSON.parse(item);
    } catch { return undefined; }
  },
  write(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* full or blocked */ }
  },
  remove(key) {
    try { window.localStorage.removeItem(key); } catch { /* blocked */ }
  },
};

const stores = new Map(); // one per key, shared by every section that uses it

function storeFor(key) {
  if (!(key in SAVED_DATA)) throw new Error(`Add "${key}" to constants/savedKeys.js first`);
  if (!stores.has(key)) stores.set(key, createSyncStore({ key, initial: SAVED_DATA[key], storage }));
  return stores.get(key);
}

function cloudFor(uid, key) {
  const ref = doc(db, 'users', uid, 'data', key);
  const valueOf = (snap) => (snap.exists() ? snap.data().value : undefined);
  return {
    // From the server, never from Firestore's own cache, which can hold an older copy
    read: async () => valueOf(await getDocFromServer(ref)),
    update: async (change) => {
      await ensureBackup(uid);
      return runTransaction(db, async (tx) => {
        const next = change(valueOf(await tx.get(ref)));
        tx.set(ref, { value: JSON.parse(JSON.stringify(next)) }); // Firestore refuses undefined
        return next;
      });
    },
  };
}

window.addEventListener('online', () => stores.forEach((store) => store.refresh()));
document.addEventListener('visibilitychange', () => {
  const visible = document.visibilityState === 'visible';
  stores.forEach((store) => (visible ? store.refresh() : store.send()));
});

// Sends what was logged without a signal last time, whichever section it belongs to.
export function sendUnsentChanges(uid) {
  Object.keys(SAVED_DATA)
    .filter((key) => storage.read(`${key}::unsent`))
    .forEach((key) => storeFor(key).connect(cloudFor(uid, key)));
}

// Like useState, but saved on this device and in the cloud. See syncStore.js for the rules.
export function useCloudSync(key) {
  const { user } = useAuth();
  const store = storeFor(key);
  const value = useSyncExternalStore(store.subscribe, store.get);

  useEffect(() => {
    if (user) store.connect(cloudFor(user.uid, key));
  }, [user, key, store]);

  return [value, store.set];
}
