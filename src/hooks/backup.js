import { doc, getDocFromServer, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { SAVED_DATA } from '../constants/savedKeys';
import { localDate } from '../utils/dates';

// A full copy of the data as it was before the 2027 plan, kept next to the live data.
const BACKUP_ID = 'backup_before_plan_2027';
const DEVICE_COPY_ID = `${BACKUP_ID}_device`;

// Storage can be full or blocked. That must never stop a change from reaching the cloud.
const device = {
  get(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
  set(key, text) { try { window.localStorage.setItem(key, text); } catch { /* full or blocked */ } },
};

// What this device held when it first opened this version, before the cloud copy is read.
function readDevice() {
  return Object.fromEntries(Object.keys(SAVED_DATA)
    .map((key) => [key, device.get(key)])
    .filter(([, value]) => value !== null));
}
if (!device.get(DEVICE_COPY_ID)) device.set(DEVICE_COPY_ID, JSON.stringify(readDevice()));

async function readCloud(uid) {
  const copies = {};
  await Promise.all(Object.keys(SAVED_DATA).map(async (key) => {
    const snap = await getDocFromServer(doc(db, 'users', uid, 'data', key));
    if (snap.exists()) copies[key] = snap.data().value;
  }));
  return copies;
}

let backup = null;

// Runs once per account. Nothing is written to the cloud before this copy exists.
export function ensureBackup(uid) {
  backup ??= makeBackup(uid).catch((e) => { backup = null; throw e; });
  return backup;
}

async function makeBackup(uid) {
  if (device.get(BACKUP_ID)) return;
  const ref = doc(db, 'users', uid, 'data', BACKUP_ID);
  if (!(await getDocFromServer(ref)).exists()) {
    const json = JSON.stringify(await readCloud(uid));
    try {
      await setDoc(ref, { json, savedAt: new Date().toISOString() });
    } catch (e) {
      if (e?.code === 'unavailable') throw e; // no signal, try again later
      device.set(`${BACKUP_ID}_cloud`, json);
    }
  }
  device.set(BACKUP_ID, 'done');
}

// Saves everything the app knows as a file, for the user to keep.
export async function downloadCopy(uid) {
  const copy = {
    savedAt: new Date().toISOString(),
    cloud: await readCloud(uid),
    thisDevice: readDevice(),
    thisDeviceBeforePlan2027: JSON.parse(device.get(DEVICE_COPY_ID) || '{}'),
  };
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(copy, null, 2)], { type: 'application/json' }));
  link.download = `life-manager-${localDate()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
