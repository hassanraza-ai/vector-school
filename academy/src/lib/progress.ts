import { emptyProgress, parseProgress, type GuestProgress } from "./progress-model.ts";
import { clearSyncBaselines } from "./account-sync.ts";
import { addLegacyBackup, type LegacyBackup } from "./legacy-progress.ts";

const databaseName = "vector-school.academy";
const storeName = "progress";
const progressKey = "guest";
const legacyKey = "original-school-backups";
export const progressChange = "academy-progress-change";

let database: Promise<IDBDatabase> | undefined;
let currentProgress = emptyProgress();
let temporary = false;
let pendingWrite = Promise.resolve();

export function isProgressTemporary() {
  return temporary;
}

function useTemporaryProgress() {
  if (temporary) return;
  temporary = true;
  window.dispatchEvent(new Event(progressChange));
}

function openDatabase() {
  if (database) return database;
  database = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    let blocked = false;
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onblocked = () => {
      blocked = true;
      reject(new Error("Close other school tabs to let this browser open progress storage."));
    };
    request.onsuccess = () => {
      if (blocked) {
        request.result.close();
        return;
      }
      request.result.onversionchange = () => {
        request.result.close();
        database = undefined;
      };
      resolve(request.result);
    };
  }).catch(error => {
    database = undefined;
    throw error;
  });
  return database;
}

async function readStored<T>(key: string, decode: (value: unknown) => T): Promise<T> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName).objectStore(storeName).get(key);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      try {
        resolve(decode(request.result));
      } catch (error) {
        reject(error);
      }
    };
  });
}

async function updateStored<T>(key: string, decode: (value: unknown) => T, update: (previous: T) => T): Promise<T> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, "readwrite");
    const store = transaction.objectStore(storeName);
    const request = store.get(key);
    let result: T;

    transaction.onabort = () => reject(transaction.error ?? new Error("Progress could not be saved."));
    transaction.oncomplete = () => resolve(result);
    request.onsuccess = () => {
      try {
        result = update(decode(request.result));
        store.put(result, key);
      } catch (error) {
        transaction.abort();
        reject(error);
      }
    };
  });
}

function readGuestValue(value: unknown): GuestProgress {
  return value === undefined ? emptyProgress() : parseProgress(value);
}

function readLegacyValue(value: unknown): LegacyBackup[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || !value.every(backup =>
    typeof backup?.json === "string" &&
    typeof backup.lessons === "number" &&
    typeof backup.projects === "number" &&
    typeof backup.savedAt === "string" &&
    (backup.source === "file" || backup.source === "browser")
  )) throw new Error("The original school backup archive could not be read.");
  return value;
}

export async function readProgress() {
  await pendingWrite;
  if (!temporary) {
    try {
      const saved = await readStored(progressKey, readGuestValue);
      if (!temporary) currentProgress = saved;
    } catch {
      useTemporaryProgress();
    }
  }
  return currentProgress;
}

export function writeProgress(update: (previous: GuestProgress) => GuestProgress) {
  const write = pendingWrite.then(async () => {
    if (temporary) {
      currentProgress = update(currentProgress);
    } else {
      let draft: GuestProgress | undefined;
      try {
        currentProgress = await updateStored(progressKey, readGuestValue, previous => {
          currentProgress = previous;
          draft = update(previous);
          return draft;
        });
      } catch {
        currentProgress = draft ?? update(currentProgress);
        useTemporaryProgress();
      }
    }
    window.dispatchEvent(new Event(progressChange));
    return currentProgress;
  });
  pendingWrite = write.then(() => {}, () => {});
  return write;
}

export function readLegacyBackups() {
  return readStored(legacyKey, readLegacyValue);
}

export function saveLegacyBackup(backup: LegacyBackup) {
  return updateStored(legacyKey, readLegacyValue, current => addLegacyBackup(current, backup));
}

async function deleteStored(key: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, "readwrite");
    transaction.onabort = () => reject(transaction.error ?? new Error("Progress could not be reset."));
    transaction.oncomplete = () => resolve();
    transaction.objectStore(storeName).delete(key);
  });
}

export async function resetProgress() {
  await pendingWrite;
  if (!temporary) {
    clearSyncBaselines();
    await deleteStored(progressKey);
  }
  currentProgress = emptyProgress();
  window.dispatchEvent(new Event(progressChange));
}

export function clearLegacyArchive() {
  return deleteStored(legacyKey);
}
